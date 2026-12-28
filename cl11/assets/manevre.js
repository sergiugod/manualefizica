/* Clasa a XI-a: simulările se manevrează și direct în desen, cu mouse-ul sau cu degetul.
   Fiecare rând descrie o parte a desenului: [zona x0, y0, x1, y1], denumirea în trei limbi și ce face.
   k = cursorul pe care îl mută (două cursoare pentru x și y), px = câți pixeli înseamnă tot intervalul (negativ = invers),
   ax: "x", "y" (în sus crește), "xy", "a" (rotire în jurul centrului c, de la unghiul a0 la a1), x0 = locul mânerului la valoarea minimă,
   b = butonul apăsat la atingere, sel = lista din care se trece la opțiunea următoare, s = se folosește numai la opțiunile acestea din prima listă. */
(() => {
const LG = { ro: 0, ru: 1, en: 2 }[window.I18N ? window.I18N.limba : "ro"] || 0;
const PIST = ["pistonul", "поршень", "the piston"], BAT = ["sursa (sus–jos)", "источник (вверх–вниз)", "the source (up–down)"], BATX = ["sursa (stânga–dreapta)", "источник (влево–вправо)", "the source (left–right)"], PCT = ["punctul de pe grafic", "точку на графике", "the point on the graph"], ACUL = ["acul aparatului", "стрелку прибора", "the needle"], TERM = ["coloana termometrului", "столбик термометра", "the thermometer column"], CUVA = ["cuva (atinge-o)", "ванну (нажми)", "the tank (tap it)"];
const M = {
  energieGaz: [{ z: [190, 40, 420, 220], n: ["peretele vasului", "стенку сосуда", "the wall of the vessel"], k: "v", px: 200 }, { z: [450, 60, 570, 225], n: ["coloana U", "столбик U", "the U column"], k: "t", ax: "y", px: 110 }, { z: [30, 40, 189, 220], n: ["gazul din vas (sus–jos: cantitatea)", "газ в сосуде (вверх–вниз: количество)", "the gas in the vessel (up–down: the amount)"], k: "n", ax: "y", px: 180 }],
  lucruGaz: [{ z: [130, 40, 580, 235], n: ["punctul 1", "точку 1", "point 1"], k: "a", px: 379, x0: 163 }, { z: [130, 40, 580, 235], n: ["punctul 2", "точку 2", "point 2"], k: "b", px: 379, x0: 163 }],
  incalzire: [{ z: [45, 60, 195, 212], n: ["nivelul apei", "уровень воды", "the water level"], k: "m", ax: "y", px: 83 }, { z: [40, 212, 205, 238], n: ["încălzitorul (atinge-l)", "нагреватель (нажми)", "the heater (tap it)"], b: 0 }],
  principiu1: [{ z: [395, 45, 460, 202], n: ["coloana Q", "столбик Q", "the Q column"], k: "q", ax: "y", px: 150 }, { z: [30, 40, 330, 235], n: PIST, k: "q", px: 260 }],
  calorimetru: [{ z: [50, 60, 200, 212], n: ["nivelul apei din calorimetru", "уровень воды в калориметре", "the water level in the calorimeter"], k: "m1", ax: "y", px: 80 }, { z: [75, 8, 185, 46], n: ["termometrul (stânga–dreapta)", "термометр (влево–вправо)", "the thermometer (left–right)"], k: "t1", px: 140 }, { z: [285, 25, 620, 215], n: ["graficul (atinge-l ca să introduci corpul)", "график (нажми, чтобы опустить тело)", "the graph (tap it to put the body in)"], b: 0 }],
  motorOtto: [{ z: [155, 185, 245, 275], n: ["manivela (stânga–dreapta: viteza)", "кривошип (влево–вправо: скорость)", "the crank (left–right: speed)"], k: "s", px: 140 }, { z: [130, 10, 265, 184], n: ["cilindrul (atinge-l: pauză)", "цилиндр (нажми: пауза)", "the cylinder (tap it: pause)"], b: 0 }],
  carnot: [{ z: [40, 12, 340, 55], n: ["încălzitorul", "нагреватель", "the hot body"], k: "a", px: 300 }, { z: [40, 188, 340, 232], n: ["răcitorul", "охладитель", "the cold body"], k: "b", px: 300 }, { z: [425, 60, 485, 205], n: ["coloana Q₁", "столбик Q₁", "the Q₁ column"], k: "q", ax: "y", px: 130 }],
  adiabata: [{ z: [70, 10, 610, 240], n: ["punctele de pe curbe", "точки на кривых", "the points on the curves"], k: "k", px: 477 }],
  frigider: [{ z: [200, 10, 500, 55], n: ["camera", "комнату", "the room"], k: "a", px: 300 }, { z: [200, 186, 500, 232], n: ["interiorul frigiderului", "внутренность холодильника", "the inside of the fridge"], k: "b", px: 300 }, { z: [105, 95, 248, 140], n: ["săgeata L′", "стрелку L′", "the L′ arrow"], k: "p", px: 140 }],
  labTopire: [{ z: [432, 145, 515, 262], n: ["paharul cu apă caldă (nivelul, apoi atinge-l)", "стакан с тёплой водой (уровень, затем нажми)", "the glass of warm water (level, then tap it)"], k: "V", ax: "y", px: 45, b: 0 }, { z: [550, 195, 630, 256], n: ["gheața (atinge-o)", "лёд (нажми)", "the ice (tap it)"], b: 1 }],
  lichid3: [{ z: [170, 30, 470, 230], n: ["vasul (stânga–dreapta: temperatura)", "сосуд (влево–вправо: температура)", "the vessel (left–right: temperature)"], k: "t", px: 300 }],
  capilar: [{ z: [200, 25, 330, 240], n: ["peretele tubului", "стенку трубки", "the wall of the tube"], k: "r", px: 110 }],
  cristal3: [{ z: [50, 18, 312, 220], n: ["săgeata (rotește-o)", "стрелку (поверни)", "the arrow (turn it)"], k: "a", ax: "a", c: [180, 120], a0: 0, a1: 90 }],
  hooke3: [{ z: [80, 135, 160, 215], n: ["greutatea (trage în jos)", "груз (тяни вниз)", "the weight (pull it down)"], k: "F", ax: "y", px: -160 }, { z: [270, 95, 610, 160], n: ["punctul de pe scară", "точку на шкале", "the point on the scale"], k: "F", px: 260 }, { z: [60, 8, 185, 134], n: ["firul (stânga–dreapta: grosimea)", "проволоку (влево–вправо: толщина)", "the wire (left–right: thickness)"], k: "d", px: 120 }],
  dilatare3: [{ z: [50, 82, 540, 126], n: ["capătul barei", "конец стержня", "the end of the bar"], k: "l", px: 240 }, { z: [50, 128, 620, 205], n: ["zona de sub bară (stânga–dreapta: temperatura)", "зону под стержнем (влево–вправо: температура)", "the area under the bar (left–right: temperature)"], k: "t", px: 300 }],
  umiditate3: [{ z: [55, 15, 570, 230], n: ["punctul „aerul”", "точку «воздух»", "the “air” point"], k: ["t", "f"], ax: "xy", px: [390, 110], x0: 125 }, { z: [55, 15, 570, 230], n: ["linia „noaptea”", "линию «ночь»", "the “night” line"], k: "n", px: 455, x0: 60 }],
  fierbere3: [{ z: [65, 85, 245, 235], n: ["vasul (atinge-l)", "сосуд (нажми)", "the pot (tap it)"], b: 0 }],
  faze3: [{ z: [60, 15, 600, 245], n: ["punctul de pe diagramă", "точку на диаграмме", "the point on the diagram"], k: ["t", "p"], ax: "xy", px: [520, 208] }],
  labPicaturi: [{ z: [120, 5, 230, 235], n: ["biureta (atinge-o)", "бюретку (нажми)", "the burette (tap it)"], b: 0 }],
  contact: [{ z: [140, 40, 240, 165], n: ["sfera 1 (sus–jos: sarcina; atinge-o: contact)", "шар 1 (вверх–вниз: заряд; нажми: контакт)", "sphere 1 (up–down: charge; tap it: contact)"], k: "q1", ax: "y", px: 160, b: 0 }, { z: [408, 40, 508, 165], n: ["sfera 2", "шар 2", "sphere 2"], k: "q2", ax: "y", px: 160, b: 0 }],
  conductor: [{ z: [5, 3, 130, 46], n: ["săgeata E₀", "стрелку E₀", "the E₀ arrow"], k: "e", px: 140 }, { z: [250, 85, 390, 215], n: ["corpul (atinge-l: câmpul pornește din nou)", "тело (нажми: поле включится снова)", "the body (tap it: the field starts again)"], b: 0 }],
  dielectric: [{ z: [35, 10, 80, 255], n: ["placa pozitivă (sus–jos)", "положительную пластину (вверх–вниз)", "the positive plate (up–down)"], k: "e", ax: "y", px: 200 }, { z: [180, 20, 460, 250], n: ["dielectricul (atinge-l)", "диэлектрик (нажми)", "the dielectric (tap it)"], b: 0 }],
  condensator: [{ z: [330, 90, 425, 205], n: ["marginea plăcilor (stânga–dreapta: aria)", "край пластин (влево–вправо: площадь)", "the edge of the plates (left–right: area)"], k: "s", px: 90 }, { z: [50, 60, 329, 160], n: ["placa de sus", "верхнюю пластину", "the upper plate"], k: "d", ax: "y", px: 53 }, { z: [50, 161, 329, 260], n: ["placa de jos", "нижнюю пластину", "the lower plate"], k: "d", ax: "y", px: -53 }, { z: [565, 95, 615, 195], n: BAT, k: "u", ax: "y", px: 110 }],
  grupare: [{ z: [175, 95, 280, 185], s: ["p"], n: ["armăturile lui C₁ și C₂ (stânga–dreapta)", "обкладки C₁ и C₂ (влево–вправо)", "the plates of C₁ and C₂ (left–right)"], k: "c1", px: 110 }, { z: [400, 95, 515, 185], s: ["p"], k: "c2", px: 110 }, { z: [210, 30, 290, 150], s: ["s"], n: ["armăturile lui C₁ și C₂ (sus–jos)", "обкладки C₁ и C₂ (вверх–вниз)", "the plates of C₁ and C₂ (up–down)"], k: "c1", ax: "y", px: 90 }, { z: [410, 30, 490, 150], s: ["s"], k: "c2", ax: "y", px: 90 }, { z: [50, 90, 110, 185], n: BAT, k: "u", ax: "y", px: 110 }],
  energieC: [{ z: [45, 45, 345, 262], n: ["punctul de pe grafic (sus–jos)", "точку на графике (вверх–вниз)", "the point on the graph (up–down)"], k: "u", ax: "y", px: 135 }, { z: [465, 165, 555, 262], n: ["condensatorul (stânga–dreapta: C; atinge-l: încărcare)", "конденсатор (влево–вправо: C; нажми: зарядка)", "the capacitor (left–right: C; tap it: charge)"], k: "c", px: 130, b: 0 }, { z: [400, 18, 618, 136], n: ["lampa (atinge-o: descărcare)", "лампу (нажми: разрядка)", "the lamp (tap it: discharge)"], b: 1 }],
  sferaC: [{ z: [60, 25, 245, 215], n: ["marginea sferei", "край шара", "the edge of the sphere"], k: "r", px: 68 }, { z: [425, 45, 575, 280], n: ["nivelul lichidului (sarcina)", "уровень жидкости (заряд)", "the liquid level (the charge)"], k: "q", ax: "y", px: 150 }],
  particula: [{ z: [575, 30, 620, 290], n: ["pata de pe ecran", "пятно на экране", "the spot on the screen"], k: "u", ax: "y", px: 85 }, { z: [165, 45, 475, 265], n: ["plăcile (sus–jos: tensiunea; atinge: lansare)", "пластины (вверх–вниз: напряжение; нажми: запуск)", "the plates (up–down: voltage; tap: launch)"], k: "u", ax: "y", px: 160, b: 0 }],
  labCapacitate: [{ z: [110, 35, 198, 115], n: ["contactele 1 și 2 (atinge-le)", "контакты 1 и 2 (нажми)", "contacts 1 and 2 (tap them)"], b: 0 }, { z: [202, 35, 290, 115], b: 1 }],
  drude: [{ z: [25, 285, 135, 345], n: BATX, k: "u", px: 160 }, { z: [20, 90, 390, 250], n: ["rețeaua (stânga–dreapta: temperatura)", "решётку (влево–вправо: температура)", "the lattice (left–right: temperature)"], k: "t", px: 300 }],
  tranz: [{ z: [35, 300, 310, 358], n: ["placa de comandă (stânga–dreapta: I bază)", "плату управления (влево–вправо: I базы)", "the control board (left–right: base current)"], k: "i", px: 220 }, { z: [125, 90, 200, 290], n: ["tranzistorul (sus–jos: β)", "транзистор (вверх–вниз: β)", "the transistor (up–down: β)"], k: "k", ax: "y", px: 160 }],
  curent: [{ z: [50, 160, 245, 290], n: ACUL, k: "i", ax: "a", c: [145, 275], a0: 140, a1: 40 }, { z: [20, 15, 620, 140], n: ["conductorul (stânga–dreapta)", "проводник (влево–вправо)", "the conductor (left–right)"], k: "i", px: 400 }],
  ohm: [{ z: [160, 50, 312, 130], n: ["clemele firului", "зажимы проволоки", "the clamps of the wire"], k: "l", px: 85 }, { z: [5, 50, 159, 130], k: "l", px: -85 }, { z: [350, 40, 625, 315], n: PCT, k: "u", px: 243 }, { z: [45, 160, 272, 270], n: ["sursa (stânga–dreapta)", "источник (влево–вправо)", "the source (left–right)"], k: "u", px: 220 }],
  grupareR: [{ z: [165, 45, 295, 95], s: ["s"], n: ["rezistoarele (stânga–dreapta)", "резисторы (влево–вправо)", "the resistors (left–right)"], k: "a", px: 130 }, { z: [385, 45, 515, 95], s: ["s"], k: "b", px: 130 }, { z: [270, 72, 420, 125], s: ["p"], n: ["rezistoarele (stânga–dreapta)", "резисторы (влево–вправо)", "the resistors (left–right)"], k: "a", px: 130 }, { z: [270, 178, 420, 232], s: ["p"], k: "b", px: 130 }, { z: [45, 112, 95, 208], n: BAT, k: "u", ax: "y", px: 110 }],
  circuitIntreg: [{ z: [355, 55, 625, 305], n: PCT, k: "R", px: 247 }, { z: [115, 25, 235, 80], n: ["rezistorul R", "резистор R", "the resistor R"], k: "R", px: 160 }, { z: [105, 280, 190, 318], n: ["rezistența interioară r", "внутреннее сопротивление r", "the internal resistance r"], k: "r", px: 110 }, { z: [35, 165, 85, 258], n: BAT, k: "e", ax: "y", px: 110 }],
  multimetru: [{ z: [470, 125, 595, 250], n: ["comutatorul (atinge-l: domeniul)", "переключатель (нажми: предел)", "the dial (tap it: range)"], sel: 1 }, { z: [470, 45, 595, 120], n: ["ecranul (atinge-l: mărimea)", "экран (нажми: величина)", "the display (tap it: quantity)"], sel: 0 }, { z: [55, 55, 215, 140], n: ["sondele (atinge-le: locul)", "щупы (нажми: место)", "the probes (tap them: the place)"], sel: 2 }],
  kirchhoff: [{ z: [70, 85, 122, 172], n: ["sursele (sus–jos)", "источники (вверх–вниз)", "the sources (up–down)"], k: "e1", ax: "y", px: 110 }, { z: [518, 85, 570, 172], k: "e2", ax: "y", px: 110 }, { z: [70, 190, 122, 285], n: ["rezistoarele (sus–jos)", "резисторы (вверх–вниз)", "the resistors (up–down)"], k: "a", ax: "y", px: 110 }, { z: [294, 150, 346, 258], k: "b", ax: "y", px: 110 }, { z: [518, 190, 570, 285], k: "c", ax: "y", px: 110 }],
  sunt: [{ z: [365, 30, 620, 280], n: ACUL, k: "x", ax: "a", c: [493, 228], a0: 127, a1: 53 }],
  clasaPrecizie: [{ z: [20, 20, 325, 315], n: ACUL, k: "u", ax: "a", c: [173, 262], a0: 128, a1: 52, plin: 1 }],
  labTEM: [{ z: [250, 18, 435, 80], n: ["cursorul reostatului", "ползунок реостата", "the slider of the rheostat"], k: "x", px: 150 }, { z: [135, 18, 205, 78], n: ["întrerupătorul K (atinge-l)", "ключ K (нажми)", "the switch K (tap it)"], b: 1 }],
  labRezistivitate: [{ z: [385, 70, 622, 150], n: ["contactul C", "контакт C", "contact C"], k: "l", px: 163 }],
  rezTemp: [{ z: [275, 145, 366, 340], n: ["arzătorul (sus–jos)", "горелку (вверх–вниз)", "the burner (up–down)"], k: "t", ax: "y", px: 180 }, { z: [367, 178, 628, 345], n: PCT, k: "t", px: 178 }, { z: [80, 105, 560, 144], n: ["spirala (stânga–dreapta: R₀)", "спираль (влево–вправо: R₀)", "the coil (left–right: R₀)"], k: "r0", px: 400 }],
  supra: [{ z: [30, 60, 300, 325], n: PCT, k: "t", px: 135 }, { z: [301, 60, 640, 330], n: ["magnetul (sus–jos: temperatura)", "магнит (вверх–вниз: температура)", "the magnet (up–down: temperature)"], k: "t", ax: "y", px: -200 }],
  semicond: [{ z: [15, 35, 62, 225], n: TERM, k: "t", ax: "y", px: 115 }, { z: [370, 165, 628, 345], n: PCT, k: "t", px: 196 }, { z: [140, 25, 240, 115], n: ["piesa (stânga–dreapta: lumina)", "деталь (влево–вправо: свет)", "the component (left–right: light)"], k: "l", px: 160 }],
  dioda: [{ z: [415, 25, 630, 335], n: PCT, k: "u", px: 93 }, { z: [80, 292, 175, 342], n: ["sursa (stânga–dreapta; atinge-o: inversare)", "источник (влево–вправо; нажми: смена полярности)", "the source (left–right; tap it: reverse)"], k: "u", px: 200, b: 0 }],
  electroliza: [{ z: [115, 5, 325, 55], n: BATX, k: "i", px: 180 }, { z: [20, 85, 425, 345], n: CUVA, b: 0 }],
  avalansa: [{ z: [105, 300, 200, 355], n: BATX, k: "u", px: 200 }, { z: [45, 55, 430, 268], n: ["gazul din tub (stânga–dreapta: presiunea)", "газ в трубке (влево–вправо: давление)", "the gas in the tube (left–right: pressure)"], k: "p", px: 300 }],
  descarcare: [{ z: [335, 145, 612, 315], n: PCT, k: "u", px: 226 }, { z: [35, 310, 275, 358], n: BATX, k: "u", px: 200 }],
  diodaVid: [{ z: [335, 180, 615, 322], n: PCT, k: "u", px: 231 }, { z: [60, 310, 295, 358], n: BATX, k: "u", px: 200 }],
  tubCatodic: [{ z: [385, 85, 590, 290], n: ["punctul luminos de pe ecran", "светлую точку на экране", "the bright spot on the screen"], k: ["o", "v"], ax: "xy", px: [170, 170] }],
  galvanizare: [{ z: [445, 100, 625, 238], n: ["stratul de metal (stânga–dreapta: timpul)", "слой металла (влево–вправо: время)", "the metal layer (left–right: time)"], k: "t", px: 166 }, { z: [115, 5, 325, 55], n: BATX, k: "i", px: 180 }, { z: [20, 85, 425, 345], n: CUVA, b: 0 }],
  brownSim: [{ z: [0, 0, 640, 300], n: ["lichidul (stânga–dreapta: temperatura)", "жидкость (влево–вправо: температура)", "the liquid (left–right: temperature)"], k: "t", px: 480 }],
  stariSim: [{ z: [168, 25, 472, 262], n: ["vasul (sus–jos: agitația)", "сосуд (вверх–вниз: движение)", "the vessel (up–down: the motion)"], k: "a", ax: "y", px: 200 }],
  gazPresiune: [{ z: [225, 40, 640, 220], n: PIST, k: "V", px: 277 }, { z: [40, 40, 224, 220], n: ["gazul (sus–jos: temperatura)", "газ (вверх–вниз: температура)", "the gas (up–down: temperature)"], k: "t", ax: "y", px: 180 }],
  termometre: [{ z: [60, 25, 140, 262], n: TERM, k: "t", ax: "y", px: 200 }, { z: [280, 25, 360, 262], k: "t", ax: "y", px: 200 }, { z: [500, 25, 580, 262], k: "t", ax: "y", px: 200 }],
  vitezeT: [{ z: [18, 18, 282, 252], n: ["vasul (sus–jos: temperatura)", "сосуд (вверх–вниз: температура)", "the vessel (up–down: temperature)"], k: "t", ax: "y", px: 220 }, { z: [345, 40, 620, 235], n: ["barele vitezelor", "полосы скоростей", "the speed bars"], k: "t", px: 250 }],
  transformari: [{ z: [30, 78, 265, 192], s: ["T", "p"], n: PIST, k: "u", px: 155 }, { z: [325, 20, 625, 252], s: ["T", "p"], n: PCT, k: "u", px: 205 }, { z: [325, 20, 625, 252], s: ["V"], n: ["punctul de pe grafic (sus–jos)", "точку на графике (вверх–вниз)", "the point on the graph (up–down)"], k: "u", ax: "y", px: 160 }],
  reprezentari: [{ z: [15, 25, 205, 225], s: ["T", "p"], n: ["punctul de pe oricare grafic", "точку на любом графике", "the point on any graph"], k: "u", px: 124 }, { z: [15, 25, 205, 225], s: ["V"], n: ["punctul de pe oricare grafic", "точку на любом графике", "the point on any graph"], k: "u", ax: "y", px: 124 }, { z: [225, 25, 415, 225], s: ["T"], k: "u", ax: "y", px: 130 }, { z: [435, 25, 625, 225], s: ["T"], k: "u", ax: "y", px: -137 }, { z: [225, 25, 625, 225], s: ["p", "V"], k: "u", px: 124 }],
  labIzoterm: [{ z: [240, 5, 310, 292], n: ["tubul (trage în jos)", "трубку (тяни вниз)", "the tube (pull it down)"], k: "H", ax: "y", px: -110 }],
  labIzobar: [{ z: [38, 60, 192, 282], n: ["vasul cu apă fierbinte (atinge-l)", "сосуд с горячей водой (нажми)", "the vessel of hot water (tap it)"], b: 0, b2: 1 }, { z: [298, 60, 502, 285], n: ["tubul din apa rece (sus–jos)", "трубку в холодной воде (вверх–вниз)", "the tube in the cold water (up–down)"], k: "d", ax: "y", px: -150 }],
  labIzocor: [{ z: [198, 35, 362, 292], n: ["tubul din apă (sus–jos; atinge vasul la început)", "трубку в воде (вверх–вниз; сначала нажми на сосуд)", "the tube in the water (up–down; tap the vessel first)"], k: "d", ax: "y", px: -245, b: 0 }]
};
const TR = [["Direct în desen, trage sau atinge: ", "Прямо на рисунке тяни или нажимай: ", "Directly in the picture, drag or tap: "], [", ", ", ", ", "]];
const FR = (el) => (+el.value - +el.min) / (+el.max - +el.min || 1);
function pune(el, f) {
  const a = +el.min, b = +el.max, p = +el.step || 1, v = Math.min(b, Math.max(a, a + Math.round(Math.max(0, Math.min(1, f)) * (b - a) / p) * p)), t = String(+v.toFixed(6));
  if (t === String(+el.value)) return; el.value = t; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }));
}
function leaga(el, lista) {
  const c = el.querySelector("canvas"), box = el.querySelector(".sim") || el; if (!c || c.classList.contains("trage")) return;
  const g = (k) => el.querySelector(`input[data-k="${k}"]`), selecte = () => [...el.querySelectorAll("select")], butoane = () => [...box.querySelectorAll("button")], D = Math.min(window.devicePixelRatio || 1, 2), W = c.width / D, H = c.height / D;
  const activa = (r) => !r.s || r.s.includes((selecte()[0] || {}).value);
  const pct = (e) => { const r = c.getBoundingClientRect(), s = Math.min(r.width / W, r.height / H); return [(e.clientX - r.left - (r.width - W * s) / 2) / s, (e.clientY - r.top - (r.height - H * s) / 2) / s]; };
  /* partea de desen de sub cursor; dacă sunt mai multe mânere, cel mai apropiat */
  const cauta = (x, y) => { const q = lista.filter((r) => activa(r) && x >= r.z[0] && x <= r.z[2] && y >= r.z[1] && y <= r.z[3]); if (q.length < 2 || q[0].x0 == null) return q[0]; const d = (r) => { const s = g([].concat(r.k)[0]); return r.x0 == null || !s ? 1e4 : Math.abs(x - r.x0 - FR(s) * [].concat(r.px)[0]); }; return q.sort((a, b) => d(a) - d(b))[0]; };
  const unghi = (r, x, y) => { let a = Math.atan2(r.c[1] - y, x - r.c[0]) * 180 / Math.PI; if (a < -90) a += 360; return (a - r.a0) / (r.a1 - r.a0); };
  let tr = null;
  const muta = (e) => {
    const [x, y] = pct(e), r = tr.r; if (Math.hypot(x - tr.x, y - tr.y) > 5) tr.mutat = true; if (!tr.mutat || !r.k) return;
    if (r.ax === "a") { const s = g(r.k); let f = unghi(r, x, y); if (r.plin) { const p = parseFloat((selecte()[1].selectedOptions[0] || {}).textContent); f = (f * p - +s.min) / (+s.max - +s.min); } pune(s, f); return; }
    if (r.ax === "xy") { pune(tr.s[0], tr.f[0] + (x - tr.x) / r.px[0]); pune(tr.s[1], tr.f[1] - (y - tr.y) / r.px[1]); return; }
    pune(tr.s[0], tr.f[0] + (r.ax === "y" ? tr.y - y : x - tr.x) / r.px);
  };
  c.style.touchAction = "pan-y";
  /* pe telefon pagina se derulează liber; numai atingerea pe o parte mobilă oprește derularea */
  c.addEventListener("touchstart", (e) => { const t = e.touches[0]; if (e.touches.length === 1 && cauta(...pct(t))) { const r = cauta(...pct(t)); if (r.k) e.preventDefault(); } }, { passive: false });
  c.addEventListener("pointerdown", (e) => {
    const [x, y] = pct(e), r = cauta(x, y); if (!r) return; const s = r.k ? [].concat(r.k).map(g) : []; if (s.some((i) => !i)) return;
    tr = { r, x, y, s, f: s.map(FR), mutat: false }; try { c.setPointerCapture(e.pointerId); } catch (_) {} c.style.cursor = r.k ? "grabbing" : "pointer"; if (e.pointerType === "mouse") e.preventDefault();
  });
  c.addEventListener("pointermove", (e) => { if (tr) muta(e); else if (e.pointerType === "mouse") { const r = cauta(...pct(e)); c.style.cursor = r ? (r.k ? "grab" : "pointer") : ""; } });
  c.addEventListener("pointerup", () => {
    if (!tr) return; const { r, mutat } = tr; tr = null; c.style.cursor = ""; if (mutat) return;
    if (r.b != null) { const B = butoane(), b = B[r.b] && !B[r.b].disabled ? B[r.b] : r.b2 != null ? B[r.b2] : null; if (b && !b.disabled) b.click(); }
    if (r.sel != null) { const s = selecte()[r.sel]; if (s) { s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event("input", { bubbles: true })); s.dispatchEvent(new Event("change", { bubbles: true })); } }
  });
  c.addEventListener("pointercancel", () => { tr = null; c.style.cursor = ""; });
  const p = document.createElement("p"); p.className = "indemn mnv";
  const scrie = () => { p.textContent = TR[0][LG] + [...new Set(lista.filter((r) => r.n && activa(r)).map((r) => r.n[LG]))].join(TR[1][LG]) + "."; };
  scrie(); selecte().forEach((s) => s.addEventListener("change", scrie)); c.before(p);
}
Object.entries(M).forEach(([n, lista]) => { const f = window.SIMS[n]; if (!f) return; window.SIMS[n] = (el, ...a) => { const r = f(el, ...a); try { leaga(el, lista); } catch (e) { console.error(n, e); } return r; }; });
window.MANEVRE = M;
})();
