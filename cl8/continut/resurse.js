/* Resurse externe pentru fiecare temă din capitolele I – IV.
   video  – lecții video de pe educatieonline.md (teoria): [titlu, pagina, id YouTube]
   phet   – simulări PhET (se deschid într-o filă nouă)
   fisa   – fișa interactivă de pe educatieinteractiva.md
   jocuri – exercițiile-joc din fișă, cu etapa lecției pentru care sunt recomandate */
(function () {
  const EO = "https://educatieonline.md/details?", EI = "https://educatieinteractiva.md/";
  const PH = "https://phet.colorado.edu/";
  window.RESURSE = {
    "1-1": {
      video: [
        ["Mișcarea oscilatorie. Mărimi caracteristice", EO + "d1740fa510474573bed88e8381207c64", "CvqI_48EGto"],
        ["Mișcarea oscilatorie. Rezolvarea problemelor", EO + "20c8c16374af479fad8bb45e7d92dac4", "_s4rS4Dff_k"],
        ["Pendulul gravitațional", EO + "0956db1a71724be9ba061df690b43a37", "7REbLt_k3D4"],
        ["Pendulul gravitațional. Rezolvarea problemelor", EO + "1ee9f4f875a64520a812962866936428", "d-OlA7Kber4"],
        ["Lucrarea de laborator nr. 1: perioada și frecvența pendulului", EO + "ce69c12cbe5c45cdae8570da2f7d3b74", "As4Bklvy26U"]
      ],
      phet: [
        ["Laboratorul pendulului", PH + "ro/simulations/pendulum-lab", "Schimbă lungimea, masa și unghiul; măsoară perioada cu cronometrul."],
        ["Mase și resorturi", PH + "en/simulations/masses-and-springs", "Pendulul elastic: compară perioada pentru mase și resorturi diferite."]
      ],
      fise: [
        ["Mișcarea oscilatorie. Mărimi caracteristice", EI + "fisa-interactiva/537"],
        ["Rezolvarea problemelor. Mișcarea oscilatorie", EI + "fisa-interactiva/538"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12621"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită", EI + "potriveste-perechi/13024"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8578"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/12340"]
      ]
    },
    "1-2": {
      video: [
        ["Oscilații libere și oscilații forțate", EO + "21b0cfa23e384b6895b161c377e2567b", "FzqZl2Fu5So"],
        ["Energia mecanică totală a unui sistem oscilant", EO + "942925f52a5e45cc88a2b677ab757831", "9WnZ6EhM3Go"],
        ["Energia sistemului oscilant. Rezolvarea problemelor", EO + "ca4493395d4a41d1a8e23e59b57bc303", "b1W3bFBIZg0"]
      ],
      phet: [
        ["Laboratorul pendulului (fila Energie)", PH + "ro/simulations/pendulum-lab", "Urmărește cum Ep trece în Ec și cum frecarea micșorează energia totală."],
        ["Parcul de skate: energie (de bază)", PH + "en/simulations/energy-skate-park-basics", "Aceeași transformare Ep ↔ Ec, pe o rampă în formă de U."]
      ],
      fise: [
        ["Oscilații libere și forțate. Pendulul gravitațional", EI + "fisa-interactiva/540"],
        ["Energia mecanică totală a unui sistem oscilant", EI + "fisa-interactiva/542"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: oscilații libere și forțate", EI + "text-lacunar/12645"],
        ["evocare", "text-lacunar", "Completează spațiile libere: energia sistemului oscilant", EI + "text-lacunar/12695"],
        ["sens", "text-liber", "Completează propozițiile: oscilații și pendul", EI + "text-liber/8451"],
        ["sens", "potrivire-text-imagine", "Descrie transformările de energie din imagine", EI + "potrivire-text-imagine/9399"],
        ["reflectie", "millionar", "Joc „Milionarul”: alege răspunsul corect", EI + "millionar/10750"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: oscilații și pendul", EI + "adevarat-fals/8504"],
        ["reflectie", "text-liber", "Completează propozițiile: energia", EI + "text-liber/8462"]
      ]
    },
    "1-3": {
      video: [
        ["Unde mecanice. Lungimea de undă", EO + "b283ae67245443edb37afdb165e0b3fd", "k0e0axr-j_Q"],
        ["Unde mecanice. Rezolvarea problemelor", EO + "0c1ca63c95d84bf2a92afb8b36b26d67", "SfrpIu9zhg8"]
      ],
      phet: [
        ["Unde în coarde", PH + "ro/simulations/wave-on-a-string", "Schimbă amplitudinea și frecvența; măsoară lungimea de undă cu rigla."]
      ],
      fise: [["Unde mecanice. Lungimea de undă", EI + "fisa-interactiva/551"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12701"],
        ["sens", "text-liber", "Completează propozițiile cu noțiunile noi", EI + "text-liber/8468"],
        ["reflectie", "millionar", "Joc „Milionarul”: răspunde la întrebări", EI + "millionar/10823"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals", EI + "adevarat-fals/8506"]
      ]
    },
    "1-4": {
      video: [
        ["Sunetul. Viteza și tăria sunetului. Aplicații", EO + "5386ca68f69349e6b81e534e939c579e", "Qw8KKK3xdIY"],
        ["Sunetul. Rezolvarea problemelor", EO + "b0aaa97e77a24577a80b5b56922c420b", "yKZdh8OWV0Y"]
      ],
      phet: [
        ["Unde sonore", PH + "en/simulations/sound-waves", "Vezi cum vibrează aerul în fața difuzorului și cum se schimbă sunetul cu frecvența."]
      ],
      fise: [["Sunetul. Viteza și tăria sunetului. Aplicații", EI + "fisa-interactiva/552"]],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals", EI + "adevarat-fals/8138"],
        ["sens", "text-liber", "Completează propozițiile cu noțiunile noi", EI + "text-liber/8470"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10569"]
      ]
    },
    "2-1": {
      video: [
        ["Mișcarea moleculelor. Echilibrul termic. Temperatura", EI + "fisa-interactiva/554", "sYpJau62TDw"],
        ["Energia internă. Cantitatea de căldură", EI + "fisa-interactiva/555", "6gt54sVvUcM"]
      ],
      phet: [
        ["Difuziunea", PH + "en/simulations/diffusion", "Ridică peretele despărțitor și urmărește cum se amestecă două gaze la temperaturi diferite."],
        ["Stările de agregare: noțiuni de bază", PH + "en/simulations/states-of-matter-basics", "Încălzește și răcește substanța și urmărește mișcarea moleculelor."]
      ],
      fise: [
        ["Structura substanței. Mișcarea moleculelor. Echilibrul termic. Temperatura", EI + "fisa-interactiva/554"],
        ["Energia internă. Cantitatea de căldură", EI + "fisa-interactiva/555"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12734"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9933"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/13150"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: temperatura și mișcarea moleculelor", EI + "adevarat-fals/8508"],
        ["reflectie", "millionar", "Joc „Milionarul”: energia internă", EI + "millionar/10858"]
      ]
    },
    "2-2": {
      video: [
        ["Căldura specifică. Capacitatea termică", EI + "fisa-interactiva/557", "YPYLCb2SdWQ"],
        ["Căldura specifică. Capacitatea termică. Rezolvarea problemelor", EI + "fisa-interactiva/558", "vJDvuFMAaQs"]
      ],
      phet: [
        ["Forme și transformări ale energiei", PH + "en/simulations/energy-forms-and-changes", "Încălzește apa, uleiul, fierul și cărămida și compară cât de repede se încălzesc."]
      ],
      fise: [
        ["Căldura specifică. Capacitatea termică", EI + "fisa-interactiva/557"],
        ["Rezolvarea problemelor. Căldura specifică. Capacitatea termică", EI + "fisa-interactiva/558"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12759"],
        ["sens", "video-interactiv", "Privește experimentul și răspunde la întrebări", EI + "video-interactiv/9921"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8640"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8364"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: căldura specifică", EI + "adevarat-fals/8510"]
      ]
    },
    "2-3": {
      video: [
        ["Topirea și solidificarea. Căldura latentă specifică de topire", EI + "fisa-interactiva/559", "tlP4tW9HCao"],
        ["Vaporizarea și condensarea. Căldura latentă specifică de vaporizare", EI + "fisa-interactiva/560", "cQabpUyvAYI"],
        ["Topirea și solidificarea. Rezolvarea problemelor", EI + "fisa-interactiva/561", "gebPwdr83Mo"]
      ],
      phet: [
        ["Stările de agregare: noțiuni de bază", PH + "en/simulations/states-of-matter-basics", "Urmărește moleculele la topire, la fierbere și la condensare."],
        ["Stările de agregare", PH + "en/simulations/states-of-matter", "Diagrama de fază și schimbările de stare pentru mai multe substanțe."]
      ],
      fise: [
        ["Topirea și solidificarea. Căldura latentă specifică de topire", EI + "fisa-interactiva/559"],
        ["Vaporizarea și condensarea. Căldura latentă specifică de vaporizare", EI + "fisa-interactiva/560"],
        ["Rezolvarea problemelor. Topirea și solidificarea", EI + "fisa-interactiva/561"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12767"],
        ["sens", "alegere-multipla", "Alege răspunsul corect", EI + "alegere-multipla/12504"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9929"],
        ["sens", "aranjeaza-cuvinte", "Aranjează cuvintele în propoziții adevărate", EI + "aranjeaza-cuvinte/3715"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8641"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10613"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: vaporizarea", EI + "memoreaza-perechi/8369"]
      ]
    },
    "2-4": {
      video: [
        ["Producerea căldurii. Combustibili. Puterea calorică", EI + "fisa-interactiva/565", "DirwvfZy3dc"],
        ["Moduri de transmitere a căldurii", EI + "fisa-interactiva/556", "iV19QJryVtY"],
        ["Combustibili. Puterea calorică. Rezolvarea problemelor", EI + "fisa-interactiva/581", "4-Ndi1sfS5w"]
      ],
      phet: [
        ["Forme și transformări ale energiei", PH + "en/simulations/energy-forms-and-changes", "Urmărește cum trece energia de la flacără la apă și la aer."]
      ],
      fise: [
        ["Combustibili. Puterea calorică", EI + "fisa-interactiva/565"],
        ["Moduri de transmitere a căldurii", EI + "fisa-interactiva/556"],
        ["Rezolvarea problemelor. Combustibili. Puterea calorică", EI + "fisa-interactiva/581"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile despre combustibili", EI + "text-lacunar/12772"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9927"],
        ["sens", "potriveste-perechi", "Alege perechea potrivită: modurile de transfer", EI + "potriveste-perechi/13171"],
        ["sens", "ordine-simpla", "Ordonează rezolvarea unei probleme: arderea combustibilului", EI + "ordine-simpla/8642"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: combustibilii", EI + "adevarat-fals/8254"],
        ["reflectie", "cursa-cai", "Cursa: transmiterea căldurii", EI + "cursa-cai/10597"]
      ]
    },
    "2-5": {
      video: [
        ["Transformarea energiei mecanice în căldură", EI + "fisa-interactiva/582", "0lEFuEoNbEQ"],
        ["Mașini termice. Randamentul mașinilor termice", EI + "fisa-interactiva/583", "TuD_6XlSkZ0"]
      ],
      phet: [
        ["Forme și transformări ale energiei", PH + "en/simulations/energy-forms-and-changes", "Construiește un lanț de transformări: arderea încălzește apa, aburul rotește o turbină."],
        ["Proprietățile gazelor", PH + "en/simulations/gas-properties", "Comprimă gazul cu pistonul și urmărește cum cresc presiunea și temperatura."]
      ],
      fise: [
        ["Transformări reciproce ale lucrului și căldurii", EI + "fisa-interactiva/582"],
        ["Mașini termice. Randamentul mașinilor termice. Poluarea mediului", EI + "fisa-interactiva/583"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile", EI + "text-lacunar/12774"],
        ["sens", "text-liber", "Completează spațiile libere: lucrul și căldura", EI + "text-liber/8498"],
        ["sens", "potrivire-text-imagine", "Părțile motorului și timpii lui de lucru", EI + "potrivire-text-imagine/9453"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: lucrul și căldura", EI + "adevarat-fals/8261"]
      ]
    },
    "2-6": {
      video: [
        ["Mașini termice. Randamentul mașinilor termice", EI + "fisa-interactiva/583", "TuD_6XlSkZ0"]
      ],
      phet: [
        ["Efectul de seră", PH + "en/simulations/greenhouse-effect", "Schimbă concentrația gazelor cu efect de seră și urmărește temperatura Pământului."]
      ],
      fise: [
        ["Mașini termice. Randamentul mașinilor termice. Poluarea mediului", EI + "fisa-interactiva/583"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: motoarele termice", EI + "text-lacunar/12789"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: mașinile termice", EI + "alegere-multipla/12524"]
      ]
    },
    "c2": {
      video: [],
      phet: [],
      fise: [["Sistematizare și generalizare. Fenomene termice", EI + "fisa-interactiva/564"], ["Sistematizare și generalizare. Fenomene termice (2)", EI + "fisa-interactiva/584"]],
      jocuri: [["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: tot capitolul", EI + "memoreaza-perechi/8372"], ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: motoarele termice", EI + "memoreaza-perechi/8373"]]
    },
    "3-1": {
      video: [
        ["Tensiunea electrică", EI + "fisa-interactiva/587", "7CdRlalllAI"],
        ["Tensiunea electrică. Rezolvarea problemelor", EI + "fisa-interactiva/588", "gAS95H773QU"]
      ],
      phet: [
        ["Kit de construcție a circuitelor (CC)", PH + "en/simulations/circuit-construction-kit-dc", "Construiește un circuit cu baterie, bec și întrerupător și măsoară tensiunea cu voltmetrul."]
      ],
      fise: [
        ["Curentul electric continuu. Circuite electrice", EI + "fisa-interactiva/585"],
        ["Tensiunea electrică", EI + "fisa-interactiva/587"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12834"],
        ["sens", "text-liber", "Completează propozițiile cu noțiunile noi", EI + "text-liber/8507"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: tensiunea electrică", EI + "adevarat-fals/8317"],
        ["reflectie", "cursa-cai", "Cursa: circuitul electric", EI + "cursa-cai/10636"]
      ]
    },
    "3-2": {
      video: [
        ["Câmpul electric. Curentul electric continuu. Intensitatea curentului", EI + "fisa-interactiva/586", "xluGzkKLHU8"],
        ["Intensitatea curentului electric. Rezolvarea problemelor", EI + "fisa-interactiva/588", "ROorCduMAQ4"]
      ],
      phet: [
        ["Kit de construcție a circuitelor (CC)", PH + "en/simulations/circuit-construction-kit-dc", "Pornește afișarea electronilor și conectează ampermetrul în serie cu becul."]
      ],
      fise: [
        ["Intensitatea curentului electric", EI + "fisa-interactiva/586"],
        ["Rezolvarea problemelor. Intensitatea curentului și tensiunea", EI + "fisa-interactiva/588"],
        ["Instrumente de măsurat: ampermetru, voltmetru, multimetru", EI + "fisa-interactiva/589"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12819"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări", EI + "video-interactiv/9939"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8567"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită", EI + "memoreaza-perechi/8377"],
        ["reflectie", "millionar", "Joc „Milionarul”: intensitatea curentului", EI + "millionar/11138"]
      ]
    },
    "3-3": {
      video: [
        ["Rezistența electrică. Reostate", EI + "fisa-interactiva/590", "wuZdp-IgcZk"],
        ["Rezistența electrică. Rezolvarea problemelor", EI + "fisa-interactiva/591", "m_SNuU05BzM"]
      ],
      phet: [
        ["Rezistența unui fir", PH + "en/simulations/resistance-in-a-wire", "Schimbă rezistivitatea, lungimea și aria secțiunii și urmărește cum se schimbă rezistența."]
      ],
      fise: [
        ["Instrumente de măsurat: ampermetru, voltmetru, multimetru", EI + "fisa-interactiva/589"],
        ["Rezistența electrică. Reostate", EI + "fisa-interactiva/590"],
        ["Rezolvarea problemelor. Rezistența electrică", EI + "fisa-interactiva/591"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12860"],
        ["sens", "text-lacunar", "Completează spațiile libere: aparatele de măsură", EI + "text-lacunar/12837"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/13316"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8635"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: aparatele de măsură", EI + "memoreaza-perechi/8390"],
        ["reflectie", "alegere-multipla", "Răspunde corect la întrebări", EI + "alegere-multipla/12590"]
      ]
    },
    "3-4": {
      video: [
        ["Legea lui Ohm pentru o porțiune de circuit", EI + "fisa-interactiva/592", "47UJT7IDxCM"],
        ["Conexiunea în serie a conductoarelor", EI + "fisa-interactiva/593", "tcnBKKWpUS0"],
        ["Conexiunea în paralel a conductoarelor", EI + "fisa-interactiva/593", "YFx-o6NU6rw"]
      ],
      phet: [
        ["Legea lui Ohm", PH + "en/simulations/ohms-law", "Schimbă tensiunea și rezistența și urmărește cum se schimbă intensitatea curentului."],
        ["Kit de construcție a circuitelor (CC)", PH + "en/simulations/circuit-construction-kit-dc", "Leagă două becuri în serie, apoi în paralel, și compară curenții și tensiunile."]
      ],
      fise: [
        ["Legea lui Ohm pentru o porțiune de circuit", EI + "fisa-interactiva/592"],
        ["Gruparea în serie și în paralel a conductoarelor", EI + "fisa-interactiva/593"],
        ["Rezolvarea problemelor. Gruparea conductoarelor", EI + "fisa-interactiva/594"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere", EI + "text-lacunar/12865"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări: legea lui Ohm", EI + "video-interactiv/9983"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări: gruparea", EI + "video-interactiv/9985"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării: legarea în serie", EI + "ordine-simpla/8561"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării: legarea în paralel", EI + "ordine-simpla/8572"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: legea lui Ohm", EI + "adevarat-fals/8382"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: gruparea conductoarelor", EI + "memoreaza-perechi/8395"]
      ]
    },
    "3-5": {
      video: [
        ["Lucrul și puterea curentului electric", EI + "fisa-interactiva/595", "Zq_6Q2pVTgE"],
        ["Lucrul și puterea curentului. Rezolvarea problemelor", EI + "fisa-interactiva/596", "r8Tlda-as5g"],
        ["Legea lui Joule. Aplicații", EI + "fisa-interactiva/597", "LbVu37wEY4Q"],
        ["Legea lui Joule. Rezolvarea problemelor", EI + "fisa-interactiva/598", "5jgDwd07M5o"]
      ],
      phet: [
        ["Kit de construcție a circuitelor (CC)", PH + "en/simulations/circuit-construction-kit-dc", "Mărește tensiunea și urmărește cum se încălzește firul și cât de tare luminează becul."]
      ],
      fise: [
        ["Lucrul și puterea curentului electric", EI + "fisa-interactiva/595"],
        ["Rezolvarea problemelor. Lucrul și puterea curentului", EI + "fisa-interactiva/596"],
        ["Legea lui Joule. Aplicații", EI + "fisa-interactiva/597"],
        ["Rezolvarea problemelor. Legea lui Joule", EI + "fisa-interactiva/598"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile", EI + "text-lacunar/12892"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită", EI + "potriveste-perechi/13343"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8569"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări: legea lui Joule", EI + "video-interactiv/10006"],
        ["reflectie", "millionar", "Joc „Milionarul”: lucrul și puterea curentului", EI + "millionar/11039"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: legea lui Joule", EI + "adevarat-fals/8430"],
        ["reflectie", "ordine-simpla", "Ordonează rezolvarea problemei: legea lui Joule", EI + "ordine-simpla/8570"]
      ]
    },
    "3-6": {
      video: [],
      phet: [
        ["Kit de construcție a circuitelor (CC)", PH + "en/simulations/circuit-construction-kit-dc", "Dă bateriei o rezistență internă și urmărește cum scade tensiunea la borne când crește curentul."],
        ["Kit de construcție a circuitelor (CC): laborator virtual", PH + "en/simulations/circuit-construction-kit-dc-virtual-lab", "Construiește o grupare mixtă de rezistoare și verifică prin măsurări rezistența echivalentă."]
      ],
      fise: [],
      jocuri: []
    },
    "c3": {
      video: [],
      phet: [],
      fise: [["Sistematizare și generalizare. Electrocinetica", EI + "fisa-interactiva/599"]],
      jocuri: [
        ["reflectie", "completeaza-tabel", "Completează tabelele: tot capitolul", EI + "completeaza-tabel/10145"],
        ["reflectie", "text-liber", "Completează spațiile libere: tot capitolul", EI + "text-liber/8529"]
      ]
    },
    "c1": {
      video: [["Oscilații și unde mecanice. Rezolvarea problemelor", EO + "40cc3a37c7214194bca21edc5eec70ac", "TNDO8_Btpnw"]],
      phet: [],
      fise: [["Sistematizare și generalizare. Oscilații și unde mecanice", EI + "fisa-interactiva/553"]],
      jocuri: [
        ["reflectie", "alegere-multipla", "Răspunde corect la întrebări (test)", EI + "alegere-multipla/12425"],
        ["reflectie", "millionar", "Joc „Milionarul”: tot capitolul", EI + "millionar/11124"]
      ]
    },
    "4-1": {
      video: [["Câmpul magnetic al curentului electric. Regula mâinii drepte", EI + "fisa-interactiva/605", "Mmh4rH9k47w"]],
      phet: [
        ["Magnet și busolă", PH + "en/simulations/magnet-and-compass", "Mută magnetul și busola, pornește afișarea liniilor de câmp și urmărește acul busolei."],
        ["Magneți și electromagneți", PH + "en/simulations/magnets-and-electromagnets", "Compară câmpul unui magnet bară cu cel al unei bobine parcurse de curent; schimbă sensul curentului."]
      ],
      fise: [
        ["Câmpul magnetic. Câmpul magnetic al magnetului permanent", EI + "fisa-interactiva/604"],
        ["Câmpul magnetic al curentului electric. Regula mâinii drepte", EI + "fisa-interactiva/605"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: magnetul permanent", EI + "text-lacunar/12906"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde la întrebări: câmpul magnetic", EI + "video-interactiv/10018"],
        ["sens", "text-liber", "Completează spațiile libere: câmpul magnetic al curentului", EI + "text-liber/8539"],
        ["reflectie", "aranjeaza-cuvinte", "Aranjează cuvintele în afirmații adevărate", EI + "aranjeaza-cuvinte/3683"],
        ["reflectie", "millionar", "Joc „Milionarul”: câmpul magnetic al curentului", EI + "millionar/11056"]
      ]
    },
    "4-2": {
      video: [],
      phet: [["Magneți și electromagneți", PH + "en/simulations/magnets-and-electromagnets", "Schimbă tensiunea bateriei și numărul de spire și măsoară cu sonda cum se schimbă câmpul electromagnetului."]],
      fise: [
        ["Electromagneți. Aplicații", EI + "fisa-interactiva/606"],
        ["Forța electromagnetului: curentul, spirele și miezul", EI + "fisa-interactiva/607"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: electromagneții", EI + "text-lacunar/12914"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită: electromagneții", EI + "potriveste-perechi/13376"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde: forța electromagnetului (1)", EI + "video-interactiv/10040"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde: forța electromagnetului (2)", EI + "video-interactiv/10041"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: electromagnetul", EI + "adevarat-fals/8495"],
        ["reflectie", "cursa-cai", "Cursa: răspunde corect și câștigă", EI + "cursa-cai/10762"]
      ]
    },
    "4-3": {
      video: [
        ["Forța electromagnetică. Regula mâinii stângi", EI + "fisa-interactiva/609", "3j74hDy3-Mk"],
        ["Forța electromagnetică. Rezolvarea problemelor", EI + "fisa-interactiva/610", "uQZfj_zclY8"]
      ],
      phet: [],
      fise: [
        ["Inducția magnetică", EI + "fisa-interactiva/608"],
        ["Forța electromagnetică. Regula mâinii stângi", EI + "fisa-interactiva/609"],
        ["Rezolvarea problemelor. Forța electromagnetică", EI + "fisa-interactiva/610"]
      ],
      jocuri: [
        ["evocare", "text-lacunar", "Completează propozițiile: forța electromagnetică", EI + "text-lacunar/12925"],
        ["sens", "potriveste-perechi", "Găsește perechea potrivită: inducția magnetică", EI + "potriveste-perechi/13380"],
        ["sens", "video-interactiv", "Privește filmulețul și răspunde: regula mâinii stângi", EI + "video-interactiv/10042"],
        ["sens", "potrivire-text-imagine", "Determină polii magneților după sensul forței", EI + "potrivire-text-imagine/9543"],
        ["sens", "ordine-simpla", "Ordonează pașii rezolvării unei probleme", EI + "ordine-simpla/8575"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: inducția magnetică", EI + "adevarat-fals/8473"],
        ["reflectie", "memoreaza-perechi", "Găsește perechea potrivită: forța electromagnetică", EI + "memoreaza-perechi/8411"]
      ]
    },
    "4-4": {
      video: [["Motoare electrice", EI + "fisa-interactiva/611", "vskL6QVbSUc"]],
      phet: [],
      fise: [["Aplicații: motorul electric", EI + "fisa-interactiva/611"]],
      jocuri: [
        ["evocare", "text-lacunar", "Completează spațiile libere: motorul electric", EI + "text-lacunar/12942"],
        ["sens", "potrivire-text-imagine", "Indică părțile celui mai simplu motor electric", EI + "potrivire-text-imagine/9513"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: motorul electric", EI + "adevarat-fals/8496"]
      ]
    },
    "c4": {
      video: [["Fenomene electromagnetice. Generalizare și sistematizare", EI + "fisa-interactiva/612", "3CBJ59K9bcA"]],
      phet: [],
      fise: [["Sistematizare și generalizare. Efectul magnetic al curentului electric", EI + "fisa-interactiva/612"]],
      jocuri: [["reflectie", "potriveste-perechi", "Alege perechea potrivită: tot capitolul", EI + "potriveste-perechi/13403"]]
    }
  };
})();
