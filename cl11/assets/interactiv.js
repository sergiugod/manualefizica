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
  Rsh:  { s: sb("R", { ru: "ш", en: "sh" }[document.documentElement.lang] || "ș"), n: "rezistența șuntului", un: "ohm", u: "Ω", d: "rezistorul legat în paralel cu ampermetrul ca să-i mărească domeniul de măsurare: Rș = RA/(n − 1)" },
  Rad:  { s: sb("R", "ad"), n: "rezistența adițională", un: "ohm", u: "Ω", d: "rezistorul legat în serie cu voltmetrul ca să-i mărească domeniul de măsurare: Rad = RV(n − 1)" },
  Im:   { s: sb("I", "m"), n: "limita superioară a ampermetrului", un: "amper", u: "A", d: "intensitatea maximă pe care o poate măsura ampermetrul fără șunt" },
  Um:   { s: sb("U", "m"), n: "limita superioară a voltmetrului", un: "volt", u: "V", d: "tensiunea maximă pe care o poate măsura voltmetrul fără rezistență adițională" },
  Xm:   { s: sb("X", "max"), n: "calibrul scalei", un: "unitatea mărimii măsurate", u: "–", d: "valoarea maximă pe care o poate măsura aparatul pe domeniul ales" },
  DX:   { s: "Δ" + it("X"), n: "eroarea absolută a aparatului", un: "unitatea mărimii măsurate", u: "–", d: "ΔX = |X − X₀|; pentru un aparat cu clasa de precizie ε: ΔX = εXmax" },
  epsK: { s: it("ε"), n: "clasa de precizie (eroarea relativă redusă)", un: "mărime adimensională", u: "%", d: "raportul dintre eroarea absolută și calibrul scalei, exprimat în procente; se scrie pe scala aparatului" },
  sens: { s: it("S"), n: "sensibilitatea aparatului", un: "diviziuni pe unitatea mărimii", u: "div/A, div/V", d: "S = Δα/ΔX: cu câte diviziuni deviază acul când mărimea măsurată crește cu o unitate" },
  cdiv: { s: it("C"), n: "valoarea unei diviziuni", un: "unitatea mărimii pe diviziune", u: "A/div, V/div", d: "C = 1/S: ce valoare a mărimii revine unei diviziuni a scalei" },
  nf:   { s: it("n"), n: "de câte ori crește domeniul de măsurare", un: "mărime adimensională", u: "–", d: "raportul dintre valoarea maximă nouă și cea veche măsurată de aparat" },
  /* Capitolul VI: curentul electric în diferite medii */
  rho0: { s: sb("ρ", "0"), n: "rezistivitatea la 0 °C", un: "ohm-metru", u: "Ω·m", d: "rezistivitatea substanței la temperatura de 0 °C" },
  R0t:  { s: sb("R", "0"), n: "rezistența conductorului la 0 °C", un: "ohm", u: "Ω", d: "rezistența aceluiași conductor la temperatura de 0 °C" },
  alT:  { s: it("α"), n: "coeficientul de temperatură al rezistivității", un: "kelvin la puterea minus unu", u: "K⁻¹", d: "arată cu ce parte din ρ₀ crește rezistivitatea la încălzirea cu 1 K; pentru majoritatea metalelor α ≈ 0,004 K⁻¹" },
  tc:   { s: it("t"), n: "temperatura", un: "grad Celsius", u: "°C", d: "temperatura conductorului măsurată în grade Celsius; o variație de 1 °C este egală cu o variație de 1 K" },
  Tk:   { s: it("T"), n: "temperatura absolută", un: "kelvin", u: "K", d: "temperatura pe scara Kelvin: T = t + 273" },
  Tcr:  { s: sb("T", "C"), n: "temperatura critică", un: "kelvin", u: "K", d: "temperatura sub care rezistența substanței devine nulă (starea supraconductoare)" },
  mdep: { s: it("m"), n: "masa substanței depuse la electrod", un: "kilogram", u: "kg", d: "masa substanței care se depune pe electrod (sau se degajă la el) în timpul electrolizei" },
  kel:  { s: it("k"), n: "echivalentul electrochimic", un: "kilogram pe coulomb", u: "kg/C", d: "masa substanței depuse la electrod când prin electrolit trece sarcina de 1 C: k = m/q" },
  Mm:   { s: it("M"), n: "masa molară", un: "kilogram pe mol", u: "kg/mol", d: "masa unui mol de substanță; de exemplu, pentru cupru M = 0,064 kg/mol" },
  val:  { s: it("n"), n: "valența ionului", un: "mărime adimensională", u: "–", d: "câte sarcini elementare are ionul: Cu²⁺ are n = 2, Ag⁺ are n = 1" },
  Fy:   { s: it("F"), n: "constanta lui Faraday", un: "coulomb pe mol", u: "C/mol", d: "F = NAe = 96 500 C/mol; sarcina unui mol de sarcini elementare" },
  NA:   { s: sb("N", "A"), n: "numărul lui Avogadro", un: "mol la puterea minus unu", u: "mol⁻¹", d: "numărul de particule dintr-un mol: NA = 6,02·10²³ mol⁻¹" },
  nc:   { s: it("n"), n: "concentrația electronilor liberi", un: "metru la puterea minus trei", u: "m⁻³", d: "numărul de electroni liberi dintr-un metru cub de metal; pentru cupru n ≈ 8,4·10²⁸ m⁻³" },
  vdr:  { s: it("υ"), n: "viteza medie a mișcării ordonate", un: "metru pe secundă", u: "m/s", d: "viteza medie cu care electronii liberi se deplasează în sensul opus câmpului; este de ordinul zecimilor de milimetru pe secundă" },
  tau:  { s: it("τ"), n: "intervalul mediu dintre două ciocniri", un: "secundă", u: "s", d: "timpul mediu în care electronul se mișcă liber între două ciocniri cu ionii rețelei" },
  me:   { s: sb("m", "e"), n: "masa electronului", un: "kilogram", u: "kg", d: "me = 9,1·10⁻³¹ kg" },
  W0:   { s: sb("W", "0"), n: "energia de ionizare", un: "joule", u: "J", d: "energia minimă necesară pentru a scoate un electron dintr-o moleculă neutră" },
  lmb:  { s: it("λ"), n: "drumul liber mediu", un: "metru", u: "m", d: "distanța medie parcursă de particulă între două ciocniri succesive" },
  Isat: { s: sb("I", "S"), n: "intensitatea curentului de saturație", un: "amper", u: "A", d: "intensitatea maximă a curentului, atinsă când toți purtătorii formați într-o secundă ajung la electrozi" },
  Lex:  { s: sb("L", "ex"), n: "lucrul de extracție", un: "joule", u: "J", d: "lucrul minim necesar pentru a scoate un electron din metal; se exprimă adesea în electronvolți (1 eV = 1,6·10⁻¹⁹ J)" },
  /* Capitolul I: noțiuni termodinamice de bază, teoria cinetico-moleculară a gazului ideal */
  pg:   { s: it("p"), n: "presiunea gazului", un: "pascal", u: "Pa", d: "forța medie cu care moleculele gazului apasă pe unitatea de arie a peretelui vasului: 1 Pa = 1 N/m²" },
  Vg:   { s: it("V"), n: "volumul gazului", un: "metru cub", u: "m³", d: "volumul vasului ocupat de gaz; 1 L = 10⁻³ m³" },
  tg:   { s: it("t"), n: "temperatura (scara Celsius)", un: "grad Celsius", u: "°C", d: "temperatura măsurată pe scara Celsius: t = T − 273; o variație de 1 °C este egală cu o variație de 1 K" },
  m0:   { s: sb("m", "0"), n: "masa unei molecule", un: "kilogram", u: "kg", d: "masa unei singure molecule (a unui atom): m₀ = M/NA" },
  Mr:   { s: sb("M", "r"), n: "masa moleculară (atomică) relativă", un: "mărime adimensională", u: "–", d: "de câte ori masa moleculei este mai mare decât a 12-a parte din masa atomului de carbon ¹²C" },
  niu:  { s: it("ν"), n: "cantitatea de substanță", un: "mol", u: "mol", d: "numărul de moli din corp: ν = m/M = N/NA" },
  Nm:   { s: it("N"), n: "numărul de molecule", un: "mărime adimensională", u: "–", d: "câte molecule (atomi) conține corpul: N = νNA" },
  nm:   { s: it("n"), n: "concentrația moleculelor", un: "metru la puterea minus trei", u: "m⁻³", d: "numărul de molecule dintr-un metru cub: n = N/V" },
  kB:   { s: it("k"), n: "constanta lui Boltzmann", un: "joule pe kelvin", u: "J/K", d: "k = 1,38·10⁻²³ J/K; leagă energia cinetică medie a moleculei de temperatura absolută" },
  Rg:   { s: it("R"), n: "constanta universală a gazelor", un: "joule pe mol-kelvin", u: "J/(mol·K)", d: "R = kNA ≈ 8,31 J/(mol·K); aceeași pentru toate gazele" },
  vT:   { s: sb("υ", "T"), n: "viteza termică (pătratică medie) a moleculelor", un: "metru pe secundă", u: "m/s", d: "rădăcina pătrată din media pătratelor vitezelor moleculelor: υT = √(3RT/M)" },
  etr:  { s: `<i>ε̄</i><sub>tr</sub>`, n: "energia cinetică medie a mișcării de translație a unei molecule", un: "joule", u: "J", d: "ε̄tr = m₀υT²/2 = 3kT/2; depinde numai de temperatura absolută" },
  Etr:  { s: sb("E", "tr"), n: "energia cinetică a mișcării de translație a tuturor moleculelor", un: "joule", u: "J", d: "Etr = Nε̄tr = 3pV/2" },
  VM:   { s: sb("V", "M"), n: "volumul molar", un: "metru cub pe mol", u: "m³/mol", d: "volumul ocupat de un mol de gaz; în condiții normale VM = 22,4·10⁻³ m³/mol pentru orice gaz" },
  alV:  { s: it("α"), n: "coeficientul de dilatare izobară", un: "kelvin la puterea minus unu", u: "K⁻¹", d: "variația relativă a volumului gazului la încălzirea izobară cu un grad: α = 1/273,15 K⁻¹ pentru toate gazele" },
  betp: { s: it("β"), n: "coeficientul termic al presiunii", un: "kelvin la puterea minus unu", u: "K⁻¹", d: "variația relativă a presiunii gazului la încălzirea izocoră cu un grad: β = α = 1/273,15 K⁻¹" },
  uam:  { s: it("u"), n: "unitatea atomică de masă", un: "kilogram", u: "kg", d: "a 12-a parte din masa atomului de carbon ¹²C: 1 u = 1,66·10⁻²⁷ kg" },
  rhoG: { s: it("ρ"), n: "densitatea gazului", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a gazului: ρ = m/V = pM/(RT)" },
  TF:   { s: sb("t", "F"), n: "temperatura pe scara Fahrenheit", un: "grad Fahrenheit", u: "°F", d: "tF = 9t/5 + 32; apa îngheață la 32 °F și fierbe la 212 °F" },
  p0g:  { s: sb("p", "0"), n: "presiunea la 0 °C (presiunea atmosferică normală)", un: "pascal", u: "Pa", d: "presiunea gazului la 0 °C în legea lui Charles; presiunea atmosferică normală p₀ = 1,013·10⁵ Pa ≈ 10⁵ Pa" },
  V0g:  { s: sb("V", "0"), n: "volumul gazului la 0 °C", un: "metru cub", u: "m³", d: "volumul aceleiași mase de gaz la 0 °C și la aceeași presiune" },
  r0m:  { s: sb("r", "0"), n: "distanța de echilibru dintre molecule", un: "metru", u: "m", d: "distanța la care forțele de atracție și de respingere dintre două molecule se echilibrează; este de ordinul 10⁻¹⁰ m" },
  Fm:   { s: it("F"), n: "forța intermoleculară", un: "newton", u: "N", d: "rezultanta forțelor de atracție și de respingere dintre două molecule" },
  Epm:  { s: sb("E", "p"), n: "energia potențială de interacțiune a moleculelor", un: "joule", u: "J", d: "este minimă la distanța de echilibru r₀ și tinde la zero la distanțe mari" },
  /* Capitolul II: bazele termodinamicii */
  Ui:   { s: it("U"), n: "energia internă", un: "joule", u: "J", d: "suma energiilor cinetice ale moleculelor și a energiilor lor potențiale de interacțiune; pentru gazul ideal monoatomic U = 3νRT/2" },
  Lgz:  { s: it("L"), n: "lucrul efectuat de gaz", un: "joule", u: "J", d: "la presiune constantă L = pΔV; este pozitiv la destindere și negativ la comprimare" },
  Lpr:  { s: "<i>L</i>′", n: "lucrul forțelor exterioare", un: "joule", u: "J", d: "lucrul efectuat asupra gazului de corpurile exterioare: L′ = −L" },
  Qc:   { s: it("Q"), n: "cantitatea de căldură", un: "joule", u: "J", d: "energia transmisă prin schimb de căldură, fără efectuarea de lucru; este pozitivă când corpul primește căldură" },
  cs:   { s: it("c"), n: "căldura specifică", un: "joule pe kilogram-kelvin", u: "J/(kg·K)", d: "căldura necesară pentru a încălzi 1 kg de substanță cu 1 K; pentru apă c ≈ 4200 J/(kg·K)" },
  CM:   { s: sb("C", "M"), n: "căldura molară", un: "joule pe mol-kelvin", u: "J/(mol·K)", d: "căldura necesară pentru a încălzi 1 mol de substanță cu 1 K: C_M = cM" },
  CMV:  { s: sb("C", "MV"), n: "căldura molară la volum constant", un: "joule pe mol-kelvin", u: "J/(mol·K)", d: "pentru gazul ideal monoatomic C_MV = 3R/2 ≈ 12,5 J/(mol·K)" },
  CMp:  { s: sb("C", "Mp"), n: "căldura molară la presiune constantă", un: "joule pe mol-kelvin", u: "J/(mol·K)", d: "C_Mp = C_MV + R (relația lui Mayer); pentru gazul monoatomic C_Mp = 5R/2" },
  Cc:   { s: it("C"), n: "capacitatea calorică", un: "joule pe kelvin", u: "J/K", d: "căldura necesară pentru a încălzi corpul cu 1 K: C = mc" },
  lamT: { s: sb("λ", "t"), n: "căldura latentă specifică de topire", un: "joule pe kilogram", u: "J/kg", d: "căldura necesară pentru a topi 1 kg de substanță la temperatura de topire; pentru gheață λt ≈ 334 kJ/kg" },
  lamV: { s: sb("λ", "v"), n: "căldura latentă specifică de vaporizare", un: "joule pe kilogram", u: "J/kg", d: "căldura necesară pentru a vaporiza 1 kg de lichid la temperatura de fierbere; pentru apă λv ≈ 2,26 MJ/kg" },
  th:   { s: it("θ"), n: "temperatura amestecului", un: "grad Celsius", u: "°C", d: "temperatura comună a corpurilor din calorimetru după stabilirea echilibrului termic" },
  etm:  { s: it("η"), n: "randamentul motorului termic", un: "mărime adimensională", u: "–", d: "raportul dintre lucrul efectuat într-un ciclu și căldura primită de la încălzitor: η = L/Q₁ < 1" },
  Q1t:  { s: sb("Q", "1"), n: "căldura primită de la încălzitor", un: "joule", u: "J", d: "căldura pe care corpul de lucru o primește într-un ciclu de la încălzitor" },
  Q2t:  { s: sb("Q", "2"), n: "căldura cedată răcitorului", un: "joule", u: "J", d: "valoarea absolută a căldurii pe care corpul de lucru o cedează răcitorului într-un ciclu" },
  T1t:  { s: sb("T", "1"), n: "temperatura încălzitorului", un: "kelvin", u: "K", d: "temperatura absolută a sursei calde" },
  T2t:  { s: sb("T", "2"), n: "temperatura răcitorului", un: "kelvin", u: "K", d: "temperatura absolută a sursei reci; de obicei temperatura mediului" },
  qcb:  { s: it("q"), n: "puterea calorică a combustibilului", un: "joule pe kilogram", u: "J/kg", d: "căldura degajată la arderea completă a 1 kg de combustibil; benzina: 46 MJ/kg" },
  gad:  { s: it("γ"), n: "indicele adiabatic", un: "mărime adimensională", u: "–", d: "γ = C_Mp/C_MV; pentru gazul monoatomic γ = 5/3, pentru cel biatomic γ ≈ 1,4" },
  epf:  { s: it("ε"), n: "coeficientul frigorific", un: "mărime adimensională", u: "–", d: "raportul dintre căldura preluată de la corpul rece și lucrul forțelor exterioare: ε = Q₂/L′" },
  /* Capitolul III: lichide și solide, transformări de fază */
  sgs:  { s: it("σ"), n: "coeficientul tensiunii superficiale", un: "newton pe metru", u: "N/m", d: "forța superficială care acționează pe o unitate de lungime a conturului: σ = Fs/l; pentru apă la 20 °C σ ≈ 0,073 N/m" },
  Fs3:  { s: sb("F", "s"), n: "forța de tensiune superficială", un: "newton", u: "N", d: "forța orientată de-a lungul suprafeței libere, perpendicular pe conturul ei: Fs = σl" },
  lcn:  { s: it("l"), n: "lungimea conturului suprafeței libere", un: "metru", u: "m", d: "lungimea liniei care mărginește suprafața liberă a lichidului" },
  Ls3:  { s: sb("L", "s"), n: "lucrul forțelor de tensiune superficială", un: "joule", u: "J", d: "Ls = −σΔS: este pozitiv când suprafața liberă se micșorează" },
  Eps3: { s: sb("E", "ps"), n: "energia potențială a stratului superficial", un: "joule", u: "J", d: "surplusul de energie potențială al moleculelor din stratul superficial: ΔEps = σΔS" },
  Ss:   { s: it("S"), n: "aria suprafeței libere", un: "metru pătrat", u: "m²", d: "aria suprafeței de separație dintre lichid și alt mediu" },
  hc:   { s: it("h"), n: "înălțimea ascensiunii capilare", un: "metru", u: "m", d: "înălțimea la care urcă (coboară) lichidul într-un tub capilar: h = 2σ/(ρgr)" },
  rc:   { s: it("r"), n: "raza tubului capilar", un: "metru", u: "m", d: "raza interioară a tubului; tuburile cu diametrul de cel mult 1 mm se numesc capilare" },
  rhl:  { s: it("ρ"), n: "densitatea", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a substanței: ρ = m/V" },
  smc:  { s: it("σ"), n: "tensiunea mecanică", un: "pascal", u: "Pa", d: "forța deformatoare care acționează pe unitatea de arie a secțiunii transversale: σ = F/S" },
  epl:  { s: it("ε"), n: "alungirea relativă", un: "mărime adimensională", u: "–", d: "raportul dintre alungirea absolută și lungimea inițială: ε = Δl/l₀" },
  Ey:   { s: it("E"), n: "modulul lui Young", un: "pascal", u: "Pa", d: "tensiunea mecanică ce ar produce o alungire relativă egală cu 1; pentru oțel E ≈ 2·10¹¹ Pa" },
  dl:   { s: "Δ<i>l</i>", n: "alungirea absolută", un: "metru", u: "m", d: "diferența dintre lungimea corpului deformat și lungimea lui inițială: Δl = l − l₀" },
  l0:   { s: sb("l", "0"), n: "lungimea inițială", un: "metru", u: "m", d: "lungimea corpului nedeformat sau lungimea lui la 0 °C" },
  Fd:   { s: it("F"), n: "forța deformatoare", un: "newton", u: "N", d: "forța exterioară care produce deformarea corpului" },
  Sec:  { s: it("S"), n: "aria secțiunii transversale", un: "metru pătrat", u: "m²", d: "aria secțiunii corpului perpendiculare pe direcția forței deformatoare" },
  sgr:  { s: sb("σ", "r"), n: "rezistența de rupere", un: "pascal", u: "Pa", d: "tensiunea mecanică la care corpul deformat se rupe" },
  alL:  { s: it("α"), n: "coeficientul dilatării termice liniare", un: "kelvin la puterea minus unu", u: "K⁻¹", d: "arată cu ce parte din lungimea la 0 °C se alungește corpul la încălzirea cu 1 K; pentru oțel α ≈ 1,2·10⁻⁵ K⁻¹" },
  beV:  { s: it("β"), n: "coeficientul dilatării termice în volum", un: "kelvin la puterea minus unu", u: "K⁻¹", d: "arată cu ce parte din volumul la 0 °C variază volumul la încălzirea cu 1 K; pentru solide β = 3α" },
  V0d:  { s: sb("V", "0"), n: "volumul la 0 °C", un: "metru cub", u: "m³", d: "volumul corpului la temperatura de 0 °C" },
  rha:  { s: sb("ρ", "a"), n: "umiditatea absolută", un: "kilogram pe metru cub", u: "kg/m³", d: "densitatea vaporilor de apă din aer" },
  rhs:  { s: sb("ρ", "s"), n: "densitatea vaporilor saturanți", un: "kilogram pe metru cub", u: "kg/m³", d: "densitatea maximă a vaporilor la temperatura dată; pentru apă la 20 °C ρs ≈ 17,3 g/m³" },
  phiu: { s: it("φ"), n: "umiditatea relativă", un: "procent", u: "%", d: "φ = ρa/ρs · 100% = pa/ps · 100%" },
  pv:   { s: sb("p", "a"), n: "presiunea vaporilor de apă din aer", un: "pascal", u: "Pa", d: "presiunea parțială a vaporilor de apă din atmosferă" },
  psat: { s: sb("p", "s"), n: "presiunea vaporilor saturanți", un: "pascal", u: "Pa", d: "presiunea vaporilor aflați în echilibru dinamic cu lichidul; depinde numai de natura lichidului și de temperatură" },
  trs:  { s: sb("t", "r"), n: "punctul de rouă", un: "grad Celsius", u: "°C", d: "temperatura la care, prin răcirea aerului la presiune constantă, vaporii de apă devin saturanți" },
  lamS: { s: sb("λ", "s"), n: "căldura latentă specifică de sublimare", un: "joule pe kilogram", u: "J/kg", d: "căldura necesară pentru a trece 1 kg de substanță din stare solidă direct în stare gazoasă: λs = λt + λv" },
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
  tip.innerHTML = `<div class="qs">${m.s}</div><div><b>${m.n}</b><span>Unitatea în SI: ${m.un}${m.u !== "–" ? ` (${m.u})` : ""}</span><em>${m.d.replace(/([A-Za-z])_([A-Za-z]+)/g, "$1<sub>$2</sub>")}</em></div>`;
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
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${esc(k)}">${b.semn ? b.semn[k] : Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota.replace(/([A-Za-z])_([A-Za-z]+)/g, "$1<sub>$2</sub>")}</div>` : ""}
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
  if (b.foto) return `<figure class="fig foto" data-fig="${b.id}"><div class="fig-in"><div class="fcad"><img src="${b.foto}" alt="${esc(b.alt || "")}" width="1344" height="${b.h || 756}" loading="lazy">${svg}${pts}</div><div class="hbox" role="status" hidden></div></div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}</figcaption></figure>`;
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}${b.pts ? '<div class="hbox" role="status" hidden></div>' : ""}</div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}${b.pts && (b.indemn || !/numer|цифр|номер|number/i.test(b.cap)) ? ` <span class="fig-ind">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</span>` : ""}</figcaption>${pasi}</figure>`;
};
/* Figură cu puncte (fotografie sau desen): explicația apare într-o casetă lângă punct, pe orice ecran, la trecerea cu mouse-ul, la atingere sau cu tasta Tab.
   Un clic păstrează caseta deschisă; se închide cu încă un clic, cu un clic în afara punctelor sau cu Esc. */
IX.leagaFoto = (el, b) => {
  const cadru = el.querySelector(".fig-in"), cas = el.querySelector(".hbox"), hs = [...el.querySelectorAll(".hsp")];
  let fixat = -1, ceas = 0;
  const arata = (j) => {
    clearTimeout(ceas);
    const p = b.pts[j];
    cas.innerHTML = `<b>${p.t}</b>${p.d}`; cas.hidden = false;
    hs.forEach((x, i) => x.classList.toggle("on", i === j));
    el.querySelectorAll("[data-k]").forEach((g) => g.classList.toggle("hl", (p.k || []).includes(g.dataset.k)));
    const W = cadru.clientWidth, H = cadru.clientHeight, w = cas.offsetWidth, h = cas.offsetHeight, px = p.x / 100 * W, py = p.y / 100 * H, m = 8, r = 24, ing = W < 560 || H < h + 60;     // ing: figura este mică, deci caseta poate depăși marginea de jos sau de sus
    /* locul casetei: dintre pozițiile din jurul punctului se alege cea care acoperă cel mai puțin din desen */
    const C = cadru.getBoundingClientRect(), ob = [...cadru.querySelectorAll(".hsp, .et, .scr, .hl .sg, .hl .inel")].map((n) => { const q = n.getBoundingClientRect(); return [q.left - C.left, q.top - C.top, q.right - C.left, q.bottom - C.top, n.closest(".hl") ? 3 : 1]; });
    let bun = null;
    if (ing) {
      const sus = py > H / 2 && py - r - h > -40;
      cas.style.left = Math.max(4, Math.min(W - w - 4, px - w / 2)) + "px"; cas.style.top = (sus ? py - r + 4 - h : py + r - 4) + "px"; return;
    }
    for (const [x0, y0] of [[px + r, py - h / 2], [px - r - w, py - h / 2], [px - w / 2, py + r], [px - w / 2, py - r - h], [px + r, py + r], [px - r - w, py + r], [px + r, py - r - h], [px - r - w, py - r - h], [m, m], [W - w - m, m], [m, H - h - m], [W - w - m, H - h - m]]) {
      const x = Math.max(m, Math.min(W - w - m, x0)), y = Math.max(m, Math.min(H - h - m, y0));
      let c = 0.14 * Math.hypot(x + w / 2 - px, y + h / 2 - py);
      for (const [a, s, d, j2, g] of ob) { const lx = Math.min(x + w, d) - Math.max(x, a), ly = Math.min(y + h, j2) - Math.max(y, s); if (lx > 0 && ly > 0) c += g * (20 + 100 * lx * ly / Math.max(1, (d - a) * (j2 - s))); }
      if (x < px + 15 && x + w > px - 15 && y < py + 15 && y + h > py - 15) c += 1e4;      // nu acoperă punctul însuși
      if (!bun || c < bun[2]) bun = [x, y, c];
    }
    if (bun[2] >= 1e4) { bun[0] = Math.max(m, Math.min(W - w - m, px - w / 2)); bun[1] = py > H / 2 ? py - r - h : py + r; }   // nu încape fără să acopere numărul: depășește puțin figura
    cas.style.left = bun[0] + "px"; cas.style.top = bun[1] + "px";
  };
  const ascunde = () => { clearTimeout(ceas); fixat = -1; cas.hidden = true; hs.forEach((x) => x.classList.remove("on")); el.querySelectorAll("[data-k]").forEach((g) => g.classList.remove("hl")); };
  const pleaca = () => { clearTimeout(ceas); ceas = setTimeout(() => fixat >= 0 ? arata(fixat) : ascunde(), 180); };
  hs.forEach((h, j) => {
    h.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") arata(j); });
    h.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pleaca(); });
    h.addEventListener("focus", () => { if (h.matches(":focus-visible")) arata(j); });
    h.addEventListener("blur", () => { if (fixat < 0) pleaca(); });
    h.onclick = (e) => { e.stopPropagation(); if (fixat === j) ascunde(); else { fixat = j; arata(j); } };
  });
  cas.addEventListener("pointerenter", () => clearTimeout(ceas));
  cas.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pleaca(); });
  cadru.addEventListener("click", (e) => { if (!cas.contains(e.target)) ascunde(); });
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") ascunde(); });
};
IX.leagaFig = (el, b) => {
  if (b.pts) IX.leagaFoto(el, b);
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
  const grupuri = ["b", ".fb-h, h4, figcaption", "p, li, .fb-n"];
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

/* ---------- Fotografii cu desen exact deasupra (viewBox 1344 × 756): sg = săgeată sau linie, et = etichetă, LB = text în limba paginii ---------- */
const LB = (ro, ru, en) => ({ ru, en }[document.documentElement.lang] || ro);
const peste = (id, h, H = 756) => `<svg viewBox="0 0 1344 ${H}" class="peste" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${h}</svg>`;
const sg = (id, d, c = "", cap = "e") => `<path class="umb" d="${d}"/><path class="sg ${c}" d="${d}" ${cap === "2" ? `marker-start="url(#${id})"` : ""} ${cap ? `marker-end="url(#${id})"` : ""}/>`;
const et = (x, y, t, a = "middle") => `<text class="et" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const etI = (x, y, t, a = "middle") => et(x, y, `<tspan style="font:italic 700 38px 'Times New Roman',serif">${t}</tspan>`, a);   // simbolul unei mărimi, cu litere înclinate
/* zonă pe care caseta cu explicația se ferește s-o acopere */
const feri = (x, y, w, h) => `<rect class="scr" x="${x}" y="${y}" width="${w}" height="${h}" style="fill:none"/>`;
const jos8 = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`;
const IMG = (n, x, y, w, h, extra = "") => `<image href="img/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${extra}/>`;
const arcE = (cx, cy, rx, ry, a0, a1) => { const L = [], n = 120; for (let i = 0; i <= n; i++) { const u = (a0 + (a1 - a0) * i / n) * Math.PI / 180; L.push([cx + rx * Math.cos(u), cy + ry * Math.sin(u)]); } return L; };
const drum = (L) => "M" + L.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ");
const linF = (L, c, w = 5) => `<path d="${drum(L)}" fill="none" stroke="rgba(5,14,40,.55)" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${drum(L)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const varfE = (L, f, c = "#5ad1ef") => { const i = Math.max(2, Math.min(L.length - 3, Math.round(L.length * f))), [a, b] = L[i - 2], [x, y] = L[i + 2], u = Math.atan2(y - b, x - a) * 180 / Math.PI; return `<path d="M15 0 L -10 -10 L -4 0 L -10 10 Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${u.toFixed(1)})"/>`; };
const varfF = (L, f, c, k = 1.5) => varfE(L, f, c).replace(' transform="', ' stroke="rgba(5,14,40,.6)" stroke-width="2.5" transform="').replace(/\) rotate\(([^)]*)\)/, `) rotate($1) scale(${k})`);
const sgL = (x1, y1, x2, y2, c = "#fff", w = 5) => { const d = Math.hypot(x2 - x1, y2 - y1), p = (q) => [x2 - (x2 - x1) * q / d, y2 - (y2 - y1) * q / d]; return linF([[x1, y1], p(14)], c, w) + varfF([20, 15, 10, 5, 0].map(p), .5, c, 1.8); };
const sferaG = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const particula = (x, y, r, g, s) => `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#${g})" stroke="rgba(5,14,40,.55)" stroke-width="2"/>${s ? `<text x="${x.toFixed(1)}" y="${(y + r * .52).toFixed(1)}" text-anchor="middle" fill="#fff" style="font:900 ${r * 1.5}px Inter,system-ui,sans-serif">${s}</text>` : ""}</g>`;
const DEF36 = `<defs>${sferaG("g36p", "#ffc4bb", "#d8322f", "#6d0c12")}${sferaG("g36n", "#b9d6ff", "#2f6fd0", "#0c2a63")}${sferaG("g36e", "#eafffb", "#19b8a6", "#07554d")}</defs>`;
const P36 = (x, y, r) => particula(x, y, r, "g36p", "+"), N36 = (x, y, r) => particula(x, y, r, "g36n", ""), E36 = (x, y, r = 17) => particula(x, y, r, "g36e", "−");

