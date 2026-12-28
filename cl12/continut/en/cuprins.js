/* Table of contents of the interactive textbook (English version).
   Based on the textbook "Fizică. Astronomie. Manual pentru clasa a XII-a" (M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, Știința, 2017).
   Topics with "real: true" (marked * in the textbook) are compulsory only for the science profile.
   Chapters with "gata: false" are shown as "in preparation". */
window.MANUAL = {
  titlu: "Physics · Grade 12",
  manualUrl: "",
  sursa: "The textbook \"Fizică. Astronomie. Manual pentru clasa a XII-a\" (M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, Știința Publishing, 2017), in Romanian",
  autor: "Sergiu Godovaniuc",
  pin: "2026",
  capitole: [
    { nr: "1", id: "c1", titlu: "Electromagnetism", gata: true,
      teme: [
        { id: "1-1", nr: "1.1", titlu: "The magnetic field. Magnetic field lines", p: 5 },
        { id: "1-2", nr: "1.2", titlu: "Magnetic induction. The electromagnetic force", p: 7 },
        { id: "1-3", nr: "1.3", titlu: "The action of the magnetic field on moving charges. The Lorentz force", p: 9 },
        { id: "1-4", nr: "1.4", titlu: "The motion of charged particles in a magnetic field", p: 11 },
        { id: "1-5", nr: "1.5", titlu: "Magnetic properties of matter. Relative permeability", p: 13, real: true },
        { id: "1-6", nr: "1.6", titlu: "Electromagnetic induction", p: 15 },
        { id: "1-7", nr: "1.7", titlu: "Self-induction. The inductance of a circuit", p: 21 },
        { id: "1-8", nr: "1.8", titlu: "The energy of the magnetic field", p: 23 }
      ],
      extra: [
        { id: "c1-lab2", titlu: "Laboratory work. The magnetic field of a straight conductor", profil: "real" },
        { id: "c1-lab", titlu: "Laboratory work. Studying the action of the magnetic field on an electric current", p: 9, profil: "real" },
        { id: "c1-rezumat", titlu: "Chapter 1 summary" },
        { id: "c1-evaluare-r", titlu: "Summative assessment. Science profile", p: 165, profil: "real" },
        { id: "c1-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 164, profil: "uman" }
      ] },
    { nr: "2", id: "c2", titlu: "Alternating current", gata: true,
      teme: [
        { id: "2-1", nr: "2.1", titlu: "Generating an alternating emf", p: 24 },
        { id: "2-2", nr: "2.2", titlu: "Effective values of alternating current and voltage", p: 26 },
        { id: "2-3", nr: "2.3", titlu: "Alternating current circuits", p: 27, real: true },
        { id: "2-4", nr: "2.4", titlu: "Power in an alternating current circuit", p: 35, real: true },
        { id: "2-5", nr: "2.5", titlu: "Transmitting electric energy over long distances", p: 38 }
      ],
      extra: [
        { id: "c2-lab1", titlu: "Laboratory work. The capacitance of a capacitor in alternating current", profil: "real" },
        { id: "c2-lab2", titlu: "Laboratory work. Studying how a transformer works" },
        { id: "c2-rezumat", titlu: "Chapter 2 summary" },
        { id: "c2-evaluare-r", titlu: "Summative assessment. Science profile", p: 165, profil: "real" },
        { id: "c2-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 166, profil: "uman" }
      ] },
    { nr: "3", id: "c3", titlu: "Electromagnetic oscillations and waves", gata: true,
      teme: [
        { id: "3-1", nr: "3.1", titlu: "Electromagnetic oscillations", p: 42 },
        { id: "3-2", nr: "3.2", titlu: "The electromagnetic field", p: 45, real: true },
        { id: "3-3", nr: "3.3", titlu: "Electromagnetic waves", p: 47 },
        { id: "3-4", nr: "3.4", titlu: "The classification of electromagnetic waves", p: 49 },
        { id: "3-5", nr: "3.5", titlu: "Communication by electromagnetic waves", p: 50 },
        { id: "3-6", nr: "3.6", titlu: "How ideas about the nature of light developed", p: 52 },
        { id: "3-7", nr: "3.7", titlu: "Interference of light", p: 53 },
        { id: "3-8", nr: "3.8", titlu: "Diffraction of light", p: 60 },
        { id: "3-9", nr: "3.9", titlu: "Polarisation of light", p: 65, real: true },
        { id: "3-10", nr: "3.10", titlu: "Scattering of light", p: 68, real: true }
      ],
      extra: [
        { id: "c3-lab1", titlu: "Laboratory work. Determining the wavelength of light with a diffraction grating", p: 64 },
        { id: "c3-lab2", titlu: "Laboratory work. The diameter of a thin wire by diffraction of light", profil: "real" },
        { id: "c3-rezumat", titlu: "Chapter 3 summary" },
        { id: "c3-evaluare-r", titlu: "Summative assessment. Science profile", p: 165, profil: "real" },
        { id: "c3-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 166, profil: "uman" }
      ] },
    { nr: "4", id: "c4", titlu: "Elements of special relativity", gata: true, real: true,
      teme: [
        { id: "4-1", nr: "4.1", titlu: "The principle of relativity in physics. Einstein's postulates", p: 69, real: true },
        { id: "4-2", nr: "4.2", titlu: "Space and time in special relativity", p: 71, real: true },
        { id: "4-3", nr: "4.3", titlu: "The Lorentz transformations and their consequences", p: 75, real: true },
        { id: "4-4", nr: "4.4", titlu: "Basics of relativistic dynamics", p: 77, real: true }
      ],
      extra: [
        { id: "c4-rezumat", titlu: "Chapter 4 summary", profil: "real" },
        { id: "c4-evaluare-r", titlu: "Summative assessment. Science profile", p: 166, profil: "real" }
      ] },
    { nr: "5", id: "c5", titlu: "Elements of quantum physics", gata: true,
      teme: [
        { id: "5-1", nr: "5.1", titlu: "Thermal radiation. The quantum hypothesis", p: 79 },
        { id: "5-2", nr: "5.2", titlu: "The external photoelectric effect", p: 81 },
        { id: "5-3", nr: "5.3", titlu: "Light pressure", p: 86, real: true },
        { id: "5-4", nr: "5.4", titlu: "Wave properties of microparticles. Wave–particle duality", p: 88, real: true }
      ],
      extra: [
        { id: "c5-rezumat", titlu: "Chapter 5 summary" },
        { id: "c5-evaluare-r", titlu: "Summative assessment. Science profile", p: 166, profil: "real" },
        { id: "c5-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 167, profil: "uman" }
      ] },
    { nr: "6", id: "c6", titlu: "Elements of atomic physics", gata: true,
      teme: [
        { id: "6-1", nr: "6.1", titlu: "Phenomena that show the composite structure of the atom", p: 91 },
        { id: "6-2", nr: "6.2", titlu: "Rutherford's experiment. The planetary model of the atom", p: 93 },
        { id: "6-3", nr: "6.3", titlu: "Bohr's model of the atom", p: 95 },
        { id: "6-4", nr: "6.4", titlu: "Stimulated emission of radiation. The laser", p: 99, real: true }
      ],
      extra: [
        { id: "c6-rezumat", titlu: "Chapter 6 summary" },
        { id: "c6-evaluare-r", titlu: "Summative assessment. Science profile", p: 167, profil: "real" },
        { id: "c6-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 167, profil: "uman" }
      ] },
    { nr: "7", id: "c7", titlu: "Elements of nuclear physics. Elementary particles", gata: true,
      teme: [
        { id: "7-1", nr: "7.1", titlu: "The atomic nucleus: physical characteristics and structure", p: 102 },
        { id: "7-2", nr: "7.2", titlu: "Nuclear forces. The binding energy of the nucleus", p: 105, real: true },
        { id: "7-3", nr: "7.3", titlu: "Radioactivity", p: 107 },
        { id: "7-4", nr: "7.4", titlu: "Nuclear reactions", p: 111, real: true },
        { id: "7-5", nr: "7.5", titlu: "Ionising radiation detectors", p: 115, real: true },
        { id: "7-6", nr: "7.6", titlu: "The biological effect of nuclear radiation", p: 118, real: true },
        { id: "7-7", nr: "7.7", titlu: "Elementary particles", p: 119, real: true },
        { id: "7-8", nr: "7.8", titlu: "Fundamental interactions. Classification of elementary particles", p: 121, real: true }
      ],
      extra: [
        { id: "c7-lab", titlu: "Laboratory work. Studying the tracks of charged particles", p: 116, profil: "real" },
        { id: "c7-rezumat", titlu: "Chapter 7 summary" },
        { id: "c7-evaluare-r", titlu: "Summative assessment. Science profile", p: 167, profil: "real" },
        { id: "c7-evaluare-u", titlu: "Summative assessment. Humanities profile", p: 167, profil: "uman" }
      ] },
    { nr: "8", id: "c8", titlu: "Elements of astronomy", gata: true,
      teme: [
        { id: "8-1", nr: "8.1", titlu: "Astronomy among the physical sciences", p: 123 },
        { id: "8-2", nr: "8.2", titlu: "Elements of practical astronomy", p: 125 },
        { id: "8-3", nr: "8.3", titlu: "The Solar System", p: 135 },
        { id: "8-4", nr: "8.4", titlu: "Elements of celestial mechanics", p: 146 },
        { id: "8-5", nr: "8.5", titlu: "The Sun", p: 149 },
        { id: "8-6", nr: "8.6", titlu: "The stars", p: 151 },
        { id: "8-7", nr: "8.7", titlu: "Basics of cosmology", p: 154 }
      ],
      extra: [
        { id: "c8-rezumat", titlu: "Chapter 8 summary" },
        { id: "c8-evaluare-r", titlu: "Summative assessment. Science profile", profil: "real" },
        { id: "c8-evaluare-u", titlu: "Summative assessment. Humanities profile", profil: "uman" }
      ] },
    { nr: "9", id: "c9", titlu: "The scientific picture of the world", gata: true,
      teme: [
        { id: "9-1", nr: "9.1", titlu: "Stages in the development of the physical picture of the world", p: 158 },
        { id: "9-2", nr: "9.2", titlu: "Astronomy and the scientific view of the world", p: 161 }
      ],
      extra: [
        { id: "c9-rezumat", titlu: "Chapter 9 summary" },
        { id: "c9-evaluare-r", titlu: "Summative assessment. Science profile", profil: "real" },
        { id: "c9-evaluare-u", titlu: "Summative assessment. Humanities profile", profil: "uman" }
      ] }
  ],
  teme: {},      /* topic content, filled in by continut/en/capN.js */
  pagini: {}     /* summaries, assessments, labs */
};
/* A fraction written on two lines, in formulas */
window.F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
