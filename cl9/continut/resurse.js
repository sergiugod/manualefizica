/* Resurse externe pentru fiecare temă din capitolele I, II și III (clasa a IX-a).
   video  – lecții video de pe educatieonline.md (teoria): [titlu, pagina, id YouTube]
   phet   – simulări PhET (se deschid într-o filă nouă)
   fise   – fișa interactivă de pe educatieinteractiva.md
   jocuri – exercițiile-joc din fișă, cu etapa lecției pentru care sunt recomandate */
(function () {
  const EO = "https://educatieonline.md/details?", EI = "https://educatieinteractiva.md/";
  const PH = "https://phet.colorado.edu/", YT = "https://www.youtube.com/watch?v=";
  window.RESURSE = {
    "1-1": {
      video: [
        ["Reflexia luminii. Legile reflexiei", YT + "s9ScOePaosI", "s9ScOePaosI"],
        ["Oglinda plană. Studiul reflexiei luminii în oglinda plană", YT + "C0VDiFtePxk", "C0VDiFtePxk"]
      ],
      phet: [
        ["Refracția luminii (Bending Light)", PH + "en/simulations/bending-light", "În fila „Intro” alege două medii la fel și observă raza reflectată: unghiul de reflexie este egal cu cel de incidență."]
      ],
      fise: [
        ["Reflexia luminii. Legile reflexiei", EI + "fisa-interactiva/630"],
        ["Rezolvarea problemelor. Reflexia luminii. Legile reflexiei", EI + "fisa-interactiva/631"],
        ["Oglinda plană. Aplicații", EI + "fisa-interactiva/632"]
      ],
      jocuri: [
        ["evocare", "text-liber", "Completează cu răspunsul corect", EI + "text-liber/8282"],
        ["evocare", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3292"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9475"],
        ["sens", "ordine-simpla", "Ordonează pașii construirii imaginii în oglinda plană", EI + "ordine-simpla/8242"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8148"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: legile reflexiei", EI + "adevarat-fals/8552"]
      ]
    },
    "1-2": {
      video: [
        ["Refracția luminii. Indice absolut de refracție. Legile refracției", YT + "iz-KKFKZY3E", "iz-KKFKZY3E"],
        ["Reflexia totală. Rezolvarea problemelor", YT + "Wh1fpA8hAHM", "Wh1fpA8hAHM"]
      ],
      phet: [
        ["Refracția luminii (Bending Light)", PH + "en/simulations/bending-light", "Schimbă mediile și unghiul de incidență, măsoară unghiurile cu raportorul și găsește unghiul la care apare reflexia totală."]
      ],
      fise: [
        ["Refracția luminii. Indice absolut de refracție. Legile refracției", EI + "fisa-interactiva/635"],
        ["Rezolvarea problemelor. Refracția luminii", EI + "fisa-interactiva/636"],
        ["Rezolvarea problemelor. Reflexia totală", EI + "fisa-interactiva/638"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/11841"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9485"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8591"],
        ["reflectie", "millionar", "Vrei să fii milionar: refracția luminii", EI + "millionar/9960"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: refracția luminii", EI + "adevarat-fals/7898"]
      ]
    },
    "1-3": {
      video: [
        ["Lentile subțiri. Construirea imaginilor", YT + "kDHPO0yFA54", "kDHPO0yFA54"]
      ],
      phet: [
        ["Optica geometrică: noțiuni de bază", PH + "en/simulations/geometric-optics-basics", "Mută obiectul față de lentilă și urmărește razele principale și imaginea."]
      ],
      fise: [
        ["Lentile subțiri. Construirea imaginilor în lentila convergentă", EI + "fisa-interactiva/640"],
        ["Lentile subțiri. Construirea imaginilor în lentila divergentă", EI + "fisa-interactiva/641"]
      ],
      jocuri: [
        ["evocare", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12245"],
        ["sens", "ordine-simpla", "Ordonează pașii construirii imaginii în lentila convergentă", EI + "ordine-simpla/8263"],
        ["sens", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3323"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10869"]
      ]
    },
    "1-4": {
      video: [
        ["Formula lentilei subțiri", YT + "7FAmEoRHVCM", "7FAmEoRHVCM"]
      ],
      phet: [
        ["Optica geometrică", PH + "en/simulations/geometric-optics", "Schimbă distanța focală și poziția obiectului și verifică formula lentilei cu riglele din simulare."]
      ],
      fise: [
        ["Formula lentilei subțiri", EI + "fisa-interactiva/642"],
        ["Rezolvarea problemelor. Formula lentilei subțiri", EI + "fisa-interactiva/643"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/11945"],
        ["sens", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10015"],
        ["sens", "adevarat-fals", "Adevărat sau fals: formula lentilei", EI + "adevarat-fals/8604"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8174"]
      ]
    },
    "1-5": {
      video: [
        ["Oglinda sferică. Obținerea imaginilor în oglinzile sferice", YT + "ylvVFPYZTnc", "ylvVFPYZTnc"]
      ],
      phet: [
        ["Optica geometrică", PH + "en/simulations/geometric-optics", "În fila „Oglindă” compară imaginile date de oglinda concavă și de cea convexă."]
      ],
      fise: [
        ["Oglinzi sferice. Construirea imaginilor. Aplicații", EI + "fisa-interactiva/633"],
        ["Construirea imaginilor în oglinzi", EI + "fisa-interactiva/634"]
      ],
      jocuri: [
        ["evocare", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3296"],
        ["sens", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/11832"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: oglinzile sferice", EI + "adevarat-fals/6835"]
      ]
    },
    "1-6": {
      video: [
        ["Instrumente optice", YT + "6VxmWoQd8LY", "6VxmWoQd8LY"]
      ],
      phet: [],
      fise: [
        ["Instrumente optice: lupa, aparatul fotografic, aparatul de proiecție, microscopul", EI + "fisa-interactiva/645"]
      ],
      jocuri: [
        ["evocare", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8178"],
        ["sens", "potriveste-perechi", "Potrivește instrumentul cu descrierea lui", EI + "potriveste-perechi/12316"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: instrumentele optice", EI + "adevarat-fals/7903"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10034"]
      ]
    },
    "1-7": {
      video: [
        ["Ochiul – sistem optic natural", YT + "zFT_zii8bUg", "zFT_zii8bUg"],
        ["Defectele vederii. Rezolvarea problemelor", YT + "26RQBI5-yeA", "26RQBI5-yeA"]
      ],
      phet: [],
      fise: [
        ["Ochiul – sistem optic natural. Defectele vederii. Ochelarii", EI + "fisa-interactiva/646"]
      ],
      jocuri: [
        ["evocare", "text-liber", "Răspunde la întrebări", EI + "text-liber/8318"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9531"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: ochiul și defectele vederii", EI + "adevarat-fals/8610"],
        ["reflectie", "millionar", "Vrei să fii milionar: ochiul", EI + "millionar/10143"]
      ]
    },
    "1-8": {
      video: [
        ["Prisma optică. Dispersia luminii", YT + "Ef4vaTzBUKU", "Ef4vaTzBUKU"]
      ],
      phet: [
        ["Refracția luminii (Bending Light)", PH + "en/simulations/bending-light", "În fila „Prisme” trece lumina albă printr-o prismă și observă spectrul."]
      ],
      fise: [
        ["Prisma optică, dispersia luminii. Aplicații", EI + "fisa-interactiva/644"]
      ],
      jocuri: [
        ["evocare", "potrivire-text-imagine", "Numește elementele de pe imagine", EI + "potrivire-text-imagine/9125"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9522"],
        ["sens", "adevarat-fals", "Adevărat sau fals: dispersia luminii", EI + "adevarat-fals/8607"],
        ["reflectie", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3338"]
      ]
    },
    "c1": {
      video: [],
      phet: [],
      fise: [
        ["Generalizare și sistematizare: reflexia și refracția luminii", EI + "fisa-interactiva/639"],
        ["Generalizare și sistematizare. Lentilele", EI + "fisa-interactiva/647"]
      ],
      jocuri: [
        ["sens", "completeaza-tabel", "Completează tabelele: reflexia și refracția", EI + "completeaza-tabel/9594"],
        ["reflectie", "completeaza-tabel", "Completează tabelul: lentilele", EI + "completeaza-tabel/9664"]
      ]
    },
    "2-1": {
      video: [
        ["Legea atracției universale", EO + "ee343368759a4944ac947d1d4b963df6", "KN7UBVPJF34"],
        ["Legea atracției universale. Rezolvarea problemelor", EO + "339e0c8794544516868ccd926a536a96", "_kyTNzjg5u4"]
      ],
      phet: [
        ["Laboratorul forței gravitaționale", PH + "en/simulations/gravity-force-lab-basics", "Schimbă masele și distanța și compară forțele de atracție."]
      ],
      fise: [
        ["Legea atracției universale", EI + "fisa-interactiva/648"],
        ["Rezolvarea problemelor. Legea atracției universale", EI + "fisa-interactiva/651"]
      ],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals: legea atracției universale", EI + "adevarat-fals/7106"],
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/13036"],
        ["sens", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3448"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10488"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/11705"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8596"]
      ]
    },
    "2-2": {
      video: [
        ["Sistemul solar", EO + "74c419f3fa914c51a83b9e656fbc5b70", "fxNaKN8ff-A"]
      ],
      phet: [
        ["Sistemul meu solar", PH + "en/simulations/my-solar-system", "Construiește un sistem de corpuri cerești și urmărește orbitele lor."]
      ],
      fise: [
        ["Originea și componența Sistemului Solar", EI + "fisa-interactiva/653"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile cu cuvintele propuse", EI + "text-lacunar/12217"],
        ["sens", "video-interactiv", "Video interactiv: răspunde la întrebări", EI + "video-interactiv/9681"],
        ["reflectie", "completeaza-tabel", "Completează tabelele despre planete", EI + "completeaza-tabel/9776"]
      ]
    },
    "2-3": {
      video: [
        ["Câmpul gravitațional, liniile de forță ale câmpului gravitațional. Intensitatea câmpului gravitațional", EO + "d44215b0812c4725ba92cc0ee3ca8f37", "MztKmv8Fb1Q"],
        ["Intensitatea câmpului gravitațional. Rezolvarea problemelor", EO + "6b58681473ee4655b72a6271d1d5a721", "4HQPKT0aQT4"],
        ["Legea atracției universale. Intensitatea câmpului gravitațional. Rezolvarea problemelor", EO + "b5bc680a30554e359b1ed29f46f9a056", "PzkDpu-Hwyo"]
      ],
      phet: [
        ["Laboratorul pendulului", PH + "en/simulations/pendulum-lab", "Măsoară perioada pendulului pentru diferite lungimi și pe diferite planete."]
      ],
      fise: [
        ["Câmpul gravitațional, liniile de forță ale câmpului gravitațional, intensitatea câmpului gravitațional (calitativ)", EI + "fisa-interactiva/652"]
      ],
      jocuri: [
        ["evocare", "cursa-cai", "Cursa: alege răspunsul corect", EI + "cursa-cai/10218"],
        ["sens", "potrivire-text-imagine", "Numește punctele marcate pe imagine", EI + "potrivire-text-imagine/9235"],
        ["sens", "adevarat-fals", "Adevărat sau fals: câmpul gravitațional", EI + "adevarat-fals/8616"],
        ["reflectie", "text-liber", "Completează corect spațiile", EI + "text-liber/8389"]
      ]
    },
    "2-4": {
      video: [
        ["Legea lui Coulomb", EO + "20e8aa13a9a0456dbf7d76747029689e", "guFFPnfSluM"],
        ["Legea lui Coulomb. Rezolvarea problemelor (I)", EO + "ffef6f9cd4b3461db1c2fd8f7ddfd49f", "UOX2lzNo0FI"],
        ["Legea lui Coulomb. Rezolvarea problemelor (II)", EO + "c83e771559f948d9913c4c05d0171262", "kSHO6DjWbx8"]
      ],
      phet: [
        ["Legea lui Coulomb", PH + "en/simulations/coulombs-law", "Schimbă sarcinile și distanța și urmărește forța de interacțiune."]
      ],
      fise: [
        ["Legea lui Coulomb", EI + "fisa-interactiva/654"],
        ["Rezolvarea problemelor. Legea lui Coulomb", EI + "fisa-interactiva/655"]
      ],
      jocuri: [
        ["evocare", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12614"],
        ["sens", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/11921"],
        ["reflectie", "millionar", "Joc „Milionarul”: legea lui Coulomb", EI + "millionar/10372"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8598"]
      ]
    },
    "2-5": {
      video: [
        ["Câmpul electric, liniile de forță ale câmpului electric, intensitatea câmpului electric", EO + "f01ac2a009d44ab08ecfef087363ac77", "XmCcmkRbrWo"],
        ["Câmpul electric. Rezolvarea problemelor (I)", EO + "5bf0b988cb2745dbbb44f3995b33094c", "6T9iIvTyhgw"],
        ["Câmpul electric. Rezolvarea problemelor (II)", EO + "f6a533637f884376b2611795c155d1ef", "8Y0pGL90-cc"]
      ],
      phet: [
        ["Sarcini și câmpuri", PH + "en/simulations/charges-and-fields", "Așază sarcini și cercetează vectorul intensității câmpului electric."]
      ],
      fise: [
        ["Câmpul electric, liniile de forță ale câmpului electric, intensitatea câmpului electric (calitativ)", EI + "fisa-interactiva/656"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: câmpul electric", EI + "text-lacunar/12261"],
        ["sens", "memoreaza-perechi", "Memorează perechile", EI + "memoreaza-perechi/8254"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: câmpul electric", EI + "adevarat-fals/7468"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10283"]
      ]
    },
    "2-6": {
      video: [
        ["Câmpul magnetic. Interacțiunea dintre conductoarele paralele parcurse de curent electric", EO + "2cdbd1194d62476cb11566d41cece87f", "TT76Utocnzg"],
        ["Interacțiunea dintre conductoarele paralele parcurse de curent electric. Rezolvarea problemelor (I)", EO + "36106e5bcfb446bfb55109609fef7cab", "0co4HLrVECE"],
        ["Interacțiunea dintre conductoarele paralele parcurse de curent electric. Rezolvarea problemelor (II)", EO + "9bc5a9e6a9e34e44889573c1455b6918", "5zstAioKvFg"]
      ],
      phet: [
        ["Magneți și electromagneți", PH + "en/simulations/magnets-and-electromagnets", "Cercetează cu busola câmpul magnetului și al bobinei cu curent."]
      ],
      fise: [
        ["Interacțiunea dintre conductoarele paralele parcurse de curent electric", EI + "fisa-interactiva/658"],
        ["Rezolvarea problemelor. Interacțiunea dintre conductoarele paralele parcurse de curent electric", EI + "fisa-interactiva/659"]
      ],
      jocuri: [
        ["evocare", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12711"],
        ["sens", "aranjeaza-cuvinte", "Ordonează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3498"],
        ["reflectie", "memoreaza-perechi", "Memorează perechile", EI + "memoreaza-perechi/8262"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării: conductoare paralele", EI + "ordine-simpla/8599"]
      ]
    },
    "2-7": {
      video: [],
      phet: [],
      fise: [],
      jocuri: []
    },
    "2-8": {
      video: [
        ["Câmpul magnetic al Pământului. Aurore polare", EO + "99b1d2df9d1940818cae60a0f15ef887", "ObwBq87CQxE"]
      ],
      phet: [],
      fise: [
        ["Câmpul magnetic al Pământului. Aurore polare", EI + "fisa-interactiva/657"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile corect", EI + "text-lacunar/12310"],
        ["sens", "video-interactiv", "Video interactiv: aurorele polare", EI + "video-interactiv/9748"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12708"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: câmpul magnetic al Pământului", EI + "adevarat-fals/7527"]
      ]
    },
    "2-9": {
      video: [
        ["Câmpul electromagnetic. Undele electromagnetice. Viteza de propagare a undelor electromagnetice", EO + "1d08a86c51d844f999c1e5ccb68e8258", "GrOuks7-Qos"]
      ],
      phet: [
        ["Laboratorul electromagnetic al lui Faraday", PH + "en/simulations/faradays-electromagnetic-lab", "Mișcă magnetul lângă bobină și urmărește curentul indus."]
      ],
      fise: [
        ["Câmpul electromagnetic. Undele electromagnetice", EI + "fisa-interactiva/661"]
      ],
      jocuri: [
        ["evocare", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/12024"],
        ["sens", "ordine-simpla", "Ordonează principiile lui Maxwell", EI + "ordine-simpla/8396"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: câmpul electromagnetic", EI + "adevarat-fals/7570"],
        ["reflectie", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12966"]
      ]
    },
    "c2": {
      video: [
        ["Interacțiuni prin câmpuri. Rezolvarea problemelor (I)", EO + "cbd1d45bcb9a4316b1220ecd8ccc016b", "f4LUnrnOp8s"],
        ["Interacțiuni prin câmpuri. Rezolvarea problemelor (II)", EO + "ca609e7e1efa4feca5af893840989471", "kI1-TC32-oM"]
      ],
      phet: [],
      fise: [
        ["Generalizare și sistematizare. Interacțiuni prin câmpuri", EI + "fisa-interactiva/660"],
        ["Generalizare și sistematizare. Interacțiuni prin câmpuri", EI + "fisa-interactiva/666"]
      ],
      jocuri: [
        ["sens", "completeaza-tabel", "Completează tabelele: interacțiuni prin câmpuri", EI + "completeaza-tabel/9831"],
        ["sens", "millionar", "Joc „Milionarul”: tot capitolul", EI + "millionar/10540"]
      ]
    },
    "3-1": {
      video: [
        ["Câmpul electromagnetic. Undele electromagnetice. Viteza de propagare a undelor", YT + "GrOuks7-Qos", "GrOuks7-Qos"]
      ],
      phet: [],
      fise: [
        ["Câmpul electromagnetic. Undele electromagnetice", EI + "fisa-interactiva/661"]
      ],
      jocuri: [
        ["evocare", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/12748"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: undele electromagnetice", EI + "adevarat-fals/7570"]
      ]
    },
    "3-2": {
      video: [
        ["Viteza de propagare a undelor electromagnetice. Rezolvarea problemelor", YT + "H-P8KVmNdpw", "H-P8KVmNdpw"]
      ],
      phet: [],
      fise: [
        ["Viteza de propagare a undelor electromagnetice", EI + "fisa-interactiva/662"],
        ["Rezolvarea problemelor. Viteza de propagare a undelor electromagnetice", EI + "fisa-interactiva/663"]
      ],
      jocuri: [
        ["sens", "adevarat-fals", "Adevărat sau fals: viteza undelor", EI + "adevarat-fals/7583"],
        ["reflectie", "alegere-multipla", "Răspunde corect la întrebări", EI + "alegere-multipla/12046"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8602"]
      ]
    },
    "3-3": {
      video: [
        ["Clasificarea undelor electromagnetice. Aplicații", YT + "xCrEDA8bmy8", "xCrEDA8bmy8"]
      ],
      phet: [
        ["Moleculele și lumina", PH + "en/simulations/molecules-and-light", "Trimite microunde, radiație infraroșie, lumină vizibilă și ultraviolete asupra moleculelor și compară efectul lor."]
      ],
      fise: [
        ["Clasificarea undelor electromagnetice", EI + "fisa-interactiva/664"]
      ],
      jocuri: [
        ["evocare", "ordine-simpla", "Ordonează undele după lungimea de undă", EI + "ordine-simpla/8411"],
        ["sens", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12405"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: scara undelor", EI + "adevarat-fals/7890"],
        ["reflectie", "potriveste-perechi", "Găsește perechile potrivite", EI + "potriveste-perechi/12789"]
      ]
    },
    "3-4": {
      video: [],
      phet: [],
      fise: [
        ["Unde radio. Unde luminoase. Aplicații", EI + "fisa-interactiva/665"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează cu cuvintele propuse", EI + "text-lacunar/12422"],
        ["sens", "adevarat-fals", "Adevărat sau fals: undele radio", EI + "adevarat-fals/7642"],
        ["reflectie", "potriveste-perechi", "Alege perechile potrivite", EI + "potriveste-perechi/12797"]
      ]
    },
    "3-5": {
      video: [
        ["Modelul planetar al atomului. Nucleul atomic. Constituenții nucleului atomic", YT + "EO2EIEO1KaY", "EO2EIEO1KaY"]
      ],
      phet: [
        ["Împrăștierea Rutherford", PH + "en/simulations/rutherford-scattering", "Trimite particule α spre atomul lui Thomson și spre atomul cu nucleu și compară traiectoriile."]
      ],
      fise: [
        ["Nucleul atomic. Constituenții nucleului atomic. Forțe nucleare", EI + "fisa-interactiva/667"]
      ],
      jocuri: [
        ["evocare", "potrivire-text-imagine", "Numește particulele din atom", EI + "potrivire-text-imagine/9317"]
      ]
    },
    "3-6": {
      video: [
        ["Modelul planetar al atomului. Nucleul atomic. Constituenții nucleului atomic", YT + "EO2EIEO1KaY", "EO2EIEO1KaY"]
      ],
      phet: [
        ["Construiește un atom", PH + "en/simulations/build-an-atom", "Adaugă protoni, neutroni și electroni și află elementul, sarcina și numărul de masă."],
        ["Izotopii și masa atomică", PH + "en/simulations/isotopes-and-atomic-mass", "Construiește izotopii aceluiași element și compară-le masele."]
      ],
      fise: [
        ["Nucleul atomic. Constituenții nucleului atomic. Forțe nucleare", EI + "fisa-interactiva/667"],
        ["Rezolvarea problemelor. Nucleul atomic", EI + "fisa-interactiva/668"]
      ],
      jocuri: [
        ["sens", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12439"],
        ["sens", "adevarat-fals", "Adevărat sau fals: nucleul atomic", EI + "adevarat-fals/8675"],
        ["reflectie", "millionar", "Joc „Milionarul”: nucleul atomic", EI + "millionar/10554"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării problemei", EI + "ordine-simpla/8605"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect", EI + "cursa-cai/10897"]
      ]
    },
    "3-7": {
      video: [
        ["Radioactivitatea. Radiații nucleare", YT + "UaaZ-PeGst8", "UaaZ-PeGst8"]
      ],
      phet: [
        ["Construiește un nucleu", PH + "en/simulations/build-a-nucleus", "Construiește nuclee și urmărește dezintegrările α și β."]
      ],
      fise: [
        ["Radioactivitatea. Radiații nucleare", EI + "fisa-interactiva/669"]
      ],
      jocuri: [
        ["evocare", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12874"],
        ["evocare", "adevarat-fals", "Adevărat sau fals: radioactivitatea", EI + "adevarat-fals/7716"],
        ["sens", "text-lacunar", "Completează propozițiile", EI + "text-lacunar/12441"],
        ["reflectie", "completeaza-tabel", "Completează tabelele", EI + "completeaza-tabel/9871"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: radiațiile nucleare", EI + "adevarat-fals/8699"]
      ]
    },
    "3-8": {
      video: [
        ["Fisiunea nucleelor de uraniu. Energetica atomică (nucleară)", YT + "ZR7Xxl5wozE", "ZR7Xxl5wozE"]
      ],
      phet: [],
      fise: [
        ["Fisiunea nucleelor de uraniu. Conservarea numărului de sarcină și de masă", EI + "fisa-interactiva/671"],
        ["Energetica atomică (nucleară)", EI + "fisa-interactiva/672"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: fisiunea", EI + "text-lacunar/12536"],
        ["sens", "potrivire-text-imagine", "Numește procesele fisiunii pe imagine", EI + "potrivire-text-imagine/9341"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: fisiunea", EI + "adevarat-fals/7824"],
        ["evocare", "text-lacunar", "Completează spațiile libere: energetica nucleară", EI + "text-lacunar/12509"],
        ["sens", "potrivire-text-imagine", "Numește părțile reactorului nuclear", EI + "potrivire-text-imagine/9354"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect", EI + "cursa-cai/10463"]
      ]
    },
    "3-9": {
      video: [
        ["Reacții termonucleare. Energetica termonucleară", YT + "AnX1gf7MUxY", "AnX1gf7MUxY"]
      ],
      phet: [],
      fise: [
        ["Reacții termonucleare. Energetica termonucleară", EI + "fisa-interactiva/673"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12538"],
        ["sens", "potrivire-text-imagine", "Indică particulele reacției de fuziune", EI + "potrivire-text-imagine/9356"],
        ["reflectie", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/12949"]
      ]
    },
    "3-10": {
      video: [
        ["Acțiunea radiațiilor nucleare asupra organismelor vii", YT + "2hYdj-4-keU", "2hYdj-4-keU"]
      ],
      phet: [],
      fise: [
        ["Acțiunea radiațiilor nucleare asupra organismelor vii. Regulile de protecție", EI + "fisa-interactiva/670"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12500"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/12883"],
        ["sens", "ordine-simpla", "Ordonează regulile de protecție", EI + "ordine-simpla/8433"],
        ["reflectie", "alegere-multipla", "Răspunde corect la întrebări", EI + "alegere-multipla/12218"]
      ]
    },
    "c3": {
      video: [],
      phet: [],
      fise: [
        ["Generalizare și sistematizare. Elemente de fizică a nucleului", EI + "fisa-interactiva/674"]
      ],
      jocuri: [
        ["sens", "completeaza-tabel", "Completează tabelele: fizica nucleului", EI + "completeaza-tabel/9920"]
      ]
    }
  };
})();
