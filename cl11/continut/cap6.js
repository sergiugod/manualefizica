/* Capitolul VI. Curentul electric în diferite medii (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 6.1–6.5 sunt comune ambelor profiluri; subtemele marcate * în manual (supraconductibilitatea, purtătorii din semiconductoare,
   impuritățile, joncțiunea p–n, tubul cu fascicul electronic) au „real: true”. Temele 6.6–6.9 sunt de extindere (e). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const EL = s("1,6", -19, "C");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const O = "&nbsp;Ω";

/* ===================== 6.1 ===================== */
T["6-1"] = {
  intro: "Firul de wolfram al unui bec are la incandescență o rezistență de peste zece ori mai mare decât rece. Afli cine transportă sarcina prin metale, de ce rezistența lor crește la încălzire și cum funcționează un termometru cu rezistență. Profilul real cunoaște și metalele care la răcire pierd complet rezistența.",
  invata: [
    { t: "p", h: `<b>a. Conducția electrică a metalelor.</b> În metale purtătorii liberi de sarcină sunt <b>electronii liberi</b>: electronii de valență, legați slab de atomi, se desprind de aceștia și aparțin întregului cristal. Ionii pozitivi rămân în nodurile rețelei cristaline și oscilează în jurul lor.` },
    { t: "p", h: `În 1901 Eduard Riecke a lăsat un curent de circa 10&nbsp;A să treacă un an întreg prin trei cilindri de cupru, aluminiu și cupru, lipiți unul de altul. Masa lor nu s-a schimbat, iar metalele nu au pătruns unul în altul: <b>atomii nu transportă sarcina</b> prin metale. Paul Drude a presupus (1900) că electronii liberi formează un <span class="gl" data-d="Totalitatea electronilor liberi din metal, care se mișcă haotic, asemenea moleculelor unui gaz.">gaz electronic</span>: în lipsa câmpului se mișcă haotic, iar în câmp mișcării haotice i se adaugă o mișcare ordonată, adică <b>curentul electric</b>.` },
    { t: "fig", id: "foto-riecke", foto: "img/t61-riecke.webp", alt: "Trei cilindri metalici așezați unul peste altul: cupru, aluminiu, cupru, prinși între două cleme de alamă", cap: "Cilindrii lui Riecke: cupru, aluminiu, cupru (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 31.1, t: "Cilindrul de cupru", d: "După un an de trecere a curentului masa lui a rămas aceeași.", k: ["cu"] },
        { x: 55.1, y: 50.0, t: "Cilindrul de aluminiu", d: "În el nu s-au găsit atomi de cupru mai mulți decât pot trece prin simpla difuzie. Deci nu atomii transportă sarcina.", k: ["al"] },
        { x: 29.5, y: 39.7, t: "Sensul curentului", d: "Curentul de circa 10&nbsp;A a trecut mereu în același sens.", k: ["i"] },
        { x: 66.2, y: 39.7, t: "Electronii", d: "Se mișcă în sens opus curentului. Ei sunt la fel în toate metalele, de aceea trec dintr-un cilindru în altul fără să schimbe metalul.", k: ["e"] }
      ] },
    { t: "fig", id: "foto-tolman", foto: "img/t61-tolman.webp", alt: "Un aparat vechi cu o bobină pe un ax, două discuri cu perii și un galvanometru", cap: "Experimentul Tolman–Stewart (1916). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 33.1, t: "Rotirea rapidă", d: "Bobina, fixată pe un ax împreună cu două discuri metalice, este rotită foarte repede.", k: ["rot"] },
        { x: 50.0, y: 26.5, t: "Bobina", d: "Bobina are un număr mare de spire de sârmă. Capetele sârmei sunt sudate la cele două discuri.", k: ["bob"] },
        { x: 68.9, y: 25.1, t: "Discurile și lamelele", d: "De discuri se ating permanent două lamele unite prin fire cu galvanometrul, astfel încât circuitul rămâne închis în timpul rotirii.", k: ["disc"] },
        { x: 50.0, y: 58.2, t: "Oprirea bruscă", d: "La oprirea bruscă a bobinei purtătorii de sarcină își continuă mișcarea prin inerție. Apare un curent de scurtă durată.", k: ["in"] },
        { x: 54.7, y: 93.4, t: "Galvanometrul", d: "Sensul deviației arată semnul purtătorilor, iar mărimea ei permite calculul raportului dintre sarcina și masa lor. S-au obținut valorile electronului.", k: ["galv"] }
      ] },
    { t: "def", titlu: "Purtătorii de sarcină din metale", h: `<p>Prin <b>experimentul Tolman–Stewart</b> s-a demonstrat direct că purtătorii liberi de sarcină electrică din metale sunt <b>electronii</b>: semnul lor este negativ, iar raportul dintre sarcină și masă este cel al electronului.</p><p>Curentul prin metale <b>nu transportă substanță</b>.</p>` },
    { t: "p", h: `<b>b. Dependența rezistivității metalelor de temperatură.</b> Experiențele arată că variația relativă a rezistivității este proporțională cu creșterea temperaturii: ${fr(`${q("rho")} − ${q("rho0")}`, q("rho0"))} ~ ${q("tc")}. Coeficientul de proporționalitate ${q("alT")} se numește <b>coeficient de temperatură al rezistivității</b> și depinde de natura metalului.` },
    { t: "def", titlu: "Coeficientul de temperatură al rezistivității", h: `<p>Coeficientul de temperatură ${q("alT")} este mărimea fizică egală cu variația relativă a rezistivității la încălzirea cu un grad. Unitatea lui este K⁻¹.</p><p>Pentru majoritatea metalelor pure α ≈ 0,004&nbsp;K⁻¹. Valoarea este de sute de ori mai mare decât coeficientul dilatării termice (circa 10⁻⁵&nbsp;K⁻¹), deci rezistența crește la încălzire din cauza rezistivității, nu din cauza dilatării firului.</p>` },
    { t: "fbox", titlu: "rezistivității în funcție de temperatură", f: `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")})`, q: ["rho", "rho0", "alT", "tc"], forme: { alT: `${q("alT")} = ${fr(`${q("rho")} − ${q("rho0")}`, `${q("rho0")}${q("tc")}`)}`, rho0: `${q("rho0")} = ${fr(q("rho"), `1 + ${q("alT")}${q("tc")}`)}` }, nota: "Temperatura t se ia în grade Celsius, iar ρ₀ este rezistivitatea la 0 °C." },
    { t: "fig", id: "foto-rho-t", foto: "img/t41-fond.webp", alt: "Rezistivitatea metalului pur crește liniar cu temperatura, iar cea a constantanului aproape nu se schimbă", cap: "Rezistivitatea metalului pur și a constantanului în funcție de temperatură. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 33.1, t: "Dreapta ρ(t)", d: "Rezistivitatea metalului pur crește liniar cu temperatura.", k: ["graf"] },
        { x: 14.1, y: 56.9, t: "Rezistivitatea la 0 °C", d: "Dreapta taie axa rezistivității în punctul ρ₀.", k: ["rho0"] },
        { x: 54.7, y: 43.7, t: "Rezistivitatea la temperatura t", d: "Din grafic citim ρ la temperatura t. Formula dă același rezultat: ρ = ρ₀(1 + αt).", k: ["pt"] },
        { x: 75.1, y: 60.8, t: "Creșterea rezistivității", d: "Creșterea Δρ = ρ₀αt este proporțională cu temperatura. Panta dreptei este ρ₀α.", k: ["dr"] },
        { x: 52.1, y: 74.1, t: "Constantanul", d: "Aliajul de cupru și nichel are α ≈ 10⁻⁵ K⁻¹: rezistivitatea lui aproape nu se schimbă. Din el se fac rezistoarele etalon.", k: ["const"] }
      ] },
    { t: "fbox", titlu: "rezistenței conductorului în funcție de temperatură", f: `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")})`, q: ["Rr", "R0t", "alT", "tc"], forme: { R0t: `${q("R0t")} = ${fr(q("Rr"), `1 + ${q("alT")}${q("tc")}`)}`, tc: `${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)}` }, nota: "Formula se obține înmulțind relația pentru rezistivitate cu l/S, care practic nu se schimbă la încălzire." },
    { t: "sim", nume: "rezTemp" },
    { t: "stop", q: "Un fir metalic are rezistența de 10&nbsp;Ω la 0&nbsp;°C și α = 0,004&nbsp;K⁻¹. Ce rezistență are la 250&nbsp;°C?",
      opt: ["10&nbsp;Ω", "12,5&nbsp;Ω", "20&nbsp;Ω", "25&nbsp;Ω"], c: 2,
      ex: "R = R₀(1 + αt) = 10 × (1 + 0,004 × 250) = 10 × 2 = 20&nbsp;Ω.",
      indiciu: "Calculează mai întâi produsul αt." },
    { t: "fig", id: "foto-filament", foto: "img/t61-filament.webp", alt: "Filamentul spiralat, incandescent, al unui bec de sticlă", cap: "Filamentul de wolfram al unui bec (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.7, y: 28.4, t: "Filamentul", d: "Un fir foarte subțire de wolfram, răsucit în spirală. La circa 2400&nbsp;°C rezistența lui este de vreo 13 ori mai mare decât la 0&nbsp;°C.", k: ["f"] },
        { x: 40.2, y: 62.2, t: "Firele de susținere", d: "Sunt mai groase, au rezistența mică și rămân mult mai reci.", k: ["s"] },
        { x: 22.3, y: 43.7, t: "Balonul de sticlă", d: "Conține un gaz inert. În aer filamentul ar arde îndată.", k: ["g"] }
      ] },
    { t: "p", h: `Încălzirea are două urmări practice. Curentul încălzește conductorul, rezistența lui crește, iar intensitatea devine mai mică decât ar fi la rezistență constantă: la tensiuni mari graficul I(U) se abate de la dreaptă. Pe de altă parte, din rezistența unei sârme se poate afla temperatura: <b>termometrul cu rezistență</b> are o sârmuliță de platină, cupru sau nichel înfășurată pe o carcasă de cuarț sau ceramică. Termometrul cu platină măsoară de la −263&nbsp;°C la +1063&nbsp;°C, unde termometrele cu lichid nu pot fi folosite.` },
    { t: "fig", id: "foto-platina", foto: "img/t61-platina.webp", alt: "O sârmă subțire de platină înfășurată pe o tijă albă de ceramică, lângă tubul ei metalic", cap: "Elementul unui termometru cu rezistență (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 58.2, t: "Sârma de platină", d: "Rezistența ei crește cu 0,39&nbsp;Ω la fiecare grad, dacă la 0&nbsp;°C are 100&nbsp;Ω.", k: ["p"] },
        { x: 56.9, y: 68.8, t: "Tija de ceramică", d: "Este izolatoare și rezistă la temperaturi înalte.", k: ["c"] },
        { x: 19.0, y: 37.7, t: "Firele de legătură", d: "Duc la aparatul care măsoară rezistența și afișează direct temperatura.", k: ["l"] },
        { x: 52.1, y: 37.0, t: "Tubul de oțel", d: "Apără sârma de lovituri, de umezeală și de gazele din cuptor.", k: ["t"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: bobina încălzită", enunt: "O bobină din sârmă de cupru, cu rezistența de 20&nbsp;Ω la 0&nbsp;°C, este legată în serie cu un ampermetru de 0,02&nbsp;Ω la o sursă cu rezistența interioară neglijabilă. La 0&nbsp;°C ampermetrul arată 2&nbsp;A. Ce va arăta când bobina are 60&nbsp;°C? Pentru cupru α = 4,3·10⁻³&nbsp;K⁻¹.",
      seDa: [`${q("R0t")} = 20${O}`, `${q("RA")} = 0,02${O}`, `${sb("I", "0")} = 2&nbsp;A`, `${q("tc")} = 60&nbsp;°C`, `${q("alT")} = ${s("4,3", -3, "K⁻¹")}`], si: ["datele sunt în SI (o variație de 1 °C este de 1 K)"],
      pasi: [`Sursa este aceeași: ${q("emf")} = ${sb("I", "0")}(${q("R0t")} + ${q("RA")}) = ${q("I")}(${q("Rr")} + ${q("RA")})`, `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × (1 + 0,258) = 25,16${O}`, `${q("I")} = ${fr(`${q("R0t")} + ${q("RA")}`, `${q("Rr")} + ${q("RA")}`)}${sb("I", "0")} = ${fr("20,02", "25,18")} × 2&nbsp;A ≈ 1,59&nbsp;A`], r: `${q("I")} ≈ 1,59&nbsp;A` },
    { t: "p", real: true, h: `<b>c. Supraconductibilitatea.</b> În 1908, în laboratorul lui Heike Kamerlingh Onnes, a fost obținut heliul lichid, care fierbe la 4,21&nbsp;K. Astfel s-a putut studia rezistența metalelor la temperaturi foarte joase. În 1911 s-a constatat că rezistența mercurului scade lent la răcire, iar la 4,15&nbsp;K devine <b>brusc egală cu zero</b>.` },
    { t: "fig", real: true, id: "foto-supra-r", foto: "img/t41-fond.webp", alt: "Rezistența mercurului scade lent la răcire, iar la 4,15 K devine brusc zero", cap: "Rezistența mercurului în funcție de temperatură. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 80.4, y: 43.7, t: "Starea normală", d: "Deasupra temperaturii critice rezistența mercurului scade lent la răcire, ca la orice metal.", k: ["normal"] },
        { x: 53.6, y: 22.5, t: "Temperatura critică", d: "La TC = 4,15 K rezistența mercurului scade brusc la zero.", k: ["tc"] },
        { x: 22.3, y: 68.8, t: "Starea supraconductoare", d: "Sub temperatura critică rezistența este nulă: un curent pornit într-un inel supraconductor circulă timp îndelungat fără sursă.", k: ["supra"] }
      ] },
    { t: "def", real: true, titlu: "Supraconductibilitatea", h: `<p><b>Supraconductibilitatea</b> este proprietatea unor substanțe de a-și micșora brusc rezistența până la zero când sunt răcite sub o anumită temperatură, numită <b>temperatură critică</b> ${q("Tcr")}.</p><p>Sub ${q("Tcr")} substanța se află în <b>starea supraconductoare</b>, iar deasupra ei, în starea normală. Supraconductorul respinge câmpul magnetic: un magnet poate pluti deasupra lui.</p>` },
    { t: "fig", real: true, id: "foto-magnet", foto: "img/t61-magnet.webp", alt: "Un cub magnetic plutește deasupra unui disc negru aflat într-un vas cu azot lichid", cap: "Un magnet plutește deasupra unui supraconductor (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 28.4, t: "Magnetul", d: "Forța de respingere F echilibrează greutatea G, de aceea magnetul rămâne suspendat.", k: ["f"] },
        { x: 50.0, y: 62.2, t: "Discul supraconductor", d: "O ceramică specială. Sub temperatura critică în ea apar curenți fără rezistență, care resping câmpul magnetului.", k: ["d"] },
        { x: 77.4, y: 62.2, t: "Azotul lichid", d: "Fierbe la 77&nbsp;K (−196&nbsp;°C) și răcește discul. Se lucrează numai cu mănuși și ochelari de protecție.", k: ["n"] }
      ] },
    { t: "sim", real: true, nume: "supra" },
    { t: "ist", real: true, img: "img/savant-onnes.webp", sursa: "Portret ilustrativ", titlu: "Heike Kamerlingh Onnes (1853–1926)", h: "Fizician olandez. În laboratorul său din Leiden a obținut heliul lichid (1908) și a descoperit supraconductibilitatea mercurului (1911). A primit Premiul Nobel pentru fizică în 1913." },
    { t: "p", real: true, h: `Aproximativ jumătate dintre metalele pure devin supraconductoare; niobiul are cea mai înaltă temperatură critică dintre ele, 9,22&nbsp;K. Un câmp magnetic puternic distruge însă starea supraconductoare. Curentul dintr-un cablu supraconductor creează el însuși un câmp magnetic, de aceea intensitatea lui nu poate depăși o <b>valoare critică</b>. Cablurile realizate până acum suportă curenți de circa 7500&nbsp;A.` },
    { t: "p", real: true, h: `Aplicațiile sunt variate: transportul energiei fără pierderi, electromagneți foarte puternici și compacți, trenurile pe „pernă magnetică”, care pot atinge 500&nbsp;km/h. Ele cer însă heliu lichid, scump. În 1986 Johannes Bednorz și Karl Müller au obținut o ceramică supraconductoare la 35&nbsp;K, iar apoi s-au obținut materiale cu ${q("Tcr")} = 98&nbsp;K, care pot fi răcite cu azot lichid, mult mai ieftin.` },
    { t: "fig", real: true, id: "foto-tren61", foto: "img/t61-tren.webp", alt: "Un tren alb, fără roți, care cuprinde cu marginile o grindă de beton", cap: "Un tren pe pernă magnetică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 47.6, t: "Trenul", d: "Forțele magnetice îl țin la o distanță mică de cale. Nu există frecare cu șinele, rămâne doar rezistența aerului.", k: ["t"] },
        { x: 41.7, y: 74.1, t: "Grinda", d: "Ține loc de șine. În ea sunt bobine care trag trenul înainte.", k: ["g"] },
        { x: 74.4, y: 58.2, t: "Electromagneții", d: "Trenul din imagine îi are sub margini. Trenul japonez cu bobine supraconductoare merge într-un jgheab și a depășit 600&nbsp;km/h la probe, în 2015.", k: ["b"] }
      ] },
    { t: "ist", img: "img/savant-moscalenco.webp", sursa: "Fotografie", titlu: "Vsevolod Moscalenco (1928–2018)", h: "Fizician teoretician, academician al Academiei de Științe a Moldovei, originar din Bravicea, Călărași. La Moscova l-a avut conducător științific pe Nikolai Bogoliubov, unul dintre autorii teoriei supraconductibilității. De numele lui se leagă școala științifică a supraconductorilor cu mai multe benzi de energie. Sub conducerea lui a fost elaborat un model de supraconductor aplicabil atât la temperaturi joase, cât și la temperaturi înalte. Fratele său geamăn, Sveatoslav, a ales tot fizica." },
    { t: "ext", titlu: "Pentru curioși", h: "Experimentul în care un magnet plutește deasupra unui vas supraconductor este numit în manual „sicriul lui Mahomed”. Teoria supraconductibilității a fost elaborată în 1957 de John Bardeen, Leon Cooper și John Schrieffer și, independent, de Nikolai Bogoliubov. Ea arată că supraconductibilitatea este o manifestare la scară mare a legilor fizicii cuantice." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: rezistența și temperatura în jurul nostru</b> <table class="tab"><tr><th>Dispozitivul</th><th>Conductorul</th><th>Ce se întâmplă</th></tr><tr><td>Becul cu filament</td><td>fir de wolfram</td><td>la aprindere rezistența crește de peste zece ori</td></tr><tr><td>Sonda de temperatură a unui cuptor</td><td>fir de platină</td><td>temperatura se află din rezistența măsurată</td></tr><tr><td>Rezistorul etalon</td><td>sârmă de constantan</td><td>rezistența aproape nu se schimbă la încălzire</td></tr><tr><td>Tomograful RMN din spital</td><td>bobină supraconductoare în heliu lichid</td><td>curentul creează un câmp magnetic puternic fără să încălzească bobina</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce se ard becurile la aprindere", enunt: `Un bec cu filament de wolfram de 60&nbsp;W funcționează la 220&nbsp;V, iar filamentul are 2400&nbsp;°C. Ce curent trece prin bec când luminează și ce curent trece în prima clipă, dacă filamentul are 0&nbsp;°C? Se ia α = 0,005&nbsp;K⁻¹.`,
      seDa: [`<i>P</i> = 60&nbsp;W`, `<i>U</i> = 220&nbsp;V`, `${q("tc")} = 2400&nbsp;°C`, `${q("alT")} = 0,005&nbsp;K⁻¹`], si: [`datele sunt în SI (o variație de 1&nbsp;°C este de 1&nbsp;K)`],
      pasi: [`<i>I</i> = ${fr(`<i>P</i>`, `<i>U</i>`)} = ${fr(`60`, `220`)}&nbsp;A ≈ 0,27&nbsp;A`, `${q("Rr")} = ${fr(`<i>U</i>`, `<i>I</i>`)} = ${fr(`<i>U</i><sup>2</sup>`, `<i>P</i>`)} = ${fr(`220<sup>2</sup>`, `60`)}&nbsp;Ω ≈ 807&nbsp;Ω`, `${q("R0t")} = ${fr(`${q("Rr")}`, `1 + ${q("alT")}${q("tc")}`)} = ${fr(`807`, `13`)}&nbsp;Ω ≈ 62&nbsp;Ω`, `<i>I</i><sub>0</sub> = ${fr(`<i>U</i>`, `${q("R0t")}`)} = ${fr(`220`, `62`)}&nbsp;A ≈ 3,5&nbsp;A`, `La aprindere curentul este de 13 ori mai mare. De aceea filamentul subțiat se rupe cel mai des chiar atunci.`], r: `<i>I</i> ≈ 0,27&nbsp;A; <i>I</i><sub>0</sub> ≈ 3,5&nbsp;A` },
    { t: "exemplu", titlu: "Problemă rezolvată: ce temperatură are cuptorul", enunt: `Sonda de platină a unui cuptor are 100&nbsp;Ω la 0&nbsp;°C. În cuptor rezistența ei este de 217&nbsp;Ω. Ce temperatură este acolo? Cu cât crește rezistența la fiecare grad? Dependența se consideră liniară, α = 3,9·10⁻³&nbsp;K⁻¹.`,
      seDa: [`${q("R0t")} = 100&nbsp;Ω`, `${q("Rr")} = 217&nbsp;Ω`, `${q("alT")} = 3,9·10⁻³&nbsp;K⁻¹`], si: [`datele sunt în SI`],
      pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("R0t")}${q("alT")}`)} = ${fr(`217 − 100`, `100 × 3,9·10⁻³`)}&nbsp;°C = ${fr(`117`, `0,39`)}&nbsp;°C = 300&nbsp;°C`, `La fiecare grad rezistența crește cu ${q("R0t")}${q("alT")} = 0,39&nbsp;Ω, o valoare ușor de măsurat.`], r: `${q("tc")} = 300&nbsp;°C; 0,39&nbsp;Ω la fiecare grad` },
    { t: "exemplu", titlu: "Problemă rezolvată: linia electrică iarna și vara", enunt: `Un cablu de aluminiu al unei linii electrice are rezistența de 10&nbsp;Ω la 0&nbsp;°C. Prin el trece un curent de 100&nbsp;A. Ce putere se pierde iarna, la −20&nbsp;°C, și vara, când soarele și curentul îl încălzesc la 50&nbsp;°C? Se ia α = 0,004&nbsp;K⁻¹.`,
      seDa: [`${q("R0t")} = 10&nbsp;Ω`, `<i>I</i> = 100&nbsp;A`, `<i>t</i><sub>1</sub> = −20&nbsp;°C; <i>t</i><sub>2</sub> = 50&nbsp;°C`, `${q("alT")} = 0,004&nbsp;K⁻¹`], si: [`datele sunt în SI`],
      pasi: [`<i>R</i><sub>1</sub> = 10 × (1 − 0,004 × 20)&nbsp;Ω = 9,2&nbsp;Ω`, `<i>R</i><sub>2</sub> = 10 × (1 + 0,004 × 50)&nbsp;Ω = 12&nbsp;Ω`, `<i>P</i><sub>1</sub> = <i>I</i><sup>2</sup><i>R</i><sub>1</sub> = 100<sup>2</sup> × 9,2&nbsp;W = 92&nbsp;000&nbsp;W`, `<i>P</i><sub>2</sub> = <i>I</i><sup>2</sup><i>R</i><sub>2</sub> = 100<sup>2</sup> × 12&nbsp;W = 120&nbsp;000&nbsp;W`, `Vara pierderile sunt cu circa 30&nbsp;% mai mari. Într-un cablu supraconductor ele ar fi zero.`], r: `<i>P</i><sub>1</sub> = 92&nbsp;kW; <i>P</i><sub>2</sub> = 120&nbsp;kW` },
    { t: "ret", titlu: "Reține", h: `<p>În metale purtătorii liberi sunt electronii (experimentul Tolman–Stewart); curentul nu transportă substanță.</p><p>${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}) și ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}); pentru metale α ≈ 0,004&nbsp;K⁻¹. Profilul real: sub temperatura critică rezistența supraconductorului este zero.</p>` },
    { t: "marimi", lista: ["rho", "rho0", "alT", "tc", "Rr", "R0t", "Tcr"] },
    { t: "concepte", lista: ["electronii liberi", "gaz electronic", "experimentul Tolman–Stewart", "coeficient de temperatură al rezistivității", "termometrul cu rezistență", "constantanul", "supraconductibilitatea", "temperatură critică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care sunt purtătorii liberi de sarcină electrică în metale?", opt: ["Ionii pozitivi", "Ionii negativi", "Electronii liberi", "Electronii și golurile"], c: 2, ex: "Electronii de valență se desprind de atomi și se pot mișca liber prin tot cristalul." },
    { id: "q2", tip: "af", text: "Trecerea curentului prin metale este însoțită de transportul substanței.", c: false, ex: "Fals. Experimentul lui Riecke a arătat că masa conductoarelor nu se schimbă: atomii nu participă la transportul sarcinii." },
    { id: "q3", tip: "unic", text: "Ce a demonstrat experimentul Tolman–Stewart?", opt: ["Că metalele se dilată la încălzire", "Că purtătorii de sarcină din metale sunt electronii", "Că rezistența crește cu temperatura", "Că atomii transportă sarcina"], c: 1, ex: "Semnul purtătorilor și raportul dintre sarcina și masa lor au fost cele ale electronului." },
    { id: "q4", tip: "unic", text: "Cum se schimbă rezistivitatea unui metal pur la încălzire?", opt: ["Scade", "Crește liniar", "Nu se schimbă", "Crește, apoi scade"], c: 1, ex: "ρ = ρ₀(1 + αt): rezistivitatea crește liniar cu temperatura." },
    { id: "q5", tip: "comp", text: "Un fir are R₀ = 50&nbsp;Ω și α = 0,004&nbsp;K⁻¹. La 100&nbsp;°C rezistența lui este R = ___ Ω.", num: true, c: [70], ex: "R = 50 × (1 + 0,4) = 70 Ω." },
    { id: "q6", tip: "unic", text: "De ce se folosește constantanul la rezistoarele etalon?", opt: ["Are rezistivitate foarte mică", "Rezistivitatea lui aproape nu depinde de temperatură", "Este supraconductor", "Este foarte ieftin"], c: 1, ex: "Pentru constantan α ≈ 10⁻⁵ K⁻¹, de sute de ori mai mic decât la metalele pure." },
    { id: "q7", tip: "mult", text: "Ce afirmații despre termometrul cu rezistență sunt adevărate?", opt: ["Temperatura se află din rezistența unei sârmulițe metalice", "Poate măsura temperaturi foarte joase și foarte înalte", "Folosește dilatarea unui lichid", "Poate fi foarte precis"], c: [0, 1, 3], ex: "Termometrul cu rezistență nu folosește lichide și poate fi foarte precis, până la 0,001 K." },
    { id: "q8", tip: "unic", real: true, text: "Ce se întâmplă cu rezistența mercurului la 4,15&nbsp;K?", opt: ["Se dublează", "Devine brusc zero", "Scade lent", "Devine infinită"], c: 1, ex: "4,15 K este temperatura critică a mercurului; sub ea mercurul este supraconductor." },
    { id: "q9", tip: "af", real: true, text: "Prin cablul supraconductor poate trece un curent oricât de mare fără ca el să treacă în starea normală.", c: false, ex: "Fals. Curentul creează un câmp magnetic, iar câmpul puternic distruge starea supraconductoare; există o intensitate critică." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "La temperatura de 500&nbsp;°C un conductor de cupru are rezistența de 94,5&nbsp;Ω. Ce rezistență are la 0&nbsp;°C? Pentru cupru α = 0,0043&nbsp;K⁻¹.",
      cer: [{ l: q("R0t"), u: "Ω", v: 30 }], indiciu: "Din R = R₀(1 + αt) exprimă R₀.",
      rez: { seDa: [`${q("Rr")} = 94,5${O}`, `${q("tc")} = 500&nbsp;°C`, `${q("alT")} = 0,0043&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("R0t")} = ${fr(q("Rr"), `1 + ${q("alT")}${q("tc")}`)} = ${fr("94,5", "1 + 0,0043 × 500")}${O} = ${fr("94,5", "3,15")}${O} = 30${O}`], r: `${q("R0t")} = 30${O}` } },
    { id: "p2", nivel: 1, text: "O spirală de oțel are rezistența de 20&nbsp;Ω la 0&nbsp;°C. Ce rezistență are la 150&nbsp;°C? Pentru oțel α = 0,006&nbsp;K⁻¹.",
      cer: [{ l: q("Rr"), u: "Ω", v: 38 }], indiciu: "Aplică direct R = R₀(1 + αt).",
      rez: { seDa: [`${q("R0t")} = 20${O}`, `${q("tc")} = 150&nbsp;°C`, `${q("alT")} = 0,006&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × (1 + 0,006 × 150)${O} = 20 × 1,9${O} = 38${O}`], r: `${q("Rr")} = 38${O}` } },
    { id: "p3", nivel: 2, text: `Rezistivitatea aluminiului la 20&nbsp;°C este ${s("2,8", -8, "Ω·m")}. Determină rezistivitatea lui la 0&nbsp;°C și la 220&nbsp;°C. Pentru aluminiu α = ${s("3,9", -3, "K⁻¹")}.`,
      cer: [{ l: q("rho0"), u: U(-8, "Ω·m"), v: 2.597 }, { l: sb("ρ", "220"), u: U(-8, "Ω·m"), v: 4.826 }], indiciu: "Află mai întâi ρ₀ din valoarea la 20 °C, apoi calculează ρ la 220 °C.",
      rez: { seDa: [`${sb("ρ", "20")} = ${s("2,8", -8, "Ω·m")}`, `${q("alT")} = ${s("3,9", -3, "K⁻¹")}`], si: ["datele sunt în SI"], pasi: [`${q("rho0")} = ${fr(sb("ρ", "20"), `1 + ${q("alT")} · 20`)} = ${fr(`2,8${p10(-8)}`, "1,078")}&nbsp;Ω·m ≈ ${s("2,6", -8, "Ω·m")}`, `${sb("ρ", "220")} = ${q("rho0")}(1 + ${q("alT")} · 220) = 2,597${p10(-8)} × 1,858&nbsp;Ω·m ≈ ${s("4,83", -8, "Ω·m")}`], r: `${q("rho0")} ≈ ${s("2,6", -8, "Ω·m")}; ${sb("ρ", "220")} ≈ ${s("4,8", -8, "Ω·m")}` } },
    { id: "p4", nivel: 2, text: "Filamentul de wolfram al unui bec are rezistența de 2,5&nbsp;Ω la 20&nbsp;°C, iar când becul luminează, de 30&nbsp;Ω. Ce temperatură are filamentul aprins? Pentru wolfram α = 4,8·10⁻³&nbsp;K⁻¹.",
      cer: [{ l: q("tc"), u: "°C", v: 2532 }], indiciu: "Scrie R₂₀ = R₀(1 + α·20) și R = R₀(1 + αt), apoi împarte relațiile.",
      rez: { seDa: [`${sb("R", "20")} = 2,5${O}`, `${q("Rr")} = 30${O}`, `${q("alT")} = ${s("4,8", -3, "K⁻¹")}`], si: ["datele sunt în SI"], pasi: [`${fr(q("Rr"), sb("R", "20"))} = ${fr(`1 + ${q("alT")}${q("tc")}`, `1 + ${q("alT")} · 20`)} ⇒ 12 = ${fr(`1 + 0,0048${q("tc")}`, "1,096")}`, `1 + 0,0048${q("tc")} = 13,152 ⇒ ${q("tc")} = ${fr("12,152", "0,0048")}&nbsp;°C ≈ 2530&nbsp;°C`], r: `${q("tc")} ≈ 2530&nbsp;°C` } },
    { id: "p5", nivel: 2, text: "O bobină de cupru cu rezistența de 40&nbsp;Ω la 0&nbsp;°C este conectată la o sursă de 12&nbsp;V cu rezistența interioară neglijabilă. Ce intensitate are curentul prin bobină la 80&nbsp;°C? Pentru cupru α = 4,3·10⁻³&nbsp;K⁻¹.",
      cer: [{ l: q("I"), u: "A", v: 0.2232 }], indiciu: "Calculează rezistența la 80 °C, apoi aplică legea lui Ohm.",
      rez: { seDa: [`${q("R0t")} = 40${O}`, `${q("U")} = 12&nbsp;V`, `${q("tc")} = 80&nbsp;°C`, `${q("alT")} = ${s("4,3", -3, "K⁻¹")}`], si: ["datele sunt în SI"], pasi: [`${q("Rr")} = 40 × (1 + 0,0043 × 80)${O} = 40 × 1,344${O} = 53,76${O}`, `${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("12", "53,76")}&nbsp;A ≈ 0,223&nbsp;A`], r: `${q("I")} ≈ 0,22&nbsp;A (la 0 °C ar fi 0,3 A)` } },
    { id: "p6", nivel: 3, text: "Un bec cu filament de wolfram, prevăzut pentru 220&nbsp;V, consumă 60&nbsp;W. Diametrul filamentului este de 0,01&nbsp;mm, iar temperatura lui în funcționare este de 2000&nbsp;°C. Determină lungimea filamentului. Rezistivitatea wolframului la 0&nbsp;°C este 5·10⁻⁸&nbsp;Ω·m, iar α = 0,005&nbsp;K⁻¹.",
      cer: [{ l: q("lf"), u: "cm", v: 11.52 }], indiciu: "R = U²/P; ρ = ρ₀(1 + αt); S = πd²/4; l = RS/ρ.",
      rez: { seDa: [`${q("U")} = 220&nbsp;V`, `${q("P")} = 60&nbsp;W`, `${q("df")} = 0,01&nbsp;mm`, `${q("tc")} = 2000&nbsp;°C`, `${q("rho0")} = ${s("5", -8, "Ω·m")}`, `${q("alT")} = 0,005&nbsp;K⁻¹`], si: [`${q("df")} = ${s("1", -5, "m")}`], pasi: [`${q("Rr")} = ${fr(`${q("U")}<sup>2</sup>`, q("P"))} = ${fr("48&nbsp;400", "60")}${O} ≈ 806,7${O}`, `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}) = 5${p10(-8)} × 11&nbsp;Ω·m = ${s("5,5", -7, "Ω·m")}`, `${q("Sf")} = ${fr(`π${q("df")}<sup>2</sup>`, "4")} = ${fr(`3,14 × 10<sup>−10</sup>`, "4")}&nbsp;m² ≈ ${s("7,85", -11, "m²")}`, `${q("lf")} = ${fr(`${q("Rr")}${q("Sf")}`, q("rho"))} = ${fr(`806,7 × 7,85${p10(-11)}`, `5,5${p10(-7)}`)}&nbsp;m ≈ 0,115&nbsp;m`], r: `${q("lf")} ≈ 11,5&nbsp;cm` } }
  ]
};

