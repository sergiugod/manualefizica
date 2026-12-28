/* Capitolul IV. Fenomene electromagnetice. Efectul magnetic al curentului electric (clasa a VIII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Accelerația gravitațională: g = 10 N/kg (în problemele cu greutăți). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, Fa, G, n, I, l, m, g, U, Pw, eta, Pu, t, L] =
  ["Bm", "Fe", "Fa", "Gw", "ns", "Ie", "lc", "mc", "g", "Ue", "Pe", "etm", "Pu", "te", "Le"].map((k) => q(k));
const sub = (k, s, i) => q(k, `<i>${s}</i><sub>${i}</sub>`);
const g10 = "g = 10&nbsp;N/kg";

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "Un magnet atrage cuiele, iar acul busolei se orientează mereu spre nord. În 1820 s-a descoperit că și un fir prin care trece curent electric rotește acul magnetic. Afli ce este câmpul magnetic, cum se reprezintă cu linii de câmp și cum afli sensul acestor linii în jurul unui conductor și al unei bobine.",
  invata: [
    { t: "p", h: "Orice magnet are doi <b>poli</b>: polul <b>nord</b> (N) și polul <b>sud</b> (S). Polii de același nume se resping, iar cei de nume diferite se atrag. Acul unei busole este un magnet mic și ușor, care se poate roti liber: capătul lui nord arată spre nordul geografic al Pământului." },
    { t: "def", titlu: "Experimentul lui Oersted", h: "<p>În anul 1820, fizicianul danez <b>Hans Christian Oersted</b> a așezat un fir conductor deasupra unui ac magnetic, paralel cu el. Când prin fir trecea curent, acul se rotea și se așeza aproape perpendicular pe fir. La schimbarea sensului curentului, acul se rotea în sens opus. La întreruperea curentului, acul revenea la poziția inițială.</p><p>Concluzie: <b>curentul electric acționează asupra acului magnetic</b>, la fel ca un magnet. Acesta este <b>efectul magnetic al curentului electric</b>.</p>" },
    { t: "fig", id: "oersted", cap: "Experimentul lui Oersted, privit de sus: firul este întins deasupra acului magnetic. Apasă pe numere.",
      pts: [
        { x: 6, y: 8, t: "Fără curent", d: "Acul magnetic stă de-a lungul firului și arată spre nord, ca orice busolă.", k: ["a1"] },
        { x: 40, y: 8, t: "Curentul într-un sens", d: "Acul se rotește și se așază aproape perpendicular pe fir.", k: ["a2"] },
        { x: 73, y: 8, t: "Curentul în sens opus", d: "Acul se rotește în sens opus. Sensul abaterii depinde de sensul curentului.", k: ["a3"] }
      ] },
    { t: "def", titlu: "Câmpul magnetic", h: "<p>În jurul oricărui magnet și al oricărui conductor parcurs de curent electric există un <b>câmp magnetic</b>. El este o formă a materiei, prin care se transmite acțiunea magnetică: câmpul acționează asupra acului magnetic, asupra corpurilor de fier și asupra altor conductoare parcurse de curent.</p><p>Câmpul magnetic nu se vede, dar îl putem descoperi după acțiunea lui asupra unui ac magnetic.</p>" },
    { t: "p", h: "Dacă presărăm pilitură de fier pe o foaie de carton așezată pe un magnet și batem ușor cu degetul în carton, firișoarele de fier se magnetizează și se așază în lanțuri curbe. Imaginea obținută se numește <b>spectrul</b> câmpului magnetic. Liniile după care se așază pilitura sunt <b>liniile câmpului magnetic</b>." },
    { t: "def", titlu: "Liniile câmpului magnetic", h: "<p><b>Liniile câmpului magnetic</b> sunt linii imaginare, la care acul magnetic, așezat în orice punct, este tangent. Sensul liniei este sensul în care arată polul nord al acului.</p><p>În afara magnetului, liniile ies din polul <b>N</b> și intră în polul <b>S</b>. Liniile de câmp sunt <b>închise</b> și nu se intersectează. Unde liniile sunt mai dese, câmpul este mai puternic.</p>" },
    { t: "fig", id: "spectru", cap: "Liniile câmpului magnetic al unui magnet bară. Apasă pe numere.",
      pts: [
        { x: 39, y: 50, t: "Polul nord (N)", d: "Liniile de câmp ies din polul nord al magnetului.", k: ["pn"] },
        { x: 61, y: 50, t: "Polul sud (S)", d: "Liniile de câmp intră în polul sud al magnetului.", k: ["ps"] },
        { x: 46, y: 8, t: "Linie de câmp", d: "O linie închisă: iese din N, ocolește magnetul și intră în S. Săgeata arată sensul ei.", k: ["lin"] },
        { x: 42, y: 80, t: "Acul magnetic", d: "În orice punct, acul este tangent la linia de câmp, iar polul lui nord arată sensul liniei.", k: ["ac"] }
      ] },
    { t: "p", h: "Câmpul magnetic dintr-un punct este caracterizat de o mărime vectorială numită <b>inducție magnetică</b>, notată cu B. Vectorul inducției magnetice este <b>tangent la linia de câmp</b> în acel punct și are sensul liniei de câmp. Despre unitatea inducției magnetice vei afla în tema 4.3." },
    { t: "def", titlu: "Câmpul magnetic al unui conductor rectiliniu", h: "<p>Liniile câmpului magnetic al unui conductor drept parcurs de curent sunt <b>cercuri concentrice</b>, așezate în plane perpendiculare pe conductor, cu centrul pe conductor. Cu cât ne îndepărtăm de conductor, cu atât câmpul este mai slab.</p><p><b>Regula mâinii drepte</b>: cuprinde conductorul cu mâna dreaptă, astfel încât degetul mare să arate sensul curentului. Celelalte patru degete, îndoite, arată sensul liniilor câmpului magnetic.</p><p>Aceeași regulă se poate spune și ca <b>regula burghiului</b>: dacă burghiul înaintează în sensul curentului, mânerul lui se rotește în sensul liniilor de câmp.</p>" },
    { t: "fig", id: "firlinii", cap: "Liniile de câmp în jurul unui conductor drept. Semnul ⊙ înseamnă curent spre noi, ⊗ curent de la noi. Apasă pe numere.",
      pts: [
        { x: 10, y: 8, t: "Curentul spre noi (⊙)", d: "Privite dinspre noi, liniile de câmp se rotesc în sens opus acelor de ceasornic.", k: ["c1"] },
        { x: 60, y: 8, t: "Curentul de la noi (⊗)", d: "Liniile de câmp se rotesc în sensul acelor de ceasornic.", k: ["c2"] },
        { x: 30, y: 86, t: "Acele magnetice", d: "Fiecare ac este tangent la cercul pe care stă, iar polul lui nord (roșu) arată sensul liniei.", k: ["ace"] }
      ] },
    { t: "sim", nume: "oersted" },
    { t: "stop", q: "Un conductor vertical este străbătut de curent de jos în sus. Privit de sus, în ce sens se rotesc liniile câmpului magnetic?",
      opt: ["în sensul acelor de ceasornic", "în sens opus acelor de ceasornic", "liniile sunt drepte, paralele cu firul", "nu există câmp magnetic"], c: 1,
      ex: "Curentul vine spre ochiul care privește de sus. Cu degetul mare în sus, degetele mâinii drepte se îndoaie în sens opus acelor de ceasornic.",
      indiciu: "Folosește regula mâinii drepte: degetul mare în sensul curentului." },
    { t: "p", h: "Dacă înfășurăm un fir izolat pe un tub, obținem o <b>bobină</b>. Fiecare buclă de sârmă se numește <b>spiră</b>. O bobină lungă, cu spirele dese, se numește <b>solenoid</b>. Câmpurile magnetice ale spirelor se adună, de aceea câmpul bobinei este mult mai puternic decât cel al unui singur fir." },
    { t: "def", titlu: "Câmpul magnetic al bobinei", h: "<p>În interiorul solenoidului, liniile de câmp sunt aproape <b>paralele</b> și la distanțe egale: câmpul este omogen. În exterior, câmpul solenoidului seamănă cu al unui <b>magnet bară</b>: un capăt este polul nord, celălalt polul sud.</p><p>Polii bobinei se află tot cu <b>regula mâinii drepte</b>: cuprinde bobina astfel încât cele patru degete să arate sensul curentului în spire. Degetul mare arată atunci polul <b>nord</b> al bobinei. Dacă schimbăm sensul curentului, polii bobinei își schimbă locul.</p>" },
    { t: "fig", id: "solenoid", cap: "Liniile câmpului magnetic al unui solenoid parcurs de curent. Apasă pe numere.",
      pts: [
        { x: 44, y: 46, t: "Interiorul solenoidului", d: "Liniile sunt paralele și la distanțe egale: câmpul este omogen și cel mai puternic.", k: ["int"] },
        { x: 78, y: 40, t: "Polul nord al bobinei", d: "Liniile de câmp ies din acest capăt, ca dintr-un pol nord de magnet.", k: ["bn"] },
        { x: 22, y: 40, t: "Polul sud al bobinei", d: "Liniile de câmp intră în bobină prin acest capăt.", k: ["bs"] },
        { x: 44, y: 86, t: "Sensul curentului în spire", d: "Săgețile arată sensul curentului. Cu degetele mâinii drepte pe acest sens, degetul mare arată polul nord.", k: ["cur"] }
      ] },
    { t: "sim", nume: "solenoid" },
    { t: "exemplu", enunt: "Un solenoid este așezat orizontal. Privit din capătul drept, curentul din spire circulă în sens opus acelor de ceasornic. Care capăt al solenoidului este polul nord? Cum se orientează acul unei busole așezate în dreapta solenoidului, pe axa lui?",
      seDa: ["curentul, privit din dreapta: în sens opus acelor de ceasornic"], si: ["nu sunt mărimi de transformat"],
      pasi: ["Regula mâinii drepte: cele patru degete urmăresc curentul, care, privit din dreapta, merge în sens opus acelor de ceasornic. Degetul mare arată spre noi, adică spre dreapta.", "Deci capătul drept este polul nord: liniile ies din el spre dreapta.", "Busola din dreapta stă pe o linie care iese din N, deci polul ei nord arată spre dreapta, departe de solenoid. Polul ei sud este atras de polul nord al solenoidului."],
      r: "Capătul drept este polul N; acul busolei are polul nord îndreptat spre dreapta, departe de solenoid." },
    { t: "ist", imgs: [["img/savant-gilbert.webp", "William Gilbert"], ["img/savant-oersted.webp", "Hans Christian Oersted"]], titlu: "Din istorie", h: "Medicul englez <b>William Gilbert</b> (1544 – 1603) a studiat primul magneții în mod științific. El a arătat că Pământul însuși se comportă ca un magnet uriaș și de aceea acul busolei se orientează pe direcția nord–sud. Legătura dintre electricitate și magnetism a fost descoperită abia în 1820 de <b>Hans Christian Oersted</b> (1777 – 1851). Câteva luni mai târziu, francezul <b>André-Marie Ampère</b> a arătat că o bobină parcursă de curent se comportă ca un magnet." },
    { t: "ext", titlu: "Pentru curioși", h: "Capătul nord al acului busolei arată spre nordul geografic. Deoarece polii de nume diferite se atrag, înseamnă că lângă polul nord geografic se află <b>polul sud magnetic</b> al Pământului. Polii magnetici nu coincid exact cu cei geografici și se deplasează încet, cu câteva zeci de kilometri pe an." },
    { t: "exp", titlu: "Experimentează acasă", h: "Ai nevoie de o baterie de 4,5&nbsp;V, un fir de cupru izolat de circa 1&nbsp;m și o busolă (sau busola telefonului). Întinde o porțiune dreaptă a firului deasupra busolei, de-a lungul acului. Atinge pentru o secundă capetele firului de bornele bateriei și urmărește acul. Apoi schimbă capetele între ele. Nu ține firul legat mult timp: bateria se descarcă repede, iar firul se încălzește." },
    { t: "ret", titlu: "Reține", h: `<p>Curentul electric creează în jurul său un câmp magnetic (experimentul lui Oersted). Câmpul magnetic se reprezintă prin linii de câmp închise; în afara magnetului ele ies din N și intră în S.</p><p>Vectorul inducției magnetice ${B} este tangent la linia de câmp. În jurul unui conductor drept liniile sunt cercuri; sensul lor se află cu regula mâinii drepte.</p><p>Bobina parcursă de curent are poli, ca un magnet; degetul mare al mâinii drepte arată polul nord.</p>` },
    { t: "marimi", lista: ["Bm", "Ie"] },
    { t: "concepte", lista: ["efectul magnetic al curentului electric", "câmp magnetic", "linii de câmp magnetic", "spectrul câmpului magnetic", "inducție magnetică", "regula mâinii drepte", "bobină", "solenoid"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce a observat Oersted în experimentul din 1820?",
      opt: ["un magnet încălzește firul", "acul magnetic se rotește lângă un fir parcurs de curent", "firul parcurs de curent atrage hârtia", "curentul trece și prin aer"], c: 1,
      ex: "Acul magnetic se abate când prin firul de lângă el trece curent: curentul creează un câmp magnetic." },
    { id: "q2", tip: "af", text: "În afara unui magnet, liniile câmpului magnetic ies din polul sud și intră în polul nord.", c: false,
      ex: "Fals. În afara magnetului liniile ies din polul nord (N) și intră în polul sud (S)." },
    { id: "q3", tip: "comp", text: "O bobină lungă, cu spirele așezate des, se numește ___.", c: ["solenoid", "solenoidul"], ex: "Bobina lungă cu spire dese este un solenoid." },
    { id: "q4", tip: "unic", text: "Ce formă au liniile câmpului magnetic al unui conductor drept parcurs de curent?",
      opt: ["drepte paralele cu firul", "cercuri concentrice în jurul firului", "spirale care pleacă din fir", "nu au o formă anume"], c: 1,
      ex: "Liniile sunt cercuri concentrice, cu centrul pe fir, în plane perpendiculare pe fir." },
    { id: "q5", tip: "pot", text: "Potrivește fiecare noțiune cu descrierea ei.",
      st: ["linia de câmp magnetic", "spectrul câmpului magnetic", "inducția magnetică"], dr: ["imaginea formată de pilitura de fier", "mărime vectorială tangentă la linia de câmp", "linie la care acul magnetic este tangent"], c: [2, 0, 1] },
    { id: "q6", tip: "af", text: "Dacă schimbăm sensul curentului într-o bobină, polii ei își schimbă locul.", c: true,
      ex: "Adevărat: cu regula mâinii drepte, degetul mare arată acum spre celălalt capăt al bobinei." },
    { id: "q7", tip: "mult", text: "Bifează afirmațiile adevărate despre liniile câmpului magnetic.",
      opt: ["sunt linii închise", "nu se intersectează", "unde sunt mai dese, câmpul este mai puternic", "se văd cu ochiul liber în jurul oricărui fir"], c: [0, 1, 2],
      ex: "Liniile de câmp sunt imaginare: le vedem doar indirect, cu pilitura de fier sau cu acele magnetice." },
    { id: "q8", tip: "unic", text: "Doi solenoizi stau pe aceeași axă, față în față. În ambii, privit din dreapta, curentul circulă în sens opus acelor de ceasornic. Ce se întâmplă cu ei?",
      opt: ["se atrag", "se resping", "nu interacționează", "se rotesc unul față de altul"], c: 0,
      ex: "Ambii au polul nord în dreapta. Față în față stau polul N al primului și polul S al celui de-al doilea: poli diferiți, deci solenoizii se atrag." },
    { id: "q9", tip: "unic", text: "Cum se poate afla dacă printr-un fir ascuns într-un perete trece curent continuu?",
      opt: ["ne uităm dacă firul strălucește", "apropiem o busolă și urmărim dacă acul se abate", "atingem peretele cu mâna", "apropiem o bucată de hârtie"], c: 1,
      ex: "Curentul creează în jur un câmp magnetic, care rotește acul busolei." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O bobină are 200 de spire, iar diametrul unei spire este de 2&nbsp;cm. Ce lungime are sârma bobinei? (Lungimea unei spire este π·d, cu π ≈ 3,14.)",
      cer: [{ l: l, u: "m", v: 12.56 }],
      indiciu: "Află lungimea unei spire, apoi înmulțește cu numărul de spire.",
      rez: { seDa: [`${n} = 200`, "d = 2&nbsp;cm"], si: ["d = 0,02&nbsp;m"], pasi: ["Lungimea unei spire: l<sub>1</sub> = π · d = 3,14 × 0,02&nbsp;m = 0,0628&nbsp;m", `${l} = ${n} · l<sub>1</sub> = 200 × 0,0628&nbsp;m = 12,56&nbsp;m`], r: `${l} ≈ 12,6&nbsp;m` } },
    { id: "p2", nivel: 1, text: "Un solenoid lung de 12&nbsp;cm este înfășurat într-un singur strat, spiră lângă spiră, cu o sârmă izolată cu diametrul de 0,4&nbsp;mm. Câte spire are solenoidul?",
      cer: [{ l: n, u: "spire", v: 300 }],
      indiciu: "Fiecare spiră ocupă pe lungimea tubului cât diametrul sârmei.",
      rez: { seDa: ["lungimea solenoidului: 12&nbsp;cm", "diametrul sârmei: 0,4&nbsp;mm"], si: ["12&nbsp;cm = 120&nbsp;mm (e destul ca ambele lungimi să fie în aceeași unitate)"], pasi: [`${n} = ${fr("120&nbsp;mm", "0,4&nbsp;mm")} = 300`], r: `${n} = 300 de spire` } },
    { id: "p3", nivel: 1, text: "O bobină cu rezistența de 15&nbsp;Ω este legată la o baterie de 4,5&nbsp;V. Ce intensitate are curentul care creează câmpul magnetic al bobinei?",
      cer: [{ l: I, u: "A", v: 0.3 }],
      indiciu: "Folosește legea lui Ohm: I = U : R.",
      rez: { seDa: [`${U} = 4,5&nbsp;V`, `${q("Re")} = 15&nbsp;Ω`], si: ["datele sunt în SI"], pasi: [`${I} = ${fr(U, q("Re"))} = ${fr("4,5&nbsp;V", "15&nbsp;Ω")} = 0,3&nbsp;A`], r: `${I} = 0,3&nbsp;A` } },
    { id: "p4", nivel: 2, text: "Bobina unui electromagnet școlar este făcută din 8&nbsp;m de sârmă de constantan cu aria secțiunii de 0,2&nbsp;mm². Bobina se leagă la tensiunea de 6&nbsp;V. Determină rezistența bobinei și intensitatea curentului. (ρ = 5·10<sup>−7</sup>&nbsp;Ω·m)",
      cer: [{ l: q("Re"), u: "Ω", v: 20 }, { l: I, u: "A", v: 0.3 }],
      indiciu: "Calculează întâi R = ρ · l : S, apoi I = U : R.",
      rez: { seDa: [`${l} = 8&nbsp;m`, `${q("Sa")} = 0,2&nbsp;mm²`, `${q("rr")} = 5·10<sup>−7</sup>&nbsp;Ω·m`, `${U} = 6&nbsp;V`], si: [`${q("Sa")} = 0,2·10<sup>−6</sup>&nbsp;m² = 2·10<sup>−7</sup>&nbsp;m²`], pasi: [`${q("Re")} = ${q("rr")} · ${fr(l, q("Sa"))} = 5·10<sup>−7</sup>&nbsp;Ω·m × ${fr("8&nbsp;m", "2·10<sup>−7</sup>&nbsp;m²")} = 20&nbsp;Ω`, `${I} = ${fr(U, q("Re"))} = ${fr("6&nbsp;V", "20&nbsp;Ω")} = 0,3&nbsp;A`], r: `${q("Re")} = 20&nbsp;Ω; ${I} = 0,3&nbsp;A` } },
    { id: "p5", nivel: 2, text: "Din 31,4&nbsp;m de sârmă se înfășoară o bobină cu diametrul spirei de 4&nbsp;cm. Câte spire are bobina? (π ≈ 3,14)",
      cer: [{ l: n, u: "spire", v: 250 }],
      indiciu: "Lungimea unei spire este π · d. Împarte lungimea sârmei la lungimea unei spire.",
      rez: { seDa: [`${l} = 31,4&nbsp;m`, "d = 4&nbsp;cm"], si: ["d = 0,04&nbsp;m"], pasi: ["l<sub>1</sub> = π · d = 3,14 × 0,04&nbsp;m = 0,1256&nbsp;m", `${n} = ${fr(l, "l<sub>1</sub>")} = ${fr("31,4&nbsp;m", "0,1256&nbsp;m")} = 250`], r: `${n} = 250 de spire` } },
    { id: "p6", nivel: 3, text: "O bobină are 500 de spire cu diametrul de 2&nbsp;cm, din sârmă de cupru cu aria secțiunii de 0,2&nbsp;mm². Bobina se leagă la tensiunea de 4&nbsp;V. Determină rezistența bobinei și intensitatea curentului. (ρ<sub>cupru</sub> = 1,7·10<sup>−8</sup>&nbsp;Ω·m, π ≈ 3,14)",
      cer: [{ l: q("Re"), u: "Ω", v: 2.669 }, { l: I, u: "A", v: 1.499 }],
      indiciu: "Află lungimea sârmei (500 de spire), apoi rezistența R = ρ · l : S și, la sfârșit, curentul.",
      rez: { seDa: [`${n} = 500`, "d = 2&nbsp;cm", `${q("Sa")} = 0,2&nbsp;mm²`, `${q("rr")} = 1,7·10<sup>−8</sup>&nbsp;Ω·m`, `${U} = 4&nbsp;V`], si: ["d = 0,02&nbsp;m", `${q("Sa")} = 2·10<sup>−7</sup>&nbsp;m²`], pasi: [`${l} = ${n} · π · d = 500 × 3,14 × 0,02&nbsp;m = 31,4&nbsp;m`, `${q("Re")} = ${q("rr")} · ${fr(l, q("Sa"))} = 1,7·10<sup>−8</sup>&nbsp;Ω·m × ${fr("31,4&nbsp;m", "2·10<sup>−7</sup>&nbsp;m²")} ≈ 2,67&nbsp;Ω`, `${I} = ${fr(U, q("Re"))} = ${fr("4&nbsp;V", "2,67&nbsp;Ω")} ≈ 1,5&nbsp;A`], r: `${q("Re")} ≈ 2,67&nbsp;Ω; ${I} ≈ 1,5&nbsp;A` } }
  ]
};
})();

/* ===================== 4.2 ===================== */
(() => {
const T = window.MANUAL.teme, IX = window.IX, q = IX.q, fr = IX.fr;
const [Fa, G, n, I, m, g, U, R, V, rho] = ["Fa", "Gw", "ns", "Ie", "mc", "g", "Ue", "Re", "V", "rho"].map((k) => q(k));
const g10 = "g = 10&nbsp;N/kg";
T["4-2"] = {
  intro: "La fierul vechi, o macara ridică dintr-odată o grămadă de bucăți de metal fără niciun cârlig, apoi le lasă jos la o simplă apăsare de buton. Secretul este un magnet care se poate porni și opri. Afli ce este electromagnetul, de ce depinde forța lui și unde se folosește.",
  invata: [
    { t: "p", h: "În tema precedentă ai aflat că o bobină parcursă de curent se comportă ca un magnet. Câmpul ei magnetic este însă destul de slab. El poate fi mărit de multe ori, dacă în interiorul bobinei se introduce o bară de fier, numită <b>miez</b>. În câmpul bobinei, miezul se magnetizează și câmpul lui se adună cu câmpul bobinei." },
    { t: "def", titlu: "Electromagnetul", h: "<p><b>Electromagnetul</b> este o bobină cu miez de fier, prin care trece curent electric.</p><p>Când curentul este pornit, electromagnetul atrage corpurile de fier și oțel. Când curentul este oprit, miezul de fier moale se demagnetizează aproape complet și electromagnetul nu mai atrage. Polii electromagnetului se află, ca la bobină, cu regula mâinii drepte.</p>" },
    { t: "fig", id: "electromagnet", cap: "Un electromagnet în formă de potcoavă. Apasă pe numere.",
      pts: [
        { x: 44, y: 25, t: "Miezul de fier", d: "Bara de fier moale în formă de U. În câmpul bobinelor se magnetizează și întărește mult câmpul.", k: ["miez"] },
        { x: 40, y: 50, t: "Bobinele", d: "Sârma izolată înfășurată pe brațele miezului. Prin ea trece curentul.", k: ["bob"] },
        { x: 46, y: 79, t: "Armătura", d: "Placa de fier atrasă de electromagnet. Ea închide drumul liniilor de câmp între cei doi poli.", k: ["arm"] },
        { x: 90, y: 45, t: "Sursa și întrerupătorul", d: "Pornesc și opresc curentul, deci și acțiunea electromagnetului.", k: ["src"] }
      ] },
    { t: "p", h: "Prin experimente se constată de ce depinde <b>forța de atracție</b> a electromagnetului. Cu un reostat schimbăm intensitatea curentului, iar cu o bobină cu prize alegem câte spire lucrează. Numărăm câte agrafe sau cuie poate ține electromagnetul." },
    { t: "sim", nume: "electromagnet" },
    { t: "def", titlu: "De ce depinde forța de atracție", h: "<p>Forța de atracție a electromagnetului este cu atât mai mare, cu cât:</p><p>1) este mai mare <b>intensitatea curentului</b> din bobină;</p><p>2) este mai mare <b>numărul de spire</b> al bobinei;</p><p>3) miezul are o formă potrivită: un electromagnet în formă de <b>potcoavă</b>, la care armătura atinge ambii poli, atrage mult mai puternic decât o bobină dreaptă cu miez.</p><p>Fără miez de fier, aceeași bobină atrage de zeci sau sute de ori mai slab.</p>" },
    { t: "stop", q: "Cum poate fi mărită forța de atracție a unui electromagnet, fără a schimba miezul?",
      opt: ["micșorăm curentul", "mărim curentul sau numărul de spire", "scoatem miezul de fier", "schimbăm sensul curentului"], c: 1,
      ex: "Forța crește cu intensitatea curentului și cu numărul de spire. Schimbarea sensului curentului schimbă doar polii, nu forța.",
      indiciu: "Gândește-te la ce adună câmpurile magnetice ale spirelor." },
    { t: "p", h: "Pentru ca un electromagnet să țină un corp atârnat, forța de atracție trebuie să fie cel puțin egală cu <b>greutatea</b> corpului, care se calculează cu formula de mai jos." },
    { t: "fbox", titlu: "greutății", f: `${G} = ${m} · ${g}`, q: ["Gw", "mc", "g"],
      forme: { mc: `${m} = ${fr(G, g)}` },
      nota: "În probleme se ia g = 10 N/kg. Electromagnetul ține corpul dacă F<sub>atracție</sub> ≥ G." },
    { t: "exemplu", enunt: "Electromagnetul unei macarale ridică un bloc de oțel cu masa de 1,2&nbsp;t. Ce forță de atracție trebuie să dezvolte cel puțin electromagnetul? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 1,2&nbsp;t`, g10], si: [`${m} = 1200&nbsp;kg`],
      pasi: [`Electromagnetul ține blocul dacă ${Fa} ≥ ${G}.`, `${G} = ${m} · ${g} = 1200&nbsp;kg × 10&nbsp;N/kg = 12&nbsp;000&nbsp;N`],
      r: `${Fa} ≥ 12&nbsp;000&nbsp;N = 12&nbsp;kN` },
    { t: "def", titlu: "Aplicațiile electromagneților", h: "<p><b>Macaraua electromagnetică</b> ridică fier vechi, table și profile de oțel, fără cârlige și fără legături.</p><p><b>Releul electromagnetic</b> permite ca un curent mic să pornească și să oprească un circuit cu curent mare: electromagnetul atrage o armătură care închide contactele circuitului puternic. Așa se pornesc de la distanță motoarele mari.</p><p>Electromagneții se mai află în <b>soneria electrică</b>, în <b>difuzoare</b> și căști, în <b>încuietorile electromagnetice</b> ale ușilor de interfon și în separatoarele care scot bucățile de fier din minereuri și din deșeuri.</p>" },
    { t: "fig", id: "releu", cap: "Releul electromagnetic: un circuit cu curent mic comandă un circuit cu curent mare. Apasă pe numere.",
      pts: [
        { x: 4, y: 60, t: "Circuitul de comandă", d: "O baterie mică și un buton. Curentul mic trece prin bobina electromagnetului.", k: ["cmd"] },
        { x: 40, y: 72, t: "Electromagnetul", d: "Când trece curent, atrage armătura de fier.", k: ["em"] },
        { x: 38, y: 28, t: "Armătura cu arc", d: "Atrasă de electromagnet, se rotește și apasă contactele. Când curentul se oprește, arcul o trage înapoi.", k: ["ar"] },
        { x: 80, y: 62, t: "Circuitul comandat", d: "Sursa puternică și motorul. Curentul mare trece doar când contactele sunt închise.", k: ["mot"] }
      ] },
    { t: "exemplu", enunt: "Un electromagnet poate dezvolta o forță de atracție de cel mult 2,5&nbsp;kN. Poate el ridica o placă de oțel cu volumul de 0,03&nbsp;m³? (ρ<sub>oțel</sub> = 7800&nbsp;kg/m³, g = 10&nbsp;N/kg)",
      seDa: [`${Fa} = 2,5&nbsp;kN`, `${V} = 0,03&nbsp;m³`, `${rho} = 7800&nbsp;kg/m³`, g10], si: [`${Fa} = 2500&nbsp;N`],
      pasi: [`${m} = ${rho} · ${V} = 7800&nbsp;kg/m³ × 0,03&nbsp;m³ = 234&nbsp;kg`, `${G} = ${m} · ${g} = 234&nbsp;kg × 10&nbsp;N/kg = 2340&nbsp;N`, `${Fa} = 2500&nbsp;N > ${G} = 2340&nbsp;N`],
      r: "Da, electromagnetul poate ridica placa (2500 N > 2340 N)." },
    { t: "ist", imgs: [["img/savant-arago.webp", "François Arago"], ["img/savant-sturgeon.webp", "William Sturgeon"]], titlu: "Din istorie", h: "În 1820 francezul <b>François Arago</b> a observat că o bobină parcursă de curent magnetizează un ac de oțel pus în ea. Primul electromagnet a fost construit în 1825 de englezul <b>William Sturgeon</b>: o bară de fier îndoită ca o potcoavă, cu masa de circa 200&nbsp;g, pe care erau înfășurate 18 spire de sârmă de cupru. Electromagnetul ridica o greutate de aproape 18 ori mai mare decât propria masă. În 1831 americanul <b>Joseph Henry</b>, care izola sârma cu mătase și făcea multe straturi de spire, a construit un electromagnet care ridica aproape o tonă." },
    { t: "ext", titlu: "Pentru curioși", h: "Trenurile <b>Maglev</b> plutesc la circa 1&nbsp;cm deasupra căii, susținute de electromagneți puternici, și ating peste 400&nbsp;km/h, pentru că nu au frecare cu șinele. Tomograful prin <b>rezonanță magnetică</b> din spitale folosește bobine prin care trec curenți foarte mari: câmpul lui este de zeci de mii de ori mai puternic decât câmpul magnetic al Pământului." },
    { t: "exp", titlu: "Experimentează acasă", h: "Înfășoară 30–40 de spire de sârmă izolată pe un cui mare de fier, lăsând capetele libere. Leagă pentru câteva secunde capetele la o baterie de 4,5&nbsp;V și apropie cuiul de niște agrafe. Câte agrafe ridică? Repetă cu de două ori mai multe spire. Desfă apoi sârma și verifică dacă un cui fără bobină ridică agrafe. Nu ține bateria legată mult timp." },
    { t: "ret", titlu: "Reține", h: `<p>Electromagnetul este o bobină cu miez de fier prin care trece curent. Atrage corpurile de fier doar cât timp trece curentul.</p><p>Forța de atracție crește cu intensitatea curentului și cu numărul de spire; electromagnetul potcoavă cu armătură atrage cel mai puternic.</p><p>Un corp este ținut dacă ${Fa} ≥ ${G}, unde ${G} = ${m} · ${g}. Aplicații: macaraua electromagnetică, releul, soneria, difuzorul.</p>` },
    { t: "marimi", lista: ["Fa", "Gw", "ns", "Ie"] },
    { t: "concepte", lista: ["electromagnet", "miez de fier", "forța de atracție a electromagnetului", "macara electromagnetică", "releu electromagnetic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este un electromagnet?",
      opt: ["un magnet permanent de oțel", "o bobină cu miez de fier prin care trece curent", "un fir drept parcurs de curent", "o baterie cu doi poli"], c: 1,
      ex: "Electromagnetul este o bobină cu miez de fier parcursă de curent electric." },
    { id: "q2", tip: "af", text: "După oprirea curentului, electromagnetul cu miez de fier moale continuă să atragă puternic cuiele.", c: false,
      ex: "Fals. Miezul de fier moale se demagnetizează aproape complet când curentul se oprește." },
    { id: "q3", tip: "comp", text: "Placa de fier atrasă de electromagnet se numește ___.", c: ["armătură", "armatura", "armătura"], ex: "Placa atrasă se numește armătură." },
    { id: "q4", tip: "mult", text: "Bifează măsurile care măresc forța de atracție a unui electromagnet.",
      opt: ["mărirea intensității curentului", "mărirea numărului de spire", "scoaterea miezului de fier", "folosirea unui miez în formă de potcoavă, cu armătură pe ambii poli"], c: [0, 1, 3],
      ex: "Fără miez, forța scade foarte mult. Curentul mai mare, mai multe spire și miezul potcoavă măresc forța." },
    { id: "q5", tip: "pot", text: "Potrivește dispozitivul cu rolul electromagnetului din el.",
      st: ["macaraua electromagnetică", "releul", "încuietoarea interfonului"], dr: ["ține ușa închisă cât trece curent", "ridică fier vechi", "închide contactele unui circuit puternic"], c: [1, 2, 0] },
    { id: "q6", tip: "af", text: "Dacă schimbăm sensul curentului prin electromagnet, el continuă să atragă cuiele.", c: true,
      ex: "Adevărat. Se schimbă doar polii electromagnetului; cuiul de fier este atras de oricare pol." },
    { id: "q7", tip: "unic", text: "La ce folosește releul electromagnetic?",
      opt: ["mărește tensiunea sursei", "permite ca un curent mic să pornească un circuit cu curent mare", "transformă curentul în lumină", "măsoară intensitatea curentului"], c: 1,
      ex: "Curentul mic din bobina releului atrage armătura, care închide contactele circuitului cu curent mare." },
    { id: "q8", tip: "comp", text: "Un electromagnet ține o încărcătură de 50&nbsp;kg. Forța de atracție este de cel puțin ___ N. (g = 10&nbsp;N/kg)", num: true, c: [500],
      ex: "G = m·g = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N." },
    { id: "q9", tip: "unic", text: "De ce miezul unui electromagnet se face din fier moale, și nu din oțel călit?",
      opt: ["fierul moale este mai ieftin", "fierul moale se demagnetizează când se oprește curentul", "oțelul nu se magnetizează", "fierul moale conduce mai bine curentul"], c: 1,
      ex: "Oțelul călit rămâne magnetizat, iar electromagnetul nu ar mai lăsa încărcătura. Fierul moale își pierde magnetismul la oprirea curentului." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Un electromagnet ține atârnată o greutate cu masa de 25&nbsp;kg. Ce forță de atracție dezvoltă cel puțin electromagnetul? (${g10})`,
      cer: [{ l: Fa, u: "N", v: 250 }],
      indiciu: "Forța de atracție trebuie să fie cel puțin egală cu greutatea: G = m · g.",
      rez: { seDa: [`${m} = 25&nbsp;kg`, g10], si: ["datele sunt în SI"], pasi: [`${Fa} = ${G} = ${m} · ${g} = 25&nbsp;kg × 10&nbsp;N/kg = 250&nbsp;N`], r: `${Fa} ≥ 250&nbsp;N` } },
    { id: "p2", nivel: 1, text: `Electromagnetul unei macarale poate dezvolta o forță de atracție de cel mult 15&nbsp;kN. Ce masă maximă de fier vechi poate ridica? (${g10})`,
      cer: [{ l: m, u: "kg", v: 1500 }],
      indiciu: "Transformă forța în newtoni și folosește m = G : g.",
      rez: { seDa: [`${Fa} = 15&nbsp;kN`, g10], si: [`${Fa} = 15&nbsp;000&nbsp;N`], pasi: [`${m} = ${fr(G, g)} = ${fr("15&nbsp;000&nbsp;N", "10&nbsp;N/kg")} = 1500&nbsp;kg`], r: `${m} = 1500&nbsp;kg = 1,5&nbsp;t` } },
    { id: "p3", nivel: 1, text: "Bobina unui electromagnet are rezistența de 12&nbsp;Ω și este legată la tensiunea de 24&nbsp;V. Ce intensitate are curentul prin bobină?",
      cer: [{ l: I, u: "A", v: 2 }],
      indiciu: "Folosește legea lui Ohm.",
      rez: { seDa: [`${U} = 24&nbsp;V`, `${R} = 12&nbsp;Ω`], si: ["datele sunt în SI"], pasi: [`${I} = ${fr(U, R)} = ${fr("24&nbsp;V", "12&nbsp;Ω")} = 2&nbsp;A`], r: `${I} = 2&nbsp;A` } },
    { id: "p4", nivel: 2, text: `Electromagnetul unei macarale poate dezvolta o forță de atracție de 25&nbsp;kN. Câte plăci de oțel de câte 120&nbsp;kg poate ridica deodată? (${g10})`,
      cer: [{ l: "<i>N</i>", u: "plăci", v: 20 }],
      indiciu: "Află greutatea unei plăci, apoi câte greutăți încap în forța electromagnetului. Rotunjește în jos.",
      rez: { seDa: [`${Fa} = 25&nbsp;kN`, "masa unei plăci: 120&nbsp;kg", g10], si: [`${Fa} = 25&nbsp;000&nbsp;N`], pasi: [`Greutatea unei plăci: ${G} = 120&nbsp;kg × 10&nbsp;N/kg = 1200&nbsp;N`, `${fr("25&nbsp;000&nbsp;N", "1200&nbsp;N")} ≈ 20,8, deci cel mult 20 de plăci (a 21-a nu mai poate fi ridicată)`], r: "20 de plăci" } },
    { id: "p5", nivel: 2, text: `Un electromagnet trebuie să ridice un bloc de fier cu volumul de 0,02&nbsp;m³. Ce forță de atracție trebuie să dezvolte cel puțin? (ρ<sub>fier</sub> = 7800&nbsp;kg/m³, ${g10})`,
      cer: [{ l: m, u: "kg", v: 156 }, { l: Fa, u: "N", v: 1560 }],
      indiciu: "Masa se află din densitate: m = ρ · V. Apoi G = m · g.",
      rez: { seDa: [`${V} = 0,02&nbsp;m³`, `${rho} = 7800&nbsp;kg/m³`, g10], si: ["datele sunt în SI"], pasi: [`${m} = ${rho} · ${V} = 7800&nbsp;kg/m³ × 0,02&nbsp;m³ = 156&nbsp;kg`, `${Fa} = ${G} = ${m} · ${g} = 156&nbsp;kg × 10&nbsp;N/kg = 1560&nbsp;N`], r: `${m} = 156&nbsp;kg; ${Fa} ≥ 1560&nbsp;N` } },
    { id: "p6", nivel: 3, text: `Un electromagnet ține atârnată o placă de oțel cu masa de 40&nbsp;kg. Ce masă maximă mai poate fi agățată de placă, dacă forța maximă de atracție este de 1,2&nbsp;kN? Ce sarcină trece prin bobina lui în 5&nbsp;min, dacă intensitatea curentului este de 3&nbsp;A? (${g10})`,
      cer: [{ l: m, u: "kg", v: 80 }, { l: q("qe"), u: "C", v: 900 }],
      indiciu: "Masa totală ținută este F : g; din ea scade masa plăcii. Sarcina: q = I · t.",
      rez: { seDa: [`${Fa} = 1,2&nbsp;kN`, "masa plăcii: 40&nbsp;kg", `${I} = 3&nbsp;A`, `${q("te")} = 5&nbsp;min`, g10], si: [`${Fa} = 1200&nbsp;N`, `${q("te")} = 300&nbsp;s`], pasi: [`Masa totală: ${fr("1200&nbsp;N", "10&nbsp;N/kg")} = 120&nbsp;kg`, `Masa care se mai poate agăța: ${m} = 120&nbsp;kg − 40&nbsp;kg = 80&nbsp;kg`, `${q("qe")} = ${I} · ${q("te")} = 3&nbsp;A × 300&nbsp;s = 900&nbsp;C`], r: `${m} = 80&nbsp;kg; ${q("qe")} = 900&nbsp;C` } }
  ]
};
})();

/* ===================== 4.3 și 4.4 ===================== */
(() => {
const T = window.MANUAL.teme, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, I, l, U, Pw, Pu, eta, t, L, G, m, g, h] = ["Bm", "Fe", "Ie", "lc", "Ue", "Pe", "Pu", "etm", "te", "Le", "Gw", "mc", "g", "h"].map((k) => q(k));
const g10 = "g = 10&nbsp;N/kg";
const BIl = `${B} · ${I} · ${l}`;

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "Câmpul magnetic acționează asupra acului magnetic. Acționează el oare și asupra unui fir prin care trece curent? Dacă da, firul ar trebui să se miște, iar asta ar fi calea spre motorul electric. Afli ce este forța electromagnetică, cum îi afli sensul și cum se calculează.",
  invata: [
    { t: "p", h: "Să atârnăm o bucată de conductor pe două fire subțiri, ca pe un leagăn, între polii unui magnet potcoavă. Cât timp prin conductor nu trece curent, el stă nemișcat. Când închidem circuitul, conductorul este <b>împins</b> într-o parte, ieșind dintre poli sau intrând mai adânc. Dacă schimbăm sensul curentului sau întoarcem magnetul, conductorul este împins în partea opusă." },
    { t: "def", titlu: "Forța electromagnetică", h: "<p>Forța cu care câmpul magnetic acționează asupra unui conductor parcurs de curent electric se numește <b>forță electromagnetică</b> (sau forța lui Ampère).</p><p>Direcția forței electromagnetice este perpendiculară atât pe conductor, cât și pe liniile câmpului magnetic. Sensul ei depinde de <b>sensul curentului</b> și de <b>sensul liniilor de câmp</b>. Dacă conductorul este așezat de-a lungul liniilor de câmp, forța este nulă.</p>" },
    { t: "def", titlu: "Regula mâinii stângi", h: "<p>Așază mâna stângă astfel încât liniile câmpului magnetic să intre în palmă, iar cele patru degete întinse să arate sensul curentului. Degetul mare, îndepărtat la 90°, arată atunci sensul <b>forței electromagnetice</b>.</p>" },
    { t: "fig", id: "manastanga", cap: "Conductorul dintre polii unui magnet, văzut din față. Apasă pe numere.",
      pts: [
        { x: 15, y: 16, t: "Polii magnetului", d: "Polul nord este sus, polul sud jos. Între ei, liniile de câmp merg de sus în jos.", k: ["poli"] },
        { x: 44.5, y: 44, t: "Conductorul", d: "Semnul ⊙ arată că firul este perpendicular pe foaie, iar curentul vine spre noi.", k: ["cond"] },
        { x: 74, y: 50, t: "Forța electromagnetică", d: "Câmpul împinge conductorul spre dreapta: forța este perpendiculară și pe fir, și pe liniile de câmp.", k: ["forta"] }
      ] },
    { t: "sim", nume: "forta" },
    { t: "stop", q: "Un conductor parcurs de curent este împins de câmpul magnetic spre stânga. Încotro va fi împins, dacă schimbăm și sensul curentului, și polii magnetului?",
      opt: ["spre stânga", "spre dreapta", "în sus", "nu mai este împins"], c: 0,
      ex: "Fiecare schimbare inversează forța. Două schimbări o aduc înapoi: conductorul este împins tot spre stânga.",
      indiciu: "Gândește-te ce face o singură schimbare, apoi a doua." },
    { t: "p", h: "Experimentele arată că, pentru un conductor perpendicular pe liniile de câmp, forța electromagnetică este direct proporțională cu <b>intensitatea curentului</b> și cu <b>lungimea porțiunii de conductor</b> aflate în câmp. Raportul F : (I · l) nu depinde de conductor, ci doar de câmpul magnetic: el este <b>modulul inducției magnetice</b>." },
    { t: "fbox", titlu: "forței electromagnetice", f: `${F} = ${BIl}`, q: ["Fe", "Bm", "Ie", "lc"],
      forme: { Bm: `${B} = ${fr(F, `${I} · ${l}`)}`, Ie: `${I} = ${fr(F, `${B} · ${l}`)}`, lc: `${l} = ${fr(F, `${B} · ${I}`)}` },
      nota: "Formula este valabilă când conductorul este perpendicular pe liniile de câmp; l este lungimea conductorului aflată în câmp." },
    { t: "def", titlu: "Unitatea inducției magnetice", h: `<p>Din ${B} = ${fr(F, `${I} · ${l}`)} se obține unitatea inducției magnetice în SI, <b>tesla</b> (T):</p><p style="text-align:center">1&nbsp;T = ${fr("1&nbsp;N", "1&nbsp;A · 1&nbsp;m")}</p><p>Inducția magnetică este de 1&nbsp;T dacă asupra unui conductor cu lungimea de 1&nbsp;m, perpendicular pe liniile de câmp și parcurs de un curent de 1&nbsp;A, acționează o forță de 1&nbsp;N. Se folosesc și submultiplii: 1&nbsp;mT = 0,001&nbsp;T și 1&nbsp;μT = 0,000&nbsp;001&nbsp;T.</p>` },
    { t: "exemplu", enunt: "Un conductor cu lungimea de 40&nbsp;cm este așezat perpendicular pe liniile unui câmp magnetic cu inducția de 0,2&nbsp;T. Prin conductor trece un curent de 5&nbsp;A. Cu ce forță acționează câmpul asupra conductorului?",
      seDa: [`${l} = 40&nbsp;cm`, `${B} = 0,2&nbsp;T`, `${I} = 5&nbsp;A`], si: [`${l} = 0,4&nbsp;m`],
      pasi: [`${F} = ${BIl} = 0,2&nbsp;T × 5&nbsp;A × 0,4&nbsp;m = 0,4&nbsp;N`], r: `${F} = 0,4&nbsp;N` },
    { t: "exemplu", enunt: "Asupra unui conductor din câmp magnetic acționează o forță electromagnetică de 0,6&nbsp;N. Ce forță va acționa, dacă inducția câmpului se micșorează de 2 ori, iar intensitatea curentului se mărește de 3 ori?",
      seDa: [`${F}<sub>1</sub> = 0,6&nbsp;N`, `${B}<sub>2</sub> = ${B}<sub>1</sub> : 2`, `${I}<sub>2</sub> = 3 · ${I}<sub>1</sub>`], si: ["nu sunt mărimi de transformat"],
      pasi: [`${F}<sub>2</sub> = ${B}<sub>2</sub> · ${I}<sub>2</sub> · ${l} = ${fr(`${B}<sub>1</sub>`, "2")} · 3${I}<sub>1</sub> · ${l} = ${fr("3", "2")} · ${F}<sub>1</sub>`, `${F}<sub>2</sub> = 1,5 × 0,6&nbsp;N = 0,9&nbsp;N`], r: `${F}<sub>2</sub> = 0,9&nbsp;N (de 1,5 ori mai mare)` },
    { t: "ist", imgs: [["img/savant-ampere.webp", "André-Marie Ampère"], ["img/savant-tesla.webp", "Nikola Tesla"]], titlu: "Din istorie", h: "Francezul <b>André-Marie Ampère</b> (1775 – 1836) a studiat, după descoperirea lui Oersted, acțiunea reciprocă a curenților: două fire paralele cu curenți în același sens se atrag, iar cu curenți în sensuri opuse se resping. Unitatea intensității curentului poartă numele lui. Unitatea inducției magnetice poartă numele inventatorului <b>Nikola Tesla</b> (1856 – 1943), creatorul motorului de curent alternativ." },
    { t: "ext", titlu: "Pentru curioși", h: "Câmpul magnetic al Pământului are inducția de circa 50&nbsp;μT. Un magnet de frigider dă câteva miimi de tesla, un magnet puternic de neodim circa 1&nbsp;T, iar tomograful din spital 1,5 – 3&nbsp;T. Electromagneții supraconductori ai acceleratoarelor de particule ajung la 8 – 10&nbsp;T." },
    { t: "exp", titlu: "Experimentează acasă", h: "Ai nevoie de o baterie de 1,5&nbsp;V, un magnet de neodim plat și un fir de cupru neizolat. Pune magnetul sub minusul bateriei, apoi îndoaie firul ca un cadru care atinge cu un capăt plusul bateriei, iar cu celălalt magnetul, ușor. Cadrul începe să se rotească: asupra firului parcurs de curent acționează forța electromagnetică. Experimentul se face doar cu ajutorul unui adult, pentru că firul se încălzește." },
    { t: "ret", titlu: "Reține", h: `<p>Asupra unui conductor parcurs de curent, aflat în câmp magnetic, acționează forța electromagnetică. Sensul ei se află cu regula mâinii stângi.</p><p>Pentru un conductor perpendicular pe liniile de câmp: ${F} = ${BIl}.</p><p>Unitatea inducției magnetice: [B] = T (tesla); 1&nbsp;T = 1&nbsp;N : (A·m).</p>` },
    { t: "marimi", lista: ["Fe", "Bm", "Ie", "lc"] },
    { t: "concepte", lista: ["forța electromagnetică", "regula mâinii stângi", "inducție magnetică", "tesla"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce se întâmplă cu un conductor parcurs de curent, așezat între polii unui magnet, perpendicular pe liniile de câmp?",
      opt: ["nu se întâmplă nimic", "este împins de forța electromagnetică", "se magnetizează și atrage magnetul", "curentul din el se oprește"], c: 1,
      ex: "Asupra conductorului acționează forța electromagnetică, perpendiculară pe fir și pe liniile de câmp." },
    { id: "q2", tip: "comp", text: "Unitatea inducției magnetice în SI se numește ___.", c: ["tesla", "T"], ex: "[B] = T (tesla)." },
    { id: "q3", tip: "af", text: "Dacă conductorul este paralel cu liniile câmpului magnetic, forța electromagnetică este nulă.", c: true,
      ex: "Adevărat. Forța apare doar când curentul traversează liniile de câmp; e maximă când conductorul este perpendicular pe ele." },
    { id: "q4", tip: "unic", text: "Cu ce regulă se află sensul forței electromagnetice?",
      opt: ["regula mâinii drepte", "regula mâinii stângi", "regula burghiului", "regula paralelogramului"], c: 1,
      ex: "Sensul forței electromagnetice se află cu regula mâinii stângi." },
    { id: "q5", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.",
      st: ["forța electromagnetică", "inducția magnetică", "intensitatea curentului", "lungimea conductorului"], dr: ["T", "m", "N", "A"], c: [2, 0, 3, 1] },
    { id: "q6", tip: "unic", text: "Cum se schimbă forța electromagnetică, dacă intensitatea curentului crește de 2 ori?",
      opt: ["scade de 2 ori", "nu se schimbă", "crește de 2 ori", "crește de 4 ori"], c: 2,
      ex: "F = B·I·l: forța este direct proporțională cu intensitatea curentului." },
    { id: "q7", tip: "comp", text: "1&nbsp;mT = ___ T.", num: true, c: [0.001], ex: "1&nbsp;mT = 0,001&nbsp;T." },
    { id: "q8", tip: "mult", text: "Bifează schimbările care inversează sensul forței electromagnetice.",
      opt: ["schimbarea sensului curentului", "întoarcerea magnetului (schimbarea polilor)", "mărirea intensității curentului", "schimbarea simultană a sensului curentului și a polilor"], c: [0, 1],
      ex: "O singură inversare (a curentului sau a câmpului) inversează forța. Ambele deodată lasă forța cum era." },
    { id: "q9", tip: "unic", text: "Polul nord al magnetului este sus, iar curentul prin conductor vine spre noi (⊙). Încotro este împins conductorul?",
      opt: ["spre dreapta", "spre stânga", "în sus", "în jos"], c: 0,
      ex: "Liniile merg de sus în jos și intră în palma stângă întoarsă în sus; degetele arată spre noi, iar degetul mare arată spre dreapta." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un conductor cu lungimea de 10&nbsp;cm, parcurs de un curent de 2&nbsp;A, este așezat perpendicular pe liniile unui câmp magnetic cu inducția de 0,4&nbsp;T. Ce forță acționează asupra lui?",
      cer: [{ l: F, u: "N", v: 0.08 }],
      indiciu: "Transformă lungimea în metri și folosește F = B · I · l.",
      rez: { seDa: [`${l} = 10&nbsp;cm`, `${I} = 2&nbsp;A`, `${B} = 0,4&nbsp;T`], si: [`${l} = 0,1&nbsp;m`], pasi: [`${F} = ${BIl} = 0,4&nbsp;T × 2&nbsp;A × 0,1&nbsp;m = 0,08&nbsp;N`], r: `${F} = 0,08&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Într-un câmp magnetic cu inducția de 50&nbsp;mT se află un conductor de 20&nbsp;cm, perpendicular pe linii, prin care trece un curent de 4&nbsp;A. Determină forța electromagnetică.",
      cer: [{ l: F, u: "N", v: 0.04 }],
      indiciu: "Transformă mT în T și cm în m.",
      rez: { seDa: [`${B} = 50&nbsp;mT`, `${l} = 20&nbsp;cm`, `${I} = 4&nbsp;A`], si: [`${B} = 0,05&nbsp;T`, `${l} = 0,2&nbsp;m`], pasi: [`${F} = ${BIl} = 0,05&nbsp;T × 4&nbsp;A × 0,2&nbsp;m = 0,04&nbsp;N`], r: `${F} = 0,04&nbsp;N = 40&nbsp;mN` } },
    { id: "p3", nivel: 1, text: "Asupra unui conductor cu lungimea de 25&nbsp;cm, parcurs de un curent de 3&nbsp;A și perpendicular pe liniile de câmp, acționează o forță de 0,15&nbsp;N. Determină inducția câmpului magnetic.",
      cer: [{ l: B, u: "T", v: 0.2 }],
      indiciu: "B = F : (I · l).",
      rez: { seDa: [`${l} = 25&nbsp;cm`, `${I} = 3&nbsp;A`, `${F} = 0,15&nbsp;N`], si: [`${l} = 0,25&nbsp;m`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0,15&nbsp;N", "3&nbsp;A × 0,25&nbsp;m")} = 0,2&nbsp;T`], r: `${B} = 0,2&nbsp;T` } },
    { id: "p4", nivel: 2, text: "Un conductor de 8&nbsp;cm se află perpendicular pe liniile unui câmp magnetic cu inducția de 0,25&nbsp;T. Ce intensitate trebuie să aibă curentul, pentru ca forța electromagnetică să fie de 40&nbsp;mN?",
      cer: [{ l: I, u: "A", v: 2 }],
      indiciu: "Transformă mN în N și cm în m, apoi I = F : (B · l).",
      rez: { seDa: [`${l} = 8&nbsp;cm`, `${B} = 0,25&nbsp;T`, `${F} = 40&nbsp;mN`], si: [`${l} = 0,08&nbsp;m`, `${F} = 0,04&nbsp;N`], pasi: [`${I} = ${fr(F, `${B} · ${l}`)} = ${fr("0,04&nbsp;N", "0,25&nbsp;T × 0,08&nbsp;m")} = 2&nbsp;A`], r: `${I} = 2&nbsp;A` } },
    { id: "p5", nivel: 2, text: "Prin conductorul unui difuzor trece un curent de 6&nbsp;A, într-un câmp cu inducția de 0,5&nbsp;T. Asupra conductorului acționează o forță de 0,18&nbsp;N. Ce lungime are porțiunea de conductor aflată în câmp?",
      cer: [{ l: l, u: "m", v: 0.06 }],
      indiciu: "l = F : (B · I).",
      rez: { seDa: [`${I} = 6&nbsp;A`, `${B} = 0,5&nbsp;T`, `${F} = 0,18&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${l} = ${fr(F, `${B} · ${I}`)} = ${fr("0,18&nbsp;N", "0,5&nbsp;T × 6&nbsp;A")} = 0,06&nbsp;m`], r: `${l} = 0,06&nbsp;m = 6&nbsp;cm` } },
    { id: "p6", nivel: 3, text: `Un conductor orizontal cu masa de 5&nbsp;g și lungimea de 10&nbsp;cm este atârnat de două fire subțiri într-un câmp magnetic orizontal cu inducția de 0,25&nbsp;T, perpendicular pe conductor. Ce intensitate trebuie să aibă curentul, pentru ca forța electromagnetică, îndreptată în sus, să echilibreze greutatea conductorului? (${g10})`,
      cer: [{ l: G, u: "N", v: 0.05 }, { l: I, u: "A", v: 2 }],
      indiciu: "Calculează greutatea conductorului, apoi pune condiția F = G.",
      rez: { seDa: [`${m} = 5&nbsp;g`, `${l} = 10&nbsp;cm`, `${B} = 0,25&nbsp;T`, g10], si: [`${m} = 0,005&nbsp;kg`, `${l} = 0,1&nbsp;m`], pasi: [`${G} = ${m} · ${g} = 0,005&nbsp;kg × 10&nbsp;N/kg = 0,05&nbsp;N`, `${F} = ${G}, deci ${BIl} = ${G}`, `${I} = ${fr(G, `${B} · ${l}`)} = ${fr("0,05&nbsp;N", "0,25&nbsp;T × 0,1&nbsp;m")} = 2&nbsp;A`], r: `${G} = 0,05&nbsp;N; ${I} = 2&nbsp;A` } }
  ]
};

/* ===================== 4.4 ===================== */
T["4-4"] = {
  intro: "Ventilatorul, mașina de spălat, trotineta electrică și troleibuzul au ceva comun: în interiorul lor se rotește un motor electric. Afli cum forța electromagnetică pune în mișcare un cadru cu curent, ce rol are colectorul și de ce motoarele electrice sunt atât de folosite.",
  invata: [
    { t: "p", h: "Să așezăm între polii unui magnet un <b>cadru</b> dreptunghiular de sârmă, care se poate roti în jurul unei axe. Când prin cadru trece curent, asupra celor două laturi ale lui, perpendiculare pe liniile de câmp, acționează forțe electromagnetice. Curentul trece prin aceste laturi în <b>sensuri opuse</b>, deci și forțele au sensuri opuse: una împinge o latură în sus, cealaltă împinge cealaltă latură în jos. Cadrul începe să se rotească." },
    { t: "def", titlu: "Rotirea cadrului cu curent", h: "<p>Forțele care acționează asupra laturilor cadrului îl rotesc până când planul lui devine perpendicular pe liniile de câmp. În această poziție forțele doar întind cadrul, fără să-l mai rotească: este <b>poziția de echilibru</b>.</p><p>Cadrul rotește cel mai puternic când planul lui este paralel cu liniile de câmp, adică atunci când câmpul magnetic al cadrului este perpendicular pe câmpul magnetului.</p>" },
    { t: "p", h: "Ca rotirea să continue, după fiecare jumătate de rotație curentul din cadru trebuie să-și schimbe sensul. Atunci forțele își schimbă și ele sensul și împing cadrul mai departe, în același sens de rotație. Pentru aceasta se folosește <b>colectorul</b>." },
    { t: "def", titlu: "Motorul electric de curent continuu", h: "<p><b>Motorul electric</b> este dispozitivul care transformă energia electrică în energie mecanică, folosind acțiunea câmpului magnetic asupra conductoarelor parcurse de curent.</p><p>Părțile lui principale sunt: <b>statorul</b>, partea fixă, care creează câmpul magnetic (un magnet sau un electromagnet); <b>rotorul</b>, partea care se rotește, cu cadrele de sârmă; <b>colectorul</b>, format din două semiinele izolate, fixate pe axul rotorului; <b>periile</b>, două contacte fixe care alunecă pe colector și aduc curentul de la sursă. Colectorul schimbă sensul curentului în cadru la fiecare jumătate de rotație.</p>" },
    { t: "fig", id: "motorElectric", cap: "Modelul motorului electric de curent continuu. Apasă pe numere.",
      pts: [
        { x: 4, y: 40, t: "Statorul (magnetul)", d: "Partea fixă: creează câmpul magnetic, ale cărui linii merg de la polul N la polul S.", k: ["stat"] },
        { x: 44, y: 8, t: "Rotorul (cadrul)", d: "Cadrul de sârmă care se rotește în câmp. În motoarele reale sunt multe cadre, înfășurate pe un miez de fier.", k: ["rot"] },
        { x: 32, y: 60, t: "Forțele electromagnetice", d: "Pe laturile cadrului acționează forțe de sensuri opuse, care îl rotesc.", k: ["for"] },
        { x: 44, y: 64, t: "Colectorul", d: "Două semiinele fixate pe ax. La fiecare jumătate de rotație schimbă sensul curentului în cadru.", k: ["col"] },
        { x: 66, y: 78, t: "Periile", d: "Contacte fixe care apasă pe colector și aduc curentul de la sursă.", k: ["per"] }
      ] },
    { t: "sim", nume: "motorElectric" },
    { t: "stop", q: "Ce s-ar întâmpla dacă un motor de curent continuu nu ar avea colector, iar capetele cadrului ar fi legate direct la sursă?",
      opt: ["s-ar roti mai repede", "cadrul s-ar opri în poziția de echilibru, după câteva oscilații", "s-ar roti în sens opus", "ar funcționa la fel"], c: 1,
      ex: "Fără colector, după jumătate de rotație forțele ar începe să rotească cadrul înapoi. Cadrul ar oscila puțin și s-ar opri în poziția de echilibru.",
      indiciu: "Gândește-te ce fac forțele după ce cadrul trece de poziția de echilibru." },
    { t: "p", h: "Viteza de rotație a motorului se poate regla: ea crește când se mărește <b>intensitatea curentului</b> (de exemplu, cu un reostat) și când câmpul magnetic al statorului este mai puternic. Sensul de rotație se schimbă, dacă se schimbă sensul curentului sau polii magnetului." },
    { t: "def", titlu: "Avantajele motoarelor electrice", h: "<p>Motoarele electrice nu ard combustibil și nu poluează aerul acolo unde lucrează. Pornesc imediat, sunt silențioase, se construiesc de orice putere, de la fracțiuni de watt (ceasuri, telefoane) la mii de kilowați (locomotive), și au un <b>randament</b> mare, de 80 – 95&nbsp;%, mult mai mare decât motoarele termice.</p>" },
    { t: "fbox", titlu: "randamentului motorului", f: `${eta} = ${fr(Pu, Pw)}`, q: ["etm", "Pu", "Pe"],
      forme: { Pu: `${Pu} = ${eta} · ${Pw}`, Pe: `${Pw} = ${fr(Pu, eta)}` },
      nota: `Puterea consumată de motor este ${Pw} = ${U} · ${I}. Randamentul se scrie adesea în procente: η = 0,9 înseamnă 90&nbsp;%.` },
    { t: "exemplu", enunt: "Motorul unei mașini de spălat este legat la tensiunea de 220&nbsp;V, iar intensitatea curentului este de 2&nbsp;A. Puterea utilă a motorului este de 374&nbsp;W. Determină puterea consumată și randamentul motorului.",
      seDa: [`${U} = 220&nbsp;V`, `${I} = 2&nbsp;A`, `${Pu} = 374&nbsp;W`], si: ["datele sunt în SI"],
      pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 2&nbsp;A = 440&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("374&nbsp;W", "440&nbsp;W")} = 0,85`], r: `${Pw} = 440&nbsp;W; ${eta} = 0,85 = 85&nbsp;%` },
    { t: "ist", imgs: [["img/savant-faraday.webp", "Michael Faraday"], ["img/savant-jacobi.webp", "Boris Jacobi"]], titlu: "Din istorie", h: "În 1821 <b>Michael Faraday</b> a arătat că un conductor cu curent se poate roti în jurul unui magnet. Primul motor electric folosit în practică a fost construit în 1834 de <b>Boris Jacobi</b>; în 1838 un motor al lui a pus în mișcare o barcă cu 12 pasageri pe râul Neva. În 1837 americanul <b>Thomas Davenport</b> a primit primul brevet pentru un motor electric. În 1886 <b>Frank Sprague</b> a construit un motor de curent continuu care își păstra viteza la orice încărcare și a pus bazele tramvaiului electric." },
    { t: "ext", titlu: "Pentru curioși", h: "Rotorul unui motor real are multe cadre, înfășurate în canale pe un miez de fier, iar colectorul are tot atâtea perechi de lamele. Așa, în orice moment există un cadru pe care forțele îl rotesc puternic, iar motorul se rotește uniform. În motoarele moderne „fără perii”, colectorul este înlocuit de un circuit electronic care schimbă singur sensul curentului." },
    { t: "exp", titlu: "Experimentează acasă", h: "Caută prin casă aparate care au motor electric: ventilatorul, uscătorul de păr, mixerul, aspiratorul, mașina de spălat, jucăriile. Pentru fiecare, scrie puterea de pe etichetă și ce lucru mecanic face motorul. Care aparat are motorul cel mai puternic?" },
    { t: "ret", titlu: "Reține", h: `<p>Un cadru cu curent, aflat în câmp magnetic, se rotește sub acțiunea forțelor electromagnetice. Colectorul schimbă sensul curentului la fiecare jumătate de rotație.</p><p>Motorul electric transformă energia electrică în energie mecanică. Părți: statorul, rotorul, colectorul, periile.</p><p>${Pw} = ${U} · ${I}; ${eta} = ${fr(Pu, Pw)}. Motoarele electrice au randament mare, de 80 – 95&nbsp;%.</p>` },
    { t: "marimi", lista: ["Fe", "Pe", "Pu", "etm"] },
    { t: "concepte", lista: ["motor electric", "statorul", "rotorul", "colectorul", "periile", "randamentul motorului"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce transformare de energie are loc în motorul electric?",
      opt: ["energia mecanică în energie electrică", "energia electrică în energie mecanică", "energia termică în energie electrică", "energia luminoasă în energie mecanică"], c: 1,
      ex: "Motorul electric transformă energia electrică în energie mecanică." },
    { id: "q2", tip: "comp", text: "Partea fixă a motorului electric, care creează câmpul magnetic, se numește ___.", c: ["stator", "statorul"], ex: "Partea fixă este statorul, partea care se rotește este rotorul." },
    { id: "q3", tip: "unic", text: "Care este rolul colectorului?",
      opt: ["mărește tensiunea", "schimbă sensul curentului în cadru la fiecare jumătate de rotație", "răcește motorul", "creează câmpul magnetic"], c: 1,
      ex: "Colectorul schimbă sensul curentului în cadru, ca forțele să rotească cadrul mereu în același sens." },
    { id: "q4", tip: "af", text: "Asupra celor două laturi ale cadrului, perpendiculare pe liniile de câmp, acționează forțe de același sens.", c: false,
      ex: "Fals. Curentul trece prin laturi în sensuri opuse, deci și forțele au sensuri opuse și rotesc cadrul." },
    { id: "q5", tip: "pot", text: "Potrivește partea motorului cu rolul ei.",
      st: ["rotorul", "periile", "statorul"], dr: ["creează câmpul magnetic", "se rotește în câmp", "aduc curentul la colector"], c: [1, 2, 0] },
    { id: "q6", tip: "mult", text: "Bifează metodele prin care se poate schimba sensul de rotație al unui motor de curent continuu.",
      opt: ["schimbarea sensului curentului", "schimbarea polilor magnetului", "mărirea tensiunii", "schimbarea simultană a sensului curentului și a polilor"], c: [0, 1],
      ex: "O singură inversare schimbă sensul forțelor. Două inversări deodată lasă rotația în același sens." },
    { id: "q7", tip: "af", text: "Motoarele electrice au, de obicei, un randament mai mare decât motoarele termice.", c: true,
      ex: "Adevărat: 80 – 95&nbsp;% la motoarele electrice, față de 25 – 40&nbsp;% la cele termice." },
    { id: "q8", tip: "comp", text: "Un motor consumă 500&nbsp;W și dă o putere utilă de 450&nbsp;W. Randamentul lui este de ___ %.", num: true, c: [90], ex: "η = 450&nbsp;W : 500&nbsp;W = 0,9 = 90&nbsp;%." },
    { id: "q9", tip: "unic", text: "Cum se poate mări viteza de rotație a unui motor de jucărie?",
      opt: ["se micșorează curentul", "se mărește intensitatea curentului", "se scoate colectorul", "se întoarce bateria"], c: 1,
      ex: "Forțele electromagnetice cresc cu intensitatea curentului, iar motorul se rotește mai repede. Întoarcerea bateriei schimbă doar sensul de rotație." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Latura unui cadru, cu lungimea de 5&nbsp;cm, se află perpendicular pe liniile unui câmp magnetic cu inducția de 0,2&nbsp;T. Prin cadru trece un curent de 3&nbsp;A. Ce forță acționează asupra laturii?",
      cer: [{ l: F, u: "N", v: 0.03 }],
      indiciu: "F = B · I · l, cu l în metri.",
      rez: { seDa: [`${l} = 5&nbsp;cm`, `${B} = 0,2&nbsp;T`, `${I} = 3&nbsp;A`], si: [`${l} = 0,05&nbsp;m`], pasi: [`${F} = ${BIl} = 0,2&nbsp;T × 3&nbsp;A × 0,05&nbsp;m = 0,03&nbsp;N`], r: `${F} = 0,03&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Motorul unei bormașini cu acumulator funcționează la tensiunea de 12&nbsp;V, iar curentul prin el este de 2&nbsp;A. Ce putere consumă motorul?",
      cer: [{ l: Pw, u: "W", v: 24 }],
      indiciu: "P = U · I.",
      rez: { seDa: [`${U} = 12&nbsp;V`, `${I} = 2&nbsp;A`], si: ["datele sunt în SI"], pasi: [`${Pw} = ${U} · ${I} = 12&nbsp;V × 2&nbsp;A = 24&nbsp;W`], r: `${Pw} = 24&nbsp;W` } },
    { id: "p3", nivel: 1, text: "Un motor electric cu puterea de 1,2&nbsp;kW funcționează 10&nbsp;min. Ce lucru efectuează curentul electric în motor?",
      cer: [{ l: L, u: "J", v: 720000 }],
      indiciu: "Transformă puterea în wați și timpul în secunde, apoi L = P · t.",
      rez: { seDa: [`${Pw} = 1,2&nbsp;kW`, `${t} = 10&nbsp;min`], si: [`${Pw} = 1200&nbsp;W`, `${t} = 600&nbsp;s`], pasi: [`${L} = ${Pw} · ${t} = 1200&nbsp;W × 600&nbsp;s = 720&nbsp;000&nbsp;J`], r: `${L} = 720&nbsp;000&nbsp;J = 720&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "Motorul unui aspirator este legat la tensiunea de 220&nbsp;V, iar curentul prin el este de 5&nbsp;A. Puterea utilă a motorului este de 990&nbsp;W. Determină randamentul motorului, în procente.",
      cer: [{ l: eta, u: "%", v: 90 }],
      indiciu: "Calculează întâi puterea consumată P = U · I, apoi η = Pu : P.",
      rez: { seDa: [`${U} = 220&nbsp;V`, `${I} = 5&nbsp;A`, `${Pu} = 990&nbsp;W`], si: ["datele sunt în SI"], pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 5&nbsp;A = 1100&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("990&nbsp;W", "1100&nbsp;W")} = 0,9 = 90&nbsp;%`], r: `${eta} = 90&nbsp;%` } },
    { id: "p5", nivel: 2, text: "Motorul unei mașinuțe de jucărie funcționează la 4,5&nbsp;V și consumă un curent de 0,4&nbsp;A. Randamentul lui este de 75&nbsp;%. Determină puterea consumată și puterea utilă.",
      cer: [{ l: Pw, u: "W", v: 1.8 }, { l: Pu, u: "W", v: 1.35 }],
      indiciu: "P = U · I, apoi Pu = η · P, cu η = 0,75.",
      rez: { seDa: [`${U} = 4,5&nbsp;V`, `${I} = 0,4&nbsp;A`, `${eta} = 75&nbsp;%`], si: [`${eta} = 0,75`], pasi: [`${Pw} = ${U} · ${I} = 4,5&nbsp;V × 0,4&nbsp;A = 1,8&nbsp;W`, `${Pu} = ${eta} · ${Pw} = 0,75 × 1,8&nbsp;W = 1,35&nbsp;W`], r: `${Pw} = 1,8&nbsp;W; ${Pu} = 1,35&nbsp;W` } },
    { id: "p6", nivel: 3, text: `Un troliu electric ridică uniform o încărcătură cu masa de 100&nbsp;kg la înălțimea de 12&nbsp;m în 30&nbsp;s. Motorul troliului este legat la 220&nbsp;V, iar curentul prin el este de 2,5&nbsp;A. Determină puterea utilă și randamentul motorului. (${g10})`,
      cer: [{ l: Pu, u: "W", v: 400 }, { l: eta, u: "%", v: 72.73 }],
      indiciu: "Lucrul util este lucrul de ridicare: L = m · g · h. Puterea utilă: Pu = L : t. Puterea consumată: P = U · I.",
      rez: { seDa: [`${m} = 100&nbsp;kg`, `${h} = 12&nbsp;m`, `${t} = 30&nbsp;s`, `${U} = 220&nbsp;V`, `${I} = 2,5&nbsp;A`, g10], si: ["datele sunt în SI"], pasi: [`Lucrul util: L<sub>u</sub> = ${m} · ${g} · ${h} = 100&nbsp;kg × 10&nbsp;N/kg × 12&nbsp;m = 12&nbsp;000&nbsp;J`, `${Pu} = ${fr("L<sub>u</sub>", t)} = ${fr("12&nbsp;000&nbsp;J", "30&nbsp;s")} = 400&nbsp;W`, `${Pw} = ${U} · ${I} = 220&nbsp;V × 2,5&nbsp;A = 550&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("400&nbsp;W", "550&nbsp;W")} ≈ 0,727 ≈ 72,7&nbsp;%`], r: `${Pu} = 400&nbsp;W; ${eta} ≈ 72,7&nbsp;%` } }
  ]
};
})();

/* ===================== Rezumatul și evaluarea capitolului IV ===================== */
(() => {
const P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, Fa, G, I, l, m, g, U, Pw, Pu, eta, t, L] = ["Bm", "Fe", "Fa", "Gw", "Ie", "lc", "mc", "g", "Ue", "Pe", "Pu", "etm", "te", "Le"].map((k) => q(k));
const BIl = `${B} · ${I} · ${l}`;

P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Rezumatul capitolului IV",
  cartonase: [
    ["Efectul magnetic al curentului", "Un conductor parcurs de curent rotește acul magnetic din apropiere (Oersted, 1820): în jurul curentului există un câmp magnetic."],
    ["Câmpul magnetic", "Formă a materiei din jurul magneților și al curenților, prin care se transmite acțiunea magnetică. Se descoperă cu acul magnetic sau cu pilitura de fier."],
    ["Liniile de câmp", "Linii închise, la care acul magnetic este tangent. În afara magnetului ies din polul N și intră în polul S. Unde sunt mai dese, câmpul este mai puternic."],
    ["Inducția magnetică B", "Mărime vectorială ce caracterizează câmpul; vectorul este tangent la linia de câmp. Unitatea: tesla, 1&nbsp;T = 1&nbsp;N : (A·m)."],
    ["Conductorul drept", "Liniile de câmp sunt cercuri concentrice în jurul firului. Sensul lor: regula mâinii drepte (degetul mare în sensul curentului)."],
    ["Bobina și solenoidul", "Câmpul bobinei seamănă cu al unui magnet bară. Degetele mâinii drepte pe sensul curentului din spire, degetul mare arată polul nord."],
    ["Electromagnetul", "Bobină cu miez de fier parcursă de curent. Forța de atracție crește cu intensitatea curentului și cu numărul de spire."],
    ["Aplicațiile electromagneților", "Macaraua electromagnetică, releul (curent mic comandă un curent mare), soneria, difuzorul, încuietorile electromagnetice."],
    ["Forța electromagnetică", "Acționează asupra conductorului cu curent din câmp magnetic. Sensul: regula mâinii stângi. Pentru conductorul perpendicular pe linii: F = B · I · l."],
    ["Motorul electric", "Transformă energia electrică în energie mecanică. Părți: statorul, rotorul, colectorul și periile. Colectorul schimbă sensul curentului la fiecare jumătate de rotație."]
  ],
  formule: [
    ["Forța electromagnetică", `${F} = ${BIl}`, "N"],
    ["Inducția magnetică", `${B} = ${fr(F, `${I} · ${l}`)}`, "T"],
    ["Greutatea corpului ținut de electromagnet", `${G} = ${m} · ${g}`, "N"],
    ["Puterea consumată de motor", `${Pw} = ${U} · ${I}`, "W"],
    ["Randamentul motorului", `${eta} = ${fr(Pu, Pw)}`, "–"]
  ],
  obiective: [
    "Pot descrie experimentul lui Oersted și pot explica ce este câmpul magnetic.",
    "Pot desena liniile câmpului magnetic al unui magnet bară, al unui conductor drept și al unei bobine.",
    "Pot afla cu regula mâinii drepte sensul liniilor de câmp și polii unei bobine.",
    "Pot explica de ce depinde forța de atracție a unui electromagnet și pot da exemple de aplicații.",
    "Pot afla cu regula mâinii stângi sensul forței electromagnetice.",
    "Pot calcula forța electromagnetică, inducția magnetică, intensitatea curentului și lungimea conductorului cu F = B · I · l.",
    "Pot explica funcționarea motorului electric și rolul colectorului.",
    "Pot calcula puterea consumată și randamentul unui motor electric."
  ],
  exemple: [
    { niv: "usor", text: "Un conductor de 30&nbsp;cm, perpendicular pe liniile unui câmp cu inducția de 0,1&nbsp;T, este parcurs de un curent de 5&nbsp;A. Ce forță acționează asupra lui?",
      rez: { seDa: [`${l} = 30&nbsp;cm`, `${B} = 0,1&nbsp;T`, `${I} = 5&nbsp;A`], si: [`${l} = 0,3&nbsp;m`], pasi: [`${F} = ${BIl} = 0,1&nbsp;T × 5&nbsp;A × 0,3&nbsp;m = 0,15&nbsp;N`], r: `${F} = 0,15&nbsp;N` } },
    { niv: "usor", text: "Un electromagnet ține atârnată o piesă de fier cu masa de 8&nbsp;kg. Ce forță de atracție dezvoltă cel puțin? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 8&nbsp;kg`, "g = 10&nbsp;N/kg"], si: ["datele sunt în SI"], pasi: [`${Fa} = ${G} = ${m} · ${g} = 8&nbsp;kg × 10&nbsp;N/kg = 80&nbsp;N`], r: `${Fa} ≥ 80&nbsp;N` } },
    { niv: "mediu", text: "Asupra unui conductor de 15&nbsp;cm, parcurs de un curent de 4&nbsp;A și perpendicular pe liniile de câmp, acționează o forță de 48&nbsp;mN. Determină inducția câmpului magnetic.",
      rez: { seDa: [`${l} = 15&nbsp;cm`, `${I} = 4&nbsp;A`, `${F} = 48&nbsp;mN`], si: [`${l} = 0,15&nbsp;m`, `${F} = 0,048&nbsp;N`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0,048&nbsp;N", "4&nbsp;A × 0,15&nbsp;m")} = 0,08&nbsp;T`], r: `${B} = 0,08&nbsp;T = 80&nbsp;mT` } },
    { niv: "mediu", text: "Un motor electric legat la 24&nbsp;V consumă un curent de 5&nbsp;A și are randamentul de 80&nbsp;%. Ce putere utilă dezvoltă?",
      rez: { seDa: [`${U} = 24&nbsp;V`, `${I} = 5&nbsp;A`, `${eta} = 80&nbsp;%`], si: [`${eta} = 0,8`], pasi: [`${Pw} = ${U} · ${I} = 24&nbsp;V × 5&nbsp;A = 120&nbsp;W`, `${Pu} = ${eta} · ${Pw} = 0,8 × 120&nbsp;W = 96&nbsp;W`], r: `${Pu} = 96&nbsp;W` } },
    { niv: "avansat", text: "Un conductor cu masa de 10&nbsp;g și lungimea de 20&nbsp;cm stă orizontal, atârnat de două fire, într-un câmp magnetic orizontal de 0,5&nbsp;T, perpendicular pe el. Ce curent trebuie să treacă prin conductor, ca firele să nu mai fie întinse? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 10&nbsp;g`, `${l} = 20&nbsp;cm`, `${B} = 0,5&nbsp;T`, "g = 10&nbsp;N/kg"], si: [`${m} = 0,01&nbsp;kg`, `${l} = 0,2&nbsp;m`], pasi: [`Firele nu sunt întinse dacă forța electromagnetică, îndreptată în sus, este egală cu greutatea: ${F} = ${G}.`, `${G} = ${m} · ${g} = 0,01&nbsp;kg × 10&nbsp;N/kg = 0,1&nbsp;N`, `${I} = ${fr(G, `${B} · ${l}`)} = ${fr("0,1&nbsp;N", "0,5&nbsp;T × 0,2&nbsp;m")} = 1&nbsp;A`], r: `${I} = 1&nbsp;A` } },
    { niv: "avansat", text: "Un lift cu masa de 500&nbsp;kg urcă uniform 15&nbsp;m în 25&nbsp;s. Motorul liftului funcționează la 380&nbsp;V, iar curentul prin el este de 10&nbsp;A. Determină randamentul motorului. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 500&nbsp;kg`, "h = 15&nbsp;m", `${t} = 25&nbsp;s`, `${U} = 380&nbsp;V`, `${I} = 10&nbsp;A`], si: ["datele sunt în SI"], pasi: ["Lucrul util: L<sub>u</sub> = m · g · h = 500 × 10 × 15 = 75&nbsp;000&nbsp;J", `${Pu} = ${fr("L<sub>u</sub>", t)} = ${fr("75&nbsp;000&nbsp;J", "25&nbsp;s")} = 3000&nbsp;W`, `${Pw} = ${U} · ${I} = 380&nbsp;V × 10&nbsp;A = 3800&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("3000&nbsp;W", "3800&nbsp;W")} ≈ 0,79`], r: `${eta} ≈ 79&nbsp;%` } }
  ]
};

P["c4-evaluare"] = {
  tip: "evaluare", cap: "c4", titlu: "Evaluare sumativă · Capitolul IV", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Vectorul inducției magnetice este ___ la linia de câmp.", c: ["tangent"] },
        { text: "Bobina cu miez de fier prin care trece curent se numește ___ .", c: ["electromagnet", "electromagnetul"] },
        { text: "În motorul electric, partea care schimbă sensul curentului în cadru la fiecare jumătate de rotație se numește ___ .", c: ["colector", "colectorul"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu o unitate în care se poate exprima.",
      st: [`Inducția magnetică ${B}`, `Forța electromagnetică ${F}`, `Lungimea conductorului ${l}`, `Intensitatea curentului ${I}`], dr: ["mA", "cm", "mT", "mN"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "În afara magnetului, liniile câmpului magnetic ies din polul nord și intră în polul sud.", c: true },
        { text: "Sensul forței electromagnetice se află cu regula mâinii drepte.", c: false },
        { text: "Forța de atracție a electromagnetului crește cu numărul de spire ale bobinei.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un electromagnet ține atârnată o încărcătură cu forța de atracție de 900&nbsp;N. Ce masă are încărcătura? (g = 10&nbsp;N/kg)",
      cer: [{ l: m, u: "kg", v: 90, p: 3 }],
      rez: { seDa: [`${Fa} = 900&nbsp;N`, "g = 10&nbsp;N/kg"], si: ["datele sunt în SI"], pasi: [`${G} = ${Fa} = 900&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("900&nbsp;N", "10&nbsp;N/kg")} = 90&nbsp;kg`], r: `${m} = 90&nbsp;kg` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un conductor de 12&nbsp;cm, perpendicular pe liniile unui câmp magnetic cu inducția de 0,5&nbsp;T, este parcurs de un curent de 3&nbsp;A. Determină forța electromagnetică. Ce forță va acționa, dacă intensitatea curentului se micșorează de 2 ori, iar inducția se mărește de 4 ori?",
      cer: [{ l: F, u: "N", v: 0.18, p: 2 }, { l: `${F}<sub>2</sub>`, u: "N", v: 0.36, p: 2 }],
      rez: { seDa: [`${l} = 12&nbsp;cm`, `${B} = 0,5&nbsp;T`, `${I} = 3&nbsp;A`], si: [`${l} = 0,12&nbsp;m`], pasi: [`${F} = ${BIl} = 0,5&nbsp;T × 3&nbsp;A × 0,12&nbsp;m = 0,18&nbsp;N`, `${F}<sub>2</sub> = 4${B} · ${fr(I, "2")} · ${l} = 2 · ${F} = 2 × 0,18&nbsp;N = 0,36&nbsp;N`], r: `${F} = 0,18&nbsp;N; ${F}<sub>2</sub> = 0,36&nbsp;N` } },
    { id: "e6", pct: 4, tip: "prob", text: "Asupra unui conductor de 20&nbsp;cm, perpendicular pe liniile de câmp, acționează o forță de 60&nbsp;mN când curentul este de 1,5&nbsp;A. Determină inducția câmpului magnetic și forța care ar acționa la un curent de 4&nbsp;A.",
      cer: [{ l: B, u: "T", v: 0.2, p: 2 }, { l: `${F}<sub>2</sub>`, u: "N", v: 0.16, p: 2 }],
      rez: { seDa: [`${l} = 20&nbsp;cm`, `${F} = 60&nbsp;mN`, `${I} = 1,5&nbsp;A`, `${I}<sub>2</sub> = 4&nbsp;A`], si: [`${l} = 0,2&nbsp;m`, `${F} = 0,06&nbsp;N`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0,06&nbsp;N", "1,5&nbsp;A × 0,2&nbsp;m")} = 0,2&nbsp;T`, `${F}<sub>2</sub> = ${B} · ${I}<sub>2</sub> · ${l} = 0,2&nbsp;T × 4&nbsp;A × 0,2&nbsp;m = 0,16&nbsp;N`], r: `${B} = 0,2&nbsp;T; ${F}<sub>2</sub> = 0,16&nbsp;N` } },
    { id: "e7", pct: 4, tip: "prob", text: "Motorul unui ventilator este legat la tensiunea de 220&nbsp;V, iar curentul prin el este de 0,25&nbsp;A. Puterea utilă a motorului este de 44&nbsp;W. Determină puterea consumată și randamentul motorului, în procente.",
      cer: [{ l: Pw, u: "W", v: 55, p: 2 }, { l: eta, u: "%", v: 80, p: 2 }],
      rez: { seDa: [`${U} = 220&nbsp;V`, `${I} = 0,25&nbsp;A`, `${Pu} = 44&nbsp;W`], si: ["datele sunt în SI"], pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 0,25&nbsp;A = 55&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("44&nbsp;W", "55&nbsp;W")} = 0,8 = 80&nbsp;%`], r: `${Pw} = 55&nbsp;W; ${eta} = 80&nbsp;%` } }
  ]
};
})();