/* 2.1 Legea atracției universale */
/* ===== Tema 4.1 ===== */
const Q41 = (x, y, r, s) => particula(x, y, r, s > 0 ? "g36p" : "g36n", s > 0 ? "+" : "−");       // sarcină: roșie „+”, albastră „−”
const eq = (l, i) => l + jos8(i);
F["foto-sarcini"] = () => { const per = (y, s) => sgL(180, y, 70, y, "#ffd166", 7) + sgL(470, y, 580, y, "#ffd166", 7) + Q41(205, y, 40, s) + Q41(445, y, 40, s);
  return peste("fsc", `${DEF36}<path d="M672 120 V 690" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".4"/>
  ${et(325, 84, LB("același semn: se resping", "один знак: отталкиваются", "same sign: they repel"))}${et(1010, 84, LB("semne opuse: se atrag", "разные знаки: притягиваются", "opposite signs: they attract"))}
  <g data-k="resp">${per(270, 1)}${per(540, -1)}${etI(110, 236, "F")}${etI(540, 236, "F")}${etI(110, 506, "F")}${etI(540, 506, "F")}</g>
  <g data-k="atr">${sgL(850, 340, 960, 340, "#ffd166", 7)}${sgL(1170, 340, 1060, 340, "#ffd166", 7)}${Q41(820, 340, 44, 1)}${Q41(1200, 340, 44, -1)}${etI(916, 306, "F")}${etI(1104, 306, "F")}
  <path d="M820 440 V 492 M1200 440 V 492 M820 466 H 1200" stroke="#fff" stroke-width="3.5"/>${etI(1010, 520, "r")}</g>`); };
F["foto-suprapunere"] = () => { const A = [260, 590], B = [1084, 590], O = [672, 250], P1 = [819, 129], P2 = [819, 371], R = [966, 250], l = (p, q) => `<path d="M${p} L${q}" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".5"/>`;
  return peste("fsu", `${DEF36}${l(A, O)}${l(O, B)}<g data-k="rez">${l(P1, R)}${l(P2, R)}${sgL(...O, ...R, "#7ee787", 9)}${etI(1002, 262, "F")}</g>
  <g data-k="f1">${sgL(...O, ...P1, "#ff9b8f", 8)}${etI(800, 100, eq("F", "1"))}</g><g data-k="f2">${sgL(...O, ...P2, "#8fd3ff", 8)}${etI(800, 424, eq("F", "2"))}</g>
  <g data-k="q0">${Q41(...O, 34, 1)}${etI(606, 240, eq("q", "0"))}</g><g data-k="q1">${Q41(...A, 44, 1)}${etI(170, 604, eq("q", "1"))}</g><g data-k="q2">${Q41(...B, 44, -1)}${etI(1176, 604, eq("q", "2"))}</g>`); };
F["foto-fulger"] = () => peste("ffg", `<g data-k="can"><path class="inel" d="M440 140 L 484 140 L 452 300 L 500 400 L 480 590 L 430 590 L 440 420 L 400 300 Z" style="stroke:#ffd166"/></g>`);
F["foto-ebonita"] = () => peste("feb", `<g data-k="bas"><path class="inel" d="M100 180 Q 50 200 64 260 Q 78 300 110 300 L 1030 580 Q 1096 560 1094 480 Q 1086 420 1040 406 Z" style="stroke:#7ee0f5"/></g><g data-k="har"><path class="inel" d="M786 360 L 880 330 L 1086 400 L 1050 460 L 990 600 L 840 560 Z" style="stroke:#ffd166"/></g>`);
F["foto-electroscop"] = () => peste("fel", `<g data-k="bila"><circle class="inel" cx="674" cy="105" r="54" style="stroke:#fff"/></g><g data-k="foi"><path class="inel" d="M672 384 L 600 510 L 746 514 Z" style="stroke:#7ee0f5"/></g><g data-k="izo"><rect class="inel" x="632" y="200" width="82" height="46" rx="8" style="stroke:#7ee787"/></g>`);
F["foto-balanta"] = () => peste("fba", `<g data-k="fir"><path class="inel" d="M654 118 H 690 V 552 H 654 Z" style="stroke:#d2500f"/></g><g data-k="mob"><path class="inel" d="M588 560 L 732 532 L 744 556 L 620 598 L 590 598 Z" style="stroke:#1d5fd0"/></g><g data-k="fix"><circle class="inel" cx="753" cy="547" r="20" style="stroke:#c2185b"/></g><g data-k="cap"><rect class="inel" x="620" y="26" width="112" height="96" rx="10" style="stroke:#7a3cc4"/></g>`);
F["foto-scanteie"] = () => peste("fsn", `<g data-k="sc"><path class="inel" d="M580 340 L 650 280 L 710 290 L 790 380 L 700 530 L 630 490 Z" style="stroke:#ffd166"/></g>`);


/* 2.5 Spectrele liniilor de câmp electric (pe pași) */

/* 2.6 Câmpul magnetic al conductorului rectiliniu și regula burghiului */

/* ===== Desenele capitolului IV „Electrostatica” (clasa a XI-a) ===== */
/* placă încărcată: roșie (+) sau albastră (−); orizontală (w > h) sau verticală */
const placa = (x, y, w, h, s) => {
  const n = Math.max(w, h) > 200 ? 7 : 5, vert = h > w;
  let semne = ""; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; semne += `<text class="tx" x="${vert ? x + (s > 0 ? -12 : w + 12) : x + w * t}" y="${vert ? y + h * t + 6 : (s > 0 ? y - 8 : y + h + 20)}" text-anchor="middle" style="fill:${s > 0 ? "#d9473a" : "#2f6fd6"};font-weight:900">${s > 0 ? "+" : "−"}</text>`; }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${s > 0 ? "#d9473a" : "#2f6fd6"}"/>${semne}`;
};

/* 4.1 Principiul suprapunerii forțelor */

/* 4.2 Intensitatea câmpului: orientarea vectorului E */
/* ===== Tema 4.2 ===== */
/* liniile câmpului creat de sarcinile Z = [[x, y, semn], …], calculate pas cu pas; se opresc la marginea cadrului B = [x1, y1, x2, y2] */
const linC = (Z, n, B, r0) => { const O = [], am = Z.some((z) => z[2] > 0) && Z.some((z) => z[2] < 0);
  Z.forEach(([zx, zy, d]) => { for (let i = 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n; let x = zx + r0 * Math.cos(a), y = zy + r0 * Math.sin(a); const L = [[x, y]]; let gata = 0;
    for (let k = 0; k < 900; k++) { let ex = 0, ey = 0; Z.forEach(([qx, qy, s]) => { const u = x - qx, v = y - qy, m = Math.hypot(u, v) ** 3; ex += s * u / m; ey += s * v / m; }); const m = Math.hypot(ex, ey) || 1; x += d * 3 * ex / m; y += d * 3 * ey / m;
      if (x < B[0] || x > B[2] || y < B[1] || y > B[3]) break; L.push([x, y]); if (Z.some((z) => z[2] * d < 0 && Math.hypot(x - z[0], y - z[1]) < r0)) { gata = 1; break; } }
    if (L.length > 8 && !(am && d < 0 && gata)) O.push(d > 0 ? L : L.reverse()); } }); return O; };
const desC = (LL, f = .5, c = "#7ee0f5") => LL.map((L) => linF(L, c, 3.5) + varfF(L, f, c, 1.35)).join("");
const etE = (x, y) => etI(x, y, "E");
F["foto-intensitate"] = () => { const pc = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#0b1326" stroke-width="3"/>`, pt = (a, b, y) => `<path d="M${a} ${y} H ${b}" stroke="#fff" stroke-width="3.5" stroke-dasharray="12 10" opacity=".75"/>`;
  return peste("fin", `${DEF36}<path d="M672 110 V 660" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".35"/>
  ${et(330, 90, LB("câmpul sarcinii pozitive", "поле положительного заряда", "field of a positive charge"))}${et(1014, 90, LB("câmpul sarcinii negative", "поле отрицательного заряда", "field of a negative charge"))}
  <g data-k="poz">${Q41(110, 370, 50, 1)}${etI(110, 480, "+Q")}</g><g data-k="a">${pt(164, 370, 370)}${etI(262, 420, "r")}${etI(366, 340, "A")}</g><g data-k="ea">${sgL(370, 370, 580, 370, "#7ee787", 9)}${etE(520, 340)}${pc(370, 370)}</g>
  <g data-k="neg">${Q41(1234, 370, 50, -1)}${etI(1234, 480, "−Q")}</g><g data-k="b">${pt(960, 1180, 370)}${etI(1080, 420, "r")}${etI(790, 340, "B")}${sgL(800, 370, 990, 370, "#7ee787", 9)}${etE(920, 340)}${pc(800, 370)}</g>`); };
F["foto-campE"] = () => { const b = [[330, 180], [1014, 180]];
  return peste("fce", `${DEF36}<path d="M672 20 V 736 M20 378 H 1324" stroke="#fff" stroke-width="2.5" opacity=".25"/>
  <g data-k="p">${desC(linC([[330, 175, 1]], 14, [150, 20, 510, 330], 34), .6)}${Q41(330, 175, 30, 1)}${et(20, 362, LB("sarcină pozitivă", "положительный заряд", "positive charge"), "start")}</g>
  <g data-k="n">${desC(linC([[1014, 175, -1]], 14, [834, 20, 1194, 330], 34), .45)}${Q41(1014, 175, 30, -1)}${et(692, 362, LB("sarcină negativă", "отрицательный заряд", "negative charge"), "start")}</g>
  <g data-k="d">${desC(linC([[210, 545, 1], [450, 545, -1]], 16, [30, 400, 640, 690], 32), .5)}${Q41(210, 545, 28, 1)}${Q41(450, 545, 28, -1)}${et(20, 734, LB("semne opuse", "разные знаки", "opposite signs"), "start")}</g>
  <g data-k="pl"><rect x="780" y="424" width="470" height="24" rx="5" fill="#d8322f" stroke="#ffc4bb" stroke-width="2"/><rect x="780" y="650" width="470" height="24" rx="5" fill="#2f6fd0" stroke="#b9d6ff" stroke-width="2"/>${Array.from({ length: 9 }, (_, i) => { const x = 811 + i * 51; return `<text x="${x}" y="445" text-anchor="middle" fill="#fff" style="font:900 28px Inter,sans-serif">+</text><text x="${x}" y="671" text-anchor="middle" fill="#fff" style="font:900 28px Inter,sans-serif">−</text>${linF([[x, 456], [x, 643]], "#7ee0f5", 3.5)}${varfF([[x, 530], [x, 540], [x, 550], [x, 560], [x, 570]], .5, "#7ee0f5", 1.35)}`; }).join("")}${etE(1280, 560)}${et(692, 734, LB("câmp omogen", "однородное поле", "uniform field"), "start")}</g>`); };
F["foto-generator"] = () => peste("fgn", `<g data-k="sf"><circle class="inel" cx="467" cy="206" r="134" style="stroke:#7ee0f5"/></g><g data-k="cur"><path class="inel" d="M440 336 H 494 V 632 H 440 Z" style="stroke:#7ee787"/></g><g data-k="bi"><circle class="inel" cx="882" cy="294" r="66" style="stroke:#ffd166"/></g>`);
F["foto-seminte"] = () => peste("fse", `<g data-k="sem">${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12 + .06; return `<path class="inel" d="M${672 + 80 * Math.cos(a)} ${378 + 80 * Math.sin(a)} L${672 + 300 * Math.cos(a)} ${378 + 300 * Math.sin(a)}" style="stroke:#d2500f;stroke-width:4"/>`; }).join("")}</g><g data-k="el"><circle class="inel" cx="672" cy="377" r="42" style="stroke:#1d5fd0"/></g>`);
F["foto-semintePl"] = () => peste("fsp", `<g data-k="mij"><rect class="inel" x="420" y="266" width="500" height="224" style="stroke:#d2500f"/></g><g data-k="mar"><path class="inel" d="M300 262 Q 180 380 300 494 M1046 262 Q 1170 380 1046 494" style="stroke:#7a3cc4"/></g><g data-k="el"><path class="inel" d="M294 226 H 1048 V 266 H 294 Z M294 492 H 1048 V 530 H 294 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-panglici"] = () => peste("fpg", `<g data-k="sf"><circle class="inel" cx="674" cy="300" r="88" style="stroke:#7ee0f5"/></g><g data-k="su"><rect class="inel" x="646" y="384" width="52" height="270" style="stroke:#7ee787"/></g>`);
F["foto-placi"] = () => { const sm = (x, s) => [150, 230, 310, 390, 470].map((y) => particula(x, y, 15, s > 0 ? "g36p" : "g36n", s > 0 ? "+" : "−")).join("");
  return peste("fpl", `${DEF36}<g data-k="om">${[140, 215, 290, 365, 440].map((y) => sgL(572, y, 772, y, "#7ee0f5", 6)).join("")}${etE(672, 120)}</g><g data-k="st"><path class="inel" d="M498 62 L 556 98 V 500 L 510 582 Z" style="stroke:#ff9b8f"/>${sm(530, 1)}</g><g data-k="dr"><path class="inel" d="M842 60 L 786 98 V 500 L 830 582 Z" style="stroke:#8fd3ff"/>${sm(812, -1)}</g>`); };
F["foto-filtru"] = () => peste("ffi", `<g data-k="fara"><path class="inel" d="M560 262 H 604 L 608 750 H 552 Z" style="stroke:#d2500f"/></g><g data-k="cu"><path class="inel" d="M776 306 H 812 L 826 718 H 780 Z" style="stroke:#1d8a4a"/></g>`);


/* 4.3 Lucrul câmpului omogen la deplasarea sarcinii de probă */
/* ===== Tema 4.3 ===== */
F["foto-lucru"] = () => { const X1 = 390, X2 = 960, Y1 = 500, Y2 = 230, pl = (x, s) => `<rect x="${x}" y="70" width="34" height="560" rx="7" fill="${s > 0 ? "#d8322f" : "#2f6fd0"}" stroke="${s > 0 ? "#ffc4bb" : "#b9d6ff"}" stroke-width="2.5"/>${[110, 190, 270, 350, 430, 510, 590].map((y) => `<text x="${x + 17}" y="${y + 11}" text-anchor="middle" fill="#fff" style="font:900 34px Inter,sans-serif">${s > 0 ? "+" : "−"}</text>`).join("")}`;
  return peste("flc", `${DEF36}<g data-k="placi">${pl(90, 1)}${pl(1220, -1)}</g><g data-k="e">${[120, 210, 300, 390, 480, 570].map((y) => sgL(136, y, 250, y, "#7ee0f5", 6)).join("")}${etI(292, 132, "E")}</g>
  <g data-k="ech">${[X1, X2].map((x) => `<path d="M${x} 70 V 630" stroke="#ffd166" stroke-width="4" stroke-dasharray="14 10"/>`).join("")}${etI(X1, 54, "φ" + jos8("1"))}${etI(X2, 54, "φ" + jos8("2"))}</g>
  <g data-k="drum">${linF([[X1, Y1], [X2, Y2]], "#7ee787", 7)}${varfF([.5, .52, .535, .55, .57].map((t) => [X1 + (X2 - X1) * t, Y1 + (Y2 - Y1) * t]), .5, "#7ee787", 2)}${linF([[X1, Y1], [X2, Y1], [X2, Y2]], "#ff9b8f", 7)}${varfF([[640, Y1], [655, Y1], [670, Y1], [685, Y1], [700, Y1]], .5, "#ff9b8f", 2)}${varfF([[X2, 400], [X2, 385], [X2, 370], [X2, 355], [X2, 340]], .5, "#ff9b8f", 2)}</g>
  <g data-k="q">${sgL(X1, Y1, X1 + 150, Y1, "#fff", 9)}${etI(X1 + 110, Y1 + 56, "F")}${Q41(X1, Y1, 30, 1)}${et(X1 - 48, Y1 + 12, "1")}<circle cx="${X2}" cy="${Y2}" r="13" fill="#fff" stroke="#0b1326" stroke-width="3"/>${et(X2 + 38, Y2 + 10, "2")}</g>
  <g data-k="d"><path d="M${X1} 646 V 698 M${X2} 646 V 698 M${X1} 672 H ${X2}" stroke="#fff" stroke-width="4"/>${etI(675, 724, "d")}</g>`); };
F["foto-munte"] = () => peste("fmu", `<g data-k="dr">${linF([[560, 725], [592, 660], [612, 572], [642, 500], [626, 455], [662, 385], [640, 330], [664, 260], [664, 175], [704, 125], [676, 66]], "#ffd166", 6)}</g><g data-k="oc">${linF([[600, 660], [720, 634], [842, 590], [862, 545], [950, 494], [1010, 468], [1074, 430], [1000, 408], [810, 388], [900, 344], [1015, 306], [860, 268], [690, 246], [820, 210], [955, 176]], "#7ee0f5", 6)}</g><g data-k="h"><path d="M240 60 V 722 M216 60 H 264 M216 722 H 264" stroke="rgba(5,14,40,.6)" stroke-width="10"/><path d="M240 60 V 722 M216 60 H 264 M216 722 H 264" stroke="#fff" stroke-width="5"/>${etI(200, 400, "h")}</g>`);
F["foto-baterii"] = () => peste("fbt", `${et(228, 740, "1,5 V")}${et(436, 740, "9 V")}${et(900, 740, "12 V")}`.replace("1,5", LB("1,5", "1,5", "1.5")).replace(/ V</g, LB(" V", " В", " V") + "<") + "");
F["foto-voltmetru"] = () => peste("fvm", `<text transform="matrix(.95 .29 -.62 .62 616 204)" text-anchor="middle" fill="#16241a" style="font:800 58px 'JetBrains Mono',ui-monospace,monospace">${LB("1,53 V", "1,53 В", "1.53 V")}</text><g data-k="ro"><path class="inel" d="M636 500 L 740 400 L 1020 284 L 1032 312 L 760 480 L 660 560 Z" style="stroke:#d8322f"/></g><g data-k="ne"><path class="inel" d="M880 630 L 940 560 L 1180 350 L 1212 374 L 1030 580 L 912 660 Z" style="stroke:#111"/></g>`);
F["foto-pasari"] = () => peste("fpa", `<g data-k="pic"><ellipse class="inel" cx="430" cy="516" rx="46" ry="48" style="stroke:#d2500f"/><ellipse class="inel" cx="542" cy="520" rx="46" ry="48" style="stroke:#d2500f"/></g>`);
F["foto-linie"] = () => peste("fli", `<g data-k="izo"><path class="inel" d="M350 160 H 378 V 212 H 350 Z M488 160 H 516 V 212 H 488 Z M350 254 H 378 V 300 H 350 Z M488 254 H 516 V 300 H 488 Z M350 344 H 378 V 390 H 350 Z M488 344 H 516 V 390 H 488 Z" style="stroke:#fff"/></g>`);
F["foto-accelerator"] = () => peste("fac", `<g data-k="cav"><path class="inel" d="M712 376 L 1190 350 Q 1262 390 1250 540 L 1160 582 L 716 480 Z" style="stroke:#fff"/></g>`);


/* 4.4* Conductorul în câmp electrostatic exterior */
/* ===== Tema 4.4 ===== */
F["foto-conductor"] = () => { const CX = 672, CY = 378, R = 150; let l = "";
  for (const o of [-335, -225, -150, -75, 0, 75, 150, 225, 335]) {                // linii calculate: câmpul exterior + câmpul sarcinilor induse
    let x = 0, y = CY + o; const L = [[x, y]];
    for (let k = 0; k < 400; k++) { const a = (x - CX) / R, b = (y - CY) / R, r2 = a * a + b * b, r5 = r2 ** 2.5, ex = 1 + (3 * a * a - r2) / r5, ey = 3 * a * b / r5, m = Math.hypot(ex, ey) || 1;
      x += 3 * ex / m; y += 3 * ey / m; if (Math.hypot(x - CX, y - CY) < R + 1 || x > CX) break; L.push([x, y]); }
    const M = L.map(([a, b]) => [2 * CX - a, b]).reverse(), T = Math.abs(o) > 260;
    l += T ? linF(L.concat(M), "#7ee0f5", 5) : linF(L, "#7ee0f5", 5) + linF(M, "#7ee0f5", 5);
    const v = (A, f) => { const i = Math.round((A.length - 6) * f); return varfF(A.slice(i, i + 5), .5, "#7ee0f5", 2); };
    l += v(L, .35) + v(M, .72) + (T ? "" : v(L, .97) + v(M, .12)); }
  let s = ""; for (let i = -3; i <= 3; i++) { const h = i * .29, c = Math.sqrt(1 - h * h); s += Q41(CX - (R - 20) * c, CY + (R - 20) * h, 16, -1) + Q41(CX + (R - 20) * c, CY + (R - 20) * h, 16, 1); }
  return peste("fco", `${DEF36}<g data-k="linii">${l}${etI(60, 88, "E" + jos8("0"))}</g><g data-k="corp">${IMG("s-sfera-metal", CX - R, CY - R, 2 * R, 2 * R)}${etI(CX, CY + 14, "E = 0")}</g><g data-k="ind">${s}</g>`); };
F["foto-auto"] = () => peste("fau", `<g data-k="car"><path class="inel" d="M545 500 L 556 448 L 600 418 L 690 412 L 772 424 L 812 462 L 868 486 L 878 545 L 860 572 L 700 582 L 552 552 Z" style="stroke:#7ee0f5"/></g>`);
F["foto-paratrasnet"] = () => peste("fpt", `<g data-k="cond"><path class="inel" style="stroke:#ffd166" d="M497 112 L 690 306 Q 716 326 700 352 L 672 392 L 672 640 L 685 716"/></g>`);
F["foto-cusca"] = () => peste("fcs", `<g data-k="cus"><path class="inel" d="M490 160 L 642 52 L 1038 122 L 1044 640 L 640 698 L 488 604 Z" style="stroke:#7ee0f5"/></g>`);
F["foto-varf"] = () => peste("fvf", `<g data-k="vf"><circle class="inel" cx="484" cy="204" r="40" style="stroke:#d9b3ff"/></g><g data-k="bila"><circle class="inel" cx="859" cy="250" r="90" style="stroke:#fff"/></g>`);
F["foto-telefon"] = () => peste("fte", "");
F["foto-cablu"] = () => peste("fcb", `<g data-k="ecr"><path class="inel" d="M472 284 H 750 V 492 H 472 Z" style="stroke:#ffd166"/></g>`);

/* 4.5* Polarizarea dielectricilor */
/* ===== Tema 4.5 ===== */
/* dipol: capătul albastru „−” și capătul roșu „+”, rotit cu unghiul a */
const dip45 = (x, y, a, d = 20, r = 15) => { const c = Math.cos(a) * d, s = Math.sin(a) * d; return `<path d="M${(x - c).toFixed(1)} ${(y - s).toFixed(1)} L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}" stroke="#dfe7f5" stroke-width="9"/>${Q41(x - c, y - s, r, -1)}${Q41(x + c, y + s, r, 1)}`; };
F["foto-dielectric"] = () => {
  const fara = LB("fără câmp", "без поля", "no field"), cu = LB("în câmp", "в поле", "in a field"), E = (x, y) => sgL(x, y, x + 120, y, "#7ee0f5", 7) + etI(x + 148, y + 12, "E");
  const nor = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#5b9bff" opacity=".38"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="none" stroke="#a9ccff" stroke-width="4"/>`;
  let ha = "", or = "", lg = "";
  [[490, 170, 2.1], [610, 150, .6], [740, 190, 4], [520, 290, 5.2], [650, 280, 1.4], [760, 320, 3.1], [480, 420, .2], [610, 410, 2.6], [735, 450, 5.6], [530, 540, 3.7], [665, 550, 1]].forEach(([x, y, a]) => { ha += dip45(x, y, a); });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) or += dip45(1002 + i * 76, 170 + j * 94, (i - j) * .07, 17, 13);
  for (let j = 0; j < 5; j++) lg += `<circle cx="946" cy="${170 + j * 94}" r="17" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>` + Q41(946, 170 + j * 94, 13, -1) + `<circle cx="1208" cy="${170 + j * 94}" r="17" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>` + Q41(1208, 170 + j * 94, 13, 1);
  const pl = (x, s) => `<rect x="${x}" y="90" width="26" height="530" rx="6" fill="${s > 0 ? "#d8322f" : "#2f6fd0"}" stroke="${s > 0 ? "#ffc4bb" : "#b9d6ff"}" stroke-width="2.5"/>${[130, 230, 330, 430, 530].map((y) => `<text x="${x + 13}" y="${y + 36}" text-anchor="middle" fill="#fff" style="font:900 30px Inter,sans-serif">${s > 0 ? "+" : "−"}</text>`).join("")}`;
  return peste("fdi", `${DEF36}<g data-k="nepol">${nor(200, 190, 88, 88)}${Q41(200, 190, 22, 1)}${et(200, 326, fara)}${nor(180, 470, 106, 80)}${Q41(214, 470, 22, 1)}${et(200, 600, cu)}${E(110, 668)}</g>
  <path d="M405 70 V 690 M835 70 V 690" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="haos">${ha}${et(620, 668, fara)}</g>
  ${pl(866, 1)}${pl(1262, -1)}${IMG("s-placa-sticla", 918, 90, 318, 530)}<g data-k="ord">${or}${et(960, 680, cu)}${E(1070, 668)}</g><g data-k="leg">${lg}</g>`); };
F["foto-izolatori"] = () => peste("fiz", `<g data-k="cor"><path class="inel" d="M560 235 H 780 L 856 310 L 866 700 L 830 740 H 512 L 480 700 L 486 310 Z" style="stroke:#7ee0f5"/></g><g data-k="met"><path class="inel" d="M556 160 Q 672 118 786 160 V 236 Q 672 180 556 242 Z" style="stroke:#ffd166"/></g>`);
F["foto-hartie"] = () => peste("fha", `<g data-k="lip"><path class="inel" d="M260 262 L 1100 250 L 1100 420 L 640 424 L 262 392 Z" style="stroke:#d2500f"/></g>`);
F["foto-materiale"] = () => { const e = (x, t) => etI(x, 588, `ε<tspan dy="9" style="font-size:.66em">r</tspan><tspan dy="-9"> = ${t}</tspan>`); return peste("fmt", `${e(176, LB("2,7", "2,7", "2.7"))}${e(424, LB("4,4–6,8", "4,4–6,8", "4.4–6.8"))}${e(680, "5")}${e(918, LB("2,2", "2,2", "2.2"))}${e(1172, "6–10")}`); };
F["foto-sare"] = () => peste("fsa", "");
F["foto-microfon"] = () => peste("fmc", `<g data-k="or"><ellipse class="inel" cx="331" cy="412" rx="80" ry="112" transform="rotate(-14 331 412)" style="stroke:#7ee0f5"/></g>`);

/* 4.6 Condensatorul plan */
/* ===== Tema 4.6 ===== */
const semn46 = (x, y, s, f = 34) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" stroke="rgba(5,14,40,.7)" stroke-width="5" paint-order="stroke" style="font:900 ${f}px Inter,sans-serif">${s > 0 ? "+" : "−"}</text>`;
F["foto-condPlan"] = () => peste("fcp", `<g data-k="arm"><path d="M572 51 Q 600 130 600 295 Q 600 460 572 538 Q 550 440 550 295 Q 550 140 572 51 Z" fill="#d8322f" opacity=".42"/><path d="M725 51 Q 753 130 752 295 Q 752 460 725 538 Q 698 440 697 295 Q 697 140 725 51 Z" fill="#2f6fd0" opacity=".45"/>${[130, 210, 290, 370, 450].map((y) => semn46(575, y + 12, 1) + semn46(725, y + 12, -1)).join("")}${etI(505, 120, "+q")}${etI(800, 120, "−q")}${etI(505, 215, "S")}</g>
  <g data-k="diel"><rect x="602" y="86" width="94" height="418" fill="#7ee0f5" opacity=".13"/></g>
  <g data-k="e">${[130, 190, 400, 460].map((y) => sgL(606, y, 692, y, "#7ee0f5", 6)).join("")}${etI(649, 360, "E")}</g>
  <g data-k="d"><path d="M601 545 V 592 M697 545 V 592 M601 570 H 697" stroke="rgba(5,14,40,.6)" stroke-width="9"/><path d="M601 545 V 592 M697 545 V 592 M601 570 H 697" stroke="#fff" stroke-width="4"/>${etI(649, 556, "d")}</g>
  <g data-k="simb"><rect x="1010" y="40" width="290" height="190" rx="18" fill="rgba(5,14,40,.82)" stroke="rgba(255,255,255,.35)" stroke-width="2"/><path d="M1050 122 H 1140 M1170 122 H 1260" stroke="#fff" stroke-width="6"/><path d="M1140 76 V 168 M1170 76 V 168" stroke="#fff" stroke-width="9"/>${etI(1155, 214, "C")}</g>`);
F["foto-grupare"] = () => { const W = (d) => `<path d="${d}" fill="none" stroke="#e8f0ff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  const or = (x, y, n) => `<rect x="${x - 58}" y="${y - 24}" width="116" height="13" rx="4" fill="#d8322f" stroke="#ffc4bb" stroke-width="2"/><rect x="${x - 58}" y="${y + 11}" width="116" height="13" rx="4" fill="#2f6fd0" stroke="#b9d6ff" stroke-width="2"/>${[-36, 36].map((k) => semn46(x + k, y - 32, 1, 30) + semn46(x + k, y + 50, -1, 30)).join("")}${etI(x + 88, y + 12, "C" + jos8(n))}`;
  const ve = (x, y, n) => `<rect x="${x - 24}" y="${y - 58}" width="13" height="116" rx="4" fill="#d8322f" stroke="#ffc4bb" stroke-width="2"/><rect x="${x + 11}" y="${y - 58}" width="13" height="116" rx="4" fill="#2f6fd0" stroke="#b9d6ff" stroke-width="2"/>${[-34, 40].map((k) => semn46(x - 40, y + k, 1, 30) + semn46(x + 40, y + k, -1, 30)).join("")}${etI(x, y - 78, "C" + jos8(n))}`;
  const cap = (x, y, s) => `<circle cx="${x}" cy="${y}" r="17" fill="${s > 0 ? "#d8322f" : "#2f6fd0"}" stroke="#fff" stroke-width="3"/>${semn46(x, y + 11, s, 30)}`;
  const sub = (n) => jos8(n) + `<tspan dy="-8">&#8203;</tspan>`, inv = (n) => `1/C${sub(n)}`;
  return peste("fgr", `<g data-k="par">${et(330, 70, LB("în paralel", "параллельно", "in parallel"))}${W("M60 170 H 560 M60 520 H 560")}${[170, 340, 510].map((x) => W(`M${x} 170 V 320 M${x} 369 V 520`)).join("")}${[170, 340, 510].map((x, i) => or(x, 345, String(i + 1))).join("")}${cap(60, 170, 1)}${cap(60, 520, -1)}${etI(330, 610, `C${sub("p")} = C${sub("1")} + C${sub("2")} + C${sub("3")}`)}${et(330, 672, LB("aceeași tensiune U", "одинаковое напряжение U", "the same voltage U"))}</g>
  <path d="M672 50 V 700" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="ser">${et(1010, 70, LB("în serie", "последовательно", "in series"))}${W("M720 345 H 806 M854 345 H 986 M1034 345 H 1166 M1214 345 H 1300")}${[830, 1010, 1190].map((x, i) => ve(x, 345, String(i + 1))).join("")}${cap(720, 345, 1)}${cap(1300, 345, -1)}${etI(1010, 610, `${inv("s")} = ${inv("1")} + ${inv("2")} + ${inv("3")}`)}${et(1010, 672, LB("aceeași sarcină q", "одинаковый заряд q", "the same charge q"))}</g>`); };
F["foto-placa"] = () => peste("fpl", `<g data-k="el"><path class="inel" d="M322 330 Q 330 294 394 294 Q 462 296 466 332 L 474 548 Q 440 580 394 574 Q 344 572 330 546 Z" style="stroke:#7ee0f5"/></g><g data-k="cer"><ellipse class="inel" cx="702" cy="470" rx="52" ry="60" style="stroke:#ffd166"/></g><g data-k="smd"><path class="inel" d="M636 724 L 900 570 L 996 588 L 1000 622 L 716 756 L 640 756 Z" style="stroke:#fff"/></g>`);
F["foto-tipuri"] = () => peste("ftp", "");
F["foto-hartieC"] = () => peste("fhc", `<g data-k="f1"><path class="inel" d="M80 338 L 380 330 L 620 230 L 890 320 L 890 340 L 700 318 L 480 420 L 190 452 L 110 430 Z" style="stroke:#d8322f"/></g><g data-k="f2"><path class="inel" d="M166 520 L 460 480 L 740 384 L 1010 440 L 1030 470 L 830 480 L 600 580 L 310 632 L 210 610 Z" style="stroke:#2f6fd0"/></g>`);
F["foto-variabil"] = () => peste("fva", `<g data-k="mob"><path class="inel" d="M694 176 L 820 152 Q 888 260 888 388 L 816 412 Q 700 330 694 176 Z" style="stroke:#d2500f"/></g>`);
F["foto-defib"] = () => peste("fdf", `<g data-k="cor"><path class="inel" d="M474 262 L 870 222 L 900 540 L 560 610 L 500 590 Z" style="stroke:#d2500f"/></g>`);
F["foto-tasta"] = () => peste("fts", `<g data-k="mec"><circle class="inel" cx="682" cy="402" r="60" style="stroke:#ffd166"/></g>`);

