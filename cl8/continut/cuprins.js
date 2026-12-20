/* Cuprinsul manualului interactiv (după manualul „Fizică, clasa a VIII-a”, Cartier 2024).
   Capitolele fără conținut („gata: false”) apar pe prima pagină ca „în pregătire”.
   Conținutul fiecărei teme se adaugă în fișierele continut/capN.js. */
window.MANUAL = {
  titlu: "Fizică · clasa a VIII-a",
  manualUrl: "https://eduresurse.gov.md/resource/fizica-manual-pentru-clasa-a-viii-a/preview",
  sursa: "Manualul „Fizică, clasa a VIII-a” (I. Botgros, V. Bocancea, V. Donici, Editura Cartier, 2024)",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Oscilații și unde mecanice", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Mișcarea oscilatorie. Pendulul gravitațional", p: 6 },
        { id: "1-2", nr: "1.2", titlu: "Oscilații libere și forțate. Energia sistemului oscilant", p: 9 },
        { id: "1-3", nr: "1.3", titlu: "Mișcarea ondulatorie", p: 12 },
        { id: "1-4", nr: "1.4", titlu: "Unde sonore. Viteza și tăria sunetului", p: 15 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Rezumatul capitolului", p: 19 },
        { id: "c1-evaluare", titlu: "Evaluare sumativă", p: 21 },
        { id: "c1-lab2", titlu: "Extindere: Lucrarea de laborator nr. 2", p: 22 }
      ] },
    { nr: "II", id: "c2", titlu: "Fenomene termice", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Structura substanței. Mișcarea moleculelor. Echilibrul termic", p: 24 },
        { id: "2-2", nr: "2.2", titlu: "Căldura specifică. Capacitatea termică", p: 29 },
        { id: "2-3", nr: "2.3", titlu: "Călduri latente", p: 33 },
        { id: "2-4", nr: "2.4", titlu: "Producerea căldurii. Combustibili. Puterea calorică", p: 39 },
        { id: "2-5", nr: "2.5", titlu: "Transformarea reciprocă a căldurii și lucrului mecanic. Motorul termic", p: 44 },
        { id: "2-6", nr: "2.6", titlu: "Mașinile termice și poluarea mediului", p: 49 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Rezumatul capitolului", p: 50 },
        { id: "c2-evaluare", titlu: "Evaluare sumativă", p: 52 },
        { id: "c2-lab3", titlu: "Extindere: Lucrarea de laborator nr. 3", p: 53 }
      ] },
    { nr: "III", id: "c3", titlu: "Fenomene electromagnetice. Electrocinetica", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Tensiunea electrică. Voltmetrul. Circuitul electric", p: 55 },
        { id: "3-2", nr: "3.2", titlu: "Curentul electric continuu. Intensitatea curentului. Ampermetrul", p: 59 },
        { id: "3-3", nr: "3.3", titlu: "Rezistența electrică. Multimetrul", p: 63 },
        { id: "3-4", nr: "3.4", titlu: "Legea lui Ohm pentru o porțiune de circuit", p: 67 },
        { id: "3-5", nr: "3.5", titlu: "Lucrul și puterea curentului electric. Legea lui Joule", p: 71 },
        { id: "3-6", nr: "3.6", titlu: "Extindere: Legea lui Ohm pentru un circuit întreg. Gruparea mixtă", p: 77 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Rezumatul capitolului", p: 74 },
        { id: "c3-evaluare", titlu: "Evaluare sumativă", p: 76 }
      ] },
    { nr: "IV", id: "c4", titlu: "Fenomene electromagnetice. Efectul magnetic al curentului electric", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Câmpul magnetic. Câmpul magnetic al curentului electric continuu", p: 80 },
        { id: "4-2", nr: "4.2", titlu: "Electromagneții și aplicațiile lor", p: 84 },
        { id: "4-3", nr: "4.3", titlu: "Forța electromagnetică", p: 87 },
        { id: "4-4", nr: "4.4", titlu: "Motoare electrice", p: 91 }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Rezumatul capitolului", p: 94 },
        { id: "c4-evaluare", titlu: "Evaluare sumativă", p: 96 }
      ] }
  ],
  teme: {},      /* completat de continut/capN.js: id temă -> conținut */
  pagini: {}     /* rezumate, evaluări, laboratoare de extindere */
};
/* Fracție scrisă în HTML: F("t","n") -> t/n pe două rânduri */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