/* ===================== 6.2 ===================== */
T["6-2"] = {
  intro: "Termometrul electronic, senzorul de lumină care aprinde felinarele seara, încărcătorul telefonului: în toate acestea lucrează semiconductoarele. Afli ce le deosebește de metale și de izolatoare și cum funcționează termistorul și fotorezistorul. Profilul real află și cine transportă sarcina în ele și de ce dioda lasă curentul să treacă doar într-un sens.",
  invata: [
    { t: "p", h: `<b>a. Proprietățile electrice ale semiconductoarelor.</b> La conductoare rezistivitatea este mai mică de 10⁻⁶&nbsp;Ω·m, la izolatoare este mai mare de 10⁸&nbsp;Ω·m. Între aceste limite se află <b>semiconductoarele</b>, cu rezistivitatea cuprinsă aproximativ între 10⁻³ și 10⁷&nbsp;Ω·m. Din ele fac parte siliciul (Si), germaniul (Ge), seleniul (Se) și compuși ca arseniura de galiu (GaAs), fosfura de indiu (InP), unii oxizi.` },
    { t: "def", titlu: "Semiconductoarele", h: `<p><b>Semiconductoarele</b> sunt substanțe a căror rezistivitate are valori intermediare între cele ale conductoarelor și ale izolatoarelor și depinde puternic de condițiile exterioare.</p><p>Rezistivitatea semiconductoarelor <b>scade la încălzire</b> și <b>scade la iluminare</b>.</p>` },
    { t: "fig", id: "foto-placheta", foto: "img/t62-placheta.webp", alt: "O plachetă rotundă de siliciu cu pătrățele colorate, ținută cu mănușă", cap: "O plachetă de siliciu cu sute de cipuri (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 50.3, t: "Placheta de siliciu", d: "Se taie dintr-un singur cristal foarte pur. Siliciul se obține din nisip.", k: ["a"] },
        { x: 37.2, y: 33.1, t: "Cipul", d: "Fiecare pătrățel devine un cip. În el pot fi miliarde de elemente semiconductoare. Culorile apar pentru că desenul foarte fin descompune lumina.", k: ["c"] },
        { x: 81.1, y: 56.9, t: "Mănușa", d: "Un fir de praf sau o urmă de deget poate strica un cip, de aceea se lucrează în camere foarte curate.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-rho-semi", foto: "img/t41-fond.webp", alt: "Rezistivitatea semiconductorului scade la încălzire, iar a metalului crește", cap: "Rezistivitatea semiconductorului (1) și a metalului (2) în funcție de temperatură. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 52.9, t: "Semiconductorul", d: "La încălzire rezistivitatea semiconductorului scade, de multe ori de zeci de ori: crește mult intensitatea curentului.", k: ["semi"] },
        { x: 52.1, y: 49.2, t: "Metalul", d: "Rezistivitatea metalului crește liniar și lent la încălzire.", k: ["metal"] }
      ] },
    { t: "p", h: `Dependența puternică de temperatură și de iluminare este folosită la dispozitive de măsurare și de comandă automată. <b>Termistorul</b> (termorezistorul) este dispozitivul semiconductor a cărui rezistență depinde de temperatură. <b>Fotorezistorul</b> este dispozitivul semiconductor a cărui rezistență depinde de iluminare.` },
    { t: "fig", id: "foto-senzori62", foto: "img/t41-fond.webp", alt: "Un termistor în formă de disc și un fotorezistor cu o pistă în zigzag", cap: "Termistorul și fotorezistorul (imagini ilustrative). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 39.7, t: "Termistorul", d: "Un disc mic dintr-un amestec de oxizi. La încălzire rezistența lui scade mult.", k: ["t"] },
        { x: 79.6, y: 31.7, t: "Fotorezistorul", d: "Pista în zigzag este din material semiconductor. La lumină rezistența scade de zeci de ori.", k: ["f"] }
      ] },
    { t: "sim", nume: "semicond" },
    { t: "p", h: `Iată cum menține termistorul temperatura într-un incubator. Termistorul este legat în serie cu un electromagnet. Când temperatura se apropie de limita de sus, rezistența termistorului scade, curentul prin electromagnet crește, iar acesta atrage o lamă elastică și întrerupe circuitul încălzitorului. La răcire rezistența crește, curentul scade, lama revine și încălzitorul pornește din nou. O schemă la fel, cu un fotorezistor în locul termistorului, aprinde seara și stinge dimineața iluminatul stradal.` },
    { t: "fig", id: "foto-incubator", foto: "img/t62-incubator.webp", alt: "Un incubator transparent cu ouă și doi pui", cap: "Un incubator pentru ouă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.7, y: 66.1, t: "Temperatura", d: "Pentru ouăle de găină trebuie circa 37,5&nbsp;°C, zi și noapte. Termistorul o urmărește fără oprire.", k: ["d"] },
        { x: 52.5, y: 28.0, t: "Încălzitorul", d: "Pornește când aerul se răcește și se oprește când termistorul arată că este destul de cald.", k: ["b"] },
        { x: 46.1, y: 48.9, t: "Puii", d: "Ies din ouă după circa 21 de zile. O abatere de câteva grade i-ar putea pierde.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-felinar", foto: "img/t62-felinar.webp", alt: "O stradă la asfințit cu felinare aprinse", cap: "Felinarele se aprind singure seara (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 36.2, y: 13.2, t: "Senzorul de lumină", d: "Se află sus, unde ajunge lumina cerului, nu cea a felinarului. În el lucrează un fotorezistor sau o fotodiodă.", k: ["s"] },
        { x: 47.6, y: 25.9, t: "Lampa cu LED-uri", d: "Și ea este făcută din semiconductoare. Consumă mult mai puțin decât un bec cu filament.", k: ["l"] },
        { x: 80.4, y: 52.9, t: "Strada", d: "Fiecare felinar cu senzor se aprinde singur, când se întunecă la locul lui.", k: ["r"] }
      ] },
    { t: "stop", q: "Un termistor este legat la o baterie printr-un ampermetru. Ce arată ampermetrul când termistorul este încălzit?",
      opt: ["Un curent mai mic", "Un curent mai mare", "Același curent", "Zero"], c: 1,
      ex: "Rezistența termistorului scade la încălzire, deci intensitatea curentului crește.",
      indiciu: "Gândește-te ce se întâmplă cu rezistivitatea semiconductorului la încălzire." },
    { t: "p", real: true, h: `<b>b. Purtătorii liberi de sarcină. Conducția intrinsecă.</b> În cristalul de siliciu fiecare atom este legat de patru atomi vecini prin <b>legături covalente</b>; fiecărei legături îi revin doi electroni. La temperaturi joase toți electronii sunt prinși în legături, iar cristalul este practic izolator. La încălzire unii electroni părăsesc legăturile și devin liberi: sunt <b>electronii de conducție</b> (notați n). În locul electronului plecat rămâne o legătură incompletă, cu sarcină pozitivă, numită <b>gol</b> (notat p).` },
    { t: "fig", real: true, id: "foto-cristal", foto: "img/t41-fond.webp", alt: "Cristalul de siliciu: un electron a părăsit legătura covalentă, iar în locul lui a rămas un gol", cap: "Formarea perechii electron–gol în cristalul de siliciu (imagine plană). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 20.1, y: 11.9, t: "Legătura covalentă", d: "Doi atomi vecini sunt legați de doi electroni, câte unul de la fiecare atom.", k: ["leg"] },
        { x: 29.0, y: 9.5, t: "Atomii de siliciu", d: "Siliciul este tetravalent: fiecare atom are patru vecini și patru legături.", k: ["at"] },
        { x: 50.6, y: 26.5, t: "Electronul de conducție", d: "La încălzire sau la iluminare electronul primește energie, părăsește legătura și devine liber. În câmp se mișcă opus vectorului E.", k: ["el"] },
        { x: 59.5, y: 39.7, t: "Golul", d: "Legătura părăsită are sarcină pozitivă. Un electron vecin poate trece în ea, iar golul se mută în sens opus, adică în sensul câmpului.", k: ["gol"] },
        { x: 85.6, y: 86.0, t: "Câmpul electric", d: "În câmp golurile se mișcă în sensul lui E, iar electronii de conducție în sens opus.", k: ["e"] }
      ] },
    { t: "def", real: true, titlu: "Conducția intrinsecă", h: `<p>În semiconductoare există două feluri de purtători liberi: <b>electronii de conducție</b> și <b>golurile</b>. În cristalul pur ei sunt în număr egal.</p><p>Conducția semiconductorului pur se numește <b>conducție intrinsecă</b> (proprie). La încălzire și la iluminare se formează mai multe perechi electron–gol, de aceea rezistivitatea scade. Când lumina eliberează electroni care rămân în cristal, are loc <b>efectul fotoelectric intern</b>.</p>` },
    { t: "p", real: true, h: `<b>c. Semiconductoare cu impurități. Conducția extrinsecă.</b> Proprietățile semiconductorului se schimbă puternic dacă în unele noduri ale rețelei atomii de siliciu sunt înlocuiți cu atomi de altă valență, numiți <b>impurități</b>.` },
    { t: "fig", real: true, id: "foto-dopaj", foto: "img/t41-fond.webp", alt: "În stânga, un atom de fosfor cedează un electron; în dreapta, lângă un atom de indiu apare un gol", cap: "Semiconductor de tip n (stânga) și de tip p (dreapta). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.6, y: 89.9, t: "Tipul n", d: "Siliciul conține atomi pentavalenți, de exemplu fosfor (P), arseniu sau stibiu.", k: ["pn"] },
        { x: 21.0, y: 37.0, t: "Atomul donor", d: "Fosforul folosește patru electroni pentru legături. Al cincilea electron este legat slab și devine liber. Atomul rămâne ion pozitiv fix.", k: ["donor"] },
        { x: 63.2, y: 89.9, t: "Tipul p", d: "Siliciul conține atomi trivalenți, de exemplu indiu (In), galiu sau bor.", k: ["pp"] },
        { x: 71.9, y: 37.0, t: "Atomul acceptor", d: "Indiului îi lipsește un electron pentru a patra legătură. Îl ia de la o legătură vecină și acolo apare un gol. Atomul devine ion negativ fix.", k: ["acc"] }
      ] },
    { t: "def", real: true, titlu: "Semiconductoarele de tip n și de tip p", h: `<p>Atomii pentavalenți se numesc <b>donori</b>. Semiconductorul cu donori este <b>de tip n</b>: electronii de conducție sunt <b>purtători majoritari</b>, iar golurile, <b>purtători minoritari</b>.</p><p>Atomii trivalenți se numesc <b>acceptori</b>. Semiconductorul cu acceptori este <b>de tip p</b>: golurile sunt purtători majoritari, iar electronii, minoritari.</p><p>Conducția datorată impurităților se numește <b>conducție extrinsecă</b>. Diferența dintre concentrațiile purtătorilor majoritari și minoritari este egală cu concentrația atomilor de impuritate.</p>` },
    { t: "p", real: true, h: `<b>d. Joncțiunea p–n. Dioda semiconductoare.</b> Dacă o regiune de tip p vine în contact cu una de tip n, electronii din partea n difuzează în partea p și ocupă golurile: perechea electron–gol dispare, iar legătura se reface. Acest proces se numește <b>recombinare</b>. Partea p se încarcă negativ, partea n pozitiv, iar câmpul apărut la contact oprește difuzia. Lângă contact rămâne un strat sărac în purtători, numit <b>strat de baraj</b>. Regiunea de tranziție dintre cele două părți se numește <b>joncțiune p–n</b>.` },
    { t: "fig", real: true, id: "foto-jonctiune", foto: "img/t41-fond.webp", alt: "Joncțiunea p–n în sens direct și în sens invers, caracteristica și simbolul diodei", cap: "Joncțiunea p–n: a) în sens direct; b) în sens invers. În dreapta, caracteristica curent–tensiune și simbolul diodei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 4.2, y: 7.9, t: "Sensul direct", d: "Partea p este legată la polul pozitiv. Purtătorii majoritari se apropie de contact, stratul de baraj se îngustează și curentul trece.", k: ["dir"] },
        { x: 4.2, y: 55.6, t: "Sensul invers", d: "Partea p este legată la polul negativ. Purtătorii majoritari sunt atrași de la contact, stratul de baraj se lărgește și curentul aproape lipsește.", k: ["inv"] },
        { x: 29.0, y: 57.4, t: "Stratul de baraj", d: "Regiunea din jurul contactului, săracă în purtători de sarcină; lățimea ei depinde de tensiunea aplicată.", k: ["baraj"] },
        { x: 84.1, y: 33.1, t: "Caracteristica diodei", d: "La tensiuni directe curentul crește repede; la tensiuni inverse este aproape zero. Legea lui Ohm nu se respectă.", k: ["graf"] },
        { x: 67.0, y: 81.0, t: "Simbolul diodei", d: "Săgeata arată sensul în care curentul trece prin diodă.", k: ["simb"] }
      ] },
    { t: "def", real: true, titlu: "Dioda semiconductoare", h: `<p>Joncțiunea p–n lasă curentul să treacă <b>doar într-un sens</b>: are proprietăți redresoare și se numește <b>diodă semiconductoare</b>.</p><p>Patru diode legate în punte transformă curentul alternativ în curent de un singur sens prin consumator (redresor).</p>` },
    { t: "fig", real: true, id: "foto-dioda62", foto: "img/t62-dioda.webp", alt: "O diodă neagră cilindrică cu un inel argintiu, iar sub ea simbolul diodei", cap: "O diodă redresoare și simbolul ei (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 39.7, t: "Inelul", d: "Arată capătul legat la partea n. Se numește catod.", k: ["c"] },
        { x: 47.6, y: 50.3, t: "Corpul", d: "În interior este o plăcuță mică de siliciu cu o joncțiune p–n.", k: ["b"] },
        { x: 50.0, y: 66.1, t: "Simbolul", d: "Linia din vârful triunghiului corespunde inelului de pe corp.", k: ["s"] },
        { x: 31.2, y: 27.2, t: "Sensul curentului", d: "Curentul trece numai dinspre partea p spre partea n.", k: ["i"] }
      ] },
    { t: "fig", real: true, id: "foto-punte", foto: "img/t41-fond.webp", alt: "O schemă cu patru diode așezate în romb, o sursă de curent alternativ și un consumator; în dreapta, două grafice", cap: "Redresorul în punte: patru diode. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.2, y: 58.2, t: "Sursa", d: "Tensiunea ei își schimbă mereu semnul.", k: ["ac"] },
        { x: 49.1, y: 30.4, t: "Diodele", d: "În fiecare clipă conduc două diode opuse. Când semnul tensiunii se schimbă, conduc celelalte două.", k: ["d"] },
        { x: 38.7, y: 39.7, t: "Consumatorul", d: "Curentul trece prin el mereu în același sens, de la + la −.", k: ["r"] },
        { x: 83.3, y: 11.9, t: "Tensiunea la intrare", d: "Este alternativă: când pozitivă, când negativă.", k: ["g1"] },
        { x: 83.3, y: 58.2, t: "Curentul prin consumator", d: "Are un singur sens, dar pulsează. În încărcătoare un condensator îl netezește.", k: ["g2"] }
      ] },
    { t: "sim", real: true, nume: "dioda" },
    { t: "ext", titlu: "Pentru curioși", h: "Dioda se obține dintr-o plăcuță de siliciu sau germaniu de tip n, pe o față a căreia se sudează indiu. Atomii de indiu pătrund prin difuzie în placă și transformă o regiune în semiconductor de tip p. Joncțiunea astfel obținută se închide într-o carcasă de metal sau de plastic." },
    { t: "fig", id: "foto-incarcator", foto: "img/t62-incarcator.webp", alt: "O placă electronică mică dintr-un încărcător, cu diode, condensatoare, un transformator galben și o mufă USB", cap: "Încărcătorul unui telefon, desfăcut (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 58.2, t: "Diodele", d: "Transformă curentul alternativ din priză în curent de un singur sens.", k: ["d"] },
        { x: 52.1, y: 45.0, t: "Condensatorul", d: "Netezește curentul care pulsează după diode.", k: ["c"] },
        { x: 59.5, y: 52.9, t: "Transformatorul", d: "Micșorează tensiunea și separă telefonul de rețea.", k: ["t"] },
        { x: 71.4, y: 68.8, t: "Mufa USB", d: "Aici sunt 5&nbsp;V. Nu desface încărcătoare: condensatorul poate rămâne încărcat la sute de volți!", k: ["u"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: semiconductoarele de lângă noi</b> <table class="tab"><tr><th>Dispozitivul</th><th>Unde îl găsim</th><th>Ce face</th></tr><tr><td>Termistorul</td><td>termometrul electronic, bateria telefonului</td><td>simte temperatura; telefonul oprește încărcarea dacă bateria se încinge</td></tr><tr><td>Fotorezistorul</td><td>lămpile de grădină, felinarele</td><td>aprinde lumina seara</td></tr><tr><td>Dioda</td><td>încărcătorul telefonului</td><td>lasă curentul să treacă doar într-un sens</td></tr><tr><td>LED-ul</td><td>becuri, ecrane, semafoare</td><td>transformă energia electrică în lumină</td></tr><tr><td>Panoul solar</td><td>acoperișul casei, calculatorul de buzunar</td><td>transformă lumina în energie electrică</td></tr><tr><td>Procesorul</td><td>telefonul, calculatorul</td><td>miliarde de elemente semiconductoare foarte mici prelucrează informația</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: termometrul electronic", enunt: `Într-un termometru electronic termistorul este legat în serie cu un rezistor de 10&nbsp;kΩ la o baterie de 3&nbsp;V. La 25&nbsp;°C termistorul are 10&nbsp;kΩ, iar la 37&nbsp;°C are 6&nbsp;kΩ. Ce tensiune are termistorul în fiecare caz?`,
      seDa: [`${q("Rr")} = 10&nbsp;kΩ`, `<i>R</i><sub>1</sub> = 10&nbsp;kΩ; <i>R</i><sub>2</sub> = 6&nbsp;kΩ`, `${q("U")} = 3&nbsp;V`], si: [`${q("Rr")} = <i>R</i><sub>1</sub> = 10<sup>4</sup>&nbsp;Ω`, `<i>R</i><sub>2</sub> = 6·10<sup>3</sup>&nbsp;Ω`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`${q("U")}`, `${q("Rr")} + <i>R</i><sub>1</sub>`)} = ${fr(`3&nbsp;V`, `2·10<sup>4</sup>&nbsp;Ω`)} = 1,5·10<sup>−4</sup>&nbsp;A; <i>U</i><sub>1</sub> = <i>I</i><sub>1</sub><i>R</i><sub>1</sub> = 1,5&nbsp;V`, `<i>I</i><sub>2</sub> = ${fr(`3&nbsp;V`, `1,6·10<sup>4</sup>&nbsp;Ω`)} = 1,875·10<sup>−4</sup>&nbsp;A; <i>U</i><sub>2</sub> = <i>I</i><sub>2</sub><i>R</i><sub>2</sub> ≈ 1,13&nbsp;V`, `Aparatul măsoară tensiunea și află din ea temperatura.`], r: `<i>U</i><sub>1</sub> = 1,5&nbsp;V; <i>U</i><sub>2</sub> ≈ 1,13&nbsp;V` },
    { t: "fig", real: true, id: "foto-led", foto: "img/t62-led.webp", alt: "Un LED roșu transparent în care se văd cipul, cupa metalică și firul subțire de aur", cap: "Un LED văzut de aproape (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51.5, y: 50.9, t: "Cipul", d: "Aici este joncțiunea p–n. Când electronii ocupă golurile, energia eliberată iese sub formă de lumină.", k: ["c"] },
        { x: 43.5, y: 35.7, t: "Firul de aur", d: "Mai subțire decât un fir de păr, leagă cipul de celălalt electrod.", k: ["f"] },
        { x: 57.7, y: 19.8, t: "Capsula", d: "Rășina transparentă apără cipul și adună lumina ca o lentilă.", k: ["l"] },
        { x: 45.5, y: 84.7, t: "Picioarele", d: "LED-ul este o diodă: luminează numai dacă plusul este legat la partea p. La un LED nou acest picior este mai lung.", k: ["p"] }
      ] },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: rezistorul unui LED", enunt: `Un LED funcționează la tensiunea de 2&nbsp;V și curentul de 15&nbsp;mA. Vrei să-l alimentezi de la un port USB de 5&nbsp;V. Ce rezistor trebuie legat în serie cu el?`,
      seDa: [`${q("U")} = 5&nbsp;V`, `<i>U</i><sub>1</sub> = 2&nbsp;V`, `${q("I")} = 15&nbsp;mA`], si: [`${q("I")} = 0,015&nbsp;A`],
      pasi: [`Pe rezistor rămâne tensiunea: <i>U</i><sub>2</sub> = ${q("U")} − <i>U</i><sub>1</sub> = 5&nbsp;V − 2&nbsp;V = 3&nbsp;V`, `${q("Rr")} = ${fr(`<i>U</i><sub>2</sub>`, `${q("I")}`)} = ${fr(`3&nbsp;V`, `0,015&nbsp;A`)} = 200&nbsp;Ω`, `Fără rezistor curentul ar crește foarte mult și LED-ul s-ar arde.`], r: `${q("Rr")} = 200&nbsp;Ω` },
    { t: "exemplu", titlu: "Problemă rezolvată: lampa care se aprinde singură", enunt: `Într-o lampă de grădină un fotorezistor este legat în serie cu un rezistor de 10&nbsp;kΩ la o sursă de 5&nbsp;V. Lampa se aprinde când tensiunea pe fotorezistor atinge 3&nbsp;V. Ce tensiune este pe el ziua, când are 2&nbsp;kΩ? La ce rezistență a fotorezistorului se aprinde lampa?`,
      seDa: [`<i>R</i> = 10&nbsp;kΩ`, `<i>R</i><sub>1</sub> = 2&nbsp;kΩ`, `<i>U</i> = 5&nbsp;V`, `<i>U</i><sub>2</sub> = 3&nbsp;V`], si: [`<i>R</i> = 10<sup>4</sup>&nbsp;Ω`, `<i>R</i><sub>1</sub> = 2·10<sup>3</sup>&nbsp;Ω`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>U</i>`, `<i>R</i> + <i>R</i><sub>1</sub>`)} = ${fr(`5`, `1,2·10<sup>4</sup>`)}&nbsp;A ≈ 4,2·10<sup>−4</sup>&nbsp;A`, `<i>U</i><sub>1</sub> = <i>I</i><sub>1</sub><i>R</i><sub>1</sub> ≈ 0,83&nbsp;V`, `Seara pe rezistor rămâne tensiunea <i>U</i> − <i>U</i><sub>2</sub> = 2&nbsp;V, deci <i>I</i><sub>2</sub> = ${fr(`2`, `10<sup>4</sup>`)}&nbsp;A = 2·10<sup>−4</sup>&nbsp;A.`, `<i>R</i><sub>2</sub> = ${fr(`<i>U</i><sub>2</sub>`, `<i>I</i><sub>2</sub>`)} = ${fr(`3`, `2·10<sup>−4</sup>`)}&nbsp;Ω = 1,5·10<sup>4</sup>&nbsp;Ω`], r: `<i>U</i><sub>1</sub> ≈ 0,83&nbsp;V; <i>R</i><sub>2</sub> = 15&nbsp;kΩ` },
    { t: "exemplu", titlu: "Problemă rezolvată: ce simte mai bine febra", enunt: `Când temperatura crește de la 37&nbsp;°C la 39&nbsp;°C, rezistența unui termistor scade de la 6&nbsp;kΩ la 5,5&nbsp;kΩ, iar rezistența unei sârme de platină crește de la 114,4&nbsp;Ω la 115,2&nbsp;Ω. Cu câte procente se schimbă fiecare rezistență? Ce element este mai potrivit pentru un termometru medical?`,
      seDa: [`<i>R</i><sub>1</sub> = 6&nbsp;kΩ; <i>R</i><sub>2</sub> = 5,5&nbsp;kΩ`, `<i>R</i><sub>3</sub> = 114,4&nbsp;Ω; <i>R</i><sub>4</sub> = 115,2&nbsp;Ω`], si: [`<i>R</i><sub>1</sub> = 6000&nbsp;Ω`, `<i>R</i><sub>2</sub> = 5500&nbsp;Ω`],
      pasi: [`${fr(`<i>R</i><sub>1</sub> − <i>R</i><sub>2</sub>`, `<i>R</i><sub>1</sub>`)} = ${fr(`500`, `6000`)} ≈ 0,083 = 8,3&nbsp;%`, `${fr(`<i>R</i><sub>4</sub> − <i>R</i><sub>3</sub>`, `<i>R</i><sub>3</sub>`)} = ${fr(`0,8`, `114,4`)} ≈ 0,007 = 0,7&nbsp;%`, `Termistorul reacționează de circa 12 ori mai puternic. Platina se preferă acolo unde temperaturile sunt mari și se cere multă precizie.`], r: `termistorul: 8,3&nbsp;% față de 0,7&nbsp;%` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: banda cu LED-uri din automobil", enunt: `O bandă de LED-uri albe se leagă la acumulatorul de 12&nbsp;V. Fiecare LED funcționează la 3,2&nbsp;V și 20&nbsp;mA. Câte LED-uri se pot lega în serie și ce rezistor trebuie adăugat?`,
      seDa: [`<i>U</i> = 12&nbsp;V`, `<i>U</i><sub>1</sub> = 3,2&nbsp;V`, `<i>I</i> = 20&nbsp;mA`], si: [`<i>I</i> = 0,02&nbsp;A`],
      pasi: [`12 : 3,2 = 3,75, deci se leagă în serie cel mult <i>n</i> = 3 LED-uri.`, `<i>U</i><sub>R</sub> = <i>U</i> − <i>n</i><i>U</i><sub>1</sub> = 12 − 9,6 = 2,4&nbsp;V`, `<i>R</i> = ${fr(`<i>U</i><sub>R</sub>`, `<i>I</i>`)} = ${fr(`2,4`, `0,02`)}&nbsp;Ω = 120&nbsp;Ω`, `O bandă lungă are multe astfel de grupe de câte trei, legate în paralel. De aceea ea se poate tăia numai între grupe.`], r: `3 LED-uri și un rezistor de 120&nbsp;Ω` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: cât pierde puntea redresoare", enunt: `Într-o punte redresoare curentul trece mereu prin două diode. Pe fiecare tensiunea este de 0,7&nbsp;V. Ce tensiune ajunge la consumator, dacă la intrare sunt 12&nbsp;V, și ce putere se pierde în diode la 2&nbsp;A?`,
      seDa: [`<i>U</i> = 12&nbsp;V`, `<i>U</i><sub>d</sub> = 0,7&nbsp;V`, `<i>I</i> = 2&nbsp;A`], si: [`datele sunt în SI`],
      pasi: [`<i>U</i><sub>1</sub> = <i>U</i> − 2<i>U</i><sub>d</sub> = 12 − 1,4 = 10,6&nbsp;V`, `<i>P</i> = 2<i>U</i><sub>d</sub><i>I</i> = 1,4 × 2&nbsp;W = 2,8&nbsp;W`, `Această putere încălzește diodele, de aceea la curenți mari ele se fixează pe radiatoare metalice.`], r: `<i>U</i><sub>1</sub> = 10,6&nbsp;V; <i>P</i> = 2,8&nbsp;W` },
    { t: "ret", titlu: "Reține", h: `<p>Semiconductoarele au rezistivitatea între cea a conductoarelor și cea a izolatoarelor; ea scade la încălzire și la iluminare. Termistorul și fotorezistorul folosesc aceste proprietăți.</p><p>Profilul real: purtătorii sunt electronii de conducție și golurile; donorii dau tipul n, acceptorii tipul p; joncțiunea p–n (dioda) conduce curentul într-un singur sens.</p>` },
    { t: "concepte", lista: ["semiconductoarele", "termistorul", "fotorezistorul", "electronii de conducție", "gol", "conducție intrinsecă", "donori", "acceptori", "purtători majoritari", "conducție extrinsecă", "strat de baraj", "joncțiune p–n", "diodă semiconductoare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Între ce valori se află aproximativ rezistivitatea semiconductoarelor?", opt: ["Sub 10⁻⁶ Ω·m", "Între 10⁻³ și 10⁷ Ω·m", "Peste 10⁸ Ω·m", "Este zero"], c: 1, ex: "Semiconductoarele au rezistivitatea intermediară între conductoare și izolatoare." },
    { id: "q2", tip: "af", text: "Rezistivitatea semiconductoarelor crește la încălzire, ca la metale.", c: false, ex: "Fals. La încălzire rezistivitatea semiconductorului scade." },
    { id: "q3", tip: "unic", text: "Ce dispozitiv își schimbă rezistența când este iluminat?", opt: ["Termistorul", "Fotorezistorul", "Reostatul", "Constantanul"], c: 1, ex: "Rezistența fotorezistorului scade când crește iluminarea." },
    { id: "q4", tip: "mult", text: "Care substanțe sunt semiconductoare?", opt: ["Siliciul", "Germaniul", "Cuprul", "Arseniura de galiu"], c: [0, 1, 3], ex: "Cuprul este metal, adică un bun conductor." },
    { id: "q5", tip: "unic", text: "Seara se lasă întunericul. Ce se întâmplă în instalația care aprinde automat iluminatul stradal?", opt: ["Rezistența fotorezistorului scade", "Rezistența fotorezistorului crește și curentul prin electromagnet scade", "Termistorul se încălzește", "Becurile se ard"], c: 1, ex: "La întuneric rezistența fotorezistorului crește, electromagnetul eliberează lama și circuitul becurilor se închide." },
    { id: "q6", tip: "unic", real: true, text: "Care sunt purtătorii liberi de sarcină în semiconductorul pur?", opt: ["Doar electronii", "Doar golurile", "Electronii de conducție și golurile, în număr egal", "Ionii pozitivi și negativi"], c: 2, ex: "Fiecare electron care părăsește o legătură lasă în urmă un gol." },
    { id: "q7", tip: "unic", real: true, text: "Ce valență au atomii de impuritate în semiconductorul de tip n obținut din siliciu?", opt: ["3", "4", "5", "2"], c: 2, ex: "Atomii pentavalenți (P, As, Sb) cedează al cincilea electron: sunt donori." },
    { id: "q8", tip: "af", real: true, text: "În semiconductorul de tip p purtătorii majoritari sunt golurile.", c: true, ex: "Adevărat: acceptorii trivalenți creează goluri." },
    { id: "q9", tip: "pot", real: true, text: "Potrivește noțiunea cu descrierea ei.", st: ["Donor", "Acceptor", "Strat de baraj", "Recombinare"], dr: ["Dispariția perechii electron–gol", "Atom de impuritate care cedează un electron", "Regiune săracă în purtători lângă contact", "Atom de impuritate care primește un electron"], c: [1, 3, 2, 0], ex: "Donorii cedează electroni, acceptorii primesc electroni; recombinarea și stratul de baraj apar la joncțiunea p–n." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un termistor are rezistența de 2&nbsp;kΩ la 20&nbsp;°C și de 500&nbsp;Ω la 60&nbsp;°C. Termistorul este conectat la o sursă de 6&nbsp;V. Determină intensitatea curentului la cele două temperaturi.",
      cer: [{ l: sb("I", "1"), u: "mA", v: 3 }, { l: sb("I", "2"), u: "mA", v: 12 }], indiciu: "Aplică legea lui Ohm pentru fiecare temperatură.",
      rez: { seDa: [`${q("R1")} = 2&nbsp;kΩ`, `${q("R2")} = 500${O}`, `${q("U")} = 6&nbsp;V`], si: [`${q("R1")} = 2000${O}`], pasi: [`${sb("I", "1")} = ${fr(q("U"), q("R1"))} = ${fr("6", "2000")}&nbsp;A = 0,003&nbsp;A = 3&nbsp;mA`, `${sb("I", "2")} = ${fr(q("U"), q("R2"))} = ${fr("6", "500")}&nbsp;A = 0,012&nbsp;A = 12&nbsp;mA`], r: `${sb("I", "1")} = 3&nbsp;mA; ${sb("I", "2")} = 12&nbsp;mA (de 4 ori mai mare)` } },
    { id: "p2", nivel: 1, text: "Un fotorezistor are rezistența de 100&nbsp;kΩ la întuneric și de 2&nbsp;kΩ la lumină puternică. Este conectat la 10&nbsp;V. Determină curentul în cele două cazuri și de câte ori crește curentul la iluminare.",
      cer: [{ l: sb("I", "î"), u: "mA", v: 0.1 }, { l: sb("I", "l"), u: "mA", v: 5 }, { l: "n", u: "", v: 50 }], indiciu: "Raportul curenților este egal cu raportul invers al rezistențelor.",
      rez: { seDa: [`${sb("R", "î")} = 100&nbsp;kΩ`, `${sb("R", "l")} = 2&nbsp;kΩ`, `${q("U")} = 10&nbsp;V`], si: [`${sb("R", "î")} = ${s("1", 5, "Ω")}; ${sb("R", "l")} = 2000${O}`], pasi: [`${sb("I", "î")} = ${fr("10", `10<sup>5</sup>`)}&nbsp;A = ${s("1", -4, "A")} = 0,1&nbsp;mA`, `${sb("I", "l")} = ${fr("10", "2000")}&nbsp;A = 0,005&nbsp;A = 5&nbsp;mA`, `n = ${fr(sb("I", "l"), sb("I", "î"))} = ${fr("5", "0,1")} = 50`], r: `${sb("I", "î")} = 0,1&nbsp;mA; ${sb("I", "l")} = 5&nbsp;mA; curentul crește de 50 de ori` } },
    { id: "p3", nivel: 2, text: "Un termistor este legat în serie cu un rezistor de 1&nbsp;kΩ la o sursă de 9&nbsp;V. La temperatura t₁ termistorul are 2&nbsp;kΩ, iar la t₂, 500&nbsp;Ω. Determină tensiunea pe rezistor în ambele cazuri.",
      cer: [{ l: sb("U", "1"), u: "V", v: 3 }, { l: sb("U", "2"), u: "V", v: 6 }], indiciu: "Calculează curentul prin gruparea în serie, apoi U = IR.",
      rez: { seDa: [`${q("Rr")} = 1&nbsp;kΩ`, `${sb("R", "T1")} = 2&nbsp;kΩ`, `${sb("R", "T2")} = 500${O}`, `${q("U")} = 9&nbsp;V`], si: [`${q("Rr")} = 1000${O}; ${sb("R", "T1")} = 2000${O}`], pasi: [`${q("I1")} = ${fr("9", "1000 + 2000")}&nbsp;A = 3&nbsp;mA; ${sb("U", "1")} = 0,003 × 1000 = 3&nbsp;V`, `${q("I2")} = ${fr("9", "1000 + 500")}&nbsp;A = 6&nbsp;mA; ${sb("U", "2")} = 0,006 × 1000 = 6&nbsp;V`], r: `${sb("U", "1")} = 3&nbsp;V; ${sb("U", "2")} = 6&nbsp;V: din tensiunea pe rezistor se poate afla temperatura` } },
    { id: "p4", nivel: 2, real: true, text: `În siliciul pur, la temperatura camerei, concentrația electronilor de conducție este de ${s("1,5", 16, "m⁻³")}. În cristal se introduc atomi de fosfor cu concentrația de 10²¹&nbsp;m⁻³. De câte ori crește aproximativ concentrația electronilor de conducție? Ce tip de semiconductor se obține?`,
      cer: [{ l: "N", u: U(4, ""), v: 6.667 }], indiciu: "Fiecare atom de fosfor cedează un electron; concentrația lor este mult mai mare decât cea proprie.",
      rez: { seDa: [`${sb("n", "i")} = ${s("1,5", 16, "m⁻³")}`, `${sb("n", "P")} = 10<sup>21</sup>&nbsp;m⁻³`], si: ["datele sunt în SI"], pasi: ["Fiecare donor cedează un electron, deci n ≈ 10²¹ m⁻³ (contribuția proprie este neglijabilă).", `N = ${fr("10<sup>21</sup>", `1,5${p10(16)}`)} ≈ ${s("6,7", 4)}`], r: `De circa ${s("6,7", 4)} ori; semiconductor de tip n` } },
    { id: "p5", nivel: 2, real: true, text: "La tensiunea directă de 0,7&nbsp;V prin diodă trece un curent de 20&nbsp;mA, iar la tensiunea inversă de 10&nbsp;V, un curent de 1&nbsp;μA. Determină rezistența diodei în cele două sensuri și raportul lor.",
      cer: [{ l: sb("R", "d"), u: "Ω", v: 35 }, { l: sb("R", "i"), u: U(7, "Ω"), v: 1 }, { l: "n", u: U(5, ""), v: 2.857 }], indiciu: "R = U/I pentru fiecare sens.",
      rez: { seDa: [`${sb("U", "d")} = 0,7&nbsp;V; ${sb("I", "d")} = 20&nbsp;mA`, `${sb("U", "i")} = 10&nbsp;V; ${sb("I", "i")} = 1&nbsp;μA`], si: [`${sb("I", "d")} = 0,02&nbsp;A; ${sb("I", "i")} = ${s("1", -6, "A")}`], pasi: [`${sb("R", "d")} = ${fr("0,7", "0,02")}${O} = 35${O}`, `${sb("R", "i")} = ${fr("10", `10<sup>−6</sup>`)}${O} = ${s("1", 7, "Ω")}`, `n = ${fr(sb("R", "i"), sb("R", "d"))} = ${fr(`10<sup>7</sup>`, "35")} ≈ ${s("2,9", 5)}`], r: `${sb("R", "d")} = 35${O}; ${sb("R", "i")} = 10<sup>7</sup>${O}; în sens invers rezistența este de circa ${s("2,9", 5)} ori mai mare` } },
    { id: "p6", nivel: 3, text: "Un electromagnet își atrage lama și oprește încălzitorul dintr-un incubator când curentul prin el atinge 15&nbsp;mA. Bobina electromagnetului are 300&nbsp;Ω și este legată în serie cu un termistor la o sursă de 12&nbsp;V. Termistorul are 1200&nbsp;Ω la 20&nbsp;°C, 500&nbsp;Ω la 30&nbsp;°C și 300&nbsp;Ω la 40&nbsp;°C. Ce curent trece la 20&nbsp;°C și la ce temperatură se oprește încălzitorul?",
      cer: [{ l: q("I"), u: "mA", v: 8 }, { l: sb("R", "T"), u: "Ω", v: 500 }], indiciu: "Rezistența totală la care curentul atinge 15 mA este R = U/I.",
      rez: { seDa: [`${sb("R", "b")} = 300${O}`, `${q("U")} = 12&nbsp;V`, `${sb("I", "min")} = 15&nbsp;mA`], si: [`${sb("I", "min")} = 0,015&nbsp;A`], pasi: [`La 20&nbsp;°C: ${q("I")} = ${fr("12", "300 + 1200")}&nbsp;A = 0,008&nbsp;A = 8&nbsp;mA: lama nu este atrasă, încălzitorul funcționează`, `Curentul atinge 15&nbsp;mA când rezistența totală este ${fr("12", "0,015")}${O} = 800${O}, adică ${sb("R", "T")} = 800 − 300 = 500${O}`, `Termistorul are 500${O} la 30&nbsp;°C`], r: `${q("I")} = 8&nbsp;mA la 20&nbsp;°C; încălzitorul se oprește la 30&nbsp;°C (${sb("R", "T")} = 500${O})` } }
  ]
};

/* ===================== 6.3 ===================== */
T["6-3"] = {
  intro: "Sarea de bucătărie și apa distilată nu conduc curentul, dar soluția de sare îl conduce. Afli de ce, cine transportă sarcina prin soluții și cum se folosește curentul pentru a obține aluminiu, a purifica cuprul sau a acoperi un obiect cu un strat subțire de nichel ori de aur.",
  invata: [
    { t: "p", h: `<b>a. Disocierea electrolitică.</b> Substanțele (săruri, acizi, baze) ale căror soluții în apă sau în alte lichide conduc curentul electric se numesc <b>electroliți</b>. Sunt electroliți și unele substanțe topite. În molecula de NaCl atomul de sodiu cedează un electron atomului de clor: se formează ionii Na⁺ și Cl⁻. În apă interacțiunea cu moleculele de apă slăbește legătura dintre ioni, iar mișcarea termică desface moleculele în ioni.` },
    { t: "fig", id: "foto-sare63", foto: "img/t63-sare.webp", alt: "Cristale cubice de sare cad într-un pahar cu apă și se dizolvă", cap: "Sarea se dizolvă în apă (imagine ilustrativă, ionii sunt desenați mult măriți). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 14.6, t: "Cristalul de sare", d: "Este format din ioni Na⁺ și Cl⁻ așezați ordonat, legați puternic între ei. Uscat, nu conduce curentul.", k: ["c"] },
        { x: 46.1, y: 79.4, t: "Dizolvarea", d: "Moleculele de apă desprind ionii de la suprafața cristalului. Firele subțiri din imagine sunt soluție mai concentrată.", k: ["d"] },
        { x: 79.3, y: 74.1, t: "Ionii liberi", d: "În soluție ionii se mișcă haotic. Dacă apare un câmp electric, ei formează curentul.", k: ["i"] }
      ] },
    { t: "def", titlu: "Disocierea electrolitică", h: `<p><b>Disocierea electrolitică</b> este descompunerea moleculelor substanței dizolvate în ioni de semne opuse.</p><p>Procesul invers, unirea ionilor de semne opuse în molecule neutre, se numește <b>recombinare</b>. În condiții neschimbate între cele două procese se stabilește un <b>echilibru dinamic</b>, iar concentrația ionilor este constantă. La încălzire echilibrul se stabilește la o concentrație mai mare a ionilor.</p>` },
    { t: "p", h: `Așadar purtătorii liberi de sarcină în electroliți sunt <b>ionii pozitivi și negativi</b>: electroliții au <b>conducție ionică</b>. Spre deosebire de metale și de semiconductoare, aici ionii transportă, pe lângă sarcină, și <b>substanță</b>.` },
    { t: "fig", id: "foto-baia63", foto: "img/t63-cuva.webp", alt: "Cuvă de sticlă cu soluție, un anod de cupru și un catod de oțel legați la o sursă; ionii se deplasează spre electrozi", cap: "Baia electrolitică: ionii se deplasează spre electrozi. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 74.4, y: 78.0, t: "Electrolitul", d: "Soluția conține ioni de ambele semne, care în lipsa câmpului se mișcă haotic.", k: ["sol"] },
        { x: 50.0, y: 11.1, t: "Sursa", d: "Sursa creează câmpul electric dintre electrozi și menține curentul.", k: ["sursa"] },
        { x: 33.3, y: 39.7, t: "Anodul", d: "Electrodul legat la polul pozitiv al sursei. Ionii negativi ajunși la el cedează electroni circuitului exterior.", k: ["anod"] },
        { x: 66.7, y: 39.7, t: "Catodul", d: "Electrodul legat la polul negativ. Ionii pozitivi ajunși la el primesc electroni și devin atomi neutri, care se depun pe catod.", k: ["catod"] },
        { x: 60.0, y: 50.9, t: "Cationii", d: "Ionii pozitivi se deplasează spre catod, de aceea se numesc cationi.", k: ["cat"] },
        { x: 40.0, y: 43.7, t: "Anionii", d: "Ionii negativi se deplasează spre anod, de aceea se numesc anioni.", k: ["an"] }
      ] },
    { t: "def", titlu: "Electroliza", h: `<p>Vasul cu electrolit și doi electrozi se numește <b>baie electrolitică</b> (electrolizor). Electrodul legat la polul pozitiv este <b>anodul</b>, cel legat la polul negativ este <b>catodul</b>. Ionii pozitivi merg spre catod (<b>cationi</b>), iar ionii negativi spre anod (<b>anioni</b>).</p><p><b>Electroliza</b> este totalitatea proceselor electrochimice care au loc la electrozi când prin electrolit trece curentul. Substanțele formate se depun pe electrozi, rămân în soluție sau se degajă sub formă de gaz.</p>` },
    { t: "sim", nume: "electroliza" },
    { t: "stop", q: "Ce se depune pe catod la electroliza soluției de sulfat de cupru (CuSO₄)?",
      opt: ["Sulf", "Cupru", "Oxigen", "Nimic"], c: 1,
      ex: "Ionii pozitivi Cu²⁺ merg spre catod, primesc câte doi electroni și se depun ca atomi de cupru.",
      indiciu: "Spre catod merg ionii pozitivi. Care ion al sulfatului de cupru este pozitiv?" },
    { t: "fig", id: "foto-cheie63", foto: "img/t63-cheie.webp", alt: "O cheie de oțel și o placă de cupru într-un pahar cu soluție albastră; jumătatea de jos a cheii este acoperită cu cupru", cap: "Cuprarea unei chei de oțel (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 74.1, t: "Cheia: catodul", d: "Este legată la polul negativ. Partea aflată în soluție se acoperă cu cupru.", k: ["c"] },
        { x: 58.8, y: 62.2, t: "Placa de cupru: anodul", d: "Se dizolvă încet și trimite în soluție ioni Cu²⁺, de aceea soluția rămâne albastră.", k: ["a"] },
        { x: 55.1, y: 46.6, t: "Ionii de cupru", d: "Merg spre cheie, primesc câte doi electroni și devin atomi.", k: ["i"] }
      ] },
    { t: "p", h: `<b>b. Aplicații ale electrolizei.</b> <b>Electrometalurgia</b> obține metale din minereuri: aluminiul se obține prin electroliza bauxitei topite, între anozi de grafit și fundul băii, care este catodul; la fel se obțin sodiul, magneziul, beriliul. Prin <b>rafinare electrolitică</b> se purifică metalele: anodul este din cupru impur, catodul din cupru pur, iar soluția este de CuSO₄. Ionii Cu²⁺ se depun pe catod, ionii SO₄²⁻ dizolvă cuprul din anod, iar impuritățile cad pe fundul băii.` },
    { t: "fig", id: "foto-aluminiu63", foto: "img/t63-aluminiu.webp", alt: "O hală lungă cu băi de electroliză; într-una se vede topitura portocalie", cap: "Obținerea aluminiului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.3, y: 83.3, t: "Topitura", d: "Oxidul de aluminiu, obținut din bauxită, este dizolvat într-o sare topită, criolitul, la circa 960&nbsp;°C. Aluminiul lichid se adună pe fund, care este catodul.", k: ["t"] },
        { x: 51.3, y: 41.0, t: "Barele groase", d: "Aduc un curent de sute de mii de amperi.", k: ["b"] },
        { x: 40.6, y: 63.5, t: "Anozii", d: "Sunt din grafit și intră de sus în topitură. Se consumă treptat și trebuie înlocuiți.", k: ["a"] },
        { x: 81.8, y: 43.7, t: "Șirul de băi", d: "Băile sunt legate în serie: prin toate trece același curent.", k: ["r"] }
      ] },
    { t: "fig", id: "foto-rafinare63", foto: "img/t63-rafinare.webp", alt: "Un rând de plăci mari de cupru ridicate de o macara deasupra unor cuve cu soluție albastră", cap: "Rafinarea electrolitică a cuprului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 36.8, y: 51.6, t: "Catozii", d: "Plăci de cupru cu puritatea de circa 99,99&nbsp;%. Din ele se fac cablurile electrice.", k: ["c"] },
        { x: 56.5, y: 79.4, t: "Soluția", d: "Conține sulfat de cupru și acid sulfuric.", k: ["s"] },
        { x: 67.0, y: 91.3, t: "Cuvele", d: "În fiecare stau alternativ anozi din cupru impur și catozi. Din impuritățile căzute pe fund se scot aur și argint.", k: ["a"] }
      ] },
    { t: "def", titlu: "Galvanostegia și galvanoplastia", h: `<p><b>Galvanostegia</b> este acoperirea obiectelor cu un strat subțire de metal care nu se corodează și le înfrumusețează: nichelare, cromare, argintare, aurire. Obiectul este catodul, iar anodul este din metalul care se depune.</p><p><b>Galvanoplastia</b> este obținerea prin electroliză a unor copii metalice ale obiectelor: un model de ceară acoperit cu grafit este catodul; stratul de metal depus formează un tipar.</p>` },
    { t: "fig", id: "foto-galvano63", foto: "img/t63-galvano.webp", alt: "Un robinet cromat, un inel aurit, o lingură argintată și o cheie nichelată", cap: "Obiecte acoperite prin electroliză (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 47.6, t: "Cromarea", d: "Un strat foarte subțire de crom peste nichel: tare, lucios, nu se corodează.", k: ["cr"] },
        { x: 49.6, y: 52.9, t: "Aurirea", d: "Stratul de aur poate fi mai subțire decât un micrometru. Tot așa se auresc contactele electrice, pentru că aurul nu se oxidează.", k: ["au"] },
        { x: 69.2, y: 31.7, t: "Argintarea", d: "Dă lingurii aspectul argintului. Cu timpul stratul se poate toci.", k: ["ag"] },
        { x: 82.6, y: 48.9, t: "Nichelarea", d: "Nichelul apără de rugină, dar poate da alergii la contactul lung cu pielea.", k: ["ni"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: ionii depuși pe catod", enunt: "Printr-o baie cu soluție de CuSO₄ trece un curent de 2&nbsp;A timp de 10&nbsp;min. Câți ioni Cu²⁺ s-au depus pe catod?",
      seDa: [`${q("I")} = 2&nbsp;A`, `${q("t")} = 10&nbsp;min`, `${q("val")} = 2`, `${q("e")} = ${EL}`], si: [`${q("t")} = 600&nbsp;s`],
      pasi: [`Sarcina transportată: ${q("q")} = ${q("I")}${q("t")} = 2 × 600&nbsp;C = 1200&nbsp;C`, `Fiecare ion are sarcina 2e, deci N = ${fr(q("q"), `2${q("e")}`)} = ${fr("1200", `3,2${p10(-19)}`)} = ${s("3,75", 21)}`], r: `N = ${s("3,75", 21)} ioni` },
    { t: "ext", titlu: "Pentru curioși", h: "Electroliza apei a fost observată în 1800 de Anthony Carlisle și William Nicholson, la câteva săptămâni după ce Alessandro Volta a construit prima pilă electrică. Legile cantitative ale electrolizei le-a stabilit Michael Faraday în 1833 (tema 6.8)." },
    { t: "fig", id: "foto-acumulator63", foto: "img/t63-acumulator.webp", alt: "Un acumulator plat argintiu alături de un telefon deschis", cap: "Acumulatorul unui telefon (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 33.5, y: 48.9, t: "Acumulatorul", d: "În interior sunt foi foarte subțiri de electrozi, iar între ele un electrolit cu ioni de litiu. La descărcare ionii merg într-un sens, la încărcare se întorc.", k: ["e"] },
        { x: 32.7, y: 19.8, t: "Banda de contact", d: "Pe ea se află și un mic circuit care oprește încărcarea la timp.", k: ["b"] },
        { x: 62.5, y: 52.9, t: "Locul din telefon", d: "Nu îndoi, nu înțepa și nu încălzi un acumulator cu litiu: electrolitul se poate aprinde.", k: ["t"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: electroliții și straturile metalice</b> <table class="tab"><tr><th>Unde</th><th>Electrolitul sau stratul</th><th>De ce contează</th></tr><tr><td>Robinetul din baie</td><td>strat de crom peste nichel</td><td>strălucește și nu se corodează</td></tr><tr><td>Cutia de conserve</td><td>oțel acoperit cu staniu</td><td>mâncarea nu atinge oțelul</td></tr><tr><td>Bateria telefonului</td><td>lichid cu ioni de litiu</td><td>ionii trec de la un electrod la altul la încărcare și la descărcare</td></tr><tr><td>Apa de la robinet</td><td>săruri dizolvate</td><td>conduce curentul: nu folosi aparate electrice cu mâinile ude</td></tr><tr><td>Corpul omului</td><td>soluții de săruri în sânge și în celule</td><td>de aceea curentul electric este periculos, dar tot așa se poate înregistra electrocardiograma</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: argintarea unei linguri", enunt: `O lingură se argintează la un curent de 0,5&nbsp;A timp de 32&nbsp;min. Fiecare ion Ag⁺ primește la catod un electron. Câți atomi de argint se depun și ce masă are stratul? Masa unui atom de argint este de 1,79·10<sup>−25</sup>&nbsp;kg.`,
      seDa: [`<i>I</i> = 0,5&nbsp;A`, `<i>t</i> = 32&nbsp;min`, `<i>m</i><sub>0</sub> = 1,79·10<sup>−25</sup>&nbsp;kg`], si: [`<i>t</i> = 1920&nbsp;s`],
      pasi: [`<i>q</i> = <i>I</i><i>t</i> = 0,5 × 1920&nbsp;C = 960&nbsp;C`, `<i>N</i> = ${fr(`<i>q</i>`, `<i>e</i>`)} = ${fr(`960`, `1,6·10<sup>−19</sup>`)} = 6·10<sup>21</sup>`, `<i>m</i> = <i>N</i><i>m</i><sub>0</sub> = 6·10<sup>21</sup> × 1,79·10<sup>−25</sup>&nbsp;kg ≈ 1,07·10<sup>−3</sup>&nbsp;kg`], r: `<i>N</i> = 6·10<sup>21</sup>; <i>m</i> ≈ 1,07&nbsp;g` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce reciclăm dozele de aluminiu", enunt: `La obținerea aluminiului baia lucrează la tensiunea de 4,5&nbsp;V, iar fiecare ion Al³⁺ primește trei electroni. Un kilogram de aluminiu conține 2,23·10<sup>25</sup> atomi. Câtă energie electrică se consumă pentru 1&nbsp;kg de aluminiu? Cât timp ar lumina cu ea un bec LED de 10&nbsp;W?`,
      seDa: [`<i>U</i> = 4,5&nbsp;V`, `<i>N</i> = 2,23·10<sup>25</sup>`, `<i>n</i> = 3`, `<i>P</i> = 10&nbsp;W`], si: [`datele sunt în SI`],
      pasi: [`<i>q</i> = <i>N</i><i>n</i><i>e</i> = 2,23·10<sup>25</sup> × 3 × 1,6·10<sup>−19</sup>&nbsp;C ≈ 1,07·10<sup>7</sup>&nbsp;C`, `<i>W</i> = <i>q</i><i>U</i> ≈ 1,07·10<sup>7</sup> × 4,5&nbsp;J ≈ 4,8·10<sup>7</sup>&nbsp;J`, `<i>t</i> = ${fr(`<i>W</i>`, `<i>P</i>`)} = ${fr(`4,8·10<sup>7</sup>`, `10`)}&nbsp;s = 4,8·10<sup>6</sup>&nbsp;s`, `Sunt circa 13&nbsp;kWh, adică becul ar lumina aproape 56 de zile. Topirea dozelor vechi cere de vreo 20 de ori mai puțină energie.`], r: `<i>W</i> ≈ 4,8·10<sup>7</sup>&nbsp;J; circa 56 de zile` },
    { t: "exemplu", titlu: "Problemă rezolvată: ionii din bateria telefonului", enunt: `Pe bateria unui telefon scrie 4000&nbsp;mA·h. Ce sarcină trece prin ea la o încărcare completă și câți ioni Li⁺ se mută de la un electrod la altul? În cât timp se încarcă la un curent constant de 2&nbsp;A?`,
      seDa: [`<i>q</i> = 4000&nbsp;mA·h`, `<i>I</i> = 2&nbsp;A`], si: [`<i>q</i> = 4 × 3600&nbsp;C = 14&nbsp;400&nbsp;C`],
      pasi: [`<i>N</i> = ${fr(`<i>q</i>`, `<i>e</i>`)} = ${fr(`14&nbsp;400`, `1,6·10<sup>−19</sup>`)} = 9·10<sup>22</sup>`, `<i>t</i> = ${fr(`<i>q</i>`, `<i>I</i>`)} = ${fr(`14&nbsp;400`, `2`)}&nbsp;s = 7200&nbsp;s`, `În realitate durează mai mult, fiindcă spre sfârșit telefonul micșorează curentul ca să protejeze bateria.`], r: `<i>q</i> = 14&nbsp;400&nbsp;C; <i>N</i> = 9·10<sup>22</sup>; <i>t</i> = 2&nbsp;h` },
    { t: "ret", titlu: "Reține", h: `<p>În electroliți purtătorii de sarcină sunt ionii, formați prin disociere electrolitică; curentul transportă și substanță.</p><p>Cationii merg spre catod (−), anionii spre anod (+). Electroliza se folosește la obținerea și purificarea metalelor, în galvanostegie și galvanoplastie.</p>` },
    { t: "marimi", lista: ["I", "q", "t", "e", "val"] },
    { t: "concepte", lista: ["electroliți", "disocierea electrolitică", "recombinare", "conducție ionică", "baie electrolitică", "anodul", "catodul", "electroliza", "rafinare electrolitică", "galvanostegia", "galvanoplastia"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care sunt purtătorii liberi de sarcină în electroliți?", opt: ["Electronii liberi", "Ionii pozitivi și negativi", "Golurile", "Moleculele neutre"], c: 1, ex: "Prin disociere electrolitică moleculele se desfac în ioni de semne opuse." },
    { id: "q2", tip: "af", text: "Disocierea electrolitică are loc numai când prin soluție trece curentul.", c: false, ex: "Fals. Disocierea are loc la dizolvare, datorită interacțiunii cu moleculele de apă și mișcării termice." },
    { id: "q3", tip: "unic", text: "Spre ce electrod se deplasează ionii pozitivi?", opt: ["Spre anod", "Spre catod", "Rămân pe loc", "Spre fundul băii"], c: 1, ex: "Catodul este legat la polul negativ și atrage ionii pozitivi (cationii)." },
    { id: "q4", tip: "af", text: "Trecerea curentului prin electroliți este însoțită de transportul substanței.", c: true, ex: "Adevărat: ionii transportă atât sarcina, cât și masa lor." },
    { id: "q5", tip: "unic", text: "Ce se întâmplă cu concentrația ionilor dintr-un electrolit la încălzire?", opt: ["Scade", "Crește", "Nu se schimbă", "Devine zero"], c: 1, ex: "Mișcarea termică devine mai intensă, iar echilibrul dintre disociere și recombinare se stabilește la o concentrație mai mare." },
    { id: "q6", tip: "unic", text: "La nichelarea unei piese, piesa este legată ca", opt: ["anod", "catod", "nu se leagă la sursă", "oricum"], c: 1, ex: "Metalul se depune pe catod, deci obiectul acoperit este catodul." },
    { id: "q7", tip: "mult", text: "Unde se folosește electroliza?", opt: ["La obținerea aluminiului", "La purificarea cuprului", "La cromarea pieselor", "La încălzirea apei"], c: [0, 1, 2], ex: "Electrometalurgia, rafinarea electrolitică și galvanostegia sunt aplicații ale electrolizei." },
    { id: "q8", tip: "comp", text: "Prin baia electrolitică trece un curent de 0,5&nbsp;A timp de 4&nbsp;min. Sarcina transportată este q = ___ C.", num: true, c: [120], ex: "q = It = 0,5 × 240 = 120 C." },
    { id: "q9", tip: "pot", text: "Potrivește procedeul cu descrierea lui.", st: ["Galvanostegia", "Galvanoplastia", "Rafinarea electrolitică", "Electrometalurgia"], dr: ["Obținerea metalelor din minereuri", "Copii metalice ale obiectelor", "Purificarea metalelor", "Acoperirea obiectelor cu un strat de metal"], c: [3, 1, 2, 0], ex: "Toate patru sunt aplicații ale electrolizei." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un acumulator se încarcă la tensiunea de 6&nbsp;V cu un curent de 1,5&nbsp;A timp de 2&nbsp;h. Câtă energie electrică se consumă?",
      cer: [{ l: "W", u: "kJ", v: 64.8 }], indiciu: "W = UIt; transformă orele în secunde.",
      rez: { seDa: [`${q("U")} = 6&nbsp;V`, `${q("I")} = 1,5&nbsp;A`, `${q("t")} = 2&nbsp;h`], si: [`${q("t")} = 7200&nbsp;s`], pasi: [`W = ${q("U")}${q("I")}${q("t")} = 6 × 1,5 × 7200&nbsp;J = 64&nbsp;800&nbsp;J = 64,8&nbsp;kJ`], r: "W = 64,8 kJ (0,018 kW·h)" } },
    { id: "p2", nivel: 1, text: "Prin soluția dintr-o baie electrolitică trece un curent de 2&nbsp;A timp de 10&nbsp;min. Determină sarcina transportată și numărul de electroni primiți de ionii pozitivi la catod.",
      cer: [{ l: q("q"), u: "C", v: 1200 }, { l: "N", u: U(21, ""), v: 7.5 }], indiciu: "q = It; N = q/e.",
      rez: { seDa: [`${q("I")} = 2&nbsp;A`, `${q("t")} = 10&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("t")} = 600&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 2 × 600&nbsp;C = 1200&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("1200", `1,6${p10(-19)}`)} = ${s("7,5", 21)}`], r: `${q("q")} = 1200&nbsp;C; N = ${s("7,5", 21)}` } },
    { id: "p3", nivel: 2, text: "O baie electrolitică cu rezistența de 2&nbsp;Ω este conectată la o sursă cu tensiunea electromotoare de 12&nbsp;V și rezistența interioară de 1&nbsp;Ω. Ce sarcină trece prin baie în 30&nbsp;min?",
      cer: [{ l: q("I"), u: "A", v: 4 }, { l: q("q"), u: "C", v: 7200 }], indiciu: "Folosește legea lui Ohm pentru circuitul întreg.",
      rez: { seDa: [`${q("Rr")} = 2${O}`, `${q("emf")} = 12&nbsp;V`, `${q("rin")} = 1${O}`, `${q("t")} = 30&nbsp;min`], si: [`${q("t")} = 1800&nbsp;s`], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("12", "3")}&nbsp;A = 4&nbsp;A`, `${q("q")} = ${q("I")}${q("t")} = 4 × 1800&nbsp;C = 7200&nbsp;C`], r: `${q("I")} = 4&nbsp;A; ${q("q")} = 7200&nbsp;C` } },
    { id: "p4", nivel: 2, text: "Pe o piesă cu aria suprafeței de 100&nbsp;cm² s-au depus prin nichelare 0,89&nbsp;g de nichel. Determină grosimea stratului, dacă densitatea nichelului este 8900&nbsp;kg/m³.",
      cer: [{ l: "h", u: "μm", v: 10 }], indiciu: "Volumul stratului este V = m/ρ, iar grosimea h = V/S.",
      rez: { seDa: [`${q("m")} = 0,89&nbsp;g`, `${q("S")} = 100&nbsp;cm²`, `ρ = 8900&nbsp;kg/m³`], si: [`${q("m")} = ${s("8,9", -4, "kg")}`, `${q("S")} = 0,01&nbsp;m²`], pasi: [`V = ${fr(q("m"), "ρ")} = ${fr(`8,9${p10(-4)}`, "8900")}&nbsp;m³ = ${s("1", -7, "m³")}`, `h = ${fr("V", q("S"))} = ${fr(`10<sup>−7</sup>`, "0,01")}&nbsp;m = ${s("1", -5, "m")} = 10&nbsp;μm`], r: "h = 10 μm" } },
    { id: "p5", nivel: 2, text: "Prin soluția de CuSO₄ a trecut sarcina de 1200&nbsp;C. Câți ioni Cu²⁺ s-au neutralizat la catod?",
      cer: [{ l: "N", u: U(21, ""), v: 3.75 }], indiciu: "Fiecare ion Cu²⁺ primește doi electroni.",
      rez: { seDa: [`${q("q")} = 1200&nbsp;C`, `${q("val")} = 2`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`N = ${fr(q("q"), `${q("val")}${q("e")}`)} = ${fr("1200", `2 × 1,6${p10(-19)}`)} = ${s("3,75", 21)}`], r: `N = ${s("3,75", 21)} ioni` } },
    { id: "p6", nivel: 3, text: `La electroliza soluției de CuSO₄ prin baie a trecut sarcina de 1200&nbsp;C. Masa molară a cuprului este 0,064&nbsp;kg/mol, iar numărul lui Avogadro, ${s("6,02", 23, "mol⁻¹")}. Determină masa unui ion de cupru și masa cuprului depus pe catod.`,
      cer: [{ l: sb("m", "0"), u: U(-25, "kg"), v: 1.063 }, { l: q("mdep"), u: "g", v: 0.3987 }], indiciu: "Masa unui ion este M/NA; numărul ionilor este q/(2e).",
      rez: { seDa: [`${q("q")} = 1200&nbsp;C`, `${q("Mm")} = 0,064&nbsp;kg/mol`, `${q("NA")} = ${s("6,02", 23, "mol⁻¹")}`, `${q("val")} = 2`], si: ["datele sunt în SI"], pasi: [`${sb("m", "0")} = ${fr(q("Mm"), q("NA"))} = ${fr("0,064", `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("1,06", -25, "kg")}`, `N = ${fr(q("q"), `2${q("e")}`)} = ${s("3,75", 21)}`, `${q("mdep")} = N${sb("m", "0")} = 3,75${p10(21)} × 1,063${p10(-25)}&nbsp;kg ≈ ${s("3,99", -4, "kg")} ≈ 0,40&nbsp;g`], r: `${sb("m", "0")} ≈ ${s("1,06", -25, "kg")}; ${q("mdep")} ≈ 0,40&nbsp;g (masa depusă este proporțională cu sarcina, vezi 6.8)` } }
  ]
};

/* ===================== 6.4 ===================== */
T["6-4"] = {
  intro: "Firele liniilor electrice aeriene nu sunt izolate: aerul dintre ele este un izolator bun. Totuși fulgerul străbate kilometri de aer, iar tuburile cu neon luminează. Afli cum devine gazul conductor și ce feluri de descărcări electrice în gaze se folosesc în practică.",
  invata: [
    { t: "p", h: `În condiții obișnuite gazele sunt <b>izolatoare</b>: ele sunt formate din molecule și atomi neutri. În aer concentrația electronilor liberi este de circa 10¹⁴ ori mai mică decât în metale. Trecerea curentului electric prin gaze se numește <b>descărcare electrică în gaze</b>.` },
    { t: "fig", id: "foto-discuri64", foto: "img/t64-discuri.webp", alt: "Două discuri de alamă încărcate, cu o lumânare aprinsă sub ele, legate la un electrometru", cap: "Flacăra ionizează aerul dintre două discuri încărcate. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 43.7, t: "Discurile încărcate", d: "Discurile au sarcini de semne opuse. Fără flacără, deviația acului electrometrului nu se schimbă mult timp: curentul lipsește.", k: ["disc"] },
        { x: 89.3, y: 81.0, t: "Electrometrul", d: "Când între discuri apare curent, discurile se descarcă și deviația acului scade.", k: ["electro"] },
        { x: 50.1, y: 68.8, t: "Flacăra", d: "Flacăra încălzește aerul. La ciocnirile dintre moleculele rapide unele pierd un electron și devin ioni pozitivi.", k: ["flac"] },
        { x: 49.7, y: 18.5, t: "Purtătorii de sarcină", d: "Ionii pozitivi merg spre discul negativ, iar electronii și ionii negativi spre discul pozitiv.", k: ["ioni"] }
      ] },
    { t: "def", titlu: "Ionizarea gazului", h: `<p><b>Ionizarea</b> este procesul în care molecula neutră pierde un electron și devine ion pozitiv. Factorul care o produce se numește <b>ionizator</b>: flacăra, lumina, radiațiile ultraviolete și X, razele cosmice, particulele radioactive.</p><p><b>Energia de ionizare</b> ${q("W0")} este energia minimă necesară pentru a scoate un electron dintr-o moleculă neutră. Purtătorii liberi din gaze sunt <b>electronii, ionii pozitivi și ionii negativi</b>. Procesul invers ionizării, <b>recombinarea</b>, este însoțit de emisie de lumină.</p>` },
    { t: "def", titlu: "Descărcarea neautonomă și autonomă", h: `<p>Descărcarea care se produce numai în prezența ionizatorului se numește <b>descărcare neautonomă</b>. Dacă descărcarea se menține și după încetarea acțiunii ionizatorului, ea se numește <b>descărcare autonomă</b>.</p>` },
    { t: "sim", nume: "descarcare" },
    { t: "stop", q: "Ionizatorul este oprit, iar tensiunea dintre electrozi este mică. Ce arată ampermetrul din circuitul tubului cu gaz?",
      opt: ["Un curent mare", "Practic zero", "Un curent care crește în timp", "Curentul de saturație"], c: 1,
      ex: "Fără ionizator și la tensiuni mici în gaz nu se formează purtători noi, deci curentul practic lipsește.",
      indiciu: "Gândește-te de unde ar veni purtătorii de sarcină." },
    { t: "p", h: `După presiunea gazului, forma electrozilor și intensitatea câmpului există mai multe feluri de descărcare autonomă.` },
    { t: "def", titlu: "Felurile descărcării autonome", h: `<p><b>Descărcarea luminescentă</b> are loc la presiuni mici: recombinarea intensă dă lumină a cărei culoare depinde de gaz (neonul roșie, argonul albastru-verzuie). Se folosește la reclame, la lămpile luminescente și la laserele cu gaz.</p><p><b>Descărcarea în scânteie</b> are loc la presiunea atmosferică între electrozi încărcați puternic: fulgerul este o scânteie uriașă.</p><p><b>Descărcarea în coroană</b> apare în câmpuri foarte neomogene, lângă vârfuri ascuțite, când intensitatea câmpului atinge circa 3·10⁶&nbsp;V/m.</p><p><b>Descărcarea în arc</b> se produce între electrozi apropiați, parcurși de un curent mare, la tensiuni mici: se folosește la sudare, la tăierea metalelor și în cuptoarele electrice.</p>` },
    { t: "fig", id: "foto-fulger64", foto: "img/t64-fulger.webp", alt: "Un fulger ramificat lovește noaptea în spatele unui oraș mic", cap: "Fulgerul: o scânteie uriașă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 52.9, t: "Canalul fulgerului", d: "Aerul din el se încălzește la circa 30&nbsp;000&nbsp;°C, de câteva ori mai mult decât suprafața Soarelui, și se dilată brusc. Așa apare tunetul.", k: ["c"] },
        { x: 41.7, y: 43.7, t: "Ramurile", d: "Descărcarea își caută drumul prin aerul ionizat, pas cu pas, de aceea fulgerul este ramificat.", k: ["r"] },
        { x: 51.3, y: 17.2, t: "Norul", d: "Partea de jos a norului are de obicei sarcină negativă. Tensiunea față de Pământ ajunge la zeci de milioane de volți.", k: ["n"] },
        { x: 35.0, y: 86.0, t: "Adăpostul", d: "În clădire ești în siguranță, departe de ferestre, prize și țevi. Nu te adăposti sub un copac izolat.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-neon64", foto: "img/t64-neon.webp", alt: "Trei tuburi luminoase pe un perete de cărămidă: unul portocaliu, unul albastru și unul roz", cap: "Tuburi cu descărcare luminescentă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 21.6, y: 50.0, t: "Neonul", d: "Dă o lumină roșie-portocalie. Presiunea gazului în tub este de circa o sută de ori mai mică decât cea atmosferică.", k: ["n"] },
        { x: 49.9, y: 38.4, t: "Argonul cu vapori de mercur", d: "Dă o lumină albastră.", k: ["a"] },
        { x: 79.5, y: 28.0, t: "Tubul cu luminofor", d: "Un strat depus pe dinăuntru schimbă culoarea luminii. Așa se obțin roz, alb, verde și alte culori.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-corona64", foto: "img/t64-corona.webp", alt: "Un izolator și un cablu gros noaptea, cu o strălucire violetă slabă în jurul pieselor metalice", cap: "Descărcarea în coroană pe o linie de înaltă tensiune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 51.9, t: "Coroana", d: "Lângă muchii și picături de apă câmpul este foarte intens și ionizează aerul. Se aude un sfârâit și se pierde energie.", k: ["c"] },
        { x: 51.3, y: 66.1, t: "Inelele metalice", d: "Forma lor rotunjită micșorează intensitatea câmpului și slăbește coroana.", k: ["i"] },
        { x: 36.5, y: 34.4, t: "Izolatorul", d: "Discurile lungesc drumul pe care l-ar putea urma curentul la suprafață, mai ales pe ploaie.", k: ["z"] },
        { x: 73.3, y: 66.1, t: "Stâlpul", d: "Nu te apropia de cabluri căzute: rămâi la cel puțin 10&nbsp;m și sună la 112.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-sudura64", foto: "img/t64-sudura.webp", alt: "Un sudor cu mască și mănuși; între electrod și plăcile de oțel arde un arc foarte luminos", cap: "Sudarea cu arc electric (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 76.1, t: "Arcul electric", d: "Are temperatura de câteva mii de grade și topește oțelul. Tensiunea este de numai 20–30&nbsp;V, dar curentul trece de 100&nbsp;A.", k: ["a"] },
        { x: 48.0, y: 31.1, t: "Masca", d: "Filtrul întunecat oprește radiația ultravioletă și lumina prea puternică. Fără mască ochii se pot arde în câteva secunde.", k: ["m"] },
        { x: 38.7, y: 64.8, t: "Electrodul", d: "Este legat la un pol al sursei, iar piesa la celălalt.", k: ["e"] },
        { x: 63.2, y: 56.9, t: "Scânteile", d: "Sunt picături de metal topit, nu descărcări electrice.", k: ["s"] }
      ] },
    { t: "p", h: `În <b>lămpile luminescente</b> descărcarea are loc în vapori de mercur și dă radiație ultravioletă. Aceasta cade pe un strat care acoperă tubul pe dinăuntru și îl face să emită lumină apropiată de cea a Soarelui. Lămpile consumă mai puțină energie decât becurile cu incandescență. Canalul fulgerului are diametrul de 10–25&nbsp;cm și lungimea de până la zeci de kilometri, curentul ajunge la sute de mii de amperi, iar încălzirea bruscă a aerului produce unda de șoc pe care o auzim ca tunet.` },
    { t: "def", titlu: "Plasma", h: `<p>Gazul ionizat în care sarcinile pozitive și negative au aceeași densitate, astfel încât în întregime este neutru, se numește <b>plasmă</b>. Plasma este considerată a patra stare a substanței: solidă → lichidă → gazoasă → plasmă.</p><p>Circa 99&nbsp;% din substanța Universului este plasmă: stelele, Soarele, nebuloasele, ionosfera Pământului.</p>` },
    { t: "fig", id: "foto-plasma64", foto: "img/t64-plasma.webp", alt: "Un glob de sticlă cu fire luminoase violete; degetele unei mâini ating sticla", cap: "Globul cu plasmă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 51.6, t: "Electrodul central", d: "Primește o tensiune alternativă de câteva mii de volți, cu frecvență mare, dar curentul este foarte mic.", k: ["e"] },
        { x: 44.6, y: 30.4, t: "Firele de plasmă", d: "Gazul rarefiat este ionizat numai de-a lungul lor. Recombinarea dă lumina.", k: ["f"] },
        { x: 64.7, y: 23.8, t: "Degetele", d: "Corpul omului conduce, de aceea câmpul este mai intens lângă degete și firele se adună acolo. Nu atinge globul dacă ai stimulator cardiac.", k: ["d"] }
      ] },
    { t: "ist", img: "img/savant-lazarenco.webp", sursa: "Fotografie", titlu: "Boris Lazarenco (1910–1979)", h: "Academician al Academiei de Științe a Moldovei, fondatorul școlii științifice de prelucrare a metalelor prin scântei electrice (electroeroziune) de la Institutul de Fizică Aplicată din Chișinău. Metoda folosește faptul că scânteia dintre electrozi apropiați deteriorează suprafața anodului." },
    { t: "ext", titlu: "Pentru curioși", h: "Înainte de furtuni sau în timpul lor, pe vârfurile catargelor și ale copacilor apar uneori coroane luminoase, numite focurile Sfântului Elm: este descărcarea în coroană în câmpul electric al atmosferei. Plasma cu temperaturi de zeci de milioane de kelvini este studiată pentru reacția termonucleară dirijată, o viitoare sursă de energie practic inepuizabilă." },
    { t: "fig", id: "foto-bujie64", foto: "img/t64-bujie.webp", alt: "O bujie de automobil cu o scânteie albastră între electrozi", cap: "Bujia unui motor cu benzină (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 83.7, y: 50.9, t: "Scânteia", d: "Aprinde amestecul de aer și vapori de benzină. Durează circa o miime de secundă.", k: ["s"] },
        { x: 29.8, y: 47.6, t: "Izolatorul de ceramică", d: "Rezistă la tensiuni de zeci de mii de volți și la temperaturi înalte.", k: ["i"] },
        { x: 81.1, y: 74.1, t: "Electrodul lateral", d: "Este legat la corpul motorului. Distanța până la electrodul central este sub 1&nbsp;mm.", k: ["e"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: descărcări electrice în jurul nostru</b> <table class="tab"><tr><th>Exemplul</th><th>Felul descărcării</th><th>Observație</th></tr><tr><td>Fulgerul</td><td>în scânteie</td><td>adăpostește-te în clădire sau în mașină, nu sub copaci</td></tr><tr><td>Bujia motorului cu benzină</td><td>în scânteie</td><td>aprinde amestecul de aer și vapori de benzină</td></tr><tr><td>Aparatul de sudură</td><td>în arc</td><td>nu privi arcul fără mască: radiația ultravioletă vatămă ochii</td></tr><tr><td>Reclamele cu neon</td><td>luminescentă</td><td>culoarea depinde de gazul din tub</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: scânteia de la clanță", enunt: `Iarna, când apropii degetul de clanță, scânteia sare de la 3&nbsp;mm. Aerul se străpunge la intensitatea câmpului de circa 3·10<sup>6</sup>&nbsp;V/m. Estimează tensiunea dintre deget și clanță, considerând câmpul omogen.`,
      seDa: [`<i>d</i> = 3&nbsp;mm`, `${q("E")} = 3·10<sup>6</sup>&nbsp;V/m`], si: [`<i>d</i> = 3·10<sup>−3</sup>&nbsp;m`],
      pasi: [`${q("U")} = ${q("E")}·<i>d</i> = 3·10<sup>6</sup> × 3·10<sup>−3</sup>&nbsp;V = 9000&nbsp;V`, `Tensiunea este mare, dar sarcina este foarte mică și descărcarea durează foarte puțin, de aceea simțim doar o înțepătură.`], r: `${q("U")} ≈ 9&nbsp;kV` },
    { t: "exemplu", titlu: "Problemă rezolvată: arcul de sudură", enunt: `Un arc de sudură arde la 25&nbsp;V și 120&nbsp;A. Ce putere are și câtă energie degajă într-un minut?`,
      seDa: [`${q("U")} = 25&nbsp;V`, `${q("I")} = 120&nbsp;A`, `${q("t")} = 1&nbsp;min`], si: [`${q("t")} = 60&nbsp;s`],
      pasi: [`${q("P")} = ${q("U")}${q("I")} = 25 × 120&nbsp;W = 3000&nbsp;W`, `<i>W</i> = ${q("P")}${q("t")} = 3000 × 60&nbsp;J = 1,8·10<sup>5</sup>&nbsp;J`, `Tensiunea este mică, dar curentul este foarte mare: energia topește metalul.`], r: `${q("P")} = 3&nbsp;kW; <i>W</i> = 180&nbsp;kJ` },
    { t: "exemplu", titlu: "Problemă rezolvată: bujia motorului", enunt: `Între electrozii unei bujii, aflați la 0,8&nbsp;mm, scânteia sare la 20&nbsp;kV. Ce intensitate are câmpul? O scânteie are energia de 0,05&nbsp;J. Ce putere cere bujia, dacă motorul dă 25 de scântei pe secundă?`,
      seDa: [`<i>d</i> = 0,8&nbsp;mm`, `<i>U</i> = 20&nbsp;kV`, `<i>W</i><sub>1</sub> = 0,05&nbsp;J`, `<i>N</i> = 25; <i>t</i> = 1&nbsp;s`], si: [`<i>d</i> = 8·10<sup>−4</sup>&nbsp;m`, `<i>U</i> = 2·10<sup>4</sup>&nbsp;V`],
      pasi: [`<i>E</i> = ${fr(`<i>U</i>`, `<i>d</i>`)} = ${fr(`2·10<sup>4</sup>`, `8·10<sup>−4</sup>`)}&nbsp;V/m = 2,5·10<sup>7</sup>&nbsp;V/m`, `Câmpul este de circa 8 ori mai mare decât cel la care se străpunge aerul obișnuit, fiindcă în cilindru gazul este comprimat și electronii nu au loc să se accelereze.`, `<i>P</i> = ${fr(`<i>N</i><i>W</i><sub>1</sub>`, `<i>t</i>`)} = 25 × 0,05&nbsp;W = 1,25&nbsp;W`], r: `<i>E</i> = 2,5·10<sup>7</sup>&nbsp;V/m; <i>P</i> = 1,25&nbsp;W` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce tubul cu neon are gaz rarefiat", enunt: `Ca să ionizeze o moleculă, un electron trebuie să primească între două ciocniri energia de 15,6&nbsp;eV. La presiunea atmosferică el parcurge între ciocniri circa 0,5&nbsp;μm, iar într-un tub cu presiunea de 1000 de ori mai mică, circa 0,5&nbsp;mm. Ce intensitate a câmpului este necesară în fiecare caz?`,
      seDa: [`<i>W</i> = 15,6&nbsp;eV`, `<i>λ</i><sub>1</sub> = 0,5&nbsp;μm`, `<i>λ</i><sub>2</sub> = 0,5&nbsp;mm`], si: [`<i>W</i> ≈ 2,5·10<sup>−18</sup>&nbsp;J`, `<i>λ</i><sub>1</sub> = 5·10<sup>−7</sup>&nbsp;m`, `<i>λ</i><sub>2</sub> = 5·10<sup>−4</sup>&nbsp;m`],
      pasi: [`Lucrul câmpului este <i>W</i> = <i>e</i><i>E</i><i>λ</i>, deci <i>E</i> = ${fr(`<i>W</i>`, `<i>e</i><i>λ</i>`)}.`, `<i>E</i><sub>1</sub> = ${fr(`2,5·10<sup>−18</sup>`, `1,6·10<sup>−19</sup> × 5·10<sup>−7</sup>`)}&nbsp;V/m ≈ 3,1·10<sup>7</sup>&nbsp;V/m`, `<i>E</i><sub>2</sub> = ${fr(`2,5·10<sup>−18</sup>`, `1,6·10<sup>−19</sup> × 5·10<sup>−4</sup>`)}&nbsp;V/m ≈ 3,1·10<sup>4</sup>&nbsp;V/m`, `În gazul rarefiat ajunge un câmp de 1000 de ori mai slab. Este o estimare: unii electroni zboară fără ciocniri mult mai departe decât media, de aceea aerul se străpunge deja la circa 3·10<sup>6</sup>&nbsp;V/m.`], r: `<i>E</i><sub>1</sub> ≈ 3,1·10<sup>7</sup>&nbsp;V/m; <i>E</i><sub>2</sub> ≈ 3,1·10<sup>4</sup>&nbsp;V/m` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât de departe este furtuna", enunt: `Vezi fulgerul, iar tunetul îl auzi după 6&nbsp;s. La ce distanță a lovit fulgerul? Viteza sunetului în aer este de 340&nbsp;m/s.`,
      seDa: [`<i>t</i> = 6&nbsp;s`, `<i>v</i> = 340&nbsp;m/s`], si: [`datele sunt în SI`],
      pasi: [`Lumina ajunge aproape instantaneu, deci întârzierea este timpul sunetului: <i>s</i> = <i>v</i><i>t</i> = 340 × 6&nbsp;m = 2040&nbsp;m.`, `Următorul fulger poate cădea lângă tine. Dacă între fulger și tunet trec mai puțin de 30&nbsp;s, adăpostește-te într-o clădire sau în mașină.`], r: `<i>s</i> ≈ 2&nbsp;km` },
    { t: "ret", titlu: "Reține", h: `<p>Gazele devin conductoare prin ionizare; purtătorii sunt electronii, ionii pozitivi și negativi. Descărcarea neautonomă există doar cu ionizator, cea autonomă se menține singură.</p><p>Descărcări autonome: luminescentă, în scânteie, în coroană, în arc. Gazul ionizat neutru în ansamblu este plasma.</p>` },
    { t: "marimi", lista: ["W0", "E", "U", "I"] },
    { t: "concepte", lista: ["descărcare electrică în gaze", "ionizarea", "ionizator", "energia de ionizare", "descărcare neautonomă", "descărcare autonomă", "descărcarea luminescentă", "descărcarea în scânteie", "descărcarea în coroană", "descărcarea în arc", "plasmă"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care sunt purtătorii liberi de sarcină în gaze?", opt: ["Doar electronii", "Electronii, ionii pozitivi și ionii negativi", "Golurile", "Moleculele neutre"], c: 1, ex: "La ionizare apar electroni și ioni pozitivi; unii electroni se alipesc la molecule neutre și formează ioni negativi." },
    { id: "q2", tip: "unic", text: "Prin ce se deosebește ionizarea gazelor de disocierea electrolitică?", opt: ["Nu se deosebesc", "La ionizare molecula pierde un electron, la disociere se desface în ioni de semne opuse", "Ionizarea are loc doar în lichide", "Disocierea cere un ionizator"], c: 1, ex: "La ionizare se rupe un electron de la moleculă; la disociere molecula se desface în doi ioni." },
    { id: "q3", tip: "af", text: "Descărcarea neautonomă se oprește când încetează acțiunea ionizatorului.", c: true, ex: "Adevărat: fără ionizator nu se formează purtători noi." },
    { id: "q4", tip: "unic", text: "La ce fel de descărcare se folosesc tuburile pentru reclame?", opt: ["În arc", "În scânteie", "Luminescentă", "În coroană"], c: 2, ex: "Descărcarea luminescentă are loc la presiuni mici, iar culoarea luminii depinde de gaz." },
    { id: "q5", tip: "unic", text: "Ce fel de descărcare este fulgerul?", opt: ["Luminescentă", "În scânteie", "În arc", "Neautonomă"], c: 1, ex: "Fulgerul și trăsnetul sunt descărcări în scânteie în atmosferă." },
    { id: "q6", tip: "mult", text: "Ce poate ioniza un gaz?", opt: ["Flacăra", "Radiațiile ultraviolete", "Razele cosmice", "Un magnet permanent"], c: [0, 1, 2], ex: "Magnetul nu dă moleculelor energia necesară ionizării." },
    { id: "q7", tip: "af", text: "Descărcarea autonomă în gaze este însoțită de emisia luminii datorită recombinării.", c: true, ex: "Adevărat: la recombinare energia se degajă de obicei sub formă de lumină." },
    { id: "q8", tip: "comp", text: "Starea gazului ionizat, neutru în ansamblu, se numește ___ .", c: ["plasmă", "plasma"], ex: "Plasma este considerată a patra stare a substanței." },
    { id: "q9", tip: "pot", text: "Potrivește descărcarea cu aplicația ei.", st: ["În arc", "Luminescentă", "În scânteie", "În coroană"], dr: ["Prelucrarea metalelor prin electroeroziune", "Focurile Sfântului Elm", "Sudarea metalelor", "Lămpile cu lumină de zi"], c: [2, 3, 0, 1], ex: "Arcul sudează, descărcarea luminescentă luminează, scânteia prelucrează suprafețele, coroana apare lângă vârfuri ascuțite." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Energia de ionizare a moleculei de azot este de 15,6&nbsp;eV. Exprimă această energie în jouli (1&nbsp;eV = 1,6·10⁻¹⁹&nbsp;J).",
      cer: [{ l: q("W0"), u: U(-18, "J"), v: 2.496 }], indiciu: "Înmulțește numărul de electronvolți cu 1,6·10⁻¹⁹ J.",
      rez: { seDa: [`${q("W0")} = 15,6&nbsp;eV`], si: [`1&nbsp;eV = ${s("1,6", -19, "J")}`], pasi: [`${q("W0")} = 15,6 × 1,6${p10(-19)}&nbsp;J ≈ ${s("2,5", -18, "J")}`], r: `${q("W0")} ≈ ${s("2,5", -18, "J")}` } },
    { id: "p2", nivel: 1, text: "Concentrația electronilor liberi în metale este de circa 10²⁹&nbsp;m⁻³. În aer, în condiții obișnuite, ea este de circa 10¹⁴ ori mai mică. Determină concentrația electronilor liberi în aer.",
      cer: [{ l: q("nc"), u: U(15, "m⁻³"), v: 1 }], indiciu: "Împarte concentrația din metal la 10¹⁴.",
      rez: { seDa: [`${sb("n", "m")} = 10<sup>29</sup>&nbsp;m⁻³`, "raportul este 10¹⁴"], si: ["datele sunt în SI"], pasi: [`${q("nc")} = ${fr("10<sup>29</sup>", "10<sup>14</sup>")}&nbsp;m⁻³ = 10<sup>15</sup>&nbsp;m⁻³`], r: `${q("nc")} ≈ 10<sup>15</sup>&nbsp;m⁻³` } },
    { id: "p3", nivel: 2, text: "Prin ce tensiune minimă trebuie accelerat un electron ca să poată ioniza o moleculă de azot cu energia de ionizare de 15,6&nbsp;eV?",
      cer: [{ l: q("U"), u: "V", v: 15.6 }], indiciu: "Câmpul efectuează asupra electronului lucrul eU, care devine energia lui cinetică.",
      rez: { seDa: [`${q("W0")} = 15,6&nbsp;eV`], si: [`${q("W0")} = 15,6 × 1,6${p10(-19)}&nbsp;J`], pasi: [`${q("e")}${q("U")} = ${q("W0")} ⇒ ${q("U")} = ${fr(q("W0"), q("e"))} = ${fr(`15,6 × 1,6${p10(-19)}`, `1,6${p10(-19)}`)}&nbsp;V = 15,6&nbsp;V`], r: `${q("U")} = 15,6&nbsp;V` } },
    { id: "p4", nivel: 2, text: "Aerul se străpunge când intensitatea câmpului atinge circa 3·10⁶&nbsp;V/m. Ce tensiune trebuie aplicată între două plăci paralele aflate la 2&nbsp;cm una de alta ca să sară o scânteie?",
      cer: [{ l: q("U"), u: "kV", v: 60 }], indiciu: "În câmpul omogen dintre plăci U = Ed.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("d")} = 2&nbsp;cm`], si: [`${q("d")} = 0,02&nbsp;m`], pasi: [`${q("U")} = ${q("E")}${q("d")} = 3${p10(6)} × 0,02&nbsp;V = ${s("6", 4, "V")} = 60&nbsp;kV`], r: `${q("U")} = 60&nbsp;kV` } },
    { id: "p5", nivel: 2, text: "Prin canalul unui fulger trece sarcina de 20&nbsp;C în 1&nbsp;ms, la o tensiune de 50&nbsp;MV. Determină intensitatea medie a curentului și energia eliberată.",
      cer: [{ l: q("I"), u: "kA", v: 20 }, { l: "W", u: U(9, "J"), v: 1 }], indiciu: "I = q/t; W = qU.",
      rez: { seDa: [`${q("q")} = 20&nbsp;C`, `${q("t")} = 1&nbsp;ms`, `${q("U")} = 50&nbsp;MV`], si: [`${q("t")} = 0,001&nbsp;s`, `${q("U")} = ${s("5", 7, "V")}`], pasi: [`${q("I")} = ${fr(q("q"), q("t"))} = ${fr("20", "0,001")}&nbsp;A = 20&nbsp;000&nbsp;A = 20&nbsp;kA`, `W = ${q("q")}${q("U")} = 20 × 5${p10(7)}&nbsp;J = ${s("1", 9, "J")}`], r: `${q("I")} = 20&nbsp;kA; W = 10<sup>9</sup>&nbsp;J` } },
    { id: "p6", nivel: 3, text: "O lampă luminescentă de 18&nbsp;W dă aceeași lumină ca un bec cu incandescență de 75&nbsp;W. Câtă energie se economisește în 30 de zile, dacă lampa funcționează câte 4&nbsp;h pe zi? Cât costă energia economisită la prețul de 2&nbsp;lei pentru 1&nbsp;kW·h?",
      cer: [{ l: "ΔW", u: "kW·h", v: 6.84 }, { l: "C", u: "lei", v: 13.68 }], indiciu: "Diferența puterilor înmulțită cu timpul total de funcționare.",
      rez: { seDa: [`${sb("P", "1")} = 75&nbsp;W`, `${sb("P", "2")} = 18&nbsp;W`, `${q("t")} = 30 × 4&nbsp;h`, "preț: 2 lei/(kW·h)"], si: ["energia se cere în kW·h, deci puterea în kW și timpul în ore"], pasi: [`${q("t")} = 120&nbsp;h; ΔP = 75 − 18 = 57&nbsp;W = 0,057&nbsp;kW`, `ΔW = ΔP · ${q("t")} = 0,057 × 120&nbsp;kW·h = 6,84&nbsp;kW·h`, "C = 6,84 × 2 lei = 13,68 lei"], r: "ΔW = 6,84 kW·h; C ≈ 13,7 lei" } }
  ]
};