/* 4.6 c* Gruparea condensatoarelor */

/* 4.7 Energia condensatorului: aria de sub graficul U(q) */
/* 4.6: două condensatoare reale legate în paralel și în serie */
F["foto-legare"] = () => { const R = "#ff6b5e", B = "#6fb0ff", W = 122, H = 198, y = 170, yb = y + H - 6;
  const c = (x) => `<path d="M${x + 34} ${yb - 10} V ${yb + 44} M${x + 90} ${yb - 10} V ${yb + 44}" stroke="#d5dbe6" stroke-width="6"/>${IMG("s-cond", x, y, W, H)}${semn46(x + 34, yb + 30, -1, 0)}${et(x + W / 2, y - 20, LB("100 μF", "100 мкФ", "100 μF"))}`;
  const f = (d, col) => `<path d="${d}" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="13" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>`;
  const b = (x, yy, s) => `<circle cx="${x}" cy="${yy}" r="19" fill="${s > 0 ? "#d8322f" : "#2f6fd0"}" stroke="#fff" stroke-width="3"/>${semn46(x, yy + 12, s, 32)}`, y1 = yb + 84, y2 = yb + 134;
  return peste("flg", `<g data-k="par">${et(330, 74, LB("în paralel", "параллельно", "in parallel"))}${f(`M70 ${y2} H 434 M204 ${yb + 40} V ${y2} M434 ${yb + 40} V ${y2}`, B)}${f(`M70 ${y1} H 490 M260 ${yb + 40} V ${y1} M490 ${yb + 40} V ${y1}`, R)}${c(170)}${c(400)}${b(70, y1, 1)}${b(70, y2, -1)}${et(330, 610, LB("C = 100 + 100 = 200 μF", "C = 100 + 100 = 200 мкФ", "C = 100 + 100 = 200 μF"))}${et(330, 668, LB("cel mult 16 V", "не более 16 В", "16 V at most"))}</g>
  <path d="M672 50 V 700" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="ser">${et(1010, 74, LB("în serie", "последовательно", "in series"))}${f(`M730 ${y1} H 854 V ${yb + 40}`, B)}${f(`M910 ${yb + 40} V ${y1} H 1084 V ${yb + 40}`, "#ffd166")}${f(`M1140 ${yb + 40} V ${y1} H 1290`, R)}${c(820)}${c(1050)}${b(730, y1, -1)}${b(1290, y1, 1)}${et(1010, 610, LB("C = 100 : 2 = 50 μF", "C = 100 : 2 = 50 мкФ", "C = 100 ÷ 2 = 50 μF"))}${et(1010, 668, LB("cel mult 32 V", "не более 32 В", "32 V at most"))}</g>`); };
/* ===== Tema 4.7 ===== */
F["foto-energie"] = () => { const X = 130, Y = 640, QX = 700, QY = 170; return peste("fen", `<g data-k="arie"><path d="M${X} ${Y} L${QX} ${QY} V ${Y} Z" fill="#ff9a4d" opacity=".5"/>${etI(540, 540, "W")}</g>
  <g data-k="axe">${sgL(X, Y, 800, Y, "#fff", 5)}${sgL(X, Y, X, 80, "#fff", 5)}${etI(812, 690, "q")}${etI(84, 100, "U")}${et(X - 24, Y + 34, "0")}</g>
  <g data-k="dr"><path d="M${X} ${QY} H ${QX}" stroke="#ffd166" stroke-width="4" stroke-dasharray="14 10"/>${linF([[X, Y], [QX, QY]], "#7ee0f5", 8)}<circle cx="${QX}" cy="${QY}" r="12" fill="#fff"/></g>
  <g data-k="f"><rect x="900" y="150" width="390" height="430" rx="26" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.3)" stroke-width="2"/>${[["W = qU/2", 260], ["W = CU²/2", 375], ["W = q²/(2<tspan>C</tspan>)", 490]].map(([t, y]) => `<text class="et" x="1095" y="${y}" text-anchor="middle" style="font:italic 700 54px 'Times New Roman',serif">${t}</text>`).join("")}</g>`); };
F["foto-blit"] = () => peste("fbl", `<g data-k="corp"><path class="inel" d="M570 210 L 752 208 L 742 300 L 716 372 L 600 374 L 566 330 Z" style="stroke:#7ee0f5"/></g>`);
F["foto-deschis"] = () => peste("fds", `<g data-k="cond"><path class="inel" d="M434 462 L 640 352 Q 700 372 706 460 L 500 594 Q 440 560 434 462 Z" style="stroke:#ffd166"/></g><g data-k="tub"><path class="inel" d="M832 200 L 880 176 L 1004 290 L 1000 346 L 960 346 L 838 236 Z" style="stroke:#7ee0f5"/></g><g data-k="pl"><path class="inel" d="M636 306 L 778 240 L 948 376 L 800 484 Z" style="stroke:#7ee787"/></g>`);
F["foto-tub"] = () => peste("ftb", "");
F["foto-super47"] = () => peste("fsu47", `${et(370, 672, LB("≈ 1 F", "≈ 1 Ф", "≈ 1 F"))}${et(568, 642, LB("≈ 100 F", "≈ 100 Ф", "≈ 100 F"))}${et(818, 612, LB("≈ 3000 F", "≈ 3000 Ф", "≈ 3000 F"))}<g data-k="bor"><ellipse class="inel" cx="824" cy="136" rx="84" ry="52" style="stroke:#ffd166"/></g>`);
F["foto-seringa17"] = () => peste("fsr17", `<g data-k="g"><path class="inel" d="M628 50 H708 V146 H628 Z" style="stroke:#ffd166"/></g><g data-k="p"><path class="inel" d="M620 418 H716 V446 H620 Z" style="stroke:#ffb38a"/></g><g data-k="a"><path class="inel" d="M622 446 H714 V540 L690 560 H648 L622 540 Z" style="stroke:#7ee0f5"/></g><g data-k="m"><ellipse class="inel" cx="992" cy="623" rx="86" ry="84" style="stroke:#9be7a5"/></g>`);
F["foto-fugau32"] = () => peste("ffg32", `<g data-k="d"><ellipse class="inel" cx="1030" cy="322" rx="90" ry="52" style="stroke:#7ee0f5"/></g><g data-k="d"><ellipse class="inel" cx="400" cy="378" rx="62" ry="40" style="stroke:#7ee0f5"/></g><g data-k="d"><ellipse class="inel" cx="648" cy="630" rx="44" ry="44" style="stroke:#7ee0f5"/></g><g data-k="c"><ellipse class="inel" cx="142" cy="524" rx="34" ry="28" style="stroke:#ffd166"/></g><g data-k="c"><ellipse class="inel" cx="322" cy="690" rx="32" ry="28" style="stroke:#ffd166"/></g><g data-k="p"><path class="inel" d="M642 372 L660 370 L672 500 L650 664 L636 660 L656 500 Z" style="stroke:#ffb38a"/></g>`);
F["foto-baterii47"] = () => peste("fb7", `<g data-k="cut"><path class="inel" d="M410 150 L 520 80 L 770 150 L 770 240 L 580 186 L 412 216 Z" style="stroke:#ffd166"/></g>`);

/* 4.8 Suprafețele echipotențiale */
/* ===== Tema 4.8 ===== */
F["foto-echipot"] = () => { const X = 372, Y = 392, cer = [[112, "1"], [186, "2"], [276, "3"]], D = 'stroke="#ffd166" stroke-width="5" stroke-dasharray="15 11" fill="none"'; let r = "", h = "";
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .39, c = Math.cos(a), s = Math.sin(a); r += sgL(X + 46 * c, Y + 46 * s, X + 318 * c, Y + 318 * s, "#7ee0f5", 5); }
  for (let j = 0; j < 6; j++) h += sgL(760, 150 + j * 92, 1290, 150 + j * 92, "#7ee0f5", 5);
  return peste("fec", `${DEF36}<g data-k="lp">${r}</g><g data-k="sp">${cer.map(([R, n]) => `<circle cx="${X}" cy="${Y}" r="${R}" ${D}/>${etI(X, Y - R - 10, "φ" + jos8(n))}`).join("")}</g><g data-k="q">${Q41(X, Y, 36, 1)}</g>
  <path d="M708 40 V 716" stroke="rgba(255,255,255,.28)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="lo">${h}${etI(1306, 128, "E")}</g><g data-k="po">${[[860, "1"], [1020, "2"], [1180, "3"]].map(([x, n]) => `<path d="M${x} 104 V 652" ${D}/>${etI(x, 84, "φ" + jos8(n))}`).join("")}${etI(1020, 712, "φ" + jos8("1") + `<tspan dy="-8"> &gt; φ</tspan>` + jos8("2") + `<tspan dy="-8"> &gt; φ</tspan>` + jos8("3"))}</g>`); };
F["foto-terase"] = () => peste("fte8", `<g data-k="niv"><path d="M0 500 Q 120 440 250 415 Q 400 395 430 330 Q 440 300 400 280" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="12"/><path d="M0 500 Q 120 440 250 415 Q 400 395 430 330 Q 440 300 400 280" fill="none" stroke="#ffd166" stroke-width="6"/></g>`);
F["foto-harta"] = () => peste("fha8", "");
F["foto-tava"] = () => { let l = ""; [.2, .4, .6, .8].forEach((t, i) => { const a = [404 + 634 * t, 268 + 60 * t], b = [205 + 850 * t, 540 + 128 * t]; l += `<path d="M${a} L${b}" stroke="rgba(5,14,40,.55)" stroke-width="10"/><path d="M${a} L${b}" stroke="#d2500f" stroke-width="5" stroke-dasharray="16 10"/>${et(b[0], b[1] - 14, LB(`${8 - 2 * i} V`, `${8 - 2 * i} В`, `${8 - 2 * i} V`))}`; });
  return peste("fta8", `<g data-k="lin">${l}</g><g data-k="el">${et(330, 470, LB("10 V", "10 В", "10 V"))}${et(1006, 610, "0")}</g>`); };
F["foto-ecg"] = () => peste("fec8", `<g data-k="el"><path class="inel" d="M400 350 H 464 V 518 H 400 Z M796 214 H 858 V 342 H 796 Z" style="stroke:#d2500f"/></g>`);
F["foto-liniar"] = () => peste("fli8", `<g data-k="cos"><path class="inel" d="M690 220 L 750 216 L 790 300 L 812 560 L 706 578 L 690 440 L 612 340 L 616 306 L 678 296 Z" style="stroke:#ffd166"/></g>`);

/* ===== Tema 4.9 ===== */
F["foto-vdg"] = () => peste("fvd9", `<g data-k="sf"><circle class="inel" cx="672" cy="181" r="125" style="stroke:#ffd166"/></g>`);
F["foto-vase"] = () => peste("fva9", `${DEF36}<g data-k="niv"><path d="M250 302 H 1100" stroke="#d2500f" stroke-width="5" stroke-dasharray="16 10"/>${et(1190, 296, LB("același nivel", "один уровень", "same level"))}</g>
  <g data-k="lat">${sgL(440, 715, 344, 715, "#ffd166", 5)}${sgL(440, 715, 536, 715, "#ffd166", 5)}${sgL(843, 715, 678, 715, "#ffd166", 5)}${sgL(843, 715, 1008, 715, "#ffd166", 5)}</g>`);
F["foto-sfere"] = () => peste("fsf9", `${DEF36}${[[293, 328, 57, LB("R = 6 cm", "R = 6 см", "R = 6 cm"), LB("C ≈ 6,7 pF", "C ≈ 6,7 пФ", "C ≈ 6.7 pF"), 212], [672, 287, 95, LB("R = 10 cm", "R = 10 см", "R = 10 cm"), LB("C ≈ 11 pF", "C ≈ 11 пФ", "C ≈ 11 pF"), 130], [1060, 235, 146, LB("R = 15,5 cm", "R = 15,5 см", "R = 15.5 cm"), LB("C ≈ 17 pF", "C ≈ 17 пФ", "C ≈ 17 pF"), 34]].map(([x, y, r, a, b, t]) => `<g data-k="raza">${sgL(x, y, x + r * .8, y - r * .56, "#ffd166", 5)}<circle cx="${x}" cy="${y}" r="6" fill="#ffd166"/></g>${et(x, t + 32, a)}${et(x, 722, b)}`).join("")}`);
F["foto-pamant"] = () => peste("fpa9", `${DEF36}<g data-k="raza">${sgL(830, 378, 1078, 176, "#ffd166", 6)}<circle cx="830" cy="378" r="8" fill="#ffd166"/>${et(850, 440, LB("R = 6400 km", "R = 6400 км", "R = 6400 km"))}</g>
  <g data-k="co">${IMG("s-cond", 172, 210, 176, 290)}${et(260, 560, LB("C ≈ 710 μF", "C ≈ 710 мкФ", "C ≈ 710 μF"))}</g>`);
F["foto-ecran"] = () => { let g = ""; const A = [300, 490], B = [600, 610], D = [1130, 300], E = [850, 215], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t].map((v) => v.toFixed(0));
  for (let i = 1; i < 12; i++) g += `M${mix(A, E, i / 12)} L${mix(B, D, i / 12)} `; for (let i = 1; i < 6; i++) g += `M${mix(A, B, i / 6)} L${mix(E, D, i / 6)} `;
  return peste("fec9", `<defs><clipPath id="deg9"><path d="M0 0 H1344 V756 H0 Z M470 200 L570 330 Q 640 408 700 408 Q 736 404 734 368 Q 700 310 620 215 L 560 130 Z" clip-rule="evenodd"/></clipPath></defs><g data-k="gr" clip-path="url(#deg9)"><path d="${g}" stroke="rgba(255,255,255,.55)" stroke-width="2.5" fill="none"/></g>`); };

/* ===== Tema 4.10 ===== */
F["foto-deviere"] = () => { const X0 = 340, X1 = 1000, Y = 376, k = 105 / ((X1 - X0) * (X1 - X0)), yf = (x) => Y - k * (x - X0) * (x - X0), xe = 1270, ye = yf(X1) - 210 / (X1 - X0) * (xe - X1); let d = `M70 ${Y} H${X0}`, l = "", pm = "";
  for (let x = X0 + 20; x <= X1; x += 20) d += ` L${x} ${yf(x).toFixed(1)}`; d += ` L${xe} ${ye.toFixed(1)}`;
  for (let i = 0; i < 6; i++) l += sgL(400 + i * 108, 226, 400 + i * 108, 520, "#7ee0f5", 4);
  for (let i = 0; i < 7; i++) pm += semn46(385 + i * 95, 148, 1, 40) + semn46(385 + i * 95, 622, -1, 40);
  const xf = 640, yq = yf(xf), xy = 1040;
  return peste("fde10", `${DEF36}<g data-k="placi">${IMG("s-placa-sus", X0, 160, X1 - X0, 50)}${IMG("s-placa-jos", X0, 540, X1 - X0, 50)}${pm}</g><g data-k="e" opacity=".75">${l}</g>${etI(1015, 500, "E")}
  <path d="M${X0} ${Y} H1290" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="12 10"/><g data-k="tr"><path d="${d}" fill="none" stroke="rgba(92,255,150,.3)" stroke-width="16"/><path d="${d}" fill="none" stroke="#7dffb0" stroke-width="5"/></g>
  <g data-k="v0">${sgL(118, Y, 262, Y, "#ffd166", 7)}${Q41(92, Y, 22, -1)}${etI(200, Y - 22, "v" + jos8("0"))}</g>
  <g data-k="f">${sgL(xf, yq, xf, yq - 105, "#ff9a4d", 8)}${Q41(xf, yq, 20, -1)}${etI(xf + 34, yq - 66, "F")}</g>
  <g data-k="y">${sgL(xy, Y - 50, xy, yf(X1) - 6, "#ffd166", 4)}${sgL(xy, Y - 50, xy, Y, "#ffd166", 4)}${etI(xy + 30, Y - 40, "y")}</g>
  <g data-k="l">${sgL(670, 690, X0 + 22, 690, "#ffd166", 4)}${sgL(670, 690, X1 - 22, 690, "#ffd166", 4)}${etI(670, 732, "l")}</g>`); };
F["foto-catodic"] = () => peste("ftu10", `<g data-k="fa"><path d="M446 384 L 1166 379" stroke="rgba(92,255,150,.28)" stroke-width="14"/><path d="M446 384 L 1166 379" stroke="#9dffc4" stroke-width="3.5"/><circle cx="1168" cy="379" r="13" fill="rgba(120,255,170,.75)"/></g><g data-k="pl"><path class="inel" d="M450 330 H 668 V 432 H 450 Z" style="stroke:#ffd166"/></g><g data-k="tun"><path class="inel" d="M276 322 H 446 V 440 H 276 Z" style="stroke:#ffd166"/></g>`);
F["foto-bila"] = () => { let d = "M360 306", g = ""; for (let i = .5; i <= 6; i += .5) d += ` L${360 + 125 * i} ${(306 + 9.55 * i * i).toFixed(1)}`; for (let i = 1; i <= 6; i++) g += `M${360 + 125 * i} ${(306 + 9.55 * i * i - 30).toFixed(0)} V 180 `;
  return peste("fbi10", `${DEF36}<path d="${d}" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="14 10"/><g data-k="oriz"><path d="M360 276 V180 ${g}" stroke="rgba(126,224,245,.6)" stroke-width="3" stroke-dasharray="8 8"/>${[0, 1, 2, 3, 4, 5].map((i) => sgL(366 + 125 * i, 196, 479 + 125 * i, 196, "#7ee0f5", 4)).join("")}</g><g data-k="g">${sgL(860, 480, 860, 590, "#ff9a4d", 7)}${etI(832, 560, "G")}</g>`); };
F["foto-accel"] = () => peste("fac10", `${DEF36}<g data-k="sens">${sgL(330, 300, 620, 318, "#ffd166", 7)}</g>`);
F["foto-micro"] = () => peste("fmi10", `${DEF36}<g data-k="col">${sgL(490, 120, 490, 470, "#d2500f", 7)}</g>`);
F["foto-jet"] = () => peste("fje10", `${[0, 1, 2, 3, 4].map((i) => semn46(565 + i * 80, 218, 1, 36) + semn46(565 + i * 80, 564, -1, 36)).join("")}<path d="M560 381 H1320" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-dasharray="10 10"/>`);
F["foto-oscil"] = () => peste("fos10", "");
/* ===== Tema 5.1 ===== */
F["foto-circuit"] = () => { const sag = (a, b, c, d) => sgL(a, b, c, d, "#ff9a4d", 7);
  return peste("fci1", `${DEF36}<g data-k="i">${sag(620, 218, 742, 226)}${sag(962, 288, 862, 312)}${sag(420, 620, 300, 622)}${etI(690, 196, "I")}${etI(905, 274, "I")}${etI(360, 664, "I")}</g>${semn46(520, 200, 1, 44)}${semn46(196, 362, -1, 44)}`); };
F["foto-curent"] = () => { let e = ""; [[735, 335], [830, 420], [925, 350], [1090, 340], [1150, 425], [1035, 430]].forEach(([x, y]) => (e += sgL(x - 18, y, x - 62, y, "#8fd0ff", 5) + Q41(x, y, 17, -1)));
  return peste("fcu1", `${DEF36}<g data-k="el">${e}</g><g data-k="s"><ellipse cx="985" cy="380" rx="26" ry="82" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="5" stroke-dasharray="13 9"/>${etI(985, 280, "S")}</g>
  <g data-k="e">${sgL(740, 200, 1160, 200, "#7ee0f5", 7)}${etI(1194, 212, "E")}</g><g data-k="i">${sgL(740, 560, 1160, 560, "#ff9a4d", 9)}${etI(1194, 572, "I")}</g>${etI(60, 250, "φ" + jos8("1"))}${etI(1272, 392, "φ" + jos8("2"))}${etI(120, 560, "φ" + jos8("1") + `<tspan dy="-8"> &gt; φ</tspan>` + jos8("2"))}`); };
F["foto-nod"] = () => { const a = (x1, y1, x2, y2, l, x, y, k) => `<g data-k="${k}">${sgL(x1, y1, x2, y2, "#ff9a4d", 10)}${etI(x, y, "I" + jos8(l))}</g>`;
  return peste("fno1", `${DEF36}${a(230, 290, 520, 290, "1", 370, 262, "i1")}${a(800, 232, 1060, 132, "2", 890, 150, "i2")}${a(810, 545, 1080, 668, "3", 900, 660, "i3")}<g data-k="n"><circle class="inel" cx="672" cy="385" r="118" style="stroke:#ffd166"/></g>${etI(300, 640, "I" + jos8("1") + `<tspan dy="-8"> = I</tspan>` + jos8("2") + `<tspan dy="-8"> + I</tspan>` + jos8("3"))}`); };
F["foto-apa"] = () => peste("fap1", `${DEF36}<g data-k="jos">${sgL(500, 250, 500, 340, "#1d5fd0", 8)}</g><g data-k="sus">${sgL(870, 540, 870, 250, "#d2500f", 9)}</g>`);
F["foto-surse"] = () => peste("fsu1", `${[[140, 320, LB("1,5 V", "1,5 В", "1.5 V")], [276, 455, LB("3 V", "3 В", "3 V")], [515, 215, LB("12 V", "12 В", "12 V")], [890, 172, LB("18 V", "18 В", "18 V")], [1184, 262, LB("6 V", "6 В", "6 V")]].map(([x, y, t]) => et(x, y, t)).join("")}`);
/* sursa: în interior forța secundară duce sarcina pozitivă de la borna − la borna + */
F["foto-sursa"] = () => { const fir = (d) => `<path d="${d}" fill="none" stroke="#0a1230" stroke-width="13" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#c9d3e6" stroke-width="6" stroke-linejoin="round"/>`;
  let pm = ""; for (let i = 0; i < 5; i++) pm += semn46(800 + i * 90, 168, 1, 38) + semn46(800 + i * 90, 640, -1, 38);
  return peste("fsi1", `${DEF36}<defs><linearGradient id="rz51" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dcb0"/><stop offset=".5" stop-color="#d9b678"/><stop offset="1" stop-color="#8f6b35"/></linearGradient></defs>
  <g data-k="iext">${fir("M980 188 V 84 H 200 V 290")}${fir("M200 480 V 690 H 980 V 596")}${sgL(640, 46, 470, 46, "#ff9a4d", 8)}${sgL(120, 160, 120, 270, "#ff9a4d", 8)}${sgL(470, 730, 640, 730, "#ff9a4d", 8)}${etI(690, 60, "I")}</g>
  <g data-k="r"><rect x="160" y="290" width="80" height="190" rx="22" fill="url(#rz51)" stroke="#5c4420" stroke-width="3"/><path d="M160 335 H240" stroke="#7a3b1d" stroke-width="13"/><path d="M160 370 H240" stroke="#1b1b1b" stroke-width="13"/><path d="M160 405 H240" stroke="#b8321f" stroke-width="13"/><path d="M160 446 H240" stroke="#c9a227" stroke-width="9"/>${etI(290, 398, "R")}</g>
  <g data-k="sursa"><rect x="712" y="126" width="536" height="530" rx="30" fill="rgba(126,224,245,.07)" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="12 10"/>${IMG("s-placa-sus", 750, 188, 460, 44)}${IMG("s-placa-jos", 750, 554, 460, 44)}${pm}</g>
  <g data-k="fsec">${sgL(980, 358, 980, 250, "#ff9a4d", 9)}${etI(1040, 300, "F" + `<tspan dy="8" style="font-size:.62em">sec</tspan>`)}</g><g data-k="fc">${sgL(980, 420, 980, 486, "#7ee0f5", 9)}${etI(1030, 480, "F" + jos8("C"))}</g>${Q41(980, 389, 32, 1)}`); };
/* ===== Tema 5.3 ===== */
const lcd53 = (x, y, t, s = 50, a = "middle", rot = "") => `<text x="${x}" y="${y}" text-anchor="${a}" ${rot} style="font:700 ${s}px 'Courier New',monospace;fill:#16211b">${t}</text>`;
const fir53 = (d, c = "#c9d3e6") => `<path d="${d}" fill="none" stroke="#0a1230" stroke-width="12" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`;
const ap53 = (x, y, l) => `<circle cx="${x}" cy="${y}" r="38" fill="#f6f1e2" stroke="#e0a21b" stroke-width="8"/><text x="${x}" y="${y + 16}" text-anchor="middle" style="font:900 44px Inter,sans-serif;fill:#1a1a1a">${l}</text>`;
const bat53 = (x, y) => `<rect x="${x - 58}" y="${y - 24}" width="116" height="48" rx="7" fill="#2f3a50" stroke="#0a1230" stroke-width="3"/><rect x="${x + 22}" y="${y - 24}" width="36" height="48" rx="7" fill="#e08a2c"/><rect x="${x + 58}" y="${y - 9}" width="9" height="18" fill="#d9dee8"/>${semn46(x + 40, y + 12, 1, 34)}${semn46(x - 38, y + 11, -1, 34)}`;
F["foto-multimetru"] = () => { const c = (g, r, t, s = 21, f = "#f4f6fb") => { const u = g * Math.PI / 180; return `<text x="${(672 + r * Math.sin(u)).toFixed(0)}" y="${(419 - r * Math.cos(u) + 7).toFixed(0)}" text-anchor="middle" style="font:800 ${s}px Inter,sans-serif;fill:${f}">${t}</text>`; };
  return peste("fmm3", `${DEF36}<g data-k="ecr">${lcd53(768, 218, LB("12,48", "12,48", "12.48"), 58, "end")}<text x="768" y="243" text-anchor="end" style="font:700 19px Inter,sans-serif;fill:#16211b">${LB("V", "В", "V")}</text></g>
  <g data-k="com">${c(0, 104, "20", 21, "#ffd166")}${c(-34, 104, "2")}${c(34, 106, "200")}${c(17, 134, LB("V⎓", "В⎓", "V⎓"), 20, "#ffd166")}${c(80, 108, LB("V~", "В~", "V~"))}${c(132, 110, LB("A⎓", "А⎓", "A⎓"))}${c(-132, 108, "Ω")}${c(-80, 108, "OFF", 19)}</g>
  <g data-k="borne">${[[588, "10A"], [672, "COM"], [755, "VΩmA"]].map(([x, t]) => `<text x="${x}" y="556" text-anchor="middle" style="font:800 18px Inter,sans-serif;fill:#f4f6fb">${t}</text>`).join("")}<circle cx="672" cy="590" r="30" fill="none" stroke="#8a93a5" stroke-width="5"/><circle cx="755" cy="590" r="30" fill="none" stroke="#ff5a4d" stroke-width="5"/></g>
  <g data-k="a">${fir53("M80 250 H 420 V 540 H 80 Z")}${IMG("s-rezistor", 170, 214, 170, 72)}${bat53(250, 540)}${ap53(420, 395, "A")}${et(250, 190, "R")}${et(250, 640, LB("în serie", "последовательно", "in series"))}</g>
  <g data-k="v">${fir53("M920 250 H 1260 V 540 H 920 Z")}${fir53("M960 250 V 130 H 1220 V 250", "#7ee0f5")}${IMG("s-rezistor", 1005, 214, 170, 72)}${bat53(1090, 540)}${ap53(1090, 130, "V")}${et(1090, 326, "R")}${et(1090, 640, LB("în paralel", "параллельно", "in parallel"))}</g>`); };
