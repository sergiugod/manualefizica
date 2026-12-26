/* Cuprinsul manualului interactiv, după manualul „Fizică, clasa a VI-a” (Sorocovici, Gatman, 2023).
   Valabil în anul de studii 2026–2027; din septembrie 2027 intră manualul nou.
   Capitolele cu gata: false și temele fără conținut apar „în pregătire”. */
window.MANUAL = {
 "titlu": "Fizică · clasa a VI-a",
 "manualUrl": "",
 "sursa": "Manualul „Fizică, clasa a VI-a” (V. Sorocovici, D. Gatman, Editura Lyceum, 2023)",
 "autor": "Sergiu Godovaniuc",
 "pin": "2026",
 "capitole": [
  {
   "nr": "I",
   "id": "c1",
   "titlu": "Introducere în studiul fizicii",
   "gata": false,
   "teme": [
    {
     "id": "1-1",
     "nr": "1.1",
     "titlu": "Ce este fizica? Fenomenul fizic",
     "p": 6
    }
   ]
  },
  {
   "nr": "II",
   "id": "c2",
   "titlu": "Mărimi fizice. Măsurări",
   "gata": false,
   "teme": [
    {
     "id": "2-1",
     "nr": "2.1",
     "titlu": "Mărimi fizice. Unități de măsură",
     "p": 12
    },
    {
     "id": "2-2",
     "nr": "2.2",
     "titlu": "Măsurarea lungimii. Erori instrumentale",
     "p": 15
    },
    {
     "id": "2-3",
     "nr": "2.3",
     "titlu": "Măsurarea timpului",
     "p": 19
    },
    {
     "id": "2-4",
     "nr": "2.4",
     "titlu": "Măsurarea ariei și a volumului",
     "p": 21
    },
    {
     "id": "2-5",
     "nr": "2.5",
     "titlu": "Lucrare de laborator „Determinarea volumului unui paralelipiped dreptunghic”",
     "p": 24
    },
    {
     "id": "2-6",
     "nr": "2.6",
     "titlu": "Lucrare de laborator „Măsurarea volumului unui corp de formă neregulată”",
     "p": 25
    }
   ]
  },
  {
   "nr": "III",
   "id": "c3",
   "titlu": "Fenomene mecanice",
   "gata": false,
   "teme": [
    {
     "id": "3-1",
     "nr": "3.1",
     "titlu": "Inerția",
     "p": 31
    },
    {
     "id": "3-2",
     "nr": "3.2",
     "titlu": "Masa corpului. Cântărirea",
     "p": 34
    },
    {
     "id": "3-3",
     "nr": "3.3",
     "titlu": "Densitatea substanței",
     "p": 37
    },
    {
     "id": "3-4",
     "nr": "3.4",
     "titlu": "Lucrare de laborator „Determinarea densității substanței”",
     "p": 40
    }
   ]
  },
  {
   "nr": "IV",
   "id": "c4",
   "titlu": "Fenomene termice",
   "gata": true,
   "teme": [
    {
     "id": "4-1",
     "nr": "4.1",
     "titlu": "Structura moleculară a substanței. Starea termică",
     "p": 44
    },
    {
     "id": "4-2",
     "nr": "4.2",
     "titlu": "Încălzire, răcire. Temperatura și termometrul",
     "p": 47
    },
    {
     "id": "4-3",
     "nr": "4.3",
     "titlu": "Lucrare de laborator „Măsurarea temperaturii unui corp care se răcește”",
     "p": 50
    },
    {
     "id": "4-4",
     "nr": "4.4",
     "titlu": "Dilatarea și contracția. Anomalia termică a apei",
     "p": 51
    },
    {
     "id": "4-5",
     "nr": "4.5",
     "titlu": "Proiect STEAM: Măsurarea temperaturii",
     "p": 54
    }
   ]
  },
  {
   "nr": "V",
   "id": "c5",
   "titlu": "Fenomene electrice. Fenomene magnetice",
   "gata": false,
   "teme": [
    {
     "id": "5-1",
     "nr": "5.1",
     "titlu": "Electrizarea corpurilor. Sarcina electrică",
     "p": 59
    },
    {
     "id": "5-2",
     "nr": "5.2",
     "titlu": "Structura atomică a substanței",
     "p": 62
    },
    {
     "id": "5-3",
     "nr": "5.3",
     "titlu": "Conductoare și izolatoare electrice",
     "p": 64
    },
    {
     "id": "5-4",
     "nr": "5.4",
     "titlu": "Electrizarea prin contact și prin influență",
     "p": 67
    },
    {
     "id": "5-5",
     "nr": "5.5",
     "titlu": "Fenomene electrice în atmosferă",
     "p": 70
    },
    {
     "id": "5-6",
     "nr": "5.6",
     "titlu": "Magneți. Poli magnetici",
     "p": 73
    }
   ]
  },
  {
   "nr": "VI",
   "id": "c6",
   "titlu": "Fenomene optice",
   "gata": false,
   "teme": [
    {
     "id": "6-1",
     "nr": "6.1",
     "titlu": "Surse de lumină. Corpuri transparente, translucide și opace",
     "p": 79
    },
    {
     "id": "6-2",
     "nr": "6.2",
     "titlu": "Propagarea rectilinie a luminii",
     "p": 82
    },
    {
     "id": "6-3",
     "nr": "6.3",
     "titlu": "Umbra și penumbra",
     "p": 85
    },
    {
     "id": "6-4",
     "nr": "6.4",
     "titlu": "Eclipsele de Soare și de Lună",
     "p": 88
    }
   ]
  }
 ],
 "teme": {},
 "pagini": {}
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
