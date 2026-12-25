/* Capitolul 1. Mișcarea și repausul (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: mișcarea neuniformă se descrie doar prin viteza medie. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [d, t, v, vm] = ["dp", "t", "v", "vm"].map((k) => q(k));
const d1 = q("dp", "<i>d</i><sub>1</sub>"), d2 = q("dp", "<i>d</i><sub>2</sub>"), t1 = q("t", "<i>t</i><sub>1</sub>"), t2 = q("t", "<i>t</i><sub>2</sub>");
const v1 = q("v", "<span class='mi'>𝓋</span><sub>1</sub>"), v2 = q("v", "<span class='mi'>𝓋</span><sub>2</sub>"), dtot = q("dp", "<i>d</i><sub>tot</sub>"), ttot = q("t", "<i>t</i><sub>tot</sub>");

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Pe biletul de autocar scrie „locul 21”. Ca să-l găsești, te uiți de la ușă sau de la volan. Afli de ce poziția unui corp se stabilește întotdeauna față de un alt corp și ce trebuie să știi ca să o descrii exact.",
  invata: [
    { t: "p", h: "Din clasele precedente cunoști multe corpuri: stele și planete, munți și oceane, copaci, oameni, clădiri și mașini. În fizică toate se numesc <b>corpuri fizice</b>. Fiecare corp ocupă în spațiu un anumit loc." },
    { t: "def", titlu: "Poziția corpului", h: "<p>Locul în care se află un corp în spațiu exprimă <b>poziția corpului</b>.</p><p>Poziția unui corp poate fi stabilită numai în raport cu un alt corp.</p>" },
    { t: "def", titlu: "Corpul de referință", h: "<p>Corpul în raport cu care se stabilește poziția altor corpuri se numește <b>corp de referință</b>.</p><p>În autocar corpuri de referință pot fi ușa de la intrare sau volanul; pe șosea, un oraș, o intersecție sau o bornă kilometrică.</p>" },
    { t: "fig", id: "foto-autocar", foto: "img/t11-autocar.webp", alt: "Locul din autocar se găsește față de un corp de referință: volanul sau ușa.", cap: "Locul din autocar se găsește față de un corp de referință: volanul sau ușa. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 39.4, y: 24, t: "Volanul", d: "Poate fi ales drept corp de referință. Față de volan, toate locurile pasagerilor se află în spate.", k: ["volan"] },
        { x: 66, y: 27, t: "Ușa de la intrare", d: "Și ușa poate fi corp de referință. De la ea numeri rândurile până la locul tău.", k: ["usa"] },
        { x: 31, y: 56, t: "Locul căutat", d: "Este în rândul al doilea din față, lângă culoar, pe partea volanului. Fără un corp de referință („din față”, „pe partea volanului”) nu l-ai putea descrie.", k: ["loc"] }
      ] },
    { t: "p", h: "La radio se anunță: „Pe traseul Chișinău–Orhei a avut loc un accident.” Salvatorii nu știu încă unde să meargă. Ei trebuie să afle <b>distanța</b> de la corpul de referință, de exemplu „la kilometrul 14 de la Chișinău”. Această informație o citim pe bornele kilometrice." },
    { t: "fig", id: "foto-sosea", foto: "img/t11-sosea.webp", alt: "Poziția mașinii pe șosea: distanța până la orașul Chișinău, citită pe borna kilometrică.", cap: "Poziția mașinii pe șosea: distanța până la orașul Chișinău, citită pe borna kilometrică. Imaginea nu este la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14, y: 40, t: "Corpul de referință", d: "Orașul Chișinău este corpul de referință. Față de el se măsoară distanța până la mașină.", k: ["ref"] },
        { x: 47, y: 28, t: "Distanța", d: "Mașina se află la distanța de 14&nbsp;km de Chișinău. Fără distanță, salvatorii nu știu unde să meargă.", k: ["dist"] },
        { x: 85, y: 62, t: "Borna kilometrică", d: "Bornele de pe marginea șoselei arată distanța până la oraș. Aici borna arată 14&nbsp;km.", k: ["borna"] },
        { x: 65.5, y: 45, t: "Mașina", d: "Este corpul a cărui poziție o stabilim. Ea a oprit lângă borna de 14&nbsp;km.", k: ["masina"] }
      ] },
    { t: "p", h: "O mașină s-a defectat „la 10&nbsp;km de intersecție”. Șoferul care vine în ajutor nu știe pe care dintre cele trei drumuri să o ia. Pe lângă distanță, el trebuie să cunoască și <b>orientarea</b> mașinii față de intersecție: spre Drochia, spre Edineț sau spre Râșcani." },
    { t: "fig", id: "foto-intersectie", foto: "img/t11-intersectie.webp", alt: "Trei drumuri pornesc din aceeași intersecție. Pentru a găsi mașina trebuie cunoscute distanța și orientarea.", cap: "Trei drumuri pornesc din aceeași intersecție. Pentru a găsi mașina trebuie cunoscute distanța și orientarea. Imaginea nu este la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51, y: 54, t: "Intersecția", d: "Este corpul de referință. De aici pornește șoferul care vine în ajutor.", k: ["ref"] },
        { x: 62, y: 37, t: "Distanța", d: "Mașina se află la 10&nbsp;km de intersecție. Dar la 10&nbsp;km se poate ajunge pe oricare dintre cele trei drumuri.", k: ["dist"] },
        { x: 74, y: 27, t: "Mașina defectată", d: "Se află pe drumul spre Edineț. Acum poziția ei este descrisă complet: 10&nbsp;km de intersecție, spre Edineț.", k: ["masina"] },
        { x: 33, y: 37, t: "Orientarea", d: "Săgețile arată cele trei direcții posibile: spre Drochia, spre Edineț și spre Râșcani.", k: ["dir"] }
      ] },
    { t: "ret", titlu: "Reține", h: "<p>Pentru determinarea poziției unui corp trebuie să cunoaștem <b>distanța</b> până la corpul de referință și <b>orientarea</b> lui față de corpul de referință.</p>" },
    { t: "stop", q: "Un turist spune: „Mă aflu la 3&nbsp;km de cabană.” Ce informație mai trebuie ca salvatorii să-l găsească repede?",
      opt: ["masa turistului", "orientarea lui față de cabană", "ora la care a plecat", "nicio altă informație"], c: 1,
      ex: "Distanța arată doar cât de departe este turistul. Pe un cerc cu raza de 3&nbsp;km în jurul cabanei sunt nenumărate locuri. Trebuie cunoscută și direcția (orientarea).",
      indiciu: "Gândește-te câte locuri se află la 3&nbsp;km de cabană." },
    { t: "fig", id: "foto-cabana", foto: "img/t11-cabana.webp", alt: "Poziția turistului față de cabană: distanța și orientarea.", cap: "Poziția turistului față de cabană: distanța și orientarea. Imaginea nu este la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.7, y: 38, t: "Cabana", d: "Este corpul de referință. De la ea pornesc salvatorii.", k: ["ref"] },
        { x: 55, y: 53, t: "Distanța și orientarea", d: "Lungimea săgeții reprezintă distanța de 3&nbsp;km, iar sensul ei arată încotro trebuie să meargă salvatorii.", k: ["dist"] },
        { x: 85.3, y: 41, t: "Turistul", d: "Este corpul a cărui poziție o căutăm. Poziția lui e cunoscută doar când știm și distanța, și orientarea.", k: ["turist"] }
      ] },
    { t: "p", h: "În locurile nemarcate (pădure, munți, mare) orientarea se determină cu <b>busola</b>. Busola se așază în locul corpului de referință și se măsoară unghiul dintre direcția nord și direcția spre corpul dorit. Acest unghi se numește <b>azimut</b> și se măsoară în grade de la nord, de la 0° la 360°, în sensul acelor de ceasornic: estul are 90°, sudul 180°, iar vestul 270°." },
    { t: "fig", id: "foto-azimut", foto: "img/t11-azimut.webp", alt: "Azimutul copacului, văzut de sus: unghiul dintre direcția nord și direcția spre copac.", cap: "Azimutul copacului, văzut de sus: unghiul dintre direcția nord și direcția spre copac. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.5, y: 54, t: "Observatorul cu busola", d: "El stă în locul corpului de referință. De aici se măsoară orientarea.", k: ["obs"] },
        { x: 54.5, y: 13, t: "Direcția nord", d: "Vârful colorat al acului busolei arată nordul. De la nord începe măsurarea unghiului.", k: ["nord"] },
        { x: 76.6, y: 32.5, t: "Copacul", d: "Este corpul a cărui orientare o determinăm.", k: ["copac"] },
        { x: 59.5, y: 25, t: "Azimutul", d: "Este unghiul măsurat de la nord, în sensul acelor de ceasornic, până la direcția spre copac. Aici azimutul este de 70°.", k: ["unghi"] }
      ] },
    { t: "sim", nume: "azimut" },
    { t: "ext", titlu: "Află mai mult", h: "În astronomie poziția unei stele pe bolta cerească se dă prin două unghiuri: azimutul și înălțimea deasupra orizontului (altitudinea). La fel se determină poziția unui avion. Distanța până la avion se măsoară cu radarul." },
    { t: "exp", titlu: "Experimentează acasă", h: "Așază pe masă o sticlă cu apă și o radieră. Alege colțul mesei drept corp de referință. Măsoară cu rigla distanța până la fiecare obiect și, cu o busolă (sau cu aplicația busolă a telefonului), orientarea lor. Repetă, luând drept corp de referință centrul mesei. Ce s-a schimbat?" },
    { t: "fig", id: "foto-masa", foto: "img/t11-masa.webp", alt: "Experimentul de acasă: poziția sticlei și a radierei față de colțul mesei.", cap: "Experimentul de acasă: poziția sticlei și a radierei față de colțul mesei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 5.5, y: 53, t: "Colțul mesei", d: "Este corpul de referință. De la el măsori ambele distanțe.", k: ["ref"] },
        { x: 38.2, y: 31, t: "Sticla cu apă", d: "Măsoară distanța <i>d</i><sub>1</sub> de la colțul mesei până la sticlă și orientarea ei.", k: ["d1"] },
        { x: 53, y: 41, t: "Radiera", d: "Măsoară distanța <i>d</i><sub>2</sub> de la același colț până la radieră și orientarea ei.", k: ["d2"] },
        { x: 58, y: 61, t: "Rigla", d: "Cu ea măsori distanțele.", k: ["rigla"] },
        { x: 76.5, y: 69, t: "Busola", d: "Așaz-o în colțul mesei: cu ea determini orientarea fiecărui obiect față de nord.", k: ["busola"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: cum spunem unde se află un corp</b> <table class="tab"><tr><th>Situația</th><th>Corpul de referință</th><th>Ce spunem</th></tr><tr><td>Locul la cinema</td><td>ecranul</td><td>„rândul 7, locul 12”</td></tr><tr><td>Apelul la 112 de pe șosea</td><td>orașul de la care se numără bornele</td><td>„kilometrul 14 de la Chișinău, spre Orhei”</td></tr><tr><td>Locația din telefon</td><td>Pământul: ecuatorul și meridianul zero</td><td>latitudinea și longitudinea</td></tr><tr><td>Piesa de pe tabla de șah</td><td>marginile tablei</td><td>„e4”: coloana e, linia 4</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: autobuzul defect", enunt: `Un autobuz merge din Chișinău spre Bălți pe un drum de 130&nbsp;km. A trecut de borna „Chișinău 35&nbsp;km”, a mai mers 12&nbsp;km și s-a defectat. La ce distanță se află față de fiecare oraș?`,
      seDa: [`<i>d</i> = 130&nbsp;km`, `borna: 35&nbsp;km`, `apoi: 12&nbsp;km`], si: [`<i>d</i> = 130&nbsp;000&nbsp;m`],
      pasi: [`Față de Chișinău distanțele se adună: 35&nbsp;km + 12&nbsp;km = 47&nbsp;km = 47&nbsp;000&nbsp;m`, `Până la Bălți rămâne: 130&nbsp;km − 47&nbsp;km = 83&nbsp;km = 83&nbsp;000&nbsp;m`], r: `47&nbsp;km de Chișinău și 83&nbsp;km de Bălți` },
    { t: "exemplu", titlu: "Problemă rezolvată: două bărci văzute de la far", enunt: `De la un far se văd două bărci: prima la 2&nbsp;km, la azimutul 90°, a doua la 1,5&nbsp;km, la azimutul 270°. Ce distanță este între bărci?`,
      seDa: [`<i>d</i><sub>1</sub> = 2&nbsp;km; 90°`, `<i>d</i><sub>2</sub> = 1,5&nbsp;km; 270°`], si: [`<i>d</i><sub>1</sub> = 2000&nbsp;m`, `<i>d</i><sub>2</sub> = 1500&nbsp;m`],
      pasi: [`Azimutul 90° înseamnă est, iar 270° înseamnă vest: bărcile se află în părți opuse față de far.`, `<i>d</i> = <i>d</i><sub>1</sub> + <i>d</i><sub>2</sub> = 2000&nbsp;m + 1500&nbsp;m = 3500&nbsp;m`], r: `<i>d</i> = 3500&nbsp;m = 3,5&nbsp;km` },
    { t: "ret", titlu: "Reține", h: "<p>Poziția unui corp se stabilește întotdeauna față de un <b>corp de referință</b>.</p><p>Ca s-o descrii complet, spui la ce <b>distanță</b> și în ce <b>direcție</b> (orientare) se află corpul.</p>" },
    { t: "concepte", lista: ["corpul fizic", "poziția corpului", "corpul de referință", "distanța", "orientarea", "azimutul", "busola"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este corpul de referință?",
      opt: ["corpul cel mai mare din jur", "corpul în raport cu care se stabilește poziția altor corpuri", "corpul care se mișcă cel mai repede", "orice corp aflat în repaus absolut"], c: 1,
      ex: "Corpul de referință este corpul față de care descriem poziția celorlalte corpuri. El se alege după cum ne este comod." },
    { id: "q2", tip: "af", text: "Poziția unui corp se poate stabili fără să alegem un corp de referință.", c: false, ex: "Fals. „Aproape”, „la stânga”, „la 5&nbsp;m” au sens numai față de un alt corp." },
    { id: "q3", tip: "af", text: "Același corp poate avea poziții diferite față de corpuri de referință diferite.", c: true, ex: "Adevărat. Locul tău din autocar este aproape de ușă, dar departe de volan." },
    { id: "q4", tip: "mult", text: "Bifează ce trebuie să cunoști pentru a stabili poziția unui corp pe teren.",
      opt: ["corpul de referință", "distanța până la corpul de referință", "orientarea față de corpul de referință", "masa corpului", "culoarea corpului"], c: [0, 1, 2],
      ex: "Poziția se dă față de un corp de referință, prin distanță și orientare. Masa și culoarea nu spun unde se află corpul." },
    { id: "q5", tip: "comp", text: "Unghiul măsurat de la direcția nord până la direcția spre corp, în sensul acelor de ceasornic, se numește ___ .", c: ["azimut", "azimutul"], ex: "Azimutul se măsoară în grade, de la 0° la 360°." },
    { id: "q6", tip: "pot", text: "Potrivește fiecare direcție cu azimutul ei.",
      st: ["nord", "est", "sud", "vest"], dr: ["0°", "90°", "180°", "270°"], c: [0, 1, 2, 3] },
    { id: "q7", tip: "unic", text: "Cu ce instrument se determină orientarea unui corp în pădure?",
      opt: ["cu rigla", "cu cronometrul", "cu busola", "cu dinamometrul"], c: 2,
      ex: "Vârful colorat al acului busolei arată nordul. De la nord se măsoară azimutul." },
    { id: "q8", tip: "comp", text: "O casă se află exact la sud de fântână. Azimutul casei față de fântână este ___ grade.", num: true, c: [180], ex: "Sudul are azimutul 180°." },
    { id: "q9", tip: "unic", text: "Pe o bornă kilometrică de pe traseul Chișinău–Orhei scrie pe o față „Chișinău 14&nbsp;km”, iar pe cealaltă „Orhei 34&nbsp;km”. Ce lungime are traseul?",
      opt: ["20&nbsp;km", "34&nbsp;km", "48&nbsp;km", "14&nbsp;km"], c: 2,
      ex: "Borna se află între cele două orașe: 14&nbsp;km + 34&nbsp;km = 48&nbsp;km." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pe traseul Chișinău–Hâncești o bornă arată „Chișinău 8&nbsp;km”, iar alta, mai departe, „Chișinău 30&nbsp;km”. Ce distanță este între cele două borne?",
      cer: [{ l: d, u: "km", v: 22 }],
      indiciu: "Ambele borne arată distanța față de același corp de referință.",
      rez: { seDa: [`${d1} = 8&nbsp;km`, `${d2} = 30&nbsp;km`], si: ["răspunsul se cere în km"], pasi: [`${d} = ${d2} − ${d1} = 30&nbsp;km − 8&nbsp;km = 22&nbsp;km`], r: `${d} = 22&nbsp;km` } },
    { id: "p2", nivel: 1, text: "Un drum de 48&nbsp;km leagă orașele A și B. O mașină se află la 14&nbsp;km de orașul A. La ce distanță se află ea de orașul B?",
      cer: [{ l: d, u: "km", v: 34 }],
      indiciu: "Mașina este pe drum, între cele două orașe.",
      rez: { seDa: ["l = 48&nbsp;km", `${d1} = 14&nbsp;km`], si: ["răspunsul se cere în km"], pasi: [`${d} = l − ${d1} = 48&nbsp;km − 14&nbsp;km = 34&nbsp;km`], r: `${d} = 34&nbsp;km` } },
    { id: "p3", nivel: 2, text: "Copacul se află față de școală la azimutul 70°. Ce azimut are școala față de copac?",
      cer: [{ l: "A", u: "°", v: 250 }],
      indiciu: "Direcția inversă face cu direcția dată un unghi de 180°.",
      rez: { seDa: ["A<sub>1</sub> = 70°"], si: ["unghiul se dă în grade"], pasi: ["Direcția de la copac spre școală este opusă direcției de la școală spre copac, deci diferă cu 180°.", "A<sub>2</sub> = 70° + 180° = 250°"], r: "A<sub>2</sub> = 250°" } },
    { id: "p4", nivel: 2, text: "Un drumeț pleacă din tabără și merge 600&nbsp;m spre nord, apoi 800&nbsp;m spre est. Cât drum a parcurs? La ce distanță în linie dreaptă se află de tabără?",
      cer: [{ l: d, u: "m", v: 1400 }, { l: "s", u: "m", v: 1000 }],
      indiciu: "Cele două porțiuni sunt perpendiculare. Pentru distanța în linie dreaptă folosește teorema lui Pitagora.",
      rez: { seDa: [`${d1} = 600&nbsp;m (nord)`, `${d2} = 800&nbsp;m (est)`], si: ["datele sunt în SI"], pasi: [`${d} = ${d1} + ${d2} = 600&nbsp;m + 800&nbsp;m = 1400&nbsp;m`, "s = √(600² + 800²)&nbsp;m = √1&nbsp;000&nbsp;000&nbsp;m = 1000&nbsp;m"], r: `${d} = 1400&nbsp;m; s = 1000&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Pe o hartă cu scara 1&nbsp;:&nbsp;50&nbsp;000 (1&nbsp;cm pe hartă înseamnă 50&nbsp;000&nbsp;cm pe teren), fântâna se află la 6&nbsp;cm de școală. Care este distanța reală, în metri și în kilometri?",
      cer: [{ l: d, u: "m", v: 3000 }],
      indiciu: "50&nbsp;000&nbsp;cm = 500&nbsp;m.",
      rez: { seDa: ["scara 1&nbsp;:&nbsp;50&nbsp;000", "l<sub>h</sub> = 6&nbsp;cm"], si: ["1&nbsp;cm pe hartă → 500&nbsp;m pe teren"], pasi: [`${d} = 6 × 500&nbsp;m = 3000&nbsp;m = 3&nbsp;km`], r: `${d} = 3000&nbsp;m = 3&nbsp;km` } },
    { id: "p6", nivel: 3, text: "Un drumeț a mers 4&nbsp;km spre sud, apoi 3&nbsp;km spre vest și încă 2&nbsp;km spre nord. Ce drum a parcurs? La ce distanță în linie dreaptă se află de locul de plecare?",
      cer: [{ l: d, u: "km", v: 9 }, { l: "s", u: "km", v: 3.61, tol: 0.02 }],
      indiciu: "Sudul și nordul se compensează parțial: drumețul ajunge cu 2&nbsp;km mai la sud și cu 3&nbsp;km mai la vest.",
      rez: { seDa: ["4&nbsp;km (sud)", "3&nbsp;km (vest)", "2&nbsp;km (nord)"], si: ["răspunsul se cere în km"], pasi: [`${d} = 4&nbsp;km + 3&nbsp;km + 2&nbsp;km = 9&nbsp;km`, "Spre sud a rămas 4&nbsp;km − 2&nbsp;km = 2&nbsp;km, spre vest 3&nbsp;km.", "s = √(2² + 3²)&nbsp;km = √13&nbsp;km ≈ 3,61&nbsp;km"], r: `${d} = 9&nbsp;km; s ≈ 3,6&nbsp;km` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "Pământul se rotește în jurul Soarelui, mașinile merg pe șosele, apa curge în râu. Dar tu, care stai în bancă, te miști sau nu? Afli ce este mișcarea mecanică și de ce răspunsul depinde de corpul de referință ales.",
  invata: [
    { t: "p", h: "În natură găsim multe corpuri care se mișcă: Pământul și celelalte planete se rotesc în jurul Soarelui, Luna se rotește în jurul Pământului, avioanele și păsările zboară, trenurile și mașinile merg, apa curge. Elementul comun este <b>mișcarea</b>." },
    { t: "fig", id: "foto-vale", foto: "img/t12-vale.webp", alt: "Corpuri în mișcare și în repaus față de malul râului.", cap: "Corpuri în mișcare și în repaus față de malul râului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 64, y: 47, t: "Trenul", d: "Își schimbă poziția față de pod și față de mal: este în mișcare.", k: ["tren"] },
        { x: 67, y: 24, t: "Barza", d: "Zboară: poziția ei față de copacii de pe mal se schimbă în timp.", k: ["barza"] },
        { x: 47, y: 76, t: "Apa râului", d: "Curge: își schimbă poziția față de maluri.", k: ["rau"] },
        { x: 36.5, y: 57.5, t: "Podul", d: "Nu își schimbă poziția față de mal: este în repaus față de mal. Față de tren însă, podul se mișcă.", k: ["pod"] }
      ] },
    { t: "def", titlu: "Mișcarea mecanică", h: "<p>Schimbarea în timp a poziției unui corp în raport cu alte corpuri se numește <b>mișcare mecanică</b>.</p><p>Mișcarea mecanică este cel mai simplu tip de mișcare din lumea înconjurătoare.</p>" },
    { t: "def", titlu: "Mișcare și repaus", h: "<p>Cât timp corpul își schimbă poziția față de corpul de referință ales, spunem că el se află în <b>stare de mișcare</b>. Un corp în mișcare, la care nu ținem seama de proprietățile lui, se mai numește <b>mobil</b>.</p><p>Când poziția corpului nu se schimbă față de corpul de referință ales, spunem că el se află în <b>stare de repaus</b>.</p>" },
    { t: "fig", id: "relativ", cap: "Pasagerul stă în repaus față de autobuz, dar se mișcă față de copac. Folosește săgețile.", pasi: [
        { t: "La ora 9:00 autobuzul trece pe lângă copac. Pasagerul stă pe scaunul lui.", on: ["copac", "t1", "m1"], ascunde: ["t2", "m2", "fata", "bus"] },
        { t: "La ora 9:01 autobuzul a plecat mai departe. Pasagerul este tot pe scaunul lui.", on: ["copac", "t1", "t2", "m1", "m2"], ascunde: ["fata", "bus"] },
        { t: "Față de <b>autobuz</b> poziția pasagerului nu s-a schimbat: el este în <b>repaus</b>. Față de <b>copac</b> distanța a crescut: pasagerul este în <b>mișcare</b>.", on: ["copac", "t1", "t2", "m1", "m2", "fata", "bus"], ascunde: [] }
      ] },
    { t: "ret", titlu: "Concluzie", h: "<p>Unul și același corp poate fi, în același timp, în mișcare față de un corp de referință și în repaus față de altul. <b>Mișcarea și repausul sunt relative.</b> Aceasta este <b>relativitatea mișcării</b>.</p>" },
    { t: "sim", nume: "relativ" },
    { t: "stop", q: "Stai pe un scaun în clasă. Față de care corp te miști?",
      opt: ["față de bancă", "față de tablă", "față de Soare", "față de colegul de bancă"], c: 2,
      ex: "Împreună cu clasa și cu tot Pământul, te rotești în jurul Soarelui. Față de bancă, tablă și coleg stai în repaus.",
      indiciu: "Gândește-te ce corpuri se mișcă împreună cu tine." },
    { t: "fig", id: "foto-clasa", foto: "img/t12-clasa.webp", alt: "Același elev, privit față de bancă, de tablă și de Soare.", cap: "Același elev, privit față de bancă, de tablă și de Soare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 75, y: 59, t: "Elevul", d: "Este corpul a cărui stare o descriem. Răspunsul depinde de corpul de referință ales.", k: ["elev"] },
        { x: 53, y: 61, t: "Față de bancă: repaus", d: "Distanța dintre elev și bancă nu se schimbă.", k: ["banca"] },
        { x: 56, y: 36, t: "Față de tablă: repaus", d: "Nici poziția elevului față de tablă nu se schimbă, cât timp el stă pe scaun.", k: ["tabla"] },
        { x: 15, y: 27, t: "Față de Soare: mișcare", d: "Elevul, banca și tabla se mișcă împreună cu Pământul în jurul Soarelui.", k: ["soare"] }
      ] },
    { t: "p", h: "Schimbarea poziției are loc într-un anumit <b>interval de timp</b>. De exemplu, un automobil care pleacă din Chișinău spre Hâncești ajunge la kilometrul 8 după 10&nbsp;min. Intervalele de timp se măsoară cu <b>cronometrul</b>, care le măsoară cu mare precizie." },
    { t: "def", titlu: "Sistemul de referință", h: "<p>Ansamblul format din corpul de referință și instrumentele de măsurat distanțe, unghiuri și intervale de timp se numește <b>sistem de referință</b> (SR).</p><p>Sistem de referință = corp de referință + instrumente pentru distanțe și unghiuri (rigla, ruleta, busola) + instrument pentru timp (ceasul, cronometrul).</p>" },
    { t: "fig", id: "foto-sistem", foto: "img/t12-sistem.webp", alt: "Un sistem de referință: corpul de referință și instrumentele de măsură.", cap: "Un sistem de referință: corpul de referință și instrumentele de măsură. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.5, y: 56, t: "Corpul de referință", d: "Cubul de lemn. Față de el stabilim poziția mașinuței.", k: ["ref"] },
        { x: 49, y: 40, t: "Ruleta", d: "Măsoară distanța de la cub până la mașinuță.", k: ["ruleta"] },
        { x: 50.5, y: 75, t: "Busola", d: "Arată orientarea: unghiul dintre direcția nord și direcția spre mașinuță.", k: ["busola"] },
        { x: 76, y: 63, t: "Cronometrul", d: "Măsoară intervalul de timp în care mașinuța își schimbă poziția.", k: ["crono"] },
        { x: 84, y: 18.5, t: "Mobilul", d: "Mașinuța este corpul a cărui mișcare o studiem. Ea nu face parte din sistemul de referință.", k: ["mobil"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Pune o radieră pe o carte și trage încet cartea pe masă. Radiera se mișcă sau stă în repaus? Răspunde de două ori: o dată față de carte, o dată față de masă." },
    { t: "fig", id: "foto-carte", foto: "img/t12-carte.webp", alt: "Radiera de pe carte: verifică-ți răspunsul după ce ai făcut experimentul.", cap: "Radiera de pe carte: verifică-ți răspunsul după ce ai făcut experimentul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 36.7, y: 48, t: "Radiera", d: "Este corpul studiat. Starea ei depinde de corpul de referință ales.", k: ["radiera"] },
        { x: 20, y: 40, t: "Față de carte: repaus", d: "Radiera rămâne în același loc pe carte, chiar dacă tragi cartea.", k: ["cartea"] },
        { x: 80, y: 22, t: "Față de masă: mișcare", d: "Distanța dintre radieră și marginea mesei se schimbă în timp.", k: ["masa"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: mișcare sau repaus?</b> <table class="tab"><tr><th>Corpul</th><th>Se mișcă față de</th><th>Stă în repaus față de</th></tr><tr><td>Pasagerul așezat în tren</td><td>peron, copaci</td><td>scaun, vagon</td></tr><tr><td>Paharul de pe măsuța din avion</td><td>Pământ</td><td>măsuță</td></tr><tr><td>Omul care stă pe scara rulantă</td><td>pereții magazinului</td><td>treapta pe care stă</td></tr><tr><td>Satelitul de televiziune</td><td>Soare</td><td>antena de pe casă</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: drumul spre școală", enunt: `Autobuzul pleacă din stație la 7:35 și ajunge la școală la 7:52. Prima lecție începe la 8:00. Cât durează drumul și cât timp rămâne până la lecție?`,
      seDa: [`plecarea: 7:35`, `sosirea: 7:52`, `lecția: 8:00`], si: [`1&nbsp;min = 60&nbsp;s`],
      pasi: [`<i>t</i><sub>1</sub> = 7:52 − 7:35 = 17&nbsp;min = 17 × 60&nbsp;s = 1020&nbsp;s`, `<i>t</i><sub>2</sub> = 8:00 − 7:52 = 8&nbsp;min = 8 × 60&nbsp;s = 480&nbsp;s`], r: `drumul: 1020&nbsp;s (17&nbsp;min); rămân 480&nbsp;s (8&nbsp;min)` },
    { t: "exemplu", titlu: "Problemă rezolvată: pe scara rulantă", enunt: `În timp ce scara rulantă înaintează cu 12&nbsp;m, Ana stă pe treaptă, iar Ion urcă pe trepte, în sensul mișcării, încă 3&nbsp;m. Cu cât s-a deplasat fiecare față de scară și față de pereții magazinului?`,
      seDa: [`scara: 12&nbsp;m`, `Ion pe scară: 3&nbsp;m`], si: [`datele sunt în SI`],
      pasi: [`Ana: 0&nbsp;m față de scară (este în repaus) și 12&nbsp;m față de pereți`, `Ion: 3&nbsp;m față de scară și 12&nbsp;m + 3&nbsp;m = 15&nbsp;m față de pereți`], r: `Ana: 0 și 12&nbsp;m; Ion: 3&nbsp;m și 15&nbsp;m` },
    { t: "ret", titlu: "Reține", h: "<p><b>Mișcarea mecanică</b> este schimbarea în timp a poziției unui corp față de alte corpuri.</p><p>Starea de mișcare sau de repaus depinde de corpul de referință ales.</p><p>Sistemul de referință cuprinde corpul de referință și instrumentele pentru măsurarea distanțelor, unghiurilor și intervalelor de timp.</p>" },
    { t: "marimi", lista: ["t"] },
    { t: "concepte", lista: ["mișcarea mecanică", "starea de mișcare", "starea de repaus", "mobilul", "relativitatea mișcării", "intervalul de timp", "cronometrul", "sistemul de referință"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este mișcarea mecanică?",
      opt: ["schimbarea formei corpului", "schimbarea în timp a poziției corpului față de alte corpuri", "schimbarea temperaturii corpului", "orice deplasare a moleculelor"], c: 1,
      ex: "Mișcarea mecanică înseamnă că poziția corpului față de alte corpuri se schimbă în timp." },
    { id: "q2", tip: "af", text: "Un corp poate fi, în același timp, în mișcare față de un corp și în repaus față de altul.", c: true, ex: "Adevărat. Pasagerul stă în repaus față de autobuz și se mișcă față de drum." },
    { id: "q3", tip: "af", text: "Există corpuri care sunt în repaus față de orice corp de referință.", c: false, ex: "Fals. Pentru orice corp se poate găsi un corp de referință față de care el se mișcă: de exemplu, Soarele." },
    { id: "q4", tip: "mult", text: "Bifează ce face parte dintr-un sistem de referință.",
      opt: ["corpul de referință", "instrumentul pentru măsurarea distanțelor", "instrumentul pentru măsurarea timpului", "cântarul", "termometrul"], c: [0, 1, 2],
      ex: "Sistemul de referință cuprinde corpul de referință și instrumentele pentru distanțe, unghiuri și timp." },
    { id: "q5", tip: "comp", text: "Corpul aflat în mișcare, la care nu ținem seama de proprietățile lui, se numește ___ .", c: ["mobil", "mobilul"], ex: "În fizică orice corp în mișcare poate fi numit mobil: o mașină, o minge, un om." },
    { id: "q6", tip: "pot", text: "Mașina trece pe lângă o benzinărie. Potrivește fiecare corp cu starea lui față de mașină.",
      st: ["șoferul", "benzinăria", "scaunul din mașină", "copacul de lângă drum"], dr: ["repaus", "mișcare"], c: [0, 1, 0, 1] },
    { id: "q7", tip: "unic", text: "Cu ce instrument se măsoară cel mai precis intervalul de timp în care o bilă se rostogolește pe un jgheab?",
      opt: ["cu ruleta", "cu cronometrul", "cu busola", "cu calendarul"], c: 1, ex: "Cronometrul măsoară intervale de timp cu precizie de sutimi de secundă." },
    { id: "q8", tip: "unic", text: "Doi elevi se ceartă. Unul spune că unele corpuri sunt în repaus, celălalt că toate corpurile din Univers se mișcă. Cine are dreptate?",
      opt: ["primul", "al doilea", "amândoi, dacă spun față de ce corp", "niciunul"], c: 2,
      ex: "Starea de mișcare sau de repaus are sens numai față de un corp de referință. Banca stă în repaus față de clasă, dar se mișcă față de Soare." },
    { id: "q9", tip: "comp", text: "Un automobil pleacă din Chișinău la ora 9:00 și ajunge la kilometrul 30 la ora 9:35. Intervalul de timp este ___ min.", num: true, c: [35], ex: "9:35 − 9:00 = 35&nbsp;min." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un automobil a trecut pe lângă indicatorul de la ieșirea din oraș la ora 9:00 și a ajuns la kilometrul 8 la ora 9:10. Cât a durat mișcarea? Exprimă rezultatul în minute și în secunde.",
      cer: [{ l: t, u: "s", v: 600 }],
      indiciu: "1&nbsp;min = 60&nbsp;s.",
      rez: { seDa: ["ora 9:00", "ora 9:10"], si: ["1&nbsp;min = 60&nbsp;s"], pasi: [`${t} = 9:10 − 9:00 = 10&nbsp;min`, `${t} = 10 × 60&nbsp;s = 600&nbsp;s`], r: `${t} = 10&nbsp;min = 600&nbsp;s` } },
    { id: "p2", nivel: 1, text: "Un tren pleacă din gară la 7:45 și ajunge la destinație la 10:15. Cât durează călătoria, în ore și minute? Câte secunde înseamnă aceasta?",
      cer: [{ l: t, u: "s", v: 9000 }],
      indiciu: "De la 7:45 la 10:15 sunt 2&nbsp;h și 30&nbsp;min.",
      rez: { seDa: ["plecarea 7:45", "sosirea 10:15"], si: ["1&nbsp;h = 3600&nbsp;s; 1&nbsp;min = 60&nbsp;s"], pasi: [`${t} = 10:15 − 7:45 = 2&nbsp;h 30&nbsp;min`, `${t} = 2 × 3600&nbsp;s + 30 × 60&nbsp;s = 7200&nbsp;s + 1800&nbsp;s = 9000&nbsp;s`], r: `${t} = 2&nbsp;h 30&nbsp;min = 9000&nbsp;s` } },
    { id: "p3", nivel: 2, text: "Un elev merge spre ușa vagonului unui tren care stă în gară. În 10&nbsp;s el parcurge 8&nbsp;m. Cu cât s-a deplasat elevul față de peron? Dar față de vagon? Ce se schimbă dacă trenul ar fi în mers?",
      cer: [{ l: d1, u: "m", v: 8 }, { l: d2, u: "m", v: 8 }],
      indiciu: "Când trenul stă, vagonul este în repaus față de peron.",
      rez: { seDa: [`${d} = 8&nbsp;m (prin vagon)`, `${t} = 10&nbsp;s`], si: ["datele sunt în SI"], pasi: ["Vagonul stă în repaus față de peron, deci deplasarea față de peron și față de vagon este aceeași.", `${d1} = ${d2} = 8&nbsp;m`, "Dacă trenul ar merge, față de peron elevul s-ar deplasa mai mult sau mai puțin, după sensul în care merge, dar față de vagon tot cu 8&nbsp;m."], r: `${d1} = 8&nbsp;m; ${d2} = 8&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Luna face o rotație completă în jurul Pământului în aproximativ 27 de zile. Câte ore și câte secunde înseamnă aceasta?",
      cer: [{ l: t, u: "h", v: 648 }, { l: t2, u: "s", v: 2332800 }],
      indiciu: "O zi are 24&nbsp;h, iar o oră are 3600&nbsp;s.",
      rez: { seDa: [`${t} = 27 zile`], si: ["1 zi = 24&nbsp;h; 1&nbsp;h = 3600&nbsp;s"], pasi: [`${t} = 27 × 24&nbsp;h = 648&nbsp;h`, `${t} = 648 × 3600&nbsp;s = 2&nbsp;332&nbsp;800&nbsp;s`], r: `${t} = 648&nbsp;h ≈ 2,33 · 10<sup>6</sup>&nbsp;s` } },
    { id: "p5", nivel: 2, text: "Un biciclist pleacă la 8:20 și ajunge la 9:05. Altul pleacă la 8:40 pe același drum și ajunge la 9:15. Care a mers mai mult timp și cu câte minute?",
      cer: [{ l: t1, u: "min", v: 45 }, { l: t2, u: "min", v: 35 }],
      indiciu: "Calculează separat durata fiecărei mișcări.",
      rez: { seDa: ["8:20 → 9:05", "8:40 → 9:15"], si: ["răspunsul se cere în minute"], pasi: [`${t1} = 9:05 − 8:20 = 45&nbsp;min`, `${t2} = 9:15 − 8:40 = 35&nbsp;min`, `${t1} − ${t2} = 10&nbsp;min`], r: `primul, cu 10&nbsp;min mai mult (${t1} = 45&nbsp;min, ${t2} = 35&nbsp;min)` } },
    { id: "p6", nivel: 3, text: "Două mașini merg una lângă alta pe autostradă, cu aceeași viteză, 25&nbsp;s. Distanța dintre ele rămâne 3&nbsp;m. Cu cât se deplasează a doua mașină față de prima în acest timp? Dar față de șosea, dacă fiecare mașină parcurge 700&nbsp;m?",
      cer: [{ l: d1, u: "m", v: 0 }, { l: d2, u: "m", v: 700 }],
      indiciu: "Dacă distanța dintre mașini nu se schimbă, una stă în repaus față de cealaltă.",
      rez: { seDa: [`${t} = 25&nbsp;s`, "distanța dintre mașini 3&nbsp;m tot timpul", "fiecare parcurge 700&nbsp;m"], si: ["datele sunt în SI"], pasi: ["Poziția mașinii a doua față de prima nu se schimbă, deci ea este în repaus față de prima.", `${d1} = 0&nbsp;m`, `Față de șosea fiecare mașină se mișcă: ${d2} = 700&nbsp;m`], r: `${d1} = 0; ${d2} = 700&nbsp;m` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "Când urmărești un avion sus pe cer, îl vezi ca pe un punct. Când el aterizează, vezi aripile, roțile și ușile. Afli când un corp poate fi socotit punct, ce este traiectoria și ce înțelegem prin drum parcurs.",
  invata: [
    { t: "p", h: "Mișcarea unui corp poate fi complicată: roțile se rotesc, ușile se deschid, oamenii merg prin vagon. Ca s-o descriem ușor, facem unele simplificări. Un automobil lung de 4&nbsp;m parcurge 100&nbsp;km: distanța este de 25&nbsp;000 de ori mai mare decât lungimea lui. Distanța de la Pământ la Soare este de circa 25&nbsp;000 de ori mai mare decât raza Pământului. În asemenea cazuri dimensiunile corpului pot fi neglijate." },
    { t: "def", titlu: "Punctul material", h: "<p>Corpul ale cărui dimensiuni pot fi neglijate în condițiile date se numește <b>punct material</b>.</p><p>Același corp poate fi punct material într-o situație și nu poate fi în alta. Nava de pe mare este un punct pe hartă, dar când trece pe sub un pod îi contează înălțimea.</p>" },
    { t: "fig", id: "foto-nava", foto: "img/t13-nava.webp", alt: "Aceeași navă poate fi punct material într-o situație și nu poate fi în alta.", cap: "Aceeași navă poate fi punct material într-o situație și nu poate fi în alta. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19, y: 46, t: "Punct material", d: "Pe mare, nava parcurge sute de kilometri. Față de acest drum, dimensiunile ei pot fi neglijate.", k: ["punct"] },
        { x: 89, y: 56, t: "Înălțimea contează", d: "Nava încape sub pod numai dacă este mai scundă decât spațiul liber de sub el. Înălțimea ei nu mai poate fi neglijată.", k: ["inalt"] },
        { x: 59.5, y: 56, t: "Nu este punct material", d: "Când trece pe sub pod, ne interesează dimensiunile navei, deci nu o putem înlocui cu un punct.", k: ["corp"] }
      ] },
    { t: "stop", q: "În care situație Pământul poate fi considerat punct material?",
      opt: ["când calculăm drumul lui în jurul Soarelui", "când măsurăm înălțimea unui munte", "când alegem traseul de la școală la casă", "când studiem mișcarea apei într-un râu"], c: 0,
      ex: "Față de distanța până la Soare, de circa 150 de milioane de km, dimensiunile Pământului se pot neglija. În celelalte situații ne interesează tocmai locurile de pe suprafața lui.",
      indiciu: "Compară dimensiunile Pământului cu distanțele din fiecare situație." },
    { t: "p", h: "Orice corp se mișcă în spațiu de-a lungul unei linii. Vârful pixului lasă pe foaie urma liniei pe care s-a mișcat. Avionul cu reacție lasă pe cer o dâră albă." },
    { t: "fig", id: "foto-avion", foto: "img/t13-avion.webp", alt: "Dâra albă arată traiectoria avionului.", cap: "Dâra albă arată traiectoria avionului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 58.7, y: 28, t: "Avionul", d: "Este corpul în mișcare. Văzut de la mare distanță, pare un punct.", k: ["corp"] },
        { x: 16, y: 50.5, t: "Traiectoria rectilinie", d: "Dâra albă arată linia pe care s-a mișcat avionul. Aici ea este o linie dreaptă, deci mișcarea este rectilinie.", k: ["dara"] }
      ] },
    { t: "def", titlu: "Traiectoria", h: "<p>Linia descrisă de corp în timpul mișcării se numește <b>traiectorie</b>.</p><p>Dacă traiectoria este o linie dreaptă, mișcarea se numește <b>rectilinie</b>. Dacă traiectoria este o linie curbă, mișcarea se numește <b>curbilinie</b>.</p><p>Cel mai simplu caz de mișcare curbilinie este <b>mișcarea circulară</b>: traiectoria este un cerc, ca la vârful acului unui ceasornic.</p>" },
    { t: "fig", id: "foto-ceas", foto: "img/t13-ceas.webp", alt: "Vârful secundarului se mișcă pe un cerc.", cap: "Vârful secundarului se mișcă pe un cerc. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 42, y: 77, t: "Vârful secundarului", d: "Este punctul a cărui mișcare o urmărim.", k: ["varf"] },
        { x: 53.5, y: 46, t: "Centrul cercului", d: "Distanța de la centru până la vârful acului rămâne aceeași. Ea este raza cercului.", k: ["centru"] },
        { x: 66.5, y: 37, t: "Traiectoria: un cerc", d: "Vârful descrie un cerc, în sensul săgeții. Este cea mai simplă mișcare curbilinie: mișcarea circulară.", k: ["cerc"] }
      ] },
    { t: "fig", id: "traiectorii", foto: "img/s-camp.webp", cap: "De la A la B se poate ajunge pe traiectorii diferite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27, y: 10, t: "Traiectorie curbilinie", d: "Automobilul merge pe un drum cotit. Drumul lui parcurs este lungimea acestei linii curbe.", k: ["curba"] },
        { x: 37, y: 65, t: "Traiectorie rectilinie", d: "Biciclistul merge pe o cărare dreaptă. Drumul lui parcurs este lungimea segmentului AB, mai mic decât drumul automobilului.", k: ["dreapta"] }
      ] },
    { t: "def", titlu: "Drumul parcurs", h: `<p>Lungimea traiectoriei se numește <b>drum parcurs</b> (distanță parcursă) și se notează ${d}.</p><p>Unitatea drumului parcurs în SI este <b>metrul</b> (m). Se folosesc și kilometrul (1&nbsp;km = 1000&nbsp;m) și centimetrul (1&nbsp;cm = 0,01&nbsp;m).</p>` },
    { t: "p", h: "Pentru a ajunge din A în B, corpurile se pot deplasa pe traiectorii diferite și parcurg drumuri diferite. Cel mai scurt drum este pe linie dreaptă." },
    { t: "sim", nume: "traiectorie" },
    { t: "stop", q: "Un elev fuge de 3 ori în jurul unui stadion cu turul de 400&nbsp;m și se oprește la start. Ce drum a parcurs?",
      opt: ["0&nbsp;m", "400&nbsp;m", "1200&nbsp;m", "3&nbsp;m"], c: 2,
      ex: "Drumul parcurs este lungimea traiectoriei: 3 × 400&nbsp;m = 1200&nbsp;m, chiar dacă elevul s-a întors în locul de plecare.",
      indiciu: "Drumul parcurs nu depinde de locul în care s-a oprit elevul." },
    { t: "fig", id: "foto-stadion", foto: "img/t13-stadion.webp", alt: "Turul stadionului pe culoarul interior: 400 m.", cap: "Turul stadionului pe culoarul interior: 400&nbsp;m. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 66.8, y: 84, t: "Startul și sosirea", d: "Elevul pleacă din acest loc și se oprește tot aici.", k: ["start"] },
        { x: 50, y: 17, t: "Un tur", d: "Lungimea unui tur pe culoarul interior este de 400&nbsp;m. Săgețile arată sensul alergării.", k: ["tur"] },
        { x: 50, y: 47, t: "Trei tururi", d: "Drumul parcurs este de 3 × 400&nbsp;m = 1200&nbsp;m. Distanța în linie dreaptă dintre start și locul opririi este însă 0&nbsp;m.", k: ["trei"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Pe o hartă (sau într-o aplicație cu hărți) alege două localități. Măsoară cu o ață lungimea drumului auto dintre ele și apoi lungimea segmentului drept dintre ele. Transformă ambele lungimi în kilometri cu ajutorul scării hărții și compară-le." },
    { t: "fig", id: "foto-harta", foto: "img/t13-harta.webp", alt: "Drumul măsurat cu ața este mai lung decât segmentul drept.", cap: "Drumul măsurat cu ața este mai lung decât segmentul drept. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 15.5, y: 39.5, t: "Localitatea A", d: "De aici pornește automobilul.", k: ["a"] },
        { x: 84.5, y: 53, t: "Localitatea B", d: "Aici ajunge automobilul.", k: ["b"] },
        { x: 40, y: 41, t: "Drumul parcurs", d: "Ața urmează toate curbele șoselei. Întinde ața pe riglă: lungimea ei este drumul de pe hartă.", k: ["drum"] },
        { x: 60, y: 47, t: "Segmentul drept", d: "Este cea mai scurtă linie dintre A și B, mai scurtă decât drumul pe șosea.", k: ["segment"] },
        { x: 55, y: 76, t: "Rigla", d: "Cu ea măsori ața întinsă și segmentul, în centimetri. Cu ajutorul scării hărții transformi rezultatele în kilometri.", k: ["rigla"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce traiectorie descriu corpurile?</b> <table class="tab"><tr><th>Corpul</th><th>Traiectoria</th><th>Mișcarea</th></tr><tr><td>Cabina liftului</td><td>segment vertical</td><td>rectilinie</td></tr><tr><td>Cabina roții panoramice</td><td>cerc</td><td>circulară</td></tr><tr><td>Mingea aruncată la coș</td><td>arc</td><td>curbilinie</td></tr><tr><td>Automobilul în curbă</td><td>linie curbă, ca drumul</td><td>curbilinie</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: roata bicicletei", enunt: `Computerul de bicicletă numără rotațiile roții. Roata are diametrul de 70&nbsp;cm și a făcut 500 de rotații. Ce drum a parcurs bicicleta? (π ≈ 3,14)`,
      seDa: [`<i>D</i> = 70&nbsp;cm`, `<i>n</i> = 500`], si: [`<i>D</i> = 0,7&nbsp;m`],
      pasi: [`La o rotație bicicleta înaintează cu lungimea roții: π · <i>D</i> = 3,14 × 0,7&nbsp;m = 2,198&nbsp;m`, `${q("dp")} = 500 × 2,198&nbsp;m = 1099&nbsp;m`], r: `${q("dp")} = 1099&nbsp;m ≈ 1,1&nbsp;km` },
    { t: "exemplu", titlu: "Problemă rezolvată: drumul liftului", enunt: `Distanța dintre două etaje vecine este de 3&nbsp;m. Liftul urcă de la etajul 1 la etajul 8, apoi coboară la etajul 5. Ce drum a parcurs și la ce distanță se află de locul de plecare?`,
      seDa: [`un etaj: 3&nbsp;m`, `1 → 8 → 5`], si: [`datele sunt în SI`],
      pasi: [`Urcă 7 etaje: 7 × 3&nbsp;m = 21&nbsp;m. Coboară 3 etaje: 3 × 3&nbsp;m = 9&nbsp;m`, `${q("dp")} = 21&nbsp;m + 9&nbsp;m = 30&nbsp;m`, `De la etajul 1 la etajul 5 sunt 4 etaje: 4 × 3&nbsp;m = 12&nbsp;m`], r: `drumul: 30&nbsp;m; distanța: 12&nbsp;m` },
    { t: "ret", titlu: "Reține", h: "<p><b>Punctul material</b> este corpul ale cărui dimensiuni pot fi neglijate în condițiile date.</p><p><b>Traiectoria</b> este linia descrisă de corp; după forma ei, mișcarea este rectilinie sau curbilinie.</p><p><b>Drumul parcurs</b> este lungimea traiectoriei. Se măsoară în metri.</p>" },
    { t: "marimi", lista: ["dp"] },
    { t: "concepte", lista: ["punctul material", "traiectoria", "mișcarea rectilinie", "mișcarea curbilinie", "mișcarea circulară", "drumul parcurs"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este traiectoria?",
      opt: ["distanța dintre punctul de plecare și cel de sosire", "linia descrisă de corp în timpul mișcării", "timpul mișcării", "viteza corpului"], c: 1,
      ex: "Traiectoria este linia de-a lungul căreia se mișcă corpul." },
    { id: "q2", tip: "comp", text: "Lungimea traiectoriei se numește ___ parcurs.", c: ["drum", "drumul", "distanță", "distanta"], ex: "Drumul parcurs (distanța parcursă) este lungimea traiectoriei." },
    { id: "q3", tip: "af", text: "Un camion poate fi considerat punct material când calculăm durata drumului Chișinău–Bălți.", c: true, ex: "Adevărat. Lungimea camionului este foarte mică față de distanța de peste 100&nbsp;km." },
    { id: "q4", tip: "af", text: "Un camion poate fi considerat punct material când îl parcăm în garaj.", c: false, ex: "Fals. La parcare contează tocmai lungimea și lățimea lui." },
    { id: "q5", tip: "pot", text: "Potrivește fiecare mișcare cu tipul ei după traiectorie.",
      st: ["mărul care cade din pom", "vârful acului ceasornicului", "mingea aruncată oblic", "liftul care urcă"], dr: ["rectilinie", "circulară", "curbilinie"], c: [0, 1, 2, 0] },
    { id: "q6", tip: "comp", text: "Unitatea drumului parcurs în SI este ___ (scrie unitatea prescurtat).", c: ["m", "metru", "metrul"], ex: "Drumul se măsoară în metri." },
    { id: "q7", tip: "mult", text: "Bifează exemplele de mișcare curbilinie.",
      opt: ["Pământul în jurul Soarelui", "un tren pe o linie dreaptă", "o minge aruncată spre coș", "roata morii de vânt", "o pietricică lăsată să cadă"], c: [0, 2, 3],
      ex: "Pământul, mingea aruncată spre coș și punctele de pe aripile morii se mișcă pe linii curbe. Trenul pe linie dreaptă și pietricica în cădere se mișcă rectiliniu." },
    { id: "q8", tip: "comp", text: "2,5&nbsp;km = ___ m.", num: true, c: [2500], ex: "1&nbsp;km = 1000&nbsp;m, deci 2,5&nbsp;km = 2500&nbsp;m." },
    { id: "q9", tip: "unic", text: "Un drumeț merge 4&nbsp;km spre sud, apoi 3&nbsp;km spre vest. Ce drum a parcurs?",
      opt: ["1&nbsp;km", "5&nbsp;km", "7&nbsp;km", "12&nbsp;km"], c: 2,
      ex: "Drumul parcurs este suma lungimilor porțiunilor: 4&nbsp;km + 3&nbsp;km = 7&nbsp;km. Distanța în linie dreaptă până la locul de plecare ar fi 5&nbsp;km." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Exprimă în metri: 3,2&nbsp;km și 45&nbsp;cm.",
      cer: [{ l: d1, u: "m", v: 3200 }, { l: d2, u: "m", v: 0.45 }],
      indiciu: "1&nbsp;km = 1000&nbsp;m; 1&nbsp;cm = 0,01&nbsp;m.",
      rez: { seDa: [`${d1} = 3,2&nbsp;km`, `${d2} = 45&nbsp;cm`], si: ["1&nbsp;km = 1000&nbsp;m; 1&nbsp;cm = 0,01&nbsp;m"], pasi: [`${d1} = 3,2 × 1000&nbsp;m = 3200&nbsp;m`, `${d2} = 45 × 0,01&nbsp;m = 0,45&nbsp;m`], r: `${d1} = 3200&nbsp;m; ${d2} = 0,45&nbsp;m` } },
    { id: "p2", nivel: 1, text: "Un elev înconjoară de 5 ori terenul de sport cu lungimea turului de 250&nbsp;m. Ce drum a parcurs, în metri și în kilometri?",
      cer: [{ l: d, u: "m", v: 1250 }],
      indiciu: "La fiecare tur se parcurge aceeași lungime.",
      rez: { seDa: ["n = 5 tururi", "l = 250&nbsp;m"], si: ["datele sunt în SI"], pasi: [`${d} = n · l = 5 × 250&nbsp;m = 1250&nbsp;m = 1,25&nbsp;km`], r: `${d} = 1250&nbsp;m = 1,25&nbsp;km` } },
    { id: "p3", nivel: 2, text: "Vârful acului minutar al unui ceas are distanța de 10&nbsp;cm până la ax. Ce drum parcurge vârful într-o oră? Dar în 15&nbsp;min? (π ≈ 3,14)",
      cer: [{ l: d1, u: "m", v: 0.628, tol: 0.01 }, { l: d2, u: "m", v: 0.157, tol: 0.01 }],
      indiciu: "Într-o oră vârful minutarului descrie un cerc întreg: L = 2πr.",
      rez: { seDa: ["r = 10&nbsp;cm", `${t1} = 1&nbsp;h`, `${t2} = 15&nbsp;min`], si: ["r = 0,1&nbsp;m"], pasi: [`${d1} = 2 · π · r = 2 × 3,14 × 0,1&nbsp;m = 0,628&nbsp;m`, `15&nbsp;min este un sfert de oră: ${d2} = ${fr(d1, "4")} = ${fr("0,628&nbsp;m", "4")} = 0,157&nbsp;m`], r: `${d1} ≈ 62,8&nbsp;cm; ${d2} ≈ 15,7&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "De acasă până la școală elevul merge 300&nbsp;m spre est și apoi 400&nbsp;m spre nord. Ce drum parcurge zilnic, dus și întors? Cât de lungă ar fi o cărare dreaptă de acasă la școală?",
      cer: [{ l: d, u: "m", v: 1400 }, { l: "s", u: "m", v: 500 }],
      indiciu: "Dus și întors înseamnă de două ori drumul. Pentru cărare folosește teorema lui Pitagora.",
      rez: { seDa: [`${d1} = 300&nbsp;m (est)`, `${d2} = 400&nbsp;m (nord)`], si: ["datele sunt în SI"], pasi: [`${d} = 2 · (${d1} + ${d2}) = 2 × 700&nbsp;m = 1400&nbsp;m`, "s = √(300² + 400²)&nbsp;m = √250&nbsp;000&nbsp;m = 500&nbsp;m"], r: `${d} = 1400&nbsp;m; s = 500&nbsp;m` } },
    { id: "p5", nivel: 2, text: "O motonavă de 120&nbsp;m lungime parcurge pe mare 60&nbsp;km. De câte ori este drumul mai mare decât lungimea navei? Poate fi considerată nava punct material?",
      cer: [{ l: "n", u: "", v: 500 }],
      indiciu: "Exprimă ambele lungimi în aceeași unitate.",
      rez: { seDa: ["l = 120&nbsp;m", `${d} = 60&nbsp;km`], si: [`${d} = 60&nbsp;000&nbsp;m`], pasi: [`n = ${fr(d, "l")} = ${fr("60&nbsp;000&nbsp;m", "120&nbsp;m")} = 500`, "Lungimea navei este foarte mică față de drum, deci pentru acest calcul nava poate fi considerată punct material."], r: "n = 500; da, nava este punct material în această situație" } },
    { id: "p6", nivel: 3, text: "Un mobil pleacă din punctul A, parcurge 6&nbsp;km spre nord, 8&nbsp;km spre est și 6&nbsp;km spre sud. Ce drum a parcurs? La ce distanță și în ce direcție se află față de A?",
      cer: [{ l: d, u: "km", v: 20 }, { l: "s", u: "km", v: 8 }],
      indiciu: "Deplasările spre nord și spre sud se anulează.",
      rez: { seDa: ["6&nbsp;km (nord)", "8&nbsp;km (est)", "6&nbsp;km (sud)"], si: ["răspunsul se cere în km"], pasi: [`${d} = 6&nbsp;km + 8&nbsp;km + 6&nbsp;km = 20&nbsp;km`, "Spre nord a urcat 6&nbsp;km și a coborât 6&nbsp;km, deci a rămas doar deplasarea de 8&nbsp;km spre est.", "s = 8&nbsp;km, spre est (azimutul 90°)"], r: `${d} = 20&nbsp;km; s = 8&nbsp;km spre est` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "Un pieton și un biciclist pleacă împreună și se mișcă amândoi pe o stradă dreaptă. După un minut biciclistul este mult mai departe. Afli ce este mișcarea uniformă, cum se calculează viteza și ce este viteza medie.",
  invata: [
    { t: "p", h: "Mișcările se deosebesc după forma traiectoriei: rectilinii și curbilinii. Ele se deosebesc însă și după felul în care corpul parcurge drumul în timp. Un cărucior lovit cu mâna încetinește și se oprește. Același cărucior, tras de un motoraș electric, își păstrează mișcarea neschimbată." },
    { t: "p", h: "<b>Experiment.</b> Căruciorul tras de motor are deasupra un vas cu tuș din care cade câte o picătură la intervale egale de timp. Pe banda de hârtie picăturile rămân la distanțe egale una de alta." },
    { t: "fig", id: "picaturi", foto: "img/t14-benzi.webp", cap: "Urmele picăturilor căzute la intervale egale de timp. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 3, y: 17, t: "Mișcare uniformă", d: "Picăturile au căzut la intervale egale de timp și sunt la distanțe egale. În intervale de timp egale mobilul a parcurs distanțe egale.", k: ["uni"] },
        { x: 43.2, y: 43, t: "Distanțe egale", d: "Distanța d dintre două picături vecine este aceeași peste tot.", k: ["egal"] },
        { x: 3, y: 55, t: "Mișcare neuniformă", d: "Picăturile au căzut tot la intervale egale de timp, dar distanțele dintre ele cresc: mobilul se mișcă din ce în ce mai repede, ca trenul care pleacă din gară.", k: ["var"] },
        { x: 33, y: 85, t: "Distanțe diferite", d: "Distanța d<sub>2</sub> este mult mai mare decât d<sub>1</sub>, deși timpul este același.", k: ["cresc"] }
      ] },
    { t: "def", titlu: "Mișcarea uniformă și neuniformă", h: "<p>Mișcarea în care mobilul parcurge distanțe egale în orice intervale de timp egale se numește <b>mișcare uniformă</b>.</p><p>Mișcarea în care mobilul parcurge distanțe diferite în intervale de timp egale se numește <b>mișcare neuniformă</b> (variată).</p>" },
    { t: "p", h: "Mișcarea perfect uniformă se întâlnește rar: vârful acului de ceasornic, o moleculă între două ciocniri. Aproximativ uniformă este mișcarea unui tren pe o porțiune dreaptă, a unui automobil pe autostradă sau a unui avion care zboară la înălțimea stabilită. La pornire și la oprire mișcarea mijloacelor de transport este neuniformă." },
    { t: "fig", id: "foto-trenuri", foto: "img/t14-trenuri.webp", alt: "Același tren, în două situații: pe o porțiune dreaptă și la plecarea din gară.", cap: "Același tren, în două situații: pe o porțiune dreaptă și la plecarea din gară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25, y: 87, t: "Mișcare aproximativ uniformă", d: "Pe o porțiune dreaptă, trenul parcurge distanțe aproape egale în intervale de timp egale. Viteza lui rămâne aproape aceeași.", k: ["uni"] },
        { x: 75, y: 87, t: "Mișcare neuniformă", d: "La plecarea din gară, trenul parcurge în fiecare secundă o distanță tot mai mare. La oprire, distanțele devin tot mai mici.", k: ["var"] }
      ] },
    { t: "p", h: "Două mișcări uniforme se pot deosebi prin rapiditatea lor. Într-un minut pietonul parcurge circa 90&nbsp;m, iar biciclistul 300&nbsp;m: biciclistul se mișcă mai repede." },
    { t: "fig", id: "foto-minut", foto: "img/t14-strada.webp", alt: "Pietonul și biciclistul după un minut de mișcare. Distanțele sunt la scară, corpurile sunt mărite.", cap: "Pietonul și biciclistul după un minut de mișcare. Distanțele sunt la scară, corpurile sunt mărite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8, y: 60, t: "Locul de pornire", d: "Pietonul și biciclistul au pornit împreună din acest loc.", k: ["start"] },
        { x: 24, y: 69, t: "Pietonul: 90&nbsp;m", d: "Într-un minut a parcurs circa 90&nbsp;m.", k: ["pieton"] },
        { x: 82, y: 60, t: "Biciclistul: 300&nbsp;m", d: "În același minut a parcurs 300&nbsp;m. A parcurs un drum mai lung în același timp, deci se mișcă mai repede.", k: ["bici"] }
      ] },
    { t: "def", titlu: "Viteza", h: `<p>Mărimea fizică ce caracterizează rapiditatea mișcării mobilului se numește <b>viteză</b> și se notează ${v}.</p><p>În mișcarea uniformă viteza este egală cu raportul dintre distanța parcursă și intervalul de timp în care a fost parcursă. În mișcarea uniformă viteza este constantă.</p>` },
    { t: "fbox", titlu: "vitezei în mișcarea uniformă", f: `${v} = ${fr(d, t)}`, q: ["v", "dp", "t"],
      forme: { dp: `${d} = ${v} · ${t}`, t: `${t} = ${fr(d, v)}` },
      nota: "Viteza arată ce distanță parcurge mobilul într-o unitate de timp. Relația d = 𝓋 · t exprimă dependența distanței parcurse de timp." },
    { t: "def", titlu: "Unitatea vitezei", h: `<p>Unitatea vitezei în SI este <b>metrul pe secundă</b>: [${v}]<sub>SI</sub> = ${fr("m", "s")}.</p><p>1&nbsp;m/s este viteza mobilului care parcurge 1&nbsp;m în 1&nbsp;s. Se folosește și kilometrul pe oră: 1&nbsp;km/h = ${fr("1000&nbsp;m", "3600&nbsp;s")} = ${fr("1", "3,6")}&nbsp;m/s, iar 1&nbsp;m/s = 3,6&nbsp;km/h.</p>` },
    { t: "stop", q: "Un automobil merge cu viteza de 72&nbsp;km/h. Cât este viteza lui în m/s?",
      opt: ["7,2&nbsp;m/s", "20&nbsp;m/s", "36&nbsp;m/s", "259,2&nbsp;m/s"], c: 1,
      ex: "Împărțim la 3,6: 72&nbsp;km/h : 3,6 = 20&nbsp;m/s.",
      indiciu: "Ca să treci din km/h în m/s, împarte la 3,6." },
    { t: "sim", nume: "uniform" },
    { t: "exemplu", enunt: "Un biciclist în mișcare rectilinie uniformă parcurge 200&nbsp;m în 40&nbsp;s. Află: a) viteza biciclistului; b) distanța parcursă în același timp de un motociclist a cărui viteză este de două ori mai mare.",
      seDa: [`${d1} = 200&nbsp;m`, `${t} = 40&nbsp;s`, `${v2} = 2 · ${v1}`], si: ["datele sunt în SI"],
      pasi: [`a) ${v1} = ${fr(d1, t)} = ${fr("200&nbsp;m", "40&nbsp;s")} = 5&nbsp;m/s`, `b) ${v2} = 2 × 5&nbsp;m/s = 10&nbsp;m/s; ${d2} = ${v2} · ${t} = 10&nbsp;m/s × 40&nbsp;s = 400&nbsp;m`],
      r: `a) ${v1} = 5&nbsp;m/s; b) ${d2} = 400&nbsp;m` },
    { t: "p", h: "Când mobilul se mișcă neuniform, viteza lui pe porțiuni diferite de drum este diferită. Un automobil care merge de la Chișinău la Orhei atinge pe unele porțiuni 80&nbsp;km/h, iar pe altele merge mai încet. Dacă ajunge la Orhei într-o oră, după 48&nbsp;km, spunem că s-a mișcat cu <b>viteza medie</b> de 48&nbsp;km/h." },
    { t: "def", titlu: "Viteza medie", h: `<p>Mărimea fizică egală cu raportul dintre distanța totală parcursă de corp și intervalul de timp corespunzător se numește <b>viteză medie</b> ${vm}.</p>` },
    { t: "fbox", titlu: "vitezei medii", f: `${vm} = ${fr(dtot, ttot)}`, q: ["vm", "dp", "t"],
      forme: { dp: `${dtot} = ${vm} · ${ttot}`, t: `${ttot} = ${fr(dtot, vm)}` },
      nota: "Distanța totală este suma tuturor porțiunilor, iar timpul total include și opririle." },
    { t: "fig", id: "foto-drum", foto: "img/t14-drum.webp", alt: "Un drum de 48 km parcurs într-o oră, cu viteze diferite pe porțiuni.", cap: "Un drum de 48&nbsp;km parcurs într-o oră, cu viteze diferite pe porțiuni. Imaginea nu este la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 15, y: 58, t: "Prin oraș", d: "10&nbsp;km în 20&nbsp;min: viteza medie pe această porțiune este de 30&nbsp;km/h.", k: ["a"] },
        { x: 46, y: 44, t: "Pe drumul liber", d: "32&nbsp;km în 24&nbsp;min: viteza medie pe această porțiune este de 80&nbsp;km/h.", k: ["b"] },
        { x: 76, y: 57, t: "Prin sat, cu o oprire", d: "6&nbsp;km în 16&nbsp;min, cu tot cu oprirea: viteza medie pe această porțiune este de 22,5&nbsp;km/h.", k: ["c"] },
        { x: 46, y: 83, t: "Viteza medie pe tot drumul", d: "Distanța totală: 10 + 32 + 6 = 48&nbsp;km. Timpul total: 20 + 24 + 16 = 60&nbsp;min = 1&nbsp;h. Viteza medie este 48&nbsp;km : 1&nbsp;h = 48&nbsp;km/h. Ea nu este media aritmetică a celor trei viteze, care ar da circa 44&nbsp;km/h.", k: ["med"] }
      ] },
    { t: "exemplu", enunt: "Un biciclist a parcurs 63&nbsp;km între două localități în 1&nbsp;h 15&nbsp;min. Determină viteza lui medie, în km/h și în m/s.",
      seDa: [`${dtot} = 63&nbsp;km`, `${ttot} = 1&nbsp;h 15&nbsp;min`], si: [`${ttot} = 1,25&nbsp;h = 4500&nbsp;s`, `${dtot} = 63&nbsp;000&nbsp;m`],
      pasi: [`${vm} = ${fr(dtot, ttot)} = ${fr("63&nbsp;km", "1,25&nbsp;h")} = 50,4&nbsp;km/h`, `${vm} = ${fr("63&nbsp;000&nbsp;m", "4500&nbsp;s")} = 14&nbsp;m/s`],
      r: `${vm} = 50,4&nbsp;km/h = 14&nbsp;m/s` },
    { t: "ext", titlu: "Află mai mult: distanța de oprire", h: "Viteza se măsoară cu <b>vitezometrul</b>. Distanța în care se oprește un automobil crește mult cu viteza: pe asfalt uscat, la 60&nbsp;km/h ea este de circa 44&nbsp;m, iar la 90&nbsp;km/h de circa 86&nbsp;m. Ea crește și mai mult pe ploaie, ceață sau polei și când șoferul este obosit sau neatent. De aceea în localități viteza este limitată la 50&nbsp;km/h. Înainte de a traversa strada, chiar și pe trecerea de pietoni, convinge-te că mașinile sunt destul de departe. Un tren are nevoie de circa 1&nbsp;km ca să se oprească." },
    { t: "fig", id: "foto-vitezometru", foto: "img/t14-vitezometru.webp", alt: "Vitezometrul arată viteza automobilului la un moment dat.", cap: "Vitezometrul arată viteza automobilului la un moment dat. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 28, y: 40, t: "Acul arată 50&nbsp;km/h", d: "Este viteza maximă admisă în localități. În SI: 50 : 3,6 ≈ 13,9&nbsp;m/s.", k: ["ac"] },
        { x: 50, y: 77, t: "Unitatea: km/h", d: "Vitezometrul este gradat în kilometri pe oră. Ca să obții viteza în m/s, împarți la 3,6.", k: ["unit"] },
        { x: 66, y: 83, t: "Scara aparatului", d: "Între două cifre vecine sunt 20&nbsp;km/h și 4 diviziuni, deci o diviziune are 5&nbsp;km/h.", k: ["scara"] }
      ] },
    { t: "fig", id: "foto-oprire", foto: "img/t14-strada.webp", alt: "Distanța de oprire pe asfalt uscat, la 60 km/h și la 90 km/h. Distanțele sunt la scară, automobilele sunt mărite.", cap: "Distanța de oprire pe asfalt uscat, la 60&nbsp;km/h și la 90&nbsp;km/h. Distanțele sunt la scară, automobilele sunt mărite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 6, y: 55, t: "Începutul opririi", d: "De la această linie se măsoară distanța de oprire a ambelor automobile.", k: ["start"] },
        { x: 41, y: 60, t: "La 60&nbsp;km/h: 44&nbsp;m", d: "Automobilul se oprește după circa 44&nbsp;m.", k: ["v60"] },
        { x: 73, y: 63, t: "La 90&nbsp;km/h: 86&nbsp;m", d: "Viteza este de 1,5 ori mai mare, dar distanța de oprire este aproape de două ori mai mare.", k: ["v90"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Măsoară cu ruleta un traseu de 20&nbsp;m în curte. Cronometrează de câte ori îl parcurgi mergând, alergând și pe bicicletă. Calculează viteza în fiecare caz și transformă-o în km/h." },
    { t: "fig", id: "foto-curte", foto: "img/t14-curte.webp", alt: "Măsurarea vitezei în curte: distanța, timpul și calculul.", cap: "Măsurarea vitezei în curte: distanța, timpul și calculul. Imaginea nu este la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50, y: 48, t: "Traseul", d: "Întinde ruleta și marchează startul și sosirea, la 20&nbsp;m distanță.", k: ["traseu"] },
        { x: 57.5, y: 63, t: "Cronometrul", d: "Pornește-l la start și oprește-l la sosire. De exemplu, la mers: t = 16&nbsp;s, deci 𝓋 = 20&nbsp;m : 16&nbsp;s = 1,25&nbsp;m/s = 4,5&nbsp;km/h.", k: ["crono"] },
        { x: 25, y: 20, t: "Bicicleta", d: "Repetă măsurarea alergând și pe bicicletă. Pe același traseu, un timp mai mic înseamnă o viteză mai mare.", k: ["bici"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>În <b>mișcarea uniformă</b> mobilul parcurge distanțe egale în intervale de timp egale, iar viteza este constantă: ${v} = ${fr(d, t)}, de unde ${d} = ${v} · ${t}.</p><p>Unitatea vitezei în SI este m/s; 1&nbsp;m/s = 3,6&nbsp;km/h.</p><p>În mișcarea neuniformă se folosește <b>viteza medie</b>: ${vm} = ${fr(dtot, ttot)}.</p>` },
    { t: "marimi", lista: ["v", "vm", "dp", "t"] },
    { t: "concepte", lista: ["mișcarea uniformă", "mișcarea neuniformă", "viteza", "metrul pe secundă", "kilometrul pe oră", "viteza medie", "vitezometrul"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce mișcare se numește uniformă?",
      opt: ["mișcarea pe o linie dreaptă", "mișcarea în care mobilul parcurge distanțe egale în orice intervale de timp egale", "mișcarea care durează mult", "mișcarea în care viteza crește"], c: 1,
      ex: "Uniformă înseamnă că în fiecare secundă (minut, oră) mobilul parcurge aceeași distanță." },
    { id: "q2", tip: "comp", text: "Unitatea vitezei în SI este ___ (scrie unitatea prescurtat).", c: ["m/s", "m/sec"], ex: "Metrul pe secundă: m/s." },
    { id: "q3", tip: "af", text: "În mișcarea uniformă viteza mobilului nu se schimbă.", c: true, ex: "Adevărat. Viteza mișcării uniforme este constantă." },
    { id: "q4", tip: "af", text: "Un tren care pleacă din gară se mișcă uniform.", c: false, ex: "Fals. La pornire trenul parcurge distanțe din ce în ce mai mari în intervale egale de timp." },
    { id: "q5", tip: "comp", text: "10&nbsp;m/s = ___ km/h.", num: true, c: [36], ex: "Înmulțim cu 3,6: 10 × 3,6 = 36&nbsp;km/h." },
    { id: "q6", tip: "pot", text: "Potrivește fiecare mobil cu viteza lui aproximativă.",
      st: ["pietonul", "biciclistul", "automobilul pe autostradă", "avionul de pasageri"], dr: ["1,5&nbsp;m/s", "5&nbsp;m/s", "30&nbsp;m/s", "250&nbsp;m/s"], c: [0, 1, 2, 3] },
    { id: "q7", tip: "comp", text: "Un pieton merge uniform cu 1,5&nbsp;m/s. În 2&nbsp;min el parcurge ___ m.", num: true, c: [180], ex: "d = 𝓋 · t = 1,5&nbsp;m/s × 120&nbsp;s = 180&nbsp;m." },
    { id: "q8", tip: "unic", text: "Un automobil a mers 1&nbsp;h cu 60&nbsp;km/h și apoi 1&nbsp;h cu 80&nbsp;km/h. Care este viteza lui medie?",
      opt: ["60&nbsp;km/h", "70&nbsp;km/h", "80&nbsp;km/h", "140&nbsp;km/h"], c: 1,
      ex: "d<sub>tot</sub> = 60&nbsp;km + 80&nbsp;km = 140&nbsp;km; t<sub>tot</sub> = 2&nbsp;h; 𝓋<sub>med</sub> = 140&nbsp;km : 2&nbsp;h = 70&nbsp;km/h." },
    { id: "q9", tip: "mult", text: "Bifează mișcările care pot fi considerate aproximativ uniforme.",
      opt: ["avionul care zboară la înălțimea stabilită", "mingea care se oprește pe iarbă", "trenul pe o porțiune dreaptă, între gări", "mașina care frânează la semafor", "vârful acului de ceasornic"], c: [0, 2, 4],
      ex: "Mingea care se oprește și mașina care frânează își schimbă viteza, deci se mișcă neuniform." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un biciclist parcurge uniform 1,2&nbsp;km în 4&nbsp;min. Determină viteza lui în m/s.",
      cer: [{ l: v, u: "m/s", v: 5 }],
      indiciu: "Transformă distanța în metri și timpul în secunde.",
      rez: { seDa: [`${d} = 1,2&nbsp;km`, `${t} = 4&nbsp;min`], si: [`${d} = 1200&nbsp;m`, `${t} = 240&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("1200&nbsp;m", "240&nbsp;s")} = 5&nbsp;m/s`], r: `${v} = 5&nbsp;m/s` } },
    { id: "p2", nivel: 1, text: "Știind că viteza unui automobil este 25&nbsp;m/s, determină timpul în care el parcurge 60&nbsp;km. Exprimă rezultatul în secunde și în minute.",
      cer: [{ l: t, u: "s", v: 2400 }],
      indiciu: "Din d = 𝓋 · t rezultă t = d : 𝓋.",
      rez: { seDa: [`${v} = 25&nbsp;m/s`, `${d} = 60&nbsp;km`], si: [`${d} = 60&nbsp;000&nbsp;m`], pasi: [`${t} = ${fr(d, v)} = ${fr("60&nbsp;000&nbsp;m", "25&nbsp;m/s")} = 2400&nbsp;s = 40&nbsp;min`], r: `${t} = 2400&nbsp;s = 40&nbsp;min` } },
    { id: "p3", nivel: 2, text: "Un tren merge uniform cu viteza de 54&nbsp;km/h. Ce distanță parcurge în 10&nbsp;min?",
      cer: [{ l: d, u: "m", v: 9000 }],
      indiciu: "54&nbsp;km/h = 15&nbsp;m/s.",
      rez: { seDa: [`${v} = 54&nbsp;km/h`, `${t} = 10&nbsp;min`], si: [`${v} = ${fr("54", "3,6")}&nbsp;m/s = 15&nbsp;m/s`, `${t} = 600&nbsp;s`], pasi: [`${d} = ${v} · ${t} = 15&nbsp;m/s × 600&nbsp;s = 9000&nbsp;m = 9&nbsp;km`], r: `${d} = 9000&nbsp;m = 9&nbsp;km` } },
    { id: "p4", nivel: 2, text: "Un biciclist a parcurs 63&nbsp;km în 1&nbsp;h 15&nbsp;min. Determină viteza lui medie în km/h și în m/s.",
      cer: [{ l: vm, u: "km/h", v: 50.4 }, { l: vm, u: "m/s", v: 14 }],
      indiciu: "1&nbsp;h 15&nbsp;min = 1,25&nbsp;h = 4500&nbsp;s.",
      rez: { seDa: [`${dtot} = 63&nbsp;km`, `${ttot} = 1&nbsp;h 15&nbsp;min`], si: [`${ttot} = 1,25&nbsp;h = 4500&nbsp;s`, `${dtot} = 63&nbsp;000&nbsp;m`], pasi: [`${vm} = ${fr(dtot, ttot)} = ${fr("63&nbsp;km", "1,25&nbsp;h")} = 50,4&nbsp;km/h`, `${vm} = ${fr("63&nbsp;000&nbsp;m", "4500&nbsp;s")} = 14&nbsp;m/s`], r: `${vm} = 50,4&nbsp;km/h = 14&nbsp;m/s` } },
    { id: "p5", nivel: 2, text: "Un pieton merge 20&nbsp;min cu viteza de 6&nbsp;km/h, apoi se odihnește 10&nbsp;min și mai merge 30&nbsp;min cu 4&nbsp;km/h. Determină distanța totală și viteza medie pe tot drumul.",
      cer: [{ l: dtot, u: "km", v: 4 }, { l: vm, u: "km/h", v: 4 }],
      indiciu: "Timpul total include și odihna.",
      rez: { seDa: [`${v1} = 6&nbsp;km/h, ${t1} = 20&nbsp;min`, "odihna 10&nbsp;min", `${v2} = 4&nbsp;km/h, ${t2} = 30&nbsp;min`], si: [`${t1} = ${fr("1", "3")}&nbsp;h; ${t2} = 0,5&nbsp;h; ${ttot} = 1&nbsp;h`], pasi: [`${d1} = ${v1} · ${t1} = 6&nbsp;km/h × ${fr("1", "3")}&nbsp;h = 2&nbsp;km; ${d2} = ${v2} · ${t2} = 4&nbsp;km/h × 0,5&nbsp;h = 2&nbsp;km`, `${dtot} = 2&nbsp;km + 2&nbsp;km = 4&nbsp;km`, `${vm} = ${fr(dtot, ttot)} = ${fr("4&nbsp;km", "1&nbsp;h")} = 4&nbsp;km/h`], r: `${dtot} = 4&nbsp;km; ${vm} = 4&nbsp;km/h` } },
    { id: "p6", nivel: 3, text: "Un automobil a parcurs prima jumătate a drumului cu viteza de 60&nbsp;km/h, iar a doua jumătate cu 40&nbsp;km/h. Drumul total este 120&nbsp;km. Determină viteza medie. De ce nu este egală cu 50&nbsp;km/h?",
      cer: [{ l: vm, u: "km/h", v: 48 }],
      indiciu: "Calculează timpul pentru fiecare jumătate de drum.",
      rez: { seDa: [`${dtot} = 120&nbsp;km`, `${v1} = 60&nbsp;km/h`, `${v2} = 40&nbsp;km/h`], si: ["răspunsul se cere în km/h"], pasi: [`${t1} = ${fr("60&nbsp;km", "60&nbsp;km/h")} = 1&nbsp;h; ${t2} = ${fr("60&nbsp;km", "40&nbsp;km/h")} = 1,5&nbsp;h`, `${ttot} = 1&nbsp;h + 1,5&nbsp;h = 2,5&nbsp;h`, `${vm} = ${fr(dtot, ttot)} = ${fr("120&nbsp;km", "2,5&nbsp;h")} = 48&nbsp;km/h`, "Automobilul a mers mai mult timp cu viteza mică, de aceea viteza medie este mai aproape de 40&nbsp;km/h."], r: `${vm} = 48&nbsp;km/h` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "Un tabel cu timpi și distanțe se citește greu. Un desen în care fiecare moment de timp are un punct arată dintr-o privire cum se mișcă corpul. Afli cum se construiește graficul distanței și cum se citesc din el distanța, timpul și viteza.",
  invata: [
    { t: "p", h: "Un biciclist se mișcă uniform cu viteza de 5&nbsp;m/s. La momentul inițial el se află lângă corpul de referință. Distanța parcursă se calculează cu d = 𝓋 · t: după 1&nbsp;s este 5&nbsp;m, după 2&nbsp;s este 10&nbsp;m și așa mai departe, până la 30&nbsp;m după 6&nbsp;s." },
    { t: "p", h: "<b>Cum construim graficul.</b> Trasăm două axe perpendiculare, ca două rigle cu zeroul comun. Pe axa orizontală notăm timpul, pe axa verticală distanța. Alegem pentru fiecare axă o scară potrivită, după valoarea cea mai mare din tabel: aici 1&nbsp;cm pentru 1&nbsp;s și 1&nbsp;cm pentru 5&nbsp;m. Pentru fiecare pereche de valori din tabel desenăm un punct la intersecția celor două linii punctate." },
    { t: "fig", id: "foto-rigle", foto: "img/t16-rigle.webp", alt: "Axele graficului sunt ca două rigle perpendiculare, cu zeroul comun.", cap: "Axele graficului sunt ca două rigle perpendiculare, cu zeroul comun. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13.5, y: 90, t: "Originea: zeroul comun", d: "Aici t = 0 și d = 0. Din acest punct pornesc ambele axe.", k: ["zero"] },
        { x: 47.7, y: 97, t: "Axa timpului", d: "Este orizontală. Scara aleasă: 1&nbsp;cm pe hârtie pentru 1&nbsp;s.", k: ["timp"] },
        { x: 13.5, y: 42, t: "Axa distanței", d: "Este verticală. Scara aleasă: 1&nbsp;cm pe hârtie pentru 5&nbsp;m.", k: ["dist"] },
        { x: 57, y: 36, t: "Un punct al graficului", d: "Din tabel: la t = 4&nbsp;s, d = 20&nbsp;m. Ridicăm o linie de la 4&nbsp;s și ducem una de la 20&nbsp;m. Punctul este la intersecția lor.", k: ["punct"] }
      ] },
    { t: "fig", id: "graficD", cap: "Graficul distanței parcurse de biciclist (𝓋 = 5 m/s). Folosește săgețile.", pasi: [
        { t: "Fiecare pereche din tabel (timp, distanță) dă un punct: (0; 0), (1&nbsp;s; 5&nbsp;m), …, (6&nbsp;s; 30&nbsp;m).", on: ["pct"], ascunde: ["dr", "A", "B"] },
        { t: "Toate punctele se află pe o dreaptă. <b>Graficul distanței în mișcarea uniformă este o linie dreaptă.</b>", on: ["pct", "dr"], ascunde: ["A", "B"] },
        { t: "Distanța la un moment dat: de la t = 4,5&nbsp;s urcăm până la grafic (punctul A) și citim pe axa distanței d = 22,5&nbsp;m.", on: ["pct", "dr", "A"], ascunde: ["B"] },
        { t: "Timpul pentru o distanță dată: de la d = 17,5&nbsp;m mergem orizontal până la grafic (punctul B) și citim pe axa timpului t = 3,5&nbsp;s.", on: ["pct", "dr", "A", "B"], ascunde: [] }
      ] },
    { t: "ret", titlu: "Reține", h: "<p>Graficul distanței parcurse în mișcarea uniformă este o <b>linie dreaptă</b> care pornește din originea axelor (dacă mobilul pornește de lângă corpul de referință).</p><p>Din grafic se află ușor distanța parcursă în orice interval de timp și timpul în care a fost parcursă o anumită distanță.</p>" },
    { t: "stop", q: "Două mobile pornesc deodată din același loc. Graficul distanței primului este mai înclinat (mai abrupt) decât al celui de-al doilea. Ce înseamnă aceasta?",
      opt: ["primul are viteza mai mare", "primul are viteza mai mică", "au aceeași viteză", "primul stă pe loc"], c: 0,
      ex: "În același timp primul parcurge o distanță mai mare, deci viteza lui este mai mare. Cu cât graficul distanței este mai înclinat, cu atât viteza este mai mare.",
      indiciu: "Alege un moment de timp și compară distanțele celor două mobile." },
    { t: "sim", nume: "grafic" },
    { t: "p", h: "<b>Graficul vitezei.</b> În mișcarea uniformă viteza nu se schimbă. Dacă pe axa orizontală notăm timpul și pe cea verticală viteza, graficul este o linie dreaptă paralelă cu axa timpului." },
    { t: "fig", id: "graficV", foto: "img/t16-foaie.webp", cap: "Graficul vitezei în mișcarea uniformă (𝓋 = 4 m/s). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 80, y: 27, t: "Graficul vitezei", d: "Linia este paralelă cu axa timpului: la orice moment viteza este aceeași, 4&nbsp;m/s.", k: ["v"] },
        { x: 43, y: 66, t: "Distanța parcursă", d: "Aria dreptunghiului de sub grafic este produsul 𝓋 · t = 4&nbsp;m/s × 5&nbsp;s = 20&nbsp;m, adică distanța parcursă în 5&nbsp;s.", k: ["arie"] }
      ] },
    { t: "exemplu", enunt: "Graficul distanței unui mobil trece prin punctul (12&nbsp;s; 60&nbsp;m). Al doilea mobil pornește din același loc cu 8&nbsp;s mai târziu, cu aceeași viteză. Determină viteza primului mobil și distanța parcursă de al doilea până la momentul t = 12&nbsp;s.",
      seDa: [`${t1} = 12&nbsp;s`, `${d1} = 60&nbsp;m`, "Δt = 8&nbsp;s"], si: ["datele sunt în SI"],
      pasi: [`${v1} = ${fr(d1, t1)} = ${fr("60&nbsp;m", "12&nbsp;s")} = 5&nbsp;m/s`, `Al doilea mobil se mișcă doar 12&nbsp;s − 8&nbsp;s = 4&nbsp;s: ${d2} = ${v1} · 4&nbsp;s = 5&nbsp;m/s × 4&nbsp;s = 20&nbsp;m`, "Graficul lui pornește din punctul (8&nbsp;s; 0) și este paralel cu graficul primului mobil."],
      r: `${v1} = 5&nbsp;m/s; ${d2} = 20&nbsp;m` },
    { t: "exp", titlu: "Experimentează acasă", h: "Cere cuiva să cronometreze cât timp mergi pe lângă un gard cu stâlpi la distanțe egale. Notează momentul în care treci pe lângă fiecare stâlp. Fă un tabel și construiește graficul distanței pe o foaie cu pătrățele. Este graficul o dreaptă?" },
    { t: "fig", id: "foto-gard", foto: "img/t16-gard.webp", alt: "Mersul pe lângă un gard cu stâlpi la distanțe egale: exemplu de măsurare.", cap: "Mersul pe lângă un gard cu stâlpi la distanțe egale: exemplu de măsurare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 6.7, y: 24, t: "Primul stâlp", d: "Este corpul de referință. Pornești cronometrul când treci pe lângă el.", k: ["start"] },
        { x: 28.5, y: 19, t: "Distanțe egale", d: "Stâlpii sunt la aceeași distanță unul de altul, aici 1&nbsp;m. Măsoară distanța la gardul tău cu ruleta.", k: ["dist"] },
        { x: 60, y: 43, t: "Momentul trecerii", d: "Notează timpul la fiecare stâlp. Aici elevul trece pe lângă câte un stâlp în fiecare secundă, deci mișcarea este uniformă, iar graficul este o dreaptă. La tine punctele pot fi puțin în afara dreptei: nimeni nu merge perfect uniform.", k: ["elev"] }
      ] },
    { t: "ret", titlu: "Reține", h: "<p>Pentru a construi graficul alegem axele, scările și desenăm punctele din tabel.</p><p>Graficul distanței în mișcarea uniformă este o <b>dreaptă</b>, iar <b>înclinarea</b> graficului arată <b>viteza</b>: cu cât este mai înclinat, cu atât viteza este mai mare.</p><p>Graficul vitezei în mișcarea uniformă este o dreaptă <b>paralelă cu axa timpului</b>.</p>" },
    { t: "marimi", lista: ["dp", "t", "v"] },
    { t: "concepte", lista: ["graficul distanței", "graficul vitezei", "axa timpului", "scara axei", "înclinarea graficului"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce formă are graficul distanței parcurse în mișcarea uniformă?",
      opt: ["o linie dreaptă", "un cerc", "o linie frântă", "o curbă care se îndoaie în sus"], c: 0,
      ex: "Distanța crește la fel în fiecare secundă, deci punctele se află pe o dreaptă." },
    { id: "q2", tip: "af", text: "Graficul vitezei în mișcarea uniformă este o dreaptă paralelă cu axa timpului.", c: true, ex: "Adevărat. Viteza are aceeași valoare la orice moment." },
    { id: "q3", tip: "af", text: "Scările pe cele două axe trebuie să fie întotdeauna aceleași.", c: false, ex: "Fals. Scările se aleg independent pentru fiecare axă, după valorile cele mai mari din tabel." },
    { id: "q4", tip: "comp", text: "Graficul distanței unui mobil trece prin punctul (4&nbsp;s; 20&nbsp;m). Viteza mobilului este ___ m/s.", num: true, c: [5], ex: "𝓋 = d : t = 20&nbsp;m : 4&nbsp;s = 5&nbsp;m/s." },
    { id: "q5", tip: "comp", text: "Graficul vitezei unui mobil este o dreaptă paralelă cu axa timpului, la 8&nbsp;m/s. În 5&nbsp;s el parcurge ___ m.", num: true, c: [40], ex: "d = 𝓋 · t = 8&nbsp;m/s × 5&nbsp;s = 40&nbsp;m." },
    { id: "q6", tip: "unic", text: "Ce înseamnă punctul de intersecție a graficelor distanței a două mobile care pornesc din același loc și merg în același sens?",
      opt: ["mobilele au aceeași viteză", "mobilele se întâlnesc: în acel moment sunt în același loc", "mobilele se opresc", "unul dintre mobile se întoarce"], c: 1,
      ex: "În punctul de intersecție ambele mobile au parcurs aceeași distanță în același moment, deci sunt în același loc." },
    { id: "q7", tip: "pot", text: "Biciclistul are 𝓋 = 5&nbsp;m/s. Potrivește fiecare moment cu distanța citită pe grafic.",
      st: ["t = 1,5&nbsp;s", "t = 3&nbsp;s", "t = 4,5&nbsp;s", "t = 5,5&nbsp;s"], dr: ["7,5&nbsp;m", "15&nbsp;m", "22,5&nbsp;m", "27,5&nbsp;m"], c: [0, 1, 2, 3] },
    { id: "q8", tip: "mult", text: "Bifează pașii necesari pentru a construi graficul distanței.",
      opt: ["trasăm două axe perpendiculare", "alegem o scară pentru fiecare axă", "desenăm punctele din tabel", "unim punctele", "măsurăm masa mobilului"], c: [0, 1, 2, 3],
      ex: "Masa mobilului nu apare în graficul distanței." },
    { id: "q9", tip: "unic", text: "Un al doilea biciclist are viteza de 10&nbsp;m/s. Cum arată graficul lui față de cel al biciclistului cu 5&nbsp;m/s?",
      opt: ["mai înclinat", "mai puțin înclinat", "la fel", "paralel cu axa timpului"], c: 0,
      ex: "În același timp el parcurge o distanță de două ori mai mare, deci graficul lui urcă mai abrupt." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un pieton merge uniform cu 2&nbsp;m/s. Completează tabelul distanțelor pentru t = 0, 1, 2, 3 și 4&nbsp;s. Ce distanță a parcurs după 4&nbsp;s?",
      cer: [{ l: d, u: "m", v: 8 }],
      indiciu: "d = 𝓋 · t pentru fiecare moment.",
      rez: { seDa: [`${v} = 2&nbsp;m/s`], si: ["datele sunt în SI"], pasi: ["t = 0; 1; 2; 3; 4&nbsp;s → d = 0; 2; 4; 6; 8&nbsp;m", `${d} = ${v} · ${t} = 2&nbsp;m/s × 4&nbsp;s = 8&nbsp;m`], r: `${d} = 8&nbsp;m` } },
    { id: "p2", nivel: 1, text: "Graficul distanței unui pieton trece prin punctul (3&nbsp;s; 6&nbsp;m). Determină viteza pietonului.",
      cer: [{ l: v, u: "m/s", v: 2 }],
      indiciu: "Viteza este distanța împărțită la timp.",
      rez: { seDa: [`${t} = 3&nbsp;s`, `${d} = 6&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${v} = ${fr(d, t)} = ${fr("6&nbsp;m", "3&nbsp;s")} = 2&nbsp;m/s`], r: `${v} = 2&nbsp;m/s` } },
    { id: "p3", nivel: 2, text: "Graficul vitezei unui mobil este o dreaptă paralelă cu axa timpului, la 8&nbsp;m/s. Cum s-a mișcat mobilul și ce drum a parcurs în 5&nbsp;s?",
      cer: [{ l: d, u: "m", v: 40 }],
      indiciu: "Viteza constantă înseamnă mișcare uniformă.",
      rez: { seDa: [`${v} = 8&nbsp;m/s`, `${t} = 5&nbsp;s`], si: ["datele sunt în SI"], pasi: ["Viteza nu se schimbă, deci mișcarea este uniformă.", `${d} = ${v} · ${t} = 8&nbsp;m/s × 5&nbsp;s = 40&nbsp;m`], r: `${d} = 40&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Pentru două mobile se dau valorile: la t = 0, 2, 4, 6&nbsp;s primul se află la 0, 8, 16, 24&nbsp;m, iar al doilea la 4, 10, 16, 22&nbsp;m de corpul de referință. Determină vitezele mobilelor și momentul în care ele se întâlnesc.",
      cer: [{ l: v1, u: "m/s", v: 4 }, { l: v2, u: "m/s", v: 3 }, { l: t, u: "s", v: 4 }],
      indiciu: "Se întâlnesc când se află la aceeași distanță de corpul de referință.",
      rez: { seDa: ["tabelul de valori"], si: ["datele sunt în SI"], pasi: [`${v1} = ${fr("8&nbsp;m", "2&nbsp;s")} = 4&nbsp;m/s`, `${v2} = ${fr("10&nbsp;m − 4&nbsp;m", "2&nbsp;s")} = 3&nbsp;m/s`, "La t = 4&nbsp;s ambele sunt la 16&nbsp;m: se întâlnesc. Graficele lor se intersectează în punctul (4&nbsp;s; 16&nbsp;m)."], r: `${v1} = 4&nbsp;m/s; ${v2} = 3&nbsp;m/s; ${t} = 4&nbsp;s` } },
    { id: "p5", nivel: 2, text: "Pe un grafic, axa timpului are 1&nbsp;cm pentru 2&nbsp;s, iar axa distanței 1&nbsp;cm pentru 10&nbsp;m. Punctul graficului se află la 3&nbsp;cm pe axa timpului și la 4,5&nbsp;cm pe axa distanței. Ce moment și ce distanță reprezintă punctul? Ce viteză are mobilul?",
      cer: [{ l: t, u: "s", v: 6 }, { l: d, u: "m", v: 45 }, { l: v, u: "m/s", v: 7.5 }],
      indiciu: "Înmulțește centimetrii cu valoarea scării.",
      rez: { seDa: ["1&nbsp;cm → 2&nbsp;s", "1&nbsp;cm → 10&nbsp;m", "3&nbsp;cm; 4,5&nbsp;cm"], si: ["datele sunt în SI"], pasi: [`${t} = 3 × 2&nbsp;s = 6&nbsp;s`, `${d} = 4,5 × 10&nbsp;m = 45&nbsp;m`, `${v} = ${fr(d, t)} = ${fr("45&nbsp;m", "6&nbsp;s")} = 7,5&nbsp;m/s`], r: `${t} = 6&nbsp;s; ${d} = 45&nbsp;m; ${v} = 7,5&nbsp;m/s` } },
    { id: "p6", nivel: 3, text: "Un biciclist pornește din sat cu 5&nbsp;m/s. După 20&nbsp;s pornește din același loc un motociclist cu 10&nbsp;m/s, în același sens. După cât timp de la plecarea motociclistului și la ce distanță de sat îl ajunge pe biciclist?",
      cer: [{ l: t, u: "s", v: 20 }, { l: d, u: "m", v: 200 }],
      indiciu: "Când motociclistul pornește, biciclistul este deja la 100&nbsp;m. Motociclistul recuperează în fiecare secundă 5&nbsp;m.",
      rez: { seDa: [`${v1} = 5&nbsp;m/s`, `${v2} = 10&nbsp;m/s`, "Δt = 20&nbsp;s"], si: ["datele sunt în SI"], pasi: [`În 20&nbsp;s biciclistul parcurge 5&nbsp;m/s × 20&nbsp;s = 100&nbsp;m.`, `Motociclistul se apropie cu 10&nbsp;m/s − 5&nbsp;m/s = 5&nbsp;m în fiecare secundă: ${t} = ${fr("100&nbsp;m", "5&nbsp;m/s")} = 20&nbsp;s.`, `${d} = ${v2} · ${t} = 10&nbsp;m/s × 20&nbsp;s = 200&nbsp;m. Graficele se intersectează în punctul (40&nbsp;s; 200&nbsp;m), măsurat de la plecarea biciclistului.`], r: `${t} = 20&nbsp;s; ${d} = 200&nbsp;m` } }
  ]
};

/* ===================== 1.5 Lucrarea de laborator (pe FizicaLab) ===================== */
P["c1-lab15"] = {
  tip: "lab", cap: "c1", titlu: "Lucrarea de laborator „Determinarea vitezei medii a unui mobil”", lab: "l15", fl: true,
  desc: "Măsori distanța și timpul în care o bilă coboară pe un jgheab și calculezi viteza medie, pe FizicaLab.",
  scop: "Determinarea vitezei medii a unei bile care se rostogolește pe un jgheab înclinat.",
  teorie: `<p>Viteza medie este raportul dintre distanța totală parcursă și intervalul de timp corespunzător: ${vm} = ${fr(dtot, ttot)}.</p><p>Jgheabul se înclină foarte puțin (1–2&nbsp;cm la 1&nbsp;m lungime). Cu ruleta se măsoară distanța pe care o parcurge bila, ținând cont de diametrul ei. Cronometrul se pornește când bila este eliberată și se oprește când se aude ciocnirea ei cu cilindrul de la capătul jgheabului. Măsurarea se repetă de trei ori pentru aceeași poziție inițială. Revezi tema 1.4.</p>`,
  materiale: "jgheab cu lungimea de 1–1,5&nbsp;m, stativ cu clește, bilă, corp cilindric sau paralelipipedic, ruletă, cronometru.",
  legatura: `Rezultatele se scriu într-un tabel cu coloanele ${d}, ${t} și ${vm}, se calculează valoarea medie a vitezei medii și se formulează concluziile.`,
  inapoi: ["#tema-1-4", "Tema 1.4"], inainte: ["#tema-1-6", "Tema 1.6"]
};

