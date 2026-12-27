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
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${esc(k)}">${b.semn ? b.semn[k] : Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota}</div>` : ""}
    <div class="fb-leg">${leg}</div>${forme}</div>`;
};
IX.leagaFbox = (el, b) => {
  if (!b.forme) return;
  const f = el.querySelector(".fb-f"), baza = b.f, rev = el.querySelector('[data-f=""]');
  /* formula lungă se micșorează până încape în casetă */
  const incape = (f) => { f.style.fontSize = ""; for (let m = 34; m >= 17 && f.scrollWidth > f.clientWidth + 1; m--) f.style.fontSize = m + "px"; };
  requestAnimationFrame(() => incape(el.querySelector(".fb-f")));
  el.querySelectorAll("[data-f]").forEach((x) => x.onclick = () => {
    const k = x.dataset.f;
    f.classList.remove("anim"); void f.offsetWidth; f.classList.add("anim");
    f.innerHTML = k ? b.forme[k] : baza; rev.hidden = !k;
    el.querySelectorAll("[data-f]").forEach((y) => y.classList.toggle("on", y === x && !!k));
    incape(el.querySelector(".fb-f"));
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
/* == imagini noi == */
{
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
F["foto-busolax"] = () => peste("xt11busola", `<g data-k="n">${et(651, 241, `N`, "middle")}</g><g data-k="s">${et(313, 555, `S`, "middle")}</g>`);
F["foto-inelex"] = () => peste("xt11inele", `<g data-k="a">${sgL(852, 201, 852, 156, "#7ee0f5", 6)}${sgL(852, 201, 852, 246, "#ff7a3c", 6)}${et(884, 153, `F`, "middle")}${et(884, 261, `G`, "middle")}</g>`);
F["foto-solenoidx"] = () => peste("xt11solenoid", `<g data-k="n">${et(1053, 257, `N`, "middle")}</g><g data-k="s">${et(289, 257, `S`, "middle")}</g><g data-k="i">${sgL(386, 418, 938, 418, "#ffd166", 7)}${et(989, 426, `B`, "middle")}</g>`);
F["foto-motorasx"] = () => peste("xt12motoras", `<g data-k="m">${sgL(1005, 450, 1005, 381, "#7ee0f5", 7)}${et(1037, 410, `B`, "middle")}</g>`);
F["foto-leaganx"] = () => peste("xt12leagan", `${et(1101, 68, `N`, "middle")}${et(1101, 490, `S`, "middle")}<g data-k="n">${sgL(748, 153, 748, 367, "#7ee0f5", 6)}${et(715, 273, `B`, "middle")}</g><g data-k="f">${sgL(997, 366, 1122, 366, "#ff7a3c", 8)}${et(1170, 375, `F`, "middle")}</g><g data-k="t">${et(908, 402, `I ⊙`, "middle")}</g>`);
F["foto-difuzorx"] = () => peste("xt12difuzor", `<g data-k="b">${sgL(674, 378, 674, 332, "#ff7a3c", 7)}${sgL(674, 378, 674, 423, "#ff7a3c", 7)}</g>`);
F["foto-fasciculx"] = () => peste("xt13fascicul", `<g data-k="b">${et(804, 201, `⊙`, "middle")}${et(965, 201, `⊙`, "middle")}${et(804, 354, `⊙`, "middle")}${et(965, 354, `⊙`, "middle")}${et(804, 595, `⊙`, "middle")}${et(965, 595, `⊙`, "middle")}${et(965, 482, `⊙`, "middle")}${et(1037, 482, `B`, "middle")}</g><g data-k="s">${sgL(450, 450, 450, 365, "#ff7a3c", 7)}${et(410, 402, `Fʟ`, "middle")}</g><g data-k="t">${sgL(450, 531, 536, 531, "#7ee0f5", 6)}${et(579, 522, `υ`, "middle")}</g>`);
F["foto-aurorax"] = () => peste("xt13aurora", ``);
F["foto-urmex"] = () => peste("xt14urme", ``);
F["foto-ciclotronx"] = () => peste("xt14ciclotron", `<g data-k="p">${sgL(450, 450, 450, 365, "#7ee0f5", 7)}${et(418, 402, `B`, "middle")}</g>`);
F["foto-spectrometrux"] = () => peste("xt14spectrometru", ``);
F["foto-ferofluidx"] = () => peste("xt15ferofluid", ``);
F["foto-tolex"] = () => peste("xt15tole", ``);
F["foto-discx"] = () => peste("xt15disc", ``);
F["foto-inel-k1x"] = () => peste("xt16inelk1", `<g data-k="g"><path d="M1108 364L1148 299" stroke="#dc2626" stroke-width="6" fill="none"/></g><g data-k="b">${sgL(599, 487, 741, 487, "#7ee0f5", 8)}${et(677, 555, `B`, "middle")}</g><g data-k="b1">${sgL(470, 178, 516, 178, "#ffd166", 7)}${et(502, 159, `I`, "middle")}</g><g data-k="k">${et(265, 579, `K`, "middle")}</g>`);
F["foto-lanternax"] = () => peste("xt16lanterna", `<g data-k="m">${sgL(804, 450, 726, 460, "#ffd166", 7)}${sgL(812, 449, 889, 440, "#ffd166", 7)}</g>`);
F["foto-plitax"] = () => peste("xt16plita", ``);
F["foto-chitarax"] = () => peste("xt16chitara", ``);
F["foto-scanteiex"] = () => peste("xt17scanteie", ``);
F["foto-bobinex"] = () => peste("xt17bobine", ``);
F["foto-balastx"] = () => peste("xt17balast", ``);
F["foto-irmx"] = () => peste("xt18irm", ``);
F["foto-ridicatx"] = () => peste("xt18ridicat", ``);
F["foto-farafirx"] = () => peste("xt18farafir", `<g data-k="b"><ellipse class="inel" cx="1031" cy="474" rx="189" ry="104" style="stroke:#ffd166"/></g>`);
F["foto-leaganxl"] = () => peste("xl1leagan", ``);
}
/* == sfârșit imagini noi == */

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

/* 6.1 Experimentul Tolman–Stewart */
F.tolman = () => {
  let sp = ""; for (let x = 130; x <= 290; x += 16) sp += `<ellipse cx="${x}" cy="130" rx="9" ry="58" class="st1" style="stroke-width:2.5;stroke:#b9824f"/>`;
  return `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Experimentul Tolman și Stewart: o bobină rotită rapid și oprită brusc; electronii își continuă mișcarea prin inerție și galvanometrul arată un curent scurt">${def("ts")}
  <line class="st1" style="stroke-width:6" x1="40" y1="130" x2="420" y2="130"/>
  <g data-k="rot"><path class="st5" style="fill:none" d="M78 82 A 22 48 0 1 1 78 178" marker-end="url(#tsr)"/><text class="tx it" x="50" y="70" text-anchor="middle">ω</text></g>
  <g data-k="bob">${sp}<text class="tx sm" x="210" y="44" text-anchor="middle">bobina</text></g>
  <g data-k="disc"><ellipse cx="350" cy="130" rx="8" ry="40" class="fl-w"/><ellipse cx="390" cy="130" rx="8" ry="40" class="fl-w"/><text class="tx sm" x="370" y="78" text-anchor="middle">discuri</text></g>
  <g data-k="galv">${fir5("350,170 350,240 573,240")}${fir5("390,170 390,205 680,205 680,240 607,240")}${ap5(590, 240, "G")}<line class="st2" x1="340" y1="176" x2="360" y2="176"/><line class="st2" x1="380" y1="176" x2="400" y2="176"/></g>
  <g data-k="in">${el5(180, 130)}${el5(240, 130)}${fv("ts", "b", 192, 152, 232, 152)}<text class="tx sm" x="210" y="216" text-anchor="middle">electronii continuă să se miște</text></g></svg>`;
};

/* 6.1 Rezistivitatea metalelor în funcție de temperatură */
F.rhoT = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Rezistivitatea metalului crește liniar cu temperatura; rezistivitatea constantanului aproape nu se schimbă">${def("rt")}
  ${axe6("rt", 80, 250, 660, 30, "t, °C", "ρ")}
  <g data-k="graf"><line class="st5" x1="80" y1="190" x2="620" y2="70"/><text class="tx sm" x="560" y="66" text-anchor="end">metal pur</text></g>
  <g data-k="rho0"><circle cx="80" cy="190" r="6" class="fl-k"/><text class="tx it" x="60" y="198" text-anchor="end">${si("ρ", "0", "")}</text></g>
  <g data-k="pt"><line class="st2 dash" x1="400" y1="119" x2="400" y2="250"/><line class="st2 dash" x1="400" y1="119" x2="80" y2="119"/><circle cx="400" cy="119" r="6" class="fl-k"/><text class="tx it" x="400" y="276" text-anchor="middle">t</text><text class="tx it" x="62" y="126" text-anchor="end">ρ</text></g>
  <g data-k="dr"><line class="st4" x1="420" y1="190" x2="420" y2="121"/><line class="st2 dash" x1="80" y1="190" x2="430" y2="190"/><text class="tx sm" x="432" y="160">Δρ = ρ₀αt</text></g>
  <g data-k="const"><line class="st4" style="stroke-width:2" x1="80" y1="222" x2="620" y2="218"/><text class="tx sm" x="620" y="240" text-anchor="end">constantan</text></g></svg>`;

