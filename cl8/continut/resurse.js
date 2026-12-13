/* Resurse externe pentru fiecare temă din Capitolul I.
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
    "c1": {
      video: [["Oscilații și unde mecanice. Rezolvarea problemelor", EO + "40cc3a37c7214194bca21edc5eec70ac", "TNDO8_Btpnw"]],
      phet: [],
      fise: [["Sistematizare și generalizare. Oscilații și unde mecanice", EI + "fisa-interactiva/553"]],
      jocuri: [
        ["reflectie", "alegere-multipla", "Răspunde corect la întrebări (test)", EI + "alegere-multipla/12425"],
        ["reflectie", "millionar", "Joc „Milionarul”: tot capitolul", EI + "millionar/11124"]
      ]
    }
  };
})();
