/* Table of contents of the interactive textbook (English version).
   Based on the textbook "Fizică, clasa a VII-a" (Cartier 2020). Chapters marked "gata: false" appear as "in preparation". */
window.MANUAL = {
  titlu: "Physics · Grade 7",
  manualUrl: "https://eduresurse.gov.md/resource/fizica-manual-pentru-clasa-a-vii-a/preview",
  sursa: "The textbook „Fizică, clasa a VII-a” (I. Botgros, V. Bocancea, V. Donici, V. Ciuvaga, N. Constantinov, Cartier Publishing, 2020), in Romanian",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "1", id: "c1", titlu: "Motion and rest", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "The position of a body in space", p: 7 },
        { id: "1-2", nr: "1.2", titlu: "Mechanical motion", p: 10 },
        { id: "1-3", nr: "1.3", titlu: "Describing mechanical motion", p: 13 },
        { id: "1-4", nr: "1.4", titlu: "Uniform motion in a straight line. Speed", p: 16 },
        { pg: "c1-lab15", nr: "1.5", titlu: "Laboratory work \"Finding the average speed of a moving body\"", p: 20 },
        { id: "1-6", nr: "1.6", titlu: "Graphs of motion", p: 21 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Chapter summary", p: 31 },
        { id: "c1-evaluare", titlu: "Summative assessment", p: 32 }
      ] },
    { nr: "2", id: "c2", titlu: "Interactions", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Interaction. Effects of interaction", p: 36 },
        { id: "2-2", nr: "2.2", titlu: "Force, a vector quantity", p: 38 },
        { id: "2-3", nr: "2.3", titlu: "Mechanical balance. The condition of balance", p: 41 },
        { id: "2-4", nr: "2.4", titlu: "The force of gravity. Weight", p: 43 },
        { id: "2-5", nr: "2.5", titlu: "The elastic force", p: 46 },
        { id: "2-6", nr: "2.6", titlu: "The friction force", p: 49 },
        { pg: "c2-lab27", nr: "2.7", titlu: "Laboratory work \"Graduating a dynamometer\"", p: 52 },
        { id: "2-8", nr: "2.8", titlu: "Absolute error", p: 53 },
        { pg: "c2-lab29", nr: "2.9", titlu: "Laboratory work \"Finding the spring constant\"", p: 54 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Chapter summary", p: 59 },
        { id: "c2-evaluare", titlu: "Summative assessment", p: 60 }
      ] },
    { nr: "3", id: "c3", titlu: "Fluid statics", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Pressure of solids", p: 63 },
        { id: "3-2", nr: "3.2", titlu: "Hydrostatic pressure", p: 66 },
        { id: "3-3", nr: "3.3", titlu: "Atmospheric pressure", p: 69 },
        { id: "3-4", nr: "3.4", titlu: "Pressure in gases. Pascal's law", p: 71 },
        { id: "3-5", nr: "3.5", titlu: "Applications. Communicating vessels. Hydraulic systems", p: 74 },
        { id: "3-6", nr: "3.6", titlu: "The Archimedes force. Floating bodies", p: 76 },
        { pg: "c3-lab37", nr: "3.7", titlu: "Laboratory work \"Finding the density of an unknown liquid using Archimedes' law\"", p: 80 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Chapter summary", p: 86 },
        { id: "c3-evaluare", titlu: "Summative assessment", p: 87 }
      ] },
    { nr: "4", id: "c4", titlu: "Mechanical work, power and mechanical energy", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Mechanical work", p: 91 },
        { id: "4-2", nr: "4.2", titlu: "Mechanical power", p: 95 },
        { id: "4-3", nr: "4.3", titlu: "Mechanical energy", p: 98 },
        { id: "4-4", nr: "4.4", titlu: "Conservation of mechanical energy", p: 102 }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Chapter summary", p: 112 },
        { id: "c4-evaluare", titlu: "Summative assessment", p: 113 }
      ] },
    { nr: "5", id: "c5", titlu: "Rotational balance", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "The lever", p: 118 },
        { id: "5-2", nr: "5.2", titlu: "The pulley", p: 121 },
        { id: "5-3", nr: "5.3", titlu: "The inclined plane", p: 124 },
        { pg: "c5-lab54", nr: "5.4", titlu: "Laboratory work \"Finding the work of the driving force and of the resistive force, and comparing them\"", p: 126 }
      ],
      extra: [
        { id: "c5-rezumat", titlu: "Chapter summary", p: 130 },
        { id: "c5-evaluare", titlu: "Summative assessment", p: 131 }
      ] }
  ],
  teme: {},      
  pagini: {}     
};
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
