/* Resurse externe pentru fiecare temă din capitolele 1 „Mișcarea și repausul”, 2 „Interacțiuni”, 3 „Statica fluidelor” și 4 „Lucrul mecanic, puterea și energia mecanică” (clasa a VII-a).
   video  – lecții video de pe educatieonline.md (teoria): [titlu, pagina, id YouTube]
   phet   – simulări PhET (se deschid într-o filă nouă)
   fise   – fișa interactivă de pe educatieinteractiva.md
   jocuri – exercițiile-joc din fișă, cu etapa lecției pentru care sunt recomandate */
(function () {
  const EO = "https://educatieonline.md/details?", EI = "https://educatieinteractiva.md/";
  const PH = "https://phet.colorado.edu/";
  window.RESURSE = {
    "1-1": {
      video: [["Poziția unui corp în spațiu", EI + "fisa-interactiva/180", "A0cHcMxRJ5U"]],
      phet: [],
      fise: [["Poziția unui corp în spațiu", EI + "fisa-interactiva/180"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/9508"],
        ["sens", "adevarat-fals", "Adevărat sau fals: poziția corpului", EI + "adevarat-fals/2860"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9582"]
      ]
    },
    "1-2": {
      video: [["Mișcarea mecanică", EI + "fisa-interactiva/186", "ftH3YokKjB0"]],
      phet: [],
      fise: [["Mișcarea mecanică", EI + "fisa-interactiva/186"]],
      jocuri: [
        ["evocare", "adevarat-fals", "Citește textul: care propoziții sunt adevărate?", EI + "adevarat-fals/3989"],
        ["sens", "adevarat-fals", "Separă afirmațiile adevărate de cele false", EI + "adevarat-fals/8700"],
        ["sens", "cursa-cai", "Cursa cailor: alege varianta corectă", EI + "cursa-cai/8590"],
        ["reflectie", "text-lacunar", "Completează spațiile libere: mișcare și repaus", EI + "text-lacunar/9509"]
      ]
    },
    "1-3": {
      video: [["Descrierea mișcării mecanice", EI + "fisa-interactiva/189", "5wRaTuVJgCU"]],
      phet: [],
      fise: [["Descrierea mișcării mecanice", EI + "fisa-interactiva/189"]],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals: descrierea mișcării", EI + "adevarat-fals/3997"],
        ["sens", "millionar", "Joc „Milionarul”: alege varianta corectă", EI + "millionar/8493"],
        ["sens", "video-interactiv", "Video interactiv: traiectoria și drumul parcurs", EI + "video-interactiv/10137"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9592"]
      ]
    },
    "1-4": {
      video: [
        ["Mișcarea rectilinie uniformă. Viteza", EI + "fisa-interactiva/191", "_qlwLTEuNgM"],
        ["Viteza. Rezolvarea problemelor (I)", EI + "fisa-interactiva/195", "QyI49h8ytqU"],
        ["Viteza. Rezolvarea problemelor (II)", EI + "fisa-interactiva/200", "25wvff9S5rA"]
      ],
      phet: [],
      fise: [["Mișcarea rectilinie uniformă. Viteza", EI + "fisa-interactiva/191"], ["Viteza. Rezolvarea problemelor (I)", EI + "fisa-interactiva/195"], ["Viteza. Rezolvarea problemelor (II)", EI + "fisa-interactiva/200"]],
      jocuri: [
        ["evocare", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții corecte", EI + "aranjeaza-cuvinte/2563"],
        ["evocare", "text-lacunar", "Completează spațiile libere: viteza", EI + "text-lacunar/13054"],
        ["sens", "potriveste-perechi", "Rezolvă și găsește perechea potrivită", EI + "potriveste-perechi/9635"],
        ["sens", "video-interactiv", "Video interactiv: mișcarea uniformă", EI + "video-interactiv/10138"],
        ["sens", "cursa-cai", "Cursa cailor: rezolvă și alege răspunsul corect", EI + "cursa-cai/10925"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8609"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9597"]
      ]
    },
    "1-6": {
      video: [["Reprezentarea grafică a mișcării rectilinii uniforme", EI + "fisa-interactiva/198", "hZ1SxokMXpA"]],
      phet: [],
      fise: [["Reprezentarea grafică a mișcării rectilinii uniforme", EI + "fisa-interactiva/198"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: graficul mișcării", EI + "text-lacunar/13061"],
        ["sens", "ordine-simpla", "Ordonează pașii pentru construirea graficului", EI + "ordine-simpla/7676"],
        ["reflectie", "text-liber", "Completează spațiile", EI + "text-liber/7767"],
        ["reflectie", "potrivire-text-imagine", "Răspunde la întrebări după grafic", EI + "potrivire-text-imagine/8373"]
      ]
    },
    "c1": {
      video: [
        ["Mișcarea rectilinie uniformă. Viteza", EI + "fisa-interactiva/191", "_qlwLTEuNgM"],
        ["Viteza. Rezolvarea problemelor (I)", EI + "fisa-interactiva/195", "QyI49h8ytqU"],
        ["Reprezentarea grafică a mișcării rectilinii uniforme", EI + "fisa-interactiva/198", "hZ1SxokMXpA"]
      ],
      phet: [],
      fise: [["Sistematizare și generalizare: mișcarea și repausul", EI + "fisa-interactiva/209"]],
      jocuri: [
        ["sens", "text-lacunar", "Completează propozițiile cu noțiunile și mărimile studiate", EI + "text-lacunar/11766"]
      ]
    },
    "2-1": {
      video: [
        ["Interacțiunea. Efectele interacțiunii. Forța – măsură a interacțiunii", EO + "4ae742ddbc55421da4040d5bcebb34a4", "_mKttoq0A50"],
        ["Măsurarea forțelor. Activități experimentale", EO + "f7eded79590841529bdd8d84ac5c2aec", "b_-q96X0lmA"]
      ],
      phet: [
        ["Forțe și mișcare: noțiuni de bază", PH + "en/simulations/forces-and-motion-basics", "Împinge și trage corpuri; vezi cum forța le schimbă viteza."]
      ],
      fise: [
        ["Interacțiunea. Efectele interacțiunii. Forța", EI + "fisa-interactiva/217"],
        ["Măsurarea forțelor. Activități experimentale", EI + "fisa-interactiva/218"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Continuă propozițiile despre interacțiune", EI + "text-lacunar/9572"],
        ["evocare", "text-lacunar", "Completează spațiile libere: măsurarea forțelor", EI + "text-lacunar/9679"],
        ["sens", "millionar", "Joc „Milionarul”: alege varianta corectă", EI + "millionar/8523"],
        ["sens", "potrivire-text-imagine", "Numește părțile dinamometrului", EI + "potrivire-text-imagine/8401"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: interacțiunea și forța", EI + "adevarat-fals/4058"],
        ["reflectie", "potriveste-perechi", "Găsește fiecărei imagini descrierea", EI + "potriveste-perechi/9744"]
      ]
    },
    "2-2": {
      video: [
        ["Forța – mărime vectorială. Compunerea forțelor coliniare", EO + "24f1f5bddbb54496b7203f5084a0d6eb", "cEjqp7dQ7gM"],
        ["Compunerea forțelor coliniare. Rezolvarea problemelor", EO + "265de4c93c7d4db592e4de3c3bff8a3f", "BdLaL_ovoCU"]
      ],
      phet: [
        ["Forțe și mișcare: noțiuni de bază (fila Forța netă)", PH + "en/simulations/forces-and-motion-basics", "Pune echipe să tragă de frânghie și urmărește forța rezultantă."]
      ],
      fise: [["Forța – mărime vectorială. Compunerea forțelor coliniare", EI + "fisa-interactiva/219"]],
      jocuri: [
        ["evocare", "completeaza-tabel", "Mărimi scalare și mărimi vectoriale", EI + "completeaza-tabel/8433"],
        ["sens", "text-lacunar", "Continuă frazele despre forță", EI + "text-lacunar/9582"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9667"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: compunerea forțelor", EI + "adevarat-fals/8752"]
      ]
    },
    "2-3": {
      video: [
        ["Echilibru mecanic. Condiția de echilibru", EO + "b4b7695f606143ada0578642bfb153dd", "G-Pp3CprIbo"],
        ["Echilibru mecanic. Rezolvarea problemelor", EO + "c532e32257c64d5892fcbf77ae3adae7", "_VcpXeWUFu4"]
      ],
      phet: [
        ["Forțe și mișcare: noțiuni de bază", PH + "en/simulations/forces-and-motion-basics", "Găsește forțele pentru care căruciorul rămâne în repaus."]
      ],
      fise: [["Echilibru mecanic. Condiția de echilibru", EI + "fisa-interactiva/221"]],
      jocuri: [
        ["evocare", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9950"],
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/13063"],
        ["sens", "adevarat-fals", "Adevărat sau fals: echilibrul", EI + "adevarat-fals/4478"],
        ["reflectie", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/9871"]
      ]
    },
    "2-4": {
      video: [
        ["Forța de greutate. Ponderea", EO + "31ec149f14944a49b25b1d27ab71d7d6", "JXuGuoP93fU"],
        ["Forța de greutate. Ponderea. Rezolvarea problemelor", EO + "b65dfc1b57c040c3a47deb599b8fe817", "H6O0oQff5b0"],
        ["Lucrare de laborator „Gradarea dinamometrului”", EO + "5bd3a4f4a8bb4f5d9fff69af257d7e5b", "rNzZV1J04sY"]
      ],
      phet: [
        ["Mase și resorturi: noțiuni de bază", PH + "en/simulations/masses-and-springs-basics", "Agață corpuri de mase diferite și compară cât se alungește resortul."]
      ],
      fise: [
        ["Forța de greutate. Ponderea", EI + "fisa-interactiva/222"],
        ["Forța de greutate. Ponderea. Rezolvarea problemelor", EI + "fisa-interactiva/223"]
      ],
      jocuri: [
        ["evocare", "text-liber", "Completează spațiile libere", EI + "text-liber/7814"],
        ["evocare", "text-lacunar", "Completează propozițiile despre greutate", EI + "text-lacunar/13064"],
        ["sens", "completeaza-tabel", "Caracteristicile forțelor: greutate și pondere", EI + "completeaza-tabel/8498"],
        ["reflectie", "millionar", "Joc „Milionarul”: alege răspunsul corect", EI + "millionar/8687"]
      ]
    },
    "2-5": {
      video: [
        ["Forța elastică", EO + "6d442bcfa1d44ecba6dc358658043cff", "0hPRPjpCfyk"],
        ["Forța elastică. Rezolvarea problemelor", EO + "c60230e54bc543c195c66779144120d0", "rdPuqJk9ZQo"],
        ["Lucrare de laborator „Determinarea constantei elastice a resortului”", EO + "c19271072a6647aeb00b6d3bfd636751", "gwFnXxquKnw"]
      ],
      phet: [
        ["Legea lui Hooke", PH + "en/simulations/hookes-law", "Întinde și comprimă resortul; vezi cum forța crește cu deformarea."],
        ["Mase și resorturi: noțiuni de bază", PH + "en/simulations/masses-and-springs-basics", "Compară resorturi de rigidități diferite cu aceeași masă."]
      ],
      fise: [
        ["Forța elastică", EI + "fisa-interactiva/224"],
        ["Forța elastică. Rezolvarea problemelor", EI + "fisa-interactiva/226"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/13067"],
        ["sens", "memoreaza-perechi", "Memorează și alege perechea corectă", EI + "memoreaza-perechi/7669"],
        ["sens", "video-interactiv", "Video interactiv: răspunde la întrebări", EI + "video-interactiv/10144"],
        ["reflectie", "text-liber", "Completează cu noțiunile noi", EI + "text-liber/7816"]
      ]
    },
    "2-6": {
      video: [
        ["Forța de frecare", EO + "f36f4de9847b4e28bc1d9b8610bbe634", "JY-lZEO_zrM"],
        ["Forța de frecare. Rezolvarea problemelor", EO + "1ddd4bfa75f14871a946117067bc1369", "hfXs_t3hvpI"]
      ],
      phet: [
        ["Forțe și mișcare: noțiuni de bază (fila Frecare)", PH + "en/simulations/forces-and-motion-basics", "Schimbă frecarea și masa; vezi cât de tare trebuie să împingi."],
        ["Frecarea", PH + "en/simulations/friction", "Freacă două suprafețe și observă ce se întâmplă cu particulele."]
      ],
      fise: [["Forța de frecare", EI + "fisa-interactiva/227"]],
      jocuri: [
        ["evocare", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/2689"],
        ["sens", "adevarat-fals", "Adevărat sau fals: forța de frecare", EI + "adevarat-fals/4525"],
        ["sens", "video-interactiv", "Video interactiv: răspunde la întrebări", EI + "video-interactiv/10147"],
        ["reflectie", "millionar", "Joc „Milionarul”: alege răspunsul corect", EI + "millionar/8724"]
      ]
    },
    "2-8": {
      video: [
        ["Eroarea absolută. Scrierea rezultatului măsurării", EO + "5ebd87679ede487f9fb73830a05169ec", "6KeBAuPTNj8"]
      ],
      phet: [],
      fise: [["Eroarea absolută. Scrierea rezultatului măsurării", EI + "fisa-interactiva/228"]],
      jocuri: [
        ["evocare", "cursa-cai", "Cursa: alege răspunsul corect", EI + "cursa-cai/8839"],
        ["sens", "ordine-simpla", "Ordonează pașii: măsurări directe", EI + "ordine-simpla/7752"],
        ["reflectie", "ordine-simpla", "Ordonează pașii: măsurări indirecte", EI + "ordine-simpla/7753"]
      ]
    },
    "c2": {
      video: [
        ["Tipuri de forțe. Rezolvarea problemelor (I)", EO + "a8b0ebd284c844338b535c8ed5739377", "VmLNY0y2l_M"],
        ["Tipuri de forțe. Rezolvarea problemelor (II)", EO + "014ccaa9aea04242a1f85e4d5db2212c", "pJAGed9frYg"]
      ],
      phet: [],
      fise: [["Sistematizare și generalizare. Interacțiuni", EI + "fisa-interactiva/231"]],
      jocuri: [
        ["reflectie", "completeaza-tabel", "Completează tabelul: caracteristicile forțelor", EI + "completeaza-tabel/9529"]
      ]
    },
    /* Capitolul 3 „Statica fluidelor”: fișele 232–242 de pe educatieinteractiva.md, cu lecțiile video Educație Online */
    "3-1": {
      video: [
        ["Presiunea corpului solid", EI + "fisa-interactiva/232", "iDegNxHX6DA"],
        ["Presiunea corpului solid. Rezolvarea problemelor", EI + "fisa-interactiva/233", "CZuQRfgmYLo"]
      ],
      phet: [],
      fise: [["Presiunea corpului solid", EI + "fisa-interactiva/232"], ["Presiunea corpului solid. Rezolvarea problemelor", EI + "fisa-interactiva/233"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/10040"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/10178"],
        ["reflectie", "memoreaza-perechi", "Joc de memorie: perechile potrivite", EI + "memoreaza-perechi/7782"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: presiunea solidelor", EI + "adevarat-fals/8757"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (I)", EI + "ordine-simpla/8621"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (II)", EI + "ordine-simpla/8622"]
      ]
    },
    "3-2": {
      video: [
        ["Presiunea hidrostatică", EI + "fisa-interactiva/234", "G4j8B9Idbjs"],
        ["Presiunea hidrostatică. Rezolvarea problemelor", EI + "fisa-interactiva/235", "VkRQUg2ZoZ4"]
      ],
      phet: [
        ["Sub presiune", PH + "en/simulations/under-pressure", "Schimbă lichidul și adâncimea și măsoară presiunea cu manometrul."]
      ],
      fise: [["Presiunea hidrostatică", EI + "fisa-interactiva/234"], ["Presiunea hidrostatică. Rezolvarea problemelor", EI + "fisa-interactiva/235"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/10898"],
        ["sens", "cursa-cai", "Cursa: răspunde la întrebări", EI + "cursa-cai/9390"],
        ["reflectie", "text-liber", "Completează spațiile libere", EI + "text-liber/7910"],
        ["reflectie", "aranjeaza-cuvinte", "Aranjează cuvintele într-o afirmație adevărată", EI + "aranjeaza-cuvinte/3780"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (I)", EI + "ordine-simpla/8624"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (II)", EI + "ordine-simpla/8625"]
      ]
    },
    "3-3": {
      video: [
        ["Presiunea atmosferică", EI + "fisa-interactiva/236", "liVh3EH37iw"],
        ["Presiunea atmosferică. Rezolvarea problemelor", EI + "fisa-interactiva/238", "7htp8qYndKI"]
      ],
      phet: [
        ["Sub presiune (cu și fără atmosferă)", PH + "en/simulations/under-pressure", "Pornește și oprește atmosfera și compară presiunea la suprafața apei."]
      ],
      fise: [["Presiunea atmosferică", EI + "fisa-interactiva/236"], ["Presiunea atmosferică. Rezolvarea problemelor", EI + "fisa-interactiva/238"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile cunoscute", EI + "text-lacunar/11134"],
        ["sens", "cursa-cai", "Cursa: răspunde la întrebări", EI + "cursa-cai/9413"],
        ["reflectie", "video-interactiv", "Video interactiv: răspunde la întrebări", EI + "video-interactiv/9146"],
        ["reflectie", "aranjeaza-cuvinte", "Aranjează cuvintele într-o afirmație adevărată", EI + "aranjeaza-cuvinte/3781"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8627"]
      ]
    },
    "3-4": {
      video: [
        ["Presiunea în lichide și gaze. Legea lui Pascal. Aplicații (I)", EI + "fisa-interactiva/239", "-uJQPeSBT64"]
      ],
      phet: [
        ["Gazele: introducere", PH + "en/simulations/gases-intro", "Pompează gaz, schimbă volumul și temperatura și urmărește presiunea."]
      ],
      fise: [["Legea lui Pascal", EI + "fisa-interactiva/239"]],
      jocuri: [
        ["evocare", "ordine-simpla", "Ordonează etapele experimentului", EI + "ordine-simpla/8100"],
        ["sens", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/13073"],
        ["reflectie", "aranjeaza-cuvinte", "Aranjează cuvintele în expresii adevărate", EI + "aranjeaza-cuvinte/3122"]
      ]
    },
    "3-5": {
      video: [
        ["Presiunea în lichide și gaze. Legea lui Pascal. Aplicații (II)", EI + "fisa-interactiva/240", "rrg1JudK08E"]
      ],
      phet: [
        ["Sub presiune (vase de forme diferite)", PH + "en/simulations/under-pressure", "Compară presiunea la fundul vaselor de forme diferite."]
      ],
      fise: [["Aplicații: presa hidraulică, vase comunicante", EI + "fisa-interactiva/240"]],
      jocuri: [
        ["evocare", "potrivire-text-imagine", "Numește părțile presei hidraulice", EI + "potrivire-text-imagine/8965"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/11593"],
        ["sens", "text-liber", "Continuă propozițiile", EI + "text-liber/8170"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: aplicațiile legii lui Pascal", EI + "adevarat-fals/6132"]
      ]
    },
    "3-6": {
      video: [
        ["Forța Arhimede", EI + "fisa-interactiva/241", "gm0UytKIzJs"],
        ["Forța Arhimede. Rezolvarea problemelor", EI + "fisa-interactiva/242", "m6UzK4DV8xc"]
      ],
      phet: [
        ["Flotabilitate: noțiuni de bază", PH + "en/simulations/buoyancy-basics", "Cufundă corpuri în lichide diferite și compară forța Arhimede cu greutatea."],
        ["Flotabilitate", PH + "en/simulations/buoyancy", "Măsoară forța Arhimede și volumul dezlocuit pentru corpuri diferite."],
        ["Densitatea", PH + "en/simulations/density", "Află ce corpuri plutesc, comparând densitatea lor cu a apei."]
      ],
      fise: [["Legea lui Arhimede. Aplicații", EI + "fisa-interactiva/241"], ["Legea lui Arhimede. Rezolvarea problemelor", EI + "fisa-interactiva/242"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/11230"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/11633"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/11030"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8628"]
      ]
    },
    "c3": {
      video: [
        ["Presiunea corpului solid. Rezolvarea problemelor", EI + "fisa-interactiva/233", "CZuQRfgmYLo"],
        ["Presiunea hidrostatică. Rezolvarea problemelor", EI + "fisa-interactiva/235", "VkRQUg2ZoZ4"],
        ["Presiunea atmosferică. Rezolvarea problemelor", EI + "fisa-interactiva/238", "7htp8qYndKI"],
        ["Forța Arhimede. Rezolvarea problemelor", EI + "fisa-interactiva/242", "m6UzK4DV8xc"]
      ],
      phet: [],
      fise: [["Presiunea corpului solid. Rezolvarea problemelor", EI + "fisa-interactiva/233"], ["Presiunea hidrostatică. Rezolvarea problemelor", EI + "fisa-interactiva/235"], ["Presiunea atmosferică. Rezolvarea problemelor", EI + "fisa-interactiva/238"], ["Legea lui Arhimede. Rezolvarea problemelor", EI + "fisa-interactiva/242"]],
      jocuri: [
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (I)", EI + "ordine-simpla/8621"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (II)", EI + "ordine-simpla/8622"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (I)", EI + "ordine-simpla/8624"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (II)", EI + "ordine-simpla/8625"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8627"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8628"]
      ]
    },
    "4-1": {
      video: [
        ["Lucrul mecanic", EI + "fisa-interactiva/244", "Lnm7o5he6c0"],
        ["Lucrul mecanic. Rezolvarea problemelor", EI + "fisa-interactiva/247", "0Y1FDEIAjaI"]
      ],
      phet: [
        ["Forțe și mișcare: noțiuni de bază", PH + "en/simulations/forces-and-motion-basics", "Trage lada cu o forță și urmărește cum frecarea se opune mișcării."]
      ],
      fise: [["Lucrul mecanic efectuat de forțe constante. Puterea mecanică", EI + "fisa-interactiva/244"], ["Lucrul mecanic. Puterea. Rezolvarea problemelor", EI + "fisa-interactiva/247"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/11242"],
        ["sens", "video-interactiv", "Video interactiv: privește și răspunde la întrebări", EI + "video-interactiv/9249"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8629"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: lucrul mecanic și puterea", EI + "adevarat-fals/8763"]
      ]
    },
    "4-2": {
      video: [
        ["Puterea mecanică", EI + "fisa-interactiva/244", "zqBotFsyB0Q"],
        ["Lucrul mecanic. Rezolvarea problemelor", EI + "fisa-interactiva/247", "0Y1FDEIAjaI"]
      ],
      phet: [],
      fise: [["Lucrul mecanic efectuat de forțe constante. Puterea mecanică", EI + "fisa-interactiva/244"], ["Lucrul mecanic. Puterea. Rezolvarea problemelor", EI + "fisa-interactiva/247"]],
      jocuri: [
        ["sens", "video-interactiv", "Video interactiv: privește și răspunde la întrebări", EI + "video-interactiv/9243"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8630"]
      ]
    },
    "4-3": {
      video: [
        ["Energia cinetică", EI + "fisa-interactiva/249", "YagWuvKW98g"],
        ["Energia cinetică. Rezolvarea problemelor", EI + "fisa-interactiva/250", "6pMAtqfYfQg"],
        ["Energia potențială", EI + "fisa-interactiva/251", "HtZl1-bxrek"],
        ["Energia potențială. Rezolvarea problemelor", EI + "fisa-interactiva/253", "-wHe5W02Ni4"]
      ],
      phet: [
        ["Parcul de skateboard: energia (noțiuni de bază)", PH + "en/simulations/energy-skate-park-basics", "Schimbă masa și înălțimea skaterului și urmărește energia cinetică și energia potențială."]
      ],
      fise: [["Energia cinetică", EI + "fisa-interactiva/249"], ["Energia cinetică. Rezolvarea problemelor", EI + "fisa-interactiva/250"], ["Energia potențială gravitațională", EI + "fisa-interactiva/251"], ["Energia potențială. Rezolvarea problemelor", EI + "fisa-interactiva/253"]],
      jocuri: [
        ["evocare", "cursa-cai", "Cursa: completează propozițiile", EI + "cursa-cai/9655"],
        ["evocare", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/11137"],
        ["sens", "millionar", "Joc „Milionarul”: energia cinetică", EI + "millionar/9587"],
        ["sens", "millionar", "Joc „Milionarul”: energia potențială", EI + "millionar/9603"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (I)", EI + "ordine-simpla/8631"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei (II)", EI + "ordine-simpla/8632"],
        ["reflectie", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/11733"],
        ["reflectie", "millionar", "Joc „Milionarul”: recapitulare", EI + "millionar/9655"]
      ]
    },
    "4-4": {
      video: [
        ["Conservarea energiei mecanice", EI + "fisa-interactiva/254", "yyeEgGqN2wI"]
      ],
      phet: [
        ["Parcul de skateboard: energia (noțiuni de bază)", PH + "en/simulations/energy-skate-park-basics", "Urmărește cum energia potențială se transformă în energie cinetică, cu frecare și fără frecare."],
        ["Laboratorul pendulului", PH + "en/simulations/pendulum-lab", "Deviază pendulul și urmărește barele energiilor cinetică și potențială."]
      ],
      fise: [["Energia mecanică. Conservarea energiei mecanice", EI + "fisa-interactiva/254"]],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals: energia mecanică", EI + "adevarat-fals/6450"],
        ["sens", "ordine-simpla", "Ordonează etapele rezolvării unei probleme", EI + "ordine-simpla/8186"],
        ["reflectie", "video-interactiv", "Video interactiv: privește și răspunde la întrebări", EI + "video-interactiv/9267"]
      ]
    },
    "c4": {
      video: [
        ["Sistematizare și generalizare: lucrul, puterea și energia mecanică", EI + "fisa-interactiva/255", "dmjhpE3a2Y8"],
        ["Lucrul mecanic. Rezolvarea problemelor", EI + "fisa-interactiva/247", "0Y1FDEIAjaI"],
        ["Energia cinetică. Rezolvarea problemelor", EI + "fisa-interactiva/250", "6pMAtqfYfQg"],
        ["Energia potențială. Rezolvarea problemelor", EI + "fisa-interactiva/253", "-wHe5W02Ni4"]
      ],
      phet: [],
      fise: [["Sistematizare și generalizare. Lucrul, puterea și energia mecanică", EI + "fisa-interactiva/255"]],
      jocuri: [
        ["sens", "completeaza-tabel", "Completează tabelele: lucrul, puterea și energia", EI + "completeaza-tabel/9531"]
      ]
    },
    "5-1": {
      video: [
        ["Mecanisme simple: pârghia", EI + "fisa-interactiva/257", "JjpZ9KH6__g"],
        ["Pârghia. Rezolvarea problemelor", EI + "fisa-interactiva/258", "G0pd39KM0aM"]
      ],
      phet: [
        ["Echilibrul pârghiei", PH + "en/simulations/balancing-act", "Așază corpuri pe o scândură sprijinită la mijloc și găsește pozițiile în care ea rămâne în echilibru."]
      ],
      fise: [["Echilibrul de rotație. Aplicații", EI + "fisa-interactiva/256"], ["Pârghia", EI + "fisa-interactiva/257"], ["Pârghia. Rezolvarea problemelor", EI + "fisa-interactiva/258"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere cu noțiunile studiate", EI + "text-lacunar/13076"],
        ["evocare", "adevarat-fals", "Adevărat sau fals: pârghia", EI + "adevarat-fals/6572"],
        ["sens", "text-liber", "Completează propozițiile despre pârghie", EI + "text-liber/8254"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8633"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8110"]
      ]
    },
    "5-2": {
      video: [
        ["Mecanisme simple: scripetele", EI + "fisa-interactiva/259", "2H1Zrp0pK-s"],
        ["Scripetele. Rezolvarea problemelor", EI + "fisa-interactiva/260", "phmJ-TyAYsI"]
      ],
      phet: [],
      fise: [["Scripetele", EI + "fisa-interactiva/259"], ["Scripetele. Rezolvarea problemelor", EI + "fisa-interactiva/260"]],
      jocuri: [
        ["evocare", "potrivire-text-imagine", "Numește părțile componente ale scripetelui", EI + "potrivire-text-imagine/9064"],
        ["sens", "video-interactiv", "Video interactiv: privește și răspunde la întrebări", EI + "video-interactiv/9404"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8634"],
        ["reflectie", "completeaza-tabel", "Completează corect tabelele", EI + "completeaza-tabel/9501"]
      ]
    },
    "5-3": {
      video: [
        ["Mecanisme simple: planul înclinat", EI + "fisa-interactiva/266", "BgVCIKGLzPE"],
        ["Planul înclinat. Rezolvarea problemelor", EI + "fisa-interactiva/266", "dF9KUmlLATE"]
      ],
      phet: [],
      fise: [["Planul înclinat", EI + "fisa-interactiva/266"]],
      jocuri: [
        ["evocare", "potrivire-text-imagine", "Indică elementele planului înclinat și forțele", EI + "potrivire-text-imagine/9067"],
        ["sens", "cursa-cai", "Cursa: alege răspunsul corect", EI + "cursa-cai/9853"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8135"]
      ]
    },
    "c5": {
      video: [
        ["Sistematizare și generalizare: mecanismele simple", EI + "fisa-interactiva/267", "tvjDuWTnTx0"],
        ["Pârghia. Rezolvarea problemelor", EI + "fisa-interactiva/258", "G0pd39KM0aM"],
        ["Scripetele. Rezolvarea problemelor", EI + "fisa-interactiva/260", "phmJ-TyAYsI"],
        ["Planul înclinat. Rezolvarea problemelor", EI + "fisa-interactiva/266", "dF9KUmlLATE"]
      ],
      phet: [],
      fise: [["Sistematizare și generalizare. Echilibrul de rotație", EI + "fisa-interactiva/267"]],
      jocuri: [
        ["sens", "completeaza-tabel", "Completează tabelele: mecanismele simple", EI + "completeaza-tabel/9537"]
      ]
    }
  };
})();
