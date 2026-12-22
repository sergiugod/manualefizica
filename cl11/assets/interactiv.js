/* Componente interactive ale manualului:
   - mărimile fizice (după Anexa 1, Nomenclatorul MEC) și fișa care apare la trecerea cursorului;
   - casete de formule, figuri cu puncte de explorare, întrebări „Oprește-te și gândește”;
   - grafice: citire de pe grafic și construirea graficului din tabel.
   Se încarcă după continut/cuprins.js și înaintea fișierelor de conținut. */
(() => {
const IX = window.IX = {};

/* ---------- 1. Mărimile fizice (Anexa 1) ----------
   s: simbolul (cursiv; indicii descriptivi drepți), n: denumirea, un: unitatea în SI (denumirea),
   u: simbolul unității (drept), d: o explicație scurtă pentru elev. */
const it = (s) => `<i>${s}</i>`;
const ZEC = window.I18N && window.I18N.limba === "en" ? "." : ",";      // virgula zecimală (punct în engleză)
const sb = (s, i) => `${it(s)}<sub>${i}</sub>`;   // simbol cu indice descriptiv drept: F<sub>el</sub>
const Q = IX.Q = {
  F:    { s: it("F"), n: "forța", un: "newton", u: "N", d: "mărimea fizică vectorială care arată cât de intensă este acțiunea unui corp (sau a unui câmp) asupra altui corp" },
  gam:  { s: it("γ"), n: "constanta atracției universale", un: "newton-metru pătrat pe kilogram pătrat", u: "N·m²/kg²", d: "este egală numeric cu forța cu care se atrag două corpuri de câte 1 kg aflate la 1 m unul de altul: γ = 6,67·10⁻¹¹ N·m²/kg²" },
  m:    { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "măsura inerției și a proprietăților gravitaționale ale corpului" },
  m1:   { s: sb("m", "1"), n: "masa primului corp", un: "kilogram", u: "kg", d: "masa unuia dintre cele două corpuri care se atrag" },
  m2:   { s: sb("m", "2"), n: "masa celui de-al doilea corp", un: "kilogram", u: "kg", d: "masa celuilalt corp care participă la interacțiune" },
  M:    { s: it("M"), n: "masa planetei (a corpului ceresc)", un: "kilogram", u: "kg", d: "masa corpului care creează câmpul gravitațional; pentru Pământ M ≈ 6·10²⁴ kg" },
  r:    { s: it("r"), n: "distanța", un: "metru", u: "m", d: "distanța dintre centrele corpurilor (sau dintre sarcini, conductoare); pentru câmp, distanța de la sursa câmpului până la punctul ales" },
  R:    { s: it("R"), n: "raza planetei", un: "metru", u: "m", d: "raza corpului ceresc; raza Pământului R ≈ 6370 km" },
  h:    { s: it("h"), n: "înălțimea deasupra suprafeței", un: "metru", u: "m", d: "distanța de la suprafața planetei până la corp; atunci r = R + h" },
  Gam:  { s: it("Γ"), n: "intensitatea câmpului gravitațional", un: "newton pe kilogram", u: "N/kg", d: "forța cu care câmpul gravitațional acționează asupra corpului cu masa de 1 kg: Γ = F/m" },
  g:    { s: it("g"), n: "intensitatea câmpului gravitațional la suprafața Pământului", un: "newton pe kilogram", u: "N/kg", d: "la suprafața Pământului g ≈ 9,8 N/kg; în probleme se ia adesea g = 10 N/kg" },
  q:    { s: it("q"), n: "sarcina electrică", un: "coulomb", u: "C", d: "mărimea fizică ce caracterizează proprietatea corpurilor de a participa la interacțiuni electrice" },
  q1:   { s: sb("q", "1"), n: "sarcina primului corp", un: "coulomb", u: "C", d: "sarcina electrică a uneia dintre cele două sarcini punctiforme" },
  q2:   { s: sb("q", "2"), n: "sarcina celui de-al doilea corp", un: "coulomb", u: "C", d: "sarcina electrică a celeilalte sarcini punctiforme" },
  Q:    { s: it("Q"), n: "sarcina care creează câmpul", un: "coulomb", u: "C", d: "sarcina electrică punctiformă care este sursa câmpului electrostatic" },
  e:    { s: it("e"), n: "sarcina elementară", un: "coulomb", u: "C", d: "cea mai mică sarcină electrică liberă din natură, sarcina electronului în modul: e = 1,6·10⁻¹⁹ C" },
  kc:   { s: it("k"), n: "coeficientul de proporționalitate din legea lui Coulomb", un: "newton-metru pătrat pe coulomb pătrat", u: "N·m²/C²", d: "k = 9·10⁹ N·m²/C²; arată cu ce forță interacționează în vid două sarcini de câte 1 C aflate la 1 m" },
  epsr: { s: sb("ε", "r"), n: "permitivitatea relativă a mediului", un: "mărime adimensională", u: "–", d: "arată de câte ori forța de interacțiune a sarcinilor este mai mică în mediu decât în vid; pentru vid și aer εr = 1, pentru apă εr = 81" },
  eps0: { s: sb("ε", "0"), n: "permitivitatea vidului (constanta electrică)", un: "coulomb pătrat pe newton-metru pătrat", u: "C²/(N·m²)", d: "ε₀ = 8,85·10⁻¹² C²/(N·m²); k = 1/(4πε₀)" },
  E:    { s: it("E"), n: "intensitatea câmpului electric", un: "newton pe coulomb", u: "N/C", d: "forța cu care câmpul acționează asupra sarcinii de probă pozitive de 1 C: E = F/q" },
  B:    { s: it("B"), n: "inducția câmpului magnetic", un: "tesla", u: "T", d: "mărimea fizică vectorială care caracterizează câmpul magnetic într-un punct; se măsoară în tesla" },
  I:    { s: it("I"), n: "intensitatea curentului electric", un: "amper", u: "A", d: "sarcina electrică ce trece prin secțiunea conductorului într-o secundă" },
  I1:   { s: sb("I", "1"), n: "intensitatea curentului din primul conductor", un: "amper", u: "A", d: "curentul din primul conductor" },
  I2:   { s: sb("I", "2"), n: "intensitatea curentului din al doilea conductor", un: "amper", u: "A", d: "curentul din al doilea conductor" },
  l:    { s: it("l"), n: "lungimea", un: "metru", u: "m", d: "lungimea porțiunii de conductor aflate în câmpul magnetic, a solenoidului sau a firului pendulului" },
  mu0:  { s: sb("μ", "0"), n: "constanta magnetică", un: "newton pe amper pătrat", u: "N/A²", d: "μ₀ = 4π·10⁻⁷ N/A² (≈ 1,26·10⁻⁶ N/A²); caracterizează câmpul magnetic în vid" },
  Ns:   { s: it("N"), n: "numărul de spire", un: "mărime adimensională", u: "–", d: "câte spire are bobina (solenoidul)" },
  v:    { s: it("v"), n: "viteza", un: "metru pe secundă", u: "m/s", d: "viteza particulei încărcate" },
  FL:   { s: sb("F", "L"), n: "forța lorentziană", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra unei particule încărcate aflate în mișcare: F = qvB" },
  c:    { s: it("c"), n: "viteza luminii în vid", un: "metru pe secundă", u: "m/s", d: "viteza de propagare a câmpului electromagnetic în vid: c = 3·10⁸ m/s" },
  T:    { s: it("T"), n: "perioada oscilațiilor", un: "secundă", u: "s", d: "durata unei oscilații complete a pendulului: T = t/N" },
  t:    { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "durata măsurată cu cronometrul" },
  /* Clasa a XI-a, capitolul IV: electrostatica */
  q0:   { s: sb("q", "0"), n: "sarcina de probă", un: "coulomb", u: "C", d: "o sarcină pozitivă mică, adusă în câmp ca să-l cercetăm; ea nu schimbă câmpul studiat" },
  Ne:   { s: it("N"), n: "numărul de electroni", un: "mărime adimensională", u: "–", d: "câți electroni a primit sau a pierdut corpul: q = Ne" },
  F0:   { s: sb("F", "0"), n: "forța de interacțiune în vid", un: "newton", u: "N", d: "forța cu care s-ar respinge sau atrage aceleași sarcini, la aceeași distanță, în vid" },
  E0:   { s: sb("E", "0"), n: "intensitatea câmpului în vid", un: "volt pe metru", u: "V/m", d: "intensitatea câmpului exterior, în absența dielectricului" },
  phi:  { s: it("φ"), n: "potențialul electric", un: "volt", u: "V", d: "raportul dintre energia potențială a sarcinii de probă în punctul dat și această sarcină: φ = Wp/q₀" },
  phi1: { s: sb("φ", "1"), n: "potențialul punctului inițial", un: "volt", u: "V", d: "potențialul punctului din care pornește sarcina" },
  phi2: { s: sb("φ", "2"), n: "potențialul punctului final", un: "volt", u: "V", d: "potențialul punctului în care ajunge sarcina" },
  U:    { s: it("U"), n: "tensiunea electrică (diferența de potențial)", un: "volt", u: "V", d: "U = φ₁ − φ₂; lucrul câmpului la deplasarea sarcinii de 1 C între cele două puncte" },
  Wp:   { s: sb("W", "p"), n: "energia potențială a sarcinii în câmp", un: "joule", u: "J", d: "energia de interacțiune a sarcinii cu câmpul electrostatic: Wp = q₀φ" },
  L:    { s: it("L"), n: "lucrul forțelor câmpului", un: "joule", u: "J", d: "L = q₀(φ₁ − φ₂) = q₀U; nu depinde de forma traiectoriei, ci doar de punctul inițial și cel final" },
  d:    { s: it("d"), n: "distanța dintre plăci (deplasarea în lungul liniilor)", un: "metru", u: "m", d: "în câmp omogen, distanța măsurată în lungul liniilor de câmp; la condensator, distanța dintre armături" },
  C:    { s: it("C"), n: "capacitatea electrică", un: "farad", u: "F", d: "C = q/U; arată ce sarcină primește conductorul (condensatorul) la creșterea tensiunii cu 1 V" },
  C0:   { s: sb("C", "0"), n: "capacitatea în vid (aer)", un: "farad", u: "F", d: "capacitatea aceluiași condensator fără dielectric între armături" },
  C1:   { s: sb("C", "1"), n: "capacitatea primului condensator", un: "farad", u: "F", d: "capacitatea unuia dintre condensatoarele grupate" },
  C2:   { s: sb("C", "2"), n: "capacitatea celui de-al doilea condensator", un: "farad", u: "F", d: "capacitatea celuilalt condensator din grupare" },
  Cp:   { s: sb("C", "p"), n: "capacitatea grupării în paralel", un: "farad", u: "F", d: "Cp = C₁ + C₂ + …; tensiunea este aceeași la toate condensatoarele" },
  Cs:   { s: sb("C", "s"), n: "capacitatea grupării în serie", un: "farad", u: "F", d: "1/Cs = 1/C₁ + 1/C₂ + …; sarcina este aceeași la toate condensatoarele" },
  S:    { s: it("S"), n: "aria unei armături", un: "metru pătrat", u: "m²", d: "aria suprafeței unei plăci a condensatorului plan, aflată față în față cu cealaltă" },
  W:    { s: it("W"), n: "energia câmpului condensatorului", un: "joule", u: "J", d: "W = qU/2 = CU²/2 = q²/(2C)" },
  w:    { s: it("w"), n: "densitatea de energie a câmpului", un: "joule pe metru cub", u: "J/m³", d: "energia câmpului dintr-un metru cub: w = ε₀εrE²/2" },
  Vol:  { s: it("V"), n: "volumul", un: "metru cub", u: "m³", d: "volumul spațiului dintre armături: V = Sd" },
  Rs:   { s: it("R"), n: "raza sferei conductoare", un: "metru", u: "m", d: "raza sferei metalice izolate" },
  a:    { s: it("a"), n: "accelerația particulei", un: "metru pe secundă la pătrat", u: "m/s²", d: "accelerația primită de particula încărcată în câmp: a = qE/m" },
  v0:   { s: sb("v", "0"), n: "viteza inițială", un: "metru pe secundă", u: "m/s", d: "viteza particulei la intrarea în câmp" },
  /* Capitolul V: electrocinetica */
  Dq:   { s: "Δ" + it("q"), n: "sarcina transportată prin secțiune", un: "coulomb", u: "C", d: "sarcina electrică ce trece prin secțiunea transversală a conductorului în intervalul de timp Δt" },
  Dt:   { s: "Δ" + it("t"), n: "intervalul de timp", un: "secundă", u: "s", d: "durata în care se numără sarcina care trece prin secțiunea conductorului" },
  emf:  { s: it("ℰ"), n: "tensiunea electromotoare a sursei", un: "volt", u: "V", d: "lucrul forțelor secundare la deplasarea sarcinii pozitive de 1 C în interiorul sursei: ℰ = Lsec/q" },
  Lsec: { s: sb("L", "sec"), n: "lucrul forțelor secundare", un: "joule", u: "J", d: "lucrul efectuat de forțele de natură neelectrică din sursă la deplasarea sarcinilor de la borna negativă la cea pozitivă" },
  Rr:   { s: it("R"), n: "rezistența electrică", un: "ohm", u: "Ω", d: "mărimea care caracterizează opoziția conductorului la trecerea curentului: R = U/I" },
  R1:   { s: sb("R", "1"), n: "rezistența primului rezistor", un: "ohm", u: "Ω", d: "rezistența unuia dintre rezistoarele grupării" },
  R2:   { s: sb("R", "2"), n: "rezistența celui de-al doilea rezistor", un: "ohm", u: "Ω", d: "rezistența celuilalt rezistor din grupare" },
  Rsr:  { s: sb("R", "s"), n: "rezistența grupării în serie", un: "ohm", u: "Ω", d: "Rs = R₁ + R₂ + …; intensitatea curentului este aceeași prin toate rezistoarele" },
  Rpl:  { s: sb("R", "p"), n: "rezistența grupării în paralel", un: "ohm", u: "Ω", d: "1/Rp = 1/R₁ + 1/R₂ + …; tensiunea este aceeași la toate rezistoarele" },
  rho:  { s: it("ρ"), n: "rezistivitatea substanței", un: "ohm-metru", u: "Ω·m", d: "rezistența unui conductor din substanța dată cu lungimea de 1 m și aria secțiunii de 1 m²; depinde de substanță și de temperatură" },
  lf:   { s: it("l"), n: "lungimea conductorului", un: "metru", u: "m", d: "lungimea firului prin care trece curentul" },
  Sf:   { s: it("S"), n: "aria secțiunii transversale a conductorului", un: "metru pătrat", u: "m²", d: "aria secțiunii firului; pentru un fir rotund S = πd²/4" },
  df:   { s: it("d"), n: "diametrul firului", un: "metru", u: "m", d: "diametrul secțiunii firului, măsurat cu șublerul sau cu micrometrul" },
  rin:  { s: it("r"), n: "rezistența interioară a sursei", un: "ohm", u: "Ω", d: "rezistența părții interioare a circuitului, adică a sursei însăși" },
  ui:   { s: it("u"), n: "tensiunea pe porțiunea interioară", un: "volt", u: "V", d: "u = Ir; partea din tensiunea electromotoare care „se pierde” în interiorul sursei" },
  Lc:   { s: it("L"), n: "lucrul curentului electric", un: "joule", u: "J", d: "L = IUt; energia electrică transformată în alte forme de energie pe porțiunea de circuit" },
  P:    { s: it("P"), n: "puterea curentului electric", un: "watt", u: "W", d: "lucrul curentului efectuat într-o secundă: P = IU" },
  Qj:   { s: it("Q"), n: "cantitatea de căldură degajată", un: "joule", u: "J", d: "căldura degajată în conductor la trecerea curentului: Q = I²Rt (legea lui Joule)" },
  Isc:  { s: sb("I", "sc"), n: "intensitatea curentului de scurtcircuit", un: "amper", u: "A", d: "intensitatea maximă pe care o poate da sursa, când rezistența exterioară este nulă: Isc = ℰ/r" },
  eta:  { s: it("η"), n: "randamentul circuitului", un: "mărime adimensională", u: "–", d: "raportul dintre puterea utilă din circuitul exterior și puterea totală a sursei: η = R/(R + r); se exprimă și în procente" },
  Pmax: { s: sb("P", "max"), n: "puterea maximă în circuitul exterior", un: "watt", u: "W", d: "puterea cea mai mare pe care o poate da sursa în circuitul exterior, atinsă când R = r: Pmax = ℰ²/(4r)" },
  RA:   { s: sb("R", "A"), n: "rezistența ampermetrului", un: "ohm", u: "Ω", d: "rezistența interioară a ampermetrului; trebuie să fie cât mai mică" },
  RV:   { s: sb("R", "V"), n: "rezistența voltmetrului", un: "ohm", u: "Ω", d: "rezistența interioară a voltmetrului; trebuie să fie cât mai mare" },
  Rsh:  { s: sb("R", "ș"), n: "rezistența șuntului", un: "ohm", u: "Ω", d: "rezistorul legat în paralel cu ampermetrul ca să-i mărească domeniul de măsurare: Rș = RA/(n − 1)" },
  Rad:  { s: sb("R", "ad"), n: "rezistența adițională", un: "ohm", u: "Ω", d: "rezistorul legat în serie cu voltmetrul ca să-i mărească domeniul de măsurare: Rad = RV(n − 1)" },
  Im:   { s: sb("I", "m"), n: "limita superioară a ampermetrului", un: "amper", u: "A", d: "intensitatea maximă pe care o poate măsura ampermetrul fără șunt" },
  Um:   { s: sb("U", "m"), n: "limita superioară a voltmetrului", un: "volt", u: "V", d: "tensiunea maximă pe care o poate măsura voltmetrul fără rezistență adițională" },
  Xm:   { s: sb("X", "max"), n: "calibrul scalei", un: "unitatea mărimii măsurate", u: "–", d: "valoarea maximă pe care o poate măsura aparatul pe domeniul ales" },
  DX:   { s: "Δ" + it("X"), n: "eroarea absolută a aparatului", un: "unitatea mărimii măsurate", u: "–", d: "ΔX = |X − X₀|; pentru un aparat cu clasa de precizie ε: ΔX = εXmax" },
  epsK: { s: it("ε"), n: "clasa de precizie (eroarea relativă redusă)", un: "mărime adimensională", u: "%", d: "raportul dintre eroarea absolută și calibrul scalei, exprimat în procente; se scrie pe scala aparatului" },
  sens: { s: it("S"), n: "sensibilitatea aparatului", un: "diviziuni pe unitatea mărimii", u: "div/A, div/V", d: "S = Δα/ΔX: cu câte diviziuni deviază acul când mărimea măsurată crește cu o unitate" },
  cdiv: { s: it("C"), n: "valoarea unei diviziuni", un: "unitatea mărimii pe diviziune", u: "A/div, V/div", d: "C = 1/S: ce valoare a mărimii revine unei diviziuni a scalei" },
  nf:   { s: it("n"), n: "de câte ori crește domeniul de măsurare", un: "mărime adimensională", u: "–", d: "raportul dintre valoarea maximă nouă și cea veche măsurată de aparat" },
  /* Capitolul III: unde electromagnetice și fizica nucleului */
  lam:  { s: it("λ"), n: "lungimea de undă", un: "metru", u: "m", d: "distanța pe care se propagă unda într-o perioadă; distanța dintre două maxime vecine ale undei" },
  nu:   { s: it("ν"), n: "frecvența oscilațiilor", un: "hertz", u: "Hz", d: "numărul de oscilații într-o secundă: ν = 1/T; 1 MHz = 10⁶ Hz" },
  Tu:   { s: it("T"), n: "perioada oscilațiilor din undă", un: "secundă", u: "s", d: "durata unei oscilații complete a câmpului din undă: T = 1/ν" },
  ups:  { s: it("υ"), n: "viteza de propagare a undei", un: "metru pe secundă", u: "m/s", d: "viteza cu care se deplasează unda; pentru undele electromagnetice în vid υ = c = 3·10⁸ m/s" },
  nrot: { s: it("n"), n: "frecvența de rotație", un: "rotații pe secundă", u: "rot/s", d: "câte rotații complete face un corp într-o secundă" },
  Z:    { s: it("Z"), n: "numărul de ordine (numărul de sarcină)", un: "mărime adimensională", u: "–", d: "numărul de protoni din nucleu, egal cu numărul de ordine al elementului în tabelul lui Mendeleev; sarcina nucleului este Q = Ze" },
  A:    { s: it("A"), n: "numărul de masă", un: "mărime adimensională", u: "–", d: "numărul total de nucleoni (protoni și neutroni) din nucleu" },
  Nn:   { s: it("N"), n: "numărul de neutroni", un: "mărime adimensională", u: "–", d: "câți neutroni are nucleul: N = A − Z" },
  D:    { s: it("D"), n: "doza de radiație absorbită", un: "gray", u: "Gy", d: "energia radiației ionizante absorbite de 1 kg din corpul iradiat: D = E/m" },
  Eab:  { s: it("E"), n: "energia radiației absorbite", un: "joule", u: "J", d: "energia radiației ionizante pe care a primit-o corpul iradiat" },
  Ab:   { s: it("A"), n: "doza biologică efectivă", un: "sievert", u: "Sv", d: "ține cont de felul radiației: A = kD; doza anuală admisibilă este de 5 mSv" },
  kf:   { s: it("k"), n: "factorul de calitate al radiației", un: "mărime adimensională", u: "–", d: "arată cât de puternic acționează radiația asupra organismului: 1 pentru razele γ și până la 20 pentru particulele α" },
  /* Capitolul I: optica geometrică */
  alf:  { s: it("α"), n: "unghiul de incidență", un: "grad", u: "°", d: "unghiul dintre raza incidentă și perpendiculara (normala) ridicată în punctul de incidență" },
  bet:  { s: it("β"), n: "unghiul de reflexie", un: "grad", u: "°", d: "unghiul dintre raza reflectată și perpendiculara ridicată în punctul de incidență; β = α" },
  gr:   { s: it("γ"), n: "unghiul de refracție", un: "grad", u: "°", d: "unghiul dintre raza refractată și perpendiculara ridicată în punctul de incidență" },
  nn:   { s: it("n"), n: "indicele absolut de refracție", un: "mărime adimensională", u: "–", d: "arată de câte ori viteza luminii în vid este mai mare decât în mediu: n = c/v" },
  n21:  { s: sb("n", "21"), n: "indicele relativ de refracție", un: "mărime adimensională", u: "–", d: "indicele de refracție al mediului al doilea față de primul: n₂₁ = sin α / sin γ = n₂/n₁" },
  vm:   { s: it("v"), n: "viteza luminii în mediu", un: "metru pe secundă", u: "m/s", d: "viteza cu care se propagă lumina într-un mediu transparent; este mai mică decât c" },
  a0:   { s: sb("α", "0"), n: "unghiul-limită de reflexie totală", un: "grad", u: "°", d: "unghiul de incidență pentru care unghiul de refracție devine 90°: sin α₀ = 1/n" },
  Fo:   { s: it("F"), n: "distanța focală", un: "metru", u: "m", d: "distanța de la centrul optic al lentilei (sau de la vârful oglinzii) până la focarul principal" },
  dob:  { s: it("d"), n: "distanța de la obiect la lentilă", un: "metru", u: "m", d: "distanța de la obiect până la lentilă (sau până la oglindă)" },
  fim:  { s: it("f"), n: "distanța de la lentilă la imagine", un: "metru", u: "m", d: "distanța de la lentilă (sau oglindă) până la imagine; pentru imaginea virtuală se ia cu semnul minus" },
  Dop:  { s: it("D"), n: "puterea optică", un: "dioptrie", u: "dioptrie (m⁻¹)", d: "mărimea inversă distanței focale: D = 1/F; pentru lentila divergentă D < 0" },
  bmr:  { s: it("β"), n: "mărirea liniară", un: "mărime adimensională", u: "–", d: "arată de câte ori imaginea este mai mare decât obiectul: β = H/h = f/d" },
  hob:  { s: it("h"), n: "înălțimea obiectului", un: "metru", u: "m", d: "dimensiunea liniară a obiectului, perpendiculară pe axa optică principală" },
  Him:  { s: it("H"), n: "înălțimea imaginii", un: "metru", u: "m", d: "dimensiunea liniară a imaginii, perpendiculară pe axa optică principală" },
  Rc:   { s: it("R"), n: "raza de curbură a oglinzii", un: "metru", u: "m", d: "raza sferei din care face parte oglinda; pentru oglinda sferică F = R/2" },
};
/* În rusă și engleză denumirile, unitățile și explicațiile vin din dicționar (I18N.marimi) */
if (window.I18N && window.I18N.marimi) for (const k in window.I18N.marimi) if (Q[k]) Object.assign(Q[k], window.I18N.marimi[k]);
/* Simbol interactiv: la trecerea cursorului (sau la atingere) apare fișa mărimii. */
IX.q = (k, s) => `<span class="mq" data-q="${k}" tabindex="0">${s || Q[k].s}</span>`;
/* Fracție cu numărătorul și numitorul scrise drept (simbolurile se scriu cursiv cu q sau <i>). */
IX.fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
/* Radical: √ cu bara deasupra expresiei. */
IX.rad = (x) => `<span class="sq"><span class="sq-s">√</span><span class="sq-in">${x}</span></span>`;
/* Valoare numerică + unitate, cu spațiu inseparabil (Anexa 2, regula 5). */
IX.u = (v, u) => `${v}&nbsp;${u}`;

/* ---------- 2. Fișa mărimii (tooltip) ---------- */
let tip = null, tinta = null;
function fisa(el) {
  const k = el.dataset.q, m = Q[k]; if (!m) return;
  if (!tip) { tip = document.createElement("div"); tip.className = "qtip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
  tip.innerHTML = `<div class="qs">${m.s}</div><div><b>${m.n}</b><span>Unitatea în SI: ${m.un}${m.u !== "–" ? ` (${m.u})` : ""}</span><em>${m.d}</em></div>`;
  tip.classList.add("on"); tinta = el;
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let left = r.left + r.width / 2 - w / 2; left = Math.max(8, Math.min(left, innerWidth - w - 8));
  let top = r.top - h - 10; if (top < 76) top = r.bottom + 10;
  tip.style.left = left + "px"; tip.style.top = top + "px";
  document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi"));
  const box = el.closest(".fbox");
  if (box) box.querySelectorAll(`[data-q="${k}"]`).forEach((x) => x.classList.add("hi"));
}
function ascunde() { if (tip) tip.classList.remove("on"); tinta = null; document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi")); }
document.addEventListener("pointerover", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch") fisa(el); });
document.addEventListener("pointerout", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch" && !el.contains(e.relatedTarget)) ascunde(); });
document.addEventListener("focusin", (e) => { const el = e.target.closest("[data-q]"); if (el) fisa(el); });
document.addEventListener("focusout", (e) => { if (e.target.closest("[data-q]")) ascunde(); });
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-q]");
  if (el) { if (tinta === el) ascunde(); else fisa(el); } else if (!e.target.closest(".qtip")) ascunde();
});
addEventListener("scroll", ascunde, { passive: true });

/* Termen explicat în text: <span class="gl" data-d="explicația">termen</span> */
let gtip = null;
document.addEventListener("click", (e) => {
  const g = e.target.closest(".gl");
  if (!g) { if (gtip && !e.target.closest(".gtip")) gtip.remove(), gtip = null; return; }
  if (gtip) gtip.remove();
  gtip = document.createElement("div"); gtip.className = "gtip"; gtip.textContent = g.dataset.d; document.body.appendChild(gtip);
  const r = g.getBoundingClientRect();
  gtip.style.left = Math.max(8, Math.min(r.left, innerWidth - gtip.offsetWidth - 8)) + "px";
  gtip.style.top = (r.bottom + 8) + "px";
});
addEventListener("scroll", () => { if (gtip) gtip.remove(), gtip = null; }, { passive: true });

/* ---------- 3. Blocuri de conținut ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let nrFig = 0;
IX.reset = () => { nrFig = 0; };

/* Caseta formulei: formula mare, legenda mărimilor, formulele derivate („Exprimă …”). */
IX.fbox = (b) => {
  const leg = b.q.map((k) => `<button type="button" class="fb-q" data-q="${k}"><span class="qs">${Q[k].s}</span><span>${Q[k].n}</span><em>${Q[k].u}</em></button>`).join("");
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${k}">${Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota}</div>` : ""}
    <div class="fb-leg">${leg}</div>${forme}</div>`;
};
IX.leagaFbox = (el, b) => {
  if (!b.forme) return;
  const f = el.querySelector(".fb-f"), baza = b.f, rev = el.querySelector('[data-f=""]');
  el.querySelectorAll("[data-f]").forEach((x) => x.onclick = () => {
    const k = x.dataset.f;
    f.classList.remove("anim"); void f.offsetWidth; f.classList.add("anim");
    f.innerHTML = k ? b.forme[k] : baza; rev.hidden = !k;
    el.querySelectorAll("[data-f]").forEach((y) => y.classList.toggle("on", y === x && !!k));
  });
};

/* Figură SVG cu puncte numerotate: la apăsare apare explicația. Opțional, pași (o animație pe etape). */
IX.fig = (b) => {
  nrFig++;
  const svg = (IX.FIG[b.id] || (() => ""))();
  const pts = (b.pts || []).map((p, j) => `<button type="button" class="hsp" style="left:${p.x}%;top:${p.y}%" data-j="${j}" aria-label="${esc(p.t.replace(/<[^>]+>/g, ""))}">${j + 1}</button>`).join("");
  const pasi = b.pasi ? `<div class="fig-pasi"><button type="button" class="btn alt" data-p="-1" aria-label="Pasul anterior">‹</button><div class="fig-pt" aria-live="polite"></div><button type="button" class="btn primary" data-p="1" aria-label="Pasul următor">›</button></div>` : "";
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}</div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}</figcaption>${b.pts ? `<div class="fig-info">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</div>` : ""}${pasi}</figure>`;
};
IX.leagaFig = (el, b) => {
  const info = el.querySelector(".fig-info");
  el.querySelectorAll(".hsp").forEach((h) => h.onclick = () => {
    const p = b.pts[+h.dataset.j];
    el.querySelectorAll(".hsp").forEach((x) => x.classList.toggle("on", x === h));
    info.innerHTML = `<b>${h.dataset.j * 1 + 1}. ${p.t}.</b> ${p.d}`;
    el.querySelectorAll("[data-k]").forEach((g) => g.classList.toggle("hl", (p.k || []).includes(g.dataset.k)));
  });
  if (b.pasi) {
    let i = 0; const out = el.querySelector(".fig-pt");
    const arata = () => {
      const p = b.pasi[i];
      out.innerHTML = `<small>Pasul ${i + 1} din ${b.pasi.length}</small>${p.t}`;
      el.querySelectorAll("[data-k]").forEach((g) => { g.classList.toggle("hl", p.on.includes(g.dataset.k)); g.classList.toggle("dim", !!p.ascunde && p.ascunde.includes(g.dataset.k)); });
      el.querySelector('[data-p="-1"]').disabled = i === 0; el.querySelector('[data-p="1"]').disabled = i === b.pasi.length - 1;
    };
    el.querySelectorAll("[data-p]").forEach((x) => x.onclick = () => { i = Math.max(0, Math.min(b.pasi.length - 1, i + +x.dataset.p)); arata(); });
    arata();
  }
};

/* „Oprește-te și gândește”: o întrebare scurtă în mijlocul teoriei (nu intră în progres). */
IX.stop = (b) => `<div class="stopq"><div class="sq-h"><span class="lbl">Oprește-te și gândește</span></div><p>${b.q}</p>
  ${b.opt ? `<div class="sq-o">${b.opt.map((o, j) => `<button type="button" class="opt-b" data-j="${j}">${o}</button>`).join("")}</div>` : `<button type="button" class="btn alt" data-r>Arată răspunsul</button>`}
  <div class="sq-r" hidden>${b.ex || b.r || ""}</div></div>`;
IX.leagaStop = (el, b) => {
  const r = el.querySelector(".sq-r");
  if (b.opt) el.querySelectorAll(".opt-b").forEach((x) => x.onclick = () => {
    const ok = +x.dataset.j === b.c;
    el.querySelectorAll(".opt-b").forEach((y) => y.classList.remove("ok", "bad"));
    x.classList.add(ok ? "ok" : "bad");
    if (ok) el.querySelector(`.opt-b[data-j="${b.c}"]`).classList.add("ok");
    r.hidden = false; r.innerHTML = (ok ? "<b>Corect.</b> " : "<b>Mai gândește-te.</b> ") + (ok ? b.ex : (b.indiciu || "Recitește paragraful de mai sus și încearcă din nou."));
  });
  else el.querySelector("[data-r]").onclick = (e) => { r.hidden = !r.hidden; e.target.textContent = r.hidden ? "Arată răspunsul" : "Ascunde răspunsul"; };
};

/* Tabelul mărimilor temei (după Anexa 1). */
IX.marimi = (b) => `<div class="card"><h3 style="margin:0 0 4px">Mărimile fizice ale temei</h3><p class="small muted" style="margin:0 0 10px">Simbolurile și unitățile sunt cele din Nomenclatorul mărimilor fizice (Anexa 1). Treci cu cursorul peste un simbol ca să vezi explicația.</p>
  <div style="overflow-x:auto"><table class="tab mt"><thead><tr><th>Mărimea fizică</th><th>Simbol</th><th>Unitatea în SI</th><th>Simbolul unității</th></tr></thead><tbody>
  ${b.lista.map((k) => `<tr><td>${Q[k].n}</td><td>${IX.q(k)}</td><td>${Q[k].un}</td><td>${Q[k].u}</td></tr>`).join("")}</tbody></table></div></div>`;

/* Definiții cu autoverificare: termenii-cheie se pot ascunde și descoperi unul câte unul. */
IX.leagaDef = (el) => {
  const kw = el.querySelectorAll("b"); if (!kw.length) return;
  const bt = document.createElement("button"); bt.type = "button"; bt.className = "chipb tst"; bt.textContent = "Verifică-te: ascunde termenii";
  el.querySelector("h4").appendChild(bt);
  bt.onclick = (e) => {
    e.stopPropagation();                               // butonul stă în titlul casetei: nu o închide
    const on = !el.classList.contains("ascuns");
    el.classList.toggle("ascuns", on); kw.forEach((b) => b.classList.remove("vz"));
    bt.textContent = on ? "Arată toți termenii" : "Verifică-te: ascunde termenii";
  };
  kw.forEach((b) => b.onclick = () => { if (el.classList.contains("ascuns")) b.classList.add("vz"); });
};

/* Conceptele de la sfârșitul temei: fiecare este un link spre locul din teorie unde apare. */
const fara = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();   /* păstrează și literele chirilice */
const tulpina = (w) => w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w;
IX.cauta = (rad, termen) => {
  const cuv = fara(termen).split(" ").filter(Boolean); if (!cuv.length) return null;
  const re = (lista) => new RegExp("(^| )" + lista.map(tulpina).join("[\\p{L}\\p{N}]* "), "u");
  const fraza = re(cuv), unu = re([cuv[0]]);
  const grupuri = ["b", ".fb-h, h4, figcaption", "p, li"];
  for (const r of [fraza, unu]) for (const sel of grupuri)
    for (const el of rad.querySelectorAll(sel)) { if (el.closest(".cpt-card")) continue; if (r.test(fara(el.textContent))) return el; }
  return null;
};
IX.leagaConcepte = (el, rad) => {
  el.querySelectorAll(".cpt").forEach((b) => {
    const tinta = IX.cauta(rad, b.dataset.c);
    if (!tinta) { b.disabled = true; b.title = ""; return; }
    b.onclick = () => {
      const bloc = tinta.closest(".card, .box, .fbox, figure, .stopq") || tinta;
      for (let x = tinta.closest(".pl.strans"); x; x = x.parentElement && x.parentElement.closest(".pl.strans")) {   // deschide caseta restrânsă
        x.classList.remove("strans"); const t = x.querySelector(":scope > .plt"); if (t) t.setAttribute("aria-expanded", "true");
      }
      bloc.scrollIntoView({ behavior: redus() ? "auto" : "smooth", block: "center" });
      document.querySelectorAll(".cpt-hit").forEach((x) => x.classList.remove("cpt-hit"));
      bloc.classList.add("cpt-hit"); if (tinta !== bloc) tinta.classList.add("cpt-hit");
      setTimeout(() => { bloc.classList.remove("cpt-hit"); tinta.classList.remove("cpt-hit"); }, 2600);
    };
  });
};
const redus = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 4. Grafice (SVG) ---------- */
/* Grilă cu axe. o: { x0, x1, dx, y0, y1, dy, xu, yu, W, H } → { svg-start, X(), Y() } */
function axe(o) {
  const W = o.W || 560, H = o.H || 300, ml = 56, mr = 22, mt = 26, mb = 44;
  const X = (v) => ml + (v - o.x0) / (o.x1 - o.x0) * (W - ml - mr);
  const Y = (v) => mt + (o.y1 - v) / (o.y1 - o.y0) * (H - mt - mb);
  const nr = (v) => (Math.round(v * 1000) / 1000).toString().replace(".", ZEC).replace("-", "−");
  let g = `<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="Grafic ${esc(o.yu.replace(/<[^>]+>/g, ""))} în funcție de ${esc(o.xu.replace(/<[^>]+>/g, ""))}">`;
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.dx) g += `<line class="gr" x1="${X(v)}" y1="${Y(o.y1)}" x2="${X(v)}" y2="${Y(o.y0)}"/><text class="gt" x="${X(v)}" y="${Y(o.y0) + 18}" text-anchor="middle">${nr(v)}</text>`;
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.dy) g += `<line class="gr" x1="${X(o.x0)}" y1="${Y(v)}" x2="${X(o.x1)}" y2="${Y(v)}"/><text class="gt" x="${X(o.x0) - 8}" y="${Y(v) + 4}" text-anchor="end">${nr(v)}</text>`;
  const y0 = o.y0 < 0 && o.y1 > 0 ? 0 : o.y0;
  g += `<line class="ax" x1="${X(o.x0)}" y1="${Y(y0)}" x2="${X(o.x1) + 12}" y2="${Y(y0)}" marker-end="url(#sag)"/><line class="ax" x1="${X(o.x0)}" y1="${Y(o.y0)}" x2="${X(o.x0)}" y2="${Y(o.y1) - 14}" marker-end="url(#sag)"/>`;
  g += `<defs><marker id="sag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sgv"/></marker></defs>`;
  g += `<text class="gu" x="${W - mr}" y="${Y(y0) - 8}" text-anchor="end">${o.xu}</text><text class="gu" x="${X(o.x0) + 8}" y="${mt - 8}">${o.yu}</text>`;
  return { g, X, Y, W, H };
}
IX.axe = axe;
/* Graficul unei oscilații x(t) = A cos(2πt/T) (sau sin), pentru citire; cu am > 0 oscilația este amortizată. */
IX.graf = (o) => {
  const a = axe({ x0: 0, x1: o.tmax, dx: o.dt || o.T / 2, y0: -o.ymax, y1: o.ymax, dy: o.dy || o.ymax / 2, xu: o.xu || "<tspan font-style=\"italic\">t</tspan>, s", yu: o.yu || "<tspan font-style=\"italic\">x</tspan>, cm" });
  let d = "";
  for (let i = 0; i <= 400; i++) { const t = o.tmax * i / 400, y = o.A * Math.exp(-(o.am || 0) * t) * (o.sin ? Math.sin(2 * Math.PI * t / o.T) : Math.cos(2 * Math.PI * t / o.T)); d += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(y).toFixed(1); }
  return `<div class="grafbox">${a.g}<path class="cv" d="${d}"/></svg></div>`;
};
/* Construirea graficului din tabel: elevul apasă pe grilă și așază câte un punct pe fiecare coloană din tabel. */
IX.constr = (o) => {
  const tab = `<table class="tab mt"><tbody><tr><th>${o.xh}</th>${o.puncte.map((p) => `<td>${String(p[0]).replace(".", ZEC)}</td>`).join("")}</tr><tr><th>${o.yh}</th>${o.puncte.map((p) => `<td>${String(p[1]).replace(".", ZEC).replace("-", "−")}</td>`).join("")}</tr></tbody></table>`;
  return `<div class="constr"><div style="overflow-x:auto">${tab}</div><p class="small muted" style="margin:8px 0">Apasă pe grilă ca să așezi punctele din tabel. Un punct greșit se mută dacă apeși din nou pe aceeași coloană.</p><div class="grafbox cg" data-constr></div><div class="acts"><button type="button" class="btn alt" data-cg="u">Unește punctele</button><button type="button" class="btn alt" data-cg="g">Șterge punctele</button></div></div>`;
};
IX.leagaConstr = (el, o) => {
  const box = el.querySelector("[data-constr]"); if (!box) return () => true;
  const xs = o.puncte.map((p) => p[0]), val = {}; let uneste = false;
  const deseneaza = () => {
    const a = axe(o.axe);
    let s = a.g + `<rect class="hit" x="0" y="0" width="${a.W}" height="${a.H}" fill="transparent"/>`;
    const pus = xs.filter((x) => val[x] != null).sort((p, q) => p - q);
    if (uneste && pus.length > 1) s += `<path class="cv" d="${pus.map((x, i) => (i ? "L" : "M") + a.X(x) + " " + a.Y(val[x])).join("")}"/>`;
    pus.forEach((x) => { s += `<circle class="pt ${el._verif ? (Math.abs(val[x] - o.puncte[xs.indexOf(x)][1]) < 1e-9 ? "ok" : "bad") : ""}" cx="${a.X(x)}" cy="${a.Y(val[x])}" r="7"/>`; });
    box.innerHTML = s + "</svg>";
    box.querySelector("svg").onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect(), sx = a.W / r.width, px = (e.clientX - r.left) * sx, py = (e.clientY - r.top) * (a.H / r.height);
      let best = null, bd = 1e9; xs.forEach((x) => { const dd = Math.abs(a.X(x) - px); if (dd < bd) { bd = dd; best = x; } });
      if (bd > 30) return;
      const o2 = o.axe, v = o2.y1 - (py - 26) / (a.H - 26 - 44) * (o2.y1 - o2.y0), pas = o2.dy;
      val[best] = Math.max(o2.y0, Math.min(o2.y1, Math.round(v / pas) * pas)); el._verif = false; deseneaza();
    };
  };
  el.querySelector('[data-cg="u"]').onclick = () => { uneste = !uneste; deseneaza(); };
  el.querySelector('[data-cg="g"]').onclick = () => { for (const k in val) delete val[k]; el._verif = false; deseneaza(); };
  deseneaza();
  return () => { el._verif = true; deseneaza(); return o.puncte.every((p) => val[p[0]] != null && Math.abs(val[p[0]] - p[1]) < 1e-9); };
};

/* ---------- 5. Desene (SVG originale) ---------- */
IX.FIG = {};
const F = IX.FIG;

/* ===== Ajutoare pentru desene ===== */
/* săgeată de forță: vârf colorat; fiecare desen are marcajele lui, cu id unic */
const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${c}"/></marker>`;
const def = (p) => `<defs>${mk(p + "r", "mk5")}${mk(p + "b", "mk4")}${mk(p + "k", "fl-k")}</defs>`;
const fv = (p, c, x1, y1, x2, y2) => `<line class="${c === "b" ? "st4" : c === "k" ? "st1" : "st5"} fv" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${p}${c})"/>`;
/* linie de câmp subțire cu săgeată */
const lc = (p, x1, y1, x2, y2) => `<line class="st4" style="stroke-width:2" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${p}b)"/>`;
/* simbol cu indice, în desen */
const si = (a, b, cls = "c5") => `<tspan class="${cls}">${a}</tspan><tspan class="${cls}" dy="6" font-size="15">${b}</tspan><tspan dy="-6"> </tspan>`;
/* sarcină: roșie cu „+”, albastră cu „−” */
const sq = (x, y, s, r = 18) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s > 0 ? "#d9473a" : "#2f6fd6"}"/><text class="tx" x="${x}" y="${y + 7}" text-anchor="middle" style="fill:#fff;font-size:22px;font-weight:900">${s > 0 ? "+" : "−"}</text>`;
const planeta = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f86d6"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.2}" rx="${r * 0.32}" ry="${r * 0.2}" fill="#4fb36a" opacity=".85"/><ellipse cx="${x + r * 0.35}" cy="${y + r * 0.25}" rx="${r * 0.22}" ry="${r * 0.28}" fill="#4fb36a" opacity=".85"/>`;

/* 2.1 Legea atracției universale */
F.sarcini = () => `<svg viewBox="0 0 720 250" class="ilus" role="img" aria-label="Sarcinile de același semn se resping, sarcinile de semne opuse se atrag">${def("sc")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="230"/>
  <g data-k="resp"><text class="tx" x="180" y="36" text-anchor="middle">de același semn: se resping</text>
    ${fv("sc", "r", 110, 120, 40, 120)}${fv("sc", "r", 250, 120, 320, 120)}${sq(110, 120, 1)}${sq(250, 120, 1)}
    ${fv("sc", "r", 110, 200, 40, 200)}${fv("sc", "r", 250, 200, 320, 200)}${sq(110, 200, -1)}${sq(250, 200, -1)}</g>
  <g data-k="atr"><text class="tx" x="540" y="36" text-anchor="middle">de semne opuse: se atrag</text>
    ${fv("sc", "r", 450, 140, 510, 140)}${fv("sc", "r", 630, 140, 570, 140)}${sq(450, 140, 1)}${sq(630, 140, -1)}
    <line class="st2 dash" x1="450" y1="200" x2="630" y2="200"/><text class="tx it" x="540" y="222" text-anchor="middle">r</text></g></svg>`;

/* 2.5 Spectrele liniilor de câmp electric (pe pași) */
F.campE = () => {
  const rad = (cx, cy, s, n = 8, r1 = 22, r2 = 70) => { let h = ""; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + 0.2, c = Math.cos(a), sn = Math.sin(a); h += s > 0 ? lc("ce", (cx + r1 * c).toFixed(1), (cy + r1 * sn).toFixed(1), (cx + r2 * c).toFixed(1), (cy + r2 * sn).toFixed(1)) : lc("ce", (cx + r2 * c).toFixed(1), (cy + r2 * sn).toFixed(1), (cx + r1 * c).toFixed(1), (cy + r1 * sn).toFixed(1)); } return h; };
  let dip = ""; [-60, -30, 0, 30, 60].forEach((h) => { dip += `<path class="st4" style="stroke-width:2;fill:none" d="M405 140 Q450 ${140 + h * 1.6} 495 140"/>`; });
  [-60, -30, 0, 30, 60].forEach((h) => { dip += lc("ce", 444, 140 + h * 0.8, 456, 140 + h * 0.8); });
  dip += lc("ce", 391, 140, 362, 140) + lc("ce", 540, 140, 511, 140);
  let pl = ""; for (let x = 572; x <= 692; x += 24) pl += lc("ce", x, 78, x, 202);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Liniile câmpului electric: ale unei sarcini pozitive, ale unei sarcini negative, ale unei perechi de sarcini opuse și dintre două plăci încărcate">${def("ce")}
  <g data-k="p">${rad(85, 140, 1)}${sq(85, 140, 1, 16)}<text class="tx sm" x="85" y="250" text-anchor="middle">sarcină pozitivă</text></g>
  <g data-k="n">${rad(255, 140, -1)}${sq(255, 140, -1, 16)}<text class="tx sm" x="255" y="250" text-anchor="middle">sarcină negativă</text></g>
  <g data-k="d">${dip}${sq(405, 140, 1, 14)}${sq(495, 140, -1, 14)}<text class="tx sm" x="450" y="250" text-anchor="middle">sarcini de semne opuse</text></g>
  <g data-k="pl"><rect x="560" y="60" width="144" height="14" rx="3" fill="#d9473a"/><rect x="560" y="206" width="144" height="14" rx="3" fill="#2f6fd6"/><text class="tx" x="548" y="73" text-anchor="middle" style="fill:#d9473a;font-weight:900">+</text><text class="tx" x="548" y="219" text-anchor="middle" style="fill:#2f6fd6;font-weight:900">−</text>${pl}<text class="tx sm" x="632" y="250" text-anchor="middle">câmp uniform</text></g></svg>`;
};