/* ===================== Rezumatul capitolului 1 ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Rezumatul capitolului 1",
  cartonase: [
    ["Corpul de referință", "Corpul în raport cu care se stabilește poziția altor corpuri."],
    ["Poziția corpului", "Se dă prin distanța până la corpul de referință și prin orientarea față de el (de exemplu, azimutul)."],
    ["Mișcarea mecanică", "Schimbarea în timp a poziției corpului în raport cu alte corpuri."],
    ["Mișcare și repaus", "Sunt relative: același corp poate fi în mișcare față de un corp de referință și în repaus față de altul."],
    ["Sistemul de referință", "Corpul de referință împreună cu instrumentele de măsurat distanțe, unghiuri și intervale de timp."],
    ["Punctul material", "Corpul ale cărui dimensiuni pot fi neglijate în condițiile date."],
    ["Traiectoria", "Linia descrisă de corp în timpul mișcării. Mișcarea poate fi rectilinie sau curbilinie (de exemplu, circulară)."],
    [`Drumul parcurs ${d}`, "Lungimea traiectoriei. Se măsoară în metri."],
    ["Mișcarea uniformă", "Mobilul parcurge distanțe egale în orice intervale de timp egale. Viteza este constantă."],
    [`Viteza ${v}`, "Mărimea care caracterizează rapiditatea mișcării: 𝓋 = d : t. Unitatea în SI este m/s; 1&nbsp;m/s = 3,6&nbsp;km/h."],
    [`Viteza medie ${vm}`, "Raportul dintre distanța totală parcursă și timpul total."],
    ["Graficul distanței", "În mișcarea uniformă este o dreaptă; cu cât e mai înclinată, cu atât viteza este mai mare. Graficul vitezei este o dreaptă paralelă cu axa timpului."]
  ],
  formule: [
    ["Viteza în mișcarea uniformă", `${v} = ${fr(d, t)}`, "m/s"],
    ["Distanța parcursă", `${d} = ${v} · ${t}`, "m"],
    ["Timpul mișcării", `${t} = ${fr(d, v)}`, "s"],
    ["Viteza medie", `${vm} = ${fr(dtot, ttot)}`, "m/s"],
    ["Transformarea unităților vitezei", "1&nbsp;m/s = 3,6&nbsp;km/h", "–"]
  ],
  obiective: [
    "Pot stabili poziția unui corp prin distanță și orientare față de un corp de referință.",
    "Pot explica de ce mișcarea și repausul sunt relative, cu exemple.",
    "Pot recunoaște când un corp poate fi considerat punct material.",
    "Pot deosebi mișcarea rectilinie de cea curbilinie și mișcarea uniformă de cea neuniformă.",
    "Pot calcula viteza, distanța și timpul în mișcarea uniformă și pot transforma km/h în m/s.",
    "Pot calcula viteza medie a unui mobil.",
    "Pot construi și citi graficul distanței și graficul vitezei în mișcarea uniformă."
  ],
  exemple: [
    { niv: "usor", text: "Un automobil parcurge uniform 900&nbsp;m în 1&nbsp;min. Determină viteza lui în m/s și în km/h.",
      rez: { seDa: [`${d} = 900&nbsp;m`, `${t} = 1&nbsp;min`], si: [`${t} = 60&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("900&nbsp;m", "60&nbsp;s")} = 15&nbsp;m/s`, `${v} = 15 × 3,6&nbsp;km/h = 54&nbsp;km/h`], r: `${v} = 15&nbsp;m/s = 54&nbsp;km/h` } },
    { niv: "usor", text: "Un pieton merge uniform cu 1,2&nbsp;m/s. Ce distanță parcurge în 5&nbsp;min?",
      rez: { seDa: [`${v} = 1,2&nbsp;m/s`, `${t} = 5&nbsp;min`], si: [`${t} = 300&nbsp;s`], pasi: [`${d} = ${v} · ${t} = 1,2&nbsp;m/s × 300&nbsp;s = 360&nbsp;m`], r: `${d} = 360&nbsp;m` } },
    { niv: "mediu", text: "Un tren merge cu 72&nbsp;km/h. În cât timp parcurge podul cu lungimea de 600&nbsp;m (considerăm trenul punct material)?",
      rez: { seDa: [`${v} = 72&nbsp;km/h`, `${d} = 600&nbsp;m`], si: [`${v} = ${fr("72", "3,6")}&nbsp;m/s = 20&nbsp;m/s`], pasi: [`${t} = ${fr(d, v)} = ${fr("600&nbsp;m", "20&nbsp;m/s")} = 30&nbsp;s`], r: `${t} = 30&nbsp;s` } },
    { niv: "mediu", text: "Un elev merge 10&nbsp;min până la stație cu 1,5&nbsp;m/s, așteaptă autobuzul 5&nbsp;min și merge cu el 15&nbsp;min cu 10&nbsp;m/s. Determină distanța totală și viteza medie.",
      rez: { seDa: [`${v1} = 1,5&nbsp;m/s, ${t1} = 10&nbsp;min`, "așteptarea 5&nbsp;min", `${v2} = 10&nbsp;m/s, ${t2} = 15&nbsp;min`], si: [`${t1} = 600&nbsp;s; ${t2} = 900&nbsp;s; ${ttot} = 1800&nbsp;s`], pasi: [`${d1} = 1,5&nbsp;m/s × 600&nbsp;s = 900&nbsp;m; ${d2} = 10&nbsp;m/s × 900&nbsp;s = 9000&nbsp;m`, `${dtot} = 900&nbsp;m + 9000&nbsp;m = 9900&nbsp;m`, `${vm} = ${fr(dtot, ttot)} = ${fr("9900&nbsp;m", "1800&nbsp;s")} = 5,5&nbsp;m/s`], r: `${dtot} = 9,9&nbsp;km; ${vm} = 5,5&nbsp;m/s` } },
    { niv: "avansat", text: "Un automobil a parcurs prima treime din timp cu 90&nbsp;km/h, iar restul timpului cu 60&nbsp;km/h. Determină viteza medie.",
      rez: { seDa: [`${v1} = 90&nbsp;km/h pe ${fr("1", "3")} din timp`, `${v2} = 60&nbsp;km/h pe ${fr("2", "3")} din timp`], si: ["răspunsul se cere în km/h"], pasi: [`Fie timpul total 3&nbsp;h: ${d1} = 90&nbsp;km/h × 1&nbsp;h = 90&nbsp;km; ${d2} = 60&nbsp;km/h × 2&nbsp;h = 120&nbsp;km`, `${vm} = ${fr("90&nbsp;km + 120&nbsp;km", "3&nbsp;h")} = ${fr("210&nbsp;km", "3&nbsp;h")} = 70&nbsp;km/h`, "Rezultatul nu depinde de timpul total ales."], r: `${vm} = 70&nbsp;km/h` } },
    { niv: "avansat", text: "Din două sate aflate la 12&nbsp;km unul de altul pornesc în același timp, unul spre altul, un pieton cu 4&nbsp;km/h și un biciclist cu 20&nbsp;km/h. După cât timp și la ce distanță de satul pietonului se întâlnesc?",
      rez: { seDa: ["l = 12&nbsp;km", `${v1} = 4&nbsp;km/h`, `${v2} = 20&nbsp;km/h`], si: ["răspunsul se cere în ore și kilometri"], pasi: ["Într-o oră ei se apropie cu 4&nbsp;km + 20&nbsp;km = 24&nbsp;km.", `${t} = ${fr("12&nbsp;km", "24&nbsp;km/h")} = 0,5&nbsp;h = 30&nbsp;min`, `${d1} = ${v1} · ${t} = 4&nbsp;km/h × 0,5&nbsp;h = 2&nbsp;km`], r: `${t} = 30&nbsp;min; la 2&nbsp;km de satul pietonului` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c1-evaluare"] = {
  tip: "evaluare", cap: "c1", titlu: "Evaluare sumativă · Capitolul 1", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Corpul în raport cu care se stabilește poziția altor corpuri se numește corp de ___ .", c: ["referință", "referinta"] },
        { text: "Linia descrisă de corp în timpul mișcării se numește ___ .", c: ["traiectorie", "traiectoria"] },
        { text: "Mișcarea în care mobilul parcurge distanțe egale în intervale de timp egale se numește mișcare ___ .", c: ["uniformă", "uniforma"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Drumul parcurs ${d}`, `Timpul ${t}`, `Viteza ${v}`, `Masa ${q("m")}`], dr: ["m/s", "m", "s", "kg"], c: [1, 2, 0, 3] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Pasagerul care stă pe scaun în autobuzul în mers este în repaus față de autobuz.", c: true },
        { text: "Graficul distanței în mișcarea uniformă este o dreaptă paralelă cu axa timpului.", c: false },
        { text: "Pământul poate fi considerat punct material când studiem mișcarea lui în jurul Soarelui.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un biciclist parcurge uniform 3&nbsp;km în 10&nbsp;min. Determină viteza biciclistului în m/s și în km/h.",
      cer: [{ l: v, u: "m/s", v: 5, p: 1.5 }, { l: v, u: "km/h", v: 18, p: 1.5 }],
      rez: { seDa: [`${d} = 3&nbsp;km`, `${t} = 10&nbsp;min`], si: [`${d} = 3000&nbsp;m`, `${t} = 600&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("3000&nbsp;m", "600&nbsp;s")} = 5&nbsp;m/s`, `${v} = 5 × 3,6&nbsp;km/h = 18&nbsp;km/h`], r: `${v} = 5&nbsp;m/s = 18&nbsp;km/h` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un automobil merge uniform cu viteza de 90&nbsp;km/h. Ce distanță parcurge în 20&nbsp;min? În cât timp parcurge 45&nbsp;km?",
      cer: [{ l: d, u: "km", v: 30, p: 2 }, { l: t, u: "min", v: 30, p: 2 }],
      rez: { seDa: [`${v} = 90&nbsp;km/h`, `${t1} = 20&nbsp;min`, `${d2} = 45&nbsp;km`], si: [`${t1} = ${fr("1", "3")}&nbsp;h`], pasi: [`${d} = ${v} · ${t1} = 90&nbsp;km/h × ${fr("1", "3")}&nbsp;h = 30&nbsp;km`, `${t} = ${fr(d2, v)} = ${fr("45&nbsp;km", "90&nbsp;km/h")} = 0,5&nbsp;h = 30&nbsp;min`], r: `${d} = 30&nbsp;km; ${t} = 30&nbsp;min` } },
    { id: "e6", pct: 4, tip: "prob", text: "Un turist a mers 2&nbsp;h cu 5&nbsp;km/h, s-a odihnit 1&nbsp;h și a mai mers 1&nbsp;h cu 4&nbsp;km/h. Determină distanța totală și viteza medie a turistului.",
      cer: [{ l: dtot, u: "km", v: 14, p: 2 }, { l: vm, u: "km/h", v: 3.5, p: 2 }],
      rez: { seDa: [`${v1} = 5&nbsp;km/h, ${t1} = 2&nbsp;h`, "odihna 1&nbsp;h", `${v2} = 4&nbsp;km/h, ${t2} = 1&nbsp;h`], si: ["răspunsul se cere în km și km/h"], pasi: [`${d1} = 5&nbsp;km/h × 2&nbsp;h = 10&nbsp;km; ${d2} = 4&nbsp;km/h × 1&nbsp;h = 4&nbsp;km`, `${dtot} = 14&nbsp;km; ${ttot} = 2&nbsp;h + 1&nbsp;h + 1&nbsp;h = 4&nbsp;h`, `${vm} = ${fr(dtot, ttot)} = ${fr("14&nbsp;km", "4&nbsp;h")} = 3,5&nbsp;km/h`], r: `${dtot} = 14&nbsp;km; ${vm} = 3,5&nbsp;km/h` } },
    { id: "e7", pct: 4, tip: "prob", text: "Graficul distanței unui mobil trece prin punctele (0; 0) și (8&nbsp;s; 40&nbsp;m). Determină viteza mobilului, distanța parcursă în 12&nbsp;s și timpul în care parcurge 75&nbsp;m.",
      cer: [{ l: v, u: "m/s", v: 5, p: 1 }, { l: d, u: "m", v: 60, p: 1.5 }, { l: t, u: "s", v: 15, p: 1.5 }],
      rez: { seDa: ["(8&nbsp;s; 40&nbsp;m)", `${t1} = 12&nbsp;s`, `${d2} = 75&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${v} = ${fr("40&nbsp;m", "8&nbsp;s")} = 5&nbsp;m/s`, `${d} = ${v} · ${t1} = 5&nbsp;m/s × 12&nbsp;s = 60&nbsp;m`, `${t} = ${fr(d2, v)} = ${fr("75&nbsp;m", "5&nbsp;m/s")} = 15&nbsp;s`], r: `${v} = 5&nbsp;m/s; ${d} = 60&nbsp;m; ${t} = 15&nbsp;s` } }
  ]
};
})();
