/* Resurse externe pentru temele capitolului IV „Electrostatica” (clasa a XI-a).
   video  – lecții video de pe educatieonline.md: [titlu, pagina, id YouTube]
   phet   – simulări PhET (se deschid într-o filă nouă)
   fise   – fișa interactivă de pe educatieinteractiva.md
   jocuri – exercițiile-joc din fișă, cu etapa lecției pentru care sunt recomandate */
(function () {
  const EI = "https://educatieinteractiva.md/";
  const PH = "https://phet.colorado.edu/", YT = "https://www.youtube.com/watch?v=";
  window.RESURSE = {
    "4-1": {
      video: [
        ["Legea lui Coulomb", YT + "guFFPnfSluM", "guFFPnfSluM"],
        ["Legea lui Coulomb. Rezolvarea problemelor", YT + "UOX2lzNo0FI", "UOX2lzNo0FI"]
      ],
      phet: [
        ["Legea lui Coulomb (Coulomb's Law)", PH + "en/simulations/coulombs-law", "Modifică sarcinile și distanța dintre ele: când distanța se dublează, forța scade de patru ori."],
        ["Baloane și electricitate statică", PH + "en/simulations/balloons-and-static-electricity", "Freacă balonul de pulover și observă cum trec electronii: sarcina totală a sistemului rămâne aceeași."]
      ],
      fise: [
        ["Sarcinile electrice. Legea lui Coulomb. Permitivitatea mediului", EI + "page/286"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează cu cuvintele propuse", EI + "text-lacunar/9585"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/9676"],
        ["reflectie", "potrivire-text-imagine", "Potrivește textul cu imaginea", EI + "potrivire-text-imagine/8385"]
      ]
    },
    "4-2": {
      video: [
        ["Câmpul electric, liniile de câmp, intensitatea câmpului electric", YT + "XmCcmkRbrWo", "XmCcmkRbrWo"],
        ["Câmpul electric. Rezolvarea problemelor", YT + "6T9iIvTyhgw", "6T9iIvTyhgw"]
      ],
      phet: [
        ["Sarcini și câmpuri (Charges and Fields)", PH + "en/simulations/charges-and-fields", "Pune două sarcini și senzori de câmp între ele: vectorul intensității este suma vectorilor creați de fiecare sarcină."]
      ],
      fise: [
        ["Câmpul electric. Intensitatea câmpului electric într-un mediu", EI + "page/287"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează cu cuvintele propuse", EI + "text-lacunar/9656"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/9723"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9778"]
      ]
    },
    "4-3": {
      video: [
        ["Câmpul electric. Rezolvarea problemelor (II)", YT + "8Y0pGL90-cc", "8Y0pGL90-cc"]
      ],
      phet: [
        ["Sarcini și câmpuri: potențialul", PH + "en/simulations/charges-and-fields", "Bifează „Voltage” și mută voltmetrul în jurul unei sarcini: potențialul scade odată cu distanța."]
      ],
      fise: [
        ["Lucrul câmpului electric. Energia potențială în câmpul omogen", EI + "page/288"],
        ["Potențialul electric. Diferența de potențial. Tensiunea electrică", EI + "page/289"]
      ],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals", EI + "adevarat-fals/4248"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită: lucrul câmpului", EI + "potriveste-perechi/9738"],
        ["sens", "text-lacunar", "Completează cu cuvintele propuse: potențialul", EI + "text-lacunar/9685"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită: potențial și tensiune", EI + "potriveste-perechi/9739"],
        ["reflectie", "cursa-cai", "Cursa cailor: alege varianta corectă", EI + "cursa-cai/8711"]
      ]
    },
    "4-4": {
      video: [],
      phet: [],
      fise: [
        ["Conductori și dielectrici în câmp electrostatic", EI + "page/290"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează cu cuvintele propuse", EI + "text-lacunar/9691"],
        ["sens", "adevarat-fals", "Adevărat sau fals", EI + "adevarat-fals/4258"]
      ]
    },
    "4-5": {
      video: [],
      phet: [],
      fise: [
        ["Conductori și dielectrici în câmp electrostatic", EI + "page/290"]
      ],
      jocuri: [
        ["reflectie", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/9745"]
      ]
    },
    "4-6": {
      video: [],
      phet: [
        ["Laboratorul condensatorului (Capacitor Lab: Basics)", PH + "en/simulations/capacitor-lab-basics", "Schimbă aria plăcilor și distanța dintre ele și urmărește capacitatea: C crește cu aria și scade cu distanța."]
      ],
      fise: [
        ["Capacitatea electrică. Condensatorul plan", EI + "page/291"]
      ],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals", EI + "adevarat-fals/4269"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/9750"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9827"]
      ]
    },
    "4-7": {
      video: [],
      phet: [
        ["Laboratorul condensatorului: energia", PH + "en/simulations/capacitor-lab-basics", "Încarcă condensatorul, deconectează bateria și mărește distanța dintre plăci: tensiunea și energia înmagazinată cresc."]
      ],
      fise: [
        ["Gruparea condensatoarelor. Energia câmpului electric", EI + "page/292"]
      ],
      jocuri: [
        ["evocare", "completeaza-tabel", "Completează tabelul: gruparea condensatoarelor", EI + "completeaza-tabel/8453"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/9786"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9852"]
      ]
    },
    "4-8": {
      video: [],
      phet: [
        ["Sarcini și câmpuri: linii echipotențiale", PH + "en/simulations/charges-and-fields", "Cu voltmetrul trasează linii echipotențiale în jurul a două sarcini: ele sunt mereu perpendiculare pe liniile de câmp."]
      ],
      fise: [],
      jocuri: []
    },
    "4-9": {
      video: [],
      phet: [],
      fise: [
        ["Capacitatea electrică. Condensatorul plan", EI + "page/291"]
      ],
      jocuri: []
    },
    "4-10": {
      video: [],
      phet: [],
      fise: [],
      jocuri: []
    },
    "c4": {
      video: [],
      phet: [],
      fise: [
        ["Electrostatica. Sistematizare și recapitulare", EI + "page/116"]
      ],
      jocuri: [
        ["evocare", "completeaza-tabel", "Completează tabelul: unitățile de măsură", EI + "completeaza-tabel/8300"],
        ["sens", "audio-perechi", "Ascultă și alege perechea potrivită", EI + "audio-perechi/8611"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/9421"]
      ]
    }
  };
})();