/* 2.6 Câmpul magnetic al conductorului rectiliniu și regula burghiului */

/* ===== Desenele capitolului IV „Electrostatica” (clasa a XI-a) ===== */
/* placă încărcată: roșie (+) sau albastră (−); orizontală (w > h) sau verticală */
const placa = (x, y, w, h, s) => {
  const n = Math.max(w, h) > 200 ? 7 : 5, vert = h > w;
  let semne = ""; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; semne += `<text class="tx" x="${vert ? x + (s > 0 ? -12 : w + 12) : x + w * t}" y="${vert ? y + h * t + 6 : (s > 0 ? y - 8 : y + h + 20)}" text-anchor="middle" style="fill:${s > 0 ? "#d9473a" : "#2f6fd6"};font-weight:900">${s > 0 ? "+" : "−"}</text>`; }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${s > 0 ? "#d9473a" : "#2f6fd6"}"/>${semne}`;
};

/* 4.1 Principiul suprapunerii forțelor */
F.suprapunere = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Asupra sarcinii q0 acționează două forțe; rezultanta lor se află cu regula paralelogramului">${def("sp")}
  <g data-k="q1">${sq(140, 220, 1)}<text class="tx it" x="140" y="268" text-anchor="middle">${si("q", "1", "")}</text></g>
  <g data-k="q2">${sq(580, 220, -1)}<text class="tx it" x="580" y="268" text-anchor="middle">${si("q", "2", "")}</text></g>
  <line class="st2 dash ghost" x1="140" y1="220" x2="360" y2="90"/><line class="st2 dash ghost" x1="580" y1="220" x2="360" y2="90"/>
  <g data-k="f1">${fv("sp", "r", 360, 90, 437, 44)}<text class="tx it" x="420" y="30" text-anchor="middle">${si("F", "1")}</text></g>
  <g data-k="f2">${fv("sp", "r", 360, 90, 437, 136)}<text class="tx it" x="436" y="166" text-anchor="middle">${si("F", "2")}</text></g>
  <g data-k="rez"><line class="st2 dash" x1="437" y1="44" x2="514" y2="90"/><line class="st2 dash" x1="437" y1="136" x2="514" y2="90"/>${fv("sp", "k", 360, 90, 514, 90)}<text class="tx it" x="536" y="98">F</text></g>
  <g data-k="q0">${sq(360, 90, 1, 13)}<text class="tx it" x="336" y="70" text-anchor="middle">${si("q", "0", "")}</text></g></svg>`;

/* 4.2 Intensitatea câmpului: orientarea vectorului E */
F.intensitate = () => `<svg viewBox="0 0 720 250" class="ilus" role="img" aria-label="Vectorul intensității câmpului este orientat de la sarcina pozitivă și spre sarcina negativă">${def("it")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="230"/>
  <g data-k="poz">${sq(90, 130, 1, 22)}<text class="tx it" x="90" y="186" text-anchor="middle">+Q</text></g>
  <g data-k="a"><line class="st2 dash" x1="112" y1="130" x2="230" y2="130"/><circle cx="230" cy="130" r="6" class="fl-k"/><text class="tx" x="224" y="112" text-anchor="end">A</text><text class="tx it" x="170" y="160" text-anchor="middle">r</text></g>
  <g data-k="ea">${fv("it", "b", 230, 130, 320, 130)}<text class="tx it" x="300" y="112" style="fill:var(--c4)">E</text></g>
  <g data-k="neg">${sq(630, 130, -1, 22)}<text class="tx it" x="630" y="186" text-anchor="middle">−Q</text></g>
  <g data-k="b"><line class="st2 dash" x1="460" y1="130" x2="608" y2="130"/><circle cx="460" cy="130" r="6" class="fl-k"/><text class="tx" x="452" y="112" text-anchor="end">B</text>${fv("it", "b", 460, 130, 550, 130)}<text class="tx it" x="530" y="112" style="fill:var(--c4)">E</text></g>
  <text class="tx sm" x="180" y="226" text-anchor="middle">câmpul sarcinii pozitive</text><text class="tx sm" x="540" y="226" text-anchor="middle">câmpul sarcinii negative</text></svg>`;

/* 4.3 Lucrul câmpului omogen la deplasarea sarcinii de probă */
F.lucru = () => {
  let l = ""; for (let i = 0; i < 5; i++) l += lc("lu", 96, 52 + i * 46, 136, 52 + i * 46);
  return `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Câmp omogen între două plăci; sarcina se deplasează din punctul 1 în punctul 2 pe drumuri diferite">${def("lu")}
  <g data-k="placi">${placa(60, 26, 12, 220, 1)}${placa(648, 26, 12, 220, -1)}</g>
  <g data-k="e">${l}<text class="tx it" x="148" y="56" style="fill:var(--c4)">E</text></g>
  <g data-k="ech"><line class="st3 dash" x1="210" y1="30" x2="210" y2="242"/><line class="st3 dash" x1="520" y1="30" x2="520" y2="242"/><text class="tx it" x="196" y="22" style="fill:var(--y)">${si("φ", "1", "")}</text><text class="tx it" x="506" y="22" style="fill:var(--y)">${si("φ", "2", "")}</text></g>
  <g data-k="drum"><line class="drum dash" x1="210" y1="196" x2="520" y2="96"/><path class="drum" d="M210 196 L520 196 L520 96"/><text class="tx sm" x="365" y="184" text-anchor="middle">drumuri diferite, același lucru</text></g>
  <g data-k="q">${sq(210, 196, 1, 13)}${fv("lu", "r", 224, 196, 290, 196)}<text class="tx it" x="262" y="226">F</text><text class="tx" x="190" y="232">1</text><circle cx="520" cy="96" r="6" class="fl-k"/><text class="tx" x="532" y="90">2</text></g>
  <g data-k="d"><line class="st1" style="stroke-width:1.5" x1="210" y1="272" x2="520" y2="272"/><line class="st1" style="stroke-width:1.5" x1="210" y1="262" x2="210" y2="282"/><line class="st1" style="stroke-width:1.5" x1="520" y1="262" x2="520" y2="282"/><text class="tx it" x="365" y="266" text-anchor="middle">d</text></g></svg>`;
};

/* 4.4* Conductorul în câmp electrostatic exterior */
F.conductorE = () => {
  const CX = 360, CY = 150, R = 70; let l = "", semne = "";
  [-130, -90, -45, 0, 45, 90, 130].forEach((o) => {
    if (Math.abs(o) > 125) { l += `<line class="st4" style="stroke-width:2" x1="30" y1="${CY + o}" x2="690" y2="${CY + o}"/>` + lc("ce4", 120, CY + o, 150, CY + o) + lc("ce4", 580, CY + o, 610, CY + o); return; }
    const t = Math.asin(o / (R * Math.sqrt(3))), ex = CX - R * Math.cos(t), ey = CY + R * Math.sin(t), cx = CX - (R + 40) * Math.cos(t), cy = CY + (R + 40) * Math.sin(t);   // fluxul: o² = 3R²sin²θ
    l += `<path class="st4" style="stroke-width:2;fill:none" d="M30 ${CY + o} L${(cx - 50).toFixed(1)} ${CY + o} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/>`;
    l += `<path class="st4" style="stroke-width:2;fill:none" d="M${(2 * CX - ex).toFixed(1)} ${ey.toFixed(1)} Q${(2 * CX - cx).toFixed(1)} ${cy.toFixed(1)} ${(2 * CX - cx + 50).toFixed(1)} ${CY + o} L690 ${CY + o}"/>`;
    l += lc("ce4", 120, CY + o, 150, CY + o) + lc("ce4", 610, CY + o, 640, CY + o);
  });
  for (let i = -2; i <= 2; i++) { const a = i * 0.5; semne += `<text class="tx" x="${(CX - (R - 14) * Math.cos(a)).toFixed(1)}" y="${(CY + (R - 14) * Math.sin(a) + 7).toFixed(1)}" text-anchor="middle" style="fill:#2f6fd6;font-weight:900">−</text><text class="tx" x="${(CX + (R - 14) * Math.cos(a)).toFixed(1)}" y="${(CY + (R - 14) * Math.sin(a) + 7).toFixed(1)}" text-anchor="middle" style="fill:#d9473a;font-weight:900">+</text>`; }
  return `<svg viewBox="0 0 720 310" class="ilus" role="img" aria-label="Un conductor în câmp electric exterior: sarcini induse pe suprafață, liniile de câmp perpendiculare pe suprafață, câmp nul în interior">${def("ce4")}
  <g data-k="linii">${l}<text class="tx it" x="40" y="44" style="fill:var(--c4)">${si("E", "0", "c4")}</text></g>
  <g data-k="corp"><circle cx="${CX}" cy="${CY}" r="${R}" class="fl-c" style="stroke:var(--s2);stroke-width:2"/><text class="tx it" x="${CX}" y="${CY + 8}" text-anchor="middle">E = 0</text></g>
  <g data-k="ind">${semne}</g>
  <text class="tx sm" x="${CX}" y="304" text-anchor="middle">liniile de câmp sunt perpendiculare pe suprafața conductorului</text></svg>`;
};