F["foto-digitale"] = () => peste("fdg3", `${lcd53(256, 511, "250", 32)}${lcd53(0, 0, LB("36,6", "36,6", "36.6"), 20, "middle", 'transform="translate(560 344) rotate(-90)"')}${lcd53(747, 390, LB("12,45", "12,45", "12.45"), 32)}<g transform="rotate(-11 1128 357)">${lcd53(1140, 336, "118", 56)}${lcd53(1140, 386, "76", 56)}${lcd53(1140, 430, "68", 38)}</g>${et(256, 606, LB("250 g", "250 г", "250 g"))}${et(556, 606, LB("36,6 °C", "36,6 °C", "36.6 °C"))}${et(747, 606, LB("12,45 s", "12,45 с", "12.45 s"))}${et(1120, 646, LB("118/76 mmHg", "118/76 мм рт. ст.", "118/76 mmHg"))}`);
F["foto-ac"] = () => peste("fac3", `<g data-k="ac"><path d="M478 432 L 506 268" stroke="#c81e14" stroke-width="4.5"/>${[[312, 326, 0], [362, 290, 2], [424, 264, 4], [492, 260, 6], [558, 278, 8], [612, 312, 10]].map(([x, y, n]) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:800 22px Inter,sans-serif;fill:#1a1a1a">${n}</text>`).join("")}<text x="470" y="368" text-anchor="end" style="font:900 34px Inter,sans-serif;fill:#1a1a1a">${LB("V", "В", "V")}</text></g><g data-k="dig">${lcd53(1032, 250, LB("6,42", "6,42", "6.42"), 52, "end")}<text x="1034" y="274" text-anchor="end" style="font:700 18px Inter,sans-serif;fill:#16211b">${LB("V", "В", "V")}</text></g>`);
const mica53 = (x, y, t) => `<rect x="${x - 150}" y="${y - 48}" width="300" height="84" rx="14" fill="#262b35" stroke="#f0a92a" stroke-width="7"/><rect x="${x - 132}" y="${y - 32}" width="264" height="52" rx="6" fill="#b9cfae"/>${lcd53(x + 122, y + 10, t, 42, "end")}`;
F["foto-bat-masura"] = () => peste("fbm3", `<g data-k="ecr">${mica53(690, 100, LB("1,56 V", "1,56 В", "1.56 V"))}</g>${et(498, 556, "+")}${et(836, 470, "−")}`);
F["foto-rez-masura"] = () => peste("frm3", `<g data-k="ecr">${mica53(672, 130, LB("0,998 kΩ", "0,998 кОм", "0.998 kΩ"))}</g><g data-k="cod">${[[622, 372, "1"], [656, 364, "0"], [688, 356, "×100"], [738, 342, "±5%"]].map(([x, y, t], i) => `<path d="M${x} ${y} V ${520 + i % 2 * 44}" stroke="#ffd166" stroke-width="3"/>${et(x + [-18, 0, 30, 34][i], 556 + i % 2 * 44, t)}`).join("")}</g>`);
/* ===== Tema 5.4 ===== */
const batV54 = (x, y, h = 124) => `<rect x="${x - 9}" y="${y - h / 2 - 10}" width="18" height="12" fill="#d9dee8"/><rect x="${x - 27}" y="${y - h / 2}" width="54" height="${h}" rx="7" fill="#2f3a50" stroke="#0a1230" stroke-width="3"/><rect x="${x - 27}" y="${y - h / 2}" width="54" height="${h * .3}" rx="7" fill="#e08a2c"/>${semn46(x, y - h / 2 + 32, 1, 38)}${semn46(x, y + h / 2 - 12, -1, 38)}`;
const rezV54 = (x, y, w = 170) => `<g transform="rotate(90 ${x} ${y})">${IMG("s-rezistor", x - w / 2, y - w * .212, w, w * .424)}</g>`;
F["foto-placa54"] = () => peste("fpl4", "");
F["foto-kirchhoff"] = () => { const L = 260, M = 672, R = 1084, T = 130, B = 640, och = (x, t) => `<path d="M${x - 62} 400 A62 62 0 1 1 ${x} 462" fill="none" stroke="#7ee0f5" stroke-width="6"/>${sgL(x + 26, 456, x - 14, 463, "#7ee0f5", 6)}${etI(x, 412, t)}`;
  return peste("fki4", `${DEF36}<g data-k="ram">${fir53(`M${L} ${T} H ${R} V ${B} H ${L} Z M${M} ${T} V ${B}`)}${batV54(L, 256)}${batV54(R, 256)}${rezV54(L, 480)}${rezV54(M, 400)}${rezV54(R, 480)}${etI(L - 78, 268, "ℰ" + jos8("1"))}${etI(L - 78, 492, "R" + jos8("1"))}${etI(M + 74, 412, "R" + jos8("2"))}${etI(R + 78, 268, "ℰ" + jos8("2"))}${etI(R + 78, 492, "R" + jos8("3"))}</g>
  <g data-k="nod"><circle cx="${M}" cy="${T}" r="13" fill="#ffd166"/><circle cx="${M}" cy="${B}" r="13" fill="#ffd166"/>${et(M, T - 28, "A")}${et(M, B + 52, "B")}</g>
  <g data-k="i">${sgL(390, T, 500, T, "#ff9a4d", 9)}${etI(445, T - 26, "I" + jos8("1"))}${sgL(954, T, 844, T, "#ff9a4d", 9)}${etI(899, T - 26, "I" + jos8("3"))}${sgL(M, 190, M, 290, "#ff9a4d", 9)}${etI(M + 44, 250, "I" + jos8("2"))}</g><g data-k="och">${och(466, "I")}${och(878, "II")}</g>`); };
F["foto-rau"] = () => peste("fra4", `${DEF36}<g data-k="a">${sgL(262, 92, 262, 160, "#ff9a4d", 10)}${etI(316, 122, "I" + jos8("1"))}</g><g data-k="r">${sgL(236, 300, 330, 440, "#ff9a4d", 10)}${etI(232, 420, "I" + jos8("2"))}${sgL(720, 236, 880, 300, "#ff9a4d", 10)}${etI(836, 234, "I" + jos8("3"))}</g><g data-k="b">${sgL(1130, 612, 1240, 690, "#ff9a4d", 10)}${etI(1236, 628, "I" + jos8("1"))}</g>${etI(420, 700, "I" + jos8("1") + `<tspan dy="-8"> = I</tspan>` + jos8("2") + `<tspan dy="-8"> + I</tspan>` + jos8("3"))}`);
F["foto-munte54"] = () => peste("fmu4", `${DEF36}<g data-k="cr"><path d="M402 86 Q 470 112 560 120 Q 640 140 700 128 Q 800 160 890 184" fill="none" stroke="#ffd166" stroke-width="5" stroke-dasharray="14 10"/></g><g data-k="sus">${sgL(196, 470, 120, 330, "#7ee787", 10)}${et(150, 520, LB("+600 m", "+600 м", "+600 m"))}</g><g data-k="jos">${sgL(1090, 392, 1050, 520, "#ff9a4d", 10)}${et(1150, 520, LB("−600 m", "−600 м", "−600 m"))}</g>${et(672, 724, LB("+600 m − 600 m = 0", "+600 м − 600 м = 0", "+600 m − 600 m = 0"))}`);
F["foto-lanterna"] = () => peste("fla4", `${DEF36}<g data-k="b">${[338, 608, 878].map((x) => et(x - 30, 392, LB("1,5 V", "1,5 В", "1.5 V"))).join("")}${[338, 608, 878].map((x) => semn46(x + 95, 392, 1, 36) + semn46(x - 104, 390, -1, 36)).join("")}</g>${sgL(500, 210, 820, 210, "#ff9a4d", 8)}${etI(860, 222, "I")}${et(610, 580, LB("1,5 V + 1,5 V + 1,5 V = 4,5 V", "1,5 В + 1,5 В + 1,5 В = 4,5 В", "1.5 V + 1.5 V + 1.5 V = 4.5 V"))}`);
F["foto-extern"] = () => peste("fex4", `${[205, 322, 440, 560].map((y) => et(590, y + 10, LB("3,7 V", "3,7 В", "3.7 V"))).join("")}<g data-k="m">${semn46(347, 268, -1, 46)}${semn46(347, 502, -1, 46)}</g><g data-k="p">${semn46(832, 268, 1, 46)}${semn46(832, 502, 1, 46)}</g>${et(600, 702, LB("împreună: tot 3,7 V, dar sarcina este de 4 ori mai mare", "вместе: те же 3,7 В, но заряд в 4 раза больше", "together: still 3.7 V, but 4 times the charge"))}`);
F["foto-cabluri"] = () => peste("fca4", "");
F["foto-surse-g"] = () => { const bO = (x, y) => bat53(x, y), r = (x, y) => IMG("s-rezistor", x - 78, y - 33, 156, 66);
  return peste("fsu4", `${DEF36}<g data-k="s">${fir53("M80 230 H 580 V 520 H 80 Z")}${[180, 330, 480].map((x) => bO(x, 230)).join("")}${r(330, 520)}${etI(330, 470, "R")}${sgL(580, 330, 580, 420, "#ff9a4d", 8)}${etI(616, 390, "I")}${et(330, 140, LB("în serie", "последовательно", "in series"))}${etI(330, 640, "ℰ" + jos8("s") + `<tspan dy="-8"> = nℰ;  r</tspan>` + jos8("s") + `<tspan dy="-8"> = nr</tspan>`)}</g><path d="M690 90 V 690" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="p">${fir53("M800 200 H 1260 V 560 H 800 Z M800 300 H 1260 M800 400 H 1260")}${[200, 300, 400].map((y) => bO(1030, y)).join("")}${r(1030, 560)}${etI(1030, 512, "R")}${sgL(1260, 440, 1260, 520, "#ff9a4d", 8)}${etI(1296, 490, "I")}${et(1030, 140, LB("în paralel", "параллельно", "in parallel"))}${etI(1030, 660, "ℰ" + jos8("p") + `<tspan dy="-8"> = ℰ;  r</tspan>` + jos8("p") + `<tspan dy="-8"> = r/m</tspan>`)}</g>`); };
/* ===== Tema 5.5 ===== */
F["foto-interior"] = () => peste("fin5", "");
F["foto-sunt"] = () => peste("fsh5", `${DEF36}<g data-k="b">${sgL(60, 250, 200, 280, "#ff9a4d", 10)}${etI(84, 220, "I")}${sgL(1150, 190, 1290, 160, "#ff9a4d", 10)}${etI(1290, 134, "I")}</g><g data-k="v"><path d="M474 420 C 480 640 620 680 660 680 M972 312 C 1000 560 860 680 780 680" fill="none" stroke="#7ee0f5" stroke-width="6"/><rect x="640" y="636" width="160" height="84" rx="14" fill="#262b35" stroke="#f0a92a" stroke-width="7"/><rect x="654" y="650" width="132" height="56" rx="6" fill="#b9cfae"/>${lcd53(720, 690, LB("75 mV", "75 мВ", "75 mV"), 34)}</g>`);
F["foto-ocol"] = () => peste("foc5", `${DEF36}<g data-k="n">${sgL(1240, 700, 1110, 672, "#ffd166", 10)}${etI(1230, 666, "I")}</g><g data-k="a">${sgL(905, 505, 800, 415, "#7ee0f5", 7)}${etI(990, 470, "I" + jos8("A"))}</g><g data-k="s">${sgL(640, 590, 430, 530, "#ff9a4d", 15)}${etI(520, 620, "I" + jos8({ ru: "ш", en: "sh" }[document.documentElement.lang] || "ș"))}</g>${etI(210, 700, "I" + `<tspan> = I</tspan>` + jos8("A") + `<tspan dy="-8"> + I</tspan>` + jos8({ ru: "ш", en: "sh" }[document.documentElement.lang] || "ș"))}`);
F["foto-sunt-ad"] = () => { const nod = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd166"/>`;
  return peste("fsa5", `${DEF36}${et(330, 110, LB("ampermetru cu șunt", "амперметр с шунтом", "ammeter with a shunt"))}${et(1015, 110, LB("voltmetru", "вольтметр", "voltmeter"))}${fir53("M50 380 H 160 M160 260 V 500 M160 260 H 500 M500 260 V 500 M160 500 H 500 M500 380 H 610")}${nod(160, 380)}${nod(500, 380)}
  <g data-k="a">${ap53(330, 260, "A")}${sgL(196, 226, 262, 226, "#7ee0f5", 5)}${etI(230, 206, "I" + jos8("A"))}</g><g data-k="s">${IMG("s-rezistor", 245, 464, 170, 72)}${etI(330, 588, "R" + jos8({ ru: "ш", en: "sh" }[document.documentElement.lang] || "ș"))}${sgL(178, 540, 240, 540, "#ff9a4d", 11)}${etI(206, 590, "I" + jos8({ ru: "ш", en: "sh" }[document.documentElement.lang] || "ș"))}</g>${sgL(56, 346, 140, 346, "#ffd166", 10)}${etI(84, 322, "I")}
  <path d="M690 90 V 690" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 10"/>${fir53("M750 380 H 1290")}${nod(750, 380)}${nod(1290, 380)}<g data-k="ad">${IMG("s-rezistor", 830, 344, 170, 72)}${etI(915, 326, "R" + jos8("ad"))}</g><g data-k="v">${ap53(1140, 380, "V")}</g>
  ${sgL(910, 500, 760, 500, "#ff9a4d", 5)}${sgL(910, 500, 1050, 500, "#ff9a4d", 5)}${etI(905, 550, "(n − 1)U" + jos8("m"))}${sgL(1170, 500, 1072, 500, "#7ee0f5", 5)}${sgL(1170, 500, 1280, 500, "#7ee0f5", 5)}${etI(1172, 550, "U" + jos8("m"))}${etI(1015, 640, "U = nU" + jos8("m"))}`); };
F["foto-solar"] = () => peste("fso5", `${DEF36}<g data-k="c"><path class="inel" d="M430 398 H 600 V 640 H 430 Z" style="stroke:#d2500f"/></g>`);
F["foto-reostat"] = () => { const c = (d, k = "#2a62b8") => `<path d="${d}" fill="none" stroke="rgba(5,8,16,.6)" stroke-width="14"/><path d="${d}" fill="none" stroke="${k}" stroke-width="9"/>`;
  return peste("fre5", `${DEF36}<g data-k="u0">${c("M245 432 V 690 H 1097 V 432", "#c22a22")}${bat53(672, 690)}</g><g data-k="u">${c("M1075 200 V 80 H 60 V 425 H 222")}<circle cx="500" cy="80" r="40" fill="#fff3c4" stroke="#3a3f4a" stroke-width="6"/><path d="M472 52 L 528 108 M528 52 L 472 108" stroke="#3a3f4a" stroke-width="6"/></g><g data-k="u1">${sgL(470, 540, 262, 540, "#7ee0f5", 6)}${sgL(470, 540, 662, 540, "#7ee0f5", 6)}${etI(470, 592, "U")}${sgL(880, 540, 684, 540, "#ffd166", 6)}${sgL(880, 540, 1084, 540, "#ffd166", 6)}${etI(880, 592, "U" + jos8("0") + `<tspan dy="-8"> − U</tspan>`)}</g>`); };
F["foto-volum"] = () => peste("fvo5", "");
/* ===== Tema 5.2 ===== */
F["foto-resou"] = () => peste("fre2", `<g data-k="sp"><ellipse class="inel" cx="668" cy="300" rx="252" ry="112" style="stroke:#ffd166"/></g>`);
F["foto-fire"] = () => { const w = (y0, x1, x2, y, r, i) => `<g data-k="l">${sgL((x1 + x2) / 2, y0, x1 + 16, y0, "#7ee0f5", 4)}${sgL((x1 + x2) / 2, y0, x2 - 16, y0, "#7ee0f5", 4)}${etI((x1 + x2) / 2 - (i > 1 ? 130 : 0), y0 - 14, "l" + jos8(i))}</g>${etI(x2 + 70, y, r)}`;
  return peste("ffi2", `${DEF36}${w(248, 448, 896, 290, "R" + jos8("1"), "1")}${w(342, 168, 1176, 352, "", "2")}${etI(1262, 392, "R" + jos8("2"))}${etI(1290, 490, "R" + jos8("3"))}${etI(672, 716, "R" + jos8("2") + `<tspan dy="-8"> &gt; R</tspan>` + jos8("1") + `<tspan dy="-8">;  R</tspan>` + jos8("3") + `<tspan dy="-8"> &lt; R</tspan>` + jos8("2"))}<g data-k="s"><path class="inel" d="M150 462 H 1196 V 490 H 150 Z" style="stroke:#d2500f"/></g>`); };
F["foto-grupari"] = () => { const f = (x, y, t) => et(x, y, t);
  return peste("fgr2", `${DEF36}<g data-k="s">${[200, 417, 633].map((x, i) => etI(x, 338, "R" + jos8(i + 1))).join("")}${sgL(46, 440, 130, 440, "#ff9a4d", 7)}${etI(158, 452, "I")}${sgL(700, 440, 784, 440, "#ff9a4d", 7)}${f(417, 172, LB("în serie: același curent I", "последовательно: один ток I", "in series: the same current I"))}${etI(417, 552, "U = U₁ + U₂ + U₃")}${etI(417, 612, "R = R₁ + R₂ + R₃")}</g>
  <path d="M842 60 V 700" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 10"/>
  <g data-k="p">${[286, 380, 471].map((y, i) => etI(1240, y + 10, "I" + jos8(i + 1))).join("")}${[286, 380, 471].map((y, i) => etI(866, y + 12, "R" + jos8(i + 1))).join("")}${sgL(907, 104, 907, 178, "#ff9a4d", 7)}${etI(878, 150, "I")}${sgL(1183, 578, 1183, 642, "#ff9a4d", 7)}${etI(1214, 622, "I")}${f(1100, 66, LB("în paralel: aceeași U", "параллельно: то же U", "in parallel: same U"))}${etI(1030, 622, "I = I₁ + I₂ + I₃")}${etI(1080, 700, "1/R = 1/R₁ + 1/R₂ + 1/R₃")}</g>`); };
const axe52 = (a, b) => `<g data-k="axe">${sgL(140, 650, 1270, 650, "#fff", 5)}${sgL(140, 650, 140, 50, "#fff", 5)}${etI(1262, 704, a)}${etI(196, 78, b)}${et(112, 690, "0")}</g>`, pct52 = (d, c = "#ffd166") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="14 10"/>`;
F["foto-grafic-iu"] = () => peste("fgi2", `${DEF36}${axe52("U", "I")}<g data-k="r1">${linF([[140, 650], [790, 105]], "#7ee0f5", 8)}${etI(840, 116, "R" + jos8("1"))}</g><g data-k="r2">${linF([[140, 650], [1180, 430]], "#ff9a4d", 8)}${etI(1226, 430, "R" + jos8("2"))}</g><g data-k="pt">${pct52("M520 650 V331 H140")}<circle cx="520" cy="331" r="12" fill="#fff"/><circle cx="520" cy="570" r="9" fill="#fff"/>${pct52("M520 570 H140", "rgba(255,255,255,.6)")}${etI(96, 342, "I" + jos8("1"))}${etI(96, 580, "I" + jos8("2"))}</g>`);
F["foto-grafic-ui"] = () => { const y = (x) => 150 + (x - 140) * .5102; return peste("fgu2", `${DEF36}${axe52("I", "U")}<g data-k="em">${pct52(`M140 150 L300 ${y(300)}`, "#7ee0f5")}<circle cx="140" cy="150" r="12" fill="#fff"/>${etI(96, 162, "ℰ")}</g><g data-k="lin">${linF([[300, y(300)], [900, y(900)]], "#7ee0f5", 8)}${[[400, "1"], [800, "2"]].map(([x, i]) => `${pct52(`M${x} 650 V${y(x)} H140`)}<circle cx="${x}" cy="${y(x)}" r="10" fill="#fff"/>${etI(94, y(x) + 12, "U" + jos8(i))}${etI(x, 704, "I" + jos8(i))}`).join("")}${etI(930, 210, "r = (U₁ − U₂) / (I₂ − I₁)")}</g><g data-k="sc">${pct52(`M900 ${y(900)} L1120 650`, "#ff9a4d")}<circle cx="1120" cy="650" r="12" fill="#ff9a4d"/>${etI(1110, 704, "I" + jos8("sc"))}</g>`); };
F["foto-grafic-p"] = () => { let p = [], e = []; for (let i = 0; i <= 100; i += 2) { const R = i / 10, x = 140 + R * 105; p.push([x, 650 - 480 * 4 * R / ((R + 1) * (R + 1))]); e.push([x, 650 - 480 * R / (R + 1)]); }
  return peste("fgp2", `${DEF36}${axe52("R", "P, η")}<g data-k="p">${linF(p, "#ff9a4d", 8)}${etI(1160, 440, "P")}</g><g data-k="eta">${linF(e, "#7ee0f5", 7)}${etI(1160, 190, "η")}</g><g data-k="max">${pct52("M245 650 V170 H140")}<circle cx="245" cy="170" r="12" fill="#fff"/>${etI(245, 704, "R = r")}${et(430, 130, "η = 50 %")}</g>`); };
F["foto-aparate"] = () => peste("fap2", `${[[250, 240, LB("2200 W", "2200 Вт", "2200 W")], [440, 318, LB("900 W", "900 Вт", "900 W")], [850, 176, LB("2400 W", "2400 Вт", "2400 W")], [1150, 200, LB("1800 W", "1800 Вт", "1800 W")]].map(([x, y, t]) => et(x, y, t)).join("")}`);
F["foto-contor"] = () => peste("fco2", `<g data-k="d"><text x="716" y="262" text-anchor="middle" style="font:700 50px 'Courier New',monospace;fill:#18241c">${LB("1284,6", "1284,6", "1284.6")}</text><text x="806" y="284" text-anchor="middle" style="font:700 19px Inter,sans-serif;fill:#18241c">${LB("kW·h", "кВт·ч", "kW·h")}</text></g>`);
F["foto-sigurante"] = () => peste("fsg2", `<g data-k="m"><path class="inel" d="M848 314 H 892 V 442 H 848 Z" style="stroke:#d2500f"/></g>`);
F["foto-intreg"] = () => { const f = (d, c) => `<path d="${d}" fill="none" stroke="rgba(5,8,16,.55)" stroke-width="15" transform="translate(5 9)" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2.5" transform="translate(0 -2.5)"/>`;
  return peste("fin2", `${DEF36}<g data-k="fir">${f("M308 392 C 350 210 640 190 715 420", "#c22a22")}${f("M856 440 C 890 620 640 610 592 448", "#c22a22")}${f("M406 488 C 380 610 130 600 108 460", "#c22a22")}</g><g data-k="v">${f("M1074 440 C 1060 720 430 730 404 494", "#2a62b8")}${f("M1218 440 C 1370 60 640 40 590 438", "#2a62b8")}</g>
  <g data-k="a"><path d="M817 378 L 836 326" stroke="#c81e14" stroke-width="4"/>${et(800, 368, "A")}</g><g data-k="nv"><path d="M1134 382 L 1160 332" stroke="#c81e14" stroke-width="4"/>${et(1104, 374, "V")}</g>
  <g data-k="i">${sgL(400, 236, 520, 214, "#ff9a4d", 7)}${etI(450, 200, "I")}</g><g data-k="sursa">${etI(196, 336, "ℰ, r")}</g>${etI(498, 354, "R")}`); };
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

/* ===== Desenele capitolului VI „Curentul electric în diferite medii” =====
   Sarcinile pozitive (ionii, golurile) sunt roșii, electronii sunt albaștri, curentul convențional este roșu. */
const ion6 = (x, y, s, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s > 0 ? "#d9473a" : "#2f6fd6"}"/><text class="tx" x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#fff;font-size:15px;font-weight:900">${s > 0 ? "+" : "−"}</text>`;
const gol6 = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--cw);stroke:#d9473a;stroke-width:2.5"/>`;
const at6 = (x, y, e = "Si", r = 22, col) => `<circle cx="${x}" cy="${y}" r="${r}" class="fl-w"${col ? ` style="fill:${col}"` : ""}/><text class="tx" x="${x}" y="${y + 6}" text-anchor="middle" style="font-size:15px;font-weight:800${col ? ";fill:#fff" : ""}">${e}</text>`;
/* legătură covalentă: două linii paralele între atomi, cu cei doi electroni */
const leg6 = (x1, y1, x2, y2, gol) => {
  const h = x1 === x2, a = h ? `<line class="st2" x1="${x1 - 4}" y1="${y1}" x2="${x2 - 4}" y2="${y2}"/><line class="st2" x1="${x1 + 4}" y1="${y1}" x2="${x2 + 4}" y2="${y2}"/>` : `<line class="st2" x1="${x1}" y1="${y1 - 4}" x2="${x2}" y2="${y2 - 4}"/><line class="st2" x1="${x1}" y1="${y1 + 4}" x2="${x2}" y2="${y2 + 4}"/>`;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const p = h ? [[mx, my - 7], [mx, my + 7]] : [[mx - 7, my], [mx + 7, my]];
  return a + p.map(([x, y], i) => (gol && i === 1 ? gol6(x, y, 6) : `<circle cx="${x}" cy="${y}" r="5" fill="#2f6fd6"/>`)).join("");
};
const axe6 = (p, x0, y0, x1, y1, ex, ey) => `<line class="st1" style="stroke-width:2" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" marker-end="url(#${p}k)"/><line class="st1" style="stroke-width:2" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" marker-end="url(#${p}k)"/><text class="tx" x="${x1 - 6}" y="${y0 + 26}" text-anchor="end">${ex}</text><text class="tx" x="${x0 + 14}" y="${y1 + 8}">${ey}</text>`;

/* ===== Capitolul I: noțiuni termodinamice de bază ===== */
/* curbă dată prin puncte, ca linie frântă fină */
const curba1 = (f, x0, x1, pas = 4) => { let s = ""; for (let x = x0; x <= x1 + 0.01; x += pas) { const y = f(x); if (y !== null) s += `${s ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; } return s; };
const mol1 = (x, y, r = 9, c = "#2f86d6") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const pct1 = (x, y) => `<circle cx="${x}" cy="${y}" r="6" class="fl-k"/>`;

/* 1.1 Sisteme deschise, închise, izolate */
F.t1sisteme = () => {
  let abur = ""; for (const x of [100, 130, 160]) abur += `<path class="st2" style="stroke-width:2.5" d="M${x} 118 q -8 -10 0 -20 q 8 -10 0 -20 q -8 -10 0 -20"/>`;
  const raze = [[450, 74, 408, 120], [458, 86, 418, 138], [444, 64, 398, 106]].map(([a, b, c, d]) => `<line class="st5" style="stroke-width:2.5" x1="${a}" y1="${b}" x2="${c}" y2="${d}" marker-end="url(#ssr)"/>`).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Apa dintr-un vas deschis, aerul dintr-un balon închis încălzit de Soare și ceaiul dintr-un termos: sistem deschis, închis și izolat">${def("ss")}
  <g data-k="d"><path class="fl-w" d="M70 130 L80 230 L180 230 L190 130"/><path d="M75 165 L82 226 L178 226 L185 165 Z" fill="#7cc4f0" opacity=".75"/>${abur}
    <text class="tx" x="130" y="262" text-anchor="middle">sistem deschis</text></g>
  <g data-k="i"><circle cx="360" cy="170" r="55" class="fl-w"/><rect x="345" y="92" width="30" height="26" rx="4" fill="#9a6b3f"/>
    ${[[340, 160], [375, 150], [355, 192], [385, 185], [330, 185]].map(([x, y]) => mol1(x, y, 6)).join("")}
    <circle cx="474" cy="52" r="24" fill="#f59e0b"/>${raze}
    <text class="tx" x="360" y="262" text-anchor="middle">sistem închis</text></g>
  <g data-k="z"><rect x="545" y="100" width="90" height="135" rx="16" class="fl-w"/><rect x="557" y="112" width="66" height="112" rx="10" class="fl-w"/>
    <rect x="565" y="84" width="50" height="22" rx="5" fill="#64748b"/><path d="M562 150 L618 150 L618 220 L562 220 Z" fill="#c2814a" opacity=".7"/>
    <text class="tx" x="590" y="262" text-anchor="middle">sistem izolat</text></g></svg>`;
};

/* 1.1 Starea de echilibru și procesul de echilibru */
F.t1procesPV = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="În coordonatele presiune și volum, starea de echilibru este un punct, iar procesul de echilibru este o curbă care unește starea 1 cu starea 2">${def("pv")}
  ${axe6("pv", 80, 240, 680, 25, "V", "p")}
  <g data-k="s1"><line class="st2 dash" x1="170" y1="190" x2="170" y2="240"/><line class="st2 dash" x1="80" y1="190" x2="170" y2="190"/>${pct1(170, 190)}
    <text class="tx" x="182" y="214">1</text><text class="tx it" x="170" y="266" text-anchor="middle">${si("V", "1", "")}</text><text class="tx it" x="60" y="197" text-anchor="end">${si("p", "1", "")}</text></g>
  <g data-k="s2"><line class="st2 dash" x1="520" y1="70" x2="520" y2="240"/><line class="st2 dash" x1="80" y1="70" x2="520" y2="70"/>${pct1(520, 70)}
    <text class="tx" x="532" y="62">2</text><text class="tx it" x="520" y="266" text-anchor="middle">${si("V", "2", "")}</text><text class="tx it" x="60" y="77" text-anchor="end">${si("p", "2", "")}</text></g>
  <g data-k="c"><path class="st5" style="fill:none" d="M170 190 C 260 180 380 150 520 70" marker-end="url(#pvr)"/></g></svg>`;

/* 1.2 Mișcarea browniană */
F.t1brown = () => {
  const P = [[100, 210], [168, 150], [146, 96], [236, 78], [262, 150], [330, 118], [304, 58], [392, 88], [420, 168], [484, 128], [520, 200], [590, 160], [566, 92], [640, 116]];
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Traiectoria unei particule browniene: o linie frântă cu segmente orientate la întâmplare; deplasarea totală este mult mai scurtă decât drumul">${def("br")}
  <g data-k="seg"><polyline class="st4" style="fill:none" points="${P.map((p) => p.join(",")).join(" ")}"/>${P.slice(1, -1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="fl-k"/>`).join("")}
    <text class="tx it" x="140" y="190">${si("s", "1", "")}</text><text class="tx it" x="130" y="128">${si("s", "2", "")}</text></g>
  <g data-k="s"><line class="st5" style="stroke-width:3" x1="100" y1="210" x2="634" y2="117" marker-end="url(#brr)"/><text class="tx it c5" x="380" y="192">s</text></g>
  <g data-k="a"><circle cx="100" cy="210" r="8" fill="#f59e0b"/><text class="tx" x="88" y="240" text-anchor="middle">start</text><circle cx="640" cy="116" r="8" fill="#16a34a"/><text class="tx" x="660" y="146" text-anchor="middle">final</text></g></svg>`;
};

/* 1.3 Forța de interacțiune moleculară */
F.t1fortaMol = () => {
  const x0 = 100, y0 = 150, u = 140, c = 150; /* r = 1 (r₀) la x = 240; F = c(1/r⁴ − 1/r²) */
  const cl = (y) => (y < 22 || y > 270 ? null : y);
  const X = (x) => (x - x0) / u;
  const rep = curba1((x) => cl(y0 - c / X(x) ** 4), 200, 680, 3), atr = curba1((x) => cl(y0 + c / X(x) ** 2), 200, 680, 3), rez = curba1((x) => cl(y0 - c * (1 / X(x) ** 4 - 1 / X(x) ** 2)), 214, 680, 3);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Forța de respingere și forța de atracție dintre două molecule scad cu distanța; rezultanta lor este zero la distanța de echilibru r zero">${def("fm")}
  <line class="st1" style="stroke-width:2" x1="${x0}" y1="${y0}" x2="690" y2="${y0}" marker-end="url(#fmk)"/><line class="st1" style="stroke-width:2" x1="${x0}" y1="268" x2="${x0}" y2="18" marker-end="url(#fmk)"/>
  <text class="tx it" x="686" y="${y0 + 28}" text-anchor="end">r</text><text class="tx it" x="${x0 - 14}" y="30" text-anchor="end">F</text><text class="tx" x="${x0 - 12}" y="${y0 + 6}" text-anchor="end">0</text>
  <g data-k="resp"><path class="st4 dash" style="fill:none" d="${rep}"/><text class="tx sm" x="330" y="100">respingere</text></g>
  <g data-k="atr"><path class="st4 dash" style="fill:none" d="${atr}"/><text class="tx sm" x="400" y="230">atracție</text></g>
  <g data-k="F"><path class="st5" style="fill:none;stroke-width:3" d="${rez}"/><text class="tx it c5" x="236" y="60">F</text></g>
  <g data-k="r0"><circle cx="240" cy="${y0}" r="6" class="fl-k"/><text class="tx it" x="252" y="${y0 + 30}">${si("r", "0", "")}</text></g>
  <g data-k="rm"><line class="st2 dash" x1="560" y1="40" x2="560" y2="262"/><text class="tx it" x="572" y="60">${si("r", "m", "")}</text></g></svg>`;
};

/* 1.3 Stările de agregare */
F.t1stari = () => {
  let sol = "", liq = "", gaz = "";
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) sol += `<circle cx="${70 + i * 25}" cy="${110 + j * 25}" r="10" fill="#2f86d6"/><path class="st2" style="stroke-width:1.5" d="M${62 + i * 25} ${96 + j * 25} q 8 -5 16 0"/>`;
  const L = [[292, 186], [314, 180], [338, 188], [362, 182], [386, 189], [410, 184], [430, 190], [300, 207], [323, 203], [347, 209], [370, 204], [394, 210], [418, 206], [312, 160], [372, 160], [400, 162]];
  liq = L.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#2f86d6"/>`).join("");
  const G = [[528, 110, 30, -14], [600, 92, -24, 20], [650, 150, -30, -10], [560, 190, 26, 14], [630, 210, 16, -26], [590, 145, -22, -22]];
  gaz = G.map(([x, y, dx, dy]) => `<circle cx="${x}" cy="${y}" r="10" fill="#2f86d6"/><line class="st5" style="stroke-width:2" x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" marker-end="url(#sar)"/>`).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Modelele stărilor de agregare: în solid moleculele sunt ordonate, în lichid sunt apropiate dar dezordonate, în gaz sunt departe unele de altele">${def("sa")}
  <g data-k="s"><rect x="45" y="80" width="150" height="150" rx="8" class="fl-w" style="fill:none"/>${sol}<text class="tx" x="120" y="260" text-anchor="middle">solid</text></g>
  <g data-k="l"><path class="fl-w" style="fill:none" d="M280 80 L280 230 L440 230 L440 80"/>${liq}<text class="tx" x="360" y="260" text-anchor="middle">lichid</text></g>
  <g data-k="g"><rect x="505" y="80" width="170" height="150" rx="8" class="fl-w" style="fill:none"/>${gaz}<text class="tx" x="590" y="260" text-anchor="middle">gaz</text></g></svg>`;
};

/* 1.4 Presiunea gazului: o moleculă lovește peretele */
F.t1presiune = () => {
  let h = ""; for (let y = 30; y <= 250; y += 18) h += `<line class="hatch" x1="560" y1="${y}" x2="578" y2="${y - 18}"/>`;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="O moleculă se apropie de perete cu viteza v, se ciocnește elastic și se întoarce cu aceeași viteză în sens opus; peretele primește impulsul 2 m zero v">${def("pr")}
  <g data-k="p"><line class="st1" style="stroke-width:4" x1="560" y1="20" x2="560" y2="262"/>${h}<text class="tx" x="600" y="60">perete</text>
    <line class="st5" style="stroke-width:3" x1="568" y1="140" x2="640" y2="140" marker-end="url(#prr)"/><text class="tx it c5" x="604" y="128" text-anchor="middle">2${si("m", "0", "c5")}υ</text></g>
  <g data-k="in">${mol1(220, 100, 14)}<line class="st4" style="stroke-width:3" x1="238" y1="100" x2="360" y2="100" marker-end="url(#prb)"/><text class="tx it c4" x="300" y="86" text-anchor="middle">υ</text>
    <line class="st2 dash" x1="360" y1="100" x2="540" y2="100"/><text class="tx sm" x="100" y="105">înainte</text></g>
  <g data-k="out">${mol1(220, 200, 14)}<line class="st4" style="stroke-width:3" x1="360" y1="200" x2="238" y2="200" marker-end="url(#prb)"/><text class="tx it c4" x="300" y="186" text-anchor="middle">−υ</text>
    <line class="st2 dash" x1="360" y1="200" x2="540" y2="200"/><text class="tx sm" x="100" y="205">după</text></g></svg>`;
};

