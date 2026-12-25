/* Capitolul 4. Lucrul mecanic, puterea și energia mecanică (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); în probleme g = 10 N/kg, dacă nu se spune altfel.
   Forțele pornesc din punctul de aplicație; viteza se desenează cu albastru. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const [L, F, d, t, v, Pu, Ec, Ep, E, G, m, g, h, Ft, Ff] = ["L", "F", "d", "t", "v", "Pu", "Ec", "Ep", "E", "G", "m", "g", "h", "Ft", "Ff"].map((k) => q(k));
const L1 = q("L", "<i>L</i><sub>1</sub>"), L2 = q("L", "<i>L</i><sub>2</sub>"), Lt = q("L", "<i>L</i><sub>t</sub>"), Lf = q("L", "<i>L</i><sub>f</sub>"), LG = q("L", "<i>L</i><sub>G</sub>");
const P1 = q("Pu", "<i>P</i><sub>1</sub>"), P2 = q("Pu", "<i>P</i><sub>2</sub>");
const h0 = q("h", "<i>h</i><sub>0</sub>"), h1 = q("h", "<i>h</i><sub>1</sub>"), v1 = q("v", "<span class='mi'>𝓋</span><sub>1</sub>"), v0 = q("v", "<span class='mi'>𝓋</span><sub>0</sub>");
const Ec1 = q("Ec", "<i>E</i><sub>c1</sub>"), Ep1 = q("Ep", "<i>E</i><sub>p1</sub>"), Ec2 = q("Ec", "<i>E</i><sub>c2</sub>"), Ep2 = q("Ep", "<i>E</i><sub>p2</sub>");
const g10 = `${g} = 10&nbsp;N/kg`;
const v2 = `${v}<sup>2</sup>`;

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "Urci scările, duci sacoșa de la magazin, împingi căruciorul: în toate aceste cazuri o forță deplasează un corp. Fizicienii spun că forța efectuează un lucru mecanic. Afli când se efectuează lucru mecanic, cum se calculează și de ce el poate fi pozitiv, nul sau negativ.",
  invata: [
    { t: "p", h: "Ca să pui un corp în mișcare, trebuie să acționezi asupra lui cu o forță: calul trage căruța, locomotiva trage vagoanele, tu împingi căruciorul. Forța care pune corpul în mișcare și îl trage sau îl împinge se numește <b>forță de tracțiune</b>. Dacă forța de tracțiune încetează să acționeze, frecarea oprește treptat corpul." },
    { t: "fig", id: "lucru", foto: "img/t41-lada.webp", h: 756, cap: "Forța de tracțiune deplasează lada pe distanța d, în sensul ei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 20, y: 67, t: "Poziția inițială", d: "Lada se afla aici înainte ca forța să o deplaseze. Desenul șters arată unde a pornit.", k: ["start"] },
        { x: 70, y: 59, t: "Forța de tracțiune", d: "Forța F este aplicată lăzii și este orientată în sensul mișcării. Ea deplasează lada, deci efectuează lucru mecanic.", k: ["forta"] },
        { x: 35, y: 92, t: "Distanța parcursă", d: "Distanța d este drumul parcurs de ladă pe direcția și în sensul forței, de la poziția inițială la cea finală.", k: ["dist"] },
        { x: 59, y: 29, t: "Viteza lăzii", d: "Lada se mișcă în același sens în care este orientată forța. Viteza ei are aceeași direcție și același sens ca forța.", k: ["viteza"] }
      ] },
    { t: "def", titlu: "Lucrul mecanic", h: `<p><b>Lucrul mecanic</b> ${L} efectuat de o forță constantă, care deplasează un corp pe direcția și în sensul ei, este mărimea fizică egală cu produsul dintre valoarea forței și distanța parcursă de corp.</p>` },
    { t: "fbox", titlu: "lucrului mecanic", f: `${L} = ${F} · ${d}`, q: ["L", "F", "d"],
      forme: { F: `${F} = ${fr(L, d)}`, d: `${d} = ${fr(L, F)}` }, nota: "Formula se aplică atunci când forța este constantă și corpul se mișcă pe direcția și în sensul forței." },
    { t: "def", titlu: "Unitatea lucrului mecanic", h: `<p>Unitatea lucrului mecanic în SI este <b>joule-ul</b> (J): [${L}] = [${F}] · [${d}] = N · m = J.</p><p><b>1&nbsp;J</b> este lucrul mecanic efectuat de o forță de 1&nbsp;N care deplasează un corp pe o distanță de 1&nbsp;m, pe direcția și în sensul forței.</p><p>Multiplii folosiți des: 1&nbsp;kJ = 1000&nbsp;J (kilojoule), 1&nbsp;MJ = 1&nbsp;000&nbsp;000&nbsp;J (megajoule).</p>` },
    { t: "ist", img: "img/savant-joule.webp", sursa: "John Collier, 1882", titlu: "James Prescott Joule (1818–1889)", h: "Fizician englez, elev al chimistului John Dalton. A arătat prin experimente că din lucru mecanic se poate obține căldură și a contribuit la descoperirea legii conservării energiei. A studiat și căldura degajată de curentul electric într-un conductor. Unitatea lucrului mecanic și a energiei poartă numele lui." },
    { t: "stop", q: "O forță de 25&nbsp;N deplasează un corp pe 4&nbsp;m, în sensul ei. Ce lucru mecanic efectuează forța?",
      opt: ["6,25&nbsp;J", "29&nbsp;J", "100&nbsp;J", "21&nbsp;J"], c: 2,
      ex: "L = F · d = 25&nbsp;N × 4&nbsp;m = 100&nbsp;J.",
      indiciu: "Înmulțește forța cu distanța." },
    { t: "p", h: "O forță nu efectuează întotdeauna lucru mecanic. Dacă corpul nu se deplasează, lucrul este nul: omul care ține nemișcat un sac în spinare obosește, dar nu efectuează lucru mecanic. Lucrul depinde și de orientarea forței față de mișcare." },
    { t: "fig", id: "foto-sac", foto: "img/t41-sac.webp", alt: "Omul ține sacul nemișcat: obosește, dar nu efectuează lucru mecanic.", cap: "Omul ține sacul nemișcat: obosește, dar nu efectuează lucru mecanic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 89, y: 27, t: "Forța omului", d: "Sacul, desenat separat. Umerii și mâinile omului îl susțin cu o forță orientată în sus, egală ca valoare cu greutatea lui.", k: ["f"] },
        { x: 89, y: 64, t: "Greutatea sacului", d: "Pământul atrage sacul vertical în jos. G și F acționează asupra aceluiași corp, pe aceeași verticală, în sensuri opuse și se echilibrează.", k: ["g"] },
        { x: 62, y: 92, t: "Distanța este zero", d: "Sacul nu se deplasează, deci d = 0 și L = F · 0 = 0. Oboseala vine din efortul mușchilor.", k: ["d"] }
      ] },
    { t: "fig", id: "semnLucru", foto: "img/t41-semn.webp", h: 756, cap: "Aceeași mișcare, trei forțe diferite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40, y: 59, t: "Forța în sensul mișcării", d: "Forța de tracțiune are același sens ca viteza corpului. Ea ajută mișcarea, iar lucrul ei este pozitiv: L = F · d.", k: ["poz"] },
        { x: 27, y: 89, t: "Forța perpendiculară pe mișcare", d: "Forța de greutate este orientată vertical în jos, iar corpul se mișcă orizontal. Forța perpendiculară pe direcția mișcării nu efectuează lucru mecanic: L = 0.", k: ["zero"] },
        { x: 6, y: 69, t: "Forța opusă mișcării", d: "Forța de frecare este aplicată corpului pe suprafața de contact și este orientată în sens opus mișcării. Ea încetinește corpul, iar lucrul ei este negativ: L = −F<sub>f</sub> · d.", k: ["neg"] }
      ] },
    { t: "def", titlu: "Semnul lucrului mecanic", h: "<p>Lucrul forței este <b>pozitiv</b> când forța are sensul mișcării (forța de tracțiune).</p><p>Lucrul forței este <b>nul</b> când forța este perpendiculară pe direcția mișcării sau când corpul nu se deplasează.</p><p>Lucrul forței este <b>negativ</b> când forța are sens opus mișcării (forța de frecare, forța de rezistență a aerului).</p>" },
    { t: "p", h: `Forța de greutate efectuează lucru mecanic atunci când corpul urcă sau coboară. Dacă un corp cu greutatea ${G} urcă la înălțimea ${h}, forța de greutate este opusă mișcării și ${LG} = −${G} · ${h}. Când corpul coboară de la aceeași înălțime, forța de greutate are sensul mișcării și ${LG} = ${G} · ${h}.` },
    { t: "fig", id: "lucruG", foto: "img/t41-macara.webp", h: 756, cap: "Forța de greutate la urcare și la coborâre. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35, y: 14, t: "Urcarea", d: "Corpul urcă, iar forța de greutate este orientată în jos, opus vitezei. Lucrul forței de greutate este negativ: L = −G · h.", k: ["urca"] },
        { x: 66, y: 14, t: "Coborârea", d: "Corpul coboară, iar forța de greutate are sensul vitezei. Lucrul ei este pozitiv: L = G · h.", k: ["coboara"] }
      ] },
    { t: "sim", nume: "lucru" },
    { t: "exemplu", enunt: "O piatră cu masa de 0,2&nbsp;kg este aruncată vertical în sus și urcă 5&nbsp;m. Determină lucrul forței de greutate: a) la urcare; b) la coborâre până la punctul de lansare. (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 0,2&nbsp;kg`, `${h} = 5&nbsp;m`, g10], si: ["datele sunt în SI"],
      pasi: [`${G} = ${m} · ${g} = 0,2&nbsp;kg × 10&nbsp;N/kg = 2&nbsp;N`, `a) La urcare forța de greutate este opusă mișcării: ${LG} = −${G} · ${h} = −2&nbsp;N × 5&nbsp;m = −10&nbsp;J`, `b) La coborâre forța de greutate are sensul mișcării: ${LG} = ${G} · ${h} = 2&nbsp;N × 5&nbsp;m = 10&nbsp;J`],
      r: `a) ${LG} = −10&nbsp;J; b) ${LG} = 10&nbsp;J` },
    { t: "exp", titlu: "Experimentează acasă", h: "Leagă un elastic de un caiet și trage caietul uniform pe masă pe 50&nbsp;cm, apoi pe 1&nbsp;m. Observă cât se întinde elasticul. Pune o carte peste caiet și repetă. În ce caz ai efectuat cel mai mare lucru mecanic? Explică de ce." },
    { t: "fig", id: "foto-elastic", foto: "img/t41-elastic.webp", alt: "Caietul și cartea trase uniform cu un elastic.", cap: "Caietul și cartea trase uniform cu un elastic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59, y: 31, t: "Forța elasticului", d: "Cu cât elasticul se întinde mai mult, cu atât forța cu care tragi este mai mare. Lucrul ei este pozitiv.", k: ["f"] },
        { x: 9, y: 90, t: "Forța de frecare", d: "Este opusă mișcării. Cartea așezată peste caiet o mărește, iar lucrul ei este negativ.", k: ["r"] },
        { x: 80, y: 87, t: "Distanța", d: "La aceeași forță, pe o distanță de două ori mai mare efectuezi un lucru mecanic de două ori mai mare.", k: ["d"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Lucrul mecanic al unei forțe constante care deplasează corpul în sensul ei este ${L} = ${F} · ${d}; [${L}] = J = N · m.</p><p>Lucrul este pozitiv când forța are sensul mișcării, nul când forța este perpendiculară pe mișcare și negativ când forța este opusă mișcării.</p>` },
    { t: "marimi", lista: ["L", "F", "d"] },
    { t: "concepte", lista: ["forță de tracțiune", "lucrul mecanic", "joule", "kilojoule", "lucru pozitiv", "lucru nul", "lucru negativ"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care este unitatea lucrului mecanic în SI?",
      opt: ["newtonul (N)", "joule-ul (J)", "watt-ul (W)", "metrul (m)"], c: 1, ex: "[L] = N · m = J (joule)." },
    { id: "q2", tip: "comp", text: "1&nbsp;J = 1&nbsp;N · 1&nbsp;___ (scrie unitatea prescurtat)", c: ["m", "metru", "metri"], ex: "1&nbsp;J = 1&nbsp;N · 1&nbsp;m." },
    { id: "q3", tip: "comp", text: "2,5&nbsp;kJ = ___ J", num: true, c: [2500], ex: "1&nbsp;kJ = 1000&nbsp;J, deci 2,5&nbsp;kJ = 2500&nbsp;J." },
    { id: "q4", tip: "af", text: "Un om care ține nemișcat o sacoșă grea efectuează lucru mecanic asupra sacoșei.", c: false, ex: "Fals. Sacoșa nu se deplasează, deci d = 0 și L = 0, chiar dacă omul obosește." },
    { id: "q5", tip: "af", text: "Lucrul forței de frecare asupra unei sănii care alunecă este negativ.", c: true, ex: "Adevărat. Forța de frecare este opusă mișcării, deci lucrul ei este negativ." },
    { id: "q6", tip: "mult", text: "Bifează cazurile în care forța indicată efectuează lucru mecanic.",
      opt: ["calul trage căruța pe drum", "elevul ține ghiozdanul nemișcat", "macaraua ridică o grindă", "forța de greutate asupra unei mingi care se rostogolește pe podea orizontală", "forța de greutate asupra unui măr care cade"], c: [0, 2, 4],
      ex: "Lucru mecanic se efectuează când corpul se deplasează pe direcția forței. Ghiozdanul ținut nemișcat nu se deplasează, iar greutatea mingii este perpendiculară pe mișcarea ei." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare forță cu semnul lucrului ei.",
      st: ["forța de tracțiune a locomotivei", "forța de frecare asupra săniei care alunecă", "forța de greutate asupra căruciorului pe drum orizontal", "forța de greutate asupra mingii care cade"], dr: ["L > 0", "L = 0", "L < 0"], c: [0, 2, 1, 0] },
    { id: "q8", tip: "unic", text: "Doi elevi cu mase diferite urcă aceleași scări, de la etajul întâi la etajul al doilea. Ce afirmație este adevărată?",
      opt: ["ambii efectuează același lucru", "elevul mai greu efectuează un lucru mai mare", "elevul mai ușor efectuează un lucru mai mare", "niciunul nu efectuează lucru"], c: 1,
      ex: "Înălțimea este aceeași, dar greutatea elevului mai greu este mai mare. L = G · h este mai mare pentru el." },
    { id: "q9", tip: "comp", text: "O forță de 20&nbsp;N deplasează un corp pe 15&nbsp;m, în sensul ei. L = ___ J", num: true, c: [300], ex: "L = F · d = 20&nbsp;N × 15&nbsp;m = 300&nbsp;J." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O forță de 50&nbsp;N deplasează un cărucior pe 12&nbsp;m, în sensul ei. Determină lucrul mecanic efectuat de forță.",
      cer: [{ l: L, u: "J", v: 600 }],
      indiciu: "Înmulțește forța cu distanța parcursă.",
      rez: { seDa: [`${F} = 50&nbsp;N`, `${d} = 12&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${L} = ${F} · ${d}; &nbsp; ${L} = 50&nbsp;N × 12&nbsp;m = 600&nbsp;J`], r: `${L} = 600&nbsp;J` } },
    { id: "p2", nivel: 1, text: "Ce forță, deplasând un corp pe 60&nbsp;cm în sensul ei, efectuează un lucru mecanic de 30&nbsp;J?",
      cer: [{ l: F, u: "N", v: 50 }],
      indiciu: "Transformă distanța în metri, apoi exprimă forța din L = F · d.",
      rez: { seDa: [`${L} = 30&nbsp;J`, `${d} = 60&nbsp;cm`], si: [`${d} = 0,6&nbsp;m`], pasi: [`${F} = ${fr(L, d)}; &nbsp; ${F} = ${fr("30&nbsp;J", "0,6&nbsp;m")} = 50&nbsp;N`], r: `${F} = 50&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Un măr cu masa de 200&nbsp;g cade din copac de la înălțimea de 2,5&nbsp;m. Determină lucrul mecanic efectuat de forța de greutate. (g = 10&nbsp;N/kg)",
      cer: [{ l: LG, u: "J", v: 5 }],
      indiciu: "Mărul coboară, deci forța de greutate are sensul mișcării: L = G · h.",
      rez: { seDa: [`${m} = 200&nbsp;g`, `${h} = 2,5&nbsp;m`, g10], si: [`${m} = 0,2&nbsp;kg`], pasi: [`${G} = ${m} · ${g} = 0,2&nbsp;kg × 10&nbsp;N/kg = 2&nbsp;N`, `${LG} = ${G} · ${h} = 2&nbsp;N × 2,5&nbsp;m = 5&nbsp;J`], r: `${LG} = 5&nbsp;J` } },
    { id: "p4", nivel: 2, text: "Un lift cu masa de 400&nbsp;kg este ridicat uniform la înălțimea de 12&nbsp;m. Determină forța de tracțiune și lucrul mecanic efectuat de ea. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ft, u: "N", v: 4000 }, { l: L, u: "J", v: 48000 }],
      indiciu: "La ridicarea uniformă forța de tracțiune este egală cu greutatea liftului.",
      rez: { seDa: [`${m} = 400&nbsp;kg`, `${h} = 12&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`Mișcarea este uniformă, deci ${Ft} = ${G} = ${m} · ${g} = 400&nbsp;kg × 10&nbsp;N/kg = 4000&nbsp;N`, `${L} = ${Ft} · ${h} = 4000&nbsp;N × 12&nbsp;m = 48&nbsp;000&nbsp;J`], r: `${Ft} = 4000&nbsp;N; ${L} = 48&nbsp;kJ` } },
    { id: "p5", nivel: 2, text: "Un cărucior este tras uniform pe 6&nbsp;m pe un drum orizontal. Forța de frecare este 150&nbsp;N. Determină lucrul forței de tracțiune și lucrul forței de frecare.",
      cer: [{ l: Lt, u: "J", v: 900 }, { l: Lf, u: "J", v: -900 }],
      indiciu: "La mișcarea uniformă forța de tracțiune este egală cu forța de frecare. Forța de frecare este opusă mișcării.",
      rez: { seDa: [`${Ff} = 150&nbsp;N`, `${d} = 6&nbsp;m`, "mișcare uniformă"], si: ["datele sunt în SI"], pasi: [`Mișcarea este uniformă, deci ${Ft} = ${Ff} = 150&nbsp;N`, `${Lt} = ${Ft} · ${d} = 150&nbsp;N × 6&nbsp;m = 900&nbsp;J`, `${Lf} = −${Ff} · ${d} = −150&nbsp;N × 6&nbsp;m = −900&nbsp;J`], r: `${Lt} = 900&nbsp;J; ${Lf} = −900&nbsp;J` } },
    { id: "p6", nivel: 3, text: "Un tractor ară un teren cu aria de 0,6&nbsp;ha. Lățimea plugului este 1,5&nbsp;m, iar forța de tracțiune este 12&nbsp;kN. Determină distanța parcursă de tractor și lucrul mecanic efectuat. (1&nbsp;ha = 10&nbsp;000&nbsp;m²)",
      cer: [{ l: d, u: "m", v: 4000 }, { l: L, u: "MJ", v: 48 }],
      indiciu: "Terenul arat are forma unui dreptunghi: aria = lățimea plugului × distanța parcursă.",
      rez: { seDa: ["S = 0,6&nbsp;ha", "b = 1,5&nbsp;m", `${F} = 12&nbsp;kN`], si: ["S = 6000&nbsp;m²", `${F} = 12&nbsp;000&nbsp;N`],
        pasi: [`${d} = ${fr("S", "b")} = ${fr("6000&nbsp;m²", "1,5&nbsp;m")} = 4000&nbsp;m`, `${L} = ${F} · ${d} = 12&nbsp;000&nbsp;N × 4000&nbsp;m = 48&nbsp;000&nbsp;000&nbsp;J = 48&nbsp;MJ`], r: `${d} = 4&nbsp;km; ${L} = 48&nbsp;MJ` } }
  ]
};

/* ===================== 4.2 ===================== */
T["4-2"] = {
  intro: "Un muncitor ridică un sac la etajul al treilea în două minute, altul în trei minute. Lucrul efectuat este același, dar primul l-a efectuat mai repede. Afli ce este puterea mecanică, cum se măsoară și de ce mașinile încetinesc la urcuș.",
  invata: [
    { t: "p", h: "La efectuarea unui lucru mecanic contează și timpul. O macara modernă ridică o grindă în câteva secunde, un om ar avea nevoie de ore întregi. Pentru a compara cât de repede se efectuează lucrul, se folosește o mărime fizică nouă, <b>puterea mecanică</b>." },
    { t: "fig", id: "putere", foto: "img/t42-macarale.webp", h: 756, cap: "Două macarale ridică aceeași ladă la aceeași înălțime. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.5, y: 23, t: "Prima macara", d: "Ridică lada în 60&nbsp;s. Lucrul este același ca la a doua macara, dar este efectuat mai repede, deci puterea ei este mai mare.", k: ["rapid"] },
        { x: 68, y: 23, t: "A doua macara", d: "Ridică aceeași ladă la aceeași înălțime în 90&nbsp;s. Lucrul este același, timpul este mai lung, deci puterea este mai mică.", k: ["lent"] },
        { x: 95.5, y: 82, t: "Aceeași înălțime", d: "Ambele lăzi sunt ridicate la aceeași înălțime h, deci forța de tracțiune efectuează același lucru mecanic L = G · h.", k: ["h"] }
      ] },
    { t: "def", titlu: "Puterea mecanică", h: `<p><b>Puterea mecanică</b> ${Pu} este mărimea fizică egală cu raportul dintre lucrul mecanic și intervalul de timp în care a fost efectuat.</p>` },
    { t: "fbox", titlu: "puterii mecanice", f: `${Pu} = ${fr(L, t)}`, q: ["Pu", "L", "t"],
      forme: { L: `${L} = ${Pu} · ${t}`, t: `${t} = ${fr(L, Pu)}` }, nota: "Cu cât lucrul este efectuat mai repede, cu atât puterea este mai mare." },
    { t: "def", titlu: "Unitatea puterii", h: `<p>Unitatea puterii în SI este <b>watt-ul</b> (W): [${Pu}] = ${fr("[" + L + "]", "[" + t + "]")} = ${fr("J", "s")} = W.</p><p><b>1&nbsp;W</b> este puterea dezvoltată la efectuarea unui lucru de 1&nbsp;J în timp de 1&nbsp;s.</p><p>Multiplii: 1&nbsp;kW = 1000&nbsp;W, 1&nbsp;MW = 1&nbsp;000&nbsp;000&nbsp;W. Pentru motoare se mai folosește <b>calul-putere</b>: 1&nbsp;CP ≈ 736&nbsp;W.</p>` },
    { t: "ist", img: "img/savant-watt.webp", sursa: "Henry Howard, cca 1797", titlu: "James Watt (1736–1819)", h: "Inventator scoțian. A perfecționat mașina cu aburi, care a putut fi instalată la fabrici, la pompe, pe vapoare și pe trenuri. Mașinile cu aburi au înlocuit treptat munca manuală. Watt a introdus calul-putere, ca să compare puterea mașinii cu cea a cailor. Unitatea puterii poartă numele lui." },
    { t: "fig", id: "foto-abur", foto: "img/t42-abur.webp", alt: "O mașină cu aburi cu balansier, din vremea lui Watt.", cap: "O mașină cu aburi cu balansier, din vremea lui Watt. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14, y: 60, t: "Cilindrul", d: "Aburul pune în mișcare pistonul din cilindru, deci efectuează lucru mecanic.", k: ["c"] },
        { x: 51, y: 7, t: "Balansierul", d: "Bârna grea se leagănă și transmite mișcarea pistonului la roată.", k: ["b"] },
        { x: 93, y: 58, t: "Volantul", d: "Roata grea se rotește și face mișcarea mai uniformă. De la ea primesc mișcare celelalte mașini.", k: ["v"] }
      ] },
    { t: "stop", q: "O macara ridică o ladă la etajul al șaptelea în 60&nbsp;s, iar alta ridică aceeași ladă la același etaj în 90&nbsp;s. De câte ori puterea primei macarale este mai mare?",
      opt: ["de 1,5 ori", "de 2 ori", "de 30 de ori", "puterile sunt egale"], c: 0,
      ex: "Lucrul este același, deci P<sub>1</sub> : P<sub>2</sub> = t<sub>2</sub> : t<sub>1</sub> = 90&nbsp;s : 60&nbsp;s = 1,5.",
      indiciu: "La același lucru, puterea este invers proporțională cu timpul." },
    { t: "p", h: `Din ${Pu} = ${fr(L, t)} rezultă ${L} = ${Pu} · ${t}. De aceea energia consumată de aparatele electrice se exprimă adesea în <b>kilowatt-oră</b>: 1&nbsp;kW · h = 1000&nbsp;W × 3600&nbsp;s = 3&nbsp;600&nbsp;000&nbsp;J = 3,6&nbsp;MJ.` },
    { t: "p", h: `Când forța de tracțiune deplasează corpul uniform cu viteza ${v}, puterea se poate exprima prin forță și viteză: ${Pu} = ${fr(L, t)} = ${fr(`${F} · ${d}`, t)} = ${F} · ${v}, deoarece ${v} = ${fr(d, t)}.` },
    { t: "fbox", titlu: "puterii la mișcarea uniformă", f: `${Pu} = ${F} · ${v}`, q: ["Pu", "F", "v"],
      forme: { F: `${F} = ${fr(Pu, v)}`, v: `${v} = ${fr(Pu, F)}` }, nota: "Viteza se exprimă în metri pe secundă: 36&nbsp;km/h = 10&nbsp;m/s." },
    { t: "p", h: "La aceeași putere a motorului, forța de tracțiune și viteza sunt invers proporționale. Ca să tragă cu o forță mare, motorul trebuie să deplaseze mașina mai încet. De aceea la urcușuri și pe drumuri grele șoferul micșorează viteza." },
    { t: "fig", id: "foto-urcus", foto: "img/t42-urcus.webp", alt: "La urcuș mașina are nevoie de o forță de tracțiune mai mare.", cap: "La urcuș mașina are nevoie de o forță de tracțiune mai mare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 83, y: 58, t: "Forța de tracțiune", d: "La urcuș trebuie să fie mai mare decât pe drum orizontal, fiindcă greutatea se opune urcării.", k: ["f"] },
        { x: 42, y: 34, t: "Viteza", d: "Șoferul o micșorează: la aceeași putere, o viteză mai mică permite o forță mai mare.", k: ["v"] },
        { x: 10, y: 14, t: "Puterea motorului", d: "P = F · <span class=\"mi\">𝓋</span>. Dacă puterea rămâne aceeași și forța crește de 2 ori, viteza scade de 2 ori.", k: ["p"] }
      ] },
    { t: "sim", nume: "putere" },
    { t: "exemplu", enunt: "Un elev cu masa de 50&nbsp;kg urcă scările de la parter până la etajul al treilea, la înălțimea de 9&nbsp;m, în 15&nbsp;s. Ce lucru mecanic efectuează și ce putere dezvoltă? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 50&nbsp;kg`, `${h} = 9&nbsp;m`, `${t} = 15&nbsp;s`, g10], si: ["datele sunt în SI"],
      pasi: [`${G} = ${m} · ${g} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${L} = ${G} · ${h} = 500&nbsp;N × 9&nbsp;m = 4500&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("4500&nbsp;J", "15&nbsp;s")} = 300&nbsp;W`],
      r: `${L} = 4,5&nbsp;kJ; ${Pu} = 300&nbsp;W` },
    { t: "fig", id: "foto-scari", foto: "img/t42-scari.webp", alt: "Elevul care urcă scările efectuează lucru mecanic împotriva greutății.", cap: "Elevul care urcă scările efectuează lucru mecanic împotriva greutății. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37, y: 49, t: "Greutatea elevului", d: "G = m · g = 50 kg × 10 N/kg = 500 N. Este orientată vertical în jos.", k: ["g"] },
        { x: 90, y: 66, t: "Înălțimea", d: "Contează doar înălțimea h la care urcă, măsurată vertical, nu lungimea scării. Până la etajul al treilea se adună h = 9 m.", k: ["h"] },
        { x: 20, y: 18, t: "Puterea", d: "P = L : t = 4500 J : 15 s = 300 W. Dacă ar urca în 30 s, lucrul ar fi același, iar puterea ar fi de două ori mai mică.", k: ["p"] }
      ] },
    { t: "exemplu", enunt: "Un autoturism se deplasează uniform cu viteza de 72&nbsp;km/h. Forța de tracțiune a motorului este 1500&nbsp;N. Ce putere dezvoltă motorul?",
      seDa: [`${v} = 72&nbsp;km/h`, `${F} = 1500&nbsp;N`], si: [`${v} = ${fr("72 000&nbsp;m", "3600&nbsp;s")} = 20&nbsp;m/s`],
      pasi: [`${Pu} = ${F} · ${v} = 1500&nbsp;N × 20&nbsp;m/s = 30&nbsp;000&nbsp;W`],
      r: `${Pu} = 30&nbsp;kW` },
    { t: "exp", titlu: "Experimentează acasă", h: "Măsoară înălțimea unei trepte și numără treptele până la etajul următor. Urcă o dată încet, o dată repede și cronometrează. Calculează lucrul mecanic și puterea în ambele cazuri (masa ta se poate afla cu cântarul). Ce s-a schimbat și ce a rămas la fel?" },
    { t: "ret", titlu: "Reține", h: `<p>Puterea mecanică arată cât de repede se efectuează lucrul: ${Pu} = ${fr(L, t)}; [${Pu}] = W = J/s.</p><p>La mișcarea uniformă ${Pu} = ${F} · ${v}. Pentru aceeași putere, o forță mai mare înseamnă o viteză mai mică.</p>` },
    { t: "marimi", lista: ["Pu", "L", "t", "F", "v"] },
    { t: "concepte", lista: ["puterea mecanică", "watt", "kilowatt-oră", "calul-putere", "forța și viteza"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care este unitatea puterii mecanice în SI?",
      opt: ["joule-ul (J)", "newtonul (N)", "watt-ul (W)", "kilowatt-ora (kW · h)"], c: 2, ex: "[P] = J/s = W (watt)." },
    { id: "q2", tip: "comp", text: "1&nbsp;kW · h = ___ MJ", num: true, c: [3.6], ex: "1&nbsp;kW · h = 1000&nbsp;W × 3600&nbsp;s = 3&nbsp;600&nbsp;000&nbsp;J = 3,6&nbsp;MJ." },
    { id: "q3", tip: "af", text: "Dintre două macarale care ridică aceeași grindă la aceeași înălțime, are putere mai mare cea care o ridică mai repede.", c: true, ex: "Adevărat: lucrul este același, iar timpul mai scurt înseamnă putere mai mare." },
    { id: "q4", tip: "af", text: "Puterea este cu atât mai mare cu cât timpul în care se efectuează același lucru este mai lung.", c: false, ex: "Fals. La același lucru, puterea scade când timpul crește: P = L : t." },
    { id: "q5", tip: "unic", text: "Un motor efectuează un lucru de 6000&nbsp;J în 2&nbsp;min. Ce putere dezvoltă?",
      opt: ["3000&nbsp;W", "50&nbsp;W", "12&nbsp;000&nbsp;W", "100&nbsp;W"], c: 1, ex: "t = 2&nbsp;min = 120&nbsp;s; P = 6000&nbsp;J : 120&nbsp;s = 50&nbsp;W." },
    { id: "q6", tip: "comp", text: "2,4&nbsp;kW = ___ W", num: true, c: [2400], ex: "1&nbsp;kW = 1000&nbsp;W, deci 2,4&nbsp;kW = 2400&nbsp;W." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["lucrul mecanic", "puterea mecanică", "timpul", "viteza"], dr: ["J", "W", "s", "m/s"], c: [0, 1, 2, 3] },
    { id: "q8", tip: "mult", text: "Bifează afirmațiile corecte.",
      opt: ["la aceeași putere, o forță de tracțiune mai mare înseamnă o viteză mai mică", "la urcuș șoferul micșorează viteza ca să mărească forța de tracțiune", "puterea se măsoară în jouli", "1&nbsp;CP ≈ 736&nbsp;W", "puterea nu depinde de timp"], c: [0, 1, 3],
      ex: "P = F · 𝓋: la aceeași putere forța și viteza sunt invers proporționale. Puterea se măsoară în wați și depinde de timpul în care se efectuează lucrul." },
    { id: "q9", tip: "comp", text: "Un motor de 1&nbsp;kW funcționează 10&nbsp;min. Lucrul efectuat este ___ kJ", num: true, c: [600], ex: "L = P · t = 1000&nbsp;W × 600&nbsp;s = 600&nbsp;000&nbsp;J = 600&nbsp;kJ." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Motorul unei mașini-jucărie efectuează un lucru de 24&nbsp;J în 8&nbsp;s. Determină puterea motorului.",
      cer: [{ l: Pu, u: "W", v: 3 }],
      indiciu: "Împarte lucrul la timp.",
      rez: { seDa: [`${L} = 24&nbsp;J`, `${t} = 8&nbsp;s`], si: ["datele sunt în SI"], pasi: [`${Pu} = ${fr(L, t)}; &nbsp; ${Pu} = ${fr("24&nbsp;J", "8&nbsp;s")} = 3&nbsp;W`], r: `${Pu} = 3&nbsp;W` } },
    { id: "p2", nivel: 1, text: "Un halterofil ridică o halteră de 150&nbsp;kg la înălțimea de 2&nbsp;m în 3&nbsp;s. Determină lucrul mecanic și puterea dezvoltată. (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 3000 }, { l: Pu, u: "W", v: 1000 }],
      indiciu: "Lucrul la ridicare este L = G · h.",
      rez: { seDa: [`${m} = 150&nbsp;kg`, `${h} = 2&nbsp;m`, `${t} = 3&nbsp;s`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 150&nbsp;kg × 10&nbsp;N/kg = 1500&nbsp;N`, `${L} = ${G} · ${h} = 1500&nbsp;N × 2&nbsp;m = 3000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("3000&nbsp;J", "3&nbsp;s")} = 1000&nbsp;W`], r: `${L} = 3000&nbsp;J; ${Pu} = 1&nbsp;kW` } },
    { id: "p3", nivel: 2, text: "Puterea unei mașini este 8&nbsp;kW. Ce lucru mecanic efectuează ea în 2&nbsp;h 30&nbsp;min? Exprimă rezultatul în megajouli și în kilowatt-oră.",
      cer: [{ l: L, u: "MJ", v: 72 }, { l: L, u: "kW · h", v: 20 }],
      indiciu: "Transformă timpul în secunde. 1&nbsp;kW · h = 3,6&nbsp;MJ.",
      rez: { seDa: [`${Pu} = 8&nbsp;kW`, `${t} = 2&nbsp;h 30&nbsp;min`], si: [`${Pu} = 8000&nbsp;W`, `${t} = 9000&nbsp;s`], pasi: [`${L} = ${Pu} · ${t} = 8000&nbsp;W × 9000&nbsp;s = 72&nbsp;000&nbsp;000&nbsp;J = 72&nbsp;MJ`, `În kilowatt-oră: ${L} = 8&nbsp;kW × 2,5&nbsp;h = 20&nbsp;kW · h`], r: `${L} = 72&nbsp;MJ = 20&nbsp;kW · h` } },
    { id: "p4", nivel: 2, text: "Un om scoate uniform dintr-o fântână adâncă de 10&nbsp;m o găleată cu apă cu masa de 12&nbsp;kg, în 15&nbsp;s. Ce putere dezvoltă? (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 1200 }, { l: Pu, u: "W", v: 80 }],
      indiciu: "La ridicarea uniformă forța de tracțiune este egală cu greutatea găleții.",
      rez: { seDa: [`${m} = 12&nbsp;kg`, `${h} = 10&nbsp;m`, `${t} = 15&nbsp;s`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 12&nbsp;kg × 10&nbsp;N/kg = 120&nbsp;N`, `${L} = ${G} · ${h} = 120&nbsp;N × 10&nbsp;m = 1200&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("1200&nbsp;J", "15&nbsp;s")} = 80&nbsp;W`], r: `${L} = 1200&nbsp;J; ${Pu} = 80&nbsp;W` } },
    { id: "p5", nivel: 2, text: "Un autoturism se deplasează uniform cu viteza de 90&nbsp;km/h, iar motorul dezvoltă puterea de 60&nbsp;kW. Determină forța de tracțiune a motorului.",
      cer: [{ l: F, u: "N", v: 2400 }],
      indiciu: "Transformă viteza în m/s și folosește P = F · 𝓋.",
      rez: { seDa: [`${v} = 90&nbsp;km/h`, `${Pu} = 60&nbsp;kW`], si: [`${v} = 25&nbsp;m/s`, `${Pu} = 60&nbsp;000&nbsp;W`], pasi: [`${F} = ${fr(Pu, v)}; &nbsp; ${F} = ${fr("60&nbsp;000&nbsp;W", "25&nbsp;m/s")} = 2400&nbsp;N`], r: `${F} = 2400&nbsp;N` } },
    { id: "p6", nivel: 3, text: "O macara ridică uniform o grindă de 600&nbsp;kg la înălțimea de 18&nbsp;m în 45&nbsp;s. Altă macara ridică aceeași grindă la aceeași înălțime în 1&nbsp;min 30&nbsp;s. Determină puterile macaralelor și de câte ori prima este mai puternică. (g = 10&nbsp;N/kg)",
      cer: [{ l: P1, u: "W", v: 2400 }, { l: P2, u: "W", v: 1200 }, { l: `${fr(P1, P2)}`, u: "", v: 2 }],
      indiciu: "Lucrul este același pentru ambele macarale. Transformă timpul celei de-a doua în secunde.",
      rez: { seDa: [`${m} = 600&nbsp;kg`, `${h} = 18&nbsp;m`, `${q("t", "<i>t</i><sub>1</sub>")} = 45&nbsp;s`, `${q("t", "<i>t</i><sub>2</sub>")} = 1&nbsp;min 30&nbsp;s`, g10], si: [`${q("t", "<i>t</i><sub>2</sub>")} = 90&nbsp;s`],
        pasi: [`${L} = ${m} · ${g} · ${h} = 600&nbsp;kg × 10&nbsp;N/kg × 18&nbsp;m = 108&nbsp;000&nbsp;J`, `${P1} = ${fr("108&nbsp;000&nbsp;J", "45&nbsp;s")} = 2400&nbsp;W; &nbsp; ${P2} = ${fr("108&nbsp;000&nbsp;J", "90&nbsp;s")} = 1200&nbsp;W`, `${fr(P1, P2)} = ${fr("2400&nbsp;W", "1200&nbsp;W")} = 2`],
        r: `${P1} = 2,4&nbsp;kW; ${P2} = 1,2&nbsp;kW; de 2 ori` } }
  ]
};

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "O piatră care cade pe un țăruș îl bate în pământ, iar o bilă care se rostogolește poate împinge o bară. Corpurile în mișcare sau ridicate la o înălțime pot efectua lucru mecanic. Afli ce este energia mecanică și de ce depind energia cinetică și energia potențială.",
  invata: [
    { t: "p", h: "Un ciocan care lovește un cui îl împinge în lemn, apa care curge pune în mișcare roata morii, berbecul ridicat bate țărușul în pământ. În toate aceste cazuri corpurile pot efectua lucru mecanic asupra altor corpuri." },
    { t: "def", titlu: "Energia mecanică", h: "<p>Mărimea fizică ce exprimă proprietatea unui corp de a efectua lucru mecanic se numește <b>energie mecanică</b>. Energia se măsoară, ca și lucrul mecanic, în jouli (J).</p><p>Energia pe care o au corpurile datorită mișcării lor se numește <b>energie cinetică</b> (energie de mișcare).</p>" },
    { t: "fig", id: "foto-demolare", foto: "img/t43-demolare.webp", alt: "Bila de demolare are energie mecanică: ea poate efectua lucru mecanic.", cap: "Bila de demolare are energie mecanică: ea poate efectua lucru mecanic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49, y: 72, t: "Bila în mișcare", d: "Are masă mare și se mișcă, deci are energie. La ciocnire o parte din ea este cedată zidului.", k: ["b"] },
        { x: 91, y: 30, t: "Zidul", d: "Bila acționează asupra cărămizilor cu o forță și le deplasează, deci efectuează lucru mecanic.", k: ["z"] }
      ] },
    { t: "p", h: "De ce depinde energia cinetică? Lăsăm două bile de fier să se rostogolească de pe același plan înclinat, de la aceeași înălțime, astfel încât să lovească o bară de lemn. Cu cât bara se deplasează mai departe, cu atât bila a efectuat un lucru mai mare asupra ei." },
    { t: "fig", id: "cinetica", foto: "img/t43-bile.webp", h: 756, cap: "Două bile cu mase diferite lovesc aceeași bară, cu aceeași viteză. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17, y: 8, t: "Bila mică", d: "Are masa mai mică. Lovind bara, o deplasează pe distanța d<sub>1</sub>.", k: ["a"] },
        { x: 18, y: 57, t: "Bila mare", d: "Are masa mai mare și pornește de la aceeași înălțime, deci lovește bara cu aceeași viteză. Bara se deplasează pe o distanță d<sub>2</sub> mai mare: bila mare are energie cinetică mai mare.", k: ["b"] },
        { x: 44, y: 92.5, t: "Distanța parcursă de bară", d: "Lucrul efectuat asupra barei este cu atât mai mare cu cât bara se deplasează mai departe. Așa comparăm energiile cinetice ale bilelor.", k: ["a", "b"] }
      ] },
    { t: "p", h: "Dacă lăsăm aceeași bilă să coboare de la înălțimi diferite, ea lovește bara cu viteze diferite. Bila mai rapidă deplasează bara mai departe. Energia cinetică este cu atât mai mare cu cât sunt mai mari <b>masa</b> și <b>viteza</b> corpului." },
    { t: "fbox", titlu: "energiei cinetice", f: `${Ec} = ${fr(`${m} · ${v2}`, "2")}`, q: ["Ec", "m", "v"],
      forme: { m: `${m} = ${fr(`2 · ${Ec}`, v2)}`, v: `${v} = ${rad(fr(`2 · ${Ec}`, m))}` }, nota: "Viteza intră în formulă la pătrat: dacă viteza se dublează, energia cinetică crește de 4 ori." },
    { t: "stop", q: "Două automobile cu aceeași masă merg cu 60&nbsp;km/h și cu 120&nbsp;km/h. De câte ori energia cinetică a celui de-al doilea este mai mare?",
      opt: ["de 2 ori", "de 4 ori", "de 60 de ori", "sunt egale"], c: 1,
      ex: "Viteza este de 2 ori mai mare, iar energia cinetică depinde de pătratul vitezei: 2 × 2 = 4.",
      indiciu: "În formula energiei cinetice viteza este la pătrat." },
    { t: "p", h: `Corpurile pot avea energie și fără să se miște. Un corp cu masa ${m}, ridicat la înălțimea ${h} deasupra solului, poate cădea, iar forța de greutate efectuează atunci lucrul ${L} = ${G} · ${h} = ${m} · ${g} · ${h}. Corpul ridicat are energie datorită poziției sale.` },
    { t: "fig", id: "potentiala", foto: "img/t43-berbec.webp", h: 756, cap: "Berbecul ridicat deasupra țărușului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 34, y: 32, t: "Berbecul ridicat", d: "Corpul greu este ridicat la înălțimea h deasupra țărușului. Sistemul corp–Pământ are energie potențială.", k: ["corp"] },
        { x: 42, y: 78, t: "Țărușul", d: "Când berbecul cade, forța de greutate efectuează lucru, iar berbecul lovește țărușul și îl bate în pământ.", k: ["tarus"] },
        { x: 75, y: 54, t: "Înălțimea", d: "Cu cât berbecul este ridicat mai sus, cu atât energia lui potențială este mai mare și țărușul intră mai adânc.", k: ["h"] }
      ] },
    { t: "def", titlu: "Energia potențială", h: "<p>Energia pe care o are un corp datorită poziției sale față de Pământ se numește <b>energie potențială gravitațională</b> (energie de poziție). Ea caracterizează sistemul corp–Pământ.</p>" },
    { t: "fbox", titlu: "energiei potențiale", f: `${Ep} = ${m} · ${g} · ${h}`, q: ["Ep", "m", "g", "h"],
      forme: { m: `${m} = ${fr(Ep, `${g} · ${h}`)}`, h: `${h} = ${fr(Ep, `${m} · ${g}`)}` }, nota: "Înălțimea h se măsoară de la nivelul ales ca zero, de obicei suprafața solului." },
    { t: "def", titlu: "Energia mecanică a corpului", h: `<p>Energia cinetică și energia potențială alcătuiesc împreună <b>energia mecanică</b> a corpului: ${E} = ${Ec} + ${Ep}.</p>` },
    { t: "ist", titlu: "De unde vine cuvântul „energie”", h: "Termenul „energie” a fost introdus în 1807 de savantul englez Thomas Young, dar a fost acceptat abia peste 50 de ani. Cuvântul vine din grecescul „energeia”, care înseamnă „activitate”, iar „cinetic” vine din grecescul „kinetikos”, care înseamnă „care se mișcă”." },
    { t: "sim", nume: "energie" },
    { t: "exemplu", enunt: "O minge de fotbal cu masa de 0,45&nbsp;kg zboară cu viteza de 20&nbsp;m/s. Ce energie cinetică are mingea?",
      seDa: [`${m} = 0,45&nbsp;kg`, `${v} = 20&nbsp;m/s`], si: ["datele sunt în SI"],
      pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0,45&nbsp;kg × (20&nbsp;m/s)²", "2")} = ${fr("0,45 × 400", "2")}&nbsp;J = 90&nbsp;J`],
      r: `${Ec} = 90&nbsp;J` },
    { t: "fig", id: "foto-mingefotbal", foto: "img/t43-minge.webp", alt: "Mingea de fotbal în zbor are energie cinetică.", cap: "Mingea de fotbal în zbor are energie cinetică. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29, y: 52, t: "Masa mingii", d: "m = 0,45 kg. La aceeași viteză, o minge cu masa de două ori mai mare ar avea energia cinetică de două ori mai mare.", k: ["m"] },
        { x: 84, y: 60, t: "Viteza mingii", d: "<span class=\"mi\">𝓋</span> = 20 m/s = 72 km/h. Dacă viteza s-ar dubla, energia cinetică ar crește de 4 ori.", k: ["v"] },
        { x: 6, y: 12, t: "Energia cinetică", d: "E<sub>c</sub> = 0,45 × 20² : 2 = 90 J. Această energie i-a fost transmisă mingii la lovire.", k: ["e"] }
      ] },
    { t: "exemplu", enunt: "La ce înălțime față de sol se află un felinar cu masa de 8&nbsp;kg, dacă energia lui potențială este 480&nbsp;J? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 8&nbsp;kg`, `${Ep} = 480&nbsp;J`, g10], si: ["datele sunt în SI"],
      pasi: [`${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("480&nbsp;J", "8&nbsp;kg × 10&nbsp;N/kg")} = 6&nbsp;m`],
      r: `${h} = 6&nbsp;m` },
    { t: "exp", titlu: "Experimentează acasă", h: "Pune o cutie de chibrituri goală pe podea, lângă o carte sprijinită ca un plan înclinat. Lasă să coboare de la aceeași înălțime o bilă mică și apoi una mare, ca să lovească cutia. Apoi lasă aceeași bilă de la înălțimi diferite. Măsoară de fiecare dată cât s-a deplasat cutia și formulează concluzii." },
    { t: "ret", titlu: "Reține", h: `<p>Energia mecanică exprimă proprietatea corpului de a efectua lucru mecanic și se măsoară în jouli.</p><p>Energia cinetică ${Ec} = ${fr(`${m} · ${v2}`, "2")} depinde de masa și de viteza corpului. Energia potențială ${Ep} = ${m} · ${g} · ${h} depinde de masa corpului și de înălțimea lui. ${E} = ${Ec} + ${Ep}.</p>` },
    { t: "marimi", lista: ["Ec", "Ep", "E", "m", "v", "h"] },
    { t: "concepte", lista: ["energie mecanică", "energie cinetică", "energie potențială gravitațională", "masa", "viteza", "înălțimea"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum se numește energia pe care o are un corp datorită mișcării sale?",
      opt: ["energie potențială", "energie cinetică", "putere mecanică", "lucru mecanic"], c: 1, ex: "Energia de mișcare se numește energie cinetică." },
    { id: "q2", tip: "af", text: "Energia cinetică a unui corp depinde de masa și de viteza lui.", c: true, ex: "Adevărat: E<sub>c</sub> = m · 𝓋² : 2." },
    { id: "q3", tip: "af", text: "O carte care stă nemișcată pe raft are energie cinetică.", c: false, ex: "Fals. Cartea nu se mișcă, deci energia ei cinetică este zero. Ea are energie potențială față de podea." },
    { id: "q4", tip: "unic", text: "Viteza unui corp s-a dublat. Cum s-a schimbat energia lui cinetică?",
      opt: ["s-a dublat", "a crescut de 4 ori", "a rămas aceeași", "a scăzut de 2 ori"], c: 1, ex: "Viteza este la pătrat în formulă: 2² = 4." },
    { id: "q5", tip: "comp", text: "Un corp cu masa de 2&nbsp;kg se mișcă cu viteza de 3&nbsp;m/s. E<sub>c</sub> = ___ J", num: true, c: [9], ex: "E<sub>c</sub> = 2&nbsp;kg × (3&nbsp;m/s)² : 2 = 9&nbsp;J." },
    { id: "q6", tip: "comp", text: "Un corp cu masa de 5&nbsp;kg este ridicat la 4&nbsp;m. E<sub>p</sub> = ___ J (g = 10&nbsp;N/kg)", num: true, c: [200], ex: "E<sub>p</sub> = m · g · h = 5&nbsp;kg × 10&nbsp;N/kg × 4&nbsp;m = 200&nbsp;J." },
    { id: "q7", tip: "mult", text: "Bifează corpurile care au energie cinetică.",
      opt: ["mingea care zboară", "automobilul parcat", "apa care curge în râu", "cartea de pe raft", "vântul"], c: [0, 2, 4],
      ex: "Energie cinetică au corpurile în mișcare: mingea, apa care curge și aerul în mișcare (vântul)." },
    { id: "q8", tip: "pot", text: "Potrivește fiecare exemplu cu energia principală pe care o are corpul.",
      st: ["automobilul în mers", "apa din lacul de acumulare, în spatele barajului", "săgeata în zbor", "berbecul ridicat deasupra țărușului"], dr: ["energie cinetică", "energie potențială"], c: [0, 1, 0, 1] },
    { id: "q9", tip: "unic", text: "Doi elevi cu mase diferite stau în același copac și au energii potențiale egale față de sol. Ce putem spune?",
      opt: ["stau la aceeași înălțime", "elevul mai ușor stă mai sus", "elevul mai greu stă mai sus", "situația este imposibilă"], c: 1,
      ex: "E<sub>p</sub> = m · g · h. Ca produsele să fie egale, elevul cu masa mai mică trebuie să fie la o înălțime mai mare." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O mașină-jucărie cu masa de 500&nbsp;g se mișcă cu viteza de 2&nbsp;m/s. Determină energia ei cinetică.",
      cer: [{ l: Ec, u: "J", v: 1 }],
      indiciu: "Transformă masa în kilograme.",
      rez: { seDa: [`${m} = 500&nbsp;g`, `${v} = 2&nbsp;m/s`], si: [`${m} = 0,5&nbsp;kg`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0,5&nbsp;kg × (2&nbsp;m/s)²", "2")} = 1&nbsp;J`], r: `${Ec} = 1&nbsp;J` } },
    { id: "p2", nivel: 1, text: "Un muncitor ridică o greutate cu masa de 20&nbsp;kg la înălțimea de 9&nbsp;m față de sol. Ce energie potențială are greutatea față de sol? (g = 10&nbsp;N/kg)",
      cer: [{ l: Ep, u: "J", v: 1800 }],
      indiciu: "E<sub>p</sub> = m · g · h.",
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${h} = 9&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${Ep} = ${m} · ${g} · ${h} = 20&nbsp;kg × 10&nbsp;N/kg × 9&nbsp;m = 1800&nbsp;J`], r: `${Ep} = 1,8&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "Un automobil cu masa de 1,2&nbsp;t se mișcă cu viteza de 54&nbsp;km/h. Determină energia lui cinetică.",
      cer: [{ l: Ec, u: "J", v: 135000 }],
      indiciu: "Transformă masa în kilograme și viteza în m/s.",
      rez: { seDa: [`${m} = 1,2&nbsp;t`, `${v} = 54&nbsp;km/h`], si: [`${m} = 1200&nbsp;kg`, `${v} = 15&nbsp;m/s`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("1200&nbsp;kg × (15&nbsp;m/s)²", "2")} = ${fr("1200 × 225", "2")}&nbsp;J = 135&nbsp;000&nbsp;J`], r: `${Ec} = 135&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "O săgeată cu masa de 40&nbsp;g, lansată vertical în sus, are energia potențială maximă de 30&nbsp;J. La ce înălțime a urcat săgeata? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 75 }],
      indiciu: "Exprimă înălțimea din E<sub>p</sub> = m · g · h.",
      rez: { seDa: [`${m} = 40&nbsp;g`, `${Ep} = 30&nbsp;J`, g10], si: [`${m} = 0,04&nbsp;kg`], pasi: [`${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("30&nbsp;J", "0,04&nbsp;kg × 10&nbsp;N/kg")} = 75&nbsp;m`], r: `${h} = 75&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Energia cinetică a unui autoturism care merge cu 72&nbsp;km/h este 240&nbsp;kJ. Determină masa autoturismului.",
      cer: [{ l: m, u: "kg", v: 1200 }],
      indiciu: "Exprimă masa din formula energiei cinetice: m = 2 · E<sub>c</sub> : 𝓋².",
      rez: { seDa: [`${Ec} = 240&nbsp;kJ`, `${v} = 72&nbsp;km/h`], si: [`${Ec} = 240&nbsp;000&nbsp;J`, `${v} = 20&nbsp;m/s`], pasi: [`${m} = ${fr(`2 · ${Ec}`, v2)} = ${fr("2 × 240&nbsp;000&nbsp;J", "(20&nbsp;m/s)²")} = ${fr("480&nbsp;000", "400")}&nbsp;kg = 1200&nbsp;kg`], r: `${m} = 1200&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "Un elev cu masa de 50&nbsp;kg se cațără uniform pe o frânghie cu viteza de 0,4&nbsp;m/s timp de 12&nbsp;s. Determină energia cinetică a elevului și cu cât a crescut energia potențială a sistemului elev–Pământ. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 4 }, { l: `Δ${Ep}`, u: "J", v: 2400 }],
      indiciu: "Înălțimea urcată este h = 𝓋 · t. Energia cinetică rămâne aceeași, pentru că viteza este constantă.",
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${v} = 0,4&nbsp;m/s`, `${t} = 12&nbsp;s`, g10], si: ["datele sunt în SI"],
        pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("50&nbsp;kg × (0,4&nbsp;m/s)²", "2")} = 4&nbsp;J`, `${h} = ${v} · ${t} = 0,4&nbsp;m/s × 12&nbsp;s = 4,8&nbsp;m`, `Δ${Ep} = ${m} · ${g} · ${h} = 50&nbsp;kg × 10&nbsp;N/kg × 4,8&nbsp;m = 2400&nbsp;J`],
        r: `${Ec} = 4&nbsp;J; Δ${Ep} = 2,4&nbsp;kJ` } }
  ]
};

/* ===================== 4.4 ===================== */
T["4-4"] = {
  intro: "Mingea aruncată în sus încetinește, se oprește și cade înapoi tot mai repede. Leagănul urcă și coboară. În aceste mișcări energia potențială se transformă în energie cinetică și invers. Afli ce rămâne neschimbat în asemenea transformări.",
  invata: [
    { t: "p", h: "În natură și în tehnică se observă des cum un fel de energie mecanică se transformă în altul. Acest fenomen se vede bine cu un disc fixat pe un ax și suspendat de două fire, numit discul lui Maxwell." },
    { t: "fig", id: "maxwell", cap: "Discul lui Maxwell, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Înfășurăm firele pe ax și ridicăm discul la înălțimea h. Am efectuat lucru mecanic, iar discul are acum energie potențială maximă. Viteza lui este zero, deci energia cinetică este zero.", on: ["sus"], ascunde: ["mijloc", "jos"] },
        { t: "Eliberăm discul. El coboară rotindu-se tot mai repede: energia potențială scade, iar energia cinetică crește.", on: ["mijloc"], ascunde: ["sus", "jos"] },
        { t: "La nivelul cel mai de jos (OO′) energia potențială este zero, iar energia cinetică este maximă. Apoi discul urcă din nou aproape până la înălțimea inițială: energia cinetică se transformă în energie potențială.", on: ["jos"], ascunde: ["sus", "mijloc"] }
      ] },
    { t: "p", h: "Discul nu urcă exact la înălțimea inițială, pentru că o mică parte din energie se pierde prin frecarea cu aerul și în fire. Dacă n-ar exista frecare, discul ar urca și ar coborî la nesfârșit, iar energia lui mecanică ar rămâne aceeași." },
    { t: "def", titlu: "Legea conservării energiei mecanice", h: `<p>Energia mecanică a unui <b>sistem izolat</b> de corpuri, în care nu acționează forțe de frecare, se conservă: ${E} = ${Ec} + ${Ep} = const.</p><p>Energia mecanică se poate transforma dintr-o formă în alta sau poate trece de la un corp la altul, dar suma energiilor cinetică și potențială rămâne aceeași.</p>` },
    { t: "fig", id: "foto-montagne", foto: "img/t44-montagne.webp", alt: "Trenulețul coboară: energia potențială se transformă în energie cinetică.", cap: "Trenulețul coboară: energia potențială se transformă în energie cinetică. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53, y: 12, t: "Sus", d: "Trenulețul se mișcă încet: energia potențială este mare, iar energia cinetică este mică.", k: ["s"] },
        { x: 65, y: 48, t: "La coborâre", d: "Înălțimea scade, iar viteza crește: cât scade energia potențială, atât crește energia cinetică, dacă neglijăm frecarea.", k: ["c"] },
        { x: 96, y: 77, t: "Jos", d: "Viteza este cea mai mare, deci energia cinetică este maximă. Datorită ei trenulețul poate urca dealul următor, care trebuie să fie mai scund, fiindcă o parte din energie se pierde prin frecare.", k: ["j"] }
      ] },
    { t: "fbox", titlu: "conservării energiei mecanice", f: `${Ec1} + ${Ep1} = ${Ec2} + ${Ep2}`, q: ["Ec", "Ep"],
      nota: "Indicii 1 și 2 arată două poziții oarecare ale aceluiași corp, de exemplu sus și jos." },
    { t: "fig", id: "cadere", foto: "img/s-masa.webp", h: 756, cap: "O bilă cade liber de la înălțimea h, prin pozițiile a, b, c, d și e. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 3.6, y: 13, t: "Poziția a", d: "Bila este în repaus la înălțimea h. Energia potențială este maximă, energia cinetică este zero.", k: ["bila", "bare"] },
        { x: 60, y: 24, t: "Pozițiile b, c, d", d: "Pe măsură ce bila coboară, energia potențială scade, iar energia cinetică crește cu tot atât. Bara galbenă se micșorează, bara albastră crește.", k: ["bare"] },
        { x: 88, y: 24, t: "Poziția e", d: "Chiar înainte de atingerea solului energia potențială este zero, iar energia cinetică este maximă și egală cu energia potențială de la început.", k: ["bare"] },
        { x: 97.3, y: 12, t: "Energia mecanică", d: "Înălțimea totală a celor două bare este aceeași în toate pozițiile: energia mecanică a bilei se conservă.", k: ["leg"] }
      ] },
    { t: "stop", q: "O minge este aruncată vertical în sus. Ce energie are în punctul cel mai înalt al traiectoriei?",
      opt: ["doar energie cinetică", "energie potențială maximă și energie cinetică zero", "energie cinetică maximă", "nicio energie"], c: 1,
      ex: "Sus mingea se oprește o clipă, deci energia cinetică este zero, iar energia potențială este maximă.",
      indiciu: "Ce viteză are mingea în punctul cel mai înalt?" },
    { t: "p", h: `Legea conservării energiei permite să aflăm viteza unui corp care cade de la înălțimea ${h0}, fără frecare. Sus ${Ec1} = 0 și ${Ep1} = ${m} · ${g} · ${h0}; jos ${Ep2} = 0. Din ${m} · ${g} · ${h0} = ${fr(`${m} · ${v2}`, "2")} rezultă ${v} = ${rad(`2 · ${g} · ${h0}`)}. Masa corpului s-a simplificat: în lipsa aerului, toate corpurile cad la fel.` },
    { t: "sim", nume: "conservare" },
    { t: "exemplu", enunt: "Un măr se desprinde dintr-un copac de la înălțimea de 5&nbsp;m și cade. Determină viteza mărului la atingerea solului și în punctul aflat la 1,8&nbsp;m deasupra solului. Rezistența aerului se neglijează. (g = 10&nbsp;N/kg)",
      seDa: [`${h0} = 5&nbsp;m`, `${v0} = 0`, `${h1} = 1,8&nbsp;m`, g10], si: ["datele sunt în SI"],
      pasi: [`Legea conservării energiei: ${m} · ${g} · ${h0} = ${fr(`${m} · ${v2}`, "2")}, deci la sol ${v} = ${rad(`2 · ${g} · ${h0}`)} = ${rad("2 × 10 × 5")}&nbsp;m/s = ${rad("100")}&nbsp;m/s = 10&nbsp;m/s`, `La înălțimea ${h1}: ${m} · ${g} · ${h0} = ${fr(`${m} · ${v1}<sup>2</sup>`, "2")} + ${m} · ${g} · ${h1}, deci ${v1} = ${rad(`2 · ${g} · (${h0} − ${h1})`)} = ${rad("2 × 10 × 3,2")}&nbsp;m/s = ${rad("64")}&nbsp;m/s = 8&nbsp;m/s`],
      r: `${v} = 10&nbsp;m/s; ${v1} = 8&nbsp;m/s` },
    { t: "fig", id: "foto-mar", foto: "img/t44-mar.webp", alt: "Mărul din problema rezolvată, în trei poziții.", cap: "Mărul din problema rezolvată, în trei poziții. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 64.5, y: 42, t: "Desprinderea", d: "La înălțimea h<sub>0</sub> = 5 m mărul este în repaus: <span class=\"mi\">𝓋</span><sub>0</sub> = 0. Are numai energie potențială.", k: ["a"] },
        { x: 64.5, y: 68, t: "La 1,8 m deasupra solului", d: "O parte din energia potențială s-a transformat în energie cinetică: <span class=\"mi\">𝓋</span><sub>1</sub> = 8 m/s.", k: ["b"] },
        { x: 64.5, y: 93, t: "La atingerea solului", d: "Toată energia potențială s-a transformat în energie cinetică: <span class=\"mi\">𝓋</span> = 10 m/s.", k: ["c"] }
      ] },
    { t: "exemplu", enunt: "O minge este aruncată vertical în sus cu viteza de 10&nbsp;m/s. Până la ce înălțime urcă mingea, dacă rezistența aerului se neglijează? (g = 10&nbsp;N/kg)",
      seDa: [`${v0} = 10&nbsp;m/s`, g10], si: ["datele sunt în SI"],
      pasi: [`Jos mingea are doar energie cinetică, sus doar energie potențială: ${fr(`${m} · ${v0}<sup>2</sup>`, "2")} = ${m} · ${g} · ${h}`, `${h} = ${fr(`${v0}<sup>2</sup>`, `2 · ${g}`)} = ${fr("(10&nbsp;m/s)²", "2 × 10&nbsp;N/kg")} = 5&nbsp;m`],
      r: `${h} = 5&nbsp;m` },
    { t: "ext", titlu: "Pentru curioși", h: "În realitate o parte din energia mecanică se transformă mereu în căldură, prin frecare și prin rezistența aerului. De aceea leagănul se oprește dacă nu-l împingem, iar mingea sare tot mai jos. Energia nu dispare: ea trece în altă formă. Aceasta este legea generală a conservării energiei, la descoperirea căreia a contribuit și James Joule." },
    { t: "exp", titlu: "Experimentează acasă", h: "Leagă o bilă sau o piuliță de un fir lung și agață firul de o ușă. Abate bila lângă nasul tău și las-o liberă, fără s-o împingi. Rămâi nemișcat. Se va întoarce bila să te lovească? Explică ce transformări de energie au loc și de ce bila nu urcă mai sus decât punctul de pornire." },
    { t: "fig", id: "foto-penduldeacasa", foto: "img/t44-pendul.webp", alt: "Bila lăsată liberă din dreptul nasului se întoarce, dar nu mai sus decât a pornit. Compară cu răspunsul tău.", cap: "Bila lăsată liberă din dreptul nasului se întoarce, dar nu mai sus decât a pornit. Compară cu răspunsul tău. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 62, y: 33, t: "Pornirea", d: "Bila este în repaus la înălțimea h. Energia potențială este maximă, energia cinetică este zero.", k: ["a"] },
        { x: 41, y: 71, t: "Punctul cel mai de jos", d: "Bila trece cel mai repede: energia cinetică este maximă, iar energia potențială este minimă.", k: ["b"] },
        { x: 12, y: 33, t: "Capătul opus", d: "Bila se oprește o clipă, aproape la aceeași înălțime, apoi se întoarce. Din cauza frecării cu aerul ajunge puțin mai jos, deci nu te atinge. Atenție: nu împinge bila și nu te apleca înainte.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>În mișcarea corpurilor energia potențială se transformă în energie cinetică și invers.</p><p>Energia mecanică a unui sistem izolat de corpuri, fără frecare, se conservă: ${E} = ${Ec} + ${Ep} = const. Un corp care cade fără frecare de la înălțimea ${h0} atinge solul cu viteza ${v} = ${rad(`2 · ${g} · ${h0}`)}.</p>` },
    { t: "marimi", lista: ["E", "Ec", "Ep", "v", "h"] },
    { t: "concepte", lista: ["transformarea energiei", "legea conservării energiei mecanice", "sistem izolat", "discul lui Maxwell", "frecare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce afirmă legea conservării energiei mecanice?",
      opt: ["energia cinetică a unui corp nu se schimbă", "suma energiilor cinetică și potențială a unui sistem izolat, fără frecare, rămâne constantă", "energia potențială crește mereu", "energia mecanică se transformă mereu în lucru mecanic"], c: 1,
      ex: "E = E<sub>c</sub> + E<sub>p</sub> = const pentru un sistem izolat, fără frecare." },
    { id: "q2", tip: "af", text: "Când un corp cade, energia lui potențială scade, iar energia cinetică crește.", c: true, ex: "Adevărat: înălțimea scade, iar viteza crește." },
    { id: "q3", tip: "af", text: "O minge lăsată să cadă de la 3,5&nbsp;m poate sări singură, după ciocnirea cu solul, până la 3,65&nbsp;m.", c: false, ex: "Fals. Fără să primească energie din afară, mingea nu poate urca mai sus decât punctul de pornire." },
    { id: "q4", tip: "unic", text: "O minge aruncată vertical în sus ajunge în punctul cel mai înalt. Ce se întâmplă cu energiile ei acolo?",
      opt: ["E<sub>c</sub> este maximă, E<sub>p</sub> este zero", "E<sub>c</sub> este zero, E<sub>p</sub> este maximă", "ambele sunt zero", "ambele sunt maxime"], c: 1, ex: "Sus viteza este zero, iar înălțimea este maximă." },
    { id: "q5", tip: "mult", text: "Bifează situațiile în care energia potențială se transformă în energie cinetică.",
      opt: ["apa cade într-o cascadă", "mingea aruncată în sus urcă", "sania coboară de pe deal", "săgeata lansată în sus urcă", "mărul cade din copac"], c: [0, 2, 4],
      ex: "Energia potențială scade și energia cinetică crește când corpul coboară. Când corpul urcă, are loc transformarea inversă." },
    { id: "q6", tip: "comp", text: "Energia mecanică a unui corp este 50&nbsp;J, iar energia lui potențială este 20&nbsp;J. E<sub>c</sub> = ___ J", num: true, c: [30], ex: "E<sub>c</sub> = E − E<sub>p</sub> = 50&nbsp;J − 20&nbsp;J = 30&nbsp;J." },
    { id: "q7", tip: "comp", text: "Un corp cade liber, fără frecare, de la înălțimea de 5&nbsp;m. Viteza lui la sol este ___ m/s (g = 10&nbsp;N/kg)", num: true, c: [10], ex: "𝓋 = √(2 · g · h) = √(2 × 10 × 5) = √100 = 10&nbsp;m/s." },
    { id: "q8", tip: "pot", text: "Potrivește fiecare poziție cu energiile corpului.",
      st: ["leagănul în punctul cel mai înalt", "leagănul în punctul cel mai de jos", "mingea în momentul aruncării în sus", "mingea în vârful traiectoriei"], dr: ["E<sub>p</sub> maximă, E<sub>c</sub> zero", "E<sub>c</sub> maximă, E<sub>p</sub> minimă"], c: [0, 1, 1, 0] },
    { id: "q9", tip: "unic", text: "Un corp cade fără frecare de la înălțimea de 2,4&nbsp;m. La ce înălțime energia lui cinetică este de 3 ori mai mare decât cea potențială?",
      opt: ["0,6&nbsp;m", "0,8&nbsp;m", "1,2&nbsp;m", "1,8&nbsp;m"], c: 0,
      ex: "E = E<sub>c</sub> + E<sub>p</sub> = 3E<sub>p</sub> + E<sub>p</sub> = 4E<sub>p</sub>. Deci E<sub>p</sub> este o pătrime din energia inițială, iar h = 2,4&nbsp;m : 4 = 0,6&nbsp;m." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "La aruncarea vertical în sus, o minge are energia cinetică de 12&nbsp;J. Ce energie potențială are mingea în punctul cel mai înalt, dacă rezistența aerului se neglijează?",
      cer: [{ l: Ep, u: "J", v: 12 }],
      indiciu: "În punctul cel mai înalt energia cinetică este zero.",
      rez: { seDa: [`${Ec1} = 12&nbsp;J`, `${Ep1} = 0`, `${Ec2} = 0`], si: ["datele sunt în SI"], pasi: [`${Ec1} + ${Ep1} = ${Ec2} + ${Ep2}`, `12&nbsp;J + 0 = 0 + ${Ep2}, deci ${Ep2} = 12&nbsp;J`], r: `${Ep} = 12&nbsp;J` } },
    { id: "p2", nivel: 1, text: "Un corp cade fără frecare. Într-un anumit punct energia lui potențială este 30&nbsp;J, iar energia cinetică este 50&nbsp;J. Determină energia mecanică a corpului și energia lui cinetică la sol.",
      cer: [{ l: E, u: "J", v: 80 }, { l: `${Ec} (la sol)`, u: "J", v: 80 }],
      indiciu: "Energia mecanică rămâne aceeași, iar la sol energia potențială este zero.",
      rez: { seDa: [`${Ep} = 30&nbsp;J`, `${Ec} = 50&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${E} = ${Ec} + ${Ep} = 50&nbsp;J + 30&nbsp;J = 80&nbsp;J`, `La sol ${Ep} = 0, deci ${Ec} = ${E} = 80&nbsp;J`], r: `${E} = 80&nbsp;J; ${Ec} = 80&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Un măr cade din copac de la înălțimea de 1,25&nbsp;m. Cu ce viteză atinge mărul solul? Rezistența aerului se neglijează. (g = 10&nbsp;N/kg)",
      cer: [{ l: v, u: "m/s", v: 5 }],
      indiciu: "Folosește 𝓋 = √(2 · g · h).",
      rez: { seDa: [`${h} = 1,25&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${m} · ${g} · ${h} = ${fr(`${m} · ${v2}`, "2")}, deci ${v} = ${rad(`2 · ${g} · ${h}`)}`, `${v} = ${rad("2 × 10 × 1,25")}&nbsp;m/s = ${rad("25")}&nbsp;m/s = 5&nbsp;m/s`], r: `${v} = 5&nbsp;m/s` } },
    { id: "p4", nivel: 2, text: "O minge este aruncată vertical în sus cu viteza de 12&nbsp;m/s. Până la ce înălțime urcă, dacă rezistența aerului se neglijează? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 7.2 }],
      indiciu: "Energia cinetică de jos devine energie potențială sus: h = 𝓋² : (2 · g).",
      rez: { seDa: [`${v} = 12&nbsp;m/s`, g10], si: ["datele sunt în SI"], pasi: [`${fr(`${m} · ${v2}`, "2")} = ${m} · ${g} · ${h}, deci ${h} = ${fr(v2, `2 · ${g}`)}`, `${h} = ${fr("(12&nbsp;m/s)²", "2 × 10&nbsp;N/kg")} = ${fr("144", "20")}&nbsp;m = 7,2&nbsp;m`], r: `${h} = 7,2&nbsp;m` } },
    { id: "p5", nivel: 2, text: "O săgeată cu masa de 50&nbsp;g este lansată vertical în sus cu viteza de 30&nbsp;m/s. Determină energia ei cinetică la lansare, energia potențială în punctul cel mai înalt și înălțimea maximă. Rezistența aerului se neglijează. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 22.5 }, { l: Ep, u: "J", v: 22.5 }, { l: h, u: "m", v: 45 }],
      indiciu: "Sus toată energia cinetică devine energie potențială.",
      rez: { seDa: [`${m} = 50&nbsp;g`, `${v} = 30&nbsp;m/s`, g10], si: [`${m} = 0,05&nbsp;kg`],
        pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0,05&nbsp;kg × (30&nbsp;m/s)²", "2")} = 22,5&nbsp;J`, `Sus ${Ec} = 0, deci ${Ep} = 22,5&nbsp;J`, `${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("22,5&nbsp;J", "0,05&nbsp;kg × 10&nbsp;N/kg")} = 45&nbsp;m`],
        r: `${Ec} = 22,5&nbsp;J; ${Ep} = 22,5&nbsp;J; ${h} = 45&nbsp;m` } },
    { id: "p6", nivel: 3, text: "Un corp cade fără frecare de la înălțimea de 2,4&nbsp;m. Într-un anumit moment energia lui cinetică este de 3 ori mai mare decât cea potențială. Determină înălțimea la care se află corpul și viteza lui în acel moment. (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 0.6 }, { l: v, u: "m/s", v: 6 }],
      indiciu: "Energia mecanică inițială m · g · h<sub>0</sub> este egală cu E<sub>c</sub> + E<sub>p</sub> = 4E<sub>p</sub>.",
      rez: { seDa: [`${h0} = 2,4&nbsp;m`, `${Ec} = 3 · ${Ep}`, g10], si: ["datele sunt în SI"],
        pasi: [`${m} · ${g} · ${h0} = ${Ec} + ${Ep} = 4 · ${Ep} = 4 · ${m} · ${g} · ${h}, deci ${h} = ${fr(h0, "4")} = ${fr("2,4&nbsp;m", "4")} = 0,6&nbsp;m`, `Corpul a coborât ${h0} − ${h} = 1,8&nbsp;m, deci ${v} = ${rad(`2 · ${g} · (${h0} − ${h})`)} = ${rad("2 × 10 × 1,8")}&nbsp;m/s = ${rad("36")}&nbsp;m/s = 6&nbsp;m/s`],
        r: `${h} = 0,6&nbsp;m; ${v} = 6&nbsp;m/s` } }
  ]
};

