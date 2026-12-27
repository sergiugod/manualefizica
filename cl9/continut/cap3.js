/* Capitolul III. Unde electromagnetice. Interacțiuni nucleare (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Numerele foarte mari și foarte mici se scriu cu puteri ale lui 10. În probleme, unitatea „·10<sup>n</sup> m” cere mantisa.
   Nucleele se scriu cu numărul de masă sus și numărul de ordine jos, în stânga simbolului: nu(235, 92, "U").
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 3·10⁸ m/s
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const nu = (A, Z, X) => `<span class="nuc"><span><sup>${A}</sup><sub>${Z}</sub></span>${X}</span>`;   // nucleul ᴬ_Z X
const C = s("3", 8, "m/s"), EL = s("1,6", -19, "C");
const ALFA = nu(4, 2, "He"), NEU = nu(1, 0, "n");

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "Radioul, televizorul, telefonul mobil și lumina Soarelui au ceva în comun: toate transmit energie și informație prin unde electromagnetice. Afli cum apare o undă electromagnetică, ce o caracterizează și cum a demonstrat Hertz că ea există.",
  invata: [
    { t: "p", h: `Din teoria lui Maxwell știi că un câmp electric variabil creează un câmp magnetic variabil, iar acesta, la rândul lui, creează un câmp electric variabil. Dacă într-un loc din spațiu sarcinile electrice oscilează, câmpul din jurul lor se schimbă mereu, iar aceste schimbări se transmit din punct în punct. Câmpul electromagnetic se „desprinde” de sursă și pornește în spațiu.` },
    { t: "def", titlu: "Unda electromagnetică", h: "<p><b>Unda electromagnetică</b> este câmpul electromagnetic care se propagă în spațiu.</p><p>Undele electromagnetice apar atunci când sarcinile electrice se mișcă <b>accelerat</b>, de exemplu când oscilează într-un conductor. Ele se propagă și în vid, fără să aibă nevoie de un mediu.</p>" },
    { t: "fig", id: "foto-unda", foto: "img/t29-fond.webp", alt: "Unda electromagnetică: vectorii E și B sunt perpendiculari între ei și pe direcția de propagare", cap: "În unda electromagnetică vectorii E și B sunt perpendiculari între ei și pe direcția de propagare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.3, y: 11.9, t: `Intensitatea câmpului electric ${q("E")}`, d: "Oscilează într-un plan, perpendicular pe direcția de propagare.", k: ["E"] },
        { x: 8.2, y: 71.4, t: `Inducția câmpului magnetic ${q("B")}`, d: "Oscilează într-un plan perpendicular pe cel al câmpului electric. Cele două câmpuri ating maximul în aceleași puncte.", k: ["B"] },
        { x: 91.5, y: 59.5, t: "Direcția de propagare", d: "Vectorii E și B sunt perpendiculari pe ea. De aceea unda electromagnetică este o undă <b>transversală</b>.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Proprietățile undei electromagnetice", h: "<p>1. Vectorii E și B sunt perpendiculari între ei și pe direcția de propagare: unda este <b>transversală</b>.</p><p>2. În vid toate undele electromagnetice se propagă cu aceeași viteză, c = 3·10<sup>8</sup>&nbsp;m/s.</p><p>3. Unda electromagnetică transportă energie.</p>" },
    { t: "sim", nume: "undaEM" },
    { t: "p", h: `Ca orice undă, unda electromagnetică este caracterizată de <b>perioada</b> ${q("Tu")}, <b>frecvența</b> ${q("nu")} și <b>lungimea de undă</b> ${q("lam")}. Lungimea de undă este distanța pe care se propagă unda într-o perioadă, adică distanța dintre două maxime vecine. Frecvența se măsoară în herți: 1&nbsp;kHz = 10<sup>3</sup>&nbsp;Hz, 1&nbsp;MHz = 10<sup>6</sup>&nbsp;Hz, 1&nbsp;GHz = 10<sup>9</sup>&nbsp;Hz.` },
    { t: "fbox", titlu: "vitezei de propagare a undei", f: `${q("ups")} = ${fr(q("lam"), q("Tu"))} = ${q("lam")} · ${q("nu")}`, q: ["ups", "lam", "Tu", "nu"],
      forme: { lam: `${q("lam")} = ${fr(q("ups"), q("nu"))} = ${q("ups")} · ${q("Tu")}`, nu: `${q("nu")} = ${fr(q("ups"), q("lam"))} = ${fr("1", q("Tu"))}`, Tu: `${q("Tu")} = ${fr("1", q("nu"))} = ${fr(q("lam"), q("ups"))}` },
      nota: `Pentru undele electromagnetice în vid (și practic în aer) ${q("ups")} = ${q("c")} = ${C}, deci ${q("lam")} = ${fr(q("c"), q("nu"))}.` },
    { t: "sim", nume: "undaLambda" },
    { t: "stop", q: "Frecvența unei unde electromagnetice s-a mărit de 2 ori. Ce s-a întâmplat cu lungimea ei de undă?",
      opt: ["A crescut de 2 ori", "A scăzut de 2 ori", "Nu s-a schimbat", "A scăzut de 4 ori"], c: 1,
      ex: "λ = c/ν, iar viteza c este aceeași pentru toate undele electromagnetice. Dacă ν crește de 2 ori, λ scade de 2 ori.",
      indiciu: "Viteza de propagare în vid nu se schimbă." },
    { t: "fig", id: "foto-vibrator", foto: "img/t31-vibrator.webp", alt: "Două tije de alamă cu bile, pe suporturi de sticlă; o scânteie sare între bilele din mijloc", cap: "Vibratorul lui Hertz: prima „antenă” care a emis unde electromagnetice. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 21.6, y: 22.5, t: "Sferele mari", d: "Pe ele se adună sarcini electrice de semne opuse.", k: ["sfere"] },
        { x: 49.3, y: 30.7, t: "Intervalul cu aer", d: "Când tensiunea este destul de mare, aerul începe să conducă și sare o scânteie. Prin ea sarcinile oscilează de milioane de ori pe secundă, iar vibratorul emite unde.", k: ["gol"] },
        { x: 37.2, y: 62.2, t: "Suporturile de sticlă", d: "Sticla este izolator: sarcinile nu se scurg în masă.", k: ["sticla"] },
        { x: 85.6, y: 74.1, t: "Firele", d: "Leagă tijele la bobina de inducție, care dă tensiunea foarte mare.", k: ["fire"] }
      ] },
    { t: "fig", id: "foto-rezonator", foto: "img/t31-rezonator.webp", alt: "Un inel de cupru cu două bile de alamă, între care sare o scânteie foarte mică", cap: "Rezonatorul lui Hertz: „antena” care a recepționat unda. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 76.6, y: 39.7, t: "Inelul de cupru", d: "Când unda ajunge la inel, câmpurile ei variabile pun în mișcare electronii din metal.", k: ["inel"] },
        { x: 58.8, y: 7.9, t: "Intervalul cu scânteia", d: "Este foarte mic, sub un milimetru. Scânteia apare fără nicio baterie: energia a fost adusă de undă.", k: ["gol"] },
        { x: 71.4, y: 91.3, t: "Suportul", d: "Hertz muta și rotea inelul prin încăpere. Așa a aflat unde este unda mai puternică și cum este orientat câmpul ei electric.", k: ["sup"] }
      ] },
    { t: "fig", id: "foto-hertz", foto: "img/t29-fond.webp", alt: "O bobină legată la un vibrator vertical, unde care pornesc spre dreapta și un inel de cupru cu o mică scânteie", cap: "Schema experimentului lui Hertz: vibratorul emite unda, rezonatorul o recepționează. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14.1, y: 66.1, t: "Bobina de inducție", d: "Creează o tensiune foarte mare între cele două bile ale vibratorului.", k: ["bob"] },
        { x: 38.7, y: 18.5, t: "Vibratorul", d: "Două tije cu bile, separate de un mic interval cu aer. Când tensiunea devine destul de mare, între bile sare o scânteie și sarcinile încep să oscileze foarte repede.", k: ["vib"] },
        { x: 56.5, y: 26.5, t: "Unda electromagnetică", d: "Pornește de la vibrator și se propagă în toate direcțiile perpendiculare pe tije.", k: ["unda"] },
        { x: 93.0, y: 39.7, t: "Rezonatorul", d: "Un inel de sârmă cu un interval foarte mic. Când unda ajunge la el, în interval sare o scânteie: unda a fost recepționată.", k: ["rez"] }
      ] },
    { t: "ist", img: "img/savant-hertz.webp", sursa: "Fotografie: Robert Krewaldt", titlu: "Heinrich Hertz (1857–1894)", h: "Fizician german. În 1886–1888 a obținut experimental undele electromagnetice prezise de Maxwell. A arătat că ele se reflectă, se refractă, au viteza luminii și sunt transversale. Unitatea de măsură a frecvenței, hertzul, îi poartă numele." },
    { t: "exemplu", enunt: "Un post de radio emite unde cu lungimea de 300&nbsp;m. Determină frecvența și perioada oscilațiilor din undă.",
      seDa: [`${q("lam")} = 300&nbsp;m`, `${q("c")} = ${C}`], si: ["datele sunt în SI"],
      pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "300&nbsp;m")} = ${s("1", 6, "Hz")} = 1&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `10<sup>6</sup>&nbsp;Hz`)} = ${s("1", -6, "s")} = 1&nbsp;μs`], r: `${q("nu")} = 1&nbsp;MHz; ${q("Tu")} = 1&nbsp;μs` },
    { t: "fig", id: "foto-aparat", foto: "img/t31-aparat.webp", alt: "Un aparat de radio din lemn, cu antenă, pe o masă lângă fereastră", cap: "Un aparat de radio vechi: undele radio devin sunet. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 81.8, y: 25.1, t: "Antena", d: "Undele radio pun în mișcare electronii din metal: apare un curent foarte slab, cu aceeași frecvență.", k: ["ant"] },
        { x: 95.2, y: 7.9, t: "Undele radio", d: "Sunt trimise de posturile de radio. Nu se văd; aici sunt desenate schematic.", k: ["unde"] },
        { x: 52.1, y: 84.7, t: "Butonul de acord și scala", d: "Din toate undele primite, aparatul alege o singură frecvență, cea a postului dorit.", k: ["acord"] },
        { x: 52.1, y: 30.4, t: "Difuzorul", d: "Transformă curentul electric amplificat în sunet.", k: ["dif"] }
      ] },
    { t: "fig", id: "foto-radio", foto: "img/t31-radio.webp", alt: "Un șir de antene mari, albe, îndreptate spre cer, la amurg", cap: "Radiotelescoapele recepționează unde radio venite din Univers. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 92.3, y: 17.2, t: "Undele radio", d: "Vin de la stele și galaxii cu viteza luminii. Nu se văd; aici direcția lor este desenată schematic.", k: ["unde"] },
        { x: 92.3, y: 58.2, t: "Antena parabolică", d: "Suprafața ei reflectă undele, ca o oglindă concavă.", k: ["ant"] },
        { x: 74.4, y: 41.0, t: "Focarul", d: "Undele reflectate se adună aici, iar un receptor sensibil le înregistrează.", k: ["focar"] },
        { x: 35.7, y: 56.9, t: "Șirul de antene", d: "Semnalele tuturor antenelor se combină. Ele lucrează împreună ca un singur telescop, mult mai mare.", k: ["sir"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Primul semnal radio fără fir peste Oceanul Atlantic a fost transmis în 1901 de Guglielmo Marconi. Astăzi aceleași unde, cu frecvențe mult mai mari, poartă convorbirile telefonice, imaginile de la sateliți și semnalul Wi-Fi din casa ta." },
    { t: "marimi", lista: ["lam", "nu", "Tu", "ups", "c", "E", "B"] },
    { t: "concepte", lista: ["undă electromagnetică", "undă transversală", "lungimea de undă", "frecvența", "perioada", "vibratorul lui Hertz", "rezonator"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este unda electromagnetică?", opt: ["Mișcarea electronilor prin conductor", "Câmpul electromagnetic care se propagă în spațiu", "Oscilația particulelor aerului", "Un curent electric alternativ"], c: 1, ex: "Unda electromagnetică este câmpul electromagnetic care se propagă în spațiu." },
    { id: "q2", tip: "af", text: "Undele electromagnetice nu se pot propaga în vid.", c: false, ex: "Fals. Spre deosebire de sunet, ele nu au nevoie de un mediu: lumina Soarelui ajunge la noi prin spațiul cosmic." },
    { id: "q3", tip: "unic", text: "Ce unghi formează vectorii E și B ai undei electromagnetice?", opt: ["0°", "45°", "90°", "180°"], c: 2, ex: "Vectorii E și B sunt perpendiculari între ei și pe direcția de propagare." },
    { id: "q4", tip: "af", text: "Unda electromagnetică este o undă transversală.", c: true, ex: "Adevărat: vectorii E și B oscilează perpendicular pe direcția de propagare." },
    { id: "q5", tip: "unic", text: "Când apar undele electromagnetice?", opt: ["Când sarcinile electrice stau pe loc", "Când sarcinile electrice se mișcă accelerat", "Doar când trece un curent constant", "Doar în prezența aerului"], c: 1, ex: "De exemplu, când sarcinile oscilează în antenă." },
    { id: "q6", tip: "comp", text: "1&nbsp;MHz = 10<sup>___</sup>&nbsp;Hz.", num: true, c: [6], ex: "Prefixul mega înseamnă un milion: 1&nbsp;MHz = 10<sup>6</sup>&nbsp;Hz." },
    { id: "q7", tip: "unic", text: "Cine a obținut pentru prima dată experimental undele electromagnetice?", opt: ["Maxwell", "Hertz", "Faraday", "Newton"], c: 1, ex: "Heinrich Hertz, în 1886–1888. Maxwell le-a prezis teoretic." },
    { id: "q8", tip: "mult", text: "Bifează relațiile corecte pentru o undă electromagnetică în vid.", opt: ["λ = c/ν", "ν = 1/T", "λ = c · ν", "c = λ/T"], c: [0, 1, 3], ex: "Viteza este c = λν = λ/T, deci λ = c/ν." },
    { id: "q9", tip: "unic", text: "Lungimea de undă a crescut de 3 ori. Cum s-a schimbat frecvența?", opt: ["A crescut de 3 ori", "A scăzut de 3 ori", "A scăzut de 9 ori", "Nu s-a schimbat"], c: 1, ex: "ν = c/λ: frecvența este invers proporțională cu lungimea de undă." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un post de radio emite pe frecvența de 100&nbsp;MHz. Determină lungimea undei emise.",
      cer: [{ l: q("lam"), u: "m", v: 3 }], indiciu: "λ = c/ν; transformă megaherții în herți.",
      rez: { seDa: [`${q("nu")} = 100&nbsp;MHz`, `${q("c")} = ${C}`], si: [`${q("nu")} = ${s("1", 8, "Hz")}`], pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}&nbsp;m/s`, `10<sup>8</sup>&nbsp;Hz`)} = 3&nbsp;m`], r: `${q("lam")} = 3&nbsp;m` } },
    { id: "p2", nivel: 1, text: "O undă electromagnetică și o undă sonoră au aceeași lungime de undă, de 5&nbsp;m. Determină frecvența fiecăreia. (Viteza sunetului în aer este de 340&nbsp;m/s.)",
      cer: [{ l: `${q("nu")}<sub>el</sub>`, u: "MHz", v: 60 }, { l: `${q("nu")}<sub>sunet</sub>`, u: "Hz", v: 68 }], indiciu: "Aceeași formulă ν = υ/λ, dar vitezele sunt foarte diferite.",
      rez: { seDa: [`${q("lam")} = 5&nbsp;m`, `${q("c")} = ${C}`, `${q("ups")}<sub>sunet</sub> = 340&nbsp;m/s`], si: ["datele sunt în SI"], pasi: [`${q("nu")}<sub>el</sub> = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "5&nbsp;m")} = ${s("6", 7, "Hz")} = 60&nbsp;MHz`, `${q("nu")}<sub>sunet</sub> = ${fr(`${q("ups")}<sub>sunet</sub>`, q("lam"))} = ${fr("340&nbsp;m/s", "5&nbsp;m")} = 68&nbsp;Hz`], r: "60&nbsp;MHz; 68&nbsp;Hz" } },
    { id: "p3", nivel: 2, text: "Frecvența oscilațiilor dintr-o undă electromagnetică este de 20&nbsp;MHz. Determină perioada oscilațiilor și lungimea de undă.",
      cer: [{ l: q("Tu"), u: "μs", v: 0.05 }, { l: q("lam"), u: "m", v: 15 }], indiciu: "T = 1/ν, apoi λ = cT.",
      rez: { seDa: [`${q("nu")} = 20&nbsp;MHz`, `${q("c")} = ${C}`], si: [`${q("nu")} = ${s("2", 7, "Hz")}`], pasi: [`${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `2${p10(7)}&nbsp;Hz`)} = ${s("5", -8, "s")} = 0,05&nbsp;μs`, `${q("lam")} = ${q("c")} · ${q("Tu")} = 3${p10(8)}&nbsp;m/s × 5${p10(-8)}&nbsp;s = 15&nbsp;m`], r: `${q("Tu")} = 0,05&nbsp;μs; ${q("lam")} = 15&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Undele scurte au lungimi de undă cuprinse între 10&nbsp;m și 100&nbsp;m. Determină intervalul lor de frecvențe.",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: "MHz", v: 3 }, { l: `${q("nu")}<sub>max</sub>`, u: "MHz", v: 30 }], indiciu: "Lungimii de undă mai mari îi corespunde frecvența mai mică.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 10&nbsp;m`, `${q("lam")}<sub>2</sub> = 100&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${q("nu")}<sub>max</sub> = ${fr(q("c"), `${q("lam")}<sub>1</sub>`)} = ${fr(`3${p10(8)}`, "10")}&nbsp;Hz = ${s("3", 7, "Hz")} = 30&nbsp;MHz`, `${q("nu")}<sub>min</sub> = ${fr(q("c"), `${q("lam")}<sub>2</sub>`)} = ${fr(`3${p10(8)}`, "100")}&nbsp;Hz = ${s("3", 6, "Hz")} = 3&nbsp;MHz`], r: "de la 3&nbsp;MHz până la 30&nbsp;MHz" } },
    { id: "p5", nivel: 2, text: "Un telefon mobil lucrează pe frecvența de 900&nbsp;MHz, iar un cuptor cu microunde pe frecvența de 2,45&nbsp;GHz. Determină lungimea de undă în fiecare caz.",
      cer: [{ l: `${q("lam")}<sub>1</sub>`, u: "m", v: 0.333, tol: 0.02 }, { l: `${q("lam")}<sub>2</sub>`, u: "m", v: 0.122, tol: 0.02 }], indiciu: "1&nbsp;GHz = 10<sup>9</sup>&nbsp;Hz.",
      rez: { seDa: [`${q("nu")}<sub>1</sub> = 900&nbsp;MHz`, `${q("nu")}<sub>2</sub> = 2,45&nbsp;GHz`], si: [`${q("nu")}<sub>1</sub> = ${s("9", 8, "Hz")}; ${q("nu")}<sub>2</sub> = ${s("2,45", 9, "Hz")}`], pasi: [`${q("lam")}<sub>1</sub> = ${fr(`3${p10(8)}`, `9${p10(8)}`)}&nbsp;m ≈ 0,333&nbsp;m`, `${q("lam")}<sub>2</sub> = ${fr(`3${p10(8)}`, `2,45${p10(9)}`)}&nbsp;m ≈ 0,122&nbsp;m`], r: "≈ 33&nbsp;cm; ≈ 12&nbsp;cm" } },
    { id: "p6", nivel: 3, text: "O undă electromagnetică cu frecvența de 1&nbsp;MHz parcurge distanța de 300&nbsp;km. Cât timp durează propagarea și câte oscilații complete au loc în acest timp?",
      cer: [{ l: q("t"), u: "ms", v: 1 }, { l: "numărul de oscilații", u: "", v: 1000 }], indiciu: "t = r/c, iar numărul de oscilații este t/T = tν.",
      rez: { seDa: [`${q("nu")} = 1&nbsp;MHz`, `${q("r")} = 300&nbsp;km`], si: [`${q("nu")} = 10<sup>6</sup>&nbsp;Hz; ${q("r")} = ${s("3", 5, "m")}`], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`3${p10(5)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = ${s("1", -3, "s")} = 1&nbsp;ms`, `numărul de oscilații = ${q("t")} · ${q("nu")} = 10<sup>−3</sup>&nbsp;s × 10<sup>6</sup>&nbsp;Hz = 1000`, `Altfel: λ = c/ν = 300&nbsp;m, iar 300&nbsp;km cuprind 1000 de lungimi de undă.`], r: "1&nbsp;ms; 1000 de oscilații" } }
  ]
};

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "Lumina pare să ajungă instantaneu: aprinzi becul și camera se luminează imediat. Totuși lumina are o viteză finită. Afli cum au reușit fizicienii să măsoare o viteză atât de mare și de ce viteza luminii este una dintre cele mai importante constante ale naturii.",
  invata: [
    { t: "p", h: "Galileo Galilei a încercat primul să măsoare viteza luminii. Doi observatori cu felinare stăteau pe două dealuri: primul descoperea felinarul, iar al doilea își descoperea felinarul imediat ce vedea lumina primului. Timpul măsurat era, de fapt, timpul de reacție al oamenilor. Galilei a concluzionat că lumina se propagă foarte repede, dar n-a putut-o măsura." },
    { t: "fig", id: "foto-felinar", foto: "img/t32-felinar.webp", alt: "Un felinar aprins pe un zid de piatră și altul foarte mic, pe un deal îndepărtat, noaptea", cap: "Încercarea lui Galilei: două felinare pe două dealuri. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 55.6, t: "Primul felinar", d: "Primul observator descoperă felinarul și începe să măsoare timpul.", k: ["a"] },
        { x: 86.3, y: 42.3, t: "Al doilea felinar", d: "Al doilea observator își descoperă felinarul când vede lumina primului.", k: ["b"] },
        { x: 59.5, y: 58.2, t: "Drumul luminii", d: "Dacă dealurile sunt la 1,5 km, lumina merge și se întoarce în 0,00001 s. Omul reacționează de zeci de mii de ori mai lent.", k: ["drum"] }
      ] },
    { t: "fig", id: "foto-jupiter", foto: "img/t32-jupiter.webp", alt: "Planeta Jupiter și micul satelit gălbui Io, luminate din stânga", cap: "Jupiter și satelitul Io: „ceasul” folosit de Roemer. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 16.3, y: 60.8, t: "Satelitul Io", d: "Face o rotație în jurul lui Jupiter în aproximativ 42,5 ore, mereu la fel.", k: ["io"] },
        { x: 66.9, y: 15.9, t: "Jupiter", d: "Cea mai mare planetă a Sistemului solar. Se află de circa 5 ori mai departe de Soare decât Pământul.", k: ["jup"] },
        { x: 94.5, y: 50.4, t: "Umbra lui Jupiter", d: "Când Io intră în umbră, nu mai este luminat de Soare și dispare: este o eclipsă.", k: ["umbra"] },
        { x: 8.9, y: 18.5, t: "Lumina Soarelui", d: "Vine din stânga, de aceea umbra se află în dreapta planetei.", k: ["soare"] }
      ] },
    { t: "fig", id: "foto-roemer", foto: "img/t28-cer.webp", alt: "Soarele, orbita Pământului cu două poziții ale Pământului și Jupiter cu satelitul Io; lumina de la Io ajunge la ambele poziții", cap: "Metoda lui Roemer: când Pământul este mai departe de Jupiter, eclipsa satelitului Io se vede mai târziu (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 68.8, t: "Soarele", d: "Pământul se rotește în jurul lui pe o orbită cu diametrul de circa 300 de milioane de kilometri.", k: ["soare"] },
        { x: 52.1, y: 33.1, t: "Pământul aproape de Jupiter", d: "Eclipsele lui Io se observă la timpul calculat.", k: ["p1"] },
        { x: 11.2, y: 82.0, t: "Pământul departe de Jupiter", d: "Lumina are de parcurs în plus diametrul orbitei Pământului, iar eclipsa se vede cu aproximativ 22 de minute mai târziu.", k: ["p2"] },
        { x: 78.9, y: 23.8, t: "Jupiter și satelitul Io", d: "Io intră periodic în umbra lui Jupiter. Aceste eclipse sunt un ceas cosmic foarte precis.", k: ["jup"] }
      ] },
    { t: "ist", img: "img/savant-roemer.webp", sursa: "După un portret de Jacob Coning, circa 1700", titlu: "Ole Roemer (1644–1710)", h: "Astronom danez. În 1676 a observat că eclipsele satelitului Io al lui Jupiter întârzie atunci când Pământul se află mai departe de Jupiter. A explicat întârzierea prin timpul de propagare a luminii și a obținut prima valoare a vitezei ei, de circa 220&nbsp;000&nbsp;km/s." },
    { t: "p", h: "Metoda lui Roemer este <b>astronomică</b>: ea folosește distanțe foarte mari, pe care lumina le parcurge în câteva minute. Pe Pământ distanțele sunt mici, de aceea în <b>metodele de laborator</b> se măsoară intervale de timp foarte scurte, cu roți dințate sau oglinzi care se rotesc repede." },
    { t: "p", h: "În 1849 Armand Fizeau a trimis un fascicul de lumină printre dinții unei roți care se rotea, spre o oglindă aflată la peste 8&nbsp;km. Lumina reflectată se întorcea tot printre dinți. La o anumită viteză de rotație, roata se rotea cât lumina mergea dus-întors, iar lumina întâlnea un dinte. Fizeau a obținut 313&nbsp;000&nbsp;km/s." },
    { t: "fig", id: "foto-roata", foto: "img/t32-roata.webp", alt: "O roată de alamă cu mulți dinți, pe un ax orizontal", cap: "Roata dințată a lui Fizeau. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 18.5, t: "Dinții și golurile", d: "Roata lui Fizeau avea 720 de dinți. Fasciculul de lumină trecea printr-un gol dintre doi dinți.", k: ["dinti"] },
        { x: 12.6, y: 14.8, t: "Lumina care pleacă", d: "Merge spre oglinda aflată la peste 8 km.", k: ["raza"] },
        { x: 91.5, y: 17.2, t: "Lumina care se întoarce", d: "Dacă între timp în locul golului a ajuns un dinte, lumina este oprită și observatorul nu o mai vede.", k: ["int"] },
        { x: 50.0, y: 86.0, t: "Rotația", d: "Din viteza de rotație se află timpul în care roata s-a rotit cu jumătate de pas, adică timpul în care lumina a mers dus-întors.", k: ["rot"] }
      ] },
    { t: "ist", img: "img/savant-fizeau.webp", sursa: "Fotografie: Eugène Pirou, 1883", titlu: "Armand Hippolyte Fizeau (1819–1896)", h: "Fizician francez. În 1849 a măsurat viteza luminii pe Pământ, printr-o metodă de laborator, cu ajutorul unei roți dințate. În 1845, împreună cu Léon Foucault, a fotografiat Soarele." },
    { t: "fig", id: "foto-michelson", foto: "img/t29-fond.webp", alt: "O prismă cu opt fețe-oglindă; lumina vine de sus, merge la oglinda îndepărtată și se întoarce pe altă față, apoi în lunetă", cap: "Metoda lui Michelson: prisma octogonală se rotește cu 1/8 de rotație cât timp lumina parcurge distanța 2l. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.9, y: 10.6, t: "Sursa de lumină", d: "Fasciculul cade pe o față a prismei de oglinzi.", k: ["sursa"] },
        { x: 13.4, y: 29.1, t: "Prisma octogonală", d: "Are 8 fețe-oglindă și se rotește foarte repede. Lumina se vede în lunetă doar când, în timpul drumului dus-întors, prisma s-a rotit exact cu o față (1/8 de rotație).", k: ["prisma"] },
        { x: 96.0, y: 39.7, t: "Oglinda îndepărtată", d: "În experimentul lui Michelson se afla pe un munte, la distanța l = 35&nbsp;km.", k: ["oglinda"] },
        { x: 37.9, y: 89.9, t: "Luneta", d: "Observatorul vede lumina întoarsă după reflexia pe altă față a prismei.", k: ["luneta"] }
      ] },
    { t: "fig", id: "foto-munte", foto: "img/t32-munte.webp", alt: "O oglindă rotundă pe un trepied, lângă o casă de piatră, pe un vârf de munte", cap: "Stația cu oglindă de pe munte (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 34.5, y: 58.2, t: "Oglinda", d: "Trimite lumina înapoi exact spre locul de unde a venit.", k: ["ogl"] },
        { x: 14.9, y: 29.1, t: "Stația", d: "Pe munte aerul este mai curat, iar lumina ajunge mai departe.", k: ["stat"] },
        { x: 78.1, y: 33.1, t: "Distanța", d: "Pentru o viteză exactă trebuie cunoscută foarte precis și distanța l. Ea a fost măsurată cu o eroare de câțiva centimetri.", k: ["dist"] }
      ] },
    { t: "fbox", titlu: "vitezei luminii (metoda lui Michelson)", f: `${q("c")} = ${fr(`2${q("l", "<i>l</i>")}`, q("t"))} = 16 · ${q("l", "<i>l</i>")} · ${q("nrot")}`, q: ["c", "t", "nrot"],
      forme: { nrot: `${q("nrot")} = ${fr(q("c"), `16 ${q("l", "<i>l</i>")}`)}` },
      nota: `Prisma se rotește cu 1/8 de rotație în timpul ${q("t")} = ${fr("1", `8${q("nrot")}`)}, iar lumina parcurge în acest timp distanța 2<i>l</i>.` },
    { t: "exemplu", enunt: "Michelson a așezat oglinda la distanța de 35&nbsp;km, iar lumina se vedea în lunetă când prisma făcea 32&nbsp;138 de rotații pe minut. Ce valoare a vitezei luminii a obținut?",
      seDa: ["<i>l</i> = 35&nbsp;km", `${q("nrot")} = 32&nbsp;138&nbsp;rot/min`], si: [`<i>l</i> = ${s("3,5", 4, "m")}`, `${q("nrot")} = ${fr("32 138", "60")}&nbsp;rot/s ≈ 535,6&nbsp;rot/s`],
      pasi: [`${q("t")} = ${fr("1", `8${q("nrot")}`)} = ${fr("1", "8 × 535,6")}&nbsp;s ≈ ${s("2,334", -4, "s")}`, `${q("c")} = ${fr("2<i>l</i>", q("t"))} = ${fr(`7${p10(4)}&nbsp;m`, `2,334${p10(-4)}&nbsp;s`)} ≈ ${s("3,0", 8, "m/s")}`], r: `${q("c")} ≈ 300&nbsp;000&nbsp;km/s` },
    { t: "ist", img: "img/savant-michelson.webp", sursa: "Fotografie color: Auguste Léon, 1921", titlu: "Albert Abraham Michelson (1852–1931)", h: "Fizician american, laureat al Premiului Nobel (1907). A măsurat viteza luminii cu o precizie tot mai mare, folosind oglinzi care se roteau foarte repede." },
    { t: "def", titlu: "Viteza luminii", h: `<p>Măsurările precise de astăzi au dat pentru viteza luminii în vid valoarea <b>c = 299&nbsp;792,458&nbsp;km/s</b>. În probleme se folosește valoarea rotunjită:</p><p style="text-align:center"><b>c ≈ 300&nbsp;000&nbsp;km/s = ${C}</b>.</p><p>Cu aceeași viteză se propagă în vid <b>toate</b> undele electromagnetice. Aceasta a confirmat ideea lui Maxwell că lumina este o undă electromagnetică.</p>` },
    { t: "stop", q: "De ce Galilei nu a putut măsura viteza luminii cu felinarele?",
      opt: ["Felinarele erau prea slabe", "Lumina parcurgea distanța într-un timp mult mai mic decât timpul de reacție al oamenilor", "Lumina nu se propagă prin aer", "Dealurile erau prea apropiate pentru a se vedea"], c: 1,
      ex: "Lumina parcurge câțiva kilometri în câteva milionimi de secundă, iar omul reacționează în zecimi de secundă.",
      indiciu: "Compară timpul în care lumina trece câțiva kilometri cu timpul de reacție al omului." },
    { t: "fig", id: "foto-laser", foto: "img/t32-laser.webp", alt: "Un observator astronomic noaptea, din care pornește o rază laser verde spre cer", cap: "Astăzi lumina este folosită ca „ruletă”: laserul măsoară distanța până la Lună. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.7, y: 39.7, t: "Raza laser", d: "Observatorul trimite impulsuri foarte scurte de lumină.", k: ["raza"] },
        { x: 62.5, y: 13.2, t: "Luna", d: "Pe ea au fost lăsate oglinzi speciale, care întorc lumina. Impulsul se întoarce după aproximativ 2,6 s.", k: ["luna"] },
        { x: 47.6, y: 62.2, t: "Telescopul", d: "Prinde puțina lumină întoarsă. Din timpul măsurat și viteza luminii se află distanța cu precizie de centimetri.", k: ["cup"] }
      ] },
    { t: "sim", nume: "vitezaLumina" },
    { t: "ext", titlu: "Pentru curioși", h: "Distanțele dintre stele se măsoară în <b>ani-lumină</b>. Un an-lumină este distanța parcursă de lumină într-un an, aproape 9,5 mii de miliarde de kilometri. Lumina celei mai apropiate stele după Soare, Proxima Centauri, vine la noi în circa 4,2 ani." },
    { t: "marimi", lista: ["c", "t", "r", "nrot"] },
    { t: "concepte", lista: ["viteza luminii", "metoda astronomică", "metoda de laborator", "metoda lui Roemer", "metoda lui Fizeau", "metoda lui Michelson", "an-lumină"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cine a obținut prima valoare a vitezei luminii?", opt: ["Galilei", "Roemer", "Michelson", "Maxwell"], c: 1, ex: "Ole Roemer, în 1676, prin observarea eclipselor satelitului Io." },
    { id: "q2", tip: "unic", text: "Ce a observat Roemer?", opt: ["Eclipsele Lunii", "Întârzierea eclipselor satelitului Io al lui Jupiter", "Reflexia luminii pe un munte", "Rotația unei roți dințate"], c: 1, ex: "Când Pământul era mai departe de Jupiter, eclipsele lui Io se vedeau mai târziu." },
    { id: "q3", tip: "comp", text: "Viteza luminii în vid este de aproximativ ___ km/s.", num: true, c: [300000], ex: "c ≈ 300&nbsp;000&nbsp;km/s = 3·10<sup>8</sup>&nbsp;m/s." },
    { id: "q4", tip: "af", text: "Metoda lui Fizeau este o metodă de laborator.", c: true, ex: "Adevărat: distanța și timpul s-au măsurat pe Pământ, cu o roată dințată care se rotea." },
    { id: "q5", tip: "unic", text: "Ce formă avea prisma de oglinzi folosită de Michelson?", opt: ["Triunghiulară", "Pătrată", "Octogonală", "Rotundă"], c: 2, ex: "Prisma avea 8 fețe-oglindă." },
    { id: "q6", tip: "af", text: "Undele radio și lumina se propagă în vid cu viteze diferite.", c: false, ex: "Fals. Toate undele electromagnetice se propagă în vid cu aceeași viteză c." },
    { id: "q7", tip: "unic", text: "Ce este anul-lumină?", opt: ["O unitate de timp", "Distanța parcursă de lumină într-un an", "Timpul în care lumina ajunge de la Soare", "Vârsta unei stele"], c: 1, ex: "Este o unitate de lungime folosită în astronomie." },
    { id: "q8", tip: "pot", text: "Potrivește savantul cu metoda folosită.", st: ["Roemer", "Fizeau", "Michelson"], dr: ["roata dințată", "prisma octogonală de oglinzi", "eclipsele satelitului Io"], c: [2, 0, 1], ex: "Roemer: metoda astronomică; Fizeau și Michelson: metode de laborator." },
    { id: "q9", tip: "unic", text: "De ce în metodele de laborator se folosesc corpuri care se rotesc foarte repede?", opt: ["Ca să lumineze mai tare", "Ca să se poată măsura intervale de timp foarte scurte", "Ca să încălzească aerul", "Ca să mărească viteza luminii"], c: 1, ex: "Pe distanțe de câțiva kilometri lumina are nevoie de zeci de microsecunde." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Distanța de la Pământ la Soare este de 150 de milioane de kilometri. În cât timp ajunge lumina Soarelui la noi?",
      cer: [{ l: q("t"), u: "s", v: 500 }], indiciu: "t = r/c. Răspunsul îl poți scrie și în minute.",
      rez: { seDa: [`${q("r")} = 150&nbsp;000&nbsp;000&nbsp;km`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["se pot folosi kilometrii"], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("150 000 000&nbsp;km", "300 000&nbsp;km/s")} = 500&nbsp;s = 8&nbsp;min 20&nbsp;s`], r: `${q("t")} = 500&nbsp;s` } },
    { id: "p2", nivel: 1, text: "Un semnal laser trimis spre Lună s-a întors după 2,56&nbsp;s. Determină distanța de la Pământ la Lună.",
      cer: [{ l: q("r"), u: "km", v: 384000 }], indiciu: "Lumina a parcurs distanța de două ori.",
      rez: { seDa: [`${q("t")} = 2,56&nbsp;s`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["se pot folosi kilometrii"], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`${q("c")}${q("t")}`, "2")} = ${fr("300 000 × 2,56", "2")}&nbsp;km = 384&nbsp;000&nbsp;km`], r: `${q("r")} = 384&nbsp;000&nbsp;km` } },
    { id: "p3", nivel: 2, text: "Un semnal radio de la o sondă de lângă Marte a ajuns pe Pământ în 12&nbsp;min 40&nbsp;s. La ce distanță se afla Marte?",
      cer: [{ l: q("r"), u: U(11, "m"), v: 2.28 }], indiciu: "Transformă timpul în secunde.",
      rez: { seDa: [`${q("t")} = 12&nbsp;min 40&nbsp;s`], si: [`${q("t")} = 760&nbsp;s`], pasi: [`${q("r")} = ${q("c")}${q("t")} = 3${p10(8)}&nbsp;m/s × 760&nbsp;s = ${s("2,28", 11, "m")} = 228 de milioane de kilometri`], r: `${q("r")} = ${s("2,28", 11, "m")}` } },
    { id: "p4", nivel: 2, text: "Calculează un an-lumină în metri. Consideră că anul are 365 de zile.",
      cer: [{ l: q("r"), u: U(15, "m"), v: 9.46, tol: 0.01 }], indiciu: "Află numărul de secunde dintr-un an.",
      rez: { seDa: [`${q("t")} = 365&nbsp;zile`, `${q("c")} = ${C}`], si: [`${q("t")} = 365 × 24 × 3600&nbsp;s = ${s("3,1536", 7, "s")}`], pasi: [`${q("r")} = ${q("c")}${q("t")} = 3${p10(8)} × 3,1536${p10(7)}&nbsp;m ≈ ${s("9,46", 15, "m")}`], r: `1 an-lumină ≈ ${s("9,46", 15, "m")} ≈ 9461 miliarde de kilometri` } },
    { id: "p5", nivel: 2, text: "Distanța medie de la Soare la Jupiter este de 778 de milioane de kilometri. În câte minute ajunge lumina Soarelui la Jupiter?",
      cer: [{ l: q("t"), u: "min", v: 43.2, tol: 0.01 }], indiciu: "Calculează timpul în secunde, apoi împarte la 60.",
      rez: { seDa: [`${q("r")} = 778&nbsp;000&nbsp;000&nbsp;km`], si: ["se pot folosi kilometrii"], pasi: [`${q("t")} = ${fr("778 000 000&nbsp;km", "300 000&nbsp;km/s")} ≈ 2593&nbsp;s`, `${q("t")} = ${fr("2593", "60")}&nbsp;min ≈ 43,2&nbsp;min`], r: `${q("t")} ≈ 43,2&nbsp;min` } },
    { id: "p6", nivel: 3, text: "Într-o instalație Michelson oglinda îndepărtată se află la 35&nbsp;km. Cu ce frecvență trebuie să se rotească prisma octogonală, pentru ca lumina să se vadă în lunetă? Exprimă rezultatul în rotații pe secundă și în rotații pe minut. (c = 3·10<sup>8</sup>&nbsp;m/s)",
      cer: [{ l: q("nrot"), u: "rot/s", v: 535.7, tol: 0.01 }, { l: q("nrot"), u: "rot/min", v: 32143, tol: 0.01 }], indiciu: "Prisma trebuie să se rotească cu 1/8 de rotație în timpul t = 2l/c.",
      rez: { seDa: ["<i>l</i> = 35&nbsp;km", `${q("c")} = ${C}`], si: [`<i>l</i> = ${s("3,5", 4, "m")}`], pasi: [`${q("t")} = ${fr("2<i>l</i>", q("c"))} = ${fr(`7${p10(4)}`, `3${p10(8)}`)}&nbsp;s ≈ ${s("2,333", -4, "s")}`, `În acest timp prisma face 1/8 de rotație: ${q("nrot")} = ${fr("1", `8${q("t")}`)} = ${fr(q("c"), "16<i>l</i>")} = ${fr(`3${p10(8)}`, `16 × 3,5${p10(4)}`)}&nbsp;rot/s ≈ 535,7&nbsp;rot/s`, `${q("nrot")} ≈ 535,7 × 60&nbsp;rot/min ≈ 32&nbsp;143&nbsp;rot/min`], r: "≈ 535,7&nbsp;rot/s ≈ 32&nbsp;143&nbsp;rot/min" } }
  ]
};

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "Undele radio, lumina, razele X și razele gama sunt de aceeași natură: toate sunt unde electromagnetice. Ele diferă doar prin lungimea de undă, dar această diferență le schimbă complet proprietățile. Afli cum este alcătuită scara undelor electromagnetice și unde se folosește fiecare domeniu.",
  invata: [
    { t: "p", h: "Toate undele electromagnetice se propagă în vid cu aceeași viteză și transportă energie. Ele se deosebesc prin <b>lungimea de undă</b> (și deci prin frecvență). Lungimile de undă cunoscute sunt cuprinse între circa 10<sup>−14</sup>&nbsp;m și sute de kilometri. Ordonate după lungimea de undă, undele formează <b>scara (spectrul) undelor electromagnetice</b>." },
    { t: "fig", id: "foto-spectru", foto: "img/t33-spectru.webp", alt: "Șapte fotografii pentru cele șapte domenii ale scării undelor electromagnetice, sub o undă tot mai deasă", cap: "Scara undelor electromagnetice: de la stânga la dreapta lungimea de undă scade, iar frecvența crește (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.7, y: 27.8, t: "Undele radio", d: "Lungimi de undă de la circa 1&nbsp;mm până la sute de kilometri. Se obțin cu circuite oscilante și antene.", k: ["radio"] },
        { x: 22.5, y: 27.8, t: "Microundele", d: "Lungimi de undă de la circa 1&nbsp;mm la 30&nbsp;cm. Sunt folosite de radare, telefoane mobile, rețele Wi-Fi și cuptoare cu microunde.", k: ["micro"] },
        { x: 36.2, y: 27.8, t: "Radiația infraroșie", d: "Între 1&nbsp;mm și 0,76&nbsp;μm. O emit toate corpurile încălzite; o simțim ca pe o căldură.", k: ["ir"] },
        { x: 50.0, y: 27.8, t: "Lumina vizibilă", d: "Între 0,76&nbsp;μm (roșu) și 0,38&nbsp;μm (violet). Este singurul domeniu pe care îl percepe ochiul.", k: ["viz"] },
        { x: 63.8, y: 27.8, t: "Radiația ultravioletă", d: "Între 0,38&nbsp;μm și circa 10<sup>−9</sup>&nbsp;m. O emite Soarele; în doze mici produce bronzul, în doze mari arde pielea.", k: ["uv"] },
        { x: 77.5, y: 27.8, t: "Razele X (Röntgen)", d: "Între circa 10<sup>−8</sup>&nbsp;m și 10<sup>−11</sup>&nbsp;m. Trec prin țesuturile moi și sunt oprite de oase și de metale.", k: ["x"] },
        { x: 91.3, y: 27.8, t: "Radiația gama", d: "Sub 10<sup>−11</sup>&nbsp;m. Este emisă de nucleele atomice; are cea mai mare putere de pătrundere și o oprește doar un strat gros de plumb sau beton.", k: ["g"] }
      ] },
    { t: "sim", nume: "spectru" },
    { t: "def", titlu: "Scara undelor electromagnetice", h: "<p>Cu cât <b>lungimea de undă este mai mică</b> (frecvența mai mare), cu atât unda:</p><p>• poartă mai multă energie;</p><p>• pătrunde mai ușor prin substanțe;</p><p>• acționează mai puternic asupra organismelor vii.</p><p>Undele cu lungime de undă mare se propagă mai ușor pe distanțe mari, ocolesc obstacolele și sunt potrivite pentru comunicații.</p>" },
    { t: "p", h: "Domeniile scării nu au granițe stricte: domeniile vecine se suprapun parțial. Ele diferă mai ales prin <b>modul în care se obțin</b>: undele radio le emit electronii care oscilează în antene, radiația infraroșie, lumina și ultravioletele le emit atomii și moleculele, razele X apar la frânarea electronilor rapizi, iar razele gama sunt emise de nucleele atomice." },
    { t: "stop", q: "Care dintre radiații are cea mai mică lungime de undă?",
      opt: ["Undele radio", "Lumina roșie", "Razele ultraviolete", "Razele gama"], c: 3,
      ex: "Razele gama au lungimi de undă sub 10<sup>−11</sup>&nbsp;m, cele mai mici de pe scară.",
      indiciu: "Gândește-te care radiație are cea mai mare putere de pătrundere." },
    { t: "fig", id: "foto-cuptor", foto: "img/t33-cuptor.webp", alt: "Un cuptor cu microunde cu ușa închisă, în care se află un bol cu supă", cap: "Microundele încălzesc mâncarea. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.3, y: 38.4, t: "Sita metalică din ușă", d: "Găurile au circa 1&nbsp;mm, iar microundele au lungimea de undă de aproximativ 12&nbsp;cm: nu pot trece. Lumina are lungimea de undă mult mai mică și trece, de aceea vedem mâncarea.", k: ["sita"] },
        { x: 43.9, y: 58.2, t: "Mâncarea", d: "Câmpul electric variabil rotește mereu moleculele de apă, iar mâncarea se încălzește.", k: ["supa"] },
        { x: 72.9, y: 7.9, t: "Carcasa metalică", d: "Pereții metalici reflectă microundele și le țin în interior. Cuptorul nu se folosește cu ușa deteriorată.", k: ["cutie"] }
      ] },
    { t: "fig", id: "foto-termoviziune", foto: "img/t33-termoviziune.webp", alt: "O casă noaptea, în culori false: ferestrele galbene, pereții și acoperișul albastru-violet", cap: "O casă văzută cu camera de termoviziune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 37.7, t: "Zonele calde", d: "Ferestrele emit mai multă radiație infraroșie: pe aici casa pierde căldură.", k: ["cald"] },
        { x: 40.6, y: 51.6, t: "Pereții reci", d: "Emit mai puțină radiație infraroșie, deci căldura rămâne în casă.", k: ["rece"] },
        { x: 56.5, y: 25.1, t: "Acoperișul", d: "Este rece la exterior: podul este bine izolat termic.", k: ["acop"] },
        { x: 13.4, y: 14.6, t: "Culorile", d: "Nu sunt culori reale. Ochiul nu vede radiația infraroșie, iar camera îi atribuie culori: galben pentru cald, albastru pentru rece.", k: ["cul"] }
      ] },
    { t: "fig", id: "foto-telecomanda", foto: "img/t33-telecomanda.webp", alt: "O telecomandă neagră pe o masă; la capătul din față luminează slab o diodă mică", cap: "Telecomanda trimite comenzi prin radiație infraroșie. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 58.8, y: 74.1, t: "Dioda", d: "Emite impulsuri de radiație infraroșie. Ochiul nu le vede, dar camera multor telefoane le arată ca pe o lumină violetă.", k: ["dioda"] },
        { x: 92.3, y: 74.1, t: "Radiația infraroșie", d: "Duce comanda până la televizor. Aici este desenată schematic.", k: ["raza"] },
        { x: 33.5, y: 30.4, t: "Butoanele", d: "Fiecare buton trimite alt șir de impulsuri. <b>Experiment:</b> privește dioda prin camera telefonului și apasă un buton.", k: ["but"] }
      ] },
    { t: "fig", id: "foto-curcubeu", foto: "img/t33-curcubeu.webp", alt: "Un curcubeu întreg deasupra unei văi verzi cu un sat, pe fundalul norilor întunecați", cap: "Curcubeul: picăturile de ploaie despart lumina albă a Soarelui în culori. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 13.2, t: "Roșu, 0,76&nbsp;μm", d: "Se află la marginea exterioară. Are cea mai mare lungime de undă din lumina vizibilă.", k: ["ros"] },
        { x: 37.2, y: 34.7, t: "Violet, 0,38&nbsp;μm", d: "Se află la marginea interioară. Are cea mai mică lungime de undă.", k: ["vio"] },
        { x: 50.0, y: 43.7, t: "Picăturile de ploaie", d: "Fiecare picătură refractă lumina și o descompune în culori, ca o prismă. Soarele se află în spatele privitorului.", k: ["nori"] },
        { x: 91.1, y: 17.2, t: "Al doilea curcubeu", d: "Este mai slab și are culorile în ordine inversă, pentru că lumina s-a reflectat de două ori în picături.", k: ["doi"] }
      ] },
    { t: "ret", titlu: "Lumina vizibilă", h: "<p>Ochiul percepe undele cu lungimea între <b>0,38&nbsp;μm</b> (violet) și <b>0,76&nbsp;μm</b> (roșu). Între ele se află culorile curcubeului: roșu, oranj, galben, verde, albastru, indigo, violet.</p><p>Lumina albă a Soarelui este un amestec al tuturor acestor culori.</p>" },
    { t: "fig", id: "foto-minerale", foto: "img/t33-minerale.webp", alt: "O lampă cu lumină violetă și mai multe pietre care strălucesc verde, portocaliu, roz și galben", cap: "Radiația ultravioletă face unele minerale să strălucească. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 15.6, y: 23.8, t: "Lampa cu ultraviolete", d: "Emite radiație ultravioletă, invizibilă, și puțină lumină violetă, pe care o vedem.", k: ["lampa"] },
        { x: 24.6, y: 56.9, t: "Radiația ultravioletă", d: "Cade pe minerale și le transmite energie.", k: ["raze"] },
        { x: 55.1, y: 58.2, t: "Mineralele", d: "Absorb radiația ultravioletă și emit lumină vizibilă. Fenomenul se numește fluorescență și ajută la verificarea bancnotelor.", k: ["min"] },
        { x: 89.3, y: 26.5, t: "Protecția", d: "Nu privi direct spre lampă: ultravioletele pot vătăma ochii și pielea.", k: ["pro"] }
      ] },
    { t: "fig", id: "foto-radiografie", foto: "img/t33-radiografie.webp", alt: "Radiografia unei mâini: oasele sunt albe, țesuturile moi gri, fundalul negru", cap: "Radiografia unei mâini, făcută cu raze X. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 62.2, t: "Oasele", d: "Conțin calciu și absorb puternic razele X. Pe imagine rămân albe.", k: ["os"] },
        { x: 40.2, y: 52.9, t: "Țesuturile moi", d: "Pielea și mușchii absorb puțin razele X, de aceea se văd gri.", k: ["tes"] },
        { x: 82.6, y: 45.0, t: "Fundalul", d: "Aici razele X au ajuns neoprite, iar imaginea este neagră.", k: ["fon"] },
        { x: 39.4, y: 41.0, t: "Articulațiile", d: "Între oase se află cartilaj, care lasă razele să treacă. Medicul vede astfel dacă un os este rupt sau deplasat.", k: ["art"] }
      ] },
    { t: "ist", img: "img/savant-rontgen.webp", sursa: "Fotografie: Erwin Hanfstaengl, Frankfurt pe Main", titlu: "Wilhelm Conrad Röntgen (1845–1923)", h: "Fizician german. În 1895 a descoperit o radiație necunoscută care trecea prin hârtie, lemn și prin mâna omului, lăsând pe placa fotografică umbra oaselor. A numit-o raze X. În 1901 a primit primul Premiu Nobel pentru fizică." },
    { t: "exemplu", enunt: "Determină frecvența luminii verzi cu lungimea de undă de 0,5&nbsp;μm.",
      seDa: [`${q("lam")} = 0,5&nbsp;μm`, `${q("c")} = ${C}`], si: [`${q("lam")} = ${s("5", -7, "m")}`],
      pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, `5${p10(-7)}&nbsp;m`)} = ${s("6", 14, "Hz")}`], r: `${q("nu")} = ${s("6", 14, "Hz")}` },
    { t: "fig", id: "foto-radioterapie", foto: "img/t33-radioterapie.webp", alt: "O sală de spital cu un aparat alb de radioterapie și o masă pentru pacient", cap: "Aparat de radioterapie: radiația distruge celulele tumorii. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59.5, y: 33.1, t: "Capul aparatului", d: "De aici iese fasciculul. Acest aparat, un accelerator, produce raze X de energie foarte mare. Alte aparate folosesc raze gama, emise de nucleele de cobalt.", k: ["cap"] },
        { x: 58.0, y: 50.9, t: "Fasciculul", d: "Este invizibil; aici este desenat schematic. Pătrunde adânc în corp.", k: ["fas"] },
        { x: 18.6, y: 33.1, t: "Brațul rotitor", d: "Se rotește în jurul pacientului. Fasciculele din toate direcțiile se întâlnesc în tumoare, iar țesuturile sănătoase primesc mai puțină radiație.", k: ["brat"] },
        { x: 71.4, y: 68.8, t: "Masa", d: "Pacientul stă nemișcat, așezat cu precizie de milimetri.", k: ["masa"] },
        { x: 84.1, y: 41.0, t: "Pereții", d: "Sunt din beton gros, pentru a opri radiația. În timpul tratamentului personalul stă în altă încăpere.", k: ["perete"] }
      ] },
    { t: "ext", titlu: "Aplicații și protecție", h: "Radiația infraroșie este folosită în camerele de termoviziune și în telecomenzi. Ultravioletele dezinfectează apa și aerul, dar pot arde pielea și ochii: de aceea vara folosim cremă de protecție și ochelari de soare. Razele X sunt folosite în radiografie, iar razele gama în tratarea tumorilor și în sterilizarea instrumentelor medicale. Lucrul cu razele X și gama cere ecrane de protecție din plumb." },
    { t: "marimi", lista: ["lam", "nu", "c"] },
    { t: "concepte", lista: ["scara undelor electromagnetice", "unde radio", "microunde", "radiație infraroșie", "lumina vizibilă", "radiație ultravioletă", "raze X", "radiație gama"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Prin ce se deosebesc între ele undele electromagnetice din domenii diferite?", opt: ["Prin viteza de propagare în vid", "Prin lungimea de undă (frecvență)", "Prin faptul că unele sunt longitudinale", "Prin sarcina electrică"], c: 1, ex: "În vid toate au aceeași viteză; diferă lungimea de undă și deci frecvența." },
    { id: "q2", tip: "pot", text: "Potrivește radiația cu una dintre aplicațiile ei.", st: ["Radiația infraroșie", "Razele X", "Microundele", "Razele gama"], dr: ["radiografia oaselor", "tratarea tumorilor", "telecomanda televizorului", "telefonia mobilă"], c: [2, 0, 3, 1], ex: "Fiecare domeniu are aplicațiile lui, după cum pătrunde prin substanță și cât de puternic acționează." },
    { id: "q3", tip: "af", text: "Lumina vizibilă ocupă o parte foarte mică din scara undelor electromagnetice.", c: true, ex: "Adevărat: doar între 0,38&nbsp;μm și 0,76&nbsp;μm." },
    { id: "q4", tip: "unic", text: "Care culoare are cea mai mare lungime de undă?", opt: ["Violet", "Verde", "Albastru", "Roșu"], c: 3, ex: "Lumina roșie are circa 0,76&nbsp;μm, iar cea violetă 0,38&nbsp;μm." },
    { id: "q5", tip: "mult", text: "Bifează radiațiile care au lungimea de undă mai mică decât lumina vizibilă.", opt: ["Ultravioletele", "Razele X", "Undele radio", "Razele gama", "Radiația infraroșie"], c: [0, 1, 3], ex: "Spre lungimi de undă mici urmează ultravioletele, razele X și razele gama." },
    { id: "q6", tip: "unic", text: "Cine a descoperit razele X?", opt: ["Hertz", "Röntgen", "Becquerel", "Rutherford"], c: 1, ex: "Wilhelm Conrad Röntgen, în 1895." },
    { id: "q7", tip: "af", text: "Undele cu frecvența mai mare pătrund mai ușor prin substanțe.", c: true, ex: "Adevărat: de aceea razele X și gama trec prin corpul omului, iar lumina nu." },
    { id: "q8", tip: "unic", text: "Ce radiație ne arde pielea vara, dacă stăm mult la soare?", opt: ["Infraroșie", "Ultravioletă", "Undele radio", "Microundele"], c: 1, ex: "Ultravioletele produc bronzul, iar în doze mari arsuri." },
    { id: "q9", tip: "comp", text: "Ochiul percepe lumina cu lungimea de undă între 0,38&nbsp;μm și ___ μm.", num: true, c: [0.76], ex: "Lumina roșie are lungimea de undă de circa 0,76&nbsp;μm." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină frecvența luminii roșii cu lungimea de undă de 0,75&nbsp;μm.",
      cer: [{ l: q("nu"), u: U(14, "Hz"), v: 4 }], indiciu: "1&nbsp;μm = 10<sup>−6</sup>&nbsp;m.",
      rez: { seDa: [`${q("lam")} = 0,75&nbsp;μm`], si: [`${q("lam")} = ${s("7,5", -7, "m")}`], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, `7,5${p10(-7)}`)}&nbsp;Hz = ${s("4", 14, "Hz")}`], r: `${q("nu")} = ${s("4", 14, "Hz")}` } },
    { id: "p2", nivel: 1, text: `Razele X folosite în radiografie au lungimea de undă de ${s("1", -10, "m")}. Determină frecvența lor.`,
      cer: [{ l: q("nu"), u: U(18, "Hz"), v: 3 }], indiciu: "ν = c/λ.",
      rez: { seDa: [`${q("lam")} = ${s("1", -10, "m")}`], si: ["datele sunt în SI"], pasi: [`${q("nu")} = ${fr(`3${p10(8)}`, `10<sup>−10</sup>`)}&nbsp;Hz = ${s("3", 18, "Hz")}`], r: `${q("nu")} = ${s("3", 18, "Hz")}` } },
    { id: "p3", nivel: 2, text: `O radiație are frecvența de ${s("1", 15, "Hz")}. Determină lungimea ei de undă și spune din ce domeniu al scării face parte.`,
      cer: [{ l: q("lam"), u: U(-7, "m"), v: 3 }], indiciu: "Compară rezultatul cu limitele luminii vizibile (0,38–0,76&nbsp;μm).",
      rez: { seDa: [`${q("nu")} = ${s("1", 15, "Hz")}`], si: ["datele sunt în SI"], pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}`, `10<sup>15</sup>`)}&nbsp;m = ${s("3", -7, "m")} = 0,3&nbsp;μm`, "0,3&nbsp;μm < 0,38&nbsp;μm, deci radiația este ultravioletă."], r: `${q("lam")} = 0,3&nbsp;μm; radiație ultravioletă` } },
    { id: "p4", nivel: 2, text: "Determină intervalul de frecvențe al luminii vizibile (0,38&nbsp;μm – 0,76&nbsp;μm).",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: U(14, "Hz"), v: 3.95, tol: 0.01 }, { l: `${q("nu")}<sub>max</sub>`, u: U(14, "Hz"), v: 7.89, tol: 0.01 }], indiciu: "Frecvența cea mai mică îi corespunde luminii roșii.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 0,38&nbsp;μm`, `${q("lam")}<sub>2</sub> = 0,76&nbsp;μm`], si: [`${q("lam")}<sub>1</sub> = ${s("3,8", -7, "m")}; ${q("lam")}<sub>2</sub> = ${s("7,6", -7, "m")}`], pasi: [`${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, `7,6${p10(-7)}`)}&nbsp;Hz ≈ ${s("3,95", 14, "Hz")}`, `${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, `3,8${p10(-7)}`)}&nbsp;Hz ≈ ${s("7,89", 14, "Hz")}`], r: `de la ${s("3,95", 14, "Hz")} până la ${s("7,89", 14, "Hz")}` } },
    { id: "p5", nivel: 2, text: "Telecomanda unui televizor emite radiație infraroșie cu lungimea de undă de 940&nbsp;nm. Determină frecvența ei. (1&nbsp;nm = 10<sup>−9</sup>&nbsp;m)",
      cer: [{ l: q("nu"), u: U(14, "Hz"), v: 3.19, tol: 0.01 }], indiciu: "Transformă nanometrii în metri.",
      rez: { seDa: [`${q("lam")} = 940&nbsp;nm`], si: [`${q("lam")} = ${s("9,4", -7, "m")}`], pasi: [`${q("nu")} = ${fr(`3${p10(8)}`, `9,4${p10(-7)}`)}&nbsp;Hz ≈ ${s("3,19", 14, "Hz")}`], r: `${q("nu")} ≈ ${s("3,19", 14, "Hz")}` } },
    { id: "p6", nivel: 3, text: "Un radar trimite un impuls de microunde spre un avion. Impulsul reflectat se întoarce după 200&nbsp;μs. La ce distanță se află avionul?",
      cer: [{ l: q("r"), u: "km", v: 30 }], indiciu: "Unda parcurge distanța până la avion de două ori.",
      rez: { seDa: [`${q("t")} = 200&nbsp;μs`, `${q("c")} = ${C}`], si: [`${q("t")} = ${s("2", -4, "s")}`], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`${q("c")}${q("t")}`, "2")} = ${fr(`3${p10(8)} × 2${p10(-4)}`, "2")}&nbsp;m = ${s("3", 4, "m")} = 30&nbsp;km`], r: `${q("r")} = 30&nbsp;km` } }
  ]
};

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "Ascultăm radioul în mașină, vorbim la telefon cu prietenii din alt oraș și vedem transmisii în direct de pe alt continent. Toate acestea sunt posibile datorită undelor radio. Afli cum se împart undele radio după lungimea de undă și de ce unele ocolesc Pământul, iar altele pleacă în spațiul cosmic.",
  invata: [
    { t: "p", h: "<b>Undele radio</b> sunt undele electromagnetice cu lungimea de undă mai mare de circa 1&nbsp;mm. Ele sunt emise de antenele în care oscilează curenți electrici de frecvență înaltă și sunt recepționate de alte antene, în care produc curenți foarte slabi, amplificați apoi de aparat." },
    { t: "fig", id: "foto-turn34", foto: "img/t34-turn.webp", alt: "Un turn metalic înalt cu antene rotunde și antene-panou, pe un deal, la apus", cap: "Un turn de telecomunicații cu mai multe feluri de antene. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 46.3, t: "Antenele parabolice", d: "Trimit microunde într-un fascicul îngust spre alt turn. Așa se leagă orașele între ele fără cablu.", k: ["par"] },
        { x: 58.0, y: 15.2, t: "Antenele-panou", d: "Sunt antene de telefonie mobilă: fiecare acoperă o parte din zona din jur.", k: ["pan"] },
        { x: 67.0, y: 47.6, t: "Înălțimea", d: "Undele ultrascurte nu ocolesc Pământul. Cu cât antena este mai sus, cu atât se „vede” mai departe.", k: ["inalt"] }
      ] },
    { t: "def", titlu: "Clasificarea undelor radio", h: "<p><b>Unde foarte lungi</b>: zeci de kilometri.</p><p><b>Unde lungi</b>: de la 10<sup>4</sup>&nbsp;m la 10<sup>3</sup>&nbsp;m.</p><p><b>Unde medii</b>: de la 10<sup>3</sup>&nbsp;m la 10<sup>2</sup>&nbsp;m.</p><p><b>Unde scurte</b>: de la 100&nbsp;m la 10&nbsp;m.</p><p><b>Unde ultrascurte</b>: metrice (10&nbsp;m – 1&nbsp;m), decimetrice și centimetrice.</p>" },
    { t: "fig", id: "foto-ionosfera", foto: "img/t34-unde.webp", alt: "Pământul văzut din spațiu; de la o antenă pornesc trei feluri de unde: de-a lungul suprafeței, reflectate de ionosferă și spre un satelit", cap: "Propagarea undelor radio: undele lungi ocolesc Pământul, cele scurte se reflectă de ionosferă, cele ultrascurte trec prin ea (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 31.2, t: "Ionosfera", d: "Stratul superior al atmosferei, la 100–300&nbsp;km înălțime, în care aerul este ionizat de radiația Soarelui. Ea reflectă undele radio cu lungimea mai mare de 10&nbsp;m.", k: ["iono"] },
        { x: 18.2, y: 72.1, t: "Undele lungi și medii", d: "Lungimea de undă de peste 100&nbsp;m: ocolesc suprafața Pământului (se propagă de-a lungul ei).", k: ["lungi"] },
        { x: 73.3, y: 53.6, t: "Undele scurte", d: "Între 10&nbsp;m și 100&nbsp;m: se reflectă de ionosferă și de suprafața Pământului, de mai multe ori, și pot ajunge pe partea opusă a planetei.", k: ["scurte"] },
        { x: 41.7, y: 15.9, t: "Undele ultrascurte", d: "Sub 10&nbsp;m: trec prin ionosferă în spațiul cosmic. Se folosesc pentru legătura cu sateliții și navele cosmice, iar pe Pământ doar în limita vizibilității directe.", k: ["us"] }
      ] },
    { t: "sim", nume: "radioUnde" },
    { t: "ret", titlu: "Cum se propagă undele radio", h: "<p>1. Undele cu λ &gt; 100&nbsp;m <b>ocolesc</b> Pământul.</p><p>2. Undele cu 10&nbsp;m &lt; λ &lt; 100&nbsp;m se <b>reflectă de ionosferă</b>: cu ele se poate comunica pe orice distanță de pe Pământ.</p><p>3. Undele cu λ &lt; 10&nbsp;m <b>trec prin ionosferă</b>: ele servesc pentru televiziune, telefonie mobilă, radiolocație și comunicații cosmice.</p>" },
    { t: "stop", q: "Pe ce unde ar trebui să lucreze stația care comunică cu o sondă spațială?",
      opt: ["Unde lungi", "Unde medii", "Unde scurte", "Unde ultrascurte"], c: 3,
      ex: "Doar undele cu lungimea mai mică de 10&nbsp;m trec prin ionosferă spre spațiul cosmic.",
      indiciu: "Care unde nu sunt reflectate de ionosferă?" },
    { t: "ist", img: "img/savant-popov.webp", sursa: "Fotografie de epocă", titlu: "Aleksandr Popov (1859–1906)", h: "Fizician rus. În 1895 a construit un aparat care recepționa undele electromagnetice și a înregistrat cu el descărcările de fulger." },
    { t: "ist", img: "img/savant-marconi.webp", sursa: "Fotografie: Pach Brothers, 1908", titlu: "Guglielmo Marconi (1874–1937)", h: "Inventator italian. A realizat transmisii fără fir la distanțe tot mai mari: în 1899 peste Canalul Mânecii, între Anglia și Franța, iar în 1901 peste Oceanul Atlantic. În 1909 a primit Premiul Nobel pentru fizică, împreună cu Karl Ferdinand Braun." },
    { t: "p", h: "<b>Radiolocația (radarul)</b> folosește microundele: antena trimite impulsuri scurte, iar acestea se reflectă de avioane, nave sau nori. Din timpul în care impulsul se întoarce se calculează distanța până la obiect. Radarele dirijează traficul aerian, arată furtunile și măsoară viteza mașinilor." },
    { t: "fig", id: "foto-radar", foto: "img/t34-radar.webp", alt: "Antena curbată a unui radar pe un turn metalic și un avion alb care zboară pe cer senin", cap: "Radarul din aeroport află distanța până la avion. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 9.7, y: 26.5, t: "Antena radarului", d: "Se rotește și cercetează cerul în toate direcțiile. Emite impulsuri scurte și primește ecoul lor.", k: ["ant"] },
        { x: 46.1, y: 19.8, t: "Impulsul trimis", d: "Se propagă cu viteza luminii, <span class='mi'>c</span> = 3·10<sup>8</sup>&nbsp;m/s.", k: ["trimis"] },
        { x: 48.4, y: 36.4, t: "Impulsul reflectat", d: "Este mult mai slab. Distanța este <span class='mi'>c</span> · <span class='mi'>t</span> : 2, pentru că impulsul merge dus-întors. Exemplu: <span class='mi'>t</span> = 0,0002&nbsp;s înseamnă 30&nbsp;km.", k: ["intors"] },
        { x: 91.5, y: 26.5, t: "Avionul", d: "Suprafața lui metalică reflectă undele radio. Fiecare rotație a antenei arată noua lui poziție.", k: ["avion"] }
      ] },
    { t: "exemplu", enunt: "Un post de radio emite pe frecvența de 101,5&nbsp;MHz. Determină lungimea de undă și domeniul din care face parte.",
      seDa: [`${q("nu")} = 101,5&nbsp;MHz`], si: [`${q("nu")} = ${s("1,015", 8, "Hz")}`],
      pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}`, `1,015${p10(8)}`)}&nbsp;m ≈ 2,96&nbsp;m`, "1&nbsp;m < λ < 10&nbsp;m: unde ultrascurte metrice."], r: `${q("lam")} ≈ 2,96&nbsp;m; unde ultrascurte` },
    { t: "fig", id: "foto-masina", foto: "img/t34-masina.webp", alt: "Bordul unei mașini cu aparat de radio; prin parbriz se vede un drum de țară", cap: "Radioul din mașină recepționează unde ultrascurte. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40.9, y: 70.1, t: "Aparatul de radio", d: "Transformă undele prinse de antenă în sunet. Pentru postul din exemplu lungimea de undă este de aproape 3&nbsp;m.", k: ["aparat"] },
        { x: 55.1, y: 78.0, t: "Butonul", d: "Cu el alegi frecvența postului dorit.", k: ["buton"] },
        { x: 51.3, y: 42.3, t: "La drum lung", d: "După câteva zeci de kilometri postul se aude tot mai slab: undele ultrascurte ajung puțin dincolo de orizont. Atunci cauți același post pe altă frecvență.", k: ["drum"] }
      ] },
    { t: "fig", id: "foto-gps34", foto: "img/t34-satelit.webp", alt: "Un satelit cu panouri solare lungi și două antene, iar în colțul din stânga jos Pământul", cap: "Satelitul de comunicații primește semnalul și îl trimite mai departe (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.7, y: 68.8, t: "Semnalul care urcă", d: "O stație de pe Pământ trimite programul spre satelit cu unde ultrascurte, care trec prin ionosferă.", k: ["urca"] },
        { x: 49.1, y: 82.7, t: "Semnalul care coboară", d: "Satelitul amplifică semnalul și îl trimite spre Pământ, pe altă frecvență.", k: ["coboara"] },
        { x: 75.1, y: 68.8, t: "Antenele", d: "Sunt îndreptate mereu spre Pământ.", k: ["ant"] },
        { x: 28.3, y: 25.1, t: "Panourile solare", d: "Transformă lumina Soarelui în energie electrică pentru aparatele satelitului.", k: ["pan"] },
        { x: 87.8, y: 80.7, t: "Distanța", d: "Un satelit geostaționar se află la circa 36&nbsp;000&nbsp;km deasupra ecuatorului. Semnalul parcurge această distanță în 0,12&nbsp;s.", k: ["dist"] }
      ] },
    { t: "fig", id: "foto-antena", foto: "img/t34-antena.webp", alt: "O antenă de satelit albă prinsă de peretele unei case; undele se reflectă de disc spre capul receptor", cap: "Antena parabolică adună undele venite de la satelit. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.7, y: 31.7, t: "Discul", d: "Reflectă undele, ca o oglindă concavă, și le adună într-un singur loc. Un disc mai mare prinde mai multă energie.", k: ["disc"] },
        { x: 75.1, y: 14.6, t: "Undele de la satelit", d: "Vin de foarte departe, de aceea sunt practic paralele. Aici sunt desenate schematic.", k: ["raze"] },
        { x: 74.4, y: 52.9, t: "Capul receptor", d: "Se află în focar, unde se strâng undele. Transformă semnalul foarte slab în semnal electric.", k: ["cap"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Sateliții geostaționari se află la circa 36&nbsp;000&nbsp;km deasupra ecuatorului și se rotesc odată cu Pământul, de aceea par nemișcați pe cer. Antena de televiziune prin satelit este îndreptată mereu spre același punct de pe cer." },
    { t: "marimi", lista: ["lam", "nu", "c", "t"] },
    { t: "concepte", lista: ["unde radio", "unde lungi", "unde medii", "unde scurte", "unde ultrascurte", "ionosfera", "radiolocația", "antenă"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce unde radio se reflectă de ionosferă?", opt: ["Undele cu λ < 10&nbsp;m", "Undele cu 10&nbsp;m < λ < 100&nbsp;m", "Doar undele foarte lungi", "Niciuna"], c: 1, ex: "Undele scurte se reflectă de ionosferă și de suprafața Pământului." },
    { id: "q2", tip: "comp", text: "Ionosfera se află la înălțimea de 100 – ___ km.", num: true, c: [300], ex: "Ionosfera este stratul ionizat al atmosferei, la 100–300&nbsp;km." },
    { id: "q3", tip: "af", text: "Undele ultrascurte trec prin ionosferă în spațiul cosmic.", c: true, ex: "Adevărat: de aceea ele se folosesc pentru comunicațiile cosmice." },
    { id: "q4", tip: "unic", text: "Între ce valori se află lungimea undelor medii?", opt: ["10–100&nbsp;m", "100–1000&nbsp;m", "1–10&nbsp;km", "1–10&nbsp;m"], c: 1, ex: "Undele medii: de la 10<sup>2</sup>&nbsp;m la 10<sup>3</sup>&nbsp;m." },
    { id: "q5", tip: "unic", text: "Ce unde folosește radarul?", opt: ["Unde lungi", "Unde medii", "Microunde", "Raze X"], c: 2, ex: "Radarul trimite impulsuri de microunde (unde centimetrice)." },
    { id: "q6", tip: "mult", text: "Bifează afirmațiile corecte despre Marconi.", opt: ["A transmis semnale radio peste Atlantic în 1901", "A primit Premiul Nobel în 1909", "A descoperit razele X", "A transmis semnale între Anglia și Franța în 1899"], c: [0, 1, 3], ex: "Razele X le-a descoperit Röntgen." },
    { id: "q7", tip: "af", text: "Undele lungi ocolesc suprafața Pământului.", c: true, ex: "Adevărat: undele cu λ > 100&nbsp;m se propagă de-a lungul suprafeței Pământului." },
    { id: "q8", tip: "unic", text: "De ce televiziunea pe unde ultrascurte se recepționează doar în limita vizibilității directe a antenei?", opt: ["Pentru că aceste unde sunt foarte slabe", "Pentru că ele nu ocolesc Pământul și nu se reflectă de ionosferă", "Pentru că se propagă mai încet", "Pentru că sunt absorbite de apă"], c: 1, ex: "Ele se propagă în linie dreaptă și pleacă în spațiul cosmic." },
    { id: "q9", tip: "unic", text: "Ce lungime de undă are un post de radio pe frecvența de 1&nbsp;MHz?", opt: ["3&nbsp;m", "30&nbsp;m", "300&nbsp;m", "3&nbsp;km"], c: 2, ex: "λ = c/ν = 3·10<sup>8</sup>/10<sup>6</sup>&nbsp;m = 300&nbsp;m: unde medii." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un post de radio pe unde medii emite unde cu lungimea de 250&nbsp;m. Pe ce frecvență lucrează?",
      cer: [{ l: q("nu"), u: "MHz", v: 1.2 }], indiciu: "ν = c/λ.",
      rez: { seDa: [`${q("lam")} = 250&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${q("nu")} = ${fr(`3${p10(8)}&nbsp;m/s`, "250&nbsp;m")} = ${s("1,2", 6, "Hz")} = 1,2&nbsp;MHz`], r: `${q("nu")} = 1,2&nbsp;MHz` } },
    { id: "p2", nivel: 1, text: "Un satelit geostaționar se află la 36&nbsp;000&nbsp;km deasupra Pământului. În cât timp ajunge semnalul de la stația de emisie la satelit și înapoi pe Pământ?",
      cer: [{ l: q("t"), u: "s", v: 0.24 }], indiciu: "Semnalul parcurge de două ori distanța până la satelit.",
      rez: { seDa: [`${q("r")} = 36&nbsp;000&nbsp;km`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["se pot folosi kilometrii"], pasi: [`${q("t")} = ${fr(`2${q("r")}`, q("c"))} = ${fr("72 000&nbsp;km", "300 000&nbsp;km/s")} = 0,24&nbsp;s`], r: `${q("t")} = 0,24&nbsp;s` } },
    { id: "p3", nivel: 2, text: "Undele lungi au lungimea de undă de la 1&nbsp;km la 10&nbsp;km. Determină intervalul lor de frecvențe în kiloherți.",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: "kHz", v: 30 }, { l: `${q("nu")}<sub>max</sub>`, u: "kHz", v: 300 }], indiciu: "1&nbsp;kHz = 10<sup>3</sup>&nbsp;Hz.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 1&nbsp;km`, `${q("lam")}<sub>2</sub> = 10&nbsp;km`], si: [`${q("lam")}<sub>1</sub> = 10<sup>3</sup>&nbsp;m; ${q("lam")}<sub>2</sub> = 10<sup>4</sup>&nbsp;m`], pasi: [`${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, "10<sup>3</sup>")}&nbsp;Hz = ${s("3", 5, "Hz")} = 300&nbsp;kHz`, `${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, "10<sup>4</sup>")}&nbsp;Hz = ${s("3", 4, "Hz")} = 30&nbsp;kHz`], r: "de la 30&nbsp;kHz până la 300&nbsp;kHz" } },
    { id: "p4", nivel: 2, text: "O undă scurtă pornește vertical în sus, se reflectă de ionosferă la înălțimea de 300&nbsp;km și se întoarce în locul de unde a pornit. Cât durează drumul ei?",
      cer: [{ l: q("t"), u: "ms", v: 2 }], indiciu: "Distanța parcursă este de 600&nbsp;km.",
      rez: { seDa: [`${q("h")} = 300&nbsp;km`], si: [`${q("h")} = ${s("3", 5, "m")}`], pasi: [`${q("t")} = ${fr(`2${q("h")}`, q("c"))} = ${fr(`6${p10(5)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = ${s("2", -3, "s")} = 2&nbsp;ms`], r: `${q("t")} = 2&nbsp;ms` } },
    { id: "p5", nivel: 2, text: "Cât timp i-ar trebui unui semnal radio să înconjoare Pământul de-a lungul ecuatorului, a cărui lungime este de 40&nbsp;000&nbsp;km?",
      cer: [{ l: q("t"), u: "s", v: 0.133, tol: 0.01 }], indiciu: "t = l/c.",
      rez: { seDa: ["<i>l</i> = 40&nbsp;000&nbsp;km"], si: ["se pot folosi kilometrii"], pasi: [`${q("t")} = ${fr("40 000&nbsp;km", "300 000&nbsp;km/s")} ≈ 0,133&nbsp;s`], r: `${q("t")} ≈ 0,13&nbsp;s` } },
    { id: "p6", nivel: 3, text: "Un radar al aeroportului trimite 1000 de impulsuri pe secundă. Care este cea mai mare distanță la care se poate afla un avion, pentru ca impulsul reflectat să se întoarcă înainte de plecarea impulsului următor?",
      cer: [{ l: q("r"), u: "km", v: 150 }], indiciu: "Între două impulsuri trece 1/1000&nbsp;s; în acest timp unda merge până la avion și înapoi.",
      rez: { seDa: ["1000 de impulsuri pe secundă"], si: [`${q("t")} = ${fr("1", "1000")}&nbsp;s = ${s("1", -3, "s")}`], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`3${p10(8)} × 10<sup>−3</sup>`, "2")}&nbsp;m = ${s("1,5", 5, "m")} = 150&nbsp;km`], r: `${q("r")} = 150&nbsp;km` } }
  ]
};

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "Cuvântul „atom” înseamnă în greacă „indivizibil”. Timp de peste două mii de ani oamenii au crezut că atomul este cea mai mică particulă, fără părți componente. Afli cum experimentele au arătat că atomul are o structură și cum s-a ajuns la modelul planetar al atomului.",
  invata: [
    { t: "p", h: "Ideea că substanța este formată din particule mici a apărut în Grecia antică: Democrit (secolul V î.Hr.) le-a numit <b>atomi</b>. În secolul al XIX-lea John Dalton și Amedeo Avogadro au arătat că atomii și moleculele există cu adevărat și au explicat cu ajutorul lor reacțiile chimice. Totuși atomul era considerat o bilă indivizibilă." },
    { t: "p", h: "În 1897 Joseph John Thomson a descoperit <b>electronul</b>, o particulă cu sarcină negativă, de aproape 2000 de ori mai ușoară decât cel mai ușor atom. Electronii puteau fi scoși din orice substanță, deci ei fac parte din toți atomii. Atomul este neutru, de aceea în el trebuie să existe și o sarcină pozitivă, egală cu cea a electronilor." },
    { t: "fig", id: "foto-catod", foto: "img/t35-catod.webp", alt: "Un tub de sticlă cu gât îngust și un balon rotund pe un suport de lemn; un fascicul subțire ajunge la o pată verde", cap: "Tubul în care Thomson a cercetat razele catodice (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14.7, y: 41.0, t: "Catodul", d: "Este legat la polul negativ al sursei. Din el ies razele catodice, adică un flux de electroni. În tub aerul este foarte rarefiat.", k: ["catod"] },
        { x: 35.7, y: 43.7, t: "Fasciculul", d: "Fără tensiune pe plăci, fasciculul merge drept. Linia albastră arată drumul lui când plăcile sunt încărcate.", k: ["raza"] },
        { x: 58.8, y: 56.9, t: "Plăcile încărcate", d: "Fasciculul se abate spre placa pozitivă. Thomson a dedus că razele catodice sunt formate din particule cu sarcină negativă.", k: ["placi"] },
        { x: 87.8, y: 30.4, t: "Pata verde", d: "Sticla luminează în locul în care lovesc electronii. După deplasarea petei se măsoară abaterea fasciculului.", k: ["pata"] }
      ] },
    { t: "ist", img: "img/savant-thomson.webp", sursa: "Fotografie: Bain News Service", titlu: "Joseph John Thomson (1856–1940)", h: "Fizician britanic, conducătorul Laboratorului Cavendish din Cambridge. În 1897, studiind razele catodice, a descoperit electronul. În 1906 a primit Premiul Nobel pentru fizică. Ernest Rutherford a fost elevul lui." },
    { t: "fig", id: "foto-cozonac", foto: "img/t35-cozonac.webp", alt: "Un cozonac tăiat, cu stafide răspândite în miez; peste stafide sunt desenate semnele minus, iar în miez semnele plus", cap: "Modelul lui Thomson seamănă cu un cozonac cu stafide. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.3, y: 62.2, t: "Miezul", d: "Reprezintă sarcina pozitivă, răspândită uniform în tot atomul.", k: ["poz"] },
        { x: 74.4, y: 39.7, t: "Stafidele", d: "Reprezintă electronii, cu sarcină negativă. Sarcina lor totală este egală în modul cu sarcina pozitivă.", k: ["neg"] },
        { x: 87.8, y: 21.2, t: "Ce nu explică modelul", d: "Dacă sarcina pozitivă ar fi răspândită, particulele α nu ar putea fi întoarse din drum. Experimentul lui Rutherford a arătat că unele se întorc.", k: ["lim"] }
      ] },
    { t: "fig", id: "foto-modele", foto: "img/t29-fond.webp", alt: "La stânga o sferă roșie cu electroni în ea; la dreapta un nucleu mic și trei electroni pe orbite", cap: "Modelul lui Thomson (stânga) și modelul planetar al lui Rutherford (dreapta), în schemă. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 9.7, y: 17.2, t: "Modelul lui Thomson (1903)", d: "Atomul este o sferă cu sarcina pozitivă distribuită uniform, în care sunt „înfipți” electronii, ca stafidele într-un cozonac.", k: ["thomson"] },
        { x: 77.4, y: 39.7, t: "Nucleul", d: "Toată sarcina pozitivă și aproape toată masa atomului sunt concentrate în nucleu, de circa 10<sup>−14</sup>&nbsp;m.", k: ["nucleu"] },
        { x: 92.3, y: 33.1, t: "Electronii", d: "Se rotesc în jurul nucleului la distanțe de circa 10<sup>−10</sup>&nbsp;m, ca planetele în jurul Soarelui.", k: ["el"] }
      ] },
    { t: "fig", id: "foto-foita", foto: "img/t35-foita.webp", alt: "O foiță subțire de aur, puțin șifonată, prinsă într-o ramă de alamă", cap: "Foița de aur din experiment (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.9, y: 43.7, t: "Foița de aur", d: "Este mult mai subțire decât un fir de păr: are doar câteva sute de straturi de atomi.", k: ["aur"] },
        { x: 71.4, y: 26.5, t: "Rama", d: "Ține foița întinsă și verticală, în calea fasciculului.", k: ["rama"] },
        { x: 18.6, y: 33.1, t: "De ce aur?", d: "Aurul se poate întinde în foi extrem de subțiri. În plus, nucleul lui are sarcină mare (Z = 79) și respinge puternic particulele α.", k: ["dece"] }
      ] },
    { t: "fig", id: "foto-rutherford", foto: "img/t29-fond.webp", alt: "O sursă într-un bloc de plumb trimite particule α spre o foiță de aur; în jur este un ecran circular pe care apar scânteieri", cap: "Experimentul lui Rutherford văzut de sus (schemă): particulele α trec printr-o foiță subțire de aur. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 6.7, y: 35.7, t: "Sursa de particule α", d: "Un preparat de poloniu într-un cilindru de plumb cu un orificiu îngust. Din el iese un fascicul subțire de particule α, cu sarcină pozitivă.", k: ["sursa"] },
        { x: 48.4, y: 33.1, t: "Foița de aur", d: "Grosimea ei este de numai câteva sute de straturi de atomi.", k: ["folie"] },
        { x: 71.8, y: 68.8, t: "Ecranul", d: "Este acoperit cu sulfură de zinc: în locul în care lovește o particulă α apare o scânteiere slabă, care se vede la microscop.", k: ["ecran"] },
        { x: 63.2, y: 7.9, t: "Particule deviate puternic", d: "Foarte puține particule sunt deviate la unghiuri mari, iar unele chiar se întorc înapoi.", k: ["dev"] }
      ] },
    { t: "fig", id: "foto-lab", foto: "img/t35-lab.webp", alt: "O masă de laborator veche cu o cameră rotundă de alamă cu capac de sticlă, un microscop și o pompă de aer", cap: "Aparatul lui Rutherford, Geiger și Marsden (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.7, y: 37.0, t: "Camera vidată", d: "Aerul este scos din ea, pentru că particulele α sunt oprite de numai câțiva centimetri de aer.", k: ["cam"] },
        { x: 29.8, y: 82.0, t: "Microscopul", d: "Prin el Geiger și Marsden numărau, în întuneric, scânteierile slabe de pe ecran. Microscopul se rotea în jurul foiței.", k: ["mic"] },
        { x: 54.3, y: 45.0, t: "Foița de aur", d: "Se află în centrul camerei, în calea particulelor.", k: ["foita"] },
        { x: 41.7, y: 42.3, t: "Sursa", d: "Din tubul ei iese un fascicul îngust de particule α.", k: ["sursa"] },
        { x: 81.1, y: 26.5, t: "Pompa", d: "Scoate aerul din cameră.", k: ["pompa"] }
      ] },
    { t: "sim", nume: "rutherford" },
    { t: "def", titlu: "Concluziile lui Rutherford (1911)", h: "<p>1. Cele mai multe particule α trec prin foiță aproape fără să-și schimbe direcția: <b>atomul este în cea mai mare parte gol</b>.</p><p>2. Puține particule sunt deviate puternic: ele trec foarte aproape de o sarcină pozitivă mare, concentrată într-un volum foarte mic, numit <b>nucleu</b>.</p><p>3. Nucleul conține aproape toată masa atomului; raza lui este de circa 10<sup>−14</sup>&nbsp;m, de 10&nbsp;000 de ori mai mică decât raza atomului (10<sup>−10</sup>&nbsp;m).</p>" },
    { t: "stop", q: "De ce majoritatea particulelor α trec prin foița de aur fără să fie deviate?",
      opt: ["Pentru că se mișcă foarte încet", "Pentru că atomul este în cea mai mare parte gol, iar nucleul este foarte mic", "Pentru că aurul nu are sarcină electrică", "Pentru că electronii le atrag înainte"], c: 1,
      ex: "Nucleul ocupă o parte foarte mică din volumul atomului, de aceea puține particule trec aproape de el.",
      indiciu: "Compară raza nucleului cu raza atomului." },
    { t: "def", titlu: "Modelul planetar al atomului", h: "<p>În centrul atomului se află <b>nucleul</b>, încărcat pozitiv, iar în jurul lui se rotesc <b>electronii</b>. Sarcina nucleului este egală în modul cu sarcina tuturor electronilor, de aceea atomul este neutru.</p><p>Electronii sunt ținuți lângă nucleu de forța de atracție electrostatică (legea lui Coulomb).</p>" },
    { t: "fig", id: "foto-atom", foto: "img/t35-atom.webp", alt: "O machetă de alamă sub un clopot de sticlă: bile roșii și albastre în centru și inele cu bile mici în jur", cap: "O machetă a atomului: utilă, dar nu la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 30.4, t: "Nucleul", d: "Bilele din centru arată nucleul. Vei afla la tema următoare din ce este format.", k: ["n"] },
        { x: 35.0, y: 43.7, t: "Inelele", d: "Arată orbitele electronilor, așa cum le-a imaginat Rutherford.", k: ["o"] },
        { x: 61.8, y: 26.5, t: "Bilele mici", d: "Reprezintă electronii. În atomul neutru sarcina lor totală este egală în modul cu sarcina nucleului.", k: ["b"] },
        { x: 81.8, y: 39.7, t: "Ce nu arată macheta", d: "Dacă nucleul ar fi cât cel din machetă, electronii s-ar afla la sute de metri de el.", k: ["l"] }
      ] },
    { t: "ist", img: "img/savant-rutherford.webp", sursa: "Fotografie: Bain News Service", titlu: "Ernest Rutherford (1871–1937)", h: "Fizician britanic născut în Noua Zeelandă. În 1911 a propus modelul planetar al atomului, pornind de la experimentele lui Hans Geiger și Ernest Marsden, colaboratorii săi. În 1908 primise Premiul Nobel pentru chimie." },
    { t: "ist", img: "img/savant-bohr.webp", sursa: "Fotografie: AB Lagrelius &amp; Westphal, circa 1922", titlu: "Niels Bohr (1885–1962)", h: "Fizician danez. În 1913 a completat modelul planetar prin <b>postulatele lui Bohr</b>: electronii se pot mișca doar pe anumite orbite permise, pe care nu emit energie; atomul emite sau absoarbe lumină doar când electronul trece de pe o orbită pe alta. În 1915 Arnold Sommerfeld a adăugat orbitele eliptice. Bohr a primit Premiul Nobel pentru fizică în 1922." },
    { t: "exemplu", enunt: `În atomul de hidrogen electronul se rotește în jurul protonului la distanța de ${s("5,3", -11, "m")}. Cu ce forță se atrag electronul și nucleul?`,
      seDa: [`${q("r")} = ${s("5,3", -11, "m")}`, `${q("e")} = ${EL}`, `${q("kc")} = ${s("9", 9, "N·m²/C²")}`], si: ["datele sunt în SI"],
      pasi: [`${q("F")} = ${q("kc")}${fr(`${q("e")}<sup>2</sup>`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`(1,6${p10(-19)})<sup>2</sup>`, `(5,3${p10(-11)})<sup>2</sup>`)}&nbsp;N ≈ ${s("8,2", -8, "N")}`], r: `${q("F")} ≈ ${s("8,2", -8, "N")}` },
    { t: "fig", id: "foto-stadion", foto: "img/t35-stadion.webp", alt: "Un stadion văzut de sus; în centrul terenului este marcat un punct mic, iar pe tribune trei electroni", cap: "Un atom mărit până la dimensiunile unui stadion. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.6, y: 45.0, t: "Nucleul", d: "Ar fi cât o boabă de mazăre în centrul terenului. Totuși aproape toată masa atomului este în el.", k: ["nucleu"] },
        { x: 81.8, y: 17.2, t: "Electronii", d: "S-ar mișca în zona tribunelor, la circa 100&nbsp;m de nucleu.", k: ["el"] },
        { x: 31.2, y: 43.7, t: "Spațiul gol", d: "Între nucleu și electroni nu este nimic. De aceea cele mai multe particule α trec prin atom fără să fie deviate.", k: ["gol"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Dacă am mări un atom până la dimensiunile unui stadion de fotbal, nucleul ar fi cât o boabă de mazăre în centrul terenului, iar electronii s-ar mișca undeva în tribune. Restul spațiului este gol." },
    { t: "marimi", lista: ["F", "e", "r", "kc", "Z"] },
    { t: "concepte", lista: ["atom", "electron", "modelul lui Thomson", "experimentul lui Rutherford", "particule α", "nucleul atomic", "modelul planetar al atomului", "postulatele lui Bohr"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cine a descoperit electronul?", opt: ["Rutherford", "Thomson", "Bohr", "Dalton"], c: 1, ex: "Joseph John Thomson, în 1897." },
    { id: "q2", tip: "unic", text: "Ce particule a folosit Rutherford pentru a „sonda” atomul?", opt: ["Electroni", "Neutroni", "Particule α", "Raze X"], c: 2, ex: "Particule α, cu sarcină pozitivă, emise de poloniu." },
    { id: "q3", tip: "af", text: "Majoritatea particulelor α au fost deviate puternic de foița de aur.", c: false, ex: "Fals. Majoritatea au trecut aproape fără să fie deviate; doar foarte puține au fost deviate puternic." },
    { id: "q4", tip: "unic", text: "De câte ori este raza atomului mai mare decât raza nucleului?", opt: ["De 10 ori", "De 100 de ori", "De 10&nbsp;000 de ori", "De 1&nbsp;000&nbsp;000 de ori"], c: 2, ex: "10<sup>−10</sup>&nbsp;m : 10<sup>−14</sup>&nbsp;m = 10<sup>4</sup> = 10&nbsp;000." },
    { id: "q5", tip: "mult", text: "Bifează afirmațiile corecte despre modelul planetar al atomului.", opt: ["Nucleul are sarcină pozitivă", "Aproape toată masa atomului este în nucleu", "Electronii stau nemișcați în nucleu", "Atomul este neutru"], c: [0, 1, 3], ex: "Electronii se rotesc în jurul nucleului." },
    { id: "q6", tip: "comp", text: "Modelul atomului propus de Thomson a fost comparat cu un ___ cu stafide.", c: ["cozonac", "cozonacul"], ex: "Sarcina pozitivă era „aluatul”, iar electronii erau „stafidele”." },
    { id: "q7", tip: "unic", text: "Ce forță ține electronii lângă nucleu?", opt: ["Atracția gravitațională", "Atracția electrostatică", "Forța de frecare", "Forța nucleară"], c: 1, ex: "Electronii negativi sunt atrași de nucleul pozitiv, după legea lui Coulomb." },
    { id: "q8", tip: "af", text: "După Bohr, electronul care se mișcă pe o orbită permisă nu emite energie.", c: true, ex: "Adevărat: atomul emite energie doar când electronul trece pe o orbită mai apropiată de nucleu." },
    { id: "q9", tip: "unic", text: "Ce s-a folosit pe ecranul din experimentul lui Rutherford pentru a vedea particulele α?", opt: ["Hârtie fotografică", "Sulfură de zinc, care scânteiază", "O oglindă", "Un magnet"], c: 1, ex: "Fiecare particulă α care lovește ecranul produce o scânteiere slabă." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Raza atomului este de circa ${s("1", -10, "m")}, iar raza nucleului de circa ${s("1", -14, "m")}. De câte ori este atomul mai mare decât nucleul?`,
      cer: [{ l: "de câte ori", u: "", v: 10000 }], indiciu: "Împarte cele două raze.",
      rez: { seDa: [`${q("R")}<sub>at</sub> = ${s("1", -10, "m")}`, `${q("R")}<sub>n</sub> = ${s("1", -14, "m")}`], si: ["datele sunt în SI"], pasi: [`${fr(`${q("R")}<sub>at</sub>`, `${q("R")}<sub>n</sub>`)} = ${fr("10<sup>−10</sup>", "10<sup>−14</sup>")} = 10<sup>4</sup> = 10&nbsp;000`], r: "de 10&nbsp;000 de ori" } },
    { id: "p2", nivel: 1, text: "Într-un model la scară nucleul atomului este o bilă cu diametrul de 1&nbsp;mm. Ce diametru ar trebui să aibă atomul în acest model?",
      cer: [{ l: "diametrul atomului", u: "m", v: 10 }], indiciu: "Atomul este de 10&nbsp;000 de ori mai mare decât nucleul.",
      rez: { seDa: ["<i>d</i><sub>n</sub> = 1&nbsp;mm"], si: ["<i>d</i><sub>n</sub> = 0,001&nbsp;m"], pasi: ["<i>d</i><sub>at</sub> = 10&nbsp;000 × 0,001&nbsp;m = 10&nbsp;m"], r: "<i>d</i><sub>at</sub> = 10&nbsp;m" } },
    { id: "p3", nivel: 2, text: "Nucleul atomului de sodiu are 11 protoni. Determină sarcina nucleului și numărul de electroni din atomul neutru de sodiu.",
      cer: [{ l: q("Q"), u: U(-18, "C"), v: 1.76 }, { l: "numărul de electroni", u: "", v: 11 }], indiciu: "Sarcina nucleului este Q = Ze.",
      rez: { seDa: [`${q("Z")} = 11`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 11 × 1,6${p10(-19)}&nbsp;C = ${s("1,76", -18, "C")}`, "Atomul este neutru, deci are tot atâția electroni câți protoni are nucleul: 11."], r: `${q("Q")} = ${s("1,76", -18, "C")}; 11 electroni` } },
    { id: "p4", nivel: 2, text: "Atomul de aur are 79 de electroni. Ce sarcină are nucleul atomului de aur?",
      cer: [{ l: q("Q"), u: U(-17, "C"), v: 1.264, tol: 0.01 }], indiciu: "Sarcina nucleului este egală în modul cu sarcina tuturor electronilor.",
      rez: { seDa: [`${q("Z")} = 79`], si: ["datele sunt în SI"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 79 × 1,6${p10(-19)}&nbsp;C ≈ ${s("1,26", -17, "C")}`], r: `${q("Q")} ≈ ${s("1,26", -17, "C")}` } },
    { id: "p5", nivel: 2, text: `Particula α are sarcina 2e. Determină forța cu care nucleul de aur (sarcina 79e) respinge particula α aflată la distanța de ${s("1", -12, "m")}.`,
      cer: [{ l: q("F"), u: U(-2, "N"), v: 3.64, tol: 0.01 }], indiciu: "Legea lui Coulomb, cu q₁ = 2e și q₂ = 79e.",
      rez: { seDa: [`${q("q1")} = 2${q("e")}`, `${q("q2")} = 79${q("e")}`, `${q("r")} = ${s("1", -12, "m")}`], si: [`${q("q1")} = ${s("3,2", -19, "C")}; ${q("q2")} = ${s("1,264", -17, "C")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`3,2${p10(-19)} × 1,264${p10(-17)}`, "(10<sup>−12</sup>)<sup>2</sup>")}&nbsp;N ≈ ${s("3,64", -2, "N")}`], r: `${q("F")} ≈ ${s("3,64", -2, "N")}` } },
    { id: "p6", nivel: 3, text: "Cum se schimbă forța de respingere din problema precedentă, dacă particula α se apropie de nucleu de 100 de ori mai mult (până la 10<sup>−14</sup>&nbsp;m)? Calculează forța și explică de ce o astfel de particulă este deviată puternic.",
      cer: [{ l: q("F"), u: "N", v: 364, tol: 0.01 }], indiciu: "Forța este invers proporțională cu pătratul distanței.",
      rez: { seDa: [`${q("r")}′ = ${fr(q("r"), "100")}`], si: ["datele sunt în SI"], pasi: [`Distanța scade de 100 de ori, deci forța crește de 100<sup>2</sup> = 10&nbsp;000 de ori.`, `${q("F")}′ = 10<sup>4</sup> × 3,64${p10(-2)}&nbsp;N = 364&nbsp;N`, "O forță atât de mare asupra unei particule foarte ușoare îi schimbă puternic direcția mișcării."], r: `${q("F")}′ ≈ 364&nbsp;N` } }
  ]
};

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "Rutherford a arătat că în centrul atomului se află un nucleu foarte mic, încărcat pozitiv. Din ce este format acest nucleu? Afli ce sunt protonii și neutronii, cum se notează nucleele, ce sunt izotopii și ce forțe țin nucleul întreg.",
  invata: [
    { t: "p", h: `Sarcina nucleului este un multiplu al sarcinii elementare: ${q("Q")} = ${q("Z")}${q("e")}. Numărul ${q("Z")} se numește <b>număr de ordine</b> sau <b>număr de sarcină</b> și coincide cu numărul de ordine al elementului în tabelul lui Mendeleev. Atomul neutru are în jurul nucleului tot ${q("Z")} electroni.` },
    { t: "def", titlu: "Constituenții nucleului atomic", h: `<p>Nucleul este format din două feluri de particule, numite <b>nucleoni</b>:</p><p>• <b>protonul</b> (p) are sarcina pozitivă +e și masa de circa 1836 de ori mai mare decât a electronului;</p><p>• <b>neutronul</b> (n) nu are sarcină electrică, iar masa lui este aproape egală cu a protonului.</p><p>Numărul protonilor din nucleu este ${q("Z")}, iar numărul total de nucleoni este <b>numărul de masă</b> ${q("A")}.</p>` },
    { t: "fig", id: "foto-nuclee", foto: "img/t36-nuclee.webp", alt: "Un ghem de bile roșii și albastre de aceeași mărime", cap: "Nucleul atomic, format din protoni și neutroni (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 43.7, t: "Protonul", d: "Bilele roșii reprezintă protonii, cu sarcina +e.", k: ["p"] },
        { x: 61.0, y: 37.0, t: "Neutronul", d: "Bilele albastre reprezintă neutronii, fără sarcină. Masa lor este aproape egală cu a protonilor.", k: ["n"] },
        { x: 74.4, y: 74.1, t: "Dimensiunea", d: "Diametrul nucleului este de ordinul 10<sup>−15</sup>–10<sup>−14</sup>&nbsp;m, de zeci de mii de ori mai mic decât al atomului.", k: ["r"] },
        { x: 14.9, y: 26.5, t: "Numărul de masă", d: "<span class='mi'>A</span> este numărul tuturor bilelor, iar <span class='mi'>Z</span> este numărul celor roșii.", k: ["tot"] }
      ] },
    { t: "fbox", titlu: "numărului de neutroni", f: `${q("Nn")} = ${q("A")} − ${q("Z")}`, q: ["Nn", "A", "Z"],
      forme: { A: `${q("A")} = ${q("Z")} + ${q("Nn")}`, Z: `${q("Z")} = ${q("A")} − ${q("Nn")}` },
      nota: `Nucleul elementului X se notează ${nu("A", "Z", "X")}: sus numărul de masă, jos numărul de ordine. De exemplu, ${nu(16, 8, "O")} are 8 protoni și 16 − 8 = 8 neutroni.` },
    { t: "fig", id: "foto-litiu", foto: "img/t29-fond.webp", alt: "Un nucleu din 3 bile roșii și 4 albastre, cu trei electroni pe orbite; alături notarea litiului", cap: "Atomul de litiu: nucleul are 3 protoni și 4 neutroni, iar în jurul lui se mișcă 3 electroni (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59.5, y: 31.7, t: "Nucleul", d: "Conține 3 protoni și 4 neutroni: Z = 3, A = 7. Notarea lui este ⁷₃Li.", k: ["nucleu"] },
        { x: 8.9, y: 83.3, t: "Protonul", d: "Particulă cu sarcina +e = +1,6·10<sup>−19</sup>&nbsp;C.", k: ["p"] },
        { x: 31.2, y: 83.3, t: "Neutronul", d: "Particulă fără sarcină electrică, cu masa aproape egală cu a protonului.", k: ["n"] },
        { x: 80.4, y: 22.5, t: "Electronii", d: "Atomul neutru are tot atâția electroni câți protoni are nucleul.", k: ["el"] }
      ] },
    { t: "sim", nume: "nucleu" },
    { t: "def", titlu: "Izotopii", h: `<p><b>Izotopii</b> sunt atomii aceluiași element chimic ale căror nuclee au același număr de protoni, dar număr diferit de neutroni.</p><p>Hidrogenul are trei izotopi: <b>protiul</b> ${nu(1, 1, "H")} (fără neutroni), <b>deuteriul</b> ${nu(2, 1, "H")} (un neutron) și <b>tritiul</b> ${nu(3, 1, "H")} (doi neutroni). Uraniul are, de exemplu, izotopii ${nu(235, 92, "U")} și ${nu(238, 92, "U")}.</p><p>Izotopii au aceleași proprietăți chimice, dar mase diferite.</p>` },
    { t: "fig", id: "foto-izotopi", foto: "img/t29-fond.webp", alt: "Trei atomi de hidrogen: nucleul primului are un proton, al doilea un proton și un neutron, al treilea un proton și doi neutroni", cap: "Izotopii hidrogenului (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.9, y: 15.9, t: "Protiul", d: "Are nucleul format dintr-un singur proton. Aproape tot hidrogenul din natură este protiu.", k: ["h1"] },
        { x: 41.1, y: 15.9, t: "Deuteriul", d: "Are un proton și un neutron. Masa lui este de două ori mai mare. Apa cu deuteriu se numește apă grea.", k: ["h2"] },
        { x: 73.2, y: 15.9, t: "Tritiul", d: "Are un proton și doi neutroni. Este radioactiv și se găsește în natură doar în cantități foarte mici.", k: ["h3"] }
      ] },
    { t: "fig", id: "foto-apa", foto: "img/t36-apa.webp", alt: "Două pahare cu apă: în primul cubul de gheață plutește, în al doilea stă pe fund", cap: "Un cub de gheață obișnuită și unul de gheață din apă grea, în pahare cu apă obișnuită. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 39.7, t: "Gheața obișnuită", d: "Plutește: are densitatea de 0,92&nbsp;g/cm³, mai mică decât a apei.", k: ["us"] },
        { x: 77.4, y: 71.4, t: "Gheața din apă grea", d: "Se scufundă: are densitatea de circa 1,02&nbsp;g/cm³, mai mare decât a apei din pahar.", k: ["greu"] },
        { x: 50.0, y: 55.6, t: "Apa din pahare", d: "Este apă obișnuită, cu densitatea de 1&nbsp;g/cm³.", k: ["apa"] },
        { x: 87.8, y: 26.5, t: "De unde vine diferența?", d: "În apa grea hidrogenul este înlocuit cu deuteriu. Molecula are 20 de nucleoni în loc de 18, deci este mai grea, dar proprietățile chimice sunt aproape aceleași.", k: ["cum"] }
      ] },
    { t: "ist", img: "img/savant-rutherford.webp", sursa: "Fotografie: Bain News Service", titlu: "Descoperirea protonului", h: "În 1919 Ernest Rutherford a bombardat azotul cu particule α și a observat că din nuclee zboară nuclee de hidrogen. Le-a numit <b>protoni</b>." },
    { t: "fig", id: "foto-chadwick", foto: "img/t36-chadwick.webp", alt: "Pe o masă de laborator: un cilindru de alamă, un bloc alb de parafină și o cameră metalică; săgeți arată drumul particulelor", cap: "Experimentul lui Chadwick din 1932 (imagine ilustrativă; particulele sunt desenate schematic). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 31.7, t: "Cilindrul", d: "Conține o sursă de particule α (poloniu) și o placă de beriliu. Particulele α lovesc nucleele de beriliu.", k: ["cil"] },
        { x: 44.6, y: 39.7, t: "Neutronii", d: "Ies din beriliu. Nu au sarcină, de aceea câmpurile nu îi deviază și nu îi putem observa direct.", k: ["neu"] },
        { x: 55.1, y: 46.3, t: "Parafina", d: "Conține mult hidrogen. Neutronii se ciocnesc cu protonii, care au aproape aceeași masă, și îi scot din parafină.", k: ["par"] },
        { x: 64.0, y: 74.1, t: "Protonii", d: "Au sarcină pozitivă, deci pot fi înregistrați.", k: ["pro"] },
        { x: 78.9, y: 48.9, t: "Camera de ionizare", d: "Înregistrează protonii. Din energia lor Chadwick a aflat că neutronul are aproape aceeași masă ca protonul.", k: ["cam"] }
      ] },
    { t: "ist", img: "img/savant-chadwick.webp", sursa: "Fotografie: Los Alamos National Laboratory, circa 1945", titlu: "James Chadwick (1891–1974)", h: "Fizician britanic, elev al lui Rutherford. În 1932 a studiat radiația care apare când beriliul este bombardat cu particule α: ea nu era deviată de câmpuri, dar scotea protoni din parafină. Era formată din particule neutre, <b>neutronii</b>. În 1935 a primit Premiul Nobel pentru fizică." },
    { t: "ist", img: "img/savant-heisenberg.webp", sursa: "Fotografie: Bundesarchiv, Bild 183-R57262, CC BY-SA 3.0", titlu: "Werner Heisenberg (1901–1976)", h: "Fizician german. În 1932, după descoperirea neutronului, Heisenberg și, independent de el, Dmitri Ivanenko au propus <b>modelul protono-neutronic</b> al nucleului. Heisenberg este unul dintre creatorii mecanicii cuantice, pentru care a primit Premiul Nobel pentru fizică pe anul 1932." },
    { t: "stop", q: `Câți neutroni are nucleul ${nu(27, 13, "Al")}?`,
      opt: ["13", "14", "27", "40"], c: 1,
      ex: "N = A − Z = 27 − 13 = 14.",
      indiciu: "Numărul de masă este numărul tuturor nucleonilor." },
    { t: "def", titlu: "Forțele nucleare", h: "<p>Protonii din nucleu se resping electrostatic, și totuși nucleul nu se dezmembrează. Între nucleoni acționează <b>forțele nucleare</b>:</p><p>• sunt forțe de atracție, de circa 100 de ori mai mari decât forțele electrostatice;</p><p>• acționează doar la distanțe foarte mici, de ordinul dimensiunilor nucleului (circa 10<sup>−15</sup>&nbsp;m), adică au <b>rază mică de acțiune</b>;</p><p>• acționează la fel între proton și proton, între neutron și neutron și între proton și neutron.</p>" },
    { t: "fig", id: "foto-forte", foto: "img/t29-fond.webp", alt: "Sus doi protoni lipiți, cu săgeți mari spre interior și mici spre exterior; jos doi protoni depărtați, numai cu săgeți spre exterior", cap: "Forțele dintre doi protoni: în nucleu și la distanță mai mare (schemă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 34.6, y: 17.2, t: "Forța nucleară", d: "Atrage protonii unul spre altul. Este de circa 100 de ori mai mare decât respingerea electrică (săgețile nu sunt la scară).", k: ["fn"] },
        { x: 37.2, y: 39.7, t: "Respingerea electrică", d: "Apare pentru că ambii protoni au sarcină pozitivă.", k: ["fe"] },
        { x: 50.0, y: 7.9, t: "În nucleu", d: "La distanțe de circa 10<sup>−15</sup>&nbsp;m învinge atracția nucleară, de aceea nucleul nu se dezmembrează.", k: ["aproape"] },
        { x: 50.0, y: 62.8, t: "La distanță mai mare", d: "Forța nucleară dispare, iar protonii doar se resping.", k: ["departe"] }
      ] },
    { t: "fig", id: "foto-bile", foto: "img/t36-bile.webp", alt: "Un ghem de bile magnetice roșii și albastre pe o masă și două bile separate", cap: "Bilele magnetice ajută la înțelegerea razei mici de acțiune. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 22.5, t: "Bilele lipite", d: "Se țin strâns una de alta, ca nucleonii din nucleu.", k: ["ghem"] },
        { x: 68.5, y: 56.9, t: "Bilele depărtate", d: "La câțiva centimetri atracția este prea slabă ca să le miște. La fel, forța nucleară acționează numai între nucleonii vecini.", k: ["sing"] },
        { x: 87.8, y: 23.8, t: "Ce este diferit?", d: "Forțele nucleare nu sunt magnetice. Ele sunt mult mai mari și acționează la fel între orice nucleoni.", k: ["dif"] }
      ] },
    { t: "exemplu", enunt: `Determină numărul de protoni, de neutroni și de electroni din atomul ${nu(56, 26, "Fe")}.`,
      seDa: [`${q("A")} = 56`, `${q("Z")} = 26`], si: ["mărimi fără unitate de măsură"],
      pasi: [`protoni: ${q("Z")} = 26`, `neutroni: ${q("Nn")} = ${q("A")} − ${q("Z")} = 56 − 26 = 30`, "electroni (atom neutru): 26"], r: "26 de protoni, 30 de neutroni, 26 de electroni" },
    { t: "fig", id: "foto-stea", foto: "img/t36-stea.webp", alt: "O stea mică albastră-albă, două fascicule luminoase opuse și o nebuloasă colorată în jur", cap: "O stea neutronică (imagine artistică). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 52.9, t: "Steaua neutronică", d: "Este formată mai ales din neutroni. Are masă mai mare decât a Soarelui, dar diametrul de numai circa 20&nbsp;km.", k: ["st"] },
        { x: 64.0, y: 17.2, t: "Fasciculele", d: "Steaua se rotește foarte repede, iar fasciculele mătură spațiul ca lumina unui far. Când ajung la noi, vedem pulsuri: steaua se numește pulsar.", k: ["fas"] },
        { x: 24.6, y: 68.8, t: "Nebuloasa", d: "Este gazul aruncat în spațiu când a explodat steaua inițială.", k: ["neb"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Densitatea substanței din nucleu este uriașă: un vârf de ac umplut cu substanță nucleară ar cântări cât un vapor mare. Astfel de densități există în stelele neutronice, rămășițe ale unor stele care au explodat." },
    { t: "marimi", lista: ["Z", "A", "Nn", "Q", "e"] },
    { t: "concepte", lista: ["nucleul atomic", "proton", "neutron", "nucleoni", "numărul de ordine", "numărul de masă", "izotopi", "forțe nucleare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Din ce particule este format nucleul atomic?", opt: ["Protoni și electroni", "Protoni și neutroni", "Neutroni și electroni", "Doar protoni"], c: 1, ex: "Nucleul este format din protoni și neutroni, numiți nucleoni." },
    { id: "q2", tip: "unic", text: "Ce arată numărul de masă A?", opt: ["Numărul protonilor", "Numărul neutronilor", "Numărul tuturor nucleonilor", "Numărul electronilor"], c: 2, ex: "A = Z + N." },
    { id: "q3", tip: "af", text: "Neutronul are sarcină electrică negativă.", c: false, ex: "Fals. Neutronul nu are sarcină electrică." },
    { id: "q4", tip: "comp", text: `Nucleul ${nu(9, 4, "Be")} are 4 protoni și ___ neutroni.`, num: true, c: [5], ex: "N = 9 − 4 = 5." },
    { id: "q5", tip: "unic", text: "Ce au la fel izotopii aceluiași element?", opt: ["Numărul de neutroni", "Numărul de protoni", "Numărul de masă", "Masa nucleului"], c: 1, ex: "Izotopii au același Z și număr diferit de neutroni." },
    { id: "q6", tip: "pot", text: "Potrivește izotopul hidrogenului cu numărul de neutroni din nucleu.", st: ["Protiul", "Deuteriul", "Tritiul"], dr: ["2", "0", "1"], c: [1, 2, 0], ex: "Protiul nu are neutroni, deuteriul are unul, tritiul are doi." },
    { id: "q7", tip: "mult", text: "Bifează proprietățile forțelor nucleare.", opt: ["Sunt forțe de atracție", "Acționează pe distanțe foarte mici", "Acționează doar între protoni", "Sunt mult mai mari decât forțele electrostatice"], c: [0, 1, 3], ex: "Ele acționează între orice nucleoni: p–p, n–n, p–n." },
    { id: "q8", tip: "unic", text: "Cine a descoperit neutronul?", opt: ["Rutherford", "Chadwick", "Thomson", "Becquerel"], c: 1, ex: "James Chadwick, în 1932." },
    { id: "q9", tip: "unic", text: `Câți neutroni are nucleul ${nu(235, 92, "U")}?`, opt: ["92", "143", "235", "327"], c: 1, ex: "N = 235 − 92 = 143." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Determină numărul de protoni și numărul de neutroni din nucleul ${nu(9, 4, "Be")}.`,
      cer: [{ l: q("Z"), u: "", v: 4 }, { l: q("Nn"), u: "", v: 5 }], indiciu: "N = A − Z.",
      rez: { seDa: [`${q("A")} = 9`, `${q("Z")} = 4`], si: ["mărimi fără unitate de măsură"], pasi: [`protoni: ${q("Z")} = 4`, `${q("Nn")} = ${q("A")} − ${q("Z")} = 9 − 4 = 5`], r: "4 protoni și 5 neutroni" } },
    { id: "p2", nivel: 1, text: `Câți protoni și câți neutroni are nucleul ${nu(234, 90, "Th")}?`,
      cer: [{ l: q("Z"), u: "", v: 90 }, { l: q("Nn"), u: "", v: 144 }], indiciu: "Citește A și Z din notarea nucleului.",
      rez: { seDa: [`${q("A")} = 234`, `${q("Z")} = 90`], si: ["mărimi fără unitate de măsură"], pasi: [`${q("Nn")} = 234 − 90 = 144`], r: "90 de protoni și 144 de neutroni" } },
    { id: "p3", nivel: 2, text: "Clorul natural este un amestec de doi izotopi, cu numerele de masă 35 și 37. Numărul de ordine al clorului este 17. Câți neutroni are nucleul fiecărui izotop?",
      cer: [{ l: `${q("Nn")}<sub>1</sub>`, u: "", v: 18 }, { l: `${q("Nn")}<sub>2</sub>`, u: "", v: 20 }], indiciu: "Ambii izotopi au 17 protoni.",
      rez: { seDa: [`${q("Z")} = 17`, `${q("A")}<sub>1</sub> = 35`, `${q("A")}<sub>2</sub> = 37`], si: ["mărimi fără unitate de măsură"], pasi: [`${q("Nn")}<sub>1</sub> = 35 − 17 = 18`, `${q("Nn")}<sub>2</sub> = 37 − 17 = 20`], r: "18 și 20 de neutroni" } },
    { id: "p4", nivel: 2, text: `Determină sarcina nucleului ${nu(16, 8, "O")} și numărul de nucleoni din el.`,
      cer: [{ l: q("Q"), u: U(-18, "C"), v: 1.28 }, { l: q("A"), u: "", v: 16 }], indiciu: "Q = Ze.",
      rez: { seDa: [`${q("Z")} = 8`, `${q("A")} = 16`], si: ["datele sunt în SI"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 8 × 1,6${p10(-19)}&nbsp;C = ${s("1,28", -18, "C")}`, `numărul de nucleoni: ${q("A")} = 16`], r: `${q("Q")} = ${s("1,28", -18, "C")}; 16 nucleoni` } },
    { id: "p5", nivel: 2, text: "Un nucleu are 92 de protoni și 146 de neutroni. Determină numărul de masă și scrie notarea nucleului (elementul cu Z = 92 este uraniul).",
      cer: [{ l: q("A"), u: "", v: 238 }], indiciu: "A = Z + N.",
      rez: { seDa: [`${q("Z")} = 92`, `${q("Nn")} = 146`], si: ["mărimi fără unitate de măsură"], pasi: [`${q("A")} = ${q("Z")} + ${q("Nn")} = 92 + 146 = 238`, `Nucleul este ${nu(238, 92, "U")}.`], r: `${q("A")} = 238; ${nu(238, 92, "U")}` } },
    { id: "p6", nivel: 3, text: `Doi protoni din nucleu se află la distanța de ${s("2", -15, "m")}. Cu ce forță se resping ei electrostatic? Ce poți spune despre forța nucleară care îi ține împreună?`,
      cer: [{ l: q("F"), u: "N", v: 57.6 }], indiciu: "Legea lui Coulomb pentru două sarcini egale cu e.",
      rez: { seDa: [`${q("r")} = ${s("2", -15, "m")}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("e")}<sup>2</sup>`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`(1,6${p10(-19)})<sup>2</sup>`, `(2${p10(-15)})<sup>2</sup>`)}&nbsp;N = 57,6&nbsp;N`, "Forța nucleară de atracție este mai mare decât această respingere (de circa 100 de ori), de aceea nucleul rămâne întreg."], r: `${q("F")} = 57,6&nbsp;N` } }
  ]
};

/* ===================== 3.7 ===================== */
T["3-7"] = {
  intro: "Unele nuclee se transformă singure în alte nuclee și emit în acest timp radiații invizibile. Fenomenul a fost descoperit întâmplător, cu o placă fotografică uitată într-un sertar. Afli ce sunt radiațiile α, β și γ și după ce reguli se schimbă nucleul care le emite.",
  invata: [
    { t: "fig", id: "foto-placa", foto: "img/t37-placa.webp", alt: "Un sertar deschis cu o placă învelită în hârtie neagră, pe care stau cristale, și o placă de sticlă cu două pete întunecate", cap: "Descoperirea lui Becquerel (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 33.1, t: "Placa învelită", d: "Hârtia neagră nu lasă lumina să ajungă la placa fotografică.", k: ["inv"] },
        { x: 45.4, y: 52.9, t: "Sarea de uraniu", d: "Cristalele stăteau chiar pe hârtie. Ele emit radiație fără să fie luminate.", k: ["sare"] },
        { x: 74.4, y: 68.8, t: "Placa developată", d: "Petele au apărut în locurile unde fuseseră cristalele: radiația a trecut prin hârtie.", k: ["dev"] },
        { x: 87.8, y: 23.8, t: "Sertarul", d: "Vremea era înnorată, iar Becquerel a amânat experimentul cu lumina Soarelui și a pus placa în sertar. A developat-o totuși și a observat petele.", k: ["sert"] }
      ] },
    { t: "ist", img: "img/savant-becquerel.webp", sursa: "Fotografie: Paul Nadar", titlu: "Henri Becquerel (1852–1908)", h: "Fizician francez. În 1896 a pus o sare de uraniu pe o placă fotografică învelită în hârtie neagră. După developare placa era înnegrită: uraniul emitea singur o radiație invizibilă, care trecea prin hârtie. Unitatea de măsură a activității radioactive, <b>becquerelul</b> (Bq), îi poartă numele." },
    { t: "def", titlu: "Radioactivitatea", h: "<p><b>Radioactivitatea</b> este transformarea spontană a unor nuclee atomice în alte nuclee, însoțită de emisia unor radiații.</p><p>Radioactivitatea nu depinde de temperatură, presiune sau de compusul chimic în care se află elementul: ea este o proprietate a <b>nucleului</b>.</p>" },
    { t: "fig", id: "foto-minereu", foto: "img/t37-minereu.webp", alt: "O piatră neagră cu pete galbene și un aparat vechi de alamă cu ac indicator și o sondă", cap: "Minereu de uraniu și un contor Geiger (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 21.2, t: "Minereul de uraniu", d: "Nucleele de uraniu din el se dezintegrează spontan, fără nicio acțiune din afară.", k: ["min"] },
        { x: 63.2, y: 80.7, t: "Sonda", d: "Conține un tub cu gaz. O particulă care intră în el ionizează gazul și produce un impuls de curent.", k: ["sonda"] },
        { x: 82.6, y: 43.7, t: "Indicatorul", d: "Arată câte impulsuri se înregistrează într-o unitate de timp. Cu cât sunt mai multe, cu atât radiația este mai intensă.", k: ["cad"] }
      ] },
    { t: "fig", id: "foto-sopron", foto: "img/t37-sopron.webp", alt: "Un șopron de lemn cu mese lungi, vase de porțelan și baloane de sticlă; într-un vas mic luminează slab o substanță", cap: "Un laborator ca acela în care au lucrat soții Curie (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.6, y: 71.4, t: "Vasele", d: "Soții Curie au prelucrat câteva tone de minereu ca să obțină o zecime de gram de sare de radiu.", k: ["vase"] },
        { x: 43.1, y: 82.7, t: "Sarea de radiu", d: "Luminează slab în întuneric, pentru că radiația excită substanța.", k: ["rad"] },
        { x: 71.4, y: 14.6, t: "Șopronul", d: "Acoperișul lăsa să treacă ploaia, iar iarna era foarte frig. Aerisirea bună era totuși utilă, pentru că se degajau gaze toxice.", k: ["acop"] },
        { x: 88.5, y: 82.0, t: "Pericolul", d: "Atunci nu se știa cât de dăunătoare este radiația. Marie Curie a murit de o boală a sângelui, provocată cel mai probabil de iradiere.", k: ["per"] }
      ] },
    { t: "ist", img: "img/savant-marie-curie.webp", sursa: "Fotografie, circa 1900", titlu: "Marie Skłodowska-Curie (1867–1934)", h: "Fiziciană și chimistă, născută la Varșovia, a lucrat în Franța. A introdus cuvântul <b>radioactivitate</b>. În 1898, împreună cu Pierre Curie, a descoperit două elemente mult mai active decât uraniul: poloniul, numit după Polonia, și radiul." },
    { t: "ist", img: "img/savant-pierre-curie.webp", sursa: "Fotografie: Dujardin, circa 1906", titlu: "Pierre Curie (1859–1906)", h: "Fizician francez, soțul Mariei Skłodowska-Curie. A construit aparatele sensibile cu care au măsurat radiația. A primit Premiul Nobel pentru fizică în 1903, împreună cu soția sa și cu Henri Becquerel." },
    { t: "fig", id: "foto-camp", foto: "img/t29-fond.webp", alt: "Un bloc de plumb cu un canal îngust; din el ies în sus trei fascicule: α deviat puțin spre stânga, γ drept, β deviat puternic spre dreapta", cap: "În câmp magnetic fasciculul radiației radioactive se desface în trei componente (schemă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.2, y: 79.4, t: "Preparatul radioactiv", d: "Se află pe fundul unui canal îngust dintr-un bloc de plumb, de aceea radiația iese ca un fascicul îngust, în sus.", k: ["sursa"] },
        { x: 14.9, y: 46.3, t: "Câmpul magnetic", d: "Liniile lui sunt perpendiculare pe planul desenului, orientate de la noi spre desen (×). Polul S se află în spatele fasciculului, iar polul N, în fața noastră, nu este desenat.", k: ["B"] },
        { x: 43.2, y: 33.1, t: "Radiația α", d: "Este deviată puțin, spre stânga: particulele au sarcină pozitivă și masă mare. Sensul îl dă regula mâinii stângi.", k: ["a"] },
        { x: 53.6, y: 22.5, t: "Radiația γ", d: "Nu este deviată: nu are sarcină electrică.", k: ["g"] },
        { x: 67.0, y: 25.1, t: "Radiația β", d: "Este deviată puternic, în sens opus radiației α: particulele au sarcină negativă și masă foarte mică.", k: ["b"] }
      ] },
    { t: "def", titlu: "Radiațiile α, β și γ", h: `<p><b>Radiația α</b> este un flux de nuclee de heliu ${ALFA}: 2 protoni și 2 neutroni, sarcina +2e. Este oprită de o foaie de hârtie.</p><p><b>Radiația β</b> este un flux de electroni rapizi, emiși de nucleu. Este oprită de o placă de aluminiu de câțiva milimetri.</p><p><b>Radiația γ</b> este o radiație electromagnetică cu lungimea de undă foarte mică. Nu are sarcină și este cea mai pătrunzătoare: o slăbesc doar straturile groase de plumb sau beton.</p>` },
    { t: "fig", id: "foto-ecrane", foto: "img/t37-ecrane.webp", alt: "Trei ecrane pe o masă: hârtie, aluminiu, plumb; raza α se oprește la hârtie, β la aluminiu, γ trece și de plumb, dar slăbită", cap: "Ce oprește radiațiile α, β și γ (razele sunt desenate schematic). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.1, y: 29.8, t: "Radiația α", d: "Este oprită de o foaie de hârtie sau de stratul exterior al pielii. Devine periculoasă când substanța radioactivă ajunge în corp.", k: ["a"] },
        { x: 17.1, y: 44.3, t: "Radiația β", d: "Trece prin hârtie, dar este oprită de o placă de aluminiu de câțiva milimetri.", k: ["b"] },
        { x: 17.1, y: 58.9, t: "Radiația γ", d: "Trece prin hârtie și prin aluminiu. Un strat gros de plumb o slăbește, fără să o oprească total.", k: ["g"] },
        { x: 94.5, y: 33.1, t: "Protecția", d: "Trei reguli: distanță mare, timp scurt și ecran potrivit.", k: ["pro"] }
      ] },
    { t: "stop", q: "De ce radiația γ nu este deviată de câmpul magnetic?",
      opt: ["Pentru că se mișcă prea repede", "Pentru că nu are sarcină electrică", "Pentru că are masă prea mare", "Pentru că este absorbită de aer"], c: 1,
      ex: "Câmpul magnetic acționează doar asupra particulelor încărcate în mișcare. Radiația γ este o undă electromagnetică.",
      indiciu: "Amintește-ți asupra cui acționează forța lorentziană." },
    { t: "def", titlu: "Regulile deplasării (Soddy)", h: `<p>La <b>dezintegrarea α</b> nucleul pierde 2 protoni și 2 neutroni: numărul de ordine scade cu 2, iar numărul de masă scade cu 4. Elementul se deplasează cu <b>două căsuțe spre începutul</b> tabelului lui Mendeleev:</p><p style="text-align:center">${nu("A", "Z", "X")} → ${nu("A−4", "Z−2", "Y")} + ${ALFA}</p><p>La <b>dezintegrarea β</b> un neutron din nucleu se transformă în proton și emite un electron: numărul de ordine crește cu 1, iar numărul de masă nu se schimbă. Elementul se deplasează cu <b>o căsuță spre sfârșitul</b> tabelului:</p><p style="text-align:center">${nu("A", "Z", "X")} → ${nu("A", "Z+1", "Y")} + ${nu(0, "−1", "e")}</p>` },
    { t: "fig", id: "foto-dezintegrari", foto: "img/t29-fond.webp", alt: "Sus un nucleu mare emite un grup de 2 protoni și 2 neutroni; jos un nucleu mic emite un electron", cap: "Dezintegrarea α a radiului și dezintegrarea β a carbonului-14 (schemă, nu este la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 28.3, y: 14.6, t: "Dezintegrarea α", d: "Nucleul de radiu emite un nucleu de heliu, format din 2 protoni și 2 neutroni.", k: ["alfa"] },
        { x: 35.7, y: 44.3, t: "Numerele la α", d: "Sus: 226 = 222 + 4. Jos: 88 = 86 + 2.", k: ["na"] },
        { x: 28.3, y: 62.2, t: "Dezintegrarea β", d: "Un neutron din nucleul de carbon se transformă în proton, iar electronul format este emis.", k: ["beta"] },
        { x: 35.7, y: 91.9, t: "Numerele la β", d: "Sus: 14 = 14 + 0. Jos: 6 = 7 + (−1). Se obține azotul.", k: ["nb"] }
      ] },
    { t: "ist", img: "img/savant-soddy.webp", sursa: "Fotografie: Bain News Service", titlu: "Frederick Soddy (1877–1956)", h: "Chimist britanic. A lucrat cu Ernest Rutherford și a arătat că prin dezintegrare un element se transformă în altul. În 1913 a formulat regulile deplasării și a introdus noțiunea de <b>izotop</b>. A primit Premiul Nobel pentru chimie pe anul 1921." },
    { t: "ret", titlu: "Conservarea sarcinii și a numărului de nucleoni", h: "<p>În orice transformare nucleară <b>suma numerelor de masă</b> (sus) și <b>suma numerelor de ordine</b> (jos) sunt aceleași înainte și după transformare.</p><p>Cu această regulă se poate afla nucleul care se obține.</p>" },
    { t: "sim", nume: "dezintegrare" },
    { t: "exemplu", enunt: `Nucleul de radiu ${nu(226, 88, "Ra")} suferă o dezintegrare α. Ce nucleu se obține? (Elementul cu Z = 86 este radonul, Rn.)`,
      seDa: [`${q("A")} = 226`, `${q("Z")} = 88`, "dezintegrare α"], si: ["mărimi fără unitate de măsură"],
      pasi: [`${q("Z")}′ = 88 − 2 = 86; &nbsp; ${q("A")}′ = 226 − 4 = 222`, `${nu(226, 88, "Ra")} → ${nu(222, 86, "Rn")} + ${ALFA}`, "Verificare: 226 = 222 + 4; 88 = 86 + 2."], r: `se obține radonul ${nu(222, 86, "Rn")}` },
    { t: "fig", id: "foto-caiet", foto: "img/t37-caiet.webp", alt: "Un caiet vechi într-o cutie deschisă de plumb", cap: "Un caiet de laborator păstrat într-o cutie de plumb (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51.3, y: 62.2, t: "Caietul", d: "Paginile s-au contaminat cu urme de radiu de pe mâinile și mesele din laborator.", k: ["c"] },
        { x: 77.4, y: 33.1, t: "Cutia de plumb", d: "Slăbește radiația. Cine vrea să studieze caietele Mariei Curie semnează că își asumă riscul.", k: ["cut"] },
        { x: 18.6, y: 74.1, t: "Cât va dura?", d: "Jumătate din nucleele de radiu-226 se dezintegrează în circa 1600 de ani, deci caietele vor rămâne radioactive încă multe secole.", k: ["timp"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Marie Skłodowska-Curie este singura persoană care a primit Premiul Nobel în două științe diferite: la fizică (1903, împreună cu Pierre Curie și Henri Becquerel) și la chimie (1911). Caietele ei de laborator sunt radioactive și astăzi și se păstrează în cutii de plumb." },
    { t: "marimi", lista: ["Z", "A", "Nn", "B"] },
    { t: "concepte", lista: ["radioactivitate", "radiația α", "radiația β", "radiația γ", "dezintegrarea α", "dezintegrarea β", "regulile deplasării", "conservarea sarcinii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cine a descoperit radioactivitatea?", opt: ["Röntgen", "Becquerel", "Rutherford", "Chadwick"], c: 1, ex: "Henri Becquerel, în 1896, studiind sărurile de uraniu." },
    { id: "q2", tip: "unic", text: "Ce este radiația α?", opt: ["Un flux de electroni", "Un flux de nuclee de heliu", "O undă electromagnetică", "Un flux de neutroni"], c: 1, ex: "Particula α are 2 protoni și 2 neutroni." },
    { id: "q3", tip: "af", text: "La dezintegrarea β numărul de masă al nucleului nu se schimbă.", c: true, ex: "Adevărat: un neutron devine proton, numărul total de nucleoni rămâne același." },
    { id: "q4", tip: "pot", text: "Potrivește radiația cu obstacolul care o oprește.", st: ["Radiația α", "Radiația β", "Radiația γ"], dr: ["un strat gros de plumb", "o foaie de hârtie", "o placă de aluminiu"], c: [1, 2, 0], ex: "Puterea de pătrundere crește de la α la γ." },
    { id: "q5", tip: "unic", text: "Cum se schimbă numărul de ordine la dezintegrarea α?", opt: ["Crește cu 1", "Scade cu 2", "Scade cu 4", "Nu se schimbă"], c: 1, ex: "Nucleul pierde 2 protoni." },
    { id: "q6", tip: "af", text: "Radioactivitatea unei substanțe se poate opri prin răcire puternică.", c: false, ex: "Fals. Ea nu depinde de temperatură, presiune sau compusul chimic." },
    { id: "q7", tip: "mult", text: "Bifează radiațiile care sunt deviate de câmpul magnetic.", opt: ["α", "β", "γ"], c: [0, 1], ex: "Doar radiațiile formate din particule încărcate." },
    { id: "q8", tip: "comp", text: `${nu(24, 11, "Na")} suferă o dezintegrare β. Numărul de ordine al nucleului obținut este ___ .`, num: true, c: [12], ex: "Z crește cu 1: se obține magneziul ²⁴₁₂Mg." },
    { id: "q9", tip: "unic", text: "Ce radiație are cea mai mare putere de pătrundere?", opt: ["α", "β", "γ", "Toate la fel"], c: 2, ex: "Radiația γ trece prin corpul omului și o slăbește doar plumbul gros." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Nucleul ${nu(24, 11, "Na")} suferă o dezintegrare β. Determină numărul de ordine și numărul de masă al nucleului obținut. (Elementul cu Z = 12 este magneziul.)`,
      cer: [{ l: q("Z"), u: "", v: 12 }, { l: q("A"), u: "", v: 24 }], indiciu: "La dezintegrarea β, Z crește cu 1, A rămâne același.",
      rez: { seDa: [`${nu(24, 11, "Na")}`, "dezintegrare β"], si: ["mărimi fără unitate de măsură"], pasi: [`${q("Z")}′ = 11 + 1 = 12; ${q("A")}′ = 24`, `${nu(24, 11, "Na")} → ${nu(24, 12, "Mg")} + ${nu(0, "−1", "e")}`], r: `magneziul ${nu(24, 12, "Mg")}` } },
    { id: "p2", nivel: 1, text: `Nucleul ${nu(238, 92, "U")} suferă o dezintegrare α. Ce nucleu se obține? (Z = 90 este toriul.)`,
      cer: [{ l: q("Z"), u: "", v: 90 }, { l: q("A"), u: "", v: 234 }], indiciu: "La dezintegrarea α, Z scade cu 2, A scade cu 4.",
      rez: { seDa: [`${nu(238, 92, "U")}`, "dezintegrare α"], si: ["mărimi fără unitate de măsură"], pasi: [`${q("Z")}′ = 92 − 2 = 90; ${q("A")}′ = 238 − 4 = 234`, `${nu(238, 92, "U")} → ${nu(234, 90, "Th")} + ${ALFA}`], r: `toriul ${nu(234, 90, "Th")}` } },
    { id: "p3", nivel: 2, text: `Nucleul ${nu(210, 83, "Bi")} suferă o dezintegrare β. Ce nucleu se obține? (Z = 84 este poloniul.)`,
      cer: [{ l: q("Z"), u: "", v: 84 }, { l: q("A"), u: "", v: 210 }], indiciu: "Aplică regula deplasării pentru dezintegrarea β.",
      rez: { seDa: [`${nu(210, 83, "Bi")}`, "dezintegrare β"], si: ["mărimi fără unitate de măsură"], pasi: [`${nu(210, 83, "Bi")} → ${nu(210, 84, "Po")} + ${nu(0, "−1", "e")}`], r: `poloniul ${nu(210, 84, "Po")}` } },
    { id: "p4", nivel: 2, text: `Nucleul ${nu(230, 90, "Th")} suferă trei dezintegrări α succesive. Ce nucleu se obține? (Z = 84 este poloniul.)`,
      cer: [{ l: q("Z"), u: "", v: 84 }, { l: q("A"), u: "", v: 218 }], indiciu: "Fiecare dezintegrare α micșorează Z cu 2 și A cu 4.",
      rez: { seDa: [`${nu(230, 90, "Th")}`, "3 dezintegrări α"], si: ["mărimi fără unitate de măsură"], pasi: [`${q("Z")}′ = 90 − 3 × 2 = 84`, `${q("A")}′ = 230 − 3 × 4 = 218`], r: `poloniul ${nu(218, 84, "Po")}` } },
    { id: "p5", nivel: 2, text: `Nucleul ${nu(238, 92, "U")} suferă o dezintegrare α și două dezintegrări β. Ce nucleu se obține?`,
      cer: [{ l: q("Z"), u: "", v: 92 }, { l: q("A"), u: "", v: 234 }], indiciu: "Aplică regulile pe rând și compară rezultatul cu nucleul inițial.",
      rez: { seDa: [`${nu(238, 92, "U")}`, "1 dezintegrare α, 2 dezintegrări β"], si: ["mărimi fără unitate de măsură"], pasi: [`după α: ${q("Z")} = 90, ${q("A")} = 234`, `după două β: ${q("Z")} = 90 + 2 = 92, ${q("A")} = 234`, "Z = 92: tot uraniu, dar alt izotop."], r: `izotopul de uraniu ${nu(234, 92, "U")}` } },
    { id: "p6", nivel: 3, text: `Radonul ${nu(222, 86, "Rn")} se transformă, prin mai multe dezintegrări, în plumbul stabil ${nu(206, 82, "Pb")}. Câte dezintegrări α și câte dezintegrări β au avut loc?`,
      cer: [{ l: "dezintegrări α", u: "", v: 4 }, { l: "dezintegrări β", u: "", v: 4 }], indiciu: "Numărul de masă se schimbă doar la dezintegrările α.",
      rez: { seDa: [`${nu(222, 86, "Rn")} → ${nu(206, 82, "Pb")}`], si: ["mărimi fără unitate de măsură"], pasi: ["A a scăzut cu 222 − 206 = 16, deci au fost 16 : 4 = 4 dezintegrări α.", "După 4 dezintegrări α: Z = 86 − 8 = 78.", "Ca să ajungă la Z = 82, Z trebuie să crească cu 4: 4 dezintegrări β."], r: "4 dezintegrări α și 4 dezintegrări β" } }
  ]
};

/* ===================== 3.8 ===================== */
T["3-8"] = {
  intro: "Un singur neutron poate rupe un nucleu greu în două, iar la ruperea lui se eliberează o energie de milioane de ori mai mare decât la arderea unei molecule de combustibil. Afli cum are loc fisiunea nucleelor de uraniu, ce este reacția în lanț și cum funcționează o centrală nucleară.",
  invata: [
    { t: "fig", id: "foto-masa", foto: "img/t38-masa.webp", alt: "O masă veche de laborator cu un bloc rotund de parafină, sticlărie, baterii, un amplificator cu lămpi și un caiet", cap: "O masă de lucru ca aceea a lui Hahn, Meitner și Strassmann (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40.9, y: 71.4, t: "Blocul de parafină", d: "În orificiul lui se puneau sursa de neutroni și uraniul. Parafina încetinește neutronii.", k: ["par"] },
        { x: 44.6, y: 25.1, t: "Vasele", d: "Cu ele chimiștii separau substanțele obținute. Așa au găsit bariul.", k: ["sti"] },
        { x: 84.1, y: 31.7, t: "Amplificatorul", d: "Întărea semnalul contorului care măsura radiația produșilor.", k: ["amp"] },
        { x: 64.0, y: 80.7, t: "Caietul", d: "Hahn nu putea explica rezultatul și i-a scris Lisei Meitner. Ea a înțeles că nucleul se rupe în două.", k: ["car"] }
      ] },
    { t: "ist", img: "img/savant-hahn.webp", sursa: "Fotografie: Fundația Nobel, 1944", titlu: "Otto Hahn (1879–1968)", h: "Chimist german. În 1938, împreună cu Fritz Strassmann, a bombardat uraniul cu neutroni și a găsit printre produse bariu, un element cu nucleu de aproape două ori mai ușor. Pentru descoperirea fisiunii a primit Premiul Nobel pentru chimie pe anul 1944." },
    { t: "ist", img: "img/savant-meitner.webp", sursa: "Fotografie: Biblioteca Congresului SUA", titlu: "Lise Meitner (1878–1968)", h: "Fiziciană născută la Viena. A lucrat 30 de ani cu Otto Hahn la Berlin, iar în 1938 a fugit din Germania nazistă în Suedia. Împreună cu nepotul ei, Otto Frisch, a explicat experimentul lui Hahn: nucleul de uraniu se rupe în două părți. Ei au numit fenomenul <b>fisiune</b>. Nu a primit Premiul Nobel, dar elementul 109, meitneriul, îi poartă numele." },
    { t: "def", titlu: "Fisiunea nucleară", h: `<p><b>Fisiunea</b> este ruperea unui nucleu greu în două nuclee mai ușoare (fragmente), însoțită de emisia a 2–3 neutroni și de eliberarea unei energii mari.</p><p>Nucleul ${nu(235, 92, "U")} fisionează cel mai eficient sub acțiunea <b>neutronilor lenți</b>, cu viteze de circa 1000&nbsp;m/s.</p>` },
    { t: "fig", id: "foto-fisiune", foto: "img/t29-fond.webp", alt: "Un neutron lent intră în nucleul de uraniu, nucleul se alungește și se rupe în bariu, kripton și trei neutroni", cap: "Fisiunea nucleului de uraniu-235 sub acțiunea unui neutron lent (schemă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 5.2, y: 36.4, t: "Neutronul lent", d: "Neutronul nu are sarcină, de aceea nu este respins de nucleu și pătrunde ușor în el.", k: ["n"] },
        { x: 21.6, y: 27.1, t: "Nucleul de uraniu-235", d: "Absoarbe neutronul, se deformează și se alungește.", k: ["u"] },
        { x: 44.7, y: 33.1, t: "Nucleul deformat", d: "Forțele electrostatice de respingere dintre cele două părți ale lui devin mai mari decât forțele nucleare.", k: ["def"] },
        { x: 74.4, y: 7.3, t: "Fragmentele", d: "Două nuclee mai ușoare, de exemplu bariu și kripton, care zboară în părți opuse cu viteze foarte mari.", k: ["frag"] },
        { x: 93.0, y: 33.1, t: "Neutronii noi", d: "La fiecare fisiune se eliberează 2–3 neutroni, care pot provoca alte fisiuni.", k: ["nn"] }
      ] },
    { t: "p", h: `Un exemplu de reacție de fisiune: ${NEU} + ${nu(235, 92, "U")} → ${nu(141, 56, "Ba")} + ${nu(92, 36, "Kr")} + 3${NEU}. Verifică: sus 1 + 235 = 141 + 92 + 3 = 236, jos 0 + 92 = 56 + 36 = 92. În fisiune, ca în orice transformare nucleară, se conservă <b>numărul de masă</b> și <b>numărul de sarcină</b>.` },
    { t: "def", titlu: "Reacția în lanț", h: "<p>Neutronii eliberați la o fisiune pot provoca fisiunea altor nuclee, care eliberează noi neutroni, și așa mai departe. Aceasta este <b>reacția nucleară în lanț</b>.</p><p>Dacă numărul de neutroni crește de la o generație la alta, reacția devine necontrolată și energia se eliberează aproape instantaneu. Dacă numărul de neutroni rămâne constant, reacția este <b>controlată</b> și energia se eliberează uniform, ca în reactorul nuclear.</p>" },
    { t: "fig", id: "foto-domino", foto: "img/t38-domino.webp", alt: "Piese albe de domino așezate în evantai: una în față, apoi două, patru, opt și tot mai multe", cap: "Piesele de domino arată cum crește reacția în lanț. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 57.3, y: 84.7, t: "Prima piesă", d: "Este ca neutronul care provoacă prima fisiune.", k: ["p1"] },
        { x: 35.7, y: 62.2, t: "A doua generație", d: "O piesă răstoarnă două, acestea răstoarnă patru, apoi opt. La fel crește numărul de neutroni.", k: ["p2"] },
        { x: 50.0, y: 10.6, t: "Ultimul rând", d: "Dacă fiecare fisiune provoacă alte două, după 10 generații au loc deja 1024 de fisiuni.", k: ["toate"] },
        { x: 87.8, y: 68.8, t: "Reacția controlată", d: "Dacă scoatem din rând câte o piesă din două, numărul pieselor care cad rămâne constant. Același rol îl au barele de control.", k: ["ctl"] }
      ] },
    { t: "sim", nume: "lant" },
    { t: "stop", q: "Ce trebuie făcut ca reacția în lanț să fie controlată?",
      opt: ["Să se mărească masa uraniului", "Să se absoarbă o parte din neutroni, astfel încât numărul lor să rămână constant", "Să se încălzească uraniul", "Să se scoată moderatorul"], c: 1,
      ex: "Barele de control din bor sau cadmiu absorb neutronii de prisos.",
      indiciu: "Reacția se oprește sau crește după numărul de neutroni din fiecare generație." },
    { t: "ist", img: "img/savant-fermi.webp", sursa: "Fotografie: Departamentul Energiei al SUA, 1943–1949", titlu: "Enrico Fermi (1901–1954)", h: "Fizician italian, stabilit în SUA. A descoperit că neutronii lenți provoacă mai ușor reacții nucleare și a primit Premiul Nobel pentru fizică în 1938. Pe 2 decembrie 1942, la Chicago, echipa lui a pornit primul reactor nuclear, în care reacția în lanț era controlată cu bare de cadmiu." },
    { t: "fig", id: "foto-pastile", foto: "img/t38-pastile.webp", alt: "Pastile negre cilindrice pe o tavă albă, lângă un mănunchi de tuburi metalice", cap: "Combustibilul unui reactor: pastile de oxid de uraniu și tuburi metalice (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.6, y: 43.7, t: "Pastilele", d: "Au circa 1&nbsp;cm lungime. În ele uraniul-235 este doar câteva procente, restul este uraniu-238.", k: ["pas"] },
        { x: 64.0, y: 26.5, t: "Tuburile", d: "Pastilele se pun una după alta în tuburi din aliaj de zirconiu, care se strâng în mănunchiuri și se coboară în reactor.", k: ["tub"] },
        { x: 74.4, y: 84.7, t: "Energia", d: "O singură pastilă dă aproximativ atâta energie cât o tonă de cărbune.", k: ["en"] }
      ] },
    { t: "fig", id: "foto-bazin", foto: "img/t38-bazin.webp", alt: "Un bazin adânc cu apă; pe fund, o grilă pătrată luminată în albastru", cap: "Un reactor de cercetare văzut de sus (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 71.4, t: "Zona activă", d: "Aici se află combustibilul și are loc reacția în lanț.", k: ["zona"] },
        { x: 32.7, y: 43.7, t: "Barele", d: "Prin coborârea și ridicarea barelor de control se reglează numărul de neutroni.", k: ["bare"] },
        { x: 35.7, y: 86.0, t: "Lumina albastră", d: "Se numește radiație Cerenkov. O produc electronii care se mișcă prin apă mai repede decât lumina în apă.", k: ["lum"] },
        { x: 67.0, y: 33.1, t: "Apa", d: "Răcește combustibilul, încetinește neutronii și oprește radiațiile.", k: ["apa"] }
      ] },
    { t: "p", h: "În reactor reacția în lanț este controlată: <b>moderatorul</b> încetinește neutronii rapizi, iar <b>barele de control</b> absorb neutronii de prisos. Urmărește pe schemă drumul energiei de la reactor la rețeaua electrică." },
    { t: "fig", id: "foto-reactor", foto: "img/t29-fond.webp", alt: "Reactorul din clădirea de beton încălzește apa din circuitul I; aceasta produce abur în circuitul II, care rotește turbina și generatorul", cap: "Schema unei centrale nucleare cu reactor. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19.0, y: 81.3, t: "Barele de uraniu", d: "Combustibilul nuclear. În ele are loc fisiunea și se degajă căldură.", k: ["comb"] },
        { x: 19.0, y: 28.4, t: "Barele de control", d: "Sunt din bor sau cadmiu, care absorb bine neutronii. Coborâte mai adânc, ele micșorează numărul de neutroni și încetinesc reacția.", k: ["ctrl"] },
        { x: 11.2, y: 80.7, t: "Moderatorul", d: "Grafit, apă sau apă grea: încetinește neutronii rapizi până la viteze la care fisionează eficient uraniul-235.", k: ["mod"] },
        { x: 33.5, y: 33.1, t: "Circuitul I", d: "Lichidul care răcește reactorul preia căldura și o duce la generatorul de abur. Acest circuit este închis, pentru ca substanțele radioactive să nu iasă afară.", k: ["c1"] },
        { x: 54.3, y: 43.7, t: "Generatorul de abur", d: "Apa din circuitul II se transformă în abur.", k: ["gab"] },
        { x: 65.5, y: 5.3, t: "Turbina și generatorul electric", d: "Aburul rotește turbina, iar aceasta rotește generatorul care produce curent electric.", k: ["turb"] },
        { x: 84.1, y: 71.4, t: "Condensatorul", d: "Aburul se răcește și redevine apă, care se întoarce în generatorul de abur.", k: ["cond"] },
        { x: 6.7, y: 86.0, t: "Învelișul de protecție", d: "Un strat gros de beton care oprește radiațiile.", k: ["prot"] }
      ] },
    { t: "fig", id: "foto-turbine", foto: "img/t38-turbine.webp", alt: "O hală mare cu o turbină lungă și un generator, conducte groase de abur", cap: "Sala turbinei: aici energia aburului devine energie electrică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 45.0, t: "Turbina", d: "Aburul fierbinte lovește paletele și o rotește, de obicei cu 1500 sau 3000 de rotații pe minut.", k: ["tur"] },
        { x: 64.0, y: 60.8, t: "Generatorul", d: "Este rotit de turbină. În el, prin inducție electromagnetică, se produce curentul electric.", k: ["gen"] },
        { x: 32.7, y: 39.7, t: "Conductele de abur", d: "Aduc aburul de la generatorul de abur. Acest abur nu trece prin reactor.", k: ["abur"] }
      ] },
    { t: "fig", id: "foto-centrala", foto: "img/t38-centrala.webp", alt: "Vedere de sus a unei centrale nucleare: două clădiri cu cupolă, două turnuri de răcire cu abur, un râu", cap: "O centrală nucleară pe malul unui râu (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 38.7, y: 42.3, t: "Clădirile reactoarelor", d: "Au pereți groși din beton armat, care opresc radiațiile.", k: ["rea"] },
        { x: 81.8, y: 26.5, t: "Turnurile de răcire", d: "Din ele iese abur de apă, nu fum. Aici se răcește apa care a trecut prin condensator.", k: ["turn"] },
        { x: 55.1, y: 43.7, t: "Sala turbinelor", d: "Aici se află turbinele și generatoarele electrice.", k: ["sala"] },
        { x: 16.4, y: 56.9, t: "Râul", d: "Dă apa pentru răcire. De aceea centralele se construiesc lângă râuri, lacuri sau mări.", k: ["rau"] },
        { x: 22.3, y: 46.3, t: "Stația electrică", d: "De aici energia pleacă în rețea prin linii de înaltă tensiune.", k: ["ret"] }
      ] },
    { t: "ret", titlu: "Centrala nucleară", h: "<p><b>Avantaje</b>: un gram de uraniu dă tot atâta energie cât circa 3 tone de cărbune; centrala nu elimină în atmosferă dioxid de carbon.</p><p><b>Pericole</b>: deșeurile radioactive trebuie păstrate sute și mii de ani; o avarie poate contamina teritorii mari, cum s-a întâmplat la Cernobîl (1986) și la Fukushima (2011).</p>" },
    { t: "exemplu", enunt: `Determină câți neutroni se eliberează în reacția: ${NEU} + ${nu(235, 92, "U")} → ${nu(140, 54, "Xe")} + ${nu(94, 38, "Sr")} + <i>k</i>${NEU}.`,
      seDa: ["reacția de fisiune"], si: ["mărimi fără unitate de măsură"],
      pasi: ["Numerele de masă: 1 + 235 = 140 + 94 + <i>k</i> · 1", "236 = 234 + <i>k</i> &nbsp;⇒&nbsp; <i>k</i> = 2", "Verificarea sarcinii: 0 + 92 = 54 + 38 = 92."], r: "se eliberează 2 neutroni" },
    { t: "ext", titlu: "Energetica nucleară azi", h: "În lume funcționează peste 400 de reactoare nucleare, care produc circa o zecime din energia electrică a omenirii. Cea mai apropiată centrală nucleară de Republica Moldova este cea de la Cernavodă, în România. Energia nucleară a fost folosită din păcate și ca armă: în 1945 bombele atomice au distrus orașele japoneze Hiroshima și Nagasaki." },
    { t: "marimi", lista: ["A", "Z", "Nn"] },
    { t: "concepte", lista: ["fisiune", "neutroni lenți", "fragmente de fisiune", "reacție în lanț", "reactor nuclear", "moderator", "bare de control", "centrală nucleară"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este fisiunea nucleară?", opt: ["Unirea a două nuclee ușoare", "Ruperea unui nucleu greu în două nuclee mai ușoare", "Emisia unei particule α", "Transformarea unui neutron în proton"], c: 1, ex: "Nucleul greu se rupe în două fragmente și emite 2–3 neutroni." },
    { id: "q2", tip: "unic", text: "Ce neutroni provoacă cel mai eficient fisiunea uraniului-235?", opt: ["Neutronii foarte rapizi", "Neutronii lenți", "Neutronii din aer", "Oricare, la fel"], c: 1, ex: "Neutronii lenți, cu viteze de circa 1000&nbsp;m/s." },
    { id: "q3", tip: "comp", text: "La fiecare fisiune a nucleului de uraniu se eliberează 2–___ neutroni.", num: true, c: [3], ex: "De obicei 2 sau 3 neutroni." },
    { id: "q4", tip: "af", text: "Barele de control din bor sau cadmiu absorb neutronii.", c: true, ex: "Adevărat: așa se reglează viteza reacției în reactor." },
    { id: "q5", tip: "unic", text: "Care este rolul moderatorului în reactor?", opt: ["Absoarbe toți neutronii", "Încetinește neutronii", "Răcește turbina", "Oprește radiațiile"], c: 1, ex: "Moderatorul (grafit, apă) încetinește neutronii rapizi." },
    { id: "q6", tip: "mult", text: "Bifează avantajele centralelor nucleare.", opt: ["Consumă foarte puțin combustibil", "Nu elimină dioxid de carbon", "Deșeurile nu sunt periculoase", "Produc multă energie"], c: [0, 1, 3], ex: "Deșeurile radioactive sunt periculoase și trebuie păstrate foarte mult timp." },
    { id: "q7", tip: "unic", text: "De ce neutronul pătrunde ușor în nucleu, iar protonul nu?", opt: ["Neutronul este mai mic", "Neutronul nu are sarcină și nu este respins", "Neutronul este mai greu", "Protonul este atras de electroni"], c: 1, ex: "Protonul pozitiv este respins de nucleul pozitiv." },
    { id: "q8", tip: "af", text: "În reacția de fisiune suma numerelor de masă se conservă.", c: true, ex: "Adevărat: atât numărul de masă, cât și numărul de sarcină se conservă." },
    { id: "q9", tip: "unic", text: "Ce transformare de energie are loc în centrala nucleară?", opt: ["Energia luminii → energie electrică", "Energia nucleară → energia internă a aburului → energie mecanică → energie electrică", "Energia vântului → energie electrică", "Energia chimică → energie electrică"], c: 1, ex: "Căldura din reactor produce abur, aburul rotește turbina, turbina rotește generatorul." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Câți neutroni se eliberează în reacția ${NEU} + ${nu(235, 92, "U")} → ${nu(139, 54, "Xe")} + ${nu(95, 38, "Sr")} + <i>k</i>${NEU}?`,
      cer: [{ l: "<i>k</i>", u: "", v: 2 }], indiciu: "Egalează sumele numerelor de masă.",
      rez: { seDa: ["reacția de fisiune"], si: ["mărimi fără unitate de măsură"], pasi: ["1 + 235 = 139 + 95 + <i>k</i>", "236 = 234 + <i>k</i> &nbsp;⇒&nbsp; <i>k</i> = 2"], r: "2 neutroni" } },
    { id: "p2", nivel: 1, text: `În reacția ${NEU} + ${nu(235, 92, "U")} → ${nu(144, 56, "Ba")} + <sup>A</sup><sub>Z</sub>X + 3${NEU} determină numărul de ordine și numărul de masă al nucleului X. (Z = 36 este kriptonul.)`,
      cer: [{ l: q("Z"), u: "", v: 36 }, { l: q("A"), u: "", v: 89 }], indiciu: "Conservarea numărului de sarcină și a numărului de masă.",
      rez: { seDa: ["reacția de fisiune"], si: ["mărimi fără unitate de măsură"], pasi: ["sarcina: 0 + 92 = 56 + Z &nbsp;⇒&nbsp; Z = 36", "masa: 1 + 235 = 144 + A + 3 &nbsp;⇒&nbsp; A = 89"], r: `kriptonul ${nu(89, 36, "Kr")}` } },
    { id: "p3", nivel: 2, text: "Într-o bucată de uraniu fiecare fisiune provoacă în medie încă 2 fisiuni. Câte fisiuni au loc în generația a 10-a, dacă prima generație a avut o singură fisiune?",
      cer: [{ l: "numărul de fisiuni", u: "", v: 512 }], indiciu: "Generația 1: 1 fisiune; generația 2: 2; generația 3: 4; ...",
      rez: { seDa: ["factorul de multiplicare 2", "generația a 10-a"], si: ["mărimi fără unitate de măsură"], pasi: ["În generația <i>n</i> numărul de fisiuni este 2<sup><i>n</i> − 1</sup>.", "2<sup>9</sup> = 512"], r: "512 fisiuni" } },
    { id: "p4", nivel: 2, text: "Un gram de uraniu-235 dă la fisiune tot atâta energie cât circa 3 tone de cărbune. Câte tone de cărbune ar înlocui 2&nbsp;kg de uraniu-235 consumate într-o zi de o centrală nucleară?",
      cer: [{ l: "<i>m</i><sub>cărbune</sub>", u: "t", v: 6000 }], indiciu: "2&nbsp;kg = 2000&nbsp;g.",
      rez: { seDa: ["<i>m</i><sub>U</sub> = 2&nbsp;kg", "1&nbsp;g U ↔ 3&nbsp;t cărbune"], si: ["<i>m</i><sub>U</sub> = 2000&nbsp;g"], pasi: ["<i>m</i><sub>cărbune</sub> = 2000 × 3&nbsp;t = 6000&nbsp;t"], r: "6000&nbsp;t (circa 100 de vagoane)" } },
    { id: "p5", nivel: 2, text: "În reactor sunt 1000 de neutroni care provoacă fisiuni. Barele de control absorb 60 de neutroni din fiecare 100 eliberați, iar o fisiune eliberează în medie 2,5 neutroni. Câți neutroni vor provoca fisiuni în generația următoare? Este reacția controlată?",
      cer: [{ l: "numărul de neutroni", u: "", v: 1000 }], indiciu: "Calculează câți neutroni se eliberează și câți rămân după absorbție.",
      rez: { seDa: ["1000 de neutroni", "2,5 neutroni la o fisiune", "se absorb 60%"], si: ["mărimi fără unitate de măsură"], pasi: ["neutroni eliberați: 1000 × 2,5 = 2500", "rămân 40%: 2500 × 0,4 = 1000", "Numărul de neutroni rămâne constant: reacția este controlată."], r: "1000 de neutroni; reacția este controlată" } },
    { id: "p6", nivel: 3, text: `La fisiunea unui nucleu de uraniu-235 se eliberează circa ${s("3,2", -11, "J")}. Un gram de uraniu-235 conține circa ${s("2,56", 21, "")} nuclee. Ce energie se eliberează la fisiunea tuturor nucleelor dintr-un gram? Câți kilograme de cărbune trebuie arse pentru aceeași energie, dacă 1&nbsp;kg de cărbune dă ${s("2,9", 7, "J")}?`,
      cer: [{ l: "<i>E</i>", u: U(10, "J"), v: 8.19, tol: 0.01 }, { l: "<i>m</i><sub>cărbune</sub>", u: "kg", v: 2824, tol: 0.02 }], indiciu: "Înmulțește energia unei fisiuni cu numărul de nuclee.",
      rez: { seDa: [`<i>E</i><sub>1</sub> = ${s("3,2", -11, "J")}`, `<i>N</i> = ${s("2,56", 21, "")}`, `<i>q</i> = ${s("2,9", 7, "J/kg")}`], si: ["datele sunt în SI"], pasi: [`<i>E</i> = <i>N</i> · <i>E</i><sub>1</sub> = 2,56${p10(21)} × 3,2${p10(-11)}&nbsp;J ≈ ${s("8,19", 10, "J")}`, `<i>m</i> = ${fr("<i>E</i>", "<i>q</i>")} = ${fr(`8,19${p10(10)}`, `2,9${p10(7)}`)}&nbsp;kg ≈ 2824&nbsp;kg ≈ 3&nbsp;t`], r: `<i>E</i> ≈ ${s("8,2", 10, "J")}; circa 3&nbsp;t de cărbune` } }
  ]
};

/* ===================== 3.9 ===================== */
T["3-9"] = {
  intro: "Soarele strălucește de miliarde de ani. De unde ia atâta energie? Răspunsul este în nucleele cele mai ușoare: când ele se unesc, se eliberează o energie uriașă. Afli ce sunt reacțiile termonucleare, de ce au nevoie de temperaturi de milioane de grade și ce speranțe leagă oamenii de ele.",
  invata: [
    { t: "def", titlu: "Reacția termonucleară (fuziunea)", h: `<p><b>Reacția termonucleară</b> (fuziunea) este unirea unor nuclee ușoare într-un nucleu mai greu, însoțită de eliberarea unei energii mari.</p><p>Exemplu: deuteriul și tritiul formează heliu și un neutron:</p><p style="text-align:center">${nu(2, 1, "H")} + ${nu(3, 1, "H")} → ${ALFA} + ${NEU}</p>` },
    { t: "fig", id: "foto-fuziune", foto: "img/t29-fond.webp", alt: "Un nucleu de deuteriu și unul de tritiu se ciocnesc; din locul ciocnirii pleacă un nucleu de heliu și un neutron", cap: "Fuziunea deuteriului cu tritiul (schemă): se formează un nucleu de heliu și un neutron. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.4, y: 17.2, t: "Deuteriul", d: "Un proton și un neutron.", k: ["d"] },
        { x: 12.4, y: 55.6, t: "Tritiul", d: "Un proton și doi neutroni.", k: ["t"] },
        { x: 44.6, y: 31.7, t: "Apropierea nucleelor", d: "Nucleele se resping electrostatic. Ca să se apropie până la distanța la care acționează forțele nucleare, ele trebuie să aibă viteze foarte mari, adică temperatura trebuie să fie de zeci de milioane de grade.", k: ["ap"] },
        { x: 77.1, y: 15.3, t: "Nucleul de heliu", d: "2 protoni și 2 neutroni, foarte stabil.", k: ["he"] },
        { x: 81.1, y: 64.8, t: "Neutronul", d: "Zboară cu energie mare și duce cea mai mare parte din energia eliberată.", k: ["n"] }
      ] },
    { t: "sim", nume: "fuziune" },
    { t: "p", h: "Nucleele se resping electrostatic. Ca să se unească, ele trebuie să se apropie foarte mult, iar pentru aceasta trebuie să se ciocnească cu viteze uriașe. Asemenea viteze au nucleele la temperaturi de <b>zeci de milioane de grade</b>, de aceea reacțiile se numesc termonucleare. La astfel de temperaturi atomii pierd toți electronii, iar substanța devine <b>plasmă</b>: un amestec de nuclee și electroni liberi." },
    { t: "fig", id: "foto-glob", foto: "img/t39-glob.webp", alt: "Un glob de sticlă cu fire luminoase violete care pornesc din bila din centru", cap: "Globul cu plasmă: firele luminoase sunt plasmă. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 43.4, t: "Electrodul din centru", d: "I se aplică o tensiune înaltă, care smulge electroni din atomii gazului.", k: ["el"] },
        { x: 61.0, y: 28.4, t: "Firele de plasmă", d: "Aici gazul este ionizat: conține ioni și electroni liberi, de aceea conduce curentul și luminează.", k: ["fil"] },
        { x: 74.4, y: 19.8, t: "Globul de sticlă", d: "Conține gaze nobile la presiune mică. În jurul firelor gazul rămâne rece. Aici nu are loc fuziunea: temperatura nucleelor este mult prea mică.", k: ["st"] }
      ] },
    { t: "fig", id: "foto-aurora39", foto: "img/t39-aurora.webp", alt: "Fâșii verzi și violete de lumină pe cerul înstelat, deasupra unor munți cu zăpadă și a unui lac", cap: "Aurora boreală: plasmă în atmosfera Pământului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 23.8, t: "Lumina verde", d: "O emit atomii de oxigen loviți de electroni rapizi, la circa 100–200&nbsp;km înălțime.", k: ["ver"] },
        { x: 34.2, y: 17.2, t: "Lumina violetă", d: "O emite azotul. Particulele rapide smulg electroni din moleculele aerului și îl transformă parțial în plasmă.", k: ["vio"] },
        { x: 64.0, y: 7.9, t: "Stelele", d: "Sunt sfere uriașe de plasmă. Cea mai mare parte din substanța vizibilă a Universului este plasmă.", k: ["ste"] }
      ] },
    { t: "ret", titlu: "Fuziunea și fisiunea", h: "<p>La fuziune energia eliberată ce revine unui nucleon este de circa <b>4 ori mai mare</b> decât la fisiunea uraniului.</p><p>Combustibilul fuziunii, deuteriul, se găsește din abundență în apa oceanelor, iar produsul reacției, heliul, nu este radioactiv.</p>" },
    { t: "fig", id: "foto-ocean", foto: "img/t39-ocean.webp", alt: "Un pahar de laborator cu apă de mare pe o stâncă, la răsăritul Soarelui", cap: "Apa mării conține deuteriu, combustibil pentru fuziune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 56.9, t: "Apa din pahar", d: "Din circa 6500 de atomi de hidrogen, unul este deuteriu. Un litru de apă conține aproximativ 0,03&nbsp;g de deuteriu.", k: ["apa"] },
        { x: 14.9, y: 35.7, t: "Marea", d: "Deuteriul din apa oceanelor ar ajunge pentru milioane de ani.", k: ["mar"] },
        { x: 14.9, y: 80.7, t: "Stânca", d: "În roci se găsește litiu. Din el, sub acțiunea neutronilor, se obține tritiul, care în natură aproape că lipsește.", k: ["sta"] }
      ] },
    { t: "stop", q: "De ce fuziunea are nevoie de temperaturi atât de mari?",
      opt: ["Ca să se topească nucleele", "Ca nucleele să aibă viteze destul de mari pentru a învinge respingerea electrostatică", "Ca să se formeze electroni", "Ca să se încetinească neutronii"], c: 1,
      ex: "Doar nucleele foarte rapide se apropie până la distanța la care acționează forțele nucleare.",
      indiciu: "Nucleele au sarcini de același semn." },
    { t: "def", titlu: "Energia Soarelui și a stelelor", h: "<p>Soarele este format în cea mai mare parte din hidrogen (circa 70%). La suprafață temperatura lui este de circa 6000&nbsp;°C, iar în centru de circa 15 milioane de grade. Acolo, prin reacții termonucleare, hidrogenul se transformă în heliu.</p><p>Energia eliberată în centrul Soarelui ajunge la suprafață și este emisă ca lumină și căldură. Din ea provine aproape toată energia de pe Pământ.</p>" },
    { t: "fig", id: "foto-soare39", foto: "img/t39-soare.webp", alt: "Discul portocaliu al Soarelui cu regiuni strălucitoare și un arc mare de plasmă la margine", cap: "Soarele, așa cum se vede prin instrumente speciale (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 74.1, t: "Suprafața", d: "Are circa 6000&nbsp;°C. De aici pornește lumina, care ajunge la Pământ în 8 minute și 20 de secunde.", k: ["sup"] },
        { x: 51.3, y: 31.1, t: "Regiunile active", d: "Locuri cu câmp magnetic foarte puternic. Aici apar petele și erupțiile solare.", k: ["act"] },
        { x: 77.4, y: 14.6, t: "Protuberanța", d: "Un arc de plasmă ținut de câmpul magnetic. Poate fi de câteva ori mai mare decât Pământul.", k: ["pro"] },
        { x: 24.6, y: 28.4, t: "Coroana", d: "Stratul exterior, foarte rarefiat. Cu ochiul liber se vede doar în timpul unei eclipse totale. Nu privi niciodată direct Soarele!", k: ["cor"] }
      ] },
    { t: "fig", id: "foto-interior", foto: "img/t39-soare.webp", alt: "Soarele cu o parte decupată: în centru nucleul alb strălucitor, în jur zona radiativă galbenă și zona convectivă roșiatică", cap: "Soarele în secțiune: unde se produce energia. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 50.0, t: "Nucleul", d: "Numai aici, la circa 15 milioane de grade și la presiune uriașă, hidrogenul se transformă în heliu.", k: ["nuc"] },
        { x: 58.8, y: 66.1, t: "Zona radiativă", d: "Energia trece prin ea ca radiație, absorbită și emisă de nenumărate ori. Drumul spre exterior durează zeci de mii de ani.", k: ["rad"] },
        { x: 69.6, y: 55.6, t: "Zona convectivă", d: "Plasma fierbinte urcă, se răcește și coboară, ca apa care fierbe într-o oală.", k: ["conv"] },
        { x: 38.7, y: 30.4, t: "Suprafața", d: "De aici energia pleacă în spațiu ca lumină și căldură.", k: ["sup"] }
      ] },
    { t: "ist", img: "img/savant-eddington.webp", sursa: "Fotografie: Biblioteca Congresului SUA", titlu: "Arthur Eddington (1882–1944)", h: "Astronom și fizician englez. În 1920 a presupus că Soarele își ia energia din unirea nucleelor de hidrogen în heliu, cu mult înainte ca oamenii să obțină o asemenea reacție în laborator. A studiat structura internă a stelelor." },
    { t: "ist", img: "img/savant-bethe.webp", sursa: "Fotografie: Laboratorul Național Los Alamos", titlu: "Hans Bethe (1906–2005)", h: "Fizician german stabilit în SUA. În 1938–1939 a explicat ce reacții nucleare transformă hidrogenul în heliu în interiorul stelelor. Pentru aceasta a primit Premiul Nobel pentru fizică în 1967." },
    { t: "fig", id: "foto-nebuloasa", foto: "img/t39-nebuloasa.webp", alt: "Nori roz și albaștri de gaz printre stele, cu câteva stele albastre foarte strălucitoare", cap: "O nebuloasă în care se nasc stele (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14.9, y: 43.7, t: "Norul roz", d: "Este hidrogen ionizat, care luminează sub acțiunea stelelor fierbinți din apropiere.", k: ["hid"] },
        { x: 64.7, y: 34.4, t: "Stelele tinere", d: "Un nor de gaz se strânge sub acțiunea gravitației și se încălzește. Când centrul ajunge la circa 10 milioane de grade, începe fuziunea și steaua se aprinde.", k: ["st"] },
        { x: 54.3, y: 68.8, t: "Norul întunecat", d: "Este format din gaz rece și praf. În astfel de locuri se nasc stele noi.", k: ["pr"] },
        { x: 74.4, y: 25.1, t: "Norul albastru", d: "Praful împrăștie lumina stelelor. Cel mai bine împrăștie lumina albastră.", k: ["alb"] }
      ] },
    { t: "p", h: "Pe Pământ oamenii încearcă de zeci de ani să realizeze <b>fuziunea controlată</b>. Plasma fierbinte nu poate atinge pereții niciunui vas, de aceea este ținută în interiorul unor câmpuri magnetice puternice, în instalații numite tokamak. Instalațiile experimentale au produs deja reacții de fuziune, dar o centrală termonucleară care să dea curent în rețea nu există încă." },
    { t: "fig", id: "foto-tokamak", foto: "img/t39-tokamak.webp", alt: "O cameră în formă de inel, căptușită cu plăci metalice; în jurul coloanei din mijloc strălucește plasma roz", cap: "Interiorul unui tokamak (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 26.4, y: 43.7, t: "Plasma", d: "Se vede doar marginea ei, mai rece. Mijlocul, cu peste 100 de milioane de grade, emite raze X, pe care ochiul nu le vede.", k: ["pl"] },
        { x: 50.0, y: 48.9, t: "Coloana centrală", d: "Ascunde o bobină. Câmpul ei magnetic variabil creează curent electric în plasmă și o încălzește.", k: ["col"] },
        { x: 88.5, y: 47.6, t: "Pereții", d: "Bobinele din spatele lor creează câmpul magnetic care ține plasma departe de plăci.", k: ["per"] },
        { x: 50.0, y: 86.0, t: "Partea de jos", d: "Pe aici sunt scoase din cameră heliul format și impuritățile.", k: ["div"] }
      ] },
    { t: "exemplu", enunt: `Determină particula X din reacția ${nu(2, 1, "H")} + ${nu(2, 1, "H")} → ${nu(3, 2, "He")} + X.`,
      seDa: ["reacția de fuziune"], si: ["mărimi fără unitate de măsură"],
      pasi: ["numărul de masă: 2 + 2 = 3 + A &nbsp;⇒&nbsp; A = 1", "numărul de sarcină: 1 + 1 = 2 + Z &nbsp;⇒&nbsp; Z = 0", "Particula cu A = 1 și Z = 0 este neutronul."], r: `X este neutronul ${NEU}` },
    { t: "ext", titlu: "Pentru curioși", h: "Cea mai mare instalație de fuziune experimentală, ITER, se construiește în Franța de 33 de țări. Scopul ei este să arate că fuziunea poate produce de zece ori mai multă energie decât consumă pentru încălzirea plasmei." },
    { t: "marimi", lista: ["A", "Z"] },
    { t: "concepte", lista: ["reacție termonucleară", "fuziune", "deuteriu", "tritiu", "plasmă", "fuziune controlată", "energia Soarelui"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este fuziunea?", opt: ["Ruperea unui nucleu greu", "Unirea unor nuclee ușoare într-un nucleu mai greu", "Emisia radiației γ", "Arderea hidrogenului în oxigen"], c: 1, ex: "De exemplu deuteriul și tritiul formează heliu." },
    { id: "q2", tip: "af", text: "Energia ce revine unui nucleon la fuziune este mai mare decât la fisiunea uraniului.", c: true, ex: "Adevărat: de circa 4 ori mai mare." },
    { id: "q3", tip: "unic", text: "Ce este plasma?", opt: ["Un gaz rece", "Un amestec de nuclee și electroni liberi", "Un lichid radioactiv", "Un metal topit"], c: 1, ex: "La temperaturi uriașe atomii pierd electronii." },
    { id: "q4", tip: "comp", text: "Temperatura în centrul Soarelui este de circa ___ milioane de grade.", num: true, c: [15], ex: "Circa 15 milioane de grade." },
    { id: "q5", tip: "unic", text: "Din ce element este format în cea mai mare parte Soarele?", opt: ["Heliu", "Hidrogen", "Oxigen", "Fier"], c: 1, ex: "Circa 70% din masa Soarelui este hidrogen." },
    { id: "q6", tip: "mult", text: "Bifează avantajele energeticii termonucleare.", opt: ["Combustibilul (deuteriul) se găsește în apa oceanelor", "Heliul obținut nu este radioactiv", "Reacția are loc la temperatura camerei", "Eliberează foarte multă energie"], c: [0, 1, 3], ex: "Reacția are nevoie de zeci de milioane de grade." },
    { id: "q7", tip: "af", text: "Pe Pământ funcționează deja centrale termonucleare care dau curent în rețea.", c: false, ex: "Fals. Fuziunea controlată se studiază încă în instalații experimentale." },
    { id: "q8", tip: "unic", text: "Cum este ținută plasma fierbinte în instalațiile de tip tokamak?", opt: ["În vase de plumb", "Cu ajutorul câmpurilor magnetice", "În apă grea", "Cu ajutorul moderatorului"], c: 1, ex: "Plasma este formată din particule încărcate, asupra cărora acționează câmpul magnetic." },
    { id: "q9", tip: "pot", text: "Potrivește reacția cu tipul ei.", st: ["Ruperea uraniului în bariu și kripton", "Unirea deuteriului cu tritiul", "Emisia unui nucleu de heliu de către radiu"], dr: ["fuziune", "dezintegrare α", "fisiune"], c: [2, 0, 1], ex: "Fisiunea rupe nuclee grele, fuziunea unește nuclee ușoare." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Determină particula X din reacția ${nu(2, 1, "H")} + ${nu(3, 1, "H")} → ${ALFA} + X: scrie numărul ei de sarcină și numărul de masă.`,
      cer: [{ l: q("Z"), u: "", v: 0 }, { l: q("A"), u: "", v: 1 }], indiciu: "Egalează sumele de sus și de jos.",
      rez: { seDa: ["reacția de fuziune"], si: ["mărimi fără unitate de măsură"], pasi: ["2 + 3 = 4 + A &nbsp;⇒&nbsp; A = 1", "1 + 1 = 2 + Z &nbsp;⇒&nbsp; Z = 0"], r: "X este neutronul" } },
    { id: "p2", nivel: 1, text: "Temperatura în centrul Soarelui este de circa 15 milioane de grade, iar la suprafață de circa 6000&nbsp;°C. De câte ori este mai cald în centru?",
      cer: [{ l: "de câte ori", u: "", v: 2500 }], indiciu: "15&nbsp;000&nbsp;000 : 6000.",
      rez: { seDa: ["<i>t</i><sub>c</sub> = 15&nbsp;000&nbsp;000&nbsp;°C", "<i>t</i><sub>s</sub> = 6000&nbsp;°C"], si: ["se pot folosi gradele Celsius"], pasi: [`${fr("15 000 000", "6000")} = 2500`], r: "de 2500 de ori" } },
    { id: "p3", nivel: 2, text: `Masa Soarelui este de ${s("2", 30, "kg")}, iar hidrogenul formează circa 70% din ea. Ce masă de hidrogen conține Soarele?`,
      cer: [{ l: "<i>m</i><sub>H</sub>", u: U(30, "kg"), v: 1.4 }], indiciu: "70% = 0,7.",
      rez: { seDa: [`${q("M")} = ${s("2", 30, "kg")}`, "70%"], si: ["datele sunt în SI"], pasi: [`<i>m</i><sub>H</sub> = 0,7 × 2${p10(30)}&nbsp;kg = ${s("1,4", 30, "kg")}`], r: `${s("1,4", 30, "kg")}` } },
    { id: "p4", nivel: 2, text: "La o reacție deuteriu–tritiu se eliberează 17,6&nbsp;MeV, iar la fisiunea unui nucleu de uraniu-235 circa 200&nbsp;MeV. Determină energia ce revine unui nucleon în fiecare caz și de câte ori este mai mare la fuziune.",
      cer: [{ l: "fuziune", u: "MeV", v: 3.52, tol: 0.01 }, { l: "fisiune", u: "MeV", v: 0.85, tol: 0.02 }, { l: "de câte ori", u: "", v: 4.1, tol: 0.03 }], indiciu: "La fuziune participă 2 + 3 = 5 nucleoni, la fisiune 235 + 1 = 236.",
      rez: { seDa: ["<i>E</i><sub>1</sub> = 17,6&nbsp;MeV, 5 nucleoni", "<i>E</i><sub>2</sub> = 200&nbsp;MeV, 236 de nucleoni"], si: ["se pot folosi megaelectronvolții (MeV), unitate de energie din fizica nucleară"], pasi: [`fuziune: ${fr("17,6", "5")}&nbsp;MeV ≈ 3,52&nbsp;MeV`, `fisiune: ${fr("200", "236")}&nbsp;MeV ≈ 0,85&nbsp;MeV`, `${fr("3,52", "0,85")} ≈ 4,1`], r: "≈ 3,5&nbsp;MeV; ≈ 0,85&nbsp;MeV; de circa 4 ori" } },
    { id: "p5", nivel: 2, text: `La o reacție deuteriu–tritiu se eliberează ${s("2,8", -12, "J")}. Câte reacții trebuie să aibă loc pentru a elibera 1&nbsp;J?`,
      cer: [{ l: "<i>N</i>", u: p10(11), v: 3.57, tol: 0.01 }], indiciu: "Împarte energia totală la energia unei reacții.",
      rez: { seDa: [`<i>E</i><sub>1</sub> = ${s("2,8", -12, "J")}`, "<i>E</i> = 1&nbsp;J"], si: ["datele sunt în SI"], pasi: [`<i>N</i> = ${fr("<i>E</i>", "<i>E</i><sub>1</sub>")} = ${fr("1", `2,8${p10(-12)}`)} ≈ ${s("3,57", 11, "")}`], r: `≈ ${s("3,6", 11, "")} reacții` } },
    { id: "p6", nivel: 3, text: `În reactorul de fuziune neutronii sunt folosiți pentru a obține tritiul din litiu: ${nu(6, 3, "Li")} + ${NEU} → ${ALFA} + X. Determină X: numărul de sarcină, numărul de masă și numărul de neutroni.`,
      cer: [{ l: q("Z"), u: "", v: 1 }, { l: q("A"), u: "", v: 3 }, { l: q("Nn"), u: "", v: 2 }], indiciu: "Aplică legile de conservare, apoi N = A − Z.",
      rez: { seDa: ["reacția cu litiu"], si: ["mărimi fără unitate de măsură"], pasi: ["6 + 1 = 4 + A &nbsp;⇒&nbsp; A = 3", "3 + 0 = 2 + Z &nbsp;⇒&nbsp; Z = 1", `${q("Nn")} = 3 − 1 = 2`], r: `X este tritiul ${nu(3, 1, "H")}` } }
  ]
};

/* ===================== 3.10 ===================== */
T["3-10"] = {
  intro: "Radiațiile nucleare nu se văd, nu se aud și nu se simt, dar pot vătăma organismul. Totuși ele sunt folosite pentru a trata boli și a obține soiuri noi de plante. Afli cum acționează radiațiile asupra organismelor vii, cum se măsoară doza de radiație și ce trebuie să faci pentru a te proteja.",
  invata: [
    { t: "p", h: "Pe Pământ există mereu un <b>fond radioactiv natural</b>: radiația cosmică, substanțele radioactive din sol, din materialele de construcție, din aer și chiar din corpul nostru. Organismele vii s-au adaptat la acest fond. Pericolul apare atunci când radiația este mult mai puternică decât fondul natural." },
    { t: "fig", id: "foto-fond", foto: "img/t310-fond.webp", alt: "O casă de piatră într-o vale cu munți de granit, sub un cer plin de stele", cap: "Sursele fondului radioactiv natural (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 17.2, t: "Radiația cosmică", d: "Vine din spațiu și de la Soare. Atmosfera ne apără, de aceea la munte și în avion doza este mai mare decât la nivelul mării.", k: ["cer"] },
        { x: 64.0, y: 50.3, t: "Rocile", d: "Granitul conține urme de uraniu, toriu și potasiu-40, elemente radioactive.", k: ["mun"] },
        { x: 24.6, y: 70.1, t: "Casa", d: "Piatra, cărămida și betonul conțin și ele puține substanțe radioactive.", k: ["casa"] },
        { x: 53.6, y: 83.3, t: "Solul", d: "Din el iese radonul, un gaz radioactiv fără miros. Se adună în subsoluri și în camere închise, de aceea aerisirea este importantă.", k: ["sol"] }
      ] },
    { t: "def", titlu: "Acțiunea radiațiilor asupra organismului", h: "<p>Radiațiile nucleare sunt <b>ionizante</b>: ele scot electroni din atomi și rup moleculele din celulele vii. Celulele vătămate pot muri sau se pot divide greșit.</p><p>Cele mai sensibile sunt celulele care se divid des: măduva osoasă, sângele, pielea, mucoasele. Dozele mari provoacă <b>boala de iradiere</b>, iar dozele mai mici, primite timp îndelungat, pot provoca boli grave după mulți ani.</p>" },
    { t: "fbox", titlu: "dozei de radiație absorbite", f: `${q("D")} = ${fr(q("Eab"), q("m"))}`, q: ["D", "Eab", "m"],
      forme: { Eab: `${q("Eab")} = ${q("D")} · ${q("m")}`, m: `${q("m")} = ${fr(q("Eab"), q("D"))}` },
      nota: `Unitatea în SI este grayul: 1&nbsp;Gy = 1&nbsp;J/kg. Se folosește și unitatea veche röntgen: 1&nbsp;R ≈ 0,01&nbsp;Gy.` },
    { t: "ist", img: "img/savant-gray.webp", sursa: "Fotografie", titlu: "Louis Harold Gray (1905–1965)", h: "Fizician englez. A studiat cum acționează radiațiile asupra celulelor vii și a legat efectul lor de energia absorbită de fiecare kilogram de țesut. În cinstea lui unitatea dozei absorbite se numește <b>gray</b>." },
    { t: "fbox", titlu: "dozei biologice efective", f: `${q("Ab")} = ${q("kf")} · ${q("D")}`, q: ["Ab", "kf", "D"],
      forme: { D: `${q("D")} = ${fr(q("Ab"), q("kf"))}` },
      nota: `Unitatea în SI este sievertul (Sv). Factorul de calitate ${q("kf")} este 1 pentru razele γ și X și ajunge la 20 pentru particulele α.` },
    { t: "ist", img: "img/savant-sievert.webp", sursa: "Fotografie", titlu: "Rolf Sievert (1896–1966)", h: "Fizician suedez. A construit aparate cu care se putea măsura exact doza primită de bolnavi și de medici și a contribuit la primele reguli de protecție împotriva radiațiilor. Unitatea dozei biologice efective, <b>sievertul</b>, îi poartă numele." },
    { t: "ret", titlu: "Doze de comparație", h: "<p>Fondul radioactiv natural: circa <b>0,002&nbsp;Gy pe an</b>; împreună cu sursele create de om, până la 0,0035&nbsp;Gy pe an.</p><p>Doza anuală admisibilă pentru persoanele care lucrează cu surse de radiații: <b>0,05&nbsp;Gy</b>.</p><p>Doza biologică efectivă admisibilă pentru populație: <b>5&nbsp;mSv pe an</b>.</p><p>O doză de câțiva gray primită într-un timp scurt este mortală.</p>" },
    { t: "p", h: "Doza biologică efectivă se măsoară în <b>sievert</b> (Sv). Dozele obișnuite sunt mici, de aceea se folosește milisievertul: 1&nbsp;mSv = 0,001&nbsp;Sv." },
    { t: "fig", id: "foto-dozimetru", foto: "img/t310-dozimetru.webp", alt: "O mână cu mănușă ține un dozimetru galben lângă o clădire părăsită", cap: "Un dozimetru: aparatul care măsoară radiația (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43.5, y: 19.8, t: "Detectorul", d: "În el radiația ionizează atomii, iar aparatul numără impulsurile electrice apărute.", k: ["det"] },
        { x: 49.3, y: 42.1, t: "Ecranul", d: "Arată debitul dozei, adică doza primită într-o oră, de obicei în microsieverți pe oră.", k: ["ecr"] },
        { x: 65.5, y: 68.8, t: "Mănușa", d: "Oprește particulele α și nu lasă praful radioactiv să ajungă pe piele. Razele γ trec prin ea.", k: ["man"] },
        { x: 75.1, y: 22.5, t: "Zona contaminată", d: "După un accident substanțele radioactive rămân mult timp în sol. Cesiul-137 are timpul de înjumătățire de 30 de ani.", k: ["zona"] }
      ] },
    { t: "fig", id: "foto-protectie", foto: "img/t29-fond.webp", alt: "O sursă trimite radiații α, β și γ: hârtia oprește α, aluminiul oprește β, plumbul slăbește γ", cap: "Puterea de pătrundere a radiațiilor α, β și γ (schemă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 5.6, y: 19.8, t: "Sursa radioactivă", d: "Emite radiații α, β și γ.", k: ["sursa"] },
        { x: 35.0, y: 6.6, t: "Foaia de hârtie", d: "Oprește particulele α. Și pielea omului le oprește, dar substanțele care emit α sunt foarte periculoase dacă ajung în interiorul corpului, cu aerul sau cu hrana.", k: ["hartie"] },
        { x: 54.3, y: 6.6, t: "Placa de aluminiu", d: "Câțiva milimetri de aluminiu opresc radiația β.", k: ["al"] },
        { x: 77.4, y: 6.6, t: "Stratul de plumb", d: "Doar un strat gros de plumb sau de beton slăbește puternic radiația γ.", k: ["pb"] }
      ] },
    { t: "fig", id: "foto-celula", foto: "img/t310-celula.webp", alt: "Printr-un geam gros se văd două brațe mecanice care țin un container metalic; mânerele lor sunt în afara camerei", cap: "O cameră pentru lucrul cu substanțe foarte radioactive (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43.9, y: 33.1, t: "Geamul", d: "Are zeci de centimetri grosime și conține plumb, care slăbește razele γ.", k: ["geam"] },
        { x: 51.3, y: 70.8, t: "Containerul", d: "Aici se păstrează substanța radioactivă. Pereții lui groși opresc cea mai mare parte a radiației.", k: ["cont"] },
        { x: 13.1, y: 51.6, t: "Mânerele", d: "Omul stă afară, în spatele peretelui, și mișcă de aici brațele mecanice.", k: ["man"] },
        { x: 54.3, y: 33.1, t: "Brațele mecanice", d: "Repetă mișcările mâinilor. Astfel omul se află departe de sursă și în spatele unui ecran.", k: ["brat"] }
      ] },
    { t: "sim", nume: "doza" },
    { t: "def", titlu: "Regulile de protecție", h: "<p>1. Cea mai bună protecție este să <b>părăsești rapid zona contaminată</b> sau să te îndepărtezi cât mai mult de sursă: radiația slăbește odată cu distanța.</p><p>2. Dacă nu poți pleca, adăpostește-te într-o clădire cu pereți groși, de preferat în subsol, și închide ușile și ferestrele. O casă de lemn micșorează doza de 4–10 ori, una de piatră de 10–50 de ori, iar un subsol de 5–100 de ori.</p><p>3. Pe drum folosește orice acoperământ și protejează căile respiratorii cu o batistă sau o cârpă umedă.</p><p>4. Urmează indicațiile autorităților și folosește doar apa și hrana verificate.</p><p>Doza se măsoară cu instrumente speciale, numite <b>dozimetre</b>.</p>" },
    { t: "fig", id: "foto-adapost", foto: "img/t310-adapost.webp", alt: "O casă de cărămidă cu două etaje, secționată; dedesubt, un subsol cu pereți groși din beton, ușă metalică și rafturi", cap: "Unde te adăpostești: casa văzută în secțiune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 17.2, t: "Etajul și podul", d: "Sunt locurile cel mai puțin sigure: praful radioactiv se depune pe acoperiș.", k: ["et"] },
        { x: 14.9, y: 33.1, t: "Pereții de cărămidă", d: "Micșorează doza de zeci de ori. Stai cât mai departe de ferestre și de pereții exteriori.", k: ["zid"] },
        { x: 34.8, y: 74.1, t: "Subsolul", d: "Este cel mai sigur loc: îl apără betonul și pământul din jur. Ușa se închide etanș.", k: ["sub"] },
        { x: 43.9, y: 66.1, t: "Rezervele", d: "Apa și hrana trebuie să fie în vase închise, ca să nu ajungă pe ele praf radioactiv.", k: ["apa"] },
        { x: 72.5, y: 66.1, t: "Ventilația", d: "Aerul de afară trebuie filtrat. Fără filtru, ventilația se oprește.", k: ["aer"] }
      ] },
    { t: "stop", q: "Ești pe stradă și se anunță un accident cu eliberare de substanțe radioactive. Care este cea mai bună acțiune?",
      opt: ["Să privesc de pe un loc deschis ce se întâmplă", "Să mă îndepărtez rapid de zonă sau să intru într-o clădire cu pereți groși și să închid ferestrele", "Să beau apă din fântâna din apropiere", "Să rămân pe loc, pentru că radiația nu se simte"], c: 1,
      ex: "Distanța și pereții groși micșorează doza. Apa și hrana neverificate pot conține substanțe radioactive.",
      indiciu: "Gândește-te ce micșorează doza: distanța și ecranarea." },
    { t: "exemplu", enunt: "Un om cu masa de 60&nbsp;kg a absorbit energia radiației γ de 0,6&nbsp;J. Determină doza absorbită și doza biologică efectivă.",
      seDa: [`${q("m")} = 60&nbsp;kg`, `${q("Eab")} = 0,6&nbsp;J`, `${q("kf")} = 1 (radiația γ)`], si: ["datele sunt în SI"],
      pasi: [`${q("D")} = ${fr(q("Eab"), q("m"))} = ${fr("0,6&nbsp;J", "60&nbsp;kg")} = 0,01&nbsp;Gy`, `${q("Ab")} = ${q("kf")}${q("D")} = 1 × 0,01 = 0,01&nbsp;Sv = 10&nbsp;mSv`], r: `${q("D")} = 0,01&nbsp;Gy; ${q("Ab")} = 10&nbsp;mSv` },
    { t: "ext", titlu: "Radiațiile în folosul omului", h: "Iradierea semințelor cu doze mici a dat soiuri noi de plante. În medicină, izotopul cobalt-60 este folosit pentru tratarea tumorilor, iodul-131 pentru tratarea glandei tiroide, iar fosforul-32 pentru diagnosticare. Radiațiile sterilizează instrumentele medicale și unele alimente." },
    { t: "fig", id: "foto-seminte", foto: "img/t310-seminte.webp", alt: "Două vase de sticlă cu grâu verde: în stânga plante înalte, în dreapta plante mai scunde; alături, semințe", cap: "Soi obișnuit și soi nou, obținut prin iradiere (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.7, y: 41.0, t: "Soiul obișnuit", d: "Are tulpina înaltă, pe care vântul și ploaia o culcă ușor la pământ.", k: ["v"] },
        { x: 70.7, y: 48.9, t: "Soiul nou", d: "Are tulpina scurtă și rezistă mai bine la vânt. În lume există peste 3300 de soiuri de plante obținute prin mutații, cele mai multe prin iradiere.", k: ["n"] },
        { x: 81.5, y: 83.3, t: "Semințele", d: "Radiația produce schimbări în ereditatea lor. Oamenii de știință aleg timp de mai mulți ani plantele cu însușiri folositoare. Plantele nu devin radioactive.", k: ["s"] }
      ] },
    { t: "fig", id: "foto-medicina", foto: "img/t310-medicina.webp", alt: "O masă pentru pacient și un aparat mare rotund cu două detectoare, ecrane și un geam spre camera de comandă", cap: "Cabinet de medicină nucleară cu o gama-cameră (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.0, y: 66.1, t: "Masa", d: "Pacientul primește o cantitate foarte mică de substanță radioactivă, de obicei tehnețiu-99m, care se înjumătățește în 6 ore.", k: ["masa"] },
        { x: 55.8, y: 38.4, t: "Detectoarele", d: "Nu emit radiații. Ele înregistrează razele γ care ies din corpul pacientului.", k: ["det"] },
        { x: 23.4, y: 43.7, t: "Ecranul", d: "Arată unde s-a adunat substanța. Așa se văd glanda tiroidă, inima sau oasele bolnave.", k: ["ecr"] },
        { x: 7.4, y: 42.3, t: "Camera de comandă", d: "Personalul stă aici, departe de sursă și în spatele unui ecran, pentru că face multe examinări pe zi.", k: ["cam"] }
      ] },
    { t: "marimi", lista: ["D", "Eab", "m", "Ab", "kf"] },
    { t: "concepte", lista: ["fond radioactiv natural", "radiații ionizante", "doza de radiație absorbită", "gray", "doza biologică efectivă", "sievert", "dozimetru", "reguli de protecție"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce arată doza de radiație absorbită?", opt: ["Energia radiației absorbite de 1&nbsp;kg din corp", "Viteza radiației", "Numărul de nuclee radioactive", "Distanța până la sursă"], c: 0, ex: "D = E/m." },
    { id: "q2", tip: "unic", text: "În ce unitate se măsoară doza absorbită în SI?", opt: ["Sievert", "Gray", "Röntgen", "Becquerel"], c: 1, ex: "1&nbsp;Gy = 1&nbsp;J/kg." },
    { id: "q3", tip: "comp", text: "Doza biologică efectivă admisibilă pentru populație este de ___ mSv pe an.", num: true, c: [5], ex: "5&nbsp;mSv pe an." },
    { id: "q4", tip: "af", text: "Particulele α au factorul de calitate mai mare decât razele γ.", c: true, ex: "Adevărat: k = 20 pentru α și k = 1 pentru γ." },
    { id: "q5", tip: "mult", text: "Bifează acțiunile corecte în cazul unei contaminări radioactive.", opt: ["Să părăsesc rapid zona", "Să mă adăpostesc în subsol", "Să protejez căile respiratorii cu o cârpă umedă", "Să mănânc fructe din livada din apropiere"], c: [0, 1, 2], ex: "Hrana neverificată poate conține substanțe radioactive." },
    { id: "q6", tip: "unic", text: "Ce instrument măsoară doza de radiație?", opt: ["Termometrul", "Dozimetrul", "Ampermetrul", "Barometrul"], c: 1, ex: "Dozimetrul." },
    { id: "q7", tip: "af", text: "Fondul radioactiv natural nu există: toate radiațiile sunt create de om.", c: false, ex: "Fals. Radiația cosmică și substanțele radioactive din sol formează fondul natural." },
    { id: "q8", tip: "unic", text: "Care celule sunt cele mai sensibile la radiații?", opt: ["Celulele care se divid des, de exemplu din măduva osoasă", "Celulele oaselor", "Celulele unghiilor", "Toate la fel"], c: 0, ex: "Celulele care se divid des sunt vătămate cel mai ușor." },
    { id: "q9", tip: "unic", text: "Ce adăpost micșorează cel mai mult doza de radiație?", opt: ["Un cort", "O casă de lemn", "Un subsol cu pereți groși", "Un automobil"], c: 2, ex: "Subsolul poate micșora doza de până la 100 de ori." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un om cu masa de 70&nbsp;kg a absorbit într-un an energia radiațiilor de 0,14&nbsp;J. Determină doza absorbită.",
      cer: [{ l: q("D"), u: "Gy", v: 0.002 }], indiciu: "D = E/m.",
      rez: { seDa: [`${q("m")} = 70&nbsp;kg`, `${q("Eab")} = 0,14&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${q("D")} = ${fr("0,14&nbsp;J", "70&nbsp;kg")} = 0,002&nbsp;Gy`, "Este exact doza anuală a fondului natural."], r: `${q("D")} = 0,002&nbsp;Gy` } },
    { id: "p2", nivel: 1, text: "Ce energie absoarbe un corp cu masa de 50&nbsp;kg, dacă primește doza de 0,05&nbsp;Gy?",
      cer: [{ l: q("Eab"), u: "J", v: 2.5 }], indiciu: "E = D · m.",
      rez: { seDa: [`${q("m")} = 50&nbsp;kg`, `${q("D")} = 0,05&nbsp;Gy`], si: ["datele sunt în SI"], pasi: [`${q("Eab")} = ${q("D")}${q("m")} = 0,05&nbsp;Gy × 50&nbsp;kg = 2,5&nbsp;J`], r: `${q("Eab")} = 2,5&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Un om a primit doza absorbită de 0,0005&nbsp;Gy de radiație α (k = 20). Determină doza biologică efectivă în milisievert și compar-o cu doza anuală admisibilă de 5&nbsp;mSv.",
      cer: [{ l: q("Ab"), u: "mSv", v: 10 }], indiciu: "A = kD; 1&nbsp;Sv = 1000&nbsp;mSv.",
      rez: { seDa: [`${q("D")} = 0,0005&nbsp;Gy`, `${q("kf")} = 20`], si: ["datele sunt în SI"], pasi: [`${q("Ab")} = ${q("kf")}${q("D")} = 20 × 0,0005&nbsp;Sv = 0,01&nbsp;Sv = 10&nbsp;mSv`, "10&nbsp;mSv este de 2 ori mai mult decât doza anuală admisibilă."], r: `${q("Ab")} = 10&nbsp;mSv, de 2 ori peste limită` } },
    { id: "p4", nivel: 2, text: "Afară dozimetrul arată 0,5&nbsp;mGy pe oră. Ce doză ar primi într-o oră un om adăpostit într-o casă de piatră care micșorează doza de 20 de ori? Dar în 10 ore?",
      cer: [{ l: "într-o oră", u: "mGy", v: 0.025 }, { l: "în 10 ore", u: "mGy", v: 0.25 }], indiciu: "Împarte doza la factorul de protecție.",
      rez: { seDa: ["0,5&nbsp;mGy pe oră afară", "factorul de protecție 20"], si: ["se pot folosi miligray (mGy)"], pasi: [`într-o oră: ${fr("0,5", "20")}&nbsp;mGy = 0,025&nbsp;mGy`, "în 10 ore: 10 × 0,025&nbsp;mGy = 0,25&nbsp;mGy"], r: "0,025&nbsp;mGy; 0,25&nbsp;mGy" } },
    { id: "p5", nivel: 2, text: "Câte radiografii, fiecare cu doza de 0,1&nbsp;mSv, s-ar putea face într-un an fără a depăși doza admisibilă de 5&nbsp;mSv?",
      cer: [{ l: "numărul de radiografii", u: "", v: 50 }], indiciu: "Împarte doza admisibilă la doza unei radiografii.",
      rez: { seDa: ["0,1&nbsp;mSv o radiografie", "5&nbsp;mSv pe an"], si: ["se pot folosi milisievert"], pasi: [`${fr("5", "0,1")} = 50`], r: "50 de radiografii (în practică se fac doar cele necesare)" } },
    { id: "p6", nivel: 3, text: "La distanța de 2&nbsp;m de o sursă mică de radiație γ dozimetrul arată 8&nbsp;mGy pe oră. Doza scade invers proporțional cu pătratul distanței. Ce arată dozimetrul la 10&nbsp;m? La ce distanță doza ar fi de 100 de ori mai mică decât la 2&nbsp;m?",
      cer: [{ l: "la 10&nbsp;m", u: "mGy", v: 0.32 }, { l: q("r"), u: "m", v: 20 }], indiciu: "Distanța crește de 5 ori: doza scade de 25 de ori.",
      rez: { seDa: [`${q("r")}<sub>1</sub> = 2&nbsp;m`, "8&nbsp;mGy pe oră", `${q("r")}<sub>2</sub> = 10&nbsp;m`], si: ["se pot folosi miligray (mGy)"], pasi: [`${fr(`${q("r")}<sub>2</sub>`, `${q("r")}<sub>1</sub>`)} = 5, doza scade de 5<sup>2</sup> = 25 de ori: ${fr("8", "25")}&nbsp;mGy = 0,32&nbsp;mGy pe oră`, "Doza de 100 de ori mai mică cere distanța de √100 = 10 ori mai mare: 2&nbsp;m × 10 = 20&nbsp;m."], r: "0,32&nbsp;mGy pe oră; la 20&nbsp;m" } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Rezumatul capitolului III",
  cartonase: [
    ["Unda electromagnetică", "Câmpul electromagnetic care se propagă în spațiu. Vectorii E și B sunt perpendiculari între ei și pe direcția de propagare: unda este transversală."],
    ["Mărimile undei", `${q("lam")} = ${q("ups")}${q("Tu")} = ${fr(q("ups"), q("nu"))}; ${q("nu")} = ${fr("1", q("Tu"))}. În vid ${q("ups")} = ${q("c")} = ${C}.`],
    ["Experimentul lui Hertz", "Vibratorul emite unde electromagnetice, rezonatorul le recepționează (1886–1888)."],
    ["Viteza luminii", "Roemer (1676, metoda astronomică), Fizeau și Michelson (metode de laborator). c ≈ 300&nbsp;000&nbsp;km/s."],
    ["Scara undelor", "Unde radio, microunde, infraroșu, lumină vizibilă (0,38–0,76&nbsp;μm), ultraviolete, raze X, raze γ: lungimea de undă scade, frecvența și puterea de pătrundere cresc."],
    ["Undele radio", "λ > 100&nbsp;m ocolesc Pământul; 10–100&nbsp;m se reflectă de ionosferă; λ < 10&nbsp;m trec în spațiul cosmic."],
    ["Modelul planetar", "Rutherford (1911): nucleu mic și greu, pozitiv, în centrul atomului, iar în jurul lui electronii. Raza nucleului ≈ 10<sup>−14</sup>&nbsp;m, a atomului ≈ 10<sup>−10</sup>&nbsp;m."],
    ["Nucleul", `Protoni (Z) și neutroni (N): ${q("A")} = ${q("Z")} + ${q("Nn")}. Notarea: ${nu("A", "Z", "X")}. Izotopii au același Z și N diferit.`],
    ["Forțele nucleare", "Forțe de atracție între nucleoni, de circa 100 de ori mai mari decât cele electrostatice, cu rază mică de acțiune."],
    ["Radioactivitatea", "Transformarea spontană a nucleelor, cu emisia radiațiilor α (nuclee de heliu), β (electroni) și γ (undă electromagnetică)."],
    ["Regulile deplasării", "α: Z scade cu 2, A scade cu 4. β: Z crește cu 1, A nu se schimbă. Se conservă suma numerelor de masă și de sarcină."],
    ["Fisiunea", `Nucleul ${nu(235, 92, "U")} se rupe sub acțiunea neutronilor lenți în două fragmente și 2–3 neutroni. Reacția în lanț controlată are loc în reactor.`],
    ["Fuziunea", "Unirea nucleelor ușoare la zeci de milioane de grade. Energia pe nucleon este de circa 4 ori mai mare decât la fisiune. Din ea provine energia Soarelui."],
    ["Doza de radiație", `${q("D")} = ${fr(q("Eab"), q("m"))} (Gy); ${q("Ab")} = ${q("kf")}${q("D")} (Sv). Doza admisibilă pentru populație: 5&nbsp;mSv pe an. Protecția: distanța, pereții groși, timpul scurt.`]
  ],
  formule: [
    ["Viteza undei", `${q("ups")} = ${q("lam")}${q("nu")} = ${fr(q("lam"), q("Tu"))}`, "m/s"],
    ["Lungimea undei electromagnetice", `${q("lam")} = ${fr(q("c"), q("nu"))}`, "m"],
    ["Frecvența și perioada", `${q("nu")} = ${fr("1", q("Tu"))}`, "Hz"],
    ["Timpul de propagare", `${q("t")} = ${fr(q("r"), q("c"))}`, "s"],
    ["Sarcina nucleului", `${q("Q")} = ${q("Z")}${q("e")}`, "C"],
    ["Numărul de neutroni", `${q("Nn")} = ${q("A")} − ${q("Z")}`, "–"],
    ["Doza absorbită", `${q("D")} = ${fr(q("Eab"), q("m"))}`, "Gy"],
    ["Doza biologică efectivă", `${q("Ab")} = ${q("kf")}${q("D")}`, "Sv"]
  ],
  obiective: [
    "Pot explica cum apare și cum se propagă o undă electromagnetică.",
    "Pot calcula lungimea de undă, frecvența și perioada unei unde electromagnetice.",
    "Pot descrie metodele de măsurare a vitezei luminii și pot calcula timpul de propagare a semnalelor.",
    "Pot ordona domeniile scării undelor electromagnetice și pot da exemple de aplicații.",
    "Pot explica de ce undele radio de lungimi diferite se propagă diferit în jurul Pământului.",
    "Pot descrie experimentul lui Rutherford și modelul planetar al atomului.",
    "Pot determina numărul de protoni, de neutroni și de electroni după notarea nucleului.",
    "Pot aplica regulile deplasării pentru dezintegrările α și β.",
    "Pot explica fisiunea, reacția în lanț și funcționarea centralei nucleare.",
    "Pot explica reacțiile termonucleare și sursa energiei Soarelui.",
    "Pot calcula doza absorbită și doza biologică efectivă și cunosc regulile de protecție."
  ],
  exemple: [
    { niv: "usor", text: "Un post de radio emite pe lungimea de undă de 200&nbsp;m. Determină frecvența și perioada oscilațiilor din undă.",
      rez: { seDa: [`${q("lam")} = 200&nbsp;m`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, "200")}&nbsp;Hz = ${s("1,5", 6, "Hz")} = 1,5&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `1,5${p10(6)}`)}&nbsp;s ≈ ${s("6,67", -7, "s")}`], r: `${q("nu")} = 1,5&nbsp;MHz; ${q("Tu")} ≈ ${s("6,67", -7, "s")}` } },
    { niv: "usor", text: `Câți protoni, neutroni și nucleoni are nucleul ${nu(210, 84, "Po")}?`,
      rez: { seDa: [`${q("A")} = 210`, `${q("Z")} = 84`], si: ["mărimi fără unitate de măsură"], pasi: ["nucleoni: A = 210", "protoni: Z = 84", `neutroni: ${q("Nn")} = 210 − 84 = 126`], r: "210 nucleoni, 84 de protoni, 126 de neutroni" } },
    { niv: "mediu", text: `Nucleul ${nu(210, 81, "Tl")} suferă trei dezintegrări β și o dezintegrare α. Ce nucleu se obține? (Z = 82 este plumbul.)`,
      rez: { seDa: [`${nu(210, 81, "Tl")}`, "3 dezintegrări β, 1 dezintegrare α"], si: ["mărimi fără unitate de măsură"], pasi: ["după trei β: Z = 81 + 3 = 84, A = 210", "după α: Z = 84 − 2 = 82, A = 210 − 4 = 206"], r: `plumbul ${nu(206, 82, "Pb")}` } },
    { niv: "mediu", text: "Un om cu masa de 80&nbsp;kg a absorbit energia de 0,16&nbsp;J din radiația β (k = 1). Determină doza absorbită și doza biologică efectivă în milisievert.",
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("Eab")} = 0,16&nbsp;J`, `${q("kf")} = 1`], si: ["datele sunt în SI"], pasi: [`${q("D")} = ${fr("0,16", "80")}&nbsp;Gy = 0,002&nbsp;Gy`, `${q("Ab")} = 1 × 0,002&nbsp;Sv = 2&nbsp;mSv`], r: `${q("D")} = 0,002&nbsp;Gy; ${q("Ab")} = 2&nbsp;mSv` } },
    { niv: "avansat", text: "Undele radio folosite pentru comunicațiile cosmice au lungimi de undă de la 1&nbsp;cm la 10&nbsp;m. Determină intervalul lor de frecvențe și de perioade.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 1&nbsp;cm`, `${q("lam")}<sub>2</sub> = 10&nbsp;m`], si: [`${q("lam")}<sub>1</sub> = 0,01&nbsp;m`], pasi: [`${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, "0,01")}&nbsp;Hz = ${s("3", 10, "Hz")}; ${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, "10")}&nbsp;Hz = ${s("3", 7, "Hz")}`, `${q("Tu")}<sub>min</sub> = ${fr("1", `3${p10(10)}`)}&nbsp;s ≈ ${s("3,3", -11, "s")}; ${q("Tu")}<sub>max</sub> = ${fr("1", `3${p10(7)}`)}&nbsp;s ≈ ${s("3,3", -8, "s")}`], r: `de la 30&nbsp;MHz până la 30&nbsp;GHz; perioade de la ${s("3,3", -11, "s")} până la ${s("3,3", -8, "s")}` } },
    { niv: "avansat", text: `Uraniul ${nu(238, 92, "U")} se transformă, printr-un șir de dezintegrări, în plumbul ${nu(206, 82, "Pb")}. Câte dezintegrări α și câte β au avut loc?`,
      rez: { seDa: [`${nu(238, 92, "U")} → ${nu(206, 82, "Pb")}`], si: ["mărimi fără unitate de măsură"], pasi: ["A scade cu 238 − 206 = 32: 32 : 4 = 8 dezintegrări α", "După 8 α: Z = 92 − 16 = 76", "Ca să ajungă la Z = 82: 82 − 76 = 6 dezintegrări β"], r: "8 dezintegrări α și 6 dezintegrări β" } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c3-evaluare"] = {
  tip: "evaluare", cap: "c3", titlu: "Evaluare sumativă · Capitolul III", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Câmpul electromagnetic care se propagă în spațiu se numește ___ electromagnetică.", c: ["undă", "unda"] },
        { text: "Radiația cu lungimea de undă mai mică decât a luminii violete se numește radiație ___ .", c: ["ultravioletă", "ultravioleta", "UV"] },
        { text: "Nucleul de uraniu-235 fisionează eficient sub acțiunea neutronilor ___ .", c: ["lenți", "lenti"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Lungimea de undă ${q("lam")}`, `Doza de radiație absorbită ${q("D")}`, `Frecvența ${q("nu")}`, `Doza biologică efectivă ${q("Ab")}`], dr: ["Hz", "Sv", "m", "Gy"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Undele electromagnetice sunt unde transversale.", c: true },
        { text: "La dezintegrarea β numărul de masă al nucleului crește cu două unități.", c: false },
        { text: "Energia eliberată ce revine unui nucleon este mai mare la fuziune decât la fisiunea uraniului.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: `Determină numărul de nucleoni, numărul de protoni și numărul de neutroni din nucleul ${nu(210, 84, "Po")}.`,
      cer: [{ l: q("A"), u: "", v: 210, p: 1 }, { l: q("Z"), u: "", v: 84, p: 1 }, { l: q("Nn"), u: "", v: 126, p: 1 }],
      rez: { seDa: [`${nu(210, 84, "Po")}`], si: ["mărimi fără unitate de măsură"], pasi: ["nucleoni: A = 210; protoni: Z = 84", `${q("Nn")} = ${q("A")} − ${q("Z")} = 210 − 84 = 126`], r: "210 nucleoni, 84 de protoni, 126 de neutroni" } },
    { id: "e5", pct: 4, tip: "prob", text: `Nucleul de taliu ${nu(210, 81, "Tl")} suferă trei dezintegrări β succesive și o dezintegrare α. Determină numărul de ordine și numărul de masă al nucleului obținut.`,
      cer: [{ l: q("Z"), u: "", v: 82, p: 2 }, { l: q("A"), u: "", v: 206, p: 2 }],
      rez: { seDa: [`${nu(210, 81, "Tl")}`, "3 dezintegrări β, 1 dezintegrare α"], si: ["mărimi fără unitate de măsură"], pasi: ["după trei β: Z = 81 + 3 = 84, A = 210", "după α: Z = 84 − 2 = 82, A = 210 − 4 = 206"], r: `plumbul ${nu(206, 82, "Pb")}` } },
    { id: "e6", pct: 4, tip: "prob", text: "O stație de emisie funcționează pe lungimea de undă de 200&nbsp;m. Determină frecvența și perioada oscilațiilor din undă.",
      cer: [{ l: q("nu"), u: "MHz", v: 1.5, p: 2 }, { l: q("Tu"), u: U(-7, "s"), v: 6.67, p: 2, tol: 0.01 }],
      rez: { seDa: [`${q("lam")} = 200&nbsp;m`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, "200")}&nbsp;Hz = ${s("1,5", 6, "Hz")} = 1,5&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `1,5${p10(6)}`)}&nbsp;s ≈ ${s("6,67", -7, "s")}`], r: `${q("nu")} = 1,5&nbsp;MHz; ${q("Tu")} ≈ ${s("6,67", -7, "s")}` } },
    { id: "e7", pct: 4, tip: "prob", text: "Un om cu masa de 60&nbsp;kg a absorbit energia de 0,03&nbsp;J din radiația α (k = 20). Determină doza absorbită și doza biologică efectivă în milisievert.",
      cer: [{ l: q("D"), u: U(-4, "Gy"), v: 5, p: 2 }, { l: q("Ab"), u: "mSv", v: 10, p: 2 }],
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `${q("Eab")} = 0,03&nbsp;J`, `${q("kf")} = 20`], si: ["datele sunt în SI"], pasi: [`${q("D")} = ${fr(q("Eab"), q("m"))} = ${fr("0,03&nbsp;J", "60&nbsp;kg")} = ${s("5", -4, "Gy")}`, `${q("Ab")} = ${q("kf")}${q("D")} = 20 × 5${p10(-4)}&nbsp;Sv = 0,01&nbsp;Sv = 10&nbsp;mSv`], r: `${q("D")} = ${s("5", -4, "Gy")}; ${q("Ab")} = 10&nbsp;mSv` } }
  ]
};

/* Numerele de protoni, neutroni, nucleoni, oscilații și dezintegrări se cer exact (fără toleranța de 2%) */
const exact = (c) => { if (c.u === "" && Number.isInteger(c.v) && c.tol == null) c.tol = 1e-6; };
Object.keys(T).filter((k) => k.startsWith("3-")).forEach((k) => (T[k].probleme || []).forEach((p) => p.cer.forEach(exact)));
P["c3-evaluare"].itemi.forEach((it) => (it.cer || []).forEach(exact));
})();
