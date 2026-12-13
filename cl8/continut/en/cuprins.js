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
    { nr: "II", id: "c2", titlu: "Thermal phenomena", gata: false,
      teme: [
        { nr: "2.1", titlu: "The structure of matter. Molecular motion. Thermal equilibrium" },
        { nr: "2.2", titlu: "Specific heat. Heat capacity" },
        { nr: "2.3", titlu: "Latent heat" },
        { nr: "2.4", titlu: "Producing heat. Fuels. Calorific value" },
        { nr: "2.5", titlu: "Heat and mechanical work. The heat engine" },
        { nr: "2.6", titlu: "Heat engines and environmental pollution" }
      ] },
    { nr: "III", id: "c3", titlu: "Electromagnetic phenomena. Electric current", gata: false,
      teme: [
        { nr: "3.1", titlu: "Voltage. The voltmeter. The electric circuit" },
        { nr: "3.2", titlu: "Electric current. The ammeter" },
        { nr: "3.3", titlu: "Electrical resistance. The multimeter" },
        { nr: "3.4", titlu: "Ohm's law for a section of a circuit" },
        { nr: "3.5", titlu: "The work and power of an electric current. Joule's law" }
      ] },
    { nr: "IV", id: "c4", titlu: "The magnetic effect of electric current", gata: false,
      teme: [
        { nr: "4.1", titlu: "The magnetic field of a direct current" },
        { nr: "4.2", titlu: "Electromagnets and their uses" },
        { nr: "4.3", titlu: "The electromagnetic force" },
        { nr: "4.4", titlu: "Electric motors" }
      ] }
  ],
  teme: {},
  pagini: {}
};
/* A fraction written in HTML: F("t","n") -> t/n on two lines */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