/* 4.5* Polarizarea dielectricilor */
F.dielectricP = () => {
  const dp = (x, y, a) => { const c = Math.cos(a) * 13, s = Math.sin(a) * 13; return `<line class="st2" x1="${(x - c).toFixed(1)}" y1="${(y - s).toFixed(1)}" x2="${(x + c).toFixed(1)}" y2="${(y + s).toFixed(1)}"/><circle cx="${(x + c).toFixed(1)}" cy="${(y + s).toFixed(1)}" r="6" fill="#d9473a"/><circle cx="${(x - c).toFixed(1)}" cy="${(y - s).toFixed(1)}" r="6" fill="#2f6fd6"/>`; };
  let haos = "", ord = "";
  [[290, 80, 2.1], [350, 70, 0.6], [410, 90, 4.0], [300, 150, 5.2], [370, 140, 1.4], [420, 170, 3.1], [320, 210, 0.2], [390, 215, 2.6]].forEach(([x, y, a]) => { haos += dp(x, y, a); });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ord += dp(545 + i * 50, 85 + j * 60, (i - j) * 0.08);
  return `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Moleculele nepolare devin dipoli în câmp; moleculele polare, orientate haotic, se orientează în lungul câmpului">${def("dl")}
  <g data-k="nepol"><circle cx="70" cy="100" r="30" fill="#2f6fd6" opacity=".35"/><circle cx="70" cy="100" r="7" fill="#d9473a"/><text class="tx sm" x="70" y="158" text-anchor="middle">fără câmp</text>
    <ellipse cx="160" cy="210" rx="38" ry="28" fill="#2f6fd6" opacity=".35"/><circle cx="176" cy="210" r="7" fill="#d9473a"/>${fv("dl", "b", 130, 262, 200, 262)}<text class="tx it" x="206" y="268" style="fill:var(--c4)">E</text><text class="tx sm" x="100" y="174">în câmp</text></g>
  <line class="st2 dash ghost" x1="240" y1="20" x2="240" y2="270"/><line class="st2 dash ghost" x1="480" y1="20" x2="480" y2="270"/>
  <g data-k="haos">${haos}<text class="tx sm" x="360" y="262" text-anchor="middle">molecule polare fără câmp</text></g>
  <g data-k="ord"><rect x="510" y="50" width="170" height="180" class="fl-c" opacity=".6"/>${ord}${fv("dl", "b", 540, 252, 640, 252)}<text class="tx it" x="650" y="258" style="fill:var(--c4)">E</text></g>
  <g data-k="leg"><text class="tx" x="500" y="146" text-anchor="middle" style="fill:#2f6fd6;font-weight:900">−</text><text class="tx" x="500" y="186" text-anchor="middle" style="fill:#2f6fd6;font-weight:900">−</text><text class="tx" x="692" y="146" text-anchor="middle" style="fill:#d9473a;font-weight:900">+</text><text class="tx" x="692" y="186" text-anchor="middle" style="fill:#d9473a;font-weight:900">+</text><text class="tx sm" x="595" y="36" text-anchor="middle">sarcini legate la suprafață</text></g></svg>`;
};

