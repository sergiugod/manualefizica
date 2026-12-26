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
   ],
   "extra": [
    {
     "id": "c4-rezumat",
     "titlu": "Recapitulare: Fenomene termice",
     "p": 56
    },
    {
     "id": "c4-evaluare",
     "titlu": "Evaluare: Fenomene termice",
     "p": 57
    }
   ]
  },
  {
   "nr": "V",
   "id": "c5",
   "titlu": "Fenomene electrice. Fenomene magnetice",
   "gata": true,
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
   ],
   "extra": [
    {
     "id": "c5-rezumat",
     "titlu": "Recapitulare: Fenomene electrice și magnetice",
     "p": 76
    },
    {
     "id": "c5-evaluare",
     "titlu": "Evaluare: Fenomene electrice și magnetice",
     "p": 77
    }
   ]
  },
  {
   "nr": "VI",
   "id": "c6",
   "titlu": "Fenomene optice",
   "gata": true,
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
   ],
   "extra": [
    {
     "id": "c6-rezumat",
     "titlu": "Recapitulare: Fenomene optice",
     "p": 91
    },
    {
     "id": "c6-evaluare",
     "titlu": "Evaluare: Fenomene optice",
     "p": 92
    }
   ]
  }
 ],
 "teme": {},
 "pagini": {}
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