/* ===================== 6.5 ===================== */
T["6-5"] = {
  intro: "Primele radiouri și televizoare, primele calculatoare au funcționat cu tuburi vidate. Afli cum poate trece curentul prin vid, unde nu există purtători de sarcină, cum funcționează dioda și trioda cu vid. Profilul real studiază și tubul cu fascicul de electroni, care desena imaginea pe ecranele vechi.",
  invata: [
    { t: "p", h: `<b>a. Emisia termoelectronică.</b> Căutând de ce se înnegrește pe dinăuntru balonul becului, Thomas Edison a introdus în bec, alături de filament, o placă metalică. Când placa era legată la polul pozitiv, iar filamentul incandescent la polul negativ, prin circuit trecea curent, deși placa și filamentul nu se atingeau. Fenomenul a putut fi explicat abia după descoperirea electronului (1897).` },
    { t: "fig", id: "foto-edison65", foto: "img/t65-edison.webp", alt: "Un bec vechi cu filament incandescent și o plăcuță metalică în interior", cap: "Becul cu placă al lui Edison (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.6, y: 22.5, t: "Filamentul incandescent", d: "Emite electroni când este încălzit.", k: ["f"] },
        { x: 50.0, y: 42.3, t: "Placa metalică", d: "Nu atinge filamentul. Dacă este legată la plus, atrage electronii și prin circuit trece curent.", k: ["p"] },
        { x: 58.0, y: 34.4, t: "Balonul de sticlă", d: "Aerul este scos, altfel filamentul ar arde. Se înnegrește cu timpul, pentru că pe sticlă se depune substanță evaporată din filament.", k: ["s"] },
        { x: 60.9, y: 66.1, t: "Bornele", d: "Două sunt pentru filament, a treia pentru placă.", k: ["b"] }
      ] },
    { t: "def", titlu: "Emisia termoelectronică", h: `<p>Ca să iasă din metal, electronul trebuie să învingă atracția ionilor pozitivi: lucrul minim necesar se numește <b>lucru de extracție</b> ${q("Lex")}. La încălzire unii electroni capătă energii cinetice mai mari decât lucrul de extracție și părăsesc metalul.</p><p>Emisia electronilor de către metalele încălzite se numește <b>emisie termoelectronică</b> (efectul Edison). Ea furnizează purtătorii de sarcină pentru curentul în vid.</p>` },
    { t: "p", h: `Emisia termoelectronică seamănă cu evaporarea lichidului. Metalul care pierde electroni se încarcă pozitiv și îi atrage înapoi: lângă metal se formează un <b>nor electronic</b>. Unii electroni din nor se întorc, alții ies, și se stabilește un echilibru dinamic. La temperaturi mai înalte norul este mai dens.` },
    { t: "fig", id: "foto-dioda65", foto: "img/t65-dioda.webp", alt: "O diodă cu vid cu filament incandescent, nor de electroni și placa anodului; dedesubt, simbolul ei", cap: "Dioda cu vid și simbolul ei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 33.1, t: "Tubul vidat", d: "În tub aerul a fost scos, deci nu există molecule care să fie ionizate. Purtătorii sunt doar electronii emiși de catod.", k: ["tub"] },
        { x: 76.6, y: 43.7, t: "Anodul", d: "Placa metalică A. Când potențialul lui este mai mare decât al catodului, el atrage electronii din nor.", k: ["anod"] },
        { x: 22.3, y: 50.3, t: "Catodul", d: "Filamentul C, încălzit de o sursă separată până la circa 1000 °C, emite electroni.", k: ["catod"] },
        { x: 41.7, y: 60.8, t: "Norul electronic", d: "Electronii emiși rămân lângă catod. Tensiunea directă îi trimite spre anod.", k: ["nor"] },
        { x: 41.7, y: 86.0, t: "Simbolul diodei cu vid", d: "Anodul este desenat ca o bară, iar catodul ca un filament.", k: ["simb"] }
      ] },
    { t: "def", titlu: "Dioda cu vid", h: `<p><b>Dioda cu vid</b> (Fleming, 1904) este un tub vidat cu doi electrozi: <b>catodul</b> încălzit, care emite electroni, și <b>anodul</b>.</p><p>Dacă potențialul anodului este mai mare decât al catodului (tensiune directă), electronii din nor sunt atrași de anod și prin diodă trece curent. La tensiune inversă anodul respinge electronii și curentul nu trece. Dioda cu vid lasă curentul să treacă <b>doar într-un sens</b>.</p>` },
    { t: "fig", id: "foto-lampa65", foto: "img/t65-lampa.webp", alt: "O lampă electronică de sticlă cu cilindrul metalic al anodului și catodul care luminează portocaliu", cap: "O lampă electronică de radio (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 51.6, t: "Anodul", d: "Cilindrul metalic închis la culoare. Înconjoară catodul, ca să adune electronii din toate părțile.", k: ["a"] },
        { x: 50.0, y: 28.6, t: "Catodul", d: "Luminează portocaliu, fiindcă este încălzit la aproape 1000&nbsp;°C.", k: ["c"] },
        { x: 59.5, y: 50.3, t: "Vidul", d: "Presiunea este de sute de milioane de ori mai mică decât cea atmosferică: electronul zboară până la anod fără să ciocnească molecule.", k: ["s"] },
        { x: 55.1, y: 95.2, t: "Piciorușele", d: "Fac legătura cu circuitul. O lampă arsă se scoate din soclu și se înlocuiește.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-grafic65", foto: "img/t41-fond.webp", alt: "Curentul diodei cu vid crește cu tensiunea până la saturație, care este mai mare la temperatura T₂", cap: "Caracteristica diodei cu vid pentru două temperaturi ale catodului, T₂ > T₁. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 80.4, y: 60.8, t: "Temperatura T₁", d: "La temperatura mai joasă a catodului curentul de saturație este mai mic.", k: ["t1"] },
        { x: 80.4, y: 33.1, t: "Temperatura T₂", d: "La temperatura mai înaltă catodul emite mai mulți electroni pe secundă: curentul de saturație crește.", k: ["t2"] },
        { x: 46.1, y: 51.9, t: "Curentul de saturație", d: "Când toți electronii emiși într-o secundă ajung la anod, curentul nu mai crește la mărirea tensiunii.", k: ["sat"] },
        { x: 8.2, y: 86.0, t: "Tensiunea nulă și inversă", d: "La tensiune nulă trece un curent mic: cei mai rapizi electroni ajung singuri la anod. Curentul se anulează la o tensiune inversă mică.", k: ["neg"] }
      ] },
    { t: "p", h: `La creșterea tensiunii directe tot mai mulți electroni ajung la anod, norul se rărește și emisia este înlesnită: curentul crește mai repede decât proporțional cu tensiunea, deci <b>legea lui Ohm nu se respectă</b>. Când toți electronii emiși într-o secundă ajung la anod, curentul atinge valoarea de <b>saturație</b> ${q("Isat")}, care crește cu temperatura catodului. Catodul acoperit cu oxizi de bariu, calciu sau stronțiu are lucrul de extracție mai mic și funcționează la temperaturi mai joase.` },
    { t: "sim", nume: "diodaVid" },
    { t: "stop", q: "Cum poate fi mărit curentul de saturație al unei diode cu vid?",
      opt: ["Mărind tensiunea anodică", "Încălzind mai tare catodul", "Inversând polaritatea", "Nu poate fi mărit"], c: 1,
      ex: "La temperatură mai înaltă catodul emite mai mulți electroni pe secundă, deci curentul de saturație crește.",
      indiciu: "Curentul de saturație depinde de numărul de electroni emiși într-o secundă." },
    { t: "def", titlu: "Trioda", h: `<p><b>Trioda</b> are un al treilea electrod, <b>grila</b>: o spirală sau o plasă fină, așezată între catod și anod, aproape de catod. Dacă potențialul grilei este mai mare decât al catodului, electronii sunt accelerați și curentul prin tub crește mult; dacă este mai mic, electronii sunt frânați și curentul scade.</p><p>O variație mică a potențialului grilei produce o variație mare a curentului anodic: trioda <b>amplifică</b> semnalele electrice.</p>` },
    { t: "fig", id: "foto-trioda65", foto: "img/t65-trioda.webp", alt: "Interiorul unei lămpi electronice: catodul alb, grila în formă de spirală și anodul metalic", cap: "O triodă tăiată, ca să i se vadă interiorul (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51.3, y: 51.6, t: "Catodul", d: "Tubul alb este acoperit cu oxizi care emit ușor electroni. În interiorul lui se află firul de încălzire.", k: ["c"] },
        { x: 44.6, y: 39.7, t: "Grila", d: "Spirala subțire lasă electronii să treacă printre spire. Potențialul ei hotărăște câți ajung la anod.", k: ["g"] },
        { x: 46.1, y: 66.1, t: "Anodul", d: "Cilindrul metalic, aici tăiat pe jumătate, adună electronii.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-amplificator65", foto: "img/t65-amplificator.webp", alt: "Un amplificator cu patru lămpi electronice care luminează portocaliu", cap: "Un amplificator audio cu lămpi (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 35.7, t: "Lămpile", d: "Semnalul slab de la chitară sau de la pick-up ajunge pe grilă și comandă curentul mare din circuitul anodului.", k: ["l"] },
        { x: 77.4, y: 37.0, t: "Transformatoarele", d: "Dau tensiunile de sute de volți pentru anozi și potrivesc amplificatorul cu difuzorul.", k: ["t"] },
        { x: 29.8, y: 55.6, t: "Căldura", d: "Mare parte din energie se pierde la încălzirea catozilor. De aceea lămpile au fost înlocuite de tranzistoare.", k: ["r"] },
        { x: 52.1, y: 74.1, t: "Reglajele", d: "Butoanele rotesc potențiometre, ca cele din tema 5.5.", k: ["b"] }
      ] },
    { t: "p", h: `Tuburile cu vid au stat la baza radioelectronicii de la începutul secolului XX. După inventarea tranzistorului (tema 6.7) ele au fost înlocuite treptat cu elemente semiconductoare, mai mici, care nu au nevoie de energie pentru încălzirea catodului. Tuburile se folosesc încă acolo unde trec curenți mari, care ar distruge semiconductoarele, de exemplu în emițătoarele posturilor de radio și televiziune.` },
    { t: "p", real: true, h: `<b>b. Tubul cu fascicul electronic.</b> La presiuni foarte joase Johann Hittorf (1869) și William Crookes au observat că din catod iese o radiație care face să lumineze pereții tubului: <b>razele catodice</b>. Ele apasă asupra corpurilor și le încălzesc, produc raze X la frânare, fac să lumineze substanțele fluorescente și sunt deviate de câmpurile electrice și magnetice. După 1897 s-a stabilit că razele catodice sunt un <b>fascicul de electroni</b>.` },
    { t: "fig", real: true, id: "foto-crt65", foto: "img/t41-fond.webp", alt: "Tubul cu fascicul electronic: tunul, plăcile de deviere, fasciculul și ecranul fluorescent", cap: "Schema tubului cu fascicul electronic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 39.7, t: "Tunul electronic", d: "Filamentul F încălzește catodul C, care emite electroni. Electrodul modulator Em reglează numărul lor, iar anozii A₁ și A₂ îi accelerează și îi focalizează.", k: ["tun"] },
        { x: 31.2, y: 66.1, t: "Plăcile de deviere verticală", d: "Electronii sunt atrași de placa cu potențialul mai mare: fasciculul se mută în sus sau în jos.", k: ["pv"] },
        { x: 53.6, y: 45.0, t: "Plăcile de deviere orizontală", d: "A doua pereche de plăci mută fasciculul spre stânga sau spre dreapta.", k: ["po"] },
        { x: 67.0, y: 33.1, t: "Fasciculul", d: "Electronii rapizi zboară în linie dreaptă după ce ies din spațiul dintre plăci.", k: ["fas"] },
        { x: 84.8, y: 74.1, t: "Ecranul", d: "Ecranul este acoperit pe dinăuntru cu o substanță fluorescentă. Unde cade fasciculul apare spotul luminos Sp.", k: ["ecran"] }
      ] },
    { t: "def", real: true, titlu: "Tubul cu fascicul electronic", h: `<p>Filamentul, catodul, electrodul modulator și anozii formează <b>tunul electronic</b>, care produce un fascicul îngust de electroni rapizi. Două perechi de <b>plăci de deviere</b> mută fasciculul pe verticală și pe orizontală, iar pe <b>ecranul</b> fluorescent apare un spot luminos.</p><p>Parcurgând ecranul cu intensități diferite, spotul desenează imaginea: așa funcționau cinescoapele televizoarelor, monitoarele vechi și osciloscoapele. Tuburile color au trei tunuri electronice, pentru roșu, verde și albastru.</p>` },
    { t: "fig", real: true, id: "foto-cinescop65", foto: "img/t65-cinescop.webp", alt: "Un tub de televizor cu gâtul subțire de sticlă, conul lat și ecranul în dreapta", cap: "Tubul unui televizor vechi, văzut din lateral (imagine ilustrativă, fasciculul este desenat). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.6, y: 43.7, t: "Tunul electronic", d: "Se află în gâtul tubului și produce fasciculul de electroni.", k: ["t"] },
        { x: 43.9, y: 39.7, t: "Locul bobinelor", d: "La televizoare fasciculul este deviat cu bobine magnetice puse în jurul gâtului, nu cu plăci. Plăcile se folosesc la osciloscoape.", k: ["b"] },
        { x: 63.2, y: 42.3, t: "Conul", d: "Este acoperit pe dinăuntru cu un strat conductor legat la tensiunea înaltă.", k: ["c"] },
        { x: 57.3, y: 17.2, t: "Contactul de înaltă tensiune", d: "Aici se aplică 15–25&nbsp;kV. Nu desface un televizor vechi: tubul poate rămâne încărcat mult timp după oprire.", k: ["k"] },
        { x: 79.6, y: 55.6, t: "Ecranul", d: "Sticla este groasă, ca să reziste la presiunea atmosferică și să oprească razele X slabe.", k: ["e"] }
      ] },
    { t: "sim", real: true, nume: "tubCatodic" },
    { t: "ist", img: "img/savant-edison.webp", sursa: "Portret ilustrativ", titlu: "Thomas Alva Edison (1847–1931)", h: "Inventator american. A perfecționat becul cu incandescență, a construit fonograful și primele centrale electrice. Studiind înnegrirea becurilor, a observat curentul electric în vid, numit apoi efectul Edison." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde mai lucrează tuburile vidate</b> <table class="tab"><tr><th>Dispozitivul</th><th>Ce tub are</th><th>La ce folosește</th></tr><tr><td>Cuptorul cu microunde</td><td>magnetronul</td><td>produce microundele care încălzesc mâncarea</td></tr><tr><td>Aparatul de radiografie</td><td>tubul de raze X</td><td>electronii accelerați lovesc anodul și apar raze X</td></tr><tr><td>Amplificatorul de chitară</td><td>triode și alte lămpi</td><td>amplifică semnalul; muzicienii îi apreciază sunetul</td></tr><tr><td>Televizorul vechi</td><td>tubul cu fascicul de electroni</td><td>desena imaginea pe ecran</td></tr><tr><td>Microscopul electronic</td><td>tun electronic și lentile magnetice</td><td>arată viruși și chiar atomi, prea mici pentru microscopul optic</td></tr></table>` },
    { t: "fig", id: "foto-razex65", foto: "img/t65-razex.webp", alt: "Un balon de sticlă cu un catod mic în stânga și un disc metalic înclinat în dreapta", cap: "Un tub de raze X (imagine ilustrativă, electronii și razele sunt desenate). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43.9, y: 58.2, t: "Catodul", d: "Filamentul încălzit emite electroni. Curentul lui de încălzire reglează câte raze X se produc.", k: ["c"] },
        { x: 55.1, y: 42.3, t: "Anodul", d: "Discul din wolfram oprește brusc electronii. Aproape 99&nbsp;% din energie devine căldură și numai 1&nbsp;% raze X.", k: ["a"] },
        { x: 75.1, y: 43.7, t: "Rotorul", d: "În tuburile medicale anodul se rotește, ca să nu se topească într-un singur loc.", k: ["r"] },
        { x: 63.7, y: 73.5, t: "Razele X", d: "Ies într-o parte. Medicul stă după un perete cu plumb, iar pacientul primește o doză cât mai mică.", k: ["x"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: tubul de raze X", enunt: `Într-un aparat de radiografie electronii sunt accelerați de tensiunea de 60&nbsp;kV, iar curentul prin tub este de 5&nbsp;mA. Ce energie are electronul când lovește anodul? Ce putere primește anodul?`,
      seDa: [`${q("U")} = 60&nbsp;kV`, `${q("I")} = 5&nbsp;mA`, `${q("e")} = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`${q("U")} = 6·10<sup>4</sup>&nbsp;V`, `${q("I")} = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`<i>E</i><sub>c</sub> = ${q("e")}${q("U")} = 1,6·10<sup>−19</sup> × 6·10<sup>4</sup>&nbsp;J = 9,6·10<sup>−15</sup>&nbsp;J = 60&nbsp;keV`, `${q("P")} = ${q("U")}${q("I")} = 6·10<sup>4</sup> × 5·10<sup>−3</sup>&nbsp;W = 300&nbsp;W`, `Aproape toată această putere devine căldură, de aceea anodul se face din metal greu fuzibil.`], r: `<i>E</i><sub>c</sub> = 9,6·10<sup>−15</sup>&nbsp;J; ${q("P")} = 300&nbsp;W` },
    { t: "exemplu", titlu: "Problemă rezolvată: câți electroni la o radiografie?", enunt: `O radiografie durează 0,1&nbsp;s, la un curent de 5&nbsp;mA prin tub. Câți electroni ajung la anod în acest timp?`,
      seDa: [`<i>t</i> = 0,1&nbsp;s`, `${q("I")} = 5&nbsp;mA`, `${q("e")} = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`${q("I")} = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`${q("q")} = ${q("I")}<i>t</i> = 5·10<sup>−3</sup> × 0,1&nbsp;C = 5·10<sup>−4</sup>&nbsp;C`, `${q("Ne")} = ${fr(`${q("q")}`, `${q("e")}`)} = ${fr(`5·10<sup>−4</sup>`, `1,6·10<sup>−19</sup>`)} ≈ 3,1·10<sup>15</sup>`], r: `${q("Ne")} ≈ 3,1·10<sup>15</sup>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât de repede zboară electronii", enunt: `Într-o diodă cu vid tensiunea dintre catod și anod este de 100&nbsp;V. Cu ce viteză ajunge la anod un electron care a părăsit catodul aproape fără viteză? Masa electronului este de 9,1·10<sup>−31</sup>&nbsp;kg.`,
      seDa: [`<i>U</i> = 100&nbsp;V`, `<i>e</i> = 1,6·10<sup>−19</sup>&nbsp;C`, `<i>m</i> = 9,1·10<sup>−31</sup>&nbsp;kg`], si: [`datele sunt în SI`],
      pasi: [`Lucrul câmpului devine energie cinetică: <i>e</i><i>U</i> = ${fr(`<i>m</i><i>v</i><sup>2</sup>`, `2`)}.`, `<i>v</i><sup>2</sup> = ${fr(`2<i>e</i><i>U</i>`, `<i>m</i>`)} = ${fr(`2 × 1,6·10<sup>−19</sup> × 100`, `9,1·10<sup>−31</sup>`)} ≈ 3,5·10<sup>13</sup>`, `<i>v</i> ≈ 5,9·10<sup>6</sup>&nbsp;m/s`, `Sunt aproape 6000&nbsp;km/s! În vid nu există molecule care să frâneze electronii.`], r: `<i>v</i> ≈ 5,9·10<sup>6</sup>&nbsp;m/s` },
    { t: "exemplu", titlu: "Problemă rezolvată: de câte ori amplifică trioda", enunt: `Când tensiunea grilei crește cu 0,2&nbsp;V, curentul anodic al unei triode crește cu 1&nbsp;mA. Curentul trece printr-un rezistor de 10&nbsp;kΩ. Cu cât se schimbă tensiunea pe rezistor? De câte ori este amplificat semnalul?`,
      seDa: [`Δ<i>U</i><sub>g</sub> = 0,2&nbsp;V`, `Δ<i>I</i> = 1&nbsp;mA`, `<i>R</i> = 10&nbsp;kΩ`], si: [`Δ<i>I</i> = 10<sup>−3</sup>&nbsp;A`, `<i>R</i> = 10<sup>4</sup>&nbsp;Ω`],
      pasi: [`Δ<i>U</i> = <i>R</i>·Δ<i>I</i> = 10<sup>4</sup> × 10<sup>−3</sup>&nbsp;V = 10&nbsp;V`, `<i>k</i> = ${fr(`Δ<i>U</i>`, `Δ<i>U</i><sub>g</sub>`)} = ${fr(`10`, `0,2`)} = 50`, `Energia în plus vine de la sursa din circuitul anodului, nu de la grilă: grila doar comandă curentul.`], r: `Δ<i>U</i> = 10&nbsp;V; <i>k</i> = 50` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: spotul de pe ecranul osciloscopului", enunt: `Electronii, accelerați de tensiunea de 2&nbsp;kV, trec printre două plăci orizontale lungi de 4&nbsp;cm, aflate la 1&nbsp;cm una de alta. Pe plăci sunt 50&nbsp;V, iar ecranul se află la 20&nbsp;cm de mijlocul plăcilor. Cu cât se deplasează spotul?`,
      seDa: [`<i>U</i><sub>0</sub> = 2&nbsp;kV; <i>U</i> = 50&nbsp;V`, `<i>l</i> = 4&nbsp;cm; <i>d</i> = 1&nbsp;cm`, `<i>L</i> = 20&nbsp;cm`], si: [`<i>U</i><sub>0</sub> = 2000&nbsp;V`, `<i>l</i> = 0,04&nbsp;m; <i>d</i> = 0,01&nbsp;m`, `<i>L</i> = 0,2&nbsp;m`],
      pasi: [`La intrarea între plăci: <i>m</i><i>v</i><sub>0</sub><sup>2</sup> = 2<i>e</i><i>U</i><sub>0</sub>. Între plăci electronul primește pe verticală viteza <i>v</i><sub>y</sub> = <i>a</i><i>t</i> = ${fr(`<i>e</i><i>U</i>`, `<i>m</i><i>d</i>`)}·${fr(`<i>l</i>`, `<i>v</i><sub>0</sub>`)}.`, `tg α = ${fr(`<i>v</i><sub>y</sub>`, `<i>v</i><sub>0</sub>`)} = ${fr(`<i>U</i><i>l</i>`, `2<i>d</i><i>U</i><sub>0</sub>`)} = ${fr(`50 × 0,04`, `2 × 0,01 × 2000`)} = 0,05`, `<i>y</i> = <i>L</i>·tg α = 0,2 × 0,05&nbsp;m = 0,01&nbsp;m`, `Masa și sarcina electronului s-au simplificat. Deplasarea este proporțională cu tensiunea <i>U</i>, de aceea osciloscopul poate măsura tensiuni.`], r: `<i>y</i> = 1&nbsp;cm` },
    { t: "ret", titlu: "Reține", h: `<p>În vid purtătorii de sarcină sunt electronii emiși de catodul încălzit (emisia termoelectronică). Dioda cu vid conduce într-un singur sens; curentul ei nu respectă legea lui Ohm și ajunge la saturație. Trioda amplifică semnalele.</p><p>Profilul real: tubul cu fascicul electronic are tunul electronic, plăcile de deviere și ecranul fluorescent.</p>` },
    { t: "marimi", lista: ["Lex", "Isat", "U", "I", "e", "me"] },
    { t: "concepte", lista: ["lucru de extracție", "emisie termoelectronică", "nor electronic", "dioda cu vid", "saturație", "trioda", "grila", "razele catodice", "tunul electronic", "plăci de deviere"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "În ce constă emisia termoelectronică?", opt: ["Emisia de lumină de către un metal încălzit", "Emisia de electroni de către un metal încălzit", "Ionizarea gazului de o flacără", "Descompunerea moleculelor în ioni"], c: 1, ex: "La încălzire unii electroni capătă energie mai mare decât lucrul de extracție și ies din metal." },
    { id: "q2", tip: "unic", text: "Cum se numește lucrul minim necesar pentru a scoate un electron din metal?", opt: ["Energie de ionizare", "Lucru de extracție", "Tensiune electromotoare", "Lucrul forțelor secundare"], c: 1, ex: "Lucrul de extracție depinde de natura metalului." },
    { id: "q3", tip: "af", text: "Prin dioda cu vid curentul trece în ambele sensuri.", c: false, ex: "Fals. La tensiune inversă anodul respinge electronii și curentul nu trece." },
    { id: "q4", tip: "unic", text: "De ce curentul prin dioda cu vid nu crește peste valoarea de saturație?", opt: ["Anodul se topește", "Toți electronii emiși într-o secundă ajung deja la anod", "Tensiunea scade", "Catodul se răcește"], c: 1, ex: "Curentul este limitat de numărul electronilor emiși de catod într-o secundă." },
    { id: "q5", tip: "af", text: "Curentul prin dioda cu vid respectă legea lui Ohm.", c: false, ex: "Fals. Până la saturație curentul crește mai repede decât tensiunea, apoi rămâne constant." },
    { id: "q6", tip: "unic", text: "Ce rol are grila triodei?", opt: ["Încălzește catodul", "Reglează curentul prin tub și permite amplificarea semnalelor", "Emite electroni", "Absoarbe razele X"], c: 1, ex: "O variație mică a potențialului grilei schimbă mult curentul prin tub." },
    { id: "q7", tip: "mult", text: "Ce avantaje au elementele semiconductoare față de tuburile cu vid?", opt: ["Dimensiuni mai mici", "Nu au nevoie de încălzirea catodului", "Consumă mai puțină energie", "Suportă curenți oricât de mari"], c: [0, 1, 2], ex: "Tuburile cu vid se păstrează tocmai acolo unde curenții mari distrug semiconductoarele." },
    { id: "q8", tip: "unic", real: true, text: "Ce sunt razele catodice?", opt: ["Radiație electromagnetică", "Un fascicul de electroni", "Un fascicul de ioni pozitivi", "Raze X"], c: 1, ex: "După descoperirea electronului s-a stabilit că razele catodice sunt electroni emiși de catod." },
    { id: "q9", tip: "unic", real: true, text: "Placa de sus a perechii de deviere verticală are potențialul mai mare. Încotro se mută spotul pe ecran?", opt: ["În sus", "În jos", "Spre dreapta", "Nu se mută"], c: 0, ex: "Electronii, având sarcină negativă, sunt atrași de placa cu potențialul mai mare." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Curentul de saturație al unei diode cu vid este de 10&nbsp;mA. Câți electroni emite catodul într-o secundă?",
      cer: [{ l: "N", u: U(16, ""), v: 6.25 }], indiciu: "La saturație toți electronii emiși ajung la anod: N = It/e.",
      rez: { seDa: [`${q("Isat")} = 10&nbsp;mA`, `${q("t")} = 1&nbsp;s`, `${q("e")} = ${EL}`], si: [`${q("Isat")} = 0,01&nbsp;A`], pasi: [`N = ${fr(`${q("Isat")}${q("t")}`, q("e"))} = ${fr("0,01 × 1", `1,6${p10(-19)}`)} = ${s("6,25", 16)}`], r: `N = ${s("6,25", 16)} electroni pe secundă` } },
    { id: "p2", nivel: 2, text: `Electronul pornește din repaus de la catodul unei diode și este accelerat de tensiunea de 100&nbsp;V. Determină energia lui cinetică și viteza cu care ajunge la anod (me = ${s("9,1", -31, "kg")}).`,
      cer: [{ l: "E<sub>c</sub>", u: U(-17, "J"), v: 1.6 }, { l: q("v"), u: U(6, "m/s"), v: 5.93 }], indiciu: "Lucrul câmpului eU devine energie cinetică: mv²/2 = eU.",
      rez: { seDa: [`${q("U")} = 100&nbsp;V`, `${q("e")} = ${EL}`, `${q("me")} = ${s("9,1", -31, "kg")}`], si: ["datele sunt în SI"], pasi: [`E<sub>c</sub> = ${q("e")}${q("U")} = 1,6${p10(-19)} × 100&nbsp;J = ${s("1,6", -17, "J")}`, `${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("me")))} = ${rad(fr(`2 × 1,6${p10(-17)}`, `9,1${p10(-31)}`))}&nbsp;m/s ≈ ${s("5,93", 6, "m/s")}`], r: `E<sub>c</sub> = ${s("1,6", -17, "J")}; ${q("v")} ≈ ${s("5,9", 6, "m/s")}` } },
    { id: "p3", nivel: 2, text: "O diodă cu vid funcționează la saturație, cu un curent de 20&nbsp;mA la tensiunea anodică de 200&nbsp;V. Ce putere primește anodul și câtă căldură se degajă în el într-un minut?",
      cer: [{ l: q("P"), u: "W", v: 4 }, { l: q("Qj"), u: "J", v: 240 }], indiciu: "Energia electronilor care lovesc anodul se transformă în căldură: P = UI.",
      rez: { seDa: [`${q("I")} = 20&nbsp;mA`, `${q("U")} = 200&nbsp;V`, `${q("t")} = 1&nbsp;min`], si: [`${q("I")} = 0,02&nbsp;A`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("P")} = ${q("U")}${q("I")} = 200 × 0,02&nbsp;W = 4&nbsp;W`, `${q("Qj")} = ${q("P")}${q("t")} = 4 × 60&nbsp;J = 240&nbsp;J`], r: `${q("P")} = 4&nbsp;W; ${q("Qj")} = 240&nbsp;J` } },
    { id: "p4", nivel: 2, text: `Lucrul de extracție al electronului din wolfram este de 4,5&nbsp;eV. Exprimă-l în jouli și află viteza minimă pe care trebuie s-o aibă electronul în metal, perpendicular pe suprafață, ca să poată ieși (me = ${s("9,1", -31, "kg")}).`,
      cer: [{ l: q("Lex"), u: U(-19, "J"), v: 7.2 }, { l: q("v"), u: U(6, "m/s"), v: 1.258 }], indiciu: "Energia cinetică a electronului trebuie să fie cel puțin egală cu lucrul de extracție.",
      rez: { seDa: [`${q("Lex")} = 4,5&nbsp;eV`, `${q("me")} = ${s("9,1", -31, "kg")}`], si: [`${q("Lex")} = 4,5 × 1,6${p10(-19)}&nbsp;J = ${s("7,2", -19, "J")}`], pasi: [`${fr(`${q("me")}${q("v")}<sup>2</sup>`, "2")} = ${q("Lex")} ⇒ ${q("v")} = ${rad(fr(`2${q("Lex")}`, q("me")))} = ${rad(fr(`2 × 7,2${p10(-19)}`, `9,1${p10(-31)}`))}&nbsp;m/s ≈ ${s("1,26", 6, "m/s")}`], r: `${q("Lex")} = ${s("7,2", -19, "J")}; ${q("v")} ≈ ${s("1,26", 6, "m/s")}` } },
    { id: "p5", nivel: 3, real: true, text: `În tunul electronic al unui tub electronii pornesc din repaus și sunt accelerați de tensiunea de 2&nbsp;kV. Cu ce viteză ies din tun și în cât timp parcurg distanța de 30&nbsp;cm până la ecran (me = ${s("9,1", -31, "kg")})?`,
      cer: [{ l: q("v"), u: U(7, "m/s"), v: 2.652 }, { l: q("t"), u: U(-8, "s"), v: 1.131 }], indiciu: "mv²/2 = eU; după tun mișcarea este uniformă.",
      rez: { seDa: [`${q("U")} = 2&nbsp;kV`, "s = 30 cm", `${q("me")} = ${s("9,1", -31, "kg")}`], si: [`${q("U")} = 2000&nbsp;V`, "s = 0,3 m"], pasi: [`${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("me")))} = ${rad(fr(`2 × 1,6${p10(-19)} × 2000`, `9,1${p10(-31)}`))}&nbsp;m/s ≈ ${s("2,65", 7, "m/s")}`, `${q("t")} = ${fr("s", q("v"))} = ${fr("0,3", `2,65${p10(7)}`)}&nbsp;s ≈ ${s("1,13", -8, "s")}`], r: `${q("v")} ≈ ${s("2,65", 7, "m/s")}; ${q("t")} ≈ ${s("1,1", -8, "s")}` } },
    { id: "p6", nivel: 3, real: true, text: `Un electron cu viteza de ${s("2,65", 7, "m/s")} intră paralel cu plăcile de deviere, lungi de 4&nbsp;cm și aflate la 1&nbsp;cm una de alta. Între plăci tensiunea este de 50&nbsp;V. Cu cât se deplasează electronul perpendicular pe plăci până iese dintre ele (me = ${s("9,1", -31, "kg")})?`,
      cer: [{ l: "y", u: "mm", v: 1.0 }], indiciu: "Accelerația a = eU/(md); timpul t = l/v; deplasarea y = at²/2.",
      rez: { seDa: [`${q("v")} = ${s("2,65", 7, "m/s")}`, `${q("lf")} = 4&nbsp;cm`, `${q("d")} = 1&nbsp;cm`, `${q("U")} = 50&nbsp;V`], si: [`${q("lf")} = 0,04&nbsp;m; ${q("d")} = 0,01&nbsp;m`], pasi: [`${q("a")} = ${fr(`${q("e")}${q("U")}`, `${q("me")}${q("d")}`)} = ${fr(`1,6${p10(-19)} × 50`, `9,1${p10(-31)} × 0,01`)}&nbsp;m/s² ≈ ${s("8,8", 14, "m/s²")}`, `${q("t")} = ${fr(q("lf"), q("v"))} = ${fr("0,04", `2,65${p10(7)}`)}&nbsp;s ≈ ${s("1,51", -9, "s")}`, `y = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, "2")} = ${fr(`8,8${p10(14)} × (1,51${p10(-9)})<sup>2</sup>`, "2")}&nbsp;m ≈ ${s("1,0", -3, "m")}`], r: "y ≈ 1 mm" } }
  ]
};

/* ===================== 6.6 (e) ===================== */
T["6-6"] = {
  intro: "Legile lui Ohm și Joule au fost descoperite experimental. Teoria electronică a metalelor le deduce din mișcarea electronilor liberi și explică de ce rezistența crește la încălzire. Afli cât de încet se mișcă de fapt electronii într-un fir parcurs de curent.",
  invata: [
    { t: "p", h: `Considerăm o porțiune de conductor cu lungimea ${q("lf")} și aria secțiunii ${q("Sf")}. Dacă ${q("nc")} este concentrația electronilor liberi, în porțiune se află N = ${q("nc")}${q("lf")}${q("Sf")} electroni, cu sarcina totală ${q("nc")}${q("e")}${q("lf")}${q("Sf")}. Mișcându-se ordonat cu viteza medie ${q("vdr")}, ei trec toți prin secțiunea 1 în timpul t = l/υ.` },
    { t: "fig", id: "foto-cablu66", foto: "img/t66-cablu.webp", alt: "Un cablu tăiat, din care ies fire de cupru", cap: "Un cablu gros de cupru (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 53.6, y: 63.5, t: "Firele de cupru", d: "Un milimetru cub de cupru conține circa 8,4·10¹⁹ electroni liberi, aproximativ câte unul de la fiecare atom.", k: ["f"] },
        { x: 64.0, y: 74.1, t: "Izolația", d: "În ea aproape toți electronii sunt legați de atomi, de aceea curentul rămâne în fire.", k: ["i"] },
        { x: 24.6, y: 39.7, t: "De ce multe fire subțiri", d: "Cablul se îndoaie ușor, iar secțiunile firelor se adună.", k: ["s"] }
      ] },
    { t: "fig", id: "foto-drift66", foto: "img/t66-fir.webp", alt: "O porțiune de fir de cupru între secțiunile 1 și 2; electronii se mișcă spre stânga, opus câmpului E", cap: "Mișcarea ordonată a electronilor într-o porțiune de conductor. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 20.1, y: 60.8, t: "Secțiunile 1 și 2", d: "În timpul t = l/υ toți electronii dintre secțiuni trec prin secțiunea 1. Este ca și cum aceeași sarcină pozitivă ar trece prin secțiunea 2 în sens opus.", k: ["sec"] },
        { x: 41.7, y: 63.5, t: "Electronii liberi", d: "Electronii se mișcă ordonat, cu viteza medie υ, în sens opus câmpului.", k: ["el"] },
        { x: 32.7, y: 25.1, t: "Câmpul electric", d: "Câmpul acționează asupra electronului cu forța F = eE și îi imprimă accelerația a = eE/mₑ.", k: ["e"] },
        { x: 90.4, y: 45.0, t: "Sensul curentului", d: "Sensul curentului este opus sensului de mișcare a electronilor.", k: ["i"] },
        { x: 41.7, y: 81.0, t: "Lungimea porțiunii", d: "Porțiunea are lungimea l; tensiunea la capetele ei este U = El.", k: ["l"] }
      ] },
    { t: "fbox", titlu: "intensității curentului în teoria electronică", f: `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}`, q: ["I", "nc", "e", "Sf", "vdr"], forme: { vdr: `${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)}` }, nota: "Pentru cupru n ≈ 8,4·10²⁸ m⁻³: la un curent de câțiva amperi viteza medie a electronilor este de ordinul zecimilor de milimetru pe secundă." },
    { t: "fig", id: "foto-furtun66", foto: "img/t66-furtun.webp", alt: "Un furtun verde pe iarbă, legat la robinet; la celălalt capăt curge apă", cap: "Comparație: furtunul plin cu apă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.6, y: 17.2, t: "Robinetul", d: "Când îl deschizi, presiunea se transmite repede prin toată apa din furtun.", k: ["r"] },
        { x: 18.6, y: 78.0, t: "Furtunul plin", d: "La capăt iese îndată apa care era deja acolo, nu cea de la robinet. La fel, firul este plin cu electroni liberi.", k: ["f"] },
        { x: 75.9, y: 74.1, t: "Capătul furtunului", d: "Dacă furtunul este gol, trebuie să aștepți. Un fir metalic nu este niciodată gol.", k: ["c"] }
      ] },
    { t: "fig", id: "foto-intrerupator66", foto: "img/t66-intrerupator.webp", alt: "Un deget apasă un întrerupător, iar în cameră s-a aprins lampa", cap: "De ce se aprinde lampa imediat (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 42.0, y: 46.3, t: "Întrerupătorul", d: "Când circuitul se închide, câmpul electric se propagă de-a lungul firelor aproape cu viteza luminii.", k: ["i"] },
        { x: 76.9, y: 7.9, t: "Lampa", d: "Electronii din ea pornesc aproape în aceeași clipă cu cei de la întrerupător.", k: ["l"] },
        { x: 18.6, y: 50.3, t: "Firele din perete", d: "În rețeaua de acasă curentul este alternativ: electronii oscilează pe loc, pe distanțe mai mici decât un micrometru.", k: ["f"] }
      ] },
    { t: "p", h: `Câmpul imprimă electronului accelerația ${q("a")} = ${fr(`${q("e")}${q("E")}`, q("me"))}. Mișcarea accelerată ține doar până la ciocnirea cu un ion, când electronul îi transmite energia mișcării ordonate și pornește din nou cu viteza zero. Dacă ${q("tau")} este intervalul mediu dintre ciocniri, viteza maximă este υmax = aτ, iar viteza medie este jumătate din ea: ${q("vdr")} = ${fr(`${q("e")}${q("tau")}`, `2${q("me")}`)}${q("E")}.` },
    { t: "fig", id: "foto-bile66", foto: "img/t66-bile.webp", alt: "O planșetă înclinată cu multe cuie și câteva bile albastre", cap: "Comparație: bile care coboară printre cuie (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 39.4, y: 17.2, t: "Bilele", d: "Sunt ca electronii: între două ciocniri accelerează.", k: ["b"] },
        { x: 21.9, y: 55.6, t: "Cuiele", d: "Sunt ca ionii rețelei: opresc bila, care pornește din nou.", k: ["c"] },
        { x: 74.4, y: 15.9, t: "Înclinarea", d: "Este ca tensiunea: cu cât planșeta este mai înclinată, cu atât viteza medie este mai mare.", k: ["p"] },
        { x: 11.2, y: 92.6, t: "Unde se oprește comparația", d: "Ionii oscilează, iar electronii se mișcă haotic foarte repede chiar și fără câmp. Mișcarea ordonată doar se adaugă la cea haotică.", k: ["l"] }
      ] },
    { t: "def", titlu: "Legea lui Ohm în teoria electronică", h: `<p>Înlocuind viteza medie în I = neSυ și E = U/l, se obține ${q("I")} = ${fr(`${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`, `2${q("me")}`)} · ${fr(q("Sf"), q("lf"))}${q("U")}: intensitatea este proporțională cu tensiunea, adică <b>legea lui Ohm</b>.</p><p>Comparând cu R = ρl/S, se obține rezistivitatea metalului:</p>` },
    { t: "fbox", titlu: "rezistivității în teoria electronică", f: `${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}`, q: ["rho", "me", "nc", "e", "tau"], forme: { tau: `${q("tau")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("rho")}`)}` }, nota: "La încălzire ionii oscilează mai puternic, ciocnirile devin mai dese, τ scade, iar ρ crește. Concentrația n aproape nu se schimbă." },
    { t: "sim", nume: "drude" },
    { t: "p", h: `La fiecare ciocnire electronul transmite ionilor energia cinetică ${q("me")}υmax²/2, iar metalul se încălzește. Adunând energia transmisă în timpul t de toți electronii din conductor, se obține ${q("Qj")} = ${fr(`${q("U")}<sup>2</sup>`, q("Rr"))}${q("t")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}, adică <b>legea lui Joule</b>.` },
    { t: "fig", id: "foto-prajitor66", foto: "img/t66-prajitor.webp", alt: "Un prăjitor de pâine cu fire incandescente și o felie de pâine", cap: "Ciocnirile electronilor încălzesc firul (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 70.8, t: "Firele de nicrom", d: "Atomii de nichel și de crom sunt amestecați neregulat, de aceea ciocnirile sunt foarte dese și rezistivitatea este de circa 65 de ori mai mare decât a cuprului.", k: ["f"] },
        { x: 52.1, y: 52.9, t: "Pâinea", d: "Primește căldura mai ales prin radiație.", k: ["p"] },
        { x: 88.5, y: 74.1, t: "Carcasa", d: "Se încălzește și ea. Nu scoate pâinea cu un obiect metalic cât timp aparatul este în priză.", k: ["c"] }
      ] },
    { t: "stop", q: "Cum se schimbă intervalul mediu τ dintre ciocnirile electronului cu ionii, când metalul este încălzit?",
      opt: ["Crește", "Scade", "Nu se schimbă", "Devine zero"], c: 1,
      ex: "Ionii oscilează cu amplitudini mai mari, electronii îi ciocnesc mai des, deci τ scade și rezistivitatea crește.",
      indiciu: "Gândește-te la oscilațiile ionilor rețelei la temperatură mai înaltă." },
    { t: "exemplu", titlu: "Problemă rezolvată: viteza electronilor într-un fir", enunt: "Printr-un fir de cupru cu aria secțiunii de 1&nbsp;mm² trece un curent de 2&nbsp;A. Concentrația electronilor liberi în cupru este 8,4·10²⁸&nbsp;m⁻³. Determină viteza medie a mișcării ordonate a electronilor.",
      seDa: [`${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8,4", 28, "m⁻³")}`, `${q("e")} = ${EL}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`],
      pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} = ${fr("2", `8,4${p10(28)} × 1,6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("1,5", -4, "m/s")}`], r: `${q("vdr")} ≈ 0,15&nbsp;mm/s` },
    { t: "fig", id: "foto-cabluri66", foto: "img/t66-cabluri.webp", alt: "Cinci cabluri negre de grosimi diferite, cu capetele de cupru dezizolate", cap: "Cabluri de cupru cu secțiuni diferite (imagine ilustrativă, secțiunile sunt exemple). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.0, y: 19.3, t: "Cablul subțire", d: "Este potrivit pentru curenți mici, de exemplu pentru o lampă.", k: ["s"] },
        { x: 32.0, y: 56.2, t: "Cablul mediu", d: "Prin el trece un curent mai mare la aceeași viteză a electronilor, fiindcă I = neSυ.", k: ["m"] },
        { x: 32.0, y: 76.1, t: "Cablul gros", d: "Se folosește la plite electrice și la intrarea în casă. Secțiunea o alege electricianul după curentul maxim.", k: ["g"] }
      ] },
    { t: "ist", img: "img/savant-drude.webp", sursa: "Portret ilustrativ", titlu: "Paul Drude (1863–1906)", h: "Fizician german. În 1900, la trei ani după descoperirea electronului, a propus teoria electronică a metalelor: electronii liberi se mișcă printre ioni ca moleculele unui gaz. Teoria a fost dezvoltată de Hendrik Lorentz. Mecanica cuantică a corectat-o mai târziu, dar ideea de bază se folosește și astăzi." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: electronii explică ce vedem</b> <table class="tab"><tr><th>Ce observăm</th><th>Explicația prin mișcarea electronilor</th></tr><tr><td>Lampa se aprinde imediat</td><td>câmpul electric pornește aproape în același timp toți electronii din fir</td></tr><tr><td>Firele prăjitorului se înroșesc, iar cablul lui rămâne aproape rece</td><td>curentul este același, dar în nicrom ciocnirile sunt mult mai dese decât în cupru, iar firul este subțire</td></tr><tr><td>Prelungitorul subțire se încălzește</td><td>la același curent electronii se mișcă mai repede prin firul subțire și transmit ionilor mai multă energie</td></tr><tr><td>Cablul de încărcare rapidă este mai gros</td><td>prin secțiunea mai mare trec mai mulți electroni în fiecare secundă, fără ca viteza lor să crească</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât merge electronul până la bec", enunt: `De la baterie până la bec firul are 5&nbsp;m, iar electronii se mișcă ordonat cu viteza medie de 0,15&nbsp;mm/s. În cât timp ar parcurge un electron acest drum? În cât timp ajunge la bec câmpul electric, a cărui viteză este de circa 3·10<sup>8</sup>&nbsp;m/s?`,
      seDa: [`<i>l</i> = 5&nbsp;m`, `<i>υ</i> = 0,15&nbsp;mm/s`, `<i>c</i> = 3·10<sup>8</sup>&nbsp;m/s`], si: [`<i>υ</i> = 1,5·10<sup>−4</sup>&nbsp;m/s`],
      pasi: [`<i>t</i><sub>1</sub> = ${fr(`<i>l</i>`, `<i>υ</i>`)} = ${fr(`5`, `1,5·10<sup>−4</sup>`)}&nbsp;s ≈ 3,3·10<sup>4</sup>&nbsp;s`, `<i>t</i><sub>2</sub> = ${fr(`<i>l</i>`, `<i>c</i>`)} = ${fr(`5`, `3·10<sup>8</sup>`)}&nbsp;s ≈ 1,7·10<sup>−8</sup>&nbsp;s`, `Electronul ar face peste 9 ore! Becul se aprinde imediat, fiindcă electronii din filament sunt deja acolo și pornesc odată cu câmpul.`], r: `<i>t</i><sub>1</sub> ≈ 3,3·10<sup>4</sup>&nbsp;s (circa 9&nbsp;h); <i>t</i><sub>2</sub> ≈ 1,7·10<sup>−8</sup>&nbsp;s` },
    { t: "exemplu", titlu: "Problemă rezolvată: de câte ori pe secundă se ciocnește electronul", enunt: `Rezistivitatea cuprului este de 1,7·10<sup>−8</sup>&nbsp;Ω·m, iar concentrația electronilor liberi, de 8,4·10²⁸&nbsp;m⁻³. Determină intervalul mediu dintre două ciocniri ale electronului cu ionii și numărul de ciocniri într-o secundă.`,
      seDa: [`<i>ρ</i> = 1,7·10<sup>−8</sup>&nbsp;Ω·m`, `<i>n</i> = 8,4·10²⁸&nbsp;m⁻³`, `<i>m</i><sub>e</sub> = 9,1·10<sup>−31</sup>&nbsp;kg`, `<i>e</i> = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`datele sunt în SI`],
      pasi: [`<i>τ</i> = ${fr(`2<i>m</i><sub>e</sub>`, `<i>n</i><i>e</i><sup>2</sup><i>ρ</i>`)}`, `<i>n</i><i>e</i><sup>2</sup><i>ρ</i> = 8,4·10<sup>28</sup> × (1,6·10<sup>−19</sup>)<sup>2</sup> × 1,7·10<sup>−8</sup> ≈ 3,66·10<sup>−17</sup> (în SI)`, `<i>τ</i> = ${fr(`18,2·10<sup>−31</sup>`, `3,66·10<sup>−17</sup>`)}&nbsp;s ≈ 5·10<sup>−14</sup>&nbsp;s`, `<i>N</i> = ${fr(`1`, `<i>τ</i>`)} ≈ 2·10<sup>13</sup>`, `Este douăzeci de mii de miliarde de ciocniri în fiecare secundă.`], r: `<i>τ</i> ≈ 5·10<sup>−14</sup>&nbsp;s; <i>N</i> ≈ 2·10<sup>13</sup>` },
    { t: "exemplu", titlu: "Problemă rezolvată: prelungitorul prea subțire", enunt: `Un radiator electric ia un curent de 10&nbsp;A. Compară viteza medie a electronilor și căldura degajată într-o secundă pe fiecare metru de fir de cupru pentru un prelungitor cu secțiunea de 0,75&nbsp;mm² și unul cu secțiunea de 1,5&nbsp;mm². Pentru cupru <i>n</i> = 8,4·10²⁸&nbsp;m⁻³, <i>ρ</i> = 1,7·10<sup>−8</sup>&nbsp;Ω·m.`,
      seDa: [`<i>I</i> = 10&nbsp;A`, `<i>S</i><sub>1</sub> = 0,75&nbsp;mm²; <i>S</i><sub>2</sub> = 1,5&nbsp;mm²`, `<i>l</i> = 1&nbsp;m; <i>t</i> = 1&nbsp;s`], si: [`<i>S</i><sub>1</sub> = 0,75·10<sup>−6</sup>&nbsp;m²`, `<i>S</i><sub>2</sub> = 1,5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`<i>υ</i><sub>1</sub> = ${fr(`<i>I</i>`, `<i>n</i><i>e</i><i>S</i><sub>1</sub>`)} = ${fr(`10`, `8,4·10<sup>28</sup> × 1,6·10<sup>−19</sup> × 0,75·10<sup>−6</sup>`)}&nbsp;m/s ≈ 10<sup>−3</sup>&nbsp;m/s`, `<i>R</i><sub>1</sub> = ${fr(`<i>ρ</i><i>l</i>`, `<i>S</i><sub>1</sub>`)} ≈ 0,023&nbsp;Ω; <i>Q</i><sub>1</sub> = <i>I</i><sup>2</sup><i>R</i><sub>1</sub><i>t</i> ≈ 2,3&nbsp;J`, `La secțiunea de două ori mai mare viteza și căldura sunt de două ori mai mici: <i>υ</i><sub>2</sub> ≈ 0,5&nbsp;mm/s; <i>Q</i><sub>2</sub> ≈ 1,1&nbsp;J.`, `Cablul are două astfel de fire. Nu-l ține înfășurat sau acoperit: căldura nu are pe unde ieși și izolația se poate topi.`], r: `<i>υ</i><sub>1</sub> ≈ 1&nbsp;mm/s; <i>υ</i><sub>2</sub> ≈ 0,5&nbsp;mm/s; <i>Q</i><sub>1</sub> ≈ 2,3&nbsp;J; <i>Q</i><sub>2</sub> ≈ 1,1&nbsp;J` },
    { t: "ret", titlu: "Reține", h: `<p>${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}; ${q("vdr")} = ${fr(`${q("e")}${q("tau")}`, `2${q("me")}`)}${q("E")}; ${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}.</p><p>Teoria electronică explică legile lui Ohm și Joule și creșterea rezistivității la încălzire prin micșorarea lui τ.</p>` },
    { t: "marimi", lista: ["I", "nc", "e", "Sf", "vdr", "me", "tau", "rho"] },
    { t: "concepte", lista: ["teoria electronică", "viteza medie", "ciocnirea", "intervalul mediu", "legea lui Ohm", "legea lui Joule"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce depinde intensitatea curentului conform formulei I = neSυ?", opt: ["Doar de tensiune", "De concentrația electronilor, sarcina lor, aria secțiunii și viteza medie", "Doar de lungimea firului", "De masa electronului"], c: 1, ex: "I = neSυ leagă intensitatea de mărimile microscopice." },
    { id: "q2", tip: "af", text: "Electronii dintr-un fir parcurs de curent se mișcă ordonat cu viteze apropiate de viteza luminii.", c: false, ex: "Fals. Viteza medie a mișcării ordonate este de ordinul zecimilor de milimetru pe secundă; cu viteza luminii se stabilește câmpul." },
    { id: "q3", tip: "unic", text: "Ce se întâmplă cu electronul la ciocnirea cu un ion al rețelei?", opt: ["Își dublează viteza", "Transmite ionului energia mișcării ordonate și o reia de la zero", "Se unește cu ionul", "Iese din metal"], c: 1, ex: "Energia transmisă ionilor încălzește metalul: așa se explică legea lui Joule." },
    { id: "q4", tip: "unic", text: "Care factor determină în principal creșterea rezistivității metalelor la încălzire?", opt: ["Scăderea concentrației electronilor", "Micșorarea intervalului mediu dintre ciocniri", "Creșterea masei electronului", "Dilatarea firului"], c: 1, ex: "Concentrația n scade doar cu circa 1 % la încălzirea cu 1000 K; τ scade mult mai tare." },
    { id: "q5", tip: "comp", text: "Viteza maximă a electronului înainte de ciocnire este 0,4&nbsp;mm/s. Viteza lui medie este ___ mm/s.", num: true, c: [0.2], ex: "În mișcarea uniform accelerată de la zero viteza medie este jumătate din cea finală." },
    { id: "q6", tip: "af", text: "Teoria electronică a metalelor permite deducerea legii lui Ohm.", c: true, ex: "Adevărat: se obține I proporțional cu U." },
    { id: "q7", tip: "unic", text: "La închiderea circuitului unui bec, ampermetrul arată la început un curent mai mare, apoi unul mai mic. De ce?", opt: ["Sursa se descarcă", "Filamentul se încălzește și rezistența lui crește", "Ampermetrul se strică", "Becul se răcește"], c: 1, ex: "Filamentul rece are rezistența de zeci de ori mai mică decât cel incandescent." },
    { id: "q8", tip: "mult", text: "Ce mărimi intră în expresia rezistivității ρ = 2mₑ/(ne²τ)?", opt: ["Masa electronului", "Concentrația electronilor liberi", "Intervalul mediu dintre ciocniri", "Lungimea firului"], c: [0, 1, 2], ex: "Rezistivitatea nu depinde de dimensiunile firului." },
    { id: "q9", tip: "unic", text: "De câte ori crește viteza medie a electronilor într-un fir, dacă intensitatea curentului crește de 3 ori?", opt: ["Rămâne aceeași", "De 3 ori", "De 9 ori", "De 1,7 ori"], c: 1, ex: "υ = I/(neS) este proporțională cu I." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Printr-un fir de cupru cu aria secțiunii de 1&nbsp;mm² trece un curent de 2&nbsp;A. Concentrația electronilor liberi este ${s("8,4", 28, "m⁻³")}. Determină viteza medie a mișcării ordonate a electronilor.`,
      cer: [{ l: q("vdr"), u: U(-4, "m/s"), v: 1.488 }], indiciu: "υ = I/(neS).",
      rez: { seDa: [`${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8,4", 28, "m⁻³")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} = ${fr("2", `8,4${p10(28)} × 1,6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("1,49", -4, "m/s")}`], r: `${q("vdr")} ≈ ${s("1,5", -4, "m/s")}` } },
    { id: "p2", nivel: 1, text: `Într-un fir de cupru cu aria secțiunii de 2&nbsp;mm² electronii se mișcă ordonat cu viteza medie de 0,1&nbsp;mm/s. Determină intensitatea curentului (n = ${s("8,4", 28, "m⁻³")}).`,
      cer: [{ l: q("I"), u: "A", v: 2.688 }], indiciu: "I = neSυ.",
      rez: { seDa: [`${q("vdr")} = 0,1&nbsp;mm/s`, `${q("Sf")} = 2&nbsp;mm²`, `${q("nc")} = ${s("8,4", 28, "m⁻³")}`], si: [`${q("vdr")} = ${s("1", -4, "m/s")}`, `${q("Sf")} = ${s("2", -6, "m²")}`], pasi: [`${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")} = 8,4${p10(28)} × 1,6${p10(-19)} × 2${p10(-6)} × 10<sup>−4</sup>&nbsp;A ≈ 2,69&nbsp;A`], r: `${q("I")} ≈ 2,7&nbsp;A` } },
    { id: "p3", nivel: 2, text: `Evaluează intervalul mediu de timp dintre două ciocniri succesive ale electronului în cupru. Rezistivitatea cuprului este ${s("1,7", -8, "Ω·m")}, n = ${s("8,4", 28, "m⁻³")}, mₑ = ${s("9,1", -31, "kg")}.`,
      cer: [{ l: q("tau"), u: U(-14, "s"), v: 4.98 }], indiciu: "Exprimă τ din ρ = 2mₑ/(ne²τ).",
      rez: { seDa: [`${q("rho")} = ${s("1,7", -8, "Ω·m")}`, `${q("nc")} = ${s("8,4", 28, "m⁻³")}`, `${q("me")} = ${s("9,1", -31, "kg")}`], si: ["datele sunt în SI"], pasi: [`${q("tau")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("rho")}`)} = ${fr(`2 × 9,1${p10(-31)}`, `8,4${p10(28)} × (1,6${p10(-19)})<sup>2</sup> × 1,7${p10(-8)}`)}&nbsp;s ≈ ${s("5", -14, "s")}`], r: `${q("tau")} ≈ ${s("5", -14, "s")}` } },
    { id: "p4", nivel: 2, text: `În cât timp străbate un electron un fir de cupru lung de 1&nbsp;m, dacă prin fir, cu aria secțiunii de 1&nbsp;mm², trece un curent de 2&nbsp;A (n = ${s("8,4", 28, "m⁻³")})?`,
      cer: [{ l: q("t"), u: "s", v: 6720 }], indiciu: "Află viteza medie, apoi t = l/υ.",
      rez: { seDa: [`${q("lf")} = 1&nbsp;m`, `${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8,4", 28, "m⁻³")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} ≈ ${s("1,49", -4, "m/s")}`, `${q("t")} = ${fr(q("lf"), q("vdr"))} = ${fr("1", `1,49${p10(-4)}`)}&nbsp;s ≈ 6720&nbsp;s`], r: `${q("t")} ≈ 6720&nbsp;s ≈ 1,9&nbsp;h` } },
    { id: "p5", nivel: 2, text: `Într-un metal concentrația electronilor liberi este ${s("6", 28, "m⁻³")}, iar intervalul mediu dintre ciocniri este ${s("3", -14, "s")}. Determină rezistivitatea metalului (mₑ = ${s("9,1", -31, "kg")}).`,
      cer: [{ l: q("rho"), u: U(-8, "Ω·m"), v: 3.95 }], indiciu: "ρ = 2mₑ/(ne²τ).",
      rez: { seDa: [`${q("nc")} = ${s("6", 28, "m⁻³")}`, `${q("tau")} = ${s("3", -14, "s")}`], si: ["datele sunt în SI"], pasi: [`${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)} = ${fr(`1,82${p10(-30)}`, `6${p10(28)} × 2,56${p10(-38)} × 3${p10(-14)}`)}&nbsp;Ω·m ≈ ${s("3,95", -8, "Ω·m")}`], r: `${q("rho")} ≈ ${s("4", -8, "Ω·m")}` } },
    { id: "p6", nivel: 3, text: `La capetele unui fir de cupru lung de 1&nbsp;m, cu aria secțiunii de 1&nbsp;mm², se aplică tensiunea de 0,17&nbsp;V. Determină intensitatea câmpului din fir, intensitatea curentului și viteza medie a electronilor (ρ = ${s("1,7", -8, "Ω·m")}, n = ${s("8,4", 28, "m⁻³")}).`,
      cer: [{ l: q("E"), u: "V/m", v: 0.17 }, { l: q("I"), u: "A", v: 10 }, { l: q("vdr"), u: U(-4, "m/s"), v: 7.44 }], indiciu: "E = U/l; R = ρl/S; I = U/R; υ = I/(neS).",
      rez: { seDa: [`${q("lf")} = 1&nbsp;m`, `${q("Sf")} = 1&nbsp;mm²`, `${q("U")} = 0,17&nbsp;V`, `${q("rho")} = ${s("1,7", -8, "Ω·m")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("E")} = ${fr(q("U"), q("lf"))} = 0,17&nbsp;V/m`, `${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = 0,017${O}; ${q("I")} = ${fr("0,17", "0,017")}&nbsp;A = 10&nbsp;A`, `${q("vdr")} = ${fr("10", `8,4${p10(28)} × 1,6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("7,4", -4, "m/s")}`], r: `${q("E")} = 0,17&nbsp;V/m; ${q("I")} = 10&nbsp;A; ${q("vdr")} ≈ 0,74&nbsp;mm/s` } }
  ]
};

/* ===================== 6.7 (e) ===================== */
T["6-7"] = {
  intro: "Un telefon are în procesor miliarde de tranzistoare, fiecare mai mic decât un virus. Afli cum este construit tranzistorul, cum o tensiune mică din circuitul emitorului comandă un curent în circuitul colectorului și de ce tranzistoarele au schimbat electronica.",
  invata: [
    { t: "p", h: `La sfârșitul anilor ’40 ai secolului XX John Bardeen, Walter Brattain și William Shockley au inventat <b>tranzistorul</b> (trioda semiconductoare). El este un cristal semiconductor cu trei regiuni de conducție extrinsecă: două de tip n și una de tip p între ele (<b>tranzistorul n–p–n</b>) sau două de tip p și una de tip n (<b>tranzistorul p–n–p</b>).` },
    { t: "fig", id: "foto-primul67", foto: "img/t67-primul.webp", alt: "O pană de plastic cu foiță de aur, apăsată de un arc pe un cristal cenușiu", cap: "Primul tranzistor, 1947 (replică, imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 48.7, y: 51.6, t: "Pana de plastic", d: "Ține foița de aur și o apasă pe cristal.", k: ["p"] },
        { x: 56.0, y: 57.5, t: "Foița de aur", d: "Este tăiată la vârf cu lama. Cele două margini, aflate la mai puțin de 0,1 mm una de alta, sunt emitorul și colectorul.", k: ["a"] },
        { x: 50.0, y: 74.7, t: "Cristalul de germaniu", d: "Este baza. De la acest montaj vine și numele ei.", k: ["g"] },
        { x: 55.1, y: 35.1, t: "Arcul", d: "Apasă pana, ca ambele contacte să atingă cristalul.", k: ["r"] }
      ] },
    { t: "fig", id: "foto-inventatori67", foto: "img/t67-inventatori.webp", alt: "Trei fizicieni în costum într-un laborator, unul așezat la masa cu aparate", cap: "Inventatorii tranzistorului (portret ilustrativ). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 43.7, t: "John Bardeen (1908–1991)", d: "Teoretician. Este singurul om care a primit de două ori Premiul Nobel pentru fizică: în 1956 pentru tranzistor și în 1972 pentru teoria supraconductibilității.", k: ["a"] },
        { x: 41.7, y: 74.1, t: "William Shockley (1910–1989)", d: "A conceput tranzistorul cu joncțiuni, cel studiat în această temă.", k: ["b"] },
        { x: 69.2, y: 47.6, t: "Walter Brattain (1902–1987)", d: "Experimentator. Împreună cu Bardeen a realizat în decembrie 1947 primul tranzistor.", k: ["c"] },
        { x: 58.8, y: 84.7, t: "Montajul", d: "Lucrau la Laboratoarele Bell din SUA. În 1956 au primit împreună Premiul Nobel.", k: ["t"] }
      ] },
    { t: "fig", id: "foto-tranz67", foto: "img/t67-tranz.webp", alt: "Un tranzistor mic; în stânga, cele trei regiuni n, p, n ale cristalului, iar în dreapta, simbolul", cap: "Tranzistorul n–p–n și simbolul lui. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 6.7, y: 63.5, t: "Emitorul", d: "Regiunea din care pornesc purtătorii majoritari (aici electronii) spre bază.", k: ["e"] },
        { x: 22.3, y: 25.1, t: "Baza", d: "Regiunea din mijloc, foarte subțire (circa 10 μm). Majoritatea electronilor o traversează fără să se recombine.", k: ["b"] },
        { x: 33.5, y: 63.5, t: "Colectorul", d: "Regiunea care colectează purtătorii veniți din emitor prin bază.", k: ["c"] },
        { x: 18.3, y: 66.1, t: "Cele două joncțiuni", d: "Tranzistorul are două joncțiuni p–n cu sensuri directe opuse; fiind foarte apropiate, ele se influențează una pe alta.", k: ["j"] },
        { x: 79.6, y: 68.8, t: "Simbolul", d: "Săgeata de pe emitor arată sensul direct al curentului dintre emitor și bază, de la regiunea p la regiunea n.", k: ["simb"] },
        { x: 50.1, y: 74.1, t: "Picioarele", d: "Sunt legate de emitor, bază și colector. Ordinea lor depinde de model și se caută în fișa tehnică.", k: ["pic"] }
      ] },
    { t: "fig", id: "foto-tipuri67", foto: "img/t67-tipuri.webp", alt: "Trei tranzistoare: unul mic de plastic, unul metalic rotund și unul mare cu placă metalică", cap: "Tranzistoare cu capsule diferite (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.0, y: 45.6, t: "Tranzistor mic", d: "Este pentru curenți mici, de cel mult câteva sute de miliamperi. Se întâlnește în jucării și în seturile de robotică.", k: ["a"] },
        { x: 50.0, y: 38.4, t: "Tranzistor în capsulă metalică", d: "Metalul apără cristalul și cedează mai bine căldura.", k: ["b"] },
        { x: 69.3, y: 45.0, t: "Tranzistor de putere", d: "Lasă să treacă curenți de câțiva amperi, de exemplu prin motoare.", k: ["c"] },
        { x: 70.4, y: 18.5, t: "Placa metalică", d: "Se prinde cu șurub de un radiator, fiindcă tranzistorul nu trebuie să se supraîncălzească.", k: ["d"] }
      ] },
    { t: "def", titlu: "Tranzistorul", h: `<p>Regiunea din mijloc se numește <b>bază</b> (B), iar cele laterale, <b>emitor</b> (E) și <b>colector</b> (C). Tranzistorul este un sistem de două joncțiuni p–n foarte apropiate, cu sensuri directe opuse.</p><p>Tranzistorul poate <b>amplifica</b> semnalele electrice și poate <b>închide și întrerupe</b> circuitele, ca un comutator fără părți mobile.</p>` },
    { t: "p", h: `În <b>conectarea cu bază comună</b> baza aparține ambelor circuite: emitor–bază și bază–colector. Joncțiunea colectorului este legată în sens invers; singură, ea lasă să treacă doar un curent foarte mic, al purtătorilor minoritari. Când joncțiunea emitorului este legată în sens direct, electronii trec în număr mare din emitor în bază. Baza fiind subțire, aproape toți ajung în colector: curentul colectorului este aproape egal cu al emitorului.` },
    { t: "p", h: `Dacă în circuitul colectorului se află un rezistor cu rezistență mare și o sursă de tensiune mare, o variație mică a tensiunii din circuitul emitorului produce o variație mare a tensiunii pe rezistor. Așa <b>amplifică</b> tranzistorul semnalele. Pentru tranzistorul p–n–p polaritățile surselor se inversează.` },
    { t: "sim", nume: "tranz" },
    { t: "stop", q: "Curentul emitorului unui tranzistor este de 5&nbsp;mA, iar curentul bazei, de 0,1&nbsp;mA. Ce curent are colectorul?",
      opt: ["5,1&nbsp;mA", "4,9&nbsp;mA", "0,1&nbsp;mA", "50&nbsp;mA"], c: 1,
      ex: "Sarcina nu se acumulează: curentul emitorului se împarte între bază și colector, Ic = 5 − 0,1 = 4,9 mA.",
      indiciu: "Aplică regula nodului: curentul care intră este egal cu suma curenților care ies." },
    { t: "fig", id: "foto-integrat67", foto: "img/t67-integrat.webp", alt: "Un circuit integrat deschis: în centru o plăcuță de siliciu legată cu fire de aur de pini", cap: "Un circuit integrat fără capac (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 50.3, t: "Plăcuța de siliciu", d: "Pe ea se află tranzistoarele, diodele, rezistoarele și condensatoarele, legate între ele prin piste metalice foarte subțiri.", k: ["s"] },
        { x: 59.5, y: 38.4, t: "Firele de aur", d: "Sunt mai subțiri decât un fir de păr și leagă plăcuța de pini.", k: ["f"] },
        { x: 74.4, y: 74.1, t: "Pinii", d: "Se lipesc pe placa aparatului.", k: ["p"] },
        { x: 41.7, y: 19.8, t: "Capsula", d: "Apără plăcuța de praf, de lumină și de lovituri.", k: ["c"] }
      ] },
    { t: "p", h: `Tehnologiile moderne au permis realizarea <b>circuitelor integrate</b>: cristale semiconductoare care conțin un număr mare de diode, tranzistoare, rezistoare și condensatoare. Datorită lor calculatoarele au ajuns de dimensiunile unui ghiozdan și mai mici. Diodele și tranzistoarele nu pot funcționa la temperaturi înalte: concentrația purtătorilor proprii devine atât de mare, încât rolul impurităților dispare.` },
    { t: "ist", titlu: "Cercetări în Moldova", h: "<p>Grupul condus de acad. Sergiu Rădăuțanu a obținut și a studiat substanțe semiconductoare noi. Sub conducerea acad. Alexei Simașchevici au fost elaborate celule solare semiconductoare, iar echipa acad. Andrei Andrieș a obținut fibre semiconductoare pentru comunicațiile optice.</p><div class='savanti'><figure><img src='img/savant-radautanu.webp' alt='Sergiu Rădăuțanu' loading='lazy'><figcaption><b>Sergiu Rădăuțanu</b>substanțe semiconductoare noi</figcaption></figure><figure><img src='img/savant-simaschevici.webp' alt='Alexei Simașchevici' loading='lazy'><figcaption><b>Alexei Simașchevici</b>celule solare semiconductoare</figcaption></figure><figure><img src='img/savant-andries.webp' alt='Andrei Andrieș' loading='lazy'><figcaption><b>Andrei Andrieș</b>fibre semiconductoare</figcaption></figure></div>" },
    { t: "fig", id: "foto-solara67", foto: "img/t67-solara.webp", alt: "O celulă solară albastră ținută cu mănuși, în laborator", cap: "O celulă solară de siliciu (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 52.9, t: "Siliciul", d: "Aproape de suprafață are o joncțiune p–n. Lumina produce perechi electron–gol, iar câmpul joncțiunii le separă.", k: ["s"] },
        { x: 37.2, y: 48.9, t: "Benzile de contact", d: "Adună curentul de pe toată suprafața.", k: ["c"] },
        { x: 47.6, y: 31.7, t: "Liniile subțiri", d: "Sunt înguste, ca să umbrească siliciul cât mai puțin.", k: ["l"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce face tranzistorul</b> <table class="tab"><tr><th>Unde</th><th>Rolul lui</th><th>Efectul</th></tr><tr><td>Procesorul telefonului</td><td>comutator</td><td>miliarde de tranzistoare se închid și se deschid și astfel se fac calculele</td></tr><tr><td>Boxa portabilă</td><td>amplificator</td><td>semnalul slab din telefon devine sunet puternic</td></tr><tr><td>Lampa cu senzor</td><td>comutator</td><td>curentul mic al senzorului aprinde un bec puternic</td></tr><tr><td>Aparatul auditiv</td><td>amplificator</td><td>mărește sunetele slabe pentru cel care aude greu</td></tr></table>` },
    { t: "fig", id: "foto-boxa67", foto: "img/t67-boxa.webp", alt: "O boxă rotundă și un telefon pe o masă de lemn", cap: "Boxa portabilă amplifică semnalul telefonului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.2, y: 52.9, t: "Boxa", d: "Tranzistoarele din ea comandă curentul mare din difuzor. Energia vine de la acumulatorul boxei.", k: ["b"] },
        { x: 62.5, y: 66.1, t: "Telefonul", d: "Trimite prin unde radio un semnal cu putere foarte mică.", k: ["t"] },
        { x: 41.3, y: 65.6, t: "Indicatorul", d: "Este un LED care arată că boxa este pornită.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-auditiv67", foto: "img/t67-auditiv.webp", alt: "Un aparat auditiv și o baterie rotundă pe o pânză deschisă", cap: "Aparatul auditiv (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.7, y: 30.7, t: "Microfoanele", d: "Transformă sunetul într-un semnal electric slab.", k: ["m"] },
        { x: 46.1, y: 52.9, t: "Amplificatorul", d: "Se află în carcasă: un circuit integrat cu foarte multe tranzistoare mărește mai ales sunetele pe care omul nu le aude bine.", k: ["a"] },
        { x: 31.6, y: 39.7, t: "Tubul", d: "Conduce sunetul amplificat în ureche.", k: ["t"] },
        { x: 68.9, y: 63.5, t: "Bateria", d: "Dă energia necesară. Bateriile rotunde nu se lasă la îndemâna copiilor mici: înghițite, sunt foarte periculoase.", k: ["b"] }
      ] },
    { t: "fig", id: "foto-robot67", foto: "img/t67-robot.webp", alt: "Un robot cu două roți, cu placă electronică deasupra și o bandă LED aprinsă în față", cap: "Un robot școlar cu bandă LED (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 43.0, t: "Placa", d: "Un pin al ei poate da doar câțiva miliamperi, destul pentru baza unui tranzistor.", k: ["p"] },
        { x: 53.0, y: 69.3, t: "Banda LED", d: "Ia un curent mult mai mare, care trece prin colectorul tranzistorului.", k: ["l"] },
        { x: 65.5, y: 55.6, t: "Senzorul cu ultrasunete", d: "Măsoară distanța până la obstacol. După semnalul lui placa poate aprinde banda.", k: ["u"] },
        { x: 47.6, y: 58.2, t: "Bateriile", d: "Dau curentul pentru bandă și motoare. Tranzistorul doar îl comandă.", k: ["a"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: un robot aprinde o bandă LED", enunt: `Placa unui robot poate da pe un pin doar câțiva miliamperi, dar banda LED are nevoie de 0,5&nbsp;A. Un tranzistor are curentul colectorului de 100 de ori mai mare decât al bazei. Ce curent trebuie în bază? Ce curent are emitorul?`,
      seDa: [`<i>I</i><sub>c</sub> = 0,5&nbsp;A`, `<i>I</i><sub>c</sub> = 100·<i>I</i><sub>b</sub>`], si: [`datele sunt în SI`],
      pasi: [`<i>I</i><sub>b</sub> = ${fr(`<i>I</i><sub>c</sub>`, `100`)} = ${fr(`0,5&nbsp;A`, `100`)} = 0,005&nbsp;A = 5&nbsp;mA`, `<i>I</i><sub>e</sub> = <i>I</i><sub>b</sub> + <i>I</i><sub>c</sub> = 0,005&nbsp;A + 0,5&nbsp;A = 0,505&nbsp;A`, `Un curent mic comandă un curent de 100 de ori mai mare.`], r: `<i>I</i><sub>b</sub> = 5&nbsp;mA; <i>I</i><sub>e</sub> = 505&nbsp;mA` },
    { t: "exemplu", titlu: "Problemă rezolvată: amplificatorul microfonului", enunt: `Microfonul schimbă tensiunea din circuitul emitorului cu 10&nbsp;mV, iar curentul colectorului variază cu 2&nbsp;mA. În circuitul colectorului este un rezistor de 1&nbsp;kΩ. De câte ori este amplificată tensiunea?`,
      seDa: [`Δ<i>U</i><sub>1</sub> = 10&nbsp;mV`, `Δ<i>I</i><sub>c</sub> = 2&nbsp;mA`, `<i>R</i> = 1&nbsp;kΩ`], si: [`Δ<i>U</i><sub>1</sub> = 0,01&nbsp;V`, `Δ<i>I</i><sub>c</sub> = 2·10<sup>−3</sup>&nbsp;A`, `<i>R</i> = 10<sup>3</sup>&nbsp;Ω`],
      pasi: [`Δ<i>U</i><sub>2</sub> = <i>R</i>·Δ<i>I</i><sub>c</sub> = 10<sup>3</sup> × 2·10<sup>−3</sup>&nbsp;V = 2&nbsp;V`, `${fr(`Δ<i>U</i><sub>2</sub>`, `Δ<i>U</i><sub>1</sub>`)} = ${fr(`2&nbsp;V`, `0,01&nbsp;V`)} = 200`], r: `de 200 de ori` },
    { t: "exemplu", titlu: "Problemă rezolvată: rezistorul din baza tranzistorului", enunt: `Un pin al plăcii unui robot dă tensiunea de 5&nbsp;V. Pentru a aprinde complet banda LED, în baza tranzistorului trebuie un curent de 5&nbsp;mA. Între bază și emitor tensiunea este de 0,7&nbsp;V. Ce rezistor trebuie legat între pin și bază?`,
      seDa: [`<i>U</i> = 5&nbsp;V`, `<i>U</i><sub>1</sub> = 0,7&nbsp;V`, `<i>I</i> = 5&nbsp;mA`], si: [`<i>I</i> = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`Rezistorul și joncțiunea bază–emitor sunt legate în serie, deci pe rezistor rămâne <i>U</i><sub>2</sub> = <i>U</i> − <i>U</i><sub>1</sub> = 4,3&nbsp;V.`, `<i>R</i> = ${fr(`<i>U</i><sub>2</sub>`, `<i>I</i>`)} = ${fr(`4,3&nbsp;V`, `5·10<sup>−3</sup>&nbsp;A`)} = 860&nbsp;Ω`, `Fără rezistor curentul ar fi mult prea mare și s-ar putea strica atât tranzistorul, cât și pinul plăcii.`], r: `<i>R</i> = 860&nbsp;Ω` },
    { t: "exemplu", titlu: "Problemă rezolvată: câți electroni se pierd în bază", enunt: `Curentul emitorului unui tranzistor n–p–n este de 10&nbsp;mA. Din electronii porniți din emitor, 99&nbsp;% ajung în colector, iar ceilalți se recombină în bază. Determină curentul colectorului, curentul bazei și numărul de electroni care se recombină într-o secundă.`,
      seDa: [`<i>I</i><sub>E</sub> = 10&nbsp;mA`, `<i>I</i><sub>C</sub> = 0,99<i>I</i><sub>E</sub>`, `<i>e</i> = 1,6·10<sup>−19</sup>&nbsp;C`, `<i>t</i> = 1&nbsp;s`], si: [`<i>I</i><sub>E</sub> = 0,01&nbsp;A`],
      pasi: [`<i>I</i><sub>C</sub> = 0,99 × 10&nbsp;mA = 9,9&nbsp;mA`, `<i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> − <i>I</i><sub>C</sub> = 0,1&nbsp;mA = 10<sup>−4</sup>&nbsp;A`, `<i>N</i> = ${fr(`<i>I</i><sub>B</sub><i>t</i>`, `<i>e</i>`)} = ${fr(`10<sup>−4</sup>`, `1,6·10<sup>−19</sup>`)} ≈ 6,3·10<sup>14</sup>`, `Dacă baza ar fi groasă, s-ar recombina mult mai mulți electroni și tranzistorul ar amplifica slab.`], r: `<i>I</i><sub>C</sub> = 9,9&nbsp;mA; <i>I</i><sub>B</sub> = 0,1&nbsp;mA; <i>N</i> ≈ 6,3·10<sup>14</sup>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât ține bateria aparatului auditiv", enunt: `Bateria unui aparat auditiv are tensiunea de 1,45&nbsp;V și capacitatea de 300&nbsp;mA·h. Amplificatorul cu tranzistoare ia un curent mediu de 1,5&nbsp;mA. Câte zile ține bateria dacă aparatul este purtat 12&nbsp;h pe zi? Ce energie dă ea?`,
      seDa: [`<i>U</i> = 1,45&nbsp;V`, `<i>q</i> = 300&nbsp;mA·h`, `<i>I</i> = 1,5&nbsp;mA`], si: [`<i>q</i> = 0,3 × 3600&nbsp;C = 1080&nbsp;C`, `<i>I</i> = 1,5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`<i>t</i> = ${fr(`<i>q</i>`, `<i>I</i>`)} = ${fr(`1080`, `1,5·10<sup>−3</sup>`)}&nbsp;s = 7,2·10<sup>5</sup>&nbsp;s = 200&nbsp;h`, `200 : 12 ≈ 16,7, adică bateria ține circa 16 zile.`, `<i>W</i> = <i>q</i><i>U</i> = 1080 × 1,45&nbsp;J ≈ 1570&nbsp;J`], r: `circa 16 zile; <i>W</i> ≈ 1570&nbsp;J` },
    { t: "ret", titlu: "Reține", h: `<p>Tranzistorul are trei regiuni (emitor, bază, colector) și două joncțiuni p–n foarte apropiate. Curentul colectorului este aproape egal cu cel al emitorului.</p><p>O variație mică a tensiunii din circuitul emitorului produce o variație mare a tensiunii din circuitul colectorului: tranzistorul amplifică semnalele.</p>` },
    { t: "concepte", lista: ["tranzistorul", "tranzistorul n–p–n", "tranzistorul p–n–p", "bază", "emitor", "colector", "conectarea cu bază comună", "amplifica", "circuitelor integrate"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Câte joncțiuni p–n are un tranzistor?", opt: ["Una", "Două", "Trei", "Nici una"], c: 1, ex: "Între emitor și bază și între bază și colector." },
    { id: "q2", tip: "unic", text: "Cum se numește regiunea din mijloc a tranzistorului?", opt: ["Emitor", "Colector", "Bază", "Grilă"], c: 2, ex: "Baza este foarte subțire, de circa 10 μm." },
    { id: "q3", tip: "af", text: "Baza tranzistorului este groasă, ca să se recombine cât mai mulți electroni în ea.", c: false, ex: "Fals. Baza este subțire, ca majoritatea purtătorilor să treacă în colector." },
    { id: "q4", tip: "unic", text: "În conectarea cu bază comună joncțiunea colectorului este legată", opt: ["în sens direct", "în sens invers", "în scurtcircuit", "nu este legată"], c: 1, ex: "Fără curent în emitor, prin colector trece doar curentul mic al purtătorilor minoritari." },
    { id: "q5", tip: "mult", text: "Ce funcții poate îndeplini tranzistorul?", opt: ["Amplifică semnalele", "Închide și întrerupe circuitele", "Produce energie electrică", "Redresează curentul alternativ cu o singură joncțiune"], c: [0, 1], ex: "Tranzistorul nu este o sursă de energie: amplificarea folosește energia sursei din circuitul colectorului." },
    { id: "q6", tip: "comp", text: "Curentul emitorului este de 10&nbsp;mA, iar al colectorului de 9,8&nbsp;mA. Curentul bazei este ___ mA.", num: true, c: [0.2], ex: "Ib = Ie − Ic = 0,2 mA." },
    { id: "q7", tip: "unic", text: "Ce se schimbă în schemă când tranzistorul n–p–n este înlocuit cu unul p–n–p?", opt: ["Nimic", "Se inversează polaritățile surselor", "Se scoate rezistorul", "Se leagă colectorul la bază"], c: 1, ex: "Sensurile directe ale joncțiunilor se inversează." },
    { id: "q8", tip: "af", text: "Tranzistoarele funcționează bine la orice temperatură.", c: false, ex: "Fals. La temperaturi înalte conducția devine intrinsecă și impuritățile nu mai joacă niciun rol." },
    { id: "q9", tip: "pot", text: "Potrivește noțiunea cu descrierea ei.", st: ["Emitorul", "Baza", "Colectorul", "Circuitul integrat"], dr: ["Colectează purtătorii veniți prin bază", "Cristal cu multe elemente semiconductoare", "Regiunea din mijloc, foarte subțire", "Trimite purtătorii majoritari în bază"], c: [3, 2, 0, 1], ex: "Emitorul trimite, baza comandă, colectorul colectează." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Curentul emitorului unui tranzistor este de 5&nbsp;mA, iar curentul bazei, de 0,1&nbsp;mA. Determină curentul colectorului.",
      cer: [{ l: sb("I", "C"), u: "mA", v: 4.9 }], indiciu: "Curentul emitorului este suma curenților bazei și colectorului.",
      rez: { seDa: [`${sb("I", "E")} = 5&nbsp;mA`, `${sb("I", "B")} = 0,1&nbsp;mA`], si: ["curenții pot rămâne în mA"], pasi: [`${sb("I", "E")} = ${sb("I", "B")} + ${sb("I", "C")} ⇒ ${sb("I", "C")} = 5 − 0,1 = 4,9&nbsp;mA`], r: `${sb("I", "C")} = 4,9&nbsp;mA` } },
    { id: "p2", nivel: 1, text: "Un tranzistor cu curentul bazei de 0,1&nbsp;mA are curentul colectorului de 4,9&nbsp;mA. De câte ori este mai mare curentul colectorului decât al bazei?",
      cer: [{ l: "β", u: "", v: 49 }], indiciu: "Împarte curentul colectorului la curentul bazei.",
      rez: { seDa: [`${sb("I", "B")} = 0,1&nbsp;mA`, `${sb("I", "C")} = 4,9&nbsp;mA`], si: ["raportul nu depinde de unitate"], pasi: [`β = ${fr(sb("I", "C"), sb("I", "B"))} = ${fr("4,9", "0,1")} = 49`], r: "β = 49" } },
    { id: "p3", nivel: 2, text: "În circuitul emitorului tensiunea variază cu 0,05&nbsp;V, iar curentul colectorului variază cu 1&nbsp;mA. În circuitul colectorului se află un rezistor de 10&nbsp;kΩ. De câte ori este amplificată tensiunea?",
      cer: [{ l: "ΔU", u: "V", v: 10 }, { l: "K", u: "", v: 200 }], indiciu: "Variația tensiunii pe rezistor este ΔU = ΔI·R.",
      rez: { seDa: [`Δ${sb("U", "E")} = 0,05&nbsp;V`, `Δ${sb("I", "C")} = 1&nbsp;mA`, `${q("Rr")} = 10&nbsp;kΩ`], si: [`Δ${sb("I", "C")} = 0,001&nbsp;A; ${q("Rr")} = 10&nbsp;000${O}`], pasi: [`ΔU = Δ${sb("I", "C")}${q("Rr")} = 0,001 × 10&nbsp;000&nbsp;V = 10&nbsp;V`, `K = ${fr("ΔU", `Δ${sb("U", "E")}`)} = ${fr("10", "0,05")} = 200`], r: "ΔU = 10 V; tensiunea este amplificată de 200 de ori" } },
    { id: "p4", nivel: 2, text: "În circuitul emitorului, la tensiunea de 0,2&nbsp;V, trece un curent de 5&nbsp;mA. Curentul colectorului, de 4,9&nbsp;mA, trece printr-un rezistor de 2&nbsp;kΩ. De câte ori este mai mare puterea din rezistor decât puterea din circuitul emitorului?",
      cer: [{ l: sb("P", "1"), u: "mW", v: 1 }, { l: sb("P", "2"), u: "mW", v: 48.02 }], indiciu: "P₁ = UI; P₂ = I²R.",
      rez: { seDa: [`${sb("U", "E")} = 0,2&nbsp;V; ${sb("I", "E")} = 5&nbsp;mA`, `${sb("I", "C")} = 4,9&nbsp;mA; ${q("Rr")} = 2&nbsp;kΩ`], si: [`${sb("I", "E")} = 0,005&nbsp;A; ${sb("I", "C")} = 0,0049&nbsp;A; ${q("Rr")} = 2000${O}`], pasi: [`${sb("P", "1")} = 0,2 × 0,005&nbsp;W = 0,001&nbsp;W = 1&nbsp;mW`, `${sb("P", "2")} = ${sb("I", "C")}<sup>2</sup>${q("Rr")} = 0,0049² × 2000&nbsp;W ≈ 0,048&nbsp;W = 48&nbsp;mW`, `${fr(sb("P", "2"), sb("P", "1"))} ≈ 48`], r: "Puterea este de circa 48 de ori mai mare; energia vine de la sursa din circuitul colectorului" } },
    { id: "p5", nivel: 2, text: "Filamentul unei triode cu vid se încălzește la 6,3&nbsp;V cu un curent de 0,3&nbsp;A. Câtă energie consumă doar pentru încălzire în 8&nbsp;h? Un tranzistor nu are nevoie de această energie.",
      cer: [{ l: q("P"), u: "W", v: 1.89 }, { l: "W", u: "kJ", v: 54.43 }], indiciu: "P = UI; W = Pt.",
      rez: { seDa: [`${q("U")} = 6,3&nbsp;V`, `${q("I")} = 0,3&nbsp;A`, `${q("t")} = 8&nbsp;h`], si: [`${q("t")} = 28&nbsp;800&nbsp;s`], pasi: [`${q("P")} = ${q("U")}${q("I")} = 6,3 × 0,3&nbsp;W = 1,89&nbsp;W`, `W = ${q("P")}${q("t")} = 1,89 × 28&nbsp;800&nbsp;J ≈ 54&nbsp;400&nbsp;J`], r: `${q("P")} = 1,89&nbsp;W; W ≈ 54,4&nbsp;kJ` } },
    { id: "p6", nivel: 3, text: "Un circuit integrat conține 10⁹ tranzistoare pe 1&nbsp;cm². Ce arie îi revine unui tranzistor și ce latură ar avea un pătrat cu această arie?",
      cer: [{ l: sb("S", "1"), u: U(-13, "m²"), v: 1 }, { l: "a", u: "nm", v: 316.2 }], indiciu: "Împarte aria la numărul de tranzistoare și extrage rădăcina pătrată.",
      rez: { seDa: ["N = 10⁹", `${q("S")} = 1&nbsp;cm²`], si: [`${q("S")} = ${s("1", -4, "m²")}`], pasi: [`${sb("S", "1")} = ${fr(q("S"), "N")} = ${fr(`10<sup>−4</sup>`, `10<sup>9</sup>`)}&nbsp;m² = ${s("1", -13, "m²")}`, `a = ${rad(sb("S", "1"))} = ${rad(`10<sup>−13</sup>`)}&nbsp;m ≈ ${s("3,16", -7, "m")} ≈ 316&nbsp;nm`], r: `${sb("S", "1")} = 10<sup>−13</sup>&nbsp;m²; a ≈ 316&nbsp;nm` } }
  ]
};

/* ===================== 6.8 (e) ===================== */
T["6-8"] = {
  intro: "Câte grame de cupru se depun pe catod într-o oră? Cât timp trebuie ținută o piesă în baie ca s-o acoperi cu argint? Răspunsul îl dau legile electrolizei, stabilite de Michael Faraday în 1833, care au sugerat și existența unei sarcini electrice elementare.",
  invata: [
    { t: "p", h: `Admitem că la catod au ajuns N ioni pozitivi, fiecare cu masa ${sb("m", "0i")} și sarcina ${sb("q", "0i")}. Masa depusă este ${q("mdep")} = N${sb("m", "0i")}, iar sarcina transportată, ${q("q")} = N${sb("q", "0i")}. Raportul lor nu depinde de N: ${fr(q("mdep"), q("q"))} = ${fr(sb("m", "0i"), sb("q", "0i"))} = ${q("kel")}.` },
    { t: "fig", id: "foto-argintare68", foto: "img/t68-argintare.webp", alt: "O lingură ridicată dintr-un vas cu soluție; alături, o placă de argint", cap: "Argintarea unei linguri (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49.1, y: 52.9, t: "Lingura este catodul", d: "Ionii Ag⁺ primesc aici câte un electron și devin atomi de argint.", k: ["c"] },
        { x: 58.6, y: 74.1, t: "Placa de argint este anodul", d: "Atomii ei trec în soluție ca ioni, așa că placa se subțiază, iar concentrația soluției rămâne aceeași.", k: ["a"] },
        { x: 41.7, y: 80.7, t: "Soluția", d: "Transportă ionii. Băile industriale de argintare conțin substanțe toxice, de aceea se lucrează numai în ateliere specializate.", k: ["s"] },
        { x: 50.3, y: 15.9, t: "Firul", d: "Leagă lingura la borna negativă a sursei. Masa depusă depinde de curent și de timp.", k: ["f"] }
      ] },
    { t: "def", titlu: "Prima lege a lui Faraday", h: `<p>Masa substanței depuse la electrod este <b>direct proporțională cu sarcina electrică</b> transportată prin electrolit.</p><p>Coeficientul ${q("kel")} se numește <b>echivalent electrochimic</b>: este numeric egal cu masa depusă când prin electrolit trece sarcina de 1&nbsp;C. Unitatea lui este kg/C.</p>` },
    { t: "fbox", titlu: "primei legi a lui Faraday", f: `${q("mdep")} = ${q("kel")}${q("q")} = ${q("kel")}${q("I")}${q("t")}`, q: ["mdep", "kel", "q", "I", "t"], forme: { kel: `${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)}`, t: `${q("t")} = ${fr(q("mdep"), `${q("kel")}${q("I")}`)}`, I: `${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)}` }, nota: "Forma m = kIt este valabilă pentru un curent de intensitate constantă." },
    { t: "p", h: `Masa unui ion este ${fr(q("Mm"), q("NA"))}, iar sarcina lui este ${q("val")}${q("e")}, unde ${q("val")} este valența. Atunci ${q("kel")} = ${fr(q("Mm"), `${q("NA")}${q("e")}${q("val")}`)}. Produsul a două constante universale, ${q("Fy")} = ${q("NA")}${q("e")} = 96&nbsp;500&nbsp;C/mol, se numește <b>constanta lui Faraday</b>. Raportul ${fr(q("Mm"), q("val"))} se numește <b>echivalent chimic</b>.` },
    { t: "def", titlu: "A doua lege a lui Faraday", h: `<p>Echivalentul electrochimic al unei substanțe este <b>direct proporțional cu echivalentul chimic</b> al ei: ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))}.</p>` },
    { t: "fbox", titlu: "legii generale a electrolizei", f: `${q("mdep")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))} · ${q("I")}${q("t")}`, q: ["mdep", "Fy", "Mm", "val", "I", "t"], nota: "Pentru cupru (Cu²⁺): k = 0,064/(96 500 × 2) ≈ 3,3·10⁻⁷ kg/C; pentru argint (Ag⁺): k ≈ 1,12·10⁻⁶ kg/C." },
    { t: "sim", nume: "galvanizare" },
    { t: "stop", q: "Prin două băi legate în serie, una cu soluție de AgNO₃ și alta cu CuSO₄, trece același curent. Pe care catod se depune o masă mai mare de metal?",
      opt: ["Pe cel de cupru", "Pe cel de argint", "Se depun mase egale", "Nu se depune nimic"], c: 1,
      ex: "Sarcina este aceeași, dar k(Ag) = 0,108/96 500 ≈ 1,12·10⁻⁶ kg/C este mai mare decât k(Cu) = 0,064/(2 × 96 500) ≈ 3,3·10⁻⁷ kg/C.",
      indiciu: "Compară echivalentele chimice M/n ale celor două metale." },
    { t: "fig", id: "foto-bai68", foto: "img/t68-bai.webp", alt: "Două pahare legate în serie: unul cu plăci de argint, altul cu plăci de cupru în soluție albastră", cap: "Două băi legate în serie: aceeași sarcină, mase diferite (imagine ilustrativă, masele sunt un exemplu). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.9, y: 39.7, t: "Anodul de argint", d: "Argintul trece în soluție ca ioni Ag⁺.", k: ["a"] },
        { x: 38.2, y: 39.7, t: "Catodul de argint", d: "Fiecare electron depune câte un atom de argint.", k: ["c"] },
        { x: 61.8, y: 39.7, t: "Anodul de cupru", d: "Cuprul trece în soluție ca ioni Cu²⁺.", k: ["d"] },
        { x: 75.1, y: 39.7, t: "Catodul de cupru", d: "Pentru un atom de cupru sunt necesari doi electroni, iar atomul este și mai ușor. De aceea masa este de circa 3,4 ori mai mică.", k: ["e"] },
        { x: 50.3, y: 25.1, t: "Firul de legătură", d: "Băile sunt în serie, deci prin ele trece aceeași sarcină.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-balanta68", foto: "img/t68-balanta.webp", alt: "O balanță cu afișaj pe care stă o placă de cupru, lângă un pahar cu soluție albastră", cap: "Catodul cântărit după electroliză (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43.9, y: 43.0, t: "Placa de cupru (catodul)", d: "Se clătește și se usucă înainte de cântărire, altfel apa mărește masa.", k: ["p"] },
        { x: 20.1, y: 55.6, t: "Afișajul", d: "Arată 24,7 g. Înainte de experiment placa avea 23,2 g, deci s-au depus 1,5 g de cupru.", k: ["a"] },
        { x: 75.1, y: 63.5, t: "Soluția de CuSO₄", d: "Este toxică: se lucrează cu mănuși și ochelari și nu se varsă în chiuvetă.", k: ["s"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: un elev măsoară echivalentul electrochimic", enunt: "Un elev determină echivalentul electrochimic al cuprului. Electroliza soluției de CuSO₄ a durat 30&nbsp;min la un curent de 2,5&nbsp;A. Masa catodului era de 23,2&nbsp;g înainte și de 24,7&nbsp;g după experiment. Ce valoare a obținut elevul?",
      seDa: [`${q("t")} = 30&nbsp;min`, `${q("I")} = 2,5&nbsp;A`, `${sb("m", "1")} = 23,2&nbsp;g; ${sb("m", "2")} = 24,7&nbsp;g`], si: [`${q("t")} = 1800&nbsp;s`, `${q("mdep")} = ${sb("m", "2")} − ${sb("m", "1")} = 1,5&nbsp;g = ${s("1,5", -3, "kg")}`],
      pasi: [`${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`1,5${p10(-3)}`, "2,5 × 1800")}&nbsp;kg/C ≈ ${s("3,3", -7, "kg/C")}`], r: `${q("kel")} ≈ ${s("3,3", -7, "kg/C")}, la fel ca valoarea calculată din M/(Fn)` },
    { t: "p", h: `Legile electrolizei au avut o mare importanță în fizică. Faraday a observat că atomii echivalenți din punct de vedere chimic transportă cantități egale de electricitate. Din legea generală se poate afla sarcina elementară: ${q("e")} = ${fr(`${q("Mm")}${q("I")}${q("t")}`, `${q("mdep")}${q("NA")}${q("val")}`)}. Cu datele de astăzi se obține 1,6·10⁻¹⁹&nbsp;C. Primul care a estimat astfel această sarcină a fost George Stoney, în 1874.` },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "Fotografie din secolul al XIX-lea", titlu: "Michael Faraday (1791–1867)", h: "Fizician și chimist englez, autodidact, fiu de fierar. A descoperit inducția electromagnetică, a stabilit legile electrolizei și a introdus termenii electrod, anod, catod, ion, electrolit. A introdus ideea de câmp, care a stat la baza teoriei lui Maxwell." },
    { t: "ist", img: "img/savant-stoney.webp", sursa: "Portret ilustrativ", titlu: "George Johnstone Stoney (1826–1911)", h: "Fizician irlandez. În 1874 a arătat că în electroliză sarcina se transportă în porții egale și a făcut prima estimare a sarcinii elementare, circa 10⁻²⁰ C. Valoarea era de vreo 16 ori prea mică, fiindcă numărul de molecule nu se cunoștea încă bine. În 1891 a propus pentru această porție numele „electron”." },
    { t: "fig", id: "foto-robinet68", foto: "img/t68-robinet.webp", alt: "Un robinet lucios cu picături de apă deasupra unei chiuvete albe", cap: "Robinetul cromat (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.7, y: 43.7, t: "Stratul de crom", d: "Are mai puțin de un micrometru, dar este dur și lucios.", k: ["c"] },
        { x: 58.8, y: 45.0, t: "Stratul de nichel", d: "Se află sub crom, este mai gros și apără alama de coroziune.", k: ["n"] },
        { x: 51.3, y: 11.2, t: "Mânerul", d: "Dacă este de plastic, întâi i se dă un strat conductor, fiindcă altfel nu poate fi catod.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-memorie68", foto: "img/t68-memorie.webp", alt: "Un modul verde de memorie cu un șir de contacte aurii pe margine", cap: "Contactele aurite ale unei memorii (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 63.2, y: 74.1, t: "Contactele aurite", d: "Aurul conduce bine și nu oxidează. Stratul are sub un micrometru.", k: ["c"] },
        { x: 46.1, y: 39.7, t: "Circuitele integrate", d: "În ele se păstrează datele, cu ajutorul a miliarde de tranzistoare și condensatoare.", k: ["m"] },
        { x: 34.6, y: 58.2, t: "Decupajul", d: "Nu lasă modulul să fie introdus invers.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-aurite68", foto: "img/t68-aurite.webp", alt: "Un inel cenușiu, un inel auriu și un lănțișor pe o piatră", cap: "Un inel înainte și după aurire (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.8, y: 62.2, t: "Inelul înainte de aurire", d: "Se curăță bine de grăsime, altfel aurul nu se prinde.", k: ["i"] },
        { x: 54.7, y: 62.2, t: "Inelul aurit", d: "Pe suprafață are un strat de aur gros de obicei de câțiva micrometri sau mai subțire.", k: ["a"] },
        { x: 89.3, y: 58.2, t: "Lănțișorul", d: "Aria lui este mare, deci la aceeași grosime are nevoie de mai mult aur.", k: ["l"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: straturi metalice depuse prin electroliză</b> <table class="tab"><tr><th>Obiectul</th><th>Stratul</th><th>La ce folosește</th></tr><tr><td>Tacâmurile argintate</td><td>argint, 20–30 μm</td><td>luciu și igienă, cu mult mai puțin argint decât la tacâmurile masive</td></tr><tr><td>Robinetul</td><td>nichel, circa 10 μm, apoi crom, sub 1 μm</td><td>nichelul apără de coroziune, cromul nu se zgârie ușor</td></tr><tr><td>Contactele memoriei calculatorului</td><td>aur, sub 1 μm</td><td>aurul nu oxidează, deci contactul rămâne bun</td></tr><tr><td>Cutia de conserve</td><td>cositor, circa 1 μm</td><td>oțelul nu ajunge în contact cu alimentele</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât timp se argintează o linguriță", enunt: `O linguriță cu aria de 50&nbsp;cm² trebuie acoperită cu un strat de argint gros de 20&nbsp;μm. Curentul este de 0,5&nbsp;A. Cât timp stă lingurița în baie? Densitatea argintului este de 10&nbsp;500&nbsp;kg/m³, iar echivalentul lui electrochimic, de 1,12·10<sup>−6</sup>&nbsp;kg/C.`,
      seDa: [`<i>S</i> = 50&nbsp;cm²`, `<i>h</i> = 20&nbsp;μm`, `<i>I</i> = 0,5&nbsp;A`, `<i>ρ</i> = 10&nbsp;500&nbsp;kg/m³`, `<i>k</i> = 1,12·10<sup>−6</sup>&nbsp;kg/C`], si: [`<i>S</i> = 5·10<sup>−3</sup>&nbsp;m²`, `<i>h</i> = 2·10<sup>−5</sup>&nbsp;m`],
      pasi: [`<i>m</i> = <i>ρ</i><i>S</i><i>h</i> = 10&nbsp;500 × 5·10<sup>−3</sup> × 2·10<sup>−5</sup>&nbsp;kg = 1,05·10<sup>−3</sup>&nbsp;kg`, `<i>t</i> = ${fr(`<i>m</i>`, `<i>k</i><i>I</i>`)} = ${fr(`1,05·10<sup>−3</sup>`, `1,12·10<sup>−6</sup> × 0,5`)}&nbsp;s ≈ 1,9·10<sup>3</sup>&nbsp;s ≈ 31&nbsp;min`, `Verifică în simulare: argint, 0,5 A, 31 min.`], r: `<i>t</i> ≈ 31&nbsp;min; pe linguriță se depune circa 1&nbsp;g de argint` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât aur este pe contactele unei memorii", enunt: `Un modul de memorie are 288 de contacte, fiecare cu aria de 2,5&nbsp;mm², acoperite cu un strat de aur gros de 0,8&nbsp;μm. Ce masă de aur s-a depus și ce sarcină a trecut prin baie? În soluție aurul se află sub formă de ioni cu valența 1; <i>M</i> = 0,197&nbsp;kg/mol, <i>ρ</i> = 19&nbsp;300&nbsp;kg/m³.`,
      seDa: [`<i>N</i> = 288`, `<i>S</i><sub>1</sub> = 2,5&nbsp;mm²`, `<i>h</i> = 0,8&nbsp;μm`, `<i>n</i> = 1`], si: [`<i>S</i><sub>1</sub> = 2,5·10<sup>−6</sup>&nbsp;m²`, `<i>h</i> = 8·10<sup>−7</sup>&nbsp;m`],
      pasi: [`<i>S</i> = <i>N</i><i>S</i><sub>1</sub> = 288 × 2,5·10<sup>−6</sup>&nbsp;m² = 7,2·10<sup>−4</sup>&nbsp;m²`, `<i>m</i> = <i>ρ</i><i>S</i><i>h</i> = 19&nbsp;300 × 7,2·10<sup>−4</sup> × 8·10<sup>−7</sup>&nbsp;kg ≈ 1,1·10<sup>−5</sup>&nbsp;kg`, `<i>q</i> = ${fr(`<i>m</i><i>F</i><i>n</i>`, `<i>M</i>`)} = ${fr(`1,1·10<sup>−5</sup> × 96&nbsp;500 × 1`, `0,197`)}&nbsp;C ≈ 5,4&nbsp;C`, `Sunt doar 11 mg de aur. Din milioane de aparate vechi se adună însă kilograme, de aceea electronicele se duc la reciclare.`], r: `<i>m</i> ≈ 1,1·10<sup>−5</sup>&nbsp;kg = 11&nbsp;mg; <i>q</i> ≈ 5,4&nbsp;C` },
    { t: "exemplu", titlu: "Problemă rezolvată: energia pentru un kilogram de cupru rafinat", enunt: `Cuprul pentru cabluri se rafinează prin electroliză la tensiunea de 0,3&nbsp;V. Ce sarcină trece prin baie pentru 1&nbsp;kg de cupru și câtă energie se consumă? Pentru cupru <i>k</i> = 3,3·10<sup>−7</sup>&nbsp;kg/C.`,
      seDa: [`<i>m</i> = 1&nbsp;kg`, `<i>U</i> = 0,3&nbsp;V`, `<i>k</i> = 3,3·10<sup>−7</sup>&nbsp;kg/C`], si: [`datele sunt în SI`],
      pasi: [`<i>q</i> = ${fr(`<i>m</i>`, `<i>k</i>`)} = ${fr(`1`, `3,3·10<sup>−7</sup>`)}&nbsp;C ≈ 3·10<sup>6</sup>&nbsp;C`, `<i>W</i> = <i>q</i><i>U</i> = 3·10<sup>6</sup> × 0,3&nbsp;J = 9·10<sup>5</sup>&nbsp;J`, `1 kW·h = 3,6·10<sup>6</sup>&nbsp;J, deci <i>W</i> = 0,25&nbsp;kW·h: cât consumă un fierbător de 2&nbsp;kW în 7,5 minute.`], r: `<i>q</i> ≈ 3·10<sup>6</sup>&nbsp;C; <i>W</i> ≈ 9·10<sup>5</sup>&nbsp;J = 0,25&nbsp;kW·h` },
    { t: "ret", titlu: "Reține", h: `<p>${q("mdep")} = ${q("kel")}${q("I")}${q("t")} (prima lege); ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))} (a doua lege); ${q("Fy")} = 96&nbsp;500&nbsp;C/mol.</p><p>Echivalentul electrochimic este masa depusă la trecerea sarcinii de 1&nbsp;C.</p>` },
    { t: "marimi", lista: ["mdep", "kel", "q", "I", "t", "Mm", "val", "Fy", "NA"] },
    { t: "concepte", lista: ["prima lege a lui Faraday", "echivalent electrochimic", "constanta lui Faraday", "echivalent chimic", "a doua lege a lui Faraday", "legea generală a electrolizei"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce depinde masa substanței depuse la electrod, după prima lege a lui Faraday?", opt: ["De concentrația soluției", "De sarcina transportată prin electrolit", "De forma electrozilor", "De tensiune"], c: 1, ex: "m = kq: masa este proporțională cu sarcina." },
    { id: "q2", tip: "unic", text: "Care este unitatea echivalentului electrochimic în SI?", opt: ["C/kg", "kg/C", "kg/mol", "C/mol"], c: 1, ex: "k = m/q, deci kg/C." },
    { id: "q3", tip: "af", text: "Prin doi electroliți cu concentrații diferite trece aceeași sarcină. Masele depuse din aceeași substanță sunt egale.", c: true, ex: "Adevărat: masa depinde de sarcină și de substanță, nu de concentrație." },
    { id: "q4", tip: "comp", text: "Constanta lui Faraday are valoarea F = ___ C/mol.", num: true, c: [96500], ex: "F = NAe ≈ 6,02·10²³ × 1,6·10⁻¹⁹ ≈ 96 500 C/mol." },
    { id: "q5", tip: "unic", text: "Ce se numește echivalent chimic?", opt: ["Raportul dintre masa molară și valență", "Masa depusă la trecerea a 1 C", "Produsul NAe", "Masa unui ion"], c: 0, ex: "Echivalentul chimic este M/n." },
    { id: "q6", tip: "unic", text: "De câte ori crește masa depusă dacă intensitatea curentului se dublează, iar timpul se triplează?", opt: ["De 2 ori", "De 3 ori", "De 5 ori", "De 6 ori"], c: 3, ex: "m = kIt crește de 2 × 3 = 6 ori." },
    { id: "q7", tip: "mult", text: "Ce mărimi trebuie cunoscute pentru a afla sarcina elementară din electroliză?", opt: ["Masa depusă și timpul", "Intensitatea curentului", "Masa molară și valența", "Numărul lui Avogadro"], c: [0, 1, 2, 3], ex: "e = MIt/(mNAn)." },
    { id: "q8", tip: "af", text: "Echivalentul electrochimic al cuprului (Cu²⁺) este mai mic decât al argintului (Ag⁺).", c: true, ex: "Adevărat: M/n este 0,032 kg/mol la cupru și 0,108 kg/mol la argint." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei.", st: ["Echivalentul electrochimic", "Constanta lui Faraday", "Masa molară", "Sarcina electrică"], dr: ["kg/mol", "C", "kg/C", "C/mol"], c: [2, 3, 0, 1], ex: "[k] = kg/C; [F] = C/mol; [M] = kg/mol; [q] = C." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Ce sarcină a trecut prin electrolit în timpul în care la catod s-au depus 1,7&nbsp;g de zinc? Echivalentul electrochimic al zincului este ${s("3,4", -7, "kg/C")}.`,
      cer: [{ l: q("q"), u: "C", v: 5000 }], indiciu: "Din m = kq exprimă sarcina.",
      rez: { seDa: [`${q("mdep")} = 1,7&nbsp;g`, `${q("kel")} = ${s("3,4", -7, "kg/C")}`], si: [`${q("mdep")} = ${s("1,7", -3, "kg")}`], pasi: [`${q("q")} = ${fr(q("mdep"), q("kel"))} = ${fr(`1,7${p10(-3)}`, `3,4${p10(-7)}`)}&nbsp;C = 5000&nbsp;C`], r: `${q("q")} = 5000&nbsp;C` } },
    { id: "p2", nivel: 1, text: "Determină echivalentul electrochimic și masa cuprului depus într-o oră la un curent de 5&nbsp;A. Pentru cupru M = 0,064&nbsp;kg/mol, n = 2.",
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 3.316 }, { l: q("mdep"), u: "g", v: 5.969 }], indiciu: "k = M/(Fn); m = kIt.",
      rez: { seDa: [`${q("Mm")} = 0,064&nbsp;kg/mol`, `${q("val")} = 2`, `${q("I")} = 5&nbsp;A`, `${q("t")} = 1&nbsp;h`], si: [`${q("t")} = 3600&nbsp;s`], pasi: [`${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)} = ${fr("0,064", "96&nbsp;500 × 2")}&nbsp;kg/C ≈ ${s("3,32", -7, "kg/C")}`, `${q("mdep")} = ${q("kel")}${q("I")}${q("t")} = 3,32${p10(-7)} × 5 × 3600&nbsp;kg ≈ ${s("5,97", -3, "kg")}`], r: `${q("kel")} ≈ ${s("3,3", -7, "kg/C")}; ${q("mdep")} ≈ 5,97&nbsp;g` } },
    { id: "p3", nivel: 2, text: `La electroliza soluției de sulfat de zinc s-au depus 10,2&nbsp;g de zinc într-o oră. Echivalentul electrochimic al zincului este ${s("3,4", -7, "kg/C")}, iar rezistența băii este de 3&nbsp;Ω. Determină tensiunea dintre electrozi.`,
      cer: [{ l: q("I"), u: "A", v: 8.333 }, { l: q("U"), u: "V", v: 25 }], indiciu: "Află curentul din m = kIt, apoi U = IR.",
      rez: { seDa: [`${q("mdep")} = 10,2&nbsp;g`, `${q("t")} = 1&nbsp;h`, `${q("kel")} = ${s("3,4", -7, "kg/C")}`, `${q("Rr")} = 3${O}`], si: [`${q("mdep")} = ${s("1,02", -2, "kg")}`, `${q("t")} = 3600&nbsp;s`], pasi: [`${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)} = ${fr(`1,02${p10(-2)}`, `3,4${p10(-7)} × 3600`)}&nbsp;A ≈ 8,33&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 8,33 × 3&nbsp;V ≈ 25&nbsp;V`], r: `${q("U")} ≈ 25&nbsp;V` } },
    { id: "p4", nivel: 2, text: `În 10&nbsp;h de electroliză pe electrod s-au depus 144&nbsp;g de argint, iar puterea consumată a fost de 200&nbsp;W. Echivalentul electrochimic al argintului este ${s("1,12", -6, "kg/C")}. Determină rezistența electrolitului.`,
      cer: [{ l: q("I"), u: "A", v: 3.571 }, { l: q("Rr"), u: "Ω", v: 15.68 }], indiciu: "Află curentul din m = kIt, apoi R = P/I².",
      rez: { seDa: [`${q("t")} = 10&nbsp;h`, `${q("mdep")} = 144&nbsp;g`, `${q("P")} = 200&nbsp;W`, `${q("kel")} = ${s("1,12", -6, "kg/C")}`], si: [`${q("t")} = 36&nbsp;000&nbsp;s`, `${q("mdep")} = 0,144&nbsp;kg`], pasi: [`${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)} = ${fr("0,144", `1,12${p10(-6)} × 36&nbsp;000`)}&nbsp;A ≈ 3,57&nbsp;A`, `${q("Rr")} = ${fr(q("P"), `${q("I")}<sup>2</sup>`)} = ${fr("200", "3,57²")}${O} ≈ 15,7${O}`], r: `${q("Rr")} ≈ 15,7${O}` } },
    { id: "p5", nivel: 2, text: `Un elev a ținut o piesă în soluție de CuSO₄ timp de 20&nbsp;min la un curent de 1,5&nbsp;A, iar masa piesei a crescut cu 0,6&nbsp;g. Ce valoare a echivalentului electrochimic a obținut?`,
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 3.333 }], indiciu: "k = m/(It).",
      rez: { seDa: [`${q("t")} = 20&nbsp;min`, `${q("I")} = 1,5&nbsp;A`, `${q("mdep")} = 0,6&nbsp;g`], si: [`${q("t")} = 1200&nbsp;s`, `${q("mdep")} = ${s("6", -4, "kg")}`], pasi: [`${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`6${p10(-4)}`, "1,5 × 1200")}&nbsp;kg/C ≈ ${s("3,33", -7, "kg/C")}`], r: `${q("kel")} ≈ ${s("3,3", -7, "kg/C")}` } },
    { id: "p6", nivel: 3, text: "O statuetă cu aria suprafeței de 60&nbsp;cm² este catodul unei băi cu soluție de AgNO₃. În cât timp se acoperă cu un strat de argint gros de 75&nbsp;μm la un curent de 2&nbsp;A? Pentru argint M = 0,108&nbsp;kg/mol, n = 1, densitatea 10&nbsp;500&nbsp;kg/m³.",
      cer: [{ l: q("mdep"), u: "g", v: 4.725 }, { l: q("t"), u: "min", v: 35.18 }], indiciu: "m = ρSh; k = M/(Fn); t = m/(kI).",
      rez: { seDa: [`${q("S")} = 60&nbsp;cm²`, "h = 75 μm", `${q("I")} = 2&nbsp;A`, `${q("Mm")} = 0,108&nbsp;kg/mol; ${q("val")} = 1`, "ρ = 10 500 kg/m³"], si: [`${q("S")} = ${s("6", -3, "m²")}`, `h = ${s("7,5", -5, "m")}`], pasi: [`${q("mdep")} = ρ${q("S")}h = 10&nbsp;500 × 6${p10(-3)} × 7,5${p10(-5)}&nbsp;kg ≈ ${s("4,73", -3, "kg")}`, `${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)} = ${fr("0,108", "96&nbsp;500")}&nbsp;kg/C ≈ ${s("1,12", -6, "kg/C")}`, `${q("t")} = ${fr(q("mdep"), `${q("kel")}${q("I")}`)} = ${fr(`4,73${p10(-3)}`, `1,12${p10(-6)} × 2`)}&nbsp;s ≈ 2110&nbsp;s`], r: `${q("t")} ≈ 2110&nbsp;s ≈ 35&nbsp;min` } }
  ]
};

