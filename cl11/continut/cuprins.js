/* Cuprinsul manualului interactiv (după manualul „Fizică. Manual pentru clasa a 11-a”, M. Marinciuc, S. Rusu, Știința, 2020).
   Manualul este comun pentru două profiluri: temele cu „real: true” (marcate * în manual) sunt obligatorii doar la profilul real,
   cele cu „ext: true” (marcate (e)) sunt teme de extindere. Paginile extra cu „profil” apar doar la profilul respectiv.
   Capitolele fără conținut („gata: false”) apar pe prima pagină ca „în pregătire”.
   Conținutul fiecărei teme se adaugă în fișierele continut/capN.js. */
window.MANUAL = {
  titlu: "Fizică · clasa a XI-a",
  manualUrl: "",
  sursa: "Manualul „Fizică. Manual pentru clasa a 11-a” (M. Marinciuc, S. Rusu, Editura Știința, 2020)",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Noțiuni termodinamice de bază. Teoria cinetico-moleculară a gazului ideal", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Sistem termodinamic. Parametri de stare", p: 8 },
        { id: "1-2", nr: "1.2", titlu: "Principiile fundamentale ale teoriei cinetico-moleculare. Structura discretă a substanței", p: 10 },
        { id: "1-3", nr: "1.3", titlu: "Forțe de interacțiune a moleculelor. Modele cinetico-moleculare ale stărilor de agregare", p: 14, real: true },
        { id: "1-4", nr: "1.4", titlu: "Teoria cinetico-moleculară a gazului ideal", p: 16 },
        { id: "1-5", nr: "1.5", titlu: "Temperatura. Scări de temperatură", p: 19 },
        { id: "1-6", nr: "1.6", titlu: "Ecuația de stare a gazului ideal", p: 21 },
        { id: "1-7", nr: "1.7", titlu: "Transformări simple ale gazului ideal", p: 24 },
        { id: "1-8", nr: "1.8", titlu: "Reprezentarea grafică a transformărilor simple și a succesiunilor de transformări", p: 45, ext: true }
      ],
      extra: [
        { id: "c1-lab1", titlu: "Lucrarea de laborator 1. Studiul transformării izoterme", p: 37 },
        { id: "c1-lab2", titlu: "Lucrarea de laborator 2. Studiul transformării izobare", p: 39, profil: "real" },
        { id: "c1-lab3", titlu: "Lucrarea de laborator 3. Studiul transformării izocore", p: 40, profil: "real" },
        { id: "c1-rezumat", titlu: "Rezumatul capitolului I" },
        { id: "c1-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 42, profil: "real" },
        { id: "c1-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 43, profil: "uman" }
      ] },
    { nr: "II", id: "c2", titlu: "Bazele termodinamicii", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Energia internă a gazului ideal", p: 47 },
        { id: "2-2", nr: "2.2", titlu: "Lucrul gazului în procesele termodinamice", p: 50 },
        { id: "2-3", nr: "2.3", titlu: "Cantitatea de căldură. Coeficienții calorici", p: 54 },
        { id: "2-4", nr: "2.4", titlu: "Principiul întâi al termodinamicii și aplicarea lui la diferite procese", p: 57 },
        { id: "2-5", nr: "2.5", titlu: "Calorimetria. Ecuația calorimetrică", p: 65, real: true },
        { id: "2-6", nr: "2.6", titlu: "Motoare termice. Randamentul", p: 70 },
        { id: "2-7", nr: "2.7", titlu: "Ciclul Carnot. Valoarea maximă a randamentului", p: 75 },
        { id: "2-8", nr: "2.8", titlu: "Mașinile termice și protecția mediului", p: 78 },
        { id: "2-9", nr: "2.9", titlu: "Ecuația lui Poisson pentru transformarea adiabatică", p: 83, ext: true },
        { id: "2-10", nr: "2.10", titlu: "Mașini frigorifice", p: 84, ext: true },
        { id: "2-11", nr: "2.11", titlu: "Principiul al doilea al termodinamicii", p: 86, ext: true }
      ],
      extra: [
        { id: "c2-lab1", titlu: "Lucrare de laborator. Determinarea căldurii latente specifice de topire a gheții", p: 69, profil: "real" },
        { id: "c2-rezumat", titlu: "Rezumatul capitolului II" },
        { id: "c2-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 81, profil: "real" },
        { id: "c2-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 82, profil: "uman" }
      ] },
    { nr: "III", id: "c3", titlu: "Lichide și solide. Transformări de fază", gata: true, real: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Structura și proprietățile generale ale lichidelor", p: 91, real: true },
        { id: "3-2", nr: "3.2", titlu: "Fenomene superficiale", p: 92, real: true },
        { id: "3-3", nr: "3.3", titlu: "Structura și proprietățile generale ale solidelor", p: 101, real: true },
        { id: "3-4", nr: "3.4", titlu: "Deformarea corpurilor solide. Legea lui Hooke", p: 106, real: true },
        { id: "3-5", nr: "3.5", titlu: "Dilatarea solidelor și a lichidelor", p: 109, real: true },
        { id: "3-6", nr: "3.6", titlu: "Vaporizarea și condensarea", p: 114, real: true },
        { id: "3-7", nr: "3.7", titlu: "Topirea, solidificarea și sublimarea", p: 125, real: true, ext: true }
      ],
      extra: [
        { id: "c3-lab1", titlu: "Lucrare de laborator. Determinarea coeficientului tensiunii superficiale a apei", p: 96, profil: "real" },
        { id: "c3-rezumat", titlu: "Rezumatul capitolului III", profil: "real" },
        { id: "c3-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 124, profil: "real" }
      ] },
    { nr: "IV", id: "c4", titlu: "Electrostatica", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Sarcinile electrice. Legea conservării sarcinii electrice. Legea lui Coulomb", p: 130 },
        { id: "4-2", nr: "4.2", titlu: "Câmpul electric. Intensitatea câmpului electric", p: 136 },
        { id: "4-3", nr: "4.3", titlu: "Lucrul câmpului electric la deplasarea sarcinii punctiforme. Potențialul electric", p: 142 },
        { id: "4-4", nr: "4.4", titlu: "Conductoarele în câmp electrostatic", p: 148, real: true },
        { id: "4-5", nr: "4.5", titlu: "Dielectricii în câmp electrostatic", p: 151, real: true },
        { id: "4-6", nr: "4.6", titlu: "Capacitatea electrică. Condensatoarele", p: 156 },
        { id: "4-7", nr: "4.7", titlu: "Energia câmpului electric", p: 165 },
        { id: "4-8", nr: "4.8", titlu: "Suprafețe echipotențiale", p: 175, ext: true },
        { id: "4-9", nr: "4.9", titlu: "Capacitatea electrică a unui conductor izolat", p: 176, ext: true },
        { id: "4-10", nr: "4.10", titlu: "Mișcarea particulelor încărcate în câmp electric omogen", p: 177, ext: true }
      ],
      extra: [
        { id: "c4-lab", titlu: "Lucrare de laborator. Determinarea capacității electrice a unui condensator", p: 170, profil: "real" },
        { id: "c4-rezumat", titlu: "Rezumatul capitolului" },
        { id: "c4-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 172, profil: "real" },
        { id: "c4-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 173, profil: "uman" }
      ] },
    { nr: "V", id: "c5", titlu: "Electrocinetica", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "Curentul electric. Noțiuni fundamentale", p: 182 },
        { id: "5-2", nr: "5.2", titlu: "Legile curentului electric staționar", p: 186 },
        { id: "5-3", nr: "5.3", titlu: "Instrumente de măsurat digitale, reguli de utilizare", p: 199 },
        { id: "5-4", nr: "5.4", titlu: "Circuite electrice ramificate. Teoremele lui Kirchhoff", p: 208, ext: true },
        { id: "5-5", nr: "5.5", titlu: "Măsurarea intensității curentului și a tensiunii", p: 214, ext: true },
        { id: "5-6", nr: "5.6", titlu: "Aparate electrice de măsurat", p: 217, ext: true }
      ],
      extra: [
        { id: "c5-lab1", titlu: "Lucrarea de laborator 1. Determinarea tensiunii electromotoare și a rezistenței interioare a unei surse", p: 201 },
        { id: "c5-lab2", titlu: "Lucrarea de laborator 2. Determinarea rezistivității unui conductor", p: 203, profil: "real" },
        { id: "c5-rezumat", titlu: "Rezumatul capitolului V" },
        { id: "c5-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 205, profil: "real" },
        { id: "c5-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", p: 206, profil: "uman" }
      ] },
    { nr: "VI", id: "c6", titlu: "Curentul electric în diferite medii", gata: true,
      teme: [
        { id: "6-1", nr: "6.1", titlu: "Curentul electric în metale", p: 221 },
        { id: "6-2", nr: "6.2", titlu: "Curentul electric în semiconductoare", p: 226 },
        { id: "6-3", nr: "6.3", titlu: "Curentul electric în electroliți", p: 233 },
        { id: "6-4", nr: "6.4", titlu: "Curentul electric în gaze. Aplicații", p: 236 },
        { id: "6-5", nr: "6.5", titlu: "Curentul electric în vid", p: 239 },
        { id: "6-6", nr: "6.6", titlu: "Legile lui Ohm și Joule în teoria electronică a metalelor", p: 245, ext: true },
        { id: "6-7", nr: "6.7", titlu: "Tranzistorul", p: 247, ext: true },
        { id: "6-8", nr: "6.8", titlu: "Legile lui Faraday", p: 250, ext: true },
        { id: "6-9", nr: "6.9", titlu: "Explicarea fenomenului de descărcare electrică în gaze", p: 252, ext: true }
      ],
      extra: [
        { id: "c6-rezumat", titlu: "Rezumatul capitolului VI" },
        { id: "c6-evaluare-r", titlu: "Evaluare sumativă. Profil real", p: 244, profil: "real" },
        { id: "c6-evaluare-u", titlu: "Evaluare sumativă. Profil umanist", profil: "uman" }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări, lucrări */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