/* 4.6 Condensatorul plan */
F.condPlan = () => {
  let l = ""; for (let i = 0; i < 6; i++) l += lc("cp", 170 + i * 50, 104, 170 + i * 50, 186);
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Condensator plan: două plăci paralele de arie S, la distanța d, între ele un dielectric">${def("cp")}
  <g data-k="arm"><path d="M120 92 L420 92 L470 62 L170 62 Z" fill="#d9473a" opacity=".85"/><path d="M120 212 L420 212 L470 182 L170 182 Z" fill="#2f6fd6" opacity=".85"/>
    <text class="tx" x="100" y="86" style="fill:#d9473a;font-weight:900">+q</text><text class="tx" x="100" y="230" style="fill:#2f6fd6;font-weight:900">−q</text></g>
  <g data-k="s"><text class="tx it" x="300" y="84" text-anchor="middle" style="fill:#fff">S</text></g>
  <g data-k="diel"><path d="M120 196 L420 196 L470 166 L470 76 L420 106 L120 106 Z" class="fl-y" opacity=".18"/><text class="tx it" x="520" y="140">${si("ε", "r", "")}</text></g>
  <g data-k="e">${l}<text class="tx it" x="440" y="146" style="fill:var(--c4)">E</text></g>
  <g data-k="d"><line class="st1" style="stroke-width:1.5" x1="96" y1="98" x2="96" y2="206"/><line class="st1" style="stroke-width:1.5" x1="86" y1="98" x2="106" y2="98"/><line class="st1" style="stroke-width:1.5" x1="86" y1="206" x2="106" y2="206"/><text class="tx it" x="72" y="160">d</text></g>
  <g data-k="simb"><line class="st1" x1="600" y1="110" x2="600" y2="190"/><line class="st1" x1="626" y1="110" x2="626" y2="190"/><line class="st1" x1="560" y1="150" x2="600" y2="150"/><line class="st1" x1="626" y1="150" x2="666" y2="150"/><text class="tx sm" x="613" y="222" text-anchor="middle">simbolul</text></g>
  <text class="tx sm" x="300" y="270" text-anchor="middle">C = ε₀εrS/d</text></svg>`;
};

/* 4.6 c* Gruparea condensatoarelor */
F.grupareC = () => {
  const cv = (x, y) => `<line class="st1" x1="${x - 7}" y1="${y - 22}" x2="${x - 7}" y2="${y + 22}"/><line class="st1" x1="${x + 7}" y1="${y - 22}" x2="${x + 7}" y2="${y + 22}"/>`;
  const ch = (x, y) => `<line class="st1" x1="${x - 22}" y1="${y - 7}" x2="${x + 22}" y2="${y - 7}"/><line class="st1" x1="${x - 22}" y1="${y + 7}" x2="${x + 22}" y2="${y + 7}"/>`;
  return `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Condensatoare grupate în paralel și în serie">
  <g data-k="par"><text class="tx" x="170" y="30" text-anchor="middle">în paralel</text>
    <line class="st2" x1="60" y1="70" x2="280" y2="70"/><line class="st2" x1="60" y1="200" x2="280" y2="200"/>
    ${[100, 170, 240].map((x) => `<line class="st2" x1="${x}" y1="70" x2="${x}" y2="128"/><line class="st2" x1="${x}" y1="142" x2="${x}" y2="200"/>${ch(x, 135)}`).join("")}
    <text class="tx it" x="118" y="120">${si("C", "1", "")}</text><text class="tx it" x="188" y="120">${si("C", "2", "")}</text><text class="tx it" x="258" y="120">${si("C", "3", "")}</text>
    <text class="tx sm" x="170" y="236" text-anchor="middle">U este aceeași; Cp = C₁ + C₂ + C₃</text></g>
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="250"/>
  <g data-k="ser"><text class="tx" x="545" y="30" text-anchor="middle">în serie</text>
    <line class="st2" x1="400" y1="135" x2="433" y2="135"/>${cv(440, 135)}<line class="st2" x1="447" y1="135" x2="508" y2="135"/>${cv(515, 135)}<line class="st2" x1="522" y1="135" x2="583" y2="135"/>${cv(590, 135)}<line class="st2" x1="597" y1="135" x2="690" y2="135"/>
    <text class="tx it" x="440" y="100" text-anchor="middle">${si("C", "1", "")}</text><text class="tx it" x="515" y="100" text-anchor="middle">${si("C", "2", "")}</text><text class="tx it" x="590" y="100" text-anchor="middle">${si("C", "3", "")}</text>
    <text class="tx sm" x="545" y="236" text-anchor="middle">q este aceeași; 1/Cs = 1/C₁ + 1/C₂ + 1/C₃</text></g></svg>`;
};

/* 4.7 Energia condensatorului: aria de sub graficul U(q) */
F.energieGraf = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Graficul tensiunii în funcție de sarcină este o dreaptă; aria triunghiului este energia condensatorului">${def("eg")}
  <g data-k="axe"><line class="st1" style="stroke-width:2" x1="80" y1="240" x2="420" y2="240" marker-end="url(#egk)"/><line class="st1" style="stroke-width:2" x1="80" y1="240" x2="80" y2="30" marker-end="url(#egk)"/><text class="tx it" x="424" y="262">q</text><text class="tx it" x="54" y="40">U</text></g>
  <g data-k="arie"><path d="M80 240 L360 70 L360 240 Z" class="fl-y" opacity=".35"/><text class="tx it" x="290" y="200" text-anchor="middle">W</text></g>
  <g data-k="dr"><line class="st5" x1="80" y1="240" x2="360" y2="70"/><line class="st2 dash" x1="80" y1="70" x2="360" y2="70"/><text class="tx it" x="360" y="264" text-anchor="middle">q</text><text class="tx it" x="62" y="76">U</text></g>
  <g data-k="f"><text class="tx" x="470" y="110">W = qU/2</text><text class="tx" x="470" y="150">W = CU²/2</text><text class="tx" x="470" y="190">W = q²/(2C)</text></g></svg>`;

/* 4.8 Suprafețele echipotențiale */
F.echipotF = () => {
  let r = "", c = "", h = "", v = "";
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39, cs = Math.cos(a), sn = Math.sin(a); r += lc("ep", (180 + 24 * cs).toFixed(1), (140 + 24 * sn).toFixed(1), (180 + 118 * cs).toFixed(1), (140 + 118 * sn).toFixed(1)); }
  [44, 72, 104].forEach((rr) => { c += `<circle cx="180" cy="140" r="${rr}" class="st3 dash" style="fill:none;stroke-width:2"/>`; });
  for (let j = 0; j < 5; j++) h += lc("ep", 430, 50 + j * 45, 680, 50 + j * 45);
  [480, 560, 640].forEach((x) => { v += `<line class="st3 dash" style="stroke-width:2" x1="${x}" y1="30" x2="${x}" y2="250"/>`; });
  return `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Suprafețele echipotențiale sunt sfere în jurul sarcinii punctiforme și plane perpendiculare pe linii în câmpul omogen">${def("ep")}
  <g data-k="lp">${r}</g><g data-k="sp">${c}<text class="tx it" x="226" y="98" style="fill:var(--y)">${si("φ", "1", "")}</text><text class="tx it" x="258" y="64" style="fill:var(--y)">${si("φ", "2", "")}</text></g>
  <g data-k="q">${sq(180, 140, 1, 16)}</g>
  <line class="st2 dash ghost" x1="380" y1="20" x2="380" y2="270"/>
  <g data-k="lo">${h}<text class="tx it" x="686" y="40" style="fill:var(--c4)">E</text></g><g data-k="po">${v}<text class="tx it" x="480" y="276" text-anchor="middle" style="fill:var(--y)">${si("φ", "1", "")}</text><text class="tx it" x="560" y="276" text-anchor="middle" style="fill:var(--y)">${si("φ", "2", "")}</text><text class="tx it" x="640" y="276" text-anchor="middle" style="fill:var(--y)">${si("φ", "3", "")}</text></g></svg>`;
};

