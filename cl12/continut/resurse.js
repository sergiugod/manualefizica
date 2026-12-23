/* Resurse externe pentru capitolul 1 „Electromagnetismul” (clasa a XII-a).
   video  – lecții video de pe educatieonline.md (din clasele a VIII-a și a IX-a, pentru recapitulare): [titlu, pagina, id YouTube]
   phet   – simulări PhET (se deschid într-o filă nouă)
   fise   – fișa interactivă de pe educatieinteractiva.md
   jocuri – exercițiile-joc, cu etapa lecției pentru care sunt recomandate */
(function () {
  const EO = "https://educatieonline.md/details?", EI = "https://educatieinteractiva.md/";
  const PH = "https://phet.colorado.edu/";
  window.RESURSE = {
    "1-1": {
      video: [
        ["Câmpul magnetic al curentului electric. Regula mâinii drepte (recapitulare din clasa a VIII-a)", EI + "fisa-interactiva/605", "Mmh4rH9k47w"],
        ["Câmpul magnetic. Interacțiunea conductoarelor paralele (recapitulare din clasa a IX-a)", EO + "2cdbd1194d62476cb11566d41cece87f", "TT76Utocnzg"]
      ],
      phet: [
        ["Magnet și busolă (Magnet and Compass)", PH + "en/simulations/magnet-and-compass", "Mută magnetul și busola, pornește afișarea liniilor de câmp și urmărește acul busolei."],
        ["Magneți și electromagneți (Magnets and Electromagnets)", PH + "en/simulations/magnets-and-electromagnets", "Compară câmpul magnetului bară cu cel al bobinei parcurse de curent; schimbă sensul curentului și urmărește polii."]
      ],
      fise: [],
      jocuri: [
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: câmpul magnetic al curentului electric. Inducția magnetică", EI + "alegere-multipla/13885"]
      ]
    },
    "1-2": {
      video: [
        ["Forța electromagnetică. Regula mâinii stângi (recapitulare din clasa a VIII-a)", EI + "fisa-interactiva/609", "3j74hDy3-Mk"],
        ["Forța electromagnetică. Rezolvarea problemelor", EI + "fisa-interactiva/610", "uQZfj_zclY8"]
      ],
      phet: [],
      fise: [],
      jocuri: [
        ["sens", "alegere-multipla", "Alege răspunsul corect: inducția magnetică și forța electromagnetică", EI + "alegere-multipla/14659"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: rezolvarea problemelor la tema „Câmpul magnetic”", EI + "alegere-multipla/13873"]
      ]
    },
    "1-3": {
      video: [
        ["Câmpul magnetic al Pământului. Aurore polare (din clasa a IX-a)", EO + "99b1d2df9d1940818cae60a0f15ef887", "ObwBq87CQxE"]
      ],
      phet: [], fise: [], jocuri: []
    },
    "1-4": { video: [], phet: [], fise: [], jocuri: [] },
    "1-5": { video: [], phet: [], fise: [], jocuri: [] },
    "1-6": {
      video: [],
      phet: [
        ["Legea lui Faraday (Faraday's Law)", PH + "en/simulations/faradays-law", "Mișcă magnetul prin bobină și urmărește becul și voltmetrul: curentul apare doar cât timp fluxul variază."],
        ["Laboratorul electromagnetic al lui Faraday (Faraday's Electromagnetic Lab)", PH + "en/simulations/faradays-electromagnetic-lab", "Cercetează curentul indus în bobină, apoi transformatorul și generatorul."]
      ],
      fise: [],
      jocuri: [
        ["evocare", "adevarat-fals", "Adevărat sau fals: inducția electromagnetică. Legea lui Faraday", EI + "adevarat-fals/10180"],
        ["sens", "alegere-multipla", "Alege răspunsul corect: fluxul magnetic", EI + "alegere-multipla/13886"],
        ["sens", "text-lacunar", "Completează spațiile libere: fluxul magnetic", EI + "text-lacunar/14283"],
        ["sens", "ordine-simpla", "Ordonează pașii aplicării regulii lui Lenz", EI + "ordine-simpla/8928"],
        ["sens", "potrivire-text-imagine", "Potrivește textul cu imaginea: regula lui Lenz", EI + "potrivire-text-imagine/10076"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: regula lui Lenz", EI + "adevarat-fals/10188"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: inducția electromagnetică. Legea lui Faraday", EI + "alegere-multipla/13829"],
        ["reflectie", "text-lacunar", "Completează spațiile libere: aplicațiile inducției electromagnetice", EI + "text-lacunar/14225"],
        ["reflectie", "adevarat-fals", "Adevărat sau fals: aplicațiile inducției electromagnetice", EI + "adevarat-fals/10203"]
      ]
    },
    "1-7": {
      video: [], phet: [], fise: [],
      jocuri: [
        ["reflectie", "adevarat-fals", "Adevărat sau fals: autoinducția. Inductanța circuitului", EI + "adevarat-fals/10220"]
      ]
    },
    "1-8": {
      video: [], phet: [], fise: [],
      jocuri: [
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: energia câmpului magnetic", EI + "alegere-multipla/13866"]
      ]
    },
    "c1": {
      video: [], phet: [], fise: [],
      jocuri: [
        ["evocare", "cursa-cai", "Cursa: recapitulare și sistematizare la electromagnetism", EI + "cursa-cai/11521"],
        ["sens", "alegere-multipla", "Alege răspunsul corect: sistematizare la electromagnetism", EI + "alegere-multipla/14582"],
        ["reflectie", "alegere-multipla", "Alege răspunsul corect: sistematizare și generalizare (profilul umanist)", EI + "alegere-multipla/13904"]
      ]
    }
  };
})();
