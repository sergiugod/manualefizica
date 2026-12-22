/* Table of contents of the interactive textbook (English version).
   Based on the textbook "Fizică. Manual pentru clasa a 11-a" (M. Marinciuc, S. Rusu, Știința, 2020). Topics with "real: true" are
   required only for the science profile; topics with "ext: true" are extension topics. Chapters with "gata: false" show as "in preparation". */
window.MANUAL = {
  titlu: "Physics · Year 11",
  manualUrl: "",
  sursa: "The textbook \"Fizică. Manual pentru clasa a 11-a\" (M. Marinciuc, S. Rusu, Știința publishing house, 2020), in Romanian",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "I", id: "c1", titlu: "Basic thermodynamic ideas. Kinetic theory of the ideal gas", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "Thermodynamic system. State variables", p: 8 },
        { id: "1-2", nr: "1.2", titlu: "Basic principles of kinetic theory. The discrete structure of matter", p: 10 },
        { id: "1-3", nr: "1.3", titlu: "Intermolecular forces. Kinetic models of the states of matter", p: 14, real: true },
        { id: "1-4", nr: "1.4", titlu: "Kinetic theory of the ideal gas", p: 16 },
        { id: "1-5", nr: "1.5", titlu: "Temperature. Temperature scales", p: 19 },
        { id: "1-6", nr: "1.6", titlu: "The equation of state of an ideal gas", p: 21 },
        { id: "1-7", nr: "1.7", titlu: "Simple transformations of an ideal gas", p: 24 },
        { id: "1-8", nr: "1.8", titlu: "Graphs of simple transformations and of sequences of transformations", p: 45, ext: true }
      ],
      extra: [
        { id: "c1-lab1", titlu: "Laboratory work 1. Studying the isothermal transformation", p: 37 },
        { id: "c1-lab2", titlu: "Laboratory work 2. Studying the isobaric transformation", p: 39, profil: "real" },
        { id: "c1-lab3", titlu: "Laboratory work 3. Studying the isochoric transformation", p: 40, profil: "real" },
        { id: "c1-rezumat", titlu: "Summary of chapter I" },
        { id: "c1-evaluare-r", titlu: "Summative assessment. Science profile", p: 42, profil: "real" },
        { id: "c1-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 43, profil: "uman" }
      ] },
    { nr: "II", id: "c2", titlu: "Foundations of thermodynamics", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "The internal energy of an ideal gas", p: 47 },
        { id: "2-2", nr: "2.2", titlu: "The work of a gas in thermodynamic processes", p: 50 },
        { id: "2-3", nr: "2.3", titlu: "Quantity of heat. Heat capacities", p: 54 },
        { id: "2-4", nr: "2.4", titlu: "The first law of thermodynamics and its use in different processes", p: 57 },
        { id: "2-5", nr: "2.5", titlu: "Calorimetry. The heat balance equation", p: 65, real: true },
        { id: "2-6", nr: "2.6", titlu: "Heat engines. Efficiency", p: 70 },
        { id: "2-7", nr: "2.7", titlu: "The Carnot cycle. The largest possible efficiency", p: 75 },
        { id: "2-8", nr: "2.8", titlu: "Heat engines and environmental protection", p: 78 },
        { id: "2-9", nr: "2.9", titlu: "Poisson's equation for the adiabatic process", p: 83, ext: true },
        { id: "2-10", nr: "2.10", titlu: "Refrigerators", p: 84, ext: true },
        { id: "2-11", nr: "2.11", titlu: "The second law of thermodynamics", p: 86, ext: true }
      ],
      extra: [
        { id: "c2-lab1", titlu: "Laboratory work. Determining the specific latent heat of fusion of ice", p: 69, profil: "real" },
        { id: "c2-rezumat", titlu: "Summary of chapter II" },
        { id: "c2-evaluare-r", titlu: "Summative assessment. Science profile", p: 81, profil: "real" },
        { id: "c2-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 82, profil: "uman" }
      ] },
    { nr: "III", id: "c3", titlu: "Liquids and solids. Phase changes", gata: true, real: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Structure and general properties of liquids", p: 91, real: true },
        { id: "3-2", nr: "3.2", titlu: "Surface phenomena", p: 92, real: true },
        { id: "3-3", nr: "3.3", titlu: "Structure and general properties of solids", p: 101, real: true },
        { id: "3-4", nr: "3.4", titlu: "Deformation of solids. Hooke's law", p: 106, real: true },
        { id: "3-5", nr: "3.5", titlu: "Thermal expansion of solids and liquids", p: 109, real: true },
        { id: "3-6", nr: "3.6", titlu: "Evaporation and condensation", p: 114, real: true },
        { id: "3-7", nr: "3.7", titlu: "Melting, solidification and sublimation", p: 125, real: true, ext: true }
      ],
      extra: [
        { id: "c3-lab1", titlu: "Laboratory work. Determining the surface tension coefficient of water", p: 96, profil: "real" },
        { id: "c3-rezumat", titlu: "Summary of Chapter III", profil: "real" },
        { id: "c3-evaluare-r", titlu: "Summative assessment. Science profile", p: 124, profil: "real" }
      ] },
    { nr: "IV", id: "c4", titlu: "Electrostatics", gata: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "Electric charges. Conservation of electric charge. Coulomb's law", p: 130 },
        { id: "4-2", nr: "4.2", titlu: "The electric field. Electric field strength", p: 136 },
        { id: "4-3", nr: "4.3", titlu: "Work of the electric field in moving a point charge. Electric potential", p: 142 },
        { id: "4-4", nr: "4.4", titlu: "Conductors in an electrostatic field", p: 148, real: true },
        { id: "4-5", nr: "4.5", titlu: "Dielectrics in an electrostatic field", p: 151, real: true },
        { id: "4-6", nr: "4.6", titlu: "Capacitance. Capacitors", p: 156 },
        { id: "4-7", nr: "4.7", titlu: "Energy of the electric field", p: 165 },
        { id: "4-8", nr: "4.8", titlu: "Equipotential surfaces", p: 175, ext: true },
        { id: "4-9", nr: "4.9", titlu: "Capacitance of an isolated conductor", p: 176, ext: true },
        { id: "4-10", nr: "4.10", titlu: "Motion of charged particles in a uniform electric field", p: 177, ext: true }
      ],
      extra: [
        { id: "c4-lab", titlu: "Laboratory work. Determining the capacitance of a capacitor", p: 170, profil: "real" },
        { id: "c4-rezumat", titlu: "Chapter summary" },
        { id: "c4-evaluare-r", titlu: "Summative assessment. Science profile", p: 172, profil: "real" },
        { id: "c4-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 173, profil: "uman" }
      ] },
    { nr: "V", id: "c5", titlu: "Electrokinetics", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "Electric current. Basic ideas", p: 182 },
        { id: "5-2", nr: "5.2", titlu: "Laws of steady electric current", p: 186 },
        { id: "5-3", nr: "5.3", titlu: "Digital measuring instruments, rules of use", p: 199 },
        { id: "5-4", nr: "5.4", titlu: "Branched electric circuits. Kirchhoff's rules", p: 208, ext: true },
        { id: "5-5", nr: "5.5", titlu: "Measuring current and voltage", p: 214, ext: true },
        { id: "5-6", nr: "5.6", titlu: "Electrical measuring instruments", p: 217, ext: true }
      ],
      extra: [
        { id: "c5-lab1", titlu: "Laboratory work 1. Determining the emf and the internal resistance of a source", p: 201 },
        { id: "c5-lab2", titlu: "Laboratory work 2. Determining the resistivity of a conductor", p: 203, profil: "real" },
        { id: "c5-rezumat", titlu: "Summary of chapter V" },
        { id: "c5-evaluare-r", titlu: "Summative assessment. Science profile", p: 205, profil: "real" },
        { id: "c5-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 206, profil: "uman" }
      ] },
    { nr: "VI", id: "c6", titlu: "Electric current in different media", gata: true,
      teme: [
        { id: "6-1", nr: "6.1", titlu: "Electric current in metals", p: 221 },
        { id: "6-2", nr: "6.2", titlu: "Electric current in semiconductors", p: 226 },
        { id: "6-3", nr: "6.3", titlu: "Electric current in electrolytes", p: 233 },
        { id: "6-4", nr: "6.4", titlu: "Electric current in gases. Applications", p: 236 },
        { id: "6-5", nr: "6.5", titlu: "Electric current in vacuum", p: 239 },
        { id: "6-6", nr: "6.6", titlu: "Ohm's and Joule's laws in the electron theory of metals", p: 245, ext: true },
        { id: "6-7", nr: "6.7", titlu: "The transistor", p: 247, ext: true },
        { id: "6-8", nr: "6.8", titlu: "Faraday's laws", p: 250, ext: true },
        { id: "6-9", nr: "6.9", titlu: "Explaining the electric discharge in gases", p: 252, ext: true }
      ],
      extra: [
        { id: "c6-rezumat", titlu: "Summary of chapter VI" },
        { id: "c6-evaluare-r", titlu: "Summative assessment. Science profile", p: 244, profil: "real" },
        { id: "c6-evaluare-u", titlu: "Summative assessment. Humanities profile", profil: "uman" }
      ] }
  ],
  teme: {},      /* conținutul temelor, completat de continut/capN.js */
  pagini: {}     /* rezumate, evaluări, lucrări */
};
/* Fracție scrisă pe două rânduri, în formule */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