/* ===================== Rezumatul capitolului 4 ===================== */
P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Rezumatul capitolului 4",
  cartonase: [
    ["Forța de tracțiune", "Forța care pune corpul în mișcare și îl trage sau îl împinge în sensul mișcării."],
    [`Lucrul mecanic ${L}`, "Produsul dintre forța constantă și distanța parcursă de corp pe direcția și în sensul ei: L = F · d. Se măsoară în jouli: 1&nbsp;J = 1&nbsp;N · m."],
    ["Semnul lucrului", "Pozitiv când forța are sensul mișcării, nul când forța este perpendiculară pe mișcare sau corpul stă pe loc, negativ când forța este opusă mișcării."],
    [`Puterea mecanică ${Pu}`, "Raportul dintre lucrul mecanic și timpul în care a fost efectuat: P = L : t. Se măsoară în wați: 1&nbsp;W = 1&nbsp;J/s."],
    ["Puterea și viteza", "La mișcarea uniformă P = F · 𝓋. La aceeași putere, forța de tracțiune și viteza sunt invers proporționale."],
    ["Kilowatt-ora", "Unitate practică pentru lucru și energie: 1&nbsp;kW · h = 3,6&nbsp;MJ."],
    ["Energia mecanică", "Proprietatea corpului de a efectua lucru mecanic. Se măsoară în jouli. E = E<sub>c</sub> + E<sub>p</sub>."],
    [`Energia cinetică ${Ec}`, "Energia de mișcare: E<sub>c</sub> = m · 𝓋² : 2. Crește cu masa și, mai ales, cu viteza."],
    [`Energia potențială ${Ep}`, "Energia de poziție a sistemului corp–Pământ: E<sub>p</sub> = m · g · h."],
    ["Transformarea energiei", "La coborâre energia potențială trece în energie cinetică, la urcare energia cinetică trece în energie potențială."],
    ["Legea conservării energiei mecanice", "Într-un sistem izolat, fără frecare, energia mecanică rămâne constantă: E<sub>c</sub> + E<sub>p</sub> = const."]
  ],
  formule: [
    ["Lucrul mecanic", `${L} = ${F} · ${d}`, "J"],
    ["Lucrul forței de greutate", `${LG} = ± ${G} · ${h}`, "J"],
    ["Puterea mecanică", `${Pu} = ${fr(L, t)}`, "W"],
    ["Puterea la mișcarea uniformă", `${Pu} = ${F} · ${v}`, "W"],
    ["Energia cinetică", `${Ec} = ${fr(`${m} · ${v2}`, "2")}`, "J"],
    ["Energia potențială", `${Ep} = ${m} · ${g} · ${h}`, "J"],
    ["Energia mecanică", `${E} = ${Ec} + ${Ep}`, "J"],
    ["Viteza la căderea fără frecare", `${v} = ${rad(`2 · ${g} · ${h}`)}`, "m/s"]
  ],
  obiective: [
    "Pot explica în ce condiții o forță efectuează lucru mecanic și pot calcula lucrul.",
    "Pot stabili dacă lucrul unei forțe este pozitiv, nul sau negativ.",
    "Pot calcula puterea mecanică și pot compara puterile a două mașini.",
    "Pot folosi relația P = F · 𝓋 la mișcarea uniformă.",
    "Pot calcula energia cinetică și energia potențială a unui corp.",
    "Pot descrie transformările energiei mecanice în exemple din viață.",
    "Pot aplica legea conservării energiei mecanice la căderea și la aruncarea corpurilor."
  ],
  exemple: [
    { niv: "usor", text: "O forță de 80&nbsp;N trage o sanie pe 25&nbsp;m, în sensul ei. Ce lucru mecanic efectuează forța?",
      rez: { seDa: [`${F} = 80&nbsp;N`, `${d} = 25&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${L} = ${F} · ${d} = 80&nbsp;N × 25&nbsp;m = 2000&nbsp;J`], r: `${L} = 2&nbsp;kJ` } },
    { niv: "usor", text: "Un corp cu masa de 3&nbsp;kg se află la înălțimea de 5&nbsp;m. Ce energie potențială are față de sol? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 3&nbsp;kg`, `${h} = 5&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${Ep} = ${m} · ${g} · ${h} = 3&nbsp;kg × 10&nbsp;N/kg × 5&nbsp;m = 150&nbsp;J`], r: `${Ep} = 150&nbsp;J` } },
    { niv: "mediu", text: "O pompă ridică 600&nbsp;kg de apă la înălțimea de 8&nbsp;m în 2&nbsp;min. Ce putere dezvoltă pompa? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 600&nbsp;kg`, `${h} = 8&nbsp;m`, `${t} = 2&nbsp;min`, g10], si: [`${t} = 120&nbsp;s`], pasi: [`${L} = ${m} · ${g} · ${h} = 600&nbsp;kg × 10&nbsp;N/kg × 8&nbsp;m = 48&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("48&nbsp;000&nbsp;J", "120&nbsp;s")} = 400&nbsp;W`], r: `${Pu} = 400&nbsp;W` } },
    { niv: "mediu", text: "Un camion cu masa de 4&nbsp;t merge cu 36&nbsp;km/h. Ce energie cinetică are? De câte ori ar crește ea dacă viteza s-ar dubla?",
      rez: { seDa: [`${m} = 4&nbsp;t`, `${v} = 36&nbsp;km/h`], si: [`${m} = 4000&nbsp;kg`, `${v} = 10&nbsp;m/s`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("4000&nbsp;kg × (10&nbsp;m/s)²", "2")} = 200&nbsp;000&nbsp;J`, "La viteză dublă energia cinetică crește de 2² = 4 ori."], r: `${Ec} = 200&nbsp;kJ; de 4 ori` } },
    { niv: "avansat", text: "Un tractor cu forța de tracțiune de 8&nbsp;kN ară cu un plug lat de 2&nbsp;m un teren cu aria de 1,2&nbsp;ha în 1&nbsp;h 20&nbsp;min. Determină puterea medie a tractorului și viteza lui medie. (1&nbsp;ha = 10&nbsp;000&nbsp;m²)",
      rez: { seDa: [`${F} = 8&nbsp;kN`, "b = 2&nbsp;m", "S = 1,2&nbsp;ha", `${t} = 1&nbsp;h 20&nbsp;min`], si: [`${F} = 8000&nbsp;N`, "S = 12&nbsp;000&nbsp;m²", `${t} = 4800&nbsp;s`],
        pasi: [`${d} = ${fr("S", "b")} = ${fr("12&nbsp;000&nbsp;m²", "2&nbsp;m")} = 6000&nbsp;m`, `${L} = ${F} · ${d} = 8000&nbsp;N × 6000&nbsp;m = 48&nbsp;000&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("48&nbsp;000&nbsp;000&nbsp;J", "4800&nbsp;s")} = 10&nbsp;000&nbsp;W`, `${v} = ${fr(d, t)} = ${fr("6000&nbsp;m", "4800&nbsp;s")} = 1,25&nbsp;m/s`], r: `${Pu} = 10&nbsp;kW; ${v} = 1,25&nbsp;m/s` } },
    { niv: "avansat", text: "O minge cu masa de 0,5&nbsp;kg cade fără frecare de la înălțimea de 7,2&nbsp;m. Determină energia ei mecanică, viteza la sol și energia cinetică la înălțimea de 2&nbsp;m. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 0,5&nbsp;kg`, `${h0} = 7,2&nbsp;m`, `${h1} = 2&nbsp;m`, g10], si: ["datele sunt în SI"],
        pasi: [`${E} = ${m} · ${g} · ${h0} = 0,5&nbsp;kg × 10&nbsp;N/kg × 7,2&nbsp;m = 36&nbsp;J`, `${v} = ${rad(`2 · ${g} · ${h0}`)} = ${rad("2 × 10 × 7,2")}&nbsp;m/s = ${rad("144")}&nbsp;m/s = 12&nbsp;m/s`, `La 2&nbsp;m: ${Ep} = 0,5&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 10&nbsp;J, deci ${Ec} = ${E} − ${Ep} = 36&nbsp;J − 10&nbsp;J = 26&nbsp;J`], r: `${E} = 36&nbsp;J; ${v} = 12&nbsp;m/s; ${Ec} = 26&nbsp;J` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c4-evaluare"] = {
  tip: "evaluare", cap: "c4", titlu: "Evaluare sumativă · Capitolul 4", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Energia de mișcare a unui corp se numește energie ___ .", c: ["cinetică", "cinetica"] },
        { text: "Unitatea puterii în SI se numește ___ .", c: ["watt", "wattul", "watt-ul", "w"] },
        { text: "Energia mecanică a unui sistem izolat de corpuri, fără frecare, rămâne ___ .", c: ["constantă", "constanta", "aceeași", "aceeasi", "neschimbată", "neschimbata"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Puterea mecanică ${Pu}`, `Lucrul mecanic ${L}`, `Viteza ${v}`, `Forța de tracțiune ${Ft}`], dr: ["J", "N", "W", "m/s"], c: [2, 0, 3, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "La ridicarea unui lift energia lui potențială scade.", c: false },
        { text: "Puterea mecanică arată cât de repede se efectuează lucrul mecanic.", c: true },
        { text: "O forță perpendiculară pe direcția mișcării nu efectuează lucru mecanic.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "O minge cu masa de 0,6&nbsp;kg zboară cu viteza de 10&nbsp;m/s la înălțimea de 2&nbsp;m deasupra solului. Determină energia ei cinetică și energia potențială față de sol. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 30, p: 1.5 }, { l: Ep, u: "J", v: 12, p: 1.5 }],
      rez: { seDa: [`${m} = 0,6&nbsp;kg`, `${v} = 10&nbsp;m/s`, `${h} = 2&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0,6&nbsp;kg × (10&nbsp;m/s)²", "2")} = 30&nbsp;J`, `${Ep} = ${m} · ${g} · ${h} = 0,6&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 12&nbsp;J`], r: `${Ec} = 30&nbsp;J; ${Ep} = 12&nbsp;J` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un elev ridică o halteră de 20&nbsp;kg la înălțimea de 2&nbsp;m în 2,5&nbsp;s. Determină lucrul mecanic efectuat, puterea dezvoltată și cu cât a crescut energia potențială a sistemului halteră–Pământ. (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 400, p: 1.5 }, { l: Pu, u: "W", v: 160, p: 1.5 }, { l: `Δ${Ep}`, u: "J", v: 400, p: 1 }],
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${h} = 2&nbsp;m`, `${t} = 2,5&nbsp;s`, g10], si: ["datele sunt în SI"], pasi: [`${L} = ${m} · ${g} · ${h} = 20&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 400&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("400&nbsp;J", "2,5&nbsp;s")} = 160&nbsp;W`, `Energia potențială crește cu cât este lucrul efectuat la ridicare: Δ${Ep} = 400&nbsp;J`], r: `${L} = 400&nbsp;J; ${Pu} = 160&nbsp;W; Δ${Ep} = 400&nbsp;J` } },
    { id: "e6", pct: 4, tip: "prob", text: "O săgeată cu masa de 50&nbsp;g este lansată vertical în sus cu viteza de 20&nbsp;m/s. Determină energia cinetică la lansare, energia potențială în punctul cel mai înalt și înălțimea maximă. Rezistența aerului se neglijează. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 10, p: 1.5 }, { l: Ep, u: "J", v: 10, p: 1 }, { l: h, u: "m", v: 20, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;g`, `${v} = 20&nbsp;m/s`, g10], si: [`${m} = 0,05&nbsp;kg`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0,05&nbsp;kg × (20&nbsp;m/s)²", "2")} = 10&nbsp;J`, `Sus ${Ec} = 0, deci ${Ep} = 10&nbsp;J`, `${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("10&nbsp;J", "0,05&nbsp;kg × 10&nbsp;N/kg")} = 20&nbsp;m`], r: `${Ec} = 10&nbsp;J; ${Ep} = 10&nbsp;J; ${h} = 20&nbsp;m` } },
    { id: "e7", pct: 4, tip: "prob", text: "Un autobuz se deplasează uniform 2&nbsp;km în 2&nbsp;min 30&nbsp;s. Forța de tracțiune a motorului este 6&nbsp;kN. Determină viteza autobuzului și puterea dezvoltată de motor.",
      cer: [{ l: v, u: "m/s", v: 13.33, p: 2, tol: 0.01 }, { l: Pu, u: "kW", v: 80, p: 2 }],
      rez: { seDa: [`${d} = 2&nbsp;km`, `${t} = 2&nbsp;min 30&nbsp;s`, `${F} = 6&nbsp;kN`], si: [`${d} = 2000&nbsp;m`, `${t} = 150&nbsp;s`, `${F} = 6000&nbsp;N`],
        pasi: [`${v} = ${fr(d, t)} = ${fr("2000&nbsp;m", "150&nbsp;s")} ≈ 13,33&nbsp;m/s`, `${L} = ${F} · ${d} = 6000&nbsp;N × 2000&nbsp;m = 12&nbsp;000&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("12&nbsp;000&nbsp;000&nbsp;J", "150&nbsp;s")} = 80&nbsp;000&nbsp;W`], r: `${v} ≈ 13,3&nbsp;m/s; ${Pu} = 80&nbsp;kW` } }
  ]
};
})();