/* ===================== 6.9 (e) ===================== */
T["6-9"] = {
  intro: "De ce curentul prin gaz se oprește uneori la o valoare fixă, oricât ai mări tensiunea, iar apoi crește brusc? Afli cum ionizarea prin ciocniri transformă câțiva electroni într-o avalanșă și în ce condiții descărcarea devine autonomă.",
  invata: [
    { t: "p", h: `Tubul cu gazul cercetat are doi electrozi, catodul și anodul, iar tensiunea dintre ei se schimbă cu un potențiometru. Un ionizator formează în fiecare secundă un număr constant de purtători. Electronii și ionii negativi merg spre anod, ionii pozitivi spre catod; ajunși la electrozi, ei se neutralizează.` },
    { t: "fig", id: "foto-montaj69", foto: "img/t69-montaj.webp", alt: "Un tub de sticlă cu doi electrozi, o sursă de tensiune și un aparat de măsură pe o masă de laborator", cap: "Montaj pentru studiul descărcării în gaz (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.1, y: 49.7, t: "Catodul", d: "Aici ajung ionii pozitivi.", k: ["c"] },
        { x: 65.0, y: 54.2, t: "Anodul", d: "Aici ajung electronii și ionii negativi.", k: ["a"] },
        { x: 49.9, y: 62.2, t: "Tubul cu gaz", d: "Fără ionizator are foarte puțini purtători liberi și aproape că nu conduce.", k: ["t"] },
        { x: 11.2, y: 58.2, t: "Sursa", d: "Tensiunea ei se schimbă de la zero la valori mari. Lucrează cu ea numai profesorul.", k: ["s"] },
        { x: 85.6, y: 58.2, t: "Aparatul de măsură", d: "Curentul din tub este foarte mic, de ordinul microamperilor, de aceea se folosește un microampermetru.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-iu69", foto: "img/t41-fond.webp", alt: "Graficul curentului în funcție de tensiune: creștere liniară OA, creștere mai lentă AB, saturație BC și creștere bruscă CD", cap: "Caracteristica curent–tensiune a descărcării în gaz. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 79.4, t: "Porțiunea OA", d: "La tensiuni mici curentul este proporțional cu tensiunea: legea lui Ohm se respectă.", k: ["oa"] },
        { x: 41.7, y: 55.6, t: "Porțiunea AB", d: "Curentul crește mai încet: tot mai mulți purtători ajung la electrozi înainte să se recombine.", k: ["ab"] },
        { x: 63.2, y: 46.3, t: "Saturația BC", d: "Fiecare secundă ajung la electrozi tot atâția purtători câți formează ionizatorul. Curentul de saturație Iₛ nu mai crește cu tensiunea.", k: ["bc"] },
        { x: 75.9, y: 26.5, t: "Porțiunea CD", d: "Curentul crește brusc: electronii accelerați ionizează moleculele prin ciocniri și apar purtători noi.", k: ["cd"] }
      ] },
    { t: "def", titlu: "Curentul de saturație", h: `<p>Când toți purtătorii formați de ionizator într-o secundă ajung la electrozi, curentul atinge valoarea de <b>saturație</b> ${q("Isat")}. Dacă ionizatorul este oprit, purtători noi nu mai apar și descărcarea încetează: este o <b>descărcare neautonomă</b>.</p>` },
    { t: "p", h: `Pe drumul liber mediu ${q("lmb")} dintre două ciocniri câmpul efectuează asupra unui purtător cu sarcina e lucrul L = eEλ, care îi mărește energia cinetică. Ionii sunt mai mari și se ciocnesc mai des, deci drumul lor liber ${sb("λ", "i")} este mult mai mic decât al electronilor ${sb("λ", "e")}.` },
    { t: "def", titlu: "Ionizarea prin ciocniri", h: `<p>Când energia primită de electron între două ciocniri atinge energia de ionizare, el poate ioniza molecula la ciocnire: are loc <b>ionizarea prin ciocniri de electroni</b>. Condiția este ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "e")}.</p><p>După fiecare ionizare se obțin doi electroni liberi, apoi 4, 8, 16…: se formează o <b>avalanșă de electroni</b>. Fără ionizator descărcarea este încă neautonomă.</p>` },
    { t: "fig", id: "foto-zapada69", foto: "img/t69-zapada.webp", alt: "O avalanșă de zăpadă care se lărgește pe un versant abrupt", cap: "Comparație: avalanșa de zăpadă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.9, y: 7.9, t: "Pornirea", d: "Câțiva bulgări sunt de ajuns, așa cum este de ajuns un electron liber.", k: ["p"] },
        { x: 35.7, y: 39.7, t: "Creșterea", d: "Zăpada în mișcare desprinde altă zăpadă. La fel, fiecare electron eliberează alții.", k: ["c"] },
        { x: 64.0, y: 74.1, t: "La capăt", d: "Masa este uriașă față de cea de la început. După 20 de dublări un electron devine un milion.", k: ["j"] }
      ] },
    { t: "fbox", titlu: "condiției de ionizare prin ciocniri", f: `${q("W0")} = ${q("e")}${q("E")}${q("lmb")}`, q: ["W0", "e", "E", "lmb"], forme: { E: `${q("E")} = ${fr(q("W0"), `${q("e")}${q("lmb")}`)}` }, nota: "Pentru electroni se ia λe; pentru ioni, λi, mult mai mic, deci ionii au nevoie de un câmp mult mai intens." },
    { t: "sim", nume: "avalansa" },
    { t: "p", h: `La tensiuni și mai mari câmpul atinge valoarea la care și ionii pozitivi produc ionizare prin ciocniri: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "i")}. Ionii lovesc puternic catodul și scot din el electroni, care pornesc noi avalanșe. Descărcarea continuă și după oprirea ionizatorului: devine <b>descărcare autonomă</b>. Această relație este condiția de trecere de la descărcarea neautonomă la cea autonomă.` },
    { t: "sim", nume: "descarcare" },
    { t: "stop", q: "Ce se întâmplă cu curentul de saturație dacă ionizatorul formează de două ori mai mulți purtători pe secundă?",
      opt: ["Se înjumătățește", "Se dublează", "Nu se schimbă", "Devine zero"], c: 1,
      ex: "La saturație toți purtătorii formați într-o secundă ajung la electrozi, deci Iₛ este proporțional cu numărul lor.",
      indiciu: "Gândește-te de ce depinde curentul de saturație." },
    { t: "fig", id: "foto-detector69", foto: "img/t69-detector.webp", alt: "Un detector de fum desfăcut: placa electronică, o cameră metalică rotundă și capacul alb", cap: "Un detector de fum cu ionizare, deschis (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 42.8, y: 41.0, t: "Camera de ionizare", d: "O sursă radioactivă foarte slabă ionizează aerul din ea. Curentul este de saturație, deci descărcarea este neautonomă. Camera nu se deschide niciodată.", k: ["c"] },
        { x: 31.2, y: 63.5, t: "Circuitul integrat", d: "Observă că fumul a micșorat curentul și pornește alarma.", k: ["i"] },
        { x: 28.8, y: 47.6, t: "Buzerul", d: "Este un disc piezoelectric care produce sunetul alarmei.", k: ["d"] },
        { x: 67.0, y: 37.0, t: "Fantele", d: "Prin ele intră fumul. Nu le vopsi și nu le acoperi.", k: ["g"] }
      ] },
    { t: "fig", id: "foto-aragaz69", foto: "img/t69-aragaz.webp", alt: "Un arzător de aragaz; o scânteie sare de la un electrod cu izolator alb, iar gazul se aprinde", cap: "Aprinderea electrică a aragazului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.3, y: 71.4, t: "Electrodul", d: "Are un izolator de ceramică. Pe el apare o tensiune de circa 10 kV.", k: ["e"] },
        { x: 41.7, y: 50.3, t: "Scânteia", d: "Este o descărcare autonomă foarte scurtă: avalanșele transformă aerul în conductor.", k: ["s"] },
        { x: 22.3, y: 41.0, t: "Flacăra", d: "Scânteia încălzește gazul într-un singur punct, apoi arderea se răspândește. Dacă gazul nu se aprinde în câteva secunde, închide robinetul și aerisește.", k: ["f"] }
      ] },
    { t: "ist", img: "img/savant-townsend.webp", sursa: "Portret ilustrativ", titlu: "John Sealy Townsend (1868–1957)", h: "Fizician născut în Irlanda, elev al lui J. J. Thomson și profesor la Oxford. În jurul anului 1900 a explicat creșterea bruscă a curentului prin gaze: electronii accelerați de câmp ionizează moleculele prin ciocniri și formează avalanșe. Avalanșa de electroni se numește și astăzi „avalanșa Townsend”." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: avalanșa de electroni în practică</b> <table class="tab"><tr><th>Unde</th><th>Ce se întâmplă</th><th>La ce folosește</th></tr><tr><td>Contorul Geiger</td><td>o particulă radioactivă pornește o avalanșă</td><td>fiecare avalanșă se aude ca un țăcănit</td></tr><tr><td>Bujia</td><td>tensiunea înaltă produce avalanșa în aer</td><td>aprinde combustibilul</td></tr><tr><td>Tubul cu neon</td><td>gazul este la presiune mică</td><td>descărcarea pornește la un câmp mai slab</td></tr><tr><td>Bricheta sau aragazul cu aprindere electrică</td><td>scânteia sare între două vârfuri</td><td>aprinde gazul</td></tr><tr><td>Detectorul de fum</td><td>un ionizator slab întreține un curent de saturație</td><td>fumul micșorează curentul și pornește alarma; aici nu există avalanșă</td></tr></table>` },
    { t: "fig", id: "foto-geiger69", foto: "img/t69-geiger.webp", alt: "Un aparat cu o sondă metalică legată prin cablu, lângă o bucată de rocă", cap: "Contorul Geiger (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 77.4, y: 52.9, t: "Sonda", d: "Conține tubul Geiger. O singură particulă care ionizează gazul pornește o avalanșă.", k: ["s"] },
        { x: 26.4, y: 63.5, t: "Aparatul", d: "Numără impulsurile de curent și scoate câte un țăcănit pentru fiecare.", k: ["a"] },
        { x: 47.6, y: 74.1, t: "Proba de rocă", d: "Granitul, de exemplu, are puțin uraniu și toriu, de aceea sonda țăcăne ceva mai des lângă el. Aceasta nu este periculos.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-tub69", foto: "img/t69-tub.webp", alt: "Un tub de sticlă cu un cilindru metalic și un fir subțire pe axa lui", cap: "Tubul Geiger–Müller (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.4, y: 56.9, t: "Cilindrul metalic", d: "Este catodul. Primește ionii pozitivi.", k: ["c"] },
        { x: 53.6, y: 47.9, t: "Firul subțire", d: "Este anodul. Lângă el câmpul este foarte intens, deci avalanșele se formează aici.", k: ["a"] },
        { x: 80.4, y: 38.4, t: "Gazul", d: "Este rarefiat, ca drumul liber al electronilor să fie mare.", k: ["g"] },
        { x: 13.4, y: 56.9, t: "Contactele", d: "Prin ele se aplică o tensiune de câteva sute de volți.", k: ["b"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: contorul Geiger", enunt: `Un electron liber pornește o avalanșă în care numărul de electroni se dublează de 20 de ori. Câți electroni ajung la anod și ce sarcină transportă?`,
      seDa: [`20 de dublări`, `${q("e")} = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`datele sunt în SI`],
      pasi: [`<i>N</i> = 2<sup>20</sup> = 1&nbsp;048&nbsp;576 ≈ 1,05·10<sup>6</sup>`, `Sarcina: <i>q</i> = <i>N</i>${q("e")} = 1,05·10<sup>6</sup> × 1,6·10<sup>−19</sup>&nbsp;C ≈ 1,7·10<sup>−13</sup>&nbsp;C`], r: `<i>N</i> ≈ 1,05·10<sup>6</sup>; <i>q</i> ≈ 1,7·10<sup>−13</sup>&nbsp;C` },
    { t: "exemplu", titlu: "Problemă rezolvată: de ce tuburile cu neon au presiune mică?", enunt: `Energia de ionizare a unui gaz este de 15&nbsp;eV, iar drumul liber mediu al electronului este de 5·10<sup>−6</sup>&nbsp;m la presiunea atmosferică. Ce câmp este necesar pentru ionizarea prin ciocniri? Dar dacă presiunea scade de 100 de ori, iar drumul liber crește de 100 de ori?`,
      seDa: [`${q("W0")} = 15&nbsp;eV`, `<i>λ</i><sub>1</sub> = 5·10<sup>−6</sup>&nbsp;m`, `<i>λ</i><sub>2</sub> = 100·<i>λ</i><sub>1</sub>`], si: [`${q("W0")} = 2,4·10<sup>−18</sup>&nbsp;J`, `<i>λ</i><sub>2</sub> = 5·10<sup>−4</sup>&nbsp;m`],
      pasi: [`<i>E</i><sub>1</sub> = ${fr(`${q("W0")}`, `${q("e")}<i>λ</i><sub>1</sub>`)} = ${fr(`2,4·10<sup>−18</sup>`, `1,6·10<sup>−19</sup> × 5·10<sup>−6</sup>`)}&nbsp;V/m = 3·10<sup>6</sup>&nbsp;V/m`, `<i>E</i><sub>2</sub> = ${fr(`<i>E</i><sub>1</sub>`, `100`)} = 3·10<sup>4</sup>&nbsp;V/m: la presiune mică descărcarea pornește mult mai ușor.`], r: `<i>E</i><sub>1</sub> = 3·10<sup>6</sup>&nbsp;V/m; <i>E</i><sub>2</sub> = 3·10<sup>4</sup>&nbsp;V/m` },
    { t: "exemplu", titlu: "Problemă rezolvată: scânteia de la aragaz", enunt: `La aprinderea aragazului scânteia sare între electrod și arzător, aflate la 4&nbsp;mm unul de altul. În aer avalanșa pornește la un câmp de circa 3·10<sup>6</sup>&nbsp;V/m. Ce tensiune este necesară? Ce sarcină trece prin scânteie dacă energia ei este de 2&nbsp;mJ?`,
      seDa: [`<i>d</i> = 4&nbsp;mm`, `<i>E</i> = 3·10<sup>6</sup>&nbsp;V/m`, `<i>W</i> = 2&nbsp;mJ`], si: [`<i>d</i> = 4·10<sup>−3</sup>&nbsp;m`, `<i>W</i> = 2·10<sup>−3</sup>&nbsp;J`],
      pasi: [`<i>U</i> = <i>E</i><i>d</i> = 3·10<sup>6</sup> × 4·10<sup>−3</sup>&nbsp;V = 12&nbsp;000&nbsp;V = 12&nbsp;kV`, `<i>q</i> = ${fr(`<i>W</i>`, `<i>U</i>`)} = ${fr(`2·10<sup>−3</sup>`, `12&nbsp;000`)}&nbsp;C ≈ 1,7·10<sup>−7</sup>&nbsp;C`, `Tensiunea este mare, dar sarcina și energia sunt foarte mici. Totuși, nu atinge electrodul: șocul este neplăcut.`], r: `<i>U</i> = 12&nbsp;kV; <i>q</i> ≈ 1,7·10<sup>−7</sup>&nbsp;C` },
    { t: "exemplu", titlu: "Problemă rezolvată: curentul din detectorul de fum", enunt: `În camera unui detector de fum ionizatorul formează 6·10<sup>8</sup> perechi de ioni pe secundă. Ce curent de saturație trece prin cameră? Când intră fumul, curentul scade cu 30&nbsp;%, fiindcă ionii se lipesc de particulele de fum și se recombină. Câți purtători de un semn mai ajung la electrod într-o secundă?`,
      seDa: [`<i>N</i> = 6·10<sup>8</sup>`, `<i>t</i> = 1&nbsp;s`, `<i>e</i> = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`datele sunt în SI`],
      pasi: [`<i>I</i><sub>s</sub> = ${fr(`<i>N</i><i>e</i>`, `<i>t</i>`)} = ${fr(`6·10<sup>8</sup> × 1,6·10<sup>−19</sup>`, `1`)}&nbsp;A ≈ 9,6·10<sup>−11</sup>&nbsp;A`, `<i>N</i><sub>1</sub> = 0,7<i>N</i> = 4,2·10<sup>8</sup>`, `Un curent atât de mic este amplificat de tranzistoarele din circuitul integrat, care pornesc alarma.`], r: `<i>I</i><sub>s</sub> ≈ 9,6·10<sup>−11</sup>&nbsp;A; <i>N</i><sub>1</sub> = 4,2·10<sup>8</sup>` },
    { t: "exemplu", titlu: "Problemă rezolvată: când pornește avalanșa", enunt: `Electrozii unui tub sunt la 1&nbsp;cm unul de altul. La presiunea de 2&nbsp;kPa drumul liber mediu al electronilor este de 250&nbsp;μm, iar energia de ionizare este de 15&nbsp;eV. De la ce tensiune începe ionizarea prin ciocniri de electroni? Dar dacă presiunea crește la 4&nbsp;kPa?`,
      seDa: [`<i>d</i> = 1&nbsp;cm`, `<i>λ</i><sub>1</sub> = 250&nbsp;μm`, `<i>W</i><sub>0</sub> = 15&nbsp;eV`], si: [`<i>d</i> = 0,01&nbsp;m`, `<i>λ</i><sub>1</sub> = 2,5·10<sup>−4</sup>&nbsp;m`, `<i>W</i><sub>0</sub> = 2,4·10<sup>−18</sup>&nbsp;J`],
      pasi: [`<i>E</i><sub>1</sub> = ${fr(`<i>W</i><sub>0</sub>`, `<i>e</i><i>λ</i><sub>1</sub>`)} = ${fr(`2,4·10<sup>−18</sup>`, `1,6·10<sup>−19</sup> × 2,5·10<sup>−4</sup>`)}&nbsp;V/m = 6·10<sup>4</sup>&nbsp;V/m`, `<i>U</i><sub>1</sub> = <i>E</i><sub>1</sub><i>d</i> = 6·10<sup>4</sup> × 0,01&nbsp;V = 600&nbsp;V`, `La presiune dublă drumul liber se înjumătățește, deci este necesară o tensiune de două ori mai mare: <i>U</i><sub>2</sub> = 1200&nbsp;V. Verifică în simulare.`], r: `<i>U</i><sub>1</sub> = 600&nbsp;V; <i>U</i><sub>2</sub> = 1200&nbsp;V` },
    { t: "ret", titlu: "Reține", h: `<p>Caracteristica descărcării în gaz: porțiunea ohmică, saturația (${q("Isat")}, neautonomă) și creșterea bruscă prin ionizare prin ciocniri.</p><p>Ionizarea prin ciocniri: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "e")}; avalanșa de electroni. Descărcarea devine autonomă când și ionii ionizează: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "i")}.</p>` },
    { t: "marimi", lista: ["Isat", "W0", "E", "lmb", "e"] },
    { t: "concepte", lista: ["saturație", "descărcare neautonomă", "drumul liber mediu", "ionizarea prin ciocniri", "avalanșă de electroni", "descărcare autonomă"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce arată porțiunea orizontală BC a caracteristicii descărcării în gaz?", opt: ["Străpungerea gazului", "Saturația: toți purtătorii formați ajung la electrozi", "Oprirea ionizatorului", "Legea lui Ohm"], c: 1, ex: "Curentul de saturație nu mai crește cu tensiunea." },
    { id: "q2", tip: "af", text: "La tensiuni mici curentul prin gazul ionizat respectă legea lui Ohm.", c: true, ex: "Adevărat: pe porțiunea OA curentul este proporțional cu tensiunea." },
    { id: "q3", tip: "unic", text: "De ce electronii produc ionizarea prin ciocniri la câmpuri mai slabe decât ionii?", opt: ["Au sarcina mai mare", "Au drumul liber mediu mult mai mare", "Sunt mai grei", "Se mișcă haotic"], c: 1, ex: "Lucrul câmpului pe drumul liber este eEλ, iar λe ≫ λi." },
    { id: "q4", tip: "comp", text: "După 4 ionizări succesive pornind de la un electron se obțin ___ electroni.", num: true, c: [16], ex: "Numărul se dublează la fiecare ionizare: 2, 4, 8, 16." },
    { id: "q5", tip: "unic", text: "În ce condiție descărcarea neautonomă devine autonomă?", opt: ["Când ionizatorul se oprește", "Când și ionii pozitivi produc ionizare prin ciocniri", "Când curentul ajunge la saturație", "Când tensiunea scade"], c: 1, ex: "Ionii scot electroni din catod și avalanșele se mențin fără ionizator." },
    { id: "q6", tip: "mult", text: "Cum poate fi schimbat curentul de saturație?", opt: ["Schimbând intensitatea ionizatorului", "Mărind tensiunea pe porțiunea BC", "Schimbând numărul de purtători formați pe secundă", "Schimbând forma graficului"], c: [0, 2], ex: "Pe porțiunea de saturație curentul nu depinde de tensiune." },
    { id: "q7", tip: "af", text: "Avalanșa de electroni este o descărcare autonomă.", c: false, ex: "Fals. Dacă doar electronii ionizează, descărcarea se oprește odată cu ionizatorul." },
    { id: "q8", tip: "unic", text: "Ce lucru efectuează câmpul asupra electronului pe drumul liber mediu?", opt: ["L = eE/λ", "L = eEλ", "L = Eλ/e", "L = eλ"], c: 1, ex: "Forța eE acționează pe distanța λ." },
    { id: "q9", tip: "unic", text: "Ce se întâmplă pe porțiunea CD dacă ionizatorul este oprit înainte ca descărcarea să devină autonomă?", opt: ["Curentul crește în continuare", "Descărcarea încetează", "Curentul rămâne la saturație", "Apare un arc"], c: 1, ex: "Fără purtători inițiali nu apar avalanșe noi." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un ionizator formează în tubul cu gaz câte 10¹⁰ perechi de ioni monovalenți pe secundă. Ce valoare are curentul de saturație?",
      cer: [{ l: q("Isat"), u: U(-9, "A"), v: 1.6 }], indiciu: "La saturație într-o secundă ajung la electrozi toate sarcinile formate.",
      rez: { seDa: ["N = 10¹⁰ s⁻¹", `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("Isat")} = N${q("e")} = 10<sup>10</sup> × 1,6${p10(-19)}&nbsp;A = ${s("1,6", -9, "A")}`], r: `${q("Isat")} = ${s("1,6", -9, "A")}` } },
    { id: "p2", nivel: 1, text: "Curentul de saturație printr-un tub cu gaz este de 3&nbsp;μA. Câți purtători cu sarcina e ajung la un electrod într-un minut?",
      cer: [{ l: "N", u: U(15, ""), v: 1.125 }], indiciu: "q = It; N = q/e.",
      rez: { seDa: [`${q("Isat")} = 3&nbsp;μA`, `${q("t")} = 1&nbsp;min`], si: [`${q("Isat")} = ${s("3", -6, "A")}`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("q")} = ${q("Isat")}${q("t")} = 3${p10(-6)} × 60&nbsp;C = ${s("1,8", -4, "C")}`, `N = ${fr(q("q"), q("e"))} = ${fr(`1,8${p10(-4)}`, `1,6${p10(-19)}`)} ≈ ${s("1,13", 15)}`], r: `N ≈ ${s("1,1", 15)}` } },
    { id: "p3", nivel: 2, text: "Energia de ionizare a moleculelor unui gaz este de 15&nbsp;eV, iar drumul liber mediu al electronilor, de 5&nbsp;μm. La ce intensitate a câmpului începe ionizarea prin ciocniri de electroni?",
      cer: [{ l: q("E"), u: U(6, "V/m"), v: 3 }], indiciu: "W₀ = eEλ; exprimă energia în jouli sau observă că W₀/e = 15 V.",
      rez: { seDa: [`${q("W0")} = 15&nbsp;eV`, `${sb("λ", "e")} = 5&nbsp;μm`], si: [`${q("W0")} = 15 × 1,6${p10(-19)}&nbsp;J`, `${sb("λ", "e")} = ${s("5", -6, "m")}`], pasi: [`${q("E")} = ${fr(q("W0"), `${q("e")}${sb("λ", "e")}`)} = ${fr("15&nbsp;V", `5${p10(-6)}&nbsp;m`)} = ${s("3", 6, "V/m")}`], r: `${q("E")} = ${s("3", 6, "V/m")}` } },
    { id: "p4", nivel: 2, text: "Câți electroni liberi rezultă dintr-un singur electron după 20 de ionizări succesive prin ciocniri într-o avalanșă?",
      cer: [{ l: "N", u: U(6, ""), v: 1.049 }], indiciu: "La fiecare ionizare numărul electronilor se dublează: N = 2²⁰.",
      rez: { seDa: ["n = 20 de ionizări"], si: ["mărime adimensională"], pasi: [`N = 2<sup>20</sup> = 1&nbsp;048&nbsp;576 ≈ ${s("1,05", 6)}`], r: `N ≈ ${s("1,05", 6)}` } },
    { id: "p5", nivel: 2, text: "Într-un câmp cu intensitatea de 5·10⁶&nbsp;V/m electronul parcurge între două ciocniri drumul de 2&nbsp;μm. Ce energie primește? Poate ioniza o moleculă de azot cu energia de ionizare de 15,6&nbsp;eV?",
      cer: [{ l: "L", u: U(-18, "J"), v: 1.6 }], indiciu: "L = eEλ; compară cu W₀ = 15,6 eV ≈ 2,5·10⁻¹⁸ J.",
      rez: { seDa: [`${q("E")} = ${s("5", 6, "V/m")}`, `${q("lmb")} = 2&nbsp;μm`, `${q("W0")} = 15,6&nbsp;eV`], si: [`${q("lmb")} = ${s("2", -6, "m")}`, `${q("W0")} ≈ ${s("2,5", -18, "J")}`], pasi: [`L = ${q("e")}${q("E")}${q("lmb")} = 1,6${p10(-19)} × 5${p10(6)} × 2${p10(-6)}&nbsp;J = ${s("1,6", -18, "J")} = 10&nbsp;eV`, "10 eV < 15,6 eV: energia nu ajunge pentru ionizare"], r: `L = ${s("1,6", -18, "J")}; electronul nu poate ioniza molecula` } },
    { id: "p6", nivel: 3, text: "Energia de ionizare a unui gaz este de 14&nbsp;eV. Drumul liber al electronilor este de 4&nbsp;μm, iar al ionilor, de 1&nbsp;μm. La ce intensități ale câmpului încep ionizarea de către electroni și cea de către ioni? De câte ori trebuie mărită intensitatea pentru ca descărcarea să devină autonomă?",
      cer: [{ l: sb("E", "e"), u: U(6, "V/m"), v: 3.5 }, { l: sb("E", "i"), u: U(7, "V/m"), v: 1.4 }, { l: "n", u: "", v: 4 }], indiciu: "E = W₀/(eλ) pentru fiecare fel de purtători.",
      rez: { seDa: [`${q("W0")} = 14&nbsp;eV`, `${sb("λ", "e")} = 4&nbsp;μm`, `${sb("λ", "i")} = 1&nbsp;μm`], si: [`${sb("λ", "e")} = ${s("4", -6, "m")}; ${sb("λ", "i")} = ${s("1", -6, "m")}`], pasi: [`${sb("E", "e")} = ${fr("14&nbsp;V", `4${p10(-6)}&nbsp;m`)} = ${s("3,5", 6, "V/m")}`, `${sb("E", "i")} = ${fr("14&nbsp;V", `1${p10(-6)}&nbsp;m`)} = ${s("1,4", 7, "V/m")}`, `n = ${fr(sb("E", "i"), sb("E", "e"))} = ${fr(sb("λ", "e"), sb("λ", "i"))} = 4`], r: `${sb("E", "e")} = ${s("3,5", 6, "V/m")}; ${sb("E", "i")} = ${s("1,4", 7, "V/m")}; de 4 ori` } }
  ]
};