/* 1.5 Scările de temperatură */
F.t1scari = () => {
  const xs = [330, 480, 630], nume = ["°F", "°C", "K"], v = [["212", "32", "−459"], ["100", "0", "−273"], ["373", "273", "0"]], ys = [80, 200, 340];
  const termometru = (x) => `<rect x="${x - 9}" y="50" width="18" height="300" rx="9" class="fl-w"/><circle cx="${x}" cy="356" r="16" fill="#d9473a"/><rect x="${x - 4}" y="200" width="8" height="150" fill="#d9473a"/>`;
  const rand = (k, j, lab) => `<g data-k="${k}"><line class="st2 dash" x1="172" y1="${ys[j]}" x2="680" y2="${ys[j]}"/><text class="tx" x="40" y="${ys[j] + 6}">${lab}</text>${xs.map((x, i) => `<rect x="${x + 14}" y="${ys[j] - 16}" width="64" height="24" rx="5" class="fl-w"/><text class="tx" x="${x + 46}" y="${ys[j] + 2}" text-anchor="middle">${v[i][j]}</text>`).join("")}</g>`;
  return `<svg viewBox="0 0 720 400" class="ilus" role="img" aria-label="Scările Fahrenheit, Celsius și Kelvin: apa fierbe la 212 grade Fahrenheit, 100 grade Celsius, 373 kelvin; gheața se topește la 32, 0 și 273; zero absolut este minus 459, minus 273 și 0">
  ${xs.map((x, i) => `${termometru(x)}<text class="tx" x="${x}" y="36" text-anchor="middle">${nume[i]}</text>`).join("")}
  ${rand("f", 0, "fierberea apei")}${rand("t", 1, "topirea gheții")}${rand("z", 2, "zero absolut")}</svg>`;
};

/* 1.7 Izotermele */
F.t1izoterme = () => {
  const x0 = 80, y0 = 250, iz = (k) => curba1((x) => { const y = y0 - k / (x - x0); return y < 34 ? null : y; }, x0 + 40, 650, 3);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Trei izoterme ale aceleiași mase de gaz: hiperbole; izoterma la temperatura mai înaltă este mai departe de axe">${def("it")}
  ${axe6("it", x0, y0, 690, 22, "V", "p")}
  <g data-k="t1"><path class="st4" style="fill:none" d="${iz(10000)}"/><text class="tx it c4" x="662" y="238">${si("T", "1", "c4")}</text>
    ${pct1(200, y0 - 10000 / 120)}${pct1(320, y0 - 10000 / 240)}<line class="st2 dash" x1="200" y1="${(y0 - 10000 / 120).toFixed(0)}" x2="200" y2="${y0}"/><line class="st2 dash" x1="320" y1="${(y0 - 10000 / 240).toFixed(0)}" x2="320" y2="${y0}"/>
    <text class="tx it" x="200" y="274" text-anchor="middle">V</text><text class="tx it" x="320" y="274" text-anchor="middle">2V</text></g>
  <g><path class="st1" style="fill:none;stroke-width:2.5" d="${iz(17000)}"/><text class="tx it" x="662" y="214">${si("T", "2", "")}</text></g>
  <g data-k="t3"><path class="st5" style="fill:none" d="${iz(26000)}"/><text class="tx it c5" x="662" y="190">${si("T", "3", "c5")}</text><text class="tx sm" x="470" y="70">${"T₃ &gt; T₂ &gt; T₁"}</text></g></svg>`;
};

/* 1.7 Izobarele V(t) prelungite până la −273 °C */
F.t1izobare = () => {
  const xz = 100, xo = 280, y0 = 250, ls = [[0.38, "p₁"], [0.27, "p₂"], [0.17, "p₃"]];
  const dr = ls.map(([k, n], i) => { const ya = y0 - k * (480 - xz), yb = y0 - k * (650 - xz), yc = y0 - k * (200 - xz);
    return `<line class="${i === 0 ? "st4" : i === 1 ? "st1" : "st5"}" style="stroke-width:2.5" x1="200" y1="${yc}" x2="650" y2="${yb}"/><line class="st2 dash" x1="${xz}" y1="${y0}" x2="200" y2="${yc}"/><text class="tx it" x="662" y="${yb + 6}">${n}</text>`; }).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Izobarele în coordonatele volum și temperatură Celsius sunt drepte; prelungite, toate taie axa temperaturilor în punctul minus 273 grade Celsius">${def("ib")}
  <line class="st1" style="stroke-width:2" x1="60" y1="${y0}" x2="696" y2="${y0}" marker-end="url(#ibk)"/><line class="st1" style="stroke-width:2" x1="${xo}" y1="${y0}" x2="${xo}" y2="20" marker-end="url(#ibk)"/>
  <text class="tx" x="690" y="${y0 + 26}" text-anchor="end">t, °C</text><text class="tx it" x="${xo + 14}" y="30">V</text><text class="tx" x="${xo}" y="${y0 + 24}" text-anchor="middle">0</text>
  <g data-k="dr">${dr}<text class="tx sm" x="350" y="40">${"p₁ &lt; p₂ &lt; p₃"}</text></g>
  <g data-k="t0"><circle cx="${xz}" cy="${y0}" r="7" class="fl-k"/><text class="tx" x="${xz}" y="${y0 + 26}" text-anchor="middle">−273</text></g>
  <g data-k="pct"><rect x="${xz + 6}" y="178" width="96" height="66" rx="6" fill="none" class="st2 dash"/></g></svg>`;
};

/* 1.7 Izobare în V, T și izocore în p, T */
F.t1VTpT = () => {
  const g = (x0, ex, ey, n, k) => `${axe6(k, x0, 240, x0 + 270, 28, ex, ey)}${[[0.85, 0], [0.55, 1], [0.32, 2]].map(([m, i]) => { const x1 = x0 + 240, y1 = 240 - m * 240;
    return `<line class="${["st4", "st1", "st5"][i]}" style="stroke-width:2.5" x1="${x0}" y1="240" x2="${x1}" y2="${y1}"/><text class="tx it" x="${x1 + 8}" y="${y1 + 6}">${si(n, i + 1, "")}</text>`; }).join("")}`;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Izobarele în coordonatele volum și temperatură absolută și izocorele în coordonatele presiune și temperatură absolută sunt drepte care trec prin origine">${def("vt")}
  <g data-k="vt">${g(50, "T", "V", "p", "vt")}<text class="tx sm" x="80" y="268">${"p₁ &lt; p₂ &lt; p₃"}</text></g>
  <g data-k="pt">${g(400, "T", "p", "V", "vt")}<text class="tx sm" x="430" y="268">${"V₁ &lt; V₂ &lt; V₃"}</text></g></svg>`;
};

/* 1.7 Deducerea ecuației Clapeyron: două drumuri 1 → 2 */
F.t1clapeyron = () => {
  const x0 = 70, y0 = 250, P = (V, p) => [x0 + V, y0 - p];
  const [a1, a1p, a2p, a2] = [P(80, 70), P(360, 70), P(51, 110), P(229, 110)];
  const iz = (k) => curba1((x) => { const y = y0 - k / (x - x0); return y < 30 ? null : y; }, x0 + 34, 660, 3);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Două drumuri de la starea 1 la starea 2: încălzire izobară urmată de comprimare izotermă, sau comprimare izotermă urmată de încălzire izobară">${def("cl")}
  ${axe6("cl", x0, y0, 690, 22, "V", "p")}
  <path class="st2 dash" style="fill:none" d="${iz(5600)}"/><path class="st2 dash" style="fill:none" d="${iz(25200)}"/>
  <text class="tx it" x="650" y="${y0 - 5600 / 580 - 8}">${si("T", "1", "")}</text><text class="tx it" x="650" y="${y0 - 25200 / 580 - 8}">${si("T", "2", "")}</text>
  <line class="st4" x1="${a1[0]}" y1="${a1[1]}" x2="${a1p[0] - 8}" y2="${a1p[1]}" marker-end="url(#clb)"/>
  <path class="st4" style="fill:none" d="${curba1((x) => y0 - 25200 / (x - x0), a2[0], a1p[0], 3)}"/><line class="st4" x1="${a2[0] + 40}" y1="${y0 - 25200 / (a2[0] + 40 - x0)}" x2="${a2[0] + 30}" y2="${y0 - 25200 / (a2[0] + 30 - x0)}" marker-end="url(#clb)"/>
  <path class="st5" style="fill:none" d="${curba1((x) => y0 - 5600 / (x - x0), a2p[0], a1[0], 1)}"/><line class="st5" x1="${x0 + 62}" y1="${y0 - 5600 / 62}" x2="${x0 + 58}" y2="${y0 - 5600 / 58}" marker-end="url(#clr)"/>
  <line class="st5" x1="${a2p[0]}" y1="${a2p[1]}" x2="${a2[0] - 8}" y2="${a2[1]}" marker-end="url(#clr)"/>
  <g data-k="1">${pct1(...a1)}<text class="tx" x="${a1[0] + 8}" y="${a1[1] + 24}">1</text></g>
  <g data-k="1p">${pct1(...a1p)}<text class="tx" x="${a1p[0] + 8}" y="${a1p[1] + 24}">1′</text></g>
  <g data-k="2p">${pct1(...a2p)}<text class="tx" x="${a2p[0] - 26}" y="${a2p[1] - 10}">2′</text></g>
  <g data-k="2">${pct1(...a2)}<text class="tx" x="${a2[0] + 4}" y="${a2[1] - 12}">2</text></g></svg>`;
};

/* 1.8 Transformările simple în trei sisteme de coordonate */
F.t1trei = () => {
  const ax = (x0, ex, ey) => axe6("tr", x0, 250, x0 + 200, 58, ex, ey);
  const lg = (x, y, c, t) => `<line class="${c}" style="stroke-width:3" x1="${x}" y1="${y}" x2="${x + 30}" y2="${y}"/><text class="tx sm" x="${x + 38}" y="${y + 5}">${t}</text>`;
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Izoterma, izobara și izocora în coordonatele p V, V T și p T">${def("tr")}
  <g data-k="pv">${ax(30, "V", "p")}<path class="st5" style="fill:none" d="${curba1((x) => { const y = 250 - 5200 / (x - 30); return y < 70 ? null : y; }, 60, 225, 2)}"/>
    <line class="st4" x1="40" y1="150" x2="220" y2="150"/><line class="st1" style="stroke-width:2.5" x1="140" y1="248" x2="140" y2="70"/><text class="tx" x="130" y="40" text-anchor="middle">p, V</text></g>
  <g data-k="vt">${ax(270, "T", "V")}<line class="st5" x1="380" y1="248" x2="380" y2="70"/><line class="st4" x1="270" y1="250" x2="460" y2="80"/><line class="st1" style="stroke-width:2.5" x1="272" y1="170" x2="460" y2="170"/><text class="tx" x="370" y="40" text-anchor="middle">V, T</text></g>
  <g data-k="pt">${ax(510, "T", "p")}<line class="st5" x1="620" y1="248" x2="620" y2="70"/><line class="st4" x1="512" y1="170" x2="700" y2="170"/><line class="st1" style="stroke-width:2.5" x1="510" y1="250" x2="700" y2="80"/><text class="tx" x="610" y="40" text-anchor="middle">p, T</text></g>
  ${lg(70, 284, "st5", "izotermă")}${lg(290, 284, "st4", "izobară")}${lg(500, 284, "st1", "izocoră")}</svg>`;
};

/* 1.8 Un ciclu în p, T și același ciclu în p, V */
F.t1ciclu = () => {
  /* T₁ = 300 K, T₂ = 600 K, p₁ = 1, p₂ = 2, p₃ = 4 (unități arbitrare); V = T/p */
  const A = (T, p) => [60 + T * 0.42, 250 - p * 52], B = (V, p) => [420 + V * 0.85, 250 - p * 52];
  const [a1, a2, a3, a4] = [A(300, 1), A(600, 2), A(600, 4), A(300, 4)], [b1, b2, b3, b4] = [B(300, 1), B(300, 2), B(150, 4), B(75, 4)];
  const hip = (T, V1, V2) => curba1((x) => 250 - (T / ((x - 420) / 0.85)) * 52, Math.min(V1, V2), Math.max(V1, V2), 2);
  const sag = (T, V1, V2) => { const P1 = B(V1, T / V1), P2 = B(V2, T / V2); return `<line class="st5" style="stroke-width:3" x1="${P1[0]}" y1="${P1[1]}" x2="${P2[0]}" y2="${P2[1]}" marker-end="url(#cir)"/>`; };
  const sg = (a, b, c) => `<line class="${c}" style="stroke-width:3" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" marker-end="url(#ci${c === "st5" ? "r" : "b"})"/>`;
  const et = (p, t, dx = 8, dy = -10) => `${pct1(...p)}<text class="tx" x="${p[0] + dx}" y="${p[1] + dy}">${t}</text>`;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Ciclul format din încălzire izocoră, comprimare izotermă, răcire izobară și destindere izotermă, desenat în coordonatele p T și p V">${def("ci")}
  ${axe6("ci", 60, 250, 340, 22, "T", "p")}${axe6("ci", 420, 250, 700, 22, "V", "p")}
  <line class="st2 dash" x1="60" y1="250" x2="${a1[0]}" y2="${a1[1]}"/>
  <g data-k="12">${sg(a1, a2, "st4")}</g><g data-k="23">${sg(a2, a3, "st5")}</g><g data-k="34">${sg(a3, a4, "st4")}</g>${sg(a4, a1, "st5")}
  ${et(a1, "1", 10, 18)}${et(a2, "2", 10, 6)}${et(a3, "3", 10, -8)}${et(a4, "4", -22, -8)}
  <g data-k="pv">${sg(b1, b2, "st4")}<path class="st5" style="fill:none;stroke-width:3" d="${hip(600, b3[0], b2[0])}"/>${sg(b3, b4, "st4")}<path class="st5" style="fill:none;stroke-width:3" d="${hip(300, b4[0], b1[0])}"/>
    ${sag(600, 215, 205)}${sag(300, 150, 160)}${et(b1, "1", 10, 18)}${et(b2, "2", 10, 6)}${et(b3, "3", 8, -10)}${et(b4, "4", -22, -8)}</g></svg>`;
};


/* ===================== Capitolul II: bazele termodinamicii ===================== */
const gaz2 = (x0, y0, x1, y1, n = 10, sd = 7) => { let s = "", r = sd; for (let i = 0; i < n; i++) { r = (r * 9301 + 49297) % 233280; const x = x0 + 10 + (r / 233280) * (x1 - x0 - 20); r = (r * 9301 + 49297) % 233280; const y = y0 + 10 + (r / 233280) * (y1 - y0 - 20); s += mol1(x.toFixed(0), y.toFixed(0), 6); } return s; };
const hip2 = (x0, y0, k, xa, xb, ymin = 24) => curba1((x) => { const y = y0 - k / (x - x0); return y < ymin ? null : y; }, xa, xb, 2);
const adi2 = (x0, y0, V1, p1, xa, xb, g = 5 / 3, ymin = 24) => curba1((x) => { const y = y0 - p1 * Math.pow(V1 / (x - x0), g); return y < ymin ? null : y; }, xa, xb, 2);

/* 2.1 Două drumuri între aceleași stări */
F.t2stari = () => {
  const x0 = 80, y0 = 250;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Gazul trece din starea 1 în starea 2 pe două drumuri diferite; stările se află pe izotermele T1 și T2, deci variația energiei interne este aceeași">${def("sa")}
  ${axe6("sa", x0, y0, 690, 22, "V", "p")}
  <path class="st2 dash" style="fill:none" d="${hip2(x0, y0, 5500, 105, 680)}"/><path class="st2 dash" style="fill:none" d="${hip2(x0, y0, 70400, 400, 680)}"/>
  <text class="tx it" x="662" y="232">${si("T", "1", "")}</text><text class="tx it" x="662" y="127">${si("T", "2", "")}</text>
  <g data-k="a"><path class="st5" style="fill:none;stroke-width:3" d="M190 200 Q 230 60 512 88" marker-end="url(#sar)"/><text class="tx it c5" x="246" y="96">a</text></g>
  <g data-k="b"><path class="st4" style="fill:none;stroke-width:3" d="M190 200 Q 480 235 516 98" marker-end="url(#sab)"/><text class="tx it c4" x="420" y="230">b</text></g>
  <g data-k="s1">${pct1(190, 200)}<text class="tx" x="204" y="236">1</text></g>
  <g data-k="s2">${pct1(520, 90)}<text class="tx" x="530" y="122">2</text></g></svg>`;
};

/* 2.2 Lucrul gazului la ridicarea pistonului */
F.t2piston = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Gazul din cilindru ridică pistonul cu Δh; în graficul p(V) lucrul este aria dreptunghiului de sub izobară">${def("pi")}
  <g data-k="g"><path class="fl-w" d="M120 40 L120 250 L320 250 L320 40" style="fill:none"/><path class="st1" style="fill:none;stroke-width:3" d="M120 40 L120 250 L320 250 L320 40"/>
    <rect x="122" y="112" width="196" height="136" fill="#7cc4f0" opacity=".35"/>${gaz2(122, 112, 318, 248, 11, 3)}</g>
  <rect x="122" y="70" width="196" height="16" rx="3" fill="none" class="st2 dash"/>
  <rect x="122" y="96" width="196" height="16" rx="3" fill="#64748b"/>
  <g data-k="f">${fv("pi", "r", 220, 96, 220, 34)}<text class="tx it c5" x="236" y="72">F</text></g>
  <g data-k="dh"><line class="st1" x1="334" y1="78" x2="334" y2="104"/><line class="st1" x1="328" y1="78" x2="340" y2="78"/><line class="st1" x1="328" y1="104" x2="340" y2="104"/><text class="tx" x="344" y="96">Δh</text></g>
  ${axe6("pi", 440, 250, 700, 26, "V", "p")}
  <g data-k="gr"><rect x="500" y="130" width="140" height="120" fill="#f59e0b" opacity=".35"/><line class="st5" style="stroke-width:3" x1="500" y1="130" x2="640" y2="130"/>
    <line class="st2 dash" x1="500" y1="130" x2="500" y2="250"/><line class="st2 dash" x1="640" y1="130" x2="640" y2="250"/>
    <text class="tx" x="570" y="200" text-anchor="middle">L = pΔV</text><text class="tx it" x="500" y="272" text-anchor="middle">${si("V", "1", "")}</text><text class="tx it" x="640" y="272" text-anchor="middle">${si("V", "2", "")}</text><text class="tx it" x="430" y="137" text-anchor="end">p</text></g></svg>`;

/* 2.2 Lucrul ca arie sub grafic */
F.t2arie = () => {
  const f = (x) => 250 - 2.2e4 / (x - 330);
  let fasie = `<path d="M498 250 L498 ${f(498).toFixed(1)} L512 ${f(512).toFixed(1)} L512 250 Z" fill="#c2410c" opacity=".55"/>`;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="La presiune constantă lucrul este aria dreptunghiului; la presiune variabilă este aria de sub curbă, egală cu suma ariilor fâșiilor înguste">${def("ar")}
  ${axe6("ar", 60, 250, 340, 26, "V", "p")}${axe6("ar", 400, 250, 700, 26, "V", "p")}
  <text class="tx" x="200" y="22" text-anchor="middle">a)</text><text class="tx" x="550" y="22" text-anchor="middle">b)</text>
  <g data-k="a"><rect x="110" y="100" width="180" height="150" fill="#f59e0b" opacity=".35"/><line class="st5" style="stroke-width:3" x1="110" y1="100" x2="290" y2="100"/><text class="tx" x="200" y="226" text-anchor="middle">L = pΔV</text></g>
  <g data-k="b"><path d="M450 250 L${curba1(f, 450, 670, 4).slice(1)} L670 250 Z" fill="#f59e0b" opacity=".35"/><path class="st5" style="fill:none;stroke-width:3" d="${curba1(f, 450, 670, 2)}"/></g>
  <g data-k="f">${fasie}<text class="tx sm" x="505" y="272" text-anchor="middle">ΔV</text></g></svg>`;
};

/* 2.2 Lucrul depinde de drum */
F.t2drumuri = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Pe drumul 1a2 gazul se destinde la presiunea mai mare, deci lucrul, aria de sub grafic, este mai mare decât pe drumul 1b2">${def("dr")}
  ${axe6("dr", 80, 250, 690, 22, "V", "p")}
  <rect x="150" y="80" width="410" height="170" fill="#f59e0b" opacity=".18"/><rect x="150" y="200" width="410" height="50" fill="#2f86d6" opacity=".25"/>
  <g data-k="a"><line class="st5" style="stroke-width:3" x1="150" y1="80" x2="552" y2="80" marker-end="url(#drr)"/><line class="st5" style="stroke-width:3" x1="560" y1="80" x2="560" y2="192" marker-end="url(#drr)"/><text class="tx it c5" x="574" y="76">a</text></g>
  <g data-k="b"><line class="st4" style="stroke-width:3" x1="150" y1="80" x2="150" y2="192" marker-end="url(#drb)"/><line class="st4" style="stroke-width:3" x1="150" y1="200" x2="552" y2="200" marker-end="url(#drb)"/><text class="tx it c4" x="128" y="222">b</text></g>
  ${pct1(150, 80)}<text class="tx" x="130" y="74">1</text>${pct1(560, 200)}<text class="tx" x="572" y="222">2</text>
  <text class="tx sm" x="360" y="146" text-anchor="middle">L<tspan dy="5" font-size="10">1a2</tspan><tspan dy="-5"> &gt; L</tspan><tspan dy="5" font-size="10">1b2</tspan></text></svg>`;

/* 2.2 Lucrul pe un ciclu */
F.t2ciclu = () => {
  const cic = (x1, x2, ceas, k) => { const c = ceas ? "st5" : "st4", m = ceas ? "cir" : "cib";
    const ls = ceas ? [[x1, 70, x2 - 8, 70], [x2, 70, x2, 182], [x2, 190, x1 + 8, 190], [x1, 190, x1, 78]] : [[x1, 70, x1, 182], [x1, 190, x2 - 8, 190], [x2, 190, x2, 78], [x2, 70, x1 + 8, 70]];
    return `<g data-k="${k}"><rect x="${x1}" y="70" width="${x2 - x1}" height="120" fill="${ceas ? "#f59e0b" : "#2f86d6"}" opacity=".3"/>${ls.map(([a, b, c2, d]) => `<line class="${c}" style="stroke-width:3" x1="${a}" y1="${b}" x2="${c2}" y2="${d}" marker-end="url(#${m})"/>`).join("")}</g>`; };
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Ciclul parcurs în sensul acelor de ceasornic are lucrul pozitiv, egal cu aria închisă; parcurs în sens invers are lucrul negativ">${def("ci")}
  ${axe6("ci", 50, 250, 330, 26, "V", "p")}${axe6("ci", 400, 250, 690, 26, "V", "p")}
  <text class="tx" x="200" y="22" text-anchor="middle">a)</text><text class="tx" x="550" y="22" text-anchor="middle">b)</text>
  ${cic(100, 290, true, "a")}${cic(450, 640, false, "b")}
  <text class="tx" x="195" y="224" text-anchor="middle">L &gt; 0</text><text class="tx" x="545" y="224" text-anchor="middle">L &lt; 0</text></svg>`;
};

/* 2.3 Schimbul de căldură prin ciocnirile moleculelor */
F.t2schimb = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Un corp cald introdus într-un lichid rece; moleculele lui, care se mișcă mai repede, transmit energie moleculelor lichidului prin ciocniri">${def("sc")}
  <g data-k="b"><path class="st1" style="fill:none;stroke-width:3" d="M70 70 L70 260 L470 260 L470 70"/><rect x="72" y="110" width="396" height="148" fill="#7cc4f0" opacity=".45"/>${gaz2(72, 110, 220, 258, 7, 11)}${gaz2(380, 110, 468, 258, 4, 5)}
    <text class="tx" x="100" y="244">B</text></g>
  <g data-k="a"><rect x="250" y="90" width="120" height="110" rx="6" fill="#ef4444" opacity=".85"/><text class="tx" x="310" y="232" text-anchor="middle">A</text></g>
  <g data-k="q"><rect x="520" y="30" width="180" height="120" rx="10" class="fl-w"/><circle cx="575" cy="90" r="14" fill="#ef4444"/><circle cx="640" cy="90" r="12" fill="#2f86d6"/>
    <line class="st5" style="stroke-width:3" x1="545" y1="112" x2="560" y2="100" marker-end="url(#scr)"/><line class="st4" style="stroke-width:3" x1="655" y1="80" x2="680" y2="62" marker-end="url(#scb)"/>
    <text class="tx sm" x="610" y="170" text-anchor="middle">ciocnire</text></g>
  <line class="st2 dash" x1="370" y1="110" x2="520" y2="60"/></svg>`;

/* 2.4 Cum se împarte căldura în transformările simple */
F.t2bilant = () => {
  const col = (x, titlu, fu, fl, formula, k, adia) => {
    const w = 120, x1 = x - w / 2;
    const bara = adia ? `<rect x="${x1}" y="196" width="${w}" height="18" fill="#f59e0b" opacity=".85"/>`
      : `${fu ? `<rect x="${x1}" y="196" width="${w * fu}" height="18" fill="#2f86d6" opacity=".75"/>` : ""}${fl ? `<rect x="${x1 + w * fu}" y="196" width="${w * fl}" height="18" fill="#f59e0b" opacity=".85"/>` : ""}`;
    const q = adia ? `<text class="tx" x="${x}" y="72" text-anchor="middle">Q = 0</text>` : `<line class="st5" style="stroke-width:3" x1="${x}" y1="52" x2="${x}" y2="92" marker-end="url(#bir)"/><text class="tx it c5" x="${x + 12}" y="70">Q</text>`;
    return `<g data-k="${k}"><text class="tx" x="${x}" y="26" text-anchor="middle">${titlu}</text>${q}<rect x="${x - 50}" y="100" width="100" height="70" rx="8" fill="#7cc4f0" opacity=".45" stroke="#1b2a44" stroke-width="2"/>${bara}<text class="tx" x="${x}" y="244" text-anchor="middle">${formula}</text></g>`; };
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Izocoră: toată căldura mărește energia internă; izotermă: toată căldura devine lucru; izobară: o parte mărește energia internă, restul devine lucru; adiabatică: lucrul se face pe seama energiei interne">${def("bi")}
  ${col(115, "izocoră", 1, 0, "Q = ΔU", "v")}${col(281, "izotermă", 0, 1, "Q = L", "t")}${col(446, "izobară", 0.6, 0.4, "Q = ΔU + L", "p")}${col(612, "adiabatică", 0, 0, "L = −ΔU", "a", true)}
  <rect x="200" y="258" width="16" height="12" fill="#2f86d6" opacity=".75"/><text class="tx sm" x="222" y="269">ΔU</text><rect x="300" y="258" width="16" height="12" fill="#f59e0b" opacity=".85"/><text class="tx sm" x="322" y="269">L</text></svg>`;
};

/* 2.4 și 2.9 Adiabata și izoterma prin aceeași stare */
const adiaFig = (id, aria, extra) => () => {
  const x0 = 70, y0 = 250, V1 = 150, p1 = 190;
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="${aria}">${def(id)}
  ${axe6(id, x0, y0, 696, 22, "V", "p")}
  <g data-k="t"><path class="st4" style="fill:none;stroke-width:3" d="${hip2(x0, y0, V1 * p1, 196, 680)}"/><text class="tx sm c4" x="628" y="190">pV = const</text></g>
  <g data-k="a"><path class="st5" style="fill:none;stroke-width:3" d="${adi2(x0, y0, V1, p1, 206, 680)}"/><text class="tx sm c5" x="628" y="244">${"pV<tspan dy=\"-6\" font-size=\"11\">γ</tspan><tspan dy=\"6\"> = const</tspan>"}</text></g>
  <g data-k="s">${pct1(x0 + V1, y0 - p1)}<text class="tx" x="236" y="48">1</text></g>${extra || ""}</svg>`;
};
F.t2adiabata = adiaFig("ad", "Adiabata și izoterma care trec prin aceeași stare: la destindere presiunea scade mai repede pe adiabată");
F.t2poisson = adiaFig("po", "Ecuația lui Poisson: când volumul se dublează, pe izotermă presiunea scade de 2 ori, iar pe adiabată de 2 la puterea gama ori",
  `<line class="st2 dash" x1="220" y1="60" x2="220" y2="250"/><line class="st2 dash" x1="370" y1="155" x2="370" y2="250"/>${pct1(370, 155)}${pct1(370, 190)}
  <text class="tx it" x="220" y="272" text-anchor="middle">${si("V", "1", "")}</text><text class="tx it" x="370" y="272" text-anchor="middle">${"2<tspan>V</tspan>"}<tspan dy="6" font-size="15">1</tspan></text>`);

/* 2.5 Calorimetrul și vasul Dewar */
F.t2calorimetru = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Calorimetrul: vasul interior cu apă pe suporturi termoizolante în vasul exterior, capacul, termometrul și agitatorul; alături, vasul Dewar cu pereți dubli și vid între ei">${def("ca")}
  <g data-k="v2"><path class="st1" style="fill:#e2e8f0;stroke-width:3" d="M70 92 L70 262 L330 262 L330 92 Z"/></g>
  <rect x="136" y="244" width="14" height="16" fill="#9a6b3f"/><rect x="250" y="244" width="14" height="16" fill="#9a6b3f"/>
  <g data-k="v1"><path class="st1" style="fill:#f8fafc;stroke-width:2.5" d="M120 100 L120 244 L280 244 L280 100"/><rect x="122" y="140" width="156" height="102" fill="#7cc4f0" opacity=".6"/></g>
  <rect x="62" y="80" width="276" height="16" rx="4" fill="#64748b"/>
  <g data-k="a"><line class="st1" style="stroke-width:3" x1="173" y1="18" x2="173" y2="226"/><rect x="146" y="224" width="56" height="6" rx="3" fill="#334155"/></g>
  <g data-k="t"><rect x="284" y="20" width="12" height="190" rx="6" fill="#f8fafc" class="st1"/><circle cx="290" cy="214" r="10" fill="#ef4444"/><rect x="287" y="120" width="6" height="92" fill="#ef4444"/></g>
  <g data-k="d"><path d="M480 34 L480 248 Q480 262 494 262 L626 262 Q640 262 640 248 L640 34" fill="none" stroke="#94a3b8" stroke-width="10"/>
    <path d="M500 34 L500 236 Q500 244 508 244 L612 244 Q620 244 620 236 L620 34" fill="none" stroke="#94a3b8" stroke-width="6"/>
    <rect x="503" y="150" width="114" height="91" fill="#ef4444" opacity=".35"/><text class="tx sm" x="560" y="276" text-anchor="middle">vasul Dewar</text><text class="tx sm" x="660" y="120">vid</text><line class="st2" x1="656" y1="116" x2="632" y2="116"/></g></svg>`;

/* 2.6 Schema motorului termic */
F.t2motor = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Schema motorului termic: corpul de lucru primește căldura Q1 de la încălzitor, efectuează lucrul L și cedează căldura Q2 răcitorului">${def("mo")}
  <g data-k="i"><rect x="160" y="14" width="400" height="46" rx="8" fill="#ef4444" opacity=".8"/><text class="tx" x="175" y="44">încălzitor, ${"T₁"}</text></g>
  <g data-k="c"><rect x="200" y="108" width="320" height="64" rx="32" fill="#7cc4f0" opacity=".6" stroke="#1b2a44" stroke-width="2"/><text class="tx" x="218" y="146">corp de lucru</text></g>
  <g data-k="r"><rect x="160" y="220" width="400" height="46" rx="8" fill="#2f86d6" opacity=".8"/><text class="tx" x="175" y="250">răcitor, ${"T₂"}</text></g>
  <line class="st5" style="stroke-width:4" x1="360" y1="62" x2="360" y2="102" marker-end="url(#mor)"/><text class="tx it c5" x="378" y="90">${si("Q", "1", "c5")}</text>
  <line class="st4" style="stroke-width:4" x1="360" y1="174" x2="360" y2="214" marker-end="url(#mob)"/><text class="tx it c4" x="378" y="200">${si("Q", "2", "c4")}</text>
  <g data-k="l"><line class="st1" style="stroke-width:4" x1="522" y1="140" x2="582" y2="140" marker-end="url(#mok)"/><text class="tx" x="640" y="190" text-anchor="middle">${"L = Q₁ − Q₂"}</text></g></svg>`;