/* 4.10 Devierea electronului în câmpul condensatorului */
F.deviere = () => {
  const k = 60 / (360 * 360); let d = "M60 150 L200 150";
  for (let x = 200; x <= 560; x += 10) d += ` L${x} ${(150 - k * (x - 200) * (x - 200)).toFixed(1)}`;
  d += " L700 43";
  let l = ""; for (let i = 0; i < 6; i++) l += lc("dv", 230 + i * 60, 72, 230 + i * 60, 228);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Electronul intră paralel cu plăcile și este deviat spre placa pozitivă pe o traiectorie parabolică">${def("dv")}
  <g data-k="placi">${placa(200, 54, 360, 10, 1)}${placa(200, 232, 360, 10, -1)}</g>
  <g data-k="e" class="ghost">${l}</g><text class="tx it" x="574" y="200" style="fill:var(--c4)">E</text>
  <g data-k="tr"><path class="drum" d="${d}"/></g>
  <g data-k="v0"><circle cx="60" cy="150" r="9" fill="#2f6fd6"/>${fv("dv", "k", 72, 150, 140, 150)}<text class="tx it" x="96" y="138">${si("v", "0", "")}</text></g>
  <g data-k="f"><circle cx="380" cy="${(150 - k * 180 * 180).toFixed(1)}" r="8" fill="#2f6fd6"/>${fv("dv", "r", 380, (150 - k * 180 * 180 - 10).toFixed(1), 380, (150 - k * 180 * 180 - 60).toFixed(1))}<text class="tx it" x="392" y="${(150 - k * 180 * 180 - 40).toFixed(1)}">F</text></g>
  <g data-k="y"><line class="st2 dash" x1="560" y1="150" x2="680" y2="150"/><line class="st1" style="stroke-width:1.5" x1="572" y1="150" x2="572" y2="92"/><text class="tx it" x="582" y="128">y</text></g>
  <g data-k="l"><line class="st1" style="stroke-width:1.5" x1="200" y1="264" x2="560" y2="264"/><text class="tx it" x="575" y="270">l</text></g></svg>`;
};
/* ===== Desenele capitolului V „Electrocinetica” =====
   Curentul (sensul convențional) este roșu, electronii și câmpul sunt albaștri. */
const rz5 = (x, y, w = 60, h = 22) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="2" class="fl-w" style="stroke:var(--s1);stroke-width:3"/>`;
const rzV5 = (x, y, w = 22, h = 50) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="2" class="fl-w" style="stroke:var(--s1);stroke-width:3"/>`;
/* sursa pe un fir vertical: placa lungă (+) sus, placa scurtă (−) jos */
const batV5 = (x, y) => `<line class="st1" x1="${x - 24}" y1="${y}" x2="${x + 24}" y2="${y}"/><line class="st1" style="stroke-width:7" x1="${x - 12}" y1="${y + 16}" x2="${x + 12}" y2="${y + 16}"/>`;
/* sursa pe un fir orizontal: placa lungă (+) în stânga, placa scurtă (−) în dreapta */
const batH5 = (x, y) => `<line class="st1" x1="${x}" y1="${y - 24}" x2="${x}" y2="${y + 24}"/><line class="st1" style="stroke-width:7" x1="${x + 16}" y1="${y - 12}" x2="${x + 16}" y2="${y + 12}"/>`;
const ap5 = (x, y, l) => `<circle cx="${x}" cy="${y}" r="17" class="fl-w" style="stroke:var(--s1);stroke-width:3"/><text class="tx" x="${x}" y="${y + 6}" text-anchor="middle" style="font-weight:800">${l}</text>`;
const fir5 = (pts) => `<polyline class="st1" style="stroke-width:2.5" points="${pts}"/>`;
const el5 = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#2f6fd6"/><text class="tx" x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#fff;font-size:15px;font-weight:900">−</text>`;

/* 5.1 Curentul într-un conductor */
F.curentFir = () => {
  let e = ""; [[110, 118], [190, 152], [260, 118], [330, 152], [410, 152], [480, 118], [550, 152], [620, 118]].forEach(([x, y]) => (e += el5(x, y)));
  return `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Electronii liberi se mișcă împotriva câmpului, iar curentul are sensul câmpului">${def("cf")}
  <g data-k="cond"><rect x="60" y="95" width="600" height="80" rx="40" class="fl-w"/><text class="tx it" x="20" y="142">${si("φ", "1", "")}</text><text class="tx it" x="672" y="142">${si("φ", "2", "")}</text></g>
  <g data-k="el">${e}${fv("cf", "b", 178, 152, 146, 152)}${fv("cf", "b", 398, 152, 366, 152)}${fv("cf", "b", 608, 118, 576, 118)}</g>
  <g data-k="s"><ellipse cx="360" cy="135" rx="16" ry="40" class="st2 dash" style="stroke-width:2.5"/><text class="tx it" x="360" y="86" text-anchor="middle">S</text></g>
  <g data-k="e">${lc("cf", 200, 50, 520, 50)}<text class="tx it" x="536" y="57" style="fill:var(--c4)">E</text></g>
  <g data-k="i">${fv("cf", "r", 200, 220, 520, 220)}<text class="tx it" x="536" y="227" style="fill:var(--c5)">I</text></g></svg>`;
};

/* 5.1 Sursa și forțele secundare */
F.circuitSursa = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Circuitul închis cu sursă și consumator; în interiorul sursei forța secundară mută sarcina pozitivă spre borna pozitivă">${def("cs")}
  <g data-k="sursa">${fir5("50,70 50,140")}${batV5(50, 140)}${fir5("50,156 50,240")}<text class="tx" x="84" y="138">+</text><text class="tx" x="84" y="168">−</text><circle cx="50" cy="148" r="34" class="st2 dash"/></g>
  <g data-k="r">${fir5("50,70 150,70")}${rz5(150, 70, 100)}${fir5("250,70 350,70 350,240 50,240")}<text class="tx it" x="200" y="46" text-anchor="middle">R</text></g>
  <g data-k="iext">${fv("cs", "r", 76, 70, 132, 70)}${fv("cs", "r", 350, 130, 350, 190)}${fv("cs", "r", 260, 240, 180, 240)}<text class="tx it" x="98" y="56" text-anchor="middle" style="fill:var(--c5)">I</text></g>
  <line class="st2 dash ghost" x1="84" y1="148" x2="430" y2="155"/>
  <g data-k="in"><rect x="430" y="50" width="260" height="210" rx="14" class="st2 dash"/>
    <line x1="470" y1="80" x2="650" y2="80" style="stroke:#d9473a;stroke-width:8"/><line x1="470" y1="230" x2="650" y2="230" style="stroke:#2f6fd6;stroke-width:8"/>
    <text class="tx" x="452" y="88" text-anchor="middle">+</text><text class="tx" x="452" y="238" text-anchor="middle">−</text>
    <circle cx="560" cy="155" r="13" fill="#d9473a"/><text class="tx" x="560" y="162" text-anchor="middle" style="fill:#fff;font-weight:900">+</text>
    <text class="tx sm" x="560" y="285" text-anchor="middle">în interiorul sursei</text></g>
  <g data-k="fsec">${fv("cs", "r", 560, 140, 560, 96)}<text class="tx it" x="574" y="114">${si("F", "sec")}</text></g>
  <g data-k="fc">${fv("cs", "k", 560, 170, 560, 214)}<text class="tx it" x="574" y="206">${si("F", "C", "")}</text></g></svg>`;

/* 5.2 Rezistența conductorului: l, S, ρ */
F.rezFir = () => `<svg viewBox="0 0 720 250" class="ilus" role="img" aria-label="Un fir cu lungimea l, aria secțiunii S, din substanța cu rezistivitatea ρ">
  <g data-k="rho"><rect x="120" y="100" width="440" height="50" rx="25" class="fl-w"/><text class="tx it" x="340" y="133" text-anchor="middle">ρ</text></g>
  <g data-k="s"><ellipse cx="560" cy="125" rx="12" ry="25" class="fl-w" style="stroke-width:2.5"/><line class="st2" x1="574" y1="125" x2="606" y2="125"/><text class="tx it" x="614" y="132">S</text></g>
  <g data-k="l"><line class="st1" style="stroke-width:1.5" x1="120" y1="185" x2="560" y2="185"/><line class="st1" style="stroke-width:1.5" x1="120" y1="176" x2="120" y2="194"/><line class="st1" style="stroke-width:1.5" x1="560" y1="176" x2="560" y2="194"/><text class="tx it" x="340" y="214" text-anchor="middle">l</text></g>
  <text class="tx" x="340" y="60" text-anchor="middle">R = ρ · l / S</text></svg>`;

/* 5.2 Graficul I(U) pentru doi conductori */
F.graficIU = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Graficele intensității în funcție de tensiune pentru doi conductori: dreapta mai înclinată corespunde rezistenței mai mici">${def("gi")}
  <line class="st1" style="stroke-width:2" x1="80" y1="250" x2="650" y2="250" marker-end="url(#gik)"/><line class="st1" style="stroke-width:2" x1="80" y1="250" x2="80" y2="30" marker-end="url(#gik)"/>
  <text class="tx" x="640" y="276">U, V</text><text class="tx" x="94" y="38">I, A</text>
  <g data-k="r1"><line class="st5" x1="80" y1="250" x2="420" y2="60"/><text class="tx it" x="432" y="60">${si("R", "1")}</text></g>
  <g data-k="r2"><line class="st4" x1="80" y1="250" x2="620" y2="170"/><text class="tx it" x="630" y="168">${si("R", "2", "c4")}</text></g>
  <g data-k="pt"><line class="st2 dash" x1="300" y1="127" x2="300" y2="250"/><line class="st2 dash" x1="300" y1="127" x2="80" y2="127"/><circle cx="300" cy="127" r="6" class="fl-k"/><text class="tx it" x="300" y="276" text-anchor="middle">U</text><text class="tx it" x="62" y="134" text-anchor="end">I</text></g></svg>`;

/* 5.2 Gruparea rezistoarelor */
F.grupariR = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Rezistoare grupate în serie și în paralel">${def("gr")}
  <text class="tx sm" x="30" y="30">a)</text><text class="tx sm" x="390" y="30">b)</text>
  <g data-k="s">${fir5("30,110 70,110")}${rz5(70, 110)}${fir5("130,110 150,110")}${rz5(150, 110)}${fir5("210,110 230,110")}${rz5(230, 110)}${fir5("290,110 330,110")}
    <text class="tx it" x="100" y="90" text-anchor="middle">${si("R", "1", "")}</text><text class="tx it" x="180" y="90" text-anchor="middle">${si("R", "2", "")}</text><text class="tx it" x="260" y="90" text-anchor="middle">${si("R", "3", "")}</text>
    ${fv("gr", "r", 36, 140, 86, 140)}<text class="tx it" x="100" y="147" style="fill:var(--c5)">I</text>
    <text class="tx sm" x="190" y="200" text-anchor="middle">aceeași intensitate I</text><text class="tx sm" x="190" y="228" text-anchor="middle">U = U₁ + U₂ + U₃</text><text class="tx sm" x="190" y="256" text-anchor="middle">Rₛ = R₁ + R₂ + R₃</text></g>
  <g data-k="p">${fir5("390,120 420,120")}${fir5("420,70 420,170")}${fir5("660,70 660,170")}${fir5("660,120 690,120")}
    ${fir5("420,70 510,70")}${rz5(510, 70)}${fir5("570,70 660,70")}${fir5("420,120 510,120")}${rz5(510, 120)}${fir5("570,120 660,120")}${fir5("420,170 510,170")}${rz5(510, 170)}${fir5("570,170 660,170")}
    <circle cx="420" cy="120" r="5" class="fl-k"/><circle cx="660" cy="120" r="5" class="fl-k"/>
    <text class="tx it" x="584" y="54">${si("R", "1", "")}</text><text class="tx it" x="584" y="104">${si("R", "2", "")}</text><text class="tx it" x="584" y="154">${si("R", "3", "")}</text>
    <text class="tx sm" x="540" y="214" text-anchor="middle">aceeași tensiune U</text><text class="tx sm" x="540" y="242" text-anchor="middle">I = I₁ + I₂ + I₃</text><text class="tx sm" x="540" y="270" text-anchor="middle">1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃</text></g></svg>`;

/* 5.2 Circuitul întreg: sursa cu ℰ și r, rezistorul R, voltmetrul și ampermetrul */
F.circuitIntreg = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Circuitul întreg: sursa cu tensiunea electromotoare și rezistența interioară, rezistorul exterior, voltmetrul și ampermetrul">${def("ci")}
  <g data-k="sursa"><rect x="280" y="196" width="140" height="68" rx="10" class="st2 dash"/>${fir5("120,230 320,230")}${batH5(320, 230)}${fir5("336,230 360,230")}${rz5(360, 230, 40, 20)}${fir5("400,230 560,230")}
    <text class="tx it" x="328" y="288" text-anchor="middle">ℰ</text><text class="tx it" x="380" y="288" text-anchor="middle">r</text><text class="tx sm" x="306" y="214">+</text><text class="tx sm" x="344" y="214">−</text></g>
  <g data-k="r">${fir5("120,230 120,70 290,70")}${rz5(290, 70, 100)}${fir5("390,70 560,70 560,133")}${fir5("560,167 560,230")}<text class="tx it" x="340" y="46" text-anchor="middle">R</text></g>
  <g data-k="v">${fir5("250,70 250,130 323,130")}${fir5("357,130 430,130 430,70")}${ap5(340, 130, "V")}<circle cx="250" cy="70" r="4" class="fl-k"/><circle cx="430" cy="70" r="4" class="fl-k"/><text class="tx sm" x="452" y="135">U = IR</text></g>
  <g data-k="a">${ap5(560, 150, "A")}</g>
  <g data-k="i">${fv("ci", "r", 250, 230, 180, 230)}${fv("ci", "r", 120, 190, 120, 120)}${fv("ci", "r", 150, 70, 215, 70)}<text class="tx it" x="182" y="216" style="fill:var(--c5)">I</text></g>
  <text class="tx sm" x="470" y="262">u = Ir</text>
  <g data-k="f"><text class="tx" x="220" y="185" text-anchor="middle">I = ℰ / (R + r)</text></g></svg>`;

