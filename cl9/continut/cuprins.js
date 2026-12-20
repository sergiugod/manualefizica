/* Cuprinsul manualului interactiv (după manualul „Fizică, clasa a IX-a”, Cartier, ediția a III-a, 2016).
   Capitolele fără conținut („gata: false”) apar pe prima pagină ca „în pregătire”.
   Conținutul fiecărei teme se adaugă în fișierele continut/capN.js. */
window.MANUAL = {
  titlu: "Fizică · clasa a IX-a",
  manualUrl: "",
  sursa: "Manualul „Fizică, clasa a IX-a” (I. Botgros, V. Bocancea, V. Donici, N. Constantinov, Editura Cartier, ediția a III-a, 2016)",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Optica geometrică", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Legile reflexiei luminii", p: 8 },
        { id: "1-2", nr: "1.2", titlu: "Legile refracției luminii. Reflexia totală a luminii", p: 13 },
        { id: "1-3", nr: "1.3", titlu: "Lentile", p: 17 },
        { id: "1-4", nr: "1.4", titlu: "Formula lentilei subțiri. Mărirea liniară", p: 22 },
        { id: "1-5", nr: "1.5", titlu: "Oglinzi sferice", p: 25 },
        { id: "1-6", nr: "1.6", titlu: "Instrumente optice", p: 28 },
        { id: "1-7", nr: "1.7", titlu: "Ochiul – sistem optic natural", p: 31 },
        { id: "1-8", nr: "1.8", titlu: "Dispersia luminii", p: 34 }
      ],
      extra: [
        { id: "c1-rezumat", titlu: "Rezumatul capitolului", p: 37 },
        { id: "c1-evaluare", titlu: "Evaluare sumativă", p: 38 }
      ] },
    { nr: "II", id: "c2", titlu: "Interacțiuni prin câmpuri", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Legea atracției universale", p: 40 },
        { id: "2-2", nr: "2.2", titlu: "Sistemul solar", p: 44 },
        { id: "2-3", nr: "2.3", titlu: "Câmpul gravitațional", p: 48 },
        { id: "2-4", nr: "2.4", titlu: "Interacțiunea electrostatică. Legea lui Coulomb", p: 52 },
        { id: "2-5", nr: "2.5", titlu: "Câmpul electrostatic", p: 56 },
        { id: "2-6", nr: "2.6", titlu: "Câmpul magnetic. Interacțiunea dintre conductoare paralele parcurse de curent electric", p: 60 },
        { id: "2-7", nr: "2.7", titlu: "Acțiunea câmpului electric și a celui magnetic asupra sarcinilor electrice aflate în mișcare", p: 64 },
        { id: "2-8", nr: "2.8", titlu: "Câmpul magnetic al Pământului", p: 67 },
        { id: "2-9", nr: "2.9", titlu: "Câmpul electromagnetic", p: 70 }
      ],
      extra: [
        { id: "c2-rezumat", titlu: "Rezumatul capitolului", p: 73 },
        { id: "c2-evaluare", titlu: "Evaluare sumativă", p: 74 }
      ] },
    { nr: "III", id: "c3", titlu: "Unde electromagnetice. Interacțiuni nucleare", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Undele electromagnetice. Viteza de propagare. Undele luminoase", p: 76 },
        { id: "3-2", nr: "3.2", titlu: "Determinarea vitezei luminii", p: 80 },
        { id: "3-3", nr: "3.3", titlu: "Clasificarea și proprietățile undelor electromagnetice", p: 83 },
        { id: "3-4", nr: "3.4", titlu: "Undele radio", p: 86 },
        { id: "3-5", nr: "3.5", titlu: "Modelul planetar al atomului", p: 88 },
        { id: "3-6", nr: "3.6", titlu: "Nucleul atomic. Constituenții nucleului. Forțe nucleare", p: 91 },
        { id: "3-7", nr: "3.7", titlu: "Radioactivitatea. Radiații nucleare", p: 95 },
        { id: "3-8", nr: "3.8", titlu: "Fisiunea nucleelor de uraniu. Energetica atomică", p: 99 },
        { id: "3-9", nr: "3.9", titlu: "Reacții termonucleare. Energetica termonucleară", p: 103 },
        { id: "3-10", nr: "3.10", titlu: "Acțiunea radiațiilor nucleare asupra organismelor vii. Protecția contra radiației", p: 106 }
      ],
      extra: [
        { id: "c3-rezumat", titlu: "Rezumatul capitolului", p: 109 },
        { id: "c3-evaluare", titlu: "Evaluare sumativă", p: 110 }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
