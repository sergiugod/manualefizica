/* Table of contents of the interactive textbook (English version).
   Based on the textbook "Fizică, clasa a IX-a" (Cartier, 3rd edition, 2016). Chapters marked "gata: false" appear as "in preparation". */
window.MANUAL = {
  titlu: "Physics · Grade 9",
  manualUrl: "",
  sursa: "The textbook „Fizică, clasa a IX-a” (I. Botgros, V. Bocancea, V. Donici, N. Constantinov, Cartier Publishing, 3rd edition, 2016), in Romanian",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Geometrical optics", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "The laws of reflection of light", p: 8 },
        { id: "1-2", nr: "1.2", titlu: "The laws of refraction of light. Total internal reflection", p: 13 },
        { id: "1-3", nr: "1.3", titlu: "Lenses", p: 17 },
        { id: "1-4", nr: "1.4", titlu: "The thin lens formula. Linear magnification", p: 22 },
        { id: "1-5", nr: "1.5", titlu: "Spherical mirrors", p: 25 },
        { id: "1-6", nr: "1.6", titlu: "Optical instruments", p: 28 },
        { id: "1-7", nr: "1.7", titlu: "The eye, a natural optical system", p: 31 },
        { id: "1-8", nr: "1.8", titlu: "Dispersion of light", p: 34 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Chapter summary", p: 37 },
        { id: "c1-evaluare", titlu: "Summative assessment", p: 38 }
      ] },
    { nr: "II", id: "c2", titlu: "Interactions through fields", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "The law of universal gravitation", p: 40 },
        { id: "2-2", nr: "2.2", titlu: "The Solar System", p: 44 },
        { id: "2-3", nr: "2.3", titlu: "The gravitational field", p: 48 },
        { id: "2-4", nr: "2.4", titlu: "Electrostatic interaction. Coulomb's law", p: 52 },
        { id: "2-5", nr: "2.5", titlu: "The electrostatic field", p: 56 },
        { id: "2-6", nr: "2.6", titlu: "The magnetic field. The interaction of parallel current-carrying wires", p: 60 },
        { id: "2-7", nr: "2.7", titlu: "How electric and magnetic fields act on moving electric charges", p: 64 },
        { id: "2-8", nr: "2.8", titlu: "The Earth's magnetic field", p: 67 },
        { id: "2-9", nr: "2.9", titlu: "The electromagnetic field", p: 70 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Chapter summary", p: 73 },
        { id: "c2-evaluare", titlu: "Summative assessment", p: 74 }
      ] },
    { nr: "III", id: "c3", titlu: "Electromagnetic waves. Nuclear interactions", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Electromagnetic waves. Their speed. Light waves", p: 76 },
        { id: "3-2", nr: "3.2", titlu: "Measuring the speed of light", p: 80 },
        { id: "3-3", nr: "3.3", titlu: "Types and properties of electromagnetic waves", p: 83 },
        { id: "3-4", nr: "3.4", titlu: "Radio waves", p: 86 },
        { id: "3-5", nr: "3.5", titlu: "The planetary model of the atom", p: 88 },
        { id: "3-6", nr: "3.6", titlu: "The atomic nucleus. Its constituents. Nuclear forces", p: 91 },
        { id: "3-7", nr: "3.7", titlu: "Radioactivity. Nuclear radiation", p: 95 },
        { id: "3-8", nr: "3.8", titlu: "Fission of uranium nuclei. Nuclear power", p: 99 },
        { id: "3-9", nr: "3.9", titlu: "Thermonuclear reactions. Fusion power", p: 103 },
        { id: "3-10", nr: "3.10", titlu: "The effect of nuclear radiation on living organisms. Radiation protection", p: 106 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Chapter summary", p: 109 },
        { id: "c3-evaluare", titlu: "Summative assessment", p: 110 }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
