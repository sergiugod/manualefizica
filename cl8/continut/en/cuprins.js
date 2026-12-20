/* Table of contents of the interactive textbook (English version).
   Based on the textbook "Fizică, clasa a VIII-a" (Cartier 2024). Chapters marked "gata: false" appear as "in preparation". */
window.MANUAL = {
  titlu: "Physics · Grade 8",
  manualUrl: "https://eduresurse.gov.md/resource/fizica-manual-pentru-clasa-a-viii-a/preview",
  sursa: "The textbook „Fizică, clasa a VIII-a” (I. Botgros, V. Bocancea, V. Donici, Cartier Publishing, 2024), in Romanian",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Mechanical oscillations and waves", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Oscillatory motion. The simple pendulum", p: 6 },
        { id: "1-2", nr: "1.2", titlu: "Free and forced oscillations. The energy of an oscillating system", p: 9 },
        { id: "1-3", nr: "1.3", titlu: "Wave motion", p: 12 },
        { id: "1-4", nr: "1.4", titlu: "Sound waves. The speed and loudness of sound", p: 15 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Chapter summary", p: 19 },
        { id: "c1-evaluare", titlu: "Summative assessment", p: 21 },
        { id: "c1-lab2", titlu: "Going further: Laboratory work no. 2", p: 22 }
      ] },
    { nr: "II", id: "c2", titlu: "Thermal phenomena", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "The structure of matter. Molecular motion. Thermal equilibrium", p: 24 },
        { id: "2-2", nr: "2.2", titlu: "Specific heat capacity. Heat capacity", p: 29 },
        { id: "2-3", nr: "2.3", titlu: "Latent heats", p: 33 },
        { id: "2-4", nr: "2.4", titlu: "Producing heat. Fuels. Heat of combustion", p: 39 },
        { id: "2-5", nr: "2.5", titlu: "Heat and mechanical work. The heat engine", p: 44 },
        { id: "2-6", nr: "2.6", titlu: "Heat engines and environmental pollution", p: 49 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Chapter summary", p: 50 },
        { id: "c2-evaluare", titlu: "Summative assessment", p: 52 },
        { id: "c2-lab3", titlu: "Going further: Laboratory work no. 3", p: 53 }
      ] },
    { nr: "III", id: "c3", titlu: "Electromagnetic phenomena. Electrokinetics", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Electric voltage. The voltmeter. The electric circuit", p: 55 },
        { id: "3-2", nr: "3.2", titlu: "Direct electric current. Current strength. The ammeter", p: 59 },
        { id: "3-3", nr: "3.3", titlu: "Electric resistance. The multimeter", p: 63 },
        { id: "3-4", nr: "3.4", titlu: "Ohm's law for a part of a circuit", p: 67 },
        { id: "3-5", nr: "3.5", titlu: "Work and power of the electric current. Joule's law", p: 71 },
        { id: "3-6", nr: "3.6", titlu: "Going further: Ohm's law for a complete circuit. Mixed connection", p: 77 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Chapter summary", p: 74 },
        { id: "c3-evaluare", titlu: "Summative assessment", p: 76 }
      ] },
    { nr: "IV", id: "c4", titlu: "Electromagnetic phenomena. The magnetic effect of electric current", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "The magnetic field. The magnetic field of a direct electric current", p: 80 },
        { id: "4-2", nr: "4.2", titlu: "Electromagnets and their uses", p: 84 },
        { id: "4-3", nr: "4.3", titlu: "The electromagnetic force", p: 87 },
        { id: "4-4", nr: "4.4", titlu: "Electric motors", p: 91 }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Chapter summary", p: 94 },
        { id: "c4-evaluare", titlu: "Summative assessment", p: 96 }
      ] }
  ],
  teme: {},
  pagini: {}
};
/* A fraction written in HTML: F("t","n") -> t/n on two lines */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
