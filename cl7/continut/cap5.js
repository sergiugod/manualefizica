/* Capitolul 5. Echilibrul de rotație (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație. În probleme g = 10 N/kg, dacă nu se spune altfel. Greutatea pârghiei și a scripetelui
   și frecarea se neglijează, dacă nu se spune altfel. Forțele pornesc din punctul de aplicație. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [F1, F2, b, b1, b2, F, G, m, g, h, lp, cf, L, t, Pu, d, eta, Lu, Lc, N, Ff] = ["F1", "F2", "b", "b1", "b2", "F", "G", "m", "g", "h", "lp", "cf", "L", "t", "Pu", "d", "eta", "Lu", "Lc", "N", "Ff"].map((k) => q(k));
const d1 = q("d", "<i>d</i><sub>1</sub>"), d2 = q("d", "<i>d</i><sub>2</sub>"), L1 = q("L", "<i>L</i><sub>1</sub>"), L2 = q("L", "<i>L</i><sub>2</sub>");
const Ps = q("P", "<i>P</i><sub>s</sub>"), LA = q("L", "<i>L</i><sub>A</sub>"), LR = q("L", "<i>L</i><sub>R</sub>"), FA = q("F", "<i>F</i><sub>A</sub>");
const m1 = q("m", "<i>m</i><sub>1</sub>"), m2 = q("m", "<i>m</i><sub>2</sub>"), G1 = q("G", "<i>G</i><sub>1</sub>"), G2 = q("G", "<i>G</i><sub>2</sub>");
const g10 = `${g} = 10&nbsp;N/kg`;

/* ===================== 5.1 ===================== */
T["5-1"] = {
  intro: "Cu o rangă poți urni din loc o piatră pe care n-ai ridica-o niciodată cu mâinile. Cu foarfecele tai tabla, cu cleștele scoți un cui. Toate acestea sunt pârghii. Afli ce este o pârghie, când stă în echilibru și de ce, câștigând în forță, nu câștigi în lucru mecanic.",
  invata: [
    { t: "p", h: "În viața de zi cu zi deseori trebuie să învingem o forță mare cu o forță mică: să ridicăm o greutate, să urnim un bloc de piatră, să tăiem o tablă. Pentru aceasta oamenii au inventat dispozitive care schimbă valoarea forței sau direcția ei." },
    { t: "def", titlu: "Mecanismele simple", h: "<p>Dispozitivele care servesc pentru transformarea forței se numesc <b>mecanisme</b>.</p><p>Cele mai simple mecanisme sunt <b>pârghia</b>, <b>scripetele</b>, <b>planul înclinat</b>, pana, vârtejul și șurubul. Ele sunt folosite de mii de ani și se găsesc în componența multor mașini moderne.</p>" },
    { t: "ist", titlu: "Piramida lui Kheops", h: "Cea mai mare piramidă egipteană are înălțimea de 147&nbsp;m și este alcătuită din circa 2&nbsp;300&nbsp;000 de blocuri de piatră, fiecare cu masa medie de 2,5&nbsp;tone. După istoricul grec Herodot, la construcția ei au lucrat circa 100&nbsp;000 de oameni timp de 30 de ani. Blocurile erau deplasate cu ajutorul planului înclinat, al pârghiilor și al altor mecanisme simple." },
    { t: "def", titlu: "Pârghia", h: `<p><b>Pârghia</b> este un mecanism simplu alcătuit dintr-un corp solid, de obicei o bară, care se poate roti în jurul unei axe. Axa trece prin <b>punctul de sprijin</b> O.</p><p>Asupra pârghiei acționează, de obicei, două forțe: <b>forța activă</b> ${F1}, pe care o aplicăm noi, și <b>forța rezistentă</b> ${F2}, pe care trebuie s-o învingem. Greutatea pârghiei și frecarea le neglijăm.</p>` },
    { t: "fig", id: "parghii", foto: "img/t51-tipuri.webp", h: 756, cap: "Cele trei tipuri de pârghii. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 3.6, y: 6, t: "Pârghia de ordinul întâi", d: "Punctul de sprijin O se află între punctul de aplicație al forței active și cel al forței rezistente. Exemple: ranga, foarfecele, cleștele, balanța, scrânciobul.", k: ["o1"] },
        { x: 53.8, y: 6, t: "Pârghia de ordinul al doilea", d: "Punctul de aplicație al forței rezistente se află între punctul de sprijin și punctul de aplicație al forței active. Exemple: roaba, spărgătorul de nuci, deschizătorul de sticle.", k: ["o2"] },
        { x: 3.6, y: 56, t: "Pârghia de ordinul al treilea", d: "Punctul de aplicație al forței active se află între punctul de sprijin și cel al forței rezistente. Exemple: penseta, antebrațul omului, undița.", k: ["o3"] },
        { x: 21.5, y: 17, t: "Brațele forțelor", d: "Brațul b<sub>1</sub> este distanța de la punctul de sprijin la suportul forței active, iar b<sub>2</sub> este distanța până la suportul forței rezistente. Forța mai mică are brațul mai mare.", k: ["brat"] }
      ] },
    { t: "def", titlu: "Tipurile de pârghii", h: "<p><b>Ordinul întâi</b>: punctul de sprijin este între punctele de aplicație ale celor două forțe.</p><p><b>Ordinul al doilea</b>: forța rezistentă este aplicată între punctul de sprijin și forța activă.</p><p><b>Ordinul al treilea</b>: forța activă este aplicată între punctul de sprijin și forța rezistentă.</p>" },
    { t: "stop", q: "Roaba ridică încărcătura cu ajutorul roții, iar omul ține mânerele. Ce tip de pârghie este roaba?",
      opt: ["de ordinul întâi", "de ordinul al doilea", "de ordinul al treilea", "nu este pârghie"], c: 1,
      ex: "Punctul de sprijin este axa roții, încărcătura (forța rezistentă) este la mijloc, iar omul (forța activă) acționează la capăt. Este o pârghie de ordinul al doilea.",
      indiciu: "Caută punctul de sprijin și vezi ce se află între el și mâinile omului." },
    { t: "p", h: "Efectul de rotație al unei forțe depinde nu numai de valoarea ei, ci și de distanța de la axa de rotație. O ușă se deschide ușor dacă împingi lângă clanță și foarte greu dacă împingi lângă balamale. Această distanță se numește <b>brațul forței</b>." },
    { t: "fig", id: "brat", foto: "img/t51-suport.webp", h: 756, cap: "Brațul forței este perpendiculara coborâtă din punctul de sprijin pe suportul forței. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 54, y: 25, t: "Punctul de sprijin", d: "Prin punctul O trece axa de rotație a pârghiei. Brațele se măsoară întotdeauna de la acest punct.", k: ["o"] },
        { x: 98, y: 10, t: "Suportul forței", d: "Linia punctată este dreapta pe care acționează forța F<sub>1</sub>. Ea este prelungirea săgeții forței.", k: ["suport"] },
        { x: 75, y: 26, t: "Brațul forței", d: "Brațul b<sub>1</sub> este distanța cea mai mică de la punctul de sprijin la suportul forței, adică lungimea perpendicularei. Când forța este oblică, brațul ei este mai mic decât distanța până la punctul de aplicație.", k: ["brat1"] },
        { x: 19, y: 30, t: "Forța rezistentă", d: "Forța F<sub>2</sub> este verticală, iar bara este orizontală, deci brațul ei b<sub>2</sub> este chiar distanța de la O la punctul de aplicație.", k: ["brat2"] }
      ] },
    { t: "def", titlu: "Brațul forței", h: `<p><b>Brațul forței</b> ${b} este distanța cea mai mică dintre axa de rotație și suportul forței, adică lungimea perpendicularei coborâte din punctul de sprijin pe dreapta pe care acționează forța.</p><p>Unitatea brațului în SI este metrul (m).</p>` },
    { t: "p", h: "Pârghia poate să se rotească în jurul punctului de sprijin sau poate să stea în repaus. <b>Mișcarea de rotație</b> este mișcarea în care toate punctele corpului descriu cercuri cu centrele pe aceeași dreaptă, numită axă de rotație." },
    { t: "def", titlu: "Echilibrul de rotație", h: "<p>Starea de repaus sau de rotație uniformă a unui corp în jurul unei axe se numește <b>echilibru de rotație</b>.</p><p>Echilibrul pârghiei depinde de forțele care acționează asupra ei și de brațele acestor forțe.</p>" },
    { t: "sim", nume: "parghie" },
    { t: "fbox", titlu: "condiției de echilibru a pârghiei", f: `${fr(F1, F2)} = ${fr(b2, b1)} &nbsp; sau &nbsp; ${F1} · ${b1} = ${F2} · ${b2}`, q: ["F1", "F2", "b1", "b2"],
      forme: { F1: `${F1} = ${fr(`${F2} · ${b2}`, b1)}`, F2: `${F2} = ${fr(`${F1} · ${b1}`, b2)}`, b1: `${b1} = ${fr(`${F2} · ${b2}`, F1)}`, b2: `${b2} = ${fr(`${F1} · ${b1}`, F2)}` },
      nota: "Pârghia asupra căreia acționează două forțe este în echilibru când raportul forțelor este egal cu raportul invers al brațelor lor." },
    { t: "p", h: `Din condiția de echilibru se vede că pârghia transformă forța de atâtea ori de câte ori brațul forței active este mai mare decât brațul forței rezistente. Raportul ${fr(F2, F1)} se numește <b>câștig în forță</b>.` },
    { t: "stop", q: "Brațele unei pârghii în echilibru sunt 20&nbsp;cm și 60&nbsp;cm. Pe brațul mare acționează o forță de 10&nbsp;N. Ce forță acționează pe brațul mic?",
      opt: ["3,3&nbsp;N", "10&nbsp;N", "30&nbsp;N", "120&nbsp;N"], c: 2,
      ex: "F<sub>2</sub> = F<sub>1</sub> · b<sub>1</sub> : b<sub>2</sub> = 10&nbsp;N × 60&nbsp;cm : 20&nbsp;cm = 30&nbsp;N. Forța de pe brațul de 3 ori mai mic este de 3 ori mai mare.",
      indiciu: "Brațul mic este de 3 ori mai scurt decât brațul mare." },
    { t: "exemplu", enunt: "Cu o rangă lungă de 1,5&nbsp;m se urnește o piatră. Punctul de sprijin se află la 30&nbsp;cm de capătul de sub piatră, iar omul apasă pe celălalt capăt cu o forță de 200&nbsp;N. Ce forță învinge ranga? De câte ori se câștigă în forță?",
      seDa: ["l = 1,5&nbsp;m", `${b2} = 30&nbsp;cm`, `${F1} = 200&nbsp;N`], si: [`${b2} = 0,3&nbsp;m`],
      pasi: [`${b1} = l − ${b2} = 1,5&nbsp;m − 0,3&nbsp;m = 1,2&nbsp;m`, `${F1} · ${b1} = ${F2} · ${b2}, deci ${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("200&nbsp;N × 1,2&nbsp;m", "0,3&nbsp;m")} = 800&nbsp;N`, `Câștigul în forță: ${fr(F2, F1)} = ${fr("800&nbsp;N", "200&nbsp;N")} = 4`],
      r: `${F2} = 800&nbsp;N; câștig în forță de 4 ori` },
    { t: "fig", id: "foto-ranga", foto: "img/t51-ranga.webp", alt: "Ranga din problemă, desenată fără scară. Forța mică a omului învinge o forță de 4 ori mai mare.", cap: "Ranga din problemă, desenată fără scară. Forța mică a omului învinge o forță de 4 ori mai mare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 63, y: 80, t: "Punctul de sprijin", d: "Piatra mică de sub rangă. În jurul punctului O se rotește ranga.", k: ["o"] },
        { x: 12, y: 41, t: "Forța activă", d: "Omul apasă în jos cu F<sub>1</sub> = 200 N la capătul lung al rangii.", k: ["a"] },
        { x: 78, y: 71, t: "Forța rezistentă", d: "Piatra apasă pe capătul scurt cu F<sub>2</sub> = 800 N, orientată în jos.", k: ["b"] },
        { x: 52, y: 27.5, t: "Brațele", d: "b<sub>1</sub> = 1,2 m și b<sub>2</sub> = 0,3 m. Se verifică: 200 N × 1,2 m = 800 N × 0,3 m.", k: ["br"] }
      ] },
    { t: "p", h: "Dacă pârghia dă câștig în forță, nu dă oare și câștig în lucru mecanic? Să urmărim cât se deplasează capetele pârghiei când ea se rotește." },
    { t: "fig", id: "regulaAur", foto: "img/t51-suport.webp", h: 756, cap: "Capătul brațului lung parcurge o distanță mai mare decât capătul brațului scurt. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 97, y: 7, t: "Capătul brațului lung", d: "Forța activă F<sub>1</sub>, mai mică, coboară capătul lung pe distanța d<sub>1</sub>.", k: ["d1"] },
        { x: 25.5, y: 9, t: "Capătul brațului scurt", d: "Forța rezistentă F<sub>2</sub>, mai mare, este învinsă pe o distanță mai mică, d<sub>2</sub>. Distanțele sunt proporționale cu brațele: d<sub>1</sub> : d<sub>2</sub> = b<sub>1</sub> : b<sub>2</sub>.", k: ["d2"] },
        { x: 61, y: 62, t: "Lucrul celor două forțe", d: "F<sub>1</sub> · d<sub>1</sub> = F<sub>2</sub> · d<sub>2</sub>. Lucrul forței active este egal cu lucrul forței rezistente: nu se câștigă în lucru.", k: ["d1", "d2"] }
      ] },
    { t: "def", titlu: "Regula de aur a mecanicii", h: `<p>Utilizarea pârghiei nu dă câștig în lucru mecanic: ${L1} = ${F1} · ${d1} este egal cu ${L2} = ${F2} · ${d2}.</p><p><b>De câte ori se câștigă în forță, de atâtea ori se pierde în distanță.</b> Această regulă, stabilită de Arhimede, este valabilă pentru toate mecanismele simple.</p>` },
    { t: "ist", img: "img/savant-arhimede.webp", sursa: "Imaginat de pictorul Domenico Fetti, circa 1620", titlu: "Arhimede (circa 287–212 î.Hr.)", h: "Savant grec din Siracusa. A formulat regula pârghiei și „regula de aur” a mecanicii. Se spune că i-ar fi scris regelui Hieron: „Dați-mi un punct de sprijin și voi urni Pământul din loc.” Calculele arată însă că, apăsând cu o forță de 600&nbsp;N, ar fi avut nevoie de circa 3 · 10<sup>13</sup> ani ca să deplaseze Pământul cu un centimetru." },
    { t: "exp", titlu: "Experimentează acasă", h: "Așază o riglă de 30&nbsp;cm pe un creion rotund, cu creionul sub diviziunea 15. Pune la un capăt o monedă, iar de cealaltă parte două monede la fel. Unde trebuie așezate cele două monede ca rigla să stea în echilibru? Măsoară brațele și verifică dacă produsul dintre numărul de monede și braț este același de ambele părți." },
    { t: "fig", id: "foto-monede", foto: "img/t51-monede.webp", alt: "Rigla în echilibru: două monede stau de două ori mai aproape de creion decât una singură. Compară cu ce ai obținut.", cap: "Rigla în echilibru: două monede stau de două ori mai aproape de creion decât una singură. Compară cu ce ai obținut. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55, y: 79, t: "Creionul", d: "Este punctul de sprijin O, chiar sub mijlocul riglei.", k: ["o"] },
        { x: 5, y: 45, t: "O monedă", d: "Stă la distanța b<sub>1</sub> de creion. Produsul este 1 · b<sub>1</sub>.", k: ["a"] },
        { x: 80, y: 42, t: "Două monede", d: "Apasă de două ori mai tare, deci stau la b<sub>2</sub> = b<sub>1</sub> : 2. Produsul 2 · b<sub>2</sub> este egal cu 1 · b<sub>1</sub>.", k: ["b"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Pârghia este în echilibru când ${F1} · ${b1} = ${F2} · ${b2}: forța mai mică acționează pe brațul mai mare.</p><p>Brațul forței este distanța cea mai mică de la punctul de sprijin la suportul forței.</p><p>Pârghia nu dă câștig în lucru: de câte ori se câștigă în forță, de atâtea ori se pierde în distanță.</p>` },
    { t: "marimi", lista: ["F1", "F2", "b1", "b2"] },
    { t: "concepte", lista: ["mecanism simplu", "pârghia", "punctul de sprijin", "forța activă", "forța rezistentă", "brațul forței", "echilibru de rotație", "câștig în forță", "regula de aur a mecanicii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este brațul forței?",
      opt: ["lungimea pârghiei", "distanța de la punctul de aplicație al forței la capătul pârghiei", "distanța cea mai mică de la punctul de sprijin la suportul forței", "lungimea săgeții care reprezintă forța"], c: 2,
      ex: "Brațul forței este lungimea perpendicularei coborâte din punctul de sprijin pe suportul forței." },
    { id: "q2", tip: "comp", text: "Unitatea brațului forței în SI este ___ (scrie unitatea prescurtat).", c: ["m", "metru", "metrul"], ex: "Brațul este o distanță, deci se măsoară în metri." },
    { id: "q3", tip: "af", text: "Forța mai mică, care echilibrează pârghia, acționează pe brațul mai mare.", c: true, ex: "Adevărat. Din F<sub>1</sub> · b<sub>1</sub> = F<sub>2</sub> · b<sub>2</sub>, forța mai mică are brațul mai mare." },
    { id: "q4", tip: "af", text: "Cu o pârghie se poate câștiga în lucru mecanic.", c: false, ex: "Fals. Pârghia dă câștig în forță, dar se pierde în distanță tot de atâtea ori, deci lucrul rămâne același." },
    { id: "q5", tip: "pot", text: "Potrivește fiecare obiect cu tipul de pârghie.",
      st: ["foarfecele", "roaba", "penseta", "balanța cu brațe egale"], dr: ["ordinul întâi", "ordinul al doilea", "ordinul al treilea"], c: [0, 1, 2, 0] },
    { id: "q6", tip: "mult", text: "Bifează obiectele care funcționează ca pârghii.",
      opt: ["cleștele", "ranga", "cuiul", "deschizătorul de sticle", "rigla așezată pe masă"], c: [0, 1, 3],
      ex: "Cleștele, ranga și deschizătorul de sticle se rotesc în jurul unui punct de sprijin. Cuiul și rigla așezată pe masă nu au axă de rotație." },
    { id: "q7", tip: "comp", text: "Brațele unei pârghii în echilibru sunt 5&nbsp;cm și 40&nbsp;cm. Pe brațul mare acționează 15&nbsp;N. Forța de pe brațul mic este ___ N.", num: true, c: [120], ex: "F<sub>2</sub> = 15&nbsp;N × 40&nbsp;cm : 5&nbsp;cm = 120&nbsp;N." },
    { id: "q8", tip: "unic", text: "De ce deschidem foarfecele cât mai larg când tăiem o tablă?",
      opt: ["ca tabla să ajungă cât mai aproape de axa foarfecelor, unde brațul forței rezistente este mic", "ca să tăiem mai repede", "ca brațul forței active să fie mai mic", "ca să câștigăm în lucru mecanic"], c: 0,
      ex: "Tabla ajunge aproape de axă, deci brațul forței rezistente se micșorează, iar câștigul în forță crește." },
    { id: "q9", tip: "unic", text: "O pârghie dă câștig în forță de 5 ori. Capătul brațului lung coboară cu 50&nbsp;cm. Cu cât urcă celălalt capăt?",
      opt: ["5&nbsp;cm", "10&nbsp;cm", "50&nbsp;cm", "250&nbsp;cm"], c: 1,
      ex: "De câte ori se câștigă în forță, de atâtea ori se pierde în distanță: 50&nbsp;cm : 5 = 10&nbsp;cm." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Brațele unei pârghii aflate în echilibru sunt 10&nbsp;cm și 60&nbsp;cm. Forța mai mică ce acționează asupra pârghiei este 2&nbsp;N. Determină forța mai mare.",
      cer: [{ l: F2, u: "N", v: 12 }],
      indiciu: "Forța mai mică acționează pe brațul mai mare.",
      rez: { seDa: [`${b1} = 60&nbsp;cm`, `${b2} = 10&nbsp;cm`, `${F1} = 2&nbsp;N`], si: [`${b1} = 0,6&nbsp;m`, `${b2} = 0,1&nbsp;m`], pasi: [`${F1} · ${b1} = ${F2} · ${b2}, deci ${F2} = ${fr(`${F1} · ${b1}`, b2)}`, `${F2} = ${fr("2&nbsp;N × 0,6&nbsp;m", "0,1&nbsp;m")} = 12&nbsp;N`], r: `${F2} = 12&nbsp;N` } },
    { id: "p2", nivel: 1, text: "O rangă dă câștig în forță de 15 ori. Omul apasă pe ea cu o forță de 400&nbsp;N. Ce forță învinge ranga și ce masă are corpul care poate fi ridicat cu ea? (g = 10&nbsp;N/kg)",
      cer: [{ l: F2, u: "N", v: 6000 }, { l: m, u: "kg", v: 600 }],
      indiciu: "Forța rezistentă este de 15 ori mai mare decât forța activă și este egală cu greutatea corpului.",
      rez: { seDa: [`${fr(F2, F1)} = 15`, `${F1} = 400&nbsp;N`, g10], si: ["datele sunt în SI"], pasi: [`${F2} = 15 · ${F1} = 15 × 400&nbsp;N = 6000&nbsp;N`, `${F2} = ${G} = ${m} · ${g}, deci ${m} = ${fr(F2, g)} = ${fr("6000&nbsp;N", "10&nbsp;N/kg")} = 600&nbsp;kg`], r: `${F2} = 6000&nbsp;N; ${m} = 600&nbsp;kg` } },
    { id: "p3", nivel: 2, text: "La capetele unei pârghii orizontale de ordinul întâi acționează forțe de 30&nbsp;N și 120&nbsp;N. Brațul forței mai mari este 4&nbsp;cm. Determină brațul forței mai mici și lungimea pârghiei, dacă ea este în echilibru.",
      cer: [{ l: b1, u: "m", v: 0.16 }, { l: "l", u: "m", v: 0.2 }],
      indiciu: "La pârghia de ordinul întâi punctul de sprijin este între forțe, deci lungimea ei este suma brațelor.",
      rez: { seDa: [`${F1} = 30&nbsp;N`, `${F2} = 120&nbsp;N`, `${b2} = 4&nbsp;cm`], si: [`${b2} = 0,04&nbsp;m`], pasi: [`${b1} = ${fr(`${F2} · ${b2}`, F1)} = ${fr("120&nbsp;N × 0,04&nbsp;m", "30&nbsp;N")} = 0,16&nbsp;m`, `l = ${b1} + ${b2} = 0,16&nbsp;m + 0,04&nbsp;m = 0,2&nbsp;m`], r: `${b1} = 16&nbsp;cm; l = 20&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "La capetele unei pârghii cu lungimea de 1&nbsp;m acționează forțe de 5&nbsp;N și 20&nbsp;N, iar pârghia este în echilibru. La ce distanță de punctul de aplicație al forței mai mari se află punctul de sprijin?",
      cer: [{ l: b2, u: "m", v: 0.2 }],
      indiciu: "Notează brațul forței mari cu x. Brațul forței mici este 1&nbsp;m − x.",
      rez: { seDa: [`${F1} = 5&nbsp;N`, `${F2} = 20&nbsp;N`, "l = 1&nbsp;m"], si: ["datele sunt în SI"], pasi: [`${b2} = x, ${b1} = l − x`, `${F1} · (l − x) = ${F2} · x: 5 · (1 − x) = 20 · x, deci 5 = 25 · x`, `x = ${fr("5", "25")}&nbsp;m = 0,2&nbsp;m`], r: `${b2} = 0,2&nbsp;m = 20&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "O bară de scos cuie este o pârghie cu brațele de 4&nbsp;cm și 36&nbsp;cm. Asupra brațului lung se acționează cu 30&nbsp;N. Determină forța care reține cuiul în scândură. Cu cât se deplasează mâna, dacă cuiul iese din scândură cu 5&nbsp;mm?",
      cer: [{ l: F2, u: "N", v: 270 }, { l: d1, u: "m", v: 0.045 }],
      indiciu: "De câte ori se câștigă în forță, de atâtea ori se pierde în distanță.",
      rez: { seDa: [`${b1} = 36&nbsp;cm`, `${b2} = 4&nbsp;cm`, `${F1} = 30&nbsp;N`, `${d2} = 5&nbsp;mm`], si: [`${b1} = 0,36&nbsp;m`, `${b2} = 0,04&nbsp;m`, `${d2} = 0,005&nbsp;m`],
        pasi: [`${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("30&nbsp;N × 0,36&nbsp;m", "0,04&nbsp;m")} = 270&nbsp;N`, `Câștigul în forță este ${fr("270&nbsp;N", "30&nbsp;N")} = 9, deci ${d1} = 9 · ${d2} = 9 × 0,005&nbsp;m = 0,045&nbsp;m`], r: `${F2} = 270&nbsp;N; ${d1} = 4,5&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "De capetele unei bare ușoare cu lungimea de 1,2&nbsp;m sunt suspendate corpuri cu masele de 2&nbsp;kg și 4&nbsp;kg. La ce distanță de corpul mai ușor trebuie așezat punctul de sprijin, pentru ca bara să fie în echilibru? Cu ce forță acționează suportul asupra barei? (g = 10&nbsp;N/kg)",
      cer: [{ l: b1, u: "m", v: 0.8 }, { l: N, u: "N", v: 60 }],
      indiciu: "Greutățile acționează în jos, deci suportul trebuie să țină bara cu o forță egală cu suma lor.",
      rez: { seDa: [`${m1} = 2&nbsp;kg`, `${m2} = 4&nbsp;kg`, "l = 1,2&nbsp;m", g10], si: ["datele sunt în SI"],
        pasi: [`${G1} = ${m1} · ${g} = 20&nbsp;N; ${G2} = ${m2} · ${g} = 40&nbsp;N`, `${b1} = x, ${b2} = l − x: 20 · x = 40 · (1,2 − x), deci 60 · x = 48 și x = 0,8&nbsp;m`, `Bara stă în repaus, deci forța suportului echilibrează ambele greutăți: ${N} = ${G1} + ${G2} = 20&nbsp;N + 40&nbsp;N = 60&nbsp;N`], r: `${b1} = 0,8&nbsp;m; ${N} = 60&nbsp;N` } }
  ]
};

/* ===================== 5.2 ===================== */
T["5-2"] = {
  intro: "Steagul urcă pe catarg când tragi frânghia în jos, iar macaraua ridică blocuri de beton cu ajutorul unor roți prin care trec cabluri. Aceste roți sunt scripeți. Afli prin ce se deosebesc scripetele fix și scripetele mobil și ce câștig dă fiecare.",
  invata: [
    { t: "p", h: "Scripetele este o roată cu un șanț pe margine, care se poate roti în jurul unui ax ce trece prin centrul ei. Prin șanț trece un fir sau un cablu. De ax este prinsă o furcă cu cârlig." },
    { t: "fig", id: "foto-carlig", foto: "img/t52-carlig.webp", alt: "Blocul de scripeți al unei macarale: roțile, axa, furca și cârligul.", cap: "Blocul de scripeți al unei macarale: roțile, axa, furca și cârligul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 63, y: 17, t: "Roțile cu canal", d: "Fiecare cablu trece prin canalul de pe marginea unei roți, ca să nu alunece.", k: ["r"] },
        { x: 83, y: 31, t: "Axa", d: "Trece prin centrul roților. În jurul ei se rotesc toate roțile.", k: ["a"] },
        { x: 77, y: 54, t: "Furca", d: "Plăcile groase de oțel țin axa și o leagă de cârlig.", k: ["f"] },
        { x: 80, y: 83, t: "Cârligul", d: "De el se agață corpul care trebuie ridicat. Întregul bloc urcă împreună cu corpul, deci este un scripete mobil.", k: ["c"] }
      ] },
    { t: "def", titlu: "Scripetele", h: "<p><b>Scripetele</b> este un mecanism simplu alcătuit dintr-o roată cu canal pe margine, care se rotește în jurul axei ce trece prin centrul ei.</p><p>Scripetele a cărui axă stă pe loc se numește <b>scripete fix</b>. Scripetele a cărui axă se mișcă împreună cu corpul se numește <b>scripete mobil</b>.</p>" },
    { t: "fig", id: "scripeti", foto: "img/t52-suport.webp", h: 756, cap: "Scripetele fix și scripetele mobil în echilibru. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41, y: 26, t: "Axa scripetelui fix", d: "Scripetele fix este prins de suport, iar axa lui stă pe loc. Roata doar se rotește.", k: ["fix"] },
        { x: 18.5, y: 74, t: "Forța rezistentă", d: "Corpul atârnă de fir. Forța rezistentă F<sub>2</sub> este egală cu greutatea corpului.", k: ["f2a"] },
        { x: 46, y: 67, t: "Forța activă la scripetele fix", d: "Tragem firul în jos cu forța F<sub>1</sub>, egală cu F<sub>2</sub>. Scripetele fix nu dă câștig în forță, dar schimbă direcția și sensul forței.", k: ["f1a"] },
        { x: 51.5, y: 21, t: "Capătul fixat al firului", d: "La scripetele mobil un capăt al firului este legat de suport, în punctul C.", k: ["c"] },
        { x: 75, y: 52, t: "Scripetele mobil", d: "Corpul atârnă de axa scripetelui. Când tragem de fir, scripetele urcă împreună cu corpul. Corpul este ținut de două ramuri ale firului.", k: ["mobil"] },
        { x: 78, y: 26, t: "Forța activă la scripetele mobil", d: "Fiecare ramură a firului ține jumătate din greutate, deci forța activă F<sub>1</sub> este de două ori mai mică decât F<sub>2</sub>.", k: ["f1b"] }
      ] },
    { t: "def", titlu: "Ce face fiecare scripete", h: `<p><b>Scripetele fix</b> nu dă câștig în forță. La echilibru ${F1} = ${F2}. El se folosește pentru a schimba direcția și sensul forței active: tragi în jos, iar corpul urcă.</p><p><b>Scripetele mobil</b> dă câștig în forță de două ori. La echilibru forța activă este de două ori mai mică decât forța rezistentă.</p>` },
    { t: "fig", id: "foto-steag", foto: "img/t52-steag.webp", alt: "Steagul se ridică cu un scripete fix: elevul trage în jos, iar steagul urcă.", cap: "Steagul se ridică cu un scripete fix: elevul trage în jos, iar steagul urcă. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 44.5, y: 6, t: "Scripetele fix", d: "Este prins în vârful catargului. Axa lui stă pe loc, iar roata se rotește.", k: ["s"] },
        { x: 38, y: 77, t: "Forța activă", d: "Elevul trage funia în jos cu forța F<sub>1</sub>. Este mai comod decât să tragă în sus.", k: ["a"] },
        { x: 69, y: 36, t: "Forța rezistentă", d: "Este greutatea steagului. Dacă neglijăm frecarea și greutatea funiei, F<sub>1</sub> = F<sub>2</sub>: nu se câștigă în forță, se schimbă doar sensul ei.", k: ["b"] }
      ] },
    { t: "fbox", titlu: "scripetelui mobil", f: `${F1} = ${fr(F2, "2")}`, q: ["F1", "F2"],
      forme: { F2: `${F2} = 2 · ${F1}` }, nota: "Relația este valabilă când ramurile firului sunt verticale, iar greutatea scripetelui și frecarea se neglijează." },
    { t: "stop", q: "Un corp cu greutatea de 80&nbsp;N este ridicat uniform cu un scripete mobil. Ce forță se aplică la capătul firului?",
      opt: ["20&nbsp;N", "40&nbsp;N", "80&nbsp;N", "160&nbsp;N"], c: 1,
      ex: "Scripetele mobil dă câștig în forță de două ori: F<sub>1</sub> = 80&nbsp;N : 2 = 40&nbsp;N.",
      indiciu: "Corpul este ținut de două ramuri ale firului." },
    { t: "p", h: "Și pentru scripete se verifică regula de aur a mecanicii. Urmărește distanța parcursă de mână și de corp." },
    { t: "fig", id: "scripeteMobil", cap: "Scripetele mobil: corpul urcă cu h, iar mâna urcă cu 2h. Folosește săgețile.", pasi: [
        { t: "Corpul atârnă de scripetele mobil. Mâna ține capătul liber al firului.", on: ["start"], ascunde: ["final", "h", "dh"] },
        { t: "Tragem uniform de fir. Corpul și scripetele urcă la înălțimea <b>h</b>.", on: ["final", "h"], ascunde: ["start", "dh"] },
        { t: "Fiecare ramură a firului s-a scurtat cu h, deci mâna a urcat cu <b>2h</b>. S-a câștigat în forță de două ori, dar s-a pierdut în distanță tot de două ori: F<sub>1</sub> · 2h = F<sub>2</sub> · h.", on: ["final", "h", "dh"], ascunde: ["start"] }
      ] },
    { t: "def", titlu: "Regula de aur pentru scripete", h: `<p>La scripetele mobil capătul firului parcurge o distanță de două ori mai mare decât corpul: ${d1} = 2${h}.</p><p>Lucrul forței active ${F1} · ${d1} = ${fr(F2, "2")} · 2${h} = ${F2} · ${h} este egal cu lucrul forței rezistente. Scripetele nu dă câștig în lucru mecanic.</p>` },
    { t: "sim", nume: "scripete" },
    { t: "p", h: `Dacă greutatea scripetelui mobil ${Ps} nu este mică, firul trebuie să țină și scripetele. Atunci forța rezistentă este suma greutăților corpului și scripetelui: ${F2} = ${G} + ${Ps}, iar ${F1} = ${fr(`${G} + ${Ps}`, "2")}.` },
    { t: "exemplu", enunt: "Cu un scripete mobil cu greutatea de 20&nbsp;N se ridică uniform un corp. La capătul liber al firului se aplică o forță de 160&nbsp;N. Determină masa corpului. Frecarea se neglijează. (g = 10&nbsp;N/kg)",
      seDa: [`${Ps} = 20&nbsp;N`, `${F1} = 160&nbsp;N`, g10], si: ["datele sunt în SI"],
      pasi: [`${F1} = ${fr(`${G} + ${Ps}`, "2")}, deci ${G} = 2 · ${F1} − ${Ps} = 2 × 160&nbsp;N − 20&nbsp;N = 300&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("300&nbsp;N", "10&nbsp;N/kg")} = 30&nbsp;kg`],
      r: `${m} = 30&nbsp;kg` },
    { t: "ext", titlu: "Pentru curioși", h: "La macarale și în sălile de forță se folosesc sisteme de mai mulți scripeți, numite <b>palane</b>. Un palan cu doi scripeți mobili ține corpul pe patru ramuri de fir și dă câștig în forță de patru ori. În schimb, capătul firului trebuie tras pe o distanță de patru ori mai mare decât urcă corpul." },
    { t: "fig", id: "foto-palan", foto: "img/t52-palan.webp", alt: "Un palan cu doi scripeți ficși și doi scripeți mobili ridică un motor.", cap: "Un palan cu doi scripeți ficși și doi scripeți mobili ridică un motor. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41, y: 31, t: "Patru ramuri de funie", d: "Greutatea se împarte la cele patru ramuri care țin scripeții mobili.", k: ["r"] },
        { x: 41, y: 44, t: "Scripeții mobili", d: "Urcă împreună cu motorul. Când motorul urcă cu h, fiecare ramură se scurtează cu h.", k: ["m"] },
        { x: 65, y: 34, t: "Forța activă", d: "Se trage de capătul liber al funiei cu F<sub>1</sub> = F<sub>2</sub> : 4, dacă neglijăm frecarea și greutatea scripeților. Capătul parcurge distanța 4h.", k: ["a"] },
        { x: 63, y: 86, t: "Forța rezistentă", d: "Este greutatea motorului, F<sub>2</sub>.", k: ["b"] }
      ] },
    { t: "exp", titlu: "Experimentează acasă", h: "Leagă un capăt al unei ațe de clanța ușii, trece ața pe sub un mosor gol (sau pe sub creionul unei bobine) de care ai atârnat o pungă cu câteva bomboane, apoi trage în sus de capătul liber cu un elastic. Compară cât se întinde elasticul atunci când ții punga direct și atunci când o ridici cu mosorul. Măsoară cât urcă punga și cât urcă mâna." },
    { t: "ret", titlu: "Reține", h: `<p>Scripetele fix nu dă câștig în forță (${F1} = ${F2}), dar schimbă direcția și sensul forței.</p><p>Scripetele mobil dă câștig în forță de două ori (${F1} = ${fr(F2, "2")}), dar mâna parcurge o distanță de două ori mai mare.</p><p>Scripeții nu dau câștig în lucru mecanic.</p>` },
    { t: "marimi", lista: ["F1", "F2", "h", "d"] },
    { t: "concepte", lista: ["scripete", "scripete fix", "scripete mobil", "câștig în forță", "regula de aur a mecanicii", "palan"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Pentru ce se folosește scripetele fix?",
      opt: ["pentru a câștiga în forță de două ori", "pentru a schimba direcția și sensul forței", "pentru a câștiga în lucru mecanic", "pentru a micșora distanța parcursă de mână"], c: 1,
      ex: "Scripetele fix nu dă câștig în forță. El permite să tragi în jos sau lateral, iar corpul urcă." },
    { id: "q2", tip: "comp", text: "Scripetele mobil dă câștig în forță de ___ ori.", num: true, c: [2], ex: "F<sub>1</sub> = F<sub>2</sub> : 2." },
    { id: "q3", tip: "af", text: "La scripetele fix axa roții se mișcă împreună cu corpul.", c: false, ex: "Fals. Axa scripetelui fix stă pe loc. Axa se mișcă la scripetele mobil." },
    { id: "q4", tip: "af", text: "Cu scripetele mobil mâna parcurge o distanță de două ori mai mare decât corpul.", c: true, ex: "Adevărat. Se câștigă în forță de două ori, dar se pierde în distanță tot de două ori." },
    { id: "q5", tip: "comp", text: "Un corp de 30&nbsp;kg este ridicat uniform cu un scripete mobil. Forța aplicată este ___ N. (g = 10&nbsp;N/kg)", num: true, c: [150], ex: "G = 300&nbsp;N, F<sub>1</sub> = 300&nbsp;N : 2 = 150&nbsp;N." },
    { id: "q6", tip: "pot", text: "Potrivește fiecare scripete cu proprietatea lui.",
      st: ["scripetele fix", "scripetele mobil", "palanul cu doi scripeți mobili"], dr: ["F<sub>1</sub> = F<sub>2</sub>", "F<sub>1</sub> = F<sub>2</sub> : 2", "F<sub>1</sub> = F<sub>2</sub> : 4"], c: [0, 1, 2] },
    { id: "q7", tip: "mult", text: "Bifează afirmațiile adevărate despre scripetele mobil.",
      opt: ["corpul este ținut de două ramuri ale firului", "dă câștig în forță de două ori", "dă câștig în lucru mecanic de două ori", "axa lui urcă împreună cu corpul"], c: [0, 1, 3],
      ex: "Niciun mecanism simplu nu dă câștig în lucru mecanic." },
    { id: "q8", tip: "unic", text: "Capătul firului unui scripete mobil a urcat cu 3&nbsp;m. Cu cât a urcat corpul?",
      opt: ["1,5&nbsp;m", "3&nbsp;m", "6&nbsp;m", "0,75&nbsp;m"], c: 0, ex: "Corpul urcă de două ori mai puțin decât capătul firului: 3&nbsp;m : 2 = 1,5&nbsp;m." },
    { id: "q9", tip: "unic", text: "Ce mecanism are la steag catargul, unde tragi frânghia în jos ca steagul să urce?",
      opt: ["un scripete fix", "un scripete mobil", "un plan înclinat", "o pârghie de ordinul al doilea"], c: 0,
      ex: "Roata din vârful catargului stă pe loc și schimbă sensul forței: tragi în jos, steagul urcă." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un corp cu masa de 25&nbsp;kg este ridicat uniform cu un scripete fix. Ce forță se aplică la capătul firului? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 250 }],
      indiciu: "Scripetele fix nu dă câștig în forță.",
      rez: { seDa: [`${m} = 25&nbsp;kg`, g10], si: ["datele sunt în SI"], pasi: [`${F2} = ${G} = ${m} · ${g} = 25&nbsp;kg × 10&nbsp;N/kg = 250&nbsp;N`, `La scripetele fix ${F1} = ${F2} = 250&nbsp;N`], r: `${F1} = 250&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Un sac cu masa de 36&nbsp;kg este ridicat uniform cu un scripete mobil. Ce forță se aplică la capătul firului? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 180 }],
      indiciu: "Scripetele mobil dă câștig în forță de două ori.",
      rez: { seDa: [`${m} = 36&nbsp;kg`, g10], si: ["datele sunt în SI"], pasi: [`${F2} = ${G} = ${m} · ${g} = 36&nbsp;kg × 10&nbsp;N/kg = 360&nbsp;N`, `${F1} = ${fr(F2, "2")} = ${fr("360&nbsp;N", "2")} = 180&nbsp;N`], r: `${F1} = 180&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Cu un scripete mobil se ridică uniform un corp cu masa de 20&nbsp;kg, iar capătul firului urcă cu 4&nbsp;m. La ce înălțime urcă corpul? Ce forță se aplică și ce lucru efectuează ea? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 2 }, { l: F1, u: "N", v: 100 }, { l: L, u: "J", v: 400 }],
      indiciu: "Corpul urcă de două ori mai puțin decât capătul firului.",
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${d} = 4&nbsp;m`, g10], si: ["datele sunt în SI"],
        pasi: [`${h} = ${fr(d, "2")} = ${fr("4&nbsp;m", "2")} = 2&nbsp;m`, `${F1} = ${fr(`${m} · ${g}`, "2")} = ${fr("200&nbsp;N", "2")} = 100&nbsp;N`, `${L} = ${F1} · ${d} = 100&nbsp;N × 4&nbsp;m = 400&nbsp;J (la fel ca ${G} · ${h} = 200&nbsp;N × 2&nbsp;m)`], r: `${h} = 2&nbsp;m; ${F1} = 100&nbsp;N; ${L} = 400&nbsp;J` } },
    { id: "p4", nivel: 2, text: "Un scripete mobil are greutatea de 15&nbsp;N. La capătul liber al firului se aplică o forță de 220&nbsp;N. Ce masă are corpul ridicat uniform? Frecarea se neglijează. (g = 10&nbsp;N/kg)",
      cer: [{ l: m, u: "kg", v: 42.5 }],
      indiciu: "Firul ține și corpul, și scripetele: 2 · F<sub>1</sub> = G + P<sub>s</sub>.",
      rez: { seDa: [`${Ps} = 15&nbsp;N`, `${F1} = 220&nbsp;N`, g10], si: ["datele sunt în SI"], pasi: [`2 · ${F1} = ${G} + ${Ps}, deci ${G} = 2 × 220&nbsp;N − 15&nbsp;N = 425&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("425&nbsp;N", "10&nbsp;N/kg")} = 42,5&nbsp;kg`], r: `${m} = 42,5&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "O ladă cu cărămizi este ridicată uniform cu un scripete mobil la înălțimea de 15&nbsp;m în 1&nbsp;min. Forța aplicată la capătul firului este 300&nbsp;N. Determină lucrul mecanic efectuat și puterea dezvoltată.",
      cer: [{ l: L, u: "J", v: 9000 }, { l: Pu, u: "W", v: 150 }],
      indiciu: "Capătul firului parcurge o distanță de două ori mai mare decât lada.",
      rez: { seDa: [`${h} = 15&nbsp;m`, `${t} = 1&nbsp;min`, `${F1} = 300&nbsp;N`], si: [`${t} = 60&nbsp;s`], pasi: [`${d} = 2 · ${h} = 30&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 30&nbsp;m = 9000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("9000&nbsp;J", "60&nbsp;s")} = 150&nbsp;W`], r: `${L} = 9&nbsp;kJ; ${Pu} = 150&nbsp;W` } },
    { id: "p6", nivel: 3, text: "Un corp cu masa de 60&nbsp;kg este ridicat cu un sistem format dintr-un scripete mobil și un scripete fix, astfel încât muncitorul trage firul în jos. Capătul firului coboară cu 3&nbsp;m. Ce forță aplică muncitorul, la ce înălțime urcă corpul și ce lucru mecanic efectuează muncitorul? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 300 }, { l: h, u: "m", v: 1.5 }, { l: L, u: "J", v: 900 }],
      indiciu: "Scripetele fix doar schimbă sensul forței. Câștigul în forță îl dă scripetele mobil.",
      rez: { seDa: [`${m} = 60&nbsp;kg`, `${d} = 3&nbsp;m`, g10], si: ["datele sunt în SI"],
        pasi: [`${G} = ${m} · ${g} = 600&nbsp;N; scripetele mobil: ${F1} = ${fr(G, "2")} = 300&nbsp;N; scripetele fix nu schimbă valoarea forței`, `${h} = ${fr(d, "2")} = ${fr("3&nbsp;m", "2")} = 1,5&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 3&nbsp;m = 900&nbsp;J`], r: `${F1} = 300&nbsp;N; ${h} = 1,5&nbsp;m; ${L} = 900&nbsp;J` } }
  ]
};

