/* Capitolul I. Optica geometrică (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Unghiurile se măsoară de la perpendiculara (normala) ridicată în punctul de incidență.
   În formula lentilei (și a oglinzii) distanța până la imaginea virtuală și distanța focală a sistemului divergent se iau cu semnul minus.
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 3·10⁸ m/s
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const C = s("3", 8, "m/s");
const n1 = q("nn", "<i>n</i><sub>1</sub>"), n2 = q("nn", "<i>n</i><sub>2</sub>"), v1 = q("vm", "<span class='mi'>𝓋</span><sub>1</sub>"), v2 = q("vm", "<span class='mi'>𝓋</span><sub>2</sub>");
const sin = (x) => `sin&nbsp;${x}`, d0 = "<i>d</i><sub>0</sub>";

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Vezi în jurul tău mii de obiecte care nu emit lumină: o carte, un perete, propriul chip în oglindă. Le vezi pentru că lumina se întoarce de la suprafața lor. Afli după ce reguli se reflectă lumina și de ce imaginea din oglinda plană pare să fie în spatele ei.",
  invata: [
    { t: "p", h: "Într-un mediu omogen și transparent lumina se propagă în linie dreaptă. Direcția ei o reprezentăm printr-o linie cu săgeată, numită <b>rază de lumină</b>. Când lumina ajunge la suprafața de separare a două medii, o parte din ea se întoarce în mediul din care a venit." },
    { t: "def", titlu: "Reflexia luminii", h: "<p><b>Reflexia luminii</b> este fenomenul de întoarcere a luminii în mediul din care a venit, la întâlnirea suprafeței de separare a două medii.</p>" },
    { t: "fig", id: "foto-lac", foto: "img/t110-lac.webp", alt: "Munți cu zăpadă și brazi care se reflectă într-un lac liniștit", cap: "Un lac liniștit reflectă munții ca o oglindă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.2, y: 26.5, t: "Muntele", d: "Lumina Soarelui se reflectă de la el în toate direcțiile. O parte ajunge direct la noi, alta cade pe apă.", k: ["mun"] },
        { x: 44.6, y: 63.5, t: "Imaginea din apă", d: "Este răsturnată față de munte și puțin mai întunecată: apa reflectă doar o parte din lumină.", k: ["img"] },
        { x: 67.0, y: 91.3, t: "Apa de lângă mal", d: "Aici privim aproape vertical, iar apa reflectă puțină lumină. De aceea se vede fundul lacului.", k: ["apa"] }
      ] },
    { t: "fig", id: "foto-reflexie", foto: "img/t110-masa.webp", alt: "O rază laser cade pe o oglindă așezată pe masă și se reflectă; unghiurile față de perpendiculară sunt egale", cap: "Raza incidentă AO, raza reflectată OB și perpendiculara OC ridicată în punctul de incidență O. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 67.0, y: 62.2, t: "Suprafața reflectătoare", d: "Oglinda plană: o suprafață netedă care reflectă aproape toată lumina.", k: ["ogl"] },
        { x: 37.2, y: 27.2, t: "Raza incidentă AO", d: "Raza care cade pe suprafață. Punctul O se numește punct de incidență.", k: ["inc"] },
        { x: 62.9, y: 27.2, t: "Raza reflectată OB", d: "Raza care se întoarce de la suprafață în același mediu.", k: ["refl"] },
        { x: 50.0, y: 14.6, t: "Perpendiculara OC", d: "Dreapta perpendiculară pe suprafață în punctul de incidență. Față de ea se măsoară unghiurile.", k: ["norm"] },
        { x: 44.3, y: 33.1, t: `Unghiul de incidență ${q("alf")}`, d: "Unghiul dintre raza incidentă și perpendiculară, nu dintre rază și suprafață.", k: ["alfa"] },
        { x: 56.0, y: 31.7, t: `Unghiul de reflexie ${q("bet")}`, d: "Unghiul dintre raza reflectată și perpendiculară. Este egal cu unghiul de incidență.", k: ["beta"] }
      ] },
    { t: "ret", titlu: "Legile reflexiei luminii", h: "<p>1. Raza incidentă, raza reflectată și perpendiculara ridicată pe suprafață în punctul de incidență se află în același plan.</p><p>2. Unghiul de reflexie este egal cu unghiul de incidență: β = α.</p>" },
    { t: "sim", nume: "reflexie" },
    { t: "fbox", titlu: "legii reflexiei", f: `${q("bet")} = ${q("alf")}`, q: ["bet", "alf"],
      forme: { alf: `${q("alf")} = ${q("bet")}` },
      nota: `Unghiul dintre raza incidentă și suprafața oglinzii este 90° − ${q("alf")}, iar unghiul dintre raza incidentă și raza reflectată este ${q("alf")} + ${q("bet")} = 2${q("alf")}.` },
    { t: "stop", q: "O rază cade pe o oglindă plană și formează cu suprafața ei unghiul de 30°. Care este unghiul de reflexie?",
      opt: ["30°", "60°", "90°", "120°"], c: 1,
      ex: "Unghiul de incidență se măsoară de la perpendiculară: α = 90° − 30° = 60°. Atunci β = α = 60°.",
      indiciu: "Unghiurile se măsoară de la perpendiculară, nu de la suprafață." },
    { t: "p", h: "Drumul razelor de lumină este reversibil: dacă raza cade pe oglindă pe direcția BO, ea se reflectă pe direcția OA. O suprafață netedă reflectă un fascicul paralel tot ca fascicul paralel; aceasta este <b>reflexia regulată</b>. Suprafețele aspre (hârtia, peretele, pânza) au mici denivelări orientate diferit și împrăștie lumina în toate direcțiile; aceasta este <b>reflexia difuză</b>. Datorită reflexiei difuze vedem obiectele care nu emit lumină, din orice loc al camerei." },
    { t: "fig", id: "foto-difuza", foto: "img/t110-difuza.webp", alt: "O carte deschisă cu pagini albe și o oglindă rotundă sub lumina unei lămpi", cap: "Reflexia difuză pe hârtie și reflexia regulată pe oglindă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.6, y: 47.6, t: "Hârtia", d: "Are fibre mici, orientate diferit, și împrăștie lumina în toate direcțiile. De aceea pagina se vede la fel de bine din orice loc.", k: ["foi"] },
        { x: 84.1, y: 39.7, t: "Oglinda", d: "Reflectă lumina într-o singură direcție. În ea se vede imaginea lămpii.", k: ["ogl"] },
        { x: 64.0, y: 6.6, t: "Lampa", d: "Este sursa de lumină. Hârtia și oglinda nu emit lumină, ci doar o reflectă.", k: ["lam"] }
      ] },
    { t: "fig", id: "foto-oglindaPlana", foto: "img/t29-fond.webp", alt: "Razele de la sursa S se reflectă de oglinda plană spre ochi; prelungirile lor se întâlnesc în S1, în spatele oglinzii", cap: "Razele reflectate de oglinda plană par să vină din punctul S₁, aflat în spatele oglinzii. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 39.7, t: "Sursa de lumină S", d: "Un punct luminos aflat în fața oglinzii.", k: ["sursa"] },
        { x: 41.7, y: 31.7, t: "Razele incidente", d: "Pornesc de la sursă în direcții diferite și cad pe oglindă.", k: ["raze"] },
        { x: 30.5, y: 52.9, t: "Razele reflectate", d: "Se reflectă după legea β = α și ajung în ochiul observatorului.", k: ["refl"] },
        { x: 70.8, y: 43.7, t: "Imaginea S₁", d: "Razele reflectate nu se intersectează, se intersectează doar <b>prelungirile</b> lor. De aceea imaginea este <b>virtuală</b>: nu poate fi obținută pe un ecran.", k: ["prel"] },
        { x: 66.6, y: 14.3, t: "Distanțele până la oglindă", d: "Sursa și imaginea se află la aceeași distanță de oglindă, pe aceeași perpendiculară.", k: ["dist"] }
      ] },
    { t: "ret", titlu: "Imaginea în oglinda plană", h: "<p>Imaginea unui obiect în oglinda plană este <b>virtuală</b>, <b>dreaptă</b>, <b>de aceeași mărime</b> cu obiectul și <b>simetrică</b> cu obiectul față de oglindă: se află la aceeași distanță în spatele oglinzii. Stânga și dreapta își schimbă locul în imagine.</p>" },
    { t: "fig", id: "foto-lumanare", foto: "img/t110-lumanare.webp", alt: "O lumânare aprinsă în fața unei oglinzi verticale în care se vede imaginea ei", cap: "Lumânarea și imaginea ei în oglinda plană (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.7, y: 74.1, t: "Lumânarea", d: "Este obiectul. Razele ei pornesc în toate direcțiile, iar o parte cad pe oglindă.", k: ["lum"] },
        { x: 63.2, y: 59.5, t: "Imaginea", d: "Are aceeași mărime ca lumânarea. Pare mai mică doar pentru că este mai departe de noi. Dacă pui un ecran în spatele oglinzii, pe el nu apare nimic: imaginea este virtuală.", k: ["img"] },
        { x: 69.9, y: 17.2, t: "Oglinda", d: "Este o placă de sticlă cu un strat subțire de argint sau de aluminiu pe spate, care reflectă lumina.", k: ["ogl"] }
      ] },
    { t: "exemplu", enunt: "Unghiul dintre raza incidentă și raza reflectată este de 80°. Determină unghiul de incidență și unghiul dintre raza reflectată și suprafața oglinzii.",
      seDa: [`${q("alf")} + ${q("bet")} = 80°`], si: ["unghiurile se exprimă în grade"],
      pasi: [`Din legea reflexiei ${q("bet")} = ${q("alf")}, deci 2${q("alf")} = 80°, ${q("alf")} = 40°`, `Unghiul cu suprafața: 90° − ${q("bet")} = 90° − 40° = 50°`], r: `${q("alf")} = 40°; unghiul cu suprafața este de 50°` },
    { t: "ist", titlu: "Heron din Alexandria (sec. I)", h: "Matematician și inginer grec. A arătat că lumina care se reflectă de la o oglindă plană urmează drumul cel mai scurt dintre sursă și ochi, iar din această idee rezultă egalitatea unghiurilor de incidență și de reflexie." },
    { t: "ext", titlu: "Pentru curioși", h: "Reflectorii de pe bicicletă și de pe hainele cu benzi reflectorizante sunt formați din multe oglinzi mici așezate în unghi drept. Lumina farurilor se întoarce înapoi exact spre șofer, așa că biciclistul se vede noaptea de departe. Periscopul folosește două oglinzi plane înclinate la 45°." },
    { t: "fig", id: "foto-bicicleta", foto: "img/t110-bicicleta.webp", alt: "O bicicletă pe marginea unui drum, noaptea; reflectoarele și vesta strălucesc în lumina farurilor", cap: "Elementele reflectorizante se văd noaptea de departe (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 79.0, y: 51.6, t: "Ochii de pisică", d: "Conțin multe oglinzi mici așezate în unghi drept. Lumina se reflectă de mai multe ori și se întoarce exact de unde a venit.", k: ["cat"] },
        { x: 60.6, y: 38.4, t: "Vesta reflectorizantă", d: "Benzile ei conțin bile sau prisme foarte mici, care trimit lumina înapoi spre mașină.", k: ["ves"] },
        { x: 43.9, y: 28.4, t: "Farurile", d: "Șoferul vede reflectoarele puternic luminate, pentru că ele trimit lumina farurilor înapoi spre mașina lui. Bicicleta are nevoie și de far, și de stop.", k: ["far"] }
      ] },
    { t: "marimi", lista: ["alf", "bet"] },
    { t: "concepte", lista: ["reflexia luminii", "raza incidentă", "raza reflectată", "unghiul de incidență", "unghiul de reflexie", "reflexia difuză", "imaginea virtuală"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este unghiul de incidență?", opt: ["Unghiul dintre raza incidentă și suprafața oglinzii", "Unghiul dintre raza incidentă și perpendiculara ridicată în punctul de incidență", "Unghiul dintre raza incidentă și raza reflectată", "Unghiul dintre perpendiculară și suprafață"], c: 1, ex: "Unghiurile de incidență și de reflexie se măsoară de la perpendiculară." },
    { id: "q2", tip: "af", text: "Unghiul de reflexie este egal cu unghiul de incidență.", c: true, ex: "Adevărat: aceasta este a doua lege a reflexiei, β = α." },
    { id: "q3", tip: "comp", text: "Unghiul de incidență este de 35°. Unghiul de reflexie este de ___°.", num: true, c: [35], ex: "β = α = 35°." },
    { id: "q4", tip: "unic", text: "Raza cade perpendicular pe oglindă. Cât este unghiul de incidență?", opt: ["0°", "45°", "90°", "180°"], c: 0, ex: "Raza coincide cu perpendiculara, deci α = 0°. Ea se reflectă înapoi pe același drum." },
    { id: "q5", tip: "af", text: "Imaginea unui obiect în oglinda plană este reală.", c: false, ex: "Fals. Se intersectează doar prelungirile razelor reflectate, deci imaginea este virtuală." },
    { id: "q6", tip: "mult", text: "Bifează proprietățile imaginii date de oglinda plană.", opt: ["virtuală", "dreaptă", "de aceeași mărime cu obiectul", "răsturnată", "mărită"], c: [0, 1, 2], ex: "Imaginea în oglinda plană este virtuală, dreaptă, de aceeași mărime și simetrică cu obiectul." },
    { id: "q7", tip: "comp", text: "Unghiul dintre raza incidentă și raza reflectată este de 100°. Unghiul de incidență este de ___°.", num: true, c: [50], ex: "α + β = 2α = 100°, deci α = 50°." },
    { id: "q8", tip: "unic", text: "Datorită cărui fenomen vedem obiectele care nu emit lumină?", opt: ["Reflexiei difuze", "Refracției", "Dispersiei", "Absorbției"], c: 0, ex: "Suprafețele aspre împrăștie lumina în toate direcțiile, iar o parte din ea ajunge în ochii noștri." },
    { id: "q9", tip: "pot", text: "Potrivește fiecare element cu descrierea lui.", st: ["Raza incidentă", "Raza reflectată", "Perpendiculara"], dr: ["se întoarce de la suprafață în același mediu", "cade pe suprafața de separare", "formează un unghi de 90° cu suprafața"], c: [1, 0, 2], ex: "Unghiurile se măsoară de la perpendiculară." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Unghiul dintre raza incidentă și suprafața unei oglinzi plane este de 25°. Determină unghiul de reflexie.",
      cer: [{ l: q("bet"), u: "°", v: 65 }], indiciu: "Calculează mai întâi unghiul de incidență, măsurat de la perpendiculară.",
      rez: { seDa: ["unghiul cu suprafața: 25°"], si: ["unghiurile se exprimă în grade"], pasi: [`${q("alf")} = 90° − 25° = 65°`, `${q("bet")} = ${q("alf")} = 65°`], r: `${q("bet")} = 65°` } },
    { id: "p2", nivel: 1, text: "Un elev stă la distanța de 2&nbsp;m în fața unei oglinzi plane. La ce distanță de oglindă se află imaginea lui? Care este distanța dintre elev și imaginea sa?",
      cer: [{ l: "distanța imagine–oglindă", u: "m", v: 2 }, { l: "distanța elev–imagine", u: "m", v: 4 }], indiciu: "Imaginea este simetrică cu obiectul față de oglindă.",
      rez: { seDa: ["<i>d</i> = 2&nbsp;m"], si: ["datele sunt în SI"], pasi: ["Imaginea se află la aceeași distanță în spatele oglinzii: 2&nbsp;m", "Distanța elev–imagine: 2&nbsp;m + 2&nbsp;m = 4&nbsp;m"], r: "2&nbsp;m; 4&nbsp;m" } },
    { id: "p3", nivel: 2, text: "Unghiul dintre raza incidentă și raza reflectată este de 70°. Determină unghiul de incidență și unghiul dintre raza reflectată și suprafața oglinzii.",
      cer: [{ l: q("alf"), u: "°", v: 35 }, { l: "unghiul cu suprafața", u: "°", v: 55 }], indiciu: "α + β = 70°, iar β = α.",
      rez: { seDa: [`${q("alf")} + ${q("bet")} = 70°`], si: ["unghiurile se exprimă în grade"], pasi: [`2${q("alf")} = 70°, ${q("alf")} = 35°`, `unghiul cu suprafața: 90° − 35° = 55°`], r: `${q("alf")} = 35°; 55°` } },
    { id: "p4", nivel: 2, text: "Un elev se apropie de o oglindă plană cu viteza de 0,5&nbsp;m/s. Cu ce viteză se apropie el de imaginea sa? Cu cât se micșorează distanța dintre elev și imagine în 4&nbsp;s?",
      cer: [{ l: "viteza de apropiere", u: "m/s", v: 1 }, { l: "micșorarea distanței", u: "m", v: 4 }], indiciu: "Imaginea se apropie de oglindă la fel de repede ca elevul.",
      rez: { seDa: [`<span class='mi'>𝓋</span> = 0,5&nbsp;m/s`, `${q("t")} = 4&nbsp;s`], si: ["datele sunt în SI"], pasi: ["Elevul și imaginea se apropie de oglindă, fiecare cu 0,5&nbsp;m/s, deci unul de altul cu 0,5&nbsp;m/s + 0,5&nbsp;m/s = 1&nbsp;m/s", "În 4&nbsp;s: 1&nbsp;m/s × 4&nbsp;s = 4&nbsp;m"], r: "1&nbsp;m/s; 4&nbsp;m" } },
    { id: "p5", nivel: 2, text: "Unghiul de incidență a crescut de la 20° la 35°. Cu câte grade s-a mărit unghiul dintre raza incidentă și raza reflectată?",
      cer: [{ l: "creșterea unghiului dintre raze", u: "°", v: 30 }], indiciu: "Unghiul dintre raze este 2α.",
      rez: { seDa: [`${q("alf")}<sub>1</sub> = 20°`, `${q("alf")}<sub>2</sub> = 35°`], si: ["unghiurile se exprimă în grade"], pasi: ["La început: 2 × 20° = 40°", "La sfârșit: 2 × 35° = 70°", "Creșterea: 70° − 40° = 30°"], r: "30°" } },
    { id: "p6", nivel: 3, text: "Soarele se află la 30° deasupra orizontului. Elevul vrea ca razele reflectate de o oglindă plană să meargă vertical în jos, în fundul unei fântâni. Determină unghiul de incidență și unghiul pe care oglinda trebuie să-l formeze cu orizontul.",
      cer: [{ l: q("alf"), u: "°", v: 60 }, { l: "unghiul oglinzii cu orizontul", u: "°", v: 60 }], indiciu: "Raza spre Soare și raza reflectată formează unghiul 30° + 90°; perpendiculara pe oglindă este bisectoarea lui.",
      rez: { seDa: ["înălțimea Soarelui: 30°", "raza reflectată: vertical în jos"], si: ["unghiurile se exprimă în grade"], pasi: ["Unghiul dintre raza incidentă (văzută spre Soare) și raza reflectată: 30° + 90° = 120°", `${q("alf")} = ${q("bet")} = 120° : 2 = 60°`, "Perpendiculara pe oglindă face cu verticala unghiul de 60°, deci cu orizontul 30°", "Oglinda este perpendiculară pe ea: 90° − 30° = 60° cu orizontul"], r: `${q("alf")} = 60°; oglinda formează 60° cu orizontul` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "Lingurița din paharul cu ceai pare frântă, iar fundul râului pare mai aproape decât este. Lumina își schimbă direcția când trece dintr-un mediu în altul. Afli legile refracției, ce arată indicele de refracție și când lumina nu mai poate ieși dintr-un mediu.",
  invata: [
    { t: "p", h: "La suprafața de separare a două medii transparente o parte din lumină se reflectă, iar cealaltă trece în al doilea mediu, schimbându-și direcția. Cauza este că lumina se propagă cu viteze diferite în medii diferite." },
    { t: "fig", id: "foto-lingurita12", foto: "img/t12-lingurita.webp", alt: "Un pahar cu apă în care o linguriță pare ruptă la suprafața apei", cap: "Lingurița pare frântă la suprafața apei (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 62.9, y: 14.6, t: "Partea din aer", d: "Razele de la ea ajung la ochi drept, de aceea o vedem unde este.", k: ["a"] },
        { x: 47.6, y: 70.8, t: "Partea din apă", d: "Razele de la ea își schimbă direcția când ies din apă și din pahar. Creierul le prelungește în linie dreaptă și vede lingurița în alt loc.", k: ["b"] },
        { x: 62.5, y: 46.3, t: "Suprafața apei", d: "Aici lumina trece dintr-un mediu în altul și se refractă.", k: ["s"] },
        { x: 55.4, y: 42.3, t: "Locul „rupturii”", d: "Lingurița este întreagă. Scoate-o din apă și verifică.", k: ["r"] }
      ] },
    { t: "def", titlu: "Refracția luminii", h: "<p><b>Refracția luminii</b> este schimbarea direcției de propagare a luminii la trecerea ei dintr-un mediu transparent în altul.</p><p><b>Unghiul de refracție</b> γ este unghiul dintre raza refractată și perpendiculara ridicată în punctul de incidență.</p>" },
    { t: "fig", id: "foto-sticla12", foto: "img/t12-sticla.webp", alt: "Un semicilindru de sticlă văzut de sus; raza laser se apropie de perpendiculară la intrarea în sticlă", cap: "La trecerea din aer în sticlă raza refractată se apropie de perpendiculară: γ < α. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 34.7, t: "Suprafața de separare", d: "Granița dintre aer și sticlă. Sticla este mediul mai dens optic.", k: ["medii"] },
        { x: 50.0, y: 74.1, t: "Perpendiculara HO", d: "Este ridicată în punctul de incidență O. Față de ea se măsoară toate unghiurile.", k: ["norm"] },
        { x: 31.6, y: 12.2, t: "Raza incidentă AO", d: "Cade din aer pe suprafața sticlei.", k: ["inc"] },
        { x: 65.8, y: 73.5, t: "Raza refractată OC", d: "Trece în sticlă și se apropie de perpendiculară.", k: ["refr"] },
        { x: 64.7, y: 15.9, t: "Raza reflectată", d: "O mică parte din lumină se reflectă după legea reflexiei.", k: ["refl"] },
        { x: 43.5, y: 22.8, t: `Unghiul de incidență ${q("alf")}`, d: "Unghiul dintre raza incidentă și perpendiculară.", k: ["alfa"] },
        { x: 58.9, y: 49.2, t: `Unghiul de refracție ${q("gr")}`, d: "Unghiul dintre raza refractată și perpendiculară. Aici γ < α.", k: ["gama"] }
      ] },
    { t: "ret", titlu: "Legile refracției luminii", h: "<p>1. Raza incidentă, raza refractată și perpendiculara ridicată în punctul de incidență se află în același plan.</p><p>2. Raportul dintre sinusul unghiului de incidență și sinusul unghiului de refracție este o mărime constantă pentru două medii date: sin α / sin γ = <i>n</i><sub>21</sub>.</p>" },
    { t: "ist", img: "img/savant-snell.webp", sursa: "Portret ilustrativ", titlu: "Willebrord Snell (1580–1626)", h: "Matematician și astronom olandez. În 1621 a găsit prin măsurări legea refracției, dar nu a publicat-o. René Descartes a publicat-o în 1637. Cu peste șase secole înainte o folosise și savantul Ibn Sahl, din Bagdad, pentru a calcula forma lentilelor." },
    { t: "fbox", titlu: "legii refracției", f: `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)} = ${fr(v1, v2)}`, q: ["n21", "alf", "gr"],
      forme: { alf: `${sin(q("alf"))} = ${q("n21")} · ${sin(q("gr"))}`, gr: `${sin(q("gr"))} = ${fr(sin(q("alf")), q("n21"))}` },
      nota: `Indicele absolut de refracție al unui mediu arată de câte ori viteza luminii în vid este mai mare decât în mediu: ${q("nn")} = ${fr(q("c"), q("vm"))}. Pentru aer ${q("nn")} ≈ 1.` },
    { t: "p", h: `Mediul cu indicele de refracție mai mare se numește <b>mediu mai dens optic</b>; în el lumina se propagă mai încet. La trecerea într-un mediu mai dens optic raza se apropie de perpendiculară (${q("gr")} < ${q("alf")}), iar la trecerea într-un mediu mai puțin dens optic se depărtează de ea (${q("gr")} > ${q("alf")}). <table class="tab" style="max-width:520px"><thead><tr><th>Substanța</th><th>Indicele <i>n</i></th></tr></thead><tbody><tr><td>aer</td><td>1,00</td></tr><tr><td>gheață</td><td>1,31</td></tr><tr><td>apă</td><td>1,33</td></tr><tr><td>cuarț</td><td>1,54</td></tr><tr><td>zahăr</td><td>1,56</td></tr><tr><td>sticlă</td><td>1,60</td></tr><tr><td>diamant</td><td>2,42</td></tr></tbody></table>` },
    { t: "fig", id: "foto-rau12", foto: "img/t12-rau.webp", alt: "Un râu de munte cu apă limpede și pietre rotunde pe fund", cap: "Râul pare mai puțin adânc decât este (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 75.1, y: 74.1, t: "Pietrele de pe fund", d: "Privite de sus, par la circa trei sferturi din adâncimea reală.", k: ["f"] },
        { x: 41.7, y: 39.7, t: "Mai departe de mal", d: "Privind oblic, apa pare și mai puțin adâncă, iar o parte tot mai mare din lumină se reflectă, de aceea se vede cerul.", k: ["o"] },
        { x: 17.1, y: 74.1, t: "Malul", d: "Înainte de a intra în apă, măsoară adâncimea cu un băț. Nu te baza pe ce vezi.", k: ["m"] }
      ] },
    { t: "sim", nume: "refractie" },
    { t: "stop", q: "O rază trece din aer în apă. Cum este unghiul de refracție față de unghiul de incidență?",
      opt: ["Mai mic", "Egal", "Mai mare", "Întotdeauna 90°"], c: 0,
      ex: "Apa este mai densă optic decât aerul, deci raza se apropie de perpendiculară: γ < α.",
      indiciu: "Compară indicii de refracție ai aerului și apei." },
    { t: "exemplu", titlu: "Problemă rezolvată: raza trece din aer în sticlă", enunt: "O rază trece din aer în sticlă (n = 1,6). Unghiul de refracție este de 30°. Determină unghiul de incidență și viteza luminii în sticlă.",
      seDa: [`${q("nn")} = 1,6`, `${q("gr")} = 30°`, `${q("c")} = ${C}`], si: ["datele sunt în SI"],
      pasi: [`${sin(q("alf"))} = ${q("nn")} · ${sin(q("gr"))} = 1,6 × 0,5 = 0,8, deci ${q("alf")} ≈ 53°`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,6")} ≈ ${s("1,9", 8, "m/s")}`], r: `${q("alf")} ≈ 53°; ${q("vm")} ≈ ${s("1,9", 8, "m/s")}` },
    { t: "p", h: "Când lumina trece dintr-un mediu mai dens optic într-unul mai puțin dens (de exemplu, din apă în aer), unghiul de refracție este mai mare decât cel de incidență. Mărind unghiul de incidență, ajungem la un unghi pentru care raza refractată alunecă de-a lungul suprafeței (γ = 90°). Acest unghi se numește <b>unghiul-limită</b>. La unghiuri de incidență mai mari lumina nu mai iese din primul mediu. Pe acest fenomen se bazează fibra optică." },
    { t: "def", titlu: "Reflexia totală", h: "<p><b>Reflexia totală</b> este fenomenul în care toată lumina se reflectă de la suprafața de separare, fără să treacă în al doilea mediu. Ea are loc când lumina trece într-un mediu mai puțin dens optic și unghiul de incidență este mai mare decât unghiul-limită.</p>" },
    { t: "fig", id: "foto-acvariu12", foto: "img/t12-acvariu.webp", alt: "Un acvariu cu apă; trei raze pornesc de la o sursă din apă spre suprafață", cap: "Razele care pornesc din apă spre aer: la unghiul-limită α₀ raza refractată merge de-a lungul suprafeței, iar la unghiuri mai mari lumina se reflectă total. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 91.5, y: 50.9, t: "Apa și aerul", d: "Lumina trece din apă (mediul mai dens optic) spre aer.", k: ["medii"] },
        { x: 24.6, y: 74.1, t: "Sursa de lumină S", d: "Se află în apă și trimite raze sub unghiuri diferite.", k: ["sursa"] },
        { x: 44.6, y: 31.7, t: "Raza 1: α < α₀", d: "Raza iese în aer și se depărtează de perpendiculară.", k: ["r1"] },
        { x: 67.0, y: 45.0, t: "Raza 2: α = α₀", d: "Raza refractată alunecă de-a lungul suprafeței: γ = 90°.", k: ["r2"] },
        { x: 71.4, y: 62.2, t: "Raza 3: α > α₀", d: "Lumina nu mai iese în aer: se reflectă total înapoi în apă.", k: ["r3"] }
      ] },
    { t: "fig", id: "foto-miraj12", foto: "img/t12-miraj.webp", alt: "O șosea dreaptă pe care, în depărtare, pare să fie o baltă", cap: "Mirajul de pe șosea (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.6, y: 49.2, t: "„Balta”", d: "Nu este apă, ci imaginea cerului.", k: ["m"] },
        { x: 52.1, y: 74.1, t: "Aerul de lângă asfalt", d: "Este fierbinte și are indicele de refracție puțin mai mic decât aerul de deasupra. Razele care vin oblic de la cer se curbează treptat și ajung la ochi de jos.", k: ["a"] },
        { x: 31.2, y: 15.9, t: "Cerul", d: "De aici vine lumina pe care o vedem pe șosea. Când te apropii, unghiul crește și mirajul dispare.", k: ["c"] }
      ] },
    { t: "fbox", titlu: "unghiului-limită", f: `${sin(q("a0"))} = ${fr("1", q("nn"))}`, q: ["a0", "nn"],
      forme: { nn: `${q("nn")} = ${fr("1", sin(q("a0")))}` },
      nota: "Formula este pentru trecerea luminii din mediu în aer (sau în vid). Pentru apă α₀ ≈ 49°, pentru sticlă (n = 1,6) α₀ ≈ 39°, iar pentru diamant α₀ ≈ 24°." },
    { t: "stop", q: "În care caz poate avea loc reflexia totală?",
      opt: ["Lumina trece din aer în apă", "Lumina trece din apă în aer", "Lumina trece din aer în sticlă", "În orice caz"], c: 1,
      ex: "Reflexia totală are loc doar la trecerea într-un mediu mai puțin dens optic, de exemplu din apă în aer." },
    { t: "fig", id: "foto-fibra12", foto: "img/t12-fibra.webp", alt: "Un mănunchi de fibre subțiri de sticlă cu capetele luminoase pe fond negru", cap: "Fibre optice (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 74.1, t: "Fibra", d: "Este un fir subțire de sticlă învelit într-o sticlă cu indicele de refracție ceva mai mic. La granița dintre ele lumina se reflectă total.", k: ["f"] },
        { x: 46.3, y: 13.5, t: "Capătul luminos", d: "Lumina intrată la celălalt capăt iese aici aproape întreagă.", k: ["c"] },
        { x: 22.3, y: 58.2, t: "Porțiunea îndoită", d: "Lumina urmează și curbele, dacă fibra nu este îndoită prea strâns.", k: ["i"] }
      ] },
    { t: "fig", id: "foto-diamant12", foto: "img/t12-diamant.webp", alt: "Un diamant rotund șlefuit pe o suprafață neagră", cap: "Diamantul strălucește datorită reflexiei totale (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 25.1, t: "Fațetele", d: "Sunt tăiate la unghiuri calculate, ca lumina intrată de sus să se reflecte total înăuntru și să iasă tot în sus.", k: ["s"] },
        { x: 43.2, y: 45.0, t: "Sclipirile colorate", d: "Fiecare culoare se refractă puțin diferit, de aceea lumina albă se desface în culori.", k: ["c"] },
        { x: 63.2, y: 63.5, t: "Unghiul-limită de 24°", d: "Este foarte mic, deci aproape toate razele din interior se reflectă total. La sticlă el este de circa 39°, de aceea sticla sclipește mai slab.", k: ["t"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Fibra optică este un fir subțire de sticlă foarte pură. Lumina intră la un capăt și, reflectându-se total de mii de ori de pereții firului, ajunge la celălalt capăt chiar dacă firul este îndoit. Prin fibre optice circulă internetul, iar medicii privesc cu ele în interiorul corpului. Diamantul strălucește pentru că are unghiul-limită mic și lumina se reflectă total de multe ori în interiorul lui." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde întâlnim refracția și reflexia totală</b> <table class="tab"><tr><th>Situația</th><th>Ce face lumina</th><th>Ce observăm</th></tr><tr><td>Peștele privit de pe mal</td><td>razele se depărtează de perpendiculară la ieșirea din apă</td><td>peștele pare mai aproape de suprafață decât este</td></tr><tr><td>Ochii deschiși sub apă</td><td>din apă în ochi lumina se refractă mult mai puțin decât din aer</td><td>vedem neclar; ochelarii de înot păstrează aer în fața ochilor</td></tr><tr><td>Catadioptrul bicicletei</td><td>lumina farurilor se reflectă total în prismele lui de plastic</td><td>se întoarce spre șofer, iar biciclistul se vede noaptea</td></tr><tr><td>Senzorul de ploaie al mașinii</td><td>pe parbrizul uscat lumina se reflectă total; prin picături o parte iese</td><td>ștergătoarele pornesc singure</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât de adâncă pare apa", enunt: `Un bazin are adâncimea de 2&nbsp;m. Privit drept de sus, fundul pare mai aproape, fiindcă adâncimea aparentă este de <i>n</i> ori mai mică decât cea reală. Cât de adâncă pare apa (<i>n</i> = 1,33)? De ce este periculos acest lucru?`,
      seDa: [`<i>h</i> = 2&nbsp;m`, `<i>n</i> = 1,33`], si: [`datele sunt în SI`],
      pasi: [`<i>h</i><sub>1</sub> = ${fr(`<i>h</i>`, `<i>n</i>`)} = ${fr(`2&nbsp;m`, `1,33`)} ≈ 1,5&nbsp;m`, `Apa pare cu o jumătate de metru mai puțin adâncă. Cine nu știe să înoate poate intra într-un loc prea adânc pentru el.`], r: `<i>h</i><sub>1</sub> ≈ 1,5&nbsp;m` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât de repede ajunge mesajul prin fibră", enunt: `Un mesaj parcurge 450&nbsp;km printr-o fibră optică din sticlă cu indicele de refracție 1,5. Cu ce viteză se propagă lumina în fibră și în cât timp ajunge mesajul?`,
      seDa: [`<i>l</i> = 450&nbsp;km`, `<i>n</i> = 1,5`, `<i>c</i> = 3·10<sup>8</sup>&nbsp;m/s`], si: [`<i>l</i> = 4,5·10<sup>5</sup>&nbsp;m`],
      pasi: [`${q("vm")} = ${fr(`<i>c</i>`, `<i>n</i>`)} = ${fr(`3·10<sup>8</sup>&nbsp;m/s`, `1,5`)} = 2·10<sup>8</sup>&nbsp;m/s`, `<i>t</i> = ${fr(`<i>l</i>`, `${q("vm")}`)} = ${fr(`4,5·10<sup>5</sup>`, `2·10<sup>8</sup>`)}&nbsp;s = 2,25·10<sup>−3</sup>&nbsp;s`, `Mesajul ajunge în aproximativ două miimi de secundă. În realitate lumina merge în zigzag, deci durează puțin mai mult.`], r: `${q("vm")} = 2·10<sup>8</sup>&nbsp;m/s; <i>t</i> = 2,25·10<sup>−3</sup>&nbsp;s` },
    { t: "exemplu", titlu: "Problemă rezolvată: fereastra scafandrului", enunt: `Un scafandru se află la 3&nbsp;m sub apă și privește în sus. Lumina din aer ajunge la el numai printr-un cerc luminos de la suprafață. Ce rază are cercul? Pentru apă <i>α</i><sub>0</sub> ≈ 48,8°, tg&nbsp;<i>α</i><sub>0</sub> ≈ 1,14.`,
      seDa: [`<i>h</i> = 3&nbsp;m`, `tg&nbsp;<i>α</i><sub>0</sub> = 1,14`], si: [`datele sunt în SI`],
      pasi: [`Raza care vine de la orizont (<i>α</i> = 90°) intră în apă sub unghiul <i>α</i><sub>0</sub>. Ea trece prin marginea cercului.`, `<i>r</i> = <i>h</i>&nbsp;tg&nbsp;<i>α</i><sub>0</sub> = 3&nbsp;m × 1,14 ≈ 3,4&nbsp;m`, `În afara cercului suprafața arată ca o oglindă: acolo se vede fundul, prin reflexie totală.`], r: `<i>r</i> ≈ 3,4&nbsp;m` },
    { t: "marimi", lista: ["alf", "gr", "n21", "nn", "vm", "c", "a0"] },
    { t: "concepte", lista: ["refracția luminii", "unghiul de refracție", "indicele absolut de refracție", "mediu mai dens optic", "reflexia totală", "unghiul-limită", "fibra optică"] }
  ],
  lab: { nume: "refractieLab", titlu: "Determinarea indicelui de refracție al unei substanțe transparente",
    scop: "Determinarea indicelui de refracție al sticlei prin măsurarea mai multor perechi de unghiuri de incidență și de refracție." },
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce numim refracția luminii?", opt: ["Întoarcerea luminii în primul mediu", "Schimbarea direcției luminii la trecerea în alt mediu transparent", "Descompunerea luminii albe în culori", "Absorbția luminii de către corp"], c: 1, ex: "Refracția este schimbarea direcției de propagare la trecerea dintr-un mediu în altul." },
    { id: "q2", tip: "af", text: "La trecerea din aer în sticlă unghiul de refracție este mai mic decât unghiul de incidență.", c: true, ex: "Adevărat: sticla este mai densă optic, raza se apropie de perpendiculară." },
    { id: "q3", tip: "unic", text: "Ce arată indicele absolut de refracție al unui mediu?", opt: ["De câte ori viteza luminii în vid este mai mare decât în mediu", "Cât de greu este mediul", "Unghiul de refracție", "Cât de multă lumină se reflectă"], c: 0, ex: "n = c/v." },
    { id: "q4", tip: "comp", text: "Raza cade perpendicular pe suprafața apei. Unghiul de refracție este de ___°.", num: true, c: [0], ex: "La α = 0° raza trece fără să-și schimbe direcția, deci γ = 0°." },
    { id: "q5", tip: "unic", text: "În care mediu lumina se propagă cel mai încet?", opt: ["aer", "apă", "sticlă", "diamant"], c: 3, ex: "Diamantul are cel mai mare indice de refracție, 2,42, deci 𝓋 = c/n este cea mai mică." },
    { id: "q6", tip: "af", text: "Reflexia totală poate avea loc la trecerea luminii din aer în apă.", c: false, ex: "Fals. Ea are loc doar la trecerea într-un mediu mai puțin dens optic, de exemplu din apă în aer." },
    { id: "q7", tip: "mult", text: "Bifează exemplele în care se folosește sau se observă reflexia totală.", opt: ["fibra optică", "strălucirea diamantului", "prismele din binoclu", "lupa"], c: [0, 1, 2], ex: "Lupa folosește refracția în lentilă, nu reflexia totală." },
    { id: "q8", tip: "unic", text: "Indicele de refracție al apei este 1,33. Unghiul-limită pentru trecerea din apă în aer este aproximativ:", opt: ["30°", "42°", "49°", "60°"], c: 2, ex: "sin α₀ = 1/1,33 ≈ 0,75, deci α₀ ≈ 49°." },
    { id: "q9", tip: "pot", text: "Potrivește substanța cu indicele ei de refracție.", st: ["apă", "sticlă", "diamant"], dr: ["2,42", "1,33", "1,60"], c: [1, 2, 0], ex: "Diamantul are cel mai mare indice de refracție dintre aceste substanțe." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Indicele de refracție al diamantului este 2,42. Determină viteza luminii în diamant.",
      cer: [{ l: q("vm"), u: U(8, "m/s"), v: 1.24, tol: 0.02 }], indiciu: "v = c/n.",
      rez: { seDa: [`${q("nn")} = 2,42`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "2,42")} ≈ ${s("1,24", 8, "m/s")}`], r: `${q("vm")} ≈ ${s("1,24", 8, "m/s")}` } },
    { id: "p2", nivel: 1, text: `Viteza luminii într-un lichid este de ${s("2,25", 8, "m/s")}. Determină indicele de refracție al lichidului.`,
      cer: [{ l: q("nn"), u: "", v: 1.33, tol: 0.02 }], indiciu: "n = c/v.",
      rez: { seDa: [`${q("vm")} = ${s("2,25", 8, "m/s")}`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nn")} = ${fr(q("c"), q("vm"))} = ${fr(`3${p10(8)}`, `2,25${p10(8)}`)} ≈ 1,33`], r: `${q("nn")} ≈ 1,33 (este apă)` } },
    { id: "p3", nivel: 2, text: "O rază de lumină trece din aer în apă (n = 1,33). Unghiul de incidență este de 30°. Determină unghiul de refracție.",
      cer: [{ l: q("gr"), u: "°", v: 22, tol: 0.03 }], indiciu: "sin γ = sin α / n; sin 30° = 0,5.",
      rez: { seDa: [`${q("alf")} = 30°`, `${q("nn")} = 1,33`], si: ["unghiurile se exprimă în grade"], pasi: [`${sin(q("gr"))} = ${fr(sin(q("alf")), q("nn"))} = ${fr("0,5", "1,33")} ≈ 0,376`, `${q("gr")} ≈ 22°`], r: `${q("gr")} ≈ 22°` } },
    { id: "p4", nivel: 2, text: "O rază trece din aer într-o placă de sticlă. Unghiul de incidență este de 50°, iar cel de refracție de 30°. Determină indicele de refracție al sticlei și viteza luminii în ea. (sin 50° ≈ 0,766)",
      cer: [{ l: q("nn"), u: "", v: 1.53, tol: 0.02 }, { l: q("vm"), u: U(8, "m/s"), v: 1.96, tol: 0.02 }], indiciu: "n = sin α / sin γ, apoi 𝓋 = c/n.",
      rez: { seDa: [`${q("alf")} = 50°`, `${q("gr")} = 30°`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nn")} = ${fr(sin(q("alf")), sin(q("gr")))} = ${fr("0,766", "0,5")} ≈ 1,53`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,53")} ≈ ${s("1,96", 8, "m/s")}`], r: `${q("nn")} ≈ 1,53; ${q("vm")} ≈ ${s("1,96", 8, "m/s")}` } },
    { id: "p5", nivel: 2, text: "Determină unghiul-limită de reflexie totală pentru sticlă (n = 1,6) și pentru diamant (n = 2,42), la trecerea luminii în aer.",
      cer: [{ l: `${q("a0")} (sticlă)`, u: "°", v: 38.7, tol: 0.02 }, { l: `${q("a0")} (diamant)`, u: "°", v: 24.4, tol: 0.02 }], indiciu: "sin α₀ = 1/n.",
      rez: { seDa: [`${q("nn")}<sub>s</sub> = 1,6`, `${q("nn")}<sub>d</sub> = 2,42`], si: ["mărimi fără unitate de măsură"], pasi: [`sticlă: ${sin(q("a0"))} = ${fr("1", "1,6")} = 0,625, ${q("a0")} ≈ 38,7°`, `diamant: ${sin(q("a0"))} = ${fr("1", "2,42")} ≈ 0,413, ${q("a0")} ≈ 24,4°`], r: "≈ 38,7° și ≈ 24,4°" } },
    { id: "p6", nivel: 3, text: "O rază trece din apă (n₁ = 1,33) în sticlă (n₂ = 1,6) sub unghiul de incidență de 40°. Determină indicele de refracție relativ al sticlei față de apă și unghiul de refracție. (sin 40° ≈ 0,643)",
      cer: [{ l: q("n21"), u: "", v: 1.2, tol: 0.02 }, { l: q("gr"), u: "°", v: 32.3, tol: 0.02 }], indiciu: "n₂₁ = n₂/n₁, apoi sin γ = sin α / n₂₁.",
      rez: { seDa: [`${n1} = 1,33`, `${n2} = 1,6`, `${q("alf")} = 40°`], si: ["unghiurile se exprimă în grade"], pasi: [`${q("n21")} = ${fr(n2, n1)} = ${fr("1,6", "1,33")} ≈ 1,2`, `${sin(q("gr"))} = ${fr(sin(q("alf")), q("n21"))} = ${fr("0,643", "1,203")} ≈ 0,534`, `${q("gr")} ≈ 32,3°`], r: `${q("n21")} ≈ 1,2; ${q("gr")} ≈ 32,3°` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "Ochelarii, lupa, aparatul de fotografiat și microscopul au o piesă comună: lentila. O bucată de sticlă bine șlefuită poate aduna razele Soarelui într-un punct sau le poate împrăștia. Afli ce tipuri de lentile există, ce sunt focarul și puterea optică și cum construim imaginea dată de o lentilă.",
  invata: [
    { t: "def", titlu: "Lentila", h: "<p><b>Lentila</b> este un corp transparent mărginit de două suprafețe sferice (sau de o suprafață sferică și una plană).</p><p>În aer, lentila mai groasă la mijloc decât la margini este <b>lentilă convergentă</b>: adună razele paralele. Lentila mai subțire la mijloc decât la margini este <b>lentilă divergentă</b>: împrăștie razele.</p>" },
    { t: "p", h: "Dreapta care trece prin centrele suprafețelor lentilei se numește <b>axa optică principală</b>. Punctul O din mijlocul lentilei subțiri este <b>centrul optic</b>: raza care trece prin el nu își schimbă direcția. Razele paralele cu axa optică principală se adună, după lentila convergentă, într-un punct F numit <b>focarul principal</b>. Distanța de la centrul optic până la focar este <b>distanța focală</b>. Fiecare lentilă are două focare, așezate simetric de o parte și de alta a ei." },
    { t: "fig", id: "lentile", cap: "Lentila convergentă adună razele paralele în focarul ei; după lentila divergentă razele se împrăștie, iar prelungirile lor trec prin focarul virtual.",
      pts: [
        { x: 28.5, y: 82.9, t: "Lentila convergentă", d: "Este mai groasă la mijloc. Razele paralele cu axa se adună după ea într-un punct.", k: ["conv"] },
        { x: 35.4, y: 39.3, t: "Focarul principal F", d: "Punctul în care se adună razele paralele cu axa optică principală. Focarul lentilei convergente este <b>real</b>: în el se poate aprinde o bucată de hârtie cu razele Soarelui.", k: ["fc"] },
        { x: 75.7, y: 82.9, t: "Lentila divergentă", d: "Este mai subțire la mijloc. Razele paralele se împrăștie după ea.", k: ["div"] },
        { x: 61.8, y: 60.7, t: "Focarul virtual", d: "Razele împrăștiate nu se intersectează; doar prelungirile lor trec printr-un punct. Focarul lentilei divergente este <b>virtual</b>.", k: ["fd"] }
      ] },
    {"t": "fig", "id": "foto-lentile13", "foto": "img/t13-lentile.webp", "alt": "Două lentile de sticlă văzute din profil, pe suporturi negre", "cap": "Lentila convergentă și lentila divergentă, văzute din profil (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 32.7, "y": 37.0, "t": "Lentila convergentă", "d": "Este mai groasă la mijloc decât la margini. Așa sunt lupa și ochelarii pentru hipermetropi.", "k": ["c"]}, {"x": 67.0, "y": 37.0, "t": "Lentila divergentă", "d": "Este mai subțire la mijloc decât la margini. Așa sunt ochelarii pentru miopi.", "k": ["d"]}, {"x": 50.0, "y": 45.0, "t": "Axa optică principală", "d": "Trece prin centrele suprafețelor sferice ale lentilei. Aici lentilele au aceeași axă.", "k": ["ax"]}, {"x": 35.4, "y": 45.0, "t": "Centrul optic O", "d": "Punctul din mijlocul lentilei. Raza care trece prin el nu își schimbă direcția.", "k": ["o"]}]},
    { t: "fbox", titlu: "puterii optice", f: `${q("Dop")} = ${fr("1", q("Fo"))}`, q: ["Dop", "Fo"],
      forme: { Fo: `${q("Fo")} = ${fr("1", q("Dop"))}` },
      nota: "Distanța focală se exprimă în metri, iar puterea optică în dioptrii: 1 dioptrie = 1 m⁻¹. Lentilele convergente au D > 0, cele divergente D < 0. Pentru două lentile subțiri lipite puterile optice se adună: D = D₁ + D₂." },
    { t: "ret", titlu: "Razele principale", h: "<p>Pentru a construi imaginea unui punct folosim două dintre aceste trei raze:</p><p>1. Raza paralelă cu axa optică principală trece, după lentila convergentă, prin focar. La lentila divergentă prin focar trece <b>prelungirea</b> ei.</p><p>2. Raza care trece prin centrul optic nu își schimbă direcția.</p><p>3. Raza care trece prin focar iese din lentilă paralel cu axa optică principală.</p>" },
    { t: "sim", nume: "lentila" },
    { t: "ret", titlu: "Imaginea dată de lentila convergentă", h: `<table class="tab"><thead><tr><th>Poziția obiectului</th><th>Imaginea</th><th>Unde se folosește</th></tr></thead><tbody><tr><td>d > 2F</td><td>reală, răsturnată, micșorată</td><td>aparatul de fotografiat, ochiul</td></tr><tr><td>d = 2F</td><td>reală, răsturnată, egală cu obiectul</td><td>copierea desenelor</td></tr><tr><td>F < d < 2F</td><td>reală, răsturnată, mărită</td><td>aparatul de proiecție</td></tr><tr><td>d = F</td><td>nu se formează: razele ies paralele</td><td>farul, proiectorul de lumină</td></tr><tr><td>d < F</td><td>virtuală, dreaptă, mărită</td><td>lupa</td></tr></tbody></table><p>Lentila divergentă dă întotdeauna o imagine virtuală, dreaptă și micșorată. Imaginea reală se poate obține pe un ecran, iar imaginea virtuală o vede doar ochiul, privind prin lentilă.</p>` },
    { t: "stop", q: "Obiectul se află între F și 2F al unei lentile convergente. Ce imagine se obține?",
      opt: ["Reală, răsturnată, mărită", "Reală, răsturnată, micșorată", "Virtuală, dreaptă, mărită", "Nu se obține imagine"], c: 0,
      ex: "Pentru F < d < 2F imaginea este reală, răsturnată și mărită, ca în aparatul de proiecție.",
      indiciu: "Mișcă obiectul în simulare în această zonă." },
    { t: "exemplu", enunt: "Distanța focală a unei lentile convergente este de 25&nbsp;cm. Determină puterea ei optică.",
      seDa: [`${q("Fo")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0,25&nbsp;m`],
      pasi: [`${q("Dop")} = ${fr("1", q("Fo"))} = ${fr("1", "0,25&nbsp;m")} = 4&nbsp;dioptrii`], r: `${q("Dop")} = 4&nbsp;dioptrii` },
    { t: "ist", titlu: "Primii ochelari", h: "Lentilele pentru ochelari au apărut în Italia la sfârșitul secolului al XIII-lea. La început erau doar lentile convergente, pentru cei care nu mai vedeau bine de aproape. Lentilele divergente pentru miopi au apărut abia în secolul al XV-lea." },
    { t: "marimi", lista: ["Fo", "Dop", "dob", "fim"] },
    { t: "concepte", lista: ["lentilă convergentă", "lentilă divergentă", "axa optică principală", "centrul optic", "focarul principal", "distanța focală", "puterea optică", "imaginea reală"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce lentilă este convergentă în aer?", opt: ["Lentila mai groasă la mijloc decât la margini", "Lentila mai subțire la mijloc decât la margini", "Lama de sticlă cu fețe paralele", "Orice lentilă"], c: 0, ex: "Lentila convergentă este mai groasă la mijloc." },
    { id: "q2", tip: "af", text: "Raza care trece prin centrul optic al lentilei nu își schimbă direcția.", c: true, ex: "Adevărat: aceasta este una dintre razele principale." },
    { id: "q3", tip: "unic", text: "Ce se întâmplă cu razele paralele cu axa optică principală după o lentilă convergentă?", opt: ["Se adună în focar", "Se împrăștie", "Rămân paralele", "Se întorc înapoi"], c: 0, ex: "Ele trec prin focarul principal, care este real." },
    { id: "q4", tip: "af", text: "Lentila divergentă dă întotdeauna o imagine virtuală, dreaptă și micșorată.", c: true, ex: "Adevărat, oriunde s-ar afla obiectul." },
    { id: "q5", tip: "comp", text: "Distanța focală a unei lentile este de 0,5&nbsp;m. Puterea ei optică este de ___ dioptrii.", num: true, c: [2], ex: "D = 1/F = 1/0,5&nbsp;m = 2 dioptrii." },
    { id: "q6", tip: "unic", text: "Unde trebuie așezat obiectul pentru ca lentila convergentă să dea o imagine virtuală și mărită?", opt: ["d > 2F", "d = 2F", "F < d < 2F", "d < F"], c: 3, ex: "Între lentilă și focar: așa funcționează lupa." },
    { id: "q7", tip: "mult", text: "Bifează imaginile care pot fi obținute pe un ecran.", opt: ["imaginea dată de aparatul de proiecție", "imaginea dată de lupă", "imaginea din aparatul de fotografiat", "imaginea dată de lentila divergentă"], c: [0, 2], ex: "Pe ecran se obțin doar imaginile reale." },
    { id: "q8", tip: "unic", text: "Puterea optică a unei lentile este de −4 dioptrii. Ce lentilă este?", opt: ["Divergentă, cu F = 25&nbsp;cm", "Convergentă, cu F = 25&nbsp;cm", "Divergentă, cu F = 4&nbsp;m", "Convergentă, cu F = 4&nbsp;cm"], c: 0, ex: "D < 0 arată o lentilă divergentă; |F| = 1/4&nbsp;m = 0,25&nbsp;m." },
    { id: "q9", tip: "pot", text: "Potrivește poziția obiectului cu imaginea dată de lentila convergentă.", st: ["d > 2F", "F < d < 2F", "d < F"], dr: ["virtuală, dreaptă, mărită", "reală, răsturnată, micșorată", "reală, răsturnată, mărită"], c: [1, 2, 0], ex: "Verifică fiecare caz în simulare." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Distanța focală a unei lentile convergente este de 20&nbsp;cm. Determină puterea ei optică.",
      cer: [{ l: q("Dop"), u: "dioptrii", v: 5 }], indiciu: "Exprimă distanța focală în metri.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`], si: [`${q("Fo")} = 0,2&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("Fo"))} = ${fr("1", "0,2&nbsp;m")} = 5&nbsp;dioptrii`], r: `${q("Dop")} = 5&nbsp;dioptrii` } },
    { id: "p2", nivel: 1, text: "Puterea optică a unei lentile este de −2 dioptrii. Ce fel de lentilă este? Determină modulul distanței ei focale.",
      cer: [{ l: `|${q("Fo")}|`, u: "m", v: 0.5 }], indiciu: "Semnul puterii optice arată tipul lentilei.",
      rez: { seDa: [`${q("Dop")} = −2&nbsp;dioptrii`], si: ["datele sunt în SI"], pasi: [`${q("Dop")} < 0, deci lentila este divergentă`, `|${q("Fo")}| = ${fr("1", `|${q("Dop")}|`)} = ${fr("1", "2")}&nbsp;m = 0,5&nbsp;m`], r: "lentilă divergentă; |F| = 0,5&nbsp;m" } },
    { id: "p3", nivel: 2, text: "Un obiect se află la 30&nbsp;cm de o lentilă convergentă cu distanța focală de 15&nbsp;cm. La ce distanță de lentilă se formează imaginea și cât este mărirea ei?",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 1 }], indiciu: "Observă că d = 2F.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("dob")} = 2${q("Fo")}, deci imaginea se formează tot la 2F de cealaltă parte: ${q("fim")} = 30&nbsp;cm`, "Imaginea este reală, răsturnată și egală cu obiectul: β = 1"], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 1` } },
    { id: "p4", nivel: 2, text: "Două lentile subțiri cu puterile optice de +5 dioptrii și +3 dioptrii sunt lipite una de alta. Determină puterea optică și distanța focală a sistemului.",
      cer: [{ l: q("Dop"), u: "dioptrii", v: 8 }, { l: q("Fo"), u: "cm", v: 12.5 }], indiciu: "Puterile optice ale lentilelor lipite se adună.",
      rez: { seDa: [`${q("Dop")}<sub>1</sub> = 5&nbsp;dioptrii`, `${q("Dop")}<sub>2</sub> = 3&nbsp;dioptrii`], si: ["datele sunt în SI"], pasi: [`${q("Dop")} = ${q("Dop")}<sub>1</sub> + ${q("Dop")}<sub>2</sub> = 5 + 3 = 8&nbsp;dioptrii`, `${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "8")}&nbsp;m = 0,125&nbsp;m = 12,5&nbsp;cm`], r: `${q("Dop")} = 8&nbsp;dioptrii; ${q("Fo")} = 12,5&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Obiectivul unui aparat de fotografiat are distanța focală de 50&nbsp;mm. Determină puterea lui optică.",
      cer: [{ l: q("Dop"), u: "dioptrii", v: 20 }], indiciu: "50&nbsp;mm = 0,05&nbsp;m.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;mm`], si: [`${q("Fo")} = 0,05&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0,05&nbsp;m")} = 20&nbsp;dioptrii`], r: `${q("Dop")} = 20&nbsp;dioptrii` } },
    { id: "p6", nivel: 3, text: "Un obiect și imaginea lui reală, de aceeași mărime, se află la 80&nbsp;cm unul de altul. Determină distanța focală și puterea optică a lentilei.",
      cer: [{ l: q("Fo"), u: "cm", v: 20 }, { l: q("Dop"), u: "dioptrii", v: 5 }], indiciu: "Imaginea este egală cu obiectul doar când d = f = 2F.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 80&nbsp;cm`, "imaginea este egală cu obiectul"], si: ["80&nbsp;cm = 0,8&nbsp;m"], pasi: [`${q("dob")} = ${q("fim")} = 2${q("Fo")}, deci ${q("dob")} + ${q("fim")} = 4${q("Fo")} = 80&nbsp;cm`, `${q("Fo")} = 20&nbsp;cm = 0,2&nbsp;m`, `${q("Dop")} = ${fr("1", "0,2&nbsp;m")} = 5&nbsp;dioptrii`], r: `${q("Fo")} = 20&nbsp;cm; ${q("Dop")} = 5&nbsp;dioptrii` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "Construcția cu raze arată unde apare imaginea, dar un fotograf sau un medic oftalmolog are nevoie de numere exacte. O singură formulă leagă distanța până la obiect, distanța până la imagine și distanța focală. Afli cum se folosește și cum calculăm de câte ori este mărită imaginea.",
  invata: [
    { t: "fig", id: "imagineLentila", cap: "Obiectul AB, aflat între F și 2F, dă imaginea reală, răsturnată și mărită A₁B₁; d și f sunt distanțele obiectului și imaginii până la lentilă.",
      pts: [
        { x: 15.3, y: 51.7, t: "Obiectul AB", d: `Are înălțimea ${q("hob")} și se află la distanța ${q("dob")} de lentilă.`, k: ["obj"] },
        { x: 33.3, y: 20.7, t: "Raza 1", d: "Paralelă cu axa optică principală; după lentilă trece prin focar.", k: ["r1"] },
        { x: 34.7, y: 34.5, t: "Raza 2", d: "Trece prin centrul optic și nu își schimbă direcția.", k: ["r2"] },
        { x: 29.9, y: 63.8, t: "Raza 3", d: "Trece prin focarul din fața lentilei; după lentilă merge paralel cu axa.", k: ["r3"] },
        { x: 88.9, y: 69, t: "Imaginea A₁B₁", d: `Se formează unde se intersectează razele. Are înălțimea ${q("Him")}.`, k: ["img"] },
        { x: 31.3, y: 80, t: `Distanța obiectului ${q("dob")}`, d: "De la obiect până la lentilă.", k: ["cd"] },
        { x: 62.5, y: 17.9, t: `Distanța imaginii ${q("fim")}`, d: "De la lentilă până la imagine.", k: ["cf"] }
      ] },
    {"t": "fig", "id": "foto-banc14", "foto": "img/t14-banc.webp", "alt": "O lumânare aprinsă, o lentilă și un ecran pe un banc optic; pe ecran se vede flacăra răsturnată", "cap": "Imaginea flăcării pe bancul optic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 23.7, "y": 58.2, "t": "Obiectul", "d": "Flacăra lumânării. Se află la distanța <i>d</i> de lentilă.", "k": ["ob"]}, {"x": 47.6, "y": 39.7, "t": "Lentila convergentă", "d": "Adună razele plecate din fiecare punct al flăcării într-un punct de pe ecran.", "k": ["le"]}, {"x": 81.2, "y": 31.7, "t": "Imaginea", "d": "Este reală, fiindcă se vede pe ecran, și răsturnată. Pe ecran este clară numai la distanța <i>f</i> dată de formula lentilei.", "k": ["im"]}, {"x": 35.7, "y": 78.0, "t": "Bancul optic", "d": "Pe șina lui se mută lumânarea, lentila și ecranul, iar distanțele <i>d</i> și <i>f</i> se măsoară cu rigla. Din ele se află distanța focală.", "k": ["ra"]}]},
    { t: "fbox", titlu: "lentilei subțiri", f: `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}`, q: ["Fo", "dob", "fim"],
      forme: { dob: `${fr("1", q("dob"))} = ${fr("1", q("Fo"))} − ${fr("1", q("fim"))}`, fim: `${q("fim")} = ${fr(`${q("dob")} · ${q("Fo")}`, `${q("dob")} − ${q("Fo")}`)}` },
      nota: `Distanța ${q("fim")} se ia cu semnul minus când imaginea este virtuală, iar ${q("Fo")} se ia cu semnul minus pentru lentila divergentă. Distanțele se exprimă în aceleași unități.` },
    { t: "p", h: `Cât de mare este imaginea față de obiect arată <b>mărirea liniară</b>. Din asemănarea triunghiurilor formate de raza 2 cu axa optică rezultă că raportul înălțimilor este egal cu raportul distanțelor. Când știm puterea optică a lentilei, în formulă folosim 1/F = D.` },
    { t: "fbox", titlu: "măririi liniare", f: `${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}`, q: ["bmr", "Him", "hob", "fim", "dob"],
      forme: { Him: `${q("Him")} = ${q("bmr")} · ${q("hob")}`, fim: `${q("fim")} = ${q("bmr")} · ${q("dob")}` },
      nota: "În această formulă distanțele se iau în modul. Dacă β > 1, imaginea este mărită; dacă β < 1, este micșorată." },
    { t: "exemplu", enunt: "Distanța focală a unei lentile convergente este de 10&nbsp;cm, iar obiectul se află la 15&nbsp;cm de ea. Determină distanța de la lentilă la imagine și mărirea liniară.",
      seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 15&nbsp;cm`], si: [`${q("Fo")} = 0,1&nbsp;m; ${q("dob")} = 0,15&nbsp;m`],
      pasi: [`${fr("1", q("fim"))} = ${fr("1", q("Fo"))} − ${fr("1", q("dob"))} = ${fr("1", "0,1")} − ${fr("1", "0,15")} ≈ 10 − 6,67 = 3,33&nbsp;m⁻¹`, `${q("fim")} = 0,3&nbsp;m = 30&nbsp;cm`, `${q("bmr")} = ${fr(q("fim"), q("dob"))} = ${fr("0,3", "0,15")} = 2`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 2 (imaginea este reală, răsturnată, mărită)` },
    { t: "stop", q: "Obiectul se apropie de lentila convergentă de la 2F spre F. Ce se întâmplă cu imaginea reală?",
      opt: ["Se depărtează de lentilă și crește", "Se apropie de lentilă și scade", "Rămâne pe loc", "Devine virtuală"], c: 0,
      ex: "Când d scade spre F, 1/f = 1/F − 1/d scade spre zero, deci f crește, iar β = f/d crește.",
      indiciu: "Folosește formula lentilei sau simularea de la tema 1.3." },
    { t: "exemplu", enunt: "O lentilă divergentă are distanța focală de 20&nbsp;cm. Obiectul se află la 30&nbsp;cm de ea. Determină distanța de la lentilă la imagine și mărirea liniară.",
      seDa: [`${q("Fo")} = −20&nbsp;cm (lentilă divergentă)`, `${q("dob")} = 30&nbsp;cm`], si: [`${q("Fo")} = −0,2&nbsp;m; ${q("dob")} = 0,3&nbsp;m`],
      pasi: [`${fr("1", q("fim"))} = ${fr("1", q("Fo"))} − ${fr("1", q("dob"))} = −5 − 3,33 = −8,33&nbsp;m⁻¹`, `${q("fim")} = −0,12&nbsp;m: imaginea este virtuală, la 12&nbsp;cm în fața lentilei`, `${q("bmr")} = ${fr("0,12", "0,3")} = 0,4`], r: `${q("fim")} = −12&nbsp;cm; ${q("bmr")} = 0,4 (imaginea este virtuală, dreaptă, micșorată)` },
    { t: "ext", titlu: "Pentru curioși", h: "Când fotografiezi ceva de aproape, obiectivul aparatului se deplasează puțin înainte. Distanța până la obiect s-a micșorat, așa că, după formula lentilei, imaginea clară se formează mai departe de obiectiv. Aparatul caută singur poziția în care imaginea de pe senzor devine clară: aceasta este focalizarea automată." },
    { t: "marimi", lista: ["Fo", "dob", "fim", "Dop", "bmr", "hob", "Him"] },
    { t: "concepte", lista: ["formula lentilei subțiri", "distanța până la obiect", "distanța până la imagine", "mărirea liniară", "imaginea virtuală", "puterea optică"] }
  ],
  lab: { nume: "lentilaLab", titlu: "Determinarea distanței focale a unei lentile convergente",
    scop: "Determinarea distanței focale și a puterii optice a unei lentile convergente, prin măsurarea distanțelor de la lentilă până la obiect și până la imaginea clară de pe ecran." },
  intrebari: [
    { id: "q1", tip: "unic", text: "Care este formula lentilei subțiri?", opt: ["1/F = 1/d + 1/f", "F = d + f", "1/F = d + f", "F = d · f"], c: 0, ex: "1/F = 1/d + 1/f." },
    { id: "q2", tip: "af", text: "Pentru imaginea virtuală distanța f se ia în formula lentilei cu semnul minus.", c: true, ex: "Adevărat." },
    { id: "q3", tip: "comp", text: "Obiectul se află la 30&nbsp;cm de o lentilă convergentă cu F = 15&nbsp;cm. Imaginea se formează la ___ cm de lentilă.", num: true, c: [30], ex: "1/f = 1/15 − 1/30 = 1/30, deci f = 30&nbsp;cm." },
    { id: "q4", tip: "unic", text: "Ce înseamnă mărirea liniară β = 3?", opt: ["Imaginea este de 3 ori mai mare decât obiectul", "Imaginea este de 3 ori mai mică decât obiectul", "Imaginea este la 3&nbsp;m de lentilă", "Lentila are puterea de 3 dioptrii"], c: 0, ex: "β = H/h = 3." },
    { id: "q5", tip: "comp", text: "Obiectul are înălțimea de 2&nbsp;cm, iar imaginea lui are 6&nbsp;cm. Mărirea liniară este ___ .", num: true, c: [3], ex: "β = H/h = 6&nbsp;cm : 2&nbsp;cm = 3." },
    { id: "q6", tip: "af", text: "Dacă obiectul se află în focarul lentilei convergente, imaginea lui nu se formează.", c: true, ex: "Adevărat: 1/f = 1/F − 1/F = 0, razele ies paralele." },
    { id: "q7", tip: "unic", text: "Cum se ia în formula lentilei distanța focală a unei lentile divergente?", opt: ["Cu semnul minus", "Cu semnul plus", "Egală cu zero", "Dublată"], c: 0, ex: "Focarul lentilei divergente este virtual, deci F < 0." },
    { id: "q8", tip: "comp", text: "Obiectul și imaginea lui reală se află la câte 40&nbsp;cm de lentilă. Distanța focală a lentilei este de ___ cm.", num: true, c: [20], ex: "1/F = 1/40 + 1/40 = 1/20, deci F = 20&nbsp;cm." },
    { id: "q9", tip: "mult", text: "Bifează relațiile corecte pentru mărirea liniară.", opt: ["β = H/h", "β = f/d", "β = d/f", "β = h/H"], c: [0, 1], ex: "β = H/h = f/d." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un obiect se află la 25&nbsp;cm de o lentilă convergentă cu distanța focală de 20&nbsp;cm. Determină distanța de la lentilă la imagine și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: 100 }, { l: q("bmr"), u: "", v: 4 }], indiciu: "1/f = 1/F − 1/d.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`, `${q("dob")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0,2&nbsp;m; ${q("dob")} = 0,25&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0,2")} − ${fr("1", "0,25")} = 5 − 4 = 1&nbsp;m⁻¹`, `${q("fim")} = 1&nbsp;m = 100&nbsp;cm`, `${q("bmr")} = ${fr("1", "0,25")} = 4`], r: `${q("fim")} = 100&nbsp;cm; ${q("bmr")} = 4` } },
    { id: "p2", nivel: 1, text: "Un obiect cu înălțimea de 4&nbsp;cm se află la 12&nbsp;cm de o lentilă, iar imaginea lui reală se formează la 36&nbsp;cm de lentilă. Determină mărirea liniară și înălțimea imaginii.",
      cer: [{ l: q("bmr"), u: "", v: 3 }, { l: q("Him"), u: "cm", v: 12 }], indiciu: "β = f/d, iar H = βh.",
      rez: { seDa: [`${q("hob")} = 4&nbsp;cm`, `${q("dob")} = 12&nbsp;cm`, `${q("fim")} = 36&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("bmr")} = ${fr(q("fim"), q("dob"))} = ${fr("36", "12")} = 3`, `${q("Him")} = ${q("bmr")} · ${q("hob")} = 3 × 4&nbsp;cm = 12&nbsp;cm`], r: `${q("bmr")} = 3; ${q("Him")} = 12&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "O lentilă convergentă are distanța focală de 1&nbsp;m. Un obiect cu înălțimea de 0,2&nbsp;m se află la 0,5&nbsp;m de ea. Determină distanța de la lentilă la imagine (cu semnul ei) și înălțimea imaginii.",
      cer: [{ l: q("fim"), u: "m", v: -1 }, { l: q("Him"), u: "m", v: 0.4 }], indiciu: "Obiectul este între lentilă și focar, deci imaginea este virtuală.",
      rez: { seDa: [`${q("Fo")} = 1&nbsp;m`, `${q("hob")} = 0,2&nbsp;m`, `${q("dob")} = 0,5&nbsp;m`], si: ["datele sunt în SI"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "1")} − ${fr("1", "0,5")} = 1 − 2 = −1&nbsp;m⁻¹`, `${q("fim")} = −1&nbsp;m: imaginea este virtuală`, `${q("bmr")} = ${fr("1", "0,5")} = 2; ${q("Him")} = 2 × 0,2&nbsp;m = 0,4&nbsp;m`], r: `${q("fim")} = −1&nbsp;m; ${q("Him")} = 0,4&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Puterea optică a unei lentile este de 5 dioptrii. Un obiect se află la 60&nbsp;cm de ea. Determină distanța de la lentilă la imagine și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 0.5 }], indiciu: "1/f = D − 1/d.",
      rez: { seDa: [`${q("Dop")} = 5&nbsp;dioptrii`, `${q("dob")} = 60&nbsp;cm`], si: [`${q("dob")} = 0,6&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${q("Dop")} − ${fr("1", q("dob"))} = 5 − ${fr("1", "0,6")} ≈ 5 − 1,67 = 3,33&nbsp;m⁻¹`, `${q("fim")} = 0,3&nbsp;m = 30&nbsp;cm`, `${q("bmr")} = ${fr("0,3", "0,6")} = 0,5`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 0,5` } },
    { id: "p5", nivel: 2, text: "Imaginea reală a unui obiect este de 3 ori mai mare decât obiectul și se află la 60&nbsp;cm de lentilă. Determină distanța de la obiect la lentilă și distanța focală.",
      cer: [{ l: q("dob"), u: "cm", v: 20 }, { l: q("Fo"), u: "cm", v: 15 }], indiciu: "d = f/β.",
      rez: { seDa: [`${q("bmr")} = 3`, `${q("fim")} = 60&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("dob")} = ${fr(q("fim"), q("bmr"))} = ${fr("60", "3")}&nbsp;cm = 20&nbsp;cm`, `${fr("1", q("Fo"))} = ${fr("1", "20")} + ${fr("1", "60")} = ${fr("4", "60")}&nbsp;cm⁻¹`, `${q("Fo")} = 15&nbsp;cm`], r: `${q("dob")} = 20&nbsp;cm; ${q("Fo")} = 15&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Distanța dintre un obiect și ecran este de 90&nbsp;cm. Lentila așezată între ele dă pe ecran o imagine de 2 ori mai mare decât obiectul. Determină distanța focală și puterea optică a lentilei.",
      cer: [{ l: q("Fo"), u: "cm", v: 20 }, { l: q("Dop"), u: "dioptrii", v: 5 }], indiciu: "f = 2d și d + f = 90&nbsp;cm.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 90&nbsp;cm`, `${q("bmr")} = 2`], si: ["90&nbsp;cm = 0,9&nbsp;m"], pasi: [`${q("fim")} = 2${q("dob")}, deci 3${q("dob")} = 90&nbsp;cm, ${q("dob")} = 30&nbsp;cm, ${q("fim")} = 60&nbsp;cm`, `${q("Fo")} = ${fr(`${q("dob")} · ${q("fim")}`, `${q("dob")} + ${q("fim")}`)} = ${fr("30 × 60", "90")}&nbsp;cm = 20&nbsp;cm = 0,2&nbsp;m`, `${q("Dop")} = ${fr("1", "0,2&nbsp;m")} = 5&nbsp;dioptrii`], r: `${q("Fo")} = 20&nbsp;cm; ${q("Dop")} = 5&nbsp;dioptrii` } }
  ]
};

/* ===================== 1.5 ===================== */
T["1-5"] = {
  intro: "Farul mașinii trimite lumina departe, într-un fascicul îngust, iar oglinda bombată din intersecție îți arată toată strada. Ambele sunt oglinzi sferice. Afli ce elemente are o oglindă sferică și ce imagini dau oglinzile concave și convexe.",
  invata: [
    { t: "def", titlu: "Oglinda sferică", h: "<p><b>Oglinda sferică</b> este o suprafață reflectătoare care face parte dintr-o sferă.</p><p>Dacă lumina se reflectă de la partea interioară a sferei, oglinda este <b>concavă</b>; dacă se reflectă de la partea exterioară, oglinda este <b>convexă</b>.</p>" },
    { t: "p", h: `Centrul sferei din care face parte oglinda se numește <b>centrul de curbură</b> O, iar raza ei este <b>raza de curbură</b> ${q("Rc")}. Mijlocul oglinzii este <b>vârful oglinzii</b> V. Dreapta care trece prin O și V este axa optică principală. Razele paralele cu axa se reflectă de la oglinda concavă și se adună în <b>focarul oglinzii</b> F, aflat la mijlocul distanței dintre O și V.` },
    { t: "fig", id: "oglinziSferice", cap: "Oglinda concavă adună razele paralele în focarul real F; după oglinda convexă razele se împrăștie, iar prelungirile lor trec prin focarul virtual.",
      pts: [
        { x: 40.3, y: 16.1, t: "Oglinda concavă", d: "Lumina se reflectă de la partea interioară a sferei. Razele paralele se adună după reflexie.", k: ["conc"] },
        { x: 29.2, y: 40, t: "Focarul F, centrul O și vârful V", d: "Focarul oglinzii concave este real și se află la jumătatea razei de curbură: F = R/2.", k: ["fconc"] },
        { x: 62.8, y: 14.3, t: "Oglinda convexă", d: "Lumina se reflectă de la partea exterioară a sferei. Razele paralele se împrăștie după reflexie.", k: ["conv"] },
        { x: 73.6, y: 60, t: "Focarul virtual", d: "Prin el trec doar prelungirile razelor reflectate. Se află în spatele oglinzii.", k: ["fconv"] }
      ] },
    {"t": "fig", "id": "foto-oglinzi15", "foto": "img/t15-oglinzi.webp", "alt": "Două oglinzi sferice pe suporturi metalice: una concavă și una convexă", "cap": "Oglinda concavă și oglinda convexă; lumina vine din stânga (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 34.4, "y": 52.9, "t": "Oglinda concavă", "d": "Lumina cade pe partea scobită, ca în interiorul unei linguri. Razele paralele se adună după reflexie.", "k": ["cc"]}, {"x": 16.5, "y": 45.0, "t": "Focarul F", "d": "Punctul în care se adună razele paralele cu axa. Se află la jumătatea razei de curbură.", "k": ["fo"]}, {"x": 66.2, "y": 52.9, "t": "Oglinda convexă", "d": "Lumina cade pe partea bombată, ca pe dosul unei linguri. Razele paralele se împrăștie după reflexie.", "k": ["cx"]}]},
    { t: "fbox", titlu: "distanței focale a oglinzii sferice", f: `${q("Fo")} = ${fr(q("Rc"), "2")}`, q: ["Fo", "Rc"],
      forme: { Rc: `${q("Rc")} = 2${q("Fo")}` },
      nota: `Pentru oglinzile sferice se folosește aceeași formulă ca la lentile: ${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}, cu mărirea ${q("bmr")} = ${fr(q("fim"), q("dob"))}. Pentru oglinda convexă ${q("Fo")} < 0.` },
    { t: "ret", titlu: "Razele principale la oglinzile sferice", h: "<p>1. Raza paralelă cu axa optică principală se reflectă prin focar (la oglinda convexă, prin focar trece prelungirea ei).</p><p>2. Raza care trece prin focar se reflectă paralel cu axa.</p><p>3. Raza care trece prin centrul de curbură se întoarce pe același drum.</p><p>4. Raza care cade în vârful oglinzii se reflectă simetric față de axă.</p>" },
    { t: "sim", nume: "oglinda" },
    { t: "ret", titlu: "Imaginile date de oglinzile sferice", h: "<p><b>Oglinda concavă</b> dă imagini ca lentila convergentă: pentru d > 2F imaginea este reală, răsturnată, micșorată; pentru F < d < 2F, reală, răsturnată, mărită; pentru d < F, virtuală, dreaptă, mărită (oglinda pentru machiaj).</p><p><b>Oglinda convexă</b> dă întotdeauna o imagine virtuală, dreaptă și micșorată, dar cuprinde un câmp de vedere mare. De aceea se folosește în intersecții, în magazine și ca oglindă retrovizoare.</p>" },
    {"t": "fig", "id": "foto-intersectie15", "foto": "img/t15-intersectie.webp", "alt": "O oglindă rotundă convexă la colțul unei străzi înguste; în ea se văd o mașină și un biciclist", "cap": "Oglinda convexă de la o intersecție fără vizibilitate (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 75.9, "y": 33.1, "t": "Oglinda convexă", "d": "Cuprinde o porțiune de stradă mult mai mare decât o oglindă plană de aceeași mărime.", "k": ["og"]}, {"x": 64.6, "y": 58.2, "t": "Imaginea mașinii", "d": "Este virtuală, dreaptă și micșorată. Pentru că este mică, mașina pare mai departe decât este în realitate: atenție la traversare!", "k": ["im"]}, {"x": 42.4, "y": 52.9, "t": "Colțul clădirii", "d": "Acoperă vederea: fără oglindă, șoferul nu ar vedea ce vine de după colț.", "k": ["co"]}]},
    { t: "stop", q: "Unde trebuie așezat becul în farul unei mașini, ca lumina să plece într-un fascicul paralel?",
      opt: ["În focarul oglinzii concave", "În centrul de curbură", "În vârful oglinzii", "Oriunde în fața oglinzii"], c: 0,
      ex: "Drumul razelor este reversibil: razele care pornesc din focar se reflectă paralel cu axa." },
    { t: "exemplu", enunt: "Raza de curbură a unei oglinzi concave este de 40&nbsp;cm. Un obiect se află la 30&nbsp;cm de oglindă. Determină distanța de la oglindă la imagine și mărirea liniară.",
      seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: [`${q("Rc")} = 0,4&nbsp;m; ${q("dob")} = 0,3&nbsp;m`],
      pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 0,2&nbsp;m`, `${fr("1", q("fim"))} = ${fr("1", "0,2")} − ${fr("1", "0,3")} = 5 − 3,33 = 1,67&nbsp;m⁻¹, ${q("fim")} = 0,6&nbsp;m`, `${q("bmr")} = ${fr("0,6", "0,3")} = 2`], r: `${q("fim")} = 60&nbsp;cm; ${q("bmr")} = 2 (imaginea este reală, răsturnată, mărită)` },
    { t: "ext", titlu: "Pentru curioși", h: "Cele mai mari telescoape din lume nu folosesc lentile, ci oglinzi concave. Primul telescop cu oglindă l-a construit Isaac Newton în 1668. Oglinda principală a telescopului spațial James Webb are diametrul de 6,5&nbsp;m și este formată din 18 segmente aurite." },
    { t: "marimi", lista: ["Fo", "Rc", "dob", "fim", "bmr"] },
    { t: "concepte", lista: ["oglinda sferică", "oglinda concavă", "oglinda convexă", "centrul de curbură", "raza de curbură", "vârful oglinzii", "focarul oglinzii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Raza de curbură a unei oglinzi concave este de 30&nbsp;cm. Cât este distanța ei focală?", opt: ["15&nbsp;cm", "30&nbsp;cm", "60&nbsp;cm", "7,5&nbsp;cm"], c: 0, ex: "F = R/2 = 15&nbsp;cm." },
    { id: "q2", tip: "af", text: "Oglinda convexă dă întotdeauna o imagine virtuală, dreaptă și micșorată.", c: true, ex: "Adevărat, oriunde s-ar afla obiectul." },
    { id: "q3", tip: "unic", text: "Unde se așază sursa de lumină în farul automobilului?", opt: ["În focarul oglinzii concave", "În centrul de curbură", "În vârful oglinzii", "În spatele oglinzii"], c: 0, ex: "Razele care pornesc din focar se reflectă paralel cu axa." },
    { id: "q4", tip: "af", text: "Focarul oglinzii convexe este real.", c: false, ex: "Fals. Prin el trec doar prelungirile razelor reflectate, deci este virtual." },
    { id: "q5", tip: "unic", text: "De ce în intersecțiile cu vizibilitate redusă se montează oglinzi convexe?", opt: ["Au un câmp de vedere mare", "Măresc obiectele", "Dau imagini reale", "Concentrează lumina într-un punct"], c: 0, ex: "Imaginea este micșorată, dar în oglindă încape o porțiune mare de stradă." },
    { id: "q6", tip: "comp", text: "Focarul unei oglinzi concave se află la 12&nbsp;cm de vârful ei. Raza de curbură este de ___ cm.", num: true, c: [24], ex: "R = 2F = 24&nbsp;cm." },
    { id: "q7", tip: "unic", text: "Cum se reflectă raza care trece prin centrul de curbură al oglinzii concave?", opt: ["Se întoarce pe același drum", "Trece prin focar", "Merge paralel cu axa", "Se reflectă simetric față de axă"], c: 0, ex: "Ea cade perpendicular pe oglindă, deci α = 0°." },
    { id: "q8", tip: "mult", text: "Unde se folosesc oglinzile concave?", opt: ["în farul automobilului", "în telescopul cu oglindă", "ca oglindă pentru machiaj", "ca oglindă în intersecții"], c: [0, 1, 2], ex: "În intersecții se folosesc oglinzi convexe." },
    { id: "q9", tip: "pot", text: "Potrivește raza incidentă cu raza reflectată (oglinda concavă).", st: ["Raza paralelă cu axa", "Raza care trece prin focar", "Raza care cade în vârful oglinzii"], dr: ["se reflectă paralel cu axa", "se reflectă simetric față de axă", "se reflectă prin focar"], c: [2, 0, 1], ex: "Drumul razelor este reversibil." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Raza de curbură a unei oglinzi concave este de 50&nbsp;cm. Determină distanța focală. La ce distanță de oglindă trebuie așezat obiectul pentru ca imaginea să fie de aceeași mărime cu el?",
      cer: [{ l: q("Fo"), u: "cm", v: 25 }, { l: q("dob"), u: "cm", v: 50 }], indiciu: "Imaginea este egală cu obiectul când d = 2F = R.",
      rez: { seDa: [`${q("Rc")} = 50&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 25&nbsp;cm`, `${q("dob")} = 2${q("Fo")} = ${q("Rc")} = 50&nbsp;cm`], r: `${q("Fo")} = 25&nbsp;cm; ${q("dob")} = 50&nbsp;cm` } },
    { id: "p2", nivel: 1, text: "Un obiect se află la 30&nbsp;cm de o oglindă concavă cu distanța focală de 15&nbsp;cm. Determină distanța de la oglindă la imagine și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 1 }], indiciu: "1/f = 1/F − 1/d.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "15")} − ${fr("1", "30")} = ${fr("1", "30")}&nbsp;cm⁻¹, ${q("fim")} = 30&nbsp;cm`, `${q("bmr")} = ${fr("30", "30")} = 1`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 1` } },
    { id: "p3", nivel: 2, text: "Un obiect se află la 15&nbsp;cm de o oglindă concavă cu distanța focală de 10&nbsp;cm. Determină distanța de la oglindă la imagine și mărirea liniară. Ce fel de imagine se obține?",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 2 }], indiciu: "Obiectul este între F și 2F.",
      rez: { seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 15&nbsp;cm`], si: [`${q("Fo")} = 0,1&nbsp;m; ${q("dob")} = 0,15&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0,1")} − ${fr("1", "0,15")} = 10 − 6,67 = 3,33&nbsp;m⁻¹, ${q("fim")} = 0,3&nbsp;m`, `${q("bmr")} = ${fr("0,3", "0,15")} = 2`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 2; imaginea este reală, răsturnată, mărită` } },
    { id: "p4", nivel: 2, text: "Un obiect se află la 10&nbsp;cm de o oglindă concavă cu distanța focală de 20&nbsp;cm. Determină distanța de la oglindă la imagine (cu semnul ei) și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: -20 }, { l: q("bmr"), u: "", v: 2 }], indiciu: "Obiectul este între oglindă și focar.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`, `${q("dob")} = 10&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "20")} − ${fr("1", "10")} = −${fr("1", "20")}&nbsp;cm⁻¹, ${q("fim")} = −20&nbsp;cm: imaginea este virtuală, în spatele oglinzii`, `${q("bmr")} = ${fr("20", "10")} = 2`], r: `${q("fim")} = −20&nbsp;cm; ${q("bmr")} = 2 (imagine virtuală, dreaptă, mărită)` } },
    { id: "p5", nivel: 2, text: "O oglindă convexă are raza de curbură de 40&nbsp;cm. Un obiect se află la 20&nbsp;cm de ea. Determină distanța de la oglindă la imagine (cu semnul ei) și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: -10 }, { l: q("bmr"), u: "", v: 0.5 }], indiciu: "Pentru oglinda convexă F = −R/2.",
      rez: { seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 20&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("Fo")} = −${fr("40", "2")}&nbsp;cm = −20&nbsp;cm`, `${fr("1", q("fim"))} = −${fr("1", "20")} − ${fr("1", "20")} = −${fr("1", "10")}&nbsp;cm⁻¹, ${q("fim")} = −10&nbsp;cm`, `${q("bmr")} = ${fr("10", "20")} = 0,5`], r: `${q("fim")} = −10&nbsp;cm; ${q("bmr")} = 0,5 (imagine virtuală, dreaptă, micșorată)` } },
    { id: "p6", nivel: 3, text: "O oglindă concavă dă pe un ecran aflat la 2&nbsp;m de ea imaginea unui bec, de 4 ori mai mare decât becul. Determină distanța de la bec la oglindă, distanța focală și raza de curbură a oglinzii.",
      cer: [{ l: q("dob"), u: "m", v: 0.5 }, { l: q("Fo"), u: "m", v: 0.4 }, { l: q("Rc"), u: "m", v: 0.8 }], indiciu: "d = f/β.",
      rez: { seDa: [`${q("fim")} = 2&nbsp;m`, `${q("bmr")} = 4`], si: ["datele sunt în SI"], pasi: [`${q("dob")} = ${fr(q("fim"), q("bmr"))} = ${fr("2", "4")}&nbsp;m = 0,5&nbsp;m`, `${q("Fo")} = ${fr(`${q("dob")} · ${q("fim")}`, `${q("dob")} + ${q("fim")}`)} = ${fr("0,5 × 2", "2,5")}&nbsp;m = 0,4&nbsp;m`, `${q("Rc")} = 2${q("Fo")} = 0,8&nbsp;m`], r: `${q("dob")} = 0,5&nbsp;m; ${q("Fo")} = 0,4&nbsp;m; ${q("Rc")} = 0,8&nbsp;m` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "Cu ochiul liber nu vezi celulele unei frunze și nici craterele Lunii. Instrumentele optice îți lărgesc vederea: unele măresc obiectele mici, altele aduc aproape obiectele depărtate, altele păstrează imaginea. Afli cum funcționează lupa, aparatul de fotografiat, aparatul de proiecție, microscopul și luneta.",
  invata: [
    { t: "def", titlu: "Lupa", h: "<p><b>Lupa</b> este o lentilă convergentă cu distanța focală mică, de 1–10&nbsp;cm. Obiectul se așază între lupă și focarul ei, iar ochiul vede prin lupă o imagine virtuală, dreaptă și mărită.</p>" },
    { t: "fig", id: "lupa", cap: "Obiectul AB se află între lupă și focarul ei; ochiul vede imaginea A₁B₁ virtuală, dreaptă și mărită.",
      pts: [
        { x: 38.2, y: 48.3, t: "Obiectul AB", d: "Este așezat între lupă și focarul ei.", k: ["obj"] },
        { x: 65.3, y: 48.3, t: "Razele care ies din lupă", d: "Se depărtează una de alta și intră în ochi.", k: ["r1", "r2"] },
        { x: 39.6, y: 24.8, t: "Prelungirile razelor", d: "Ochiul urmează razele înapoi, în linie dreaptă, și vede imaginea acolo unde se intersectează prelungirile lor.", k: ["r1", "r2"] },
        { x: 25.7, y: 31, t: "Imaginea A₁B₁", d: "Este virtuală, dreaptă și mărită. Se află de aceeași parte a lupei cu obiectul.", k: ["img"] },
        { x: 87.5, y: 56.9, t: "Ochiul", d: "Privește prin lupă, de aproape.", k: ["ochi"] }
      ] },
    {"t": "fig", "id": "foto-lupa16", "foto": "img/t16-lupa.webp", "alt": "O mână ține o lupă deasupra unei frunze cu o buburuză", "cap": "O buburuză privită prin lupă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 53.6, "y": 58.2, "t": "Imaginea buburuzei", "d": "Este virtuală, dreaptă și mărită. În realitate buburuza are doar 5–8&nbsp;mm.", "k": ["im"]}, {"x": 41.7, "y": 31.7, "t": "Lentila lupei", "d": "Este convergentă. Frunza se află mai aproape de lentilă decât focarul ei.", "k": ["le"]}, {"x": 29.0, "y": 68.8, "t": "Frunza văzută direct", "d": "Aici nervurile se văd la mărimea lor obișnuită. Compară-le cu cele din lupă.", "k": ["fr"]}]},
    { t: "sim", nume: "lentila" },
    { t: "fbox", titlu: "măririi lupei", f: `${q("bmr")} = ${fr(d0, q("Fo"))}`, q: ["bmr", "Fo"],
      forme: { Fo: `${q("Fo")} = ${fr(d0, q("bmr"))}` },
      nota: `${d0} = 25&nbsp;cm este distanța vederii optime, distanța la care ochiul normal vede bine detaliile fără să obosească. O lupă cu ${q("Fo")} = 5&nbsp;cm mărește de 25 : 5 = 5 ori.` },
    { t: "p", h: "<b>Aparatul fotografic</b> are ca obiectiv o lentilă convergentă (de fapt un sistem de lentile) cu distanța focală de 30–60&nbsp;mm. Obiectele se află mult mai departe decât 2F, așa că pe senzor (sau pe film) se formează o imagine reală, răsturnată și micșorată. Ca imaginea să fie clară, obiectivul se mișcă puțin față de senzor: aceasta este focalizarea." },
    { t: "p", h: "<b>Aparatul de proiecție</b> dă pe ecran o imagine reală, răsturnată și mult mărită. Diapozitivul (sau ecranul mic din proiector) se așază între F și 2F ale obiectivului, cu susul în jos, pentru ca imaginea de pe ecran să fie dreaptă." },
    { t: "p", h: "<b>Microscopul</b> are două sisteme de lentile convergente. <b>Obiectivul</b>, cu distanța focală foarte mică, dă o imagine reală și mărită a obiectului mic. <b>Ocularul</b> lucrează ca o lupă și mărește din nou această imagine. Mărirea microscopului este egală cu produsul măririlor obiectivului și ocularului: β = β₁ · β₂. <b>Luneta</b> (telescopul cu lentile) are un obiectiv cu distanța focală mare, care dă imaginea reală a obiectelor foarte depărtate, iar ocularul o privește ca o lupă." },
    { t: "ret", titlu: "Instrumentele optice pe scurt", h: `<table class="tab"><thead><tr><th>Instrumentul</th><th>Poziția obiectului</th><th>Imaginea</th></tr></thead><tbody><tr><td>lupa</td><td>d < F</td><td>virtuală, dreaptă, mărită</td></tr><tr><td>aparatul fotografic</td><td>d > 2F</td><td>reală, răsturnată, micșorată</td></tr><tr><td>aparatul de proiecție</td><td>F < d < 2F</td><td>reală, răsturnată, mărită</td></tr><tr><td>microscopul</td><td>puțin mai departe de F al obiectivului</td><td>virtuală, răsturnată, foarte mărită</td></tr></tbody></table>` },
    { t: "stop", q: "De ce diapozitivele se pun în aparatul de proiecție cu susul în jos?",
      opt: ["Pentru că obiectivul dă o imagine răsturnată", "Pentru că imaginea este virtuală", "Ca să intre mai multă lumină", "Pentru că ecranul este concav"], c: 0,
      ex: "Imaginea reală dată de lentila convergentă este răsturnată; răsturnând diapozitivul, imaginea de pe ecran apare dreaptă." },
    { t: "exemplu", enunt: "Obiectivul unui microscop mărește de 20 de ori, iar ocularul are distanța focală de 2,5&nbsp;cm. Determină mărirea ocularului și mărirea microscopului.",
      seDa: [`${q("bmr")}<sub>1</sub> = 20`, `${q("Fo")}<sub>2</sub> = 2,5&nbsp;cm`, `${d0} = 25&nbsp;cm`], si: ["rezultatul este o mărime fără unitate"],
      pasi: [`${q("bmr")}<sub>2</sub> = ${fr(d0, `${q("Fo")}<sub>2</sub>`)} = ${fr("25&nbsp;cm", "2,5&nbsp;cm")} = 10`, `${q("bmr")} = ${q("bmr")}<sub>1</sub> · ${q("bmr")}<sub>2</sub> = 20 × 10 = 200`], r: "ocularul mărește de 10 ori, microscopul de 200 de ori" },
    { t: "ext", titlu: "Pentru curioși", h: "Primele microscoape cu o singură lentilă foarte mică le-a făcut olandezul Antonie van Leeuwenhoek în secolul al XVII-lea. Cu ele a văzut pentru prima dată bacterii și celule. În 1609 Galileo Galilei și-a construit o lunetă și a descoperit cu ea patru sateliți ai lui Jupiter și munții de pe Lună." },
    { t: "marimi", lista: ["Fo", "bmr", "Dop", "dob", "fim"] },
    { t: "concepte", lista: ["lupa", "aparatul fotografic", "aparatul de proiecție", "microscopul", "luneta", "obiectivul", "ocularul", "distanța vederii optime"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce imagine dă lupa?", opt: ["Virtuală, dreaptă, mărită", "Reală, răsturnată, mărită", "Reală, răsturnată, micșorată", "Virtuală, dreaptă, micșorată"], c: 0, ex: "Obiectul este între lupă și focar." },
    { id: "q2", tip: "af", text: "În aparatul fotografic imaginea de pe senzor este reală, răsturnată și micșorată.", c: true, ex: "Adevărat: obiectele se află la o distanță mai mare decât 2F." },
    { id: "q3", tip: "unic", text: "Unde se așază diapozitivul în aparatul de proiecție?", opt: ["Între F și 2F", "La o distanță mai mare decât 2F", "Între lentilă și F", "În focar"], c: 0, ex: "Așa se obține pe ecran o imagine reală și mărită." },
    { id: "q4", tip: "comp", text: "O lupă are distanța focală de 5&nbsp;cm. Ea mărește de ___ ori.", num: true, c: [5], ex: "β = 25&nbsp;cm : 5&nbsp;cm = 5." },
    { id: "q5", tip: "unic", text: "Ocularul microscopului lucrează ca:", opt: ["o lupă", "un aparat de proiecție", "o oglindă plană", "o prismă"], c: 0, ex: "El mărește imaginea dată de obiectiv." },
    { id: "q6", tip: "af", text: "Obiectivul lunetei are distanța focală mică.", c: false, ex: "Fals. Obiectivul lunetei are distanța focală mare; distanța focală mică o are obiectivul microscopului." },
    { id: "q7", tip: "mult", text: "Bifează instrumentele care dau o imagine reală pe ecran sau pe senzor.", opt: ["aparatul fotografic", "aparatul de proiecție", "lupa", "oglinda plană"], c: [0, 1], ex: "Lupa și oglinda plană dau imagini virtuale." },
    { id: "q8", tip: "comp", text: "Obiectivul unui microscop mărește de 40 de ori, iar ocularul de 10 ori. Microscopul mărește de ___ ori.", num: true, c: [400], ex: "β = 40 × 10 = 400." },
    { id: "q9", tip: "pot", text: "Potrivește instrumentul cu poziția obiectului față de lentilă.", st: ["lupa", "aparatul fotografic", "aparatul de proiecție"], dr: ["d > 2F", "d < F", "F < d < 2F"], c: [1, 0, 2], ex: "Compară cu tabelul de la tema 1.3." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Puterea optică a unei lupe este de 10 dioptrii. Determină distanța ei focală și mărirea.",
      cer: [{ l: q("Fo"), u: "cm", v: 10 }, { l: q("bmr"), u: "", v: 2.5 }], indiciu: "F = 1/D, iar β = 25&nbsp;cm / F.",
      rez: { seDa: [`${q("Dop")} = 10&nbsp;dioptrii`, `${d0} = 25&nbsp;cm`], si: [`${d0} = 0,25&nbsp;m`], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "10")}&nbsp;m = 0,1&nbsp;m = 10&nbsp;cm`, `${q("bmr")} = ${fr(d0, q("Fo"))} = ${fr("25&nbsp;cm", "10&nbsp;cm")} = 2,5`], r: `${q("Fo")} = 10&nbsp;cm; ${q("bmr")} = 2,5` } },
    { id: "p2", nivel: 1, text: "Obiectivul unui microscop mărește de 25 de ori, iar ocularul de 16 ori. De câte ori mărește microscopul?",
      cer: [{ l: q("bmr"), u: "", v: 400 }], indiciu: "Măririle se înmulțesc.",
      rez: { seDa: [`${q("bmr")}<sub>1</sub> = 25`, `${q("bmr")}<sub>2</sub> = 16`], si: ["mărimi fără unitate de măsură"], pasi: [`${q("bmr")} = ${q("bmr")}<sub>1</sub> · ${q("bmr")}<sub>2</sub> = 25 × 16 = 400`], r: `${q("bmr")} = 400` } },
    { id: "p3", nivel: 2, text: "Cu un aparat cu obiectivul de 50&nbsp;mm se fotografiază un om cu înălțimea de 1,8&nbsp;m, aflat la 5&nbsp;m. Determină distanța de la obiectiv la senzor și înălțimea imaginii omului pe senzor.",
      cer: [{ l: q("fim"), u: "mm", v: 50.5, tol: 0.01 }, { l: q("Him"), u: "mm", v: 18.2, tol: 0.02 }], indiciu: "f = dF/(d − F), apoi H = h·f/d.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;mm`, `${q("dob")} = 5&nbsp;m`, `${q("hob")} = 1,8&nbsp;m`], si: [`${q("Fo")} = 0,05&nbsp;m`], pasi: [`${q("fim")} = ${fr(`${q("dob")} · ${q("Fo")}`, `${q("dob")} − ${q("Fo")}`)} = ${fr("5 × 0,05", "4,95")}&nbsp;m ≈ 0,0505&nbsp;m = 50,5&nbsp;mm`, `${q("bmr")} = ${fr("0,0505", "5")} ≈ 0,0101`, `${q("Him")} = ${q("bmr")} · ${q("hob")} ≈ 0,0101 × 1,8&nbsp;m ≈ 0,0182&nbsp;m = 18,2&nbsp;mm`], r: `${q("fim")} ≈ 50,5&nbsp;mm; ${q("Him")} ≈ 18,2&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "Obiectivul unui aparat de proiecție are distanța focală de 10&nbsp;cm. Diapozitivul se află la 10,5&nbsp;cm de obiectiv. La ce distanță trebuie pus ecranul și de câte ori este mărită imaginea?",
      cer: [{ l: q("fim"), u: "m", v: 2.1 }, { l: q("bmr"), u: "", v: 20 }], indiciu: "f = dF/(d − F).",
      rez: { seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 10,5&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("fim")} = ${fr("10,5 × 10", "10,5 − 10")}&nbsp;cm = ${fr("105", "0,5")}&nbsp;cm = 210&nbsp;cm = 2,1&nbsp;m`, `${q("bmr")} = ${fr("210", "10,5")} = 20`], r: `${q("fim")} = 2,1&nbsp;m; ${q("bmr")} = 20` } },
    { id: "p5", nivel: 2, text: "O lupă are distanța focală de 4&nbsp;cm. Un timbru se află la 3&nbsp;cm de ea. Determină distanța de la lupă la imagine (cu semnul ei) și mărirea.",
      cer: [{ l: q("fim"), u: "cm", v: -12 }, { l: q("bmr"), u: "", v: 4 }], indiciu: "Imaginea este virtuală, deci f < 0.",
      rez: { seDa: [`${q("Fo")} = 4&nbsp;cm`, `${q("dob")} = 3&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "4")} − ${fr("1", "3")} = −${fr("1", "12")}&nbsp;cm⁻¹, ${q("fim")} = −12&nbsp;cm`, `${q("bmr")} = ${fr("12", "3")} = 4`], r: `${q("fim")} = −12&nbsp;cm; ${q("bmr")} = 4` } },
    { id: "p6", nivel: 3, text: "Obiectivul unui microscop are distanța focală de 4&nbsp;mm, iar preparatul se află la 4,2&nbsp;mm de el. Ocularul are distanța focală de 2,5&nbsp;cm. Determină distanța de la obiectiv la prima imagine și mărirea microscopului.",
      cer: [{ l: `${q("fim")}<sub>1</sub>`, u: "mm", v: 84 }, { l: q("bmr"), u: "", v: 200 }], indiciu: "Calculează β₁ = f₁/d₁ și β₂ = 25&nbsp;cm / F₂.",
      rez: { seDa: [`${q("Fo")}<sub>1</sub> = 4&nbsp;mm`, `${q("dob")}<sub>1</sub> = 4,2&nbsp;mm`, `${q("Fo")}<sub>2</sub> = 2,5&nbsp;cm`], si: ["rezultatul se poate da în mm și cm"], pasi: [`${q("fim")}<sub>1</sub> = ${fr("4,2 × 4", "4,2 − 4")}&nbsp;mm = ${fr("16,8", "0,2")}&nbsp;mm = 84&nbsp;mm`, `${q("bmr")}<sub>1</sub> = ${fr("84", "4,2")} = 20; ${q("bmr")}<sub>2</sub> = ${fr("25", "2,5")} = 10`, `${q("bmr")} = 20 × 10 = 200`], r: `${q("fim")}<sub>1</sub> = 84&nbsp;mm; ${q("bmr")} = 200` } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "Ochiul tău este cel mai perfecționat instrument optic pe care îl folosești în fiecare clipă. El își schimbă singur puterea optică, ca să vezi clar și cartea din mână, și copacul de la orizont. Afli din ce părți este alcătuit ochiul, cum se formează imaginea pe retină și cum corectează ochelarii defectele vederii.",
  invata: [
    { t: "p", h: "Ochiul are forma aproape sferică, cu diametrul de circa 2,4&nbsp;cm. Lumina trece prin cornee, prin pupilă și prin cristalin și ajunge pe retină. Corneea și cristalinul refractă lumina ca o lentilă convergentă puternică." },
    { t: "fig", id: "ochi", cap: "Secțiunea ochiului: razele de lumină se refractă în cornee și în cristalin și formează imaginea pe retină.",
      pts: [
        { x: 50, y: 13.3, t: "Sclerotica", d: "Învelișul exterior, alb și rezistent, care protejează ochiul.", k: ["scl"] },
        { x: 31.3, y: 31.7, t: "Corneea", d: "Partea transparentă și bombată din față. Refractă cel mai mult lumina.", k: ["cornee"] },
        { x: 37.8, y: 25, t: "Irisul și pupila", d: "Irisul este partea colorată a ochiului. În mijlocul lui se află pupila, o deschidere care se micșorează la lumină puternică și se mărește la întuneric.", k: ["iris"] },
        { x: 40.6, y: 50, t: "Cristalinul", d: "O lentilă convergentă elastică. Își schimbă curbura, deci și puterea optică.", k: ["cristalin"] },
        { x: 43.3, y: 18.3, t: "Mușchii ciliari", d: "Strâng sau relaxează cristalinul și îi schimbă forma.", k: ["muschi"] },
        { x: 55.6, y: 66.7, t: "Umoarea sticloasă", d: "Substanța transparentă, ca un gel, care umple ochiul.", k: ["umoare"] },
        { x: 66.7, y: 30, t: "Retina", d: "Stratul de celule sensibile la lumină. Pe ea se formează imaginea reală, răsturnată și micșorată a obiectelor.", k: ["retina"] },
        { x: 75, y: 50, t: "Nervul optic", d: "Transmite semnalele de la retină la creier. Creierul „întoarce” imaginea, așa că vedem obiectele drepte.", k: ["nerv"] }
      ] },
    {"t": "fig", "id": "foto-ochi17", "foto": "img/t17-ochi.webp", "alt": "Modelul unui ochi tăiat pe jumătate, pe un suport metalic", "cap": "Modelul ochiului, tăiat pe jumătate (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 47.6, "y": 81.0, "t": "Sclerotica", "d": "Învelișul exterior, alb și rezistent, care protejează ochiul.", "k": ["scl"]}, {"x": 29.8, "y": 51.6, "t": "Corneea", "d": "Partea transparentă și bombată din față. Refractă cel mai mult lumina.", "k": ["cornee"]}, {"x": 34.4, "y": 39.7, "t": "Irisul și pupila", "d": "Irisul este partea colorată a ochiului. În mijlocul lui se află pupila, o deschidere care se micșorează la lumină puternică și se mărește la întuneric.", "k": ["iris"]}, {"x": 39.9, "y": 49.7, "t": "Cristalinul", "d": "O lentilă convergentă elastică. Își schimbă curbura, deci și puterea optică.", "k": ["cristalin"]}, {"x": 38.4, "y": 28.3, "t": "Mușchii ciliari", "d": "Strâng sau relaxează cristalinul și îi schimbă forma.", "k": ["muschi"]}, {"x": 55.1, "y": 39.7, "t": "Umoarea sticloasă", "d": "Substanța transparentă, ca un gel, care umple ochiul.", "k": ["umoare"]}, {"x": 65.8, "y": 34.7, "t": "Retina", "d": "Stratul de celule sensibile la lumină. Pe ea se formează imaginea reală, răsturnată și micșorată a obiectelor.", "k": ["retina"]}, {"x": 70.7, "y": 58.2, "t": "Nervul optic", "d": "Transmite semnalele de la retină la creier. Creierul „întoarce” imaginea, așa că vedem obiectele drepte.", "k": ["nerv"]}]},
    { t: "def", titlu: "Acomodarea", h: "<p><b>Acomodarea</b> este capacitatea ochiului de a vedea clar obiectele aflate la distanțe diferite, prin schimbarea curburii cristalinului.</p><p>Când privim departe, mușchii ciliari sunt relaxați și cristalinul este mai plat. Când privim aproape, cristalinul devine mai bombat și puterea lui optică crește.</p>" },
    { t: "p", h: "Ochiul normal vede clar obiectele foarte depărtate fără efort. Distanța la care ochiul normal citește și privește detaliile fără să obosească este <b>distanța vederii optime</b>, de 25&nbsp;cm. Imaginea de pe retină este reală, răsturnată și micșorată." },
    { t: "sim", nume: "ochi" },
    { t: "fig", id: "defecte", cap: "Miopia și hipermetropia și corectarea lor cu lentile, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Ochiul miop: razele venite de la un obiect depărtat se adună <b>în fața retinei</b>, iar pe retină se formează o pată neclară.", on: ["ochiM", "razeM"], ascunde: ["corM", "ochiH", "razeH", "corH"] },
        { t: "Miopia se corectează cu o <b>lentilă divergentă</b>: ea împrăștie puțin razele, iar imaginea se formează pe retină.", on: ["corM"], ascunde: ["razeM", "ochiH", "razeH", "corH"] },
        { t: "Ochiul hipermetrop: razele se adună <b>în spatele retinei</b>, așa că obiectele apropiate se văd neclar.", on: ["ochiH", "razeH"], ascunde: ["corH", "ochiM", "razeM", "corM"] },
        { t: "Hipermetropia se corectează cu o <b>lentilă convergentă</b>: ea adună puțin razele înainte de ochi, iar imaginea se formează pe retină.", on: ["corH"], ascunde: ["razeH", "ochiM", "razeM", "corM"] }
      ] },
    {"t": "fig", "id": "foto-ochelari17", "foto": "img/t17-ochelari.webp", "alt": "Două perechi de ochelari pe o carte deschisă; textul se vede clar numai prin lentile", "cap": "Ochelari cu lentile divergente și ochelari cu lentile convergente (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 15.8, "y": 42.3, "t": "Lentile divergente", "d": "Au putere optică negativă și corectează miopia. Literele se văd prin ele puțin mai mici.", "k": ["dv"]}, {"x": 62.1, "y": 42.3, "t": "Lentile convergente", "d": "Au putere optică pozitivă și corectează hipermetropia. Literele se văd prin ele puțin mai mari.", "k": ["cv"]}, {"x": 26.8, "y": 23.8, "t": "Textul neclar", "d": "Așa vede un om care are nevoie de ochelari: imaginea nu se formează exact pe retină.", "k": ["ne"]}]},
    { t: "ret", titlu: "Defectele vederii", h: "<p><b>Miopia</b>: omul vede bine aproape, dar neclar departe; imaginea obiectelor depărtate se formează în fața retinei. Se corectează cu lentile divergente (D < 0).</p><p><b>Hipermetropia</b>: omul vede neclar obiectele apropiate; imaginea lor se formează în spatele retinei. Se corectează cu lentile convergente (D > 0). Cu vârsta cristalinul devine mai puțin elastic și apare o problemă asemănătoare, numită prezbitism.</p>" },
    { t: "stop", q: "Ochelarii unui om au lentile de −3 dioptrii. Ce defect al vederii are omul?",
      opt: ["Miopie", "Hipermetropie", "Nu are niciun defect", "Nu se poate spune"], c: 0,
      ex: "Puterea optică negativă arată lentile divergente, care corectează miopia." },
    { t: "exemplu", enunt: "Bunicul poartă ochelari de +2,5 dioptrii. Ce lentile sunt acestea și ce distanță focală au?",
      seDa: [`${q("Dop")} = +2,5&nbsp;dioptrii`], si: ["datele sunt în SI"],
      pasi: [`${q("Dop")} > 0, deci lentilele sunt convergente (corectează hipermetropia sau prezbitismul)`, `${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "2,5")}&nbsp;m = 0,4&nbsp;m`], r: `lentile convergente; ${q("Fo")} = 0,4&nbsp;m` },
    { t: "ext", titlu: "Pentru curioși", h: "Când lucrezi mult la calculator sau citești, mușchii ochiului stau mereu încordați. Medicii recomandă regula 20-20-20: la fiecare 20 de minute privește 20 de secunde un obiect aflat la circa 6&nbsp;m. Lumina bună și pauzele scurte păstrează vederea sănătoasă." },
    { t: "marimi", lista: ["Dop", "Fo"] },
    { t: "concepte", lista: ["corneea", "pupila", "cristalinul", "retina", "acomodarea", "distanța vederii optime", "miopia", "hipermetropia"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Unde se formează imaginea în ochiul sănătos?", opt: ["Pe retină", "Pe cornee", "În cristalin", "Pe iris"], c: 0, ex: "Pe retină se află celulele sensibile la lumină." },
    { id: "q2", tip: "af", text: "Imaginea de pe retină este reală, răsturnată și micșorată.", c: true, ex: "Adevărat; creierul o interpretează ca fiind dreaptă." },
    { id: "q3", tip: "unic", text: "Cum are loc acomodarea ochiului?", opt: ["Prin schimbarea curburii cristalinului", "Prin deplasarea retinei", "Prin schimbarea culorii irisului", "Prin închiderea pleoapelor"], c: 0, ex: "Mușchii ciliari schimbă forma cristalinului, deci puterea lui optică." },
    { id: "q4", tip: "comp", text: "Distanța vederii optime pentru ochiul normal este de ___ cm.", num: true, c: [25], ex: "25&nbsp;cm." },
    { id: "q5", tip: "unic", text: "Cu ce lentile se corectează miopia?", opt: ["Divergente", "Convergente", "Plane", "Prismatice"], c: 0, ex: "Lentila divergentă mută imaginea de pe locul din fața retinei pe retină." },
    { id: "q6", tip: "af", text: "La hipermetropie imaginea obiectelor apropiate se formează în spatele retinei.", c: true, ex: "Adevărat; de aceea se folosesc lentile convergente." },
    { id: "q7", tip: "unic", text: "Ce parte a ochiului reglează cantitatea de lumină care intră în ochi?", opt: ["Irisul, prin mărimea pupilei", "Cristalinul", "Retina", "Nervul optic"], c: 0, ex: "La lumină puternică pupila se micșorează." },
    { id: "q8", tip: "mult", text: "Bifează părțile ochiului prin care trece și se refractă lumina până la retină.", opt: ["corneea", "cristalinul", "umoarea sticloasă", "nervul optic"], c: [0, 1, 2], ex: "Nervul optic transmite semnalele la creier, lumina nu trece prin el." },
    { id: "q9", tip: "pot", text: "Potrivește lentilele ochelarilor cu situația potrivită.", st: ["D = −2 dioptrii", "D = +3 dioptrii", "D = 0"], dr: ["ochelari pentru hipermetropie", "ochelari de soare fără dioptrii", "ochelari pentru miopie"], c: [2, 0, 1], ex: "Semnul puterii optice arată tipul lentilei." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Lentilele ochelarilor unui elev au puterea optică de −2,5 dioptrii. Determină distanța focală a lentilelor (cu semnul ei). Ce defect al vederii are elevul?",
      cer: [{ l: q("Fo"), u: "m", v: -0.4 }], indiciu: "F = 1/D.",
      rez: { seDa: [`${q("Dop")} = −2,5&nbsp;dioptrii`], si: ["datele sunt în SI"], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "−2,5")}&nbsp;m = −0,4&nbsp;m`, "Lentilele sunt divergente, deci elevul este miop"], r: `${q("Fo")} = −0,4&nbsp;m; miopie` } },
    { id: "p2", nivel: 1, text: "Distanța focală a lentilelor unor ochelari este de 50&nbsp;cm, iar lentilele sunt convergente. Determină puterea optică.",
      cer: [{ l: q("Dop"), u: "dioptrii", v: 2 }], indiciu: "Exprimă distanța focală în metri.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;cm`], si: [`${q("Fo")} = 0,5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0,5&nbsp;m")} = 2&nbsp;dioptrii`], r: `${q("Dop")} = +2&nbsp;dioptrii` } },
    { id: "p3", nivel: 2, text: "Considerăm ochiul o lentilă aflată la 2,4&nbsp;cm de retină. Determină puterea optică a ochiului când privește un obiect foarte depărtat și când privește un obiect aflat la 25&nbsp;cm.",
      cer: [{ l: `${q("Dop")}<sub>1</sub>`, u: "dioptrii", v: 41.7, tol: 0.01 }, { l: `${q("Dop")}<sub>2</sub>`, u: "dioptrii", v: 45.7, tol: 0.01 }], indiciu: "Imaginea se formează mereu pe retină, deci f = 2,4&nbsp;cm.",
      rez: { seDa: [`${q("fim")} = 2,4&nbsp;cm`, `${q("dob")}<sub>2</sub> = 25&nbsp;cm`], si: [`${q("fim")} = 0,024&nbsp;m; ${q("dob")}<sub>2</sub> = 0,25&nbsp;m`], pasi: [`Obiect foarte depărtat: ${fr("1", q("dob"))} ≈ 0, deci ${q("Dop")}<sub>1</sub> = ${fr("1", q("fim"))} = ${fr("1", "0,024")} ≈ 41,7&nbsp;dioptrii`, `${q("Dop")}<sub>2</sub> = ${fr("1", "0,25")} + ${fr("1", "0,024")} ≈ 4 + 41,7 = 45,7&nbsp;dioptrii`], r: `${q("Dop")}<sub>1</sub> ≈ 41,7&nbsp;dioptrii; ${q("Dop")}<sub>2</sub> ≈ 45,7&nbsp;dioptrii` } },
    { id: "p4", nivel: 2, text: "Un copac cu înălțimea de 6&nbsp;m se află la 30&nbsp;m de un om. Imaginea lui se formează pe retină, la 2,4&nbsp;cm de cristalin. Determină înălțimea imaginii copacului pe retină.",
      cer: [{ l: q("Him"), u: "mm", v: 4.8 }], indiciu: "β = f/d, iar H = βh.",
      rez: { seDa: [`${q("hob")} = 6&nbsp;m`, `${q("dob")} = 30&nbsp;m`, `${q("fim")} = 2,4&nbsp;cm`], si: [`${q("fim")} = 0,024&nbsp;m`], pasi: [`${q("bmr")} = ${fr("0,024", "30")} = 0,0008`, `${q("Him")} = 0,0008 × 6&nbsp;m = 0,0048&nbsp;m = 4,8&nbsp;mm`], r: `${q("Him")} = 4,8&nbsp;mm` } },
    { id: "p5", nivel: 2, text: "Un om miop vede clar doar obiectele aflate la cel mult 50&nbsp;cm de ochi. Ce putere optică trebuie să aibă lentilele ochelarilor lui, ca să vadă clar obiectele foarte depărtate?",
      cer: [{ l: q("Dop"), u: "dioptrii", v: -2 }], indiciu: "Lentila trebuie să dea, pentru un obiect foarte depărtat, o imagine virtuală la 50&nbsp;cm: f = −0,5&nbsp;m.",
      rez: { seDa: [`${q("dob")} → foarte mare`, `${q("fim")} = −50&nbsp;cm`], si: [`${q("fim")} = −0,5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))} ≈ 0 + ${fr("1", "−0,5")} = −2&nbsp;dioptrii`], r: `${q("Dop")} = −2&nbsp;dioptrii (lentile divergente)` } },
    { id: "p6", nivel: 3, text: "Un om hipermetrop vede clar obiectele aflate cel puțin la 50&nbsp;cm de ochi. Ce putere optică trebuie să aibă ochelarii lui, ca să citească o carte ținută la 25&nbsp;cm?",
      cer: [{ l: q("Dop"), u: "dioptrii", v: 2 }], indiciu: "Lentila trebuie să dea imaginea virtuală a cărții la 50&nbsp;cm: d = 0,25&nbsp;m, f = −0,5&nbsp;m.",
      rez: { seDa: [`${q("dob")} = 25&nbsp;cm`, `${q("fim")} = −50&nbsp;cm`], si: [`${q("dob")} = 0,25&nbsp;m; ${q("fim")} = −0,5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))} = ${fr("1", "0,25")} + ${fr("1", "−0,5")} = 4 − 2 = 2&nbsp;dioptrii`], r: `${q("Dop")} = +2&nbsp;dioptrii (lentile convergente)` } }
  ]
};

/* ===================== 1.8 ===================== */
T["1-8"] = {
  intro: "După ploaie, pe cer apare curcubeul, iar un diamant aruncă scântei colorate. Lumina albă a Soarelui ascunde în ea toate culorile. Afli cum le-a separat Newton cu o prismă de sticlă și de ce culorile se refractă diferit.",
  invata: [
    { t: "p", h: "În 1666 Isaac Newton a lăsat să intre printr-un orificiu din oblonul unei camere întunecate un fascicul îngust de lumină solară și l-a trecut printr-o prismă de sticlă. Pe peretele opus a apărut o bandă colorată: roșu, oranj, galben, verde, albastru, indigo și violet. Această bandă se numește <b>spectrul</b> luminii albe." },
    { t: "def", titlu: "Dispersia luminii", h: "<p><b>Dispersia luminii</b> este descompunerea luminii albe în culori, la trecerea ei printr-un mediu transparent.</p><p>Ea are loc pentru că indicele de refracție al substanței este diferit pentru culori diferite: cel mai mic este pentru lumina roșie, cel mai mare pentru lumina violetă.</p>" },
    { t: "fig", id: "prisma", cap: "Prisma descompune lumina albă în spectru: lumina roșie se abate cel mai puțin, iar cea violetă cel mai mult.",
      pts: [
        { x: 20.8, y: 51.8, t: "Lumina albă", d: "Un fascicul îngust de lumină a Soarelui sau a unei lămpi.", k: ["alb"] },
        { x: 45.8, y: 71.4, t: "Prisma de sticlă", d: "La fiecare față lumina se refractă. Fiecare culoare se refractă sub alt unghi.", k: ["prisma"] },
        { x: 97.2, y: 57.1, t: "Spectrul pe ecran", d: "Culorile apar în aceeași ordine: roșu, oranj, galben, verde, albastru, indigo, violet.", k: ["spectru"] },
        { x: 86.1, y: 28.6, t: "Lumina roșie", d: "Are cel mai mic indice de refracție, deci se abate cel mai puțin și se propagă cel mai repede în sticlă.", k: ["rosu"] },
        { x: 86.1, y: 87.5, t: "Lumina violetă", d: "Are cel mai mare indice de refracție, deci se abate cel mai mult.", k: ["violet"] }
      ] },
    {"t": "fig", "id": "foto-prisma18", "foto": "img/t18-prisma.webp", "alt": "O prismă de sticlă descompune un fascicul alb într-un evantai de culori care cade pe un ecran", "cap": "Prisma descompune lumina albă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 27.5, "y": 57.1, "t": "Lumina albă", "d": "Un fascicul îngust cade pe prima față a prismei.", "k": ["a"]}, {"x": 50.0, "y": 62.2, "t": "Prisma", "d": "Lumina se refractă la intrare și încă o dată la ieșire. De fiecare dată se abate spre baza prismei.", "k": ["p"]}, {"x": 71.4, "y": 45.6, "t": "Roșu", "d": "Se abate cel mai puțin: are cel mai mic indice de refracție.", "k": ["r"]}, {"x": 71.4, "y": 67.5, "t": "Violet", "d": "Se abate cel mai mult: are cel mai mare indice de refracție.", "k": ["v"]}, {"x": 92.0, "y": 62.2, "t": "Ecranul", "d": "Pe el se vede spectrul: roșu, oranj, galben, verde, albastru, indigo, violet. În fotografie unghiurile sunt mărite, ca să se vadă mai bine.", "k": ["e"]}]},
    { t: "sim", nume: "prisma" },
    { t: "ret", titlu: "Ce trebuie să reții", h: "<p>1. Lumina albă este compusă din lumini de diferite culori.</p><p>2. Indicele de refracție al substanței crește de la lumina roșie spre cea violetă, deci viteza luminii în substanță scade de la roșu spre violet.</p><p>3. Lumina de o singură culoare, numită <b>lumina monocromatică</b>, nu se mai descompune în prismă.</p><p>4. Culorile spectrului, reunite cu o a doua prismă sau cu o lentilă, dau din nou lumina albă.</p>" },
    { t: "stop", q: "Ce culoare a spectrului se abate cel mai puțin în prismă?",
      opt: ["Roșie", "Violetă", "Verde", "Toate se abat la fel"], c: 0,
      ex: "Lumina roșie are cel mai mic indice de refracție în sticlă, deci se abate cel mai puțin." },
    { t: "p", h: `Culorile diferă prin frecvența oscilațiilor din undă, deci și prin lungimea de undă ${q("lam")}: lumina roșie are λ ≈ 0,76&nbsp;μm, iar lumina violetă λ ≈ 0,38&nbsp;μm. <b>Curcubeul</b> apare când lumina Soarelui se refractă, se reflectă în interiorul picăturilor de ploaie și se descompune în culori. Îl vezi doar când Soarele este în spatele tău. Un obiect are culoarea luminii pe care o reflectă: frunza verde reflectă mai ales lumina verde și le absoarbe pe celelalte.` },
    {"t": "fig", "id": "foto-curcubeu", "foto": "img/t33-curcubeu.webp", "alt": "Un curcubeu întreg deasupra unei văi verzi cu un sat, pe fundalul norilor întunecați", "cap": "Curcubeul: picăturile de ploaie despart lumina albă a Soarelui în culori. Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 29.8, "y": 13.2, "t": "Roșu, 0,76&nbsp;μm", "d": "Se află la marginea exterioară. Are cea mai mare lungime de undă din lumina vizibilă.", "k": ["ros"]}, {"x": 37.2, "y": 34.7, "t": "Violet, 0,38&nbsp;μm", "d": "Se află la marginea interioară. Are cea mai mică lungime de undă.", "k": ["vio"]}, {"x": 50, "y": 43.7, "t": "Picăturile de ploaie", "d": "Fiecare picătură refractă lumina și o descompune în culori, ca o prismă. Soarele se află în spatele privitorului.", "k": ["nori"]}, {"x": 91.1, "y": 17.2, "t": "Al doilea curcubeu", "d": "Este mai slab și are culorile în ordine inversă, pentru că lumina s-a reflectat de două ori în picături.", "k": ["doi"]}]},
    { t: "exemplu", enunt: "Indicele de refracție al unei sticle este 1,51 pentru lumina roșie și 1,55 pentru lumina violetă. Determină viteza fiecărei lumini în această sticlă.",
      seDa: [`${q("nn")}<sub>r</sub> = 1,51`, `${q("nn")}<sub>v</sub> = 1,55`, `${q("c")} = ${C}`], si: ["datele sunt în SI"],
      pasi: [`${q("vm")}<sub>r</sub> = ${fr(q("c"), `${q("nn")}<sub>r</sub>`)} = ${fr(`3${p10(8)}`, "1,51")}&nbsp;m/s ≈ ${s("1,99", 8, "m/s")}`, `${q("vm")}<sub>v</sub> = ${fr(`3${p10(8)}`, "1,55")}&nbsp;m/s ≈ ${s("1,94", 8, "m/s")}`], r: "lumina roșie se propagă mai repede în sticlă decât cea violetă" },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Isaac Newton · Godfrey Kneller, 1689", titlu: "Isaac Newton (1643–1727)", h: "Fizician și matematician englez. A arătat că lumina albă este compusă din culori și că o a doua prismă le poate reuni din nou. A explicat culorile corpurilor, a construit primul telescop cu oglindă și a descoperit legea atracției universale." },
    { t: "marimi", lista: ["nn", "vm", "c", "lam"] },
    { t: "concepte", lista: ["dispersia luminii", "spectrul", "lumina albă", "lumina monocromatică", "prismă", "curcubeul"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este dispersia luminii?", opt: ["Descompunerea luminii albe în culori", "Reflexia luminii de la oglindă", "Absorbția luminii", "Propagarea rectilinie a luminii"], c: 0, ex: "Dispersia este descompunerea luminii albe în spectru." },
    { id: "q2", tip: "af", text: "Indicele de refracție al sticlei este același pentru toate culorile.", c: false, ex: "Fals. El crește de la roșu spre violet; de aceea apare dispersia." },
    { id: "q3", tip: "unic", text: "Ce culoare se abate cel mai mult în prismă?", opt: ["Violetă", "Roșie", "Verde", "Galbenă"], c: 0, ex: "Lumina violetă are cel mai mare indice de refracție." },
    { id: "q4", tip: "comp", text: "Spectrul luminii albe are ___ culori principale.", num: true, c: [7], ex: "Roșu, oranj, galben, verde, albastru, indigo, violet." },
    { id: "q5", tip: "af", text: "Lumina monocromatică nu se descompune în prismă.", c: true, ex: "Adevărat: ea are o singură culoare." },
    { id: "q6", tip: "unic", text: "Cine a descompus primul lumina albă cu o prismă și a explicat fenomenul?", opt: ["Isaac Newton", "Heinrich Hertz", "James Maxwell", "Galileo Galilei"], c: 0, ex: "Newton, în 1666." },
    { id: "q7", tip: "mult", text: "Bifează fenomenele în care se observă dispersia luminii.", opt: ["curcubeul", "jocul de culori al diamantului", "ecoul", "umbra unui copac"], c: [0, 1], ex: "Ecoul ține de sunet, iar umbra de propagarea rectilinie a luminii." },
    { id: "q8", tip: "unic", text: "Ce lumină se propagă cel mai repede în sticlă?", opt: ["Lumina roșie", "Lumina violetă", "Lumina verde", "Toate cu aceeași viteză"], c: 0, ex: "Lumina roșie are cel mai mic indice de refracție, iar 𝓋 = c/n." },
    { id: "q9", tip: "pot", text: "Potrivește lumina cu comportarea ei în prismă.", st: ["lumina roșie", "lumina violetă", "lumina albă"], dr: ["se descompune în spectru", "se abate cel mai puțin", "se abate cel mai mult"], c: [1, 2, 0], ex: "Indicele de refracție crește de la roșu spre violet." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Indicele de refracție al unei sticle pentru lumina roșie este 1,51. Determină viteza luminii roșii în această sticlă.",
      cer: [{ l: q("vm"), u: U(8, "m/s"), v: 1.99, tol: 0.02 }], indiciu: "v = c/n.",
      rez: { seDa: [`${q("nn")} = 1,51`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,51")} ≈ ${s("1,99", 8, "m/s")}`], r: `${q("vm")} ≈ ${s("1,99", 8, "m/s")}` } },
    { id: "p2", nivel: 1, text: `Viteza luminii violete în apă este de ${s("2,24", 8, "m/s")}. Determină indicele de refracție al apei pentru lumina violetă.`,
      cer: [{ l: q("nn"), u: "", v: 1.34, tol: 0.02 }], indiciu: "n = c/v.",
      rez: { seDa: [`${q("vm")} = ${s("2,24", 8, "m/s")}`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nn")} = ${fr(`3${p10(8)}`, `2,24${p10(8)}`)} ≈ 1,34`], r: `${q("nn")} ≈ 1,34` } },
    { id: "p3", nivel: 2, text: "Lungimea de undă a luminii roșii în vid este de 0,76&nbsp;μm, iar a luminii violete de 0,38&nbsp;μm. Determină frecvențele lor.",
      cer: [{ l: `${q("nu")}<sub>r</sub>`, u: U(14, "Hz"), v: 3.95, tol: 0.02 }, { l: `${q("nu")}<sub>v</sub>`, u: U(14, "Hz"), v: 7.89, tol: 0.02 }], indiciu: "ν = c/λ; 1&nbsp;μm = 10⁻⁶&nbsp;m.",
      rez: { seDa: [`${q("lam")}<sub>r</sub> = 0,76&nbsp;μm`, `${q("lam")}<sub>v</sub> = 0,38&nbsp;μm`], si: [`${q("lam")}<sub>r</sub> = ${s("7,6", -7, "m")}; ${q("lam")}<sub>v</sub> = ${s("3,8", -7, "m")}`], pasi: [`${q("nu")}<sub>r</sub> = ${fr(`3${p10(8)}`, `7,6${p10(-7)}`)}&nbsp;Hz ≈ ${s("3,95", 14, "Hz")}`, `${q("nu")}<sub>v</sub> = ${fr(`3${p10(8)}`, `3,8${p10(-7)}`)}&nbsp;Hz ≈ ${s("7,89", 14, "Hz")}`], r: `${s("3,95", 14, "Hz")} și ${s("7,89", 14, "Hz")}` } },
    { id: "p4", nivel: 2, text: "Un fascicul îngust de lumină albă cade din aer pe o placă de sticlă sub unghiul de 60°. Indicele de refracție al sticlei este 1,51 pentru lumina roșie și 1,55 pentru lumina violetă. Determină unghiurile de refracție. (sin 60° ≈ 0,866)",
      cer: [{ l: `${q("gr")}<sub>r</sub>`, u: "°", v: 35, tol: 0.01 }, { l: `${q("gr")}<sub>v</sub>`, u: "°", v: 34, tol: 0.01 }], indiciu: "sin γ = sin α / n pentru fiecare culoare.",
      rez: { seDa: [`${q("alf")} = 60°`, `${q("nn")}<sub>r</sub> = 1,51`, `${q("nn")}<sub>v</sub> = 1,55`], si: ["unghiurile se exprimă în grade"], pasi: [`${sin(q("gr"))}<sub>r</sub> = ${fr("0,866", "1,51")} ≈ 0,574, ${q("gr")}<sub>r</sub> ≈ 35,0°`, `${sin(q("gr"))}<sub>v</sub> = ${fr("0,866", "1,55")} ≈ 0,559, ${q("gr")}<sub>v</sub> ≈ 34,0°`], r: "≈ 35° pentru roșu și ≈ 34° pentru violet" } },
    { id: "p5", nivel: 2, text: "Determină unghiul-limită de reflexie totală pentru lumina roșie (n = 1,51) și pentru lumina violetă (n = 1,55), la trecerea din sticlă în aer.",
      cer: [{ l: `${q("a0")}<sub>r</sub>`, u: "°", v: 41.5, tol: 0.01 }, { l: `${q("a0")}<sub>v</sub>`, u: "°", v: 40.2, tol: 0.01 }], indiciu: "sin α₀ = 1/n.",
      rez: { seDa: [`${q("nn")}<sub>r</sub> = 1,51`, `${q("nn")}<sub>v</sub> = 1,55`], si: ["mărimi fără unitate de măsură"], pasi: [`${sin(q("a0"))}<sub>r</sub> = ${fr("1", "1,51")} ≈ 0,662, ${q("a0")}<sub>r</sub> ≈ 41,5°`, `${sin(q("a0"))}<sub>v</sub> = ${fr("1", "1,55")} ≈ 0,645, ${q("a0")}<sub>v</sub> ≈ 40,2°`], r: "≈ 41,5° și ≈ 40,2°" } },
    { id: "p6", nivel: 3, text: "Un impuls de lumină albă parcurge 1&nbsp;m într-o fibră din sticla de mai sus (n = 1,51 pentru roșu, 1,55 pentru violet). Cât durează drumul luminii roșii și cu cât întârzie lumina violetă față de ea?",
      cer: [{ l: `${q("t")}<sub>r</sub>`, u: U(-9, "s"), v: 5.03, tol: 0.02 }, { l: "Δ<i>t</i>", u: U(-10, "s"), v: 1.33, tol: 0.02 }], indiciu: "t = L/v = Ln/c.",
      rez: { seDa: [`<i>L</i> = 1&nbsp;m`, `${q("nn")}<sub>r</sub> = 1,51`, `${q("nn")}<sub>v</sub> = 1,55`], si: ["datele sunt în SI"], pasi: [`${q("t")}<sub>r</sub> = ${fr(`<i>L</i> · ${q("nn")}<sub>r</sub>`, q("c"))} = ${fr("1 × 1,51", `3${p10(8)}`)}&nbsp;s ≈ ${s("5,03", -9, "s")}`, `Δ<i>t</i> = ${fr(`<i>L</i> (${q("nn")}<sub>v</sub> − ${q("nn")}<sub>r</sub>)`, q("c"))} = ${fr("1 × 0,04", `3${p10(8)}`)}&nbsp;s ≈ ${s("1,33", -10, "s")}`], r: `${q("t")}<sub>r</sub> ≈ ${s("5,03", -9, "s")}; Δ<i>t</i> ≈ ${s("1,33", -10, "s")}` } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Rezumatul capitolului I",
  cartonase: [
    ["Legile reflexiei", "Raza incidentă, raza reflectată și perpendiculara sunt în același plan; β = α. Unghiurile se măsoară de la perpendiculară."],
    ["Oglinda plană", "Imaginea este virtuală, dreaptă, de aceeași mărime și simetrică cu obiectul față de oglindă."],
    ["Legile refracției", `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)} = ${fr(v1, v2)}. Indicele absolut: ${q("nn")} = ${fr(q("c"), q("vm"))}.`],
    ["Reflexia totală", `Are loc la trecerea într-un mediu mai puțin dens optic, când α > α₀; ${sin(q("a0"))} = ${fr("1", q("nn"))}. Aplicații: fibra optică, prismele din binoclu.`],
    ["Lentilele", "Convergente (mai groase la mijloc, focar real) și divergente (mai subțiri la mijloc, focar virtual). Raza prin centrul optic nu își schimbă direcția."],
    ["Puterea optică", `${q("Dop")} = ${fr("1", q("Fo"))}, în dioptrii (m⁻¹). Pentru lentilele divergente D < 0. Lentilele lipite: D = D₁ + D₂.`],
    ["Formula lentilei", `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}; ${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}. Pentru imaginea virtuală f < 0.`],
    ["Imaginile lentilei convergente", "d > 2F: reală, răsturnată, micșorată; F < d < 2F: reală, răsturnată, mărită; d < F: virtuală, dreaptă, mărită."],
    ["Oglinzile sferice", `${q("Fo")} = ${fr(q("Rc"), "2")}. Concava dă imagini ca lentila convergentă; convexa dă mereu imagini virtuale, drepte, micșorate.`],
    ["Instrumentele optice", `Lupa (${q("bmr")} = 25&nbsp;cm / F), aparatul fotografic, aparatul de proiecție, microscopul (β = β₁β₂) și luneta.`],
    ["Ochiul", "Corneea și cristalinul formează pe retină o imagine reală, răsturnată, micșorată. Acomodarea: schimbarea curburii cristalinului. Distanța vederii optime: 25&nbsp;cm."],
    ["Defectele vederii", "Miopia: imaginea în fața retinei, lentile divergente. Hipermetropia: imaginea în spatele retinei, lentile convergente."],
    ["Dispersia", "Descompunerea luminii albe în spectru: roșu, oranj, galben, verde, albastru, indigo, violet. Indicele de refracție crește de la roșu spre violet."]
  ],
  formule: [
    ["Legea reflexiei", `${q("bet")} = ${q("alf")}`, "°"],
    ["Legea refracției", `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)}`, "–"],
    ["Indicele absolut de refracție", `${q("nn")} = ${fr(q("c"), q("vm"))}`, "–"],
    ["Unghiul-limită", `${sin(q("a0"))} = ${fr("1", q("nn"))}`, "°"],
    ["Puterea optică", `${q("Dop")} = ${fr("1", q("Fo"))}`, "dioptrie (m⁻¹)"],
    ["Formula lentilei subțiri", `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}`, "m⁻¹"],
    ["Mărirea liniară", `${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}`, "–"],
    ["Distanța focală a oglinzii", `${q("Fo")} = ${fr(q("Rc"), "2")}`, "m"],
    ["Mărirea lupei", `${q("bmr")} = ${fr(d0, q("Fo"))}`, "–"]
  ],
  obiective: [
    "Pot formula legile reflexiei și pot construi imaginea unui obiect în oglinda plană.",
    "Pot formula legile refracției și pot calcula unghiul de refracție, indicele de refracție și viteza luminii într-un mediu.",
    "Pot explica reflexia totală și pot calcula unghiul-limită.",
    "Pot construi imaginea dată de lentile și de oglinzi sferice folosind razele principale.",
    "Pot aplica formula lentilei subțiri și formula măririi liniare.",
    "Pot calcula puterea optică și pot recunoaște tipul lentilei după semnul ei.",
    "Pot explica funcționarea lupei, a aparatului fotografic, a aparatului de proiecție și a microscopului.",
    "Pot descrie alcătuirea ochiului, acomodarea și corectarea miopiei și a hipermetropiei.",
    "Pot explica dispersia luminii și formarea curcubeului."
  ],
  exemple: [
    { niv: "usor", text: "Unghiul de incidență al unei raze pe o oglindă plană este de 25°. Determină unghiul de reflexie și unghiul dintre raza incidentă și raza reflectată.",
      rez: { seDa: [`${q("alf")} = 25°`], si: ["unghiurile se exprimă în grade"], pasi: [`${q("bet")} = ${q("alf")} = 25°`, `unghiul dintre raze: ${q("alf")} + ${q("bet")} = 50°`], r: `${q("bet")} = 25°; 50°` } },
    { niv: "usor", text: "Distanța focală a unei lentile convergente este de 25&nbsp;cm. Determină puterea ei optică.",
      rez: { seDa: [`${q("Fo")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0,25&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0,25&nbsp;m")} = 4&nbsp;dioptrii`], r: `${q("Dop")} = 4&nbsp;dioptrii` } },
    { niv: "mediu", text: "O rază trece din aer în sticlă (n = 1,5) sub unghiul de incidență de 30°. Determină unghiul de refracție și viteza luminii în sticlă.",
      rez: { seDa: [`${q("alf")} = 30°`, `${q("nn")} = 1,5`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${sin(q("gr"))} = ${fr("0,5", "1,5")} ≈ 0,333, ${q("gr")} ≈ 19,5°`, `${q("vm")} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,5")} = ${s("2", 8, "m/s")}`], r: `${q("gr")} ≈ 19,5°; ${q("vm")} = ${s("2", 8, "m/s")}` } },
    { niv: "mediu", text: "Un obiect se află la 20&nbsp;cm de o lentilă convergentă cu distanța focală de 15&nbsp;cm. Determină distanța de la lentilă la imagine și mărirea liniară. Caracterizează imaginea.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 20&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "15")} − ${fr("1", "20")} = ${fr("1", "60")}&nbsp;cm⁻¹, ${q("fim")} = 60&nbsp;cm`, `${q("bmr")} = ${fr("60", "20")} = 3`], r: `${q("fim")} = 60&nbsp;cm; ${q("bmr")} = 3; imaginea este reală, răsturnată, mărită` } },
    { niv: "avansat", text: "Unghiul-limită de reflexie totală pentru o substanță transparentă este de 45°. Determină indicele ei de refracție și viteza luminii în ea. (sin 45° ≈ 0,707)",
      rez: { seDa: [`${q("a0")} = 45°`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${q("nn")} = ${fr("1", sin(q("a0")))} = ${fr("1", "0,707")} ≈ 1,41`, `${q("vm")} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,41")} ≈ ${s("2,12", 8, "m/s")}`], r: `${q("nn")} ≈ 1,41; ${q("vm")} ≈ ${s("2,12", 8, "m/s")}` } },
    { niv: "avansat", text: "O lentilă dă pe un ecran imaginea unui obiect, de 5 ori mai mare decât el. Distanța dintre obiect și ecran este de 1,8&nbsp;m. Determină distanța focală și puterea optică a lentilei.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 1,8&nbsp;m`, `${q("bmr")} = 5`], si: ["datele sunt în SI"], pasi: [`${q("fim")} = 5${q("dob")}, deci 6${q("dob")} = 1,8&nbsp;m, ${q("dob")} = 0,3&nbsp;m, ${q("fim")} = 1,5&nbsp;m`, `${q("Fo")} = ${fr("0,3 × 1,5", "1,8")}&nbsp;m = 0,25&nbsp;m`, `${q("Dop")} = ${fr("1", "0,25&nbsp;m")} = 4&nbsp;dioptrii`], r: `${q("Fo")} = 0,25&nbsp;m; ${q("Dop")} = 4&nbsp;dioptrii` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c1-evaluare"] = {
  tip: "evaluare", cap: "c1", titlu: "Evaluare sumativă · Capitolul I", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Unghiul de reflexie este egal cu unghiul de ___ .", c: ["incidență", "incidenta", "incidenţă"] },
        { text: "Lentila care este mai groasă la mijloc decât la margini se numește lentilă ___ .", c: ["convergentă", "convergenta", "convergentǎ"] },
        { text: "Descompunerea luminii albe în culori se numește ___ luminii.", c: ["dispersia", "dispersie"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei de măsură.",
      st: [`Puterea optică ${q("Dop")}`, `Distanța focală ${q("Fo")}`, `Indicele de refracție ${q("nn")}`, `Unghiul de incidență ${q("alf")}`], dr: ["m", "°", "dioptrie", "mărime adimensională"], c: [2, 0, 3, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Imaginea unui obiect în oglinda plană este virtuală.", c: true },
        { text: "Reflexia totală are loc la trecerea luminii din aer în apă.", c: false },
        { text: "Miopia se corectează cu lentile divergente.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "O rază trece din aer în sticlă (n = 1,6) sub unghiul de incidență de 53°. Determină unghiul de refracție și viteza luminii în sticlă. (sin 53° ≈ 0,8)",
      cer: [{ l: q("gr"), u: "°", v: 30, p: 2 }, { l: q("vm"), u: U(8, "m/s"), v: 1.875, p: 1, tol: 0.02 }],
      rez: { seDa: [`${q("alf")} = 53°`, `${q("nn")} = 1,6`, `${q("c")} = ${C}`], si: ["datele sunt în SI"], pasi: [`${sin(q("gr"))} = ${fr(sin(q("alf")), q("nn"))} = ${fr("0,8", "1,6")} = 0,5, ${q("gr")} = 30°`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1,6")} ≈ ${s("1,88", 8, "m/s")}`], r: `${q("gr")} = 30°; ${q("vm")} ≈ ${s("1,88", 8, "m/s")}` } },
    { id: "e5", pct: 4, tip: "prob", text: "Un obiect cu înălțimea de 2&nbsp;cm se află la 30&nbsp;cm de o lentilă convergentă cu distanța focală de 20&nbsp;cm. Determină distanța de la lentilă la imagine și înălțimea imaginii.",
      cer: [{ l: q("fim"), u: "cm", v: 60, p: 2 }, { l: q("Him"), u: "cm", v: 4, p: 2 }],
      rez: { seDa: [`${q("hob")} = 2&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`, `${q("Fo")} = 20&nbsp;cm`], si: [`${q("dob")} = 0,3&nbsp;m; ${q("Fo")} = 0,2&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0,2")} − ${fr("1", "0,3")} = 5 − 3,33 = 1,67&nbsp;m⁻¹, ${q("fim")} = 0,6&nbsp;m = 60&nbsp;cm`, `${q("bmr")} = ${fr("60", "30")} = 2; ${q("Him")} = 2 × 2&nbsp;cm = 4&nbsp;cm`], r: `${q("fim")} = 60&nbsp;cm; ${q("Him")} = 4&nbsp;cm` } },
    { id: "e6", pct: 4, tip: "prob", text: "Puterea optică a unei lupe este de 20 dioptrii. Determină distanța focală a lupei și mărirea pe care o dă.",
      cer: [{ l: q("Fo"), u: "cm", v: 5, p: 2 }, { l: q("bmr"), u: "", v: 5, p: 2 }],
      rez: { seDa: [`${q("Dop")} = 20&nbsp;dioptrii`, `${d0} = 25&nbsp;cm`], si: ["datele sunt în SI"], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "20")}&nbsp;m = 0,05&nbsp;m = 5&nbsp;cm`, `${q("bmr")} = ${fr(d0, q("Fo"))} = ${fr("25&nbsp;cm", "5&nbsp;cm")} = 5`], r: `${q("Fo")} = 5&nbsp;cm; ${q("bmr")} = 5` } },
    { id: "e7", pct: 4, tip: "prob", text: "Raza de curbură a unei oglinzi concave este de 40&nbsp;cm. Un obiect se află la 60&nbsp;cm de oglindă. Determină distanța de la oglindă la imagine și mărirea liniară.",
      cer: [{ l: q("fim"), u: "cm", v: 30, p: 2 }, { l: q("bmr"), u: "", v: 0.5, p: 2 }],
      rez: { seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 60&nbsp;cm`], si: ["rezultatul se poate da în cm"], pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 20&nbsp;cm`, `${fr("1", q("fim"))} = ${fr("1", "20")} − ${fr("1", "60")} = ${fr("2", "60")}&nbsp;cm⁻¹, ${q("fim")} = 30&nbsp;cm`, `${q("bmr")} = ${fr("30", "60")} = 0,5`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 0,5` } }
  ]
};
})();