/* 2.7 Ciclul Carnot */
F.t2carnot = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Ciclul Carnot: destindere izotermă la T1, destindere adiabatică, comprimare izotermă la T2 și comprimare adiabatică">${def("cn")}
  ${axe6("cn", 70, 250, 696, 22, "V", "p")}
  <g data-k="l"><path d="M170 50 Q 220 110 340 125 Q 420 200 610 215 Q 380 212 280 180 Q 200 170 170 50 Z" fill="#f59e0b" opacity=".3"/></g>
  <g data-k="a"><path class="st5" style="fill:none;stroke-width:3" d="M170 50 Q 220 110 334 124" marker-end="url(#cnr)"/><text class="tx it c5" x="232" y="72">${si("T", "1", "c5")}</text></g>
  <g data-k="b"><path class="st1" style="fill:none;stroke-width:3" d="M340 125 Q 420 200 602 214" marker-end="url(#cnk)"/></g>
  <g data-k="c"><path class="st4" style="fill:none;stroke-width:3" d="M610 215 Q 380 212 288 182" marker-end="url(#cnb)"/><text class="tx it c4" x="520" y="240">${si("T", "2", "c4")}</text></g>
  <g data-k="d"><path class="st1" style="fill:none;stroke-width:3" d="M280 180 Q 200 170 171 58" marker-end="url(#cnk)"/></g>
  ${pct1(170, 50)}<text class="tx" x="152" y="46" text-anchor="end">1</text>${pct1(340, 125)}<text class="tx" x="350" y="114">2</text>${pct1(610, 215)}<text class="tx" x="622" y="210">3</text>${pct1(280, 180)}<text class="tx" x="262" y="204" text-anchor="end">4</text>
  <line class="st5" style="stroke-width:3" x1="360" y1="52" x2="290" y2="96" marker-end="url(#cnr)"/><text class="tx it c5" x="366" y="52">${si("Q", "1", "c5")}</text>
  <line class="st4" style="stroke-width:3" x1="440" y1="210" x2="440" y2="246" marker-end="url(#cnb)"/><text class="tx it c4" x="452" y="246">${si("Q", "2", "c4")}</text></svg>`;

/* 2.8 Efectul de seră */
F.t2sera = () => {
  const val = (x1, y1, x2, y2) => { const n = 8, dx = (x2 - x1) / n, dy = (y2 - y1) / n, L = Math.hypot(dx, dy), ox = -dy / L * 6, oy = dx / L * 6; let d = `M${x1} ${y1}`; for (let i = 1; i <= n; i++) d += ` Q ${(x1 + dx * (i - 0.5) + (i % 2 ? ox : -ox)).toFixed(1)} ${(y1 + dy * (i - 0.5) + (i % 2 ? oy : -oy)).toFixed(1)} ${(x1 + dx * i).toFixed(1)} ${(y1 + dy * i).toFixed(1)}`; return d; };
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Efectul de seră: lumina Soarelui trece prin atmosferă și încălzește Pământul; o parte din radiația infraroșie a Pământului este reținută de gazele cu efect de seră și întoarsă spre suprafață, iar o parte pleacă în spațiu">${def("se")}
  <g data-k="p"><rect x="0" y="215" width="720" height="65" fill="#65a30d" opacity=".55"/><text class="tx" x="700" y="268" text-anchor="end">Pământul</text></g>
  <g data-k="g"><rect x="0" y="90" width="720" height="50" fill="#94a3b8" opacity=".35"/><text class="tx sm" x="560" y="120" text-anchor="middle">${"CO₂, H₂O, CH₄"}</text></g>
  <g data-k="s"><circle cx="50" cy="40" r="28" fill="#f59e0b"/><line style="stroke:#f59e0b;stroke-width:4" x1="86" y1="56" x2="224" y2="206" marker-end="url(#sek)"/><line style="stroke:#f59e0b;stroke-width:4" x1="96" y1="44" x2="300" y2="206" marker-end="url(#sek)"/>
    <text class="tx" x="50" y="96" text-anchor="middle">Soarele</text></g>
  <path class="st5" style="fill:none;stroke-width:3" d="${val(330, 212, 380, 146)}"/><line class="st5" style="stroke-width:3" x1="384" y1="140" x2="420" y2="200" marker-end="url(#ser)"/>
  <path class="st5" style="fill:none;stroke-width:3" d="${val(440, 212, 480, 146)}"/><line class="st5" style="stroke-width:3" x1="484" y1="140" x2="512" y2="200" marker-end="url(#ser)"/>
  <g data-k="o"><path class="st5" style="fill:none;stroke-width:3" d="${val(520, 212, 600, 30)}"/><line class="st5" style="stroke-width:3" x1="600" y1="30" x2="606" y2="18" marker-end="url(#ser)"/></g></svg>`;
};

/* 2.10 Schema mașinii frigorifice */
F.t2frigider = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Schema mașinii frigorifice: agentul preia căldura Q2 de la corpul rece, primește lucrul L′ al compresorului și cedează căldura Q1 corpului cald">${def("fr")}
  <g data-k="c"><rect x="160" y="14" width="400" height="46" rx="8" fill="#ef4444" opacity=".8"/><text class="tx" x="175" y="44">corp cald, ${"T₁"}</text></g>
  <g data-k="a"><rect x="200" y="108" width="320" height="64" rx="32" fill="#7cc4f0" opacity=".6" stroke="#1b2a44" stroke-width="2"/><text class="tx" x="218" y="146">agent frigorific</text></g>
  <g data-k="r"><rect x="160" y="220" width="400" height="46" rx="8" fill="#2f86d6" opacity=".8"/><text class="tx" x="175" y="250">corp rece, ${"T₂"}</text></g>
  <line class="st5" style="stroke-width:4" x1="360" y1="106" x2="360" y2="66" marker-end="url(#frr)"/><text class="tx it c5" x="378" y="92">${si("Q", "1", "c5")}</text>
  <line class="st4" style="stroke-width:4" x1="360" y1="218" x2="360" y2="178" marker-end="url(#frb)"/><text class="tx it c4" x="378" y="204">${si("Q", "2", "c4")}</text>
  <g data-k="l"><line class="st1" style="stroke-width:4" x1="60" y1="140" x2="192" y2="140" marker-end="url(#frk)"/><text class="tx it" x="62" y="124">L′</text></g>
  <text class="tx" x="640" y="146" text-anchor="middle">${"Q₁ = Q₂ + L′"}</text></svg>`;

/* 2.11 Sensul natural al schimbului de căldură */
F.t2ireversibil = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Căldura trece de la sine de la corpul cald la corpul rece; de la corpul rece la cel cald trece numai într-o mașină frigorifică, cu ajutorul lucrului exterior">${def("ir")}
  <g data-k="c"><rect x="60" y="60" width="140" height="110" rx="10" fill="#ef4444" opacity=".8"/><text class="tx" x="130" y="88" text-anchor="middle">${"T₁"}</text><text class="tx" x="130" y="152" text-anchor="middle">cald</text></g>
  <g data-k="r"><rect x="520" y="60" width="140" height="110" rx="10" fill="#2f86d6" opacity=".8"/><text class="tx" x="590" y="88" text-anchor="middle">${"T₂"}</text><text class="tx" x="590" y="152" text-anchor="middle">rece</text></g>
  <g data-k="n"><line class="st5" style="stroke-width:4" x1="210" y1="80" x2="510" y2="80" marker-end="url(#irr)"/><text class="tx sm" x="360" y="118" text-anchor="middle">de la sine</text></g>
  <g data-k="i"><line class="st4 dash" style="stroke-width:3" x1="590" y1="174" x2="590" y2="207"/><line class="st4 dash" style="stroke-width:3" x1="590" y1="207" x2="420" y2="207"/><rect x="300" y="186" width="120" height="44" rx="8" fill="#7cc4f0" opacity=".6" stroke="#1b2a44" stroke-width="2"/>
    <line class="st4 dash" style="stroke-width:3" x1="300" y1="207" x2="130" y2="207"/><line class="st4" style="stroke-width:3" x1="130" y1="207" x2="130" y2="180" marker-end="url(#irb)"/>
    <line class="st1" style="stroke-width:3" x1="360" y1="262" x2="360" y2="236" marker-end="url(#irk)"/><text class="tx it" x="372" y="262">L′</text></g></svg>`;

/* ===================== Capitolul III: lichide și solide ===================== */
const rnd3 = (s) => { let r = s; return () => { r = (r * 9301 + 49297) % 233280; return r / 233280; }; };
const hex3 = (cx, cy, R, f) => { let d = ""; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; const [x, y] = f(cx + R * Math.cos(a), cy + R * Math.sin(a)); d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; } return d + "Z"; };

/* 3.1 Cristal, lichid, gaz */
F.t3ordine = () => {
  const r = rnd3(11); let cr = "", li = "", gz = "";
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) cr += mol1(46 + 32 * i, 70 + 32 * j, 11);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const ord = Math.abs(i - 2.5) < 1.6 && Math.abs(j - 1.5) < 1.6;
    const dx = ord ? 0 : (r() - 0.5) * 12, dy = ord ? 0 : (r() - 0.5) * 12;
    li += mol1((278 + 32 * i + dx).toFixed(0), (70 + 32 * j + dy + (j % 2 && !ord ? 6 : 0)).toFixed(0), 11);
  }
  for (let k = 0; k < 9; k++) gz += mol1((506 + r() * 176).toFixed(0), (66 + r() * 176).toFixed(0), 11);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="În cristal moleculele formează o rețea regulată, în lichid sunt la fel de apropiate, dar ordonate doar local, iar în gaz sunt rare și așezate dezordonat">
  <g data-k="s"><rect class="fl-w" x="24" y="48" width="208" height="200" rx="12"/>${cr}</g>
  <g data-k="l"><rect class="fl-w" x="256" y="48" width="208" height="200" rx="12"/>${li}</g>
  <g data-k="o"><circle class="st5 dash" style="fill:none" cx="360" cy="118" r="58"/></g>
  <g data-k="g"><rect class="fl-w" x="488" y="48" width="208" height="200" rx="12"/>${gz}</g>
  <text class="tx" x="128" y="272" text-anchor="middle">cristal</text><text class="tx" x="360" y="272" text-anchor="middle">lichid</text><text class="tx" x="592" y="272" text-anchor="middle">gaz</text></svg>`;
};

/* 3.2 Stratul superficial */
F.t3strat = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Molecula D din interiorul lichidului este atrasă la fel în toate direcțiile; moleculele B și C din stratul superficial sunt atrase spre interior">${def("ss")}
  <rect x="30" y="100" width="580" height="170" fill="#7cc4f0" opacity=".35"/>
  <line class="st1" style="stroke-width:2" x1="30" y1="100" x2="610" y2="100"/>
  <g data-k="st"><line class="st2 dash" x1="30" y1="140" x2="610" y2="140"/><line class="st1" style="stroke-width:2" x1="630" y1="100" x2="630" y2="140"/><line class="st1" style="stroke-width:2" x1="622" y1="100" x2="638" y2="100"/><line class="st1" style="stroke-width:2" x1="622" y1="140" x2="638" y2="140"/><text class="tx it" x="644" y="128">${si("r", "m", "")}</text></g>
  <text class="tx sm" x="40" y="62">gaz</text><text class="tx sm" x="40" y="258">lichid</text>
  <g data-k="d"><circle class="st2 dash" style="fill:none" cx="200" cy="205" r="44"/>${mol1(200, 205, 9)}
    ${fv("ss", "b", 200, 205, 200, 167)}${fv("ss", "b", 200, 205, 200, 243)}${fv("ss", "b", 200, 205, 162, 205)}${fv("ss", "b", 200, 205, 238, 205)}<text class="tx" x="214" y="226">D</text></g>
  <g data-k="b"><path class="st2 dash" style="fill:none" d="M336 100 A44 44 0 0 0 424 100"/><path class="st2 dash" style="fill:none;opacity:.5" d="M336 100 A44 44 0 0 1 424 100"/>${mol1(380, 100, 9)}
    ${fv("ss", "r", 380, 100, 380, 172)}${fv("ss", "b", 380, 100, 380, 76)}<text class="tx it c5" x="392" y="168">${si("F", "i", "c5")}</text><text class="tx it c4" x="392" y="80">${si("F", "a", "c4")}</text><text class="tx" x="348" y="90">B</text></g>
  <g data-k="c"><circle class="st2 dash" style="fill:none" cx="520" cy="122" r="44"/>${mol1(520, 122, 9)}${fv("ss", "r", 520, 122, 520, 166)}<text class="tx it c5" x="532" y="168">${si("F", "i", "c5")}</text><text class="tx" x="490" y="128">C</text></g></svg>`;

/* 3.2 Pelicula pe cadru */
F.t3cadru = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Pelicula de lichid de pe cadru trage latura mobilă de lungime l spre ea; pentru echilibru se aplică forța F în sens opus">${def("cd")}
  <g data-k="p"><rect x="120" y="62" width="350" height="156" fill="#7cc4f0" opacity=".35"/></g>
  <path class="st1" style="fill:none;stroke-width:4" d="M560 60 L120 60 L120 220 L560 220"/>
  <line class="st2 dash" x1="430" y1="52" x2="430" y2="228"/>
  <g data-k="l"><rect x="466" y="50" width="8" height="180" rx="3" class="fl-k"/><text class="tx it" x="482" y="88">l</text></g>
  <g data-k="f">${fv("cd", "r", 470, 112, 400, 112)}${fv("cd", "r", 470, 170, 400, 170)}<text class="tx it c5" x="404" y="102">${si("F", "s", "c5")}</text><text class="tx it c5" x="404" y="160">${si("F", "s", "c5")}</text>
    ${fv("cd", "b", 474, 141, 560, 141)}<text class="tx it c4" x="566" y="148">F = 2${si("F", "s", "c4")}</text></g>
  <g data-k="x"><line class="st1" style="stroke-width:2" x1="430" y1="246" x2="470" y2="246"/><line class="st1" style="stroke-width:2" x1="430" y1="238" x2="430" y2="254"/><line class="st1" style="stroke-width:2" x1="470" y1="238" x2="470" y2="254"/><text class="tx" x="450" y="274" text-anchor="middle">Δx</text></g></svg>`;

/* 3.2 Menisc concav și convex */
F.t3menisc = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Lângă perete forța de adeziune Fa și forța de coeziune Fc dau o rezultantă F; dacă Fa este mai mare, meniscul este concav, dacă este mai mică, meniscul este convex">${def("mn")}
  <rect x="40" y="30" width="14" height="210" fill="#cbd5e1" stroke="#1b2a44" stroke-width="2"/>
  <path d="M54 40 Q 80 150 200 150 L320 150 L320 240 L54 240 Z" fill="#7cc4f0" opacity=".4"/><path class="st1" style="fill:none;stroke-width:2" d="M54 40 Q 80 150 200 150 L320 150"/>
  ${mol1(111, 128, 8)}
  <g data-k="fa1">${fv("mn", "b", 111, 128, 60, 128)}<text class="tx it c4" x="62" y="154">${si("F", "a", "c4")}</text></g>
  <g data-k="fc1">${fv("mn", "r", 111, 128, 146, 163)}<text class="tx it c5" x="150" y="184">${si("F", "c", "c5")}</text></g>
  ${fv("mn", "k", 111, 128, 86, 168)}<text class="tx it" x="72" y="194">F</text>
  <rect x="400" y="30" width="14" height="210" fill="#cbd5e1" stroke="#1b2a44" stroke-width="2"/>
  <path d="M414 150 Q 432 112 520 110 L680 110 L680 240 L414 240 Z" fill="#9ca3af" opacity=".55"/><path class="st1" style="fill:none;stroke-width:2" d="M414 150 Q 432 112 520 110 L680 110"/>
  ${mol1(442, 126, 8)}
  <g data-k="fa2">${fv("mn", "b", 442, 126, 424, 126)}<text class="tx it c4" x="420" y="104">${si("F", "a", "c4")}</text></g>
  <g data-k="fc2">${fv("mn", "r", 442, 126, 476, 160)}<text class="tx it c5" x="482" y="170">${si("F", "c", "c5")}</text></g>
  ${fv("mn", "k", 442, 126, 458, 164)}<text class="tx it" x="440" y="192">F</text>
  <g data-k="a"><text class="tx" x="180" y="270" text-anchor="middle">a) ${si("F", "a", "")} &gt; ${si("F", "c", "")}: menisc concav</text></g>
  <g data-k="b"><text class="tx" x="545" y="270" text-anchor="middle">b) ${si("F", "a", "")} &lt; ${si("F", "c", "")}: menisc convex</text></g></svg>`;

/* 3.2 Tubul capilar */
F.t3capilar = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Apa urcă într-un tub capilar de sticlă cu înălțimea h, iar mercurul coboară sub nivelul din vas">${def("cp")}
  <g data-k="a"><path d="M40 196 L320 196 L320 250 L40 250 Z" fill="#7cc4f0" opacity=".4"/><path class="st1" style="fill:none;stroke-width:3" d="M40 150 L40 250 L320 250 L320 150"/>
    <path d="M171 96 Q 180 112 189 96 L189 196 L171 196 Z" fill="#7cc4f0" opacity=".55"/>
    <line class="st1" style="stroke-width:2" x1="168" y1="40" x2="168" y2="236"/><line class="st1" style="stroke-width:2" x1="192" y1="40" x2="192" y2="236"/></g>
  <g data-k="h"><line class="st5" style="stroke-width:2" x1="214" y1="104" x2="214" y2="196"/><line class="st5" style="stroke-width:2" x1="206" y1="104" x2="222" y2="104"/><line class="st5" style="stroke-width:2" x1="206" y1="196" x2="222" y2="196"/><text class="tx it c5" x="226" y="156">h</text></g>
  <g data-k="b"><path d="M400 150 L680 150 L680 250 L400 250 Z" fill="#9ca3af" opacity=".6"/><path class="st1" style="fill:none;stroke-width:3" d="M400 110 L400 250 L680 250 L680 110"/>
    <rect x="532" y="150" width="16" height="50" fill="#ffffff"/><path d="M531 210 Q 540 192 549 210 L549 250 L531 250 Z" fill="#9ca3af"/>
    <line class="st1" style="stroke-width:2" x1="528" y1="40" x2="528" y2="236"/><line class="st1" style="stroke-width:2" x1="552" y1="40" x2="552" y2="236"/>
    <line class="st5" style="stroke-width:2" x1="572" y1="150" x2="572" y2="200"/><line class="st5" style="stroke-width:2" x1="564" y1="150" x2="580" y2="150"/><line class="st5" style="stroke-width:2" x1="564" y1="200" x2="580" y2="200"/><text class="tx it c5" x="584" y="182">h</text></g>
  <text class="tx" x="180" y="274" text-anchor="middle">a) apă, tub de sticlă</text><text class="tx" x="540" y="274" text-anchor="middle">b) mercur, tub de sticlă</text></svg>`;

/* 3.3 Celula elementară NaCl */
F.t3retea = () => {
  const P = (i, j, k) => [200 + 80 * i + 40 * k, 240 - 80 * j - 30 * k];
  let lin = "", ion = [];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
    const seg = (p, q) => { lin += `<line class="st2" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; };
    seg(P(0, a, b), P(2, a, b)); seg(P(a, 0, b), P(a, 2, b)); seg(P(a, b, 0), P(a, b, 2));
  }
  for (let k = 2; k >= 0; k--) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) ion.push([P(i, j, k), (i + j + k) % 2 === 0]);
  const ioni = ion.map(([p, cl]) => cl ? `<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="#16a34a" stroke="#1b2a44" stroke-width="1.5"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#f59e0b" stroke="#1b2a44" stroke-width="1.5"/>`);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Celula elementară cubică a clorurii de sodiu: ionii mari de clor și ionii mici de sodiu se alternează în noduri">${lin}
  <g data-k="cl">${ioni.filter((_, n) => ion[n][1]).join("")}<circle cx="540" cy="110" r="15" fill="#16a34a" stroke="#1b2a44" stroke-width="1.5"/><text class="tx" x="566" y="116">Cl⁻ (clor)</text></g>
  <g data-k="na">${ioni.filter((_, n) => !ion[n][1]).join("")}<circle cx="540" cy="160" r="8" fill="#f59e0b" stroke="#1b2a44" stroke-width="1.5"/><text class="tx" x="566" y="166">Na⁺ (sodiu)</text></g>
  <g data-k="a"><line class="st5" style="stroke-width:2" x1="200" y1="266" x2="360" y2="266"/><line class="st5" style="stroke-width:2" x1="200" y1="258" x2="200" y2="274"/><line class="st5" style="stroke-width:2" x1="360" y1="258" x2="360" y2="274"/><text class="tx it c5" x="280" y="260" text-anchor="middle">a</text></g></svg>`;
};

/* 3.3 Cuarț cristalin și sticlă de cuarț */
F.t3amorf = () => {
  const R = 22, dx = R * Math.sqrt(3), dy = R * 1.5;
  const noise = (x, y) => { const h = Math.sin(Math.round(x) * 12.9898 + Math.round(y) * 78.233) * 43758.5453; return h - Math.floor(h) - 0.5; };
  let a = "", b = "", va = new Set(), vb = new Set();
  for (let row = 0; row < 5; row++) for (let col = 0; col < 6; col++) {
    const cx = 52 + col * dx + (row % 2 ? dx / 2 : 0), cy = 58 + row * dy;
    a += `<path class="st1" style="fill:none;stroke-width:2" d="${hex3(cx, cy, R, (x, y) => { va.add(x.toFixed(0) + "," + y.toFixed(0)); return [x, y]; })}"/>`;
    const f = (x, y) => { const k = (x + 360).toFixed(0) + "," + y.toFixed(0); const p = [x + 360 + noise(x, y) * 16, y + noise(y, x) * 16]; vb.add(p[0].toFixed(0) + "," + p[1].toFixed(0)); return p; };
    b += `<path class="st1" style="fill:none;stroke-width:2" d="${hex3(cx, cy, R, f)}"/>`;
  }
  const at = (s) => [...s].map((k) => { const [x, y] = k.split(","); return mol1(x, y, 5, "#2563eb"); }).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="În cuarțul cristalin inelele de atomi se repetă regulat, iar în sticla de cuarț inelele sunt deformate și ordinea se păstrează doar local">
  <g data-k="a">${a}${at(va)}</g><g data-k="b">${b}${at(vb)}</g>
  <text class="tx" x="180" y="270" text-anchor="middle">a) cuarț cristalin</text><text class="tx" x="540" y="270" text-anchor="middle">b) sticlă de cuarț (amorfă)</text></svg>`;
};

/* 3.4 Diagrama alungirilor */
F.t3diagrama = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Diagrama alungirilor: pe porțiunea OA tensiunea este proporțională cu alungirea, B este limita de elasticitate, urmează curgerea, maximul este rezistența de rupere, iar în E bara se rupe">${def("dg")}
  ${axe6("dg", 70, 250, 690, 24, "ε", "σ")}
  <g data-k="oa"><line class="st4" style="stroke-width:3" x1="70" y1="250" x2="190" y2="112"/><text class="tx" x="198" y="130">A</text></g>
  <g data-k="b"><path class="st4" style="fill:none;stroke-width:3" d="M190 112 Q 202 98 222 96"/>${pct1(222, 96)}<text class="tx" x="216" y="86">B</text><line class="st2 dash" x1="70" y1="96" x2="222" y2="96"/><text class="tx it" x="24" y="102">${si("σ", "e", "")}</text></g>
  <g data-k="cd"><path class="st4" style="fill:none;stroke-width:3" d="M222 96 Q 260 88 300 92 L 380 94"/><text class="tx" x="296" y="82">C</text><text class="tx" x="376" y="84">D</text></g>
  <g data-k="r"><path class="st4" style="fill:none;stroke-width:3" d="M380 94 Q 470 50 560 58 Q 610 62 640 82"/>${pct1(560, 58)}<line class="st2 dash" x1="70" y1="58" x2="560" y2="58"/><text class="tx it" x="24" y="64">${si("σ", "r", "")}</text>
    <path class="st5" style="stroke-width:3" d="M632 74 L648 90 M648 74 L632 90"/><text class="tx" x="654" y="78">E</text></g>
  <text class="tx" x="56" y="270">O</text></svg>`;

/* 3.5 Anomalia apei */
F.t3anomalie = () => {
  const X = (t) => 100 + 54 * t, Y = (r) => 250 - (r - 999.65) / 0.35 * 190, rho = (t) => 999.972 - 0.00797 * (t - 4) ** 2;
  const c = curba1((x) => Y(rho((x - 100) / 54)), 100, 640, 4);
  const tic = [0, 2, 4, 6, 8, 10].map((t) => `<line class="st1" style="stroke-width:2" x1="${X(t)}" y1="250" x2="${X(t)}" y2="256"/><text class="tx sm" x="${X(t)}" y="272" text-anchor="middle">${t}</text>`).join("");
  const tiy = [999.7, 999.8, 999.9].map((r) => `<line class="st1" style="stroke-width:2" x1="74" y1="${Y(r).toFixed(1)}" x2="80" y2="${Y(r).toFixed(1)}"/><text class="tx sm" x="70" y="${(Y(r) + 5).toFixed(1)}" text-anchor="end">${String(r).replace(".", ",")}</text>`).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Graficul densității apei între 0 și 10 grade Celsius: densitatea crește până la 4 grade, apoi scade">${def("an")}
  ${axe6("an", 80, 250, 690, 24, "t, °C", "ρ, kg/m³")}${tic}${tiy}
  <g data-k="a"><path class="st4" style="fill:none;stroke-width:3" d="${curba1((x) => Y(rho((x - 100) / 54)), 100, X(4), 4)}"/></g>
  <g data-k="b"><path class="st5" style="fill:none;stroke-width:3" d="${curba1((x) => Y(rho((x - 100) / 54)), X(4), 640, 4)}"/></g>
  <g data-k="m">${pct1(X(4), Y(rho(4)).toFixed(1))}<line class="st2 dash" x1="${X(4)}" y1="${Y(rho(4)).toFixed(1)}" x2="${X(4)}" y2="250"/><text class="tx" x="${X(4) + 12}" y="${(Y(rho(4)) - 10).toFixed(1)}">1000 kg/m³</text></g></svg>`;
};

/* 3.6 Vaporii saturanți la comprimare */
F.t3saturat = () => {
  const vap = (x0, y0, x1, y1, n, sd) => { const r = rnd3(sd); let s = ""; for (let k = 0; k < n; k++) s += mol1((x0 + 8 + r() * (x1 - x0 - 16)).toFixed(0), (y0 + 8 + r() * (y1 - y0 - 16)).toFixed(0), 5, "#2563eb"); return s; };
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="La coborârea pistonului volumul vaporilor saturanți scade, o parte din ei condensează, iar presiunea rămâne aceeași">${def("sv")}
  <g data-k="a"><path class="st1" style="fill:none;stroke-width:3" d="M60 40 L60 250 L240 250 L240 40"/><rect x="62" y="200" width="176" height="48" fill="#7cc4f0" opacity=".5"/>${vap(62, 112, 238, 200, 12, 5)}
    <rect x="62" y="100" width="176" height="12" rx="3" fill="#64748b"/><rect x="144" y="40" width="12" height="60" fill="#64748b"/></g>
  <g data-k="b"><path class="st1" style="fill:none;stroke-width:3" d="M330 40 L330 250 L510 250 L510 40"/><rect x="332" y="194" width="176" height="54" fill="#7cc4f0" opacity=".5"/>${vap(332, 162, 508, 194, 6, 9)}
    <rect x="332" y="150" width="176" height="12" rx="3" fill="#64748b"/><rect x="414" y="40" width="12" height="110" fill="#64748b"/>${fv("sv", "r", 470, 70, 470, 140)}</g>
  <g data-k="m"><circle cx="620" cy="130" r="46" fill="#fff" stroke="#1b2a44" stroke-width="3"/><path class="st2" style="fill:none" d="M588 150 A36 36 0 1 1 652 150"/><line class="st5" style="stroke-width:3" x1="620" y1="130" x2="640" y2="102"/>${pct1(620, 130)}
    <text class="tx it" x="620" y="206" text-anchor="middle">${si("p", "s", "")}= const</text></g>
  <text class="tx" x="150" y="272" text-anchor="middle">a)</text><text class="tx" x="420" y="272" text-anchor="middle">b)</text></svg>`;
};

/* 3.7 Încălzirea gheții până la vapori */
F.t3incalzire = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Graficul temperaturii: gheața se încălzește până la 0 grade, se topește la temperatură constantă, apa se încălzește până la 100 de grade și fierbe la temperatură constantă">${def("ic")}
  ${axe6("ic", 70, 250, 690, 24, "τ", "t, °C")}
  <line class="st2 dash" x1="70" y1="190" x2="260" y2="190"/><text class="tx sm" x="62" y="195" text-anchor="end">0</text>
  <line class="st2 dash" x1="70" y1="70" x2="380" y2="70"/><text class="tx sm" x="62" y="75" text-anchor="end">100</text>
  <g data-k="ab"><line class="st4" style="stroke-width:3" x1="80" y1="232" x2="150" y2="190"/><text class="tx" x="84" y="226" text-anchor="end">A</text></g>
  <g data-k="bc"><line class="st5" style="stroke-width:3" x1="150" y1="190" x2="260" y2="190"/><text class="tx" x="146" y="180">B</text></g>
  <g data-k="cd"><line class="st4" style="stroke-width:3" x1="260" y1="190" x2="380" y2="70"/><text class="tx" x="266" y="210">C</text></g>
  <g data-k="de"><line class="st5" style="stroke-width:3" x1="380" y1="70" x2="640" y2="70"/><text class="tx" x="372" y="60">D</text><text class="tx" x="636" y="60">E</text></g></svg>`;

/* 3.7 Diagrama de stare a apei */
F.t3faze = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Diagrama de stare: curbele de topire, vaporizare și sublimare separă regiunile solidului, lichidului și gazului și se întâlnesc în punctul triplu; curba de vaporizare se termină în punctul critic">${def("fz")}
  ${axe6("fz", 70, 250, 690, 24, "T", "p")}
  <g data-k="c3"><path class="st4" style="fill:none;stroke-width:3" d="M90 246 Q 200 236 270 185"/></g>
  <path class="st5" style="fill:none;stroke-width:3" d="M270 185 Q 450 140 605 56"/>
  <g data-k="c1"><path class="st1" style="fill:none;stroke-width:3" d="M270 185 Q 255 110 232 30"/></g>
  <g data-k="t">${pct1(270, 185)}</g><g data-k="k">${pct1(605, 56)}<text class="tx" x="616" y="50">K</text></g>
  <text class="tx" x="130" y="120">solid</text><text class="tx" x="380" y="110">lichid</text><text class="tx" x="470" y="220">gaz</text></svg>`;


/* ===== Tema 5.6 ===== */
F["foto-etalon"] = () => peste("fet6", `<g data-k="e"><g transform="rotate(8.3 391 537)">${lcd53(470, 550, "200,00 g".replace(",", LB(",", ",", ".")).replace("g", LB("g", "г", "g")), 30, "end")}</g></g>`);
F["foto-scala"] = () => { const t = (x, y, s, z = 24) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:800 ${z}px Inter,sans-serif;fill:#1a1a1a">${s}</text>`;
  return peste("fsc6", `${t(470, 302, "0")}${t(562, 236, "10")}${t(677, 222, "20")}${t(795, 250, "30")}${t(896, 330, "40")}<g data-k="v">${t(742, 372, LB("V", "В", "V"), 38)}</g><g data-k="cl">${t(866, 412, LB("1,5", "1,5", "1.5"), 27)}</g><g data-k="s">${t(466, 402, "⎓", 28)}<path d="M516 380 v 22 M502 402 h 28" stroke="#1a1a1a" stroke-width="3.5" fill="none"/><path d="M556 402 v -16 a 11 11 0 0 1 22 0 v 16 h -7 v -15 a 4 4 0 0 0 -8 0 v 15 Z" fill="none" stroke="#1a1a1a" stroke-width="2.5"/></g>`); };
