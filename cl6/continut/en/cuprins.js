/* Cuprinsul manualului interactiv, după manualul „Fizică, clasa a VI-a” (Sorocovici, Gatman, 2023).
   Valabil în anul de studii 2026–2027; din septembrie 2027 intră manualul nou.
   Capitolele cu gata: false și temele fără conținut apar „în pregătire”. */
window.MANUAL = {
 "titlu": "Physics · Year 6",
 "manualUrl": "",
 "sursa": "The textbook “Fizică, clasa a VI-a” (V. Sorocovici, D. Gatman, Lyceum Publishing, 2023), in Romanian",
 "autor": "Sergiu Godovaniuc",
 "pin": "2026",
 "capitole": [
  {
   "nr": "IV",
   "id": "c4",
   "titlu": "Thermal phenomena",
   "gata": true,
   "teme": [
    {
     "id": "4-1",
     "nr": "4.1",
     "titlu": "The molecular structure of substances. Thermal state",
     "p": 44
    },
    {
     "id": "4-2",
     "nr": "4.2",
     "titlu": "Heating and cooling. Temperature and the thermometer",
     "p": 47
    },
    {
     "id": "4-3",
     "nr": "4.3",
     "titlu": "Laboratory work “Measuring the temperature of a cooling body”",
     "p": 50
    },
    {
     "id": "4-4",
     "nr": "4.4",
     "titlu": "Expansion and contraction. The thermal anomaly of water",
     "p": 51
    },
    {
     "id": "4-5",
     "nr": "4.5",
     "titlu": "STEAM project: Measuring temperature",
     "p": 54
    }
   ],
   "extra": [
    {
     "id": "c4-rezumat",
     "titlu": "Review: Thermal phenomena",
     "p": 56
    },
    {
     "id": "c4-evaluare",
     "titlu": "Test: Thermal phenomena",
     "p": 57
    }
   ]
  },
  {
   "nr": "V",
   "id": "c5",
   "titlu": "Electric phenomena. Magnetic phenomena",
   "gata": true,
   "teme": [
    {
     "id": "5-1",
     "nr": "5.1",
     "titlu": "Charging bodies. Electric charge",
     "p": 59
    },
    {
     "id": "5-2",
     "nr": "5.2",
     "titlu": "The atomic structure of substances",
     "p": 62
    },
    {
     "id": "5-3",
     "nr": "5.3",
     "titlu": "Electric conductors and insulators",
     "p": 64
    },
    {
     "id": "5-4",
     "nr": "5.4",
     "titlu": "Charging by contact and by induction",
     "p": 67
    },
    {
     "id": "5-5",
     "nr": "5.5",
     "titlu": "Electric phenomena in the atmosphere",
     "p": 70
    },
    {
     "id": "5-6",
     "nr": "5.6",
     "titlu": "Magnets. Magnetic poles",
     "p": 73
    }
   ],
   "extra": [
    {
     "id": "c5-rezumat",
     "titlu": "Review: Electric and magnetic phenomena",
     "p": 76
    },
    {
     "id": "c5-evaluare",
     "titlu": "Test: Electric and magnetic phenomena",
     "p": 77
    }
   ]
  },
  {
   "nr": "VI",
   "id": "c6",
   "titlu": "Optical phenomena",
   "gata": true,
   "teme": [
    {
     "id": "6-1",
     "nr": "6.1",
     "titlu": "Light sources. Transparent, translucent and opaque bodies",
     "p": 79
    },
    {
     "id": "6-2",
     "nr": "6.2",
     "titlu": "The straight-line propagation of light",
     "p": 82
    },
    {
     "id": "6-3",
     "nr": "6.3",
     "titlu": "Umbra and penumbra",
     "p": 85
    },
    {
     "id": "6-4",
     "nr": "6.4",
     "titlu": "Solar and lunar eclipses",
     "p": 88
    }
   ],
   "extra": [
    {
     "id": "c6-rezumat",
     "titlu": "Review: Optical phenomena",
     "p": 91
    },
    {
     "id": "c6-evaluare",
     "titlu": "Test: Optical phenomena",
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
