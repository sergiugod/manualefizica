/* Capitolul I. Oscilații și unde mecanice
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Tipuri de blocuri: p, def, ret, ist, exp, ext, formula, sim, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot.
   Problemele: cer = cerințe numerice { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, F = window.F, IX = window.IX, q = IX.q, fr = IX.fr;

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Leagănul din curte, pendulul unui ceas, coarda unei chitare: toate se mișcă „dus-întors” în jurul unei poziții. În această temă afli cum se numește o astfel de mișcare și prin ce mărimi fizice o descriem.",
  invata: [
    { t: "fig", id: "oscilatori", cap: "Oscilatori din jurul nostru. Fiecare se mișcă de o parte și de alta a unei poziții de echilibru.",
      indemn: "Apasă pe numere ca să vezi unde este poziția de echilibru a fiecărui oscilator.",
      pts: [
        { x: 17, y: 62, t: "Leagănul", d: "În repaus, leagănul atârnă vertical. Aceasta este poziția lui de echilibru; împins, el se mișcă de o parte și de alta a ei.", k: ["leagan"] },
        { x: 56, y: 76, t: "Pendulul ceasului", d: "Discul pendulului se leagănă stânga-dreapta față de verticală, la intervale egale de timp. Pe această regularitate se bazează măsurarea timpului.", k: ["ceas"] },
        { x: 84, y: 30, t: "Coarda chitarei", d: "Coarda întinsă este poziția de echilibru. Ciupită, ea vibrează foarte repede de o parte și de alta a ei și produce sunet.", k: ["coarda"] }
      ] },
    { t: "p", h: `Unele mișcări se repetă la intervale egale de timp: acele ceasornicului, rotația Pământului în jurul axei sale, bătăile inimii. Ele se numesc <b>mișcări periodice</b>. Dintre acestea ne interesează acum un tip special: mișcarea în care corpul se abate de la o <span class="gl" data-d="Poziția în care corpul poate rămâne în repaus; de exemplu, un pendul nemișcat atârnă vertical.">poziție de echilibru</span> și revine la ea, de o parte și de alta, iar și iar.` },
    { t: "stop", q: "Care dintre aceste mișcări este periodică, dar <b>nu</b> este oscilatorie?",
      opt: ["Mișcarea unui leagăn", "Rotația acelor unui ceasornic", "Vibrația unei corzi de chitară"], c: 1,
      ex: "Acele ceasornicului revin în aceeași poziție la intervale egale de timp, dar se rotesc mereu în același sens. Ele nu se mișcă de o parte și de alta a unei poziții de echilibru.",
      indiciu: "Caută mișcarea care se repetă, dar nu are loc „dus-întors”." },
    { t: "exp", titlu: "Experimentează acasă", h: "Leagă o piuliță (sau o cheie) de un fir cu lungimea de aproximativ 50&nbsp;cm și ține capătul firului nemișcat. Abate piulița într-o parte cu câțiva centimetri și las-o liberă. Observă: unde se oprește pentru o clipă? Unde se mișcă cel mai repede? Se repetă mișcarea?" },
    { t: "def", titlu: "Definiții", h: "<p><b>Oscilațiile mecanice</b> sunt mișcări care se repetă periodic și au loc de o parte și de alta a <b>poziției de echilibru</b>.</p><p>Corpul care oscilează se numește <b>oscilator</b>, iar mișcarea lui, <b>mișcare oscilatorie</b>.</p>" },
    { t: "p", h: `Cel mai simplu oscilator este <b>pendulul gravitațional</b>: un corp mic (o bilă) suspendat de un fir lung, ușor și <span class="gl" data-d="Firul nu se alungește când este întins, deci lungimea pendulului rămâne aceeași.">inextensibil</span>. Dacă în locul firului folosim un resort, obținem un <b>pendul elastic</b>.` },
    { t: "fig", id: "pendul", cap: "Pendulul gravitațional. Apasă pe numere ca să descoperi părțile lui și mărimile care descriu oscilația.",
      pts: [
        { x: 37, y: 8, t: "Punctul de suspensie", d: "Punctul fix de care este legat firul.", k: ["susp"] },
        { x: 54.5, y: 39, t: "Firul", d: `Lung, ușor și inextensibil. Distanța de la punctul de suspensie până la centrul bilei este lungimea pendulului ${q("l")}.`, k: ["fir"] },
        { x: 59, y: 69.5, t: "Bila", d: "Corpul care oscilează, adică oscilatorul.", k: ["bila"] },
        { x: 50, y: 50, t: "Poziția de echilibru O", d: "Firul este vertical. Aici bila are viteza cea mai mare.", k: ["echil"] },
        { x: 33.8, y: 65.8, t: "Pozițiile extreme", d: "Pozițiile cele mai îndepărtate de poziția de echilibru. Aici bila se oprește o clipă și se întoarce.", k: ["extr"] },
        { x: 52.5, y: 78, t: `Elongația ${q("x")}`, d: "Distanța de la poziția de echilibru până la bilă, în momentul ales. Se schimbă tot timpul.", k: ["elong"] },
        { x: 65, y: 81.5, t: `Amplitudinea ${q("A")}`, d: "Elongația cea mai mare: distanța de la poziția de echilibru până la o poziție extremă.", k: ["amp"] }
      ] },
    { t: "fig", id: "elastic", cap: "Pendulul elastic: corpul oscilează în sus și în jos, de o parte și de alta a poziției de echilibru.",
      pts: [
        { x: 50, y: 30, t: "Resortul", d: "Prin deformare, resortul trage corpul înapoi spre poziția de echilibru.", k: ["resort"] },
        { x: 59, y: 68, t: "Corpul", d: "Oscilatorul. În poziția de echilibru, forța de greutate a corpului este echilibrată de forța de elasticitate a resortului.", k: ["corp"] },
        { x: 30, y: 60, t: `Amplitudinea ${q("A")}`, d: "Corpul urcă și coboară cu aceeași distanță față de poziția de echilibru.", k: ["amp"] }
      ] },
    { t: "sim", nume: "pendul" },
    { t: "marimi", lista: ["x", "A", "T", "nu", "t", "N", "l"] },
    { t: "def", titlu: "Elongația și amplitudinea", h: `<p><b>Elongația</b> ${q("x")} este distanța de la poziția de echilibru până la oscilator, într-un moment dat.</p><p><b>Amplitudinea</b> ${q("A")} este <b>elongația maximă</b>. Ambele se măsoară în metri: [${q("A")}] = m.</p>` },
    { t: "fig", id: "oscilatie", cap: "O oscilație completă, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Bila pornește din poziția extremă 1. Aici se oprește pentru o clipă.", on: ["b1"], ascunde: ["d1", "d2", "d3", "d4"] },
        { t: `Coboară și trece prin poziția de echilibru O, unde se mișcă cel mai repede. A parcurs distanța ${q("A")}.`, on: ["d1", "b0"], ascunde: ["d2", "d3", "d4"] },
        { t: `Urcă până în poziția extremă 2. Până acum a parcurs 2${q("A")}.`, on: ["d2", "b2"], ascunde: ["d3", "d4"] },
        { t: `Se întoarce și trece din nou prin O, în sens opus. Drumul parcurs este 3${q("A")}.`, on: ["d3", "b0"], ascunde: ["d4"] },
        { t: `Revine în poziția 1 și mișcarea începe să se repete. Aceasta este <b>o oscilație completă</b>: durata ei este perioada ${q("T")}, iar drumul parcurs este 4${q("A")}.`, on: ["d4", "b1"] }
      ] },
    { t: "def", titlu: "Perioada", h: `<p><b>Perioada</b> ${q("T")} este <b>durata unei oscilații complete</b>. Se măsoară în secunde: [${q("T")}] = s.</p>` },
    { t: "fbox", titlu: "perioadei", f: `${q("T")} = ${fr(q("t"), q("N"))}`, q: ["T", "t", "N"],
      forme: { t: `${q("t")} = ${q("T")} · ${q("N")}`, N: `${q("N")} = ${fr(q("t"), q("T"))}` },
      nota: "Pentru o măsurare precisă, se măsoară durata mai multor oscilații complete și se împarte la numărul lor." },
    { t: "def", titlu: "Frecvența", h: `<p><b>Frecvența</b> ${q("nu")} (litera grecească „niu”) este <b>numărul de oscilații complete</b> efectuate într-o secundă.</p><p>Unitatea ei în SI este <b>hertzul</b> (Hz): 1&nbsp;Hz = 1&nbsp;s<sup>−1</sup>, adică o oscilație completă pe secundă.</p>` },
    { t: "fbox", titlu: "frecvenței", f: `${q("nu")} = ${fr(q("N"), q("t"))}`, q: ["nu", "N", "t"],
      forme: { N: `${q("N")} = ${q("nu")} · ${q("t")}`, t: `${q("t")} = ${fr(q("N"), q("nu"))}` } },
    { t: "fbox", titlu: "legătura dintre perioadă și frecvență", f: `${q("nu")} = ${fr("1", q("T"))}`, q: ["nu", "T"],
      forme: { T: `${q("T")} = ${fr("1", q("nu"))}` },
      nota: `Produsul lor este mereu egal cu 1: ${q("nu")} · ${q("T")} = 1.` },
    { t: "stop", q: `Perioada unui pendul este ${q("T")} = 0,5&nbsp;s. Câte oscilații complete efectuează el într-o secundă?`,
      opt: ["0,5", "1", "2", "5"], c: 2,
      ex: `O oscilație durează o jumătate de secundă, deci într-o secundă încap două: ${q("nu")} = 1/${q("T")} = 1/(0,5&nbsp;s) = 2&nbsp;Hz.`,
      indiciu: "Câte jumătăți de secundă încap într-o secundă?" },
    { t: "ret", titlu: "Reține", h: "Perioada și frecvența sunt mărimi invers proporționale: dacă perioada crește de câteva ori, frecvența scade de tot atâtea ori, și invers." },
    { t: "p", h: `Oscilațiile se pot reprezenta printr-un <b>grafic</b>: pe axa orizontală punem timpul ${q("t")}, iar pe cea verticală elongația ${q("x")}. Curba se repetă după fiecare perioadă, iar punctele ei cele mai înalte și cele mai joase arată amplitudinea.` },
    { t: "fig", id: "graficx", cap: "Graficul elongației în funcție de timp. Apasă pe numere ca să vezi ce se poate citi de pe el.",
      pts: [
        { x: 61.4, y: 37.5, t: `Amplitudinea ${q("A")}`, d: `Valoarea cea mai mare a elongației. Aici ${q("A")} = 4&nbsp;cm = 0,04&nbsp;m.`, k: ["amp"] },
        { x: 44, y: 8, t: `Perioada ${q("T")}`, d: `Timpul dintre două maxime vecine. Aici ${q("T")} = 4&nbsp;s, deci ${q("nu")} = 1/(4&nbsp;s) = 0,25&nbsp;Hz.`, k: ["per"] },
        { x: 42.4, y: 47.2, t: "Poziția de echilibru", d: `Linia ${q("x")} = 0. Graficul o traversează de două ori în fiecare perioadă, ca și pendulul.`, k: ["echil"] }
      ] },
    { t: "exemplu", titlu: "Exemplu rezolvat", enunt: "Un pendul efectuează 20 de oscilații complete în 40&nbsp;s. Determină perioada și frecvența oscilațiilor.",
      seDa: [`${q("N")} = 20`, `${q("t")} = 40&nbsp;s`], si: ["datele sunt în SI"],
      pasi: [`${q("T")} = ${fr(q("t"), q("N"))}; &nbsp; ${q("T")} = ${fr("40&nbsp;s", "20")} = 2&nbsp;s`, `${q("nu")} = ${fr(q("N"), q("t"))}; &nbsp; ${q("nu")} = ${fr("20", "40&nbsp;s")} = 0,5&nbsp;Hz`, `Verificare: ${q("nu")} · ${q("T")} = 0,5&nbsp;Hz × 2&nbsp;s = 1 ✓`],
      r: `${q("T")} = 2&nbsp;s; ${q("nu")} = 0,5&nbsp;Hz` },
    { t: "ist", titlu: "Din istorie", h: "Unitatea de frecvență poartă numele fizicianului german <b>Heinrich Hertz</b> (1857 – 1894), care a studiat oscilațiile electrice foarte rapide și a reușit să le producă în laborator." },
    { t: "concepte", lista: ["mișcare oscilatorie", "oscilator", "pendul gravitațional", "pendul elastic", "elongație", "amplitudine", "perioadă", "frecvență", "grafic x(t)"] }
  ],
  lab: { nume: "lab1", titlu: "Lucrarea de laborator nr. 1 (virtuală)", scop: "Determinarea perioadei și frecvenței oscilațiilor unui pendul gravitațional." },
  intrebari: [
    { id: "q1", tip: "unic", text: "Care dintre mișcările de mai jos este o mișcare oscilatorie?",
      opt: ["Mișcarea acelor unui ceasornic", "Mișcarea unui leagăn", "Rotația Pământului în jurul axei sale", "Mișcarea unui autobuz pe traseu"], c: 1,
      ex: "Leagănul se mișcă dus-întors, de o parte și de alta a poziției de echilibru. Acele ceasornicului și Pământul au mișcări periodice, dar nu oscilatorii." },
    { id: "q2", tip: "mult", text: "Bifează toate exemplele de oscilații mecanice.",
      opt: ["Coarda unei chitare care vibrează", "Pistonul unei pompe de bicicletă în timpul umflării", "Luna în jurul Pământului", "Ramura unui copac în bătaia vântului", "Un punct de pe roata unei biciclete în mers"], c: [0, 1, 3],
      ex: "Luna și punctul de pe roată descriu mișcări periodice de rotație, fără o poziție de echilibru de o parte și de alta a căreia să se miște." },
    { id: "q3", tip: "af", text: "Orice mișcare periodică este o mișcare oscilatorie.", c: false,
      ex: "Fals. Pe lângă repetare, oscilația cere ca mișcarea să aibă loc de o parte și de alta a poziției de echilibru." },
    { id: "q4", tip: "af", text: "Amplitudinea este elongația maximă a oscilatorului.", c: true, ex: `Adevărat: ${q("A")} = ${q("x")}<sub>max</sub>.` },
    { id: "q5", tip: "af", text: "Dacă perioada oscilațiilor crește de 2 ori, frecvența crește și ea de 2 ori.", c: false,
      ex: `Fals. ${q("nu")} = 1/${q("T")}, deci frecvența scade de 2 ori.` },
    { id: "q6", tip: "comp", text: "Unitatea de măsură a frecvenței în SI este ___ .", c: ["hz", "hertz", "hertzul", "1/s", "s-1"], ex: "1&nbsp;Hz = 1&nbsp;s<sup>−1</sup>." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Elongația", "Amplitudinea", "Perioada", "Frecvența"], dr: ["m", "s", "Hz"], c: [0, 0, 1, 2] },
    { id: "q8", tip: "unic", text: "Pendulul a efectuat o oscilație completă atunci când:",
      opt: ["a trecut prin poziția de echilibru", "a ajuns în poziția extremă opusă", "a revenit în poziția inițială, iar mișcarea începe să se repete", "s-a oprit"], c: 2 },
    { id: "q9", tip: "comp", text: `Perioada unui pendul este ${q("T")} = 0,5&nbsp;s. Frecvența lui este ${q("nu")} = ___ Hz.`, num: true, c: [2],
      ex: `${q("nu")} = 1/${q("T")} = 1/(0,5&nbsp;s) = 2&nbsp;Hz.` },
    { id: "q10", tip: "unic", text: `Graficul arată elongația unui pendul în funcție de timp. Care este perioada oscilațiilor?${IX.graf({ A: 3, T: 2, tmax: 6, dt: 1, ymax: 4, dy: 1 })}`,
      opt: ["1&nbsp;s", "2&nbsp;s", "3&nbsp;s", "6&nbsp;s"], c: 1,
      ex: "Între două maxime vecine trec 2&nbsp;s. Atenție: 3 este amplitudinea, în centimetri, nu perioada." },
    { id: "q11", tip: "pot", text: "Ce se întâmplă cu bila pendulului în fiecare poziție?",
      st: ["În poziția extremă", "În poziția de echilibru"], dr: ["se oprește pentru o clipă", "are viteza cea mai mare", "elongația este egală cu amplitudinea", "elongația este zero"], c: [0, 1],
      ex: "În poziția extremă bila se oprește o clipă și elongația este maximă; în poziția de echilibru viteza este cea mai mare și elongația este zero." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pendulul unui ceas de perete efectuează 60 de oscilații complete în 90&nbsp;s. Determină perioada și frecvența oscilațiilor.",
      cer: [{ l: q("T"), u: "s", v: 1.5 }, { l: q("nu"), u: "Hz", v: 0.6667, tol: 0.02 }],
      indiciu: "Perioada este durata unei singure oscilații: împarte timpul total la numărul de oscilații.",
      rez: { seDa: [`${q("N")} = 60`, `${q("t")} = 90&nbsp;s`], si: ["datele sunt în SI"], pasi: [`${q("T")} = ${fr(q("t"), q("N"))}; &nbsp; ${q("T")} = ${fr("90&nbsp;s", "60")} = 1,5&nbsp;s`, `${q("nu")} = ${fr(q("N"), q("t"))}; &nbsp; ${q("nu")} = ${fr("60", "90&nbsp;s")} ≈ 0,67&nbsp;Hz`], r: `${q("T")} = 1,5&nbsp;s; ${q("nu")} ≈ 0,67&nbsp;Hz` } },
    { id: "p2", nivel: 1, text: "Aripile unei albine oscilează cu frecvența de 200&nbsp;Hz. Determină perioada oscilațiilor și numărul de bătăi din aripi într-un minut.",
      cer: [{ l: q("T"), u: "s", v: 0.005 }, { l: q("N"), u: "", v: 12000 }],
      indiciu: `${q("T")} = 1/${q("nu")}. Pentru numărul de oscilații, transformă 1&nbsp;min în secunde: ${q("N")} = ${q("nu")} · ${q("t")}.`,
      rez: { seDa: [`${q("nu")} = 200&nbsp;Hz`, `${q("t")} = 1&nbsp;min`], si: [`${q("t")} = 60&nbsp;s`], pasi: [`${q("T")} = ${fr("1", q("nu"))}; &nbsp; ${q("T")} = ${fr("1", "200&nbsp;Hz")} = 0,005&nbsp;s`, `${q("N")} = ${q("nu")} · ${q("t")}; &nbsp; ${q("N")} = 200&nbsp;Hz × 60&nbsp;s = 12&#8239;000`], r: `${q("T")} = 0,005&nbsp;s; ${q("N")} = 12&#8239;000` } },
    { id: "p3", nivel: 2, text: "Perioada oscilațiilor unui leagăn este de 2,5&nbsp;s. Câte oscilații complete efectuează leagănul în 1,5&nbsp;min?",
      cer: [{ l: q("N"), u: "", v: 36 }],
      indiciu: `Din ${q("T")} = ${q("t")}/${q("N")} rezultă ${q("N")} = ${q("t")}/${q("T")}. Nu uita să transformi minutele în secunde.`,
      rez: { seDa: [`${q("T")} = 2,5&nbsp;s`, `${q("t")} = 1,5&nbsp;min`], si: [`${q("t")} = 90&nbsp;s`], pasi: [`${q("N")} = ${fr(q("t"), q("T"))}; &nbsp; ${q("N")} = ${fr("90&nbsp;s", "2,5&nbsp;s")} = 36`], r: `${q("N")} = 36 de oscilații complete` } },
    { id: "p4", nivel: 2, text: "Un pendul oscilează cu frecvența de 0,4&nbsp;Hz. Cât timp i-a trebuit pentru a efectua 18 oscilații complete?",
      cer: [{ l: q("t"), u: "s", v: 45 }],
      indiciu: `Din ${q("nu")} = ${q("N")}/${q("t")} rezultă ${q("t")} = ${q("N")}/${q("nu")}.`,
      rez: { seDa: [`${q("nu")} = 0,4&nbsp;Hz`, `${q("N")} = 18`], si: ["datele sunt în SI"], pasi: [`${q("t")} = ${fr(q("N"), q("nu"))}; &nbsp; ${q("t")} = ${fr("18", "0,4&nbsp;Hz")} = 45&nbsp;s`], r: `${q("t")} = 45&nbsp;s` } },
    { id: "p5", nivel: 2, text: `Graficul arată cum se schimbă elongația unui corp care oscilează. Citește de pe grafic amplitudinea și perioada, apoi calculează frecvența. Amplitudinea exprim-o în metri.${IX.graf({ A: 4, T: 0.8, tmax: 2.4, dt: 0.4, ymax: 5, dy: 1 })}`,
      cer: [{ l: q("A"), u: "m", v: 0.04 }, { l: q("T"), u: "s", v: 0.8 }, { l: q("nu"), u: "Hz", v: 1.25 }],
      indiciu: "Amplitudinea este cea mai mare valoare a elongației. Perioada este timpul dintre două maxime vecine.",
      rez: { seDa: [`${q("A")} = 4&nbsp;cm (din grafic)`, `${q("T")} = 0,8&nbsp;s (din grafic)`], si: [`${q("A")} = 0,04&nbsp;m`], pasi: [`${q("nu")} = ${fr("1", q("T"))}; &nbsp; ${q("nu")} = ${fr("1", "0,8&nbsp;s")} = 1,25&nbsp;Hz`], r: `${q("A")} = 0,04&nbsp;m; ${q("T")} = 0,8&nbsp;s; ${q("nu")} = 1,25&nbsp;Hz` } },
    { id: "p6", nivel: 3, text: "Corpul unui pendul elastic oscilează cu amplitudinea de 3&nbsp;cm și frecvența de 1,5&nbsp;Hz. Ce distanță parcurge corpul în 20&nbsp;s, dacă amplitudinea rămâne constantă? Răspunsul exprimă-l în metri.",
      cer: [{ l: q("d"), u: "m", v: 3.6 }],
      indiciu: `Într-o oscilație completă corpul parcurge distanța 4${q("A")}. Află mai întâi câte oscilații complete efectuează în 20&nbsp;s.`,
      rez: { seDa: [`${q("A")} = 3&nbsp;cm`, `${q("nu")} = 1,5&nbsp;Hz`, `${q("t")} = 20&nbsp;s`], si: [`${q("A")} = 0,03&nbsp;m`], pasi: [`${q("N")} = ${q("nu")} · ${q("t")}; &nbsp; ${q("N")} = 1,5&nbsp;Hz × 20&nbsp;s = 30`, `Într-o oscilație completă: 4${q("A")} = 4 × 0,03&nbsp;m = 0,12&nbsp;m`, `${q("d")} = ${q("N")} · 4${q("A")}; &nbsp; ${q("d")} = 30 × 0,12&nbsp;m = 3,6&nbsp;m`], r: `${q("d")} = 3,6&nbsp;m` } },
    { id: "p7", nivel: 3, text: "Pendulul A efectuează 30 de oscilații complete în 45&nbsp;s, iar pendulul B oscilează cu frecvența de 0,5&nbsp;Hz. Determină perioadele lor și de câte ori perioada lui B este mai mare decât a lui A.",
      cer: [{ l: `${q("T")}<sub>A</sub>`, u: "s", v: 1.5 }, { l: `${q("T")}<sub>B</sub>`, u: "s", v: 2 }, { l: `${q("T")}<sub>B</sub>/${q("T")}<sub>A</sub>`, u: "", v: 1.333, tol: 0.02 }],
      indiciu: `Calculează ${q("T")}<sub>A</sub> = ${q("t")}/${q("N")} și ${q("T")}<sub>B</sub> = 1/${q("nu")}<sub>B</sub>, apoi împarte.`,
      rez: { seDa: [`${q("N")}<sub>A</sub> = 30; ${q("t")}<sub>A</sub> = 45&nbsp;s`, `${q("nu")}<sub>B</sub> = 0,5&nbsp;Hz`], si: ["datele sunt în SI"], pasi: [`${q("T")}<sub>A</sub> = ${fr("45&nbsp;s", "30")} = 1,5&nbsp;s`, `${q("T")}<sub>B</sub> = ${fr("1", "0,5&nbsp;Hz")} = 2&nbsp;s`, `${fr(`${q("T")}<sub>B</sub>`, `${q("T")}<sub>A</sub>`)} = ${fr("2&nbsp;s", "1,5&nbsp;s")} ≈ 1,33`], r: `${q("T")}<sub>A</sub> = 1,5&nbsp;s; ${q("T")}<sub>B</sub> = 2&nbsp;s; perioada lui B este de aproximativ 1,33 ori mai mare` } },
    { id: "p8", nivel: 3, text: "Elevii au măsurat elongația unui pendul la câteva momente de timp (tabelul de mai jos). Construiește graficul elongației în funcție de timp, apoi citește de pe el amplitudinea (în centimetri) și perioada.",
      constr: { xh: `${q("t")}, s`, yh: `${q("x")}, cm`, puncte: [[0, 3], [0.5, 0], [1, -3], [1.5, 0], [2, 3], [2.5, 0], [3, -3]],
        axe: { x0: 0, x1: 3, dx: 0.5, y0: -4, y1: 4, dy: 1, xu: "<tspan font-style=\"italic\">t</tspan>, s", yu: "<tspan font-style=\"italic\">x</tspan>, cm" } },
      cer: [{ l: q("A"), u: "cm", v: 3 }, { l: q("T"), u: "s", v: 2 }],
      indiciu: "Așază câte un punct pentru fiecare coloană din tabel. Perioada este timpul după care elongația are din nou aceeași valoare, în același sens de mișcare: de exemplu, de la un maxim la următorul.",
      rez: { seDa: ["tabelul de valori"], si: ["—"], pasi: ["Graficul trece prin punctele din tabel și are forma unei unde.", `Cea mai mare elongație este 3&nbsp;cm, deci ${q("A")} = 3&nbsp;cm = 0,03&nbsp;m.`, `Maximele sunt la 0&nbsp;s și 2&nbsp;s, deci ${q("T")} = 2&nbsp;s.`], r: `${q("A")} = 3&nbsp;cm; ${q("T")} = 2&nbsp;s` } }
  ]
};


/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "De ce un pendul se oprește singur după un timp, iar pendulul unui ceas mecanic merge zile întregi? Răspunsul ține de energie și de forțele care acționează asupra oscilatorului.",
  invata: [
    { t: "p", h: "Scoate un pendul din poziția de echilibru și lasă-l liber. El oscilează datorită forțelor din interiorul sistemului (greutatea bilei și tensiunea firului), fără ca cineva să-l mai împingă." },
    { t: "def", titlu: "Oscilații libere", h: "Oscilațiile care au loc fără acțiunea unor forțe exterioare periodice se numesc <b>oscilații libere</b>." },
    { t: "p", h: "În realitate, asupra pendulului acționează și forțele de rezistență ale aerului. Din această cauză amplitudinea oscilațiilor libere scade treptat, până când mișcarea încetează. Dacă rezistența este mică, pe un interval scurt de timp micșorarea amplitudinii aproape nu se observă." },
    { t: "def", titlu: "Oscilații forțate", h: "Oscilațiile care au loc sub acțiunea unei forțe exterioare care se schimbă periodic se numesc <b>oscilații forțate</b>. Exemple: leagănul împins ritmic, acul mașinii de cusut, membrana unui difuzor, pistonul unui motor." },
    { t: "exp", titlu: "Gândește", h: "Lasă o minge de baschet și una de ping-pong să cadă de la aceeași înălțime. Mingea de ping-pong se oprește mai repede. Ce ar trebui să faci ca ea să sară mereu la aceeași înălțime? (Indiciu: o lovești periodic cu paleta – aceasta este o forță exterioară periodică.)" },
    { t: "p", h: "<b>Energia unui pendul.</b> Când ridicăm bila la înălțimea h<sub>max</sub> față de poziția de echilibru, îi comunicăm energie potențială. După ce o lăsăm liber, bila coboară, iar energia potențială se transformă treptat în energie cinetică. În poziția de echilibru viteza este maximă, deci și energia cinetică este maximă. Apoi bila urcă în partea opusă, iar energia cinetică se transformă din nou în energie potențială." },
    { t: "formula", h: `E<sub>p</sub> = m·g·h &nbsp;&nbsp;&nbsp; E<sub>c</sub> = ${F("m·v²", "2")}` },
    { t: "sim", nume: "energie" },
    { t: "ret", titlu: "Reține", h: "Dacă pierderile de energie se neglijează, energia mecanică totală a oscilatorului rămâne constantă: E = E<sub>p</sub> + E<sub>c</sub> = const. În pozițiile extreme toată energia este potențială, iar în poziția de echilibru toată este cinetică:<div class=\"formula\">m·g·h<sub>max</sub> = " + F("m·v²<sub>max</sub>", "2") + " &nbsp;⇒&nbsp; v<sub>max</sub> = √(2·g·h<sub>max</sub>)</div>Într-un pendul real energia mecanică scade treptat, transformându-se în energia internă a aerului și a corpurilor, de aceea oscilațiile libere se sting." },
    { t: "exemplu", titlu: "Exemplu rezolvat", enunt: "Bila unui pendul, cu masa de 200 g, este ridicată cu 20 cm deasupra poziției de echilibru și lăsată liber. Ce viteză are la trecerea prin poziția de echilibru și care este energia mecanică a pendulului? Pierderile se neglijează, g = 10 N/kg.",
      seDa: ["m = 200 g", "h = 20 cm", "g = 10 N/kg"], si: ["m = 0,2 kg", "h = 0,2 m"],
      pasi: ["Legea conservării energiei: E<sub>p max</sub> = E<sub>c max</sub>", `m·g·h = ${F("m·v²", "2")} ⇒ v = √(2·g·h)`, "v = √(2 · 10 N/kg · 0,2 m) = √4 m/s = 2 m/s", "E = m·g·h = 0,2 kg · 10 N/kg · 0,2 m = 0,4 J"],
      r: "v = 2 m/s; E = 0,4 J" },
    { t: "p", h: "<b>Aplicații.</b> Oscilațiile sunt folosite în ceasurile cu pendul, în seismografe (aparate care înregistrează cutremurele), în instrumentele muzicale, mașinile de cusut, pompe și motoare. Pendulul lui Léon Foucault, lung de zeci de metri, a demonstrat că Pământul se rotește în jurul axei sale." },
    { t: "ext", titlu: "Extindere: oscilațiile și construcțiile", h: "Rafalele de vânt, valurile sau cutremurele pot acționa periodic asupra podurilor, clădirilor înalte și platformelor marine. Oscilațiile forțate apărute astfel se pot amplifica periculos. De aceea inginerii calculează aceste efecte la proiectare și respectă normele de securitate." },
    { t: "concepte", lista: ["oscilații libere", "oscilații forțate", "energie potențială", "energie cinetică", "conservarea energiei mecanice"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Un părinte împinge ritmic leagănul copilului. Oscilațiile leagănului sunt:",
      opt: ["libere", "forțate", "nu sunt oscilații", "libere, pentru că leagănul are poziție de echilibru"], c: 1,
      ex: "Forța exterioară acționează periodic, deci oscilațiile sunt forțate." },
    { id: "q2", tip: "af", text: "Oscilațiile libere ale unui pendul real se sting cu timpul din cauza forțelor de rezistență.", c: true },
    { id: "q3", tip: "unic", text: "În ce poziție energia cinetică a pendulului este maximă?",
      opt: ["În poziția extremă din stânga", "În poziția de echilibru", "În poziția extremă din dreapta", "Este aceeași în orice poziție"], c: 1,
      ex: "La trecerea prin poziția de echilibru viteza bilei este maximă." },
    { id: "q4", tip: "unic", text: "Ce putem spune despre energiile pendulului într-o poziție extremă?",
      opt: ["Ep este maximă, Ec = 0", "Ep = 0, Ec este maximă", "Ambele sunt maxime", "Ambele sunt nule"], c: 0,
      ex: "În poziția extremă bila se oprește pentru o clipă (v = 0) și se află la înălțimea maximă." },
    { id: "q5", tip: "af", text: "Când bila coboară spre poziția de echilibru, energia ei potențială se transformă în energie cinetică.", c: true },
    { id: "q6", tip: "mult", text: "Bifează exemplele de oscilații forțate.",
      opt: ["Acul unei mașini de cusut în funcțiune", "Membrana unui difuzor care redă muzică", "Un pendul abătut și lăsat liber", "Pistonul unui motor în funcțiune", "O coardă de chitară după ce a fost ciupită"], c: [0, 1, 3],
      ex: "Pendulul lăsat liber și coarda ciupită oscilează liber, fără o forță exterioară periodică." },
    { id: "q7", tip: "comp", text: "Dacă pierderile de energie se neglijează, energia mecanică totală a oscilatorului rămâne ___ .", c: ["constanta", "const", "aceeasi", "neschimbata"] },
    { id: "q8", tip: "unic", text: "Un pendul fără pierderi are în poziția extremă energia potențială de 40 mJ. Ce energie cinetică are la trecerea prin poziția de echilibru?",
      opt: ["0 mJ", "20 mJ", "40 mJ", "80 mJ"], c: 2, ex: "E<sub>p max</sub> = E<sub>c max</sub> = 40 mJ." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Bila unui pendul, cu masa de 200 g, a fost ridicată cu 10 cm deasupra poziției de echilibru. Ce energie potențială are bila? (g = 10 N/kg)",
      cer: [{ l: "E<sub>p</sub>", u: "J", v: 0.2 }],
      indiciu: "E_p = m·g·h. Transformă gramele în kilograme și centimetrii în metri.",
      rez: { seDa: ["m = 200 g", "h = 10 cm", "g = 10 N/kg"], si: ["m = 0,2 kg", "h = 0,1 m"], pasi: ["E<sub>p</sub> = m·g·h = 0,2 kg · 10 N/kg · 0,1 m = 0,2 J"], r: "E_p = 0,2 J" } },
    { id: "p2", nivel: 1, text: "O bilă cu masa de 50 g trece prin poziția de echilibru cu viteza de 2 m/s. Ce energie cinetică are?",
      cer: [{ l: "E<sub>c</sub>", u: "J", v: 0.1 }],
      indiciu: "E_c = m·v²/2, cu masa în kilograme.",
      rez: { seDa: ["m = 50 g", "v = 2 m/s"], si: ["m = 0,05 kg"], pasi: [`E<sub>c</sub> = ${F("m·v²", "2")} = ${F("0,05 kg · (2 m/s)²", "2")} = 0,1 J`], r: "E_c = 0,1 J" } },
    { id: "p3", nivel: 2, text: "Bila unui pendul este ridicată cu 45 cm deasupra poziției de echilibru și lăsată liber. Cu ce viteză trece prin poziția de echilibru? Pierderile se neglijează, g = 10 N/kg.",
      cer: [{ l: "v", u: "m/s", v: 3 }],
      indiciu: "Egalează energia potențială din extremă cu energia cinetică din echilibru: v = √(2gh).",
      rez: { seDa: ["h = 45 cm", "g = 10 N/kg"], si: ["h = 0,45 m"], pasi: [`m·g·h = ${F("m·v²", "2")} ⇒ v = √(2·g·h)`, "v = √(2 · 10 · 0,45) m/s = √9 m/s = 3 m/s"], r: "v = 3 m/s" } },
    { id: "p4", nivel: 2, text: "O bilă de 300 g trece prin poziția de echilibru cu viteza de 1,2 m/s. Determină energia mecanică a pendulului și înălțimea maximă la care urcă bila (în metri). Pierderile se neglijează, g = 10 N/kg.",
      cer: [{ l: "E", u: "J", v: 0.216 }, { l: "h<sub>max</sub>", u: "m", v: 0.072 }],
      indiciu: "E = m·v²/2, apoi din E = m·g·h obții h = E/(m·g).",
      rez: { seDa: ["m = 300 g", "v = 1,2 m/s", "g = 10 N/kg"], si: ["m = 0,3 kg"], pasi: [`E = ${F("m·v²", "2")} = ${F("0,3 kg · (1,2 m/s)²", "2")} = 0,216 J`, `h = ${F("E", "m·g")} = ${F("0,216 J", "0,3 kg · 10 N/kg")} = 0,072 m`], r: "E = 0,216 J; h = 0,072 m = 7,2 cm" } },
    { id: "p5", nivel: 3, text: "Bila unui pendul a fost ridicată la înălțimea de 20 cm față de poziția de echilibru și lăsată liber. Ce viteză are bila când se află la înălțimea de 15 cm? Pierderile se neglijează, g = 10 N/kg.",
      cer: [{ l: "v", u: "m/s", v: 1 }],
      indiciu: "La înălțimea h₁ bila are și energie potențială, și cinetică: m·g·h = m·g·h₁ + m·v²/2.",
      rez: { seDa: ["h = 20 cm", "h₁ = 15 cm", "g = 10 N/kg"], si: ["h = 0,2 m", "h₁ = 0,15 m"], pasi: [`m·g·h = m·g·h₁ + ${F("m·v²", "2")}`, "v = √(2·g·(h − h₁)) = √(2 · 10 · 0,05) m/s = 1 m/s"], r: "v = 1 m/s" } },
    { id: "p6", nivel: 3, text: "Corpul unui pendul elastic orizontal, cu masa de 200 g, este deplasat din poziția de echilibru și lăsat liber. Energia potențială maximă a resortului deformat este 0,9 J. Ce viteză are corpul la trecerea prin poziția de echilibru?",
      cer: [{ l: "v", u: "m/s", v: 3 }],
      indiciu: "Toată energia resortului devine energie cinetică: v = √(2E/m).",
      rez: { seDa: ["m = 200 g", "E<sub>p max</sub> = 0,9 J"], si: ["m = 0,2 kg"], pasi: [`E<sub>p max</sub> = ${F("m·v²", "2")} ⇒ v = √${F("2E", "m")}`, `v = √${F("2 · 0,9 J", "0,2 kg")} = √9 m/s = 3 m/s`], r: "v = 3 m/s" } },
    { id: "p7", nivel: 3, text: "Un pendul cu masa de 100 g este lansat de la înălțimea de 8 cm. După câteva oscilații, bila se mai ridică doar la 5 cm. Câtă energie mecanică s-a transformat în energie internă? Răspunsul în jouli, g = 10 N/kg.",
      cer: [{ l: "ΔE", u: "J", v: 0.03 }],
      indiciu: "Calculează energia potențială la început și acum; diferența lor este energia pierdută.",
      rez: { seDa: ["m = 100 g", "h₁ = 8 cm", "h₂ = 5 cm", "g = 10 N/kg"], si: ["m = 0,1 kg", "h₁ = 0,08 m", "h₂ = 0,05 m"], pasi: ["ΔE = m·g·h₁ − m·g·h₂ = m·g·(h₁ − h₂)", "ΔE = 0,1 kg · 10 N/kg · 0,03 m = 0,03 J"], r: "ΔE = 0,03 J = 30 mJ" } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "Aruncă o pietricică în apa unui lac: din locul căderii pornesc cercuri de valuri. Ce anume „călătorește” pe suprafața apei, dacă apa însăși rămâne pe loc?",
  invata: [
    { t: "exp", titlu: "Experimentează", h: "Leagă un capăt al unei corzi (sau al unui furtun) de un mâner de ușă și întinde-o. Mișcă brusc mâna o singură dată: o „cocoașă” fuge de-a lungul corzii. Apoi mișcă mâna în sus și în jos ritmic: de-a lungul corzii se formează un șir de cocoașe. Observă că fiecare bucățică de coardă doar urcă și coboară." },
    { t: "p", h: "Corpul care produce perturbarea (pietricica, mâna, pluta undiței) se numește <b>sursă</b>. Perturbarea se transmite de la o particulă a mediului la vecinele ei datorită interacțiunilor dintre particule, adică forțelor elastice. Mediile în care se întâmplă acest lucru se numesc <b>medii elastice</b>: corzi, apă, aer, metale, sol." },
    { t: "def", titlu: "Definiție", h: "<b>Unda mecanică</b> (mișcarea ondulatorie) este procesul de propagare a oscilațiilor într-un mediu elastic." },
    { t: "sim", nume: "unda" },
    { t: "ret", titlu: "Reține", h: "<ol><li>Undele mecanice se propagă doar în medii elastice; ele <b>nu se propagă în vid</b>.</li><li>Unda transportă <b>energie</b>, dar <b>nu transportă substanță</b>: particulele mediului oscilează în jurul pozițiilor lor de echilibru.</li></ol>" },
    { t: "def", titlu: "Lungimea de undă", h: "<b>Lungimea de undă λ</b> (lambda) este distanța pe care o parcurge unda în timpul unei perioade. [λ]<sub>SI</sub> = m. La valurile de pe apă, λ este distanța dintre două creste vecine." },
    { t: "formula", h: `λ = v·T &nbsp;&nbsp;&nbsp; v = ${F("λ", "T")} = λ·ν` },
    { t: "ret", titlu: "Reține", h: "Viteza undei este egală cu produsul dintre lungimea de undă și frecvența oscilațiilor: v = λ·ν. Frecvența undei este frecvența sursei. Într-un mediu dat, viteza este aceeași, deci dacă frecvența crește, lungimea de undă scade." },
    { t: "exemplu", titlu: "Exemplu rezolvat", enunt: "Pluta unei undițe face 8 oscilații în 4 s, iar distanța dintre două creste vecine este 0,5 m. Cu ce viteză se propagă valurile?",
      seDa: ["n = 8", "t = 4 s", "λ = 0,5 m"], si: ["—"],
      pasi: [`T = ${F("t", "n")} = ${F("4 s", "8")} = 0,5 s`, `v = ${F("λ", "T")} = ${F("0,5 m", "0,5 s")} = 1 m/s`], r: "v = 1 m/s" },
    { t: "ext", titlu: "Extindere: două feluri de unde", h: "Pe o coardă particulele oscilează <b>perpendicular</b> pe direcția în care se propagă unda (unde transversale). Într-un resort lung împins și tras de la un capăt, spirele oscilează <b>de-a lungul</b> direcției de propagare (unde longitudinale). Sunetul în aer este o undă de al doilea fel." },
    { t: "concepte", lista: ["undă mecanică", "sursă", "mediu elastic", "lungime de undă", "viteza undei"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este o undă mecanică?",
      opt: ["Deplasarea unui corp dintr-un loc în altul", "Procesul de propagare a oscilațiilor într-un mediu elastic", "Orice mișcare periodică", "Mișcarea apei de la sursă spre mal"], c: 1 },
    { id: "q2", tip: "af", text: "Undele mecanice se pot propaga și în vid.", c: false, ex: "Fals: în vid nu există particule care să transmită perturbația." },
    { id: "q3", tip: "af", text: "Valurile de pe lac duc pluta undiței spre mal.", c: false,
      ex: "Fals: pluta doar urcă și coboară. Unda transportă energie, nu substanță." },
    { id: "q4", tip: "unic", text: "Lungimea de undă este:",
      opt: ["înălțimea unei creste", "distanța parcursă de undă într-o perioadă", "timpul unei oscilații", "numărul de valuri pe secundă"], c: 1 },
    { id: "q5", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.",
      st: ["Lungimea de undă λ", "Viteza undei v", "Frecvența ν", "Perioada T"], dr: ["m", "m/s", "Hz", "s"], c: [0, 1, 2, 3] },
    { id: "q6", tip: "unic", text: "Într-un mediu dat, frecvența sursei crește de 2 ori. Ce se întâmplă cu lungimea de undă?",
      opt: ["Crește de 2 ori", "Scade de 2 ori", "Rămâne aceeași", "Crește de 4 ori"], c: 1, ex: "v = λ·ν rămâne aceeași, deci λ = v/ν scade de 2 ori." },
    { id: "q7", tip: "mult", text: "Bifează exemplele de unde mecanice.",
      opt: ["Valurile de pe un lac", "Sunetul", "Undele seismice produse de un cutremur", "Lumina Soarelui"], c: [0, 1, 2],
      ex: "Lumina nu este o undă mecanică: ea ajunge la noi prin spațiul cosmic, unde este vid." },
    { id: "q8", tip: "comp", text: "Viteza undei este egală cu produsul dintre lungimea de undă și ___ .", c: ["frecventa", "frecventa oscilatiilor", "ν", "niu"] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Lungimea unei unde pe apă este 2 m, iar frecvența ei 0,5 Hz. Cu ce viteză se propagă unda?",
      cer: [{ l: "v", u: "m/s", v: 1 }], indiciu: "v = λ·ν.",
      rez: { seDa: ["λ = 2 m", "ν = 0,5 Hz"], si: ["—"], pasi: ["v = λ·ν = 2 m · 0,5 Hz = 1 m/s"], r: "v = 1 m/s" } },
    { id: "p2", nivel: 1, text: "Valurile mării se propagă cu viteza de 3 m/s, iar perioada lor este 4 s. Determină lungimea de undă.",
      cer: [{ l: "λ", u: "m", v: 12 }], indiciu: "λ = v·T.",
      rez: { seDa: ["v = 3 m/s", "T = 4 s"], si: ["—"], pasi: ["λ = v·T = 3 m/s · 4 s = 12 m"], r: "λ = 12 m" } },
    { id: "p3", nivel: 2, text: "Pluta unei undițe efectuează 12 oscilații în 6 s. Distanța dintre două creste vecine este 80 cm. Determină frecvența oscilațiilor și viteza valurilor.",
      cer: [{ l: "ν", u: "Hz", v: 2 }, { l: "v", u: "m/s", v: 1.6 }],
      indiciu: "ν = n/t; apoi v = λ·ν, cu λ în metri.",
      rez: { seDa: ["n = 12", "t = 6 s", "λ = 80 cm"], si: ["λ = 0,8 m"], pasi: [`ν = ${F("n", "t")} = ${F("12", "6 s")} = 2 Hz`, "v = λ·ν = 0,8 m · 2 Hz = 1,6 m/s"], r: "ν = 2 Hz; v = 1,6 m/s" } },
    { id: "p4", nivel: 2, text: "Pe suprafața unui lac se propagă unde cu viteza de 2,4 m/s și lungimea de 1,2 m. Cu ce perioadă și frecvență oscilează un colac de salvare aflat pe apă?",
      cer: [{ l: "T", u: "s", v: 0.5 }, { l: "ν", u: "Hz", v: 2 }],
      indiciu: "T = λ/v, iar ν = 1/T.",
      rez: { seDa: ["v = 2,4 m/s", "λ = 1,2 m"], si: ["—"], pasi: [`T = ${F("λ", "v")} = ${F("1,2 m", "2,4 m/s")} = 0,5 s`, `ν = ${F("1", "T")} = 2 Hz`], r: "T = 0,5 s; ν = 2 Hz" } },
    { id: "p5", nivel: 3, text: "O barcă efectuează 10 oscilații pe valuri în 25 s. Distanța dintre două creste vecine este 5 m. Ce distanță parcurge unda într-un minut?",
      cer: [{ l: "s", u: "m", v: 120 }],
      indiciu: "Află T, apoi viteza v = λ/T, iar la final s = v·t cu t în secunde.",
      rez: { seDa: ["n = 10", "t₁ = 25 s", "λ = 5 m", "t = 1 min"], si: ["t = 60 s"], pasi: [`T = ${F("25 s", "10")} = 2,5 s`, `v = ${F("λ", "T")} = ${F("5 m", "2,5 s")} = 2 m/s`, "s = v·t = 2 m/s · 60 s = 120 m"], r: "s = 120 m" } },
    { id: "p6", nivel: 3, text: "Unda de puls se propagă prin artere cu viteza de 9 m/s. Inima unui om bate de 75 de ori pe minut. Determină frecvența bătăilor inimii (în Hz) și lungimea undei de puls.",
      cer: [{ l: "ν", u: "Hz", v: 1.25 }, { l: "λ", u: "m", v: 7.2 }],
      indiciu: "75 de bătăi în 60 s înseamnă ν = 75/60. Apoi λ = v/ν.",
      rez: { seDa: ["v = 9 m/s", "n = 75", "t = 1 min"], si: ["t = 60 s"], pasi: [`ν = ${F("n", "t")} = ${F("75", "60 s")} = 1,25 Hz`, `λ = ${F("v", "ν")} = ${F("9 m/s", "1,25 Hz")} = 7,2 m`], r: "ν = 1,25 Hz; λ = 7,2 m" } },
    { id: "p7", nivel: 3, text: "Unda A are viteza de 6 m/s și lungimea de undă de 3 m. Unda B are aceeași frecvență, dar lungimea de undă de 2 ori mai mare. Cu ce viteză se propagă unda B?",
      cer: [{ l: "v<sub>B</sub>", u: "m/s", v: 12 }],
      indiciu: "Află frecvența comună din datele undei A: ν = v/λ.",
      rez: { seDa: ["v<sub>A</sub> = 6 m/s", "λ<sub>A</sub> = 3 m", "λ<sub>B</sub> = 2λ<sub>A</sub>"], si: ["—"], pasi: [`ν = ${F("v<sub>A</sub>", "λ<sub>A</sub>")} = ${F("6 m/s", "3 m")} = 2 Hz`, "λ<sub>B</sub> = 6 m", "v<sub>B</sub> = λ<sub>B</sub>·ν = 6 m · 2 Hz = 12 m/s"], r: "v_B = 12 m/s" } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "Tot ce auzi, de la vocea colegului la tunetul furtunii, ajunge la urechea ta ca o undă mecanică. Află cum se propagă sunetul, de ce unele sunete sunt înalte, altele joase, și de ce trebuie să-ți protejezi auzul.",
  invata: [
    { t: "exp", titlu: "Experimentează", h: "Prinde o riglă de marginea mesei, astfel încât o parte din ea să iasă în afară. Apasă capătul liber și dă-i drumul: rigla vibrează și se aude un sunet. Repetă, scurtând partea liberă a riglei. Ce se schimbă la sunet?" },
    { t: "def", titlu: "Definiții", h: "Corpurile care produc sunete se numesc <b>surse sonore</b> (coarda viorii, corzile vocale, difuzorul, aripile insectelor).<br>Undele mecanice care produc senzații auditive se numesc <b>unde sonore</b> sau <b>sunet</b>." },
    { t: "p", h: "Când brațele unui diapazon vibrează, ele împing și trag aerul din jur, producând alternativ zone de aer comprimat și zone de aer rarefiat. Aceste perturbații se propagă în toate direcțiile și, ajungând la ureche, pun în vibrație timpanul." },
    { t: "p", h: "Dacă o sonerie care sună este așezată sub un clopot de sticlă din care se scoate aerul, sunetul ei se aude tot mai slab, până dispare: <b>sunetul nu se propagă în vid</b>." },
    { t: "def", titlu: "Viteza sunetului", h: "Viteza sunetului depinde de mediul prin care se propagă (și de temperatura lui). Valori aproximative:<br>aer (16 °C) ≈ <b>340 m/s</b> · apă ≈ <b>1 450 m/s</b> · oțel ≈ <b>5 000 m/s</b>." },
    { t: "sim", nume: "cursa" },
    { t: "p", h: "<b>Caracteristicile sunetului.</b> <b>Înălțimea</b> sunetului depinde de frecvență: cu cât frecvența este mai mare, cu atât sunetul este mai înalt (subțire). <b>Tăria</b> sunetului depinde de amplitudinea oscilațiilor din unda sonoră, care la rândul ei depinde de energia sursei, de mediu și de distanța până la sursă." },
    { t: "def", titlu: "Domeniul auzului", h: "Urechea omului percepe sunete cu frecvențe de la <b>16 Hz</b> până la <b>20 000 Hz</b>. Undele cu frecvența mai mică de 16 Hz se numesc <b>infrasunete</b>, iar cele cu frecvența mai mare de 20 000 Hz, <b>ultrasunete</b>. Multe animale (câinii, liliecii, delfinii) aud și ultrasunete." },
    { t: "sim", nume: "sunet" },
    { t: "exemplu", titlu: "Exemplu rezolvat", enunt: "Un om vede fulgerul, iar tunetul îl aude după 5 s. La ce distanță s-a produs descărcarea? Lumina ajunge practic instantaneu, iar viteza sunetului în aer este 340 m/s.",
      seDa: ["t = 5 s", "v = 340 m/s"], si: ["—"], pasi: ["s = v·t = 340 m/s · 5 s = 1 700 m"], r: "s = 1 700 m = 1,7 km" },
    { t: "p", h: "<b>Aplicații.</b> Ultrasunetele se folosesc în medicină (ecografia, unele tratamente), în industrie (depistarea defectelor din piese metalice) și în navigație (sonarul măsoară adâncimea mării). Liliecii și delfinii se orientează emițând ultrasunete și ascultând ecoul lor: acest fenomen se numește <b>ecolocație</b>." },
    { t: "ret", titlu: "Poluarea fonică", h: "Zgomotul puternic și de durată (trafic, șantiere, căști la volum mare) obosește sistemul nervos și poate afecta auzul. Ne protejăm reducând volumul, făcând pauze, folosind antifoane în locurile zgomotoase și izolând fonic clădirile." },
    { t: "ext", titlu: "Proiect STEAM: „Protecția fonică în viața cotidiană”", h: "În echipă: alegeți 5 locuri din școală și din cartier, măsurați nivelul zgomotului cu o aplicație de sonometru pe telefon (în decibeli), notați ora și sursa principală de zgomot. Realizați o hartă a zgomotului și propuneți trei măsuri concrete de reducere a lui." },
    { t: "concepte", lista: ["sunet", "sursă sonoră", "înălțimea sunetului", "tăria sunetului", "infrasunet", "ultrasunet", "ecolocație"] }
  ],
  intrebari: [
    { id: "q1", tip: "af", text: "Sunetul se poate propaga în vid.", c: false, ex: "Fals: experimentul cu soneria sub clopotul vidat arată că sunetul are nevoie de un mediu." },
    { id: "q2", tip: "unic", text: "În care mediu se propagă sunetul cel mai repede?", opt: ["Aer", "Apă", "Oțel", "Vid"], c: 2 },
    { id: "q3", tip: "unic", text: "Înălțimea sunetului depinde de:", opt: ["amplitudinea oscilațiilor", "frecvența oscilațiilor", "viteza sunetului", "masa sursei"], c: 1 },
    { id: "q4", tip: "unic", text: "Tăria sunetului depinde în primul rând de:", opt: ["amplitudinea oscilațiilor din unda sonoră", "frecvența undei", "lungimea de undă", "culoarea sursei"], c: 0 },
    { id: "q5", tip: "pot", text: "Clasifică fiecare undă după frecvența ei.",
      st: ["5 Hz", "440 Hz", "18 000 Hz", "40 000 Hz"], dr: ["infrasunet", "sunet audibil", "ultrasunet"], c: [0, 1, 1, 2] },
    { id: "q6", tip: "mult", text: "Bifează aplicațiile ultrasunetelor.",
      opt: ["Ecografia", "Sonarul navelor", "Orientarea liliecilor", "Cântatul la vioară"], c: [0, 1, 2] },
    { id: "q7", tip: "comp", text: "Urechea omului percepe sunete cu frecvențe de la 16 Hz până la ___ Hz.", num: true, c: [20000] },
    { id: "q8", tip: "af", text: "Țânțarul produce un sunet mai înalt decât bondarul, pentru că aripile lui oscilează cu o frecvență mai mare.", c: true }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Tunetul a fost auzit la 6 s după fulger. La ce distanță s-a produs descărcarea electrică? (v<sub>aer</sub> = 340 m/s)",
      cer: [{ l: "s", u: "m", v: 2040 }], indiciu: "s = v·t.",
      rez: { seDa: ["t = 6 s", "v = 340 m/s"], si: ["—"], pasi: ["s = v·t = 340 m/s · 6 s = 2 040 m"], r: "s = 2 040 m" } },
    { id: "p2", nivel: 1, text: "Un diapazon emite un sunet cu frecvența de 340 Hz. Care este lungimea undei sonore în aer? (v = 340 m/s)",
      cer: [{ l: "λ", u: "m", v: 1 }], indiciu: "λ = v/ν.",
      rez: { seDa: ["ν = 340 Hz", "v = 340 m/s"], si: ["—"], pasi: [`λ = ${F("v", "ν")} = ${F("340 m/s", "340 Hz")} = 1 m`], r: "λ = 1 m" } },
    { id: "p3", nivel: 2, text: "Un sunet cu frecvența de 500 Hz are în apă lungimea de undă de 2,9 m. Determină viteza sunetului în apă.",
      cer: [{ l: "v", u: "m/s", v: 1450 }], indiciu: "v = λ·ν.",
      rez: { seDa: ["ν = 500 Hz", "λ = 2,9 m"], si: ["—"], pasi: ["v = λ·ν = 2,9 m · 500 Hz = 1 450 m/s"], r: "v = 1 450 m/s" } },
    { id: "p4", nivel: 2, text: "Determină lungimile de undă care corespund limitelor auzului uman (16 Hz și 20 000 Hz), în aer. (v = 340 m/s)",
      cer: [{ l: "λ<sub>max</sub>", u: "m", v: 21.25 }, { l: "λ<sub>min</sub>", u: "m", v: 0.017 }],
      indiciu: "Frecvenței mai mici îi corespunde lungimea de undă mai mare: λ = v/ν.",
      rez: { seDa: ["ν₁ = 16 Hz", "ν₂ = 20 000 Hz", "v = 340 m/s"], si: ["—"], pasi: [`λ<sub>max</sub> = ${F("340 m/s", "16 Hz")} = 21,25 m`, `λ<sub>min</sub> = ${F("340 m/s", "20 000 Hz")} = 0,017 m`], r: "λ_max = 21,25 m; λ_min = 0,017 m = 1,7 cm" } },
    { id: "p5", nivel: 3, text: "Un turist strigă spre un perete de stâncă și aude ecoul după 1,2 s. La ce distanță se află peretele? (v = 340 m/s)",
      cer: [{ l: "d", u: "m", v: 204 }],
      indiciu: "Sunetul merge până la perete și se întoarce: parcurge distanța 2d.",
      rez: { seDa: ["t = 1,2 s", "v = 340 m/s"], si: ["—"], pasi: ["2d = v·t", `d = ${F("v·t", "2")} = ${F("340 m/s · 1,2 s", "2")} = 204 m`], r: "d = 204 m" } },
    { id: "p6", nivel: 3, text: "Un capăt al unei șine lungi de 850 m este lovit cu ciocanul. La celălalt capăt, sunetul venit prin aer ajunge cu 2,33 s mai târziu decât cel venit prin șină. Determină viteza sunetului în șină. (v<sub>aer</sub> = 340 m/s)",
      cer: [{ l: "v<sub>șină</sub>", u: "m/s", v: 5000 }],
      indiciu: "Află timpul de propagare prin aer, scade întârzierea și obține timpul prin șină.",
      rez: { seDa: ["L = 850 m", "Δt = 2,33 s", "v<sub>aer</sub> = 340 m/s"], si: ["—"], pasi: [`t<sub>aer</sub> = ${F("L", "v<sub>aer</sub>")} = ${F("850 m", "340 m/s")} = 2,5 s`, "t<sub>șină</sub> = 2,5 s − 2,33 s = 0,17 s", `v<sub>șină</sub> = ${F("850 m", "0,17 s")} = 5 000 m/s`], r: "v = 5 000 m/s" } },
    { id: "p7", nivel: 3, text: "Sonarul unei nave trimite un semnal ultrasonor spre fundul mării. Ecoul revine după 0,8 s. Ce adâncime are marea în acel loc? (v<sub>apă</sub> = 1 450 m/s)",
      cer: [{ l: "h", u: "m", v: 580 }],
      indiciu: "Ca la ecou: semnalul parcurge adâncimea de două ori.",
      rez: { seDa: ["t = 0,8 s", "v = 1 450 m/s"], si: ["—"], pasi: [`h = ${F("v·t", "2")} = ${F("1 450 m/s · 0,8 s", "2")} = 580 m`], r: "h = 580 m" } }
  ]
};

/* ===================== Rezumat ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Rezumatul capitolului I",
  cartonase: [
    ["Oscilații mecanice", "Mișcări care se repetă periodic, simetric față de poziția de echilibru."],
    ["Amplitudinea A", "Elongația maximă a oscilatorului. [A] = m."],
    ["Perioada T", "Timpul unei oscilații complete. T = t/n, [T] = s."],
    ["Frecvența ν", "Numărul de oscilații într-o secundă. ν = n/t = 1/T, [ν] = Hz."],
    ["Oscilații libere", "Au loc fără forțe exterioare periodice; în realitate se sting din cauza frecării."],
    ["Oscilații forțate", "Sunt întreținute de o forță exterioară periodică, care compensează pierderile."],
    ["Conservarea energiei", "Fără pierderi: E = Ep + Ec = const; m·g·h max = m·v² max / 2."],
    ["Unda mecanică", "Propagarea oscilațiilor într-un mediu elastic; transportă energie, nu substanță."],
    ["Lungimea de undă λ", "Distanța parcursă de undă într-o perioadă. v = λ·ν."],
    ["Sunetul", "Undă mecanică ce produce senzații auditive: de la 16 Hz la 20 000 Hz."],
    ["Infrasunet / ultrasunet", "Sub 16 Hz / peste 20 000 Hz."],
    ["Înălțime și tărie", "Înălțimea depinde de frecvență, tăria de amplitudine."]
  ],
  formule: [
    ["Perioada", "T = t/n = 1/ν", "s"],
    ["Frecvența", "ν = n/t = 1/T", "Hz"],
    ["Energia potențială", "Ep = m·g·h", "J"],
    ["Energia cinetică", "Ec = m·v²/2", "J"],
    ["Viteza maximă a pendulului", "v max = √(2·g·h max)", "m/s"],
    ["Lungimea de undă", "λ = v·T = v/ν", "m"],
    ["Viteza undei", "v = λ·ν", "m/s"],
    ["Ecoul", "d = v·t/2", "m"]
  ],
  obiective: [
    "Pot explica prin ce se deosebesc oscilațiile de alte mișcări periodice.",
    "Pot calcula perioada și frecvența din numărul de oscilații și timp.",
    "Pot descrie transformările energiei la oscilațiile unui pendul.",
    "Pot da exemple de oscilații libere și forțate.",
    "Pot explica de ce unda nu transportă substanță.",
    "Pot calcula viteza, lungimea de undă și frecvența unei unde.",
    "Știu în ce medii se propagă sunetul și cum depind înălțimea și tăria de mărimile undei.",
    "Pot propune măsuri de protecție împotriva zgomotului."
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c1-evaluare"] = {
  tip: "evaluare", cap: "c1", titlu: "Evaluare sumativă · Capitolul I", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Numărul de oscilații efectuate într-o secundă se numește ___ .", c: ["frecventa", "frecventa oscilatiilor"] },
        { text: "Distanța parcursă de undă în timpul unei perioade se numește ___ .", c: ["lungime de unda", "lungimea de unda"] },
        { text: "Oscilațiile care au loc fără acțiunea forțelor exterioare periodice se numesc oscilații ___ .", c: ["libere"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime cu unitatea ei în SI.",
      st: ["Amplitudinea", "Perioada", "Frecvența", "Viteza undei"], dr: ["Hz", "m", "m/s", "s"], c: [1, 3, 0, 2] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Ultrasunetele au frecvența mai mare de 20 000 Hz.", c: true },
        { text: "La propagarea undei mecanice se transportă substanța mediului.", c: false },
        { text: "Energia mecanică a unui pendul real rămâne constantă oricât de mult timp ar oscila.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un pendul efectuează 25 de oscilații în 50 s. Determină perioada și frecvența oscilațiilor.",
      cer: [{ l: "T", u: "s", v: 2, p: 1.5 }, { l: "ν", u: "Hz", v: 0.5, p: 1.5 }],
      rez: { seDa: ["n = 25", "t = 50 s"], si: ["—"], pasi: [`T = ${F("50 s", "25")} = 2 s`, `ν = ${F("1", "T")} = 0,5 Hz`], r: "T = 2 s; ν = 0,5 Hz" } },
    { id: "e5", pct: 4, tip: "prob", text: "Bila unui pendul, cu masa de 80 g, este ridicată cu 20 cm deasupra poziției de echilibru. Pierderile se neglijează, g = 10 N/kg. Determină: a) energia potențială maximă; b) viteza bilei la trecerea prin poziția de echilibru.",
      cer: [{ l: "E<sub>p</sub>", u: "J", v: 0.16, p: 2 }, { l: "v", u: "m/s", v: 2, p: 2 }],
      rez: { seDa: ["m = 80 g", "h = 20 cm", "g = 10 N/kg"], si: ["m = 0,08 kg", "h = 0,2 m"], pasi: ["E<sub>p</sub> = m·g·h = 0,08 · 10 · 0,2 = 0,16 J", "v = √(2·g·h) = √(2 · 10 · 0,2) = 2 m/s"], r: "E_p = 0,16 J; v = 2 m/s" } },
    { id: "e6", pct: 4, tip: "prob", text: "O barcă oscilează pe valuri cu frecvența de 0,25 Hz. Distanța dintre două creste vecine este 8 m. Determină viteza valurilor și distanța pe care o parcurg ele în 30 s.",
      cer: [{ l: "v", u: "m/s", v: 2, p: 2 }, { l: "s", u: "m", v: 60, p: 2 }],
      rez: { seDa: ["ν = 0,25 Hz", "λ = 8 m", "t = 30 s"], si: ["—"], pasi: ["v = λ·ν = 8 m · 0,25 Hz = 2 m/s", "s = v·t = 2 m/s · 30 s = 60 m"], r: "v = 2 m/s; s = 60 m" } },
    { id: "e7", pct: 4, tip: "prob", text: "Un muncitor lovește o țeavă de oțel lungă de 1 020 m. Colegul lui, de la celălalt capăt, aude două sunete: unul prin țeavă și altul prin aer. După cât timp ajunge sunetul prin aer și care este întârzierea dintre cele două sunete? (v<sub>aer</sub> = 340 m/s, v<sub>oțel</sub> = 5 100 m/s)",
      cer: [{ l: "t<sub>aer</sub>", u: "s", v: 3, p: 2 }, { l: "Δt", u: "s", v: 2.8, p: 2 }],
      rez: { seDa: ["L = 1 020 m", "v<sub>aer</sub> = 340 m/s", "v<sub>oțel</sub> = 5 100 m/s"], si: ["—"], pasi: [`t<sub>aer</sub> = ${F("1 020 m", "340 m/s")} = 3 s`, `t<sub>oțel</sub> = ${F("1 020 m", "5 100 m/s")} = 0,2 s`, "Δt = 3 s − 0,2 s = 2,8 s"], r: "t_aer = 3 s; Δt = 2,8 s" } }
  ]
};

/* ===================== Lucrarea de laborator nr. 2 ===================== */
P["c1-lab2"] = {
  tip: "lab", cap: "c1", titlu: "Extindere · Lucrarea de laborator nr. 2", lab: "lab2",
  scop: "Determinarea lungimii unei bănci cu ajutorul pendulului gravitațional.",
  teorie: `Perioada pendulului gravitațional crește odată cu lungimea lui: T este proporțională cu √l. Comparând pendulul nostru cu un pendul de referință (l' = 1 m, T' = 2 s), obținem:<div class="formula">${F("l", "l'")} = ${F("T²", "T'²")} &nbsp;⇒&nbsp; l = (${F("T", "T'")})² · l'</div>Pendulul virtual de mai jos are firul exact cât lungimea băncii, pe care n-o cunoști. Măsoară timpul pentru câteva oscilații, calculează perioada și apoi lungimea.`
};
})();
