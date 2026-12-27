/* Capitolul 3. Statica fluidelor (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); în probleme g = 10 N/kg, dacă nu se spune altfel.
   Forțele de presiune se desenează cu originea în punctul de aplicație, perpendicular pe suprafață. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const F1 = q("F", "<i>F</i><sub>1</sub>"), F2 = q("F", "<i>F</i><sub>2</sub>");
const S1 = q("S", "<i>S</i><sub>1</sub>"), S2 = q("S", "<i>S</i><sub>2</sub>");
const p1 = q("p", "<i>p</i><sub>1</sub>"), p2 = q("p", "<i>p</i><sub>2</sub>");
const h1 = q("h", "<i>h</i><sub>1</sub>"), h2 = q("h", "<i>h</i><sub>2</sub>");
const r1 = q("rho", "<i>ρ</i><sub>1</sub>"), r2 = q("rho", "<i>ρ</i><sub>2</sub>");
const [p, Fn, S, h, rho, g, FA, Vd, Vc, rl, rc, P1, P2, p0, G, m, V] = ["p", "Fn", "S", "h", "rho", "g", "FA", "Vd", "Vc", "rhol", "rhoc", "P1", "P2", "p0", "G", "m", "V"].map((k) => q(k));
const g10 = `${g} = 10&nbsp;N/kg`;

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "De ce te afunzi în zăpadă când mergi în ghete, dar nu și când mergi pe schiuri? Apeși pe zăpadă cu aceeași forță, dar aceasta se distribuie pe arii diferite. Afli ce este presiunea, cum se calculează și cum o putem mări sau micșora.",
  invata: [
    { t: "p", h: "Așază o cărămidă pe nisip, mai întâi pe fața cea mai mare, apoi pe fața cea mai mică. Cărămida apasă de fiecare dată cu aceeași forță, egală cu ponderea ei. Totuși, urma lăsată pe fața mică este mult mai adâncă. Rezultatul acțiunii unei forțe nu depinde numai de valoarea ei, ci și de <b>aria suprafeței</b> asupra căreia acționează: cu cât aria este mai mică, cu atât efectul este mai pronunțat." },
    { t: "fig", id: "apasare", foto: "img/t31-apasare.webp", h: 668, cap: "Aceeași cărămidă, așezată pe fețe diferite, apasă nisipul cu aceeași forță, dar lasă urme diferite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.8, y: 47, t: "Fața mare", d: "Forța de apăsare se distribuie pe o arie mare. Fiecărei porțiuni de nisip îi revine o forță mică, de aceea urma este puțin adâncă.", k: ["mare"] },
        { x: 75, y: 20, t: "Fața mică", d: "Aceeași forță se distribuie pe o arie de câteva ori mai mică. Presiunea este mai mare, iar cărămida se afundă mai mult.", k: ["mica"] },
        { x: 38, y: 85, t: "Forța de apăsare normală", d: "Forța cu care cărămida apasă pe nisip este aplicată nisipului, pe suprafața de contact, și este orientată perpendicular pe această suprafață. Pentru un corp așezat pe un suport orizontal ea este egală cu ponderea corpului.", k: ["forta"] }
      ] },
    { t: "p", h: `Pentru a caracteriza efectul unei forțe care acționează perpendicular pe o suprafață se folosește o mărime fizică nouă, <span class="gl" data-d="Mărimea fizică egală cu raportul dintre forța care acționează perpendicular pe suprafață și aria acestei suprafețe.">presiunea</span>.` },
    { t: "def", titlu: "Presiunea", h: `<p><b>Presiunea</b> ${p} este mărimea fizică scalară egală cu raportul dintre valoarea forței ce acționează perpendicular pe suprafață și aria acestei suprafețe.</p><p>Forța care acționează perpendicular pe suprafață se numește <b>forță de apăsare normală</b> ${Fn}.</p>` },
    { t: "fbox", titlu: "presiunii", f: `${p} = ${fr(Fn, S)}`, q: ["p", "Fn", "S"],
      forme: { Fn: `${Fn} = ${p} · ${S}`, S: `${S} = ${fr(Fn, p)}` }, nota: "Aria se exprimă în metri pătrați: 1&nbsp;cm² = 0,0001&nbsp;m², 1&nbsp;mm² = 0,000001&nbsp;m²." },
    { t: "def", titlu: "Unitatea presiunii", h: `<p>Unitatea presiunii în SI este <b>pascalul</b> (Pa): [${p}] = ${fr("[" + Fn + "]", "[" + S + "]")} = ${fr("N", "m²")} = Pa.</p><p><b>1&nbsp;Pa</b> este presiunea exercitată de o forță de 1&nbsp;N care acționează perpendicular pe o suprafață cu aria de 1&nbsp;m².</p><p>Multiplii folosiți des: 1&nbsp;hPa = 100&nbsp;Pa (hectopascal), 1&nbsp;kPa = 1000&nbsp;Pa (kilopascal), 1&nbsp;MPa = 1&nbsp;000&nbsp;000&nbsp;Pa (megapascal). În practică se mai folosesc: 1&nbsp;bar = 100&nbsp;000&nbsp;Pa și 1&nbsp;mm Hg ≈ 133,3&nbsp;Pa.</p>` },
    { t: "ist", img: "img/savant-pascal.webp", sursa: "Blaise Pascal, portret", titlu: "Blaise Pascal (1623–1662)", h: "Savant francez, matematician, fizician și inventator. A studiat presiunea lichidelor și a aerului, a formulat legea care îi poartă numele și a arătat că presiunea atmosferică scade cu altitudinea. A susținut că la baza fizicii trebuie să stea experimentul. Unitatea presiunii poartă numele lui." },
    { t: "stop", q: "Cât face 2,5&nbsp;kPa în pascali?",
      opt: ["25&nbsp;Pa", "250&nbsp;Pa", "2500&nbsp;Pa", "25&nbsp;000&nbsp;Pa"], c: 2,
      ex: "1&nbsp;kPa = 1000&nbsp;Pa, deci 2,5&nbsp;kPa = 2,5 × 1000&nbsp;Pa = 2500&nbsp;Pa.",
      indiciu: "Prefixul „kilo” înseamnă de 1000 de ori mai mult." },
    { t: "p", h: "Din formula presiunii se vede că presiunea se poate schimba în două moduri: schimbând forța de apăsare sau schimbând aria suprafeței de contact. În tehnică și în natură se folosesc ambele căi." },
    { t: "fig", id: "aria", foto: "img/t31-aria.webp", h: 848, cap: "Uneori presiunea trebuie micșorată, alteori mărită. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 5, y: 42, t: "Schiurile", d: "Au o arie mare. Greutatea schiorului se distribuie pe o suprafață mare, presiunea pe zăpadă este mică și schiorul nu se afundă.", k: ["schi"] },
        { x: 94.5, y: 42, t: "Șenilele tractorului", d: "Șenilele măresc aria de contact cu solul. Tractorul greu poate merge pe teren moale fără să se împotmolească.", k: ["senile"] },
        { x: 5, y: 68, t: "Lama cuțitului", d: "Muchia ascuțită are o arie foarte mică. Cu o forță mică obținem o presiune foarte mare, care taie materialul.", k: ["cutit"] },
        { x: 94.5, y: 68, t: "Vârful cuiului", d: "Vârful are o arie de sute de ori mai mică decât capul cuiului. Presiunea sub vârf este foarte mare, iar cuiul pătrunde ușor în lemn.", k: ["cui"] }
      ] },
    { t: "def", titlu: "Mărirea și micșorarea presiunii", h: "<p>Pentru <b>a micșora presiunea</b>, mărim aria suprafeței de contact: schiuri, roți late la camioane, șenile, traverse sub șinele de cale ferată, fundații late la clădiri, bretele late la rucsac.</p><p>Pentru <b>a mări presiunea</b>, micșorăm aria suprafeței de contact: ascuțim cuțitele, foarfecele, acele, burghiele; animalele au colți și gheare ascuțite.</p>" },
    { t: "sim", nume: "presiune" },
    { t: "stop", q: "Fața cea mai mare a unei cărămizi are aria 0,02&nbsp;m², iar fața cea mai mică are 0,005&nbsp;m². De câte ori este mai mare presiunea când cărămida stă pe fața mică?",
      opt: ["de 2 ori", "de 4 ori", "de 10 ori", "presiunea este aceeași"], c: 1,
      ex: "Forța de apăsare rămâne aceeași, iar aria scade de 0,02 : 0,005 = 4 ori. Deci presiunea crește de 4 ori.",
      indiciu: "Forța este aceeași. Compară ariile." },
    { t: "exemplu", enunt: "Un patinator cu masa de 54&nbsp;kg stă pe ambele patine. Lama fiecărei patine are lungimea de 30&nbsp;cm și lățimea de 4&nbsp;mm. Ce presiune exercită patinatorul asupra gheții? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 54&nbsp;kg`, "lungimea lamei a = 30&nbsp;cm", "lățimea lamei b = 4&nbsp;mm", "2 patine", g10], si: ["a = 0,3&nbsp;m", "b = 0,004&nbsp;m"],
      pasi: [`Aria de contact: ${S} = 2 · a · b = 2 × 0,3&nbsp;m × 0,004&nbsp;m = 0,0024&nbsp;m²`, `Forța de apăsare este egală cu ponderea: ${Fn} = ${m} · ${g} = 54&nbsp;kg × 10&nbsp;N/kg = 540&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("540&nbsp;N", "0,0024&nbsp;m²")} = 225&nbsp;000&nbsp;Pa = 225&nbsp;kPa`],
      r: `${p} = 225&nbsp;kPa` },
    { t: "fig", id: "foto-patine", foto: "img/t31-patine.webp", alt: "Patinele din exemplu: toată greutatea apasă pe două lame înguste.", cap: "Patinele din exemplu: toată greutatea apasă pe două lame înguste. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55, y: 88, t: "Lungimea lamei", d: "a = 30&nbsp;cm = 0,3&nbsp;m.", k: ["a"] },
        { x: 72, y: 62, t: "Forța de apăsare", d: "Fiecare patină preia jumătate din cei 540&nbsp;N, adică 270&nbsp;N.", k: ["f"] },
        { x: 9, y: 60, t: "Lățimea lamei", d: "b este de numai 4&nbsp;mm. Cele două lame ating gheața pe 0,0024&nbsp;m², deci presiunea este mare: 225&nbsp;kPa.", k: ["b"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Ține un creion ascuțit între degetele mari ale celor două mâini și apasă ușor cu ambele degete spre el. Forțele cu care apeși sunt egale, dar ce deget simți mai tare? Explică de ce. Apoi pune o carte pe o bucată de aluat sau de plastilină: o dată culcată, o dată în picioare. Compară urmele." },
    { t: "ret", titlu: "Reține", h: `<p>Presiunea arată cât de mare este forța care acționează perpendicular pe fiecare unitate de arie: ${p} = ${fr(Fn, S)}; [${p}] = Pa = N/m².</p><p>La aceeași forță, presiunea este cu atât mai mare cu cât aria suprafeței de contact este mai mică.</p>` },
    { t: "marimi", lista: ["p", "Fn", "S"] },
    { t: "concepte", lista: ["presiune", "forță de apăsare normală", "aria suprafeței", "pascal", "kilopascal", "micșorarea presiunii", "mărirea presiunii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce mărime fizică arată cât de mare este forța care apasă perpendicular pe fiecare unitate de arie?",
      opt: ["forța", "presiunea", "masa", "aria"], c: 1, ex: "Presiunea: p = F<sub>n</sub> : S." },
    { id: "q2", tip: "comp", text: "Unitatea presiunii în SI se numește ___ .", c: ["pascal", "pascalul", "pa"], ex: "[p] = Pa (pascal), 1&nbsp;Pa = 1&nbsp;N/m²." },
    { id: "q3", tip: "comp", text: "1,5&nbsp;kPa = ___ Pa", num: true, c: [1500], ex: "1&nbsp;kPa = 1000&nbsp;Pa, deci 1,5&nbsp;kPa = 1500&nbsp;Pa." },
    { id: "q4", tip: "af", text: "La aceeași forță de apăsare, presiunea este cu atât mai mare cu cât aria suprafeței de contact este mai mică.", c: true, ex: "Adevărat: aria este la numitorul formulei p = F<sub>n</sub> : S." },
    { id: "q5", tip: "af", text: "Presiunea este o mărime fizică vectorială.", c: false, ex: "Fals. Presiunea este o mărime scalară: are doar valoare numerică și unitate de măsură." },
    { id: "q6", tip: "mult", text: "Bifează exemplele în care presiunea este <b>micșorată</b>.",
      opt: ["camioanele grele au roți late", "cuțitul se ascute", "schiorul merge pe schiuri", "șinele se așază pe traverse late", "acul seringii este foarte subțire"], c: [0, 2, 3],
      ex: "Roțile late, schiurile și traversele măresc aria de contact, deci micșorează presiunea. Cuțitul ascuțit și acul subțire măresc presiunea." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare situație cu scopul ei.",
      st: ["Ascuțim foarfecele", "Rucsacul are bretele late", "Fundația casei este lată", "Cuiul are vârful ascuțit"], dr: ["mărirea presiunii", "micșorarea presiunii"], c: [0, 1, 1, 0] },
    { id: "q8", tip: "unic", text: "O cărămidă este întoarsă de pe fața cea mai mare pe fața cea mai mică. Ce se întâmplă cu forța de apăsare și cu presiunea?",
      opt: ["forța crește, presiunea rămâne aceeași", "forța rămâne aceeași, presiunea crește", "amândouă scad", "amândouă rămân aceleași"], c: 1,
      ex: "Forța de apăsare este egală cu ponderea cărămizii, deci nu se schimbă. Aria scade, deci presiunea crește." },
    { id: "q9", tip: "comp", text: "0,4&nbsp;MPa = ___ kPa", num: true, c: [400], ex: "1&nbsp;MPa = 1000&nbsp;kPa, deci 0,4&nbsp;MPa = 400&nbsp;kPa." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O ladă apasă pe podea cu o forță de 120&nbsp;N. Aria suprafeței de contact este 0,4&nbsp;m². Determină presiunea exercitată de ladă asupra podelei.",
      cer: [{ l: p, u: "Pa", v: 300 }],
      indiciu: "Împarte forța de apăsare la aria suprafeței de contact.",
      rez: { seDa: [`${Fn} = 120&nbsp;N`, `${S} = 0,4&nbsp;m²`], si: ["datele sunt în SI"], pasi: [`${p} = ${fr(Fn, S)}; &nbsp; ${p} = ${fr("120&nbsp;N", "0,4&nbsp;m²")} = 300&nbsp;Pa`], r: `${p} = 300&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "Exprimă în pascali presiunile: 3,2&nbsp;kPa și 15&nbsp;hPa.",
      cer: [{ l: `${p1} = 3,2&nbsp;kPa =`, u: "Pa", v: 3200 }, { l: `${p2} = 15&nbsp;hPa =`, u: "Pa", v: 1500 }],
      indiciu: "1&nbsp;kPa = 1000&nbsp;Pa; 1&nbsp;hPa = 100&nbsp;Pa.",
      rez: { seDa: [`${p1} = 3,2&nbsp;kPa`, `${p2} = 15&nbsp;hPa`], si: [`${p1} = 3,2 × 1000&nbsp;Pa = 3200&nbsp;Pa`, `${p2} = 15 × 100&nbsp;Pa = 1500&nbsp;Pa`], pasi: ["Transformarea în SI este chiar rezolvarea."], r: `${p1} = 3200&nbsp;Pa; ${p2} = 1500&nbsp;Pa` } },
    { id: "p3", nivel: 2, text: "Un elev cu masa de 45&nbsp;kg stă nemișcat pe podea. Aria tălpii unei încălțări este 150&nbsp;cm². Determină presiunea exercitată asupra podelei când elevul stă pe ambele picioare și când stă într-un picior. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${p1} (două picioare)`, u: "Pa", v: 15000 }, { l: `${p2} (un picior)`, u: "Pa", v: 30000 }],
      indiciu: "Pe două picioare aria se dublează. Forța de apăsare este aceeași în ambele cazuri.",
      rez: { seDa: [`${m} = 45&nbsp;kg`, "aria unei tălpi: 150&nbsp;cm²", g10], si: ["150&nbsp;cm² = 0,015&nbsp;m²"],
        pasi: [`${Fn} = ${m} · ${g} = 45&nbsp;kg × 10&nbsp;N/kg = 450&nbsp;N`, `Pe două picioare: ${S} = 2 × 0,015&nbsp;m² = 0,03&nbsp;m²; ${p1} = ${fr("450&nbsp;N", "0,03&nbsp;m²")} = 15&nbsp;000&nbsp;Pa`, `Într-un picior: ${S} = 0,015&nbsp;m²; ${p2} = ${fr("450&nbsp;N", "0,015&nbsp;m²")} = 30&nbsp;000&nbsp;Pa`],
        r: `${p1} = 15&nbsp;kPa; ${p2} = 30&nbsp;kPa` } },
    { id: "p4", nivel: 2, text: "Un schior stă pe două schiuri. Fiecare schi are lungimea de 1,6&nbsp;m și lățimea de 10&nbsp;cm. Presiunea pe zăpadă este 2,5&nbsp;kPa. Determină masa schiorului împreună cu schiurile. (g = 10&nbsp;N/kg)",
      cer: [{ l: S, u: "m²", v: 0.32 }, { l: m, u: "kg", v: 80 }],
      indiciu: "Află aria celor două schiuri, apoi forța de apăsare F<sub>n</sub> = p · S.",
      rez: { seDa: ["a = 1,6&nbsp;m", "b = 10&nbsp;cm", `${p} = 2,5&nbsp;kPa`, g10], si: ["b = 0,1&nbsp;m", `${p} = 2500&nbsp;Pa`],
        pasi: [`${S} = 2 · a · b = 2 × 1,6&nbsp;m × 0,1&nbsp;m = 0,32&nbsp;m²`, `${Fn} = ${p} · ${S} = 2500&nbsp;Pa × 0,32&nbsp;m² = 800&nbsp;N`, `${Fn} = ${m} · ${g}, deci ${m} = ${fr(Fn, g)} = ${fr("800&nbsp;N", "10&nbsp;N/kg")} = 80&nbsp;kg`],
        r: `${S} = 0,32&nbsp;m²; ${m} = 80&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "Un cub de aluminiu cu muchia de 10&nbsp;cm are masa de 2,7&nbsp;kg. Ce presiune exercită cubul asupra mesei orizontale pe care stă? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 2700 }],
      indiciu: "Aria de contact este aria unei fețe a cubului: a · a.",
      rez: { seDa: ["a = 10&nbsp;cm", `${m} = 2,7&nbsp;kg`, g10], si: ["a = 0,1&nbsp;m"],
        pasi: [`${S} = a · a = 0,1&nbsp;m × 0,1&nbsp;m = 0,01&nbsp;m²`, `${Fn} = ${m} · ${g} = 2,7&nbsp;kg × 10&nbsp;N/kg = 27&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("27&nbsp;N", "0,01&nbsp;m²")} = 2700&nbsp;Pa`],
        r: `${p} = 2700&nbsp;Pa = 2,7&nbsp;kPa` } },
    { id: "p6", nivel: 3, text: "Gheața unui lac rezistă la o presiune de cel mult 70&nbsp;kPa. Un tractor cu masa de 6&nbsp;t are două șenile, fiecare cu lungimea de 2&nbsp;m și lățimea de 30&nbsp;cm. Determină aria șenilelor și presiunea tractorului. Poate trece tractorul pe gheață? Ce masă maximă ar putea avea un vehicul cu aceleași șenile ca să treacă? (g = 10&nbsp;N/kg)",
      cer: [{ l: S, u: "m²", v: 1.2 }, { l: p, u: "Pa", v: 50000 }, { l: `${m}<sub>max</sub>`, u: "kg", v: 8400 }],
      indiciu: "Compară presiunea tractorului cu 70&nbsp;kPa. Pentru masa maximă: F<sub>n max</sub> = p<sub>max</sub> · S.",
      rez: { seDa: [`${m} = 6&nbsp;t`, "a = 2&nbsp;m; b = 30&nbsp;cm", `${p}<sub>max</sub> = 70&nbsp;kPa`, g10], si: [`${m} = 6000&nbsp;kg`, "b = 0,3&nbsp;m", `${p}<sub>max</sub> = 70&nbsp;000&nbsp;Pa`],
        pasi: [`${S} = 2 · a · b = 2 × 2&nbsp;m × 0,3&nbsp;m = 1,2&nbsp;m²`, `${Fn} = ${m} · ${g} = 6000&nbsp;kg × 10&nbsp;N/kg = 60&nbsp;000&nbsp;N`, `${p} = ${fr("60&nbsp;000&nbsp;N", "1,2&nbsp;m²")} = 50&nbsp;000&nbsp;Pa = 50&nbsp;kPa < 70&nbsp;kPa, deci tractorul poate trece`, `${Fn}<sub>max</sub> = 70&nbsp;000&nbsp;Pa × 1,2&nbsp;m² = 84&nbsp;000&nbsp;N; &nbsp; ${m}<sub>max</sub> = ${fr("84&nbsp;000&nbsp;N", "10&nbsp;N/kg")} = 8400&nbsp;kg`],
        r: `${S} = 1,2&nbsp;m²; ${p} = 50&nbsp;kPa, tractorul trece; ${m}<sub>max</sub> = 8400&nbsp;kg` } }
  ]
};

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "Scafandrii simt cum apa le apasă tot mai tare pe urechi pe măsură ce coboară, iar barajele sunt mult mai groase la bază decât sus. Lichidele apasă asupra fundului, asupra pereților și asupra oricărui corp din interior. Afli de ce depinde presiunea în lichid și cum se măsoară.",
  invata: [
    { t: "p", h: "Lichidele au greutate, de aceea apasă asupra fundului vasului. Spre deosebire de solide, ele apasă și asupra pereților laterali. Fă câteva găuri într-o sticlă de plastic, la înălțimi diferite, și umple-o cu apă, fără să pui capacul: din fiecare gaură țâșnește un jet, iar jetul de jos este cel mai puternic. Deci presiunea crește odată cu adâncimea." },
    { t: "fig", id: "vasP", foto: "img/t32-sticla.webp", h: 756, cap: "Apa apasă asupra pereților vasului. Cu cât gaura este mai jos, cu atât jetul este mai puternic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 39, y: 21, t: "Gaura de sus", d: "Deasupra ei se află un strat subțire de apă. Presiunea este mică, iar jetul cade cel mai aproape de masă.", k: ["sus"] },
        { x: 39, y: 45, t: "Gaura de jos", d: "Deasupra ei se află cea mai înaltă coloană de apă. Presiunea este cea mai mare, deci apa iese cu viteza cea mai mare. Sticla stă sus, pe masă, de aceea jetul acesta ajunge și cel mai departe. Dacă apa ar cădea chiar pe masă, jetul de jos n-ar avea timp să ajungă departe.", k: ["jos"] },
        { x: 16, y: 33, t: "Presiunea pe perete", d: "Forțele de presiune acționează perpendicular pe perete. Săgețile sunt mai lungi mai jos, unde presiunea este mai mare.", k: ["perete"] },
        { x: 31.5, y: 68, t: "Fundul vasului", d: "Asupra fundului apasă toată coloana de apă. Aici presiunea este cea mai mare.", k: ["fund"] }
      ] },
    { t: "def", titlu: "Presiunea hidrostatică", h: "<p>Presiunea exercitată de un lichid aflat în repaus se numește <b>presiune hidrostatică</b>.</p>" },
    { t: "p", h: `Să calculăm presiunea la fundul unui vas cilindric cu aria bazei ${S}, în care apa are înălțimea ${h}. Coloana de lichid are volumul ${V} = ${S} · ${h} și masa ${m} = ${rho} · ${V} = ${rho} · ${S} · ${h}. Ea apasă pe fund cu forța egală cu ponderea ei: ${Fn} = ${m} · ${g} = ${rho} · ${S} · ${h} · ${g}. Atunci presiunea este ${p} = ${fr(Fn, S)} = ${fr(`${rho} · ${S} · ${h} · ${g}`, S)}, iar aria se simplifică.` },
    { t: "fbox", titlu: "presiunii hidrostatice", f: `${p} = ${rho} · ${g} · ${h}`, q: ["p", "rho", "g", "h"],
      forme: { h: `${h} = ${fr(p, `${rho} · ${g}`)}`, rho: `${rho} = ${fr(p, `${g} · ${h}`)}` }, nota: "Adâncimea h se măsoară pe verticală, de la suprafața liberă a lichidului până la punctul ales." },
    { t: "def", titlu: "De ce depinde presiunea hidrostatică", h: "<p>Presiunea hidrostatică depinde numai de <b>densitatea lichidului</b> și de <b>adâncime</b> (înălțimea coloanei de lichid). Ea nu depinde de aria fundului și nici de forma vasului.</p><p>La aceeași adâncime, presiunea lichidului este aceeași în toate direcțiile: în jos, în sus și lateral.</p>" },
    { t: "fig", id: "foto-baraj", foto: "img/t32-baraj.webp", alt: "Barajul este mult mai gros la bază decât sus.", cap: "Barajul este mult mai gros la bază decât sus. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27, y: 36, t: "Lacul", d: "Apa apasă pe peretele barajului, perpendicular pe el.", k: ["a"] },
        { x: 46, y: 48, t: "Partea de sus", d: "Adâncimea este mică, deci presiunea este mică. Aici ajunge un perete mai subțire.", k: ["s"] },
        { x: 66, y: 90, t: "Baza", d: "Adâncimea este cea mai mare, deci și presiunea este cea mai mare. De aceea peretele este cel mai gros aici.", k: ["j"] }
      ] },
    { t: "fig", id: "forme", foto: "img/t32-vase.webp", h: 756, cap: "Paradoxul hidrostatic: în vase de forme diferite, umplute cu apă până la același nivel, presiunea la fund este aceeași. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24, y: 66, t: "Vasul larg", d: "Conține cea mai multă apă, dar presiunea la fund este aceeași ca în celelalte vase, pentru că adâncimea h este aceeași.", k: ["v1"] },
        { x: 50, y: 66, t: "Vasul îngust", d: "Conține puțină apă. Presiunea la fund depinde doar de înălțimea coloanei, nu de cantitatea de apă.", k: ["v2"] },
        { x: 76, y: 66, t: "Vasul care se lărgește", d: "Și aici presiunea la fund este ρ · g · h. Forma vasului nu contează.", k: ["v3"] },
        { x: 6, y: 33, t: "Același nivel", d: "Linia întreruptă arată că apa are aceeași înălțime h în toate vasele.", k: ["nivel"] }
      ] },
    { t: "stop", q: "Un vas îngust și unul larg sunt umplute cu apă până la același nivel. În care vas presiunea la fund este mai mare?",
      opt: ["în vasul larg", "în vasul îngust", "presiunea este aceeași"], c: 2,
      ex: "Presiunea hidrostatică p = ρ · g · h depinde doar de densitate și de adâncime. Ambele sunt aceleași, deci presiunile sunt egale.",
      indiciu: "Uită-te la formula p = ρ · g · h. Apare în ea aria fundului?" },
    { t: "p", h: "Presiunea în interiorul lichidului se măsoară cu <b>manometrul cu lichid</b>. El este un tub de sticlă în formă de U, umplut pe jumătate cu lichid colorat. Un capăt este deschis, iar celălalt se leagă printr-un tub de cauciuc de o <b>capsulă manometrică</b>, acoperită cu o membrană elastică. Când apa apasă membrana, lichidul colorat coboară într-o ramură și urcă în cealaltă." },
    { t: "fig", id: "manometru", foto: "img/t32-manometru.webp", h: 756, cap: "Manometrul cu lichid și capsula manometrică. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 11, y: 79, t: "Capsula manometrică", d: "Este acoperită cu o membrană elastică. Cufundată în apă, membrana este apăsată spre interior, iar aerul din tub apasă lichidul colorat.", k: ["caps"] },
        { x: 29, y: 38, t: "Tubul de cauciuc", d: "Leagă capsula de o ramură a manometrului. Prin aerul din el se transmite presiunea.", k: ["cauciuc"] },
        { x: 50, y: 55, t: "Tubul în formă de U", d: "Conține lichid colorat. Fără apăsare, nivelurile în cele două ramuri sunt egale.", k: ["tub"] },
        { x: 71, y: 49, t: "Denivelarea h", d: "Diferența de nivel dintre ramuri arată presiunea măsurată. La apă, 1&nbsp;cm de denivelare corespunde unei presiuni de aproximativ 100&nbsp;Pa.", k: ["den"] }
      ] },
    { t: "sim", nume: "hidro" },
    { t: "exemplu", enunt: "Într-un vas apa are adâncimea de 36&nbsp;cm. Până la ce înălțime trebuie turnat ulei (ρ = 900&nbsp;kg/m³) într-un alt vas, pentru ca presiunea la fund să fie aceeași?",
      seDa: [`${r1} = 1000&nbsp;kg/m³`, `${h1} = 36&nbsp;cm`, `${r2} = 900&nbsp;kg/m³`, `${p1} = ${p2}`], si: [`${h1} = 0,36&nbsp;m`],
      pasi: [`${p1} = ${r1} · ${g} · ${h1}; &nbsp; ${p2} = ${r2} · ${g} · ${h2}`, `Din ${p1} = ${p2} obținem ${r1} · ${h1} = ${r2} · ${h2}`, `${h2} = ${fr(`${r1} · ${h1}`, r2)} = ${fr("1000&nbsp;kg/m³ × 0,36&nbsp;m", "900&nbsp;kg/m³")} = 0,4&nbsp;m`],
      r: `${h2} = 0,4&nbsp;m = 40&nbsp;cm` },
    { t: "ext", titlu: "Pentru curioși", h: "Cea mai adâncă parte a oceanului, Groapa Marianelor, are aproape 11&nbsp;km. Acolo presiunea apei depășește 110 milioane de pascali, adică pe fiecare centimetru pătrat apasă o forță de peste 11&nbsp;000&nbsp;N, cât greutatea unui automobil. Oamenii au coborât acolo doar în batiscafe cu pereți foarte groși de oțel." },
    { t: "exp", titlu: "Experimentează acasă", h: "Fă cu un cui încins (cu ajutorul unui adult) trei găuri într-o sticlă de plastic, una sub alta. Acoperă-le cu bandă adezivă, umple sticla cu apă și pune-o lângă chiuvetă. Dezlipește banda dintr-o dată. Compară jeturile și explică cele observate." },
    { t: "ret", titlu: "Reține", h: `<p>Presiunea hidrostatică ${p} = ${rho} · ${g} · ${h} crește odată cu adâncimea și cu densitatea lichidului. Ea nu depinde de forma vasului.</p><p>La aceeași adâncime presiunea este aceeași în toate direcțiile. Presiunea în lichid se măsoară cu manometrul.</p>` },
    { t: "marimi", lista: ["p", "rho", "g", "h"] },
    { t: "concepte", lista: ["presiune hidrostatică", "adâncime", "densitatea lichidului", "paradoxul hidrostatic", "manometrul cu lichid", "capsula manometrică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce mărimi depinde presiunea hidrostatică?",
      opt: ["de aria fundului vasului", "de densitatea lichidului și de adâncime", "de forma vasului", "de masa întregului lichid din vas"], c: 1, ex: "p = ρ · g · h: contează densitatea lichidului și adâncimea." },
    { id: "q2", tip: "af", text: "La aceeași adâncime, presiunea lichidului este aceeași în toate direcțiile.", c: true, ex: "Adevărat. Lichidul apasă la fel în jos, în sus și lateral la aceeași adâncime." },
    { id: "q3", tip: "af", text: "Un vas îngust și unul larg sunt umplute cu apă până la același nivel. Presiunea la fund este mai mare în vasul larg.", c: false, ex: "Fals. Adâncimea și lichidul sunt aceleași, deci presiunile sunt egale." },
    { id: "q4", tip: "unic", text: "În care lichid presiunea hidrostatică la adâncimea de 1&nbsp;m este cea mai mare?",
      opt: ["ulei (900&nbsp;kg/m³)", "apă dulce (1000&nbsp;kg/m³)", "apă de mare (1030&nbsp;kg/m³)", "alcool (800&nbsp;kg/m³)"], c: 2, ex: "La aceeași adâncime presiunea este mai mare în lichidul cu densitatea mai mare: apa de mare." },
    { id: "q5", tip: "comp", text: "Instrumentul cu care se măsoară presiunea lichidelor și a gazelor se numește ___ .", c: ["manometru", "manometrul"], ex: "Manometrul." },
    { id: "q6", tip: "comp", text: "Cu câți kilopascali crește presiunea apei la fiecare 10&nbsp;m de adâncime? (g = 10&nbsp;N/kg) ___ kPa", num: true, c: [100], ex: "p = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 10&nbsp;m = 100&nbsp;000&nbsp;Pa = 100&nbsp;kPa." },
    { id: "q7", tip: "pot", text: "Potrivește adâncimea în apă dulce cu presiunea hidrostatică. (g = 10&nbsp;N/kg)",
      st: ["0,5&nbsp;m", "2&nbsp;m", "10&nbsp;m", "40&nbsp;m"], dr: ["100&nbsp;kPa", "5&nbsp;kPa", "400&nbsp;kPa", "20&nbsp;kPa"], c: [1, 3, 0, 2] },
    { id: "q8", tip: "mult", text: "Bifează afirmațiile corecte despre apa dintr-un pahar.",
      opt: ["apasă asupra fundului paharului", "apasă asupra pereților laterali", "presiunea ei este mai mare lângă suprafață", "presiunea ei este cea mai mare la fund", "presiunea depinde de forma paharului"], c: [0, 1, 3],
      ex: "Apa apasă asupra fundului și a pereților, iar presiunea crește cu adâncimea. Forma paharului nu contează." },
    { id: "q9", tip: "unic", text: "De ce barajele hidrocentralelor sunt mai late la bază decât sus?",
      opt: ["ca să arate mai frumos", "pentru că presiunea apei crește cu adâncimea", "pentru că apa este mai caldă la fund", "pentru că sus apa nu apasă deloc"], c: 1, ex: "Jos presiunea apei este cea mai mare, de aceea peretele barajului trebuie să fie acolo cel mai rezistent." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină presiunea hidrostatică a apei la adâncimea de 3&nbsp;m. (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 30000 }],
      rez: { seDa: [`${rho} = 1000&nbsp;kg/m³`, `${h} = 3&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${p} = ${rho} · ${g} · ${h}; &nbsp; ${p} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 3&nbsp;m = 30&nbsp;000&nbsp;Pa`], r: `${p} = 30&nbsp;kPa` } },
    { id: "p2", nivel: 1, text: "Un acvariu este umplut cu apă până la înălțimea de 40&nbsp;cm. Determină presiunea apei la fundul acvariului și la jumătatea adâncimii. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${p1} (la fund)`, u: "Pa", v: 4000 }, { l: `${p2} (la jumătate)`, u: "Pa", v: 2000 }],
      indiciu: "La jumătatea adâncimii, h este de două ori mai mică.",
      rez: { seDa: [`${rho} = 1000&nbsp;kg/m³`, `${h1} = 40&nbsp;cm`, `${h2} = 20&nbsp;cm`, g10], si: [`${h1} = 0,4&nbsp;m; ${h2} = 0,2&nbsp;m`],
        pasi: [`${p1} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,4&nbsp;m = 4000&nbsp;Pa`, `${p2} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,2&nbsp;m = 2000&nbsp;Pa`], r: `${p1} = 4000&nbsp;Pa; ${p2} = 2000&nbsp;Pa` } },
    { id: "p3", nivel: 2, text: "Un lichid cu înălțimea de 15&nbsp;cm exercită asupra fundului vasului presiunea de 1200&nbsp;Pa. Determină densitatea lichidului. Ce lichid poate fi? (g = 10&nbsp;N/kg)",
      cer: [{ l: rho, u: "kg/m³", v: 800 }],
      indiciu: "Exprimă densitatea din formula p = ρ · g · h.",
      rez: { seDa: [`${h} = 15&nbsp;cm`, `${p} = 1200&nbsp;Pa`, g10], si: [`${h} = 0,15&nbsp;m`], pasi: [`${rho} = ${fr(p, `${g} · ${h}`)} = ${fr("1200&nbsp;Pa", "10&nbsp;N/kg × 0,15&nbsp;m")} = 800&nbsp;kg/m³`, "Densitatea de 800&nbsp;kg/m³ o are alcoolul (sau petrolul lampant)."], r: `${rho} = 800&nbsp;kg/m³, alcool` } },
    { id: "p4", nivel: 2, text: "Un scafandru se află într-o mare cu densitatea apei de 1030&nbsp;kg/m³. Presiunea hidrostatică a apei asupra lui este de 206&nbsp;kPa. La ce adâncime se află scafandrul? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 20 }],
      rez: { seDa: [`${rho} = 1030&nbsp;kg/m³`, `${p} = 206&nbsp;kPa`, g10], si: [`${p} = 206&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("206&nbsp;000&nbsp;Pa", "1030&nbsp;kg/m³ × 10&nbsp;N/kg")} = 20&nbsp;m`], r: `${h} = 20&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Manometrul cu apă arată o denivelare de 6&nbsp;cm între ramuri. Ce presiune măsoară? Ce denivelare ar arăta la aceeași presiune dacă în el ar fi alcool (800&nbsp;kg/m³)? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 600 }, { l: `${h} (alcool)`, u: "cm", v: 7.5 }],
      indiciu: "Presiunea măsurată este egală cu presiunea coloanei de lichid cu înălțimea egală cu denivelarea.",
      rez: { seDa: [`${h1} = 6&nbsp;cm (apă)`, `${r1} = 1000&nbsp;kg/m³`, `${r2} = 800&nbsp;kg/m³`, g10], si: [`${h1} = 0,06&nbsp;m`],
        pasi: [`${p} = ${r1} · ${g} · ${h1} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,06&nbsp;m = 600&nbsp;Pa`, `${h2} = ${fr(p, `${r2} · ${g}`)} = ${fr("600&nbsp;Pa", "800&nbsp;kg/m³ × 10&nbsp;N/kg")} = 0,075&nbsp;m = 7,5&nbsp;cm`], r: `${p} = 600&nbsp;Pa; ${h2} = 7,5&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Un dop cu aria de 5&nbsp;cm² astupă o gaură în fundul unui bidon cu benzină (750&nbsp;kg/m³). Distanța de la dop până la suprafața benzinei este 40&nbsp;cm. Determină presiunea benzinei la fund și forța cu care benzina apasă asupra dopului. (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 3000 }, { l: q("F"), u: "N", v: 1.5 }],
      indiciu: "Mai întâi presiunea p = ρ · g · h, apoi forța F = p · S.",
      rez: { seDa: [`${rho} = 750&nbsp;kg/m³`, `${h} = 40&nbsp;cm`, `${S} = 5&nbsp;cm²`, g10], si: [`${h} = 0,4&nbsp;m`, `${S} = 0,0005&nbsp;m²`],
        pasi: [`${p} = ${rho} · ${g} · ${h} = 750&nbsp;kg/m³ × 10&nbsp;N/kg × 0,4&nbsp;m = 3000&nbsp;Pa`, `${q("F")} = ${p} · ${S} = 3000&nbsp;Pa × 0,0005&nbsp;m² = 1,5&nbsp;N`], r: `${p} = 3000&nbsp;Pa; ${q("F")} = 1,5&nbsp;N` } }
  ]
};

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "Trăim pe fundul unui ocean de aer. Aerul are masă, de aceea atmosfera apasă asupra tuturor corpurilor de pe Pământ, inclusiv asupra noastră. Afli cum a măsurat Torricelli această presiune și cum funcționează barometrul.",
  invata: [
    { t: "p", h: "Aerul are masă. Dacă cântărim un vas cu aer și apoi îl cântărim după ce am scos aerul din el, a doua oară masa este mai mică. Un metru cub de aer uscat, la 20&nbsp;°C, are masa de aproximativ 1,2&nbsp;kg. Atmosfera Pământului se întinde zeci de kilometri în înălțime și apasă asupra tuturor corpurilor aflate în ea, la fel cum apa apasă asupra corpurilor din ea." },
    { t: "def", titlu: "Presiunea atmosferică", h: "<p>Presiunea exercitată de atmosferă asupra corpurilor se numește <b>presiune atmosferică</b>.</p>" },
    { t: "exp", titlu: "Experimentează acasă", h: "Umple un pahar cu apă până sus și acoperă-l cu o foaie de carton. Ținând cartonul cu palma, întoarce paharul cu gura în jos, deasupra chiuvetei, apoi ia mâna. Cartonul nu cade și apa nu se varsă. Ce îl ține?" },
    { t: "fig", id: "foto-pahar", foto: "img/t33-pahar.webp", alt: "Paharul întors: cartonul nu cade, deși nimeni nu îl ține.", cap: "Paharul întors: cartonul nu cade, deși nimeni nu îl ține. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 67, y: 66, t: "Presiunea atmosferică", d: "Aerul apasă cartonul de jos în sus. Forța lui este mult mai mare decât greutatea apei, de aceea cartonul rămâne lipit de pahar.", k: ["p"] },
        { x: 37, y: 58, t: "Greutatea apei", d: "Apa trage cartonul în jos, dar la o coloană de numai 10&nbsp;cm presiunea ei este de aproximativ 1&nbsp;kPa, de o sută de ori mai mică decât presiunea atmosferică.", k: ["g"] }
      ] },
    { t: "p", h: "În 1643, italianul Evangelista Torricelli a umplut cu mercur un tub de sticlă lung de aproximativ 1&nbsp;m, închis la un capăt. A astupat capătul deschis cu degetul, a întors tubul și l-a cufundat într-un vas cu mercur. Când a luat degetul, o parte din mercur s-a scurs, dar în tub a rămas o coloană înaltă de aproximativ 760&nbsp;mm. Deasupra mercurului s-a format un spațiu fără aer, numit <b>vidul lui Torricelli</b>." },
    { t: "fig", id: "torricelli", foto: "img/t33-tub.webp", h: 756, cap: "Experimentul lui Torricelli. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 57, y: 13, t: "Vidul lui Torricelli", d: "Deasupra mercurului din tub nu este aer. Aici nu există nicio presiune care să apese coloana în jos.", k: ["vid"] },
        { x: 60, y: 46, t: "Coloana de mercur", d: "Are înălțimea de aproximativ 760&nbsp;mm, măsurată pe verticală de la suprafața mercurului din vas.", k: ["col"] },
        { x: 71, y: 71, t: "Presiunea atmosferică", d: "Aerul apasă asupra suprafeței libere a mercurului din vas și ține coloana din tub ridicată.", k: ["atm"] },
        { x: 37, y: 88, t: "Vasul cu mercur", d: "La nivelul suprafeței mercurului din vas, presiunea coloanei din tub este egală cu presiunea atmosferică.", k: ["vas"] }
      ] },
    { t: "p", h: `La nivelul suprafeței mercurului din vas, presiunea coloanei de mercur din tub este egală cu presiunea atmosferică. Deci presiunea atmosferică se poate calcula cu formula presiunii hidrostatice, unde ${rho} este densitatea mercurului (13&nbsp;600&nbsp;kg/m³), iar ${h} este înălțimea coloanei: ${p0} = 13&nbsp;600&nbsp;kg/m³ × 9,8&nbsp;N/kg × 0,76&nbsp;m ≈ 101&nbsp;300&nbsp;Pa.` },
    { t: "fbox", titlu: "presiunii atmosferice (din experimentul lui Torricelli)", f: `${p0} = ${rho} · ${g} · ${h}`, q: ["p0", "rho", "g", "h"],
      nota: "ρ este densitatea mercurului, h este înălțimea coloanei de mercur din tub." },
    { t: "def", titlu: "Presiunea atmosferică normală", h: "<p>Presiunea atmosferică egală cu presiunea unei coloane de mercur de 760&nbsp;mm se numește <b>presiune atmosferică normală</b>: p<sub>0</sub> = 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa.</p><p>Unitatea <b>milimetrul coloanei de mercur</b> (mm Hg) se folosește des în meteorologie și în medicină: 1&nbsp;mm Hg ≈ 133,3&nbsp;Pa.</p>" },
    { t: "ist", img: "img/savant-torricelli.webp", sursa: "Torricelli cu barometrul, portret", titlu: "Evangelista Torricelli (1608–1647)", h: "Fizician și matematician italian, elev al lui Galileo Galilei. A introdus noțiunea de presiune atmosferică și a propus prima metodă de măsurare a ei. Observând zilnic tubul cu mercur, a constatat că înălțimea coloanei se schimbă de la o zi la alta, odată cu vremea." },
    { t: "p", h: "Presiunea atmosferică nu este constantă. Ea <b>scade odată cu creșterea altitudinii</b>, pentru că deasupra rămâne un strat de aer mai subțire și mai rar. În apropierea solului, la fiecare urcare de aproximativ 12&nbsp;m presiunea scade cu circa 1&nbsp;mm Hg. În 1648, la propunerea lui Pascal, presiunea a fost măsurată la poalele unui munte și în vârful lui: sus coloana de mercur era mai scurtă cu aproape 85&nbsp;mm. Presiunea depinde și de vreme: înaintea vremii ploioase ea scade de obicei, iar pe timp senin crește." },
    { t: "stop", q: "La parterul unei clădiri înalte barometrul arată 760&nbsp;mm Hg. Ce va arăta pe acoperișul ei?",
      opt: ["mai mult de 760&nbsp;mm Hg", "mai puțin de 760&nbsp;mm Hg", "tot 760&nbsp;mm Hg"], c: 1,
      ex: "Pe acoperiș stratul de aer de deasupra este mai subțire, deci presiunea atmosferică este mai mică.",
      indiciu: "Cum se schimbă presiunea atmosferică odată cu altitudinea?" },
    { t: "sim", nume: "torricelli" },
    { t: "p", h: "Tubul cu mercur este greu de purtat și periculos, deoarece vaporii de mercur sunt toxici. De aceea în practică presiunea atmosferică se măsoară cu <b>barometrul aneroid</b> („fără lichid”)." },
    { t: "fig", id: "barometru", foto: "img/t33-barometru.webp", h: 668, cap: "Barometrul aneroid. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18, y: 57, t: "Cutia metalică", d: "Din ea s-a scos o parte din aer. Capacul ei este o membrană ondulată, subțire și elastică.", k: ["cutie"] },
        { x: 36.5, y: 28, t: "Resortul", d: "Când presiunea atmosferică crește, membrana se îndoaie în jos. Când presiunea scade, resortul o ridică.", k: ["resort"] },
        { x: 39, y: 71, t: "Pârghiile", d: "Transmit mișcarea foarte mică a membranei la ac și o măresc.", k: ["parghie"] },
        { x: 95, y: 40, t: "Acul indicator și scala", d: "Acul se rotește în fața scalei gradate în milimetri coloană de mercur sau în hectopascali.", k: ["ac"] }
      ] },
    { t: "stop", q: "Ce lungime ar fi trebuit să aibă tubul dacă Torricelli ar fi folosit apă în loc de mercur?",
      opt: ["0,76&nbsp;m", "7,6&nbsp;m", "aproximativ 10&nbsp;m", "100&nbsp;m"], c: 2,
      ex: "Apa are densitatea de 13,6 ori mai mică decât mercurul, deci coloana ar fi de 13,6 ori mai înaltă: 0,76&nbsp;m × 13,6 ≈ 10,3&nbsp;m.",
      indiciu: "Densitatea mercurului este de 13,6 ori mai mare decât a apei." },
    { t: "ext", titlu: "Pentru curioși", h: "La mijlocul secolului al XVII-lea, primarul orașului Magdeburg, Otto von Guericke, a unit două emisfere de cupru și a scos aerul dintre ele. Două atelaje de câte opt cai nu au reușit să le despartă: presiunea atmosferică apăsa emisferele una spre alta. Când s-a lăsat aerul înăuntru, emisferele s-au desfăcut singure." },
    { t: "fig", id: "foto-magdeburg", foto: "img/t33-magdeburg.webp", alt: "Emisferele de Magdeburg (reconstituire simplificată).", cap: "Emisferele de Magdeburg (reconstituire simplificată). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50, y: 76, t: "Interiorul sferei", d: "Aerul a fost scos, deci din interior aproape nimic nu mai apasă pe emisfere.", k: ["v"] },
        { x: 39, y: 24, t: "Presiunea atmosferică", d: "Aerul apasă din toate părțile și ține emisferele lipite.", k: ["a"] },
        { x: 53, y: 41, t: "Robinetul", d: "Când îl deschidem, aerul intră și presiunile se egalează. Emisferele se desfac singure.", k: ["r"] },
        { x: 20, y: 82, t: "Caii", d: "Trăgeau câte opt de fiecare parte. În imagine sunt mai puțini, iar sfera este desenată mai mare decât cea reală.", k: ["c"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: atmosfera lucrează pentru noi</b> <table class="tab"><tr><th>Obiectul</th><th>Ce facem</th><th>Ce face presiunea atmosferică</th></tr><tr><td>Paiul</td><td>scoatem o parte din aerul din pai</td><td>împinge sucul în sus</td></tr><tr><td>Cârligul cu ventuză</td><td>scoatem aerul de sub ventuză</td><td>apasă ventuza pe perete</td></tr><tr><td>Seringa</td><td>tragem pistonul</td><td>împinge lichidul în seringă</td></tr><tr><td>Borcanul de conserve</td><td>aerul din el a fost rarefiat la fierbere</td><td>ține capacul apăsat până îl desfacem</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cârligul cu ventuză", enunt: `O ventuză cu aria de 20&nbsp;cm² este lipită de faianță. Presupunem că sub ea nu a rămas aer. Cu ce forță o apasă atmosfera pe perete? (se ia ${q("p0")} = 100&nbsp;kPa)`,
      seDa: [`${q("S")} = 20&nbsp;cm²`, `${q("p0")} = 100&nbsp;kPa`], si: [`${q("S")} = 0,002&nbsp;m²`, `${q("p0")} = 100&nbsp;000&nbsp;Pa`],
      pasi: [`Din ${q("p")} = ${fr(`${q("Fn")}`, `${q("S")}`)} rezultă ${q("Fn")} = ${q("p0")} · ${q("S")}`, `${q("Fn")} = 100&nbsp;000&nbsp;Pa × 0,002&nbsp;m² = 200&nbsp;N`, `În realitate rămâne puțin aer, deci forța este mai mică.`], r: `${q("Fn")} = 200&nbsp;N` },
    { t: "exemplu", titlu: "Problemă rezolvată: telefonul care numără etajele", enunt: `Unele telefoane și ceasuri au barometru. Ai urcat cu liftul, iar presiunea a scăzut cu 2&nbsp;mm Hg. Lângă sol presiunea scade cu 1&nbsp;mm Hg la fiecare 12&nbsp;m de urcare. Un etaj are 3&nbsp;m. Câte etaje ai urcat? Cu câți pascali a scăzut presiunea? (1&nbsp;mm Hg ≈ 133,3&nbsp;Pa)`,
      seDa: [`Δ${q("p0")} = 2&nbsp;mm Hg`, `1&nbsp;mm Hg → 12&nbsp;m`, `un etaj: 3&nbsp;m`], si: [`Δ${q("p0")} = 2 × 133,3&nbsp;Pa ≈ 267&nbsp;Pa`],
      pasi: [`${q("h")} = 2 × 12&nbsp;m = 24&nbsp;m`, `Numărul de etaje: ${fr(`24&nbsp;m`, `3&nbsp;m`)} = 8`], r: `8 etaje; presiunea a scăzut cu circa 267&nbsp;Pa` },
    { t: "ret", titlu: "Reține", h: `<p>Atmosfera apasă asupra tuturor corpurilor. Presiunea atmosferică normală este ${p0} = 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa.</p><p>Presiunea atmosferică scade cu altitudinea și se schimbă cu vremea. Ea se măsoară cu barometrul aneroid.</p>` },
    { t: "marimi", lista: ["p0", "rho", "g", "h"] },
    { t: "concepte", lista: ["presiune atmosferică", "experimentul lui Torricelli", "vidul lui Torricelli", "presiune atmosferică normală", "milimetrul coloanei de mercur", "altitudine", "barometrul aneroid"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cine a măsurat pentru prima dată presiunea atmosferică?",
      opt: ["Blaise Pascal", "Evangelista Torricelli", "Arhimede", "Isaac Newton"], c: 1, ex: "Torricelli, în 1643, cu ajutorul unui tub umplut cu mercur." },
    { id: "q2", tip: "comp", text: "Presiunea atmosferică normală este egală cu presiunea unei coloane de mercur cu înălțimea de ___ mm.", num: true, c: [760], ex: "760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa." },
    { id: "q3", tip: "af", text: "Presiunea atmosferică scade odată cu creșterea altitudinii.", c: true, ex: "Adevărat: deasupra rămâne un strat de aer tot mai subțire și mai rar." },
    { id: "q4", tip: "af", text: "În același loc, presiunea atmosferică este aceeași în fiecare zi.", c: false, ex: "Fals. Torricelli a observat că presiunea se schimbă de la o zi la alta, odată cu vremea." },
    { id: "q5", tip: "comp", text: "Instrumentul folosit în practică pentru măsurarea presiunii atmosferice, fără lichid, se numește barometru ___ .", c: ["aneroid"], ex: "Barometrul aneroid." },
    { id: "q6", tip: "unic", text: "Tubul din experimentul lui Torricelli este înclinat. Ce se întâmplă cu înălțimea coloanei de mercur, măsurată pe verticală?",
      opt: ["crește", "scade", "rămâne aceeași"], c: 2, ex: "Presiunea depinde doar de înălțimea pe verticală. Mercurul urcă mai mult de-a lungul tubului, dar înălțimea pe verticală rămâne aceeași." },
    { id: "q7", tip: "mult", text: "Bifează fenomenele care se explică prin acțiunea presiunii atmosferice.",
      opt: ["lichidul urcă în pipetă când eliberăm para de cauciuc", "ventuza se lipește de faianță", "o barcă plutește pe lac", "bem sucul cu paiul", "cuțitul ascuțit taie ușor pâinea"], c: [0, 1, 3],
      ex: "În pipetă, la ventuză și la pai aerul din interior este rarefiat, iar atmosfera apasă lichidul sau ventuza din exterior." },
    { id: "q8", tip: "comp", text: "Presiunea de 760&nbsp;mm Hg este aproximativ ___ kPa (rotunjește la unități).", num: true, c: [101], ex: "760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa ≈ 101&nbsp;kPa." },
    { id: "q9", tip: "unic", text: "Ce masă are aerul dintr-o cameră cu volumul de 50&nbsp;m³? (densitatea aerului ≈ 1,2&nbsp;kg/m³)",
      opt: ["1,2&nbsp;kg", "6&nbsp;kg", "60&nbsp;kg", "600&nbsp;kg"], c: 2, ex: "m = ρ · V = 1,2&nbsp;kg/m³ × 50&nbsp;m³ = 60&nbsp;kg." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Exprimă în pascali presiunea atmosferică de 750&nbsp;mm Hg. (1&nbsp;mm Hg ≈ 133,3&nbsp;Pa)",
      cer: [{ l: p0, u: "Pa", v: 99975, tol: 0.005 }],
      rez: { seDa: [`${p0} = 750&nbsp;mm Hg`, "1&nbsp;mm Hg ≈ 133,3&nbsp;Pa"], si: [`${p0} = 750 × 133,3&nbsp;Pa`], pasi: [`${p0} = 750 × 133,3&nbsp;Pa = 99&nbsp;975&nbsp;Pa ≈ 100&nbsp;kPa`], r: `${p0} ≈ 99&nbsp;975&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "Un balon de sticlă cu aer cântărește 312,4&nbsp;g, iar după scoaterea aerului 310&nbsp;g. Ce masă și ce volum avea aerul scos? (densitatea aerului 1,2&nbsp;kg/m³)",
      cer: [{ l: m, u: "g", v: 2.4 }, { l: V, u: "L", v: 2 }],
      indiciu: "Masa aerului este diferența celor două cântăriri. Volumul: V = m : ρ.",
      rez: { seDa: ["312,4&nbsp;g; 310&nbsp;g", `${rho} = 1,2&nbsp;kg/m³`], si: [`${m} = 312,4&nbsp;g − 310&nbsp;g = 2,4&nbsp;g = 0,0024&nbsp;kg`],
        pasi: [`${V} = ${fr(m, rho)} = ${fr("0,0024&nbsp;kg", "1,2&nbsp;kg/m³")} = 0,002&nbsp;m³ = 2&nbsp;L`], r: `${m} = 2,4&nbsp;g; ${V} = 2&nbsp;L` } },
    { id: "p3", nivel: 2, text: "Ce înălțime ar avea coloana de apă într-un tub ca al lui Torricelli, la presiunea atmosferică de 101&nbsp;300&nbsp;Pa? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 10.13 }],
      rez: { seDa: [`${p0} = 101&nbsp;300&nbsp;Pa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["datele sunt în SI"], pasi: [`${h} = ${fr(p0, `${rho} · ${g}`)} = ${fr("101&nbsp;300&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} ≈ 10,13&nbsp;m`], r: `${h} ≈ 10&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Tensiunea arterială a unui om sănătos este de aproximativ 120 și 80&nbsp;mm Hg. Exprimă aceste valori în kilopascali. (1&nbsp;mm Hg ≈ 133,3&nbsp;Pa)",
      cer: [{ l: p1, u: "kPa", v: 15.996 }, { l: p2, u: "kPa", v: 10.664 }],
      rez: { seDa: [`${p1} = 120&nbsp;mm Hg`, `${p2} = 80&nbsp;mm Hg`], si: [`${p1} = 120 × 133,3&nbsp;Pa = 15&nbsp;996&nbsp;Pa`, `${p2} = 80 × 133,3&nbsp;Pa = 10&nbsp;664&nbsp;Pa`], pasi: ["1&nbsp;kPa = 1000&nbsp;Pa, deci împărțim la 1000."], r: `${p1} ≈ 16,0&nbsp;kPa; ${p2} ≈ 10,7&nbsp;kPa` } },
    { id: "p5", nivel: 2, text: "Cu ce forță apasă atmosfera asupra blatului unei mese cu dimensiunile 1,2&nbsp;m × 0,6&nbsp;m, la presiunea de 100&nbsp;kPa? De ce masa nu se rupe?",
      cer: [{ l: q("F"), u: "N", v: 72000 }],
      indiciu: "F = p · S. Gândește-te și la aerul de sub masă.",
      rez: { seDa: [`${p0} = 100&nbsp;kPa`, "a = 1,2&nbsp;m; b = 0,6&nbsp;m"], si: [`${p0} = 100&nbsp;000&nbsp;Pa`],
        pasi: [`${S} = a · b = 1,2&nbsp;m × 0,6&nbsp;m = 0,72&nbsp;m²`, `${q("F")} = ${p0} · ${S} = 100&nbsp;000&nbsp;Pa × 0,72&nbsp;m² = 72&nbsp;000&nbsp;N`, "Aerul apasă și de jos asupra blatului, aproape cu aceeași forță, deci forțele se echilibrează."], r: `${q("F")} = 72&nbsp;000&nbsp;N` } },
    { id: "p6", nivel: 3, text: "La baza unui turn barometrul arată 760&nbsp;mm Hg, iar în vârful lui 752&nbsp;mm Hg. Considerând că la fiecare 12&nbsp;m de urcare presiunea scade cu 1&nbsp;mm Hg, estimează înălțimea turnului. Exprimă în pascali presiunea din vârf. (1&nbsp;mm Hg ≈ 133,3&nbsp;Pa)",
      cer: [{ l: h, u: "m", v: 96 }, { l: `${p0} (vârf)`, u: "Pa", v: 100241.6, tol: 0.005 }],
      rez: { seDa: [`${p1} = 760&nbsp;mm Hg`, `${p2} = 752&nbsp;mm Hg`, "1&nbsp;mm Hg la 12&nbsp;m"], si: ["1&nbsp;mm Hg ≈ 133,3&nbsp;Pa"],
        pasi: ["Presiunea a scăzut cu 760 − 752 = 8&nbsp;mm Hg", `${h} = 8 × 12&nbsp;m = 96&nbsp;m`, `${p0} = 752 × 133,3&nbsp;Pa ≈ 100&nbsp;242&nbsp;Pa`], r: `${h} ≈ 96&nbsp;m; ${p0} ≈ 100&nbsp;kPa` } }
  ]
};

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "O minge umflată este tare, iar balonul de săpun este rotund. Moleculele gazului lovesc pereții din toate părțile. Afli de ce gazele exercită presiune și cum se transmite presiunea în lichide și gaze.",
  invata: [
    { t: "p", h: "Toate corpurile, inclusiv gazele, sunt alcătuite din particule (molecule). Moleculele gazului se mișcă haotic și se ciocnesc atât între ele, cât și cu pereții vasului. La fiecare ciocnire molecula apasă peretele cu o forță foarte mică. Însă moleculele sunt atât de multe, încât împreună creează o presiune considerabilă. De exemplu, aerul din anvelopa unui autoturism are presiunea de aproximativ 200&nbsp;kPa." },
    { t: "fig", id: "gazP", foto: "img/t34-vas.webp", h: 756, cap: "Moleculele gazului lovesc pereții vasului din toate părțile. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 44, y: 24, t: "Moleculele", d: "Se mișcă haotic, în toate direcțiile, cu viteze mari.", k: ["mol"] },
        { x: 85, y: 45, t: "Lovitura de perete", d: "Ciocnindu-se de perete, molecula acționează asupra lui cu o forță foarte mică, perpendiculară pe perete.", k: ["lov"] },
        { x: 50, y: 94, t: "Toți pereții", d: "Moleculele lovesc la fel de des toți pereții, de aceea gazul apasă la fel asupra fiecăruia.", k: ["pereti"] }
      ] },
    { t: "def", titlu: "Presiunea gazului", h: "<p>Presiunea exercitată de gaz este cauzată de <b>ciocnirile moleculelor</b> acestuia de pereții vasului.</p><p>Presiunea gazului crește dacă: micșorăm volumul lui (îl comprimăm), introducem mai mult gaz în același vas (pompăm) sau îl încălzim.</p>" },
    { t: "sim", nume: "gaz" },
    { t: "stop", q: "Astupi cu degetul orificiul unei seringi cu aer și împingi pistonul. Ce se întâmplă cu presiunea aerului din seringă?",
      opt: ["crește", "scade", "rămâne aceeași"], c: 0,
      ex: "Volumul scade, aceleași molecule lovesc mai des pereții, deci presiunea crește. Simți cum pistonul te împinge înapoi.",
      indiciu: "Ce se întâmplă cu numărul de lovituri pe perete când spațiul se micșorează?" },
    { t: "p", h: "Un balon cu puțin aer, așezat sub un clopot de sticlă, se umflă când aerul de sub clopot este scos. Balonul ia o formă sferică: gazul din el apasă la fel în toate direcțiile. Ce se întâmplă dacă apăsăm asupra unui lichid sau a unui gaz închis?" },
    { t: "fig", id: "foto-balon", foto: "img/t34-balon.webp", alt: "Același balon legat, sub clopotul cu aer și sub clopotul din care s-a scos aerul.", cap: "Același balon legat, sub clopotul cu aer și sub clopotul din care s-a scos aerul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13, y: 67, t: "Sub clopot este aer", d: "Aerul din afară apasă balonul și îl ține mic.", k: ["m"] },
        { x: 63, y: 30, t: "Aerul a fost scos", d: "Din afară nu mai apasă aproape nimic. Gazul din balon îl umflă, deși nu am adăugat aer în el.", k: ["a"] },
        { x: 89, y: 48, t: "Forma rotundă", d: "Gazul apasă la fel în toate direcțiile, de aceea balonul se rotunjește.", k: ["f"] }
      ] },
    { t: "fig", id: "pascal", cap: "Bila lui Pascal, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Bila cu găuri și cilindrul sunt pline cu apă. Pistonul nu este apăsat.", on: ["bila"], ascunde: ["forta", "jet"] },
        { t: "Împingem pistonul spre bilă cu forța F. Apa din fața pistonului primește o presiune suplimentară.", on: ["forta"], ascunde: ["jet"] },
        { t: "Apa țâșnește din <b>toate</b> găurile, la fel de puternic: presiunea s-a transmis în toate direcțiile, nu doar în direcția forței.", on: ["jet", "forta"] }
      ] },
    { t: "def", titlu: "Legea lui Pascal", h: "<p>Presiunea exercitată asupra unui lichid sau gaz se transmite <b>la fel în toate direcțiile</b>.</p>" },
    { t: "p", h: "Un corp solid transmite forța doar în direcția în care acționează: apăsând un cui, el pătrunde doar înainte. Particulele lichidelor și gazelor se pot mișca liber unele față de altele, de aceea transmiterea presiunii are loc în toate părțile. Legea lui Pascal explică de ce bulele de săpun și baloanele sunt rotunde și de ce o sticlă plină cu apă se poate sparge când lovim dopul." },
    { t: "fig", id: "manometruM", foto: "img/t34-manometru.webp", h: 668, cap: "Manometrul metalic (cu tub). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 33, y: 88, t: "Racordul", d: "Prin el gazul sau lichidul pătrunde în tubul manometrului.", k: ["rac"] },
        { x: 42, y: 30, t: "Tubul metalic curbat", d: "Este un tub subțire, îndoit în formă de arc. Când presiunea din el crește, tubul se îndreaptă puțin.", k: ["tub"] },
        { x: 12, y: 72, t: "Acul indicator", d: "Este legat de capătul tubului și se rotește când tubul se îndreaptă.", k: ["ac"] },
        { x: 94, y: 86, t: "Scala", d: "Arată presiunea, de obicei în kilopascali, bari sau megapascali.", k: ["scala"] }
      ] },
    { t: "p", h: "Manometrele metalice se folosesc pentru măsurarea presiunii aerului în anvelope, a gazului în butelii și a uleiului în motoare." },
    { t: "exp", titlu: "Experimentează acasă", h: "Umple cu apă o pungă de plastic și leag-o bine. Deasupra chiuvetei, fă cu un ac câteva găuri în părți diferite ale pungii, apoi strânge ușor punga de sus. Din ce găuri țâșnește apa? Ce lege ai verificat?" },
    { t: "fig", id: "foto-punga", foto: "img/t34-punga.webp", alt: "Punga cu apă, strânsă ușor de sus. Răspunde mai întâi la întrebare, apoi verifică.", cap: "Punga cu apă, strânsă ușor de sus. Răspunde mai întâi la întrebare, apoi verifică. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37, y: 37, t: "Strângem punga", d: "Mâinile apasă apa numai în partea de sus.", k: ["s"] },
        { x: 24, y: 78, t: "Găurile", d: "Apa țâșnește din <b>toate</b> găurile, perpendicular pe pungă: presiunea se transmite la fel în toate direcțiile. Este legea lui Pascal.", k: ["j"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Se povestește că Galileo Galilei a observat că o sticlă goală nu se sparge dacă lovești dopul cu o bară de lemn. Dacă însă sticla este plină cu apă și astupată, aceeași lovitură o face țăndări. Forța loviturii creează sub dop o presiune mare, care se transmite prin apă asupra întregii suprafețe a sticlei." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: presiunea gazelor și a lichidelor</b> <table class="tab"><tr><th>Obiectul</th><th>Ce se întâmplă</th><th>Explicația</th></tr><tr><td>Tubul cu pastă de dinți</td><td>apeși oriunde, pasta iese pe la capăt</td><td>presiunea se transmite în toate părțile</td></tr><tr><td>Pompa de bicicletă</td><td>anvelopa se întărește</td><td>mai mult gaz în același volum</td></tr><tr><td>Mingea lăsată în frig</td><td>se înmoaie</td><td>gazul rece apasă mai slab</td></tr><tr><td>Doza de spray</td><td>nu se ține lângă foc</td><td>gazul încălzit poate sparge doza</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: tubul cu pastă de dinți", enunt: `Apeși un tub cu pastă de dinți cu forța de 10&nbsp;N pe o suprafață de 4&nbsp;cm². Ce presiune suplimentară apare în pastă? Cu ce forță împinge ea dopul, dacă aria orificiului este de 0,5&nbsp;cm²?`,
      seDa: [`<i>F</i><sub>1</sub> = 10&nbsp;N`, `<i>S</i><sub>1</sub> = 4&nbsp;cm²`, `<i>S</i><sub>2</sub> = 0,5&nbsp;cm²`], si: [`<i>S</i><sub>1</sub> = 0,0004&nbsp;m²`, `<i>S</i><sub>2</sub> = 0,00005&nbsp;m²`],
      pasi: [`${q("p")} = ${fr(`<i>F</i><sub>1</sub>`, `<i>S</i><sub>1</sub>`)} = ${fr(`10&nbsp;N`, `0,0004&nbsp;m²`)} = 25&nbsp;000&nbsp;Pa`, `Pasta transmite presiunea la fel în toate direcțiile (legea lui Pascal):`, `<i>F</i><sub>2</sub> = ${q("p")} · <i>S</i><sub>2</sub> = 25&nbsp;000&nbsp;Pa × 0,00005&nbsp;m² = 1,25&nbsp;N`], r: `${q("p")} = 25&nbsp;kPa; <i>F</i><sub>2</sub> = 1,25&nbsp;N` },
    { t: "exemplu", titlu: "Problemă rezolvată: fereastra avionului", enunt: `În cabina unui avion presiunea aerului este de 80&nbsp;kPa, iar afară, la mare înălțime, de 30&nbsp;kPa. Cu ce forță suplimentară este împins spre exterior un hublou cu aria de 0,08&nbsp;m²?`,
      seDa: [`<i>p</i><sub>1</sub> = 80&nbsp;kPa`, `<i>p</i><sub>2</sub> = 30&nbsp;kPa`, `${q("S")} = 0,08&nbsp;m²`], si: [`<i>p</i><sub>1</sub> = 80&nbsp;000&nbsp;Pa`, `<i>p</i><sub>2</sub> = 30&nbsp;000&nbsp;Pa`],
      pasi: [`Diferența de presiune: 80&nbsp;000&nbsp;Pa − 30&nbsp;000&nbsp;Pa = 50&nbsp;000&nbsp;Pa`, `${q("F")} = 50&nbsp;000&nbsp;Pa × 0,08&nbsp;m² = 4000&nbsp;N`, `Este greutatea unui corp de circa 400&nbsp;kg, de aceea hubloul este gros și bine fixat.`], r: `${q("F")} = 4000&nbsp;N` },
    { t: "ret", titlu: "Reține", h: "<p>Presiunea gazului este cauzată de ciocnirile moleculelor de pereții vasului. Ea crește la comprimare, la pomparea gazului și la încălzire.</p><p>Legea lui Pascal: presiunea exercitată asupra unui lichid sau gaz se transmite la fel în toate direcțiile. Presiunea lichidelor și a gazelor se măsoară cu manometrele.</p>" },
    { t: "marimi", lista: ["p", "Fn", "S"] },
    { t: "concepte", lista: ["presiunea gazului", "ciocnirile moleculelor", "legea lui Pascal", "transmiterea presiunii", "manometrul metalic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce produce presiunea unui gaz asupra pereților vasului?",
      opt: ["greutatea vasului", "ciocnirile moleculelor de pereți", "lumina", "frecarea de pereți"], c: 1, ex: "Moleculele gazului lovesc neîncetat pereții vasului." },
    { id: "q2", tip: "af", text: "Gazul închis într-un vas apasă la fel asupra tuturor pereților.", c: true, ex: "Adevărat: moleculele se mișcă haotic și lovesc la fel de des toți pereții." },
    { id: "q3", tip: "af", text: "Un corp solid transmite presiunea la fel în toate direcțiile.", c: false, ex: "Fals. Solidul transmite forța doar în direcția ei. Legea lui Pascal este pentru lichide și gaze." },
    { id: "q4", tip: "mult", text: "Bifează modurile prin care crește presiunea aerului dintr-o minge.",
      opt: ["pompăm aer în ea", "o lăsăm la soare", "o ducem într-un loc rece", "o strângem, micșorându-i volumul", "scoatem puțin aer din ea"], c: [0, 1, 3],
      ex: "Presiunea crește când introducem gaz, când îl încălzim sau când îi micșorăm volumul." },
    { id: "q5", tip: "comp", text: "Presiunea exercitată asupra unui lichid sau gaz se transmite la fel în toate ___ .", c: ["direcțiile", "direcţiile", "directiile", "direcții", "părțile"], ex: "Legea lui Pascal." },
    { id: "q6", tip: "unic", text: "De ce baloanele de săpun sunt sferice?",
      opt: ["pentru că aerul din interior apasă la fel în toate direcțiile", "pentru că săpunul este greu", "pentru că le rotunjește vântul"], c: 0, ex: "Gazul apasă la fel asupra fiecărei porțiuni a peliculei, de aceea ea ia forma unei sfere." },
    { id: "q7", tip: "unic", text: "De ce buteliile cu gaz nu se păstrează la soare?",
      opt: ["gazul se răcește", "la încălzire presiunea gazului crește și butelia se poate sparge", "butelia își micșorează volumul"], c: 1, ex: "Încălzit, gazul lovește mai des și mai puternic pereții: presiunea crește." },
    { id: "q8", tip: "pot", text: "Potrivește instrumentul cu mărimea pe care o măsoară.",
      st: ["manometrul", "barometrul", "dinamometrul", "cântarul"], dr: ["forța", "presiunea lichidelor și a gazelor", "masa", "presiunea atmosferică"], c: [1, 3, 0, 2] },
    { id: "q9", tip: "af", text: "Când un camion este încărcat, presiunea aerului din anvelopele lui crește.", c: true, ex: "Adevărat: anvelopele se turtesc puțin, volumul aerului scade, iar presiunea lui crește." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Manometrul unei anvelope arată 2,2&nbsp;bar. Exprimă această presiune în kilopascali și în pascali. (1&nbsp;bar = 100&nbsp;000&nbsp;Pa)",
      cer: [{ l: `${p} =`, u: "kPa", v: 220 }, { l: `${p} =`, u: "Pa", v: 220000 }],
      rez: { seDa: [`${p} = 2,2&nbsp;bar`], si: [`${p} = 2,2 × 100&nbsp;000&nbsp;Pa = 220&nbsp;000&nbsp;Pa = 220&nbsp;kPa`], pasi: ["Transformarea este chiar rezolvarea."], r: `${p} = 220&nbsp;kPa = 220&nbsp;000&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "Pistonul unei seringi are aria de 2&nbsp;cm². Cu ce forță trebuie apăsat pistonul pentru ca presiunea apei din seringa astupată să crească cu 50&nbsp;kPa?",
      cer: [{ l: q("F"), u: "N", v: 10 }],
      rez: { seDa: [`${S} = 2&nbsp;cm²`, `${p} = 50&nbsp;kPa`], si: [`${S} = 0,0002&nbsp;m²`, `${p} = 50&nbsp;000&nbsp;Pa`], pasi: [`${q("F")} = ${p} · ${S} = 50&nbsp;000&nbsp;Pa × 0,0002&nbsp;m² = 10&nbsp;N`], r: `${q("F")} = 10&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Aerul din camera unei biciclete apasă cu o presiune de 300&nbsp;kPa mai mare decât presiunea aerului din exterior. Cu ce forță suplimentară apasă aerul pe o porțiune a camerei cu aria de 4&nbsp;cm²?",
      cer: [{ l: q("F"), u: "N", v: 120 }],
      rez: { seDa: [`${p} = 300&nbsp;kPa`, `${S} = 4&nbsp;cm²`], si: [`${p} = 300&nbsp;000&nbsp;Pa`, `${S} = 0,0004&nbsp;m²`], pasi: [`${q("F")} = ${p} · ${S} = 300&nbsp;000&nbsp;Pa × 0,0004&nbsp;m² = 120&nbsp;N`], r: `${q("F")} = 120&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Într-un vas închis, plin cu apă, apăsăm un piston cu aria de 5&nbsp;cm² cu forța de 20&nbsp;N. Ce presiune suplimentară apare în apă? Cu ce forță suplimentară apasă apa pe un perete lateral cu aria de 0,1&nbsp;m²?",
      cer: [{ l: p, u: "Pa", v: 40000 }, { l: q("F"), u: "N", v: 4000 }],
      indiciu: "După legea lui Pascal, presiunea suplimentară este aceeași în toată apa.",
      rez: { seDa: [`${F1} = 20&nbsp;N`, `${S1} = 5&nbsp;cm²`, `${S2} = 0,1&nbsp;m²`], si: [`${S1} = 0,0005&nbsp;m²`],
        pasi: [`${p} = ${fr(F1, S1)} = ${fr("20&nbsp;N", "0,0005&nbsp;m²")} = 40&nbsp;000&nbsp;Pa`, `Presiunea se transmite la fel în toate direcțiile: ${F2} = ${p} · ${S2} = 40&nbsp;000&nbsp;Pa × 0,1&nbsp;m² = 4000&nbsp;N`], r: `${p} = 40&nbsp;kPa; ${F2} = 4000&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Un manometru legat de o conductă de apă arată 250&nbsp;kPa. La ce adâncime într-un lac presiunea hidrostatică a apei ar fi aceeași? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 25 }],
      rez: { seDa: [`${p} = 250&nbsp;kPa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: [`${p} = 250&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("250&nbsp;000&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 25&nbsp;m`], r: `${h} = 25&nbsp;m` } },
    { id: "p6", nivel: 3, text: "O sticlă plină cu apă este astupată cu un dop cu aria de 3&nbsp;cm². Lovim dopul cu o forță de 60&nbsp;N. Ce presiune suplimentară apare în apă și cu ce forță suplimentară apasă apa asupra fundului sticlei, care are aria de 50&nbsp;cm²? Explică de ce sticla se poate sparge.",
      cer: [{ l: p, u: "Pa", v: 200000 }, { l: q("F"), u: "N", v: 1000 }],
      rez: { seDa: [`${F1} = 60&nbsp;N`, `${S1} = 3&nbsp;cm²`, `${S2} = 50&nbsp;cm²`], si: [`${S1} = 0,0003&nbsp;m²`, `${S2} = 0,005&nbsp;m²`],
        pasi: [`${p} = ${fr(F1, S1)} = ${fr("60&nbsp;N", "0,0003&nbsp;m²")} = 200&nbsp;000&nbsp;Pa`, `${F2} = ${p} · ${S2} = 200&nbsp;000&nbsp;Pa × 0,005&nbsp;m² = 1000&nbsp;N`, "Presiunea se transmite asupra întregii suprafețe a sticlei. Forțele asupra fundului și pereților sunt mult mai mari decât lovitura, de aceea sticla se poate sparge."],
        r: `${p} = 200&nbsp;kPa; ${F2} = 1000&nbsp;N` } }
  ]
};

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "Ceainicul, stropitoarea, apeductul orașului și frâna automobilului au ceva în comun: în ele lichidul trece dintr-o parte în alta. Afli legea vaselor comunicante și cum presa hidraulică transformă o forță mică într-o forță mare.",
  invata: [
    { t: "p", h: "Lichidele nu au formă proprie: ele iau forma vasului în care sunt turnate. Interesant este cum se așază lichidul în vase care sunt unite între ele, de exemplu în corpul ceainicului și în gura lui." },
    { t: "def", titlu: "Vasele comunicante", h: "<p>Vasele unite între ele în partea de jos, astfel încât lichidul poate trece dintr-unul în altul, se numesc <b>vase comunicante</b>.</p>" },
    { t: "fig", id: "vase", foto: "img/t35-vase.webp", h: 632, cap: "Vase comunicante. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 72.5, y: 82, t: "Tubul în formă de U", d: "Oricât am înclina tubul, apa se așază la același nivel în ambele ramuri.", k: ["u"] },
        { x: 21, y: 32, t: "Vase de forme diferite", d: "Chiar dacă vasele sunt late, înguste sau înclinate, apa ajunge în toate la același nivel.", k: ["forme"] },
        { x: 93, y: 46, t: "Ceainicul", d: "Corpul ceainicului și gura lui formează vase comunicante. Ceainicul se poate umple doar până la nivelul gurii.", k: ["ceai"] }
      ] },
    { t: "def", titlu: "Legea vaselor comunicante", h: "<p>În vasele comunicante care conțin același lichid în repaus, suprafețele libere ale lichidului se află <b>la același nivel</b>.</p>" },
    { t: "p", h: "De ce? Să ne imaginăm un strat subțire de lichid chiar în locul unde vasele se unesc. Din stânga îl apasă coloana din primul vas, cu presiunea ρ · g · h<sub>1</sub>, iar din dreapta coloana din al doilea vas, cu ρ · g · h<sub>2</sub>. Dacă nivelurile ar fi diferite, presiunile ar fi diferite, iar lichidul ar curge spre partea cu presiunea mai mică până când nivelurile se egalează." },
    { t: "stop", q: "Gura unui ceainic este mai jos decât marginea capacului. Până la ce nivel se poate umple ceainicul cu apă?",
      opt: ["până la marginea capacului", "până la nivelul gurii", "doar până la jumătate"], c: 1,
      ex: "Ceainicul și gura lui sunt vase comunicante. Când apa ajunge la nivelul gurii, ea începe să curgă afară.",
      indiciu: "Aplică legea vaselor comunicante." },
    { t: "p", h: "Pe legea vaselor comunicante se bazează sistemul de aprovizionare cu apă a localităților: apa este pompată într-un <b>turn de apă</b> sau într-un rezervor așezat pe un loc înalt și ajunge prin țevi în case, la înălțimi mai mici decât nivelul apei din turn. Tot pe această lege funcționează ecluzele de pe râuri, havuzurile, fântânile arteziene și sticla care arată nivelul apei în boiler." },
    { t: "fig", id: "foto-turn", foto: "img/t35-turn.webp", alt: "Alimentarea cu apă dintr-un turn: rezervorul și conductele sunt vase comunicante.", cap: "Alimentarea cu apă dintr-un turn: rezervorul și conductele sunt vase comunicante. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31, y: 17, t: "Rezervorul", d: "Apa este pompată în rezervorul turnului, mai sus decât toate casele.", k: ["t"] },
        { x: 47, y: 90, t: "Conducta", d: "Trece pe sub pământ și leagă turnul de fiecare casă.", k: ["c"] },
        { x: 84, y: 63, t: "Robinetul din casă", d: "Se află cu h mai jos decât apa din rezervor. Presiunea la robinet este p = ρ · g · h, de aceea apa curge fără altă pompă.", k: ["h"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Legea vaselor comunicante este valabilă doar pentru același lichid. Dacă într-un tub în U turnăm apă, iar într-o ramură adăugăm ulei, nivelurile nu mai sunt egale. Presiunile coloanelor deasupra nivelului de separație sunt egale: ρ<sub>1</sub> · h<sub>1</sub> = ρ<sub>2</sub> · h<sub>2</sub>. Uleiul, fiind mai ușor, formează o coloană mai înaltă decât apa." },
    { t: "p", h: `Legea lui Pascal stă la baza mașinilor hidraulice. Cea mai simplă este <b>presa hidraulică</b>. Ea are doi cilindri de diametre diferite, uniți între ei, umpluți cu ulei și închiși cu pistoane. Apăsăm pistonul mic, cu aria ${S1}, cu forța ${F1}. Sub el apare presiunea ${p} = ${fr(F1, S1)}. După legea lui Pascal, această presiune se transmite neschimbată și pistonului mare, cu aria ${S2}, care este împins în sus cu forța ${F2} = ${p} · ${S2}.` },
    { t: "fig", id: "presa", foto: "img/s-depozit.webp", h: 756, cap: "Presa hidraulică. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8, y: 50, t: "Pistonul mic", d: "Asupra lui acționăm cu o forță mică F<sub>1</sub>, orientată în jos.", k: ["mic"] },
        { x: 86, y: 56, t: "Pistonul mare", d: "Uleiul îl împinge în sus cu forța F<sub>2</sub>, de atâtea ori mai mare decât F<sub>1</sub>, de câte ori aria lui este mai mare.", k: ["mare"] },
        { x: 41, y: 86, t: "Uleiul", d: "Transmite presiunea de la pistonul mic la cel mare, la fel în toate direcțiile.", k: ["ulei"] },
        { x: 47, y: 40, t: "Corpul presat", d: "Pistonul mare ridică sau presează corpul așezat pe el: un automobil, un balot de fân, o piesă de metal.", k: ["corp"] }
      ] },
    { t: "fbox", titlu: "presei hidraulice", f: `${fr(F2, F1)} = ${fr(S2, S1)}`, q: ["F", "S"],
      forme: { F: `${F2} = ${F1} · ${fr(S2, S1)}`, S: `${S2} = ${S1} · ${fr(F2, F1)}` },
      nota: "De câte ori aria pistonului mare este mai mare decât aria pistonului mic, de atâtea ori forța care acționează asupra lui este mai mare." },
    { t: "p", h: "Presa ne face să câștigăm în forță, dar nu și în distanță: pistonul mic trebuie împins mult în jos, iar cel mare urcă doar puțin, pentru că volumul de ulei trecut dintr-un cilindru în altul este același." },
    { t: "sim", nume: "presa" },
    { t: "exemplu", enunt: "Pistoanele unei prese hidraulice au ariile de 4&nbsp;cm² și 200&nbsp;cm². Asupra pistonului mic se acționează cu o forță de 150&nbsp;N. Ce forță acționează asupra pistonului mare?",
      seDa: [`${S1} = 4&nbsp;cm²`, `${S2} = 200&nbsp;cm²`, `${F1} = 150&nbsp;N`], si: ["Ariile se pot compara direct, în aceleași unități (cm²)."],
      pasi: [`${fr(S2, S1)} = ${fr("200&nbsp;cm²", "4&nbsp;cm²")} = 50`, `${F2} = ${F1} · ${fr(S2, S1)} = 150&nbsp;N × 50 = 7500&nbsp;N`], r: `${F2} = 7500&nbsp;N` },
    { t: "fig", id: "frana", foto: "img/t35-frana.webp", h: 560, cap: "Frâna hidraulică a automobilului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37, y: 64, t: "Pedala de frână", d: "Șoferul apasă pedala cu piciorul, cu o forță relativ mică.", k: ["pedala"] },
        { x: 43, y: 29, t: "Cilindrul principal", d: "Pistonul lui împinge lichidul de frână în conducte.", k: ["princ"] },
        { x: 73, y: 24, t: "Conducta cu lichid de frână", d: "Prin lichid presiunea se transmite la fel spre toate roțile.", k: ["conducta"] },
        { x: 94, y: 70, t: "Cilindrul roții și plăcuțele", d: "Pistoanele mai mari ale cilindrilor de la roți apasă puternic plăcuțele de frână pe discul fixat de roată.", k: ["roata"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Ia două seringi fără ace, una mică și una mare, și unește-le cu un tub subțire. Umple sistemul cu apă, fără bule de aer. Apasă pistonul seringii mici și ține cu cealaltă mână pistonul seringii mari. Apoi invers. În care caz ții mai ușor? Cum se mișcă pistoanele?" },
    { t: "fig", id: "foto-seringi", foto: "img/t35-seringi.webp", alt: "Două seringi unite, pline cu apă. Încearcă mai întâi, apoi compară cu răspunsul.", cap: "Două seringi unite, pline cu apă. Încearcă mai întâi, apoi compară cu răspunsul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19, y: 35, t: "Seringa mică", d: "Pistonul ei are aria mică, deci aceeași presiune îl împinge cu o forță <b>mică</b>. Pe el îl ții ușor, dar se mișcă mult.", k: ["m"] },
        { x: 80, y: 30, t: "Seringa mare", d: "Pistonul ei are aria mare, deci forța este <b>mare</b>: îl ții mai greu. În schimb, el se mișcă puțin.", k: ["g"] },
        { x: 48, y: 60, t: "Tubul", d: "Prin apă presiunea se transmite la fel în ambele seringi, după legea lui Pascal.", k: ["t"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>În vasele comunicante cu același lichid în repaus, suprafețele libere sunt la același nivel.</p><p>Presa hidraulică se bazează pe legea lui Pascal: ${fr(F2, F1)} = ${fr(S2, S1)}. Câștigăm în forță de atâtea ori de câte ori aria pistonului mare este mai mare decât a celui mic.</p>` },
    { t: "marimi", lista: ["p", "F", "S"] },
    { t: "concepte", lista: ["vase comunicante", "legea vaselor comunicante", "turn de apă", "presa hidraulică", "câștig în forță", "frâna hidraulică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce afirmă legea vaselor comunicante?",
      opt: ["lichidul este mai sus în vasul mai larg", "în vasele comunicante cu același lichid, suprafețele libere sunt la același nivel", "lichidul este mai sus în vasul mai îngust", "presiunea este mai mare în vasul mai mare"], c: 1, ex: "Suprafețele libere ale aceluiași lichid în repaus se află la același nivel." },
    { id: "q2", tip: "mult", text: "Bifează exemplele de vase comunicante.",
      opt: ["ceainicul", "stropitoarea", "un pahar", "tubul în formă de U", "o sticlă închisă"], c: [0, 1, 3], ex: "Ceainicul și stropitoarea au corpul unit cu gura, iar tubul în U are două ramuri unite." },
    { id: "q3", tip: "af", text: "Într-un tub în U cu apă, nivelul apei este mai sus în ramura mai largă.", c: false, ex: "Fals. Nivelul nu depinde de lățimea ramurilor: el este același." },
    { id: "q4", tip: "af", text: "Presa hidraulică funcționează pe baza legii lui Pascal.", c: true, ex: "Adevărat: presiunea creată de pistonul mic se transmite pistonului mare." },
    { id: "q5", tip: "unic", text: "Aria pistonului mare al unei prese este de 30 de ori mai mare decât aria pistonului mic. Asupra pistonului mic apăsăm cu 50&nbsp;N. Ce forță acționează asupra pistonului mare?",
      opt: ["50&nbsp;N", "80&nbsp;N", "1500&nbsp;N", "1,7&nbsp;N"], c: 2, ex: "F<sub>2</sub> = 50&nbsp;N × 30 = 1500&nbsp;N." },
    { id: "q6", tip: "comp", text: "Frâna hidraulică a automobilului funcționează pe baza legii lui ___ .", c: ["pascal"], ex: "Legea lui Pascal: presiunea se transmite prin lichidul de frână la toate roțile." },
    { id: "q7", tip: "unic", text: "De ce turnul de apă se construiește pe un loc înalt?",
      opt: ["apa urcă prin țevi în case până la nivelul apei din turn", "apa se păstrează mai rece", "ca să se vadă de departe"], c: 0, ex: "Turnul și țevile formează vase comunicante. Apa poate ajunge doar în locurile aflate mai jos decât nivelul ei din turn." },
    { id: "q8", tip: "pot", text: "Potrivește dispozitivul cu legea pe care se bazează.",
      st: ["presa hidraulică", "ceainicul", "sticla de nivel a boilerului", "frâna hidraulică"], dr: ["legea vaselor comunicante", "legea lui Pascal"], c: [1, 0, 0, 1] },
    { id: "q9", tip: "comp", text: "Pistonul mic al unei prese are aria de 2&nbsp;cm², iar cel mare de 80&nbsp;cm². De câte ori forța asupra pistonului mare este mai mare? ___", num: true, c: [40], ex: "80&nbsp;cm² : 2&nbsp;cm² = 40." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pistoanele unei prese hidraulice au ariile de 5&nbsp;cm² și 500&nbsp;cm². Asupra pistonului mic se acționează cu o forță de 200&nbsp;N. Ce forță acționează asupra pistonului mare?",
      cer: [{ l: F2, u: "N", v: 20000 }],
      rez: { seDa: [`${S1} = 5&nbsp;cm²`, `${S2} = 500&nbsp;cm²`, `${F1} = 200&nbsp;N`], si: ["ariile se compară în aceleași unități"], pasi: [`${fr(S2, S1)} = ${fr("500&nbsp;cm²", "5&nbsp;cm²")} = 100`, `${F2} = ${F1} · ${fr(S2, S1)} = 200&nbsp;N × 100 = 20&nbsp;000&nbsp;N`], r: `${F2} = 20&nbsp;000&nbsp;N = 20&nbsp;kN` } },
    { id: "p2", nivel: 1, text: "Un robinet se află cu 25&nbsp;m mai jos decât nivelul apei din turnul de apă. Ce presiune are apa în robinetul închis? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 250000 }],
      rez: { seDa: [`${h} = 25&nbsp;m`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["datele sunt în SI"], pasi: [`${p} = ${rho} · ${g} · ${h} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 25&nbsp;m = 250&nbsp;000&nbsp;Pa`], r: `${p} = 250&nbsp;kPa` } },
    { id: "p3", nivel: 2, text: "Un automobil cu masa de 1200&nbsp;kg este așezat pe pistonul mare al unei prese, cu aria de 0,06&nbsp;m². Pistonul mic are aria de 6&nbsp;cm². Ce forță trebuie aplicată pistonului mic ca să ridice automobilul? (g = 10&nbsp;N/kg)",
      cer: [{ l: F2, u: "N", v: 12000 }, { l: F1, u: "N", v: 120 }],
      indiciu: "Pistonul mare trebuie să echilibreze greutatea automobilului.",
      rez: { seDa: [`${m} = 1200&nbsp;kg`, `${S2} = 0,06&nbsp;m²`, `${S1} = 6&nbsp;cm²`, g10], si: [`${S1} = 0,0006&nbsp;m²`],
        pasi: [`${F2} = ${G} = ${m} · ${g} = 1200&nbsp;kg × 10&nbsp;N/kg = 12&nbsp;000&nbsp;N`, `${fr(S2, S1)} = ${fr("0,06&nbsp;m²", "0,0006&nbsp;m²")} = 100`, `${F1} = ${fr(F2, "100")} = 120&nbsp;N`], r: `${F1} = 120&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Apa dintr-un havuz iese cu presiunea de 300&nbsp;kPa. Cu cât este mai sus nivelul apei din rezervor decât havuzul? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 30 }],
      rez: { seDa: [`${p} = 300&nbsp;kPa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: [`${p} = 300&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("300&nbsp;000&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 30&nbsp;m`], r: `${h} = 30&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Într-un tub în formă de U s-a turnat apă, iar apoi într-o ramură s-a adăugat ulei (900&nbsp;kg/m³). Coloana de ulei de deasupra nivelului de separație are 20&nbsp;cm. Ce înălțime are coloana de apă din cealaltă ramură, deasupra aceluiași nivel? Cu cât diferă nivelurile?",
      cer: [{ l: `${h1} (apă)`, u: "cm", v: 18 }, { l: "diferența de nivel", u: "cm", v: 2 }],
      indiciu: "La nivelul de separație presiunile coloanelor sunt egale: ρ<sub>1</sub> · h<sub>1</sub> = ρ<sub>2</sub> · h<sub>2</sub>.",
      rez: { seDa: [`${r1} = 1000&nbsp;kg/m³`, `${r2} = 900&nbsp;kg/m³`, `${h2} = 20&nbsp;cm`], si: ["înălțimile se pot lăsa în centimetri"],
        pasi: [`${r1} · ${g} · ${h1} = ${r2} · ${g} · ${h2}, deci ${h1} = ${fr(`${r2} · ${h2}`, r1)}`, `${h1} = ${fr("900&nbsp;kg/m³ × 20&nbsp;cm", "1000&nbsp;kg/m³")} = 18&nbsp;cm`, "Diferența de nivel: 20&nbsp;cm − 18&nbsp;cm = 2&nbsp;cm (uleiul este mai sus)."], r: `${h1} = 18&nbsp;cm; diferența 2&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Pistonul mic al unei prese hidraulice coboară cu 20&nbsp;cm, iar pistonul mare urcă cu 4&nbsp;mm. Asupra pistonului mic se acționează cu o forță de 100&nbsp;N, iar aria lui este de 3&nbsp;cm². Determină forța cu care pistonul mare apasă corpul și aria pistonului mare.",
      cer: [{ l: F2, u: "N", v: 5000 }, { l: S2, u: "cm²", v: 150 }],
      indiciu: "Volumul de ulei care trece dintr-un cilindru în altul este același: S<sub>1</sub> · d<sub>1</sub> = S<sub>2</sub> · d<sub>2</sub>.",
      rez: { seDa: [`${F1} = 100&nbsp;N`, `${S1} = 3&nbsp;cm²`, "d<sub>1</sub> = 20&nbsp;cm", "d<sub>2</sub> = 4&nbsp;mm"], si: ["d<sub>1</sub> = 200&nbsp;mm"],
        pasi: [`Volumul uleiului este același: ${S1} · d<sub>1</sub> = ${S2} · d<sub>2</sub>, deci ${fr(S2, S1)} = ${fr("d<sub>1</sub>", "d<sub>2</sub>")} = ${fr("200&nbsp;mm", "4&nbsp;mm")} = 50`, `${F2} = ${F1} · 50 = 100&nbsp;N × 50 = 5000&nbsp;N`, `${S2} = ${S1} · 50 = 3&nbsp;cm² × 50 = 150&nbsp;cm²`], r: `${F2} = 5000&nbsp;N; ${S2} = 150&nbsp;cm²` } }
  ]
};

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "În apă îți poți ridica ușor prietenul, iar o navă de oțel de mii de tone plutește. Asupra corpurilor din lichid acționează o forță orientată în sus. Afli cât de mare este această forță și de ce unele corpuri plutesc, iar altele se scufundă.",
  invata: [
    { t: "p", h: "Când intri în apă, te simți mai ușor. Să verificăm cu dinamometrul. O piatră suspendată de dinamometru, în aer, îl face să arate 3&nbsp;N. Când o cufundăm în apă, dinamometrul arată doar 1,8&nbsp;N. Ponderea pietrei s-a micșorat, pentru că apa o împinge în sus." },
    { t: "fig", id: "arhDin", foto: "img/t36-cantarire.webp", h: 756, cap: "Același corp cântărit în aer și în apă. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13, y: 70, t: "Corpul în aer", d: "Dinamometrul arată ponderea corpului în aer, P<sub>1</sub> = 3&nbsp;N.", k: ["aer"] },
        { x: 84, y: 74, t: "Corpul în apă", d: "Dinamometrul arată mai puțin: P<sub>2</sub> = 1,8&nbsp;N. Resortul este întins mai puțin.", k: ["apa"] },
        { x: 60, y: 62, t: "Forța Arhimede", d: "Apa împinge corpul vertical în sus cu forța F<sub>A</sub> = 3&nbsp;N − 1,8&nbsp;N = 1,2&nbsp;N. Forța este aplicată corpului.", k: ["fa"] }
      ] },
    { t: "def", titlu: "Forța Arhimede", h: `<p>Asupra corpurilor cufundate într-un lichid (sau gaz) acționează o forță orientată vertical în sus, numită <b>forța Arhimede</b> ${FA}.</p><p>Ea se determină măsurând de două ori ponderea corpului, în aer și în lichid, și calculând diferența.</p>` },
    { t: "fbox", titlu: "forței Arhimede (cu dinamometrul)", f: `${FA} = ${P1} − ${P2}`, q: ["FA", "P1", "P2"],
      forme: { P2: `${P2} = ${P1} − ${FA}`, P1: `${P1} = ${P2} + ${FA}` } },
    { t: "p", h: "De unde apare această forță? Lichidul apasă asupra corpului din toate părțile, dar presiunea crește cu adâncimea." },
    { t: "fig", id: "arhimede", cap: "De ce apare forța Arhimede, pas cu pas. Folosește săgețile.", pasi: [
        { t: `Un corp în formă de paralelipiped este cufundat complet în apă. Fața de sus se află la adâncimea ${h1}, iar fața de jos la adâncimea ${h2}.`, on: ["corp", "adanc"], ascunde: ["f1", "f2", "lat", "fa"] },
        { t: `Asupra feței de sus apa apasă în jos cu forța ${F1} = ${p1} · ${S}. Asupra feței de jos apasă în sus cu forța ${F2} = ${p2} · ${S}. Fața de jos este mai adâncă, deci ${F2} > ${F1}.`, on: ["f1", "f2"], ascunde: ["lat", "fa"] },
        { t: "Forțele care apasă asupra fețelor laterale sunt egale și opuse, deci se echilibrează.", on: ["lat"], ascunde: ["fa"] },
        { t: `Rezultanta este orientată în sus: ${FA} = ${F2} − ${F1}. Aceasta este forța Arhimede, aplicată corpului.`, on: ["fa"], ascunde: ["f1", "f2", "lat"] }
      ] },
    { t: "p", h: `Să calculăm: ${FA} = ${F2} − ${F1} = ${rho} · ${g} · ${h2} · ${S} − ${rho} · ${g} · ${h1} · ${S} = ${rho} · ${g} · ${S} · (${h2} − ${h1}). Produsul ${S} · (${h2} − ${h1}) este volumul corpului, adică volumul lichidului pe care corpul îl dezlocuiește. Iar ${rho} · ${Vd} · ${g} este ponderea acestui lichid.` },
    { t: "def", titlu: "Legea lui Arhimede", h: "<p>Asupra unui corp cufundat într-un lichid (sau gaz) acționează o forță orientată vertical în sus, <b>egală cu ponderea lichidului (gazului) dezlocuit</b> de corp.</p>" },
    { t: "fbox", titlu: "forței Arhimede", f: `${FA} = ${rl} · ${g} · ${Vd}`, q: ["FA", "rhol", "g", "Vd"],
      forme: { Vd: `${Vd} = ${fr(FA, `${rl} · ${g}`)}`, rhol: `${rl} = ${fr(FA, `${g} · ${Vd}`)}` },
      nota: "Forța Arhimede depinde de densitatea lichidului și de volumul părții cufundate. Nu depinde de densitatea corpului și nici de adâncime." },
    { t: "ist", img: "img/savant-arhimede.webp", sursa: "Imaginat de pictorul Domenico Fetti, circa 1620", titlu: "Arhimede (287–212 î.Hr.)", h: "Matematician, fizician și inventator din Siracuza, în Sicilia, unul dintre cei mai mari savanți ai Antichității. A stabilit legea pârghiei și legea care îi poartă numele. Se povestește că a descoperit-o în baie, încercând să afle dacă coroana regelui Hieron era din aur curat, și că a strigat atunci „Evrika!” („Am găsit!”)." },
    { t: "stop", q: "Un cub de aluminiu și un cub de fier, cu același volum, sunt cufundate complet în apă. Asupra căruia acționează o forță Arhimede mai mare?",
      opt: ["asupra cubului de aluminiu", "asupra cubului de fier", "forțele sunt egale"], c: 2,
      ex: "Forța Arhimede depinde doar de densitatea lichidului și de volumul dezlocuit. Volumele sunt egale, lichidul este același, deci forțele sunt egale.",
      indiciu: "Apare densitatea corpului în formula forței Arhimede?" },
    { t: "sim", nume: "arhimede" },
    { t: "p", h: `Asupra unui corp din lichid acționează două forțe: forța de greutate ${G}, orientată în jos, și forța Arhimede ${FA}, orientată în sus. Comparându-le aflăm ce se întâmplă cu corpul.` },
    { t: "fig", id: "plutire", foto: "img/s-acvariu.webp", h: 756, cap: "Plutirea corpurilor. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 20, y: 69, t: "G > F<sub>A</sub>", d: "Greutatea este mai mare decât forța Arhimede. Corpul coboară la fundul vasului. Așa se întâmplă când densitatea corpului este mai mare decât a lichidului.", k: ["a"] },
        { x: 35, y: 50, t: "G = F<sub>A</sub>", d: "Forțele se echilibrează. Corpul plutește în interiorul lichidului, la orice adâncime. Densitatea corpului este egală cu a lichidului.", k: ["b"] },
        { x: 50, y: 50, t: "Plutire la suprafață", d: "Densitatea corpului este mai mică decât a lichidului. Corpul urcă și plutește la suprafață, cufundat doar parțial: forța Arhimede asupra părții cufundate este egală cu greutatea corpului. Ea este aplicată în centrul părții cufundate.", k: ["c"] }
      ] },
    { t: "def", titlu: "Condițiile de plutire", h: "<p>Dacă <b>ρ<sub>c</sub> > ρ<sub>l</sub></b>, corpul se scufundă.</p><p>Dacă <b>ρ<sub>c</sub> = ρ<sub>l</sub></b>, corpul plutește în interiorul lichidului.</p><p>Dacă <b>ρ<sub>c</sub> < ρ<sub>l</sub></b>, corpul plutește la suprafață, cufundat parțial.</p>" },
    { t: "p", h: `Pentru un corp care plutește la suprafață, forța Arhimede este egală cu greutatea lui: ${rl} · ${g} · ${Vd} = ${rc} · ${g} · ${Vc}. De aici aflăm ce parte din corp se află în lichid.` },
    { t: "fbox", titlu: "plutirii la suprafață", f: `${fr(Vd, Vc)} = ${fr(rc, rl)}`, q: ["Vd", "Vc", "rhoc", "rhol"],
      nota: "Raportul dintre volumul părții cufundate și volumul corpului este egal cu raportul dintre densitatea corpului și densitatea lichidului." },
    { t: "stop", q: "Ce parte din volumul unui bloc de gheață (900&nbsp;kg/m³) se află sub apa dulce (1000&nbsp;kg/m³)?",
      opt: ["o zecime", "jumătate", "nouă zecimi", "tot blocul"], c: 2,
      ex: "V<sub>d</sub> : V<sub>c</sub> = 900 : 1000 = 0,9. De aceea din ghețari (aisberguri) se vede doar o mică parte.",
      indiciu: "Folosește raportul densităților." },
    { t: "fig", id: "foto-aisberg", foto: "img/t36-aisberg.webp", alt: "Un aisberg: deasupra apei se vede doar o mică parte din volumul lui.", cap: "Un aisberg: deasupra apei se vede doar o mică parte din volumul lui. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 72, y: 20, t: "Deasupra apei", d: "Aproximativ o zecime din volumul gheții.", k: ["s"] },
        { x: 73, y: 66, t: "Sub apă", d: "Aproximativ nouă zecimi din volum. Apa dezlocuită de această parte cântărește cât tot aisbergul.", k: ["j"] }
      ] },
    { t: "sim", nume: "plutire" },
    { t: "p", h: "Nava de oțel plutește pentru că are un corp gol, plin cu aer: ea dezlocuiește un volum mare de apă, a cărui pondere echilibrează greutatea navei. Adâncimea până la care nava se afundă este marcată pe ea prin <b>linia de plutire</b>. <b>Submarinul</b> se scufundă umplându-și rezervoarele cu apă și iese la suprafață scoțând apa cu aer comprimat. Legea lui Arhimede este valabilă și pentru gaze: <b>baloanele cu aer cald</b> sau cu heliu urcă pentru că forța Arhimede din partea aerului este mai mare decât greutatea lor." },
    { t: "fig", id: "foto-navaplut", foto: "img/t36-navaplut.webp", alt: "Nava plutește: forța Arhimede echilibrează greutatea ei.", cap: "Nava plutește: forța Arhimede echilibrează greutatea ei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 91, y: 56, t: "Linia de plutire", d: "Arată până unde se poate cufunda nava. Cu încărcătura mai mare, nava se afundă mai mult.", k: ["l"] },
        { x: 15, y: 62, t: "Corpul gol", d: "În interior este mult aer, de aceea densitatea medie a navei este mai mică decât a apei.", k: ["c"] },
        { x: 42, y: 94, t: "Partea cufundată", d: "Se află sub apă (conturul punctat o arată aproximativ) și dezlocuiește un volum mare de apă.", k: ["v"] },
        { x: 61, y: 85, t: "Forțele", d: "Ponderea apei dezlocuite este egală cu greutatea navei cu tot cu încărcătură: F<sub>A</sub> = G.", k: ["f"] }
      ] },
    { t: "exemplu", enunt: "Un cub de aluminiu (2700&nbsp;kg/m³) cu muchia de 4&nbsp;cm este suspendat de un dinamometru și cufundat complet în apă. Determină forța Arhimede, ponderea cubului în aer și indicația dinamometrului în apă. (g = 10&nbsp;N/kg)",
      seDa: ["a = 4&nbsp;cm", `${rc} = 2700&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["a = 0,04&nbsp;m"],
      pasi: [`${Vc} = a³ = (0,04&nbsp;m)³ = 0,000064&nbsp;m³ = ${Vd}`, `${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,000064&nbsp;m³ = 0,64&nbsp;N`, `${P1} = ${rc} · ${Vc} · ${g} = 2700&nbsp;kg/m³ × 0,000064&nbsp;m³ × 10&nbsp;N/kg ≈ 1,73&nbsp;N`, `${P2} = ${P1} − ${FA} = 1,728&nbsp;N − 0,64&nbsp;N ≈ 1,09&nbsp;N`],
      r: `${FA} = 0,64&nbsp;N; ${P1} ≈ 1,73&nbsp;N; ${P2} ≈ 1,09&nbsp;N` },
    { t: "exp", titlu: "Experimentează acasă", h: "Pune un ou crud într-un pahar cu apă: oul se scufundă. Scoate-l, dizolvă în apă câteva linguri de sare și pune oul din nou. Ce observi? Toarnă apoi încet apă dulce deasupra apei sărate: oul poate rămâne „suspendat” la mijloc. Explică cu ajutorul condițiilor de plutire." },
    { t: "fig", id: "foto-ou", foto: "img/t36-ou.webp", alt: "Oul în apă dulce, între apă dulce și apă sărată, în apă foarte sărată. Compară cu ce ai obținut.", cap: "Oul în apă dulce, între apă dulce și apă sărată, în apă foarte sărată. Compară cu ce ai obținut. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 26, y: 28, t: "Apă dulce", d: "Densitatea oului este mai mare decât a apei: G > F<sub>A</sub>, deci oul se scufundă.", k: ["a"] },
        { x: 50.5, y: 28, t: "Apă dulce peste apă sărată", d: "Oul se scufundă în apa dulce, dar plutește pe apa sărată de jos, care este mai densă. Rămâne la mijloc.", k: ["b"] },
        { x: 75, y: 28, t: "Apă foarte sărată", d: "Sarea mărește densitatea apei peste cea a oului, deci oul plutește la suprafață.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Legea lui Arhimede: asupra corpului cufundat în lichid sau gaz acționează o forță orientată vertical în sus, egală cu ponderea fluidului dezlocuit: ${FA} = ${rl} · ${g} · ${Vd}. Cu dinamometrul: ${FA} = ${P1} − ${P2}.</p><p>Corpul se scufundă dacă ρ<sub>c</sub> > ρ<sub>l</sub>, plutește în interiorul lichidului dacă ρ<sub>c</sub> = ρ<sub>l</sub> și plutește la suprafață dacă ρ<sub>c</sub> < ρ<sub>l</sub>.</p>` },
    { t: "marimi", lista: ["FA", "P1", "P2", "rhol", "Vd", "Vc", "rhoc"] },
    { t: "concepte", lista: ["forța Arhimede", "legea lui Arhimede", "lichidul dezlocuit", "condițiile de plutire", "linia de plutire", "submarinul", "baloanele cu aer cald"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum este orientată forța Arhimede?",
      opt: ["vertical în jos", "vertical în sus", "orizontal", "în orice direcție"], c: 1, ex: "Forța Arhimede este orientată vertical în sus." },
    { id: "q2", tip: "comp", text: "Un corp suspendat de dinamometru arată în aer 5&nbsp;N, iar în apă 3,2&nbsp;N. Forța Arhimede este ___ N.", num: true, c: [1.8], ex: "F<sub>A</sub> = 5&nbsp;N − 3,2&nbsp;N = 1,8&nbsp;N." },
    { id: "q3", tip: "af", text: "Forța Arhimede depinde de densitatea substanței din care este făcut corpul.", c: false, ex: "Fals. Ea depinde de densitatea lichidului și de volumul părții cufundate." },
    { id: "q4", tip: "af", text: "Forța Arhimede acționează și asupra corpurilor aflate în aer.", c: true, ex: "Adevărat. De aceea urcă baloanele cu heliu sau cu aer cald." },
    { id: "q5", tip: "unic", text: "Un cartof este cufundat complet o dată în apă (1000&nbsp;kg/m³), altă dată în alcool (800&nbsp;kg/m³). În care caz forța Arhimede este mai mare?",
      opt: ["în apă", "în alcool", "forțele sunt egale"], c: 0, ex: "Volumul dezlocuit este același, iar apa are densitatea mai mare." },
    { id: "q6", tip: "pot", text: "Ce se întâmplă cu fiecare corp pus în apă (1000&nbsp;kg/m³)?",
      st: ["lemn de pin, 500&nbsp;kg/m³", "fier, 7800&nbsp;kg/m³", "gheață, 900&nbsp;kg/m³", "un corp cu densitatea 1000&nbsp;kg/m³"], dr: ["se scufundă", "plutește la suprafață", "plutește în interiorul apei"], c: [1, 0, 1, 2] },
    { id: "q7", tip: "unic", text: "De ce un om plutește foarte ușor în Marea Moartă?",
      opt: ["apa este foarte caldă", "apa este foarte sărată și are densitatea mare", "acolo nu sunt valuri"], c: 1, ex: "Apa Mării Moarte are densitatea de aproximativ 1200&nbsp;kg/m³, mai mare decât densitatea corpului omenesc." },
    { id: "q8", tip: "mult", text: "Bifează ce mărește forța Arhimede asupra unui corp cufundat complet.",
      opt: ["un corp cu volum mai mare", "un lichid cu densitate mai mare", "o adâncime mai mare", "un corp mai greu, cu același volum"], c: [0, 1],
      ex: "F<sub>A</sub> = ρ<sub>l</sub> · g · V<sub>d</sub>: contează densitatea lichidului și volumul dezlocuit, nu adâncimea și nici masa corpului." },
    { id: "q9", tip: "unic", text: "O bârnă plutește în apă, cufundată pe jumătate. Ce densitate are lemnul?",
      opt: ["250&nbsp;kg/m³", "500&nbsp;kg/m³", "1000&nbsp;kg/m³", "2000&nbsp;kg/m³"], c: 1, ex: "ρ<sub>c</sub> = ρ<sub>l</sub> · V<sub>d</sub> : V<sub>c</sub> = 1000&nbsp;kg/m³ × 0,5 = 500&nbsp;kg/m³." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un corp suspendat de un dinamometru îl face să arate 4&nbsp;N în aer și 2,5&nbsp;N în apă. Determină forța Arhimede.",
      cer: [{ l: FA, u: "N", v: 1.5 }],
      rez: { seDa: [`${P1} = 4&nbsp;N`, `${P2} = 2,5&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${FA} = ${P1} − ${P2} = 4&nbsp;N − 2,5&nbsp;N = 1,5&nbsp;N`], r: `${FA} = 1,5&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Determină forța Arhimede care acționează asupra unui corp cu volumul de 200&nbsp;cm³, cufundat complet în apă. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 2 }],
      rez: { seDa: [`${Vd} = 200&nbsp;cm³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0,0002&nbsp;m³`], pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,0002&nbsp;m³ = 2&nbsp;N`], r: `${FA} = 2&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Un cilindru metalic cu volumul de 50&nbsp;cm³ este cufundat complet o dată în apă, altă dată în ulei (900&nbsp;kg/m³). Determină forța Arhimede în fiecare caz. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${FA} (apă)`, u: "N", v: 0.5 }, { l: `${FA} (ulei)`, u: "N", v: 0.45 }],
      rez: { seDa: [`${Vd} = 50&nbsp;cm³`, `${r1} = 1000&nbsp;kg/m³`, `${r2} = 900&nbsp;kg/m³`, g10], si: [`${Vd} = 0,00005&nbsp;m³`],
        pasi: [`În apă: ${FA} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,00005&nbsp;m³ = 0,5&nbsp;N`, `În ulei: ${FA} = 900&nbsp;kg/m³ × 10&nbsp;N/kg × 0,00005&nbsp;m³ = 0,45&nbsp;N`], r: "0,5&nbsp;N în apă; 0,45&nbsp;N în ulei" } },
    { id: "p4", nivel: 2, text: "O piatră suspendată de un dinamometru îl face să arate 26&nbsp;N în aer și 16&nbsp;N în apă. Determină forța Arhimede, volumul pietrei și densitatea ei. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 10 }, { l: V, u: "m³", v: 0.001 }, { l: rc, u: "kg/m³", v: 2600 }],
      indiciu: "Din F<sub>A</sub> = ρ<sub>l</sub> · g · V afli volumul. Masa o afli din ponderea în aer.",
      rez: { seDa: [`${P1} = 26&nbsp;N`, `${P2} = 16&nbsp;N`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["datele sunt în SI"],
        pasi: [`${FA} = ${P1} − ${P2} = 26&nbsp;N − 16&nbsp;N = 10&nbsp;N`, `${V} = ${fr(FA, `${rl} · ${g}`)} = ${fr("10&nbsp;N", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 0,001&nbsp;m³`, `${m} = ${fr(P1, g)} = ${fr("26&nbsp;N", "10&nbsp;N/kg")} = 2,6&nbsp;kg`, `${rc} = ${fr(m, V)} = ${fr("2,6&nbsp;kg", "0,001&nbsp;m³")} = 2600&nbsp;kg/m³`],
        r: `${FA} = 10&nbsp;N; ${V} = 0,001&nbsp;m³ = 1&nbsp;L; ${rc} = 2600&nbsp;kg/m³` } },
    { id: "p5", nivel: 2, text: "O bârnă omogenă plutește în apă, având 60&nbsp;% din volum sub apă. Determină densitatea lemnului.",
      cer: [{ l: rc, u: "kg/m³", v: 600 }],
      rez: { seDa: [`${fr(Vd, Vc)} = 0,6`, `${rl} = 1000&nbsp;kg/m³`], si: ["datele sunt în SI"], pasi: [`${fr(Vd, Vc)} = ${fr(rc, rl)}, deci ${rc} = ${rl} · ${fr(Vd, Vc)} = 1000&nbsp;kg/m³ × 0,6 = 600&nbsp;kg/m³`], r: `${rc} = 600&nbsp;kg/m³` } },
    { id: "p6", nivel: 3, text: "Un sloi de gheață (900&nbsp;kg/m³) plutește în apă dulce. Deasupra apei se află 2&nbsp;m³ din sloi. Determină volumul întregului sloi și masa lui.",
      cer: [{ l: Vc, u: "m³", v: 20 }, { l: m, u: "kg", v: 18000 }],
      indiciu: "Sub apă se află 9/10 din sloi, deci deasupra este 1/10.",
      rez: { seDa: [`${rc} = 900&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, "deasupra apei: 2&nbsp;m³"], si: ["datele sunt în SI"],
        pasi: [`${fr(Vd, Vc)} = ${fr("900", "1000")} = 0,9, deci deasupra apei este 0,1 · ${Vc}`, `0,1 · ${Vc} = 2&nbsp;m³, de unde ${Vc} = 20&nbsp;m³`, `${m} = ${rc} · ${Vc} = 900&nbsp;kg/m³ × 20&nbsp;m³ = 18&nbsp;000&nbsp;kg`], r: `${Vc} = 20&nbsp;m³; ${m} = 18&nbsp;t` } }
  ]
};

/* ===================== Rezumat ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Rezumatul capitolului 3",
  cartonase: [
    [`Presiunea ${p}`, "Mărime scalară egală cu raportul dintre forța care acționează perpendicular pe suprafață și aria acesteia. Se măsoară în pascali: 1&nbsp;Pa = 1&nbsp;N/m²."],
    ["Mărirea și micșorarea presiunii", "La aceeași forță, presiunea crește când aria scade (cuțit, ac) și scade când aria crește (schiuri, șenile)."],
    ["Presiunea hidrostatică", "Presiunea lichidului în repaus. Depinde doar de densitatea lichidului și de adâncime, nu de forma vasului."],
    ["Manometrul", "Instrumentul cu care se măsoară presiunea lichidelor și a gazelor: cu lichid (tub în U) sau metalic (cu tub curbat)."],
    ["Presiunea atmosferică", "Este exercitată de aerul atmosferei. Normală: 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa. Scade cu altitudinea și se schimbă cu vremea."],
    ["Experimentul lui Torricelli", "Coloana de mercur de aproximativ 760&nbsp;mm din tub este ținută de presiunea atmosferică."],
    ["Barometrul aneroid", "Măsoară presiunea atmosferică prin deformarea unei cutii metalice din care s-a scos o parte din aer."],
    ["Presiunea gazelor", "Este cauzată de ciocnirile moleculelor de pereți. Crește la comprimare, la pomparea gazului și la încălzire."],
    ["Legea lui Pascal", "Presiunea exercitată asupra unui lichid sau gaz se transmite la fel în toate direcțiile."],
    ["Vasele comunicante", "În vasele comunicante cu același lichid în repaus, suprafețele libere sunt la același nivel."],
    ["Presa hidraulică", "Câștigăm în forță de atâtea ori de câte ori aria pistonului mare este mai mare decât a celui mic."],
    [`Forța Arhimede ${FA}`, "Forța orientată vertical în sus, egală cu ponderea lichidului (gazului) dezlocuit de corp."],
    ["Plutirea corpurilor", "ρ<sub>c</sub> > ρ<sub>l</sub>: se scufundă; ρ<sub>c</sub> = ρ<sub>l</sub>: plutește în interior; ρ<sub>c</sub> < ρ<sub>l</sub>: plutește la suprafață."]
  ],
  formule: [
    ["Presiunea", `${p} = ${fr(Fn, S)}`, "Pa"],
    ["Presiunea hidrostatică", `${p} = ${rho} · ${g} · ${h}`, "Pa"],
    ["Presiunea atmosferică (Torricelli)", `${p0} = ${rho}<sub>Hg</sub> · ${g} · ${h}`, "Pa"],
    ["Presa hidraulică", `${fr(F2, F1)} = ${fr(S2, S1)}`, "–"],
    ["Lichide diferite în vase comunicante", `${r1} · ${h1} = ${r2} · ${h2}`, "–"],
    ["Forța Arhimede (cu dinamometrul)", `${FA} = ${P1} − ${P2}`, "N"],
    ["Legea lui Arhimede", `${FA} = ${rl} · ${g} · ${Vd}`, "N"],
    ["Plutirea la suprafață", `${fr(Vd, Vc)} = ${fr(rc, rl)}`, "–"]
  ],
  obiective: [
    "Pot explica ce este presiunea și pot calcula presiunea solidelor.",
    "Pot da exemple de mărire și de micșorare a presiunii în tehnică și în natură.",
    "Pot calcula presiunea hidrostatică și pot explica de ce nu depinde de forma vasului.",
    "Pot descrie experimentul lui Torricelli și pot transforma mm Hg în pascali.",
    "Pot explica originea presiunii gazelor și legea lui Pascal.",
    "Pot aplica legea vaselor comunicante și pot calcula forța dezvoltată de presa hidraulică.",
    "Pot determina forța Arhimede cu dinamometrul și prin calcul.",
    "Pot prezice dacă un corp se scufundă sau plutește, comparând densitățile."
  ],
  exemple: [
    { niv: "usor", text: "O cutie cu masa de 6&nbsp;kg stă pe o masă. Aria suprafeței de contact este 0,03&nbsp;m². Ce presiune exercită cutia? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 6&nbsp;kg`, `${S} = 0,03&nbsp;m²`, g10], si: ["datele sunt în SI"], pasi: [`${Fn} = ${m} · ${g} = 6&nbsp;kg × 10&nbsp;N/kg = 60&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("60&nbsp;N", "0,03&nbsp;m²")} = 2000&nbsp;Pa`], r: `${p} = 2&nbsp;kPa` } },
    { niv: "usor", text: "Ce presiune exercită apa asupra fundului unei piscine cu adâncimea de 2,5&nbsp;m? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${h} = 2,5&nbsp;m`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["datele sunt în SI"], pasi: [`${p} = ${rho} · ${g} · ${h} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 2,5&nbsp;m = 25&nbsp;000&nbsp;Pa`], r: `${p} = 25&nbsp;kPa` } },
    { niv: "mediu", text: "Pistoanele unei prese hidraulice au ariile de 10&nbsp;cm² și 0,05&nbsp;m². Ce masă poate ridica presa dacă asupra pistonului mic se acționează cu 80&nbsp;N? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${S1} = 10&nbsp;cm²`, `${S2} = 0,05&nbsp;m²`, `${F1} = 80&nbsp;N`, g10], si: [`${S1} = 0,001&nbsp;m²`],
        pasi: [`${fr(S2, S1)} = ${fr("0,05&nbsp;m²", "0,001&nbsp;m²")} = 50`, `${F2} = ${F1} · 50 = 80&nbsp;N × 50 = 4000&nbsp;N`, `${m} = ${fr(F2, g)} = ${fr("4000&nbsp;N", "10&nbsp;N/kg")} = 400&nbsp;kg`], r: `${m} = 400&nbsp;kg` } },
    { niv: "mediu", text: "O bilă cu volumul de 30&nbsp;cm³ este cufundată complet în apă. Suspendată de dinamometru, în aer bila arată 0,81&nbsp;N. Ce arată dinamometrul în apă? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${Vd} = 30&nbsp;cm³`, `${P1} = 0,81&nbsp;N`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0,00003&nbsp;m³`],
        pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,00003&nbsp;m³ = 0,3&nbsp;N`, `${P2} = ${P1} − ${FA} = 0,81&nbsp;N − 0,3&nbsp;N = 0,51&nbsp;N`], r: `${P2} = 0,51&nbsp;N` } },
    { niv: "avansat", text: "O piatră arată pe dinamometru 2,5&nbsp;N în aer și 1,5&nbsp;N când este cufundată complet într-un lichid necunoscut. Volumul pietrei este 125&nbsp;cm³. Determină densitatea lichidului. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${P1} = 2,5&nbsp;N`, `${P2} = 1,5&nbsp;N`, `${Vd} = 125&nbsp;cm³`, g10], si: [`${Vd} = 0,000125&nbsp;m³`],
        pasi: [`${FA} = ${P1} − ${P2} = 2,5&nbsp;N − 1,5&nbsp;N = 1&nbsp;N`, `${rl} = ${fr(FA, `${g} · ${Vd}`)} = ${fr("1&nbsp;N", "10&nbsp;N/kg × 0,000125&nbsp;m³")} = 800&nbsp;kg/m³`], r: `${rl} = 800&nbsp;kg/m³ (alcool)` } },
    { niv: "avansat", text: "Ce arie minimă trebuie să aibă o placă de gheață groasă de 25&nbsp;cm, care plutește în apă, ca un copil cu masa de 30&nbsp;kg să poată sta pe ea fără ca placa să se cufunde complet? (densitatea gheții 900&nbsp;kg/m³; g = 10&nbsp;N/kg)",
      rez: { seDa: ["grosimea d = 25&nbsp;cm", `${m} = 30&nbsp;kg`, `${rc} = 900&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["d = 0,25&nbsp;m"],
        pasi: [`La limită placa este cufundată complet: ${FA} = ${rl} · ${g} · ${S} · d, iar greutatea totală este (${rc} · ${S} · d + ${m}) · ${g}`, `Egalăm: 1000 · ${S} · 0,25 = 900 · ${S} · 0,25 + 30, deci 25 · ${S} = 30`, `${S} = 1,2&nbsp;m²`], r: `${S} = 1,2&nbsp;m²` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c3-evaluare"] = {
  tip: "evaluare", cap: "c3", titlu: "Evaluare sumativă · Capitolul 3", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Presiunea exercitată asupra unui lichid sau gaz se transmite la fel în toate ___ .", c: ["direcțiile", "direcţiile", "directiile", "direcții", "părțile"] },
        { text: "Presiunea gazului este cauzată de ciocnirile ___ de pereții vasului.", c: ["moleculelor", "particulelor", "molecule"] },
        { text: "Instrumentul cu care se măsoară presiunea atmosferică se numește ___ .", c: ["barometru", "barometrul", "barometru aneroid"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Forța Arhimede ${FA}`, `Volumul ${V}`, `Presiunea ${p}`, `Intensitatea câmpului gravitațional ${g}`], dr: ["N/kg", "Pa", "m³", "N"], c: [3, 2, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Presiunea exercitată de lichid asupra fundului vasului nu depinde de forma vasului.", c: true },
        { text: "Forța Arhimede este egală cu volumul lichidului dezlocuit de corp.", c: false },
        { text: "Presiunea atmosferică scade odată cu creșterea altitudinii.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un elev cu masa de 50&nbsp;kg merge pe schiuri. Aria celor două schiuri este 0,25&nbsp;m². Determină forța de apăsare și presiunea exercitată asupra zăpezii. (g = 10&nbsp;N/kg)",
      cer: [{ l: Fn, u: "N", v: 500, p: 1.5 }, { l: p, u: "Pa", v: 2000, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${S} = 0,25&nbsp;m²`, g10], si: ["datele sunt în SI"], pasi: [`${Fn} = ${m} · ${g} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("500&nbsp;N", "0,25&nbsp;m²")} = 2000&nbsp;Pa`], r: `${Fn} = 500&nbsp;N; ${p} = 2&nbsp;kPa` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un submarin se află la adâncimea de 120&nbsp;m în apa mării (1030&nbsp;kg/m³). Determină presiunea hidrostatică și forța cu care apa apasă asupra unui hublou cu aria de 0,05&nbsp;m². (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 1236000, p: 2 }, { l: q("F"), u: "N", v: 61800, p: 2 }],
      rez: { seDa: [`${h} = 120&nbsp;m`, `${rho} = 1030&nbsp;kg/m³`, `${S} = 0,05&nbsp;m²`, g10], si: ["datele sunt în SI"],
        pasi: [`${p} = ${rho} · ${g} · ${h} = 1030&nbsp;kg/m³ × 10&nbsp;N/kg × 120&nbsp;m = 1&nbsp;236&nbsp;000&nbsp;Pa`, `${q("F")} = ${p} · ${S} = 1&nbsp;236&nbsp;000&nbsp;Pa × 0,05&nbsp;m² = 61&nbsp;800&nbsp;N`], r: `${p} ≈ 1,24&nbsp;MPa; ${q("F")} = 61,8&nbsp;kN` } },
    { id: "e6", pct: 4, tip: "prob", text: "Un cilindru de oțel (7800&nbsp;kg/m³) dezlocuiește, când este cufundat complet în apă, 20&nbsp;cm³ de apă. Determină forța Arhimede și ponderea cilindrului în apă. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 0.2, p: 2 }, { l: P2, u: "N", v: 1.36, p: 2 }],
      rez: { seDa: [`${Vd} = 20&nbsp;cm³`, `${rc} = 7800&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0,00002&nbsp;m³`],
        pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,00002&nbsp;m³ = 0,2&nbsp;N`, `${P1} = ${rc} · ${Vd} · ${g} = 7800&nbsp;kg/m³ × 0,00002&nbsp;m³ × 10&nbsp;N/kg = 1,56&nbsp;N`, `${P2} = ${P1} − ${FA} = 1,56&nbsp;N − 0,2&nbsp;N = 1,36&nbsp;N`], r: `${FA} = 0,2&nbsp;N; ${P2} = 1,36&nbsp;N` } },
    { id: "e7", pct: 4, tip: "prob", text: "Un corp plutește la suprafața apei, cu două treimi din volum cufundate. Volumul corpului este 300&nbsp;cm³. Determină densitatea corpului și forța Arhimede care acționează asupra lui. (g = 10&nbsp;N/kg)",
      cer: [{ l: rc, u: "kg/m³", v: 666.67, p: 2, tol: 0.01 }, { l: FA, u: "N", v: 2, p: 2 }],
      rez: { seDa: [`${fr(Vd, Vc)} = ${fr("2", "3")}`, `${Vc} = 300&nbsp;cm³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 200&nbsp;cm³ = 0,0002&nbsp;m³`],
        pasi: [`${rc} = ${rl} · ${fr(Vd, Vc)} = 1000&nbsp;kg/m³ × ${fr("2", "3")} ≈ 667&nbsp;kg/m³`, `${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0,0002&nbsp;m³ = 2&nbsp;N`, "Corpul plutește, deci forța Arhimede este egală cu greutatea lui: G = 2&nbsp;N."], r: `${rc} ≈ 667&nbsp;kg/m³; ${FA} = 2&nbsp;N` } }
  ]
};

/* ===================== Lucrarea de laborator: pe FizicaLab ===================== */
P["c3-lab37"] = {
  tip: "lab", cap: "c3", titlu: "Lucrarea de laborator „Determinarea densității unui lichid necunoscut, aplicând legea lui Arhimede”", lab: "l37", fl: true,
  desc: "Aplici legea lui Arhimede pentru a determina densitatea, pe FizicaLab.",
  scop: "Determinarea densității unui lichid necunoscut (de exemplu, o soluție de sare de bucătărie) cu ajutorul legii lui Arhimede.",
  teorie: `<p>Corpul se cântărește cu dinamometrul în aer (${P1}) și cufundat complet în lichid (${P2}): ${FA} = ${P1} − ${P2}. Volumul lichidului dezlocuit se citește pe cilindrul gradat: ${Vd} = ${V} − ${q("V", "<i>V</i><sub>0</sub>")}. Din legea lui Arhimede: ${rl} = ${fr(FA, `${g} · ${Vd}`)}. Măsurările se repetă cu trei corpuri, apoi se calculează valoarea medie și eroarea absolută medie.</p><p>Pe FizicaLab lucrarea aplică aceeași lege în varianta „Densitatea unei substanțe prin legea lui Arhimede”: din ponderea în aer și în apă se determină densitatea corpului. Recitește tema 3.6 și tema 2.8 (eroarea absolută).</p>`,
  materiale: "dinamometru, cilindru gradat (250&nbsp;ml), trei corpuri cu cârlig, stativ cu mufă, fir de ață, șervețel, soluție de sare de bucătărie cu concentrație necunoscută.",
  legatura: `Rezultatul se scrie ${rl} = (${q("rho", "<i>ρ</i><sub>med</sub>")} ± Δ${q("rho", "<i>ρ</i><sub>med</sub>")})&nbsp;kg/m³.`,
  inapoi: ["#tema-3-6", "Tema 3.6"], inainte: ["#c3-rezumat", "Rezumatul capitolului"]
};
})();
