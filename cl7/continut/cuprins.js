/* Cuprinsul manualului interactiv (după manualul „Fizică, clasa a VII-a”, Cartier 2020).
   Capitolele fără conținut („gata: false”) apar pe prima pagină ca „în pregătire”.
   O temă cu „pg” este o lucrare de laborator: are o pagină proprie, cu linkul spre FizicaLab.
   Conținutul fiecărei teme se adaugă în fișierele continut/capN.js. */
window.MANUAL = {
  titlu: "Fizică · clasa a VII-a",
  manualUrl: "https://eduresurse.gov.md/resource/fizica-manual-pentru-clasa-a-vii-a/preview",
  sursa: "Manualul „Fizică, clasa a VII-a” (I. Botgros, V. Bocancea, V. Donici, V. Ciuvaga, N. Constantinov, Editura Cartier, 2020)",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "1", id: "c1", titlu: "Mișcarea și repausul", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Poziția unui corp în spațiu", p: 7 },
        { id: "1-2", nr: "1.2", titlu: "Mișcarea mecanică", p: 10 },
        { id: "1-3", nr: "1.3", titlu: "Descrierea mișcării mecanice", p: 13 },
        { id: "1-4", nr: "1.4", titlu: "Mișcarea rectilinie uniformă. Viteza", p: 16 },
        { pg: "c1-lab15", nr: "1.5", titlu: "Lucrare de laborator „Determinarea vitezei medii a unui mobil”", p: 20 },
        { id: "1-6", nr: "1.6", titlu: "Reprezentarea grafică a mișcării", p: 21 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Rezumatul capitolului", p: 31 },
        { id: "c1-evaluare", titlu: "Evaluare sumativă", p: 32 }
      ] },
    { nr: "2", id: "c2", titlu: "Interacțiuni", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Interacțiunea. Efectele interacțiunii", p: 36 },
        { id: "2-2", nr: "2.2", titlu: "Forța, mărime vectorială", p: 38 },
        { id: "2-3", nr: "2.3", titlu: "Echilibrul mecanic. Condiția de echilibru", p: 41 },
        { id: "2-4", nr: "2.4", titlu: "Forța de greutate. Ponderea", p: 43 },
        { id: "2-5", nr: "2.5", titlu: "Forța elastică", p: 46 },
        { id: "2-6", nr: "2.6", titlu: "Forța de frecare", p: 49 },
        { pg: "c2-lab27", nr: "2.7", titlu: "Lucrare de laborator „Gradarea dinamometrului”", p: 52 },
        { id: "2-8", nr: "2.8", titlu: "Eroarea absolută", p: 53 },
        { pg: "c2-lab29", nr: "2.9", titlu: "Lucrare de laborator „Determinarea constantei elastice a resortului”", p: 54 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Rezumatul capitolului", p: 59 },
        { id: "c2-evaluare", titlu: "Evaluare sumativă", p: 60 }
      ] },
    { nr: "3", id: "c3", titlu: "Statica fluidelor", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Presiunea solidelor", p: 63 },
        { id: "3-2", nr: "3.2", titlu: "Presiunea hidrostatică", p: 66 },
        { id: "3-3", nr: "3.3", titlu: "Presiunea atmosferică", p: 69 },
        { id: "3-4", nr: "3.4", titlu: "Presiunea în gaze. Legea lui Pascal", p: 71 },
        { id: "3-5", nr: "3.5", titlu: "Aplicații. Vase comunicante. Sisteme hidraulice", p: 74 },
        { id: "3-6", nr: "3.6", titlu: "Forța Arhimede. Plutirea corpurilor", p: 76 },
        { pg: "c3-lab37", nr: "3.7", titlu: "Lucrare de laborator „Determinarea densității unui lichid necunoscut, aplicând legea lui Arhimede”", p: 80 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Rezumatul capitolului", p: 86 },
        { id: "c3-evaluare", titlu: "Evaluare sumativă", p: 87 }
      ] },
    { nr: "4", id: "c4", titlu: "Lucrul mecanic, puterea și energia mecanică", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Lucrul mecanic", p: 91 },
        { id: "4-2", nr: "4.2", titlu: "Puterea mecanică", p: 95 },
        { id: "4-3", nr: "4.3", titlu: "Energia mecanică", p: 98 },
        { id: "4-4", nr: "4.4", titlu: "Conservarea energiei mecanice", p: 102 }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Rezumatul capitolului", p: 112 },
        { id: "c4-evaluare", titlu: "Evaluare sumativă", p: 113 }
      ] },
    { nr: "5", id: "c5", titlu: "Echilibrul de rotație", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "Pârghia", p: 118 },
        { id: "5-2", nr: "5.2", titlu: "Scripetele", p: 121 },
        { id: "5-3", nr: "5.3", titlu: "Planul înclinat", p: 124 },
        { pg: "c5-lab54", nr: "5.4", titlu: "Lucrare de laborator „Determinarea lucrului forței active, a lucrului forței rezistente, compararea valorilor obținute”", p: 126 }
      ],
      extra: [
        { id: "c5-rezumat", titlu: "Rezumatul capitolului", p: 130 },
        { id: "c5-evaluare", titlu: "Evaluare sumativă", p: 131 }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări, lucrări de laborator */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