/* 5.2 și lucrarea 1: graficul U(I) pentru o sursă */
F.graficUIs = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Tensiunea la bornele sursei scade liniar cu intensitatea curentului: dreapta taie axa U în ℰ și axa I în intensitatea de scurtcircuit">${def("gu")}
  <line class="st1" style="stroke-width:2" x1="80" y1="250" x2="660" y2="250" marker-end="url(#guk)"/><line class="st1" style="stroke-width:2" x1="80" y1="250" x2="80" y2="30" marker-end="url(#guk)"/>
  <text class="tx" x="650" y="276">I, A</text><text class="tx" x="94" y="38">U, V</text>
  <g data-k="em"><line class="st5 dash" x1="80" y1="70" x2="160" y2="100"/><circle cx="80" cy="70" r="6" class="fl-k"/><text class="tx it" x="64" y="77" text-anchor="end">ℰ</text></g>
  <g data-k="lin"><line class="st5" x1="160" y1="100" x2="480" y2="220"/>
    <line class="st2 dash" x1="200" y1="115" x2="200" y2="250"/><line class="st2 dash" x1="200" y1="115" x2="80" y2="115"/><circle cx="200" cy="115" r="5" class="fl-k"/>
    <line class="st2 dash" x1="400" y1="190" x2="400" y2="250"/><line class="st2 dash" x1="400" y1="190" x2="80" y2="190"/><circle cx="400" cy="190" r="5" class="fl-k"/>
    <text class="tx it" x="64" y="122" text-anchor="end">${si("U", "1", "")}</text><text class="tx it" x="64" y="197" text-anchor="end">${si("U", "2", "")}</text>
    <text class="tx it" x="196" y="276" text-anchor="middle">${si("I", "1", "")}</text><text class="tx it" x="396" y="276" text-anchor="middle">${si("I", "2", "")}</text>
    <text class="tx sm" x="430" y="120">r = (U₁ − U₂) / (I₂ − I₁)</text></g>
  <g data-k="sc"><line class="st5 dash" x1="480" y1="220" x2="560" y2="250"/><circle cx="560" cy="250" r="6" class="fl-k"/><text class="tx it" x="560" y="284" text-anchor="middle">${si("I", "sc", "")}</text></g></svg>`;

/* 5.2 Puterea în circuitul exterior și randamentul în funcție de R */
F.graficP = () => {
  let p = "", e = "";
  for (let i = 0; i <= 96; i++) { const R = i / 10, x = 80 + R * 60, yP = 250 - 180 * 4 * R / ((R + 1) * (R + 1)), yE = 250 - 180 * R / (R + 1); p += `${i ? " L" : "M"}${x.toFixed(1)} ${yP.toFixed(1)}`; e += `${i ? " L" : "M"}${x.toFixed(1)} ${yE.toFixed(1)}`; }
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Puterea din circuitul exterior este maximă când rezistența exterioară este egală cu rezistența interioară; randamentul crește cu rezistența exterioară">${def("gp")}
  <line class="st1" style="stroke-width:2" x1="80" y1="250" x2="680" y2="250" marker-end="url(#gpk)"/><line class="st1" style="stroke-width:2" x1="80" y1="250" x2="80" y2="30" marker-end="url(#gpk)"/>
  <text class="tx it" x="684" y="276" text-anchor="end">R</text><text class="tx" x="94" y="38">P, η</text>
  <g data-k="p"><path class="st5" style="fill:none" d="${p}"/><text class="tx it" x="640" y="196" style="fill:var(--c5)">P</text></g>
  <g data-k="eta"><path class="st4" style="fill:none" d="${e}"/><text class="tx it" x="640" y="80" style="fill:var(--c4)">η</text></g>
  <g data-k="max"><line class="st2 dash" x1="140" y1="70" x2="140" y2="250"/><line class="st2 dash" x1="140" y1="70" x2="80" y2="70"/><circle cx="140" cy="70" r="6" class="fl-k"/><text class="tx it" x="140" y="276" text-anchor="middle">r</text><text class="tx it" x="64" y="77" text-anchor="end">${si("P", "max", "")}</text><text class="tx sm" x="160" y="62">η = 50 %</text></g></svg>`;
};