/* ===================== 5.3 ===================== */
T["5-3"] = {
  intro: "Butoaiele se urcă în camion pe o scândură așezată oblic, iar drumurile de munte urcă în serpentine. De ce nu urcăm drept în sus? Afli ce este planul înclinat, de câte ori dă câștig în forță și cum se aplică aici regula de aur a mecanicii.",
  invata: [
    { t: "def", titlu: "Planul înclinat", h: `<p>Planul care formează un unghi ascuțit cu planul orizontal se numește <b>plan înclinat</b>.</p><p>Planul înclinat are lungimea ${lp} (de-a lungul suprafeței) și înălțimea ${h} (pe verticală).</p>` },
    { t: "fig", id: "plan", foto: "img/t53-masa.webp", h: 756, cap: "Forțele care acționează asupra unui corp tras uniform pe un plan înclinat neted. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 54.2, y: 74, t: "Forța de greutate", d: "Forța de greutate G este aplicată în centrul corpului și este orientată vertical în jos, nu perpendicular pe plan.", k: ["G"] },
        { x: 37, y: 44, t: "Forța de reacțiune normală", d: "Planul acționează asupra corpului cu forța N, perpendiculară pe suprafața planului. Ea este aplicată pe suprafața de contact.", k: ["N"] },
        { x: 62.2, y: 25.5, t: "Forța activă", d: "Forța F trage corpul de-a lungul planului, paralel cu el. Pe un plan neted ea este mai mică decât greutatea: F = G · h : l.", k: ["F"] },
        { x: 92.5, y: 54, t: "Înălțimea planului", d: "Înălțimea h este distanța pe verticală dintre baza planului și vârful lui.", k: ["h"] },
        { x: 59, y: 13.5, t: "Lungimea planului", d: "Lungimea l este distanța de-a lungul planului, de la bază până în vârf. Ea este mai mare decât înălțimea.", k: ["l"] }
      ] },
    { t: "p", h: `Un corp cu greutatea ${G} poate fi ridicat uniform la înălțimea ${h} pe verticală, cu o forță egală cu greutatea lui. Lucrul efectuat este ${L} = ${G} · ${h}. Același corp poate fi urcat pe un plan înclinat neted, cu o forță ${F} orientată de-a lungul planului. Atunci lucrul este ${L} = ${F} · ${lp}. Corpul ajunge la aceeași înălțime, deci lucrul este același: ${F} · ${lp} = ${G} · ${h}.` },
    { t: "fbox", titlu: "forței active pe planul înclinat", f: `${F} = ${G} · ${fr(h, lp)}`, q: ["F", "G", "h", "lp"],
      forme: { G: `${G} = ${fr(`${F} · ${lp}`, h)}`, h: `${h} = ${fr(`${F} · ${lp}`, G)}`, lp: `${lp} = ${fr(`${G} · ${h}`, F)}` },
      nota: "Relația este valabilă când corpul este tras uniform, paralel cu planul, iar frecarea se neglijează." },
    { t: "def", titlu: "Câștigul în forță", h: `<p>Înălțimea planului este mai mică decât lungimea lui, deci forța activă este mai mică decât greutatea. Planul înclinat dă câștig în forță de atâtea ori de câte ori lungimea lui este mai mare decât înălțimea.</p>` },
    { t: "fbox", titlu: "câștigului în forță pe planul înclinat", f: `${cf} = ${fr(G, F)} = ${fr(lp, h)}`, q: ["cf", "G", "F", "lp", "h"],
      forme: { G: `${G} = ${cf} · ${F}`, F: `${F} = ${fr(G, cf)}` },
      nota: "Cu cât planul este mai lung la aceeași înălțime, cu atât forța necesară este mai mică." },
    { t: "stop", q: "Un plan înclinat are înălțimea de 1,2&nbsp;m și lungimea de 4,8&nbsp;m. De câte ori dă el câștig în forță, dacă frecarea se neglijează?",
      opt: ["de 2 ori", "de 4 ori", "de 6 ori", "nu dă câștig"], c: 1,
      ex: "x = l : h = 4,8&nbsp;m : 1,2&nbsp;m = 4.",
      indiciu: "Împarte lungimea planului la înălțimea lui." },
    { t: "sim", nume: "plan" },
    { t: "p", h: "Câștigul în forță se plătește cu distanța: ca să urce corpul cu h, trebuie să-l tragi pe distanța l, mai mare. Regula de aur a mecanicii este valabilă și pentru planul înclinat. De aceea scările se fac oblice, drumurile de munte urcă în serpentine, iar rampele pentru cărucioare sunt lungi." },
    { t: "fig", id: "foto-serpentine", foto: "img/t53-serpentine.webp", alt: "Drumul în serpentine este un plan înclinat foarte lung.", cap: "Drumul în serpentine este un plan înclinat foarte lung. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 73, y: 60, t: "Drumul lung", d: "Serpentinele măresc lungimea drumului l, dar înălțimea h la care urcă mașina rămâne aceeași.", k: ["l"] },
        { x: 25, y: 44, t: "Drept în sus", d: "Un drum drept pe versant ar fi mult mai scurt, dar foarte abrupt: mașina ar avea nevoie de o forță de tracțiune mult mai mare.", k: ["h"] },
        { x: 60, y: 54, t: "Mașina", d: "Pe drumul mai puțin abrupt motorul trage cu o forță mai mică, dar pe o distanță mai mare. Se câștigă în forță, se pierde în distanță.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-rampa", foto: "img/t53-rampa.webp", alt: "Rampa și treptele urcă la aceeași înălțime.", cap: "Rampa și treptele urcă la aceeași înălțime. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 33, y: 88, t: "Lungimea rampei", d: "Cu cât rampa este mai lungă, cu atât panta este mai mică și forța necesară pentru urcare este mai mică.", k: ["l"] },
        { x: 60, y: 55, t: "Înălțimea", d: "Este aceeași pentru rampă și pentru trepte, deci și lucrul mecanic împotriva greutății este același.", k: ["h"] },
        { x: 88, y: 51, t: "Treptele", d: "Drumul este mai scurt, dar nu poate fi urcat cu scaunul cu rotile. De aceea clădirile trebuie să aibă și rampă.", k: ["t"] }
      ] },
    { t: "exemplu", enunt: "Un butoi cu masa de 120&nbsp;kg este rostogolit uniform în camion pe o scândură lungă de 3&nbsp;m. Platforma camionului se află la înălțimea de 1&nbsp;m. Ce forță se aplică butoiului de-a lungul scândurii și ce lucru mecanic se efectuează? Frecarea se neglijează. (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 120&nbsp;kg`, `${lp} = 3&nbsp;m`, `${h} = 1&nbsp;m`, g10], si: ["datele sunt în SI"],
      pasi: [`${G} = ${m} · ${g} = 120&nbsp;kg × 10&nbsp;N/kg = 1200&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 1200&nbsp;N × ${fr("1&nbsp;m", "3&nbsp;m")} = 400&nbsp;N`, `${L} = ${F} · ${lp} = 400&nbsp;N × 3&nbsp;m = 1200&nbsp;J (la fel ca ${G} · ${h})`],
      r: `${F} = 400&nbsp;N; ${L} = 1200&nbsp;J` },
    { t: "fig", id: "foto-butoi", foto: "img/t53-butoi.webp", alt: "Butoiul din problemă, urcat în camion pe scândură.", cap: "Butoiul din problemă, urcat în camion pe scândură. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37, y: 14, t: "Forța activă", d: "Este orientată de-a lungul scândurii: F = G · h : l = 400 N. Este de 3 ori mai mică decât greutatea.", k: ["f"] },
        { x: 54.5, y: 65.5, t: "Greutatea", d: "G = m · g = 1200 N, vertical în jos. Cu atât ar trebui tras butoiul dacă ar fi ridicat drept în sus.", k: ["g"] },
        { x: 33.5, y: 91.5, t: "Lungimea planului", d: "l = 3 m. Butoiul este așezat de-a curmezișul scândurii, ca să se rostogolească: astfel frecarea este mult mai mică decât dacă ar fi împins în lungul ei.", k: ["l"] },
        { x: 91, y: 86, t: "Înălțimea planului", d: "h = 1 m, de la sol până la platforma camionului. Câștigul în forță este l : h = 3.", k: ["h"] }
      ] },
    { t: "p", h: `În realitate corpul se freacă de plan. Atunci forța activă învinge și forța de frecare: ${F} = ${G} · ${fr(h, lp)} + ${Ff}. Lucrul forței active este mai mare decât lucrul necesar pentru ridicarea corpului.` },
    { t: "ext", titlu: "Extindere: randamentul mecanismelor simple", h: `<p>Lucrul efectuat pentru ridicarea corpului, ${Lu} = ${m} · ${g} · ${h}, se numește <b>lucru util</b>. Lucrul efectuat de forța activă, ${Lc} = ${F} · ${lp}, se numește <b>lucru total</b> (consumat).</p><p>Raportul dintre lucrul util și lucrul total se numește <b>randament</b> și se notează cu litera grecească η (eta): η = ${fr(Lu, Lc)} · 100&nbsp;%.</p><p>Din cauza frecării randamentul oricărui mecanism este mai mic de 100&nbsp;%. Un plan înclinat mai neted are un randament mai mare.</p>` },
    { t: "fbox", titlu: "randamentului", f: `${eta} = ${fr(Lu, Lc)} · 100&nbsp;%`, q: ["eta", "Lu", "Lc"],
      forme: { Lu: `${Lu} = ${eta} · ${Lc}`, Lc: `${Lc} = ${fr(Lu, eta)}` }, nota: "În formulele exprimate, randamentul se scrie ca fracție zecimală (de exemplu, 0,8 în loc de 80&nbsp;%)." },
    { t: "exp", titlu: "Experimentează acasă", h: "Leagă un elastic de o mașinuță de jucărie și ridic-o vertical pe 20&nbsp;cm. Apoi urc-o la aceeași înălțime pe o carte înclinată, sprijinită de un teanc de caiete. Compară cât se întinde elasticul. Fă cartea mai înclinată și repetă. Când este forța mai mică?" },
    { t: "ret", titlu: "Reține", h: `<p>Pe un plan înclinat neted ${F} · ${lp} = ${G} · ${h}, deci ${F} = ${G} · ${fr(h, lp)}.</p><p>Planul înclinat dă câștig în forță de atâtea ori de câte ori lungimea lui este mai mare decât înălțimea: ${fr(G, F)} = ${fr(lp, h)}.</p><p>Câștigul în forță se plătește cu distanța: planul înclinat nu dă câștig în lucru mecanic.</p>` },
    { t: "marimi", lista: ["F", "G", "h", "lp", "cf", "eta"] },
    { t: "concepte", lista: ["plan înclinat", "lungimea planului", "înălțimea planului", "câștig în forță", "regula de aur a mecanicii", "lucru util", "lucru total", "randament"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este planul înclinat?",
      opt: ["un plan vertical", "un plan care formează un unghi ascuțit cu planul orizontal", "o suprafață orizontală netedă", "o scară verticală"], c: 1, ex: "Planul înclinat formează un unghi ascuțit cu orizontala." },
    { id: "q2", tip: "comp", text: "Un plan înclinat are înălțimea de 1,5&nbsp;m și lungimea de 3&nbsp;m. El dă câștig în forță de ___ ori.", num: true, c: [2], ex: "x = l : h = 3&nbsp;m : 1,5&nbsp;m = 2." },
    { id: "q3", tip: "af", text: "Pe un plan înclinat neted, forța care trage corpul uniform este mai mică decât greutatea corpului.", c: true, ex: "Adevărat. F = G · h : l, iar h &lt; l." },
    { id: "q4", tip: "af", text: "Planul înclinat dă câștig în lucru mecanic.", c: false, ex: "Fals. Se câștigă în forță, dar corpul trebuie tras pe o distanță mai mare." },
    { id: "q5", tip: "unic", text: "Cum este orientată forța de greutate a unui corp aflat pe un plan înclinat?",
      opt: ["perpendicular pe plan", "de-a lungul planului, în jos", "vertical în jos", "de-a lungul planului, în sus"], c: 2,
      ex: "Forța de greutate este întotdeauna verticală, spre centrul Pământului. Perpendiculară pe plan este forța de reacțiune normală." },
    { id: "q6", tip: "mult", text: "Bifează exemplele în care se folosește planul înclinat.",
      opt: ["rampa pentru cărucioare", "drumul în serpentine pe munte", "cumpăna fântânii", "scara oblică dintre etaje", "foarfecele"], c: [0, 1, 3],
      ex: "Cumpăna și foarfecele sunt pârghii." },
    { id: "q7", tip: "comp", text: "Un corp cu greutatea de 600&nbsp;N este tras uniform pe un plan neted cu înălțimea de 1&nbsp;m și lungimea de 4&nbsp;m. Forța activă este ___ N.", num: true, c: [150], ex: "F = 600&nbsp;N × 1&nbsp;m : 4&nbsp;m = 150&nbsp;N." },
    { id: "q8", tip: "unic", text: "Două plane au aceeași înălțime. Primul este lung de 2&nbsp;m, al doilea de 5&nbsp;m. Pe care corpul se urcă cu o forță mai mică?",
      opt: ["pe primul", "pe al doilea", "forța este aceeași", "nu se poate stabili"], c: 1, ex: "La aceeași înălțime, planul mai lung dă un câștig mai mare în forță." },
    { id: "q9", tip: "unic", text: "Un mecanism are lucrul util de 800&nbsp;J și lucrul total de 1000&nbsp;J. Care este randamentul lui?",
      opt: ["8&nbsp;%", "80&nbsp;%", "125&nbsp;%", "200&nbsp;%"], c: 1, ex: "η = 800&nbsp;J : 1000&nbsp;J · 100&nbsp;% = 80&nbsp;%." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un plan înclinat are înălțimea de 2&nbsp;m și lungimea de 8&nbsp;m. Ce câștig în forță se obține cu el? Frecarea se neglijează.",
      cer: [{ l: cf, u: "", v: 4 }],
      indiciu: "Câștigul în forță este raportul dintre lungimea și înălțimea planului.",
      rez: { seDa: [`${h} = 2&nbsp;m`, `${lp} = 8&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${cf} = ${fr(lp, h)} = ${fr("8&nbsp;m", "2&nbsp;m")} = 4`], r: `${cf} = 4` } },
    { id: "p2", nivel: 1, text: "Ce lungime trebuie să aibă un plan înclinat neted cu înălțimea de 1&nbsp;m, pentru ca un corp de 90&nbsp;kg să fie urcat uniform cu o forță de 180&nbsp;N? (g = 10&nbsp;N/kg)",
      cer: [{ l: lp, u: "m", v: 5 }],
      indiciu: "Din F · l = G · h exprimă lungimea.",
      rez: { seDa: [`${h} = 1&nbsp;m`, `${m} = 90&nbsp;kg`, `${F} = 180&nbsp;N`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 900&nbsp;N`, `${lp} = ${fr(`${G} · ${h}`, F)} = ${fr("900&nbsp;N × 1&nbsp;m", "180&nbsp;N")} = 5&nbsp;m`], r: `${lp} = 5&nbsp;m` } },
    { id: "p3", nivel: 2, text: "Un corp cu masa de 600&nbsp;g este ridicat uniform pe un plan înclinat neted cu lungimea de 0,8&nbsp;m și înălțimea de 20&nbsp;cm. Ce forță paralelă cu planul se aplică și ce lucru mecanic efectuează ea? (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 1.5 }, { l: L, u: "J", v: 1.2 }],
      indiciu: "Transformă masa și înălțimea în SI, apoi folosește F = G · h : l.",
      rez: { seDa: [`${m} = 600&nbsp;g`, `${lp} = 0,8&nbsp;m`, `${h} = 20&nbsp;cm`, g10], si: [`${m} = 0,6&nbsp;kg`, `${h} = 0,2&nbsp;m`],
        pasi: [`${G} = ${m} · ${g} = 0,6&nbsp;kg × 10&nbsp;N/kg = 6&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 6&nbsp;N × ${fr("0,2&nbsp;m", "0,8&nbsp;m")} = 1,5&nbsp;N`, `${L} = ${F} · ${lp} = 1,5&nbsp;N × 0,8&nbsp;m = 1,2&nbsp;J`], r: `${F} = 1,5&nbsp;N; ${L} = 1,2&nbsp;J` } },
    { id: "p4", nivel: 2, text: "Un muncitor urcă uniform o ladă de 80&nbsp;kg pe un plan înclinat neted cu lungimea de 2,5&nbsp;m și înălțimea de 0,5&nbsp;m. Determină forța aplicată de muncitor și lucrul mecanic efectuat. (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 160 }, { l: L, u: "J", v: 400 }],
      indiciu: "Lucrul forței active este egal cu G · h.",
      rez: { seDa: [`${m} = 80&nbsp;kg`, `${lp} = 2,5&nbsp;m`, `${h} = 0,5&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 800&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 800&nbsp;N × ${fr("0,5&nbsp;m", "2,5&nbsp;m")} = 160&nbsp;N`, `${L} = ${F} · ${lp} = 160&nbsp;N × 2,5&nbsp;m = 400&nbsp;J`], r: `${F} = 160&nbsp;N; ${L} = 400&nbsp;J` } },
    { id: "p5", nivel: 2, text: "Un plan înclinat are lungimea de 5&nbsp;m și înălțimea de 1&nbsp;m, iar altul are lungimea de 6&nbsp;m și înălțimea de 1,5&nbsp;m. Care dintre ele dă un câștig mai mare în forță? Frecarea se neglijează.",
      cer: [{ l: `${cf}<sub>1</sub>`, u: "", v: 5 }, { l: `${cf}<sub>2</sub>`, u: "", v: 4 }],
      indiciu: "Calculează raportul l : h pentru fiecare plan.",
      rez: { seDa: ["l<sub>1</sub> = 5&nbsp;m, h<sub>1</sub> = 1&nbsp;m", "l<sub>2</sub> = 6&nbsp;m, h<sub>2</sub> = 1,5&nbsp;m"], si: ["datele sunt în SI"], pasi: [`${cf}<sub>1</sub> = ${fr("5&nbsp;m", "1&nbsp;m")} = 5`, `${cf}<sub>2</sub> = ${fr("6&nbsp;m", "1,5&nbsp;m")} = 4`, "Primul plan dă un câștig mai mare în forță, deși este mai scurt."], r: `${cf}<sub>1</sub> = 5; ${cf}<sub>2</sub> = 4; primul plan` } },
    { id: "p6", nivel: 3, text: "Pe un plan înclinat cu lungimea de 10&nbsp;m și înălțimea de 4&nbsp;m este urcată uniform o ladă de 300&nbsp;kg. Forța de frecare este 600&nbsp;N. Determină forța activă, lucrul ei și randamentul planului. (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 1800 }, { l: Lc, u: "J", v: 18000 }, { l: eta, u: "%", v: 66.67, tol: 0.01 }],
      indiciu: "Lucrul forței active este egal cu lucrul pentru ridicarea lăzii plus lucrul pentru învingerea frecării.",
      rez: { seDa: [`${lp} = 10&nbsp;m`, `${h} = 4&nbsp;m`, `${m} = 300&nbsp;kg`, `${Ff} = 600&nbsp;N`, g10], si: ["datele sunt în SI"],
        pasi: [`${G} = ${m} · ${g} = 3000&nbsp;N`, `${F} · ${lp} = ${G} · ${h} + ${Ff} · ${lp}, deci ${F} = ${G} · ${fr(h, lp)} + ${Ff} = 3000&nbsp;N × ${fr("4&nbsp;m", "10&nbsp;m")} + 600&nbsp;N = 1800&nbsp;N`, `${Lc} = ${F} · ${lp} = 1800&nbsp;N × 10&nbsp;m = 18&nbsp;000&nbsp;J; ${Lu} = ${G} · ${h} = 3000&nbsp;N × 4&nbsp;m = 12&nbsp;000&nbsp;J`, `${eta} = ${fr(Lu, Lc)} · 100&nbsp;% = ${fr("12&nbsp;000&nbsp;J", "18&nbsp;000&nbsp;J")} · 100&nbsp;% ≈ 66,7&nbsp;%`],
        r: `${F} = 1800&nbsp;N; ${Lc} = 18&nbsp;kJ; ${eta} ≈ 66,7&nbsp;%` } }
  ]
};

/* ===================== 5.4 Lucrarea de laborator (pe FizicaLab) ===================== */
P["c5-lab54"] = {
  tip: "lab", cap: "c5", titlu: "Lucrarea de laborator „Determinarea lucrului forței active, a lucrului forței rezistente, compararea valorilor obținute”", lab: "l54", fl: true,
  desc: "Urci uniform un corp pe un plan înclinat și compari lucrul celor două forțe, pe FizicaLab.",
  scop: "Determinarea lucrului forței active și a lucrului forței rezistente la ridicarea uniformă a unui corp pe un plan înclinat și compararea valorilor obținute.",
  teorie: `<p>Greutatea corpului ${G} se măsoară cu dinamometrul. Corpul se trage uniform în sus pe tribometrul înclinat, iar dinamometrul arată forța activă ${FA}. Cu rigla se măsoară distanța parcursă pe plan ${d} și înălțimea la care a urcat corpul ${h}.</p><p>Lucrul forței active: ${LA} = ${FA} · ${d}. Lucrul forței rezistente: ${LR} = ${G} · ${h}. Se calculează raportul ${fr(LR, LA)} și se repetă măsurările punând greutăți marcate pe corp. Din cauza frecării ${LA} iese mai mare decât ${LR}. Recitește tema 5.3 și tema 4.1.</p>`,
  materiale: "stativ cu accesorii, tribometru, corp paralelipipedic din lemn cu cârlig, set de greutăți marcate, dinamometru, riglă sau ruletă.",
  legatura: `Rezultatele se scriu într-un tabel cu coloanele ${G}, ${h}, ${FA}, ${d}, ${LA}, ${LR} și ${fr(LR, LA)}, apoi se formulează concluziile.`,
  inapoi: ["#tema-5-3", "Tema 5.3"], inainte: ["#c5-rezumat", "Rezumatul capitolului"]
};

/* ===================== Rezumatul capitolului 5 ===================== */
P["c5-rezumat"] = {
  tip: "rezumat", cap: "c5", titlu: "Rezumatul capitolului 5",
  cartonase: [
    ["Mecanismele simple", "Dispozitive care transformă forța: îi schimbă valoarea sau direcția. Exemple: pârghia, scripetele, planul înclinat."],
    ["Pârghia", "Corp solid care se poate roti în jurul unei axe ce trece prin punctul de sprijin. Are trei tipuri, după poziția punctului de sprijin."],
    [`Brațul forței ${b}`, "Distanța cea mai mică de la punctul de sprijin la suportul forței. Se măsoară în metri."],
    ["Echilibrul de rotație", "Starea de repaus sau de rotație uniformă a unui corp în jurul unei axe."],
    ["Condiția de echilibru a pârghiei", "F<sub>1</sub> · b<sub>1</sub> = F<sub>2</sub> · b<sub>2</sub>: forța mai mică acționează pe brațul mai mare."],
    ["Scripetele fix", "Axa lui stă pe loc. Nu dă câștig în forță (F<sub>1</sub> = F<sub>2</sub>), dar schimbă direcția și sensul forței."],
    ["Scripetele mobil", "Axa lui se mișcă împreună cu corpul. Dă câștig în forță de două ori: F<sub>1</sub> = F<sub>2</sub> : 2."],
    ["Planul înclinat", "Plan care formează un unghi ascuțit cu orizontala. Pe un plan neted F = G · h : l."],
    ["Câștigul în forță", "Arată de câte ori forța activă este mai mică decât forța rezistentă. La planul înclinat x = G : F = l : h."],
    ["Regula de aur a mecanicii", "De câte ori se câștigă în forță, de atâtea ori se pierde în distanță. Niciun mecanism simplu nu dă câștig în lucru mecanic."],
    ["Randamentul", "Raportul dintre lucrul util și lucrul total: η = L<sub>u</sub> : L<sub>t</sub> · 100&nbsp;%. Din cauza frecării este mai mic de 100&nbsp;%."]
  ],
  formule: [
    ["Condiția de echilibru a pârghiei", `${F1} · ${b1} = ${F2} · ${b2}`, "N · m"],
    ["Regula de aur (pârghia)", `${F1} · ${d1} = ${F2} · ${d2}`, "J"],
    ["Scripetele mobil", `${F1} = ${fr(F2, "2")}`, "N"],
    ["Distanța la scripetele mobil", `${d} = 2 · ${h}`, "m"],
    ["Planul înclinat neted", `${F} · ${lp} = ${G} · ${h}`, "J"],
    ["Câștigul în forță (planul înclinat)", `${cf} = ${fr(G, F)} = ${fr(lp, h)}`, "–"],
    ["Randamentul", `${eta} = ${fr(Lu, Lc)} · 100&nbsp;%`, "%"]
  ],
  obiective: [
    "Pot recunoaște pârghiile de ordinul întâi, al doilea și al treilea în obiecte din jur.",
    "Pot construi brațul unei forțe și pot aplica condiția de echilibru a pârghiei.",
    "Pot explica deosebirea dintre scripetele fix și scripetele mobil.",
    "Pot calcula forța activă la scripetele mobil și la planul înclinat.",
    "Pot explica regula de aur a mecanicii cu exemple.",
    "Pot reprezenta corect forțele care acționează asupra unui corp pe un plan înclinat.",
    "Pot determina experimental lucrul forței active și lucrul forței rezistente pe un plan înclinat."
  ],
  exemple: [
    { niv: "usor", text: "Pe brațul de 40&nbsp;cm al unei pârghii acționează o forță de 6&nbsp;N. Ce forță trebuie să acționeze pe brațul de 12&nbsp;cm, pentru ca pârghia să fie în echilibru?",
      rez: { seDa: [`${F1} = 6&nbsp;N`, `${b1} = 40&nbsp;cm`, `${b2} = 12&nbsp;cm`], si: [`${b1} = 0,4&nbsp;m`, `${b2} = 0,12&nbsp;m`], pasi: [`${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("6&nbsp;N × 0,4&nbsp;m", "0,12&nbsp;m")} = 20&nbsp;N`], r: `${F2} = 20&nbsp;N` } },
    { niv: "usor", text: "Un corp cu masa de 45&nbsp;kg este ridicat uniform cu un scripete mobil. Ce forță se aplică la capătul firului? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 45&nbsp;kg`, g10], si: ["datele sunt în SI"], pasi: [`${F2} = ${m} · ${g} = 450&nbsp;N`, `${F1} = ${fr(F2, "2")} = ${fr("450&nbsp;N", "2")} = 225&nbsp;N`], r: `${F1} = 225&nbsp;N` } },
    { niv: "mediu", text: "Un muncitor urcă uniform un sac de 50&nbsp;kg pe o scândură netedă lungă de 4&nbsp;m până la înălțimea de 1,2&nbsp;m. Ce forță aplică și ce câștig în forță obține? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${lp} = 4&nbsp;m`, `${h} = 1,2&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 500&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 500&nbsp;N × ${fr("1,2&nbsp;m", "4&nbsp;m")} = 150&nbsp;N`, `${cf} = ${fr(G, F)} = ${fr("500&nbsp;N", "150&nbsp;N")} ≈ 3,3`], r: `${F} = 150&nbsp;N; ${cf} ≈ 3,3` } },
    { niv: "mediu", text: "Cu o pârghie se ridică un corp de 120&nbsp;kg la înălțimea de 5&nbsp;cm, aplicând o forță de 300&nbsp;N. Pe ce distanță coboară capătul pe care se apasă? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 120&nbsp;kg`, `${d2} = 5&nbsp;cm`, `${F1} = 300&nbsp;N`, g10], si: [`${d2} = 0,05&nbsp;m`], pasi: [`${F2} = ${m} · ${g} = 1200&nbsp;N`, `${F1} · ${d1} = ${F2} · ${d2}, deci ${d1} = ${fr(`${F2} · ${d2}`, F1)} = ${fr("1200&nbsp;N × 0,05&nbsp;m", "300&nbsp;N")} = 0,2&nbsp;m`], r: `${d1} = 20&nbsp;cm` } },
    { niv: "avansat", text: "De capetele unei bare ușoare de 1,5&nbsp;m sunt atârnate corpuri de 1&nbsp;kg și 4&nbsp;kg. Unde trebuie sprijinită bara ca să stea în echilibru? Cu ce forță apasă bara pe suport? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m1} = 1&nbsp;kg`, `${m2} = 4&nbsp;kg`, "l = 1,5&nbsp;m", g10], si: ["datele sunt în SI"],
        pasi: [`${G1} = 10&nbsp;N; ${G2} = 40&nbsp;N`, `${b1} = x, ${b2} = 1,5&nbsp;m − x: 10 · x = 40 · (1,5 − x), deci 50 · x = 60 și x = 1,2&nbsp;m`, `Forța de apăsare pe suport: ${G1} + ${G2} = 50&nbsp;N`], r: `la 1,2&nbsp;m de corpul ușor; 50&nbsp;N` } },
    { niv: "avansat", text: "O ladă de 200&nbsp;kg este urcată uniform pe un plan înclinat lung de 6&nbsp;m, la înălțimea de 1,5&nbsp;m, cu o forță de 625&nbsp;N. Determină lucrul util, lucrul total și randamentul planului. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 200&nbsp;kg`, `${lp} = 6&nbsp;m`, `${h} = 1,5&nbsp;m`, `${F} = 625&nbsp;N`, g10], si: ["datele sunt în SI"],
        pasi: [`${Lu} = ${m} · ${g} · ${h} = 200&nbsp;kg × 10&nbsp;N/kg × 1,5&nbsp;m = 3000&nbsp;J`, `${Lc} = ${F} · ${lp} = 625&nbsp;N × 6&nbsp;m = 3750&nbsp;J`, `${eta} = ${fr(Lu, Lc)} · 100&nbsp;% = ${fr("3000&nbsp;J", "3750&nbsp;J")} · 100&nbsp;% = 80&nbsp;%`], r: `${Lu} = 3000&nbsp;J; ${Lc} = 3750&nbsp;J; ${eta} = 80&nbsp;%` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c5-evaluare"] = {
  tip: "evaluare", cap: "c5", titlu: "Evaluare sumativă · Capitolul 5", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Scripetele a cărui axă se află în mișcare se numește scripete ___ .", c: ["mobil"] },
        { text: "Planul înclinat formează un unghi ascuțit cu planul ___ .", c: ["orizontal", "orizontului"] },
        { text: "Raportul forțelor care acționează asupra pârghiei în echilibru este egal cu raportul invers al ___ lor.", c: ["brațelor", "bratelor", "brațe", "brate"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Forța activă ${F1}`, `Brațul forței ${b}`, `Lucrul mecanic ${L}`, `Puterea mecanică ${Pu}`], dr: ["J", "N", "m", "W"], c: [1, 2, 0, 3] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "De câte ori se câștigă în forță, de atâtea ori se pierde în lucru mecanic.", c: false },
        { text: "Scripetele fix se folosește pentru a schimba direcția forței active.", c: true },
        { text: "Pe un plan înclinat neted forța activă este mai mică decât greutatea corpului.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un corp cu masa de 50&nbsp;kg este ridicat uniform cu un scripete mobil, iar capătul firului urcă cu 2&nbsp;m. Determină forța activă și înălțimea la care urcă corpul. (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 250, p: 1.5 }, { l: h, u: "m", v: 1, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${d} = 2&nbsp;m`, g10], si: ["datele sunt în SI"], pasi: [`${F2} = ${m} · ${g} = 500&nbsp;N; ${F1} = ${fr(F2, "2")} = 250&nbsp;N`, `${h} = ${fr(d, "2")} = ${fr("2&nbsp;m", "2")} = 1&nbsp;m`], r: `${F1} = 250&nbsp;N; ${h} = 1&nbsp;m` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un muncitor urcă uniform o ladă de 150&nbsp;kg pe un plan înclinat neted cu lungimea de 5&nbsp;m, aplicând o forță de 450&nbsp;N. La ce înălțime ridică lada și ce lucru mecanic efectuează? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 1.5, p: 2 }, { l: L, u: "J", v: 2250, p: 2 }],
      rez: { seDa: [`${m} = 150&nbsp;kg`, `${lp} = 5&nbsp;m`, `${F} = 450&nbsp;N`, g10], si: ["datele sunt în SI"], pasi: [`${G} = ${m} · ${g} = 1500&nbsp;N`, `${h} = ${fr(`${F} · ${lp}`, G)} = ${fr("450&nbsp;N × 5&nbsp;m", "1500&nbsp;N")} = 1,5&nbsp;m`, `${L} = ${F} · ${lp} = 450&nbsp;N × 5&nbsp;m = 2250&nbsp;J`], r: `${h} = 1,5&nbsp;m; ${L} = 2250&nbsp;J` } },
    { id: "e6", pct: 4, tip: "prob", text: "De capetele unei pârghii cu lungimea de 1&nbsp;m, aflate în echilibru, sunt suspendate corpuri cu masele de 0,5&nbsp;kg și 2&nbsp;kg. La ce distanță de capătul cu corpul mai ușor se află punctul de sprijin? Ce brațe au forțele? (g = 10&nbsp;N/kg)",
      cer: [{ l: b1, u: "m", v: 0.8, p: 2 }, { l: b2, u: "m", v: 0.2, p: 2 }],
      rez: { seDa: [`${m1} = 0,5&nbsp;kg`, `${m2} = 2&nbsp;kg`, "l = 1&nbsp;m", g10], si: ["datele sunt în SI"], pasi: [`${G1} = 5&nbsp;N; ${G2} = 20&nbsp;N`, `${b1} = x, ${b2} = 1&nbsp;m − x: 5 · x = 20 · (1 − x), deci 25 · x = 20 și x = 0,8&nbsp;m`, `${b2} = 1&nbsp;m − 0,8&nbsp;m = 0,2&nbsp;m`], r: `${b1} = 0,8&nbsp;m; ${b2} = 0,2&nbsp;m` } },
    { id: "e7", pct: 4, tip: "prob", text: "Un muncitor ridică uniform o ladă de 60&nbsp;kg la înălțimea de 4&nbsp;m cu un scripete mobil, în 40&nbsp;s. Determină forța aplicată, distanța parcursă de capătul firului și puterea dezvoltată de muncitor. (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 300, p: 1 }, { l: d, u: "m", v: 8, p: 1 }, { l: Pu, u: "W", v: 60, p: 2 }],
      rez: { seDa: [`${m} = 60&nbsp;kg`, `${h} = 4&nbsp;m`, `${t} = 40&nbsp;s`, g10], si: ["datele sunt în SI"],
        pasi: [`${F1} = ${fr(`${m} · ${g}`, "2")} = ${fr("600&nbsp;N", "2")} = 300&nbsp;N`, `${d} = 2 · ${h} = 8&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 8&nbsp;m = 2400&nbsp;J; ${Pu} = ${fr(L, t)} = ${fr("2400&nbsp;J", "40&nbsp;s")} = 60&nbsp;W`], r: `${F1} = 300&nbsp;N; ${d} = 8&nbsp;m; ${Pu} = 60&nbsp;W` } }
  ]
};
})();