/* ===================== Rezumat ===================== */
P["c6-rezumat"] = {
  tip: "rezumat", cap: "c6", titlu: "Rezumatul capitolului VI",
  cartonase: [
    ["Metalele", `Purtătorii sunt electronii liberi; curentul nu transportă substanță. ${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}), ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}); α ≈ 0,004&nbsp;K⁻¹.`],
    ["Supraconductibilitatea (profil real)", `Sub temperatura critică ${q("Tcr")} rezistența devine zero, iar câmpul magnetic este respins. Mercurul: 4,15&nbsp;K.`],
    ["Semiconductoarele", "Rezistivitatea este între cea a conductoarelor și a izolatoarelor și scade la încălzire și la iluminare: termistorul, fotorezistorul."],
    ["Purtătorii din semiconductoare (profil real)", "Electronii de conducție și golurile. Donorii dau tipul n (electroni majoritari), acceptorii tipul p (goluri majoritare). Joncțiunea p–n conduce într-un singur sens."],
    ["Electroliții", "Purtătorii sunt ionii, formați prin disociere electrolitică; curentul transportă substanță. Cationii merg spre catod, anionii spre anod."],
    ["Aplicațiile electrolizei", "Electrometalurgia, rafinarea electrolitică, galvanostegia, galvanoplastia."],
    ["Gazele", "Purtătorii sunt electronii și ionii, formați prin ionizare. Descărcarea neautonomă cere ionizator, cea autonomă se menține singură: luminescentă, în scânteie, în coroană, în arc."],
    ["Vidul", "Purtătorii sunt electronii emiși de catodul încălzit. Dioda cu vid conduce într-un sens și are curent de saturație; trioda amplifică semnalele."],
    ["Extindere: teoria electronică", `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}; ${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}.`],
    ["Extindere: legile lui Faraday", `${q("mdep")} = ${q("kel")}${q("I")}${q("t")}; ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))}; ${q("Fy")} = 96&nbsp;500&nbsp;C/mol.`]
  ],
  formule: [
    ["Rezistivitatea metalului", `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")})`, "Ω·m"],
    ["Rezistența la temperatura t", `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")})`, "Ω"],
    ["Intensitatea (teoria electronică)", `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}`, "A"],
    ["Rezistivitatea (teoria electronică)", `${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}`, "Ω·m"],
    ["Prima lege a lui Faraday", `${q("mdep")} = ${q("kel")}${q("I")}${q("t")}`, "kg"],
    ["Echivalentul electrochimic", `${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)}`, "kg/C"],
    ["Ionizarea prin ciocniri", `${q("W0")} = ${q("e")}${q("E")}${q("lmb")}`, "J"]
  ],
  obiective: [
    "Pot numi purtătorii liberi de sarcină în metale, semiconductoare, electroliți, gaze și vid.",
    "Pot calcula rezistența unui conductor metalic la o temperatură dată și temperatura din rezistența lui.",
    "Pot explica funcționarea termistorului și a fotorezistorului și le pot da aplicații.",
    "Pot explica electroliza și aplicațiile ei: obținerea și purificarea metalelor, galvanostegia.",
    "Pot deosebi descărcarea neautonomă de cea autonomă și felurile descărcării autonome.",
    "Pot explica emisia termoelectronică și funcționarea diodei cu vid.",
    "Profilul real: pot explica conducția intrinsecă și extrinsecă, joncțiunea p–n și tubul cu fascicul electronic.",
    "Extindere: pot aplica legile lui Faraday și formulele teoriei electronice a metalelor."
  ],
  exemple: [
    { niv: "usor", text: "Un fir de nichel are rezistența de 25&nbsp;Ω la 0&nbsp;°C. Ce rezistență are la 200&nbsp;°C? Pentru nichel α = 0,006&nbsp;K⁻¹.",
      rez: { seDa: [`${q("R0t")} = 25${O}`, `${q("tc")} = 200&nbsp;°C`, `${q("alT")} = 0,006&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 25 × (1 + 1,2)${O} = 55${O}`], r: `${q("Rr")} = 55${O}` } },
    { niv: "usor", text: "Prin soluția dintr-o baie electrolitică trece un curent de 0,8&nbsp;A timp de 5&nbsp;min. Ce sarcină a trecut și câți ioni Ag⁺ s-au neutralizat la catod?",
      rez: { seDa: [`${q("I")} = 0,8&nbsp;A`, `${q("t")} = 5&nbsp;min`, `${q("val")} = 1`], si: [`${q("t")} = 300&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 0,8 × 300&nbsp;C = 240&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("240", `1,6${p10(-19)}`)} = ${s("1,5", 21)}`], r: `${q("q")} = 240&nbsp;C; N = ${s("1,5", 21)}` } },
    { niv: "mediu", text: "Un termometru cu rezistență din platină (α = 0,0039&nbsp;K⁻¹) are 100&nbsp;Ω la 0&nbsp;°C. Într-un cuptor rezistența lui este de 256&nbsp;Ω. Ce temperatură are cuptorul?",
      rez: { seDa: [`${q("R0t")} = 100${O}`, `${q("Rr")} = 256${O}`, `${q("alT")} = 0,0039&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)} = ${fr("256 − 100", "0,0039 × 100")}&nbsp;°C = ${fr("156", "0,39")}&nbsp;°C = 400&nbsp;°C`], r: `${q("tc")} = 400&nbsp;°C` } },
    { niv: "mediu", text: "Curentul de saturație al unei diode cu vid este de 16&nbsp;mA. Câți electroni ajung la anod într-un minut?",
      rez: { seDa: [`${q("Isat")} = 16&nbsp;mA`, `${q("t")} = 1&nbsp;min`], si: [`${q("Isat")} = 0,016&nbsp;A`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("q")} = ${q("Isat")}${q("t")} = 0,016 × 60&nbsp;C = 0,96&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("0,96", `1,6${p10(-19)}`)} = ${s("6", 18)}`], r: `N = ${s("6", 18)}` } },
    { niv: "avansat", text: "Câte grame de cupru se depun pe catod în 2&nbsp;h la un curent de 3&nbsp;A? Pentru cupru M = 0,064&nbsp;kg/mol, n = 2.",
      rez: { seDa: [`${q("t")} = 2&nbsp;h`, `${q("I")} = 3&nbsp;A`, `${q("Mm")} = 0,064&nbsp;kg/mol; ${q("val")} = 2`], si: [`${q("t")} = 7200&nbsp;s`], pasi: [`${q("kel")} = ${fr("0,064", "96&nbsp;500 × 2")}&nbsp;kg/C ≈ ${s("3,32", -7, "kg/C")}`, `${q("mdep")} = ${q("kel")}${q("I")}${q("t")} = 3,32${p10(-7)} × 3 × 7200&nbsp;kg ≈ ${s("7,16", -3, "kg")}`], r: `${q("mdep")} ≈ 7,2&nbsp;g` } },
    { niv: "avansat", text: "Rezistența unui conductor de aluminiu este de 4&nbsp;Ω la 0&nbsp;°C, iar într-un cuptor electric, de 13,6&nbsp;Ω. Ce temperatură este în cuptor (α = 0,0048&nbsp;K⁻¹) și de câte ori a scăzut curentul prin conductor, dacă tensiunea a rămas aceeași?",
      rez: { seDa: [`${q("R0t")} = 4${O}`, `${q("Rr")} = 13,6${O}`, `${q("alT")} = 0,0048&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)} = ${fr("9,6", "0,0192")}&nbsp;°C = 500&nbsp;°C`, `La aceeași tensiune ${fr(sb("I", "0"), q("I"))} = ${fr(q("Rr"), q("R0t"))} = ${fr("13,6", "4")} = 3,4`], r: `${q("tc")} = 500&nbsp;°C; curentul a scăzut de 3,4 ori` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c6-evaluare-r"] = {
  tip: "evaluare", cap: "c6", profil: "real", titlu: "Evaluare sumativă · Capitolul VI · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Dispozitivul semiconductor a cărui rezistență depinde de iluminare se numește ___ .", c: ["fotorezistor", "fotorezistorul"] },
        { text: "Descompunerea moleculelor substanței dizolvate în ___ se numește disociere electrolitică.", c: ["ioni"] },
        { text: "Descărcarea în gaze care se produce numai în prezența ___ se numește neautonomă.", c: ["ionizatorului", "ionizator", "unui ionizator"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "În lipsa câmpului electric exterior electronii liberi din metal se mișcă haotic.", c: true },
        { text: "Conducția semiconductoarelor cu impurități se numește intrinsecă.", c: false },
        { text: "Disocierea electrolitică are loc numai când prin electrolit trece curentul.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Dioda semiconductoare`, `Supraconductorul`, `Termistorul`], dr: [`Rezistența lui scade mult la încălzire`, `Lasă curentul să treacă într-un singur sens`, `Nu mai are rezistență la temperaturi foarte joase`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `Printr-un fir de cupru cu secțiunea de 1&nbsp;mm² trece un curent de 3,2&nbsp;A. Concentrația electronilor liberi este 8·10<sup>28</sup> m⁻³. Determină viteza medie a mișcării lor ordonate și drumul parcurs într-o oră.`, cer: [{ l: "<i>υ</i>", u: `mm/s`, v: 0.25, p: 1.5 }, { l: "<i>s</i>", u: `m`, v: 0.9, p: 1.5 }],
      rez: { seDa: [`<i>S</i> = 1&nbsp;mm²`, `<i>I</i> = 3,2&nbsp;A`, `<i>n</i> = 8·10<sup>28</sup> m⁻³`, `<i>t</i> = 1&nbsp;h`], si: [`<i>S</i> = 10<sup>−6</sup> m²`, `<i>t</i> = 3600&nbsp;s`], pasi: [`<i>υ</i> = ${fr(`<i>I</i>`, `<i>enS</i>`)} = ${fr(`3,2`, `1,6·10<sup>−19</sup> × 8·10<sup>28</sup> × 10<sup>−6</sup>`)} = 2,5·10<sup>−4</sup> m/s = 0,25&nbsp;mm/s`, `<i>s</i> = <i>υt</i> = 2,5·10<sup>−4</sup> × 3600 = 0,9&nbsp;m`], r: `0,25&nbsp;mm/s; 0,9&nbsp;m` } },
    { id: "e5", pct: 3, tip: "prob", text: `Electronii dintr-un tub cu vid pornesc din repaus și sunt accelerați de o tensiune de 200&nbsp;V. Determină energia cinetică și viteza lor finală. (<i>m</i> = 9,1·10<sup>−31</sup> kg)`, cer: [{ l: "<i>E</i><sub>c</sub>", u: `·10<sup>−17</sup> J`, v: 3.2, p: 1.5 }, { l: "<i>υ</i>", u: `·10<sup>6</sup> m/s`, v: 8.386, p: 1.5 }],
      rez: { seDa: [`<i>U</i> = 200&nbsp;V`, `<i>e</i> = 1,6·10<sup>−19</sup> C`, `<i>m</i> = 9,1·10<sup>−31</sup> kg`], si: [`mărimile sunt în SI`], pasi: [`<i>E</i><sub>c</sub> = <i>eU</i> = 1,6·10<sup>−19</sup> × 200 = 3,2·10<sup>−17</sup> J`, `<i>υ</i> = √(2<i>E</i><sub>c</sub>/<i>m</i>) = √(6,4·10<sup>−17</sup> : 9,1·10<sup>−31</sup>) ≈ 8,4·10<sup>6</sup> m/s`], r: `3,2·10<sup>−17</sup> J; ≈ 8,4·10<sup>6</sup> m/s` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un conductor de aluminiu are rezistența de 4&nbsp;Ω la 0&nbsp;°C. Introdus într-o sobă electrică, rezistența lui a crescut până la 13,6&nbsp;Ω. Ce temperatură este în sobă? Pentru aluminiu α = 0,0048&nbsp;K⁻¹.",
      cer: [{ l: q("tc"), u: "°C", v: 500, p: 3 }],
      rez: { seDa: [`${q("R0t")} = 4${O}`, `${q("Rr")} = 13,6${O}`, `${q("alT")} = 0,0048&nbsp;K⁻¹`], si: ["datele sunt în SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) ⇒ ${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)}`, `${q("tc")} = ${fr("13,6 − 4", "0,0048 × 4")}&nbsp;°C = ${fr("9,6", "0,0192")}&nbsp;°C = 500&nbsp;°C`], r: `${q("tc")} = 500&nbsp;°C` } },
    { id: "e7", pct: 3, tip: "prob", text: "La catodul unei băi electrolitice, la un curent de 2,5&nbsp;A, în 50&nbsp;min s-au depus 4,65&nbsp;g de cositor. Determină: a) echivalentul electrochimic al cositorului; b) în cât timp s-ar depune 8,37&nbsp;g de cositor la un curent de 7,5&nbsp;A.",
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 6.2, p: 1.5 }, { l: q("t"), u: "min", v: 30, p: 1.5 }],
      rez: { seDa: [`${q("I")} = 2,5&nbsp;A; ${q("t")} = 50&nbsp;min; ${q("mdep")} = 4,65&nbsp;g`, `${q("mdep")}′ = 8,37&nbsp;g; ${q("I")}′ = 7,5&nbsp;A`], si: [`${q("t")} = 3000&nbsp;s; ${q("mdep")} = ${s("4,65", -3, "kg")}; ${q("mdep")}′ = ${s("8,37", -3, "kg")}`], pasi: [`a) ${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`4,65${p10(-3)}`, "2,5 × 3000")}&nbsp;kg/C = ${s("6,2", -7, "kg/C")}`, `b) ${q("t")}′ = ${fr(`${q("mdep")}′`, `${q("kel")}${q("I")}′`)} = ${fr(`8,37${p10(-3)}`, `6,2${p10(-7)} × 7,5`)}&nbsp;s = 1800&nbsp;s = 30&nbsp;min`], r: `${q("kel")} = ${s("6,2", -7, "kg/C")}; ${q("t")}′ = 30&nbsp;min` } },
    { id: "e8", pct: 4, tip: "prob", text: "Prin electroliza apei s-au obținut 15&nbsp;L de hidrogen la temperatura de 27&nbsp;°C și presiunea de 1,66·10⁶&nbsp;Pa. Determină: a) masa hidrogenului obținut; b) echivalentul electrochimic al hidrogenului; c) energia electrică consumată, dacă electroliza are loc la tensiunea de 5&nbsp;V. Se dau R = 8,3&nbsp;J/(mol·K), F = 96&nbsp;500&nbsp;C/mol; masa molară a hidrogenului gazos (H₂) este 0,002&nbsp;kg/mol, iar a ionului H⁺, 0,001&nbsp;kg/mol.",
      cer: [{ l: q("mdep"), u: "g", v: 20, p: 1.5 }, { l: q("kel"), u: U(-8, "kg/C"), v: 1.036, p: 1 }, { l: "W", u: "MJ", v: 9.65, p: 1.5 }],
      rez: { seDa: [`V = 15&nbsp;L; t = 27&nbsp;°C; p = ${s("1,66", 6, "Pa")}`, `${sb("M", "H₂")} = 0,002&nbsp;kg/mol; ${sb("M", "H")} = 0,001&nbsp;kg/mol; ${q("val")} = 1`, `${q("U")} = 5&nbsp;V`], si: ["V = 0,015 m³; T = 300 K"], pasi: [`a) pV = ${fr("m", "M")}RT ⇒ ${q("mdep")} = ${fr("pVM", "RT")} = ${fr(`1,66${p10(6)} × 0,015 × 0,002`, "8,3 × 300")}&nbsp;kg = 0,02&nbsp;kg = 20&nbsp;g`, `b) ${q("kel")} = ${fr(sb("M", "H"), `${q("Fy")}${q("val")}`)} = ${fr("0,001", "96&nbsp;500")}&nbsp;kg/C ≈ ${s("1,04", -8, "kg/C")}`, `c) ${q("q")} = ${fr(q("mdep"), q("kel"))} = ${fr("0,02", `1,036${p10(-8)}`)}&nbsp;C ≈ ${s("1,93", 6, "C")}; W = ${q("q")}${q("U")} ≈ ${s("9,65", 6, "J")}`], r: `${q("mdep")} = 20&nbsp;g; ${q("kel")} ≈ ${s("1,04", -8, "kg/C")}; W ≈ 9,65&nbsp;MJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c6-evaluare-u"] = {
  tip: "evaluare", cap: "c6", profil: "uman", titlu: "Evaluare sumativă · Capitolul VI · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Purtătorii liberi de sarcină în metale sunt ___ liberi.", c: ["electronii", "electroni"] },
        { text: "La încălzire rezistivitatea semiconductoarelor ___ .", c: ["scade", "se micșorează", "se micsoreaza"] },
        { text: "Electrodul legat la polul negativ al sursei se numește ___ .", c: ["catod", "catodul"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mediu cu purtătorii lui liberi de sarcină.",
      st: ["Metalele", "Electroliții", "Gazele ionizate", "Vidul din dioda cu vid"], dr: ["Electronii emiși de catodul încălzit", "Ionii pozitivi și negativi", "Electronii liberi", "Electronii și ionii"], c: [2, 1, 3, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Trecerea curentului prin electroliți este însoțită de transportul substanței.", c: true },
        { text: "Dioda cu vid lasă curentul să treacă în ambele sensuri.", c: false },
        { text: "Fulgerul este o descărcare în scânteie.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Dioda semiconductoare`, `Fulgerul`, `Galvanizarea`], dr: [`Un strat subțire de metal se depune prin electroliză`, `Lasă curentul să treacă într-un singur sens`, `Este o descărcare electrică în gaz`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Un termistor are rezistența de 2&nbsp;kΩ la 20&nbsp;°C și de 500&nbsp;Ω la 60&nbsp;°C. El este legat la 5&nbsp;V. Determină curentul prin termistor la cele două temperaturi.`, cer: [{ l: "<i>I</i><sub>1</sub>", u: `mA`, v: 2.5, p: 1.5 }, { l: "<i>I</i><sub>2</sub>", u: `mA`, v: 10, p: 1.5 }],
      rez: { seDa: [`<i>R</i><sub>1</sub> = 2&nbsp;kΩ`, `<i>R</i><sub>2</sub> = 500&nbsp;Ω`, `<i>U</i> = 5&nbsp;V`], si: [`<i>R</i><sub>1</sub> = 2000&nbsp;Ω`], pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>U</i>`, `<i>R</i><sub>1</sub>`)} = ${fr(`5`, `2000`)} = 0,0025&nbsp;A = 2,5&nbsp;mA`, `<i>I</i><sub>2</sub> = ${fr(`<i>U</i>`, `<i>R</i><sub>2</sub>`)} = ${fr(`5`, `500`)} = 0,01&nbsp;A = 10&nbsp;mA`], r: `2,5&nbsp;mA; 10&nbsp;mA` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un fir metalic are rezistența de 20&nbsp;Ω la 0&nbsp;°C, iar α = 0,004&nbsp;K⁻¹. Determină: a) rezistența lui la 150&nbsp;°C; b) curentul prin el la această temperatură, la tensiunea de 8&nbsp;V.",
      cer: [{ l: q("Rr"), u: "Ω", v: 32, p: 1.5 }, { l: q("I"), u: "A", v: 0.25, p: 1.5 }],
      rez: { seDa: [`${q("R0t")} = 20${O}`, `${q("alT")} = 0,004&nbsp;K⁻¹`, `${q("tc")} = 150&nbsp;°C`, `${q("U")} = 8&nbsp;V`], si: ["datele sunt în SI"], pasi: [`a) ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × 1,6${O} = 32${O}`, `b) ${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("8", "32")}&nbsp;A = 0,25&nbsp;A`], r: `${q("Rr")} = 32${O}; ${q("I")} = 0,25&nbsp;A` } },
    { id: "e7", pct: 3, tip: "prob", text: "Printr-o baie cu soluție de AgNO₃ trece un curent de 0,5&nbsp;A timp de 20&nbsp;min. Determină: a) sarcina transportată; b) numărul de ioni Ag⁺ (sarcina e) neutralizați la catod.",
      cer: [{ l: q("q"), u: "C", v: 600, p: 1.5 }, { l: "N", u: U(21, ""), v: 3.75, p: 1.5 }],
      rez: { seDa: [`${q("I")} = 0,5&nbsp;A`, `${q("t")} = 20&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("t")} = 1200&nbsp;s`], pasi: [`a) ${q("q")} = ${q("I")}${q("t")} = 0,5 × 1200&nbsp;C = 600&nbsp;C`, `b) N = ${fr(q("q"), q("e"))} = ${fr("600", `1,6${p10(-19)}`)} = ${s("3,75", 21)}`], r: `${q("q")} = 600&nbsp;C; N = ${s("3,75", 21)}` } },
    { id: "e8", pct: 3, tip: "prob", text: "Curentul de saturație al unei diode cu vid este de 8&nbsp;mA, la tensiunea de 150&nbsp;V. Determină: a) câți electroni emite catodul într-o secundă; b) puterea primită de anod.",
      cer: [{ l: "N", u: U(16, ""), v: 5, p: 1.5 }, { l: q("P"), u: "W", v: 1.2, p: 1.5 }],
      rez: { seDa: [`${q("Isat")} = 8&nbsp;mA`, `${q("U")} = 150&nbsp;V`, `${q("t")} = 1&nbsp;s`], si: [`${q("Isat")} = 0,008&nbsp;A`], pasi: [`a) N = ${fr(`${q("Isat")}${q("t")}`, q("e"))} = ${fr("0,008", `1,6${p10(-19)}`)} = ${s("5", 16)}`, `b) ${q("P")} = ${q("U")}${q("Isat")} = 150 × 0,008&nbsp;W = 1,2&nbsp;W`], r: `N = ${s("5", 16)}; ${q("P")} = 1,2&nbsp;W` } }
  ]
};
})();