/* 5.3 Multimetrul digital și legarea lui în circuit */
F.multimetru11 = () => `<svg viewBox="0 0 640 420" class="ilus" role="img" aria-label="Multimetrul digital: ecranul, comutatorul și bornele; ampermetrul se leagă în serie, iar voltmetrul în paralel">${def("mm")}
  <rect x="60" y="10" width="240" height="400" rx="26" style="fill:#f59e0b"/><rect x="72" y="22" width="216" height="376" rx="20" style="fill:#1f2937"/>
  <g data-k="ecr"><rect x="90" y="34" width="180" height="70" rx="6" style="fill:#c7d9c0"/><text x="180" y="84" text-anchor="middle" style="font:700 38px 'Courier New',monospace;fill:#1f2937">4.52</text></g>
  <g data-k="com"><circle cx="180" cy="215" r="56" style="fill:#374151;stroke:#9ca3af;stroke-width:3"/><rect x="174" y="161" width="12" height="60" rx="4" style="fill:#e5e7eb" transform="rotate(45 180 215)"/>
    <text x="180" y="146" text-anchor="middle" style="font:600 13px Inter,sans-serif;fill:#e5e7eb">OFF</text><text x="248" y="168" style="font:700 14px Inter,sans-serif;fill:#e5e7eb">V⎓</text><text x="252" y="226" style="font:700 14px Inter,sans-serif;fill:#e5e7eb">V~</text>
    <text x="242" y="286" style="font:700 14px Inter,sans-serif;fill:#e5e7eb">A⎓</text><text x="98" y="286" style="font:700 16px Inter,sans-serif;fill:#facc15">Ω</text></g>
  <g data-k="borne"><circle cx="110" cy="366" r="12" style="fill:#4b5563;stroke:#e5e7eb;stroke-width:2"/><circle cx="170" cy="366" r="12" style="fill:#111827;stroke:#e5e7eb;stroke-width:2"/><circle cx="240" cy="366" r="12" style="fill:#b91c1c;stroke:#e5e7eb;stroke-width:2"/>
    <text x="110" y="342" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">10A</text><text x="170" y="342" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">COM</text><text x="240" y="342" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">VΩmA</text></g>
  <g data-k="v">${fir5("430,150 430,90 473,90")}${fir5("507,90 550,90 550,150")}${ap5(490, 90, "V")}<circle cx="430" cy="150" r="4" class="fl-k"/><circle cx="550" cy="150" r="4" class="fl-k"/><text class="tx sm" x="490" y="40" text-anchor="middle">voltmetrul: în paralel</text></g>
  <g data-k="a">${fir5("380,150 450,150")}${rz5(450, 150, 80)}${fir5("530,150 600,150 600,310 506,310")}${batH5(490, 310)}${fir5("490,310 380,310 380,247")}${fir5("380,213 380,150")}${ap5(380, 230, "A")}<text class="tx it" x="490" y="128" text-anchor="middle">R</text><text class="tx sm" x="490" y="372" text-anchor="middle">ampermetrul: în serie</text></g></svg>`;