/* 6.1 Supraconductibilitatea mercurului */
F.supraR = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Rezistența mercurului scade lent la răcire, iar la temperatura critică de 4,15 K devine brusc zero">${def("sr")}
  ${axe6("sr", 80, 240, 670, 30, "T, K", "R")}
  ${[2, 4, 6, 8].map((t) => `<line class="st2" x1="${80 + t * 65}" y1="236" x2="${80 + t * 65}" y2="244"/><text class="tx sm" x="${80 + t * 65}" y="262" text-anchor="middle">${t}</text>`).join("")}
  <g data-k="normal"><path class="st5" style="fill:none" d="M630 92 Q 470 120 350 152"/><text class="tx sm" x="560" y="86">starea normală</text></g>
  <g data-k="tc"><line class="st5" x1="350" y1="152" x2="350" y2="238"/><text class="tx it" x="350" y="40" text-anchor="middle">${si("T", "C", "")}</text><line class="st2 dash" x1="350" y1="52" x2="350" y2="150"/></g>
  <g data-k="supra"><line class="st4" style="stroke-width:6" x1="82" y1="238" x2="350" y2="238"/><text class="tx sm" x="210" y="222" text-anchor="middle">starea supraconductoare: R = 0</text></g></svg>`;

/* 6.2 Rezistivitatea semiconductorului și a metalului în funcție de temperatură */
F.rhoSemi = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Rezistivitatea semiconductorului scade la încălzire (curba 1), iar a metalului crește (curba 2)">${def("rs")}
  ${axe6("rs", 80, 240, 660, 30, "T", "ρ")}
  <g data-k="semi"><path class="st5" style="fill:none" d="M110 50 Q 170 200 620 222"/><text class="tx" x="128" y="56">1</text><text class="tx sm" x="140" y="96">semiconductor</text></g>
  <g data-k="metal"><line class="st4" x1="80" y1="200" x2="620" y2="120"/><text class="tx" x="628" y="118">2</text><text class="tx sm" x="610" y="150" text-anchor="end">metal</text></g></svg>`;

/* 6.2* Conducția intrinsecă: perechea electron–gol în cristalul de siliciu */
F.cristalSi = () => {
  const X = [120, 230, 340, 450, 560], Y = [70, 170, 270];
  let b = "", a = "";
  Y.forEach((y, j) => X.forEach((x, i) => {
    if (i < 4) b += leg6(x + 22, y, X[i + 1] - 22, y, j === 1 && i === 2);
    if (j < 2) b += leg6(x, y + 22, x, Y[j + 1] - 22, false);
    a += at6(x, y);
  }));
  return `<svg viewBox="0 0 720 330" class="ilus" role="img" aria-label="Cristalul de siliciu: un electron a părăsit legătura covalentă și a devenit liber, iar în locul lui a rămas un gol încărcat pozitiv">${def("cr")}
  <g data-k="leg">${b}</g><g data-k="at">${a}</g>
  <g data-k="gol"><circle cx="402" cy="170" r="16" class="st2 dash" style="stroke:#d9473a"/><text class="tx it" x="402" y="214" text-anchor="middle" style="fill:#d9473a">p</text></g>
  <g data-k="el"><circle cx="396" cy="120" r="8" fill="#2f6fd6"/><text class="tx it" x="414" y="112" style="fill:#2f6fd6">n</text>${fv("cr", "b", 386, 120, 354, 120)}</g>
  <g data-k="e">${lc("cr", 600, 310, 700, 310)}<text class="tx it" x="584" y="318" text-anchor="end" style="fill:var(--c4)">E</text></g></svg>`;
};

/* 6.2* Semiconductoare cu impurități: tip n (donor) și tip p (acceptor) */
F.dopaj = () => {
  const panou = (x0, imp, n) => {
    const X = [x0, x0 + 100, x0 + 200], Y = [60, 150, 240]; let b = "", a = "";
    Y.forEach((y, j) => X.forEach((x, i) => {
      if (i < 2) b += leg6(x + 22, y, X[i + 1] - 22, y, !n && j === 1 && i === 1);
      if (j < 2) b += leg6(x, y + 22, x, Y[j + 1] - 22, false);
      a += i === 1 && j === 1 ? at6(x, y, imp, 24, n ? "#7c3aed" : "#0e7490") : at6(x, y);
    }));
    return b + a;
  };
  return `<svg viewBox="0 0 720 320" class="ilus" role="img" aria-label="În stânga, fosforul cedează al cincilea electron: semiconductor de tip n. În dreapta, indiului îi lipsește un electron și apare un gol: semiconductor de tip p">${def("dp")}
  <g data-k="pn">${panou(60, "P", true)}<text class="tx" x="160" y="306" text-anchor="middle">tip n</text></g>
  <g data-k="pp">${panou(460, "In", false)}<text class="tx" x="560" y="306" text-anchor="middle">tip p</text></g>
  <g data-k="donor"><circle cx="198" cy="112" r="8" fill="#2f6fd6"/><text class="tx it" x="214" y="102" style="fill:#2f6fd6">e⁻</text></g>
  <g data-k="acc"><circle cx="610" cy="150" r="17" class="st2 dash" style="stroke:#d9473a"/><text class="tx sm" x="610" y="192" text-anchor="middle" style="fill:#d9473a">gol</text></g></svg>`;
};

/* 6.2* Joncțiunea p–n în sens direct și în sens invers; caracteristica diodei */
F.jonctiune = () => {
  const bloc = (y, w) => {
    let g = "", e = ""; for (let i = 0; i < 5; i++) { g += gol6(78 + i * 20, y + 20 + (i % 2) * 26, 7); e += `<circle cx="${(220 + w) + i * 22}" cy="${y + 20 + ((i + 1) % 2) * 26}" r="6" fill="#2f6fd6"/>`; }
    return `<rect x="60" y="${y}" width="140" height="66" rx="4" class="fl-w"/><rect x="200" y="${y}" width="140" height="66" rx="4" class="fl-w"/><rect x="${200 - w}" y="${y}" width="${2 * w}" height="66" style="fill:#f59e0b;opacity:.35"/>${g}${e}<text class="tx" x="70" y="${y - 8}">p</text><text class="tx" x="326" y="${y - 8}">n</text>`;
  };
  return `<svg viewBox="0 0 720 320" class="ilus" role="img" aria-label="Joncțiunea p–n: în sens direct stratul de baraj se îngustează și curentul trece; în sens invers stratul se lărgește și curentul aproape lipsește">${def("jn")}
  <text class="tx sm" x="20" y="40">a)</text><text class="tx sm" x="20" y="190">b)</text>
  <g data-k="dir">${bloc(46, 8)}${fir5("60,79 30,79 30,140 180,140")}${batH5(180, 140)}${fir5("196,140 370,140 370,79 340,79")}<text class="tx sm" x="170" y="168">+</text><text class="tx sm" x="204" y="168">−</text>${fv("jn", "r", 230, 122, 290, 122)}<text class="tx it" x="300" y="128" style="fill:var(--c5)">I</text></g>
  <g data-k="inv">${bloc(196, 22)}${fir5("60,229 30,229 30,290 180,290")}${batH5(180, 290)}${fir5("196,290 370,290 370,229 340,229")}<text class="tx sm" x="170" y="318">+</text><text class="tx sm" x="204" y="318">−</text></g>
  <g data-k="baraj"><line class="st2 dash" x1="200" y1="36" x2="200" y2="118"/><text class="tx sm" x="200" y="30" text-anchor="middle">stratul de baraj</text></g>
  <g data-k="graf">${axe6("jn", 560, 230, 700, 40, "U", "I")}<line class="st1" style="stroke-width:2" x1="430" y1="230" x2="560" y2="230"/><path class="st5" style="fill:none" d="M430 234 L 560 232 Q 620 228 650 50"/></g>
  <g data-k="simb"><line class="st1" x1="500" y1="290" x2="530" y2="290"/><polygon points="530,276 530,304 556,290" class="fl-k"/><line class="st1" x1="558" y1="274" x2="558" y2="306"/><line class="st1" x1="558" y1="290" x2="590" y2="290"/></g></svg>`;
};