F["foto-tinte"] = () => peste("fti6", `<g data-k="b"><circle class="inel" cx="350" cy="378" r="40" style="stroke:#7ee787"/></g>${et(350, 712, LB("precizie mare", "высокая точность", "high precision"))}${et(995, 712, LB("precizie mică", "низкая точность", "low precision"))}`);
F["foto-eroare"] = () => { let c = []; for (let i = 0; i <= 90; i++) { const q = .1 + i / 100; c.push([140 + q * 1040, 650 - 2.5 / q * 21]); } const y = (q) => 650 - 2.5 / q * 21, x = (q) => 140 + q * 1040;
  return peste("fer6", `${DEF36}<g data-k="z"><rect x="${x(2 / 3)}" y="70" width="${1040 / 3}" height="580" fill="#7ee787" opacity=".16"/></g>${axe52("U", "")}${etI(236, 78, "ΔU/U")}<g data-k="c">${linF(c, "#ff9a4d", 8)}</g>${[[.2, "12,5 %"], [.5, "5 %"], [1, "2,5 %"]].map(([q, t]) => `${pct52(`M${x(q)} 650 V${y(q)} H140`)}<circle cx="${x(q)}" cy="${y(q)}" r="11" fill="#fff"/>${et(x(q) + 66, y(q) - 24, LB(t, t, t.replace(",", ".")))}`).join("")}${etI(x(1), 704, "U" + jos8("max"))}${et(620, 120, LB("clasa 2,5", "класс 2,5", "class 2.5"))}`); };
F["foto-manometru"] = () => { const g = (v) => (145 + 269 * v / 4) * Math.PI / 180, u = g(2.2), p = (r, w = u) => `${(806 + r * Math.cos(w)).toFixed(1)} ${(412 + r * Math.sin(w)).toFixed(1)}`;
  return peste("fma6", `<g data-k="ac"><path d="M806 412 L ${p(80, g(2.3))} A 80 80 0 0 0 ${p(80, g(2.1))} Z" fill="#ff9a4d" opacity=".55"/><path d="M${p(-40)} L ${p(104)}" stroke="#16181d" stroke-width="7" stroke-linecap="round"/><circle cx="806" cy="412" r="13" fill="#6b655a" stroke="#2b2b2b" stroke-width="3"/></g>${[0, 1, 2, 3, 4].map((v) => `<text x="${(806 + 62 * Math.cos(g(v))).toFixed(0)}" y="${(412 + 62 * Math.sin(g(v)) + 6).toFixed(0)}" text-anchor="middle" style="font:800 19px Inter,sans-serif;fill:#1a1a1a">${v}</text>`).join("")}<text x="806" y="500" text-anchor="middle" style="font:800 20px Inter,sans-serif;fill:#1a1a1a">${LB("bar", "бар", "bar")}</text><g data-k="cl"><text x="806" y="524" text-anchor="middle" style="font:800 16px Inter,sans-serif;fill:#1a1a1a">${LB("2,5", "2,5", "2.5")}</text></g>${et(470, 660, LB("(2,2 ± 0,1) bar", "(2,2 ± 0,1) бар", "(2.2 ± 0.1) bar"))}`); };
/* ===== Tema 6.1 ===== */
const elc61 = (x, y, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f6fd6" stroke="#fff" stroke-width="2.5"/><path d="M${x - r * .5} ${y} h ${r}" stroke="#fff" stroke-width="4"/>`;
F["foto-riecke"] = () => peste("fri1", `${DEF36}<g data-k="cu">${et(672, 250, "Cu")}${et(672, 536, "Cu")}</g><g data-k="al">${et(672, 392, "Al")}</g><g data-k="i">${sgL(440, 250, 440, 500, "#ff9a4d", 9)}${etI(396, 390, "I")}</g><g data-k="e">${[250, 340, 430].map((y) => elc61(840, y) + sgL(840, y - 22, 840, y - 62, "#7ee0f5", 5)).join("")}</g>`);
F["foto-tolman"] = () => { const c = (d) => `<path d="${d}" fill="none" stroke="rgba(5,8,16,.65)" stroke-width="13"/><path d="${d}" fill="none" stroke="#7ee0f5" stroke-width="7"/>`;
  return peste("fto1", `${DEF36}<g data-k="galv">${c("M163 574 V 706 H 1181 V 574")}${ap53(672, 706, "G")}</g><g data-k="disc"><ellipse class="inel" cx="417" cy="332" rx="38" ry="182"/><ellipse class="inel" cx="926" cy="332" rx="38" ry="182"/></g><g data-k="bob"><rect class="inel" x="488" y="164" width="368" height="336" rx="12"/></g><g data-k="rot">${sgL(210, 236, 210, 420, "#7ee787", 9)}${etI(166, 260, "ω")}</g><g data-k="in">${[600, 740].map((x) => elc61(x, 262, 20) + sgL(x, 290, x, 390, "#7ee0f5", 8)).join("")}</g>`); };
F["foto-rho-t"] = () => peste("frt1", `${DEF36}${axe52("t, °C", "ρ")}<g data-k="graf">${linF([[140, 480], [1150, 180]], "#ff9a4d", 8)}${et(1000, 150, LB("metal pur", "чистый металл", "pure metal"))}</g><g data-k="rho0"><circle cx="140" cy="480" r="12" fill="#fff"/>${etI(92, 490, "ρ" + jos8("0"))}</g><g data-k="pt">${pct52("M780 650 V290 H140")}<circle cx="780" cy="290" r="12" fill="#fff"/>${etI(780, 704, "t")}${etI(96, 300, "ρ")}</g><g data-k="dr">${pct52("M140 480 H 860", "rgba(255,255,255,.7)")}${sgL(830, 476, 830, 296, "#7ee787", 6)}${etI(950, 400, "Δρ = ρ" + jos8("0") + `<tspan dy="-8">αt</tspan>`)}</g><g data-k="const">${linF([[140, 590], [1150, 586]], "#7ee0f5", 6)}${et(1040, 564, LB("constantan", "константан", "constantan"))}</g>`);
F["foto-filament"] = () => peste("ffi1", `${DEF36}<g data-k="f">${et(1090, 290, LB("2400 °C", "2400 °C", "2400 °C"))}${etI(1090, 350, "R ≈ 13R" + jos8("0"))}</g>`);
F["foto-platina"] = () => peste("fpt1", `${DEF36}${et(1010, 620, LB("0 °C: 100 Ω", "0 °C: 100 Ом", "0 °C: 100 Ω"))}${et(1010, 680, LB("100 °C: 139 Ω", "100 °C: 139 Ом", "100 °C: 139 Ω"))}`);
F["foto-supra-r"] = () => { const x = (T) => 140 + T * 128, y = (T) => 650 - 4.9 * (12 + 1.05 * T * T), p = []; for (let i = 0; i <= 40; i++) { const T = 4.15 + i * 3.85 / 40; p.push([x(T), y(T)]); }
  return peste("fsr1", `${DEF36}${axe52("T, K", "R")}${[2, 4, 6, 8].map((T) => `<path d="M${x(T)} 640 v 20" stroke="#fff" stroke-width="4"/>${et(x(T), 700, T)}`).join("")}<g data-k="normal">${linF(p, "#ff9a4d", 8)}${et(850, 300, LB("starea normală", "нормальное состояние", "normal state"))}</g><g data-k="tc">${linF([[x(4.15), y(4.15)], [x(4.15), 646]], "#ff9a4d", 8)}${pct52(`M${x(4.15)} 130 V${y(4.15)}`)}${etI(x(4.15), 100, "T" + jos8("C") + `<tspan dy="-8"> = ${LB("4,15 K", "4,15 К", "4.15 K")}</tspan>`)}</g><g data-k="supra">${linF([[144, 646], [x(4.15), 646]], "#7ee0f5", 12)}${et(400, 610, LB("supraconductor: R = 0", "сверхпроводник: R = 0", "superconductor: R = 0"))}</g>`); };
F["foto-magnet"] = () => peste("fmg1", `${DEF36}<g data-k="f">${sgL(520, 250, 520, 130, "#7ee787", 9)}${etI(476, 190, "F")}${sgL(824, 250, 824, 370, "#ff9a4d", 9)}${etI(868, 330, "G")}</g>`);
/* ===== Tema 6.2 ===== */
const DEF62 = `${DEF36}<defs><radialGradient id="at62" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f4f7fb"/><stop offset=".45" stop-color="#93a3bb"/><stop offset="1" stop-color="#33415c"/></radialGradient><radialGradient id="at62p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f0ddff"/><stop offset=".45" stop-color="#9a5fe0"/><stop offset="1" stop-color="#3f1a78"/></radialGradient><radialGradient id="at62i" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d3fbff"/><stop offset=".45" stop-color="#1f9bb5"/><stop offset="1" stop-color="#0a4452"/></radialGradient></defs>`;
const atom62 = (x, y, s = "Si", g = "at62", r = 44) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="#0a1230" stroke-width="2.5"/><text x="${x}" y="${y + 12}" text-anchor="middle" fill="#fff" stroke="rgba(5,14,40,.8)" stroke-width="5" paint-order="stroke" style="font:800 34px Inter,sans-serif">${s}</text>`;
const gol62 = (x, y, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,120,100,.25)" stroke="#ff7a6b" stroke-width="4"/><path d="M${x - r * .5} ${y} h ${r} M${x} ${y - r * .5} v ${r}" stroke="#ffd2cb" stroke-width="3.5"/>`;
/* legătura covalentă: doi electroni între doi atomi vecini; lipsa = locul rămas liber */
const leg62 = (x1, y1, x2, y2, lipsa = false) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = y1 === y2, L = Math.abs(x2 - x1) + Math.abs(y2 - y1) - 70; return `<ellipse cx="${mx}" cy="${my}" rx="${h ? L / 2 : 27}" ry="${h ? 27 : L / 2}" fill="rgba(126,224,245,.1)" stroke="rgba(126,224,245,.45)" stroke-width="2.5"/>${lipsa ? gol62(h ? mx : mx - 14, h ? my - 14 : my, 14) : elc61(h ? mx : mx - 13, h ? my - 13 : my, 11)}${elc61(h ? mx : mx + 13, h ? my + 13 : my, 11)}`; };
F["foto-placheta"] = () => peste("fpl62", "");
F["foto-rho-semi"] = () => peste("frs62", `${DEF36}${axe52("T", "ρ")}<g data-k="semi">${linF([...Array(41)].map((q, i) => { const u = i / 40; return [190 + 960 * u, 610 - 480 * Math.exp(-4.2 * u)]; }), "#7ee0f5", 8)}${et(500, 230, LB("semiconductor", "полупроводник", "semiconductor"))}</g><g data-k="metal">${linF([[140, 520], [1150, 330]], "#ff9a4d", 8)}${et(1060, 290, LB("metal", "металл", "metal"))}</g>`);
F["foto-senzori62"] = () => peste("fsz62", `${DEF36}<path d="M672 70 V 700" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 10"/><g data-k="t">${IMG("s-termistor", 262, 150, 172, 520)}${et(348, 100, LB("termistor", "терморезистор", "thermistor"))}</g><g data-k="f">${IMG("s-fotorezistor", 890, 150, 216, 520)}${et(998, 100, LB("fotorezistor", "фоторезистор", "photoresistor"))}</g>`);
F["foto-incubator"] = () => peste("fin62", `<g data-k="d">${lcd53(514, 592, LB("37,5°", "37,5°", "37.5°"), 40, "middle", 'transform="rotate(7 514 580)"')}</g>`);
F["foto-felinar"] = () => peste("ffe62", "");
F["foto-cristal"] = () => { const X = [150, 390, 630, 870, 1110], Y = [130, 350, 570]; let b = "", a = "";
  Y.forEach((y, j) => X.forEach((x, i) => { if (i < 4) b += leg62(x, y, X[i + 1], y, j === 1 && i === 2); if (j < 2) b += leg62(x, y, x, Y[j + 1]); a += atom62(x, y); }));
  return peste("fcr62", `${DEF62}<g data-k="leg">${b}</g><g data-k="at">${a}</g><g data-k="gol"><circle cx="750" cy="336" r="28" fill="none" stroke="#ff7a6b" stroke-width="3" stroke-dasharray="7 6"/>${etI(750, 440, "p")}</g><g data-k="el">${elc61(740, 236, 17)}${sgL(712, 236, 650, 236, "#7ee0f5", 6)}${etI(776, 232, "n")}</g><g data-k="e">${sgL(1010, 690, 1280, 690, "#ffd166", 8)}${etI(970, 702, "E")}</g>`); };
F["foto-dopaj"] = () => { const pan = (x0, s, n) => { const X = [x0, x0 + 200, x0 + 400], Y = [110, 330, 550]; let b = "", a = "";
    Y.forEach((y, j) => X.forEach((x, i) => { if (i < 2) b += leg62(x, y, X[i + 1], y, !n && j === 1 && i === 1); if (j < 2) b += leg62(x, y, x, Y[j + 1]); a += i === 1 && j === 1 ? atom62(x, y, s, n ? "at62p" : "at62i", 50) : atom62(x, y); })); return b + a; };
  return peste("fdo62", `${DEF62}<path d="M672 50 V 710" stroke="rgba(255,255,255,.3)" stroke-width="3" stroke-dasharray="10 10"/><g data-k="pn">${pan(130, "P", true)}${et(330, 690, LB("tip n", "тип n", "n-type"))}</g><g data-k="pp">${pan(814, "In", false)}${et(1014, 690, LB("tip p", "тип p", "p-type"))}</g><g data-k="donor">${elc61(424, 226, 17)}${sgL(446, 212, 492, 182, "#7ee0f5", 6)}</g><g data-k="acc"><circle cx="1114" cy="316" r="28" fill="none" stroke="#ff7a6b" stroke-width="3" stroke-dasharray="7 6"/>${et(1114, 264, LB("gol", "дырка", "hole"))}</g>`); };
F["foto-jonctiune"] = () => { const bloc = (y, w) => { let g = ""; for (let i = 0; i < 5; i++) { const q = i * (w > 40 ? 32 : 40); g += gol62(152 + q, y + 34 + (i % 2) * 54, 14) + elc61(628 - q, y + 34 + ((i + 1) % 2) * 54, 14); }
    return `<rect x="110" y="${y}" width="280" height="122" rx="8" fill="rgba(255,143,128,.24)" stroke="#fff" stroke-width="3"/><rect x="390" y="${y}" width="280" height="122" rx="8" fill="rgba(90,168,255,.26)" stroke="#fff" stroke-width="3"/><rect x="${390 - w}" y="${y}" width="${2 * w}" height="122" fill="#f2b33d" opacity=".55"/>${w > 40 ? [36, 74, 110].map((q) => semn46(390 - w / 2, y + q, -1, 30) + semn46(390 + w / 2, y + q, 1, 30)).join("") : ""}${g}${et(170, y - 14, "p")}${et(646, y - 14, "n")}`; };
  return peste("fjo62", `${DEF62}<g data-k="dir">${fir53("M110 149 H 52 V 300 H 728 V 149 H 670")}${bloc(88, 16)}<g transform="translate(780 0) scale(-1 1)">${bat53(390, 300)}</g>${sgL(150, 300, 84, 300, "#ff9a4d", 8)}${sgL(560, 300, 500, 300, "#ff9a4d", 8)}${etI(230, 288, "I")}</g>
  <g data-k="inv">${fir53("M110 511 H 52 V 662 H 728 V 511 H 670")}${bloc(450, 62)}${bat53(390, 662)}${etI(230, 640, "I ≈ 0")}</g><g data-k="baraj">${et(390, 60, LB("stratul de baraj", "запирающий слой", "barrier layer"))}</g>
  <g data-k="graf">${sgL(790, 420, 1310, 420, "#fff", 5)}${sgL(1040, 560, 1040, 70, "#fff", 5)}${etI(1290, 470, "U")}${etI(1078, 100, "I")}${linF([[800, 427], [1000, 425], [1040, 420], [1110, 414], [1150, 398], [1180, 360], [1200, 290], [1214, 200], [1224, 110]], "#ff9a4d", 8)}</g><g data-k="simb"><path d="M930 650 H 1010 M1076 650 H 1156" stroke="#fff" stroke-width="6"/><path d="M1010 612 L 1072 650 L 1010 688 Z" fill="#fff"/><path d="M1076 610 V 690" stroke="#fff" stroke-width="8"/></g>`); };
F["foto-dioda62"] = () => peste("fdi62", `${DEF36}<g data-k="c"><rect class="inel" x="722" y="314" width="37" height="128" rx="8"/></g><g data-k="s"><path d="M400 590 H 620 M724 590 H 944" stroke="#fff" stroke-width="7"/><path d="M620 530 L 718 590 L 620 650 Z" fill="#fff"/><path d="M724 528 V 652" stroke="#fff" stroke-width="10"/>${et(450, 560, "p")}${et(894, 560, "n")}</g><g data-k="i">${sgL(300, 230, 1040, 230, "#ff9a4d", 9)}${etI(672, 206, "I")}</g>`);
F["foto-punte"] = () => { const T = [520, 130], R = [760, 370], B = [520, 610], L = [280, 370];
  const dd = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, u = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return `<g transform="translate(${mx} ${my}) rotate(${u})"><path d="M-28 -30 L 26 0 L -28 30 Z" fill="#fff" stroke="#0a1230" stroke-width="3"/><path d="M29 -32 V 32" stroke="#fff" stroke-width="9"/></g>`; };
  const un = (X, y, f, c) => linF([...Array(49)].map((q, i) => [X + i * 7.5, y - 80 * f(Math.sin(i / 48 * 4 * Math.PI))]), c, 7), ax = (y) => sgL(870, y, 1270, y, "#fff", 4) + sgL(890, y + 95, 890, y - 125, "#fff", 4);
  return peste("fpu62", `${DEF36}${fir53("M520 130 L 760 370 L 520 610 L 280 370 Z M520 130 H 110 V 610 H 520 M280 370 H 760")}<g data-k="ac"><circle cx="110" cy="370" r="54" fill="#14305f" stroke="#7ee0f5" stroke-width="6"/><path d="M80 370 q 15 -34 30 0 t 30 0" fill="none" stroke="#fff" stroke-width="6"/></g><g data-k="d">${dd(T, R)}${dd(B, R)}${dd(L, T)}${dd(L, B)}</g><g data-k="r">${IMG("s-rezistor", 430, 332, 180, 76)}${sgL(700, 370, 630, 370, "#ff9a4d", 9)}${etI(664, 344, "I")}${semn46(790, 384, 1, 44)}${semn46(250, 384, -1, 44)}</g>
  <g data-k="g1">${ax(210)}${un(890, 210, (v) => v, "#7ee0f5")}${etI(926, 100, "u")}${etI(1262, 256, "t")}</g><g data-k="g2">${ax(560)}${un(890, 560, Math.abs, "#ff9a4d")}${etI(926, 450, "I")}${etI(1262, 606, "t")}</g>`); };
F["foto-led"] = () => peste("fld62", `${DEF36}${semn46(612, 700, 1, 44)}${semn46(730, 700, -1, 44)}`);
F["foto-incarcator"] = () => peste("fic62", "");
F["foto-tren61"] = () => peste("ftr61", "");
/* ===== Tema 6.3 ===== */
F["foto-sare63"] = () => peste("fsa63", `${DEF36}<g data-k="i">${[[330, 540, 1], [398, 612, -1], [300, 670, -1], [390, 705, 1], [930, 560, -1], [1010, 610, 1], [940, 690, 1], [1030, 712, -1]].map(([x, y, s]) => `${Q41(x, y, 26, s)}`).join("")}${et(356, 500, "Na⁺")}${et(960, 510, "Cl⁻")}</g>`);
F["foto-baia63"] = () => { const c = [[590, 262], [700, 342], [590, 424], [700, 506]], a = [[750, 300], [630, 384], [750, 464], [640, 552]];
  return peste("fba63", `${DEF36}<g data-k="sursa">${fir53("M448 96 V 40 H 896 V 96")}<g transform="translate(1344 0) scale(-1 1)">${bat53(672, 40)}</g></g><g data-k="anod">${IMG("s-electrod-cu", 388, 74, 120, 428)}${et(170, 330, LB("anod (+)", "анод (+)", "anode (+)"))}</g><g data-k="catod">${IMG("s-electrod-ot", 836, 74, 120, 428)}${et(1204, 330, LB("catod (−)", "катод (−)", "cathode (−)"))}</g>
  <g data-k="sol"><path d="M336 186 H 1010 L 1064 222 H 282 Z" fill="#7cc8ff" opacity=".38"/><path d="M282 222 H 1064 V 622 H 282 Z" fill="#2f8fe0" opacity=".33"/></g><g opacity=".55" clip-path="inset(148px 0 0 0)">${IMG("s-electrod-cu", 388, 74, 120, 428)}${IMG("s-electrod-ot", 836, 74, 120, 428)}</g><g data-k="cat">${c.map(([x, y]) => Q41(x, y, 24, 1) + sgL(x + 30, y, x + 86, y, "#ff9a4d", 6)).join("")}</g><g data-k="an">${a.map(([x, y]) => Q41(x, y, 24, -1) + sgL(x - 30, y, x - 86, y, "#7ee0f5", 6)).join("")}</g>`); };
F["foto-cheie63"] = () => peste("fch63", `${DEF36}${semn46(500, 48, -1, 54)}${semn46(842, 48, 1, 54)}<g data-k="i">${[[690, 440], [682, 540]].map(([x, y]) => Q41(x, y, 20, 1) + sgL(x - 26, y, x - 66, y, "#ff9a4d", 6)).join("")}${et(672, 420 - 24, "Cu²⁺")}</g>`);
F["foto-aluminiu63"] = () => peste("fal63", "");
F["foto-rafinare63"] = () => peste("fra63", "");
F["foto-galvano63"] = () => peste("fga63", "");
F["foto-acumulator63"] = () => peste("fac63", "");
/* ===== Tema 6.4 ===== */
F["foto-fulger64"] = () => peste("ffu64", "");
F["foto-discuri64"] = () => peste("fdi64", `${DEF36}<g data-k="disc">${semn46(505, 200, 1, 62)}${semn46(790, 190, -1, 62)}</g><g data-k="electro">${fir53("M284 340 H 180 V 62 H 1316 V 470 H 1296")}${fir53("M1038 285 H 1200 V 380")}<circle cx="1200" cy="470" r="96" fill="#e9edf3" stroke="#3a3f4a" stroke-width="9"/><path d="M1132 446 A 72 72 0 0 1 1268 446" fill="none" stroke="#3a3f4a" stroke-width="4"/><path d="M1200 380 V 500" stroke="#3a3f4a" stroke-width="8"/><path d="M1200 470 L 1246 412 M1200 470 L 1168 512" stroke="#c7362b" stroke-width="6" stroke-linecap="round"/><circle cx="1200" cy="470" r="9" fill="#3a3f4a"/><path d="M1200 566 V 640 M1140 644 H 1260" stroke="#3a3f4a" stroke-width="12"/></g><g data-k="ioni">${Q41(640, 205, 15, 1)}${sgL(660, 205, 706, 205, "#ff9a4d", 6)}${elc61(700, 252, 12)}${sgL(682, 252, 630, 252, "#7ee0f5", 6)}${Q41(646, 300, 15, 1)}${sgL(666, 300, 706, 300, "#ff9a4d", 6)}</g>`);
F["foto-neon64"] = () => peste("fne64", "");
F["foto-corona64"] = () => peste("fco64", "");
F["foto-sudura64"] = () => peste("fsu64", "");
F["foto-bujie64"] = () => peste("fbu64", "");
F["foto-plasma64"] = () => peste("fpm64", "");
/* ===== Tema 6.5 ===== */
const fil65 = (x, y1, y2, a, n) => { let d = `M${x} ${y1}`; for (let i = 1; i <= n * 8; i++) d += ` L${(x + a * Math.sin(i / 8 * 2 * Math.PI)).toFixed(1)} ${(y1 + (y2 - y1) * i / n / 8).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="rgba(255,120,30,.45)" stroke-width="16"/><path d="${d}" fill="none" stroke="#ffb03a" stroke-width="5"/><path d="${d}" fill="none" stroke="#fff3c9" stroke-width="2"/>`; };
F["foto-edison65"] = () => peste("fed65", `${DEF36}<g data-k="p">${[[640, 206], [706, 226], [640, 262]].map(([x, y]) => elc61(x, y, 10)).join("")}</g>`);
F["foto-dioda65"] = () => peste("fdv65", `${DEF36}<g data-k="tub"><rect class="inel" x="158" y="226" width="1040" height="304" rx="150"/></g><g data-k="catod">${fil65(367, 302, 456, 11, 21)}${etI(330, 214, "C")}${semn46(40, 338, -1, 40)}</g><g data-k="anod">${etI(984, 214, "A")}${semn46(1300, 352, 1, 44)}</g><g data-k="nor">${[[404, 300], [430, 338], [400, 362], [446, 392], [412, 420], [436, 456], [474, 350], [482, 430]].map(([x, y]) => elc61(x, y, 12)).join("")}${[[560, 330], [690, 410], [820, 350]].map(([x, y]) => elc61(x, y, 12) + sgL(x + 18, y, x + 76, y, "#7ee0f5", 6)).join("")}</g>
  <g data-k="simb"><circle cx="672" cy="648" r="62" fill="rgba(6,16,44,.6)" stroke="#fff" stroke-width="5"/><path d="M672 560 V 618 M636 618 H 708 M640 736 V 690 L 672 662 L 704 690 V 736" fill="none" stroke="#fff" stroke-width="6"/>${etI(700, 582, "A")}${etI(746, 724, "C")}</g>`);
F["foto-lampa65"] = () => peste("fla65", "");
F["foto-grafic65"] = () => { const I = (u, s) => Math.min(s, 1.02 * Math.pow(Math.max(0, u + 6), 1.5) * .24), X = (u) => 260 + u * 5.6, c = (s) => { const p = []; for (let u = -6; u <= 160; u += 2) p.push([X(u), 620 - I(u, s)]); return p; };
  return peste("fgr65", `${DEF36}${sgL(90, 620, 1290, 620, "#fff", 5)}${sgL(260, 660, 260, 50, "#fff", 5)}${etI(1280, 676, "U")}${etI(306, 78, "I")}${et(292, 662, "0")}<g data-k="sat">${pct52("M260 420 H 760")}${pct52("M260 210 H 980")}${etI(200, 432, "I" + jos8("s1"))}${etI(200, 222, "I" + jos8("s2"))}</g><g data-k="t1">${linF(c(200), "#ff9a4d", 8)}${etI(1200, 432, "T" + jos8("1"))}</g><g data-k="t2">${linF(c(410), "#ffd166", 8)}${etI(1200, 222, "T" + jos8("2"))}</g><g data-k="neg"><circle cx="${X(-6)}" cy="620" r="11" fill="#fff"/>${etI(160, 590, "U &lt; 0")}</g>`); };
F["foto-trioda65"] = () => peste("ftr65", "");
F["foto-amplificator65"] = () => peste("fam65", "");
F["foto-cinescop65"] = () => peste("fci65", `${DEF36}<g data-k="f"><path d="M560 378 L 1040 200" stroke="#7ee0f5" stroke-width="6" stroke-dasharray="16 9" fill="none" opacity=".9"/><circle cx="1040" cy="200" r="13" fill="#b9ffd2"/></g>`);
F["foto-crt65"] = () => { const M = (x, w, y1, y2) => `<rect x="${x}" y="${y1}" width="${w}" height="${y2 - y1}" rx="7" fill="url(#mt65)" stroke="#0a1230" stroke-width="3"/>`;
  return peste("fcr65", `${DEF36}<defs><linearGradient id="mt65" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6272"/><stop offset=".35" stop-color="#e4e9f1"/><stop offset="1" stop-color="#4a5262"/></linearGradient><linearGradient id="gl65" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".34"/><stop offset=".5" stop-color="#cfe6ff" stop-opacity=".06"/><stop offset="1" stop-color="#cfe6ff" stop-opacity=".28"/></linearGradient></defs>
  <path d="M60 300 Q 60 286 74 286 H 640 C 760 286 860 110 1190 90 Q 1240 378 1190 666 C 860 646 760 470 640 470 H 74 Q 60 470 60 456 Z" fill="url(#gl65)" stroke="#cfe0f2" stroke-width="5"/>
  <g data-k="tun">${fil65(96, 346, 410, 8, 6)}${M(118, 16, 346, 410)}${M(152, 62, 328, 428)}${M(236, 62, 338, 418)}${M(320, 92, 328, 428)}<path d="M134 378 H 420" stroke="#0a1230" stroke-width="12" opacity=".55"/>${et(96, 262, "F")}${et(126, 516, "C")}${et(183, 262, "Em")}${et(267, 516, "A₁")}${et(366, 262, "A₂")}</g>
  <g data-k="pv">${M(462, 104, 326, 340)}${M(462, 104, 416, 430)}${semn46(514, 316, 1, 34)}${semn46(514, 462, -1, 34)}${et(514, 516, "PV")}</g><g data-k="po"><path d="M604 330 L 690 312 L 690 338 L 604 356 Z" fill="#8a94a6" stroke="#0a1230" stroke-width="3"/><path d="M604 408 L 690 426 L 690 452 L 604 434 Z" fill="#d5dbe6" stroke="#0a1230" stroke-width="3"/>${et(650, 262, "PO")}</g>
  <g data-k="fas"><path d="M134 378 H 470 Q 540 376 580 362 L 1196 204" fill="none" stroke="rgba(126,224,245,.35)" stroke-width="16"/><path d="M134 378 H 470 Q 540 376 580 362 L 1196 204" fill="none" stroke="#7ee0f5" stroke-width="5"/></g>
  <g data-k="ecran"><path d="M1190 92 Q 1240 378 1190 664" fill="none" stroke="#5fe39a" stroke-width="13" opacity=".85"/><circle cx="1207" cy="201" r="30" fill="#b9ffd2" opacity=".4"/><circle cx="1207" cy="201" r="14" fill="#eafff1"/>${et(1262, 392, "E")}${et(1272, 212, "Sp")}</g>`); };
F["foto-razex65"] = () => peste("frx65", `${DEF36}<g data-k="e">${sgL(626, 382, 716, 382, "#7ee0f5", 8)}${elc61(650, 352, 12)}</g><g data-k="x">${[[700, 520, 640, 640], [738, 520, 720, 660], [776, 510, 806, 640]].map((p) => sgL(...p, "#d9b8ff", 7)).join("")}${et(880, 640, LB("raze X", "лучи X", "X-rays"))}</g>${semn46(66, 330, -1, 48)}${semn46(1276, 330, 1, 48)}`);
/* ===== Tema 6.6 ===== */
F["foto-cablu66"] = () => peste("fcb66", "");
F["foto-drift66"] = () => { let ion = "", e = ""; for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) ion += `<circle cx="${318 + i * 88 + j * 44}" cy="${352 + j * 60}" r="17" fill="url(#io66)"/>`;
  [[370, 404], [452, 344], [548, 406], [640, 350], [742, 404], [836, 346], [934, 404]].forEach(([x, y]) => (e += elc61(x, y, 12) + sgL(x - 17, y, x - 58, y, "#7ee0f5", 5)));
  const s = (x) => `<ellipse cx="${x}" cy="382" rx="24" ry="66" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="5" stroke-dasharray="13 8"/>`;
  return peste("fdr66", `${DEF36}<defs><radialGradient id="io66" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe3c8"/><stop offset=".5" stop-color="#d98148"/><stop offset="1" stop-color="#5a2810"/></radialGradient></defs><rect x="270" y="318" width="804" height="129" fill="rgba(10,20,52,.74)"/>${ion}<g data-k="sec">${s(270)}${s(1074)}${et(270, 296, "1")}${et(1074, 296, "2")}${etI(1122, 296, "S")}</g><g data-k="el">${e}${etI(672, 506, "υ")}</g>
  <g data-k="e">${sgL(470, 226, 870, 226, "#ffd166", 9)}${etI(926, 238, "E")}</g><g data-k="i">${sgL(1130, 382, 1300, 382, "#fff", 9)}${etI(1290, 296, "I")}</g><g data-k="l"><path d="M270 540 V 600 M1074 540 V 600" stroke="#fff" stroke-width="4"/>${sgL(672, 570, 284, 570, "#fff", 4)}${sgL(672, 570, 1060, 570, "#fff", 4)}${etI(672, 622, "l")}</g>`); };
