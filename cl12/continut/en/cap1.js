/* Capitolul 1. Electromagnetismul (clasa a XII-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, 2017).
   Marcajul profilului: real: true pe o temă, un bloc, o întrebare sau o problemă înseamnă „doar pentru profilul real” (în manual: *).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 1,6·10⁻¹⁹ C
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const EL = s("1.6", -19, "C"), MEL = s("9.1", -31, "kg"), MPR = s("1.67", -27, "kg");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "A compass points north, a fridge magnet holds a sheet of paper, and a wire carrying a current turns a nearby magnetic needle. You will review what magnets and their poles are, and learn how a magnetic field is drawn with lines and how to find the direction of the lines around an electric current.",
  invata: [
    { t: "p", h: `Bodies that attract iron are called <span class="gl" data-d="Bodies that attract iron; they can be natural (magnetite) or artificial (magnetised steel).">magnets</span>. The regions of a magnet where the attraction is strongest are the <b>magnetic poles</b>. A magnet always has two poles, which cannot be separated: if we break a magnet, each piece becomes a new magnet with two poles.` },
    { t: "p", h: `A small magnet that can rotate freely about a vertical axis is called a <b>magnetic needle</b>. It sets itself roughly along the south–north direction of the Earth. The pole of the needle pointing to geographic north is the <b>north</b> pole (N), the other is the <b>south</b> pole (S). The compass is based on this property.` },
    { t: "def", titlu: "Interaction of magnetic poles", h: `<p>Like magnetic poles <b>repel</b>, and <b>unlike poles attract</b>.</p><p>The north pole of the needle points to geographic north, so it is attracted by a south pole: in the region of the geographic North Pole lies the Earth's <b>south geomagnetic pole</b>, and near the geographic South Pole lies the north geomagnetic pole.</p>` },
    { t: "p", h: `Magnets interact without touching. The magnetic interaction is transmitted through the <span class="gl" data-d="A form of matter through which the interaction between magnets, currents and moving charged particles is transmitted.">magnetic field</span> that exists around magnets. The magnetic field is explored with magnetic needles, and to obtain its picture we draw <b>magnetic field lines</b>. The picture of the lines can be seen by sprinkling iron filings on a sheet placed over the magnet.` },
    { t: "def", titlu: "Magnetic field lines", h: `<p><b>Magnetic field lines</b> are lines drawn so that the tangent at any of their points coincides with the direction of a magnetic needle placed at that point. The direction of the line is the direction in which the north pole of the needle points.</p><p>Outside the magnet the lines leave the north pole and enter the south pole. Where the field is stronger, the lines are denser.</p>` },
    { t: "fig", id: "magnetBara", cap: "Field lines of a bar magnet.",
      pts: [
        { x: 50, y: 50, t: "The bar magnet", d: "The north pole (red) and the south pole (blue) are at the ends of the bar.", k: ["mag"] },
        { x: 50, y: 13, t: "Lines outside", d: "They leave the north pole, go around the magnet and enter the south pole.", k: ["linii"] },
        { x: 78.8, y: 43.1, t: "Lines inside", d: "Inside the magnet the lines run from the south pole to the north pole, so every line is closed.", k: ["int"] },
        { x: 85, y: 50, t: "Magnetic needles", d: "Each needle sets itself tangent to the field line, and the red tip (the north pole) shows the direction of the line.", k: ["bus"] }
      ] },
    { t: "sim", nume: "campMagnet" },
    { t: "stop", q: "A magnetic needle is above the middle of a bar magnet lying horizontally. Towards which end of the bar does the north pole of the needle point?",
      opt: ["Towards the north pole of the bar", "Towards the south pole of the bar", "Vertically upwards", "The needle does not orient itself"], c: 1,
      ex: "Above the bar the lines run from the north pole to the south pole, and the north pole of the needle shows the direction of the lines.", indiciu: "The lines leave pole N and enter pole S." },
    { t: "p", h: `In 1820 the Danish physicist Hans Christian Oersted noticed that a current-carrying conductor turns a magnetic needle placed next to it. <b>Oersted's experiment</b> showed that a magnetic field exists around a current-carrying conductor. A current is the ordered motion of charged particles, so <b>the sources of the magnetic field are moving charged particles</b>. Charged particles at rest create only an electric field.` },
    { t: "p", h: `If we pass a vertical conductor through a hole in a horizontal sheet of cardboard and place small magnetic needles on the cardboard, the needles line up along circles when the current flows. The field lines of a straight conductor are <b>circles</b> lying in planes perpendicular to the conductor, centred on the conductor.` },
    { t: "fig", id: "firB12", cap: "Magnetic field of a straight conductor and the corkscrew rule.",
      pts: [
        { x: 28, y: 12, t: "The conductor", d: "The current in it flows upwards; the black arrow shows the direction of the current.", k: ["fir"] },
        { x: 10, y: 50, t: "The field lines", d: "They are circles centred on the conductor; farther from the conductor the field is weaker.", k: ["linii", "carton"] },
        { x: 42, y: 58, t: "Magnetic needles", d: "They set themselves tangent to the circles; when the current is reversed, the needles turn around.", k: ["bus"] },
        { x: 80, y: 74, t: "The corkscrew rule", d: "The corkscrew advances in the direction of the current, and its handle turns in the direction of the field lines.", k: ["regula"] }
      ] },
    { t: "def", titlu: "The corkscrew rule", h: `<p><b>For a straight conductor:</b> we turn a right-handed corkscrew so that it advances in the direction of the current; the direction in which the handle turns shows the direction of the magnetic lines.</p><p><b>For a loop or a solenoid:</b> we turn the handle of the corkscrew in the direction of the current in the turns; the direction in which the corkscrew moves shows the direction of the magnetic lines inside.</p>` },
    { t: "sim", nume: "campB" },
    { t: "p", h: `Magnetic lines are <b>closed lines</b>: they have neither a beginning nor an end. In this they differ from the lines of the electrostatic field, which start on positive charges and end on negative ones. The comparison shows that there are no separate "magnetic charges" in nature similar to electric charges.` },
    { t: "p", h: `The field of a current loop (a circular current) resembles the field of a short magnet. A long coil with closely spaced turns is called a <span class="gl" data-d="A long coil whose turns are placed close to one another.">solenoid</span>. The field of a solenoid resembles that of a bar magnet, and inside it the lines are parallel and equally spaced: there the field is <b>uniform</b>.` },
    { t: "fig", id: "solenoid", cap: "Magnetic field of a current-carrying solenoid.",
      pts: [
        { x: 50, y: 50, t: "The turns", d: "On the front side of the turns the current flows downwards (red arrows).", k: ["spire"] },
        { x: 70, y: 46, t: "Inside", d: "The lines are parallel and equally spaced: the field is uniform. The corkscrew rule shows that here the lines point to the right.", k: ["int"] },
        { x: 50, y: 8, t: "Outside", d: "The lines leave the right end and enter the left end, as with a bar magnet.", k: ["ext"] },
        { x: 78.2, y: 52, t: "The poles", d: "The end from which the lines leave is the north pole, the other is the south pole.", k: ["poli"] }
      ] },
    { t: "stop", q: "How do the poles of a solenoid change if we reverse the current in its turns?",
      opt: ["They stay the same", "The poles swap places", "They disappear", "Four poles appear"], c: 1,
      ex: "The direction of the lines inside changes together with the direction of the current (corkscrew rule), so the north pole moves to the other end.", indiciu: "Apply the corkscrew rule to the current in the opposite direction." },
    { t: "ist", imgs: [["img/savant-oersted.webp", "Hans Christian Oersted, after a portrait by C. W. Eckersberg, 1822"], ["img/savant-ampere.webp", "André-Marie Ampère, oil portrait, about 1807"]], titlu: "Hans Christian Oersted and André-Marie Ampère", h: "Oersted (1777–1851) discovered in 1820 the action of an electric current on a magnetic needle. In the same year Ampère (1775–1836) showed that a current loop behaves like a short magnet and explained the magnetic properties of substances by circular currents inside them." },
    { t: "ext", titlu: "For the curious", h: "Ampère suggested that the Earth's magnetism is due to circular currents inside the planet. Today it is believed that these currents exist in the Earth's metallic core. The geomagnetic poles do not coincide with the geographic ones and slowly shift over time." },
    { t: "p", uz: 1, h: `<b>From everyday life: magnets we use every day</b> <table class="tab"><tr><th>Where</th><th>Which magnet it has</th><th>What it is for</th></tr><tr><td>The fridge door</td><td>a magnetic strip in the seal</td><td>it keeps the door pressed against the frame</td></tr><tr><td>A phone</td><td>a magnetic sensor and small magnets in the loudspeaker</td><td>the compass in the maps app and the sound</td></tr><tr><td>A scrap-iron crane</td><td>an electromagnet</td><td>it lifts the iron while the current flows and drops it when the current stops</td></tr><tr><td>A door bell</td><td>an electromagnet</td><td>it attracts the hammer that strikes the bell</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the compass and the magnetic case", enunt: `The horizontal component of the Earth's field is 20&nbsp;μT, towards the north. The magnet in a phone case creates a horizontal field of 60&nbsp;μT towards the south at the sensor. What field does the sensor measure and what does the compass show?`,
      seDa: [`<i>B</i><sub>1</sub> = 20&nbsp;μT (north)`, `<i>B</i><sub>2</sub> = 60&nbsp;μT (south)`], si: [`<i>B</i><sub>1</sub> = 2·10<sup>−5</sup>&nbsp;T`, `<i>B</i><sub>2</sub> = 6·10<sup>−5</sup>&nbsp;T`],
      pasi: [`The fields have opposite directions, so they are subtracted: ${q("B")} = <i>B</i><sub>2</sub> − <i>B</i><sub>1</sub> = 4·10<sup>−5</sup>&nbsp;T, towards the south`, `The compass shows north in exactly the opposite direction. That is why the magnetic case is taken off when the compass is used.`], r: `${q("B")} = 40&nbsp;μT towards the south; the compass is wrong by 180°` },
    { t: "exemplu", titlu: "Solved problem: the compass near a cable", enunt: `A direct-current cable creates a horizontal field of 15&nbsp;μT towards the east at a compass. The horizontal component of the Earth's field is 20&nbsp;μT towards the north. By what angle does the needle deviate?`,
      seDa: [`<i>B</i><sub>1</sub> = 20&nbsp;μT (north)`, `<i>B</i><sub>2</sub> = 15&nbsp;μT (east)`], si: [`<i>B</i><sub>1</sub> = 2·10<sup>−5</sup>&nbsp;T`, `<i>B</i><sub>2</sub> = 1.5·10<sup>−5</sup>&nbsp;T`],
      pasi: [`The fields are perpendicular: ${q("B")}² = <i>B</i><sub>1</sub>² + <i>B</i><sub>2</sub>² = 20² + 15² = 625&nbsp;(μT)², so ${q("B")} = 25&nbsp;μT`, `tan <i>α</i> = ${fr(`<i>B</i><sub>2</sub>`, `<i>B</i><sub>1</sub>`)} = ${fr(`15`, `20`)} = 0.75; <i>α</i> ≈ 37°`], r: `the needle deviates by about 37° towards the east; ${q("B")} = 25&nbsp;μT` },
    { t: "ret", titlu: "Remember", h: `<p>Like poles repel, unlike poles attract. The magnetic field is represented by closed lines; outside the magnet they leave pole N and enter pole S.</p><p>The sources of the magnetic field are moving charged particles (currents). The direction of the lines around a current is found with the corkscrew rule.</p>` },
    { t: "marimi", lista: ["I", "B"] },
    { t: "concepte", lista: ["magnets", "magnetic poles", "magnetic needle", "magnetic field", "magnetic field lines", "Oersted's experiment", "corkscrew rule", "solenoid", "uniform"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How do the north poles of two magnets brought close to each other interact?", opt: ["They attract", "They repel", "They do not interact", "They attract only in a vacuum"], c: 1, ex: "Like poles repel." },
    { id: "q2", tip: "af", text: "If we break a bar magnet in two, we get a separate north pole and a separate south pole.", c: false, ex: "False. Each piece becomes a magnet with two poles; the poles cannot be separated." },
    { id: "q3", tip: "unic", text: "Which magnetic pole lies in the region of the Earth's geographic North Pole?", opt: ["The north geomagnetic pole", "The south geomagnetic pole", "No pole", "Both poles"], c: 1, ex: "The north pole of the needle points to geographic north, so it is attracted by a south geomagnetic pole." },
    { id: "q4", tip: "mult", text: "Which of the bodies below create a magnetic field?", opt: ["A permanent magnet", "A current-carrying conductor", "A moving electron", "A charged sphere at rest"], c: [0, 1, 2], ex: "The magnetic field is created by moving charged particles and by magnets; a charge at rest creates only an electric field." },
    { id: "q5", tip: "af", text: "Magnetic field lines are closed lines.", c: true, ex: "True. Inside the magnet they continue from pole S to pole N." },
    { id: "q6", tip: "unic", text: "What did Oersted's experiment prove?", opt: ["That like charges repel", "That a magnetic field exists around a current-carrying conductor", "That magnets attract iron", "That light is a wave"], c: 1, ex: "The current turned the magnetic needle placed next to the conductor." },
    { id: "q7", tip: "unic", text: "In a vertical conductor the current flows from bottom to top. How are the magnetic field lines directed, viewed from above?", opt: ["Clockwise", "Anticlockwise", "Radially, away from the conductor", "Parallel to the conductor"], c: 1, ex: "A corkscrew advancing upwards turns anticlockwise, viewed from above." },
    { id: "q8", tip: "comp", text: "Inside a long solenoid the lines are parallel and equally spaced, so the magnetic field there is ___ .", c: ["uniform", "homogeneous"], ex: "A uniform field has the same value and the same direction at all points." },
    { id: "q9", tip: "pot", text: "Match the notion with its role.", st: ["The north pole of the magnetic needle", "The corkscrew rule", "The density of the field lines", "Iron filings"], dr: ["shows how strong the field is", "make the picture of the lines visible", "shows the direction of the field lines", "gives the direction of the lines around a current"], c: [2, 3, 0, 1], ex: "The needle shows the direction of the lines; the corkscrew rule links the direction of the current with the direction of the lines; where the lines are dense, the field is strong." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In the picture of a magnet's field, 12 lines pass through each centimetre near the pole, and 3 lines per centimetre at a point farther away. How many times stronger is the field near the pole?",
      cer: [{ l: "k", u: "ori", v: 4 }], indiciu: "The value of the field is proportional to the density of the lines.",
      rez: { seDa: ["near the pole: 12 lines/cm", "far away: 3 lines/cm"], si: ["no conversions are needed"], pasi: ["The field is proportional to the density of the lines: k = 12 : 3 = 4"], r: "the field near the pole is 4 times stronger" } },
    { id: "p2", nivel: 1, text: `The horizontal component of the Earth's magnetic field has the induction ${sb("B", "P")} = 20&nbsp;μT and points north. A conductor creates at the place of the needle a horizontal field of 20&nbsp;μT pointing east. Through what angle does the needle turn away from north?`,
      cer: [{ l: "φ", u: "°", v: 45 }], indiciu: "The needle sets itself along the resultant field; tan φ = B/B_P.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT (north)`, `${q("B")} = 20&nbsp;μT (east)`], si: ["the ratio does not depend on the units"], pasi: [`tan φ = ${fr(q("B"), sb("B", "P"))} = ${fr("20", "20")} = 1 ⇒ φ = 45°`], r: "φ = 45°, towards east" } },
    { id: "p3", nivel: 2, text: `Under the conditions of the previous problem, determine the induction of the resultant magnetic field at the place of the needle.`,
      cer: [{ l: sb("B", "res"), u: "μT", v: 28.28 }], indiciu: "The two fields are perpendicular: apply Pythagoras' theorem.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT`, `${q("B")} = 20&nbsp;μT`, "the fields are perpendicular"], si: ["we can work in μT"], pasi: [`${sb("B", "res")} = ${rad(`${sb("B", "P")}<sup>2</sup> + ${q("B")}<sup>2</sup>`)} = ${rad("20<sup>2</sup> + 20<sup>2</sup>")}&nbsp;μT ≈ 28.3&nbsp;μT`], r: `${sb("B", "res")} ≈ 28.3&nbsp;μT` } },
    { id: "p4", nivel: 2, text: `The conductor creates at the place of the needle a horizontal field of 11.5&nbsp;μT pointing east, and ${sb("B", "P")} = 20&nbsp;μT north. Through what angle does the needle turn?`,
      cer: [{ l: "φ", u: "°", v: 29.9 }], indiciu: "tan φ = B/B_P.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT`, `${q("B")} = 11.5&nbsp;μT`], si: ["the ratio does not depend on the units"], pasi: [`tan φ = ${fr("11.5", "20")} = 0.575 ⇒ φ ≈ 29.9° ≈ 30°`], r: "φ ≈ 30°" } },
    { id: "p5", nivel: 2, text: `When the current flows, the magnetic needle under the conductor turns 60° away from north. The horizontal component of the Earth's field is ${sb("B", "P")} = 20&nbsp;μT. What is the induction of the field created by the conductor (perpendicular to the meridian) at the place of the needle?`,
      cer: [{ l: q("B"), u: "μT", v: 34.64 }], indiciu: "From tan φ = B/B_P it follows that B = B_P · tan φ.",
      rez: { seDa: ["φ = 60°", `${sb("B", "P")} = 20&nbsp;μT`], si: ["we can work in μT"], pasi: [`${q("B")} = ${sb("B", "P")} · tan φ = 20 × tan 60° = 20 × 1.732&nbsp;μT ≈ 34.6&nbsp;μT`], r: `${q("B")} ≈ 34.6&nbsp;μT` } },
    { id: "p6", nivel: 3, text: "At a point, two magnets create perpendicular horizontal fields: the first of 30&nbsp;μT towards east, the second of 40&nbsp;μT towards north. Determine the induction of the resultant field and the angle it makes with north.",
      cer: [{ l: sb("B", "res"), u: "μT", v: 50 }, { l: "φ", u: "°", v: 36.87 }], indiciu: "The fields add as vectors; tan φ = 30/40.",
      rez: { seDa: [`${sb("B", "1")} = 30&nbsp;μT (east)`, `${sb("B", "2")} = 40&nbsp;μT (north)`], si: ["we can work in μT"], pasi: [`${sb("B", "res")} = ${rad("30<sup>2</sup> + 40<sup>2</sup>")}&nbsp;μT = ${rad("2500")}&nbsp;μT = 50&nbsp;μT`, `tan φ = ${fr("30", "40")} = 0.75 ⇒ φ ≈ 36.9°`], r: `${sb("B", "res")} = 50&nbsp;μT, at ≈ 36.9° from north, towards east` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "The electric motor, the loudspeaker and measuring instruments work because a magnetic field pushes a current-carrying conductor. You will learn how this force is measured, how magnetic induction is defined and how the direction of the force is found with the left-hand rule.",
  invata: [
    { t: "p", h: `The gravitational field is explored with a test body of mass ${q("m")}, and the electric field with a test charge ${q("q0")}. The magnetic field acts on current-carrying conductors, so the "test body" is a straight segment of a conductor, called a <span class="gl" data-d="A straight segment of a conductor, characterised by the product of the current and the length of the segment, Il.">current element</span>, characterised by the product ${q("I")}${q("lcd")}.` },
    { t: "p", h: `<b>The experiment.</b> From a sensitive spring balance we hang a frame with several turns whose lower side lies between the poles of horseshoe magnets. When a current flows through the frame, the balance shows more or less than the weight of the frame, depending on the direction of the current: a force acts on the side of the frame, called the <b>electromagnetic force</b>. The experiment shows that the force grows in proportion to ${q("I")} and to ${q("lcd")} (two magnets give twice the force) and decreases when we turn the magnets, reducing the angle between the conductor and the field lines.` },
    { t: "sim", nume: "fortaEM" },
    { t: "p", h: `The force is <b>maximum</b> when the conductor is perpendicular to the magnetic lines and is <b>zero</b> when the conductor lies along the lines. At the same place in the field the ratio of the maximum force to the product ${q("I")}${q("lcd")} stays constant: it characterises the field.` },
    { t: "def", titlu: "Magnetic induction", h: `<p><b>Magnetic induction</b> ${q("B")} is the vector physical quantity whose magnitude equals the ratio of the maximum force exerted by a uniform magnetic field on a straight segment of a conductor to the product of the current and the length of that segment.</p><p>The SI unit is the <b>tesla</b> (T): 1&nbsp;T = 1&nbsp;N/(A·m). One tesla is the induction of a uniform field that acts with a maximum force of 1&nbsp;N on a 1&nbsp;m segment of a conductor carrying a current of 1&nbsp;A.</p>` },
    { t: "fbox", titlu: "of the magnetic induction", f: `${q("B")} = ${fr(q("Fmax"), `${q("I")} · ${q("lcd")}`)}`, q: ["B", "Fmax", "I", "lcd"], forme: { Fmax: `${q("Fmax")} = ${q("I")} · ${q("lcd")} · ${q("B")}`, I: `${q("I")} = ${fr(q("Fmax"), `${q("lcd")} · ${q("B")}`)}` } },
    { t: "p", h: `The direction of the vector ${q("B")} is given by the S → N direction of a magnetic needle placed at that point. The vector ${q("B")} is tangent to the magnetic line, which is why the lines are also called <b>induction lines</b>. A field with closed lines is called a <span class="gl" data-d="A field whose lines are closed; the magnetic field is such a field.">vortex field</span>. A field at every point of which ${q("B")} is the same is called a <b>uniform field</b>.` },
    { t: "fig", id: "fortaEM", cap: "The electromagnetic force: the conductor perpendicular to the lines (a) and the conductor at angle α (b).",
      pts: [
        { x: 23.1, y: 13.3, t: "The induction B", d: "The × signs show that the field lines go into the drawing, perpendicular to it.", k: ["B"] },
        { x: 11.8, y: 87.2, t: "The conductor and the current", d: "The conductor is perpendicular to the induction lines, so the force is maximum: Fmax = IlB.", k: ["I"] },
        { x: 22.8, y: 43.9, t: "The electromagnetic force", d: "It is perpendicular both to the conductor and to the vector B.", k: ["F"] },
        { x: 63.6, y: 52, t: "The components of B", d: "The component parallel to the conductor has no effect; the force is given only by the perpendicular component B⊥ = B sin α.", k: ["Bc", "comp"] },
        { x: 87.9, y: 41.4, t: "The force in case (b)", d: "It is perpendicular to the plane of the drawing (it comes out of the drawing).", k: ["Fo"] }
      ] },
    { t: "def", titlu: "The electromagnetic force", h: `<p>On the segment of conductor of length ${q("lcd")}, carrying the current ${q("I")} and placed in the uniform field of induction ${q("B")}, the electromagnetic force acts:</p><p style="text-align:center">${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")},</p><p>where ${q("alfa")} is the angle between the direction of the current and the vector ${q("B")}. The force is perpendicular both to the conductor and to the vector ${q("B")}.</p>` },
    { t: "fbox", titlu: "of the electromagnetic force", f: `${q("Fem")} = ${q("I")} · ${q("lcd")} · ${q("B")} · sin ${q("alfa")}`, q: ["Fem", "I", "lcd", "B", "alfa"], forme: { B: `${q("B")} = ${fr(q("Fem"), `${q("I")} · ${q("lcd")} · sin ${q("alfa")}`)}`, I: `${q("I")} = ${fr(q("Fem"), `${q("lcd")} · ${q("B")} · sin ${q("alfa")}`)}` }, nota: "For α = 90° the force is maximum; for α = 0° or 180° the force is zero." },
    { t: "def", titlu: "The left-hand rule", h: `<p>We place the left hand so that the induction lines (the component ${sb("B", "⊥")}) enter the palm perpendicularly and the four outstretched fingers point in the direction of the current. Then the thumb, held out at a right angle, shows the direction of the electromagnetic force.</p><p>The rule was stated by the English physicist John A. Fleming (1849–1945).</p>` },
    { t: "fig", id: "manaStanga12", cap: "The left-hand rule for the electromagnetic force.",
      pts: [
        { x: 22.3, y: 43.7, t: "The induction lines", d: "They enter the palm perpendicularly.", k: ["B"] },
        { x: 74.4, y: 66, t: "The four fingers", d: "They show the direction of the current in the conductor.", k: ["I"] },
        { x: 57, y: 27, t: "The thumb", d: "It shows the direction of the electromagnetic force.", k: ["F"] }
      ] },
    { t: "stop", q: "A current-carrying conductor is placed along the lines of a uniform magnetic field. What force acts on it?",
      opt: ["The maximum force IlB", "Half of the maximum force", "The force is zero", "It depends on the direction of the current"], c: 2,
      ex: "For α = 0°, sin α = 0, so Fm = 0.", indiciu: "Think about the value of sin α." },
    { t: "exemplu", enunt: "A conductor makes an angle of 30° with the lines of a magnetic field of induction 0.8&nbsp;T. A current of 1.2&nbsp;A flows through it. What force acts on a 75&nbsp;cm segment of the conductor?",
      seDa: [`${q("B")} = 0.8&nbsp;T`, `${q("I")} = 1.2&nbsp;A`, `${q("lcd")} = 75&nbsp;cm`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0.75&nbsp;m`],
      pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 1.2 × 0.75 × 0.8 × 0.5&nbsp;N = 0.36&nbsp;N`], r: `${q("Fem")} = 0.36&nbsp;N` },
    { t: "ist", img: "img/savant-tesla.webp", sursa: "Photograph", titlu: "Nikola Tesla (1856–1943)", h: "An engineer and inventor of Serbian origin, born on the territory of present-day Croatia, regarded as one of the founders of modern electrical engineering. He built the alternating-current motor and high-frequency generators. The unit of magnetic induction is named after him." },
    { t: "ext", titlu: "For the curious", h: "In an electric motor a current-carrying frame sits between the poles of a magnet: the electromagnetic forces acting on opposite sides of the frame point in opposite directions and turn it. The same principle moves the membrane of a loudspeaker." },
    { t: "ret", titlu: "Remember", h: `<p>Magnetic induction: ${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}, in teslas; 1&nbsp;T = 1&nbsp;N/(A·m).</p><p>Electromagnetic force: ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}; its direction is found with the left-hand rule.</p>` },
    { t: "marimi", lista: ["B", "Fmax", "Fem", "I", "lcd", "alfa"] },
    { t: "concepte", lista: ["current element", "electromagnetic force", "magnetic induction", "tesla", "induction lines", "vortex field", "uniform field", "left-hand rule"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How is the unit of magnetic induction expressed through other SI units?", opt: ["1 T = 1 N·m/A", "1 T = 1 N/(A·m)", "1 T = 1 A·m/N", "1 T = 1 N/A"], c: 1, ex: "From B = Fmax/(Il): [B] = N/(A·m)." },
    { id: "q2", tip: "unic", text: "What force acts on a current-carrying conductor placed parallel to the induction lines?", opt: ["The maximum force", "A zero force", "Half of the maximum force", "A force directed along the conductor"], c: 1, ex: "For α = 0°, sin α = 0, so the force is zero." },
    { id: "q3", tip: "unic", text: "The induction of the field doubled and the current was halved. How did the electromagnetic force change?", opt: ["It doubled", "It was halved", "It stayed the same", "It became 4 times larger"], c: 2, ex: "Fm = IlB sin α: the product IB stayed the same." },
    { id: "q4", tip: "af", text: "The electromagnetic force is perpendicular both to the conductor and to the magnetic induction vector.", c: true, ex: "True; its direction is found with the left-hand rule." },
    { id: "q5", tip: "mult", text: "Which quantities does the electromagnetic force depend on?", opt: ["On the current", "On the length of the segment in the field", "On the magnetic induction", "On the angle between the conductor and B", "On the mass of the conductor"], c: [0, 1, 2, 3], ex: "Fm = IlB sin α; the mass of the conductor does not appear in the formula." },
    { id: "q6", tip: "comp", text: "A 0.5&nbsp;m conductor carrying 2&nbsp;A is perpendicular to the lines of a 0.1&nbsp;T field. The electromagnetic force is ___ N.", num: true, c: [0.1], ex: "Fm = IlB = 2 × 0.5 × 0.1 N = 0.1 N." },
    { id: "q7", tip: "unic", text: "The field lines go into the drawing and the current in a horizontal conductor flows to the right. How is the electromagnetic force directed?", opt: ["Upwards", "Downwards", "To the right", "To the left"], c: 0, ex: "The lines enter the left palm, the fingers point to the right, and the thumb points upwards." },
    { id: "q8", tip: "af", text: "The magnetic field is a vortex field because its induction lines are closed.", c: true, ex: "True. This is how a vortex field is defined." },
    { id: "q9", tip: "pot", text: "Match the physical quantity with its SI unit.", st: ["Magnetic induction", "The electromagnetic force", "The current", "The length of the conductor"], dr: ["A", "m", "T", "N"], c: [2, 3, 0, 1], ex: "[B] = T, [Fm] = N, [I] = A, [l] = m." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A straight 0.6&nbsp;m conductor is in a uniform magnetic field, perpendicular to the induction lines. With a current of 2.5&nbsp;A a force of 0.15&nbsp;N acts on it. Determine the induction of the field.",
      cer: [{ l: q("B"), u: "T", v: 0.1 }], indiciu: "The conductor is perpendicular to the lines, so the force is maximum.",
      rez: { seDa: [`${q("lcd")} = 0.6&nbsp;m`, `${q("I")} = 2.5&nbsp;A`, `${q("Fmax")} = 0.15&nbsp;N`], si: ["all quantities are in SI"], pasi: [`${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)} = ${fr("0.15&nbsp;N", "2.5&nbsp;A × 0.6&nbsp;m")} = 0.1&nbsp;T`], r: `${q("B")} = 0.1&nbsp;T` } },
    { id: "p2", nivel: 1, text: "An electromagnetic force acts on a 50&nbsp;cm conductor carrying 4&nbsp;A, placed perpendicular to the lines of a 0.2&nbsp;T field. Determine this force.",
      cer: [{ l: q("Fmax"), u: "N", v: 0.4 }], indiciu: "Convert the centimetres into metres.",
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0.2&nbsp;T`], si: [`${q("lcd")} = 0.5&nbsp;m`], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 4 × 0.5 × 0.2&nbsp;N = 0.4&nbsp;N`], r: `${q("Fmax")} = 0.4&nbsp;N` } },
    { id: "p3", nivel: 2, text: "With a current of 2.4&nbsp;A, a force of 0.48&nbsp;N acts on a segment of conductor in a magnetic field. What force will act on the same segment, without changing its position, with a current of 3.6&nbsp;A?",
      cer: [{ l: `${q("Fem")}′`, u: "N", v: 0.72 }], indiciu: "The other quantities do not change, so the force is proportional to the current.",
      rez: { seDa: [`${sb("I", "1")} = 2.4&nbsp;A`, `${sb("F", "1")} = 0.48&nbsp;N`, `${sb("I", "2")} = 3.6&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${fr(sb("F", "2"), sb("F", "1"))} = ${fr(sb("I", "2"), sb("I", "1"))} ⇒ ${sb("F", "2")} = 0.48 × ${fr("3.6", "2.4")}&nbsp;N = 0.72&nbsp;N`], r: `${q("Fem")}′ = 0.72&nbsp;N` } },
    { id: "p4", nivel: 2, text: "A conductor making an angle of 30° with the lines of a 0.8&nbsp;T field carries a current of 1.2&nbsp;A. Determine the force acting on a 0.75&nbsp;m segment.",
      cer: [{ l: q("Fem"), u: "N", v: 0.36 }], indiciu: "sin 30° = 0.5.",
      rez: { seDa: [`${q("B")} = 0.8&nbsp;T`, `${q("I")} = 1.2&nbsp;A`, `${q("lcd")} = 0.75&nbsp;m`, `${q("alfa")} = 30°`], si: ["all quantities are in SI"], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 1.2 × 0.75 × 0.8 × 0.5&nbsp;N = 0.36&nbsp;N`], r: `${q("Fem")} = 0.36&nbsp;N` } },
    { id: "p5", nivel: 2, text: "A 25&nbsp;cm conductor carrying 2&nbsp;A is in a 0.4&nbsp;T field. A force of 0.1&nbsp;N acts on it. What angle does the conductor make with the induction lines?",
      cer: [{ l: q("alfa"), u: "°", v: 30 }], indiciu: "Calculate sin α and find the corresponding acute angle.",
      rez: { seDa: [`${q("lcd")} = 25&nbsp;cm`, `${q("I")} = 2&nbsp;A`, `${q("B")} = 0.4&nbsp;T`, `${q("Fem")} = 0.1&nbsp;N`], si: [`${q("lcd")} = 0.25&nbsp;m`], pasi: [`sin ${q("alfa")} = ${fr(q("Fem"), `${q("I")}${q("lcd")}${q("B")}`)} = ${fr("0.1", "2 × 0.25 × 0.4")} = 0.5 ⇒ ${q("alfa")} = 30°`], r: `${q("alfa")} = 30° (or 150°)` } },
    { id: "p6", nivel: 3, real: true, text: "A conductor of mass 8&nbsp;g and length 20&nbsp;cm hangs horizontally from two thin threads in a horizontal magnetic field of 0.05&nbsp;T, perpendicular to the induction lines. A current of 3&nbsp;A flows through it. Determine the tension in each thread if the electromagnetic force points a) downwards; b) upwards. Take g = 10&nbsp;N/kg.",
      cer: [{ l: `a) ${sb("T", "1")}`, u: "N", v: 0.055 }, { l: `b) ${sb("T", "2")}`, u: "N", v: 0.025 }], indiciu: "The weight and the electromagnetic force are balanced by the two equal tension forces.",
      rez: { seDa: [`${q("m")} = 8&nbsp;g`, `${q("lcd")} = 20&nbsp;cm`, `${q("B")} = 0.05&nbsp;T`, `${q("I")} = 3&nbsp;A`, "g = 10&nbsp;N/kg"], si: [`${q("m")} = 0.008&nbsp;kg; ${q("lcd")} = 0.2&nbsp;m`], pasi: [`Weight: mg = 0.008 × 10&nbsp;N = 0.08&nbsp;N; ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} = 3 × 0.2 × 0.05&nbsp;N = 0.03&nbsp;N`, `a) The downward force adds to the weight: 2${sb("T", "1")} = 0.08 + 0.03 ⇒ ${sb("T", "1")} = 0.055&nbsp;N`, `b) The upward force is subtracted: 2${sb("T", "2")} = 0.08 − 0.03 ⇒ ${sb("T", "2")} = 0.025&nbsp;N`], r: `a) 0.055&nbsp;N; b) 0.025&nbsp;N` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "The electromagnetic force acts on a conductor because it acts on every charged particle moving through it. You will learn how to calculate the force acting on a single particle, the Lorentz force, how to find its direction and why it does not change the particle's speed.",
  invata: [
    { t: "p", h: `An electric current is the ordered motion of charged particles. The electromagnetic force ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} is the resultant of the forces acting on all the charge carriers moving in an ordered way in the segment of conductor.` },
    { t: "p", h: `Consider a segment of conductor of length ${q("lcd")} and cross-sectional area <i>S</i>, in which <i>n</i> is the <b>concentration of charge carriers</b> (their number per unit volume), and ${q("q0")} is the charge of one carrier. The segment contains <i>N</i> = <i>nlS</i> carriers, which move with speed ${q("vp")} and cover the length of the segment in the time <i>t</i> = <i>l</i>/υ. The current is ${q("I")} = ${sb("q", "0")}<i>n</i>υ<i>S</i>.` },
    { t: "p", h: `Substituting into the formula of the electromagnetic force, we obtain ${q("Fem")} = ${sb("q", "0")}υ<i>nSl</i>${q("B")} sin α = ${sb("q", "0")}υ<i>N</i>${q("B")} sin α. Dividing by the number <i>N</i> of carriers, we find the force acting on one particle.` },
    { t: "def", titlu: "The Lorentz force", h: `<p>The force exerted by a magnetic field on a charged particle moving in it is called the <b>Lorentz force</b>:</p><p style="text-align:center">${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")},</p><p>where ${q("alfa")} is the angle between the velocity vector and the induction vector. The Lorentz force is perpendicular both to the velocity and to the vector ${q("B")}.</p>` },
    { t: "fbox", titlu: "of the Lorentz force", f: `${q("FLz")} = |${q("qp")}| · ${q("vp")} · ${q("B")} · sin ${q("alfa")}`, q: ["FLz", "qp", "vp", "B", "alfa"], forme: { vp: `${q("vp")} = ${fr(q("FLz"), `|${q("qp")}| · ${q("B")} · sin ${q("alfa")}`)}`, B: `${q("B")} = ${fr(q("FLz"), `|${q("qp")}| · ${q("vp")} · sin ${q("alfa")}`)}` }, nota: `For the proton and the electron |q| = e = ${EL}.` },
    { t: "def", titlu: "Direction of the Lorentz force", h: `<p><b>Positive charge:</b> we place the palm of the left hand so that the induction lines enter it and the four fingers point in the direction of the velocity; the thumb shows the direction of the Lorentz force.</p><p><b>Negative charge:</b> the force points opposite to the direction given by the rule (or we point the fingers opposite to the velocity).</p>` },
    { t: "fig", id: "lorentzSens", cap: "Direction of the Lorentz force for a positive charge and for a negative charge.",
      pts: [
        { x: 24.4, y: 11.3, t: "The field", d: "In both cases the induction lines go into the drawing.", k: ["B"] },
        { x: 15.8, y: 76.3, t: "The positive charge", d: "It moves to the right; by the left-hand rule the force points upwards.", k: ["poz"] },
        { x: 71, y: 13.6, t: "The negative charge", d: "At the same velocity the force points the opposite way: downwards.", k: ["neg"] }
      ] },
    { t: "sim", nume: "lorentz" },
    { t: "p", h: `The Lorentz force is always perpendicular to the velocity of the particle, and hence to the direction of its displacement. That is why <b>the work of the Lorentz force is zero</b>. The change in kinetic energy equals the work of the forces, so the kinetic energy of the particle, and therefore its speed, does not change. The magnetic field changes only the <b>direction</b> of the particle's velocity.` },
    { t: "stop", q: "An electron moves along the induction lines of a uniform magnetic field. What Lorentz force acts on it?",
      opt: ["Maximum, |q|υB", "Zero", "Equal to |q|υB/2", "Directed along the lines"], c: 1,
      ex: "The velocity is parallel to B: α = 0°, sin α = 0, so the Lorentz force is zero.", indiciu: "What angle does the velocity make with the vector B?" },
    { t: "exemplu", enunt: `A proton moves with a speed of ${s("5", 6, "m/s")} in a uniform magnetic field of induction 0.04&nbsp;T. Determine the maximum force acting on it and the force when the velocity makes an angle of 60° with the induction vector.`,
      seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0.04&nbsp;T`, `|${q("qp")}| = ${EL}`, `${q("alfa")} = 60°`], si: ["all quantities are in SI"],
      pasi: [`${sb("F", "max")} = |${q("qp")}|${q("vp")}${q("B")} = 1.6${p10(-19)} × 5${p10(6)} × 0.04&nbsp;N = ${s("3.2", -14, "N")}`, `${q("FLz")} = ${sb("F", "max")} sin 60° = 3.2${p10(-14)} × 0.866&nbsp;N ≈ ${s("2.77", -14, "N")}`], r: `${s("3.2", -14, "N")}; ≈ ${s("2.77", -14, "N")}` },
    { t: "ist", img: "img/savant-lorentz.webp", sursa: "Photograph: Nobel Foundation, 1902", titlu: "Hendrik Antoon Lorentz (1853–1928)", h: "A Dutch theoretical physicist. He developed the theory of the electromagnetic field starting from the existence of charged particles and derived the expression of the force acting on a moving charged particle. He received the Nobel Prize in Physics in 1902 together with his student Pieter Zeeman." },
    { t: "ext", titlu: "For the curious", h: "The Earth's magnetic field deflects charged particles coming from the Sun. Many of them spiral along the field lines towards the polar regions, where they collide with atoms of the atmosphere and produce the polar lights." },
    { t: "ret", titlu: "Remember", h: `<p>Lorentz force: ${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}; the direction for a positive charge is found with the left-hand rule, for a negative charge it is opposite.</p><p>The Lorentz force is perpendicular to the velocity, does no work and does not change the kinetic energy of the particle.</p>` },
    { t: "marimi", lista: ["FLz", "qp", "vp", "B", "alfa", "e"] },
    { t: "concepte", lista: ["charge carriers", "concentration of carriers", "Lorentz force", "direction of the Lorentz force", "work of the Lorentz force"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What force does a magnetic field exert on a charged particle at rest?", opt: ["The maximum Lorentz force", "No force", "A force equal to qB", "A force directed along the lines"], c: 1, ex: "FL = |q|υB sin α; for υ = 0 the force is zero." },
    { id: "q2", tip: "af", text: "The Lorentz force can increase the speed of a particle.", c: false, ex: "False. The Lorentz force is perpendicular to the velocity and does no work, so it does not change the kinetic energy." },
    { id: "q3", tip: "unic", text: "A proton and an electron enter the same magnetic field with the same velocity. What are the Lorentz forces acting on them?", opt: ["Equal in magnitude and in the same direction", "Equal in magnitude and in opposite directions", "The force on the electron is larger", "The force on the proton is larger"], c: 1, ex: "The charges are equal in magnitude and opposite in sign." },
    { id: "q4", tip: "unic", text: "The speed of the particle doubled and the induction of the field was halved. How did the Lorentz force change?", opt: ["It doubled", "It was halved", "It stayed the same", "It became 4 times larger"], c: 2, ex: "The product υB stayed the same." },
    { id: "q5", tip: "mult", text: "What does the magnitude of the Lorentz force depend on?", opt: ["On the charge of the particle", "On the speed of the particle", "On the induction of the field", "On the angle between the velocity and B", "On the mass of the particle"], c: [0, 1, 2, 3], ex: "FL = |q|υB sin α; the mass does not appear in the formula." },
    { id: "q6", tip: "comp", text: `A proton moves at 10<sup>6</sup>&nbsp;m/s perpendicular to the lines of a 0.5&nbsp;T field. The Lorentz force is ___ ·10⁻¹⁴ N.`, num: true, c: [8], ex: "FL = 1.6·10⁻¹⁹ × 10⁶ × 0.5 N = 8·10⁻¹⁴ N." },
    { id: "q7", tip: "unic", text: "What mechanical work does the Lorentz force do on the particle?", opt: ["Positive work", "Negative work", "Zero work", "It depends on the sign of the charge"], c: 2, ex: "The force is perpendicular to the displacement." },
    { id: "q8", tip: "af", text: "If the velocity of the particle is parallel to the induction lines, the Lorentz force is zero.", c: true, ex: "True: α = 0°, sin α = 0." },
    { id: "q9", tip: "pot", text: "The field lines go into the drawing. Match each situation with the direction of the Lorentz force.", st: ["Proton, velocity to the right", "Electron, velocity to the right", "Proton, velocity upwards", "Electron, velocity upwards"], dr: ["to the left", "to the right", "upwards", "downwards"], c: [2, 3, 0, 1], ex: "For a positive charge you apply the left-hand rule; for an electron the force points the opposite way." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `A proton moves with a speed of ${s("5", 6, "m/s")} perpendicular to the lines of a 0.04&nbsp;T magnetic field. Determine the Lorentz force.`,
      cer: [{ l: q("FLz"), u: U(-14, "N"), v: 3.2 }], indiciu: "The angle is 90°, so sin α = 1.",
      rez: { seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0.04&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} = 1.6${p10(-19)} × 5${p10(6)} × 0.04&nbsp;N = ${s("3.2", -14, "N")}`], r: `${q("FLz")} = ${s("3.2", -14, "N")}` } },
    { id: "p2", nivel: 1, text: `An electron enters with a speed of ${s("2", 7, "m/s")} perpendicular to the lines of a 0.1&nbsp;T magnetic field. What force acts on it?`,
      cer: [{ l: q("FLz"), u: U(-13, "N"), v: 3.2 }], indiciu: "Use the magnitude of the electron's charge.",
      rez: { seDa: [`${q("vp")} = ${s("2", 7, "m/s")}`, `${q("B")} = 0.1&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("FLz")} = 1.6${p10(-19)} × 2${p10(7)} × 0.1&nbsp;N = ${s("3.2", -13, "N")}`], r: `${q("FLz")} = ${s("3.2", -13, "N")}` } },
    { id: "p3", nivel: 2, text: `The proton from problem 1 moves at an angle of 60° to the induction vector. What force acts on it now?`,
      cer: [{ l: q("FLz"), u: U(-14, "N"), v: 2.771 }], indiciu: "sin 60° ≈ 0.866.",
      rez: { seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0.04&nbsp;T`, `${q("alfa")} = 60°`], si: ["all quantities are in SI"], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")} = 3.2${p10(-14)} × 0.866&nbsp;N ≈ ${s("2.77", -14, "N")}`], r: `${q("FLz")} ≈ ${s("2.77", -14, "N")}` } },
    { id: "p4", nivel: 2, text: `A proton moving perpendicular to the lines of a 0.03&nbsp;T field is acted on by a Lorentz force of ${s("4.8", -15, "N")}. With what speed does the proton move?`,
      cer: [{ l: q("vp"), u: U(6, "m/s"), v: 1 }], indiciu: "Express the speed from the formula of the Lorentz force.",
      rez: { seDa: [`${q("FLz")} = ${s("4.8", -15, "N")}`, `${q("B")} = 0.03&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("vp")} = ${fr(q("FLz"), `|${q("qp")}|${q("B")}`)} = ${fr(`4.8${p10(-15)}`, `1.6${p10(-19)} × 0.03`)}&nbsp;m/s = ${s("1", 6, "m/s")}`], r: `${q("vp")} = ${s("1", 6, "m/s")}` } },
    { id: "p5", nivel: 2, text: `A proton moves at 10<sup>6</sup>&nbsp;m/s in a 0.2&nbsp;T field. The force acting on it is ${s("1.6", -14, "N")}. What angle does the velocity make with the induction vector?`,
      cer: [{ l: q("alfa"), u: "°", v: 30 }], indiciu: "Compare the force with the maximum force |q|υB.",
      rez: { seDa: [`${q("vp")} = 10<sup>6</sup>&nbsp;m/s`, `${q("B")} = 0.2&nbsp;T`, `${q("FLz")} = ${s("1.6", -14, "N")}`], si: ["all quantities are in SI"], pasi: [`${sb("F", "max")} = 1.6${p10(-19)} × 10<sup>6</sup> × 0.2&nbsp;N = ${s("3.2", -14, "N")}`, `sin ${q("alfa")} = ${fr(q("FLz"), sb("F", "max"))} = ${fr("1.6", "3.2")} = 0.5 ⇒ ${q("alfa")} = 30°`], r: `${q("alfa")} = 30° (or 150°)` } },
    { id: "p6", nivel: 3, real: true, text: `A 10&nbsp;cm segment of a conductor carrying a current of 5&nbsp;A is perpendicular to the lines of a 0.2&nbsp;T field. The segment contains ${s("5", 21, "")} free electrons. Determine the Lorentz force acting on one electron and the drift speed of the electrons.`,
      cer: [{ l: q("FLz"), u: U(-23, "N"), v: 2 }, { l: q("vp"), u: U(-4, "m/s"), v: 6.25 }], indiciu: "Divide the electromagnetic force by the number of electrons.",
      rez: { seDa: [`${q("lcd")} = 10&nbsp;cm`, `${q("I")} = 5&nbsp;A`, `${q("B")} = 0.2&nbsp;T`, `<i>N</i> = ${s("5", 21, "")}`], si: [`${q("lcd")} = 0.1&nbsp;m`], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} = 5 × 0.1 × 0.2&nbsp;N = 0.1&nbsp;N`, `${q("FLz")} = ${fr(q("Fem"), "<i>N</i>")} = ${fr("0.1", `5${p10(21)}`)}&nbsp;N = ${s("2", -23, "N")}`, `${q("vp")} = ${fr(q("FLz"), `e${q("B")}`)} = ${fr(`2${p10(-23)}`, `1.6${p10(-19)} × 0.2`)}&nbsp;m/s = ${s("6.25", -4, "m/s")}`], r: `${q("FLz")} = ${s("2", -23, "N")}; ${q("vp")} = ${s("6.25", -4, "m/s")}` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "In particle accelerators and mass spectrographs a magnetic field forces charged particles to move in circles. You will learn why the particle describes a circle, what the radius and period of the motion depend on, and how the cyclotron and the mass spectrograph work.",
  invata: [
    { t: "p", h: `Let a particle with charge ${q("qp")} enter with velocity ${q("vp")} into a uniform magnetic field. If the velocity is along the vector ${q("B")} (α = 0° or 180°), the Lorentz force is zero: the particle moves in a <b>straight line at constant speed</b> along the induction line.` },
    { t: "p", h: `If the velocity is <b>perpendicular</b> to ${q("B")}, the Lorentz force has its maximum value |${q("qp")}|${q("vp")}${q("B")} and gives the particle the acceleration ${q("acp")} = |${q("qp")}|${q("vp")}${q("B")}/${q("m")}, perpendicular to the velocity. The only motion with constant speed and acceleration perpendicular to the velocity is <span class="gl" data-d="Motion on a circle at constant speed; its acceleration is centripetal: a = υ²/r.">uniform circular motion</span>, with centripetal acceleration ${q("acp")} = υ²/${q("rT")}.` },
    { t: "def", titlu: "Radius and period of revolution", h: `<p>Equating the two expressions for the acceleration, we obtain the <b>radius of the trajectory</b>:</p><p style="text-align:center">${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)}.</p><p>The time of one complete revolution is the <b>period of revolution</b>: ${q("Trot")} = 2π${q("rT")}/υ = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}. It depends only on the kind of particle and on ${q("B")}, but <b>does not depend on the speed</b>: a faster particle describes a larger circle in the same time.</p>` },
    { t: "fbox", titlu: "of the radius of the trajectory", f: `${q("rT")} = ${fr(`${q("m")} · ${q("vp")}`, `|${q("qp")}| · ${q("B")}`)}`, q: ["rT", "m", "vp", "qp", "B"], forme: { B: `${q("B")} = ${fr(`${q("m")} · ${q("vp")}`, `|${q("qp")}| · ${q("rT")}`)}`, vp: `${q("vp")} = ${fr(`|${q("qp")}| · ${q("B")} · ${q("rT")}`, q("m"))}`, m: `${q("m")} = ${fr(`|${q("qp")}| · ${q("B")} · ${q("rT")}`, q("vp"))}` } },
    { t: "fbox", titlu: "of the period of revolution", f: `${q("Trot")} = ${fr(`2π · ${q("m")}`, `|${q("qp")}| · ${q("B")}`)}`, q: ["Trot", "m", "qp", "B"], forme: { nuRot: `${q("nuRot")} = ${fr("1", q("Trot"))} = ${fr(`|${q("qp")}| · ${q("B")}`, `2π · ${q("m")}`)}` }, nota: "The period does not depend on the speed only at speeds much smaller than the speed of light (c = 3·10⁸ m/s); at speeds close to c the mass of the particle increases (chapter 4)." },
    { t: "fig", id: "cercB12", cap: "Motion of a proton in a uniform magnetic field.",
      pts: [
        { x: 72.6, y: 12, t: "The field", d: "The induction lines go into the drawing; the field occupies only the shaded region.", k: ["camp"] },
        { x: 49.5, y: 84.7, t: "The velocity", d: "It is tangent to the trajectory and keeps the same magnitude.", k: ["v"] },
        { x: 44.3, y: 60.3, t: "The Lorentz force", d: "It is perpendicular to the velocity and points towards the centre of the circle.", k: ["F"] },
        { x: 48.3, y: 41.8, t: "The trajectory", d: "A semicircle of radius r = mυ/(qB); then the proton leaves the field and moves in a straight line.", k: ["traj"] }
      ] },
    { t: "sim", nume: "cercB" },
    { t: "stop", q: "The speed of a proton circling in a uniform magnetic field doubled. What happens to the radius and the period?",
      opt: ["The radius doubles, the period stays the same", "The radius and the period both double", "The radius stays, the period is halved", "The radius is halved, the period increases"], c: 0,
      ex: "r = mυ/(|q|B) is proportional to the speed, while T = 2πm/(|q|B) does not depend on the speed.", indiciu: "Compare the formulas for r and T." },
    { t: "p", h: `The <b>cyclotron</b> is an accelerator used in nuclear physics to give high speeds to heavy charged particles (protons, helium nuclei). It was invented in 1930 by Ernest Lawrence. It has two <b>dees</b>, semicylindrical cavities shaped like the letter D, connected to a high-frequency alternating-voltage generator and placed in a magnetic field. Inside the dees the particle moves along semicircles, and in the gap between them the electric field accelerates it.` },
    { t: "fig", id: "ciclotron", cap: "Basic diagram of the cyclotron.",
      pts: [
        { x: 50, y: 15, t: "The dees", d: "Two semicylindrical cavities; inside them there is no electric field, only a magnetic field.", k: ["duanti"] },
        { x: 49.9, y: 53.7, t: "The particle source", d: "It is between the dees, near the centre.", k: ["sursa"] },
        { x: 62.8, y: 30.4, t: "The trajectory", d: "Each time the particle crosses the gap between the dees it is accelerated and the radius of the semicircle grows: a \"spiral\" results.", k: ["traj"] },
        { x: 46.5, y: 94, t: "The generator", d: "It reverses the electric field between the dees each time the particle reaches the gap between them.", k: ["gen"] }
      ] },
    { t: "p", h: `The particle is accelerated continuously only if, every time it leaves a dee, the electric field between the dees accelerates it towards the other dee. For this <b>the period of revolution of the particle must equal the period of the alternating voltage</b> of the generator. This is possible because the period does not depend on the speed.` },
    { t: "p", h: `The <b>mass spectrograph</b> determines the masses of charged particles from the radius of the arc they describe in a magnetic field: ${q("m")} = |${q("qp")}|${q("B")}${q("rT")}/υ. The speed of the particles is fixed with a <b>velocity filter</b>, in which they are acted on by the electric field ${q("E0f")} and the magnetic field ${q("B0f")}, perpendicular to each other. The electric force |q|${q("E0f")} and the Lorentz force |q|υ${q("B0f")} point in opposite directions; only the particles for which these forces are equal pass undeflected through the exit slit: υ = ${q("E0f")}/${q("B0f")}. In the next magnetic field the heavier particles describe semicircles of larger radius. This is how <b>isotopes</b>, atoms of the same element with different masses, were separated.` },
    { t: "fbox", titlu: "of the velocity filter", f: `${q("vp")} = ${fr(q("E0f"), q("B0f"))}`, q: ["vp", "E0f", "B0f"], forme: {} },
    { t: "fig", id: "spectrograf", cap: "The mass spectrograph: the velocity filter and the separation of ions by mass.",
      pts: [
        { x: 30, y: 75.3, t: "The velocity filter", d: "Between the plates act the electric field E₀ and the magnetic field B₀; the forces qE₀ and qυB₀ point in opposite directions.", k: ["filtru"] },
        { x: 56, y: 70, t: "The slits", d: "Only ions with speed υ = E₀/B₀ pass through the exit slit.", k: ["fante"] },
        { x: 70.3, y: 47.2, t: "The semicircles", d: "Heavier ions describe semicircles of larger radius.", k: ["raze", "camp"] },
        { x: 54, y: 30, t: "The photographic film", d: "The traces of the ions show the radii, and therefore their masses.", k: ["film"] }
      ] },
    { t: "sim", nume: "spectrograf" },
    { t: "exemplu", enunt: `An electron enters with a speed of ${s("2", 6, "m/s")} perpendicular to the lines of a uniform magnetic field and describes an arc of a circle of radius 4.55&nbsp;mm. Determine the induction of the field.`,
      seDa: [`${q("vp")} = ${s("2", 6, "m/s")}`, `${q("rT")} = 4.55&nbsp;mm`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("rT")} = ${s("4.55", -3, "m")}`],
      pasi: [`${q("B")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("rT")}`)} = ${fr(`9.1${p10(-31)} × 2${p10(6)}`, `1.6${p10(-19)} × 4.55${p10(-3)}`)}&nbsp;T = ${s("2.5", -3, "T")}`], r: `${q("B")} = 2.5&nbsp;mT` },
    { t: "exemplu", titlu: "Worked example: the cyclotron", enunt: `What minimum radius must the dees of a cyclotron have for protons to be accelerated up to a kinetic energy of ${s("8", -13, "J")}? The induction of the field in the cyclotron is 0.26&nbsp;T.`,
      seDa: [`${q("Ecin")} = ${s("8", -13, "J")}`, `${q("B")} = 0.26&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["all quantities are in SI"],
      pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`2 × 8${p10(-13)}`, `1.67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3.1", 7, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`1.67${p10(-27)} × 3.1${p10(7)}`, `1.6${p10(-19)} × 0.26`)}&nbsp;m ≈ 1.24&nbsp;m`], r: `${q("rT")} ≈ 1.24&nbsp;m` },
    { t: "ist", img: "img/savant-lawrence.webp", sursa: "Photograph", titlu: "Ernest Orlando Lawrence (1901–1958)", h: "An American physicist. In 1930 he invented the cyclotron, the first cyclic particle accelerator, for which he received the Nobel Prize in Physics in 1939." },
    { t: "ext", titlu: "For the curious", h: "If the velocity of the particle makes an arbitrary angle with the vector B, the perpendicular component of the velocity produces rotation on a circle and the parallel component stays unchanged. The particle moves along a spiral (helix) wound around the induction lines." },
    { t: "ret", titlu: "Remember", h: `<p>If ${q("vp")} ∥ ${q("B")}, the particle moves in a straight line at constant speed. If ${q("vp")} ⟂ ${q("B")}, it moves on a circle of radius ${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} with the period ${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}, which does not depend on the speed.</p><p>The cyclotron accelerates heavy particles; the mass spectrograph separates them by mass, with the velocity filter υ = ${q("E0f")}/${q("B0f")}.</p>` },
    { t: "marimi", lista: ["rT", "Trot", "nuRot", "acp", "m", "qp", "vp", "B", "E0f", "B0f", "Ecin"] },
    { t: "concepte", lista: ["straight line at constant speed", "uniform circular motion", "radius of the trajectory", "period of revolution", "cyclotron", "dees", "mass spectrograph", "velocity filter", "isotopes"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How does a charged particle move if it enters a uniform magnetic field along the induction lines?", opt: ["On a circle", "In a straight line at constant speed", "On a spiral", "In a straight line with acceleration"], c: 1, ex: "The Lorentz force is zero, so the velocity does not change." },
    { id: "q2", tip: "unic", text: "A particle enters perpendicular to the lines of a uniform magnetic field. What is its trajectory in the field?", opt: ["A straight line", "A circle", "A parabola", "A spiral"], c: 1, ex: "The Lorentz force is constant in magnitude and perpendicular to the velocity." },
    { id: "q3", tip: "unic", text: "How does the radius of the circle described by a proton change if its speed is tripled?", opt: ["It triples", "It becomes 9 times larger", "It becomes 3 times smaller", "It does not change"], c: 0, ex: "r = mυ/(|q|B) is proportional to the speed." },
    { id: "q4", tip: "af", text: "The period of revolution of a proton in a uniform magnetic field increases when its speed increases (speeds much smaller than c).", c: false, ex: "False. T = 2πm/(|q|B) does not depend on the speed." },
    { id: "q5", tip: "unic", text: "The induction of the field doubled. How did the period of revolution of the electron change?", opt: ["It doubled", "It was halved", "It did not change", "It became 4 times larger"], c: 1, ex: "T is inversely proportional to B." },
    { id: "q6", tip: "mult", text: "What does the radius of the circle described by a charged particle moving perpendicular to the field lines depend on?", opt: ["On the mass of the particle", "On the speed of the particle", "On the charge of the particle", "On the induction of the field", "On the time of motion"], c: [0, 1, 2, 3], ex: "r = mυ/(|q|B)." },
    { id: "q7", tip: "unic", text: "A proton and an electron enter with the same velocity, perpendicular to the lines of the same field. Which one describes a circle of larger radius?", opt: ["The electron", "The proton", "The radii are equal", "Neither describes a circle"], c: 1, ex: "The charges have the same magnitude, but the mass of the proton is about 1840 times larger." },
    { id: "q8", tip: "unic", text: "Which particles pass undeflected through the velocity filter of the spectrograph?", opt: ["All particles", "Particles with speed υ = E₀/B₀", "Only neutral particles", "The particles with the smallest mass"], c: 1, ex: "For them the electric force and the Lorentz force are equal and opposite." },
    { id: "q9", tip: "pot", text: "Match each part of the cyclotron with its role.", st: ["The dees", "The alternating-voltage generator", "The magnetic field", "The gap between the dees"], dr: ["bends the trajectory of the particle", "here the particle is accelerated", "the cavities in which the particle describes semicircles", "reverses the electric field between the dees"], c: [2, 3, 0, 1], ex: "The magnetic field bends the trajectory, the electric field between the dees increases the speed." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `An electron enters with a speed of ${s("2", 6, "m/s")} perpendicular to the lines of a uniform magnetic field and describes an arc of a circle of radius 4.55&nbsp;mm. Determine the induction of the field.`,
      cer: [{ l: q("B"), u: U(-3, "T"), v: 2.5 }], indiciu: "Express B from the formula of the radius.",
      rez: { seDa: [`${q("vp")} = ${s("2", 6, "m/s")}`, `${q("rT")} = 4.55&nbsp;mm`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("rT")} = ${s("4.55", -3, "m")}`], pasi: [`${q("B")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("rT")}`)} = ${fr(`9.1${p10(-31)} × 2${p10(6)}`, `1.6${p10(-19)} × 4.55${p10(-3)}`)}&nbsp;T = ${s("2.5", -3, "T")}`], r: `${q("B")} = 2.5&nbsp;mT` } },
    { id: "p2", nivel: 1, text: `A proton enters at 10<sup>6</sup>&nbsp;m/s perpendicular to the lines of a 0.1&nbsp;T magnetic field. Determine the radius of the circle it describes.`,
      cer: [{ l: q("rT"), u: "m", v: 0.104375 }], indiciu: `The mass of the proton is ${MPR}.`,
      rez: { seDa: [`${q("vp")} = 10<sup>6</sup>&nbsp;m/s`, `${q("B")} = 0.1&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`1.67${p10(-27)} × 10<sup>6</sup>`, `1.6${p10(-19)} × 0.1`)}&nbsp;m ≈ 0.104&nbsp;m`], r: `${q("rT")} ≈ 10.4&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "Determine the period and frequency of revolution of a proton in a 0.5&nbsp;T magnetic field.",
      cer: [{ l: q("Trot"), u: U(-7, "s"), v: 1.3115 }, { l: q("nuRot"), u: U(6, "Hz"), v: 7.625 }], indiciu: "The period does not depend on the speed, so you do not need it.",
      rez: { seDa: [`${q("B")} = 0.5&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("Trot")} = ${fr(`2π${q("m")}`, `${q("qp")}${q("B")}`)} = ${fr(`2 × 3.14 × 1.67${p10(-27)}`, `1.6${p10(-19)} × 0.5`)}&nbsp;s ≈ ${s("1.31", -7, "s")}`, `${q("nuRot")} = ${fr("1", q("Trot"))} ≈ ${s("7.63", 6, "Hz")}`], r: `${q("Trot")} ≈ ${s("1.31", -7, "s")}; ${q("nuRot")} ≈ 7.63&nbsp;MHz` } },
    { id: "p4", nivel: 2, text: `What minimum radius must the dees of a cyclotron have for protons to be accelerated up to a kinetic energy of ${s("8", -13, "J")}, if the induction of the field is 0.26&nbsp;T?`,
      cer: [{ l: q("rT"), u: "m", v: 1.243 }], indiciu: "First find the speed from the kinetic energy, then the radius.",
      rez: { seDa: [`${q("Ecin")} = ${s("8", -13, "J")}`, `${q("B")} = 0.26&nbsp;T`, `${q("m")} = ${MPR}`], si: ["all quantities are in SI"], pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`1.6${p10(-12)}`, `1.67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3.1", 7, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} ≈ ${fr(`1.67${p10(-27)} × 3.1${p10(7)}`, `1.6${p10(-19)} × 0.26`)}&nbsp;m ≈ 1.24&nbsp;m`], r: `${q("rT")} ≈ 1.24&nbsp;m` } },
    { id: "p5", nivel: 2, text: `In the velocity filter of a spectrograph ${q("E0f")} = ${s("2", 4, "V/m")} and ${q("B0f")} = 0.1&nbsp;T. Neon ions ²⁰Ne⁺ (mass ${s("3.32", -26, "kg")}, charge ${EL}) then pass into a 0.2&nbsp;T field. Determine the speed of the ions and the radius of the semicircle they describe.`,
      cer: [{ l: q("vp"), u: U(5, "m/s"), v: 2 }, { l: q("rT"), u: "m", v: 0.2075 }], indiciu: "The speed is found from the filter condition, then the radius from the formula r = mυ/(qB).",
      rez: { seDa: [`${q("E0f")} = ${s("2", 4, "V/m")}`, `${q("B0f")} = 0.1&nbsp;T`, `${q("m")} = ${s("3.32", -26, "kg")}`, `${q("B")} = 0.2&nbsp;T`], si: ["all quantities are in SI"], pasi: [`${q("vp")} = ${fr(q("E0f"), q("B0f"))} = ${fr(`2${p10(4)}`, "0.1")}&nbsp;m/s = ${s("2", 5, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`3.32${p10(-26)} × 2${p10(5)}`, `1.6${p10(-19)} × 0.2`)}&nbsp;m ≈ 0.208&nbsp;m`], r: `${q("vp")} = ${s("2", 5, "m/s")}; ${q("rT")} ≈ 20.8&nbsp;cm` } },
    { id: "p6", nivel: 3, real: true, text: `An electron with a kinetic energy of ${s("4.55", -19, "J")} enters perpendicular to the lines of a 0.3&nbsp;T magnetic field. Determine the acceleration given to the electron by the field and the radius of the circle it describes.`,
      cer: [{ l: q("acp"), u: U(16, "m/s²"), v: 5.275 }, { l: q("rT"), u: U(-5, "m"), v: 1.896 }], indiciu: "The speed is found from the kinetic energy; the acceleration is a = eυB/m.",
      rez: { seDa: [`${q("Ecin")} = ${s("4.55", -19, "J")}`, `${q("B")} = 0.3&nbsp;T`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: ["all quantities are in SI"], pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`9.1${p10(-19)}`, `9.1${p10(-31)}`))}&nbsp;m/s = 10<sup>6</sup>&nbsp;m/s`, `${q("acp")} = ${fr(`|${q("qp")}|${q("vp")}${q("B")}`, q("m"))} = ${fr(`1.6${p10(-19)} × 10<sup>6</sup> × 0.3`, `9.1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("5.3", 16, "m/s²")}`, `${q("rT")} = ${fr(`${q("vp")}<sup>2</sup>`, q("acp"))} = ${fr("10<sup>12</sup>", `5.27${p10(16)}`)}&nbsp;m ≈ ${s("1.9", -5, "m")}`], r: `${q("acp")} ≈ ${s("5.3", 16, "m/s²")}; ${q("rT")} ≈ 19&nbsp;μm` } }
  ]
};

/* ===================== 1.5* ===================== */
T["1-5"] = {
  intro: "An iron nail sticks to a magnet, while a copper coin or a glass seems to feel nothing. You will learn how physics explains the magnetic properties of substances, what the relative permeability shows and where electromagnets and permanent magnets are used.",
  invata: [
    { t: "p", h: `Recall the effect of a dielectric on the electric field: the dielectric is polarised and the field in it becomes ${q("epsr")} times weaker than in a vacuum. Let us find out how a substance affects the magnetic field into which it is placed.` },
    { t: "p", h: `Ampère suggested that circular electric currents, called <span class="gl" data-d="Elementary circular currents in molecules and atoms, due to the motion of electrons; their field resembles that of a tiny magnet.">molecular currents</span>, exist in molecules (atoms), and that their field resembles the field of tiny magnets. The hypothesis came about 90 years before the planetary model of the atom, in which electrons move around the nucleus: their motion is equivalent to circular currents.` },
    { t: "def", titlu: "Paramagnets and diamagnets", h: `<p>Substances made of molecules in which molecular currents exist (${sb("I", "mol")} ≠ 0) are called <b>paramagnets</b>. The external field aligns the molecular "magnets" along ${q("B0v")}, and their field adds to the external one.</p><p>Substances with ${sb("I", "mol")} = 0 are called <b>diamagnets</b>. In an external field the motion of the electrons changes, molecular currents of opposite direction appear, and the induction in the substance becomes smaller than in a vacuum.</p>` },
    { t: "def", titlu: "Relative permeability", h: `<p>The <b>relative permeability</b> ${q("mur")} of a substance shows how many times the magnitude of the magnetic induction in the substance is larger than the induction in a vacuum at the same place, before the substance was introduced:</p><p style="text-align:center">${q("mur")} = ${fr(q("B"), q("B0v"))}.</p><p>For paramagnets ${q("mur")} &gt; 1 (they slightly strengthen the field), for diamagnets ${q("mur")} &lt; 1 (they slightly weaken it).</p>` },
    { t: "fbox", titlu: "of the induction in a substance", f: `${q("B")} = ${q("mur")} · ${q("B0v")}`, q: ["B", "mur", "B0v"], forme: { mur: `${q("mur")} = ${fr(q("B"), q("B0v"))}`, B0v: `${q("B0v")} = ${fr(q("B"), q("mur"))}` } },
    { t: "p", h: `<b>Relative permeability of some substances:</b> <table class="tab"><tr><th>Paramagnet</th><th>μr</th><th>Diamagnet</th><th>μr</th></tr><tr><td>aluminium</td><td>1.000023</td><td>bismuth</td><td>0.999824</td></tr><tr><td>air</td><td>1.00000038</td><td>water</td><td>0.999991</td></tr><tr><td>oxygen</td><td>1.0000019</td><td>copper</td><td>0.999990</td></tr><tr><td>tungsten</td><td>1.000176</td><td>glass</td><td>0.999987</td></tr></table> The values differ very little from 1: these substances have weak magnetic properties.` },
    { t: "fig", id: "substante", cap: "Induction of the same field in a vacuum and in different substances.",
      pts: [
        { x: 12, y: 60, t: "Vacuum", d: "The induction is B₀.", k: ["vid"] },
        { x: 37, y: 60, t: "The paramagnet", d: "The induction is slightly larger than B₀.", k: ["para"] },
        { x: 61, y: 60, t: "The diamagnet", d: "The induction is slightly smaller than B₀.", k: ["dia"] },
        { x: 86, y: 60, t: "The ferromagnet", d: "The induction is hundreds or thousands of times larger than B₀.", k: ["fero"] }
      ] },
    { t: "p", h: `Some metals (iron, gadolinium, cobalt, nickel) and their alloys have special magnetic properties. They are called <b>ferromagnets</b>, after iron (in Latin <i>ferrum</i>). Their relative permeability reaches values of up to μr = 8000: they strengthen the magnetic field and its actions that many times.` },
    { t: "sim", nume: "permeab" },
    { t: "stop", q: "Which substance, placed inside a solenoid, increases the induction of the field inside the most?",
      opt: ["Copper", "Aluminium", "Iron", "Glass"], c: 2,
      ex: "Iron is a ferromagnet: μr has values of the order of thousands.", indiciu: "Look for the ferromagnetic substance." },
    { t: "p", h: `Ferromagnets are used in <b>electromagnets</b>: coils of insulated wire with a ferromagnetic core. The core is chosen so that it loses its ability to attract once the current is switched off. Electromagnets are used, for example, in cranes, locks and electromagnetic relays.` },
    { t: "p", h: `Some ferromagnetic alloys stay magnetised even after the current in the coil drops to zero. This state is called <span class="gl" data-d="The state of a ferromagnet that stays magnetised even after the external field has disappeared.">remanent magnetisation</span> and is typical of permanent magnets: bar and horseshoe magnets, compass needles.` },
    { t: "p", h: `Permanent magnets are part of the <b>moving-coil instrument</b>. Between the poles of a horseshoe magnet a coil carrying the measured current can rotate. The electromagnetic forces acting on opposite sides of the coil point in opposite directions and turn it until they are balanced by the elastic forces of the spiral springs. The larger the current, the more the pointer turns. The instrument measures only direct current.` },
    { t: "fig", id: "aparatME", cap: "The moving-coil instrument.",
      pts: [
        { x: 32.3, y: 69.7, t: "The magnet and the pole pieces", d: "The ends of the poles are shaped so that narrow gaps remain between them and the cylinder.", k: ["magnet", "piese", "linii"] },
        { x: 50.0, y: 51.1, t: "The iron cylinder", d: "It makes the field in the narrow gaps radial and strong.", k: ["cilindru"] },
        { x: 57.5, y: 46.7, t: "The coil", d: "The measured current flows through it, and it turns under the electromagnetic forces.", k: ["bobina"] },
        { x: 55.9, y: 21.3, t: "The pointer", d: "It is fixed on the axis of the coil and shows the current on the scale.", k: ["ac"] },
        { x: 46.2, y: 34.6, t: "The spiral springs", d: "They create elastic forces that balance the rotation of the coil and bring the pointer back to zero.", k: ["arc"] }
      ] },
    { t: "exemplu", enunt: "In a solenoid without a core the induction of the field is 2&nbsp;mT. What will the induction be if we insert a steel core with μr = 500? And an aluminium core (μr = 1.000023)?",
      seDa: [`${q("B0v")} = 2&nbsp;mT`, `${q("mur")} = 500 (steel)`, `${q("mur")} = 1.000023 (aluminium)`], si: [`${q("B0v")} = ${s("2", -3, "T")}`],
      pasi: [`Steel: ${q("B")} = ${q("mur")}${q("B0v")} = 500 × 2${p10(-3)}&nbsp;T = 1&nbsp;T`, `Aluminium: ${q("B")} = 1.000023 × 2&nbsp;mT = 2.000046&nbsp;mT, practically still 2&nbsp;mT`], r: "1&nbsp;T with the steel core; ≈ 2&nbsp;mT with the aluminium core" },
    { t: "ext", titlu: "For the curious", h: "Heated above a certain temperature, called the Curie point, a ferromagnet loses its ferromagnetic properties and becomes paramagnetic. For iron this temperature is about 770&nbsp;°C." },
    { t: "ret", titlu: "Remember", h: `<p>${q("mur")} = ${fr(q("B"), q("B0v"))}. Paramagnets: ${q("mur")} slightly larger than 1; diamagnets: slightly smaller than 1; ferromagnets (Fe, Co, Ni, Gd): ${q("mur")} ≫ 1.</p><p>Ferromagnets are used in electromagnets and in permanent magnets (remanent magnetisation).</p>` },
    { t: "marimi", lista: ["mur", "B", "B0v"] },
    { t: "concepte", lista: ["molecular currents", "paramagnets", "diamagnets", "relative permeability", "ferromagnets", "electromagnets", "remanent magnetisation", "moving-coil instrument"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What values does the relative permeability of paramagnets have?", opt: ["Slightly smaller than 1", "Slightly larger than 1", "Exactly 1", "Of the order of thousands"], c: 1, ex: "Paramagnets strengthen the field very slightly." },
    { id: "q2", tip: "unic", text: "Which of the substances is diamagnetic?", opt: ["Aluminium", "Oxygen", "Bismuth", "Nickel"], c: 2, ex: "Bismuth has μr = 0.999824 &lt; 1." },
    { id: "q3", tip: "af", text: "Ferromagnets can strengthen the magnetic field thousands of times.", c: true, ex: "True: μr reaches values of up to 8000." },
    { id: "q4", tip: "unic", text: "What property must the core of an electromagnet used on a crane have?", opt: ["Stay magnetised after the current is switched off", "Lose its magnetisation after the current is switched off", "Be diamagnetic", "Be made of copper"], c: 1, ex: "Otherwise the crane could not release the load." },
    { id: "q5", tip: "unic", text: "What current can the moving-coil instrument measure?", opt: ["Only direct current", "Only alternating current", "Any current", "Only very large currents"], c: 0, ex: "The direction of the forces, and so of the rotation, depends on the direction of the current." },
    { id: "q6", tip: "comp", text: "In a solenoid without a core B₀ = 0.4&nbsp;mT. With a core of μr = 1000 the induction becomes ___ T.", num: true, c: [0.4], ex: "B = μr·B₀ = 1000 × 0.4·10⁻³ T = 0.4 T." },
    { id: "q7", tip: "mult", text: "Which of the metals are ferromagnetic?", opt: ["Iron", "Cobalt", "Nickel", "Gadolinium", "Aluminium"], c: [0, 1, 2, 3], ex: "Aluminium is a paramagnet." },
    { id: "q8", tip: "af", text: "In diamagnets molecular currents exist even without an external field.", c: false, ex: "False. In diamagnets Imol = 0; the currents appear only in an external field." },
    { id: "q9", tip: "pot", text: "Match the substance with its type.", st: ["Aluminium", "Bismuth", "Iron", "Vacuum"], dr: ["ferromagnet: μr ≫ 1", "μr = 1", "paramagnet: μr slightly larger than 1", "diamagnet: μr slightly smaller than 1"], c: [2, 3, 0, 1], ex: "By definition, vacuum has μr = 1." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In a solenoid without a core the induction is 5&nbsp;mT. What will the induction be with a core of μr = 200?",
      cer: [{ l: q("B"), u: "T", v: 1 }], indiciu: "B = μr·B₀.",
      rez: { seDa: [`${q("B0v")} = 5&nbsp;mT`, `${q("mur")} = 200`], si: [`${q("B0v")} = ${s("5", -3, "T")}`], pasi: [`${q("B")} = ${q("mur")}${q("B0v")} = 200 × 5${p10(-3)}&nbsp;T = 1&nbsp;T`], r: `${q("B")} = 1&nbsp;T` } },
    { id: "p2", nivel: 1, text: "Without a core the induction in the solenoid is 0.4&nbsp;mT, and with an iron core it is 1.2&nbsp;T. Determine the relative permeability of iron.",
      cer: [{ l: q("mur"), u: "", v: 3000 }], indiciu: "Convert the milliteslas into teslas.",
      rez: { seDa: [`${q("B0v")} = 0.4&nbsp;mT`, `${q("B")} = 1.2&nbsp;T`], si: [`${q("B0v")} = ${s("4", -4, "T")}`], pasi: [`${q("mur")} = ${fr(q("B"), q("B0v"))} = ${fr("1.2", `4${p10(-4)}`)} = 3000`], r: `${q("mur")} = 3000` } },
    { id: "p3", nivel: 2, text: "An aluminium cylinder (μr = 1.000023) is placed in a 0.5&nbsp;T field. By how much does the induction of the field inside the cylinder increase?",
      cer: [{ l: "ΔB", u: U(-5, "T"), v: 1.15 }], indiciu: "ΔB = B − B₀ = (μr − 1)B₀.",
      rez: { seDa: [`${q("mur")} = 1.000023`, `${q("B0v")} = 0.5&nbsp;T`], si: ["all quantities are in SI"], pasi: [`ΔB = (${q("mur")} − 1)${q("B0v")} = 0.000023 × 0.5&nbsp;T = ${s("1.15", -5, "T")}`], r: `ΔB = ${s("1.15", -5, "T")}` } },
    { id: "p4", nivel: 2, text: "A bismuth rod (μr = 0.999824) is placed in a 1&nbsp;T field. By how much does the induction of the field inside the rod decrease?",
      cer: [{ l: "ΔB", u: U(-4, "T"), v: 1.76 }], indiciu: "Calculate B₀ − B = (1 − μr)B₀.",
      rez: { seDa: [`${q("mur")} = 0.999824`, `${q("B0v")} = 1&nbsp;T`], si: ["all quantities are in SI"], pasi: [`${q("B0v")} − ${q("B")} = (1 − ${q("mur")})${q("B0v")} = 0.000176 × 1&nbsp;T = ${s("1.76", -4, "T")}`], r: `decreases by ${s("1.76", -4, "T")}` } },
    { id: "p5", nivel: 2, text: "With a core of μr = 2000 the induction in an electromagnet is 0.8&nbsp;T. What would the induction be at the same current without a core?",
      cer: [{ l: q("B0v"), u: U(-4, "T"), v: 4 }], indiciu: "B₀ = B/μr.",
      rez: { seDa: [`${q("B")} = 0.8&nbsp;T`, `${q("mur")} = 2000`], si: ["all quantities are in SI"], pasi: [`${q("B0v")} = ${fr(q("B"), q("mur"))} = ${fr("0.8", "2000")}&nbsp;T = ${s("4", -4, "T")} = 0.4&nbsp;mT`], r: `${q("B0v")} = 0.4&nbsp;mT` } },
    { id: "p6", nivel: 3, text: "At a certain current, with a core of μr = 3000, the induction in an electromagnet is 1.5&nbsp;T. The same current flows through the same coil with a core of μr = 500. Determine the new induction and the force that would act in this field on a 10&nbsp;cm conductor carrying 2&nbsp;A, perpendicular to the lines.",
      cer: [{ l: q("B"), u: "T", v: 0.25 }, { l: q("Fem"), u: "N", v: 0.05 }], indiciu: "B₀ is the same in both cases; then apply Fm = IlB.",
      rez: { seDa: [`${sb("μ", "r1")} = 3000; ${sb("B", "1")} = 1.5&nbsp;T`, `${sb("μ", "r2")} = 500`, `${q("lcd")} = 10&nbsp;cm; ${q("I")} = 2&nbsp;A`], si: [`${q("lcd")} = 0.1&nbsp;m`], pasi: [`${q("B0v")} = ${fr("1.5", "3000")}&nbsp;T = ${s("5", -4, "T")}`, `${sb("B", "2")} = 500 × 5${p10(-4)}&nbsp;T = 0.25&nbsp;T`, `${q("Fem")} = ${q("I")}${q("lcd")}${sb("B", "2")} = 2 × 0.1 × 0.25&nbsp;N = 0.05&nbsp;N`], r: `${q("B")} = 0.25&nbsp;T; ${q("Fem")} = 0.05&nbsp;N` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "Power stations, wireless chargers and induction hobs all use the same phenomenon, discovered by Faraday in 1831: a changing magnetic field produces an electric current. You will learn when an induced current appears, what magnetic flux is, how to find the direction of the induced current and how to calculate the induced emf.",
  invata: [
    { t: "p", h: `Oersted's experiment (1820) showed that a current creates a magnetic field. In 1821 Michael Faraday asked the reverse question: can an electric current be obtained with the help of a magnetic field? After ten years of experiments, in 1831 he discovered <b>electromagnetic induction</b>.` },
    { t: "p", h: `<b>a. The phenomenon.</b> Faraday wound two coils on an iron ring. The first was connected to a direct-current source through a switch, the second to a sensitive galvanometer. When the circuit of the first coil was closed, the galvanometer needle jumped and returned to zero; when it was opened, the needle jumped in the opposite direction. As long as the current in the first coil was constant, the needle stayed at zero.` },
    { t: "sim", nume: "inelFaraday" },
    { t: "def", titlu: "Electromagnetic induction", h: `<p>The phenomenon of an electric current appearing in a closed circuit by means of a changing magnetic field is called <b>electromagnetic induction</b>. The current that appears is called the <b>induced current</b>.</p>` },
    { t: "p", h: `Faraday pushed a bar magnet into a coil connected to a galvanometer. The needle deflected only while the magnet moved along the axis of the coil and returned to zero when the magnet stopped. The faster the magnet moved, the larger the induced current. When the magnet moved perpendicular to the axis of the coil, no current appeared. The same results are obtained if the magnet stays still and the coil moves: the current appears with the <b>relative motion</b> of the magnet and the coil.` },
    { t: "fig", id: "magnetBobina", cap: "The induced current appears only when the magnet approaches or moves away.",
      pts: [
        { x: 16.8, y: 18.1, t: "The magnet approaches", d: "The galvanometer needle deflects one way.", k: ["a"] },
        { x: 50.0, y: 18.1, t: "The magnet moves away", d: "The needle deflects the opposite way.", k: ["b"] },
        { x: 83.2, y: 18.1, t: "Sideways motion", d: "The magnet moves perpendicular to the axis of the coil: no current appears.", k: ["c"] }
      ] },
    { t: "p", h: `Electromagnetic induction has many applications: generators, motors, transformers, radios. In the <b>dynamic microphone</b>, the membrane attached to a coil vibrates under sound waves in a strong magnetic field, and a varying emf with the frequency of the sound appears in the coil. Induced currents in bulk conductors are called <b>eddy currents</b> (Foucault currents); they strongly heat the metal. The <b>induction furnace</b> is based on this effect: a metal body is heated in the changing field of a coil carrying alternating current.` },
    { t: "p", h: `<b>b. The magnetic flux.</b> In all the experiments the number of induction lines crossing the surface bounded by the turns of the coil changes. The number of lines crossing a flat surface of area ${q("Ssp")} is maximum when the lines are perpendicular to the surface and zero when they are parallel to it. In general it equals the number of lines crossing the projection of the surface onto the plane perpendicular to the lines: ${q("Sn")} = ${q("Ssp")} cos α, where α is the angle between the normal to the surface and the vector ${q("B")}.` },
    { t: "def", titlu: "The magnetic flux", h: `<p>The <b>magnetic flux</b> ${q("Phi")} through a flat surface of area ${q("Ssp")}, placed in a uniform field of induction ${q("B")}, equals the product of the magnitude of the induction and the area of the projection of the surface onto the plane perpendicular to the lines:</p><p style="text-align:center">${q("Phi")} = ${q("B")}${q("Sn")} = ${q("B")}${q("Ssp")} cos α.</p><p>The SI unit is the <b>weber</b> (Wb): 1&nbsp;Wb = 1&nbsp;T·m². For a coil with ${q("Ns")} identical turns the flux is ${q("Ns")} times larger: ${q("Phi")} = ${q("Ns")}${q("B")}${q("Ssp")} cos α.</p>` },
    { t: "fbox", titlu: "of the magnetic flux", f: `${q("Phi")} = ${q("B")} · ${q("Ssp")} · cos α`, q: ["Phi", "B", "Ssp"], forme: { B: `${q("B")} = ${fr(q("Phi"), `${q("Ssp")} · cos α`)}`, Ssp: `${q("Ssp")} = ${fr(q("Phi"), `${q("B")} · cos α`)}` }, nota: "α is the angle between the normal to the surface and the vector B; for a coil with N turns Φ = NBS cos α." },
    { t: "fig", id: "flux", cap: "The flux through the surface S equals the flux through its projection Sn.",
      pts: [
        { x: 88.9, y: 12, t: "The induction lines", d: "The field is uniform, the lines are parallel.", k: ["B"] },
        { x: 58, y: 80, t: "The surface S", d: "It is seen from the side, as a slanted segment.", k: ["S"] },
        { x: 43.9, y: 11, t: "The projection Sn", d: "The projection onto the plane perpendicular to the lines: Sn = S cos α. The same lines cross it.", k: ["Sn"] },
        { x: 65.4, y: 23.8, t: "The normal and the angle α", d: "α is the angle between the normal to the surface and the vector B.", k: ["n"] }
      ] },
    { t: "sim", nume: "flux" },
    { t: "p", h: `In 1833 Emil Lenz noticed that the change ΔΦ of the inducing flux and the change of the flux of the field created by the induced current always have opposite signs. When the magnet approaches, the inducing flux grows (ΔΦ &gt; 0) and the induced field ${sb("B", "i")} points opposite to the field of the magnet; when it moves away (ΔΦ &lt; 0) ${sb("B", "i")} points the same way as the field of the magnet.` },
    { t: "def", titlu: "Lenz's rule", h: `<p>The induced current has such a direction that the induced magnetic flux <b>opposes the change</b> of the inducing magnetic flux.</p><p><b>How we apply it:</b> 1) we find the sign of the change ΔΦ of the inducing flux; 2) if ΔΦ &gt; 0, the induced field ${sb("B", "i")} points opposite to ${q("B")}, if ΔΦ &lt; 0, it points the same way; 3) with the corkscrew rule applied to ${sb("B", "i")} we find the direction of the induced current.</p>` },
    { t: "fig", id: "lenz", cap: "Lenz's rule: when the magnet approaches (a) and when it moves away (b).",
      pts: [
        { x: 3.5, y: 16.7, t: "The magnet approaches", d: "The flux through the coil grows: ΔΦ > 0.", k: ["a"] },
        { x: 45.3, y: 94.6, t: "The induced field in case (a)", d: "It points opposite to the field of the magnet; the end of the coil facing the magnet becomes a north pole and repels the magnet.", k: ["a"] },
        { x: 54.0, y: 16.7, t: "The magnet moves away", d: "The flux decreases: ΔΦ < 0.", k: ["b"] },
        { x: 95.8, y: 94.6, t: "The induced field in case (b)", d: "It points the same way as the field of the magnet; the end of the coil becomes a south pole and attracts the magnet.", k: ["b"] }
      ] },
    { t: "sim", nume: "lenz" },
    { t: "stop", q: "The north pole of a magnet approaches a closed coil. Which pole appears on the end of the coil facing the magnet, and how does the coil act on the magnet?",
      opt: ["A south pole; it attracts the magnet", "A north pole; it repels the magnet", "A north pole; it attracts the magnet", "No pole appears"], c: 1,
      ex: "The induced current opposes the approach: a north pole appears, which repels the north pole of the magnet.", indiciu: "The induced current opposes the cause that produced it." },
    { t: "p", h: `Lenz's rule expresses a general property: <i>an external action on a system causes processes in it that tend to weaken the results of that action</i>. A light aluminium ring hanging on threads moves away from an approaching magnet and follows a magnet that moves away. If the ring has a cut, no current flows and the ring does not move.` },
    { t: "p", h: `<b>c. The law of induction.</b> The existence of the induced current shows that an <b>induced electromotive force</b> (emf) appears in the circuit. Faraday found that it is larger the faster the magnetic flux through the circuit changes. The ratio ΔΦ/Δt is called the rate of change of the magnetic flux.` },
    { t: "def", titlu: "The law of electromagnetic induction (Faraday's law)", h: `<p>The induced emf in a closed circuit equals the rate of change of the magnetic flux through the surface bounded by the circuit, taken with the opposite sign:</p><p style="text-align:center">${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}.</p><p>The minus sign expresses Lenz's rule. The law gives 1&nbsp;Wb = 1&nbsp;V·s: a flux of 1&nbsp;Wb reduced uniformly to zero in 1&nbsp;s produces an emf of 1&nbsp;V.</p>` },
    { t: "fbox", titlu: "of the law of induction", f: `${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}`, q: ["emfi", "DPhi", "Dt"], forme: { Dt: `${q("Dt")} = ${fr(`|${q("DPhi")}|`, `|${q("emfi")}|`)}`, Ii: `${q("Ii")} = ${fr(`|${q("emfi")}|`, q("Rcirc"))}` }, nota: "For a coil with N turns the emf is N times larger." },
    { t: "p", h: `The induced emf is not concentrated at a particular place in the circuit. The change of the magnetic flux produces a <b>vortex electric field</b> with closed lines, which sets the charge carriers into ordered motion.` },
    { t: "p", h: `<b>A conductor moving in a magnetic field.</b> Consider a conductor of length ${q("lcd")} moving with velocity ${q("vp")} perpendicular to the lines of the uniform field ${q("B")}. The Lorentz force acts on the charge carriers and pushes them towards the ends of the conductor. The charges build up at the ends and create in the conductor an electric field ${q("E")}. The separation stops when the electric force becomes equal to the Lorentz force: <i>qE</i> = <i>q</i>υ<i>B</i>, that is <i>E</i> = υ<i>B</i>. The potential difference between the ends, equal to the emf, is ${q("emfi")} = <i>El</i> = ${q("B")}${q("lcd")}${q("vp")}.` },
    { t: "fbox", titlu: "of the emf in a moving conductor", f: `${q("emfi")} = ${q("B")} · ${q("lcd")} · ${q("vp")} · sin α`, q: ["emfi", "B", "lcd", "vp"], forme: { vp: `${q("vp")} = ${fr(q("emfi"), `${q("B")} · ${q("lcd")} · sin α`)}` }, nota: "α is the angle between the velocity of the conductor and the vector B (the conductor being perpendicular to the lines)." },
    { t: "def", titlu: "The right-hand rule", h: `<p>We place the right hand so that the induction lines enter the palm and the outstretched thumb shows the direction of the conductor's velocity. Then the other four fingers show the direction of the induced current in the conductor.</p>` },
    { t: "fig", id: "baraMobila", cap: "A bar sliding on rails in a magnetic field: the induced current appears.",
      pts: [
        { x: 90.9, y: 10.4, t: "The field", d: "The induction lines go into the drawing.", k: ["B"] },
        { x: 55.9, y: 51.4, t: "The bar", d: "The Lorentz force pushes the positive charges towards the upper end: \"+\" appears there and \"−\" at the bottom.", k: ["bara", "FL"] },
        { x: 67.5, y: 51.6, t: "The velocity of the bar", d: "The bar moves to the right, increasing the area of the circuit.", k: ["v"] },
        { x: 50.1, y: 23.9, t: "The induced current", d: "It flows up through the bar (right-hand rule) and closes the circuit through the resistor R.", k: ["I"] },
        { x: 9, y: 50, t: "The resistor R", d: "It closes the circuit; the current flows down through it.", k: ["sine"] }
      ] },
    { t: "sim", nume: "baraMobila" },
    { t: "exemplu", titlu: "A worked problem from the textbook", enunt: "A square frame with a side of 10&nbsp;cm is made of a 100&nbsp;m conductor with a resistance of 10&nbsp;Ω, whose ends are joined. The frame lies on a table, and the vertical component of the Earth's field, 50&nbsp;μT, is perpendicular to its plane. What charge flows through the frame when it is turned to the position in which the field lines are parallel to its plane?",
      seDa: ["a = 10&nbsp;cm", "l = 100&nbsp;m", `${q("Rcirc")} = 10&nbsp;Ω`, `${q("B")} = 50&nbsp;μT`], si: [`a = 0.1&nbsp;m; ${q("B")} = ${s("5", -5, "T")}`],
      pasi: [`From Ohm's law and the law of induction: Δq = ${q("Ii")}Δt = ${fr(`|${q("DPhi")}|`, q("Rcirc"))}; the charge does not depend on how fast we turn the frame.`, `${q("Ns")} = ${fr("l", "4a")} = ${fr("100", "0.4")} = 250 turns; ${q("Ssp")} = a<sup>2</sup> = 0.01&nbsp;m²`, `${sb("Φ", "1")} = ${q("Ns")}${q("B")}${q("Ssp")} cos 0° = 250 × 5${p10(-5)} × 0.01&nbsp;Wb = ${s("1.25", -4, "Wb")}; ${sb("Φ", "2")} = 0`, `Δq = ${fr(`1.25${p10(-4)}`, "10")}&nbsp;C = ${s("1.25", -5, "C")}`], r: "Δq = 12.5&nbsp;μC" },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "19th-century photograph", titlu: "Michael Faraday (1791–1867)", h: "An English physicist and chemist. In 1821 he built the model of the first electric motor, discovered electromagnetic induction (1831) and the laws of electrolysis (1833). He introduced the notions of field, ion, anode, cathode and electrolyte. The unit of capacitance, the farad, is named after him." },
    { t: "ist", img: "img/savant-lenz.webp", sursa: "19th-century engraving", titlu: "Emil Lenz (1804–1865)", h: "Physicist born in Tartu, professor in Saint Petersburg. In his youth he sailed around the world and measured the salinity of the oceans. In 1833 he formulated the rule that gives the direction of the induced current, and in 1842 he established, independently of Joule, the law of the heat released by a current." },
    { t: "ext", titlu: "For the curious", h: "An induction hob has no heating element: under its surface there is a coil carrying high-frequency alternating current. Its changing field induces eddy currents right in the bottom of the steel pan, which heats up while the hob stays relatively cool." },
    { t: "ret", titlu: "Remember", h: `<p>The induced current appears when the magnetic flux through the circuit changes. ${q("Phi")} = ${q("B")}${q("Ssp")} cos α, in webers. Lenz's rule: the induced current opposes the change of the flux.</p><p>Law of induction: ${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}. Moving conductor: ${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α; the direction of the current is given by the right-hand rule.</p>` },
    { t: "marimi", lista: ["Phi", "Ssp", "Sn", "B", "Ns", "emfi", "DPhi", "Dt", "Ii", "Rcirc", "Dqi", "vp", "lcd"] },
    { t: "concepte", lista: ["electromagnetic induction", "induced current", "eddy currents", "induction furnace", "magnetic flux", "weber", "Lenz's rule", "law of induction", "induced electromotive force", "vortex electric field", "right-hand rule"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "In what year did Faraday discover electromagnetic induction?", opt: ["1820", "1821", "1831", "1833"], c: 2, ex: "In 1820 Oersted discovered the action of a current on a magnetic needle, and in 1831 Faraday discovered electromagnetic induction." },
    { id: "q2", tip: "unic", text: "When does an induced current appear in a closed coil?", opt: ["When there is a magnet inside it", "When the magnetic flux through it changes", "When it is made of copper", "Only when a direct current flows through it"], c: 1, ex: "The condition is a change of the magnetic flux." },
    { id: "q3", tip: "af", text: "A magnet lying still inside a closed coil produces an induced current in it.", c: false, ex: "False. The flux does not change, so no current appears." },
    { id: "q4", tip: "unic", text: "The normal to a loop is perpendicular to the induction lines. What is the flux through the loop?", opt: ["Maximum, BS", "Zero", "BS/2", "It cannot be said"], c: 1, ex: "α = 90°, cos 90° = 0; the lines are parallel to the plane of the loop." },
    { id: "q5", tip: "unic", text: "What is 1 weber equal to?", opt: ["1 T·m²", "1 T/m²", "1 V/s", "1 A·m"], c: 0, ex: "Φ = BS; also 1 Wb = 1 V·s." },
    { id: "q6", tip: "comp", text: "A loop of 50&nbsp;cm² is in a 0.2&nbsp;T field, with its normal parallel to the lines. The flux through it is ___ ·10⁻³ Wb.", num: true, c: [1], ex: "Φ = BS = 0.2 × 50·10⁻⁴ Wb = 10⁻³ Wb." },
    { id: "q7", tip: "unic", text: "The north pole of a magnet moves away from a closed coil. Which pole appears on the end of the coil facing the magnet?", opt: ["A north pole", "A south pole", "No pole", "Both poles"], c: 1, ex: "The induced current opposes the moving away: the south pole attracts the north pole of the magnet." },
    { id: "q8", tip: "mult", text: "What does the induced emf in a bar moving perpendicular to the lines of a uniform field depend on?", opt: ["On the induction of the field", "On the length of the bar", "On the speed of the bar", "On the mass of the bar", "On the resistance of the circuit"], c: [0, 1, 2], ex: "ℰi = Blυ; the resistance affects the current, not the emf." },
    { id: "q9", tip: "pot", text: "Match each device or rule with what it explains.", st: ["The dynamic microphone", "The induction furnace", "Lenz's rule", "Faraday's law"], dr: ["the value of the induced emf", "the direction of the induced current", "the coil vibrates in the field of the magnet", "eddy currents heat the metal"], c: [2, 3, 1, 0], ex: "The law gives the value of the emf, Lenz's rule gives the direction." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determine the magnetic flux through a flat surface of 100&nbsp;cm² in a field of induction 0.6&nbsp;T whose lines make an angle of 30° with the surface.",
      cer: [{ l: q("Phi"), u: U(-3, "Wb"), v: 3 }], indiciu: "The angle between the normal and B is 90° − 30° = 60°.",
      rez: { seDa: [`${q("Ssp")} = 100&nbsp;cm²`, `${q("B")} = 0.6&nbsp;T`, "angle with the surface: 30°"], si: [`${q("Ssp")} = 0.01&nbsp;m²`], pasi: ["α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0.6 × 0.01 × 0.5&nbsp;Wb = ${s("3", -3, "Wb")}`], r: `${q("Phi")} = 3&nbsp;mWb` } },
    { id: "p2", nivel: 1, text: "The magnetic flux through a loop decreased uniformly by 6&nbsp;mWb in 0.02&nbsp;s. What induced emf appeared in the loop?",
      cer: [{ l: `|${q("emfi")}|`, u: "V", v: 0.3 }], indiciu: "Divide the magnitude of the change of flux by the time interval.",
      rez: { seDa: [`|${q("DPhi")}| = 6&nbsp;mWb`, `${q("Dt")} = 0.02&nbsp;s`], si: [`|${q("DPhi")}| = ${s("6", -3, "Wb")}`], pasi: [`|${q("emfi")}| = ${fr(`|${q("DPhi")}|`, q("Dt"))} = ${fr(`6${p10(-3)}`, "0.02")}&nbsp;V = 0.3&nbsp;V`], r: `|${q("emfi")}| = 0.3&nbsp;V` } },
    { id: "p3", nivel: 2, text: "A coil of 200 turns, each of area 20&nbsp;cm², has a resistance of 10&nbsp;Ω. The induction of the field, perpendicular to the turns, grows uniformly from 0 to 0.5&nbsp;T in 0.1&nbsp;s. Determine the induced emf and the induced current.",
      cer: [{ l: `|${q("emfi")}|`, u: "V", v: 2 }, { l: q("Ii"), u: "A", v: 0.2 }], indiciu: "The total flux through the coil is NBS.",
      rez: { seDa: [`${q("Ns")} = 200`, `${q("Ssp")} = 20&nbsp;cm²`, `${q("Rcirc")} = 10&nbsp;Ω`, `Δ${q("B")} = 0.5&nbsp;T`, `${q("Dt")} = 0.1&nbsp;s`], si: [`${q("Ssp")} = ${s("2", -3, "m²")}`], pasi: [`${q("DPhi")} = ${q("Ns")}Δ${q("B")}${q("Ssp")} = 200 × 0.5 × 2${p10(-3)}&nbsp;Wb = 0.2&nbsp;Wb`, `|${q("emfi")}| = ${fr("0.2", "0.1")}&nbsp;V = 2&nbsp;V; ${q("Ii")} = ${fr("2", "10")}&nbsp;A = 0.2&nbsp;A`], r: `|${q("emfi")}| = 2&nbsp;V; ${q("Ii")} = 0.2&nbsp;A` } },
    { id: "p4", nivel: 2, text: "A 0.4&nbsp;m bar slides on rails at 5&nbsp;m/s perpendicular to the lines of a 0.2&nbsp;T field. The resistance of the circuit is 2&nbsp;Ω. Determine the induced emf, the induced current and the force with which the field brakes the bar.",
      cer: [{ l: q("emfi"), u: "V", v: 0.4 }, { l: q("Ii"), u: "A", v: 0.2 }, { l: q("Fem"), u: "N", v: 0.016 }], indiciu: "ℰi = Blυ; the braking force is the electromagnetic force IlB.",
      rez: { seDa: [`${q("lcd")} = 0.4&nbsp;m`, `${q("vp")} = 5&nbsp;m/s`, `${q("B")} = 0.2&nbsp;T`, `${q("Rcirc")} = 2&nbsp;Ω`], si: ["all quantities are in SI"], pasi: [`${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} = 0.2 × 0.4 × 5&nbsp;V = 0.4&nbsp;V`, `${q("Ii")} = ${fr(q("emfi"), q("Rcirc"))} = ${fr("0.4", "2")}&nbsp;A = 0.2&nbsp;A`, `${q("Fem")} = ${q("Ii")}${q("lcd")}${q("B")} = 0.2 × 0.4 × 0.2&nbsp;N = 0.016&nbsp;N (by Lenz's rule, opposite to the velocity)`], r: `0.4&nbsp;V; 0.2&nbsp;A; 0.016&nbsp;N` } },
    { id: "p5", nivel: 2, real: true, text: "A loop of 50&nbsp;cm², closed through a 200&nbsp;μF capacitor, is in a uniform magnetic field perpendicular to its plane. The induction changes at a rate of 1000&nbsp;T/s. Determine the charge on the plates of the capacitor.",
      cer: [{ l: q("q"), u: U(-3, "C"), v: 1 }], indiciu: "The voltage on the capacitor equals the induced emf: ℰi = S·ΔB/Δt.",
      rez: { seDa: [`${q("Ssp")} = 50&nbsp;cm²`, "C = 200&nbsp;μF", `Δ${q("B")}/${q("Dt")} = 1000&nbsp;T/s`], si: [`${q("Ssp")} = ${s("5", -3, "m²")}; C = ${s("2", -4, "F")}`], pasi: [`|${q("emfi")}| = ${q("Ssp")}${fr(`Δ${q("B")}`, q("Dt"))} = 5${p10(-3)} × 1000&nbsp;V = 5&nbsp;V`, `${q("q")} = C|${q("emfi")}| = 2${p10(-4)} × 5&nbsp;C = ${s("1", -3, "C")}`], r: `${q("q")} = 1&nbsp;mC` } },
    { id: "p6", nivel: 3, real: true, text: "A conductor shaped as an equilateral triangle with a side of 4&nbsp;cm and a resistance of 0.5&nbsp;Ω is in a uniform 0.05&nbsp;T field perpendicular to its plane. The conductor is reshaped into a circle in the same plane. What charge flows through the conductor?",
      cer: [{ l: q("Dqi"), u: U(-6, "C"), v: 45.3 }], indiciu: "The perimeter stays the same; Δq = BΔS/R.",
      rez: { seDa: ["a = 4&nbsp;cm", `${q("Rcirc")} = 0.5&nbsp;Ω`, `${q("B")} = 0.05&nbsp;T`], si: ["a = 0.04&nbsp;m; perimeter P = 0.12&nbsp;m"], pasi: [`Triangle: ${sb("S", "1")} = ${fr(`a<sup>2</sup>${rad("3")}`, "4")} = ${fr(`0.0016 × 1.732`, "4")}&nbsp;m² ≈ ${s("6.93", -4, "m²")}`, `Circle: ${sb("S", "2")} = ${fr("P<sup>2</sup>", "4π")} = ${fr("0.0144", "12.566")}&nbsp;m² ≈ ${s("1.146", -3, "m²")}`, `${q("Dqi")} = ${fr(`${q("B")}(${sb("S", "2")} − ${sb("S", "1")})`, q("Rcirc"))} = ${fr(`0.05 × 4.53${p10(-4)}`, "0.5")}&nbsp;C ≈ ${s("4.53", -5, "C")}`], r: `${q("Dqi")} ≈ 45&nbsp;μC` } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "When an appliance with a motor or a coil is unplugged, a spark sometimes jumps in the socket. The cause is self-induction: the coil resists any change of the current in it. You will learn how self-induction is observed, what inductance is and how the self-induced emf is calculated.",
  invata: [
    { t: "p", h: `If a changing current flows through the turns of a coil, it creates inside it a magnetic field with a changing flux. By Faraday's law, an induced emf appears in the turns of the same coil, caused by the change of the current in it. The phenomenon was discovered by the American physicist Joseph Henry.` },
    { t: "def", titlu: "Self-induction", h: `<p><b>Self-induction</b> is the phenomenon of an induced emf appearing in a circuit because of the change of the current in that same circuit.</p>` },
    { t: "p", h: `<b>The experiment.</b> To a direct-current source we connect two branches in parallel: one contains a coil with an iron core ${q("Lind")} and the lamp ${sb("B", "1")}, the other a rheostat ${q("Rcirc")} and the lamp ${sb("B", "2")}, identical to the first. We set the rheostat so that the resistances of the branches are equal: with a steady current the lamps glow equally.` },
    { t: "p", h: `When the switch is closed, the lamp ${sb("B", "1")} lights up later than ${sb("B", "2")}. The current grows quickly from zero, so does the flux through the coil, and a <b>self-induced emf</b> appears in the turns. By Lenz's rule it has the polarity opposite to that of the source, it slows down the ordered motion of the electrons, and the current in the branch with the coil grows more slowly. When the current becomes steady, the self-induced emf disappears and the lamps glow equally.` },
    { t: "fig", id: "autoind", cap: "Self-induction when the circuit is closed: the diagram and the graph of the currents.",
      pts: [
        { x: 6, y: 56, t: "The source and the switch K", d: "When K is closed, the current starts in both branches.", k: ["sursa"] },
        { x: 24.5, y: 14.6, t: "The branch with the coil", d: "The self-induced emf opposes the growth of the current: lamp B₁ lights up later.", k: ["L"] },
        { x: 27, y: 80, t: "The branch with the rheostat", d: "The current reaches its steady value at once: lamp B₂ lights up at once.", k: ["R"] },
        { x: 77.4, y: 44.8, t: "The graph", d: "The current through the coil grows gradually to the same value.", k: ["grafic"] }
      ] },
    { t: "sim", nume: "autoind" },
    { t: "p", h: `Self-induction also occurs when the circuit is opened: the current decreases quickly, the flux through the coil decreases, and the self-induced emf has the same polarity as the source. The current decreases more slowly, and the lamps do not go out at once. It is easier to observe with a lamp connected in parallel with the coil: when the switch is opened the source is disconnected, but the lamp still glows quite brightly for a short time.` },
    { t: "p", h: `Self-induction resembles <b>inertia</b> in mechanics: the velocity of a body cannot change instantly, and the current in a circuit with a coil cannot grow or fall instantly. Just as mass is the measure of inertia, the quantity that characterises the self-induction of a circuit is called <b>inductance</b>.` },
    { t: "def", titlu: "Inductance", h: `<p>The coil's own magnetic flux is proportional to the current: ${q("Phi")} = ${q("Lind")}${q("I")}. The physical quantity equal to the ratio of the magnetic flux through the coil to the current in it is called the <b>inductance</b> of the coil:</p><p style="text-align:center">${q("Lind")} = ${fr(q("Phi"), q("I"))}.</p><p>The inductance depends on the shape and dimensions of the coil and on the magnetic properties of the core. The SI unit is the <b>henry</b> (H): 1&nbsp;H = 1&nbsp;Wb/A.</p>` },
    { t: "fbox", titlu: "of the coil's own flux", f: `${q("Phi")} = ${q("Lind")} · ${q("I")}`, q: ["Phi", "Lind", "I"], forme: { Lind: `${q("Lind")} = ${fr(q("Phi"), q("I"))}`, I: `${q("I")} = ${fr(q("Phi"), q("Lind"))}` } },
    { t: "def", titlu: "Self-induced emf", h: `<p>From the law of induction, for a changing current:</p><p style="text-align:center">${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}.</p><p>The self-induced emf is directly proportional to the rate of change of the current, and the constant of proportionality is the inductance. This gives another definition: a circuit has an inductance of 1&nbsp;H if a uniform change of the current by 1&nbsp;A/s produces in it a self-induced emf of 1&nbsp;V, that is 1&nbsp;H = 1&nbsp;V·s/A.</p>` },
    { t: "fbox", titlu: "of the self-induced emf", f: `${q("emfa")} = −${q("Lind")} · ${fr(q("DI"), q("Dt"))}`, q: ["emfa", "Lind", "DI", "Dt"], forme: { Lind: `${q("Lind")} = ${fr(`|${q("emfa")}| · ${q("Dt")}`, `|${q("DI")}|`)}`, Dt: `${q("Dt")} = ${fr(`${q("Lind")} · |${q("DI")}|`, `|${q("emfa")}|`)}` } },
    { t: "stop", q: "In two coils the current changes equally fast. The inductance of the first coil is 3 times larger. How do the self-induced emfs compare?",
      opt: ["They are equal", "In the first coil it is 3 times larger", "In the first coil it is 3 times smaller", "In the first coil it is 9 times larger"], c: 1,
      ex: "ℰa = L·ΔI/Δt: at the same rate of change of the current the emf is proportional to L.", indiciu: "Which quantity in the formula differs?" },
    { t: "exemplu", enunt: "A coil with an inductance of 50&nbsp;mH carries a direct current of 2&nbsp;A. What self-induced emf appears at the terminals of the coil if, when the circuit is opened, the current falls uniformly to zero in 1&nbsp;ms?",
      seDa: [`${q("Lind")} = 50&nbsp;mH`, `${q("DI")} = 0 − 2&nbsp;A = −2&nbsp;A`, `${q("Dt")} = 1&nbsp;ms`], si: [`${q("Lind")} = 0.05&nbsp;H; ${q("Dt")} = 10<sup>−3</sup>&nbsp;s`],
      pasi: [`${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))} = −0.05 × ${fr("−2", "10<sup>−3</sup>")}&nbsp;V = 100&nbsp;V`], r: `${q("emfa")} = 100&nbsp;V, much larger than the usual voltage of the source` },
    { t: "ist", img: "img/savant-henry.webp", sursa: "19th-century portrait", titlu: "Joseph Henry (1797–1878)", h: "An American physicist. He built powerful electromagnets, discovered self-induction and studied electromagnetic induction independently of Faraday. The unit of inductance, the henry, is named after him." },
    { t: "ext", titlu: "For the curious", h: "When a circuit with a coil is opened suddenly, the self-induced emf can be many times larger than the voltage of the source and cause sparks between the contacts. The ignition coil of petrol engines is based on this effect: it produces the spark in the spark plug." },
    { t: "ret", titlu: "Remember", h: `<p>Self-induction is the appearance of an emf in a circuit because of the change of the current in it. It opposes both the growth and the decrease of the current, like inertia.</p><p>${q("Phi")} = ${q("Lind")}${q("I")}; inductance is measured in henries. ${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}.</p>` },
    { t: "marimi", lista: ["Lind", "Phi", "I", "emfa", "DI", "Dt"] },
    { t: "concepte", lista: ["self-induction", "of the self-induced emf", "inertia", "inductance", "henry"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is self-induction?", opt: ["The appearance of an emf in a circuit because of the change of the current in that same circuit", "The appearance of a current in a magnet", "The heating of a conductor by a current", "The attraction of two coils"], c: 0, ex: "The changing flux is created by the current of the circuit itself." },
    { id: "q2", tip: "unic", text: "Lamp B₁ is connected in series with a coil, and lamp B₂ with a rheostat of the same resistance. What is observed when the circuit is closed?", opt: ["B₁ lights up later", "B₂ lights up later", "They light up at the same time", "B₁ does not light up"], c: 0, ex: "The self-induced emf slows the growth of the current through the coil." },
    { id: "q3", tip: "af", text: "A self-induced emf appears in a coil carrying a steady direct current.", c: false, ex: "False. The current does not change, so the flux does not change." },
    { id: "q4", tip: "unic", text: "What is 1 henry equal to?", opt: ["1 Wb/A", "1 Wb·A", "1 A/Wb", "1 V/A"], c: 0, ex: "L = Φ/I; also 1 H = 1 V·s/A." },
    { id: "q5", tip: "unic", text: "The inductance of a coil doubled, and the rate of change of the current stayed the same. How did the self-induced emf change?", opt: ["It doubled", "It was halved", "It did not change", "It became 4 times larger"], c: 0, ex: "ℰa = L·ΔI/Δt." },
    { id: "q6", tip: "comp", text: "In a coil with an inductance of 0.2&nbsp;H the current grows uniformly by 50&nbsp;A every second. The self-induced emf is ___ V.", num: true, c: [10], ex: "|ℰa| = L·ΔI/Δt = 0.2 × 50 V = 10 V." },
    { id: "q7", tip: "mult", text: "What does the inductance of a coil depend on?", opt: ["On the shape of the coil", "On the dimensions of the coil", "On the core of the coil", "On the current in it"], c: [0, 1, 2], ex: "L is a property of the coil; the flux and the current are proportional." },
    { id: "q8", tip: "af", text: "In electric circuits inductance plays a role similar to that of mass in mechanics.", c: true, ex: "True: it is a measure of the \"inertia\" of the current." },
    { id: "q9", tip: "pot", text: "Match each situation with what happens in the circuit with a coil.", st: ["Closing the circuit", "Opening the circuit", "Steady current", "Inserting an iron core"], dr: ["no self-induced emf appears", "the inductance grows", "the current grows gradually", "the current decreases gradually, sparks may appear"], c: [2, 3, 0, 1], ex: "The self-induced emf appears only when the current changes." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A 50&nbsp;mH coil carries a current of 2&nbsp;A. When the circuit is opened, the current falls uniformly to zero in 1&nbsp;ms. What self-induced emf appears?",
      cer: [{ l: `|${q("emfa")}|`, u: "V", v: 100 }], indiciu: "Convert the millihenries and the milliseconds into SI units.",
      rez: { seDa: [`${q("Lind")} = 50&nbsp;mH`, `|${q("DI")}| = 2&nbsp;A`, `${q("Dt")} = 1&nbsp;ms`], si: [`${q("Lind")} = 0.05&nbsp;H; ${q("Dt")} = 0.001&nbsp;s`], pasi: [`|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0.05 × ${fr("2", "0.001")}&nbsp;V = 100&nbsp;V`], r: `|${q("emfa")}| = 100&nbsp;V` } },
    { id: "p2", nivel: 1, text: "A coil with an inductance of 0.4&nbsp;H carries a current of 3&nbsp;A. Determine the coil's own magnetic flux.",
      cer: [{ l: q("Phi"), u: "Wb", v: 1.2 }], indiciu: "Φ = LI.",
      rez: { seDa: [`${q("Lind")} = 0.4&nbsp;H`, `${q("I")} = 3&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${q("Phi")} = ${q("Lind")}${q("I")} = 0.4 × 3&nbsp;Wb = 1.2&nbsp;Wb`], r: `${q("Phi")} = 1.2&nbsp;Wb` } },
    { id: "p3", nivel: 2, text: "When the current in a coil changes uniformly by 3&nbsp;A in 0.05&nbsp;s, a self-induced emf of 12&nbsp;V appears in it. Determine the inductance of the coil.",
      cer: [{ l: q("Lind"), u: "H", v: 0.2 }], indiciu: "Express L from the formula of the self-induced emf.",
      rez: { seDa: [`|${q("DI")}| = 3&nbsp;A`, `${q("Dt")} = 0.05&nbsp;s`, `|${q("emfa")}| = 12&nbsp;V`], si: ["all quantities are in SI"], pasi: [`${q("Lind")} = ${fr(`|${q("emfa")}|${q("Dt")}`, `|${q("DI")}|`)} = ${fr("12 × 0.05", "3")}&nbsp;H = 0.2&nbsp;H`], r: `${q("Lind")} = 0.2&nbsp;H` } },
    { id: "p4", nivel: 2, text: "A 0.5&nbsp;H coil carries a current of 4&nbsp;A. In what time must the current fall uniformly to zero for the self-induced emf to be 200&nbsp;V?",
      cer: [{ l: q("Dt"), u: "s", v: 0.01 }], indiciu: "Δt = L|ΔI|/|ℰa|.",
      rez: { seDa: [`${q("Lind")} = 0.5&nbsp;H`, `|${q("DI")}| = 4&nbsp;A`, `|${q("emfa")}| = 200&nbsp;V`], si: ["all quantities are in SI"], pasi: [`${q("Dt")} = ${fr(`${q("Lind")}|${q("DI")}|`, `|${q("emfa")}|`)} = ${fr("0.5 × 4", "200")}&nbsp;s = 0.01&nbsp;s`], r: `${q("Dt")} = 0.01&nbsp;s = 10&nbsp;ms` } },
    { id: "p5", nivel: 2, text: "At a current of 2&nbsp;A the coil's own flux is 6&nbsp;mWb. Determine the inductance of the coil and its flux at a current of 5&nbsp;A.",
      cer: [{ l: q("Lind"), u: U(-3, "H"), v: 3 }, { l: `${q("Phi")}′`, u: U(-3, "Wb"), v: 15 }], indiciu: "The inductance does not depend on the current.",
      rez: { seDa: [`${sb("I", "1")} = 2&nbsp;A; ${sb("Φ", "1")} = 6&nbsp;mWb`, `${sb("I", "2")} = 5&nbsp;A`], si: [`${sb("Φ", "1")} = ${s("6", -3, "Wb")}`], pasi: [`${q("Lind")} = ${fr(sb("Φ", "1"), sb("I", "1"))} = ${fr(`6${p10(-3)}`, "2")}&nbsp;H = ${s("3", -3, "H")}`, `${sb("Φ", "2")} = ${q("Lind")}${sb("I", "2")} = 3${p10(-3)} × 5&nbsp;Wb = ${s("1.5", -2, "Wb")}`], r: `${q("Lind")} = 3&nbsp;mH; ${q("Phi")}′ = 15&nbsp;mWb` } },
    { id: "p6", nivel: 3, text: `A coil has 400 turns. At a current of 2&nbsp;A the flux through one turn is ${s("1.5", -4, "Wb")}. Determine the inductance of the coil and the self-induced emf if the current falls uniformly to zero in 0.02&nbsp;s.`,
      cer: [{ l: q("Lind"), u: "H", v: 0.03 }, { l: `|${q("emfa")}|`, u: "V", v: 3 }], indiciu: "The coil's own flux is the flux through all the turns: NΦ₁.",
      rez: { seDa: [`${q("Ns")} = 400`, `${q("I")} = 2&nbsp;A`, `${sb("Φ", "1")} = ${s("1.5", -4, "Wb")}`, `${q("Dt")} = 0.02&nbsp;s`], si: ["all quantities are in SI"], pasi: [`${q("Phi")} = ${q("Ns")}${sb("Φ", "1")} = 400 × 1.5${p10(-4)}&nbsp;Wb = 0.06&nbsp;Wb`, `${q("Lind")} = ${fr(q("Phi"), q("I"))} = ${fr("0.06", "2")}&nbsp;H = 0.03&nbsp;H`, `|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0.03 × ${fr("2", "0.02")}&nbsp;V = 3&nbsp;V`], r: `${q("Lind")} = 30&nbsp;mH; |${q("emfa")}| = 3&nbsp;V` } }
  ]
};

/* ===================== 1.8 ===================== */
T["1-8"] = {
  intro: "After the switch is opened, the lamp connected to the coil still glows for a moment, even though the source is no longer in the circuit. Where does the energy come from? You will learn that a coil carrying a current stores energy in its magnetic field, and how this energy is calculated.",
  invata: [
    { t: "p", h: `Consider the circuit with a lamp connected in parallel with the coil. When the switch is opened, the lamp still glows for a short time, even though the source is disconnected. The coil behaves like a new source of energy: this is the <b>energy of the magnetic field</b>. When the circuit is closed, part of the source's energy is spent on creating the magnetic field of the coil and is stored in it; it returns to the circuit when the field disappears.` },
    { t: "fig", id: "deschidere", cap: "After the switch is opened, the current flows through the coil and the lamp at the expense of the energy of the magnetic field.",
      pts: [
        { x: 47, y: 12, t: "The switch K", d: "When we open it, the source is disconnected from the circuit.", k: ["K"] },
        { x: 38.1, y: 42.8, t: "The coil", d: "Its magnetic field disappears gradually, and its energy passes into the circuit.", k: ["bobina"] },
        { x: 40, y: 82, t: "The lamp", d: "It still glows for a short time.", k: ["bec"] },
        { x: 80, y: 71.4, t: "The current after opening", d: "Through the coil it keeps the same direction; through the lamp it flows opposite to its earlier direction.", k: ["bucla"] }
      ] },
    { t: "p", h: `<b>Calculating the energy.</b> After opening, the work needed to move the charge around the coil–lamp circuit is done at the expense of the field's energy: ${q("Wmag")} = ${q("emfa")}${q("q")}. Assume that the current decreases uniformly from ${q("I")} to zero in the time ${q("Dt")}. The charge moved is ${q("q")} = ${sb("I", "av")}${q("Dt")} = ${fr(`${q("I")} + 0`, "2")}${q("Dt")} = ${fr(`${q("I")}${q("Dt")}`, "2")}, and the self-induced emf is constant: ${q("emfa")} = ${fr(`${q("Lind")}${q("I")}`, q("Dt"))}. Multiplying, we get:` },
    { t: "def", titlu: "The energy of the magnetic field of a coil", h: `<p style="text-align:center">${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}.</p><p>The formulas follow from one another through the relation ${q("Phi")} = ${q("Lind")}${q("I")}.</p>` },
    { t: "fbox", titlu: "of the magnetic field energy", f: `${q("Wmag")} = ${fr(`${q("Lind")} · ${q("I")}<sup>2</sup>`, "2")}`, q: ["Wmag", "Lind", "I"], forme: { I: `${q("I")} = ${rad(fr(`2${q("Wmag")}`, q("Lind")))}`, Lind: `${q("Lind")} = ${fr(`2${q("Wmag")}`, `${q("I")}<sup>2</sup>`)}` } },
    { t: "p", h: `<b>The analogy with mechanics.</b> The formula ${q("Wmag")} = ${q("Lind")}${q("I")}<sup>2</sup>/2 resembles the formula of kinetic energy: ${q("Ecin")} = ${q("m")}υ<sup>2</sup>/2. The inductance ${q("Lind")} plays the role of mass, and the current, that is the rate of change of the charge, plays the role of the body's velocity. <table class="tab"><tr><th>Mechanics</th><th>Circuit with a coil</th></tr><tr><td>mass ${q("m")}</td><td>inductance ${q("Lind")}</td></tr><tr><td>velocity υ</td><td>current ${q("I")}</td></tr><tr><td>kinetic energy ${q("m")}υ<sup>2</sup>/2</td><td>magnetic field energy ${q("Lind")}${q("I")}<sup>2</sup>/2</td></tr><tr><td>inertia</td><td>self-induction</td></tr></table>` },
    { t: "sim", nume: "energieB" },
    { t: "stop", q: "The current in a coil tripled. How did the energy of the magnetic field change?",
      opt: ["It became 3 times larger", "It became 9 times larger", "It became 6 times larger", "It did not change"], c: 1,
      ex: "The energy is proportional to the square of the current: 3² = 9.", indiciu: "In the formula the current is squared." },
    { t: "exemplu", enunt: "Determine the energy of the magnetic field of a coil with an inductance of 80&nbsp;mH carrying a direct current of 0.5&nbsp;A.",
      seDa: [`${q("Lind")} = 80&nbsp;mH`, `${q("I")} = 0.5&nbsp;A`], si: [`${q("Lind")} = 0.08&nbsp;H`],
      pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0.08 × 0.5<sup>2</sup>", "2")}&nbsp;J = 0.01&nbsp;J`], r: `${q("Wmag")} = 10&nbsp;mJ` },
    { t: "exemplu", enunt: "The magnetic field of a coil with an inductance of 8&nbsp;mH has an energy of 1&nbsp;mJ. Determine the current in the turns of the coil and the magnetic flux through it.",
      seDa: [`${q("Lind")} = 8&nbsp;mH`, `${q("Wmag")} = 1&nbsp;mJ`], si: [`${q("Lind")} = ${s("8", -3, "H")}; ${q("Wmag")} = 10<sup>−3</sup>&nbsp;J`],
      pasi: [`${q("I")} = ${rad(fr(`2${q("Wmag")}`, q("Lind")))} = ${rad(fr(`2${p10(-3)}`, `8${p10(-3)}`))}&nbsp;A = ${rad("0.25")}&nbsp;A = 0.5&nbsp;A`, `${q("Phi")} = ${q("Lind")}${q("I")} = 8${p10(-3)} × 0.5&nbsp;Wb = ${s("4", -3, "Wb")}`], r: `${q("I")} = 0.5&nbsp;A; ${q("Phi")} = 4&nbsp;mWb` },
    { t: "ext", titlu: "For the curious", h: "Superconducting coils, in which the current flows without losses, can store the energy of the magnetic field for a long time. The magnets of MRI scanners are such coils, and they store energies of the order of millions of joules." },
    { t: "ret", titlu: "Remember", h: `<p>A coil carrying a current stores energy in its magnetic field: ${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}.</p><p>Inductance is the analogue of mass, and the current is the analogue of velocity.</p>` },
    { t: "marimi", lista: ["Wmag", "Lind", "I", "Phi", "Ecin"] },
    { t: "concepte", lista: ["magnetic field energy", "inductance", "kinetic energy"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Where is the energy of a coil carrying a current stored?", opt: ["In the wire of the coil", "In the magnetic field of the coil", "In the current source", "In the lamp connected to the coil"], c: 1, ex: "The energy belongs to the magnetic field created by the current." },
    { id: "q2", tip: "unic", text: "The current in a coil doubled. How did the energy of the magnetic field change?", opt: ["It doubled", "It became 4 times larger", "It was halved", "It did not change"], c: 1, ex: "Wm = LI²/2: 2² = 4." },
    { id: "q3", tip: "af", text: "The formula Wm = LI²/2 resembles the formula of kinetic energy Ec = mυ²/2.", c: true, ex: "True: L corresponds to mass, I corresponds to velocity." },
    { id: "q4", tip: "unic", text: "Two coils carry the same current. The inductance of the first is twice as large. How do the energies compare?", opt: ["They are equal", "The first has 2 times more energy", "The first has 4 times more energy", "The second has more energy"], c: 1, ex: "At the same current the energy is proportional to L." },
    { id: "q5", tip: "comp", text: "The energy of the magnetic field of a 0.2&nbsp;H coil carrying a current of 3&nbsp;A is ___ J.", num: true, c: [0.9], ex: "Wm = 0.2 × 9 / 2 J = 0.9 J." },
    { id: "q6", tip: "unic", text: "How is the energy of the magnetic field expressed through the coil's own flux Φ and the inductance L?", opt: ["Φ²/(2L)", "LΦ²/2", "Φ/(2L)", "2LΦ"], c: 0, ex: "We substitute I = Φ/L into Wm = LI²/2." },
    { id: "q7", tip: "mult", text: "What can we do so that a coil stores more energy?", opt: ["Increase the current", "Insert an iron core into it", "Increase its number of turns", "Decrease the current"], c: [0, 1, 2], ex: "The energy grows with I and with L; the core and extra turns increase the inductance." },
    { id: "q8", tip: "af", text: "After the circuit is opened, the energy of the coil's magnetic field disappears without turning into other forms of energy.", c: false, ex: "False. It passes into the circuit and turns, for example, into the light and heat energy of the lamp." },
    { id: "q9", tip: "pot", text: "Match each quantity of the circuit with a coil with its mechanical analogue.", st: ["Inductance L", "Current I", "Magnetic field energy", "Self-induction"], dr: ["kinetic energy", "inertia", "mass m", "velocity υ"], c: [2, 3, 0, 1], ex: "Wm = LI²/2 ↔ Ec = mυ²/2." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determine the energy of the magnetic field of an 80&nbsp;mH coil carrying a current of 0.5&nbsp;A.",
      cer: [{ l: q("Wmag"), u: U(-3, "J"), v: 10 }], indiciu: "Convert the millihenries into henries.",
      rez: { seDa: [`${q("Lind")} = 80&nbsp;mH`, `${q("I")} = 0.5&nbsp;A`], si: [`${q("Lind")} = 0.08&nbsp;H`], pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0.08 × 0.25", "2")}&nbsp;J = 0.01&nbsp;J`], r: `${q("Wmag")} = 10&nbsp;mJ` } },
    { id: "p2", nivel: 1, text: "What energy does the magnetic field of a 0.5&nbsp;H coil carrying a current of 2&nbsp;A have?",
      cer: [{ l: q("Wmag"), u: "J", v: 1 }], indiciu: "Wm = LI²/2.",
      rez: { seDa: [`${q("Lind")} = 0.5&nbsp;H`, `${q("I")} = 2&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${q("Wmag")} = ${fr("0.5 × 2<sup>2</sup>", "2")}&nbsp;J = 1&nbsp;J`], r: `${q("Wmag")} = 1&nbsp;J` } },
    { id: "p3", nivel: 2, text: "The magnetic field of an 8&nbsp;mH coil has an energy of 1&nbsp;mJ. Determine the current and the coil's own magnetic flux.",
      cer: [{ l: q("I"), u: "A", v: 0.5 }, { l: q("Phi"), u: U(-3, "Wb"), v: 4 }], indiciu: "I = √(2W/L), then Φ = LI.",
      rez: { seDa: [`${q("Lind")} = 8&nbsp;mH`, `${q("Wmag")} = 1&nbsp;mJ`], si: [`${q("Lind")} = ${s("8", -3, "H")}; ${q("Wmag")} = 10<sup>−3</sup>&nbsp;J`], pasi: [`${q("I")} = ${rad(fr(`2 × 10<sup>−3</sup>`, `8${p10(-3)}`))}&nbsp;A = 0.5&nbsp;A`, `${q("Phi")} = ${q("Lind")}${q("I")} = 8${p10(-3)} × 0.5&nbsp;Wb = ${s("4", -3, "Wb")}`], r: `${q("I")} = 0.5&nbsp;A; ${q("Phi")} = 4&nbsp;mWb` } },
    { id: "p4", nivel: 2, text: "The current in a 0.2&nbsp;H coil grows from 1&nbsp;A to 3&nbsp;A. By how much does the energy of the magnetic field grow?",
      cer: [{ l: `Δ${q("Wmag")}`, u: "J", v: 0.8 }], indiciu: "Calculate the energy in both states and subtract.",
      rez: { seDa: [`${q("Lind")} = 0.2&nbsp;H`, `${sb("I", "1")} = 1&nbsp;A; ${sb("I", "2")} = 3&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${sb("W", "1")} = ${fr("0.2 × 1", "2")}&nbsp;J = 0.1&nbsp;J; ${sb("W", "2")} = ${fr("0.2 × 9", "2")}&nbsp;J = 0.9&nbsp;J`, `Δ${q("Wmag")} = 0.9 − 0.1 = 0.8&nbsp;J`], r: `Δ${q("Wmag")} = 0.8&nbsp;J` } },
    { id: "p5", nivel: 2, text: "The coil's own flux is 0.06&nbsp;Wb, and the current in it is 2&nbsp;A. Determine the energy of the magnetic field and the inductance of the coil.",
      cer: [{ l: q("Wmag"), u: "J", v: 0.06 }, { l: q("Lind"), u: "H", v: 0.03 }], indiciu: "Wm = ΦI/2; L = Φ/I.",
      rez: { seDa: [`${q("Phi")} = 0.06&nbsp;Wb`, `${q("I")} = 2&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${q("Wmag")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr("0.06 × 2", "2")}&nbsp;J = 0.06&nbsp;J`, `${q("Lind")} = ${fr(q("Phi"), q("I"))} = ${fr("0.06", "2")}&nbsp;H = 0.03&nbsp;H`], r: `${q("Wmag")} = 60&nbsp;mJ; ${q("Lind")} = 30&nbsp;mH` } },
    { id: "p6", nivel: 3, text: "The energy of the magnetic field of a coil is 40&nbsp;mJ. If the current grows by 2&nbsp;A, the energy becomes 4 times larger. Determine the initial current and the inductance of the coil.",
      cer: [{ l: sb("I", "1"), u: "A", v: 2 }, { l: q("Lind"), u: U(-3, "H"), v: 20 }], indiciu: "An energy 4 times larger means a current 2 times larger.",
      rez: { seDa: [`${sb("W", "1")} = 40&nbsp;mJ`, `${sb("I", "2")} = ${sb("I", "1")} + 2&nbsp;A`, `${sb("W", "2")} = 4${sb("W", "1")}`], si: [`${sb("W", "1")} = 0.04&nbsp;J`], pasi: [`${fr(sb("W", "2"), sb("W", "1"))} = ${fr(`${sb("I", "2")}<sup>2</sup>`, `${sb("I", "1")}<sup>2</sup>`)} = 4 ⇒ ${sb("I", "2")} = 2${sb("I", "1")}`, `${sb("I", "1")} + 2 = 2${sb("I", "1")} ⇒ ${sb("I", "1")} = 2&nbsp;A`, `${q("Lind")} = ${fr(`2${sb("W", "1")}`, `${sb("I", "1")}<sup>2</sup>`)} = ${fr("2 × 0.04", "4")}&nbsp;H = 0.02&nbsp;H`], r: `${sb("I", "1")} = 2&nbsp;A; ${q("Lind")} = 20&nbsp;mH` } }
  ]
};

/* ===================== Lucrarea de laborator (pe FizicaLab, profil real) ===================== */
P["c1-lab"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "campEM", fl: true,
  titlu: "Laboratory work. Studying the action of the magnetic field on an electric current",
  desc: "With an electronic balance you measure the force with which the magnet acts on a conductor carrying a current and determine the induction of the field, on FizicaLab.",
  scop: "Measuring the electromagnetic force for three values of the current, determining the induction of the magnetic field of a permanent magnet and the errors.",
  teorie: `<p>On the segment of conductor of length ${q("lcd")}, carrying the current ${q("I")} and placed perpendicular to the field lines, the electromagnetic force acts: ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")}. By Newton's third law, the conductor acts on the magnet with an equal and opposite force, and the reading of the balance on which the magnet stands changes by Δ<i>m</i>: ${q("Fem")} = Δ<i>m</i>·g.</p>
    <p>From the formula of the force we find the induction: ${q("B")} = ${fr(q("Fem"), `${q("I")}${q("lcd")}`)}. We repeat the measurement for three values of the current, calculate the average induction, the average absolute error and the relative error.</p>`,
  materiale: "a U-shaped permanent magnet, an electronic balance, a fixed conductor with an active part of 4 cm, a current source, a switch, an ammeter, a rheostat, connecting wires.",
  legatura: `Reread topic 1.2: the definition of magnetic induction, the formula ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} and the left-hand rule. The results are written in a table with the columns Δ<i>m</i>, ${q("Fem")}, ${q("I")} and ${q("B")}.`,
  inapoi: ["#tema-1-2", "Topic 1.2"], inainte: ["#tema-1-3", "Topic 1.3"]
};

/* ===================== Rezumat ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Chapter 1 summary",
  cartonase: [
    ["The magnetic field", "It is created by magnets and by moving charged particles (currents). Its lines are closed; outside the magnet they leave the N pole and enter the S pole. The direction of the lines around a current is found with the corkscrew rule."],
    ["Magnetic induction", `${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}, in teslas: 1&nbsp;T = 1&nbsp;N/(A·m). The vector B is tangent to the induction line.`],
    ["The electromagnetic force", `${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}; it is perpendicular to the conductor and to B. Direction: the left-hand rule.`],
    ["The Lorentz force", `${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}; it is perpendicular to the velocity, does no work and does not change the kinetic energy.`],
    ["Motion in a magnetic field", `Velocity perpendicular to B: motion in a circle with ${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} and ${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}. Applications: the cyclotron, the mass spectrograph.`],
    ["Matter in a field (science profile)", `${q("mur")} = ${fr(q("B"), q("B0v"))}. Paramagnets: μr slightly greater than 1, diamagnets: slightly less than 1, ferromagnets: μr ≫ 1.`],
    ["The magnetic flux", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α, in webers: 1&nbsp;Wb = 1&nbsp;T·m². For N turns the flux is N times larger.`],
    ["Electromagnetic induction", `The induced current appears when the flux through the circuit changes. Lenz's rule: the induced current opposes the change of the flux. ${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}.`],
    ["The moving conductor", `${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α; the direction of the induced current is found with the right-hand rule.`],
    ["Self-induction", `${q("Phi")} = ${q("Lind")}${q("I")}; inductance is measured in henries. ${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}. The coil opposes the change of the current, like inertia.`],
    ["Magnetic field energy", `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}. Inductance is the analogue of mass.`]
  ],
  formule: [
    ["Magnetic induction", `${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}`, "T"],
    ["The electromagnetic force", `${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}`, "N"],
    ["The Lorentz force", `${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}`, "N"],
    ["Radius of the path", `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)}`, "m"],
    ["Period of revolution", `${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}`, "s"],
    ["The velocity filter", `${q("vp")} = ${fr(q("E0f"), q("B0f"))}`, "m/s"],
    ["Relative permeability (science)", `${q("mur")} = ${fr(q("B"), q("B0v"))}`, "–"],
    ["The magnetic flux", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α`, "Wb"],
    ["Law of induction", `${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}`, "V"],
    ["Emf in a moving conductor", `${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α`, "V"],
    ["Induced charge", `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))}`, "C"],
    ["Own flux", `${q("Phi")} = ${q("Lind")}${q("I")}`, "Wb"],
    ["Self-induced emf", `${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}`, "V"],
    ["Magnetic field energy", `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")}`, "J"]
  ],
  obiective: [
    "I can draw the magnetic field lines of a magnet, a straight conductor and a solenoid and apply the corkscrew rule.",
    "I can calculate the electromagnetic force and the magnetic induction and find the direction of the force with the left-hand rule.",
    "I can calculate the Lorentz force and explain why it does not change the kinetic energy of the particle.",
    "I can calculate the radius and the period of a charged particle's motion in a magnetic field and explain how the cyclotron and the mass spectrograph work.",
    "Science profile: I can explain the properties of para-, dia- and ferromagnets and use the relative permeability.",
    "I can calculate the magnetic flux and find the direction of the induced current with Lenz's rule.",
    "I can apply the law of electromagnetic induction and the formula of the emf in a moving conductor.",
    "I can explain self-induction and calculate the self-induced emf and the energy of the magnetic field of a coil."
  ],
  exemple: [
    { niv: "usor", text: "A 50&nbsp;cm conductor carrying a current of 4&nbsp;A is in a magnetic field of 0.2&nbsp;T and makes an angle of 30° with the induction lines. Determine the electromagnetic force.",
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0.2&nbsp;T`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0.5&nbsp;m`], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 4 × 0.5 × 0.2 × 0.5&nbsp;N = 0.2&nbsp;N`], r: `${q("Fem")} = 0.2&nbsp;N` } },
    { niv: "usor", text: "A coil with an inductance of 0.1&nbsp;H carries a current of 4&nbsp;A. Determine its own flux and the energy of the magnetic field.",
      rez: { seDa: [`${q("Lind")} = 0.1&nbsp;H`, `${q("I")} = 4&nbsp;A`], si: ["all quantities are in SI"], pasi: [`${q("Phi")} = ${q("Lind")}${q("I")} = 0.1 × 4&nbsp;Wb = 0.4&nbsp;Wb`, `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0.1 × 16", "2")}&nbsp;J = 0.8&nbsp;J`], r: `${q("Phi")} = 0.4&nbsp;Wb; ${q("Wmag")} = 0.8&nbsp;J` } },
    { niv: "mediu", text: `An electron enters with a speed of ${s("5", 7, "m/s")} perpendicular to the lines of a 50&nbsp;mT field. Determine the Lorentz force, the radius of the path and the period of revolution.`,
      rez: { seDa: [`${q("vp")} = ${s("5", 7, "m/s")}`, `${q("B")} = 50&nbsp;mT`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("B")} = 0.05&nbsp;T`], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} = 1.6${p10(-19)} × 5${p10(7)} × 0.05&nbsp;N = ${s("4", -13, "N")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} = ${fr(`9.1${p10(-31)} × 5${p10(7)}`, `1.6${p10(-19)} × 0.05`)}&nbsp;m ≈ ${s("5.69", -3, "m")}`, `${q("Trot")} = ${fr(`2π${q("rT")}`, q("vp"))} = ${fr(`6.28 × 5.69${p10(-3)}`, `5${p10(7)}`)}&nbsp;s ≈ ${s("7.15", -10, "s")}`], r: `${s("4", -13, "N")}; ≈ 5.69&nbsp;mm; ≈ ${s("7.15", -10, "s")}` } },
    { niv: "mediu", text: "A 0.5&nbsp;m bar slides at 4&nbsp;m/s on rails, perpendicular to the lines of a 0.25&nbsp;T field. The resistance of the circuit is 0.5&nbsp;Ω. Determine the induced emf and the induced current.",
      rez: { seDa: [`${q("lcd")} = 0.5&nbsp;m`, `${q("vp")} = 4&nbsp;m/s`, `${q("B")} = 0.25&nbsp;T`, `${q("Rcirc")} = 0.5&nbsp;Ω`], si: ["all quantities are in SI"], pasi: [`${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} = 0.25 × 0.5 × 4&nbsp;V = 0.5&nbsp;V`, `${q("Ii")} = ${fr(q("emfi"), q("Rcirc"))} = ${fr("0.5", "0.5")}&nbsp;A = 1&nbsp;A`], r: `${q("emfi")} = 0.5&nbsp;V; ${q("Ii")} = 1&nbsp;A` } },
    { niv: "avansat", real: true, text: "A square frame with a side of 10&nbsp;cm and a resistance of 0.01&nbsp;Ω is in a 10&nbsp;mT field; its plane makes an angle of 30° with the field lines. Determine the flux through the frame and the charge that flows through it when the field disappears.",
      rez: { seDa: ["a = 10&nbsp;cm", `${q("Rcirc")} = 0.01&nbsp;Ω`, `${q("B")} = 10&nbsp;mT`, "angle of the plane with the lines: 30°"], si: [`${q("Ssp")} = 0.01&nbsp;m²; ${q("B")} = 0.01&nbsp;T`], pasi: ["The angle between the normal and B is α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0.01 × 0.01 × 0.5&nbsp;Wb = ${s("5", -5, "Wb")}`, `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))} = ${fr(`5${p10(-5)}`, "0.01")}&nbsp;C = ${s("5", -3, "C")}`], r: `${q("Phi")} = ${s("5", -5, "Wb")}; ${q("Dqi")} = 5&nbsp;mC` } },
    { niv: "avansat", text: "The current in a 0.4&nbsp;H coil falls uniformly from 5&nbsp;A to 1&nbsp;A in 0.08&nbsp;s. Determine the self-induced emf and by how much the energy of the magnetic field decreased.",
      rez: { seDa: [`${q("Lind")} = 0.4&nbsp;H`, `${sb("I", "1")} = 5&nbsp;A; ${sb("I", "2")} = 1&nbsp;A`, `${q("Dt")} = 0.08&nbsp;s`], si: ["all quantities are in SI"], pasi: [`${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))} = −0.4 × ${fr("1 − 5", "0.08")}&nbsp;V = 20&nbsp;V`, `${sb("W", "1")} = ${fr("0.4 × 25", "2")}&nbsp;J = 5&nbsp;J; ${sb("W", "2")} = ${fr("0.4 × 1", "2")}&nbsp;J = 0.2&nbsp;J; ΔW = 4.8&nbsp;J`], r: `${q("emfa")} = 20&nbsp;V; the energy decreased by 4.8&nbsp;J` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c1-evaluare-r"] = {
  tip: "evaluare", cap: "c1", profil: "real", titlu: "Summative assessment · Chapter 1 · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "Magnetic field lines are ___ lines.", c: ["closed"] },
        { text: "The Lorentz force changes only the direction, not the magnitude, of the particle's ___ .", c: ["velocity", "speed"] },
        { text: "By Lenz's rule, the induced current ___ the change in magnetic flux.", c: ["opposes"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["Magnetic induction", "The magnetic flux", "Inductance", "Induced emf"], dr: ["H", "V", "T", "Wb"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "The period of revolution of a proton in a uniform magnetic field does not depend on its speed (for speeds much smaller than c).", c: true },
        { text: "The relative permeability of diamagnets is greater than 1.", c: false },
        { text: "A magnet at rest inside a closed coil does not produce an induced current.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The Lorentz force`, `Self-induction`, `Ferromagnets`], dr: [`Become strongly magnetized, like iron`, `Bends the path of a charged particle`, `An emf appears when the current in the same coil changes`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `The magnetic flux through each of the 100 turns of a coil grows uniformly from 2 to 8&nbsp;mWb in 0.03&nbsp;s. The resistance of the circuit is 10&nbsp;Ω. Find the magnitude of the induced emf and the induced current.`, cer: [{ l: "|ℰ|", u: `V`, v: 20, p: 1.5 }, { l: "<i>I</i>", u: `A`, v: 2, p: 1.5 }],
      rez: { seDa: [`<i>N</i> = 100`, `Δ<i>Φ</i> = 8 − 2 = 6&nbsp;mWb`, `Δ<i>t</i> = 0.03&nbsp;s`, `<i>R</i> = 10&nbsp;Ω`], si: [`Δ<i>Φ</i> = 6·10<sup>−3</sup>&nbsp;Wb`], pasi: [`|ℰ| = <i>N</i>${fr("Δ<i>Φ</i>","Δ<i>t</i>")} = 100 × ${fr("6·10<sup>−3</sup>","0.03")} = 20&nbsp;V`, `<i>I</i> = ${fr("|ℰ|","<i>R</i>")} = ${fr("20","10")} = 2&nbsp;A`], r: `20&nbsp;V; 2&nbsp;A` } },
    { id: "e6", pct: 3, tip: "prob", text: "A 50&nbsp;cm conductor carrying a current of 4&nbsp;A is in a uniform magnetic field of 0.2&nbsp;T. Determine the maximum electromagnetic force and the force acting on the conductor when it makes an angle of 30° with the induction lines.",
      cer: [{ l: q("Fmax"), u: "N", v: 0.4, p: 1.5 }, { l: q("Fem"), u: "N", v: 0.2, p: 1.5 }],
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0.2&nbsp;T`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0.5&nbsp;m`], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 4 × 0.5 × 0.2&nbsp;N = 0.4&nbsp;N`, `${q("Fem")} = ${q("Fmax")} sin 30° = 0.4 × 0.5&nbsp;N = 0.2&nbsp;N`], r: `${q("Fmax")} = 0.4&nbsp;N; ${q("Fem")} = 0.2&nbsp;N` } },
    { id: "e7", pct: 3, tip: "prob", text: "A square frame with a side of 10&nbsp;cm and a resistance of 0.01&nbsp;Ω is in a 10&nbsp;mT field; the plane of the frame makes an angle of 30° with the field lines. Determine the magnetic flux through the frame and the charge that flows through it when the field vanishes.",
      cer: [{ l: q("Phi"), u: U(-5, "Wb"), v: 5, p: 1.5 }, { l: q("Dqi"), u: U(-3, "C"), v: 5, p: 1.5 }],
      rez: { seDa: ["a = 10&nbsp;cm", `${q("Rcirc")} = 0.01&nbsp;Ω`, `${q("B")} = 10&nbsp;mT`, "angle of the plane with the lines: 30°"], si: [`${q("Ssp")} = 0.01&nbsp;m²; ${q("B")} = 0.01&nbsp;T`], pasi: ["α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0.01 × 0.01 × 0.5&nbsp;Wb = ${s("5", -5, "Wb")}`, `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))} = ${fr(`5${p10(-5)}`, "0.01")}&nbsp;C = ${s("5", -3, "C")}`], r: `${q("Phi")} = ${s("5", -5, "Wb")}; ${q("Dqi")} = 5&nbsp;mC` } },
    { id: "e8", pct: 3, tip: "prob", text: `An electron enters with a speed of ${s("5", 7, "m/s")} perpendicular to the lines of a 50&nbsp;mT magnetic field. Determine the Lorentz force, the radius of the path and the period of revolution.`,
      cer: [{ l: q("FLz"), u: U(-13, "N"), v: 4, p: 1 }, { l: q("rT"), u: U(-3, "m"), v: 5.6875, p: 1 }, { l: q("Trot"), u: U(-10, "s"), v: 7.147, p: 1 }],
      rez: { seDa: [`${q("vp")} = ${s("5", 7, "m/s")}`, `${q("B")} = 50&nbsp;mT`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("B")} = 0.05&nbsp;T`], pasi: [`${q("FLz")} = 1.6${p10(-19)} × 5${p10(7)} × 0.05&nbsp;N = ${s("4", -13, "N")}`, `${q("rT")} = ${fr(`9.1${p10(-31)} × 5${p10(7)}`, `1.6${p10(-19)} × 0.05`)}&nbsp;m ≈ ${s("5.69", -3, "m")}`, `${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)} = ${fr(`6.28 × 9.1${p10(-31)}`, `1.6${p10(-19)} × 0.05`)}&nbsp;s ≈ ${s("7.15", -10, "s")}`], r: `${s("4", -13, "N")}; ≈ 5.69&nbsp;mm; ≈ ${s("7.15", -10, "s")}` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c1-evaluare-u"] = {
  tip: "evaluare", cap: "c1", profil: "uman", titlu: "Summative assessment · Chapter 1 · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "Like magnetic poles ___ .", c: ["repel"] },
        { text: "The SI unit of magnetic induction is called the ___ .", c: ["tesla"] },
        { text: "The force acting on a current-carrying conductor in a magnetic field is called the ___ force.", c: ["electromagnetic"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["The electromagnetic force", "The magnetic flux", "Inductance", "Magnetic field energy"], dr: ["H", "J", "N", "Wb"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "There is a magnetic field around a conductor carrying a current.", c: true },
        { text: "The Lorentz force also acts on a charged particle at rest.", c: false },
        { text: "An induced current appears in a closed coil whenever there is a magnet inside it.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The compass needle`, `The electric motor`, `Electromagnetic induction`], dr: [`A current appears when the flux through the coil changes`, `Lines up with the Earth's magnetic field`, `The electromagnetic force turns the coil carrying a current`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `A proton (<i>q</i> = 1.6·10<sup>−19</sup>&nbsp;C) enters a magnetic field of 0.5&nbsp;T at 2·10<sup>6</sup>&nbsp;m/s, perpendicular to the field lines. Find the Lorentz force. What would the force be at twice the speed?`, cer: [{ l: "<i>F</i><sub>1</sub>", u: `·10<sup>−13</sup>&nbsp;N`, v: 1.6, p: 1.5 }, { l: "<i>F</i><sub>2</sub>", u: `·10<sup>−13</sup>&nbsp;N`, v: 3.2, p: 1.5 }],
      rez: { seDa: [`<i>q</i> = 1.6·10<sup>−19</sup>&nbsp;C`, `<i>υ</i> = 2·10<sup>6</sup>&nbsp;m/s`, `<i>B</i> = 0.5&nbsp;T`], si: [`the quantities are in SI`], pasi: [`<i>F</i><sub>1</sub> = <i>qυB</i> = 1.6·10<sup>−19</sup> × 2·10<sup>6</sup> × 0.5 = 1.6·10<sup>−13</sup>&nbsp;N`, `<i>F</i><sub>2</sub> = 2<i>F</i><sub>1</sub> = 3.2·10<sup>−13</sup>&nbsp;N`], r: `1.6·10<sup>−13</sup>&nbsp;N; 3.2·10<sup>−13</sup>&nbsp;N` } },
    { id: "e6", pct: 3, tip: "prob", text: "A 0.5&nbsp;m conductor carrying a current of 5&nbsp;A is placed perpendicular to the lines of a 0.2&nbsp;T magnetic field. Determine the electromagnetic force. What force would act on the conductor if it made an angle of 30° with the induction lines?",
      cer: [{ l: q("Fmax"), u: "N", v: 0.5, p: 1.5 }, { l: q("Fem"), u: "N", v: 0.25, p: 1.5 }],
      rez: { seDa: [`${q("lcd")} = 0.5&nbsp;m`, `${q("I")} = 5&nbsp;A`, `${q("B")} = 0.2&nbsp;T`], si: ["all quantities are in SI"], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 5 × 0.5 × 0.2&nbsp;N = 0.5&nbsp;N`, `${q("Fem")} = ${q("Fmax")} sin 30° = 0.5 × 0.5&nbsp;N = 0.25&nbsp;N`], r: `${q("Fmax")} = 0.5&nbsp;N; ${q("Fem")} = 0.25&nbsp;N` } },
    { id: "e7", pct: 3, tip: "prob", text: "A coil of 200 turns, each of area 30&nbsp;cm², is in a 0.2&nbsp;T magnetic field perpendicular to the turns. Determine the magnetic flux through the coil and the induced emf if the field disappears uniformly in 0.06&nbsp;s.",
      cer: [{ l: q("Phi"), u: "Wb", v: 0.12, p: 1.5 }, { l: `|${q("emfi")}|`, u: "V", v: 2, p: 1.5 }],
      rez: { seDa: [`${q("Ns")} = 200`, `${q("Ssp")} = 30&nbsp;cm²`, `${q("B")} = 0.2&nbsp;T`, `${q("Dt")} = 0.06&nbsp;s`], si: [`${q("Ssp")} = ${s("3", -3, "m²")}`], pasi: [`${q("Phi")} = ${q("Ns")}${q("B")}${q("Ssp")} = 200 × 0.2 × 3${p10(-3)}&nbsp;Wb = 0.12&nbsp;Wb`, `|${q("emfi")}| = ${fr(`|${q("DPhi")}|`, q("Dt"))} = ${fr("0.12", "0.06")}&nbsp;V = 2&nbsp;V`], r: `${q("Phi")} = 0.12&nbsp;Wb; |${q("emfi")}| = 2&nbsp;V` } },
    { id: "e8", pct: 3, tip: "prob", text: "A coil with an inductance of 0.4&nbsp;H carries a current of 2&nbsp;A. Determine the energy of the magnetic field of the coil and the self-induced emf if, when the circuit is opened, the current falls uniformly to zero in 0.04&nbsp;s.",
      cer: [{ l: q("Wmag"), u: "J", v: 0.8, p: 1.5 }, { l: `|${q("emfa")}|`, u: "V", v: 20, p: 1.5 }],
      rez: { seDa: [`${q("Lind")} = 0.4&nbsp;H`, `${q("I")} = 2&nbsp;A`, `${q("Dt")} = 0.04&nbsp;s`], si: ["all quantities are in SI"], pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0.4 × 4", "2")}&nbsp;J = 0.8&nbsp;J`, `|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0.4 × ${fr("2", "0.04")}&nbsp;V = 20&nbsp;V`], r: `${q("Wmag")} = 0.8&nbsp;J; |${q("emfa")}| = 20&nbsp;V` } }
  ]
};
})();