/* 5.4 (e) Circuit ramificat: noduri, ramuri, ochiuri */
F.kirchhoff = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Circuit ramificat cu două surse: nodurile A și B, trei ramuri și două ochiuri parcurse în sensul acelor de ceasornic">${def("kf")}
  <g data-k="ram">${fir5("120,60 600,60")}${fir5("120,240 600,240")}${fir5("120,60 120,110")}${batV5(120, 110)}${fir5("120,126 120,160")}${rzV5(120, 160)}${fir5("120,210 120,240")}
    ${fir5("360,60 360,125")}${rzV5(360, 125)}${fir5("360,175 360,240")}
    ${fir5("600,60 600,110")}${batV5(600, 110)}${fir5("600,126 600,160")}${rzV5(600, 160)}${fir5("600,210 600,240")}
    <text class="tx it" x="90" y="122" text-anchor="end">${si("ℰ", "1", "")}</text><text class="tx it" x="90" y="192" text-anchor="end">${si("R", "1", "")}</text><text class="tx it" x="384" y="156">${si("R", "2", "")}</text>
    <text class="tx it" x="630" y="122">${si("ℰ", "2", "")}</text><text class="tx it" x="630" y="192">${si("R", "3", "")}</text></g>
  <g data-k="nod"><circle cx="360" cy="60" r="6" class="fl-k"/><circle cx="360" cy="240" r="6" class="fl-k"/><text class="tx" x="348" y="46" text-anchor="end">A</text><text class="tx" x="348" y="270" text-anchor="end">B</text></g>
  <g data-k="i">${fv("kf", "r", 170, 60, 230, 60)}${fv("kf", "r", 550, 60, 490, 60)}${fv("kf", "r", 360, 80, 360, 116)}
    <text class="tx it" x="200" y="46" text-anchor="middle">${si("I", "1")}</text><text class="tx it" x="520" y="46" text-anchor="middle">${si("I", "3")}</text><text class="tx it" x="320" y="104" text-anchor="middle">${si("I", "2")}</text></g>
  <g data-k="och"><path class="st4" style="fill:none;stroke-width:2" d="M200 150 A40 40 0 1 1 240 190" marker-end="url(#kfb)"/><text class="tx" x="240" y="156" text-anchor="middle" style="fill:var(--c4)">I</text>
    <path class="st4" style="fill:none;stroke-width:2" d="M440 150 A40 40 0 1 1 480 190" marker-end="url(#kfb)"/><text class="tx" x="480" y="156" text-anchor="middle" style="fill:var(--c4)">II</text></g></svg>`;

/* 5.4 (e) Gruparea surselor identice */
F.surseG = () => `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Surse identice grupate în serie și în paralel">
  <text class="tx sm" x="30" y="30">a)</text><text class="tx sm" x="400" y="30">b)</text>
  <g data-k="s">${fir5("40,90 90,90")}${batH5(90, 90)}${fir5("106,90 160,90")}${batH5(160, 90)}${fir5("176,90 230,90")}${batH5(230, 90)}${fir5("246,90 300,90 300,170 210,170")}${rz5(150, 170)}${fir5("150,170 40,170 40,90")}
    <text class="tx it" x="180" y="205" text-anchor="middle">R</text><text class="tx sm" x="170" y="240" text-anchor="middle">ℰₛ = nℰ;  rₛ = nr</text></g>
  <g data-k="p">${fir5("430,60 430,170")}${fir5("640,60 640,170")}
    ${fir5("430,60 520,60")}${batH5(520, 60)}${fir5("536,60 640,60")}${fir5("430,115 520,115")}${batH5(520, 115)}${fir5("536,115 640,115")}${fir5("430,170 520,170")}${batH5(520, 170)}${fir5("536,170 640,170")}
    ${fir5("430,170 430,215 500,215")}${rz5(500, 215)}${fir5("560,215 640,215 640,170")}<text class="tx it" x="580" y="244">R</text><text class="tx sm" x="535" y="264" text-anchor="middle">ℰₚ = ℰ;  rₚ = r/m</text></g></svg>`;

/* 5.5 (e) Șuntul ampermetrului și rezistența adițională a voltmetrului */
F.suntAd = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Șuntul se leagă în paralel cu ampermetrul, iar rezistența adițională în serie cu voltmetrul">${def("sa")}
  <text class="tx sm" x="20" y="30">a)</text><text class="tx sm" x="400" y="30">b)</text>
  <g data-k="a">${fir5("30,140 90,140")}${fir5("90,90 90,190")}${fir5("270,90 270,190")}${fir5("270,140 330,140")}${fir5("90,90 163,90")}${fir5("197,90 270,90")}${ap5(180, 90, "A")}
    <circle cx="90" cy="140" r="5" class="fl-k"/><circle cx="270" cy="140" r="5" class="fl-k"/>${fv("sa", "r", 34, 158, 72, 158)}<text class="tx it" x="44" y="186" style="fill:var(--c5)">I</text>
    <text class="tx it" x="230" y="70" text-anchor="middle">${si("I", "A")}</text></g>
  <g data-k="s">${fir5("90,190 150,190")}${rz5(150, 190)}${fir5("210,190 270,190")}<text class="tx it" x="180" y="232" text-anchor="middle">${si("R", "ș", "")}</text><text class="tx it" x="230" y="176" text-anchor="middle">${si("I", "ș")}</text></g>
  <g data-k="ad">${fir5("420,140 460,140")}${rz5(460, 140, 80)}${fir5("540,140 593,140")}<text class="tx it" x="500" y="116" text-anchor="middle">${si("R", "ad", "")}</text><circle cx="420" cy="140" r="5" class="fl-k"/><circle cx="690" cy="140" r="5" class="fl-k"/></g>
  <g data-k="v">${ap5(610, 140, "V")}${fir5("627,140 690,140")}<line class="st1" style="stroke-width:1.5" x1="420" y1="190" x2="690" y2="190"/><line class="st1" style="stroke-width:1.5" x1="420" y1="181" x2="420" y2="199"/><line class="st1" style="stroke-width:1.5" x1="690" y1="181" x2="690" y2="199"/><text class="tx it" x="555" y="218" text-anchor="middle">U</text></g></svg>`;

})();