F["foto-bile66"] = () => peste("fbi66", `${DEF36}${sgL(1010, 150, 900, 330, "#ffd166", 9)}`);
F["foto-furtun66"] = () => peste("ffu66", "");
F["foto-intrerupator66"] = () => peste("fit66", "");
F["foto-prajitor66"] = () => peste("fpj66", "");
F["foto-cabluri66"] = () => peste("fca66", `${DEF36}${[["0,75", 156], ["1,5", 232], ["2,5", 322], ["4", 440], ["10", 588]].map(([v, y]) => et(1338, y, v.replace(",", LB(",", ",", ".")) + " " + LB("mm²", "мм²", "mm²"), "end")).join("")}`);
/* ===== Tema 6.7 ===== */
F["foto-tipuri67"] = () => peste("fti67", "");
F["foto-tranz67"] = () => { const w = (d) => `<path d="${d}" fill="none" stroke="rgba(5,14,40,.8)" stroke-width="10"/><path d="${d}" fill="none" stroke="#dfe6f2" stroke-width="5"/>`, R = (x, l, c, t) => `<rect x="${x}" y="250" width="${l}" height="200" fill="${c}" stroke="#fff" stroke-width="2.5"/>${et(x + l / 2, 300, t)}`;
  return peste("ftr67", `${DEF36}<g data-k="e">${w("M130 450 V 560")}${R(50, 170, "rgba(47,111,208,.75)", "n")}${et(130, 606, "E")}</g><g data-k="c">${w("M405 450 V 560")}${R(272, 220, "rgba(47,111,208,.75)", "n")}${et(405, 606, "C")}</g><g data-k="b">${w("M246 250 V 160")}${R(220, 52, "rgba(216,80,60,.85)", "p")}${et(246, 146, "B")}</g>
  ${[[92, 372], [150, 410], [168, 352], [246, 384], [330, 356], [392, 408], [446, 366]].map(([x, y]) => elc61(x, y, 13)).join("")}${sgL(182, 384, 226, 384, "#7ee0f5", 5)}${sgL(264, 384, 316, 384, "#7ee0f5", 5)}
  <g data-k="j"><path d="M220 226 V 474 M272 226 V 474" stroke="#ffd166" stroke-width="5" stroke-dasharray="13 8"/></g>
  <g data-k="simb"><circle cx="1070" cy="375" r="118" fill="rgba(255,255,255,.1)" stroke="#fff" stroke-width="4"/>${w("M860 375 H 1030")}${w("M1030 340 L 1112 290 V 170")}${w("M1030 410 L 1112 460 V 580")}<path d="M1030 305 V 445" stroke="#fff" stroke-width="13"/>${sgL(1036, 414, 1104, 455, "#ffd166", 7)}${et(880, 354, "B")}${et(1150, 190, "C")}${et(1150, 580, "E")}</g>`); };
F["foto-primul67"] = () => peste("fpr67", "");
F["foto-integrat67"] = () => peste("fin67", "");
F["foto-boxa67"] = () => peste("fbx67", "");
F["foto-auditiv67"] = () => peste("fau67", "");
F["foto-robot67"] = () => peste("frb67", "");
F["foto-solara67"] = () => peste("fso67", "");
F["foto-inventatori67"] = () => peste("fiv67", "");
/* ===== Tema 6.8 ===== */
F["foto-argintare68"] = () => peste("far68", `${DEF36}${et(610, 130, "−")}${et(838, 130, "+")}`);
F["foto-bai68"] = () => peste("fbi68", `${DEF36}${et(262, 108, "+")}${et(1092, 108, "−")}${sgL(604, 112, 748, 112, "#ff9a4d", 7)}${etI(676, 88, "I")}${et(425, 640, "AgNO₃")}${et(920, 640, "CuSO₄")}${et(425, 728, LB("depus: 3,4 g Ag", "осело: 3,4 г Ag", "deposited: 3.4 g Ag"))}${et(920, 728, LB("depus: 1 g Cu", "осело: 1 г Cu", "deposited: 1 g Cu"))}`);
F["foto-balanta68"] = () => peste("fbl68", `<text transform="matrix(.985 .16 -.5 .78 506 505)" text-anchor="end" style="font:700 43px 'Courier New',monospace;fill:#141c12">${LB("24,70 g", "24,70 г", "24.70 g")}</text>`);
F["foto-aurite68"] = () => peste("fau68", "");
F["foto-robinet68"] = () => peste("fro68", "");
F["foto-memorie68"] = () => peste("fme68", "");
/* ===== Tema 6.9 ===== */
F["foto-montaj69"] = () => peste("fmo69", `${DEF36}${et(462, 306, "−")}${et(874, 306, "+")}${sgL(760, 250, 580, 250, "#ffd166", 6)}${etI(548, 262, "E")}${[[560, 372], [700, 412], [790, 364]].map(([x, y]) => elc61(x, y, 12) + sgL(x + 17, y, x + 58, y, "#7ee0f5", 4)).join("")}${[[620, 346], [540, 412], [740, 392]].map(([x, y]) => Q41(x, y, 13, 1) + sgL(x - 18, y, x - 44, y, "#ff9a8f", 4)).join("")}`);
F["foto-iu69"] = () => { const p = [[140, 650], [420, 420], [500, 366], [580, 332], [660, 314], [740, 306], [960, 302], [1020, 286], [1070, 246], [1110, 180], [1140, 80]], s = (a, b) => linF(p.slice(a, b), "#ff9a4d", 8), n = (x, y, t) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff"/>${et(x, y - 26, t)}`;
  return peste("fiu69", `${DEF36}${axe52("U", "I")}${pct52("M740 306 H140")}${pct52("M960 302 V650", "rgba(255,255,255,.55)")}<g data-k="oa">${s(0, 2)}</g><g data-k="ab">${s(1, 6)}</g><g data-k="bc">${s(5, 7)}</g><g data-k="cd">${s(6, 11)}</g>${etI(96, 318, "I" + jos8(LB("s", "н", "s")))}${n(420, 420, "A")}${n(740, 306, "B")}${n(960, 302, "C")}${et(1176, 100, "D")}${et(112, 640, "O")}`.replace(/<text[^>]*>0<\/text>/, "")); };
F["foto-tub69"] = () => peste("ftu69", `${DEF36}${sgL(610, 150, 700, 352, "#ffd166", 6)}${et(596, 136, LB("anodul (+)", "анод (+)", "anode (+)"))}${sgL(410, 610, 440, 474, "#a9d3ff", 6)}${et(410, 652, LB("catodul (−)", "катод (−)", "cathode (−)"))}`);
F["foto-geiger69"] = () => peste("fge69", "");
F["foto-zapada69"] = () => peste("fza69", "");
F["foto-aragaz69"] = () => peste("frg69", "");
/* == imagini noi == */
F["foto-oalan"] = () => peste("nt11oala", `<g data-k="o">${sgL(772, 514, 833, 514, "#ff7a3c", 6)}${et(856, 563, `${LB("căldură", "теплота", "heat")}`, "middle")}</g><g data-k="c">${et(1053, 121, `?`, "middle")}</g>`);
F["foto-termosn"] = () => peste("nt11termos", `<g data-k="v">${et(414, 458, `${LB("vid", "вакуум", "vacuum")}`, "end")}${sgL(426, 450, 503, 450, "#7ee0f5", 6)}</g>`);
F["foto-cernealan"] = () => peste("nt12cerneala", ``);
F["foto-polenn"] = () => peste("nt12polen", `<g data-k="s">${linF([[856,262],[880,250],[872,280],[905,292],[893,262],[926,248],[940,282],[918,310],[952,322],[965,296]].map(([x,y]) => [x*.80383, y*.80383]), "#e8590c", 4)}</g>`);
F["foto-placin"] = () => peste("nt13placi", `<g data-k="p">${sgL(659, 474, 659, 568, "#ff7a3c", 7)}${sgL(595, 450, 595, 357, "#7ee0f5", 7)}${et(699, 579, `G`, "middle")}${et(555, 346, `F`, "middle")}</g>`);
F["foto-starin"] = () => peste("nt13stari", ``);
F["foto-bilen"] = () => peste("nt14bile", `<g data-k="p">${sgL(1069, 378, 1137, 352, "#ffd166", 6)}${sgL(1154, 346, 1078, 306, "#ffd166", 6)}${sgL(1182, 346, 1251, 346, "#ff7a3c", 7)}${et(1294, 354, `F`, "middle")}</g>`);
F["foto-grindinan"] = () => peste("nt14grindina", `<g data-k="v">${sgL(723, 137, 750, 184, "#ffd166", 6)}</g><g data-k="l">${sgL(868, 522, 868, 600, "#ff7a3c", 7)}</g>`);
F["foto-termometren"] = () => peste("nt15termometre", `${et(579, 322, `°C`, "middle")}${et(322, 241, `°C`, "middle")}${et(1182, 193, `°C`, "middle")}`);
F["foto-azotn"] = () => peste("nt15azot", ``);
F["foto-buteliin"] = () => peste("nt16butelii", ``);
F["foto-balonmeteon"] = () => peste("nt16balonmeteo", `<g data-k="h"><ellipse class="inel" cx="721" cy="141" rx="213" ry="215" style="stroke:#ffd166"/></g>`);
F["foto-boylen"] = () => peste("nt17boyle", `${et(937, 386, `${LB("kPa", "кПа", "kPa")}`, "middle")}<g data-k="g">${sgL(241, 482, 241, 184, "#7ee0f5", 5)}${sgL(241, 265, 241, 560, "#7ee0f5", 5)}${et(205, 378, `V₁`, "middle")}${sgL(595, 482, 595, 419, "#ffd166", 5)}${sgL(595, 482, 595, 560, "#ffd166", 5)}${et(635, 458, `V₂`, "middle")}</g>`);
F["foto-izobarn"] = () => peste("nt17izobar", ``);
F["foto-motorn"] = () => peste("nt18motor", `<g data-k="p">${sgL(932, 354, 932, 220, "#ffd166", 7)}${sgL(932, 354, 932, 495, "#ffd166", 7)}</g><g data-k="g"><ellipse class="inel" cx="675" cy="229" rx="133" ry="31" style="stroke:#7ee0f5"/></g>`);
F["foto-anvelopan"] = () => peste("nt18anvelopa", `${et(863, 434, `${LB("kPa", "кПа", "kPa")}`, "middle")}`);
F["foto-tubn1"] = () => peste("nl1tub", `<g data-k="H"><path d="M555 211L619 211" stroke="#fff" stroke-width="4" fill="none"/><path d="M555 623L619 623" stroke="#fff" stroke-width="4" fill="none"/>${sgL(583, 402, 583, 233, "#ffd166", 5)}${sgL(583, 402, 583, 601, "#ffd166", 5)}${et(559, 426, `<tspan font-style="italic">H</tspan>`, "middle")}</g><g data-k="h"><path d="M715 601L772 601" stroke="#7ee0f5" stroke-width="4" fill="none"/><path d="M715 623L772 623" stroke="#7ee0f5" stroke-width="4" fill="none"/>${et(792, 623, `<tspan font-style="italic">h</tspan>`, "middle")}</g>`);
F["foto-tavan2"] = () => peste("nl2tava", ``);
F["foto-vasn3"] = () => peste("nl3vas", ``);
F["foto-bolturin"] = () => peste("nt21bolturi", ``);
F["foto-franan"] = () => peste("nt21frana", `<g data-k="d">${linF([[470,165],[514,125],[567,95],[627,78]], "#ffd166", 6)}${sgL(627, 78, 664, 74, "#ffd166", 6)}</g>`);
F["foto-greutaten"] = () => peste("nt22greutate", `<g data-k="p">${sgL(949, 450, 949, 341, "#ffd166", 7)}${et(977, 394, `F`, "middle")}</g><g data-k="g"></g>`);
F["foto-rachetan"] = () => peste("nt22racheta", `<g data-k="j">${sgL(868, 257, 789, 287, "#7ee0f5", 6)}</g><g data-k="a">${sgL(1021, 153, 1099, 127, "#ffd166", 6)}</g>`);
F["foto-caramidan"] = () => peste("nt23caramida", `<g data-k="c">${et(450, 217, `${LB("ΔT mare", "ΔT большая", "large ΔT")}`, "middle")}</g><g data-k="a">${et(1009, 48, `${LB("ΔT mic", "ΔT малая", "small ΔT")}`, "middle")}</g>`);
F["foto-cartofn"] = () => peste("nt23cartof", ``);
F["foto-pompan"] = () => peste("nt24pompa", `<g data-k="l">${sgL(1085, 48, 1085, 150, "#ffd166", 7)}${et(1121, 121, `L′`, "middle")}</g><g data-k="q">${sgL(965, 563, 1042, 563, "#ff7a3c", 7)}${et(1085, 572, `Q`, "middle")}</g>`);
F["foto-cufundaren"] = () => peste("nt25cufundare", `<g data-k="m">${sgL(788, 354, 788, 463, "#ffd166", 6)}${et(812, 386, `t₂`, "start")}</g><g data-k="a">${et(860, 514, `t₁`, "start")}</g>`);
F["foto-lapteceain"] = () => peste("nt25lapteceai", ``);
F["foto-trusan"] = () => peste("nt25trusa", `${et(1053, 659, `°C`, "middle")}`);
F["foto-patruciln"] = () => peste("nt26patrucil", `${et(514, 283, `1`, "middle")}${et(572, 378, `2`, "middle")}${et(711, 326, `3`, "middle")}${et(852, 434, `4`, "middle")}`);
F["foto-rotoraburn"] = () => peste("nt26rotorabur", `<g data-k="m">${sgL(1013, 643, 823, 643, "#ff7a3c", 7)}${et(908, 619, `${LB("abur", "пар", "steam")}`, "middle")}</g>`);
F["foto-stirlingn"] = () => peste("nt27stirling", `<g data-k="c">${sgL(402, 514, 402, 421, "#ff7a3c", 7)}${et(366, 458, `Q₁`, "middle")}</g><g data-k="r">${sgL(675, 305, 712, 277, "#7ee0f5", 5)}${et(707, 342, `Q₂`, "middle")}</g>`);
F["foto-geotermaln"] = () => peste("nt27geotermal", `<g data-k="c">${et(193, 458, `T₁`, "middle")}</g><g data-k="r">${et(1045, 338, `T₂`, "middle")}</g>`);
F["foto-smogn"] = () => peste("nt28smog", ``);
F["foto-regenerabiln"] = () => peste("nt28regenerabil", ``);
F["foto-norsticlan"] = () => peste("nt29norsticla", ``);
F["foto-cumulusn"] = () => peste("nt29cumulus", `<g data-k="u">${sgL(563, 667, 563, 566, "#ff7a3c", 7)}${sgL(908, 667, 908, 566, "#ff7a3c", 7)}</g><g data-k="b"><path d="M265 522L1141 522" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="14 10"/></g>`);
F["foto-condensatorn"] = () => peste("nt210condensator", `<g data-k="k">${sgL(949, 161, 1050, 161, "#ff7a3c", 7)}${et(1097, 170, `Q₁`, "middle")}</g><g data-k="v">${et(418, 273, `Q₂`, "middle")}</g>`);
F["foto-pompacaldn"] = () => peste("nt210pompacald", `<g data-k="e">${sgL(201, 241, 278, 241, "#7ee0f5", 7)}${et(241, 217, `Q₂`, "middle")}</g><g data-k="t">${sgL(265, 450, 192, 450, "#ff7a3c", 7)}${et(165, 506, `Q₁`, "middle")}</g>`);
F["foto-spartn"] = () => peste("nt211spart", `<g data-k="i">${sgL(836, 201, 911, 126, "#ffd166", 6)}${sgL(627, 153, 658, 93, "#ffd166", 6)}${sgL(1206, 450, 1277, 411, "#ffd166", 6)}</g>`);
F["foto-inghetatan"] = () => peste("nt211inghetata", `<g data-k="p">${sgL(908, 563, 817, 464, "#ff7a3c", 7)}${et(916, 498, `Q`, "middle")}</g>`);
F["foto-aprinzatorn"] = () => peste("nt24aprinzator", `<g data-k="m">${sgL(997, 241, 997, 351, "#ffd166", 7)}${et(1037, 313, `L′`, "middle")}</g>`);
F["foto-gheatan4"] = () => peste("nl4gheata", `${et(555, 88, `°C`, "middle")}${et(872, 64, `${LB("cm³", "см³", "cm³")}`, "start")}`);
F["foto-vaseformen"] = () => peste("nt31vaseforme", `<g data-k="s"><ellipse class="inel" cx="466" cy="532" rx="141" ry="21" style="stroke:#ffd166"/><ellipse class="inel" cx="161" cy="245" rx="63" ry="18" style="stroke:#ffd166"/><ellipse class="inel" cx="816" cy="506" rx="129" ry="19" style="stroke:#ffd166"/><ellipse class="inel" cx="1162" cy="545" rx="154" ry="21" style="stroke:#ffd166"/></g>`);
F["foto-mieren"] = () => peste("nt31miere", ``);
F["foto-peliculan"] = () => peste("nt32pelicula", ``);
F["foto-agrafan"] = () => peste("nt32agrafa", `<g data-k="a">${sgL(748, 386, 748, 463, "#ff7a3c", 7)}${et(780, 482, `G`, "middle")}</g><g data-k="s">${sgL(394, 378, 337, 333, "#7ee0f5", 7)}${sgL(940, 378, 999, 333, "#7ee0f5", 7)}${et(293, 309, `Fₛ`, "middle")}${et(1045, 309, `Fₛ`, "middle")}</g>`);
F["foto-tuburin"] = () => peste("nt32tuburi", `<g data-k="t"><path d="M346 555L386 555" stroke="#1d4ed8" stroke-width="4" fill="none"/><path d="M346 191L386 191" stroke="#1d4ed8" stroke-width="4" fill="none"/>${sgL(362, 370, 362, 212, "#1d4ed8", 5)}${sgL(362, 370, 362, 534, "#1d4ed8", 5)}${et(334, 378, `h`, "middle")}</g>`);
F["foto-cristalen"] = () => peste("nt33cristale", ``);
F["foto-obsidiann"] = () => peste("nt33obsidian", ``);
F["foto-trambulinan"] = () => peste("nt34trambulina", `<g data-k="s">${sgL(450, 326, 364, 309, "#7ee0f5", 6)}${sgL(450, 326, 536, 349, "#7ee0f5", 6)}</g><g data-k="j">${sgL(498, 482, 560, 496, "#ff7a3c", 6)}${sgL(772, 535, 702, 520, "#ff7a3c", 6)}</g><g data-k="g">${sgL(1069, 322, 1069, 431, "#ffd166", 7)}${et(1101, 402, `F`, "middle")}</g>`);
F["foto-intinderen"] = () => peste("nt34intindere", `<g data-k="f">${sgL(555, 273, 555, 240, "#ffd166", 7)}${et(522, 257, `F`, "middle")}${sgL(555, 426, 555, 459, "#ffd166", 7)}${et(522, 458, `F`, "middle")}</g><g data-k="g"><ellipse class="inel" cx="675" cy="347" rx="48" ry="64" style="stroke:#7ee0f5"/></g>`);
F["foto-gravesanden"] = () => peste("nt35gravesande", `<g data-k="b">${sgL(796, 354, 833, 354, "#ff7a3c", 6)}${sgL(666, 354, 628, 354, "#ff7a3c", 6)}</g>`);
F["foto-rostpodn"] = () => peste("nt35rostpod", `<g data-k="p">${sgL(96, 611, 246, 611, "#ffd166", 7)}${sgL(1286, 611, 1168, 611, "#ffd166", 7)}${et(181, 587, `Δl`, "middle")}</g>`);
F["foto-rufen"] = () => peste("nt36rufe", ``);
F["foto-ceatavalen"] = () => peste("nt36ceatavale", ``);
F["foto-cositorn"] = () => peste("nt37cositor", `<g data-k="l">${et(812, 354, `232 °C`, "middle")}</g>`);
F["foto-gheatauscatan"] = () => peste("nt37gheatauscata", `<g data-k="j">${sgL(1141, 378, 1226, 476, "#7ee0f5", 6)}${sgL(265, 418, 174, 517, "#7ee0f5", 6)}</g>`);
F["foto-picaturin5"] = () => peste("nl5picaturi", `<g data-k="p">${sgL(772, 402, 772, 447, "#ff7a3c", 6)}${et(836, 458, `m₀g`, "middle")}${sgL(772, 386, 772, 328, "#7ee0f5", 6)}${et(836, 354, `σπD`, "middle")}</g>`);
F["foto-jetn"] = () => peste("nt45jet", `<g data-k="b">${et(720, 478, `+`, "middle")}${et(780, 460, `+`, "middle")}${et(840, 442, `+`, "middle")}${et(1000, 398, `+`, "middle")}</g><g data-k="a">${sgL(560, 560, 632, 540, "#7ee0f5", 6)}</g>`);
/* == sfârșit imagini noi == */
F["foto-detector69"] = () => peste("fde69", "");
/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 11, UMT = { "1-8": ["pg", "Vg", "Tk"], "2-8": ["Q1t", "Lgz", "etm"], "6-2": ["Rr", "rho", "Tk"], "6-7": ["I", "U", "Rr"] }, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
const UM = {
  "m": { f: 1, tr: ["1 km = 1000 m", "1 cm = 0,01 m", "1 mm = 0,001 m"] },
  "s": { f: 1, tr: ["1 min = 60 s", "1 h = 3600 s", "1 ms = 0,001 s"] },
  "kg": { f: 1, tr: ["1 t = 1000 kg", "1 g = 0,001 kg", "1 mg = 10⁻⁶ kg"] },
  "A": { f: 1, tr: ["1 mA = 0,001 A", "1 μA = 10⁻⁶ A"] },
  "K": { f: 1, tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "mol": { f: 1, tr: ["1 kmol = 1000 mol"] },
  "m/s": { tr: ["36 km/h = 10 m/s", "1 km/s = 1000 m/s"] },
  "m/s²": {},
  "N": { eq: "1 N = 1 kg·m/s²", k: 11, tr: ["1 kN = 1000 N", "1 mN = 0,001 N"] },
  "N/kg": { eq: "1 N/kg = 1 m/s²", k: 11 },
  "N/m": { tr: ["1 N/cm = 100 N/m"] },
  "Pa": { eq: "1 Pa = 1 N/m²", tr: ["1 kPa = 1000 Pa", "1 MPa = 10⁶ Pa", "1 atm ≈ 10⁵ Pa"] },
  "m²": { tr: ["1 dm² = 0,01 m²", "1 cm² = 0,0001 m²", "1 mm² = 10⁻⁶ m²"] },
  "m³": { tr: ["1 L = 1 dm³ = 0,001 m³", "1 mL = 1 cm³ = 10⁻⁶ m³"] },
  "kg/m³": { tr: ["1 g/cm³ = 1000 kg/m³"] },
  "J": { eq: "1 J = 1 N·m", tr: ["1 kJ = 1000 J", "1 MJ = 10⁶ J"] },
  "W": { eq: "1 W = 1 J/s", tr: ["1 kW = 1000 W", "1 MW = 10⁶ W"] },
  "Hz": { eq: "1 Hz = 1 s⁻¹", tr: ["1 kHz = 1000 Hz", "1 MHz = 10⁶ Hz"] },
  "°C": { tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "°F": { alt: 1, tr: ["32 °F = 0 °C", "212 °F = 100 °C"] },
  "kWh": { alt: 1, eq: "1 kWh = 3,6·10⁶ J", tr: ["1 kWh = 1000 W · 3600 s"] },
  "J/(kg·°C)": { tr: ["1 kJ/(kg·°C) = 1000 J/(kg·°C)"] },
  "J/(kg·K)": { tr: ["1 kJ/(kg·K) = 1000 J/(kg·K)"] },
  "J/°C": { tr: ["1 kJ/°C = 1000 J/°C"] }, "J/K": {},
  "J/kg": { tr: ["1 kJ/kg = 1000 J/kg", "1 MJ/kg = 10⁶ J/kg"] },
  "J/(mol·K)": {}, "J/m³": { eq: "1 J/m³ = 1 Pa", k: 11 },
  "kg/mol": { tr: ["1 g/mol = 0,001 kg/mol"] }, "m³/mol": { tr: ["1 L/mol = 0,001 m³/mol"] },
  "m⁻³": { tr: ["1 cm⁻³ = 10⁶ m⁻³"] }, "mol⁻¹": {}, "K⁻¹": {},
  "C": { eq: "1 C = 1 A·s", tr: ["1 μC = 10⁻⁶ C", "1 nC = 10⁻⁹ C"] },
  "V": { eq: "1 V = 1 J/C", tr: ["1 kV = 1000 V", "1 mV = 0,001 V"] },
  "V/m": { eq: "1 V/m = 1 N/C", tr: ["1 kV/m = 1000 V/m"] },
  "N/C": { eq: "1 N/C = 1 V/m", k: 11, tr: ["1 kN/C = 1000 N/C"] },
  "Ω": { eq: "1 Ω = 1 V/A", tr: ["1 kΩ = 1000 Ω", "1 MΩ = 10⁶ Ω"] },
  "Ω·m": { tr: ["1 Ω·mm²/m = 10⁻⁶ Ω·m"] },
  "F": { eq: "1 F = 1 C/V", tr: ["1 μF = 10⁻⁶ F", "1 nF = 10⁻⁹ F", "1 pF = 10⁻¹² F"] },
  "T": { eq: "1 T = 1 N/(A·m)", tr: ["1 mT = 0,001 T"] },
  "Wb": { eq: "1 Wb = 1 T·m²", tr: ["1 mWb = 0,001 Wb"] },
  "H": { eq: "1 H = 1 Wb/A", tr: ["1 mH = 0,001 H"] },
  "C²/(N·m²)": { eq: "1 C²/(N·m²) = 1 F/m", k: 11 },
  "Gy": { eq: "1 Gy = 1 J/kg", tr: ["1 mGy = 0,001 Gy"] },
  "Sv": { eq: "1 Sv = 1 J/kg", tr: ["1 mSv = 0,001 Sv", "1 μSv = 10⁻⁶ Sv"] },
  "kg/C": { tr: ["1 mg/C = 10⁻⁶ kg/C"] }, "C/mol": {},
  "dioptrie (m⁻¹)": { d: ["m⁻¹", "м⁻¹", "m⁻¹"] },
  "rot/s": { eq: "1 rot/s = 1 Hz", k: 8 },
  "%": { alt: 2, tr: ["100 % = 1", "25 % = 0,25"] },
  "°": { tr: ["180° = π rad"], k: 11 }
};
const MICI = KL === 9 ? ["lam"] : KL === 11 ? ["r0m", "lmb"] : [];      // lungimi foarte mici: se arată μm și nm
const RUU = { "μm": "мкм", nm: "нм", kWh: "кВт·ч", rot: "об", mol: "моль", kmol: "кмоль", atm: "атм", min: "мин", rad: "рад", ms: "мс", h: "ч", s: "с", km: "км", dm: "дм", cm: "см", mm: "мм", m: "м", mg: "мг", kg: "кг", g: "г", t: "т", mL: "мл", L: "л",
  kPa: "кПа", MPa: "МПа", Pa: "Па", kN: "кН", mN: "мН", N: "Н", kJ: "кДж", MJ: "МДж", J: "Дж", kW: "кВт", MW: "МВт", W: "Вт", kHz: "кГц", MHz: "МГц", Hz: "Гц", mA: "мА", "μA": "мкА", A: "А", kV: "кВ", mV: "мВ", V: "В", "μC": "мкКл", nC: "нКл", C: "Кл",
  "kΩ": "кОм", "MΩ": "МОм", "Ω": "Ом", "μF": "мкФ", nF: "нФ", pF: "пФ", F: "Ф", mT: "мТл", T: "Тл", mWb: "мВб", Wb: "Вб", mH: "мГн", H: "Гн", mGy: "мГр", Gy: "Гр", mSv: "мЗв", "μSv": "мкЗв", Sv: "Зв", K: "К" };
/* scrie unitatea sau transformarea în limba paginii */
const scrieU = (x) => LM === "ru" ? x.replace(/(°?)([A-Za-zμΩ]+)/g, (m, g, u) => (g || !RUU[u] ? m : RUU[u])) : LM === "en" ? x.replace(/(\d),(\d)/g, "$1.$2").replace(/\brot\b/g, "rev") : x;
const UMK = {}; Object.keys(UM).forEach((k) => { UMK[UM[k].d ? k : scrieU(k)] = UMK[k] = k; });
UMK["дптр (м⁻¹)"] = UMK["dioptre (m⁻¹)"] = "dioptrie (m⁻¹)";
IX.unit = (b) => {
  const G = [], fara = [], alt = {};
  b.lista.forEach((k) => {
    const q = Q[k]; if (!q) return;
    if (/^[–-]$/.test(q.u)) { (/adimens|^dimens|^безразм/.test(q.un) ? fara : (alt[q.un] = alt[q.un] || [])).push(k); return; }
    let g = G.find((z) => z.u === q.u); if (!g) G.push(g = { u: q.u, un: q.un, l: [] }); g.l.push(k);
  });
  if (!G.length && !fara.length) return "";
  const marime = (k) => `<li>${IX.q(k)}<span>${Q[k].n}</span></li>`;
  const card = (g) => {
    const o = UM[UMK[g.u]] || {}, mici = g.u === (LM === "ru" ? "м" : "m") && g.l.some((k) => MICI.includes(k)), eq = o.eq && KL >= (o.k || 0) ? scrieU(o.eq) : "", tr = (mici ? ["1 mm = 0,001 m", "1 μm = 10⁻⁶ m", "1 nm = 10⁻⁹ m"] : o.tr || []).filter(() => o.eq || KL >= (o.k || 0)).map(scrieU);
    return `<div class="um"><div class="um-s${g.u.length > 6 ? " lung" : ""}">${o.d ? LU(...o.d) : g.u}</div><div class="um-d"><b class="um-n">${g.un}</b>${o.f ? `<i class="um-f">${LU("unitate fundamentală", "основная единица СИ", "SI base unit")}</i>` : ""}${o.alt === 1 ? `<i class="um-f nu">${LU("nu este unitate SI", "не единица СИ", "not an SI unit")}</i>` : ""}
      <ul>${g.l.map(marime).join("")}</ul>${eq ? `<p class="um-e">${eq}</p>` : ""}${tr.length ? `<p class="um-t">${tr.map((z) => `<span>${z}</span>`).join("")}</p>` : ""}</div></div>`;
  };
  const rand = (t, l) => `<div class="um-x"><b>${t}</b><ul>${l.map(marime).join("")}</ul></div>`;
  return `<div class="fbox ubox"><div class="fb-h"><span class="lbl">${LU("Unități", "Единицы", "Units")}</span> ${LU("Unitățile de măsură în SI", "Единицы измерения в СИ", "Units of measurement in SI")}</div>
    <div class="um-g">${G.map(card).join("")}</div>${fara.length ? rand(LU("Fără unitate de măsură:", "Без единицы измерения:", "Without a unit:"), fara) : ""}${Object.keys(alt).map((t) => rand(t[0].toUpperCase() + t.slice(1) + ":", alt[t])).join("")}
    ${G.length ? `<p class="um-r">${LU("Înainte de calcul, transformă toate valorile în aceste unități.", "Перед расчётом переведи все значения в эти единицы.", "Before calculating, convert all the values to these units.")}</p>` : ""}</div>`;
};
/* adaugă caseta în lista de blocuri a temei: după ultima formulă, altfel înainte de „Reține” */
IX.cuUnitati = (l, id) => {
  const m = l.find((b) => b.t === "marimi"), lista = m ? m.lista : UMT[id]; if (!lista) return l;
  let i = l.map((b) => b.t).lastIndexOf("fbox"); i = i >= 0 ? i + 1 : l.findIndex((b) => b.t === "ret" || b.t === "marimi"); if (i < 0) i = l.length;
  return [...l.slice(0, i), { t: "unit", lista }, ...l.slice(i)];
};
/* sfârșit unități */
})();
