/* Capitolul V. Electrocinetica (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 5.1–5.3 sunt comune ambelor profiluri; temele 5.4–5.6 sunt de extindere (e).
   Lucrarea de laborator 1 este pentru ambele profiluri, lucrarea 2 (în manual: *) doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const EL = s("1,6", -19, "C");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const O = "&nbsp;Ω";

/* ===================== 5.1 ===================== */
T["5-1"] = {
  intro: "Apeși întrerupătorul și becul se aprinde în aceeași clipă, deși electronii din fire înaintează cu fracțiuni de milimetru pe secundă. Afli ce este curentul electric, cum se măsoară intensitatea lui și de ce un circuit are nevoie de o sursă în care acționează forțe de altă natură decât cele electrice.",
  invata: [
    { t: "fig", id: "foto-circuit", foto: "img/t51-circuit.webp", alt: "O baterie, un întrerupător închis și un bec aprins, legate prin fire pe o masă de lemn", cap: "Un circuit simplu: sursă, întrerupător închis, bec și fire (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 43.7, t: "Sursa", d: "Bateria menține tensiunea dintre borne. Capătul din dreapta este borna pozitivă.", k: ["i"] },
        { x: 44.6, y: 52.2, t: "Întrerupătorul", d: "Este închis: lama de cupru unește cele două contacte, iar curentul poate trece.", k: ["i"] },
        { x: 76.8, y: 33.1, t: "Becul", d: "Filamentul se încălzește și luminează când prin el trec electronii.", k: ["i"] },
        { x: 64.0, y: 62.2, t: "Circuitul închis", d: "Curentul trece de la borna pozitivă prin bec și prin întrerupător până la borna negativă. Dacă circuitul se întrerupe într-un singur loc, curentul încetează peste tot.", k: ["i"] }
      ] },
    { t: "p", h: `În conductoare există particule încărcate care se pot deplasa liber: <b>electronii liberi</b> în metale, <b>ionii</b> în soluțiile de electroliți, ionii și electronii în gaze. În lipsa câmpului electric ele se mișcă haotic, iar prin orice secțiune trec în medie tot atâtea particule într-un sens cât și în sens opus. Când în conductor apare un câmp electric, peste mișcarea haotică se suprapune o deplasare dirijată.` },
    { t: "def", titlu: "Curentul electric", h: `<p><b>Curentul electric</b> este mișcarea ordonată (dirijată) a particulelor purtătoare de sarcină electrică.</p><p>Ca <b>sens al curentului</b> se consideră sensul mișcării particulelor încărcate <b>pozitiv</b>, adică sensul vectorului intensității câmpului electric. În metale electronii se mișcă în sens opus sensului curentului.</p>` },
    { t: "fig", id: "foto-curent", foto: "img/t51-fir.webp", alt: "Un fir de cupru în care electronii se mișcă împotriva câmpului, iar curentul are sensul câmpului", cap: "Curentul electric într-un conductor metalic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 70.7, y: 26.5, t: "Câmpul electric", d: "Câmpul din conductor este orientat de la capătul cu potențial mai mare (φ₁) spre capătul cu potențial mai mic (φ₂).", k: ["e"] },
        { x: 61.8, y: 60.2, t: "Electronii liberi", d: "Electronii au sarcină negativă, deci câmpul îi împinge în sens opus vectorului E. Pe lângă această deplasare lentă, ei continuă să se miște haotic.", k: ["el"] },
        { x: 75.3, y: 42.1, t: "Secțiunea transversală", d: "Numărăm sarcina Δq care trece prin această secțiune în intervalul de timp Δt.", k: ["s"] },
        { x: 70.7, y: 74.1, t: "Sensul curentului", d: "Sensul convențional al curentului coincide cu sensul câmpului, adică este opus sensului de mișcare a electronilor.", k: ["i"] }
      ] },
    { t: "def", titlu: "Intensitatea curentului electric", h: `<p><b>Intensitatea curentului</b> ${q("I")} este mărimea fizică egală cu raportul dintre sarcina ${q("Dq")} care trece prin secțiunea transversală a conductorului și intervalul de timp ${q("Dt")} în care trece această sarcină.</p><p>Unitatea în SI este <b>amperul</b> (A), una dintre unitățile fundamentale. 1&nbsp;A = 1&nbsp;C/s.</p><p>Curentul a cărui intensitate și sens nu se schimbă în timp se numește <b>curent staționar</b> (continuu).</p>` },
    { t: "fbox", titlu: "intensității curentului", f: `${q("I")} = ${fr(q("Dq"), q("Dt"))}`, q: ["I", "Dq", "Dt"], forme: { Dq: `${q("Dq")} = ${q("I")} · ${q("Dt")}`, Dt: `${q("Dt")} = ${fr(q("Dq"), q("I"))}` }, nota: "Pentru curentul continuu formula este adevărată pentru orice interval de timp: sarcina transportată este q = It." },
    { t: "sim", nume: "curent" },
    { t: "stop", q: "Prin secțiunea unui conductor trec 30&nbsp;C de sarcină într-un minut. Care este intensitatea curentului?",
      opt: ["30&nbsp;A", "2&nbsp;A", "0,5&nbsp;A", "1800&nbsp;A"], c: 2,
      ex: "Un minut are 60&nbsp;s: I = 30&nbsp;C : 60&nbsp;s = 0,5&nbsp;A.",
      indiciu: "Transformă minutul în secunde și împarte sarcina la timp." },
    { t: "p", h: `Sarcina electrică nu se acumulează în conductoare. De aceea, în punctul în care se unesc trei sau mai multe conductoare, numit <span class="gl" data-d="Punctul în care sunt legate cel puțin trei conductoare.">nod</span>, sarcina care intră într-o secundă este egală cu sarcina care iese: suma intensităților curenților care intră în nod este egală cu suma intensităților curenților care ies din nod. De exemplu, ${q("I1")} = ${q("I2")} + ${sb("I", "3")}.` },
    { t: "fig", id: "foto-nod", foto: "img/t51-nod.webp", alt: "Trei fire groase de cupru lipite într-un punct", cap: "Nodul: aici se unesc trei conductoare (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 50.9, t: "Nodul", d: "Sarcina nu se acumulează aici: câtă sarcină intră într-o secundă, atâta și iese.", k: ["n"] },
        { x: 13.4, y: 47.6, t: "Curentul care intră", d: "I₁ este egal cu suma celorlalți doi curenți.", k: ["i1"] },
        { x: 75.1, y: 28.4, t: "Prima ramură", d: "Prin ea iese curentul I₂.", k: ["i2"] },
        { x: 75.1, y: 74.1, t: "A doua ramură", d: "Prin ea iese curentul I₃. De exemplu, dacă I₁ = 5&nbsp;A și I₂ = 3&nbsp;A, atunci I₃ = 2&nbsp;A.", k: ["i3"] }
      ] },
    { t: "p", h: `De ce nu ajunge doar un câmp electrostatic? Dacă unim cu un fir două corpuri încărcate, curentul trece doar o clipă: sarcinile se redistribuie, potențialele se egalează și curentul încetează. Ca să existe curent de durată, trebuie un dispozitiv care să mute fără încetare sarcinile pozitive spre polul cu potențial mai mare, <b>împotriva</b> forțelor coulombiene. Acest dispozitiv este <b>sursa de curent</b>, iar forțele de natură neelectrică din ea se numesc <span class="gl" data-d="Forțe de natură neelectrică (chimică, magnetică, a luminii etc.) care acționează în sursă și separă sarcinile.">forțe secundare</span>.` },
    { t: "fig", id: "foto-apa", foto: "img/t51-apa.webp", alt: "Două vase cu apă, unul sus și unul jos, o roată cu palete și o pompă care ridică apa", cap: "Comparație: pompa ridică apa, sursa ridică sarcinile (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59.3, y: 84.7, t: "Pompa", d: "Seamănă cu sursa de curent. Ea ridică apa împotriva forței de greutate, așa cum forțele secundare mută sarcinile împotriva câmpului.", k: ["sus"] },
        { x: 48.4, y: 21.8, t: "Vasul de sus", d: "Apa de aici are energie potențială mai mare, ca sarcina pozitivă aflată la borna cu potențial mai mare.", k: ["jos"] },
        { x: 42.9, y: 57.7, t: "Roata", d: "Seamănă cu consumatorul: apa care cade îi transmite energie. Dacă pompa se oprește, vasul de sus se golește și curgerea încetează.", k: ["jos"] }
      ] },
    { t: "fig", id: "foto-sursa", foto: "img/t41-fond.webp", alt: "Un circuit cu rezistor și sursă; în interiorul sursei forța secundară mută sarcina pozitivă spre borna pozitivă", cap: "Circuitul electric închis și forțele din interiorul sursei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 91.1, y: 19.8, t: "Sursa de curent", d: "Placa lungă este borna pozitivă, iar placa scurtă și groasă este borna negativă.", k: ["sursa"] },
        { x: 24.6, y: 11.1, t: "Circuitul exterior", d: "În exteriorul sursei sarcinile pozitive se mișcă sub acțiunea câmpului de la borna pozitivă spre cea negativă.", k: ["iext"] },
        { x: 14.9, y: 33.1, t: "Consumatorul", d: "Rezistorul R transformă energia curentului în alte forme de energie, de exemplu în căldură.", k: ["r"] },
        { x: 68.8, y: 39.7, t: "Forța secundară", d: "În interiorul sursei forța secundară mută sarcina pozitivă de la borna negativă spre cea pozitivă, împotriva câmpului.", k: ["fsec"] },
        { x: 68.8, y: 60.2, t: "Forța coulombiană", d: "Câmpul dintre borne acționează asupra sarcinii pozitive spre borna negativă. Forța secundară trebuie să o învingă.", k: ["fc"] }
      ] },
    { t: "def", titlu: "Condițiile de existență a curentului electric", h: `<p>1) Să existe <b>purtători liberi</b> de sarcină electrică.</p><p>2) Să existe un <b>câmp electric</b> în conductor, adică o tensiune între capetele lui.</p><p>3) Circuitul să fie <b>închis</b> și să conțină o <b>sursă</b> în care acționează forțe secundare.</p>` },
    { t: "fig", id: "foto-surse", foto: "img/t51-surse.webp", alt: "O baterie cilindrică, o baterie-monedă, un acumulator de automobil, un panou solar și un dinam de bicicletă", cap: "Surse de curent și tensiunile lor electromotoare obișnuite (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 10.4, y: 62.2, t: "Bateria", d: "Sarcinile sunt separate de reacții chimice. Tensiunea electromotoare nu depinde de mărimea bateriei: 1,5&nbsp;V are și cea mică, și cea mare.", k: ["a"] },
        { x: 20.5, y: 68.1, t: "Bateria-monedă", d: "Tot o sursă chimică, folosită în ceasuri, chei de automobil și cântare. Ține-o departe de copiii mici: înghițită, este foarte periculoasă.", k: ["a"] },
        { x: 38.3, y: 56.9, t: "Acumulatorul", d: "Are șase elemente de câte 2&nbsp;V legate în serie. Se poate încărca din nou.", k: ["a"] },
        { x: 65.5, y: 50.3, t: "Panoul solar", d: "Lumina separă sarcinile în plăcile de siliciu.", k: ["a"] },
        { x: 87.8, y: 60.8, t: "Dinamul", d: "Un magnet se rotește lângă o bobină, iar câmpul magnetic variabil mișcă sarcinile. Tensiunea crește când roata se învârte mai repede.", k: ["a"] }
      ] },
    { t: "def", titlu: "Tensiunea electromotoare", h: `<p><b>Tensiunea electromotoare</b> ${q("emf")} a sursei este mărimea fizică egală cu raportul dintre lucrul ${q("Lsec")} efectuat de forțele secundare la deplasarea sarcinii pozitive ${q("q")} în interiorul sursei și această sarcină.</p><p>Unitatea în SI este <b>voltul</b> (V). O sursă de 1,5&nbsp;V efectuează un lucru de 1,5&nbsp;J pentru fiecare coulomb de sarcină dus de la borna negativă la cea pozitivă.</p>` },
    { t: "fbox", titlu: "tensiunii electromotoare", f: `${q("emf")} = ${fr(q("Lsec"), q("q"))}`, q: ["emf", "Lsec", "q"], forme: { Lsec: `${q("Lsec")} = ${q("emf")} · ${q("q")}`, q: `${q("q")} = ${fr(q("Lsec"), q("emf"))}` }, nota: "Tensiunea electromotoare caracterizează sursa și nu depinde de consumatorul conectat la ea." },
    { t: "exemplu", titlu: "Problemă rezolvată: bateria și becul", enunt: "O baterie cu tensiunea electromotoare de 4,5&nbsp;V alimentează un bec prin care trece un curent de 0,2&nbsp;A. Ce lucru efectuează forțele secundare în 2 minute?",
      seDa: [`${q("emf")} = 4,5&nbsp;V`, `${q("I")} = 0,2&nbsp;A`, `${q("t")} = 2&nbsp;min`], si: [`${q("t")} = 120&nbsp;s`],
      pasi: [`Sarcina transportată: ${q("q")} = ${q("I")}${q("t")} = 0,2&nbsp;A × 120&nbsp;s = 24&nbsp;C`, `${q("Lsec")} = ${q("emf")}${q("q")} = 4,5&nbsp;V × 24&nbsp;C = 108&nbsp;J`], r: `${q("Lsec")} = 108&nbsp;J` },
    { t: "ist", img: "img/savant-ampere.webp", sursa: "Portret ilustrativ", titlu: "André-Marie Ampère (1775–1836)", h: "Fizician și matematician francez. A studiat interacțiunea conductoarelor parcurse de curent și a introdus noțiunile de curent electric și de tensiune. Unitatea intensității curentului poartă numele lui." },
    { t: "ext", titlu: "Pentru curioși", h: "Într-un fir de cupru prin care trece un curent de câțiva amperi, electronii înaintează cu viteze de ordinul zecimilor de milimetru pe secundă. Becul se aprinde totuși imediat, pentru că în toată lungimea firului câmpul electric se stabilește cu o viteză apropiată de viteza luminii și pune în mișcare, aproape simultan, electronii din tot circuitul." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce intensitate are curentul</b> <table class="tab"><tr><th>Unde</th><th>Intensitatea aproximativă</th><th>Bine de știut</th></tr><tr><td>Ceasul de mână cu baterie</td><td>1&nbsp;μA</td><td>de aceea bateria ține ani întregi</td></tr><tr><td>Un LED de semnalizare</td><td>10&nbsp;mA</td><td>un curent mai mare îl poate arde</td></tr><tr><td>Încărcarea telefonului</td><td>2&nbsp;A</td><td>prin cablu trec 2&nbsp;C în fiecare secundă</td></tr><tr><td>Pornirea motorului de automobil</td><td>200&nbsp;A</td><td>demarorul are nevoie de cabluri groase</td></tr><tr><td>Fulgerul</td><td>30&nbsp;000&nbsp;A</td><td>durează foarte puțin, sub o miime de secundă</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: încărcarea telefonului", enunt: `Pe bateria unui telefon scrie 4000&nbsp;mA·h: atâta sarcină poate da bateria încărcată. În cât timp se încarcă ea complet cu un curent de 2&nbsp;A, dacă nu există pierderi? Câți electroni trec prin cablu?`,
      seDa: [`${q("q")} = 4000&nbsp;mA·h`, `${q("I")} = 2&nbsp;A`, `${q("e")} = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`${q("q")} = 4&nbsp;A × 3600&nbsp;s = 14&nbsp;400&nbsp;C`],
      pasi: [`${q("t")} = ${fr(`${q("q")}`, `${q("I")}`)} = ${fr(`14&nbsp;400&nbsp;C`, `2&nbsp;A`)} = 7200&nbsp;s`, `<i>N</i> = ${fr(`${q("q")}`, `${q("e")}`)} = ${fr(`14&nbsp;400`, `1,6·10<sup>−19</sup>`)} = 9·10<sup>22</sup>`], r: `${q("t")} = 7200&nbsp;s = 2&nbsp;h; <i>N</i> = 9·10<sup>22</sup> electroni` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât de repede merg electronii", enunt: `Printr-un fir de cupru cu aria secțiunii de 1,5&nbsp;mm² trece un curent de 3&nbsp;A. În 1&nbsp;m³ de cupru sunt 8,5·10<sup>28</sup> electroni liberi. Cu ce viteză medie înaintează electronii? În cât timp ar parcurge un electron un cablu de 3&nbsp;m?`,
      seDa: [`<i>S</i> = 1,5&nbsp;mm²`, `${q("I")} = 3&nbsp;A`, `<i>n</i> = 8,5·10<sup>28</sup>&nbsp;m<sup>−3</sup>`, `<i>l</i> = 3&nbsp;m`], si: [`<i>S</i> = 1,5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`În timpul ${q("Dt")} prin secțiune trec electronii din volumul <i>S</i><i>v</i>${q("Dt")}: ${q("Dq")} = <i>n</i>${q("e")}<i>S</i><i>v</i>${q("Dt")}, deci ${q("I")} = <i>n</i>${q("e")}<i>S</i><i>v</i>.`, `<i>v</i> = ${fr(`${q("I")}`, `<i>n</i>${q("e")}<i>S</i>`)} = ${fr(`3`, `8,5·10<sup>28</sup> × 1,6·10<sup>−19</sup> × 1,5·10<sup>−6</sup>`)}&nbsp;m/s ≈ 1,5·10<sup>−4</sup>&nbsp;m/s`, `${q("t")} = ${fr(`<i>l</i>`, `<i>v</i>`)} = ${fr(`3`, `1,5·10<sup>−4</sup>`)}&nbsp;s = 2·10<sup>4</sup>&nbsp;s`, `Becul se aprinde totuși imediat, deoarece câmpul electric pornește aproape simultan electronii din tot circuitul.`], r: `<i>v</i> ≈ 0,15&nbsp;mm/s; ${q("t")} ≈ 5,6&nbsp;h` },
    { t: "exemplu", titlu: "Problemă rezolvată: nodul din instalația automobilului", enunt: `De la acumulatorul unui automobil curentul ajunge într-un nod și se împarte între faruri (9&nbsp;A), ventilator (8&nbsp;A) și încălzirea lunetei (15&nbsp;A). Ce curent dă acumulatorul și ce sarcină trece prin el într-un minut?`,
      seDa: [`<i>I</i><sub>1</sub> = 9&nbsp;A`, `<i>I</i><sub>2</sub> = 8&nbsp;A`, `<i>I</i><sub>3</sub> = 15&nbsp;A`, `${q("Dt")} = 1&nbsp;min`], si: [`${q("Dt")} = 60&nbsp;s`],
      pasi: [`Sarcina nu se acumulează în nod: ${q("I")} = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub> = 32&nbsp;A.`, `${q("Dq")} = ${q("I")}${q("Dt")} = 32&nbsp;A × 60&nbsp;s = 1920&nbsp;C`], r: `${q("I")} = 32&nbsp;A; ${q("Dq")} = 1920&nbsp;C` },
    { t: "ret", titlu: "Reține", h: `<p>Curentul electric este mișcarea ordonată a purtătorilor de sarcină; sensul lui este sensul mișcării sarcinilor pozitive. ${q("I")} = ${fr(q("Dq"), q("Dt"))}, în amperi.</p><p>Curentul de durată există doar într-un circuit închis cu sursă. Tensiunea electromotoare a sursei: ${q("emf")} = ${fr(q("Lsec"), q("q"))}, în volți.</p>` },
    { t: "marimi", lista: ["I", "Dq", "Dt", "q", "emf", "Lsec"] },
    { t: "concepte", lista: ["curentul electric", "sensul curentului", "intensitatea curentului", "curent staționar", "nod", "sursa de curent", "forțe secundare", "tensiunea electromotoare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce se numește curent electric?", opt: ["Mișcarea haotică a electronilor", "Mișcarea ordonată a particulelor încărcate", "Orice deplasare a unui corp încărcat", "Propagarea câmpului electric"], c: 1, ex: "Curentul electric este mișcarea ordonată (dirijată) a purtătorilor de sarcină." },
    { id: "q2", tip: "af", text: "În metale sensul convențional al curentului coincide cu sensul mișcării electronilor.", c: false, ex: "Fals. Sensul curentului este sensul mișcării sarcinilor pozitive; electronii se mișcă în sens opus." },
    { id: "q3", tip: "unic", text: "Cu ce este egal un amper?", opt: ["1&nbsp;C·s", "1&nbsp;C/s", "1&nbsp;J/C", "1&nbsp;V/s"], c: 1, ex: "I = Δq/Δt, deci 1&nbsp;A = 1&nbsp;C/1&nbsp;s." },
    { id: "q4", tip: "mult", text: "Care sunt condițiile de existență a curentului electric de durată?", opt: ["Existența purtătorilor liberi de sarcină", "Existența câmpului electric în conductor", "Circuitul este închis și conține o sursă", "Conductorul este din cupru"], c: [0, 1, 2], ex: "Materialul conductorului nu contează, important este să aibă purtători liberi." },
    { id: "q5", tip: "comp", text: "Prin secțiunea unui conductor trec 12&nbsp;C în 4&nbsp;s. Intensitatea curentului: I = ___ A.", num: true, c: [3], ex: "I = 12&nbsp;C : 4&nbsp;s = 3&nbsp;A." },
    { id: "q6", tip: "unic", text: "Ce forțe mută sarcinile pozitive în interiorul sursei de la borna negativă spre cea pozitivă?", opt: ["Forțele coulombiene", "Forțele secundare, de natură neelectrică", "Forțele de greutate", "Forțele elastice"], c: 1, ex: "Forțele coulombiene împing sarcina pozitivă spre borna negativă; doar forțele secundare o pot duce înapoi." },
    { id: "q7", tip: "af", text: "Tensiunea electromotoare se măsoară în volți.", c: true, ex: "Adevărat: ℰ = Lsec/q, iar 1&nbsp;J/C = 1&nbsp;V." },
    { id: "q8", tip: "unic", text: "Într-un nod intră doi curenți, de 5&nbsp;A și de 2&nbsp;A, iar printr-un al treilea conductor curentul iese. Ce intensitate are curentul care iese?", opt: ["3&nbsp;A", "7&nbsp;A", "2,5&nbsp;A", "10&nbsp;A"], c: 1, ex: "Sarcina nu se acumulează în nod: 5&nbsp;A + 2&nbsp;A = 7&nbsp;A." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.", st: ["Intensitatea curentului", "Sarcina electrică", "Tensiunea electromotoare", "Lucrul forțelor secundare"], dr: ["J", "A", "V", "C"], c: [1, 3, 2, 0], ex: "[I] = A; [q] = C; [ℰ] = V; [Lsec] = J." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Prin filamentul unui bec trece un curent de 0,4&nbsp;A. Ce sarcină trece prin secțiunea filamentului în 5 minute?",
      cer: [{ l: q("Dq"), u: "C", v: 120 }], indiciu: "Transformă minutele în secunde: Δq = IΔt.",
      rez: { seDa: [`${q("I")} = 0,4&nbsp;A`, `${q("Dt")} = 5&nbsp;min`], si: [`${q("Dt")} = 300&nbsp;s`], pasi: [`${q("Dq")} = ${q("I")}${q("Dt")} = 0,4&nbsp;A × 300&nbsp;s = 120&nbsp;C`], r: `${q("Dq")} = 120&nbsp;C` } },
    { id: "p2", nivel: 1, text: `Prin secțiunea unui conductor trec ${s("3,75", 19)} electroni în 2&nbsp;s. Determină intensitatea curentului.`,
      cer: [{ l: q("I"), u: "A", v: 3 }], indiciu: "Sarcina este numărul de electroni înmulțit cu sarcina elementară.",
      rez: { seDa: [`N = ${s("3,75", 19)}`, `${q("Dt")} = 2&nbsp;s`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("Dq")} = N${q("e")} = 3,75${p10(19)} × 1,6${p10(-19)}&nbsp;C = 6&nbsp;C`, `${q("I")} = ${fr(q("Dq"), q("Dt"))} = ${fr("6&nbsp;C", "2&nbsp;s")} = 3&nbsp;A`], r: `${q("I")} = 3&nbsp;A` } },
    { id: "p3", nivel: 2, text: "Forțele secundare dintr-un acumulator cu tensiunea electromotoare de 12&nbsp;V au efectuat un lucru de 7,2&nbsp;kJ. Ce sarcină a trecut prin acumulator și cât a durat procesul, dacă intensitatea curentului a fost de 2&nbsp;A?",
      cer: [{ l: q("q"), u: "C", v: 600 }, { l: q("t"), u: "s", v: 300 }], indiciu: "Din ℰ = Lsec/q afli sarcina, apoi t = q/I.",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("Lsec")} = 7,2&nbsp;kJ`, `${q("I")} = 2&nbsp;A`], si: [`${q("Lsec")} = 7200&nbsp;J`], pasi: [`${q("q")} = ${fr(q("Lsec"), q("emf"))} = ${fr("7200&nbsp;J", "12&nbsp;V")} = 600&nbsp;C`, `${q("t")} = ${fr(q("q"), q("I"))} = ${fr("600&nbsp;C", "2&nbsp;A")} = 300&nbsp;s`], r: `${q("q")} = 600&nbsp;C; ${q("t")} = 300&nbsp;s = 5&nbsp;min` } },
    { id: "p4", nivel: 2, text: "Intensitatea curentului printr-un conductor crește uniform de la 0 la 4&nbsp;A în 10&nbsp;s. Ce sarcină trece prin secțiunea conductorului în acest timp?",
      cer: [{ l: q("Dq"), u: "C", v: 20 }], indiciu: "Sarcina este aria de sub graficul I(t); aici graficul este un triunghi.",
      rez: { seDa: [`${sb("I", "0")} = 0`, `${q("I")} = 4&nbsp;A`, `${q("Dt")} = 10&nbsp;s`], si: ["datele sunt în SI"], pasi: ["Graficul I(t) este o dreaptă care pornește din origine, iar sarcina este aria triunghiului de sub grafic.", `${q("Dq")} = ${fr(`${q("I")}${q("Dt")}`, "2")} = ${fr("4&nbsp;A × 10&nbsp;s", "2")} = 20&nbsp;C`], r: `${q("Dq")} = 20&nbsp;C` } },
    { id: "p5", nivel: 2, text: "Câți electroni trec printr-o secțiune a conductorului în 1&nbsp;min, dacă intensitatea curentului este de 1,6&nbsp;mA?",
      cer: [{ l: "N", u: U(17, ""), v: 6 }], indiciu: "Calculează sarcina, apoi împarte-o la sarcina elementară.",
      rez: { seDa: [`${q("I")} = 1,6&nbsp;mA`, `${q("Dt")} = 1&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("I")} = ${s("1,6", -3, "A")}`, `${q("Dt")} = 60&nbsp;s`], pasi: [`${q("Dq")} = ${q("I")}${q("Dt")} = 1,6${p10(-3)} × 60&nbsp;C = 0,096&nbsp;C`, `N = ${fr(q("Dq"), q("e"))} = ${fr("0,096&nbsp;C", `1,6${p10(-19)}&nbsp;C`)} = ${s("6", 17)}`], r: `N = ${s("6", 17)} electroni` } },
    { id: "p6", nivel: 3, text: "Un acumulator cu tensiunea electromotoare de 12&nbsp;V debitează un curent de 2&nbsp;A timp de 30&nbsp;min. Determină lucrul forțelor secundare și numărul de electroni care au trecut prin acumulator.",
      cer: [{ l: q("Lsec"), u: U(4, "J"), v: 4.32 }, { l: "N", u: U(22, ""), v: 2.25 }], indiciu: "q = It; Lsec = ℰq; N = q/e.",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("I")} = 2&nbsp;A`, `${q("t")} = 30&nbsp;min`], si: [`${q("t")} = 1800&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 2&nbsp;A × 1800&nbsp;s = 3600&nbsp;C`, `${q("Lsec")} = ${q("emf")}${q("q")} = 12&nbsp;V × 3600&nbsp;C = 43&nbsp;200&nbsp;J = ${s("4,32", 4, "J")}`, `N = ${fr(q("q"), q("e"))} = ${fr("3600", `1,6${p10(-19)}`)} = ${s("2,25", 22)}`], r: `${q("Lsec")} = 43,2&nbsp;kJ; N = ${s("2,25", 22)}` } }
  ]
};

/* ===================== 5.2 ===================== */
T["5-2"] = {
  intro: "De ce firul spiralei unui reșou se înroșește, iar firele de cupru care îl alimentează rămân reci? Cum alegi un bec, o siguranță sau o baterie? Răspunsurile le dau legile curentului continuu: legea lui Ohm pentru o porțiune de circuit și pentru circuitul întreg și legea lui Joule.",
  invata: [
    { t: "fig", id: "foto-resou", foto: "img/t52-resou.webp", alt: "Un reșou electric cu spirala înroșită, pe un blat închis la culoare", cap: "Un reșou electric în funcțiune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.7, y: 49.2, t: "Spirala", d: "Este din nicrom, cu rezistivitate mare. Aici se degajă aproape toată căldura.", k: ["sp"] },
        { x: 11.2, y: 40.5, t: "Cablul", d: "Este din cupru, cu rezistivitate mică și fire groase. Prin el trece același curent, dar cablul rămâne aproape rece.", k: ["c"] },
        { x: 65.5, y: 71.4, t: "Butonul", d: "Reglează cât de mult se încălzește spirala.", k: ["b"] }
      ] },
    { t: "p", h: `<b>a. Legea lui Ohm pentru o porțiune omogenă de circuit.</b> O porțiune de circuit fără surse se numește <span class="gl" data-d="Porțiune de circuit în care nu acționează forțe secundare, adică nu conține surse.">omogenă</span>. Experiența arată că intensitatea curentului printr-un conductor metalic este direct proporțională cu tensiunea dintre capetele lui. Coeficientul de proporționalitate depinde de conductor.` },
    { t: "def", titlu: "Legea lui Ohm pentru o porțiune de circuit", h: `<p>Intensitatea curentului într-o porțiune omogenă de circuit este <b>direct proporțională cu tensiunea</b> aplicată la capetele ei și <b>invers proporțională cu rezistența</b> porțiunii.</p><p><b>Rezistența electrică</b> ${q("Rr")} caracterizează opoziția conductorului la trecerea curentului. Unitatea ei în SI este <b>ohmul</b> (Ω): 1&nbsp;Ω = 1&nbsp;V/A.</p>` },
    { t: "fbox", titlu: "legii lui Ohm pentru o porțiune de circuit", f: `${q("I")} = ${fr(q("U"), q("Rr"))}`, q: ["I", "U", "Rr"], forme: { U: `${q("U")} = ${q("I")} · ${q("Rr")}`, Rr: `${q("Rr")} = ${fr(q("U"), q("I"))}` }, nota: "Rezistența conductorului nu depinde nici de tensiune, nici de intensitate: dacă tensiunea crește de câteva ori, crește la fel și intensitatea." },
    { t: "fig", id: "foto-grafic-iu", foto: "img/t41-fond.webp", alt: "Două drepte I(U) cu înclinări diferite, pentru doi conductori", cap: "Graficul I(U), caracteristica curent-tensiune a doi conductori. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 25.1, t: "Conductorul R₁", d: "Dreapta mai înclinată: la aceeași tensiune curentul este mai mare, deci rezistența este mai mică.", k: ["r1"] },
        { x: 67.0, y: 59.8, t: "Conductorul R₂", d: "Dreapta mai puțin înclinată corespunde rezistenței mai mari: R₂ > R₁.", k: ["r2"] },
        { x: 41.7, y: 49.2, t: "Un punct de pe grafic", d: "Raportul dintre tensiune și intensitate în orice punct al dreptei dă rezistența: R = U/I.", k: ["pt"] }
      ] },
    { t: "def", titlu: "Rezistivitatea", h: `<p>Rezistența unui conductor omogen cu secțiune constantă este direct proporțională cu lungimea ${q("lf")} și invers proporțională cu aria secțiunii transversale ${q("Sf")}. Coeficientul ${q("rho")} se numește <b>rezistivitate</b>: el caracterizează substanța și depinde de temperatură.</p><p>Unitatea rezistivității în SI este <b>ohm-metrul</b> (Ω·m).</p>` },
    { t: "fbox", titlu: "rezistenței conductorului", f: `${q("Rr")} = ${q("rho")} · ${fr(q("lf"), q("Sf"))}`, q: ["Rr", "rho", "lf", "Sf"], forme: { rho: `${q("rho")} = ${fr(`${q("Rr")} · ${q("Sf")}`, q("lf"))}`, lf: `${q("lf")} = ${fr(`${q("Rr")} · ${q("Sf")}`, q("rho"))}`, Sf: `${q("Sf")} = ${fr(`${q("rho")} · ${q("lf")}`, q("Rr"))}` }, nota: `Rezistivitatea la 20&nbsp;°C: argint 1,6${p10(-8)}, cupru 1,7${p10(-8)}, aluminiu 2,8${p10(-8)}, fier 1,0${p10(-7)}, nichelină 4,2${p10(-7)}, nicrom 1,1${p10(-6)}&nbsp;Ω·m.` },
    { t: "fig", id: "foto-fire", foto: "img/t52-fire.webp", alt: "Trei fire de cupru întinse pe o placă de lemn: unul scurt, unul lung și subțire, unul lung și gros", cap: "Mărimile de care depinde rezistența unui fir. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 75.1, y: 68.8, t: "Substanța firului", d: "Rezistivitatea ρ arată cât de bine conduce substanța: cuprul are ρ mică, nicromul are ρ de aproape 65 de ori mai mare.", k: ["rho"] },
        { x: 28.3, y: 45.2, t: "Lungimea", d: "Un fir de două ori mai lung are rezistența de două ori mai mare.", k: ["l"] },
        { x: 65.5, y: 63.2, t: "Aria secțiunii", d: "Un fir mai gros are rezistența mai mică: dacă aria secțiunii se dublează, rezistența se înjumătățește.", k: ["s"] }
      ] },
    { t: "sim", nume: "ohm" },
    { t: "stop", q: "Un fir de cupru este întins la dublul lungimii, iar volumul lui rămâne același. Cum se schimbă rezistența firului?",
      opt: ["Crește de 2 ori", "Crește de 4 ori", "Nu se schimbă", "Scade de 2 ori"], c: 1,
      ex: "Lungimea crește de 2 ori, iar aria secțiunii scade de 2 ori, ca volumul să rămână același: R = ρl/S crește de 2 · 2 = 4 ori.",
      indiciu: "Volumul firului este V = lS: dacă l se dublează, ce se întâmplă cu S?" },
    { t: "p", h: `Elementul de circuit cu o rezistență cunoscută se numește <b>rezistor</b>. Rezistoarele pot fi legate în <b>serie</b> (unul după altul, fără ramificații) sau în <b>paralel</b> (între aceleași două noduri). O grupare poate fi înlocuită cu un singur rezistor, cu <b>rezistența echivalentă</b>.` },
    { t: "fig", id: "foto-grupari", foto: "img/t52-grupari.webp", alt: "Trei rezistoare legate în serie și trei rezistoare legate în paralel", cap: "Gruparea rezistoarelor: a) în serie; b) în paralel. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.0, y: 31.5, t: "Gruparea în serie", d: "Prin toate rezistoarele trece același curent, iar tensiunile se adună. Rezistența echivalentă este mai mare decât cea mai mare dintre rezistențe.", k: ["s"] },
        { x: 84.8, y: 19.8, t: "Gruparea în paralel", d: "Toate rezistoarele au aceeași tensiune, iar curentul se împarte între ramuri. Rezistența echivalentă este mai mică decât cea mai mică dintre rezistențe.", k: ["p"] }
      ] },
    { t: "fbox", titlu: "grupării în serie", f: `${q("Rsr")} = ${q("R1")} + ${q("R2")} + ${sb("R", "3")}`, q: ["Rsr", "R1", "R2"], nota: "Pentru n rezistoare identice, de câte R: Rs = nR." },
    { t: "fbox", titlu: "grupării în paralel", f: `${fr("1", q("Rpl"))} = ${fr("1", q("R1"))} + ${fr("1", q("R2"))} + ${fr("1", sb("R", "3"))}`, q: ["Rpl", "R1", "R2"], nota: `Pentru două rezistoare: ${q("Rpl")} = ${fr(`${q("R1")}${q("R2")}`, `${q("R1")} + ${q("R2")}`)}. Pentru n rezistoare identice: Rp = R/n. Curenții se împart invers proporțional cu rezistențele: I₁/I₂ = R₂/R₁.` },
    { t: "sim", nume: "grupareR" },
    { t: "exemplu", titlu: "Problemă rezolvată: gruparea mixtă", enunt: "Rezistorul R₁ = 2&nbsp;Ω este legat în serie cu o grupare în paralel a rezistoarelor R₂ = 6&nbsp;Ω și R₃ = 3&nbsp;Ω. La capetele întregii grupări se aplică tensiunea de 12&nbsp;V. Determină rezistența echivalentă și intensitățile curenților prin fiecare rezistor.",
      seDa: [`${q("R1")} = 2${O}`, `${q("R2")} = 6${O}`, `${sb("R", "3")} = 3${O}`, `${q("U")} = 12&nbsp;V`], si: ["datele sunt în SI"],
      pasi: [`${sb("R", "23")} = ${fr("6 × 3", "6 + 3")}${O} = 2${O}; &nbsp; ${sb("R", "e")} = ${q("R1")} + ${sb("R", "23")} = 4${O}`, `${q("I")} = ${fr(q("U"), sb("R", "e"))} = ${fr("12&nbsp;V", `4${O}`)} = 3&nbsp;A (curentul prin R₁)`, `Tensiunea pe gruparea în paralel: ${sb("U", "23")} = ${q("I")}${sb("R", "23")} = 3 × 2 = 6&nbsp;V`, `${q("I2")} = ${fr("6&nbsp;V", `6${O}`)} = 1&nbsp;A; &nbsp; ${sb("I", "3")} = ${fr("6&nbsp;V", `3${O}`)} = 2&nbsp;A`],
      r: `${sb("R", "e")} = 4${O}; ${q("I1")} = 3&nbsp;A; ${q("I2")} = 1&nbsp;A; ${sb("I", "3")} = 2&nbsp;A` },
    { t: "ist", img: "img/savant-ohm.webp", sursa: "Portret ilustrativ", titlu: "Georg Simon Ohm (1789–1854)", h: "Fizician german. În 1826 a stabilit legătura dintre intensitatea curentului, tensiune și rezistența conductorului și a introdus noțiunile de rezistență și de tensiune electromotoare. A comparat curentul electric cu curgerea apei prin țevi și cu propagarea căldurii. Unitatea rezistenței îi poartă numele." },
    { t: "p", h: `<b>b. Lucrul și puterea curentului.</b> Când prin porțiunea de circuit cu tensiunea ${q("U")} trece sarcina ${q("q")} = ${q("I")}${q("t")}, câmpul efectuează lucrul ${q("Lc")} = ${q("q")}${q("U")}. Acest lucru arată câtă energie electrică s-a transformat în alte forme: mecanică, chimică, internă.` },
    { t: "fbox", titlu: "lucrului curentului electric", f: `${q("Lc")} = ${q("I")} · ${q("U")} · ${q("t")}`, q: ["Lc", "I", "U", "t"], forme: { t: `${q("t")} = ${fr(q("Lc"), `${q("I")}${q("U")}`)}` }, nota: "Pentru un rezistor (unde energia se transformă doar în căldură) se poate scrie și L = I²Rt = U²t/R." },
    { t: "fbox", titlu: "puterii curentului electric", f: `${q("P")} = ${fr(q("Lc"), q("t"))} = ${q("I")} · ${q("U")}`, q: ["P", "I", "U"], forme: { I: `${q("I")} = ${fr(q("P"), q("U"))}` }, nota: `Pentru un rezistor: P = I²R = U²/R. Unitatea puterii este wattul (W). Energia consumată se măsoară adesea în kilowatt-oră: 1&nbsp;kW·h = 3,6${p10(6)}&nbsp;J.` },
    { t: "fig", id: "foto-contor", foto: "img/t52-contor.webp", alt: "Un contor electronic alb pe perete, cu afișaj și un indicator roșu", cap: "Contorul măsoară energia electrică consumată (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 31.7, t: "Afișajul", d: "Arată energia în kilowatt-ore. Consumul pe o lună este diferența dintre două citiri.", k: ["d"] },
        { x: 61.2, y: 48.9, t: "Indicatorul luminos", d: "Clipește la fiecare porțiune mică de energie. Cu cât clipește mai des, cu atât puterea consumată este mai mare.", k: ["l"] },
        { x: 53.6, y: 76.7, t: "Capacul bornelor", d: "Este sigilat. Îl deschide numai electricianul furnizorului.", k: ["s"] }
      ] },
    { t: "def", titlu: "Legea lui Joule", h: `<p>Cantitatea de căldură ${q("Qj")} degajată într-un conductor parcurs de curent este egală cu produsul dintre pătratul intensității curentului, rezistența conductorului și timpul.</p><p>Legea a fost stabilită independent de James Prescott Joule (1841) și Emil Lenz (1842), de aceea se numește și legea Joule–Lenz.</p>` },
    { t: "fbox", titlu: "legii lui Joule", f: `${q("Qj")} = ${q("I")}<sup>2</sup> · ${q("Rr")} · ${q("t")}`, q: ["Qj", "I", "Rr", "t"], forme: { t: `${q("t")} = ${fr(q("Qj"), `${q("I")}<sup>2</sup>${q("Rr")}`)}` }, nota: "La legarea în serie mai multă căldură se degajă în rezistorul cu rezistența mai mare; la legarea în paralel, în cel cu rezistența mai mică (Q = U²t/R)." },
    { t: "fig", id: "foto-aparate", foto: "img/t52-aparate.webp", alt: "Un fierbător, un prăjitor de pâine, un fier de călcat și un uscător de păr pe un blat de bucătărie", cap: "Aparate care transformă energia electrică în căldură (imagine ilustrativă, puterile sunt orientative). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 60.8, t: "Fierbătorul", d: "La 220&nbsp;V are curentul I = P/U = 2200 : 220 = 10&nbsp;A.", k: ["a"] },
        { x: 40.6, y: 55.6, t: "Prăjitorul de pâine", d: "Firele de nicrom se înroșesc. Curentul este de circa 4&nbsp;A.", k: ["a"] },
        { x: 59.5, y: 52.9, t: "Fierul de călcat", d: "Un termostat oprește curentul când talpa ajunge la temperatura aleasă.", k: ["a"] },
        { x: 87.8, y: 41.0, t: "Uscătorul de păr", d: "Are o spirală încălzită și un motor cu ventilator. Nu îl folosi lângă apă!", k: ["a"] }
      ] },
    { t: "ist", img: "img/savant-joule.webp", sursa: "Portret ilustrativ", titlu: "James Prescott Joule (1818–1889)", h: "Fizician englez, proprietar al unei fabrici de bere. A măsurat cu mare precizie căldura degajată de curent și a arătat, cu o roată cu palete care se rotea în apă, că lucrul mecanic se transformă în căldură. Unitatea energiei și a lucrului, joule, îi poartă numele." },
    { t: "p", h: `<b>c. Legea lui Ohm pentru circuitul întreg.</b> Circuitul simplu este format din <b>porțiunea exterioară</b> (consumatorul cu rezistența ${q("Rr")}) și <b>porțiunea interioară</b> (sursa cu rezistența ${q("rin")}). Lucrul forțelor secundare ${q("Lsec")} = ${q("emf")}${q("I")}${q("t")} se transformă în căldură în ambele porțiuni: ${q("emf")}${q("I")}${q("t")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} + ${q("I")}<sup>2</sup>${q("rin")}${q("t")}. Simplificând prin ${q("I")}${q("t")}, obținem ${q("emf")} = ${q("I")}(${q("Rr")} + ${q("rin")}).` },
    { t: "def", titlu: "Legea lui Ohm pentru circuitul întreg", h: `<p>Intensitatea curentului într-un circuit simplu este egală cu raportul dintre tensiunea electromotoare a sursei și rezistența totală a circuitului, adică suma rezistențelor exterioară și interioară.</p><p>Tensiunea electromotoare este egală cu suma tensiunilor pe porțiunea exterioară și pe cea interioară: ${q("emf")} = ${q("U")} + ${q("ui")}, unde ${q("U")} = ${q("I")}${q("Rr")} și ${q("ui")} = ${q("I")}${q("rin")}.</p>` },
    { t: "fbox", titlu: "legii lui Ohm pentru circuitul întreg", f: `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}`, q: ["I", "emf", "Rr", "rin"], forme: { emf: `${q("emf")} = ${q("I")}(${q("Rr")} + ${q("rin")})`, rin: `${q("rin")} = ${fr(q("emf"), q("I"))} − ${q("Rr")}` }, nota: "Tensiunea la bornele sursei: U = ℰ − Ir. Ea este mai mică decât ℰ și se apropie de ℰ când curentul este mic (R ≫ r)." },
    { t: "fig", id: "foto-intreg", foto: "img/t52-intreg.webp", alt: "O baterie, un rezistor, un ampermetru și un voltmetru legate prin fire pe o masă", cap: "Circuitul întreg: sursa (ℰ, r), consumatorul R, voltmetrul și ampermetrul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 15.3, y: 56.9, t: "Sursa", d: "Sursa are tensiunea electromotoare ℰ și rezistența interioară r. Pe porțiunea interioară tensiunea este u = Ir.", k: ["sursa"] },
        { x: 83.7, y: 62.2, t: "Voltmetrul", d: "Legat în paralel cu R, el măsoară tensiunea pe porțiunea exterioară U = IR.", k: ["v"] },
        { x: 58.4, y: 62.2, t: "Ampermetrul", d: "Legat în serie, el măsoară intensitatea curentului, aceeași în tot circuitul neramificat.", k: ["a"] },
        { x: 41.7, y: 27.2, t: "Legea lui Ohm", d: "Curentul este determinat de tensiunea electromotoare și de rezistența totală a circuitului, R + r.", k: ["f"] }
      ] },
    { t: "def", titlu: "Scurtcircuitul", h: `<p>Dacă bornele sursei sunt unite printr-un conductor cu rezistența foarte mică (${q("Rr")} → 0), curentul devine maxim: ${q("Isc")} = ${fr(q("emf"), q("rin"))}. Aceasta este <b>intensitatea curentului de scurtcircuit</b>.</p><p>La sursele cu rezistența interioară mică (acumulatoare, rețeaua electrică) scurtcircuitul este periculos: firele se încălzesc puternic și pot provoca incendii. De aceea în circuite se montează <b>siguranțe</b> și <b>întrerupătoare automate</b>.</p>` },
    { t: "fig", id: "foto-sigurante", foto: "img/t52-sigurante.webp", alt: "Un tablou electric alb cu un rând de întrerupătoare automate", cap: "Întrerupătoarele automate dintr-un tablou electric (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 28.6, y: 47.6, t: "Maneta", d: "În sus: circuitul este închis. La un curent prea mare maneta cade singură și întrerupe circuitul.", k: ["l"] },
        { x: 64.7, y: 55.6, t: "Un circuit al casei", d: "Fiecare întrerupător protejează alt circuit: prizele, lumina, bucătăria. Curentul maxim, de exemplu 16&nbsp;A, este scris pe el.", k: ["m"] },
        { x: 19.0, y: 50.3, t: "Regula de siguranță", d: "Dacă un întrerupător cade des, nu îl înlocui cu unul mai mare. Caută cauza împreună cu un electrician.", k: ["g"] }
      ] },
    { t: "fig", id: "foto-grafic-ui", foto: "img/t41-fond.webp", alt: "Tensiunea la borne scade liniar când curentul crește", cap: "Tensiunea la bornele sursei în funcție de intensitatea curentului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 14.6, y: 15.9, t: "Tensiunea electromotoare", d: "Când curentul este nul (circuit deschis), tensiunea la borne este egală cu ℰ.", k: ["em"] },
        { x: 46.1, y: 47.6, t: "Panta dreptei", d: "Cu cât rezistența interioară este mai mare, cu atât tensiunea la borne scade mai repede: r = (U₁ − U₂)/(I₂ − I₁).", k: ["lin"] },
        { x: 83.3, y: 78.8, t: "Scurtcircuitul", d: "Când U = 0, curentul este cel de scurtcircuit: Isc = ℰ/r.", k: ["sc"] }
      ] },
    { t: "sim", nume: "circuitIntreg" },
    { t: "p", h: `<b>Puterea și randamentul.</b> Puterea dezvoltată în circuitul exterior este ${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = ${fr(`${q("emf")}<sup>2</sup>${q("Rr")}`, `(${q("Rr")} + ${q("rin")})<sup>2</sup>`)}. Ea este maximă când rezistența exterioară este egală cu cea interioară (${q("Rr")} = ${q("rin")}): ${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}. <b>Randamentul</b> circuitului este raportul dintre puterea utilă din exterior și puterea totală a sursei: ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.` },
    { t: "fig", id: "foto-grafic-p", foto: "img/t41-fond.webp", alt: "Puterea are un maxim când R este egal cu r, iar randamentul crește cu R", cap: "Puterea din circuitul exterior și randamentul în funcție de rezistența exterioară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 26.5, t: "Puterea maximă", d: "Se atinge pentru R = r. În acest caz randamentul este de doar 50 %: jumătate din energie se pierde în sursă.", k: ["max"] },
        { x: 47.6, y: 52.9, t: "Puterea utilă", d: "La R mare curentul este mic, iar puterea scade din nou.", k: ["p"] },
        { x: 64.0, y: 27.1, t: "Randamentul", d: "Crește odată cu R și se apropie de 100 % când R ≫ r. De aceea consumatorii au rezistența mult mai mare decât sursa.", k: ["eta"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: sursa și rezistorul", enunt: "O sursă cu ℰ = 12&nbsp;V și r = 1&nbsp;Ω alimentează un rezistor de 5&nbsp;Ω. Determină intensitatea curentului, tensiunea la bornele sursei, puterea din rezistor și randamentul circuitului.",
      seDa: [`${q("emf")} = 12&nbsp;V`, `${q("rin")} = 1${O}`, `${q("Rr")} = 5${O}`], si: ["datele sunt în SI"],
      pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("12&nbsp;V", `6${O}`)} = 2&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 2 × 5 = 10&nbsp;V (verificare: ℰ − Ir = 12 − 2 = 10&nbsp;V)`, `${q("P")} = ${q("I")}${q("U")} = 2 × 10 = 20&nbsp;W`, `${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)} = ${fr("5", "6")} ≈ 0,833 = 83,3&nbsp;%`],
      r: `${q("I")} = 2&nbsp;A; ${q("U")} = 10&nbsp;V; ${q("P")} = 20&nbsp;W; ${q("eta")} ≈ 83,3&nbsp;%` },
    { t: "ext", titlu: "Pentru curioși", h: "Acumulatorul unui automobil are rezistența interioară de numai câteva sutimi de ohm. La pornirea motorului el dă un curent de 150–200&nbsp;A, iar tensiunea la borne scade vizibil: de aceea farurile se întunecă o clipă când pornește demarorul." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: puterea și curentul aparatelor de acasă (la 220&nbsp;V)</b> <table class="tab"><tr><th>Aparatul</th><th>Puterea</th><th>Curentul</th><th>Energia într-o oră</th></tr><tr><td>Bec LED</td><td>10&nbsp;W</td><td>0,05&nbsp;A</td><td>0,01&nbsp;kW·h</td></tr><tr><td>Televizor</td><td>110&nbsp;W</td><td>0,5&nbsp;A</td><td>0,11&nbsp;kW·h</td></tr><tr><td>Reșou</td><td>1100&nbsp;W</td><td>5&nbsp;A</td><td>1,1&nbsp;kW·h</td></tr><tr><td>Fierbător</td><td>2200&nbsp;W</td><td>10&nbsp;A</td><td>2,2&nbsp;kW·h</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: prelungitorul supraîncărcat", enunt: `Pe un prelungitor scrie „maximum 10&nbsp;A”. La el se conectează un fierbător de 2200&nbsp;W și un calorifer electric de 1100&nbsp;W. Tensiunea este de 220&nbsp;V. Rezistă prelungitorul?`,
      seDa: [`<i>P</i><sub>1</sub> = 2200&nbsp;W`, `<i>P</i><sub>2</sub> = 1100&nbsp;W`, `${q("U")} = 220&nbsp;V`], si: [`datele sunt în SI`],
      pasi: [`Aparatele sunt legate în paralel, deci au aceeași tensiune, iar curenții se adună.`, `<i>I</i><sub>1</sub> = ${fr(`<i>P</i><sub>1</sub>`, `${q("U")}`)} = ${fr(`2200`, `220`)}&nbsp;A = 10&nbsp;A; <i>I</i><sub>2</sub> = ${fr(`<i>P</i><sub>2</sub>`, `${q("U")}`)} = ${fr(`1100`, `220`)}&nbsp;A = 5&nbsp;A`, `${q("I")} = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> = 15&nbsp;A > 10&nbsp;A`, `Căldura degajată crește cu pătratul curentului: de (15 : 10)² = 2,25 ori mai mult decât la limită. Izolația se poate topi și poate lua foc.`], r: `nu, curentul ar fi de 15&nbsp;A` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât costă ceaiul", enunt: `Un fierbător de 2200&nbsp;W funcționează câte 6&nbsp;minute pe zi. Câtă energie consumă în 30 de zile și cât costă ea, dacă 1&nbsp;kW·h costă 4&nbsp;lei? (Prețul este ales pentru calcul; pe cel real îl găsești pe factură.)`,
      seDa: [`${q("P")} = 2200&nbsp;W`, `${q("t")} = 30 × 6&nbsp;min = 180&nbsp;min`], si: [`${q("t")} = 10&nbsp;800&nbsp;s`],
      pasi: [`${q("Lc")} = ${q("P")}${q("t")} = 2200 × 10&nbsp;800&nbsp;J = 23&nbsp;760&nbsp;000&nbsp;J`, `În kilowatt-ore: ${q("Lc")} = 2,2&nbsp;kW × 3&nbsp;h = 6,6&nbsp;kW·h`, `Costul: 6,6 × 4 = 26,4&nbsp;lei`], r: `${q("Lc")} ≈ 23,8&nbsp;MJ = 6,6&nbsp;kW·h; 26,4&nbsp;lei` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce se încălzește cablul", enunt: `Un prelungitor de 25&nbsp;m are două fire de cupru, fiecare cu aria secțiunii de 1,5&nbsp;mm². Prin el trece un curent de 10&nbsp;A. Determină rezistența firelor, tensiunea pierdută pe ele și puterea degajată sub formă de căldură (${q("rho")} = 1,7·10<sup>−8</sup>&nbsp;Ω·m).`,
      seDa: [`${q("lf")} = 2 × 25&nbsp;m = 50&nbsp;m`, `${q("Sf")} = 1,5&nbsp;mm²`, `${q("I")} = 10&nbsp;A`], si: [`${q("Sf")} = 1,5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`${q("Rr")} = ${q("rho")}${fr(`${q("lf")}`, `${q("Sf")}`)} = 1,7·10<sup>−8</sup> × ${fr(`50`, `1,5·10<sup>−6</sup>`)}&nbsp;Ω ≈ 0,57&nbsp;Ω`, `<i>U</i><sub>1</sub> = ${q("I")}${q("Rr")} = 10 × 0,57&nbsp;V = 5,7&nbsp;V`, `${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = 100 × 0,57&nbsp;W = 57&nbsp;W`, `Când prelungitorul este înfășurat pe tambur, căldura nu are pe unde ieși. De aceea, la consumatori puternici, el se desfășoară complet.`], r: `${q("Rr")} ≈ 0,57&nbsp;Ω; <i>U</i><sub>1</sub> ≈ 5,7&nbsp;V; ${q("P")} ≈ 57&nbsp;W` },
    { t: "exemplu", titlu: "Problemă rezolvată: pornirea automobilului", enunt: `Un acumulator are tensiunea electromotoare de 12,6&nbsp;V și rezistența interioară de 0,02&nbsp;Ω. La pornirea motorului dă un curent de 150&nbsp;A. Ce tensiune rămâne la borne? Ce curent ar trece la scurtcircuit?`,
      seDa: [`${q("emf")} = 12,6&nbsp;V`, `${q("rin")} = 0,02&nbsp;Ω`, `${q("I")} = 150&nbsp;A`], si: [`datele sunt în SI`],
      pasi: [`${q("U")} = ${q("emf")} − ${q("I")}${q("rin")} = 12,6 − 150 × 0,02 = 9,6&nbsp;V`, `${q("Isc")} = ${fr(`${q("emf")}`, `${q("rin")}`)} = ${fr(`12,6`, `0,02`)}&nbsp;A = 630&nbsp;A`, `Un asemenea curent topește o cheie metalică. De aceea bornele acumulatorului nu se unesc niciodată cu un obiect metalic.`], r: `${q("U")} = 9,6&nbsp;V; ${q("Isc")} = 630&nbsp;A` },
    { t: "ret", titlu: "Reține", h: `<p>${q("I")} = ${fr(q("U"), q("Rr"))}; ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}. În serie: ${q("Rsr")} = ${q("R1")} + ${q("R2")} + …; în paralel: 1/${q("Rpl")} = 1/${q("R1")} + 1/${q("R2")} + …</p><p>${q("Lc")} = ${q("I")}${q("U")}${q("t")}; ${q("P")} = ${q("I")}${q("U")}; ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}.</p><p>${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}; ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}; ${q("Isc")} = ${fr(q("emf"), q("rin"))}; ${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}; ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.</p>` },
    { t: "marimi", lista: ["I", "U", "Rr", "rho", "lf", "Sf", "Rsr", "Rpl", "Lc", "P", "Qj", "emf", "rin", "ui", "Isc", "Pmax", "eta"] },
    { t: "concepte", lista: ["porțiune omogenă", "legea lui Ohm pentru o porțiune de circuit", "rezistența electrică", "rezistivitatea", "rezistor", "gruparea în serie", "gruparea în paralel", "rezistența echivalentă", "lucrul curentului", "puterea curentului", "legea lui Joule", "legea lui Ohm pentru circuitul întreg", "rezistența interioară", "scurtcircuit", "randamentul circuitului"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Tensiunea la capetele unui rezistor a crescut de 3 ori. Cum s-a schimbat intensitatea curentului prin el?", opt: ["A crescut de 3 ori", "A scăzut de 3 ori", "A crescut de 9 ori", "Nu s-a schimbat"], c: 0, ex: "Rezistența rămâne aceeași, iar I = U/R crește proporțional cu U." },
    { id: "q2", tip: "af", text: "Rezistența unui conductor depinde de tensiunea aplicată la capetele lui.", c: false, ex: "Fals. Rezistența depinde de substanță, de dimensiunile conductorului și de temperatură: R = ρl/S." },
    { id: "q3", tip: "unic", text: "Un fir cu rezistența R este tăiat în două jumătăți egale, care sunt legate apoi în paralel. Care este rezistența grupării?", opt: ["R/2", "R/4", "2R", "R"], c: 1, ex: "Fiecare jumătate are R/2, iar două rezistențe egale în paralel dau (R/2)/2 = R/4." },
    { id: "q4", tip: "mult", text: "Ce este adevărat pentru gruparea în serie a rezistoarelor?", opt: ["Intensitatea curentului este aceeași prin toate rezistoarele", "Tensiunile pe rezistoare se adună", "Rezistența echivalentă este mai mare decât fiecare rezistență", "Tensiunea este aceeași pe toate rezistoarele"], c: [0, 1, 2], ex: "Tensiunea este aceeași la gruparea în paralel, nu în serie." },
    { id: "q5", tip: "comp", text: "Trei rezistoare de câte 6&nbsp;Ω legate în paralel au rezistența echivalentă de ___ Ω.", num: true, c: [2], ex: "Pentru n rezistoare identice în paralel: Rp = R/n = 6/3 = 2&nbsp;Ω." },
    { id: "q6", tip: "unic", text: "Cu câți jouli este egal 1&nbsp;kW·h?", opt: ["1000&nbsp;J", "3600&nbsp;J", s("3,6", 6, "J"), s("3,6", 5, "J")], c: 2, ex: `1&nbsp;kW·h = 1000&nbsp;W × 3600&nbsp;s = 3,6${p10(6)}&nbsp;J.` },
    { id: "q7", tip: "unic", text: "Când este maximă puterea dezvoltată de sursă în circuitul exterior?", opt: ["Când R = 0", "Când R = r", "Când R este foarte mare", "Puterea nu depinde de R"], c: 1, ex: "Pmax = ℰ²/(4r) se atinge pentru R = r; randamentul este atunci 50 %." },
    { id: "q8", tip: "af", text: "Intensitatea curentului de scurtcircuit se calculează cu formula Isc = ℰ/r.", c: true, ex: "Adevărat: la scurtcircuit R ≈ 0, deci I = ℰ/(0 + r)." },
    { id: "q9", tip: "pot", text: "Potrivește legea cu formula ei.", st: ["Legea lui Ohm pentru o porțiune de circuit", "Legea lui Joule", "Legea lui Ohm pentru circuitul întreg", "Rezistența conductorului"], dr: ["R = ρl/S", "I = ℰ/(R + r)", "I = U/R", "Q = I²Rt"], c: [2, 3, 1, 0], ex: "Fiecare formulă exprimă una dintre legile studiate în această temă." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "La capetele unui rezistor de 20&nbsp;Ω tensiunea este de 4,8&nbsp;V. Determină intensitatea curentului prin rezistor.",
      cer: [{ l: q("I"), u: "A", v: 0.24 }], indiciu: "Aplică legea lui Ohm pentru o porțiune de circuit.",
      rez: { seDa: [`${q("Rr")} = 20${O}`, `${q("U")} = 4,8&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4,8&nbsp;V", `20${O}`)} = 0,24&nbsp;A`], r: `${q("I")} = 0,24&nbsp;A` } },
    { id: "p2", nivel: 1, text: "Determină rezistența unui fir de cupru cu lungimea de 50&nbsp;m și aria secțiunii de 1&nbsp;mm² (ρ = 1,7·10⁻⁸&nbsp;Ω·m).",
      cer: [{ l: q("Rr"), u: "Ω", v: 0.85 }], indiciu: "Transformă milimetrii pătrați în metri pătrați: 1&nbsp;mm² = 10⁻⁶&nbsp;m².",
      rez: { seDa: [`${q("lf")} = 50&nbsp;m`, `${q("Sf")} = 1&nbsp;mm²`, `${q("rho")} = ${s("1,7", -8, "Ω·m")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = 1,7${p10(-8)} × ${fr("50", `10<sup>−6</sup>`)}${O} = 0,85${O}`], r: `${q("Rr")} = 0,85${O}` } },
    { id: "p3", nivel: 2, text: "Rezistoarele de 6&nbsp;Ω și 12&nbsp;Ω sunt legate în paralel și conectate la tensiunea de 12&nbsp;V. Determină rezistența echivalentă, intensitatea curentului total și curentul prin rezistorul de 6&nbsp;Ω.",
      cer: [{ l: q("Rpl"), u: "Ω", v: 4 }, { l: q("I"), u: "A", v: 3 }, { l: q("I1"), u: "A", v: 2 }], indiciu: "Pentru două rezistoare în paralel: Rp = R₁R₂/(R₁ + R₂). Tensiunea este aceeași pe ambele.",
      rez: { seDa: [`${q("R1")} = 6${O}`, `${q("R2")} = 12${O}`, `${q("U")} = 12&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${q("Rpl")} = ${fr(`${q("R1")}${q("R2")}`, `${q("R1")} + ${q("R2")}`)} = ${fr("6 × 12", "18")}${O} = 4${O}`, `${q("I")} = ${fr(q("U"), q("Rpl"))} = ${fr("12", "4")}&nbsp;A = 3&nbsp;A`, `${q("I1")} = ${fr(q("U"), q("R1"))} = ${fr("12", "6")}&nbsp;A = 2&nbsp;A (iar prin al doilea: 1&nbsp;A)`], r: `${q("Rpl")} = 4${O}; ${q("I")} = 3&nbsp;A; ${q("I1")} = 2&nbsp;A` } },
    { id: "p4", nivel: 2, text: "Un reșou are puterea de 1100&nbsp;W la tensiunea de 220&nbsp;V. Determină intensitatea curentului, rezistența spiralei și cantitatea de căldură degajată în 10&nbsp;min.",
      cer: [{ l: q("I"), u: "A", v: 5 }, { l: q("Rr"), u: "Ω", v: 44 }, { l: q("Qj"), u: "kJ", v: 660 }], indiciu: "I = P/U; R = U/I; Q = Pt.",
      rez: { seDa: [`${q("P")} = 1100&nbsp;W`, `${q("U")} = 220&nbsp;V`, `${q("t")} = 10&nbsp;min`], si: [`${q("t")} = 600&nbsp;s`], pasi: [`${q("I")} = ${fr(q("P"), q("U"))} = ${fr("1100", "220")}&nbsp;A = 5&nbsp;A`, `${q("Rr")} = ${fr(q("U"), q("I"))} = ${fr("220", "5")}${O} = 44${O}`, `${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} = 25 × 44 × 600&nbsp;J = 660&nbsp;000&nbsp;J = 660&nbsp;kJ`], r: `${q("I")} = 5&nbsp;A; ${q("Rr")} = 44${O}; ${q("Qj")} = 660&nbsp;kJ` } },
    { id: "p5", nivel: 2, text: "O sursă cu tensiunea electromotoare de 4,5&nbsp;V și rezistența interioară de 0,5&nbsp;Ω alimentează un bec cu rezistența de 8,5&nbsp;Ω. Determină intensitatea curentului și tensiunea la bornele sursei.",
      cer: [{ l: q("I"), u: "A", v: 0.5 }, { l: q("U"), u: "V", v: 4.25 }], indiciu: "Aplică legea lui Ohm pentru circuitul întreg, apoi U = IR.",
      rez: { seDa: [`${q("emf")} = 4,5&nbsp;V`, `${q("rin")} = 0,5${O}`, `${q("Rr")} = 8,5${O}`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("4,5", "8,5 + 0,5")}&nbsp;A = 0,5&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 0,5 × 8,5 = 4,25&nbsp;V`], r: `${q("I")} = 0,5&nbsp;A; ${q("U")} = 4,25&nbsp;V` } },
    { id: "p6", nivel: 3, text: "Când la o sursă este conectat un rezistor de 4&nbsp;Ω, curentul este de 1&nbsp;A, iar când rezistorul este înlocuit cu unul de 9&nbsp;Ω, curentul devine 0,5&nbsp;A. Determină tensiunea electromotoare, rezistența interioară și intensitatea curentului de scurtcircuit.",
      cer: [{ l: q("emf"), u: "V", v: 5 }, { l: q("rin"), u: "Ω", v: 1 }, { l: q("Isc"), u: "A", v: 5 }], indiciu: "Scrie legea lui Ohm pentru circuitul întreg în ambele cazuri și egalează expresiile lui ℰ.",
      rez: { seDa: [`${q("R1")} = 4${O}; ${q("I1")} = 1&nbsp;A`, `${q("R2")} = 9${O}; ${q("I2")} = 0,5&nbsp;A`], si: ["datele sunt în SI"], pasi: [`${q("emf")} = ${q("I1")}(${q("R1")} + ${q("rin")}) = ${q("I2")}(${q("R2")} + ${q("rin")})`, `1 × (4 + r) = 0,5 × (9 + r) ⇒ 4 + r = 4,5 + 0,5r ⇒ 0,5r = 0,5 ⇒ ${q("rin")} = 1${O}`, `${q("emf")} = 1 × (4 + 1) = 5&nbsp;V; &nbsp; ${q("Isc")} = ${fr(q("emf"), q("rin"))} = 5&nbsp;A`], r: `${q("emf")} = 5&nbsp;V; ${q("rin")} = 1${O}; ${q("Isc")} = 5&nbsp;A` } }
  ]
};

/* ===================== 5.3 ===================== */
T["5-3"] = {
  intro: "Cântarul din magazin, termometrul din farmacie, cronometrul de la ora de sport: tot mai multe aparate de măsurat afișează direct cifrele. La fizică cel mai des folosit este multimetrul digital. Afli ce avantaje au aparatele digitale și ce reguli trebuie să respecți ca să măsori corect și fără să strici aparatul.",
  invata: [
    { t: "fig", id: "foto-digitale", foto: "img/t53-aparate.webp", alt: "Un cântar de bucătărie, un termometru medical, un cronometru și un tensiometru, toate cu ecran", cap: "Aparate digitale din viața de zi cu zi (imagine ilustrativă, valorile sunt exemple). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13.4, y: 46.3, t: "Cântarul", d: "Arată masa în grame. Rezoluția obișnuită este de 1&nbsp;g.", k: ["a"] },
        { x: 41.1, y: 62.2, t: "Termometrul", d: "Un senzor din vârf își schimbă rezistența odată cu temperatura, iar un circuit electronic calculează temperatura.", k: ["a"] },
        { x: 51.3, y: 62.2, t: "Cronometrul", d: "Arată sutimi de secundă, dar degetul care apasă întârzie cu 0,1–0,2&nbsp;s. Multe cifre nu înseamnă întotdeauna precizie mare.", k: ["a"] },
        { x: 75.1, y: 68.8, t: "Tensiometrul", d: "Arată presiunea sângelui, cea maximă și cea minimă, și pulsul.", k: ["a"] }
      ] },
    { t: "p", h: `Aparatele <b>digitale</b> transformă automat valoarea măsurată, care se schimbă continuu, într-un număr afișat pe ecran. Rezultatul ajunge în memoria aparatului, iar un bloc electronic stabilește ce cifră și în ce loc trebuie aprinsă pe ecran.` },
    { t: "fig", id: "foto-ac", foto: "img/t53-ac.webp", alt: "Un voltmetru vechi cu ac și un multimetru digital, unul lângă altul", cap: "Aceeași tensiune, citită pe un aparat cu ac și pe unul digital (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 52.9, t: "Aparatul cu ac", d: "Trebuie să citești poziția acului între două diviziuni. Aici se poate spune doar „circa 6,4&nbsp;V”.", k: ["ac"] },
        { x: 63.2, y: 44.3, t: "Aparatul digital", d: "Arată direct 6,42&nbsp;V. Nu apar erori de citire.", k: ["dig"] },
        { x: 26.2, y: 51.9, t: "Paralaxa", d: "Dacă privești acul din lateral, îl vezi în alt loc de pe scală. De aceea unele aparate au sub scală o oglindă: citești când acul își acoperă imaginea.", k: ["p"] }
      ] },
    { t: "def", titlu: "Avantajele aparatelor digitale", h: `<p>1) <b>Citirea este obiectivă și comodă</b>: aparatul nu are scală, deci dispar erorile de citire și de paralaxă.</p><p>2) <b>Precizia este mare</b> și crește cu numărul de cifre afișate.</p><p>3) <b>Măsurarea este rapidă</b>, până la sute de măsurări pe secundă.</p><p>4) Rezultatele se pot <b>transmite la distanță</b> și la calculator, unde se prelucrează cu programe speciale.</p>` },
    { t: "p", h: `<b>Multimetrul</b> digital măsoară tensiunea și intensitatea curentului continuu și alternativ, rezistența, uneori și capacitatea; poate testa diodele și semnalizează sonor un circuit întreg. Cu un <b>comutator rotativ</b> alegi mărimea măsurată și <b>domeniul</b> (diapazonul), adică valoarea maximă pe care o poate măsura aparatul în poziția dată.` },
    { t: "fig", id: "foto-multimetru", foto: "img/t53-multimetru.webp", alt: "Un multimetru digital galben, cu ecran, comutator rotativ și trei borne; în stânga legat ca ampermetru, în dreapta ca voltmetru", cap: "Multimetrul digital și legarea lui în circuit. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40.6, y: 26.5, t: "Ecranul", d: "Afișează valoarea măsurată. Cifra „1” în stânga arată că valoarea depășește domeniul ales, iar semnul „−” arată că sondele sunt legate invers.", k: ["ecr"] },
        { x: 43.5, y: 64.8, t: "Comutatorul", d: "Alege mărimea (V⎓ tensiune continuă, V~ tensiune alternativă, A⎓ intensitate, Ω rezistență) și domeniul de măsurare. OFF oprește aparatul.", k: ["com"] },
        { x: 50.0, y: 84.7, t: "Bornele", d: "Sonda neagră intră în borna COM, cea roșie în borna VΩmA. Pentru curenți mari sonda roșie se mută în borna 10A.", k: ["borne"] },
        { x: 6.0, y: 23.8, t: "Ca ampermetru", d: "Multimetrul se leagă în serie, după ce circuitul a fost întrerupt în acel loc.", k: ["a"] },
        { x: 89.3, y: 7.9, t: "Ca voltmetru", d: "Multimetrul se leagă în paralel cu porțiunea de circuit pe care măsori tensiunea.", k: ["v"] }
      ] },
    { t: "def", titlu: "Regulile de măsurare a tensiunii", h: `<p>1) Alege sectorul tensiunii continue (V⎓) sau alternative (V~).</p><p>2) Dacă nu știi cât de mare este tensiunea, începe cu <b>domeniul cel mai mare</b> și coboară apoi spre cel potrivit.</p><p>3) Leagă sondele <b>în paralel</b> cu porțiunea de circuit. La tensiunea continuă respectă polaritatea: altfel pe ecran apare semnul minus.</p><p><b>Nu atinge părțile metalice ale sondelor</b> și verifică dacă izolația lor nu este deteriorată.</p>` },
    { t: "fig", id: "foto-bat-masura", foto: "img/t53-baterie.webp", alt: "Două mâini ating cu sondele capetele unei baterii", cap: "Măsurăm tensiunea unei baterii (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 31.1, t: "Sonda roșie", d: "Atinge borna pozitivă.", k: ["r"] },
        { x: 81.1, y: 24.5, t: "Sonda neagră", d: "Atinge borna negativă. Dacă le schimbi între ele, pe ecran apare semnul minus.", k: ["n"] },
        { x: 21.6, y: 45.6, t: "Degetele", d: "Rămân pe partea din plastic, în spatele gulerului. Vârful metalic nu se atinge niciodată, mai ales la tensiuni mari.", k: ["dg"] },
        { x: 38.3, y: 9.5, t: "Ecranul", d: "O baterie nouă de 1,5&nbsp;V arată de obicei puțin mai mult, circa 1,6&nbsp;V.", k: ["ecr"] }
      ] },
    { t: "def", titlu: "Regulile de măsurare a intensității curentului", h: `<p>1) Alege sectorul A⎓ sau A~ și domeniul cel mai mare, dacă nu știi valoarea curentului.</p><p>2) Întrerupe circuitul și leagă multimetrul <b>în serie</b> cu consumatorul.</p><p><b>Nu lega niciodată multimetrul în regim de ampermetru direct la bornele bateriei sau la priză</b>: rezistența lui este foarte mică și se produce un scurtcircuit.</p>` },
    { t: "def", titlu: "Regulile de măsurare a rezistenței", h: `<p>1) Alege sectorul Ω și domeniul în care se află valoarea aproximativă a rezistenței; dacă ecranul arată „1”, treci la un domeniu mai mare.</p><p>2) <b>Deconectează sursa</b> circuitului și desfă un capăt al rezistorului, ca celelalte elemente să nu influențeze rezultatul.</p><p>3) Nu atinge concomitent cu degetele ambele sonde și capetele rezistorului: aparatul ar măsura gruparea în paralel a rezistorului cu corpul tău.</p>` },
    { t: "fig", id: "foto-rez-masura", foto: "img/t53-rezistor.webp", alt: "Un rezistor cu inele colorate, atins la capete de două sonde", cap: "Măsurăm un rezistor scos din circuit (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.9, y: 39.7, t: "Inelele colorate", d: "Maro = 1, negru = 0, roșu = două zerouri: 10 × 100 = 1000&nbsp;Ω. Inelul auriu arată abaterea admisă, ±5&nbsp;%.", k: ["cod"] },
        { x: 30.5, y: 68.8, t: "Capetele libere", d: "Rezistorul nu este legat la nimic. În circuit s-ar măsura și celelalte elemente legate în paralel cu el.", k: ["l"] },
        { x: 37.0, y: 13.5, t: "Ecranul", d: "0,998&nbsp;kΩ = 998&nbsp;Ω: valoarea se află în limitele admise.", k: ["ecr"] }
      ] },
    { t: "sim", nume: "multimetru" },
    { t: "stop", q: "Vrei să măsori tensiunea unei baterii pe care scrie 1,5&nbsp;V. Multimetrul are domeniile 200&nbsp;mV, 2&nbsp;V, 20&nbsp;V și 200&nbsp;V. Ce domeniu alegi?",
      opt: ["200&nbsp;mV", "2&nbsp;V", "20&nbsp;V", "200&nbsp;V"], c: 1,
      ex: "Domeniul de 2&nbsp;V cuprinde valoarea de 1,5&nbsp;V și dă cele mai multe cifre după virgulă, adică precizia cea mai mare.",
      indiciu: "Alege cel mai mic domeniu care este totuși mai mare decât valoarea măsurată." },
    { t: "p", h: `<b>Rezoluția</b> unui aparat digital este cea mai mică schimbare a valorii pe care o poate arăta: o unitate a ultimei cifre. De exemplu, pe domeniul de 20&nbsp;V un multimetru cu patru cifre arată 12,48&nbsp;V, iar rezoluția este 0,01&nbsp;V. Producătorul indică eroarea aparatului sub forma ±(a&nbsp;% din valoarea citită + n unități ale ultimei cifre).` },
    { t: "exemplu", titlu: "Problemă rezolvată: eroarea multimetrului", enunt: "Pe domeniul de 20&nbsp;V multimetrul afișează 12,48&nbsp;V. În instrucțiunea lui scrie că eroarea este ±(0,5&nbsp;% + 2 cifre). Determină eroarea absolută a măsurării și scrie rezultatul.",
      seDa: ["U = 12,48&nbsp;V", "a = 0,5&nbsp;%", "n = 2; rezoluția 0,01&nbsp;V"], si: ["datele sunt în SI"],
      pasi: ["Partea procentuală: 0,005 × 12,48&nbsp;V ≈ 0,062&nbsp;V", "Cele 2 unități ale ultimei cifre: 2 × 0,01&nbsp;V = 0,02&nbsp;V", "ΔU ≈ 0,062 + 0,02 ≈ 0,08&nbsp;V"], r: "U = (12,48 ± 0,08)&nbsp;V" },
    { t: "ext", titlu: "Pentru curioși", h: "Multimetrele obișnuite din școală au trei cifre și jumătate: pot afișa cel mult 1999 de unități, de aceea domeniile lor sunt 200&nbsp;mV, 2&nbsp;V, 20&nbsp;V, 200&nbsp;V. Rezistența interioară a unui multimetru în regim de voltmetru este de circa 10&nbsp;MΩ, iar în regim de ampermetru de câțiva ohmi sau chiar mai puțin, pe domeniile mari." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: aparatele digitale și rezoluția lor</b> <table class="tab"><tr><th>Aparatul</th><th>Ce măsoară</th><th>Rezoluția obișnuită</th></tr><tr><td>Cântarul de bucătărie</td><td>masa</td><td>1&nbsp;g</td></tr><tr><td>Termometrul medical</td><td>temperatura</td><td>0,1&nbsp;°C</td></tr><tr><td>Cronometrul</td><td>timpul</td><td>0,01&nbsp;s</td></tr><tr><td>Tensiometrul</td><td>presiunea sângelui</td><td>1&nbsp;mmHg</td></tr><tr><td>Multimetrul, pe domeniul de 20&nbsp;V</td><td>tensiunea</td><td>0,01&nbsp;V</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce contează domeniul", enunt: `Tensiunea aceleiași baterii este măsurată pe două domenii: pe 2&nbsp;V multimetrul arată 1,523&nbsp;V, iar pe 200&nbsp;V arată 1,5&nbsp;V. Eroarea aparatului este ±(0,5&nbsp;% + 2 cifre). Compară erorile celor două măsurări.`,
      seDa: [`<i>U</i><sub>1</sub> = 1,523&nbsp;V`, `<i>U</i><sub>2</sub> = 1,5&nbsp;V`], si: [`datele sunt în SI`],
      pasi: [`Pe domeniul de 2&nbsp;V rezoluția este 0,001&nbsp;V: Δ<i>U</i><sub>1</sub> = 0,005 × 1,523 + 2 × 0,001 ≈ 0,01&nbsp;V`, `Pe domeniul de 200&nbsp;V rezoluția este 0,1&nbsp;V: Δ<i>U</i><sub>2</sub> = 0,005 × 1,5 + 2 × 0,1 ≈ 0,2&nbsp;V`, `Eroarea este de circa 20 de ori mai mare pe domeniul nepotrivit.`], r: `<i>U</i><sub>1</sub> = (1,52 ± 0,01)&nbsp;V; <i>U</i><sub>2</sub> = (1,5 ± 0,2)&nbsp;V` },
    { t: "exemplu", titlu: "Problemă rezolvată: verificăm o baterie veche", enunt: `Un multimetru arată la bornele unei baterii 1,50&nbsp;V. Când la baterie se leagă un rezistor de 10&nbsp;Ω, multimetrul arată 1,25&nbsp;V. Ce rezistență interioară are bateria? (Curentul prin voltmetru se neglijează.)`,
      seDa: [`${q("emf")} = 1,50&nbsp;V`, `${q("U")} = 1,25&nbsp;V`, `${q("Rr")} = 10&nbsp;Ω`], si: [`datele sunt în SI`],
      pasi: [`Fără consumator voltmetrul arată practic tensiunea electromotoare: ${q("emf")} = 1,50&nbsp;V.`, `${q("I")} = ${fr(`${q("U")}`, `${q("Rr")}`)} = ${fr(`1,25`, `10`)}&nbsp;A = 0,125&nbsp;A`, `<i>r</i> = ${fr(`${q("emf")} − ${q("U")}`, `${q("I")}`)} = ${fr(`0,25`, `0,125`)}&nbsp;Ω = 2&nbsp;Ω`, `O baterie nouă are rezistența interioară de câteva zecimi de ohm. De aceea o baterie se verifică cu un consumator legat, nu în gol.`], r: `<i>r</i> = 2&nbsp;Ω` },
    { t: "exemplu", titlu: "Problemă rezolvată: este bun rezistorul?", enunt: `Inelele colorate ale unui rezistor sunt maro, negru, roșu și auriu, adică 10 × 100&nbsp;Ω cu abaterea admisă de ±5&nbsp;%. Pe domeniul de 2&nbsp;kΩ multimetrul arată 0,998. Este bun rezistorul?`,
      seDa: [`<i>R</i><sub>n</sub> = 1000&nbsp;Ω`, `abaterea ±5&nbsp;%`, `<i>R</i><sub>m</sub> = 0,998&nbsp;kΩ`], si: [`<i>R</i><sub>m</sub> = 998&nbsp;Ω`],
      pasi: [`Abaterea admisă: 0,05 × 1000&nbsp;Ω = 50&nbsp;Ω, deci rezistența poate fi între 950&nbsp;Ω și 1050&nbsp;Ω.`, `Abaterea reală: 1000 − 998 = 2&nbsp;Ω, adică 0,2&nbsp;%.`], r: `da, abaterea este de numai 0,2&nbsp;%` },
    { t: "ret", titlu: "Reține", h: "<p>Ampermetrul se leagă în serie, voltmetrul în paralel. Începe cu domeniul cel mai mare, apoi alege-l pe cel mai mic care cuprinde valoarea. Rezistența se măsoară cu sursa deconectată.</p><p>Sonda neagră în COM, cea roșie în VΩmA (sau în 10A pentru curenți mari). „1” pe ecran înseamnă depășirea domeniului, „−” înseamnă polaritate inversă.</p>" },
    { t: "marimi", lista: ["U", "I", "Rr", "RA", "RV"] },
    { t: "concepte", lista: ["aparat digital", "multimetru", "comutator rotativ", "domeniul de măsurare", "borna COM", "rezoluția"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "În ce bornă a multimetrului se introduce sonda neagră?", opt: ["10A", "COM", "VΩmA", "În oricare"], c: 1, ex: "Sonda neagră se pune întotdeauna în borna comună COM." },
    { id: "q2", tip: "af", text: "La măsurarea intensității curentului multimetrul se leagă în paralel cu consumatorul.", c: false, ex: "Fals. Ca ampermetru, multimetrul se leagă în serie; legat în paralel ar scurtcircuita consumatorul." },
    { id: "q3", tip: "unic", text: "Nu știi cât de mare este tensiunea pe care o măsori. Ce domeniu alegi la început?", opt: ["Cel mai mic", "Pe cel din mijloc", "Cel mai mare", "Nu contează"], c: 2, ex: "Începi cu domeniul cel mai mare, ca să nu suprasolicitezi aparatul, apoi cobori la cel potrivit." },
    { id: "q4", tip: "unic", text: "Ecranul multimetrului arată doar cifra „1” în stânga. Ce înseamnă aceasta?", opt: ["Valoarea măsurată este 1", "Valoarea depășește domeniul ales", "Bateria multimetrului este descărcată", "Sondele sunt legate invers"], c: 1, ex: "Trebuie trecut la un domeniu mai mare." },
    { id: "q5", tip: "af", text: "Rezistența unui rezistor din circuit se măsoară după ce sursa a fost deconectată.", c: true, ex: "Adevărat. Altfel curentul sursei falsifică rezultatul și poate strica aparatul." },
    { id: "q6", tip: "mult", text: "Care sunt avantajele aparatelor de măsurat digitale?", opt: ["Citire obiectivă, fără erori de citire de pe scală", "Precizie mare", "Viteză mare și transmiterea datelor la calculator", "Nu au nevoie de alimentare"], c: [0, 1, 2], ex: "Aparatele digitale au nevoie de o sursă de alimentare, de obicei o baterie." },
    { id: "q7", tip: "unic", text: "La măsurarea unei tensiuni continue ecranul arată „−4,52”. Ce s-a întâmplat?", opt: ["Tensiunea este alternativă", "Sondele sunt legate invers", "Domeniul este prea mic", "Rezistorul este ars"], c: 1, ex: "Valoarea este corectă, doar polaritatea sondelor este inversă: tensiunea este 4,52&nbsp;V." },
    { id: "q8", tip: "comp", text: "Voltmetrul se leagă în ___ cu porțiunea de circuit pe care măsori tensiunea.", c: ["paralel"], ex: "În paralel: voltmetrul are aceeași tensiune ca porțiunea studiată." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea măsurată cu semnul de pe comutatorul multimetrului.", st: ["Tensiunea continuă", "Tensiunea alternativă", "Intensitatea curentului continuu", "Rezistența"], dr: ["Ω", "A⎓", "V~", "V⎓"], c: [3, 2, 1, 0], ex: "Linia dreaptă (⎓) înseamnă curent continuu, unda (~) curent alternativ." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pe domeniul de 2&nbsp;V multimetrul afișează 1,523. Care este rezoluția aparatului pe acest domeniu, în milivolți?",
      cer: [{ l: "rezoluția", u: "mV", v: 1 }], indiciu: "Rezoluția este o unitate a ultimei cifre afișate.",
      rez: { seDa: ["U = 1,523&nbsp;V"], si: ["1&nbsp;mV = 0,001&nbsp;V"], pasi: ["Ultima cifră reprezintă miimile de volt, deci cea mai mică schimbare afișată este 0,001&nbsp;V = 1&nbsp;mV."], r: "Rezoluția este 1&nbsp;mV" } },
    { id: "p2", nivel: 1, text: "Pe domeniul de 200&nbsp;mA multimetrul afișează 45,6. Scrie intensitatea curentului în amperi.",
      cer: [{ l: q("I"), u: "A", v: 0.0456 }], indiciu: "1&nbsp;mA = 0,001&nbsp;A.",
      rez: { seDa: [`${q("I")} = 45,6&nbsp;mA`], si: [`${q("I")} = 45,6 × 0,001&nbsp;A`], pasi: [`${q("I")} = 0,0456&nbsp;A`], r: `${q("I")} = 0,0456&nbsp;A` } },
    { id: "p3", nivel: 2, text: "Pe un rezistor de 150&nbsp;Ω voltmetrul arată 4,50&nbsp;V. Ce curent trece prin rezistor, în miliamperi, și care este cel mai potrivit dintre domeniile 20&nbsp;mA, 200&nbsp;mA și 10&nbsp;A pentru a-l măsura?",
      cer: [{ l: q("I"), u: "mA", v: 30 }], indiciu: "I = U/R; alege cel mai mic domeniu care cuprinde valoarea.",
      rez: { seDa: [`${q("Rr")} = 150${O}`, `${q("U")} = 4,5&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4,5", "150")}&nbsp;A = 0,03&nbsp;A = 30&nbsp;mA`, "Domeniul de 20&nbsp;mA este depășit, deci se alege domeniul de 200&nbsp;mA."], r: `${q("I")} = 30&nbsp;mA; domeniul de 200&nbsp;mA` } },
    { id: "p4", nivel: 2, text: "Pe domeniul de 20&nbsp;V multimetrul arată 9,36&nbsp;V. Eroarea aparatului este ±(0,8&nbsp;% + 3 cifre). Determină eroarea absolută a măsurării.",
      cer: [{ l: "ΔU", u: "V", v: 0.105, tol: 0.06 }], indiciu: "Adună partea procentuală din valoarea citită cu 3 unități ale ultimei cifre (0,01&nbsp;V).",
      rez: { seDa: ["U = 9,36&nbsp;V", "a = 0,8&nbsp;%; n = 3"], si: ["rezoluția: 0,01&nbsp;V"], pasi: ["0,008 × 9,36&nbsp;V ≈ 0,075&nbsp;V", "3 × 0,01&nbsp;V = 0,03&nbsp;V", "ΔU ≈ 0,075 + 0,03 ≈ 0,105&nbsp;V ≈ 0,1&nbsp;V"], r: "U = (9,36 ± 0,11)&nbsp;V" } },
    { id: "p5", nivel: 2, text: "Pe domeniul de 2&nbsp;kΩ multimetrul arată 0,470 la măsurarea unui rezistor. Ce rezistență are acesta și ce curent va trece prin el la tensiunea de 9&nbsp;V?",
      cer: [{ l: q("Rr"), u: "Ω", v: 470 }, { l: q("I"), u: "mA", v: 19.15, tol: 0.02 }], indiciu: "Pe domeniul de 2&nbsp;kΩ valoarea afișată este în kiloohmi.",
      rez: { seDa: [`${q("Rr")} = 0,470&nbsp;kΩ`, `${q("U")} = 9&nbsp;V`], si: [`${q("Rr")} = 470${O}`], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("9", "470")}&nbsp;A ≈ 0,0191&nbsp;A ≈ 19,1&nbsp;mA`], r: `${q("Rr")} = 470${O}; ${q("I")} ≈ 19,1&nbsp;mA` } },
    { id: "p6", nivel: 3, text: "Un elev măsoară un rezistor de 47&nbsp;kΩ ținând cu degetele ambele sonde lipite de capetele lui. Rezistența corpului dintre mâini este de circa 100&nbsp;kΩ. Ce valoare arată multimetrul?",
      cer: [{ l: q("Rr") + "′", u: "kΩ", v: 31.97, tol: 0.02 }], indiciu: "Rezistorul și corpul formează o grupare în paralel.",
      rez: { seDa: [`${q("Rr")} = 47&nbsp;kΩ`, `${sb("R", "c")} = 100&nbsp;kΩ`], si: ["rezistențele se pot lăsa în kΩ"], pasi: [`${q("Rr")}′ = ${fr(`${q("Rr")}${sb("R", "c")}`, `${q("Rr")} + ${sb("R", "c")}`)} = ${fr("47 × 100", "147")}&nbsp;kΩ ≈ 32&nbsp;kΩ`, "Aparatul arată cu aproape o treime mai puțin decât rezistența reală."], r: `${q("Rr")}′ ≈ 32&nbsp;kΩ` } }
  ]
};

/* ===================== 5.4 (e) ===================== */
T["5-4"] = {
  intro: "Instalația electrică a unei clădiri sau circuitul unui telefon nu este un simplu inel: conductoarele se ramifică, iar uneori în ramuri diferite sunt mai multe surse. Cu două reguli simple, teoremele lui Kirchhoff, se pot calcula curenții din orice circuit ramificat.",
  invata: [
    { t: "fig", id: "foto-placa54", foto: "img/t54-placa.webp", alt: "O placă electronică verde cu trasee de cupru, cipuri și rezistoare mici", cap: "O placă electronică este un circuit cu sute de noduri și ramuri (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19.7, y: 35.7, t: "Cipul", d: "Conține milioane de elemente legate între ele.", k: ["a"] },
        { x: 46.1, y: 31.1, t: "Traseele de cupru", d: "Sunt „firele” plăcii. Punctul în care se unesc cel puțin trei trasee este un nod.", k: ["a"] },
        { x: 65.5, y: 62.2, t: "Rezistoarele", d: "Fiecare se află într-o ramură a circuitului. Inginerii calculează curenții cu teoremele lui Kirchhoff, folosind calculatorul.", k: ["a"] }
      ] },
    { t: "def", titlu: "Elementele unui circuit ramificat", h: `<p><b>Nodul</b> este punctul în care se unesc cel puțin trei conductoare. <b>Ramura</b> este porțiunea de circuit dintre două noduri vecine; prin toate elementele unei ramuri trece același curent. <b>Ochiul de rețea</b> este orice contur închis format din ramuri.</p><p>Porțiunea de circuit care conține o sursă se numește <b>neomogenă</b>. Pentru ea legea lui Ohm generalizată este ${q("I")}(${q("Rr")} + ${q("rin")}) = φ<sub>A</sub> − φ<sub>B</sub> + ${q("emf")}.</p>` },
    { t: "fig", id: "foto-kirchhoff", foto: "img/t41-fond.webp", alt: "Circuit ramificat cu două surse, trei rezistoare, nodurile A și B și două ochiuri", cap: "Circuit ramificat cu două surse: două noduri, trei ramuri, două ochiuri distincte. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.9, y: 11.4, t: "Nodul A", d: "În nodul A intră curenții I₁ și I₃ și iese curentul I₂: I₁ + I₃ = I₂. Ecuația pentru nodul B este aceeași, deci nu aduce informație nouă.", k: ["nod"] },
        { x: 24.6, y: 78.8, t: "Ramurile", d: "Sunt trei ramuri între nodurile A și B: cu sursa ℰ₁ și rezistorul R₁, cu rezistorul R₂ și cu sursa ℰ₂ și rezistorul R₃.", k: ["ram"] },
        { x: 34.7, y: 68.8, t: "Ochiurile", d: "Ochiurile I și II sunt parcurse în sensul acelor de ceasornic. Sensul de parcurgere se alege arbitrar, dar se păstrează în tot ochiul.", k: ["och"] },
        { x: 75.1, y: 10.6, t: "Sensurile curenților", d: "Sensurile curenților se aleg la început arbitrar. Dacă din calcul o intensitate iese negativă, curentul real are sens opus.", k: ["i"] }
      ] },
    { t: "def", titlu: "Prima teoremă a lui Kirchhoff", h: `<p><b>Suma algebrică a intensităților curenților care se întâlnesc într-un nod este nulă</b>: Σ${q("I")} = 0. Curenții care intră în nod se iau cu semnul plus, cei care ies, cu semnul minus.</p><p>Teorema exprimă legea conservării sarcinii electrice. Pentru un circuit cu n noduri ea dă n − 1 ecuații independente.</p>` },
    { t: "fig", id: "foto-rau", foto: "img/t54-rau.webp", alt: "Un râu văzut de sus, care se desparte în două brațe în jurul unei insule verzi", cap: "Comparație: râul se desparte în jurul insulei și se unește din nou (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.7, y: 29.8, t: "Aici râul se desparte", d: "Este ca un nod: câtă apă vine într-o secundă, atâta pleacă prin cele două brațe.", k: ["a"] },
        { x: 47.6, y: 63.5, t: "Insula", d: "Cele două brațe sunt ca două ramuri. Prin brațul mai larg trece mai multă apă, la fel cum prin ramura cu rezistență mai mică trece un curent mai mare.", k: ["r"] },
        { x: 79.6, y: 75.4, t: "Aici brațele se unesc", d: "Al doilea nod: debitul devine din nou cel de la început.", k: ["b"] }
      ] },
    { t: "def", titlu: "A doua teoremă a lui Kirchhoff", h: `<p><b>Pentru orice ochi de rețea, suma algebrică a produselor dintre intensitățile curenților și rezistențele ramurilor este egală cu suma algebrică a tensiunilor electromotoare</b> din acest ochi: Σ${q("I")}${q("Rr")} = Σ${q("emf")}.</p><p>Produsul IR se ia cu plus dacă sensul curentului coincide cu sensul de parcurgere a ochiului. ℰ se ia cu plus dacă, la parcurgere, treci prin sursă de la borna negativă la cea pozitivă. Teorema exprimă legea conservării energiei.</p>` },
    { t: "fig", id: "foto-munte54", foto: "img/t54-munte.webp", alt: "Un traseu de munte care pleacă de la o cabană, urcă pe creastă și coboară înapoi", cap: "Comparație: un traseu închis pe munte (imagine ilustrativă, înălțimile sunt un exemplu). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.5, y: 84, t: "Cabana", d: "De aici pornești și aici te întorci. Înălțimea finală este egală cu cea inițială.", k: ["c"] },
        { x: 17.9, y: 39.7, t: "Urcarea", d: "Seamănă cu trecerea prin sursă de la minus la plus: potențialul crește cu ℰ.", k: ["sus"] },
        { x: 47.6, y: 22.8, t: "Creasta", d: "Punctul cel mai înalt corespunde potențialului cel mai mare.", k: ["cr"] },
        { x: 73.3, y: 58.2, t: "Coborârea", d: "Seamănă cu trecerea prin rezistoare în sensul curentului: potențialul scade cu IR. Pe tot ochiul, creșterile și scăderile se compensează.", k: ["jos"] }
      ] },
    { t: "ist", img: "img/savant-kirchhoff.webp", sursa: "Portret ilustrativ", titlu: "Gustav Robert Kirchhoff (1824–1887)", h: "Fizician german. A formulat cele două teoreme în 1845, când era încă student. Mai târziu, împreună cu chimistul Robert Bunsen, a pus bazele analizei spectrale și a descoperit elementele chimice cesiu și rubidiu." },
    { t: "sim", nume: "kirchhoff" },
    { t: "exemplu", titlu: "Problemă rezolvată: circuitul cu două surse", enunt: "În circuitul din figură ℰ₁ = 12&nbsp;V, ℰ₂ = 6&nbsp;V, R₁ = 2&nbsp;Ω, R₂ = 4&nbsp;Ω, R₃ = 2&nbsp;Ω (rezistențele interioare sunt incluse în R₁ și R₃). Determină intensitățile curenților.",
      seDa: [`${sb("ℰ", "1")} = 12&nbsp;V; ${sb("ℰ", "2")} = 6&nbsp;V`, `${q("R1")} = 2${O}; ${q("R2")} = 4${O}; ${sb("R", "3")} = 2${O}`], si: ["datele sunt în SI"],
      pasi: [`Nodul A: ${q("I1")} + ${sb("I", "3")} = ${q("I2")}`, `Ochiul I: ${q("I1")}${q("R1")} + ${q("I2")}${q("R2")} = ${sb("ℰ", "1")} ⇒ 2${q("I1")} + 4${q("I2")} = 12`, `Ochiul II: ${sb("I", "3")}${sb("R", "3")} + ${q("I2")}${q("R2")} = ${sb("ℰ", "2")} ⇒ 2${sb("I", "3")} + 4${q("I2")} = 6`, `Înlocuind ${q("I2")}: 3${q("I1")} + 2${sb("I", "3")} = 6 și 2${q("I1")} + 3${sb("I", "3")} = 3 ⇒ ${q("I1")} = 2,4&nbsp;A; ${sb("I", "3")} = −0,6&nbsp;A; ${q("I2")} = 1,8&nbsp;A`, "Semnul minus arată că prin ramura a treia curentul circulă de sus în jos: sursa ℰ₂ se încarcă."],
      r: `${q("I1")} = 2,4&nbsp;A; ${q("I2")} = 1,8&nbsp;A; ${sb("I", "3")} = 0,6&nbsp;A, în sens opus celui ales` },
    { t: "p", h: `<b>Gruparea surselor.</b> Din teoremele lui Kirchhoff rezultă cum se comportă mai multe surse identice (${q("emf")}, ${q("rin")}) legate împreună la un consumator ${q("Rr")}.` },
    { t: "fig", id: "foto-surse-g", foto: "img/t41-fond.webp", alt: "Trei surse identice legate în serie și trei surse identice legate în paralel, fiecare grupare cu un rezistor", cap: "Surse identice grupate: a) în serie; b) în paralel. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.2, y: 19.8, t: "În serie", d: "n surse identice în serie se comportă ca o sursă cu ℰ de n ori mai mare și cu r de n ori mai mare. Așa se obțin tensiuni mai mari, de exemplu bateria de 4,5&nbsp;V din trei elemente.", k: ["s"] },
        { x: 92.0, y: 18.5, t: "În paralel", d: "m surse identice în paralel au aceeași ℰ, iar rezistența interioară scade de m ori. Curentul de scurtcircuit crește de m ori, deci scurtcircuitul este și mai periculos.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-lanterna", foto: "img/t54-lanterna.webp", alt: "O lanternă tăiată de-a lungul ei, cu trei baterii una după alta", cap: "Trei baterii în serie într-o lanternă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40.2, y: 62.2, t: "Bateriile", d: "Plusul fiecăreia atinge minusul următoarei, iar tensiunile electromotoare se adună.", k: ["b"] },
        { x: 12.6, y: 47.6, t: "Arcul", d: "Apasă bateriile și face contactul electric cu minusul.", k: ["r"] },
        { x: 85.6, y: 39.7, t: "Becul", d: "Primește aproape 4,5&nbsp;V. Curentul se întoarce la minus prin corpul metalic al lanternei.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-extern", foto: "img/t54-extern.webp", alt: "O baterie externă desfăcută, cu patru elemente cilindrice unite prin benzi metalice", cap: "Patru elemente în paralel într-o baterie externă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.8, y: 50.9, t: "Banda din stânga", d: "Unește bornele negative ale celor patru elemente.", k: ["m"] },
        { x: 61.9, y: 50.9, t: "Banda din dreapta", d: "Unește bornele pozitive. Tensiunea rămâne 3,7&nbsp;V, dar fiecare element dă numai un sfert din curent.", k: ["p"] },
        { x: 74.4, y: 39.7, t: "Placa electronică", d: "Ridică tensiunea la 5&nbsp;V și oprește încărcarea la timp. Nu desface o baterie cu litiu: se poate aprinde!", k: ["c"] }
      ] },
    { t: "fbox", titlu: "curentului la gruparea surselor", f: `${q("I")} = ${fr(`n${q("emf")}`, `${q("Rr")} + n${q("rin")}`)} &nbsp;(serie); &nbsp; ${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}/m`)} &nbsp;(paralel)`, q: ["I", "emf", "Rr", "rin"], nota: "În ambele cazuri curentul prin același consumator este mai mare decât cu o singură sursă." },
    { t: "fig", id: "foto-cabluri", foto: "img/t54-cabluri.webp", alt: "Două automobile față în față, cu capotele ridicate, legate prin două cabluri", cap: "Pornirea unui automobil cu ajutorul altuia (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.1, y: 49.2, t: "Cablul roșu", d: "Unește plusul cu plusul.", k: ["r"] },
        { x: 47.6, y: 63.5, t: "Cablul negru", d: "Pornește de la minusul acumulatorului bun și se prinde de o piesă metalică a celuilalt motor, departe de acumulator.", k: ["n"] },
        { x: 80.7, y: 58.2, t: "Acumulatorul bun", d: "Este legat în paralel cu cel descărcat: tensiunea rămâne de circa 12&nbsp;V, dar curentul disponibil crește.", k: ["a"] },
        { x: 37.2, y: 42.3, t: "Atenție", d: "Legarea inversă produce scântei puternice și poate distruge acumulatoarele. Se face numai de un adult care cunoaște instrucțiunea automobilului.", k: ["a"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: cum sunt grupate sursele</b> <table class="tab"><tr><th>Dispozitivul</th><th>Gruparea</th><th>Ce obținem</th></tr><tr><td>Telecomanda</td><td>2 baterii de 1,5&nbsp;V în serie</td><td>3&nbsp;V</td></tr><tr><td>Acumulatorul de automobil</td><td>6 elemente de 2&nbsp;V în serie</td><td>12&nbsp;V</td></tr><tr><td>Bateria externă pentru telefon</td><td>4 elemente de 3,7&nbsp;V în paralel</td><td>3,7&nbsp;V și sarcină de 4 ori mai mare</td></tr><tr><td>Automobilul electric</td><td>circa 100 de grupe în serie, fiecare cu elemente în paralel</td><td>circa 400&nbsp;V și sarcină mare</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: lanterna și bateria pusă invers", enunt: `O lanternă are trei baterii în serie, fiecare cu tensiunea electromotoare de 1,5&nbsp;V și rezistența interioară de 0,2&nbsp;Ω. Becul are rezistența de 8,4&nbsp;Ω. Ce curent trece prin bec? Dar dacă una dintre baterii este pusă invers?`,
      seDa: [`<i>n</i> = 3`, `${q("emf")} = 1,5&nbsp;V`, `${q("rin")} = 0,2&nbsp;Ω`, `${q("Rr")} = 8,4&nbsp;Ω`], si: [`datele sunt în SI`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>n</i>${q("emf")}`, `${q("Rr")} + <i>n</i>${q("rin")}`)} = ${fr(`4,5`, `8,4 + 0,6`)}&nbsp;A = 0,5&nbsp;A`, `Bateria inversată intră în sumă cu minus: 1,5 + 1,5 − 1,5 = 1,5&nbsp;V, iar rezistențele interioare rămân toate trei.`, `<i>I</i><sub>2</sub> = ${fr(`1,5`, `8,4 + 0,6`)}&nbsp;A ≈ 0,17&nbsp;A`, `Curentul scade de 3 ori, deci puterea scade de 9 ori: becul abia luminează.`], r: `<i>I</i><sub>1</sub> = 0,5&nbsp;A; <i>I</i><sub>2</sub> ≈ 0,17&nbsp;A` },
    { t: "exemplu", titlu: "Problemă rezolvată: bateria externă", enunt: `O baterie externă are patru elemente identice în paralel, fiecare cu tensiunea electromotoare de 3,7&nbsp;V, rezistența interioară de 0,04&nbsp;Ω și sarcina de 2,5&nbsp;A·h. Consumatorul are rezistența de 3,69&nbsp;Ω. Ce curent trece prin consumator și prin fiecare element? Cât timp poate funcționa consumatorul?`,
      seDa: [`<i>m</i> = 4`, `${q("emf")} = 3,7&nbsp;V`, `${q("rin")} = 0,04&nbsp;Ω`, `${q("Rr")} = 3,69&nbsp;Ω`, `<i>q</i><sub>1</sub> = 2,5&nbsp;A·h`], si: [`<i>q</i><sub>1</sub> = 9000&nbsp;C`],
      pasi: [`${q("I")} = ${fr(`${q("emf")}`, `${q("Rr")} + ${q("rin")}/<i>m</i>`)} = ${fr(`3,7`, `3,69 + 0,01`)}&nbsp;A = 1&nbsp;A`, `Prin fiecare element: <i>I</i><sub>1</sub> = ${q("I")} : <i>m</i> = 0,25&nbsp;A`, `<i>t</i> = ${fr(`<i>m</i><i>q</i><sub>1</sub>`, `${q("I")}`)} = ${fr(`36&nbsp;000`, `1`)}&nbsp;s = 36&nbsp;000&nbsp;s`], r: `${q("I")} = 1&nbsp;A; <i>I</i><sub>1</sub> = 0,25&nbsp;A; <i>t</i> = 10&nbsp;h` },
    { t: "exemplu", titlu: "Problemă rezolvată: pornirea cu cabluri", enunt: `Un acumulator bun (${q("emf")} = 12,6&nbsp;V, rezistența 0,02&nbsp;Ω) este legat prin cabluri la unul descărcat (11,4&nbsp;V, 0,04&nbsp;Ω): plus la plus, minus la minus. Demarorul nu este pornit, iar rezistența cablurilor se neglijează. Ce curent trece prin cabluri și ce tensiune este la borne?`,
      seDa: [`<i>ℰ</i><sub>1</sub> = 12,6&nbsp;V; <i>r</i><sub>1</sub> = 0,02&nbsp;Ω`, `<i>ℰ</i><sub>2</sub> = 11,4&nbsp;V; <i>r</i><sub>2</sub> = 0,04&nbsp;Ω`], si: [`datele sunt în SI`],
      pasi: [`Parcurgem ochiul format din cele două surse. Prin a doua sursă trecem de la plus la minus, deci <i>ℰ</i><sub>2</sub> intră cu minus: ${q("I")}(<i>r</i><sub>1</sub> + <i>r</i><sub>2</sub>) = <i>ℰ</i><sub>1</sub> − <i>ℰ</i><sub>2</sub>.`, `${q("I")} = ${fr(`12,6 − 11,4`, `0,02 + 0,04`)}&nbsp;A = 20&nbsp;A`, `<i>U</i> = <i>ℰ</i><sub>1</sub> − ${q("I")}<i>r</i><sub>1</sub> = 12,6 − 0,4 = 12,2&nbsp;V`, `Acumulatorul descărcat se încarcă. Dacă plusul s-ar lega la minus, tensiunile s-ar aduna, iar curentul ar fi de (12,6 + 11,4) : 0,06 = 400&nbsp;A: foarte periculos!`], r: `${q("I")} = 20&nbsp;A; <i>U</i> = 12,2&nbsp;V` },
    { t: "ret", titlu: "Reține", h: `<p>Nodul: Σ${q("I")} = 0 (conservarea sarcinii). Ochiul: Σ${q("I")}${q("Rr")} = Σ${q("emf")} (conservarea energiei). Sensurile se aleg arbitrar; o intensitate negativă arată sensul real opus.</p><p>Surse identice în serie: n${q("emf")}, n${q("rin")}; în paralel: ${q("emf")}, ${q("rin")}/m.</p>` },
    { t: "marimi", lista: ["I", "emf", "Rr", "rin"] },
    { t: "concepte", lista: ["nod", "ramură", "ochi de rețea", "porțiune neomogenă", "prima teoremă a lui Kirchhoff", "a doua teoremă a lui Kirchhoff", "gruparea surselor"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce se numește nod al unui circuit?", opt: ["Orice punct al unui conductor", "Punctul în care se unesc cel puțin trei conductoare", "Borna pozitivă a sursei", "Locul în care se află un rezistor"], c: 1, ex: "Nodul unește cel puțin trei conductoare; între două noduri vecine se află o ramură." },
    { id: "q2", tip: "af", text: "Prima teoremă a lui Kirchhoff exprimă legea conservării sarcinii electrice.", c: true, ex: "Adevărat: sarcina nu se acumulează în nod." },
    { id: "q3", tip: "unic", text: "Din ce lege fundamentală rezultă a doua teoremă a lui Kirchhoff?", opt: ["Conservarea sarcinii", "Conservarea energiei", "Legea lui Coulomb", "Conservarea masei"], c: 1, ex: "Ea pornește de la legea lui Ohm pentru porțiunea neomogenă, stabilită din legea conservării energiei." },
    { id: "q4", tip: "unic", text: "Un circuit are 4 noduri. Câte ecuații independente se pot scrie cu prima teoremă a lui Kirchhoff?", opt: ["4", "3", "5", "2"], c: 1, ex: "Numărul de ecuații independente este cu unu mai mic decât numărul nodurilor." },
    { id: "q5", tip: "unic", text: "Ce tensiune electromotoare și ce rezistență interioară are o baterie din n surse identice legate în serie?", opt: ["ℰ și r", "nℰ și nr", "nℰ și r/n", "ℰ și r/n"], c: 1, ex: "La gruparea în serie se adună atât tensiunile electromotoare, cât și rezistențele interioare." },
    { id: "q6", tip: "af", text: "La gruparea în paralel a surselor identice, tensiunea electromotoare a grupării crește.", c: false, ex: "Fals. ℰ rămâne aceeași; scade doar rezistența interioară, de m ori." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-un nod se întâlnesc patru conductoare. Prin două dintre ele intră curenți de 3&nbsp;A și 1&nbsp;A, prin al treilea iese un curent de 2,5&nbsp;A. Ce curent circulă prin al patrulea conductor și în ce sens?",
      cer: [{ l: sb("I", "4"), u: "A", v: 1.5 }], indiciu: "Suma curenților care intră este egală cu suma celor care ies.",
      rez: { seDa: [`${q("I1")} = 3&nbsp;A (intră); ${q("I2")} = 1&nbsp;A (intră)`, `${sb("I", "3")} = 2,5&nbsp;A (iese)`], si: ["datele sunt în SI"], pasi: [`${q("I1")} + ${q("I2")} − ${sb("I", "3")} − ${sb("I", "4")} = 0 ⇒ ${sb("I", "4")} = 3 + 1 − 2,5 = 1,5&nbsp;A`, "Valoarea este pozitivă, deci curentul iese din nod."], r: `${sb("I", "4")} = 1,5&nbsp;A, iese din nod` } },
    { id: "p2", nivel: 2, text: "Trei elemente galvanice identice, cu ℰ = 1,5&nbsp;V și r = 0,5&nbsp;Ω, sunt legate în serie la un rezistor de 3&nbsp;Ω. Determină intensitatea curentului.",
      cer: [{ l: q("I"), u: "A", v: 1 }], indiciu: "Gruparea are 3ℰ și 3r.",
      rez: { seDa: ["n = 3", `${q("emf")} = 1,5&nbsp;V; ${q("rin")} = 0,5${O}`, `${q("Rr")} = 3${O}`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(`n${q("emf")}`, `${q("Rr")} + n${q("rin")}`)} = ${fr("4,5", "3 + 1,5")}&nbsp;A = 1&nbsp;A`], r: `${q("I")} = 1&nbsp;A` } },
    { id: "p3", nivel: 2, text: "Aceleași trei elemente (ℰ = 1,5&nbsp;V, r = 0,5&nbsp;Ω) sunt legate în paralel la același rezistor de 3&nbsp;Ω. Determină intensitatea curentului prin rezistor.",
      cer: [{ l: q("I"), u: "A", v: 0.4737, tol: 0.02 }], indiciu: "Gruparea are ℰ și r/3.",
      rez: { seDa: ["m = 3", `${q("emf")} = 1,5&nbsp;V; ${q("rin")} = 0,5${O}`, `${q("Rr")} = 3${O}`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}/m`)} = ${fr("1,5", "3 + 0,167")}&nbsp;A ≈ 0,47&nbsp;A`, "Pentru un rezistor mare față de r, gruparea în serie dă un curent mai mare decât gruparea în paralel."], r: `${q("I")} ≈ 0,47&nbsp;A` } },
    { id: "p4", nivel: 3, text: "În circuitul din figura temei ℰ₁ = 10&nbsp;V, ℰ₂ = 4&nbsp;V, R₁ = 1&nbsp;Ω, R₂ = 2&nbsp;Ω, R₃ = 2&nbsp;Ω, iar sensurile curenților sunt cele din figură. Determină intensitățile I₁, I₂ și I₃, cu semnele lor.",
      cer: [{ l: q("I1"), u: "A", v: 4 }, { l: q("I2"), u: "A", v: 3 }, { l: sb("I", "3"), u: "A", v: -1 }], indiciu: "Scrie ecuația nodului A și ecuațiile celor două ochiuri, ca în exemplul rezolvat.",
      rez: { seDa: [`${sb("ℰ", "1")} = 10&nbsp;V; ${sb("ℰ", "2")} = 4&nbsp;V`, `${q("R1")} = 1${O}; ${q("R2")} = 2${O}; ${sb("R", "3")} = 2${O}`], si: ["datele sunt în SI"], pasi: [`${q("I2")} = ${q("I1")} + ${sb("I", "3")}`, `Ochiul I: ${q("I1")} + 2${q("I2")} = 10 ⇒ 3${q("I1")} + 2${sb("I", "3")} = 10`, `Ochiul II: 2${sb("I", "3")} + 2${q("I2")} = 4 ⇒ 2${q("I1")} + 4${sb("I", "3")} = 4`, `Din a doua: ${q("I1")} = 2 − 2${sb("I", "3")}; în prima: 6 − 6${sb("I", "3")} + 2${sb("I", "3")} = 10 ⇒ ${sb("I", "3")} = −1&nbsp;A; ${q("I1")} = 4&nbsp;A; ${q("I2")} = 3&nbsp;A`], r: `${q("I1")} = 4&nbsp;A; ${q("I2")} = 3&nbsp;A; ${sb("I", "3")} = −1&nbsp;A (curentul real are sens opus)` } }
  ]
};

/* ===================== 5.5 (e) ===================== */
T["5-5"] = {
  intro: "Ampermetrul și voltmetrul nu sunt spectatori: legate în circuit, ele schimbă puțin curentul pe care îl măsoară. Afli ce rezistență trebuie să aibă aparatele ca să influențeze cât mai puțin circuitul și cum le poți lărgi domeniul de măsurare cu un rezistor potrivit.",
  invata: [
    { t: "fig", id: "foto-interior", foto: "img/t55-interior.webp", alt: "Interiorul unui ampermetru vechi: bobina, magnetul, o bandă groasă de cupru și două bobine mici de sârmă", cap: "Un ampermetru vechi, văzut din spate, fără capac (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.7, y: 39.7, t: "Bobina și magnetul", d: "Curentul trece prin bobina mobilă, iar magnetul o rotește odată cu acul. Prin ea poate trece numai un curent foarte mic.", k: ["a"] },
        { x: 49.9, y: 63.2, t: "Banda de cupru", d: "Este șuntul: leagă direct bornele și are rezistența foarte mică. Prin ea trece aproape tot curentul.", k: ["s"] },
        { x: 61.3, y: 43.7, t: "Bobina de sârmă", d: "Un rezistor potrivit cu grijă, pentru ca indicațiile aparatului să fie corecte.", k: ["r"] },
        { x: 38.7, y: 68.8, t: "Borna", d: "Aici se leagă circuitul.", k: ["b"] }
      ] },
    { t: "p", h: `<b>Ampermetrul</b> se leagă în serie, deci rezistența lui ${q("RA")} se adaugă la rezistența circuitului și micșorează puțin curentul. De aceea ampermetrele au rezistența foarte mică: zecimi, sutimi sau chiar miimi de ohm (${q("RA")} ≪ ${q("Rr")}). <b>Voltmetrul</b> se leagă în paralel și micșorează rezistența porțiunii: ${q("Rr")}′ = ${fr(`${q("Rr")}${q("RV")}`, `${q("Rr")} + ${q("RV")}`)}. Ca influența să fie mică, rezistența lui trebuie să fie foarte mare (${q("RV")} ≫ ${q("Rr")}).` },
    { t: "def", titlu: "Șuntul ampermetrului", h: `<p><b>Șuntul</b> este un rezistor legat <b>în paralel</b> cu ampermetrul, prin care trece o parte din curent. Așa ampermetrul cu limita ${q("Im")} poate măsura curenți de ${q("nf")} ori mai mari: ${q("I")} = ${q("nf")}${q("Im")}.</p><p>Ampermetrul și șuntul au aceeași tensiune: ${sb("I", "A")}${q("RA")} = ${sb("I", "ș")}${q("Rsh")}, iar ${sb("I", "ș")} = ${q("I")} − ${sb("I", "A")} = (${q("nf")} − 1)${q("Im")}.</p>` },
    { t: "fig", id: "foto-ocol", foto: "img/t55-ocol.webp", alt: "Un oraș mic străbătut de o stradă îngustă și ocolit de o autostradă cu multe mașini", cap: "Comparație: șoseaua ocolitoare este ca un șunt (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 74.4, y: 83.3, t: "Nodul", d: "Aici traficul se împarte. Celălalt nod este acolo unde drumurile se unesc din nou.", k: ["n"] },
        { x: 52.1, y: 46.3, t: "Strada din oraș", d: "Este ca ampermetrul: suportă puține mașini. Șoseaua ocolitoare o ferește de aglomerație.", k: ["a"] },
        { x: 18.6, y: 55.6, t: "Șoseaua ocolitoare", d: "Este ca șuntul: larg, cu rezistență mică. Pe aici trece cea mai mare parte din trafic.", k: ["s"] }
      ] },
    { t: "fbox", titlu: "rezistenței șuntului", f: `${q("Rsh")} = ${fr(q("RA"), `${q("nf")} − 1`)}`, q: ["Rsh", "RA", "nf"], forme: { nf: `${q("nf")} = 1 + ${fr(q("RA"), q("Rsh"))}` }, nota: "Cu șunt, unei diviziuni a scalei îi revine un curent de n ori mai mare." },
    { t: "fig", id: "foto-sunt", foto: "img/t55-sunt.webp", alt: "Un șunt din două blocuri de alamă unite prin lamele metalice, cu un milivoltmetru legat la șuruburile mici", cap: "Un șunt pentru curenți mari (imagine ilustrativă, valoarea este un exemplu). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.7, y: 43.7, t: "Șuruburile mari", d: "Prin ele intră și iese tot curentul măsurat, de exemplu 100&nbsp;A.", k: ["b"] },
        { x: 52.1, y: 46.3, t: "Lamelele", d: "Sunt dintr-un aliaj a cărui rezistență aproape nu se schimbă la încălzire. Rezistența lor totală este sub o miime de ohm.", k: ["l"] },
        { x: 35.3, y: 62.2, t: "Șuruburile mici", d: "La ele se leagă un milivoltmetru. Din tensiunea măsurată se află curentul: I = U/Rș.", k: ["v"] }
      ] },
    { t: "def", titlu: "Rezistența adițională a voltmetrului", h: `<p><b>Rezistența adițională</b> se leagă <b>în serie</b> cu voltmetrul. Pe ea „cade” o parte din tensiune, iar voltmetrul cu limita ${q("Um")} poate măsura tensiuni de ${q("nf")} ori mai mari: ${q("U")} = ${q("nf")}${q("Um")}.</p><p>Prin voltmetru și prin rezistența adițională trece același curent: ${fr(q("Um"), q("RV"))} = ${fr(`${q("U")} − ${q("Um")}`, q("Rad"))}.</p>` },
    { t: "fbox", titlu: "rezistenței adiționale", f: `${q("Rad")} = ${q("RV")}(${q("nf")} − 1)`, q: ["Rad", "RV", "nf"], forme: { nf: `${q("nf")} = 1 + ${fr(q("Rad"), q("RV"))}` }, nota: "Voltmetrul cu rezistență adițională influențează circuitul și mai puțin, pentru că rezistența lui totală crește." },
    { t: "fig", id: "foto-sunt-ad", foto: "img/t41-fond.webp", alt: "Șuntul se leagă în paralel cu ampermetrul, iar rezistența adițională în serie cu voltmetrul", cap: "a) Ampermetrul cu șunt; b) voltmetrul cu rezistență adițională. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 30.1, y: 28.6, t: "Ampermetrul", d: "Prin ampermetru trece doar curentul IA, care nu depășește limita lui Im.", k: ["a"] },
        { x: 33.9, y: 73.8, t: "Șuntul", d: "Rezistorul cu rezistență mică, în paralel cu ampermetrul, preia restul curentului: Iș = I − IA.", k: ["s"] },
        { x: 60.3, y: 41.0, t: "Rezistența adițională", d: "Legată în serie cu voltmetrul, preia o parte din tensiunea măsurată.", k: ["ad"] },
        { x: 90.4, y: 42.6, t: "Voltmetrul", d: "Pe voltmetru rămâne doar tensiunea Um; tensiunea totală măsurată este U = nUm.", k: ["v"] }
      ] },
    { t: "sim", nume: "sunt" },
    { t: "fig", id: "foto-solar", foto: "img/t55-solar.webp", alt: "Un invertor pe perete, două dulapuri cu acumulatoare și cabluri groase roșii și negre", cap: "Instalația solară a unei case (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.6, y: 14.6, t: "Invertorul", d: "Transformă curentul continuu în curent alternativ și afișează puterea.", k: ["i"] },
        { x: 47.6, y: 78.0, t: "Cablurile groase", d: "Prin ele trec zeci de amperi. Un ampermetru obișnuit nu ar rezista, de aceea curentul se măsoară cu un șunt sau cu un senzor magnetic.", k: ["c"] },
        { x: 58.0, y: 71.4, t: "Acumulatoarele", d: "Din curentul măsurat în fiecare clipă calculatorul află cât sunt de încărcate.", k: ["b"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: ampermetru și voltmetru dintr-un singur aparat", enunt: "Un ampermetru are limita de 1&nbsp;A și rezistența de 0,05&nbsp;Ω. Ce rezistor trebuie legat și cum, ca aparatul să măsoare a) curenți de până la 5&nbsp;A; b) tensiuni de până la 100&nbsp;V?",
      seDa: [`${q("Im")} = 1&nbsp;A`, `${q("RA")} = 0,05${O}`, `${q("I")} = 5&nbsp;A; ${q("U")} = 100&nbsp;V`], si: ["datele sunt în SI"],
      pasi: [`a) ${q("nf")} = ${fr("5", "1")} = 5; șuntul, în paralel: ${q("Rsh")} = ${fr("0,05", "5 − 1")}${O} = 0,0125${O}`, `b) Tensiunea maximă pe ampermetru: ${q("Um")} = ${q("Im")}${q("RA")} = 1 × 0,05 = 0,05&nbsp;V; ${q("nf")} = ${fr("100", "0,05")} = 2000`, `Rezistența adițională, în serie: ${q("Rad")} = ${q("RA")}(${q("nf")} − 1) = 0,05 × 1999 ≈ 99,95${O}`],
      r: `a) ${q("Rsh")} = 0,0125${O}, în paralel; b) ${q("Rad")} ≈ 100${O}, în serie` },
    { t: "p", h: `<b>Potențiometrul</b> (divizorul de tensiune) este un reostat legat altfel: sursa se leagă la capetele bobinei, iar consumatorul între un capăt și cursor. Mutând cursorul, tensiunea pe consumator se schimbă lin de la zero până la tensiunea sursei. Potențiometrele reglează volumul sunetului, luminozitatea ecranului, aprinderea treptată a luminii.` },
    { t: "fig", id: "foto-reostat", foto: "img/t55-reostat.webp", alt: "Un reostat cu cursor; sursa este legată la capetele bobinei, iar becul între un capăt și cursor", cap: "Reostatul legat ca potențiometru (imagine ilustrativă, legăturile sunt desenate). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 56.9, t: "Bobina", d: "Sursa este legată la ambele capete. Tensiunea se împarte de-a lungul bobinei, proporțional cu lungimea.", k: ["u1"] },
        { x: 50.0, y: 27.1, t: "Cursorul", d: "Atinge o singură spiră. Când îl muți spre dreapta, tensiunea pe bec crește.", k: ["c"] },
        { x: 29.8, y: 91.3, t: "Sursa", d: "Tensiunea ei, U₀, rămâne aceeași.", k: ["u0"] },
        { x: 37.2, y: 19.8, t: "Becul", d: "Este legat între capătul din stânga și cursor, prin tija metalică. Primește numai tensiunea U.", k: ["u"] }
      ] },
    { t: "sim", nume: "potentiometru" },
    { t: "fig", id: "foto-volum", foto: "img/t55-volum.webp", alt: "O mână rotește butonul mare de volum al unui amplificator", cap: "Butonul de volum al unui amplificator (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 56.5, y: 58.2, t: "Butonul", d: "La multe amplificatoare el rotește cursorul unui potențiometru circular. Semnalul mai slab dă un sunet mai încet.", k: ["b"] },
        { x: 69.2, y: 33.1, t: "În interior", d: "O pistă în formă de arc ține locul bobinei, iar cursorul alunecă pe ea. Unele aparate noi au aici doar un senzor de rotire.", k: ["p"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde se ascund șunturile și potențiometrele</b> <table class="tab"><tr><th>Dispozitivul</th><th>Ce conține</th><th>La ce folosește</th></tr><tr><td>Multimetrul, borna 10A</td><td>un șunt</td><td>măsoară curenți până la 10&nbsp;A</td></tr><tr><td>Voltmetrul, domeniul de 200&nbsp;V</td><td>rezistențe adiționale</td><td>pe aparatul propriu-zis ajunge doar o mică parte din tensiune</td></tr><tr><td>Automobilul electric</td><td>un șunt pe cablul bateriei</td><td>calculatorul află ce curent dă bateria</td></tr><tr><td>Maneta de joc (joystick)</td><td>două potențiometre</td><td>tensiunea arată cât ai împins maneta</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: șuntul unei instalații solare", enunt: `Pe șuntul montat la bateriile unei case scrie „100&nbsp;A, 75&nbsp;mV”: la 100&nbsp;A tensiunea pe el este de 75&nbsp;mV. Ce rezistență are șuntul? Ce curent trece când pe el se măsoară 30&nbsp;mV? Ce putere se pierde în șunt la 100&nbsp;A?`,
      seDa: [`<i>I</i><sub>1</sub> = 100&nbsp;A`, `<i>U</i><sub>1</sub> = 75&nbsp;mV`, `<i>U</i><sub>2</sub> = 30&nbsp;mV`], si: [`<i>U</i><sub>1</sub> = 0,075&nbsp;V`, `<i>U</i><sub>2</sub> = 0,03&nbsp;V`],
      pasi: [`${q("Rsh")} = ${fr(`<i>U</i><sub>1</sub>`, `<i>I</i><sub>1</sub>`)} = ${fr(`0,075`, `100`)}&nbsp;Ω = 7,5·10<sup>−4</sup>&nbsp;Ω`, `<i>I</i><sub>2</sub> = ${fr(`<i>U</i><sub>2</sub>`, `${q("Rsh")}`)} = ${fr(`0,03`, `7,5·10<sup>−4</sup>`)}&nbsp;A = 40&nbsp;A`, `<i>P</i> = <i>I</i><sub>1</sub><i>U</i><sub>1</sub> = 100 × 0,075&nbsp;W = 7,5&nbsp;W`], r: `${q("Rsh")} = 7,5·10<sup>−4</sup>&nbsp;Ω; <i>I</i><sub>2</sub> = 40&nbsp;A; <i>P</i> = 7,5&nbsp;W` },
    { t: "exemplu", titlu: "Problemă rezolvată: facem un voltmetru", enunt: `Un aparat cu ac arată cel mult 100&nbsp;μA și are rezistența de 1&nbsp;kΩ. Ce rezistor îi trebuie, ca să măsoare tensiuni de până la 10&nbsp;V?`,
      seDa: [`${q("Im")} = 100&nbsp;μA`, `${q("RV")} = 1&nbsp;kΩ`, `<i>U</i> = 10&nbsp;V`], si: [`${q("Im")} = 10<sup>−4</sup>&nbsp;A`, `${q("RV")} = 1000&nbsp;Ω`],
      pasi: [`${q("Um")} = ${q("Im")}${q("RV")} = 10<sup>−4</sup> × 1000&nbsp;V = 0,1&nbsp;V`, `${q("nf")} = ${fr(`<i>U</i>`, `${q("Um")}`)} = ${fr(`10`, `0,1`)} = 100`, `${q("Rad")} = ${q("RV")}(${q("nf")} − 1) = 1000 × 99&nbsp;Ω = 99&nbsp;000&nbsp;Ω`], r: `${q("Rad")} = 99&nbsp;kΩ, legat în serie` },
    { t: "exemplu", titlu: "Problemă rezolvată: potențiometrul în gol și cu consumator", enunt: `Un potențiometru de 100&nbsp;Ω este legat la o sursă de 12&nbsp;V. Cursorul se află la un sfert din bobină. Ce tensiune se obține fără consumator? Dar cu un bec de 25&nbsp;Ω?`,
      seDa: [`<i>R</i> = 100&nbsp;Ω`, `<i>U</i><sub>0</sub> = 12&nbsp;V`, `<i>R</i><sub>b</sub> = 25&nbsp;Ω`], si: [`datele sunt în SI`],
      pasi: [`Porțiunea dintre capăt și cursor are <i>R</i><sub>1</sub> = 25&nbsp;Ω, iar restul <i>R</i><sub>2</sub> = 75&nbsp;Ω.`, `<i>U</i><sub>1</sub> = <i>U</i><sub>0</sub>${fr(`<i>R</i><sub>1</sub>`, `<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>`)} = 12 × ${fr(`25`, `100`)}&nbsp;V = 3&nbsp;V`, `Cu becul, <i>R</i><sub>1</sub> și <i>R</i><sub>b</sub> sunt în paralel: <i>R</i><sub>p</sub> = 12,5&nbsp;Ω.`, `<i>U</i><sub>2</sub> = 12 × ${fr(`12,5`, `12,5 + 75`)}&nbsp;V ≈ 1,7&nbsp;V`, `Consumatorul micșorează tensiunea. De aceea rezistența potențiometrului se alege mult mai mică decât a consumatorului.`], r: `<i>U</i><sub>1</sub> = 3&nbsp;V; <i>U</i><sub>2</sub> ≈ 1,7&nbsp;V` },
    { t: "ret", titlu: "Reține", h: `<p>Ampermetrul: în serie, ${q("RA")} cât mai mică. Voltmetrul: în paralel, ${q("RV")} cât mai mare.</p><p>Șuntul (în paralel cu ampermetrul): ${q("Rsh")} = ${q("RA")}/(${q("nf")} − 1). Rezistența adițională (în serie cu voltmetrul): ${q("Rad")} = ${q("RV")}(${q("nf")} − 1).</p>` },
    { t: "marimi", lista: ["RA", "RV", "Rsh", "Rad", "nf", "Im", "Um"] },
    { t: "concepte", lista: ["rezistența ampermetrului", "rezistența voltmetrului", "șunt", "rezistență adițională", "potențiometru"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce rezistență trebuie să aibă un ampermetru bun?", opt: ["Cât mai mare", "Cât mai mică", "Egală cu a consumatorului", "Nu contează"], c: 1, ex: "Ampermetrul se leagă în serie; cu cât RA este mai mică, cu atât schimbă mai puțin curentul." },
    { id: "q2", tip: "unic", text: "Cum se leagă șuntul?", opt: ["În serie cu ampermetrul", "În paralel cu ampermetrul", "În serie cu voltmetrul", "În paralel cu sursa"], c: 1, ex: "Șuntul preia o parte din curent, deci se leagă în paralel cu ampermetrul." },
    { id: "q3", tip: "af", text: "Rezistența adițională se leagă în serie cu voltmetrul.", c: true, ex: "Adevărat: pe ea cade o parte din tensiunea măsurată." },
    { id: "q4", tip: "comp", text: "Pentru a lărgi domeniul unui voltmetru de 10 ori, rezistența adițională trebuie să fie de ___ ori mai mare decât rezistența voltmetrului.", num: true, c: [9], ex: "Rad = RV(n − 1) = 9RV." },
    { id: "q5", tip: "unic", text: "La ce se folosește potențiometrul?", opt: ["Pentru măsurarea potențialului", "Pentru reglarea lină a tensiunii pe consumator", "Pentru mărirea tensiunii electromotoare", "Pentru protecția la scurtcircuit"], c: 1, ex: "Potențiometrul este un divizor de tensiune: dă pe consumator o parte reglabilă din tensiunea sursei." },
    { id: "q6", tip: "af", text: "Un voltmetru cu rezistența mult mai mare decât rezistența porțiunii măsurate schimbă foarte puțin curentul din circuit.", c: true, ex: "Adevărat: atunci R′ = RRV/(R + RV) ≈ R." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "De câte ori trebuie să fie mai mică rezistența șuntului decât cea a ampermetrului, ca domeniul de măsurare să crească de 15 ori?",
      cer: [{ l: `${q("RA")}/${q("Rsh")}`, u: "", v: 14 }], indiciu: "Rș = RA/(n − 1).",
      rez: { seDa: [`${q("nf")} = 15`], si: ["mărime fără unitate"], pasi: [`${fr(q("RA"), q("Rsh"))} = ${q("nf")} − 1 = 14`], r: "De 14 ori" } },
    { id: "p2", nivel: 2, text: "Un ampermetru cu limita de 1,5&nbsp;A are rezistența de 0,07&nbsp;Ω. Ce șunt îi trebuie, ca să măsoare curenți de până la 12&nbsp;A?",
      cer: [{ l: q("Rsh"), u: "Ω", v: 0.01 }], indiciu: "Calculează întâi n = I/Im.",
      rez: { seDa: [`${q("Im")} = 1,5&nbsp;A`, `${q("RA")} = 0,07${O}`, `${q("I")} = 12&nbsp;A`], si: ["datele sunt în SI"], pasi: [`${q("nf")} = ${fr("12", "1,5")} = 8`, `${q("Rsh")} = ${fr(q("RA"), `${q("nf")} − 1`)} = ${fr("0,07", "7")}${O} = 0,01${O}`], r: `${q("Rsh")} = 0,01${O}` } },
    { id: "p3", nivel: 2, text: "Un voltmetru cu rezistența de 2&nbsp;kΩ măsoară tensiuni de până la 10&nbsp;V. Ce rezistență adițională îi trebuie, ca să măsoare tensiuni de până la 150&nbsp;V?",
      cer: [{ l: q("Rad"), u: "kΩ", v: 28 }], indiciu: "n = 150/10; Rad = RV(n − 1).",
      rez: { seDa: [`${q("RV")} = 2&nbsp;kΩ`, `${q("Um")} = 10&nbsp;V`, `${q("U")} = 150&nbsp;V`], si: [`${q("RV")} = 2000${O}`], pasi: [`${q("nf")} = ${fr("150", "10")} = 15`, `${q("Rad")} = ${q("RV")}(${q("nf")} − 1) = 2000 × 14${O} = 28&nbsp;000${O} = 28&nbsp;kΩ`], r: `${q("Rad")} = 28&nbsp;kΩ` } },
    { id: "p4", nivel: 3, text: "Două rezistoare de câte 1&nbsp;kΩ sunt legate în serie la tensiunea de 12&nbsp;V. Pe unul dintre ele se măsoară tensiunea cu un voltmetru cu rezistența de 1&nbsp;kΩ. Ce arată voltmetrul și cât ar fi tensiunea reală fără voltmetru?",
      cer: [{ l: `${q("U")}′`, u: "V", v: 4 }, { l: q("U"), u: "V", v: 6 }], indiciu: "Voltmetrul și rezistorul formează o grupare în paralel de 500&nbsp;Ω.",
      rez: { seDa: [`${q("R1")} = ${q("R2")} = 1000${O}`, `${q("RV")} = 1000${O}`, `U<sub>tot</sub> = 12&nbsp;V`], si: ["datele sunt în SI"], pasi: ["Fără voltmetru tensiunea se împarte egal: U = 6&nbsp;V.", `Cu voltmetru: ${q("Rr")}′ = ${fr("1000 × 1000", "2000")}${O} = 500${O}; ${q("I")} = ${fr("12", "1000 + 500")}&nbsp;A = 0,008&nbsp;A`, `${q("U")}′ = ${q("I")}${q("Rr")}′ = 0,008 × 500 = 4&nbsp;V. Voltmetrul cu rezistență prea mică „arată” cu o treime mai puțin.`], r: `${q("U")}′ = 4&nbsp;V; ${q("U")} = 6&nbsp;V` } }
  ]
};

/* ===================== 5.6 (e) ===================== */
T["5-6"] = {
  intro: "Pe scala unui ampermetru de laborator vezi, pe lângă cifre, câteva semne mici și un număr, de exemplu 2,5. Ele spun cum funcționează aparatul, cum trebuie așezat și cât de mult te poți baza pe indicația lui. Afli ce înseamnă clasa de precizie și cum alegi domeniul ca eroarea să fie cât mai mică.",
  invata: [
    { t: "p", h: `Stabilirea legăturii dintre mărimea măsurată și indicația aparatului se numește <b>etalonare</b>. În aparatele analogice mărimea măsurată produce un cuplu de forțe care rotește acul, iar un resort spiral îl echilibrează. Unghiul de deviație depinde de valoarea mărimii, iar pe scală se citește această valoare.` },
    { t: "fig", id: "foto-etalon", foto: "img/t56-etalon.webp", alt: "O balanță electronică cu geamuri și o cutie cu greutăți din alamă", cap: "O balanță de precizie se verifică cu greutăți etalon (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 67.0, y: 82.0, t: "Greutățile etalon", d: "Masa lor este cunoscută foarte exact. Pe balanță se așază o greutate de 200&nbsp;g, iar aparatul trebuie să arate 200&nbsp;g.", k: ["g"] },
        { x: 40.2, y: 80.7, t: "Balanța", d: "Dacă indicația diferă, aparatul se reglează. Geamurile o apără de curenții de aer.", k: ["e"] },
        { x: 72.2, y: 72.1, t: "Penseta", d: "Greutățile nu se ating cu mâna: urmele de pe degete le schimbă masa.", k: ["p"] }
      ] },
    { t: "def", titlu: "Sensibilitatea și valoarea diviziunii", h: `<p><b>Sensibilitatea</b> ${q("sens")} este raportul dintre creșterea deviației acului Δα (în diviziuni) și creșterea mărimii măsurate ΔX: ${q("sens")} = Δα/ΔX.</p><p><b>Valoarea unei diviziuni</b> ${q("cdiv")} = 1/${q("sens")} arată ce valoare a mărimii revine unei diviziuni.</p>` },
    { t: "def", titlu: "Clasificarea aparatelor electrice de măsurat", h: `<p>după <b>mărimea măsurată</b>: ampermetre, voltmetre, ohmmetre, wattmetre; după <b>natura curentului</b>: de curent continuu (⎓), alternativ (~) sau pentru ambele; după <b>principiul de funcționare</b>: magnetoelectrice, electromagnetice, electrodinamice, termice; după <b>clasa de precizie</b>: 0,1; 0,2; 0,5; 1,0; 1,5; 2,5; 4,0.</p><p>Pe scală se mai indică poziția de lucru a aparatului (verticală, orizontală, înclinată) și tensiunea de încercare a izolației.</p>` },
    { t: "fig", id: "foto-scala", foto: "img/t56-scala.webp", alt: "Un voltmetru vechi cu acul la mijlocul scalei", cap: "Semnele de pe scala unui voltmetru (imagine ilustrativă, semnele sunt desenate). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 64.4, y: 60.2, t: "Clasa de precizie", d: "1,5 înseamnă că eroarea absolută este 1,5&nbsp;% din 40&nbsp;V, adică 0,6&nbsp;V, oriunde s-ar afla acul.", k: ["cl"] },
        { x: 43.5, y: 43.7, t: "Indicația", d: "Acul arată 20&nbsp;V. Rezultatul: U = (20,0 ± 0,6)&nbsp;V.", k: ["ac"] },
        { x: 38.4, y: 58.2, t: "Semnele", d: "De la stânga: curent continuu; aparatul se folosește cu scala verticală; principiul magnetoelectric (magnetul în formă de potcoavă).", k: ["s"] },
        { x: 48.9, y: 74.5, t: "Șurubul de reglare", d: "Cu el se aduce acul la zero înainte de măsurare.", k: ["b"] }
      ] },
    { t: "def", titlu: "Erorile aparatelor de măsurat", h: `<p><b>Eroarea absolută</b> este modulul diferenței dintre valoarea citită ${sb("X", "")} și valoarea adevărată ${sb("X", "0")}: ${q("DX")} = |X − X₀|.</p><p>Raportul dintre eroarea absolută și calibrul scalei ${q("Xm")} (valoarea maximă a domeniului), exprimat în procente, este <b>clasa de precizie</b> ${q("epsK")}. Ea se scrie pe scala aparatului.</p>` },
    { t: "fig", id: "foto-tinte", foto: "img/t56-tinte.webp", alt: "Două ținte: pe prima săgețile sunt grupate în centru, pe a doua sunt împrăștiate", cap: "Comparație: aparatul precis și aparatul mai puțin precis (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.2, y: 58.2, t: "Aparatul de clasă bună", d: "Rezultatele sunt aproape unele de altele și de valoarea adevărată, ca săgețile din centru.", k: ["b"] },
        { x: 67.0, y: 43.7, t: "Aparatul de clasă slabă", d: "Rezultatele se pot abate mult. Media mai multor măsurări ajută, dar numai dacă aparatul nu greșește mereu în aceeași parte.", k: ["d"] }
      ] },
    { t: "fbox", titlu: "erorii absolute a aparatului", f: `${q("DX")} = ${q("epsK")} · ${q("Xm")}`, q: ["DX", "epsK", "Xm"], forme: { epsK: `${q("epsK")} = ${fr(q("DX"), q("Xm"))}` }, nota: "Eroarea absolută nu depinde de poziția acului. Eroarea relativă a citirii, ΔX/X, este cu atât mai mică cu cât acul deviază mai mult: alege domeniul la care acul ajunge cât mai aproape de capătul scalei." },
    { t: "fig", id: "foto-eroare", foto: "img/t41-fond.webp", alt: "Un grafic: eroarea relativă scade când tensiunea măsurată se apropie de capătul scalei", cap: "Eroarea relativă a citirii pentru un aparat de clasa 2,5. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 56.9, t: "Începutul scalei", d: "Eroarea absolută este aceeași, dar valoarea măsurată este mică. La o cincime din scală eroarea relativă este de 12,5&nbsp;%.", k: ["c"] },
        { x: 75.1, y: 39.7, t: "Ultima treime", d: "Aici eroarea relativă este cea mai mică, sub 4&nbsp;%. Alege domeniul astfel încât acul să ajungă în această zonă.", k: ["z"] }
      ] },
    { t: "sim", nume: "clasaPrecizie" },
    { t: "stop", q: "Un voltmetru de clasa 2 are domeniile 3&nbsp;V și 45&nbsp;V. Măsori o tensiune de aproximativ 2,4&nbsp;V. Ce eroare absolută are măsurarea pe domeniul de 45&nbsp;V?",
      opt: ["0,06&nbsp;V", "0,9&nbsp;V", "0,048&nbsp;V", "2&nbsp;V"], c: 1,
      ex: "ΔU = 0,02 × 45&nbsp;V = 0,9&nbsp;V, adică mai mult de o treime din valoarea măsurată. Pe domeniul de 3&nbsp;V eroarea ar fi doar 0,02 × 3 = 0,06&nbsp;V.",
      indiciu: "Înmulțește clasa de precizie (în fracție zecimală) cu calibrul domeniului." },
    { t: "p", h: `Dacă pe scală nu este indicată clasa de precizie, eroarea absolută a citirii se ia egală cu <b>jumătate din valoarea celei mai mici diviziuni</b>. De exemplu, un miliampermetru de 100&nbsp;mA cu 50 de diviziuni are diviziunea de 2&nbsp;mA, deci eroarea citirii este 1&nbsp;mA.` },
    { t: "exemplu", titlu: "Problemă rezolvată: eroarea unui voltmetru", enunt: "Un voltmetru de clasa 1,5 are domeniul de 10&nbsp;V și arată 6,0&nbsp;V. Determină eroarea absolută și eroarea relativă a acestei măsurări.",
      seDa: [`${q("epsK")} = 1,5&nbsp;%`, `${q("Xm")} = 10&nbsp;V`, "U = 6,0&nbsp;V"], si: [`${q("epsK")} = 0,015`],
      pasi: [`ΔU = ${q("epsK")}${q("Xm")} = 0,015 × 10&nbsp;V = 0,15&nbsp;V`, `Eroarea relativă a citirii: ${fr("ΔU", "U")} = ${fr("0,15", "6,0")} = 0,025 = 2,5&nbsp;%`], r: "U = (6,00 ± 0,15)&nbsp;V; eroarea relativă 2,5&nbsp;%" },
    { t: "fig", id: "foto-manometru", foto: "img/t56-manometru.webp", alt: "O mână ține un manometru rotund legat la valva unei roți", cap: "Verificăm presiunea dintr-o anvelopă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 67.3, y: 33.1, t: "Acul", d: "Arată 2,2&nbsp;bar. Zona portocalie este intervalul în care se află presiunea.", k: ["ac"] },
        { x: 52.1, y: 74.1, t: "Clasa", d: "Clasa 2,5 la o scală de 4&nbsp;bar: eroarea este 0,025 × 4 = 0,1&nbsp;bar.", k: ["cl"] },
        { x: 33.5, y: 27.1, t: "Valva roții", d: "Presiunea se măsoară cu anvelopa rece. După drum aerul este mai cald, iar presiunea crește.", k: ["v"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde se folosesc aparatele de diferite clase</b> <table class="tab"><tr><th>Clasa</th><th>Unde se folosește</th><th>Eroarea pe domeniul de 100&nbsp;V</th></tr><tr><td>0,1 și 0,2</td><td>aparate etalon, cu care se verifică alte aparate</td><td>0,1–0,2&nbsp;V</td></tr><tr><td>0,5 și 1,0</td><td>măsurări de laborator</td><td>0,5–1&nbsp;V</td></tr><tr><td>1,5 și 2,5</td><td>aparate școlare, tablouri electrice, manometre</td><td>1,5–2,5&nbsp;V</td></tr><tr><td>4,0</td><td>indicatoare simple</td><td>4&nbsp;V</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: presiunea din anvelopă", enunt: `Un manometru de clasa 2,5 are scala de la 0 la 4&nbsp;bar și arată 2,2&nbsp;bar. Între ce limite se află presiunea? Este ea potrivită, dacă pe automobil scrie 2,3&nbsp;bar? (1&nbsp;bar = 10<sup>5</sup>&nbsp;Pa)`,
      seDa: [`clasa 2,5&nbsp;%`, `<i>p</i><sub>m</sub> = 4&nbsp;bar`, `<i>p</i> = 2,2&nbsp;bar`], si: [`${q("epsK")} = 0,025`, `<i>p</i><sub>m</sub> = 4·10<sup>5</sup>&nbsp;Pa`, `<i>p</i> = 2,2·10<sup>5</sup>&nbsp;Pa`],
      pasi: [`Δ<i>p</i> = ${q("epsK")}<i>p</i><sub>m</sub> = 0,025 × 4·10<sup>5</sup>&nbsp;Pa = 10<sup>4</sup>&nbsp;Pa`, `Presiunea se află între 2,1·10<sup>5</sup>&nbsp;Pa și 2,3·10<sup>5</sup>&nbsp;Pa.`, `Valoarea recomandată se află la limita intervalului. Diferența este mai mică sau egală cu eroarea aparatului, deci nu putem spune sigur că presiunea este prea mică.`], r: `<i>p</i> = (2,2 ± 0,1)&nbsp;bar` },
    { t: "exemplu", titlu: "Problemă rezolvată: ce ampermetru alegem", enunt: `Trebuie să măsurăm un curent de circa 0,8&nbsp;A. Avem un ampermetru de clasa 0,5 cu domeniul de 10&nbsp;A și unul de clasa 1,5 cu domeniul de 1&nbsp;A. Care dă rezultatul mai precis?`,
      seDa: [`clasa 0,5; 10&nbsp;A`, `clasa 1,5; 1&nbsp;A`, `<i>I</i> = 0,8&nbsp;A`], si: [`<i>ε</i><sub>1</sub> = 0,005; <i>ε</i><sub>2</sub> = 0,015`],
      pasi: [`Δ<i>I</i><sub>1</sub> = 0,005 × 10&nbsp;A = 0,05&nbsp;A; ${fr(`Δ<i>I</i><sub>1</sub>`, `<i>I</i>`)} ≈ 6,3&nbsp;%`, `Δ<i>I</i><sub>2</sub> = 0,015 × 1&nbsp;A = 0,015&nbsp;A; ${fr(`Δ<i>I</i><sub>2</sub>`, `<i>I</i>`)} ≈ 1,9&nbsp;%`, `Domeniul potrivit contează aici mai mult decât clasa mai bună.`], r: `al doilea ampermetru, cu eroarea de 1,9&nbsp;%` },
    { t: "exemplu", titlu: "Problemă rezolvată: eroarea unei puteri", enunt: `Un voltmetru de clasa 1,5 cu domeniul de 15&nbsp;V arată 12&nbsp;V, iar un ampermetru de clasa 2,5 cu domeniul de 1&nbsp;A arată 0,8&nbsp;A. Ce putere are becul și cu ce eroare a fost determinată? (La înmulțire erorile relative se adună.)`,
      seDa: [`<i>U</i> = 12&nbsp;V; <i>U</i><sub>m</sub> = 15&nbsp;V`, `<i>I</i> = 0,8&nbsp;A; <i>I</i><sub>m</sub> = 1&nbsp;A`], si: [`<i>ε</i><sub>U</sub> = 0,015; <i>ε</i><sub>I</sub> = 0,025`],
      pasi: [`<i>P</i> = <i>U</i><i>I</i> = 12 × 0,8&nbsp;W = 9,6&nbsp;W`, `Δ<i>U</i> = 0,015 × 15&nbsp;V = 0,225&nbsp;V; ${fr(`Δ<i>U</i>`, `<i>U</i>`)} ≈ 0,019`, `Δ<i>I</i> = 0,025 × 1&nbsp;A = 0,025&nbsp;A; ${fr(`Δ<i>I</i>`, `<i>I</i>`)} ≈ 0,031`, `${fr(`Δ<i>P</i>`, `<i>P</i>`)} = 0,019 + 0,031 = 0,05; Δ<i>P</i> = 0,05 × 9,6&nbsp;W ≈ 0,5&nbsp;W`], r: `<i>P</i> = (9,6 ± 0,5)&nbsp;W` },
    { t: "ret", titlu: "Reține", h: `<p>${q("sens")} = Δα/ΔX; ${q("cdiv")} = 1/${q("sens")}. Clasa de precizie: ${q("epsK")} = ${q("DX")}/${q("Xm")}, deci ${q("DX")} = ${q("epsK")}${q("Xm")}.</p><p>Alege domeniul la care acul deviază cât mai mult. Fără clasă indicată, eroarea este jumătate din cea mai mică diviziune.</p>` },
    { t: "marimi", lista: ["sens", "cdiv", "DX", "Xm", "epsK"] },
    { t: "concepte", lista: ["etalonare", "sensibilitatea aparatului", "valoarea unei diviziuni", "clasa de precizie", "eroarea absolută", "calibrul scalei"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce înseamnă inscripția 1,5 pe scala unui ampermetru?", opt: ["Aparatul măsoară cel mult 1,5&nbsp;A", "Eroarea absolută este 1,5&nbsp;% din calibrul scalei", "Eroarea relativă a oricărei citiri este 1,5&nbsp;%", "Aparatul are 1,5 diviziuni pe amper"], c: 1, ex: "Clasa de precizie este eroarea absolută raportată la calibrul scalei, în procente." },
    { id: "q2", tip: "af", text: "Eroarea absolută a unui aparat analogic depinde de poziția acului pe scală.", c: false, ex: "Fals. ΔX = εXmax este aceeași în orice punct al scalei; se schimbă doar eroarea relativă a citirii." },
    { id: "q3", tip: "unic", text: "Cum alegi domeniul aparatului ca eroarea relativă a măsurării să fie cât mai mică?", opt: ["Domeniul cel mai mare", "Domeniul la care acul deviază cel mai mult, fără să iasă din scală", "Orice domeniu", "Domeniul cel mai mic, chiar dacă acul iese din scală"], c: 1, ex: "Eroarea absolută este proporțională cu calibrul, deci un calibru mic, dar suficient, dă eroarea cea mai mică." },
    { id: "q4", tip: "unic", text: "Pe scală nu este scrisă clasa de precizie. Ce eroare absolută iei?", opt: ["O diviziune întreagă", "Jumătate din cea mai mică diviziune", "Zero", "10&nbsp;% din valoarea citită"], c: 1, ex: "Fără clasă indicată, eroarea citirii se ia egală cu jumătate din valoarea celei mai mici diviziuni." },
    { id: "q5", tip: "mult", text: "După ce criterii se clasifică aparatele electrice de măsurat?", opt: ["Mărimea măsurată", "Natura curentului", "Principiul de funcționare", "Clasa de precizie", "Culoarea carcasei"], c: [0, 1, 2, 3], ex: "Culoarea carcasei nu este un criteriu de clasificare." },
    { id: "q6", tip: "unic", text: "Acul unui miliampermetru deviază cu 40 de diviziuni când curentul crește cu 20&nbsp;mA. Care este sensibilitatea lui?", opt: ["0,5&nbsp;div/mA", "2&nbsp;div/mA", "20&nbsp;div/mA", "800&nbsp;div/mA"], c: 1, ex: "S = Δα/ΔI = 40 div : 20 mA = 2 div/mA; valoarea diviziunii este 0,5 mA." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un ampermetru de clasa 2,5 are calibrul de 2&nbsp;A. Determină eroarea absolută a măsurărilor făcute cu el.",
      cer: [{ l: "ΔI", u: "A", v: 0.05 }], indiciu: "ΔI = εImax.",
      rez: { seDa: [`${q("epsK")} = 2,5&nbsp;%`, `${q("Xm")} = 2&nbsp;A`], si: [`${q("epsK")} = 0,025`], pasi: ["ΔI = 0,025 × 2&nbsp;A = 0,05&nbsp;A"], r: "ΔI = 0,05&nbsp;A" } },
    { id: "p2", nivel: 2, text: "Un miliampermetru fără clasă de precizie indicată are calibrul de 100&nbsp;mA și 50 de diviziuni. Determină eroarea absolută a citirii.",
      cer: [{ l: "ΔI", u: "mA", v: 1 }], indiciu: "Calculează valoarea unei diviziuni și ia jumătate din ea.",
      rez: { seDa: [`${q("Xm")} = 100&nbsp;mA`, "N = 50 de diviziuni"], si: ["rezultatul se poate lăsa în mA"], pasi: [`${q("cdiv")} = ${fr("100&nbsp;mA", "50")} = 2&nbsp;mA/div`, "ΔI = 0,5 × 2&nbsp;mA = 1&nbsp;mA"], r: "ΔI = 1&nbsp;mA" } },
    { id: "p3", nivel: 2, text: "Un voltmetru de clasa 1,5 are domeniile 3&nbsp;V și 30&nbsp;V. Cu el se măsoară o tensiune de 2,4&nbsp;V. Determină eroarea absolută pe fiecare domeniu.",
      cer: [{ l: "ΔU (3 V)", u: "V", v: 0.045 }, { l: "ΔU (30 V)", u: "V", v: 0.45 }], indiciu: "ΔU = εUmax pentru fiecare domeniu.",
      rez: { seDa: [`${q("epsK")} = 1,5&nbsp;%`, "domeniile: 3&nbsp;V și 30&nbsp;V", "U = 2,4&nbsp;V"], si: [`${q("epsK")} = 0,015`], pasi: ["Domeniul de 3&nbsp;V: ΔU = 0,015 × 3 = 0,045&nbsp;V (eroare relativă ≈ 1,9&nbsp;%)", "Domeniul de 30&nbsp;V: ΔU = 0,015 × 30 = 0,45&nbsp;V (eroare relativă ≈ 19&nbsp;%)"], r: "0,045&nbsp;V și 0,45&nbsp;V; domeniul de 3&nbsp;V este cel potrivit" } },
    { id: "p4", nivel: 3, text: "Acul unui miliampermetru deviază cu 40 de diviziuni când intensitatea curentului crește cu 20&nbsp;mA. Determină sensibilitatea aparatului și valoarea unei diviziuni. Ce curent arată acul deviat cu 75 de diviziuni?",
      cer: [{ l: q("sens"), u: "div/mA", v: 2 }, { l: q("cdiv"), u: "mA", v: 0.5 }, { l: q("I"), u: "mA", v: 37.5 }], indiciu: "S = Δα/ΔI; C = 1/S; I = C · n.",
      rez: { seDa: ["Δα = 40 div", "ΔI = 20&nbsp;mA", "n = 75 div"], si: ["mărimile se pot lăsa în mA"], pasi: [`${q("sens")} = ${fr("Δα", "ΔI")} = ${fr("40 div", "20 mA")} = 2&nbsp;div/mA`, `${q("cdiv")} = ${fr("1", q("sens"))} = 0,5&nbsp;mA/div`, `${q("I")} = ${q("cdiv")} · n = 0,5 × 75 = 37,5&nbsp;mA`], r: `${q("sens")} = 2&nbsp;div/mA; ${q("cdiv")} = 0,5&nbsp;mA/div; ${q("I")} = 37,5&nbsp;mA` } }
  ]
};

/* ===================== Lucrarea de laborator 1 (ambele profiluri) ===================== */
P["c5-lab1"] = {
  tip: "lab", cap: "c5", lab: "labTEM", titlu: "Lucrarea de laborator 1. Determinarea tensiunii electromotoare și a rezistenței interioare a unei surse",
  scop: "Studiul experimental al legii lui Ohm pentru circuitul întreg și determinarea tensiunii electromotoare și a rezistenței interioare a unei surse.",
  teorie: `<p>Un voltmetru legat direct la bornele sursei arată ${sb("U", "V")} = ${fr(`${q("emf")}${q("RV")}`, `${q("RV")} + ${q("rin")}`)}. Rezistența voltmetrului este mult mai mare decât rezistența interioară a sursei (${q("RV")} ≫ ${q("rin")}), deci indicația lui este practic egală cu tensiunea electromotoare: ${sb("U", "V")} ≈ ${q("emf")}. Notăm această valoare cu ${sb("ℰ", "0")}.</p>
    <p>Când sursa alimentează un reostat, tensiunea la borne este ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}. Graficul U(I) este o dreaptă: ea taie axa tensiunii în punctul ${q("emf")} și axa intensității în punctul ${q("Isc")}. Pentru două puncte ale dreptei:</p>
    <p style="text-align:center">${q("rin")} = ${fr(`${sb("U", "1")} − ${sb("U", "2")}`, `${sb("I", "2")} − ${sb("I", "1")}`)}</p>
    <p><b>Aparate și materiale:</b> sursă de tensiune, reostat, ampermetru, voltmetru, întrerupător, fire de conexiune.</p>
    <p><b>Întrebări:</b> 1. Ce afirmă legea lui Ohm pentru o porțiune de circuit și pentru circuitul întreg? 2. Ce rezistență trebuie să aibă voltmetrul și de ce? 3. De ce se evită pozițiile reostatului cu rezistență foarte mică?</p>`
};

/* ===================== Lucrarea de laborator 2 (profilul real) ===================== */
P["c5-lab2"] = {
  tip: "lab", cap: "c5", profil: "real", lab: "labRezistivitate", titlu: "Lucrarea de laborator 2. Determinarea rezistivității unui conductor",
  scop: "Determinarea experimentală a rezistivității unui conductor metalic cu ajutorul ampermetrului și al voltmetrului.",
  teorie: `<p>Folosim un <b>potențiometru cu fir</b>: un fir metalic întins pe o riglă gradată și un contact C care alunecă de-a lungul lui. Mutând contactul, schimbăm lungimea ${q("lf")} a porțiunii de fir prin care trece curentul. Reostatul reglează intensitatea curentului.</p>
    <p>Din ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}, ${q("Rr")} = ${fr(q("U"), q("I"))} și ${q("Sf")} = ${fr(`π${q("df")}<sup>2</sup>`, "4")} rezultă:</p>
    <p style="text-align:center">${q("rho")} = ${fr(`π${q("U")}${q("df")}<sup>2</sup>`, `4${q("I")}${q("lf")}`)}</p>
    <p><b>Erorile.</b> Eroarea relativă se estimează cu formula <i>ε</i> = Δ<i>U</i>/<i>U</i> + Δ<i>I</i>/<i>I</i> + Δ<i>l</i>/<i>l</i> + 2Δ<i>d</i>/<i>d</i> + Δπ/π, iar eroarea absolută Δρ = <i>ε</i>ρ. Rezultatul se scrie ρ = (ρ ± Δρ)&nbsp;Ω·m.</p>
    <p><b>Aparate și materiale:</b> sursă de tensiune, reostat, ampermetru, voltmetru, potențiometru cu fir, micrometru (sau șubler), întrerupător, fire de conexiune.</p>
    <p><b>Întrebări:</b> 1. Cum depinde rezistența unui conductor de dimensiunile lui și de substanță? 2. Ce este rezistivitatea și care este unitatea ei? 3. Care măsurare introduce cea mai mare eroare?</p>`
};

/* ===================== Rezumat ===================== */
P["c5-rezumat"] = {
  tip: "rezumat", cap: "c5", titlu: "Rezumatul capitolului V",
  cartonase: [
    ["Curentul electric", `Mișcarea ordonată a purtătorilor de sarcină; sensul lui este sensul mișcării sarcinilor pozitive. ${q("I")} = ${fr(q("Dq"), q("Dt"))}, în amperi.`],
    ["Sursa de curent", `În sursă forțele secundare mută sarcinile pozitive spre borna pozitivă. ${q("emf")} = ${fr(q("Lsec"), q("q"))}, în volți.`],
    ["Legea lui Ohm pentru o porțiune", `${q("I")} = ${fr(q("U"), q("Rr"))}; rezistența ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} nu depinde de U și de I.`],
    ["Gruparea rezistoarelor", `În serie: același curent, ${q("Rsr")} = ${q("R1")} + ${q("R2")} + … În paralel: aceeași tensiune, 1/${q("Rpl")} = 1/${q("R1")} + 1/${q("R2")} + …`],
    ["Lucrul, puterea, legea lui Joule", `${q("Lc")} = ${q("I")}${q("U")}${q("t")}; ${q("P")} = ${q("I")}${q("U")}; ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}; 1&nbsp;kW·h = 3,6${p10(6)}&nbsp;J.`],
    ["Circuitul întreg", `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}; ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}; la scurtcircuit ${q("Isc")} = ${fr(q("emf"), q("rin"))}.`],
    ["Puterea și randamentul", `${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)} pentru ${q("Rr")} = ${q("rin")}; ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.`],
    ["Multimetrul", "Ampermetrul în serie, voltmetrul în paralel; se începe cu domeniul cel mai mare; rezistența se măsoară cu sursa deconectată. „1” înseamnă depășirea domeniului."],
    ["Extindere: Kirchhoff", `Nodul: Σ${q("I")} = 0. Ochiul: Σ${q("I")}${q("Rr")} = Σ${q("emf")}. Surse în serie: n${q("emf")}, n${q("rin")}; în paralel: ${q("emf")}, ${q("rin")}/m.`],
    ["Extindere: aparatele", `Șuntul: ${q("Rsh")} = ${q("RA")}/(n − 1); rezistența adițională: ${q("Rad")} = ${q("RV")}(n − 1). Clasa de precizie: ${q("DX")} = ${q("epsK")}${q("Xm")}.`]
  ],
  formule: [
    ["Intensitatea curentului", `${q("I")} = ${fr(q("Dq"), q("Dt"))}`, "A"],
    ["Tensiunea electromotoare", `${q("emf")} = ${fr(q("Lsec"), q("q"))}`, "V"],
    ["Legea lui Ohm (porțiune)", `${q("I")} = ${fr(q("U"), q("Rr"))}`, "A"],
    ["Rezistența conductorului", `${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}`, "Ω"],
    ["Gruparea în serie", `${q("Rsr")} = ${q("R1")} + ${q("R2")}`, "Ω"],
    ["Gruparea în paralel", `${fr("1", q("Rpl"))} = ${fr("1", q("R1"))} + ${fr("1", q("R2"))}`, "Ω"],
    ["Lucrul curentului", `${q("Lc")} = ${q("I")}${q("U")}${q("t")}`, "J"],
    ["Puterea curentului", `${q("P")} = ${q("I")}${q("U")}`, "W"],
    ["Legea lui Joule", `${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}`, "J"],
    ["Legea lui Ohm (circuit întreg)", `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}`, "A"],
    ["Tensiunea la bornele sursei", `${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}`, "V"],
    ["Curentul de scurtcircuit", `${q("Isc")} = ${fr(q("emf"), q("rin"))}`, "A"],
    ["Puterea maximă", `${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}`, "W"],
    ["Randamentul", `${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}`, "–"]
  ],
  obiective: [
    "Pot explica ce este curentul electric, care sunt condițiile lui de existență și ce rol are sursa.",
    "Pot calcula intensitatea curentului, sarcina transportată și lucrul forțelor secundare.",
    "Pot aplica legea lui Ohm pentru o porțiune de circuit și pot calcula rezistența unui conductor.",
    "Pot calcula rezistența echivalentă a grupărilor de rezistoare și curenții din ele.",
    "Pot calcula lucrul și puterea curentului și căldura degajată după legea lui Joule.",
    "Pot aplica legea lui Ohm pentru circuitul întreg și pot calcula randamentul și puterea maximă.",
    "Pot măsura corect tensiunea, intensitatea și rezistența cu multimetrul digital.",
    "Pot determina experimental tensiunea electromotoare și rezistența interioară a unei surse.",
    "Profilul real: pot determina experimental rezistivitatea unui conductor și pot estima erorile."
  ],
  exemple: [
    { niv: "usor", text: "La capetele unui rezistor de 40&nbsp;Ω tensiunea este de 10&nbsp;V. Ce curent trece prin el și ce sarcină trece prin secțiunea lui în 2&nbsp;min?",
      rez: { seDa: [`${q("Rr")} = 40${O}`, `${q("U")} = 10&nbsp;V`, `${q("t")} = 2&nbsp;min`], si: [`${q("t")} = 120&nbsp;s`], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("10", "40")}&nbsp;A = 0,25&nbsp;A`, `${q("q")} = ${q("I")}${q("t")} = 0,25 × 120&nbsp;C = 30&nbsp;C`], r: `${q("I")} = 0,25&nbsp;A; ${q("q")} = 30&nbsp;C` } },
    { niv: "usor", text: "Prin becul unei lămpi de birou, alimentate la 220&nbsp;V, trece un curent de 0,5&nbsp;A. Determină puterea becului și energia consumată în 3&nbsp;h, în kilowatt-oră.",
      rez: { seDa: [`${q("U")} = 220&nbsp;V`, `${q("I")} = 0,5&nbsp;A`, `${q("t")} = 3&nbsp;h`], si: ["energia se cere în kW·h, deci timpul rămâne în ore"], pasi: [`${q("P")} = ${q("I")}${q("U")} = 0,5 × 220 = 110&nbsp;W = 0,11&nbsp;kW`, `W = ${q("P")}${q("t")} = 0,11&nbsp;kW × 3&nbsp;h = 0,33&nbsp;kW·h`], r: `${q("P")} = 110&nbsp;W; W = 0,33&nbsp;kW·h` } },
    { niv: "mediu", text: "Spirala unui încălzitor este făcută dintr-un fir de nicrom (ρ = 1,1·10⁻⁶&nbsp;Ω·m) cu lungimea de 2&nbsp;m și aria secțiunii de 0,5&nbsp;mm². Determină rezistența spiralei și curentul prin ea la tensiunea de 4,4&nbsp;V.",
      rez: { seDa: [`${q("rho")} = ${s("1,1", -6, "Ω·m")}`, `${q("lf")} = 2&nbsp;m`, `${q("Sf")} = 0,5&nbsp;mm²`, `${q("U")} = 4,4&nbsp;V`], si: [`${q("Sf")} = ${s("5", -7, "m²")}`], pasi: [`${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = ${fr(`1,1${p10(-6)} × 2`, `5${p10(-7)}`)}${O} = 4,4${O}`, `${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4,4", "4,4")}&nbsp;A = 1&nbsp;A`], r: `${q("Rr")} = 4,4${O}; ${q("I")} = 1&nbsp;A` } },
    { niv: "mediu", text: "O sursă cu ℰ = 6&nbsp;V și r = 0,5&nbsp;Ω alimentează un rezistor de 2,5&nbsp;Ω. Determină curentul, tensiunea la bornele sursei și randamentul circuitului.",
      rez: { seDa: [`${q("emf")} = 6&nbsp;V`, `${q("rin")} = 0,5${O}`, `${q("Rr")} = 2,5${O}`], si: ["datele sunt în SI"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("6", "3")}&nbsp;A = 2&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 2 × 2,5 = 5&nbsp;V`, `${q("eta")} = ${fr("2,5", "3")} ≈ 83,3&nbsp;%`], r: `${q("I")} = 2&nbsp;A; ${q("U")} = 5&nbsp;V; ${q("eta")} ≈ 83,3&nbsp;%` } },
    { niv: "avansat", text: "Rezistorul R₁ = 3&nbsp;Ω este legat în serie cu două rezistoare de câte 6&nbsp;Ω legate în paralel. Gruparea este conectată la 18&nbsp;V. Determină curentul prin fiecare rezistor și puterea totală.",
      rez: { seDa: [`${q("R1")} = 3${O}`, `${q("R2")} = ${sb("R", "3")} = 6${O}`, `${q("U")} = 18&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${sb("R", "23")} = ${fr("6", "2")}${O} = 3${O}; ${sb("R", "e")} = 3 + 3 = 6${O}`, `${q("I1")} = ${fr("18", "6")}&nbsp;A = 3&nbsp;A; prin ramurile egale curentul se împarte în jumătate: ${q("I2")} = ${sb("I", "3")} = 1,5&nbsp;A`, `${q("P")} = ${q("U")}${q("I")} = 18 × 3 = 54&nbsp;W`], r: `${q("I1")} = 3&nbsp;A; ${q("I2")} = ${sb("I", "3")} = 1,5&nbsp;A; ${q("P")} = 54&nbsp;W` } },
    { niv: "avansat", text: "O sursă are ℰ = 12&nbsp;V și r = 2&nbsp;Ω. Ce rezistență exterioară dă puterea maximă și cât este aceasta? Ce putere și ce randament se obțin cu un rezistor de 6&nbsp;Ω?",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("rin")} = 2${O}`, `${q("Rr")} = 6${O}`], si: ["datele sunt în SI"], pasi: [`Puterea este maximă pentru ${q("Rr")} = ${q("rin")} = 2${O}: ${q("Pmax")} = ${fr("12<sup>2</sup>", "4 × 2")}&nbsp;W = 18&nbsp;W`, `Cu 6${O}: ${q("I")} = ${fr("12", "6 + 2")}&nbsp;A = 1,5&nbsp;A; ${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = 2,25 × 6 = 13,5&nbsp;W`, `${q("eta")} = ${fr("6", "8")} = 75&nbsp;%`], r: `${q("Pmax")} = 18&nbsp;W la 2${O}; cu 6${O}: ${q("P")} = 13,5&nbsp;W, ${q("eta")} = 75&nbsp;%` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c5-evaluare-r"] = {
  tip: "evaluare", cap: "c5", profil: "real", titlu: "Evaluare sumativă · Capitolul V · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Dacă lungimea unui fir se triplează, rezistența lui crește de ___ ori.", c: ["3", "trei"] },
        { text: "Forțele de natură neelectrică care acționează în sursă se numesc forțe ___ .", c: ["secundare"] },
        { text: "La gruparea în ___ a rezistoarelor tensiunea este aceeași pe toate rezistoarele.", c: ["paralel"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Rezistivitatea", "Tensiunea electromotoare", "Puterea curentului", "Sarcina electrică"], dr: ["A·s", "W", "Ω·m", "V"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Intensitatea curentului de scurtcircuit este egală cu raportul dintre tensiunea electromotoare și rezistența interioară.", c: true },
        { text: "La gruparea în serie rezistența echivalentă este mai mică decât cea mai mică dintre rezistențe.", c: false },
        { text: "Puterea dezvoltată de sursă în circuitul exterior este maximă când rezistența exterioară este egală cu cea interioară.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Scurtcircuitul`, `Siguranța fuzibilă`, `Reostatul`], dr: [`Schimbă treptat curentul din circuit`, `Rezistența exterioară este aproape zero, iar curentul foarte mare`, `Întrerupe circuitul când curentul este prea mare`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Un fir de cupru (<i>ρ</i> = 1,7·10<sup>−8</sup> Ω·m) are lungimea de 20&nbsp;m și aria secțiunii de 1&nbsp;mm². Determină rezistența firului și puterea care se pierde în el la un curent de 10&nbsp;A.`, cer: [{ l: "<i>R</i>", u: `Ω`, v: 0.34, p: 1.5 }, { l: "<i>P</i>", u: `W`, v: 34, p: 1.5 }],
      rez: { seDa: [`<i>ρ</i> = 1,7·10<sup>−8</sup> Ω·m`, `<i>l</i> = 20&nbsp;m`, `<i>S</i> = 1&nbsp;mm²`, `<i>I</i> = 10&nbsp;A`], si: [`<i>S</i> = 10<sup>−6</sup> m²`], pasi: [`<i>R</i> = ${fr(`<i>ρl</i>`, `<i>S</i>`)} = ${fr(`1,7·10<sup>−8</sup> × 20`, `10<sup>−6</sup>`)} = 0,34&nbsp;Ω`, `<i>P</i> = <i>I</i><sup>2</sup><i>R</i> = 100 × 0,34 = 34&nbsp;W`], r: `0,34&nbsp;Ω; 34&nbsp;W` } },
    { id: "e6", pct: 3, tip: "prob", text: "Printr-un conductor cu rezistența de 15&nbsp;Ω trece un curent de 0,8&nbsp;A. Determină: a) tensiunea dintre capetele conductorului; b) sarcina care trece prin secțiunea lui în 50&nbsp;s.",
      cer: [{ l: q("U"), u: "V", v: 12, p: 1.5 }, { l: q("q"), u: "C", v: 40, p: 1.5 }],
      rez: { seDa: [`${q("Rr")} = 15${O}`, `${q("I")} = 0,8&nbsp;A`, `${q("t")} = 50&nbsp;s`], si: ["datele sunt în SI"], pasi: [`a) ${q("U")} = ${q("I")}${q("Rr")} = 0,8 × 15 = 12&nbsp;V`, `b) ${q("q")} = ${q("I")}${q("t")} = 0,8 × 50 = 40&nbsp;C`], r: `${q("U")} = 12&nbsp;V; ${q("q")} = 40&nbsp;C` } },
    { id: "e7", pct: 3, tip: "prob", text: "Rezistorul R₁ = 4&nbsp;Ω este legat în serie cu gruparea în paralel a rezistoarelor R₂ = 12&nbsp;Ω și R₃ = 6&nbsp;Ω. Prin R₁ trece un curent de 2&nbsp;A. Determină: a) rezistența echivalentă; b) curentul prin R₃; c) tensiunea aplicată grupării.",
      cer: [{ l: sb("R", "e"), u: "Ω", v: 8, p: 1 }, { l: sb("I", "3"), u: "A", v: 1.333, p: 1 }, { l: q("U"), u: "V", v: 16, p: 1 }],
      rez: { seDa: [`${q("R1")} = 4${O}; ${q("R2")} = 12${O}; ${sb("R", "3")} = 6${O}`, `${q("I1")} = 2&nbsp;A`], si: ["datele sunt în SI"], pasi: [`a) ${sb("R", "23")} = ${fr("12 × 6", "18")}${O} = 4${O}; ${sb("R", "e")} = 4 + 4 = 8${O}`, `b) ${sb("U", "23")} = ${q("I1")}${sb("R", "23")} = 2 × 4 = 8&nbsp;V; ${sb("I", "3")} = ${fr("8", "6")}&nbsp;A ≈ 1,33&nbsp;A`, `c) ${q("U")} = ${q("I1")}${sb("R", "e")} = 2 × 8 = 16&nbsp;V`], r: `${sb("R", "e")} = 8${O}; ${sb("I", "3")} ≈ 1,33&nbsp;A; ${q("U")} = 16&nbsp;V` } },
    { id: "e8", pct: 3, tip: "prob", text: "Când la o sursă se conectează un rezistor de 1&nbsp;Ω, în el se dezvoltă puterea de 16&nbsp;W. Dacă rezistorul este înlocuit cu unul de 4&nbsp;Ω, puterea rămâne tot 16&nbsp;W. Determină: a) tensiunea electromotoare a sursei; b) rezistența ei interioară; c) randamentul circuitului în al doilea caz.",
      cer: [{ l: q("emf"), u: "V", v: 12, p: 1 }, { l: q("rin"), u: "Ω", v: 2, p: 1 }, { l: q("eta"), u: "%", v: 66.67, p: 1 }],
      rez: { seDa: [`${q("R1")} = 1${O}; ${sb("P", "1")} = 16&nbsp;W`, `${q("R2")} = 4${O}; ${sb("P", "2")} = 16&nbsp;W`], si: ["datele sunt în SI"], pasi: [`Din P = I²R: ${q("I1")} = ${rad(fr("16", "1"))} = 4&nbsp;A; ${q("I2")} = ${rad(fr("16", "4"))} = 2&nbsp;A`, `${q("emf")} = ${q("I1")}(${q("R1")} + ${q("rin")}) = ${q("I2")}(${q("R2")} + ${q("rin")}) ⇒ 4 + 4r = 8 + 2r ⇒ ${q("rin")} = 2${O}; ${q("emf")} = 4 × 3 = 12&nbsp;V`, `${q("eta")} = ${fr(q("R2"), `${q("R2")} + ${q("rin")}`)} = ${fr("4", "6")} ≈ 66,7&nbsp;%`], r: `${q("emf")} = 12&nbsp;V; ${q("rin")} = 2${O}; ${q("eta")} ≈ 66,7&nbsp;%` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c5-evaluare-u"] = {
  tip: "evaluare", cap: "c5", profil: "uman", titlu: "Evaluare sumativă · Capitolul V · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Curentul electric este mișcarea ___ a particulelor încărcate.", c: ["ordonată", "ordonata", "dirijată", "dirijata"] },
        { text: "Unitatea rezistenței electrice în SI este ___ .", c: ["ohmul", "ohm", "Ω"] },
        { text: "La gruparea în ___ a rezistoarelor prin toate rezistoarele trece același curent.", c: ["serie"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Rezistența electrică", "Intensitatea curentului", "Lucrul curentului", "Tensiunea electrică"], dr: ["V", "J", "Ω", "A"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "În metale purtătorii liberi de sarcină electrică sunt electronii.", c: true },
        { text: "Rezistența unui fir nu depinde de lungimea lui.", c: false },
        { text: "Ampermetrul se leagă în paralel cu consumatorul.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Ampermetrul`, `Voltmetrul`, `Siguranța fuzibilă`], dr: [`Întrerupe circuitul când curentul este prea mare`, `Se leagă în serie cu consumatorul`, `Se leagă în paralel cu consumatorul`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Un încălzitor electric de 1100&nbsp;W lucrează la tensiunea de 220&nbsp;V. Determină curentul prin el și rezistența lui.`, cer: [{ l: "<i>I</i>", u: `A`, v: 5, p: 1.5 }, { l: "<i>R</i>", u: `Ω`, v: 44, p: 1.5 }],
      rez: { seDa: [`<i>P</i> = 1100&nbsp;W`, `<i>U</i> = 220&nbsp;V`], si: [`mărimile sunt în SI`], pasi: [`<i>I</i> = ${fr(`<i>P</i>`, `<i>U</i>`)} = ${fr(`1100`, `220`)} = 5&nbsp;A`, `<i>R</i> = ${fr(`<i>U</i>`, `<i>I</i>`)} = ${fr(`220`, `5`)} = 44&nbsp;Ω`], r: `5&nbsp;A; 44&nbsp;Ω` } },
    { id: "e6", pct: 3, tip: "prob", text: "Prin secțiunea unui conductor trec 36&nbsp;C de sarcină în 2&nbsp;min. Determină: a) intensitatea curentului; b) în cât timp trece prin secțiune sarcina de 90&nbsp;C.",
      cer: [{ l: q("I"), u: "A", v: 0.3, p: 1.5 }, { l: q("t"), u: "s", v: 300, p: 1.5 }],
      rez: { seDa: [`${q("q")} = 36&nbsp;C`, `${q("t")} = 2&nbsp;min`, `${q("q")}′ = 90&nbsp;C`], si: [`${q("t")} = 120&nbsp;s`], pasi: [`a) ${q("I")} = ${fr(q("q"), q("t"))} = ${fr("36", "120")}&nbsp;A = 0,3&nbsp;A`, `b) ${q("t")}′ = ${fr(`${q("q")}′`, q("I"))} = ${fr("90", "0,3")}&nbsp;s = 300&nbsp;s`], r: `${q("I")} = 0,3&nbsp;A; ${q("t")}′ = 300&nbsp;s = 5&nbsp;min` } },
    { id: "e7", pct: 3, tip: "prob", text: "Rezistoarele R₁ = 6&nbsp;Ω și R₂ = 3&nbsp;Ω sunt legate în paralel, iar gruparea lor este legată în serie cu R₃ = 4&nbsp;Ω. Prin R₃ trece un curent de 1,5&nbsp;A. Determină: a) rezistența echivalentă a circuitului; b) curentul prin R₂.",
      cer: [{ l: sb("R", "e"), u: "Ω", v: 6, p: 1.5 }, { l: q("I2"), u: "A", v: 1, p: 1.5 }],
      rez: { seDa: [`${q("R1")} = 6${O}; ${q("R2")} = 3${O}; ${sb("R", "3")} = 4${O}`, `${sb("I", "3")} = 1,5&nbsp;A`], si: ["datele sunt în SI"], pasi: [`a) ${sb("R", "12")} = ${fr("6 × 3", "9")}${O} = 2${O}; ${sb("R", "e")} = 2 + 4 = 6${O}`, `b) ${sb("U", "12")} = ${sb("I", "3")}${sb("R", "12")} = 1,5 × 2 = 3&nbsp;V; ${q("I2")} = ${fr("3", "3")}&nbsp;A = 1&nbsp;A`], r: `${sb("R", "e")} = 6${O}; ${q("I2")} = 1&nbsp;A` } },
    { id: "e8", pct: 3, tip: "prob", text: "La bornele unei surse cu tensiunea electromotoare de 9&nbsp;V și rezistența interioară de 0,5&nbsp;Ω este conectat un consumator de 17,5&nbsp;Ω. Determină: a) intensitatea curentului; b) căldura degajată în consumator în 5&nbsp;min.",
      cer: [{ l: q("I"), u: "A", v: 0.5, p: 1.5 }, { l: q("Qj"), u: "J", v: 1312.5, p: 1.5 }],
      rez: { seDa: [`${q("emf")} = 9&nbsp;V`, `${q("rin")} = 0,5${O}`, `${q("Rr")} = 17,5${O}`, `${q("t")} = 5&nbsp;min`], si: [`${q("t")} = 300&nbsp;s`], pasi: [`a) ${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("9", "18")}&nbsp;A = 0,5&nbsp;A`, `b) ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} = 0,25 × 17,5 × 300&nbsp;J = 1312,5&nbsp;J`], r: `${q("I")} = 0,5&nbsp;A; ${q("Qj")} ≈ 1,31&nbsp;kJ` } }
  ]
};
})();