/* 6.3 Baia electrolitică */
F.electroliza = () => {
  let c = "", n = "";
  [[300, 150], [340, 210], [380, 130], [420, 190]].forEach(([x, y]) => { c += ion6(x, y, 1) + fv("el", "r", x + 14, y, x + 40, y); });
  [[310, 180], [360, 240], [400, 160], [430, 230]].forEach(([x, y]) => { n += ion6(x, y, -1) + fv("el", "b", x - 14, y, x - 40, y); });
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Baia electrolitică: ionii pozitivi se deplasează spre catod, ionii negativi spre anod">${def("el")}
  <g data-k="sol"><rect x="170" y="100" width="380" height="180" rx="10" style="fill:#5aa8ff;opacity:.16"/><path class="st1" style="fill:none" d="M170 80 L170 280 L550 280 L550 80"/></g>
  <g data-k="sursa">${fir5("240,70 240,30 350,30")}${batH5(350, 30)}${fir5("366,30 480,30 480,70")}<text class="tx sm" x="334" y="20">+</text><text class="tx sm" x="376" y="20">−</text></g>
  <g data-k="anod"><rect x="228" y="70" width="24" height="170" rx="3" fill="#d9473a"/><text class="tx sm" x="160" y="130" text-anchor="end">anod (+)</text></g>
  <g data-k="catod"><rect x="468" y="70" width="24" height="170" rx="3" fill="#2f6fd6"/><text class="tx sm" x="560" y="130">catod (−)</text></g>
  <g data-k="cat">${c}</g><g data-k="an">${n}</g></svg>`;
};

/* 6.4 Ionizarea aerului de flacără */
F.ionizareGaz = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Două discuri încărcate, legate la un electrometru; flacăra dintre ele ionizează aerul și electrometrul se descarcă">${def("ig")}
  <g data-k="disc"><ellipse cx="200" cy="130" rx="10" ry="70" fill="#d9473a"/><ellipse cx="330" cy="130" rx="10" ry="70" fill="#2f6fd6"/><text class="tx" x="180" y="56" text-anchor="middle">+</text><text class="tx" x="350" y="56" text-anchor="middle">−</text></g>
  <g data-k="electro">${fir5("200,60 200,30 560,30 560,96")}${fir5("330,200 330,270 610,270 610,230")}<circle cx="560" cy="170" r="62" class="fl-w"/><line class="st1" x1="560" y1="96" x2="560" y2="180"/><line class="st5" x1="560" y1="150" x2="590" y2="190"/><circle cx="560" cy="150" r="4" class="fl-k"/></g>
  <g data-k="flac"><rect x="245" y="245" width="40" height="30" rx="4" class="fl-w"/><path d="M265 245 C 250 225 258 205 265 190 C 272 205 280 225 265 245 Z" fill="#f59e0b"/></g>
  <g data-k="ioni">${ion6(236, 150, 1, 9)}${fv("ig", "r", 236, 136, 236, 112)}${ion6(294, 120, -1, 9)}${fv("ig", "b", 294, 106, 294, 82)}<circle cx="268" cy="168" r="5" fill="#2f6fd6"/></g></svg>`;

/* 6.5 Dioda cu vid și simbolul ei */
F.diodaVid = () => {
  let nor = ""; [[196, 110], [224, 98], [188, 150], [232, 140], [200, 186], [226, 196], [214, 124], [205, 168]].forEach(([x, y]) => (nor += `<circle cx="${x}" cy="${y}" r="4.5" fill="#2f6fd6"/>`));
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Dioda cu vid: catodul încălzit emite electroni care formează un nor; anodul pozitiv îi atrage. În dreapta, simbolul diodei">${def("dv")}
  <g data-k="tub"><rect x="80" y="30" width="260" height="240" rx="110" class="st2"/><text class="tx sm" x="80" y="292">tub vidat</text></g>
  <g data-k="anod"><rect x="140" y="80" width="140" height="140" rx="4" class="st1" style="stroke-width:6"/>${fir5("280,150 400,150")}<text class="tx it" x="300" y="138">A</text><text class="tx sm" x="404" y="142">+</text></g>
  <g data-k="catod"><polyline class="st1" style="stroke:#f59e0b;stroke-width:4" points="210,70 200,95 220,120 200,145 220,170 200,195 210,230"/>${fir5("210,230 210,292")}<text class="tx it" x="226" y="262">C</text><text class="tx sm" x="196" y="290" text-anchor="end">−</text></g>
  <g data-k="nor">${nor}${fv("dv", "b", 236, 160, 270, 160)}</g>
  <g data-k="simb"><circle cx="560" cy="150" r="64" class="fl-w"/><line class="st1" x1="528" y1="118" x2="592" y2="118"/><line class="st1" x1="560" y1="118" x2="560" y2="60"/><path class="st1" d="M530 196 L 560 172 L 590 196"/><line class="st1" x1="530" y1="196" x2="530" y2="240"/><line class="st1" x1="590" y1="196" x2="590" y2="240"/><text class="tx it" x="578" y="80">A</text><text class="tx it" x="606" y="230">C</text></g></svg>`;
};

/* 6.5 Caracteristica diodei cu vid pentru două temperaturi ale catodului */
F.graficDioda = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Intensitatea curentului prin dioda cu vid crește cu tensiunea până la valoarea de saturație, care este mai mare la temperatura mai înaltă a catodului">${def("gd")}
  ${axe6("gd", 140, 250, 690, 30, "U", "I")}<line class="st1" style="stroke-width:2" x1="70" y1="250" x2="140" y2="250"/>
  <g data-k="t1"><path class="st4" style="fill:none" d="M110 250 C 220 244 300 150 420 140 L 660 140"/><text class="tx it" x="664" y="132">${si("T", "1", "c4")}</text></g>
  <g data-k="t2"><path class="st5" style="fill:none" d="M110 250 C 230 240 360 80 500 70 L 660 70"/><text class="tx it" x="664" y="62">${si("T", "2", "c5")}</text></g>
  <g data-k="sat"><line class="st2 dash" x1="140" y1="140" x2="420" y2="140"/><line class="st2 dash" x1="140" y1="70" x2="500" y2="70"/><text class="tx it" x="124" y="146" text-anchor="end">${si("I", "S1", "")}</text><text class="tx it" x="124" y="76" text-anchor="end">${si("I", "S2", "")}</text></g>
  <g data-k="neg"><circle cx="110" cy="250" r="6" class="fl-k"/><text class="tx sm" x="100" y="278" text-anchor="middle">U &lt; 0</text></g></svg>`;

/* 6.5* Tubul cu fascicul electronic */
F.tubCatodic = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Tubul cu fascicul electronic: tunul electronic, plăcile de deviere verticală și orizontală și ecranul fluorescent">${def("tc")}
  <path class="st2" style="fill:none" d="M30 110 L 330 110 L 650 24 L 650 256 L 330 170 L 30 170 Z"/>
  <g data-k="tun"><polyline class="st1" style="stroke:#f59e0b;stroke-width:3" points="44,128 50,140 56,128 62,140 68,128"/><rect x="74" y="126" width="8" height="18" fill="#9ca3af"/><rect x="90" y="118" width="34" height="34" rx="3" class="st1" style="stroke-width:2.5"/><rect x="140" y="120" width="30" height="30" rx="3" class="st1" style="stroke-width:2.5"/><rect x="186" y="116" width="44" height="38" rx="3" class="st1" style="stroke-width:2.5"/>
    <text class="tx sm" x="56" y="104" text-anchor="middle">F</text><text class="tx sm" x="78" y="186" text-anchor="middle">C</text><text class="tx sm" x="107" y="104" text-anchor="middle">Em</text><text class="tx sm" x="155" y="186" text-anchor="middle">A₁</text><text class="tx sm" x="208" y="104" text-anchor="middle">A₂</text></g>
  <g data-k="pv"><line class="st1" style="stroke-width:5" x1="250" y1="122" x2="300" y2="122"/><line class="st1" style="stroke-width:5" x1="250" y1="148" x2="300" y2="148"/><text class="tx sm" x="275" y="200" text-anchor="middle">PV</text></g>
  <g data-k="po"><rect x="320" y="118" width="16" height="10" class="fl-k"/><rect x="340" y="142" width="16" height="10" class="fl-k"/><text class="tx sm" x="340" y="100" text-anchor="middle">PO</text></g>
  <g data-k="fas"><path class="st4" style="fill:none;stroke-width:3" d="M82 135 L 260 135 Q 340 130 646 82"/></g>
  <g data-k="ecran"><line class="st1" style="stroke:#16a34a;stroke-width:6" x1="650" y1="26" x2="650" y2="254"/><circle cx="650" cy="82" r="9" fill="#5fe39a"/><text class="tx sm" x="676" y="146" text-anchor="middle">E</text><text class="tx sm" x="672" y="84">Sp</text></g></svg>`;

/* 6.6 Mișcarea ordonată a electronilor într-o porțiune de conductor */
F.driftE = () => {
  let e = ""; [[180, 112], [250, 150], [320, 112], [390, 150], [460, 112], [520, 150]].forEach(([x, y]) => (e += el5(x, y)));
  return `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Porțiune de conductor cu lungimea l și secțiunea S; electronii se mișcă ordonat cu viteza medie υ, opus câmpului E">${def("de")}
  <g data-k="sec"><rect x="120" y="90" width="440" height="84" rx="10" class="fl-w"/><ellipse cx="160" cy="132" rx="14" ry="42" class="st2 dash"/><ellipse cx="520" cy="132" rx="14" ry="42" class="st2 dash"/><text class="tx" x="160" y="80" text-anchor="middle">1</text><text class="tx" x="520" y="80" text-anchor="middle">2</text><text class="tx it" x="560" y="80">S</text></g>
  <g data-k="el">${e}${fv("de", "b", 300, 150, 262, 150)}<text class="tx it" x="276" y="196" text-anchor="middle" style="fill:#2f6fd6">υ</text></g>
  <g data-k="e">${lc("de", 240, 40, 440, 40)}<text class="tx it" x="452" y="47" style="fill:var(--c4)">E</text></g>
  <g data-k="i">${fv("de", "r", 600, 132, 680, 132)}<text class="tx it" x="690" y="140" style="fill:var(--c5)">I</text></g>
  <g data-k="l"><line class="st1" style="stroke-width:1.5" x1="160" y1="228" x2="520" y2="228"/><line class="st1" style="stroke-width:1.5" x1="160" y1="218" x2="160" y2="238"/><line class="st1" style="stroke-width:1.5" x1="520" y1="218" x2="520" y2="238"/><text class="tx it" x="340" y="258" text-anchor="middle">l</text></g></svg>`;
};

/* 6.7 Tranzistorul n–p–n și simbolul lui */
F.tranzistor = () => `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Tranzistorul n–p–n: emitorul, baza subțire și colectorul formează două joncțiuni; în dreapta, simbolul tranzistorului">${def("tr")}
  <g data-k="e"><rect x="80" y="70" width="140" height="90" rx="4" class="fl-w"/><text class="tx" x="150" y="122" text-anchor="middle">n</text>${fir5("150,160 150,220")}<text class="tx" x="150" y="246" text-anchor="middle">E</text><text class="tx sm" x="150" y="270" text-anchor="middle">emitor</text></g>
  <g data-k="b"><rect x="220" y="70" width="40" height="90" style="fill:#f59e0b;opacity:.45"/><text class="tx" x="240" y="122" text-anchor="middle">p</text>${fir5("240,70 240,30")}<text class="tx" x="256" y="30">B</text><text class="tx sm" x="270" y="52">baza</text></g>
  <g data-k="c"><rect x="260" y="70" width="140" height="90" rx="4" class="fl-w"/><text class="tx" x="330" y="122" text-anchor="middle">n</text>${fir5("330,160 330,220")}<text class="tx" x="330" y="246" text-anchor="middle">C</text><text class="tx sm" x="330" y="270" text-anchor="middle">colector</text></g>
  <g data-k="j"><line class="st2 dash" x1="220" y1="60" x2="220" y2="180"/><line class="st2 dash" x1="260" y1="60" x2="260" y2="180"/><text class="tx sm" x="240" y="200" text-anchor="middle">două joncțiuni</text></g>
  <g data-k="simb"><circle cx="570" cy="145" r="58" class="fl-w"/><line class="st1" style="stroke-width:5" x1="548" y1="112" x2="548" y2="178"/>${fir5("470,145 548,145")}${fir5("548,128 596,96 596,50")}<line class="st1" x1="548" y1="162" x2="590" y2="190"/>${fv("tr", "k", 560, 170, 592, 191)}${fir5("594,192 594,240")}<text class="tx" x="472" y="134">B</text><text class="tx" x="608" y="62">C</text><text class="tx" x="608" y="236">E</text></g></svg>`;

/* 6.9 Caracteristica curent–tensiune a descărcării în gaz */
F.descarcareIU = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Intensitatea curentului prin gaz: la început crește proporțional cu tensiunea, apoi ajunge la saturație, iar la tensiuni mari crește brusc prin ionizarea prin ciocniri">${def("di")}
  ${axe6("di", 90, 250, 680, 30, "U", "I")}
  <g data-k="oa"><line class="st5" x1="90" y1="250" x2="220" y2="170"/><text class="tx" x="76" y="270">O</text><text class="tx" x="206" y="160">A</text></g>
  <g data-k="ab"><path class="st5" style="fill:none" d="M220 170 Q 270 140 330 132"/><text class="tx" x="330" y="122">B</text></g>
  <g data-k="bc"><line class="st5" x1="330" y1="132" x2="520" y2="132"/><text class="tx" x="512" y="122">C</text><line class="st2 dash" x1="90" y1="132" x2="330" y2="132"/><text class="tx it" x="76" y="138" text-anchor="end">${si("I", "S", "")}</text></g>
  <g data-k="cd"><path class="st5" style="fill:none" d="M520 132 Q 580 126 612 40"/><text class="tx" x="626" y="48">D</text></g></svg>`;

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


/* ===== Mărimile capitolului 1 „Electromagnetismul” (clasa a XII-a) ===== */
const QEM = {
  Fem:   { s: sb("F", "m"), n: "forța electromagnetică", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra porțiunii de conductor parcurse de curent: Fm = IlB sin α" },
  Fmax:  { s: sb("F", "max"), n: "forța electromagnetică maximă", un: "newton", u: "N", d: "forța care acționează asupra conductorului așezat perpendicular pe liniile de inducție: Fmax = IlB" },
  lcd:   { s: it("l"), n: "lungimea porțiunii de conductor", un: "metru", u: "m", d: "lungimea porțiunii rectilinii de conductor care se află în câmpul magnetic" },
  alfa:  { s: it("α"), n: "unghiul dintre conductor (sau viteză) și inducția magnetică", un: "grad sau radian", u: "°", d: "unghiul dintre sensul curentului (sau vectorul vitezei particulei) și vectorul inducției magnetice B" },
  FLz:   { s: sb("F", "L"), n: "forța Lorentz", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra unei particule încărcate aflate în mișcare: FL = |q|υB sin α; este perpendiculară pe viteză" },
  vp:    { s: it("υ"), n: "viteza particulei", un: "metru pe secundă", u: "m/s", d: "viteza cu care se mișcă particula încărcată sau purtătorul de sarcină" },
  rT:    { s: it("r"), n: "raza traiectoriei", un: "metru", u: "m", d: "raza cercului descris de particula încărcată care se mișcă perpendicular pe liniile câmpului magnetic omogen: r = mυ/(|q|B)" },
  Trot:  { s: it("T"), n: "perioada de rotație", un: "secundă", u: "s", d: "timpul în care particula descrie un cerc complet: T = 2πm/(|q|B); nu depinde de viteză (la viteze mult mai mici decât c)" },
  nuRot: { s: it("ν"), n: "frecvența de rotație", un: "hertz", u: "Hz", d: "numărul de rotații complete într-o secundă: ν = 1/T" },
  acp:   { s: it("a"), n: "accelerația centripetă", un: "metru pe secundă la pătrat", u: "m/s²", d: "accelerația imprimată particulei de forța Lorentz; este orientată spre centrul cercului: a = υ²/r" },
  Ecin:  { s: sb("E", "c"), n: "energia cinetică", un: "joule", u: "J", d: "energia de mișcare a particulei: Ec = mυ²/2; în câmp magnetic ea nu se schimbă" },
  E0f:   { s: sb("E", "0"), n: "intensitatea câmpului electric din filtrul de viteze", un: "volt pe metru", u: "V/m", d: "câmpul electric dintre plăcile filtrului, perpendicular pe câmpul magnetic B₀" },
  B0f:   { s: sb("B", "0"), n: "inducția câmpului magnetic din filtrul de viteze", un: "tesla", u: "T", d: "prin filtru trec nedeviate doar particulele cu viteza υ = E₀/B₀" },
  mur:   { s: sb("μ", "r"), n: "permeabilitatea relativă a substanței", un: "mărime adimensională", u: "–", d: "arată de câte ori inducția magnetică în substanță este mai mare decât în vid: μr = B/B₀; μr > 1 la paramagnetici, μr < 1 la diamagnetici, μr ≫ 1 la feromagnetici" },
  B0v:   { s: sb("B", "0"), n: "inducția magnetică în vid", un: "tesla", u: "T", d: "inducția câmpului în același loc înainte de introducerea substanței" },
  Phi:   { s: it("Φ"), n: "fluxul magnetic", un: "weber", u: "Wb", d: "Φ = BS cos α; arată câte linii de inducție străbat suprafața; 1 Wb = 1 T·m² = 1 V·s" },
  Ssp:   { s: it("S"), n: "aria suprafeței", un: "metru pătrat", u: "m²", d: "aria suprafeței plane mărginite de spiră (de conturul circuitului)" },
  Sn:    { s: sb("S", "n"), n: "aria proiecției suprafeței", un: "metru pătrat", u: "m²", d: "aria proiecției suprafeței pe planul perpendicular liniilor de inducție: Sn = S cos α" },
  emfi:  { s: sb("ℰ", "i"), n: "tensiunea electromotoare de inducție", un: "volt", u: "V", d: "t.e.m. care apare în circuitul străbătut de un flux magnetic variabil: ℰi = −ΔΦ/Δt" },
  DPhi:  { s: "Δ" + it("Φ"), n: "variația fluxului magnetic", un: "weber", u: "Wb", d: "diferența dintre fluxul final și fluxul inițial: ΔΦ = Φ₂ − Φ₁" },
  Ii:    { s: sb("I", "i"), n: "intensitatea curentului indus", un: "amper", u: "A", d: "curentul produs de t.e.m. de inducție în circuitul închis: Ii = |ℰi|/R" },
  Rcirc: { s: it("R"), n: "rezistența circuitului", un: "ohm", u: "Ω", d: "rezistența electrică a conturului (a bobinei, a spirei) în care apare curentul indus" },
  Dqi:   { s: "Δ" + it("q"), n: "sarcina care trece prin circuit", un: "coulomb", u: "C", d: "sarcina transportată de curentul indus: Δq = |ΔΦ|/R; nu depinde de cât de repede variază fluxul" },
  Lind:  { s: it("L"), n: "inductanța", un: "henry", u: "H", d: "mărimea care caracterizează bobina (circuitul): L = Φ/I; depinde de forma și dimensiunile bobinei și de miezul ei; 1 H = 1 Wb/A" },
  emfa:  { s: sb("ℰ", "a"), n: "t.e.m. de autoinducție", un: "volt", u: "V", d: "t.e.m. care apare în circuit din cauza variației curentului din el: ℰa = −LΔI/Δt" },
  DI:    { s: "Δ" + it("I"), n: "variația intensității curentului", un: "amper", u: "A", d: "diferența dintre intensitatea finală și cea inițială a curentului: ΔI = I₂ − I₁" },
  Wmag:  { s: sb("W", "m"), n: "energia câmpului magnetic", un: "joule", u: "J", d: "energia înmagazinată în câmpul magnetic al bobinei parcurse de curent: Wm = LI²/2" },
  qp:    { s: it("q"), n: "sarcina particulei", un: "coulomb", u: "C", d: "sarcina electrică a particulei care se mișcă în câmp; pentru proton q = e, pentru electron q = −e" }
};
Object.assign(Q, QEM);
/* traducerile acestor mărimi (rusă, engleză) se aplică și aici, pentru că ele se adaugă după dicționar */
if (window.I18N && window.I18N.marimi) for (const k in QEM) if (window.I18N.marimi[k]) Object.assign(Q[k], window.I18N.marimi[k]);

/* ===== Desenele capitolului 1 „Electromagnetismul” (clasa a XII-a) ===== */
/* magnet-bară: N roșu, S albastru */
const bara = (x, y, w, h, nStanga = true) => {
  const a = nStanga ? ["#d9473a", "N", "#2f6fd6", "S"] : ["#2f6fd6", "S", "#d9473a", "N"];
  return `<rect x="${x}" y="${y}" width="${w / 2}" height="${h}" rx="4" fill="${a[0]}"/><rect x="${x + w / 2}" y="${y}" width="${w / 2}" height="${h}" rx="4" fill="${a[2]}"/>
  <text class="tx" x="${x + w / 4}" y="${y + h / 2 + 7}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:20px">${a[1]}</text><text class="tx" x="${x + 3 * w / 4}" y="${y + h / 2 + 7}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:20px">${a[3]}</text>`;
};
/* ac magnetic: vârful roșu arată spre nord, adică în sensul liniilor de câmp */
const acM = (x, y, ung, r = 15) => `<g transform="translate(${x} ${y}) rotate(${ung})"><circle r="${r}" class="fl-w"/><path d="M${r - 3} 0L0 -4L0 4z" fill="#d9473a"/><path d="M${-r + 3} 0L0 -4L0 4z" class="fl-k" opacity=".55"/></g>`;
/* semnele „×” (liniile intră în desen) pe o zonă */
const xuri = (x0, y0, nx, ny, pas, op = ".6") => { let h = ""; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) h += `<text class="tx sm" x="${x0 + i * pas}" y="${y0 + j * pas}" text-anchor="middle" opacity="${op}">×</text>`; return h; };
/* spire văzute oblic: jumătatea din față plină, cea din spate estompată; săgeți pe față (sus: sens în sus, jos: în jos) */
const spire = (p, x0, n, pas, cy, ry, sens) => {
  let h = ""; for (let i = 0; i < n; i++) { const X = x0 + i * pas;
    h += `<path class="st2 ghost" d="M${X} ${cy - ry} A10 ${ry} 0 0 0 ${X} ${cy + ry}"/><path d="M${X} ${cy - ry} A10 ${ry} 0 0 1 ${X} ${cy + ry}" style="fill:none;stroke:#e8a25a;stroke-width:3"/>`;
    if (sens && i % 2 === 0) h += sens > 0 ? `<line class="st5" x1="${X + 10}" y1="${cy + 14}" x2="${X + 10}" y2="${cy - 8}" style="stroke-width:2" marker-end="url(#${p}r)"/>` : `<line class="st5" x1="${X + 10}" y1="${cy - 14}" x2="${X + 10}" y2="${cy + 8}" style="stroke-width:2" marker-end="url(#${p}r)"/>`;
  }
  return h;
};
/* galvanometru: acul deviat cu unghiul u (grade) */
const galv = (x, y, u, r = 26) => `<circle cx="${x}" cy="${y}" r="${r}" class="fl-w"/><path class="st2" d="M${x - r * 0.7} ${y - r * 0.2} A${r * 0.75} ${r * 0.75} 0 0 1 ${x + r * 0.7} ${y - r * 0.2}"/>
  <line x1="${x}" y1="${y + r * 0.35}" x2="${(x + r * 0.8 * Math.sin(u * Math.PI / 180)).toFixed(1)}" y2="${(y + r * 0.35 - r * 0.8 * Math.cos(u * Math.PI / 180)).toFixed(1)}" style="stroke:var(--c5);stroke-width:3;stroke-linecap:round"/><text class="tx sm" x="${x}" y="${y + r * 0.85}" text-anchor="middle">G</text>`;
const pct1b = (x, y) => `<circle cx="${x}" cy="${y}" r="5" class="fl-k"/>`;

/* 1.1 Liniile câmpului magnetic al barei magnetice */
F.magnetBara = () => {
  let ext = "", sag = "";
  [1, 2, 3, 4].forEach((k) => {
    const dy = 6 * k, h = 26 * k + 14;
    ext += `<path class="st4" style="fill:none;stroke-width:2" d="M282 ${150 - dy} C${282 - 62 * k} ${150 - h}, ${438 + 62 * k} ${150 - h}, 438 ${150 - dy}"/><path class="st4" style="fill:none;stroke-width:2" d="M282 ${150 + dy} C${282 - 62 * k} ${150 + h}, ${438 + 62 * k} ${150 + h}, 438 ${150 + dy}"/>`;
    const yt = 150 - dy - 0.75 * (h - dy), yb = 150 + dy + 0.75 * (h - dy);
    sag += lc("mb", 352, yt.toFixed(1), 372, yt.toFixed(1)) + lc("mb", 352, yb.toFixed(1), 372, yb.toFixed(1));
  });
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Liniile câmpului magnetic ies din polul nord al magnetului și intră în polul sud; în interiorul magnetului ele se închid">${def("mb")}
  <g data-k="linii">${ext}${sag}<line class="st4" style="stroke-width:2" x1="276" y1="150" x2="150" y2="150"/>${lc("mb", 200, 150, 170, 150)}<line class="st4" style="stroke-width:2" x1="570" y1="150" x2="444" y2="150"/>${lc("mb", 520, 150, 490, 150)}</g>
  <g data-k="mag">${bara(280, 132, 160, 36)}</g>
  <g data-k="int"><line class="st4 dash" style="stroke-width:2" x1="430" y1="122" x2="290" y2="122"/>${lc("mb", 380, 122, 352, 122)}<text class="tx sm" x="560" y="106" text-anchor="middle">în interior: de la S la N</text></g>
  <g data-k="bus">${acM(120, 150, 180)}${acM(360, 48, 0)}${acM(610, 150, 180)}${acM(360, 252, 0)}</g>
  <text class="tx sm" x="360" y="292" text-anchor="middle">lângă poli liniile sunt mai dese: câmpul este mai puternic</text></svg>`;
};

/* 1.1 Câmpul conductorului rectiliniu și regula burghiului */
F.firB12 = () => {
  const cerc = (rx, ry) => `<ellipse class="st4" cx="200" cy="150" rx="${rx}" ry="${ry}" style="fill:none;stroke-width:2"/>`;
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Liniile câmpului magnetic al unui conductor rectiliniu sunt cercuri închise, cu centrul pe conductor; sensul lor se află cu regula burghiului">${def("fb")}
  <g data-k="carton"><path class="fl-c" d="M20 150 L120 92 L390 92 L290 208 Z" opacity=".55"/></g>
  <g data-k="linii">${cerc(56, 18)}${cerc(104, 34)}${cerc(150, 50)}
    ${lc("fb", 186, 168, 206, 168)}${lc("fb", 186, 184, 206, 184)}${lc("fb", 186, 200, 206, 200)}${lc("fb", 214, 132, 194, 132)}</g>
  <g data-k="bus">${acM(300, 160, -48, 12)}${acM(96, 160, 48, 12)}</g>
  <g data-k="fir"><line x1="200" y1="20" x2="200" y2="285" stroke="#e8a25a" stroke-width="8" stroke-linecap="round"/>${fv("fb", "k", 226, 262, 226, 214)}<text class="tx it" x="240" y="246">I</text></g>
  <g data-k="regula"><text class="tx" x="430" y="50">Regula burghiului</text>
    <text class="tx sm" x="430" y="76">Burghiul înaintează în sensul</text><text class="tx sm" x="430" y="94">curentului; mânerul se rotește</text><text class="tx sm" x="430" y="112">în sensul liniilor magnetice.</text>
    <line x1="580" y1="282" x2="580" y2="150" class="st1" style="stroke-width:5"/><path class="st1" style="fill:none;stroke-width:2" d="M572 270 L588 262 M572 254 L588 246 M572 238 L588 230 M572 222 L588 214 M572 206 L588 198"/>
    <ellipse cx="580" cy="150" rx="70" ry="16" class="st2" style="fill:none;stroke-width:3"/>${fv("fb", "b", 556, 166, 600, 166)}${fv("fb", "k", 640, 250, 640, 196)}<text class="tx it" x="652" y="232">I</text></g></svg>`;
};

/* 1.1 Câmpul magnetic al solenoidului */
F.solenoid = () => {
  let ext = "";
  [1, 2].forEach((k) => {
    ext += `<path class="st4" style="fill:none;stroke-width:2" d="M494 ${150 - 18 * k} C${560 + 30 * k} ${150 - 40 - 50 * k}, ${160 - 30 * k} ${150 - 40 - 50 * k}, 226 ${150 - 18 * k}"/><path class="st4" style="fill:none;stroke-width:2" d="M494 ${150 + 18 * k} C${560 + 30 * k} ${150 + 40 + 50 * k}, ${160 - 30 * k} ${150 + 40 + 50 * k}, 226 ${150 + 18 * k}"/>`;
    ext += lc("so", 372, (150 - 40 - 37.5 * k).toFixed(1), 348, (150 - 40 - 37.5 * k).toFixed(1)) + lc("so", 372, (150 + 40 + 37.5 * k).toFixed(1), 348, (150 + 40 + 37.5 * k).toFixed(1));
  });
  let int = ""; [-30, -10, 10, 30].forEach((d) => { int += `<line class="st4" style="stroke-width:2" x1="208" y1="${150 + d}" x2="512" y2="${150 + d}"/>` + lc("so", 350, 150 + d, 380, 150 + d); });
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Câmpul magnetic al solenoidului seamănă cu câmpul barei magnetice; în interior liniile sunt paralele, iar câmpul este omogen">${def("so")}
  <g data-k="ext">${ext}</g>
  <g data-k="int">${int}</g>
  <g data-k="spire">${spire("so", 236, 11, 26, 150, 56, -1)}<line x1="236" y1="206" x2="236" y2="262" stroke="#e8a25a" stroke-width="3"/><line x1="496" y1="206" x2="496" y2="262" stroke="#e8a25a" stroke-width="3"/><text class="tx sm" x="366" y="272" text-anchor="middle">săgețile roșii: sensul curentului în spire</text></g>
  <g data-k="poli"><text class="tx" x="534" y="158" style="fill:#d9473a;font-weight:900;font-size:22px">N</text><text class="tx" x="176" y="158" style="fill:#2f6fd6;font-weight:900;font-size:22px">S</text></g></svg>`;
};

/* 1.2 Forța electromagnetică: conductorul perpendicular pe linii și conductorul sub unghiul α */
F.fortaEM = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Forța electromagnetică este perpendiculară pe conductor și pe vectorul inducției; dacă inducția face unghiul α cu conductorul, acționează doar componenta perpendiculară">${def("fe")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="260"/>
  <g data-k="B"><rect x="40" y="44" width="280" height="200" rx="10" class="fl-c" opacity=".45"/>${xuri(64, 68, 7, 5, 40)}<text class="tx it c4" x="40" y="34">B</text><text class="tx sm" x="180" y="268" text-anchor="middle">liniile intră în desen</text></g>
  <g data-k="I"><line x1="56" y1="170" x2="304" y2="170" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/>${fv("fe", "k", 90, 194, 150, 194)}<text class="tx it" x="160" y="202">I</text></g>
  <g data-k="F">${fv("fe", "r", 180, 170, 180, 80)}<text class="tx it c5" x="194" y="98">${si("F", "m")}</text></g>
  <g data-k="cond"><line x1="400" y1="210" x2="700" y2="210" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/>${fv("fe", "k", 620, 234, 680, 234)}<text class="tx it" x="690" y="242">I</text></g>
  <g data-k="Bc">${fv("fe", "b", 470, 210, 562, 133)}<text class="tx it c4" x="566" y="126">B</text>
    <path class="arc" d="M520 210 A50 50 0 0 0 508 178"/><text class="tx it" x="530" y="196">α</text></g>
  <g data-k="comp"><line class="st4 dash" x1="470" y1="210" x2="470" y2="133" style="stroke-width:2"/><line class="st4 dash" x1="470" y1="133" x2="562" y2="133" style="stroke-width:2"/>
    <text class="tx it c4" x="420" y="168">${si("B", "⊥", "c4")}</text><text class="tx it c4" x="540" y="244">${si("B", "∥", "c4")}</text></g>
  <g data-k="Fo"><circle cx="630" cy="120" r="14" class="fl-w" style="stroke:var(--c5)"/><circle cx="630" cy="120" r="4" class="c5"/><text class="tx it c5" x="652" y="128">${si("F", "m")}</text><text class="tx sm" x="630" y="86" text-anchor="middle">iese din desen</text></g></svg>`;

/* 1.2 Regula mâinii stângi */
F.manaStanga12 = () => `<svg viewBox="0 0 1344 756" class="ilus" role="img" aria-label="Regula mâinii stângi: liniile de inducție intră în palmă, cele patru degete arată sensul curentului, iar degetul mare arată sensul forței"><image href="img/t12-palma.webp" width="1344" height="756"/>
  <g data-k="B"><circle cx="420" cy="400" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M409 389 l22 22 M431 389 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="540" cy="400" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M529 389 l22 22 M551 389 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="660" cy="400" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M649 389 l22 22 M671 389 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="420" cy="500" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M409 489 l22 22 M431 489 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="540" cy="500" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M529 489 l22 22 M551 489 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="660" cy="500" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M649 489 l22 22 M671 489 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="420" cy="600" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M409 589 l22 22 M431 589 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="540" cy="600" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M529 589 l22 22 M551 589 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><circle cx="660" cy="600" r="22" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M649 589 l22 22 M671 589 l-22 22" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/><text x="600" y="464" text-anchor="middle" fill="#fff" stroke="rgba(5,14,40,.8)" stroke-width="8" paint-order="stroke" style="font:italic 700 46px 'Times New Roman',serif">B</text></g>
  <g data-k="I"><path d="M780 420 L1240 420" stroke="rgba(5,14,40,.6)" stroke-width="15" stroke-linecap="round"/><path d="M780 420 L1240 420" stroke="#ffd166" stroke-width="9" stroke-linecap="round"/><path d="M1276 420 L1232 400 L1232 440 Z" fill="#ffd166" stroke="rgba(5,14,40,.6)" stroke-width="3"/><text x="1240" y="392" text-anchor="middle" fill="#fff" stroke="rgba(5,14,40,.8)" stroke-width="8" paint-order="stroke" style="font:italic 700 46px 'Times New Roman',serif">I</text></g>
  <g data-k="F"><path d="M660 300 L660 76" stroke="rgba(5,14,40,.6)" stroke-width="15" stroke-linecap="round"/><path d="M660 300 L660 76" stroke="#ff9a4d" stroke-width="9" stroke-linecap="round"/><path d="M660 40 L640 84 L680 84 Z" fill="#ff9a4d" stroke="rgba(5,14,40,.6)" stroke-width="3"/><text x="716" y="88" text-anchor="middle" fill="#fff" stroke="rgba(5,14,40,.8)" stroke-width="8" paint-order="stroke" style="font:italic 700 46px 'Times New Roman',serif">F<tspan dy="12" font-size="70%">m</tspan></text></g></svg>`;

/* 1.3 Sensul forței Lorentz pentru o sarcină pozitivă și pentru una negativă */
F.lorentzSens = () => `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Forța Lorentz este perpendiculară pe viteză și pe inducția magnetică; pentru sarcina negativă ea are sens opus celei pentru sarcina pozitivă">${def("ls")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="250"/>
  <g data-k="B"><rect x="30" y="40" width="300" height="200" rx="10" class="fl-c" opacity=".4"/><rect x="390" y="40" width="300" height="200" rx="10" class="fl-c" opacity=".4"/>${xuri(54, 66, 8, 5, 40, ".45")}${xuri(414, 66, 8, 5, 40, ".45")}<text class="tx it c4" x="300" y="66">B</text><text class="tx it c4" x="660" y="66">B</text></g>
  <g data-k="poz">${fv("ls", "b", 150, 160, 260, 160)}<text class="tx it c4" x="250" y="190">υ</text>${fv("ls", "r", 150, 160, 150, 70)}<text class="tx it c5" x="164" y="88">${si("F", "L")}</text>${sq(150, 160, 1, 16)}<text class="tx sm" x="180" y="258" text-anchor="middle">sarcina pozitivă</text></g>
  <g data-k="neg">${fv("ls", "b", 510, 120, 620, 120)}<text class="tx it c4" x="610" y="108">υ</text>${fv("ls", "r", 510, 120, 510, 210)}<text class="tx it c5" x="524" y="204">${si("F", "L")}</text>${sq(510, 120, -1, 16)}<text class="tx sm" x="540" y="258" text-anchor="middle">sarcina negativă</text></g></svg>`;

/* 1.4 Mișcarea pe cerc a particulei încărcate */
F.cercB12 = () => `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Un proton intră perpendicular pe liniile câmpului magnetic omogen și descrie un arc de cerc; forța Lorentz este îndreptată mereu spre centrul cercului">${def("cb")}
  <g data-k="camp"><rect x="300" y="10" width="400" height="270" rx="10" class="fl-c" opacity=".5"/>${xuri(330, 40, 7, 5, 56, ".55")}<text class="tx it c4" x="676" y="36">B</text></g>
  <g data-k="traj"><path class="st5 dash" d="M20 230 H300 A90 90 0 0 0 300 50 H40" style="stroke-width:2.5;fill:none"/>${fv("cb", "r", 120, 50, 80, 50)}<circle cx="300" cy="140" r="4" class="fl-k"/><line class="st2 dash" x1="300" y1="140" x2="390" y2="140"/><text class="tx it" x="320" y="132">r</text></g>
  <g data-k="v">${fv("cb", "b", 300, 230, 370, 230)}${fv("cb", "b", 390, 140, 390, 70)}<text class="tx it c4" x="376" y="256">υ</text><text class="tx it c4" x="402" y="84">υ</text></g>
  <g data-k="F">${fv("cb", "r", 300, 230, 300, 172)}${fv("cb", "r", 390, 140, 334, 140)}<text class="tx it c5" x="270" y="196">${si("F", "L")}</text><text class="tx it c5" x="348" y="164">${si("F", "L")}</text></g>
  <circle cx="300" cy="230" r="9" fill="#d9473a"/><circle cx="390" cy="140" r="9" fill="#d9473a"/><text class="tx sm" x="20" y="214">proton</text><text class="tx sm" x="20" y="36">iese din câmp</text></svg>`;

/* 1.4 Ciclotronul */
F.ciclotron = () => {
  const R = [14, 26, 38, 50, 62, 74, 86, 98];
  let y = 160 + R[0], d = `M360 ${160 + R[0]}`, dreapta = true;
  R.forEach((r, i) => {
    const r2 = r;
    if (dreapta) { d += ` A${r2} ${r2} 0 0 0 360 ${(y - 2 * r2).toFixed(1)}`; y -= 2 * r2; }
    else { d += ` A${r2} ${r2} 0 0 0 360 ${(y + 2 * r2).toFixed(1)}`; y += 2 * r2; }
    dreapta = !dreapta;
  });
  return `<svg viewBox="0 0 720 320" class="ilus" role="img" aria-label="Ciclotronul: particula descrie semicercuri tot mai mari în cei doi duanți și este accelerată de fiecare dată în spațiul dintre ei">${def("ci")}
  <g data-k="duanti"><path d="M350 40 A120 120 0 0 0 350 280 Z" class="fl-c" style="stroke:var(--s2);stroke-width:2"/><path d="M370 40 A120 120 0 0 1 370 280 Z" class="fl-c" style="stroke:var(--s2);stroke-width:2"/>
    <text class="tx" x="270" y="70" text-anchor="middle">D₁</text><text class="tx" x="450" y="70" text-anchor="middle">D₂</text></g>
  <g data-k="B">${xuri(290, 120, 2, 3, 44, ".45")}${xuri(430, 120, 2, 3, 44, ".45")}<text class="tx it c4" x="500" y="238">B</text></g>
  <g data-k="traj"><path class="st5" style="fill:none;stroke-width:2.2" d="${d}"/>${fv("ci", "r", 360, y.toFixed(1), 600, y.toFixed(1))}<text class="tx sm" x="612" y="${(y + 5).toFixed(1)}">spre țintă</text></g>
  <g data-k="sursa"><circle cx="360" cy="${160 + R[0] - 2}" r="6" class="fl-k"/><text class="tx" x="376" y="${160 + R[0] + 22}">S</text></g>
  <g data-k="gen"><circle cx="360" cy="304" r="12" class="fl-w"/><text class="tx sm" x="360" y="309" text-anchor="middle">~</text><line class="st2" x1="348" y1="304" x2="250" y2="304"/><line class="st2" x1="250" y1="304" x2="250" y2="262"/><line class="st2" x1="372" y1="304" x2="470" y2="304"/><line class="st2" x1="470" y1="304" x2="470" y2="262"/><text class="tx" x="392" y="300">G</text></g></svg>`;
};

/* 1.4 Spectrograful de masă: filtrul de viteze și semicercurile */
F.spectrograf = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Spectrograful de masă: prin filtrul de viteze trec doar ionii cu viteza E0/B0; în câmpul magnetic ionii mai grei descriu semicercuri de rază mai mare">${def("sg")}
  <g data-k="filtru"><rect x="90" y="166" width="280" height="10" rx="3" fill="#d9473a"/><rect x="90" y="238" width="280" height="10" rx="3" fill="#2f6fd6"/>
    ${xuri(116, 212, 7, 1, 40, ".55")}${lc("sg", 108, 180, 108, 230)}<text class="tx it c4" x="100" y="192" text-anchor="end">${si("E", "0", "c4")}</text><text class="tx it c4" x="318" y="234">${si("B", "0", "c4")}</text>
    ${fv("sg", "r", 230, 207, 230, 180)}${fv("sg", "r", 250, 207, 250, 234)}<text class="tx sm" x="210" y="190" text-anchor="end">qυB₀</text><text class="tx sm" x="262" y="232">qE₀</text></g>
  <g data-k="fante"><line class="st1" x1="40" y1="190" x2="40" y2="200"/><line class="st1" x1="40" y1="214" x2="40" y2="230"/><line class="st1" x1="400" y1="190" x2="400" y2="200"/><line class="st1" x1="400" y1="214" x2="400" y2="232"/>
    <text class="tx sm" x="40" y="252" text-anchor="middle">O₁</text><text class="tx sm" x="400" y="252" text-anchor="middle">O₃</text><line class="st5" x1="20" y1="207" x2="400" y2="207" style="stroke-width:2.5"/></g>
  <g data-k="camp"><rect x="404" y="20" width="300" height="190" rx="10" class="fl-c" opacity=".45"/>${xuri(440, 46, 6, 4, 44, ".45")}<text class="tx it c4" x="680" y="44">B</text></g>
  <g data-k="raze"><path class="st5" style="fill:none;stroke-width:2.5" d="M400 207 A55 55 0 0 0 400 97"/><path class="st5 dash" style="fill:none;stroke-width:2.5" d="M400 207 A75 75 0 0 0 400 57"/>
    <text class="tx sm" x="470" y="160">${"m₁"}</text><text class="tx sm" x="490" y="104">m₂ &gt; m₁</text></g>
  <g data-k="film"><rect x="388" y="30" width="10" height="160" rx="2" class="fl-k" opacity=".7"/><text class="tx sm" x="380" y="40" text-anchor="end">film fotografic</text></g></svg>`;

/* 1.5* Substanțele în câmp magnetic */
F.substante = () => {
  const panou = (x, k, n, et, sub) => {
    let l = ""; for (let i = 0; i < n; i++) { const y = 92 + (i + 0.5) * 96 / n; l += `<line class="st4" style="stroke-width:${n > 8 ? 1.6 : 2}" x1="${x + 12}" y1="${y.toFixed(1)}" x2="${x + 140}" y2="${y.toFixed(1)}"/>`; }
    return `<g data-k="${k}"><rect x="${x}" y="80" width="152" height="120" rx="8" class="fl-c" opacity=".5"/><rect x="${x + 30}" y="104" width="92" height="72" rx="6" style="fill:${k === "vid" ? "none" : k === "fero" ? "rgba(120,120,140,.35)" : "rgba(150,170,200,.25)"};stroke:var(--s2);stroke-width:1.5"/>${l}${lc("sm", x + 120, 92, x + 140, 92)}
      <text class="tx" x="${x + 76}" y="40" text-anchor="middle">${et}</text><text class="tx sm" x="${x + 76}" y="62" text-anchor="middle">${sub}</text></g>`;
  };
  return `<svg viewBox="0 0 720 240" class="ilus" role="img" aria-label="Același câmp magnetic în vid, în paramagnetic, în diamagnetic și în feromagnetic: densitatea liniilor arată valoarea inducției">${def("sm")}
  ${panou(14, "vid", 6, "vid", "B = B₀")}${panou(190, "para", 6, "paramagnetic", "μr puțin mai mare ca 1")}${panou(366, "dia", 6, "diamagnetic", "μr puțin mai mic ca 1")}${panou(542, "fero", 14, "feromagnetic", "μr ≫ 1")}
  <text class="tx sm" x="360" y="228" text-anchor="middle">diferența la paramagnetici și diamagnetici este de ordinul milionimilor; în desen ea nu se vede</text></svg>`;
};

/* săgeată și literă cu contur alb, pentru desenat peste imagini */
const sgA = (x1, y1, x2, y2, col, w = 4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = w * 3, bx = x2 - ux * h, by = y2 - uy * h, k = h * 0.55;
  const cap = `M${x2} ${y2} L${bx - uy * k} ${by + ux * k} L${bx + uy * k} ${by - ux * k} Z`;
  return `<path d="${cap}" fill="#fff" stroke="#fff" stroke-width="${w * 0.9}" stroke-linejoin="round"/><line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#fff" stroke-width="${w * 1.9}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="${cap}" fill="${col}"/>`;
};
const litA = (x, y, t, m = 22) => `<text x="${x}" y="${y + m * 0.35}" text-anchor="middle" style="fill:#fff;font-weight:900;font-size:${m}px">${t}</text>`;

/* 1.5* Aparatul magnetoelectric */
F.aparatME = () => `<svg viewBox="0 0 720 405" class="ilus" role="img" aria-label="Aparatul magnetoelectric: o bobină se rotește între polii unui magnet permanent, iar arcurile spirale o readuc în poziția inițială">
  <image href="img/t15-aparat.webp" x="0" y="0" width="720" height="405"/>
  <g data-k="magnet">${litA(240.0, 160.6, "N", 30)}${litA(480.0, 160.6, "S", 30)}</g>
  <g data-k="linii">${sgA(266.2, 195.4, 292.5, 191.1, "#0e7490", 3.4)}${sgA(265.0, 212.7, 299.4, 202.5, "#0e7490", 3.4)}${sgA(427.5, 191.1, 453.8, 195.4, "#0e7490", 3.4)}${sgA(420.6, 202.5, 455.0, 212.7, "#0e7490", 3.4)}</g></svg>`;

/* 1.6 Experimentul lui Faraday cu inelul de fier */
F.inelFaraday = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Inelul de fier al lui Faraday cu două bobine: prima este legată la o sursă printr-un întrerupător, a doua la un galvanometru">${def("if")}
  <g data-k="inel"><ellipse cx="360" cy="140" rx="150" ry="100" style="fill:none;stroke:#8a94a6;stroke-width:26"/><text class="tx sm" x="360" y="145" text-anchor="middle">inel de fier</text></g>
  <g data-k="b1">${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${218 + i * 3}" cy="${94 + i * 18}" rx="24" ry="7" style="fill:none;stroke:#e8a25a;stroke-width:3"/>`).join("")}<text class="tx" x="150" y="80">1</text>
    <path class="st1" style="fill:none;stroke-width:2" d="M196 94 H90 V200 M110 200 H90 M196 194 H130 V214 M120 206 H140"/><line class="st1" style="stroke-width:5" x1="120" y1="196" x2="120" y2="216"/><line class="st1" style="stroke-width:2" x1="140" y1="200" x2="140" y2="212"/>
    <text class="tx sm" x="96" y="240">sursă și întrerupătorul K</text></g>
  <g data-k="b2">${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${502 - i * 3}" cy="${94 + i * 18}" rx="24" ry="7" style="fill:none;stroke:#e8a25a;stroke-width:3"/>`).join("")}<text class="tx" x="560" y="80">2</text>
    <path class="st1" style="fill:none;stroke-width:2" d="M524 94 H630 V124 M524 194 H630 V172"/></g>
  <g data-k="g">${galv(630, 148, -30, 24)}</g></svg>`;

/* 1.6 Magnetul și bobina: curentul indus apare doar la mișcarea relativă */
F.magnetBobina = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Curentul indus apare când magnetul se apropie de bobină sau se îndepărtează de ea și lipsește când magnetul se mișcă perpendicular pe axa bobinei">
  <g data-k="a"><image href="img/t16-mb0.webp" x="8" y="34" width="226" height="226"/>${litA(52.6, 107.9, "S", 17)}${litA(89.9, 107.9, "N", 17)}
    ${sgA(43.5, 86.4, 97.6, 86.4, "#0e7490", 4.5)}<text class="tx" x="14" y="25">a)</text><text class="tx sm" x="121" y="284" text-anchor="middle">se apropie: acul deviază</text></g>
  <g data-k="b"><image href="img/t16-mb1.webp" x="247" y="34" width="226" height="226"/>${litA(291.6, 107.9, "S", 17)}${litA(328.9, 107.9, "N", 17)}
    ${sgA(336.6, 86.4, 282.5, 86.4, "#0e7490", 4.5)}<text class="tx" x="253" y="25">b)</text><text class="tx sm" x="360" y="284" text-anchor="middle">se îndepărtează: deviație opusă</text></g>
  <g data-k="c"><image href="img/t16-mb2.webp" x="486" y="34" width="226" height="226"/>${litA(530.6, 107.9, "S", 17)}${litA(567.9, 107.9, "N", 17)}
    ${sgA(546.7, 88.7, 551.5, 55.5, "#0e7490", 4.5)}<text class="tx" x="492" y="25">c)</text><text class="tx sm" x="599" y="284" text-anchor="middle">mișcare laterală: acul nu deviază</text></g></svg>`;

/* 1.6 Fluxul magnetic prin suprafața plană */
F.flux = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Fluxul magnetic prin suprafața S este egal cu fluxul prin proiecția ei Sn pe planul perpendicular liniilor de inducție">${def("fx")}
  <g data-k="B">${[50, 90, 130, 170, 210, 250].map((y) => `<line class="st4" style="stroke-width:2" x1="30" y1="${y}" x2="690" y2="${y}"/>` + lc("fx", 110, y, 140, y)).join("")}<text class="tx it c4" x="660" y="36">B</text></g>
  <g data-k="S"><line x1="294" y1="62" x2="426" y2="238" style="stroke:var(--s1);stroke-width:9;stroke-linecap:round;opacity:.85"/><text class="tx it" x="440" y="240">S</text></g>
  <g data-k="Sn"><line class="st5 dash" x1="360" y1="40" x2="360" y2="260" style="stroke-width:3"/><line class="st2 dash" x1="294" y1="62" x2="360" y2="62"/><line class="st2 dash" x1="426" y1="238" x2="360" y2="238"/><text class="tx it c5" x="336" y="34">${si("S", "n", "c5")}</text></g>
  <g data-k="n">${fv("fx", "k", 360, 150, 480, 60)}<text class="tx it" x="488" y="58">n</text><path class="arc" d="M430 150 A70 70 0 0 0 416 108"/><text class="tx it" x="440" y="130">α</text><line class="st2 dash" x1="360" y1="150" x2="450" y2="150"/></g></svg>`;

/* 1.6 Regula lui Lenz: magnetul se apropie (a) și se îndepărtează (b) */
F.lenz = () => `<svg viewBox="0 0 720 336" class="ilus" role="img" aria-label="Regula lui Lenz: curentul indus creează un câmp care se opune variației fluxului; la apropierea magnetului bobina îl respinge, la îndepărtare îl atrage">
  <g data-k="a"><image href="img/t16-lenz.webp" x="8" y="34" width="340" height="247.3"/>${litA(59.7, 143.0, "S", 24)}${litA(124.2, 143.0, "N", 24)}
    ${sgA(45.7, 105.5, 138.0, 105.5, "#1e293b", 5)}${sgA(218.6, 175.2, 215.9, 129.3, "#c2410c", 4.2)}${sgA(263.6, 175.2, 262.2, 129.3, "#c2410c", 4.2)}${sgA(308.6, 175.2, 308.4, 129.3, "#c2410c", 4.2)}<circle cx="187.7" cy="83.5" r="13" fill="#d9473a" stroke="#fff" stroke-width="2"/>${litA(187.7, 83.5, "N", 17)}
    <text class="tx" x="14" y="25">a)</text><text class="tx sm" x="42" y="25">se apropie</text><text class="tx" x="342" y="25" text-anchor="end">ΔΦ &gt; 0</text>
    ${sgA(214, 296, 304, 296, "#0e7490", 4.5)}<text class="tx it c4" x="186" y="303">B</text>${sgA(304, 318, 214, 318, "#c2410c", 4.5)}<text class="tx it c5" x="180" y="325">${si("B", "i", "c5")}</text>
    ${sgA(38, 326, 38, 296, "#c2410c", 4.5)}<text class="tx it c5" x="52" y="318">${si("I", "i", "c5")}</text></g>
  <g data-k="b"><image href="img/t16-lenz.webp" x="372" y="34" width="340" height="247.3"/>${litA(423.7, 143.0, "S", 24)}${litA(488.2, 143.0, "N", 24)}
    ${sgA(502.0, 105.5, 409.7, 105.5, "#1e293b", 5)}${sgA(579.9, 129.3, 582.6, 175.2, "#c2410c", 4.2)}${sgA(626.2, 129.3, 627.6, 175.2, "#c2410c", 4.2)}${sgA(672.4, 129.3, 672.6, 175.2, "#c2410c", 4.2)}<circle cx="551.7" cy="83.5" r="13" fill="#2f6fd6" stroke="#fff" stroke-width="2"/>${litA(551.7, 83.5, "S", 17)}
    <text class="tx" x="378" y="25">b)</text><text class="tx sm" x="406" y="25">se îndepărtează</text><text class="tx" x="706" y="25" text-anchor="end">ΔΦ &lt; 0</text>
    ${sgA(578, 296, 668, 296, "#0e7490", 4.5)}<text class="tx it c4" x="550" y="303">B</text>${sgA(578, 318, 668, 318, "#c2410c", 4.5)}<text class="tx it c5" x="544" y="325">${si("B", "i", "c5")}</text>
    ${sgA(402, 296, 402, 326, "#c2410c", 4.5)}<text class="tx it c5" x="416" y="318">${si("I", "i", "c5")}</text></g></svg>`;

/* 1.6 Conductorul care se mișcă în câmp magnetic: separarea sarcinilor și regula mâinii drepte */
F.baraMobila = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Bara se deplasează pe șine într-un câmp magnetic; forța Lorentz separă sarcinile, iar în circuit apare curentul indus">${def("bm")}
  <g data-k="B"><rect x="140" y="30" width="560" height="240" rx="10" class="fl-c" opacity=".4"/>${xuri(170, 56, 13, 5, 42, ".45")}<text class="tx it c4" x="676" y="52">B</text></g>
  <g data-k="sine"><line class="st1" x1="60" y1="60" x2="690" y2="60"/><line class="st1" x1="60" y1="240" x2="690" y2="240"/><line class="st1" x1="60" y1="60" x2="60" y2="120"/><line class="st1" x1="60" y1="180" x2="60" y2="240"/>
    <rect x="44" y="120" width="32" height="60" rx="4" class="fl-w"/><text class="tx it" x="90" y="156">R</text></g>
  <g data-k="bara"><line x1="420" y1="48" x2="420" y2="252" stroke="#e8a25a" stroke-width="9" stroke-linecap="round"/>
    <text class="tx" x="436" y="88" style="fill:#d9473a;font-weight:900;font-size:22px">+</text><text class="tx" x="436" y="232" style="fill:#2f6fd6;font-weight:900;font-size:22px">−</text><text class="tx it" x="444" y="176">l</text></g>
  <g data-k="v">${fv("bm", "b", 420, 150, 520, 150)}<text class="tx it c4" x="528" y="158">υ</text></g>
  <g data-k="I">${fv("bm", "r", 400, 214, 400, 110)}<text class="tx it c5" x="372" y="110">${si("I", "i", "c5")}</text>${fv("bm", "r", 300, 60, 220, 60)}${fv("bm", "r", 220, 240, 300, 240)}</g>
  <g data-k="FL">${fv("bm", "k", 640, 220, 640, 150)}<text class="tx sm" x="626" y="198" text-anchor="end">forța Lorentz</text><text class="tx sm" x="626" y="216" text-anchor="end">asupra sarcinilor +</text></g></svg>`;

/* 1.7 Autoinducția la închiderea circuitului: schema și graficul curenților */
F.autoind = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="La închiderea circuitului becul legat în serie cu bobina se aprinde mai târziu decât becul legat cu reostatul">${def("au")}
  <g data-k="sursa"><path class="st1" style="fill:none;stroke-width:2.5" d="M110 60 H40 V134 M40 146 V176 M40 200 V280 H350 V240"/><line class="st1" style="stroke-width:2.5" x1="22" y1="134" x2="58" y2="134"/><line class="st1" style="stroke-width:6" x1="30" y1="146" x2="50" y2="146"/>
    <line class="st1" style="stroke-width:2.5" x1="40" y1="176" x2="56" y2="196"/><circle cx="40" cy="176" r="3" class="fl-k"/><circle cx="40" cy="200" r="3" class="fl-k"/><text class="tx" x="62" y="196">K</text></g>
  <g data-k="L"><path class="st1" style="fill:none;stroke-width:2.5" d="M110 60 H150"/><path style="fill:none;stroke:#e8a25a;stroke-width:3" d="M150 60 ${[0, 1, 2, 3, 4].map((i) => `a10 10 0 0 1 20 0`).join(" ")}"/><path class="st1" style="fill:none;stroke-width:2.5" d="M250 60 H290"/><text class="tx it" x="196" y="40">L</text>
    <circle cx="305" cy="60" r="15" class="fl-w"/><path class="st1" style="stroke-width:2" d="M295 50 L315 70 M315 50 L295 70"/><text class="tx sm" x="305" y="98" text-anchor="middle">B₁</text><path class="st1" style="fill:none;stroke-width:2.5" d="M320 60 H350 V240"/></g>
  <g data-k="R"><path class="st1" style="fill:none;stroke-width:2.5" d="M110 240 H150"/><rect x="150" y="230" width="100" height="20" rx="3" class="fl-w"/><line class="st1" style="stroke-width:2" x1="176" y1="262" x2="226" y2="218" marker-end="url(#auk)"/><text class="tx it" x="256" y="224">R</text><path class="st1" style="fill:none;stroke-width:2.5" d="M250 240 H290"/>
    <circle cx="305" cy="240" r="15" class="fl-w"/><path class="st1" style="stroke-width:2" d="M295 230 L315 250 M315 230 L295 250"/><text class="tx sm" x="305" y="214" text-anchor="middle">B₂</text><path class="st1" style="fill:none;stroke-width:2.5" d="M320 240 H350"/><path class="st1" style="fill:none;stroke-width:2.5" d="M110 60 V240"/></g>
  <g data-k="grafic"><line class="st1" x1="420" y1="250" x2="700" y2="250" marker-end="url(#auk)"/><line class="st1" x1="420" y1="250" x2="420" y2="40" marker-end="url(#auk)"/><text class="tx it" x="690" y="274">t</text><text class="tx it" x="396" y="52">I</text>
    <path class="st4" style="fill:none;stroke-width:3" d="M420 250 V90 H690"/><path class="st5" style="fill:none;stroke-width:3" d="M420 250 C460 140, 520 96, 690 92"/>
    <text class="tx sm" x="560" y="80">ramura cu reostatul (B₂)</text><text class="tx sm" x="520" y="170">ramura cu bobina (B₁)</text><line class="st2 dash" x1="420" y1="90" x2="690" y2="90"/><text class="tx sm" x="404" y="96" text-anchor="end">I</text></g></svg>`;

/* 1.8 La deschiderea întrerupătorului bobina întreține curentul prin bec */
F.deschidere = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="După deschiderea întrerupătorului, curentul continuă un timp scurt în circuitul format din bobină și bec, pe seama energiei câmpului magnetic">${def("ds")}
  <g data-k="K"><path class="st1" style="fill:none;stroke-width:2.5" d="M120 50 H300 M420 50 H600 V230 H120 V50"/><line class="st1" style="stroke-width:6" x1="340" y1="38" x2="340" y2="62"/><line class="st1" style="stroke-width:2.5" x1="352" y1="30" x2="352" y2="70"/>
    <line class="st1" style="stroke-width:2.5" x1="300" y1="50" x2="326" y2="26"/><circle cx="300" cy="50" r="4" class="fl-k"/><text class="tx" x="312" y="22">K</text><path class="st1" style="fill:none;stroke-width:2.5" d="M352 50 H420"/><text class="tx sm" x="440" y="30">sursa, scoasă din circuit de K</text></g>
  <g data-k="bobina"><path style="fill:none;stroke:#e8a25a;stroke-width:3" d="M240 120 ${[0, 1, 2, 3, 4].map(() => `a10 10 0 0 1 20 0`).join(" ")}"/><path class="st1" style="fill:none;stroke-width:2.5" d="M240 120 H180 V50 M340 120 H400 V50"/><text class="tx it" x="290" y="104">L</text></g>
  <g data-k="bec"><circle cx="290" cy="230" r="18" class="fl-y" opacity=".85"/><path class="st1" style="stroke-width:2" d="M278 218 L302 242 M302 218 L278 242"/><text class="tx sm" x="290" y="270" text-anchor="middle">becul</text></g>
  <g data-k="bucla">${fv("ds", "r", 250, 98, 330, 98)}${fv("ds", "r", 380, 252, 200, 252)}<text class="tx sm" x="450" y="140">după deschidere curentul</text><text class="tx sm" x="450" y="158">trece prin bobină și bec,</text><text class="tx sm" x="450" y="176">în același sens prin bobină</text></g></svg>`;


/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 12, UMT = {}, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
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
