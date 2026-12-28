/* Cuprinsul manualului interactiv (după manualul „Fizică. Astronomie. Manual pentru clasa a XII-a”, M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, Știința, 2017).
   Manualul este comun pentru două profiluri: temele cu „real: true” (marcate * în manual) sunt obligatorii doar la profilul real.
   Paginile extra cu „profil” apar doar la profilul respectiv.
   Capitolele fără conținut („gata: false”) apar pe prima pagină ca „în pregătire”.
   Conținutul fiecărei teme se adaugă în fișierele continut/capN.js. */
window.MANUAL = {
  titlu: "Fizică · clasa a XII-a",
  manualUrl: "",
  sursa: "Manualul „Fizică. Astronomie. Manual pentru clasa a XII-a” (M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, Editura Știința, 2017)",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "1", id: "c1", titlu: "Electromagnetismul", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Câmpul magnetic. Liniile câmpului magnetic", p: 5 },
        { id: "1-2", nr: "1.2", titlu: "Inducția magnetică. Forța electromagnetică", p: 7 },
        { id: "1-3", nr: "1.3", titlu: "Acțiunea câmpului magnetic asupra sarcinilor electrice în mișcare. Forța Lorentz", p: 9 },
        { id: "1-4", nr: "1.4", titlu: "Mișcarea particulelor încărcate în câmp magnetic", p: 11 },
        { id: "1-5", nr: "1.5", titlu: "Proprietățile magnetice ale substanței. Permeabilitatea relativă", p: 13, real: true },
        { id: "1-6", nr: "1.6", titlu: "Inducția electromagnetică", p: 15 },
        { id: "1-7", nr: "1.7", titlu: "Autoinducția. Inductanța circuitului", p: 21 },
        { id: "1-8", nr: "1.8", titlu: "Energia câmpului magnetic", p: 23 }
      ],
      extra: [
        { id: "c1-lab2", titlu: "Lucrare de laborator. Câmpul magnetic al conductorului rectiliniu", profil: "real" },
        { id: "c1-lab", titlu: "Lucrare de laborator. Studiul acțiunii câmpului magnetic asupra curentului electric", p: 9, profil: "real" },
        { id: "c1-rezumat", titlu: "Rezumatul capitolului 1" },
        { id: "c1-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 165, profil: "real" },
        { id: "c1-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 164, profil: "uman" }
      ] },
    { nr: "2", id: "c2", titlu: "Curentul electric alternativ", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Generarea tensiunii electromotoare alternative", p: 24 },
        { id: "2-2", nr: "2.2", titlu: "Valorile efective ale intensității și tensiunii alternative", p: 26 },
        { id: "2-3", nr: "2.3", titlu: "Circuite în curent alternativ", p: 27, real: true },
        { id: "2-4", nr: "2.4", titlu: "Puterea în circuit de curent alternativ", p: 35, real: true },
        { id: "2-5", nr: "2.5", titlu: "Transportul energiei electrice la distanțe mari", p: 38 }
      ],
      extra: [
        { id: "c2-lab1", titlu: "Lucrare de laborator. Capacitatea unui condensator în curent alternativ", profil: "real" },
        { id: "c2-lab2", titlu: "Lucrare de laborator. Studiul funcționării transformatorului" },
        { id: "c2-rezumat", titlu: "Rezumatul capitolului 2" },
        { id: "c2-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 165, profil: "real" },
        { id: "c2-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 166, profil: "uman" }
      ] },
    { nr: "3", id: "c3", titlu: "Oscilații și unde electromagnetice", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Oscilații electromagnetice", p: 42 },
        { id: "3-2", nr: "3.2", titlu: "Câmpul electromagnetic", p: 45, real: true },
        { id: "3-3", nr: "3.3", titlu: "Undele electromagnetice", p: 47 },
        { id: "3-4", nr: "3.4", titlu: "Clasificarea undelor electromagnetice", p: 49 },
        { id: "3-5", nr: "3.5", titlu: "Comunicații prin unde electromagnetice", p: 50 },
        { id: "3-6", nr: "3.6", titlu: "Evoluția concepțiilor despre natura luminii", p: 52 },
        { id: "3-7", nr: "3.7", titlu: "Interferența luminii", p: 53 },
        { id: "3-8", nr: "3.8", titlu: "Difracția luminii", p: 60 },
        { id: "3-9", nr: "3.9", titlu: "Polarizarea luminii", p: 65, real: true },
        { id: "3-10", nr: "3.10", titlu: "Împrăștierea luminii", p: 68, real: true }
      ],
      extra: [
        { id: "c3-lab1", titlu: "Lucrare de laborator. Determinarea lungimii de undă a luminii cu ajutorul rețelei de difracție", p: 64 },
        { id: "c3-lab2", titlu: "Lucrare de laborator. Diametrul unui fir prin difracția luminii", profil: "real" },
        { id: "c3-rezumat", titlu: "Rezumatul capitolului 3" },
        { id: "c3-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 165, profil: "real" },
        { id: "c3-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 166, profil: "uman" }
      ] },
    { nr: "4", id: "c4", titlu: "Elemente de teorie a relativității restrânse", gata: true, real: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Principiul relativității în fizică. Postulatele lui Einstein", p: 69, real: true },
        { id: "4-2", nr: "4.2", titlu: "Spațiul și timpul în teoria relativității restrânse", p: 71, real: true },
        { id: "4-3", nr: "4.3", titlu: "Transformările lui Lorentz și consecințele acestora", p: 75, real: true },
        { id: "4-4", nr: "4.4", titlu: "Noțiuni de dinamică relativistă", p: 77, real: true }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Rezumatul capitolului 4", profil: "real" },
        { id: "c4-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 166, profil: "real" }
      ] },
    { nr: "5", id: "c5", titlu: "Elemente de fizică cuantică", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "Radiația termică. Ipoteza cuantelor", p: 79 },
        { id: "5-2", nr: "5.2", titlu: "Efectul fotoelectric extern", p: 81 },
        { id: "5-3", nr: "5.3", titlu: "Presiunea luminii", p: 86, real: true },
        { id: "5-4", nr: "5.4", titlu: "Proprietățile ondulatorii ale microparticulelor. Dualismul undă–corpuscul", p: 88, real: true }
      ],
      extra: [
        { id: "c5-rezumat", titlu: "Rezumatul capitolului 5" },
        { id: "c5-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 166, profil: "real" },
        { id: "c5-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 167, profil: "uman" }
      ] },
    { nr: "6", id: "c6", titlu: "Elemente de fizică a atomului", gata: true,
      teme: [
        { id: "6-1", nr: "6.1", titlu: "Fenomene în care se manifestă structura compusă a atomului", p: 91 },
        { id: "6-2", nr: "6.2", titlu: "Experimentul lui Rutherford. Modelul planetar al atomului", p: 93 },
        { id: "6-3", nr: "6.3", titlu: "Modelul atomului după Bohr", p: 95 },
        { id: "6-4", nr: "6.4", titlu: "Emisia stimulată a radiației. Laserul", p: 99, real: true }
      ],
      extra: [
        { id: "c6-rezumat", titlu: "Rezumatul capitolului 6" },
        { id: "c6-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 167, profil: "real" },
        { id: "c6-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 167, profil: "uman" }
      ] },
    { nr: "7", id: "c7", titlu: "Elemente de fizică a nucleului atomic. Particule elementare", gata: true,
      teme: [
        { id: "7-1", nr: "7.1", titlu: "Nucleul atomic: caracteristicile fizice și structura", p: 102 },
        { id: "7-2", nr: "7.2", titlu: "Forțele nucleare. Energia de legătură a nucleului", p: 105, real: true },
        { id: "7-3", nr: "7.3", titlu: "Radioactivitatea", p: 107 },
        { id: "7-4", nr: "7.4", titlu: "Reacțiile nucleare", p: 111, real: true },
        { id: "7-5", nr: "7.5", titlu: "Detectoare de radiații ionizante", p: 115, real: true },
        { id: "7-6", nr: "7.6", titlu: "Efectul biologic al radiațiilor nucleare", p: 118, real: true },
        { id: "7-7", nr: "7.7", titlu: "Particule elementare", p: 119, real: true },
        { id: "7-8", nr: "7.8", titlu: "Interacțiuni fundamentale. Clasificarea particulelor elementare", p: 121, real: true }
      ],
      extra: [
        { id: "c7-lab", titlu: "Lucrare de laborator. Studiul urmelor particulelor încărcate", p: 116, profil: "real" },
        { id: "c7-rezumat", titlu: "Rezumatul capitolului 7" },
        { id: "c7-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 167, profil: "real" },
        { id: "c7-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 167, profil: "uman" }
      ] },
    { nr: "8", id: "c8", titlu: "Elemente de astronomie", gata: true,
      teme: [
        { id: "8-1", nr: "8.1", titlu: "Astronomia în cadrul științelor fizice", p: 123 },
        { id: "8-2", nr: "8.2", titlu: "Elemente de astronomie practică", p: 125 },
        { id: "8-3", nr: "8.3", titlu: "Sistemul Solar", p: 135 },
        { id: "8-4", nr: "8.4", titlu: "Elemente de mecanică cerească", p: 146 },
        { id: "8-5", nr: "8.5", titlu: "Soarele", p: 149 },
        { id: "8-6", nr: "8.6", titlu: "Stelele", p: 151 },
        { id: "8-7", nr: "8.7", titlu: "Noțiuni de cosmologie", p: 154 }
      ],
      extra: [
        { id: "c8-rezumat", titlu: "Rezumatul capitolului 8" },
        { id: "c8-evaluare-r", titlu: "Evaluare sumativă. Profil real", profil: "real" },
        { id: "c8-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", profil: "uman" }
      ] },
    { nr: "9", id: "c9", titlu: "Tabloul științific al lumii", gata: true,
      teme: [
        { id: "9-1", nr: "9.1", titlu: "Etapele de dezvoltare a tabloului fizic al lumii", p: 158 },
        { id: "9-2", nr: "9.2", titlu: "Astronomia și concepția științifică despre lume", p: 161 }
      ],
      extra: [
        { id: "c9-rezumat", titlu: "Rezumatul capitolului 9" },
        { id: "c9-evaluare-r", titlu: "Evaluare sumativă. Profil real", profil: "real" },
        { id: "c9-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", profil: "uman" }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări, lucrări */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
