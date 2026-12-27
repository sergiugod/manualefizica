/* Capitolul IV. Electrostatica (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Marcajul profilului: real: true pe o temă, un bloc, o întrebare sau o problemă înseamnă „doar pentru profilul real”
   (în manual: *). Temele 4.8–4.10 sunt de extindere (e).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 8,85·10⁻¹² F/m
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const KC = s("9", 9, "N·m²/C²"), EL = s("1.6", -19, "C"), EPS = s("8.85", -12, "F/m"), MEL = s("9.1", -31, "kg"), MPR = s("1.67", -27, "kg");
const pa = (x) => `(${x})<sup>2</sup>`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "Lightning, the spark that jumps when you touch a door handle after walking on a carpet, the dust that sticks to a screen: they all have the same cause, electric charges. You will review what electric charge is, learn why it is neither created nor destroyed and how to calculate the force with which two charges interact.",
  invata: [
    { t: "fig", id: "foto-fulger", foto: "img/t41-fulger.webp", alt: "A branched lightning bolt comes down from a dark cloud onto a hill at night", cap: "Lightning is a huge electric discharge (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.0, y: 43.7, t: "The lightning channel", d: "The air here is heated to almost 30,000&nbsp;°C and glows. It expands suddenly, and we hear thunder.", k: ["can"] },
        { x: 67.0, y: 39.7, t: "The cloud", d: "Ice crystals and droplets collide and become charged. Usually the lower part of the cloud gets a negative charge.", k: ["nor"] },
        { x: 41.7, y: 80.7, t: "The ground", d: "Positive charges gather under the cloud by electrostatic induction. A lightning bolt usually carries a few coulombs or tens of coulombs.", k: ["sol"] }
      ] },
    { t: "p", h: `Ordinary bodies are neutral: they have as many electrons as protons. By friction, by contact or by induction, electrons can move from one body to another. The body that has <b>gained</b> electrons acquires a <b>negative</b> charge, and the body that has <b>lost</b> electrons acquires a <b>positive</b> charge. This process is called <span class="gl" data-d="The process by which a body acquires an electric charge.">electrification</span>.` },
    { t: "fig", id: "foto-ebonita", foto: "img/t41-ebonita.webp", alt: "A black ebonite rod on grey fur, with small pieces of paper stuck to its end", cap: "Charging by friction: the ebonite rod and the fur (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.2, y: 42.3, t: "The ebonite rod", d: "It has received electrons from the fur, so it is negatively charged.", k: ["bas"] },
        { x: 24.6, y: 68.8, t: "The fur", d: "It has lost electrons, so it is positively charged; its charge equals that of the rod in magnitude.", k: ["bl"] },
        { x: 67.3, y: 60.2, t: "The pieces of paper", d: "They are neutral, but the rod slightly shifts the charges in their molecules. The near side becomes positive and is attracted.", k: ["har"] }
      ] },
    { t: "def", titlu: "Electric charge", h: `<p><b>Electric charge</b> ${q("q")} is the physical quantity that describes the property of particles and bodies to interact electrically. Its SI unit is the <b>coulomb</b> (C).</p><p>Charge is <b>discrete</b>: any charge is a whole multiple of the <b>elementary charge</b> ${q("e")} = ${EL}, the charge of the proton (positive) or of the electron (negative).</p>` },
    { t: "fbox", titlu: "of a body's charge", f: `${q("q")} = ${q("Ne")} · ${q("e")}`, q: ["q", "Ne", "e"], forme: { Ne: `${q("Ne")} = ${fr(`|${q("q")}|`, q("e"))}` }, nota: `${q("Ne")} is the number of electrons gained or lost by the body.` },
    { t: "fig", id: "foto-electroscop", foto: "img/t41-electroscop.webp", alt: "An electroscope with a brass ball and two metal leaves spread apart in a round case with glass", cap: "An electroscope shows whether a body is charged (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 56.5, y: 11.9, t: "The ball", d: "When a charged body touches it, it receives part of its charge.", k: ["bila"] },
        { x: 56.0, y: 29.4, t: "The insulating ring", d: "It does not let the charge pass from the rod to the metal case.", k: ["izo"] },
        { x: 50.0, y: 62.2, t: "The leaves", d: "They receive charges of the same sign and repel each other. The larger the charge, the farther apart they move.", k: ["foi"] },
        { x: 62.5, y: 55.6, t: "The case", d: "It protects the leaves from air currents.", k: ["cutie"] }
      ] },
    { t: "p", h: `When we electrify a body, we do not "make" charge: we move it from one body to another. An ebonite rod rubbed with fur acquires a negative charge, and the fur acquires a positive charge of exactly the same magnitude. A system of bodies is called <span class="gl" data-d="A system that no charged particles enter or leave.">electrically isolated</span> if no charged particles enter or leave it.` },
    { t: "def", titlu: "Law of conservation of electric charge", h: `<p>In an electrically isolated system <b>the algebraic sum of the charges remains constant</b>, whatever processes take place inside the system:</p><p style="text-align:center">${q("q1")} + ${q("q2")} + … + ${sb("q", "n")} = const.</p>` },
    { t: "sim", nume: "contact" },
    { t: "fig", id: "foto-scanteie", foto: "img/t41-scanteie.webp", alt: "A violet spark jumps between the tip of a key and a metal handle", cap: "A spark between a key and a door handle (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 52.9, t: "The key", d: "When you walk on a carpet, your body becomes charged. If you touch the handle with a key first, the spark jumps from the metal and you do not feel it in your finger.", k: ["ch"] },
        { x: 49.1, y: 31.7, t: "The spark", d: "Air becomes a conductor when the electric field reaches about 3 million volts per metre.", k: ["sc"] },
        { x: 67.0, y: 39.7, t: "The handle", d: "It is made of metal. The charge spreads through it, and your body is discharged.", k: ["cl"] }
      ] },
    { t: "stop", q: "Two identical metal spheres have charges of +8&nbsp;nC and −2&nbsp;nC. What charge does each have after we touch them together and separate them?",
      opt: ["+5&nbsp;nC", "+3&nbsp;nC", "+6&nbsp;nC", "−3&nbsp;nC"], c: 1,
      ex: "The sum of the charges is conserved: +8 − 2 = +6&nbsp;nC. The spheres are identical, so the charge is shared equally: +3&nbsp;nC each.",
      indiciu: "Add the charges with their signs and divide the sum by two." },
    { t: "fig", id: "foto-sarcini", foto: "img/t41-fond.webp", alt: "Like charges repel, unlike charges attract", cap: "Interaction of electric charges. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.2, y: 53.6, t: "Same sign", d: "Two positive or two negative charges repel each other: each force points away from the other charge.", k: ["resp"] },
        { x: 75.1, y: 79.4, t: "Opposite signs", d: "A positive and a negative charge attract each other: the forces point towards each other, are equal in magnitude and act on different bodies.", k: ["atr"] }
      ] },
    { t: "def", titlu: "Coulomb's law", h: `<p>Two <b>point</b> charges at rest interact with a force directly proportional to the product of the magnitudes of the charges and inversely proportional to the square of the distance between them. The force acts along the line joining the charges.</p><p>A charge is a point charge if the size of the body is small compared with the distance to the other charged bodies.</p>` },
    { t: "fig", id: "foto-balanta", foto: "img/t41-balanta.webp", alt: "A glass cylinder with a tall tube on top; inside, a horizontal rod with a ball hangs from a wire", cap: "The torsion balance with which Coulomb measured the electric force (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 44.6, y: 9.3, t: "The torsion head", d: "It is turned to twist the wire by a known angle.", k: ["cap"] },
        { x: 53.1, y: 33.1, t: "The wire", d: "It is very thin. When the rod turns, the wire twists, and the force is found from the angle of twist.", k: ["fir"] },
        { x: 47.6, y: 70.1, t: "The rod with the moving ball", d: "The charged ball is repelled and turns the rod. A counterweight is at the other end.", k: ["mob"] },
        { x: 59.5, y: 70.1, t: "The fixed ball", d: "It has a charge of the same sign. Coulomb changed the distance between the balls and saw that the force falls with the square of the distance.", k: ["fix"] },
        { x: 38.7, y: 74.1, t: "The scale", d: "The angle through which the rod has turned is read on it.", k: ["sca"] }
      ] },
    { t: "ist", img: "img/savant-coulomb.webp", sursa: "Portrait after a painting by Hippolyte Lecomte", titlu: "Charles-Augustin de Coulomb (1736–1806)", h: "French engineer and physicist. In 1785, with a torsion balance he built himself, he measured the forces between electrified balls and established the law that bears his name. The unit of electric charge is called the coulomb in his honour." },
    { t: "fbox", titlu: "of Coulomb's law", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "epsr", "r"],
      forme: { r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("F")}`))}`, q1: `|${q("q1")}| = ${fr(`${q("epsr")} · ${q("F")} · ${q("r")}<sup>2</sup>`, `${q("kc")} · |${q("q2")}|`)}` },
      nota: `${q("kc")} = ${fr("1", `4π${q("eps0")}`)} = ${KC}, where ${q("eps0")} = ${EPS} is the electric constant. In vacuum and, in practice, in air ${q("epsr")} = 1.` },
    { t: "p", h: `<b>The relative permittivity</b> ${q("epsr")} shows how many times smaller the force between charges is in a medium than in vacuum: ${q("epsr")} = ${fr(q("F0"), q("F"))}. For petroleum ${q("epsr")} ≈ 2.1, for glass 6–10, for water 81.` },
    { t: "sim", nume: "coulomb" },
    { t: "p", h: `If several charges act on a charge, each acts on it as if the others did not exist. The resultant force is the <b>vector sum</b> of the forces: ${q("F")} = ${sb("F", "1")} + ${sb("F", "2")} + … This is the <b>superposition principle</b> for forces.` },
    { t: "fig", id: "foto-suprapunere", foto: "img/t41-fond.webp", alt: "Two forces act on charge q0; their resultant is found with the parallelogram rule", cap: "The resultant force is found with the parallelogram rule. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19.3, y: 66.1, t: `Positive charge ${q("q1")}`, d: "It repels the positive charge q₀, so the force F₁ points from q₁ towards q₀ and beyond.", k: ["q1", "f1"] },
        { x: 80.7, y: 66.1, t: `Negative charge ${q("q2")}`, d: "It attracts the positive charge q₀, so the force F₂ points from q₀ towards q₂.", k: ["q2", "f2"] },
        { x: 47.6, y: 23.8, t: `Charge ${q("q0")}`, d: "Both forces act at the point where this charge is.", k: ["q0"] },
        { x: 67.0, y: 33.1, t: "Resultant", d: "It is the diagonal of the parallelogram built on the vectors F₁ and F₂. Here the charges q₁ and q₂ have equal magnitudes and are at the same distance from q₀, so the resultant is parallel to the line q₁q₂.", k: ["rez"] }
      ] },
    { t: "exemplu", enunt: "On a straight line there is a charge q₁ = +4&nbsp;nC, 10&nbsp;cm from it a charge q₂ = −2&nbsp;nC, and another 10&nbsp;cm further, beyond q₂, a charge q₀ = +1&nbsp;nC. Find the resultant force on the charge q₀ (in vacuum).",
      seDa: [`${q("q1")} = +4&nbsp;nC`, `${q("q2")} = −2&nbsp;nC`, `${q("q0")} = +1&nbsp;nC`, `${sb("r", "1")} = 20&nbsp;cm; ${sb("r", "2")} = 10&nbsp;cm`], si: [`${q("q1")} = ${s("4", -9, "C")}; |${q("q2")}| = ${s("2", -9, "C")}; ${q("q0")} = ${s("1", -9, "C")}`, `${sb("r", "1")} = 0.2&nbsp;m; ${sb("r", "2")} = 0.1&nbsp;m`],
      pasi: [`${sb("F", "1")} = ${q("kc")}${fr(`${q("q1")}${q("q0")}`, `${sb("r", "1")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`4${p10(-9)} × 1${p10(-9)}`, "0.2<sup>2</sup>")}&nbsp;N = ${s("9", -7, "N")}, repulsion: pointing from A towards C`,
        `${sb("F", "2")} = ${q("kc")}${fr(`|${q("q2")}|${q("q0")}`, `${sb("r", "2")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-9)} × 1${p10(-9)}`, "0.1<sup>2</sup>")}&nbsp;N = ${s("1.8", -6, "N")}, attraction: pointing from C towards B`,
        `The forces point in opposite directions: ${q("F")} = ${sb("F", "2")} − ${sb("F", "1")} = ${s("1.8", -6, "N")} − ${s("0.9", -6, "N")} = ${s("9", -7, "N")}`], r: `${q("F")} = ${s("9", -7, "N")}, pointing towards the charge q₂` },
    { t: "ext", titlu: "For the curious", h: `In the hydrogen atom the electron is about ${s("5.3", -11, "m")} from the proton. The electric force between them is about ${s("8", -8, "N")}, about 10<sup>39</sup> times greater than their gravitational attraction. That is why electric forces hold atoms and molecules together, while gravitational forces dominate only in the world of celestial bodies, which are practically neutral.` },
    { t: "ret", titlu: "Remember", h: `<p>Charge is discrete: ${q("q")} = ${q("Ne")}${q("e")}, with ${q("e")} = ${EL}. In an isolated system the algebraic sum of the charges is constant.</p><p>Coulomb's law: ${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}. The forces of several charges add as vectors.</p>` },
    { t: "marimi", lista: ["q", "Ne", "e", "F", "q1", "q2", "kc", "eps0", "epsr", "r"] },
    { t: "concepte", lista: ["electric charge", "elementary charge", "electrification", "electrically isolated system", "law of conservation of electric charge", "Coulomb's law", "point charge", "relative permittivity", "superposition principle"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "A neutral body has lost 1000 electrons. What charge does it have now?", opt: ["Negative", "Positive", "It stays neutral", "It cannot be said"], c: 1, ex: "It has more protons than electrons left, so its charge is positive: +1000e." },
    { id: "q2", tip: "af", text: "When an ebonite rod is rubbed with fur, new electric charges are created.", c: false, ex: "False. Electrons move from the fur to the rod; the sum of the charges stays zero." },
    { id: "q3", tip: "unic", text: "Which of the charges below can a body not have?", opt: [s("3.2", -19, "C"), s("8", -19, "C"), s("2.4", -19, "C"), s("4.8", -19, "C")], c: 2, ex: `2.4${p10(-19)} C : 1.6${p10(-19)} C = 1.5, which is not a whole number.` },
    { id: "q4", tip: "unic", text: "The distance between two point charges has increased 3 times. How has the force between them changed?", opt: ["It has decreased 3 times", "It has decreased 9 times", "It has increased 9 times", "It has not changed"], c: 1, ex: "The force is inversely proportional to the square of the distance: 3² = 9." },
    { id: "q5", tip: "mult", text: "What does the magnitude of the force between two point charges depend on?", opt: ["On the magnitudes of the charges", "On the distance between them", "On the medium they are in", "On the masses of the bodies"], c: [0, 1, 2], ex: "F = k|q₁||q₂|/(εr r²); mass does not appear in the formula." },
    { id: "q6", tip: "comp", text: `The constant in Coulomb's law in SI units: ${q("kc")} = ___ ${p10(9)} N·m²/C².`, num: true, c: [9], ex: `${q("kc")} = ${KC}.` },
    { id: "q7", tip: "unic", text: "Two charges were placed in petroleum (εr = 2.1) at the same distance. How has the force between them changed?", opt: ["It has increased 2.1 times", "It has decreased 2.1 times", "It has decreased 4.41 times", "It has not changed"], c: 1, ex: "In a medium the force is εr times smaller than in vacuum." },
    { id: "q8", tip: "af", text: "Two forces equal in magnitude and opposite in direction act on a charge. The resultant force is zero.", c: true, ex: "True. Forces add as vectors, and two equal and opposite vectors sum to zero." },
    { id: "q9", tip: "pot", text: "Match each quantity with its SI unit.", st: ["Electric charge", "Electric constant ε₀", "Relative permittivity εr", "Force of interaction"], dr: ["N", "C", "dimensionless quantity", "F/m"], c: [1, 3, 2, 0], ex: "[q] = C; [ε₀] = F/m = C²/(N·m²); εr has no unit; [F] = N." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `An oil drop has a charge of −4.8&nbsp;nC. How many extra electrons does the drop have?`,
      cer: [{ l: q("Ne"), u: U(10, ""), v: 3 }], indiciu: "Divide the magnitude of the charge by the elementary charge.",
      rez: { seDa: [`${q("q")} = −4.8&nbsp;nC`, `${q("e")} = ${EL}`], si: [`|${q("q")}| = ${s("4.8", -9, "C")}`], pasi: [`${q("Ne")} = ${fr(`|${q("q")}|`, q("e"))} = ${fr(`4.8${p10(-9)}&nbsp;C`, `1.6${p10(-19)}&nbsp;C`)} = ${s("3", 10)}`], r: `${q("Ne")} = ${s("3", 10)} electrons` } },
    { id: "p2", nivel: 1, text: "Two point charges of 4&nbsp;nC and 6&nbsp;nC are in vacuum 3&nbsp;cm apart. Find the force between them.",
      cer: [{ l: q("F"), u: U(-4, "N"), v: 2.4 }], indiciu: "Convert nanocoulombs to coulombs and centimetres to metres.",
      rez: { seDa: [`${q("q1")} = 4&nbsp;nC`, `${q("q2")} = 6&nbsp;nC`, `${q("r")} = 3&nbsp;cm`], si: [`${q("q1")} = ${s("4", -9, "C")}`, `${q("q2")} = ${s("6", -9, "C")}`, `${q("r")} = ${s("3", -2, "m")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`4${p10(-9)} × 6${p10(-9)}`, pa(`3${p10(-2)}`))}&nbsp;N = ${s("2.4", -4, "N")}`], r: `${q("F")} = ${s("2.4", -4, "N")}` } },
    { id: "p3", nivel: 2, text: "Two identical metal balls with charges of +7.2&nbsp;μC and −4.8&nbsp;μC are brought into contact and then separated. What charge does each ball have after contact, and how many electrons have moved from one ball to the other?",
      cer: [{ l: `${q("q")}′`, u: U(-6, "C"), v: 1.2 }, { l: q("Ne"), u: U(13, ""), v: 3.75 }], indiciu: "The sum of the charges is conserved and shared equally. Electrons moved onto the positive ball and reduced its charge.",
      rez: { seDa: [`${q("q1")} = +7.2&nbsp;μC`, `${q("q2")} = −4.8&nbsp;μC`], si: [`${q("q1")} = ${s("7.2", -6, "C")}; ${q("q2")} = −${s("4.8", -6, "C")}`], pasi: [`${q("q")}′ = ${fr(`${q("q1")} + ${q("q2")}`, "2")} = ${fr("7.2 − 4.8", "2")}&nbsp;μC = +1.2&nbsp;μC`, `The charge of the first ball fell by 7.2 − 1.2 = 6&nbsp;μC, so it gained electrons: ${q("Ne")} = ${fr(`6${p10(-6)}&nbsp;C`, `1.6${p10(-19)}&nbsp;C`)} = ${s("3.75", 13)}`], r: `${q("q")}′ = +1.2&nbsp;μC; ${q("Ne")} = ${s("3.75", 13)}` } },
    { id: "p4", nivel: 2, text: "Two charges interact in water (εr = 81) at a distance of 3&nbsp;cm. At what distance must they be in vacuum for the force to be the same?",
      cer: [{ l: sb("r", "0"), u: "m", v: 0.27 }], indiciu: "Set the two expressions for the force equal: εr r² = r₀².",
      rez: { seDa: [`${q("r")} = 3&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("r")} = 0.03&nbsp;m`], pasi: [`${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${sb("r", "0")}<sup>2</sup>`)} ⇒ ${sb("r", "0")} = ${q("r")}${rad(q("epsr"))}`, `${sb("r", "0")} = 0.03&nbsp;m × ${rad("81")} = 0.03&nbsp;m × 9 = 0.27&nbsp;m`], r: `${sb("r", "0")} = 0.27&nbsp;m = 27&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Two point charges interact with a force of 1.2&nbsp;mN. One of the charges was increased 5 times and the distance between them was increased 2 times. What is the new force?",
      cer: [{ l: `${q("F")}′`, u: U(-3, "N"), v: 1.5 }], indiciu: "The force increases 5 times because of the charge and decreases 2² = 4 times because of the distance.",
      rez: { seDa: [`${q("F")} = 1.2&nbsp;mN`, `${q("q1")}′ = 5${q("q1")}`, `${q("r")}′ = 2${q("r")}`], si: [`${q("F")} = ${s("1.2", -3, "N")}`], pasi: [`${q("F")}′ = ${q("kc")}${fr(`5|${q("q1")}||${q("q2")}|`, `(2${q("r")})<sup>2</sup>`)} = ${fr("5", "4")}${q("F")}`, `${q("F")}′ = 1.25 × 1.2&nbsp;mN = 1.5&nbsp;mN`], r: `${q("F")}′ = ${s("1.5", -3, "N")}` } },
    { id: "p6", nivel: 3, text: "The charge q₁ = +4&nbsp;nC is at point A, the charge q₂ = −2&nbsp;nC at point B, 10&nbsp;cm from A, and the charge q₀ = +1&nbsp;nC at point C, on the extension of segment AB, 10&nbsp;cm from B. Find the magnitude of the resultant force on the charge q₀ and say which point it points towards.",
      cer: [{ l: q("F"), u: U(-7, "N"), v: 9 }], indiciu: "Calculate the two forces separately; they lie on the same line but point in opposite directions.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC; ${q("q2")} = −2&nbsp;nC; ${q("q0")} = +1&nbsp;nC`, "AC = 20&nbsp;cm; BC = 10&nbsp;cm"], si: ["AC = 0.2&nbsp;m; BC = 0.1&nbsp;m"], pasi: [`${sb("F", "1")} = 9${p10(9)} × ${fr(`4${p10(-9)} × ${p10(-9).slice(1)}`, "0.2<sup>2</sup>")}&nbsp;N = ${s("9", -7, "N")} (repulsion, away from A)`, `${sb("F", "2")} = 9${p10(9)} × ${fr(`2${p10(-9)} × ${p10(-9).slice(1)}`, "0.1<sup>2</sup>")}&nbsp;N = ${s("1.8", -6, "N")} (attraction, towards B)`, `${q("F")} = ${sb("F", "2")} − ${sb("F", "1")} = ${s("9", -7, "N")}`], r: `${q("F")} = ${s("9", -7, "N")}, pointing towards point B` } }
  ]
};

/* ===================== 4.2 ===================== */
T["4-2"] = {
  intro: "Two charges attract or repel each other without touching, even in vacuum. You will learn what carries this interaction, how we describe the electrostatic field at a point and how we draw it with field lines.",
  invata: [
    { t: "p", h: `The interaction of charges is carried by the <span class="gl" data-d="The form of matter through which electric charges at rest interact.">electrostatic field</span>. Every electric charge creates an electric field around it, and this field acts on any other charge brought into it. The field of charges at rest does not change with time and is called <b>electrostatic</b>.` },
    { t: "fig", id: "foto-generator", foto: "img/t42-generator.webp", alt: "A large metal sphere from which violet sparks jump to a smaller metal ball", cap: "A Van de Graaff generator creates a very strong electric field (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 19.8, t: "The large sphere", d: "It gathers a large charge on its surface. A strong electric field appears around the sphere.", k: ["sf"] },
        { x: 34.7, y: 63.5, t: "The belt", d: "It moves without stopping and carries electric charges upwards, to the sphere.", k: ["cur"] },
        { x: 53.6, y: 22.5, t: "The spark", d: "It appears where the field reaches about 3 million volts per metre and the air becomes a conductor.", k: ["sc"] },
        { x: 65.6, y: 43.7, t: "The small ball", d: "It is earthed. The charge flows through it into the ground.", k: ["bi"] }
      ] },
    { t: "p", h: `To study the field, we bring a <b>test charge</b> ${q("q0")}: a positive charge so small that it does not change the field being studied. Experiment shows that the force on it is proportional to ${q("q0")}. Their ratio does not depend on the test charge, only on the field and the chosen point.` },
    { t: "def", titlu: "Electrostatic field strength", h: `<p>The <b>field strength</b> ${q("E")} at a point is the vector physical quantity equal to the ratio of the force on a positive test charge placed at that point to this charge.</p><p>The vector ${q("E")} has the direction of the force on a <b>positive</b> charge. SI unit: N/C, equal to V/m.</p>` },
    { t: "fbox", titlu: "of the field strength", f: `${q("E")} = ${fr(q("F"), q("q0"))}`, q: ["E", "F", "q0"], forme: { F: `${q("F")} = ${q("q0")} · ${q("E")}` }, nota: "On a negative charge the force acts opposite to the vector E." },
    { t: "fbox", titlu: "of the field of a point charge", f: `${q("E")} = ${q("kc")} · ${fr(`|${q("Q")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["E", "kc", "Q", "epsr", "r"], forme: { r: `${q("r")} = ${rad(fr(`${q("kc")}|${q("Q")}|`, `${q("epsr")}${q("E")}`))}` } },
    { t: "fig", id: "foto-intensitate", foto: "img/t41-fond.webp", alt: "Vector E points away from the positive charge and towards the negative one", cap: "Direction of the field strength vector. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.2, y: 35.7, t: "Positive charge", d: "It creates a field whose E vectors point away from it.", k: ["poz"] },
        { x: 27.5, y: 58.2, t: "Point A", d: "This is where we would bring the positive test charge; it would be repelled by +Q, so E points away from the charge.", k: ["a", "ea"] },
        { x: 91.8, y: 35.7, t: "Negative charge", d: "It creates a field whose E vectors point towards it: the positive test charge is attracted.", k: ["neg", "b"] }
      ] },
    { t: "stop", q: "The distance from a point charge to a point has increased 2 times. How has the field strength at that point changed?",
      opt: ["It has decreased 2 times", "It has decreased 4 times", "It has increased 4 times", "It has not changed"], c: 1,
      ex: "E = k|Q|/(εr r²): the field strength is inversely proportional to the square of the distance.", indiciu: "In the formula the distance is squared, in the denominator." },
    { t: "fig", id: "foto-panglici", foto: "img/t42-panglici.webp", alt: "A metal sphere on a stand with many paper strips stretched in all directions", cap: "Paper strips line up along the field lines (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 58.8, y: 22.5, t: "The strips", d: "They have received charges of the same sign, repel each other and spread out. They show the direction of the field around the sphere.", k: ["pa"] },
        { x: 50.1, y: 39.7, t: "The sphere", d: "It is charged. Its field is directed along the radii, like that of a point charge.", k: ["sf"] },
        { x: 50.0, y: 68.8, t: "The stand", d: "It is an insulator and does not let the charge flow into the table.", k: ["su"] }
      ] },
    { t: "def", titlu: "Superposition principle for fields", h: `<p>The strength of the field created by several charges at a point equals the <b>vector sum</b> of the field strengths created by each charge at that point: ${q("E")} = ${sb("E", "1")} + ${sb("E", "2")} + … + ${sb("E", "n")}.</p>` },
    { t: "p", h: `The field is drawn with <b>field lines</b>: curves to which the vector ${q("E")} is tangent at every point. The lines start on positive charges and end on negative ones (or at infinity), they do not cross, and where they are denser the field is stronger.` },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "19th-century photograph", titlu: "Michael Faraday (1791–1867)", h: "English physicist and chemist. The son of a blacksmith, he taught himself from the books he bound in a workshop. He introduced the ideas of field and field lines, and discovered electromagnetic induction and the laws of electrolysis. The unit of capacitance, the <b>farad</b>, is named after him." },
    { t: "fig", id: "foto-campE", foto: "img/t41-fond.webp", alt: "Field lines of a positive charge, a negative charge, a pair of opposite charges and two plates", cap: "Electrostatic field lines for several charge distributions. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 44.6, y: 9.3, t: "A positive charge", d: "The lines are radial and leave the charge.", k: ["p"] },
        { x: 95.2, y: 9.3, t: "A negative charge", d: "The lines are radial and enter the charge.", k: ["n"] },
        { x: 44.6, y: 56.9, t: "Two charges of opposite sign", d: "The lines leave the positive charge and end on the negative one.", k: ["d"] },
        { x: 96.0, y: 58.2, t: "Two oppositely charged plates", d: "Between them the lines are parallel and equally spaced: the field is uniform, E has the same value and direction at every point.", k: ["pl"] }
      ] },
    { t: "fig", id: "foto-seminte", foto: "img/t42-seminte.webp", alt: "Small seeds in a round dish of oil, arranged in straight lines around a metal electrode", cap: "Seeds in oil: the pattern of the field of one charge (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 49.9, t: "The electrode", d: "It is connected to a high-voltage source and acts as a point charge.", k: ["el"] },
        { x: 63.2, y: 39.7, t: "The seeds", d: "In the field their ends get opposite charges. That is why each seed turns along the field line.", k: ["sem"] },
        { x: 35.0, y: 74.1, t: "The oil", d: "It is an insulator. The seeds can turn easily in it.", k: ["ul"] }
      ] },
    { t: "fig", id: "foto-semintePl", foto: "img/t42-semintePl.webp", alt: "Seeds in a rectangular dish of oil; between two metal bars they form parallel lines", cap: "Seeds in oil: the field between two parallel electrodes (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 32.5, t: "The electrodes", d: "They carry equal charges of opposite signs.", k: ["el"] },
        { x: 50.0, y: 50.0, t: "The middle", d: "The lines are parallel: the field is uniform here.", k: ["mij"] },
        { x: 18.6, y: 50.0, t: "The edges", d: "The lines curve here, so the field is no longer uniform.", k: ["mar"] }
      ] },
    { t: "sim", nume: "campE" },
    { t: "p", h: `<b>The uniform field.</b> Between two parallel plates carrying equal charges of opposite sign, far from their edges, the field has the same strength and direction at every point. Such a field is called <span class="gl" data-d="A field in which the field strength vector is the same at every point.">uniform</span>; its lines are equally spaced parallel straight lines.` },
    { t: "fig", id: "foto-placi", foto: "img/t42-placi.webp", alt: "Two parallel metal plates on transparent stands; equal arrows are drawn between them from the positive to the negative one", cap: "The uniform field between two charged plates (the vectors are drawn over the image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.0, y: 15.9, t: "The positive plate", d: "The field lines start from it.", k: ["st"] },
        { x: 64.7, y: 15.9, t: "The negative plate", d: "The field lines end on it. Its charge equals that of the positive plate in magnitude.", k: ["dr"] },
        { x: 50.0, y: 43.7, t: "The uniform field", d: "Vector E has the same length and direction at all points between the plates.", k: ["om"] },
        { x: 50.0, y: 71.4, t: "The edges", d: "Outside the plates and near their edges the field gets weaker and the lines curve.", k: ["mg"] }
      ] },
    { t: "p", h: `<b>The analogy with the gravitational field.</b> <table class="tab"><tr><th></th><th>Gravitational field</th><th>Electrostatic field</th></tr><tr><td>Source</td><td>mass ${q("M")}</td><td>charge ${q("Q")}</td></tr><tr><td>Field strength</td><td>Γ = F/m</td><td>E = F/q₀</td></tr><tr><td>Point body</td><td>Γ = γM/r²</td><td>E = k|Q|/r²</td></tr><tr><td>Interaction</td><td>attraction only</td><td>attraction and repulsion</td></tr></table>` },
    { t: "fig", id: "foto-filtru", foto: "img/t42-filtru.webp", alt: "A factory with two chimneys: black smoke comes out of the left one, almost nothing out of the right one", cap: "An electric field cleans smoke: the electrostatic filter (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.7, y: 18.5, t: "Without a filter", d: "The smoke carries soot and dust into the air.", k: ["fara"] },
        { x: 63.2, y: 55.6, t: "With a filter", d: "An electrostatic filter holds back over 99&nbsp;% of the dust particles.", k: ["cu"] },
        { x: 49.1, y: 84.7, t: "How it works", d: "In the filter a strong field charges the dust particles and then attracts them to metal plates. From there the dust is shaken off and collected.", k: ["fi"] }
      ] },
    { t: "exemplu", enunt: "Two point charges of +7.2&nbsp;nC and −5&nbsp;nC are in air 8&nbsp;cm apart. At which point of the line joining them is the field strength zero?",
      seDa: [`${q("q1")} = +7.2&nbsp;nC`, `${q("q2")} = −5&nbsp;nC`, "AB = 8&nbsp;cm"], si: ["AB = 0.08&nbsp;m"],
      pasi: ["Between the charges the fields point the same way (from + to −), so they cannot cancel. They cancel outside the segment, closer to the charge of smaller magnitude, that is, beyond the −5&nbsp;nC charge.",
        `Let ${q("r")} be the distance from −5&nbsp;nC: ${q("kc")}${fr("7.2", `(0.08 + ${q("r")})<sup>2</sup>`)} = ${q("kc")}${fr("5", `${q("r")}<sup>2</sup>`)} ⇒ ${fr(`0.08 + ${q("r")}`, q("r"))} = ${rad("1.44")} = 1.2`,
        `0.08 + ${q("r")} = 1.2${q("r")} ⇒ ${q("r")} = ${fr("0.08", "0.2")}&nbsp;m = 0.4&nbsp;m`], r: "40&nbsp;cm from the −5&nbsp;nC charge, on the side opposite the +7.2&nbsp;nC charge" },
    { t: "ret", titlu: "Remember", h: `<p>${q("E")} = ${fr(q("F"), q("q0"))}, in N/C (V/m); ${q("F")} = ${q("q0")}${q("E")}. Point charge: ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}.</p><p>The vector E leaves positive charges and enters negative ones. The fields of several charges add as vectors. Between oppositely charged plates the field is uniform.</p>` },
    { t: "marimi", lista: ["E", "F", "q0", "Q", "kc", "epsr", "r"] },
    { t: "concepte", lista: ["electrostatic field", "test charge", "field strength", "field lines", "uniform field", "superposition principle for fields"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which way does the field strength vector of a negative charge point?", opt: ["Away from the charge", "Towards the charge", "Perpendicular to a line through the charge", "It depends on the test charge"], c: 1, ex: "The positive test charge is attracted by the negative charge, so E points towards it." },
    { id: "q2", tip: "af", text: "The field strength at a point depends on the size of the test charge brought to that point.", c: false, ex: "False. The force is proportional to q₀, and the ratio F/q₀ depends only on the field." },
    { id: "q3", tip: "unic", text: "An electron in a uniform electric field pointing vertically upwards feels a force pointing:", opt: ["vertically upwards", "vertically downwards", "horizontally", "the force is zero"], c: 1, ex: "The electron's charge is negative, so the force F = qE points opposite to E." },
    { id: "q4", tip: "mult", text: "Which statements about electrostatic field lines are true?", opt: ["They start on positive charges", "They can cross", "They are denser where the field is stronger", "In a uniform field they are parallel straight lines"], c: [0, 2, 3], ex: "The lines do not cross: at a point E has only one direction." },
    { id: "q5", tip: "comp", text: "The unit of electric field strength, N/C, is equal to ___ /m.", c: ["V"], ex: "1 N/C = 1 V/m." },
    { id: "q6", tip: "unic", text: "The charge creating the field was increased 3 times. How has the field strength at a given point changed?", opt: ["It has increased 3 times", "It has increased 9 times", "It has decreased 3 times", "It has not changed"], c: 0, ex: "E is directly proportional to |Q|." },
    { id: "q7", tip: "af", text: "At the midpoint of the segment joining two equal charges of the same sign, the field strength is zero.", c: true, ex: "True. The vectors have equal magnitudes and opposite directions." },
    { id: "q8", tip: "unic", text: "What is a uniform field?", opt: ["The field of a point charge", "A field with the same vector E at every point", "A field without lines", "The field inside a charge"], c: 1, ex: "Its lines are parallel straight lines equally spaced from one another." },
    { id: "q9", tip: "pot", text: "Match each gravitational quantity with its electric counterpart.", st: ["Mass M", "Field strength Γ = F/m", "Constant γ", "Force of universal gravitation"], dr: ["Coulomb force", "Charge Q", "Constant k", "Field strength E = F/q₀"], c: [1, 3, 2, 0], ex: "The formulas have the same form; the difference is that charges can also repel." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A charge of 1.5&nbsp;μC at a point in a field feels a force of 6&nbsp;mN. Find the field strength at this point and the force that would act at the same point on a charge of 3.5&nbsp;μC.",
      cer: [{ l: q("E"), u: "N/C", v: 4000 }, { l: `${q("F")}′`, u: U(-3, "N"), v: 14 }], indiciu: "E = F/q, then F′ = q′E.",
      rez: { seDa: [`${q("q")} = 1.5&nbsp;μC`, `${q("F")} = 6&nbsp;mN`, `${q("q")}′ = 3.5&nbsp;μC`], si: [`${q("q")} = ${s("1.5", -6, "C")}; ${q("F")} = ${s("6", -3, "N")}; ${q("q")}′ = ${s("3.5", -6, "C")}`], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr(`6${p10(-3)}&nbsp;N`, `1.5${p10(-6)}&nbsp;C`)} = 4000&nbsp;N/C`, `${q("F")}′ = ${q("q")}′${q("E")} = 3.5${p10(-6)} × 4000&nbsp;N = ${s("1.4", -2, "N")}`], r: `${q("E")} = 4000&nbsp;N/C; ${q("F")}′ = 14&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "Find the strength of the field created in vacuum by a point charge of 20&nbsp;nC at a distance of 30&nbsp;cm from it.",
      cer: [{ l: q("E"), u: "N/C", v: 2000 }], indiciu: "Use the formula for the field of a point charge.",
      rez: { seDa: [`${q("Q")} = 20&nbsp;nC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("Q")} = ${s("2", -8, "C")}; ${q("r")} = 0.3&nbsp;m`], pasi: [`${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.3<sup>2</sup>")}&nbsp;N/C = 2000&nbsp;N/C`], r: `${q("E")} = 2000&nbsp;N/C` } },
    { id: "p3", nivel: 2, text: "At a distance of 15&nbsp;cm from a point charge the field strength is 400&nbsp;N/C. What is the field strength 12&nbsp;cm from the charge?",
      cer: [{ l: `${q("E")}′`, u: "N/C", v: 625 }], indiciu: "Take the ratio of the field strengths: E′/E = (r/r′)².",
      rez: { seDa: [`${q("E")} = 400&nbsp;N/C`, `${q("r")} = 15&nbsp;cm`, `${q("r")}′ = 12&nbsp;cm`], si: ["the ratio of distances needs no conversion"], pasi: [`${fr(`${q("E")}′`, q("E"))} = ${fr(`${q("r")}<sup>2</sup>`, `${q("r")}′<sup>2</sup>`)} = ${pa(fr("15", "12"))} = 1.5625`, `${q("E")}′ = 400 × 1.5625&nbsp;N/C = 625&nbsp;N/C`], r: `${q("E")}′ = 625&nbsp;N/C` } },
    { id: "p4", nivel: 2, text: `A water drop of mass ${s("2", -12, "kg")} floats in air in a uniform electric field pointing vertically upwards, of strength 140&nbsp;N/C. What charge does the drop have and how many electrons is it missing? (g = 9.8&nbsp;N/kg)`,
      cer: [{ l: q("q"), u: U(-13, "C"), v: 1.4 }, { l: q("Ne"), u: U(5, ""), v: 8.75 }], indiciu: "The drop floats: the electric force balances its weight, qE = mg.",
      rez: { seDa: [`${q("m")} = ${s("2", -12, "kg")}`, `${q("E")} = 140&nbsp;N/C`, "g = 9.8&nbsp;N/kg"], si: ["the data are in SI units"], pasi: ["The electric force points upwards, like E, so the drop's charge is positive.", `${q("q")}${q("E")} = ${q("m")}g ⇒ ${q("q")} = ${fr(`${q("m")}g`, q("E"))} = ${fr(`2${p10(-12)} × 9.8`, "140")}&nbsp;C = ${s("1.4", -13, "C")}`, `${q("Ne")} = ${fr(q("q"), q("e"))} = ${fr(`1.4${p10(-13)}`, `1.6${p10(-19)}`)} = ${s("8.75", 5)}`], r: `${q("q")} = +${s("1.4", -13, "C")}; missing ${s("8.75", 5)} electrons` } },
    { id: "p5", nivel: 3, text: "Two point charges of +7.2&nbsp;nC and −5&nbsp;nC are in air 8&nbsp;cm apart. At what distance from the negative charge is the resultant field strength zero?",
      cer: [{ l: q("r"), u: "m", v: 0.4 }], indiciu: "The point lies outside the segment, closer to the charge of smaller magnitude.",
      rez: { seDa: [`${q("q1")} = 7.2&nbsp;nC`, `|${q("q2")}| = 5&nbsp;nC`, "d = 8&nbsp;cm"], si: ["d = 0.08&nbsp;m"], pasi: [`${fr("7.2", `(0.08 + ${q("r")})<sup>2</sup>`)} = ${fr("5", `${q("r")}<sup>2</sup>`)} ⇒ ${fr(`0.08 + ${q("r")}`, q("r"))} = 1.2`, `${q("r")} = ${fr("0.08", "0.2")}&nbsp;m = 0.4&nbsp;m`], r: `${q("r")} = 0.4&nbsp;m, on the side opposite the positive charge` } },
    { id: "p6", nivel: 3, text: "Two vertices of an equilateral triangle of side 6&nbsp;cm carry the charges +20&nbsp;nC and −20&nbsp;nC. Find the field strength at the third vertex (in air).",
      cer: [{ l: q("E"), u: U(4, "N/C"), v: 5 }], indiciu: "Each charge creates the same field strength; the vectors make an angle of 120° with each other.",
      rez: { seDa: [`|${q("q1")}| = |${q("q2")}| = 20&nbsp;nC`, "a = 6&nbsp;cm"], si: [`|${q("q")}| = ${s("2", -8, "C")}; a = 0.06&nbsp;m`], pasi: [`${sb("E", "1")} = ${sb("E", "2")} = ${q("kc")}${fr(`|${q("q")}|`, "a<sup>2</sup>")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.06<sup>2</sup>")}&nbsp;N/C = ${s("5", 4, "N/C")}`, "The vector of the positive charge points away from it, that of the negative charge points towards it; the angle between them is 120°.", `${q("E")} = 2${sb("E", "1")}cos 60° = ${sb("E", "1")} = ${s("5", 4, "N/C")}, parallel to the side joining the charges, pointing from + to −`], r: `${q("E")} = ${s("5", 4, "N/C")}` } }
  ]
};

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "The electric field sets the electrons in wires moving and accelerates particles in accelerators: it does work. You will learn what this work depends on, what electric potential and voltage are and how voltage is linked to field strength.",
  invata: [
    { t: "fig", id: "foto-linie", foto: "img/t43-linie.webp", alt: "Tall transmission towers with long wires over green hills at sunset", cap: "A high-voltage line (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 37.7, t: "The wires", d: "The voltage between them and the ground reaches hundreds of thousands of volts.", k: ["cab"] },
        { x: 24.6, y: 24.5, t: "The insulators", d: "They are chains of glass or ceramic discs. They keep the wires away from the metal tower.", k: ["izo"] },
        { x: 32.4, y: 7.9, t: "The tower", d: "It is earthed, so it has the potential of the Earth, usually taken as zero.", k: ["st"] },
        { x: 44.6, y: 91.3, t: "The ground", d: "Near a fallen wire the potential changes from point to point, and a dangerous voltage can appear between a person's feet. Keep away and call 112.", k: ["sol"] }
      ] },
    { t: "p", h: `Let us move the positive test charge ${q("q0")} in the uniform field between two plates from point 1 to point 2. A constant force ${q("F")} = ${q("q0")}${q("E")}, acts on it, and the work of this force depends only on the displacement ${q("d")} measured <b>along the field lines</b>: ${q("L")} = ${q("q0")}${q("E")}${q("d")}.` },
    { t: "fig", id: "foto-lucru", foto: "img/t41-fond.webp", alt: "Uniform field between two plates; the charge goes from point 1 to point 2 along the straight or the broken path", cap: "The work of the uniform field does not depend on the path. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 3.7, y: 46.3, t: "The charged plates", d: "The left plate is positive and the right plate negative; between them the field is uniform.", k: ["placi"] },
        { x: 22.3, y: 26.5, t: "The vector E", d: "The field lines point from the positive plate to the negative one.", k: ["e"] },
        { x: 46.1, y: 43.7, t: "Two paths", d: "On the straight path and on the broken one the work is the same: on the part perpendicular to the lines the force does no work.", k: ["drum"] },
        { x: 58.0, y: 88.9, t: "The displacement d", d: "It is the projection of the displacement onto the direction of the field lines. It appears in the formula L = q₀Ed.", k: ["d"] },
        { x: 76.6, y: 14.6, t: "Surfaces of equal potential", d: "All points on a line perpendicular to the field lines have the same potential.", k: ["ech"] }
      ] },
    { t: "def", titlu: "Potential field", h: `<p>The work of electrostatic field forces <b>does not depend on the shape of the path</b>, only on the positions of the initial and final points. Along any closed path the work is <b>zero</b>. A field with this property is called <b>potential</b> (conservative), like the gravitational field.</p>` },
    { t: "fig", id: "foto-munte", foto: "img/t43-munte.webp", alt: "A mountain with two paths from the valley to the summit: a steep one and a winding one", cap: "The work of gravity does not depend on the path either (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 55.6, t: "The steep path", d: "It is short but hard to climb.", k: ["dr"] },
        { x: 69.9, y: 58.2, t: "The winding path", d: "It is much longer, but the work of gravity is the same.", k: ["oc"] },
        { x: 22.3, y: 39.7, t: "The height difference", d: "The work depends only on it: L = −mgh when climbing. In the electric field the potential difference has the same role.", k: ["h"] }
      ] },
    { t: "p", h: `In a potential field a charge has <b>potential energy</b> ${q("Wp")}, and the work of the field equals its decrease: ${q("L")} = ${sb("W", "p1")} − ${sb("W", "p2")}. The potential energy is proportional to ${q("q0")}, so the ratio ${q("Wp")}/${q("q0")} describes only the field at the given point.` },
    { t: "def", titlu: "Potential and voltage", h: `<p>The <b>potential</b> ${q("phi")} of the field at a point is the scalar physical quantity equal to the ratio of the potential energy of the test charge at that point to this charge. The SI unit is the <b>volt</b>: 1&nbsp;V = 1&nbsp;J/C.</p><p>The <b>voltage</b> (potential difference) between two points: ${q("U")} = ${q("phi1")} − ${q("phi2")}. It equals the work of the field when a charge of 1&nbsp;C moves between these points.</p>` },
    { t: "ist", img: "img/savant-volta.webp", sursa: "Portrait by an unknown artist", titlu: "Alessandro Volta (1745–1827)", h: "Italian physicist, professor at Pavia. In 1800 he built the first source of steady current: a pile of zinc and copper or silver discs separated by cardboard soaked in salt water. The unit of voltage, the <b>volt</b>, is named after him." },
    { t: "fig", id: "foto-baterii", foto: "img/t43-baterii.webp", alt: "A cylindrical battery, a rectangular battery and a car battery on a wooden table", cap: "The voltage between the terminals of a few sources (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.0, y: 45.0, t: "The 1.5&nbsp;V battery", d: "When a charge of 1&nbsp;C passes through the circuit, the electric field does 1.5&nbsp;J of work.", k: ["a"] },
        { x: 32.4, y: 38.4, t: "The 9&nbsp;V battery", d: "It is made of 6 cells of 1.5&nbsp;V connected in series. For 1&nbsp;C the work is 9&nbsp;J.", k: ["b"] },
        { x: 67.0, y: 39.7, t: "The car battery", d: "It gives about 12&nbsp;V: 6 cells of 2&nbsp;V. It is much larger than the 9&nbsp;V battery because it can deliver much more charge.", k: ["c"] }
      ] },
    { t: "fbox", titlu: "of the potential", f: `${q("phi")} = ${fr(q("Wp"), q("q0"))}`, q: ["phi", "Wp", "q0"], forme: { Wp: `${q("Wp")} = ${q("q0")} · ${q("phi")}` }, nota: "The value of the potential depends on the choice of reference point (zero potential): usually the Earth or a very distant point." },
    { t: "fbox", titlu: "of the work of the field", f: `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")} · ${q("U")}`, q: ["L", "q0", "phi1", "phi2", "U"], forme: { U: `${q("U")} = ${fr(q("L"), q("q0"))}` }, nota: `The unit of energy in atomic physics, the electronvolt: 1&nbsp;eV = ${s("1.6", -19, "J")}, the work of the field when an electron moves between points with a voltage of 1&nbsp;V.` },
    { t: "fig", id: "foto-accelerator", foto: "img/t43-accelerator.webp", alt: "A long tunnel with a row of shiny copper cavities, pipes and cables", cap: "The electric field accelerates particles: a linear accelerator (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 59.5, t: "The copper cavity", d: "There is a changing electric field in it. The particle receives energy at each passage.", k: ["cav"] },
        { x: 96.7, y: 66.1, t: "The tube", d: "There is a vacuum inside, so that the particles do not collide with air molecules.", k: ["tub"] },
        { x: 35.7, y: 43.7, t: "The row of cavities", d: "An electron accelerated by a voltage of 1&nbsp;V receives an energy of 1&nbsp;eV. After many cavities the energy reaches billions of electronvolts.", k: ["sir"] }
      ] },
    { t: "p", h: `Comparing ${q("L")} = ${q("q0")}${q("E")}${q("d")} with ${q("L")} = ${q("q0")}${q("U")}, we obtain the link between the strength of a uniform field and voltage. This is also where the unit V/m of field strength comes from. The vector ${q("E")} points in the direction of <b>decreasing</b> potential.` },
    { t: "fbox", titlu: "of the link between E and U (uniform field)", f: `${q("E")} = ${fr(q("U"), q("d"))}`, q: ["E", "U", "d"], forme: { U: `${q("U")} = ${q("E")} · ${q("d")}`, d: `${q("d")} = ${fr(q("U"), q("E"))}` } },
    { t: "sim", nume: "potential" },
    { t: "fig", id: "foto-voltmetru", foto: "img/t43-voltmetru.webp", alt: "A digital multimeter with a red and a black probe touching the ends of a battery", cap: "A voltmeter measures the potential difference between two points (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51.3, y: 13.0, t: "The screen", d: "It shows the voltage between the points touched by the probes: φ₁ − φ₂.", k: ["ecr"] },
        { x: 63.2, y: 43.7, t: "The red probe", d: "It touches the positive terminal, which has the higher potential.", k: ["ro"] },
        { x: 84.1, y: 66.1, t: "The black probe", d: "It touches the negative terminal, which has the lower potential. If we swap the probes, a minus sign appears on the screen.", k: ["ne"] },
        { x: 56.5, y: 80.7, t: "The battery", d: "The voltmeter is connected in parallel with it, directly to the two terminals.", k: ["bat"] }
      ] },
    { t: "stop", q: "Between two parallel plates 5&nbsp;cm apart the voltage is 100&nbsp;V. What is the field strength between them?",
      opt: ["20&nbsp;V/m", "500&nbsp;V/m", "2000&nbsp;V/m", "5000&nbsp;V/m"], c: 2,
      ex: "E = U/d = 100&nbsp;V / 0.05&nbsp;m = 2000&nbsp;V/m.", indiciu: "Convert centimetres to metres." },
    { t: "p", h: `<b>The potential of a point charge.</b> If the potential of a very distant point is taken as zero, the potential of the field created by the charge ${q("Q")} at a distance ${q("r")} is ${q("phi")} = ${q("kc")}${q("Q")}/(${q("epsr")}${q("r")}). Unlike field strength, potential has a <b>sign</b>: positive near positive charges and negative near negative ones. The potential of the field created by several charges is the <b>algebraic sum</b> of the potentials created by each charge.` },
    { t: "fbox", titlu: "of the potential of a point charge", f: `${q("phi")} = ${q("kc")} · ${fr(q("Q"), `${q("epsr")} · ${q("r")}`)}`, q: ["phi", "kc", "Q", "epsr", "r"], forme: { r: `${q("r")} = ${fr(`${q("kc")}${q("Q")}`, `${q("epsr")}${q("phi")}`)}` } },
    { t: "exemplu", enunt: "A charge of 2&nbsp;μC moves in the field of a point charge of 10&nbsp;μC from a point 3&nbsp;cm from it to a point 9&nbsp;cm away (in air). How much work does the field do?",
      seDa: [`${q("Q")} = 10&nbsp;μC`, `${q("q0")} = 2&nbsp;μC`, `${sb("r", "1")} = 3&nbsp;cm; ${sb("r", "2")} = 9&nbsp;cm`], si: [`${q("Q")} = ${s("1", -5, "C")}; ${q("q0")} = ${s("2", -6, "C")}`, `${sb("r", "1")} = 0.03&nbsp;m; ${sb("r", "2")} = 0.09&nbsp;m`],
      pasi: [`${q("phi1")} = ${q("kc")}${fr(q("Q"), sb("r", "1"))} = 9${p10(9)} × ${fr(`10<sup>−5</sup>`, "0.03")}&nbsp;V = ${s("3", 6, "V")}`, `${q("phi2")} = 9${p10(9)} × ${fr(`10<sup>−5</sup>`, "0.09")}&nbsp;V = ${s("1", 6, "V")}`, `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = 2${p10(-6)} × 2${p10(6)}&nbsp;J = 4&nbsp;J`], r: `${q("L")} = 4&nbsp;J: the field repels the charge and does positive work` },
    { t: "fig", id: "foto-pasari", foto: "img/t43-pasari.webp", alt: "Three sparrows sit side by side on a single thick wire", cap: "Birds on a wire: all the points they touch have almost the same potential (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 36.2, y: 58.2, t: "The feet", d: "They are very close to each other on the same wire. The voltage between them is almost zero, so no current passes through the body.", k: ["pic"] },
        { x: 84.1, y: 74.1, t: "The wire", d: "It is a very good conductor, so over a few centimetres its potential hardly changes.", k: ["fir"] },
        { x: 52.1, y: 14.6, t: "The danger", d: "If the bird touches two wires at once, or the wire and the tower, the voltage is very large and the current kills it.", k: ["per"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "A bird sitting on a high-voltage wire comes to no harm: all points of its body are at practically the same potential, so the voltage between its feet is almost zero and no current flows through its body. The danger arises when a body touches two points at different potentials at the same time, for example the wire and the ground." },
    { t: "ret", titlu: "Remember", h: `<p>The electrostatic field is a potential field: the work does not depend on the path. ${q("phi")} = ${fr(q("Wp"), q("q0"))}, in volts; ${q("U")} = ${q("phi1")} − ${q("phi2")}; ${q("L")} = ${q("q0")}${q("U")}.</p><p>Uniform field: ${q("E")} = ${fr(q("U"), q("d"))}. Point charge: ${q("phi")} = ${q("kc")}${fr(q("Q"), `${q("epsr")}${q("r")}`)}; potentials add algebraically.</p>` },
    { t: "marimi", lista: ["L", "q0", "E", "d", "Wp", "phi", "phi1", "phi2", "U", "Q", "r"] },
    { t: "concepte", lista: ["potential field", "potential energy", "electric potential", "voltage", "volt", "electronvolt", "reference point"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How much work does the electrostatic field do when a charge moves along a closed path?", opt: ["Positive", "Negative", "Zero", "It depends on the shape of the path"], c: 2, ex: "The field is a potential field: the work depends only on the initial and final points, which coincide here." },
    { id: "q2", tip: "comp", text: "The SI unit of electric potential is the ___ .", c: ["volt", "V", "volts"], ex: "1 V = 1 J/C." },
    { id: "q3", tip: "unic", text: "Which way does the vector E point relative to the potential?", opt: ["Towards increasing potential", "Towards decreasing potential", "Perpendicular to the direction of change", "There is no link"], c: 1, ex: "Field lines go from higher to lower potential." },
    { id: "q4", tip: "af", text: "Unlike voltage, the potential of a point depends on the choice of reference point.", c: true, ex: "True. Voltage is a potential difference and does not depend on this choice." },
    { id: "q5", tip: "unic", text: "An electron passes through a voltage of 1&nbsp;V. What energy does it gain?", opt: ["1&nbsp;J", "1&nbsp;eV", "1.6&nbsp;eV", `${s("1.6", 19, "J")}`], c: 1, ex: `1&nbsp;eV = ${s("1.6", -19, "J")}.` },
    { id: "q6", tip: "mult", text: "Which formulas are correct for a uniform field?", opt: ["L = q₀Ed", "E = U/d", "E = Ud", "U = φ₁ − φ₂"], c: [0, 1, 3], ex: "The voltage is U = Ed, so E = U/d." },
    { id: "q7", tip: "unic", text: "The distance from a point charge has increased 2 times. How has the potential changed?", opt: ["It has decreased 2 times", "It has decreased 4 times", "It has increased 2 times", "It has not changed"], c: 0, ex: "φ = kQ/(εr r) is inversely proportional to the distance, not to its square." },
    { id: "q8", tip: "af", text: "At the midpoint of the segment joining two charges equal in magnitude and opposite in sign, the potential is zero.", c: true, ex: "True. Potentials add algebraically: kq/r + k(−q)/r = 0. The field strength there, however, is not zero." },
    { id: "q9", tip: "pot", text: "Match each quantity with its unit.", st: ["Potential φ", "Potential energy Wp", "Field strength E", "Charge q"], dr: ["J", "V/m", "C", "V"], c: [3, 0, 1, 2], ex: "[φ] = V = J/C; [Wp] = J; [E] = V/m = N/C; [q] = C." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In a uniform field of strength 500&nbsp;V/m two points lie 10&nbsp;cm apart on the same field line. Find the voltage between them and the work of the field when a charge of 2&nbsp;μC moves between these points.",
      cer: [{ l: q("U"), u: "V", v: 50 }, { l: q("L"), u: U(-4, "J"), v: 1 }], indiciu: "U = Ed, then L = qU.",
      rez: { seDa: [`${q("E")} = 500&nbsp;V/m`, `${q("d")} = 10&nbsp;cm`, `${q("q0")} = 2&nbsp;μC`], si: [`${q("d")} = 0.1&nbsp;m; ${q("q0")} = ${s("2", -6, "C")}`], pasi: [`${q("U")} = ${q("E")}${q("d")} = 500 × 0.1&nbsp;V = 50&nbsp;V`, `${q("L")} = ${q("q0")}${q("U")} = 2${p10(-6)} × 50&nbsp;J = ${s("1", -4, "J")}`], r: `${q("U")} = 50&nbsp;V; ${q("L")} = ${s("1", -4, "J")}` } },
    { id: "p2", nivel: 1, text: "Find the potential of the field created by a point charge of 5&nbsp;nC at a distance of 15&nbsp;cm from it (in air).",
      cer: [{ l: q("phi"), u: "V", v: 300 }], indiciu: "φ = kQ/r.",
      rez: { seDa: [`${q("Q")} = 5&nbsp;nC`, `${q("r")} = 15&nbsp;cm`], si: [`${q("Q")} = ${s("5", -9, "C")}; ${q("r")} = 0.15&nbsp;m`], pasi: [`${q("phi")} = ${q("kc")}${fr(q("Q"), q("r"))} = 9${p10(9)} × ${fr(`5${p10(-9)}`, "0.15")}&nbsp;V = 300&nbsp;V`], r: `${q("phi")} = 300&nbsp;V` } },
    { id: "p3", nivel: 2, text: "When a charge of 3.6&nbsp;mC moved from point A to point B, the field did 0.9&nbsp;J of work. The potential of point B is 180&nbsp;V. Find the voltage between the points and the potential of point A.",
      cer: [{ l: q("U"), u: "V", v: 250 }, { l: sb("φ", "A"), u: "V", v: 430 }], indiciu: "U = L/q, and φA = φB + U.",
      rez: { seDa: [`${q("q0")} = 3.6&nbsp;mC`, `${q("L")} = 0.9&nbsp;J`, `${sb("φ", "B")} = 180&nbsp;V`], si: [`${q("q0")} = ${s("3.6", -3, "C")}`], pasi: [`${q("U")} = ${fr(q("L"), q("q0"))} = ${fr("0.9&nbsp;J", `3.6${p10(-3)}&nbsp;C`)} = 250&nbsp;V`, `${sb("φ", "A")} = ${sb("φ", "B")} + ${q("U")} = 180&nbsp;V + 250&nbsp;V = 430&nbsp;V`], r: `${q("U")} = 250&nbsp;V; ${sb("φ", "A")} = 430&nbsp;V` } },
    { id: "p4", nivel: 2, text: `An electron, initially at rest, is accelerated by the field between two points with a voltage of 100&nbsp;V. What speed does it reach? (m = ${MEL}, e = ${EL})`,
      cer: [{ l: q("v"), u: U(6, "m/s"), v: 5.93 }], indiciu: "The work of the field eU equals the electron's kinetic energy mv²/2.",
      rez: { seDa: [`${q("U")} = 100&nbsp;V`, `${q("m")} = ${MEL}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("e")}${q("U")} = ${fr(`${q("m")}${q("v")}<sup>2</sup>`, "2")} ⇒ ${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("m")))}`, `${q("v")} = ${rad(fr(`2 × 1.6${p10(-19)} × 100`, `9.1${p10(-31)}`))}&nbsp;m/s ≈ ${s("5.93", 6, "m/s")}`], r: `${q("v")} ≈ ${s("5.93", 6, "m/s")}` } },
    { id: "p5", nivel: 2, text: "At a distance of 10&nbsp;cm from a point charge the potential is 150&nbsp;V. What is the potential 25&nbsp;cm from it?",
      cer: [{ l: `${q("phi")}′`, u: "V", v: 60 }], indiciu: "The potential is inversely proportional to the distance.",
      rez: { seDa: [`${q("phi")} = 150&nbsp;V`, `${q("r")} = 10&nbsp;cm`, `${q("r")}′ = 25&nbsp;cm`], si: ["the ratio of distances needs no conversion"], pasi: [`${fr(`${q("phi")}′`, q("phi"))} = ${fr(q("r"), `${q("r")}′`)} = ${fr("10", "25")} = 0.4`, `${q("phi")}′ = 0.4 × 150&nbsp;V = 60&nbsp;V`], r: `${q("phi")}′ = 60&nbsp;V` } },
    { id: "p6", nivel: 3, text: "The vertices of a square of side 15&nbsp;cm carry the charges q, 2q, 3q and 4q, where q = 5&nbsp;nC. Find the potential at the centre of the square (in air).",
      cer: [{ l: q("phi"), u: U(3, "V"), v: 4.243 }], indiciu: "All the charges are at the same distance from the centre, half the diagonal: r = a/√2. The potentials add algebraically.",
      rez: { seDa: ["a = 15&nbsp;cm", "q = 5&nbsp;nC"], si: [`a = 0.15&nbsp;m; q = ${s("5", -9, "C")}`], pasi: [`${q("r")} = ${fr("a", "√2")} = ${fr("0.15", "1.414")}&nbsp;m ≈ 0.106&nbsp;m`, `${q("phi")} = ${q("kc")}${fr("q + 2q + 3q + 4q", q("r"))} = ${q("kc")}${fr("10q", q("r"))} = 9${p10(9)} × ${fr(`5${p10(-8)}`, "0.106")}&nbsp;V ≈ 4240&nbsp;V`], r: `${q("phi")} ≈ ${s("4.24", 3, "V")}` } }
  ]
};

/* ===================== 4.4* (profil real) ===================== */
T["4-4"] = {
  intro: "Why are you safe in a car during a thunderstorm, and why does a lightning rod have a sharp tip? You will learn how a conductor behaves in an electrostatic field and where the charges settle on it.",
  invata: [
    { t: "fig", id: "foto-auto", foto: "img/t44-auto.webp", alt: "A car with a metal roof on a wet road, lightning in the distance", cap: "A car during a thunderstorm (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 68.8, y: 39.7, t: "The lightning", d: "It is a huge electric discharge between the cloud and the ground.", k: ["f"] },
        { x: 52.1, y: 62.2, t: "The metal body", d: "If lightning strikes the car, the current passes through the metal shell, on the outside. Keep the windows closed and do not touch metal parts.", k: ["car"] },
        { x: 50.9, y: 74.9, t: "The tyres", d: "They are not what protects you. The lightning has crossed kilometres of air, so it easily jumps over the rubber to the ground.", k: ["r"] }
      ] },
    { t: "p", h: `In metals some of the electrons are not bound to atoms: they move freely through the whole volume and form the so-called <span class="gl" data-d="All the free electrons of a metal, moving randomly through the crystal lattice.">electron gas</span>. When a metal is placed in an electric field, forces act on the free electrons and they move opposite to the vector ${q("E")}.` },
    { t: "p", h: `The electrons gather on one side of the conductor, and on the opposite side there remains an excess of positive charge. The appearance of charges on the surface of a conductor placed in an electric field is called <span class="gl" data-d="The appearance of charges of opposite sign on the parts of a conductor placed in an electric field.">electrostatic induction</span> (charging by influence). The induced charges create their own field, opposite to the external one. The electrons keep moving until the resultant field inside the conductor becomes zero.` },
    { t: "fig", id: "foto-conductor", foto: "img/t41-fond.webp", alt: "A metal sphere among electric field lines: negative charges on the left, positive on the right, no field inside", cap: "A conductor in an external electrostatic field. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 11.2, y: 25.1, t: "The external field", d: "The lines run from left to right. They end on the induced negative charges and start again on the positive ones.", k: ["linii"] },
        { x: 35.0, y: 56.9, t: "The induced negative charges", d: "The free electrons have moved to the side the field lines come from.", k: ["ind"] },
        { x: 65.0, y: 56.9, t: "The induced positive charges", d: "On the opposite side there remain atoms missing electrons.", k: ["ind"] },
        { x: 50.0, y: 39.7, t: "Inside the conductor", d: "The field of the induced charges exactly cancels the external field: inside, E = 0.", k: ["corp"] }
      ] },
    { t: "def", titlu: "A conductor in electrostatic equilibrium", h: `<ul><li>Inside the conductor the field strength is <b>zero</b>: ${q("E")} = 0.</li><li>Any net charge sits only on the <b>outer surface</b> of the conductor.</li><li>The field lines are <b>perpendicular</b> to the surface of the conductor.</li><li>All points of the conductor are at the <b>same potential</b>: the conductor is an equipotential body.</li></ul>` },
    { t: "p", h: `Why are the lines perpendicular to the surface? If the vector ${q("E")} had a component along the surface, the free electrons would move along it and there would be no equilibrium. And if ${q("E")} = 0 inside, the work of the field between any two points of the conductor is zero, so the voltage between them is zero.` },
    { t: "sim", nume: "conductor" },
    { t: "stop", q: "A hollow metal sphere has a charge of 20&nbsp;nC. What is the field strength at its centre?",
      opt: ["Zero", "Maximum, because the centre is furthest from the surface", "Equal to the field strength at the surface", "It depends on the thickness of the wall"], c: 0,
      ex: "The charge is on the outer surface, and inside the conductor, the cavity included, the field is zero.", indiciu: "Where does the charge settle on a conductor?" },
    { t: "p", h: `<b>The charged sphere.</b> For a conducting sphere of radius ${q("Rs")} with charge ${q("q")}, outside it the field and the potential are the same as those of a point charge placed at the centre: ${q("E")} = ${q("kc")}${q("q")}/${q("r")}<sup>2</sup>, ${q("phi")} = ${q("kc")}${q("q")}/${q("r")}. Inside ${q("E")} = 0, and the potential is constant and equal to the potential of the surface, ${q("kc")}${q("q")}/${q("Rs")}.` },
    { t: "p", h: `<b>The point effect.</b> On an irregularly shaped conductor charges gather more where the curvature is large: on points and edges. There the field next to the surface is strongest and can ionise the air. The <b>lightning rod</b> is based on this effect: its sharp tip gradually "discharges" the cloud or takes the lightning strike and leads it into the ground.` },
    { t: "fig", id: "foto-varf", foto: "img/t44-varf.webp", alt: "A sharp metal needle with a violet glow at its tip and a smooth metal ball in a dark laboratory", cap: "Near the tip the field is so strong that the air glows faintly (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 25.1, t: "The glow at the tip", d: "Here the field is very strong and ionises the air. This is called a corona discharge.", k: ["vf"] },
        { x: 36.2, y: 68.8, t: "The needle", d: "The charges repel each other and gather most at the sharpest place.", k: ["ac"] },
        { x: 72.2, y: 33.1, t: "The ball", d: "Its surface is rounded everywhere and the field near it is weaker: the air does not glow.", k: ["bila"] }
      ] },
    { t: "fig", id: "foto-paratrasnet", foto: "img/t44-paratrasnet.webp", alt: "A brick house with a sharp metal rod on the roof and a copper conductor down to the ground", cap: "The lightning rod of a house (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 36.8, y: 8.7, t: "The sharp rod", d: "It is the highest point of the house and takes the lightning strike.", k: ["v"] },
        { x: 44.6, y: 28.3, t: "The thick conductor", d: "It carries the current past the house, not through it. It is thick so that it does not melt.", k: ["cond"] },
        { x: 51.3, y: 93.4, t: "The earth connection", d: "The end of the conductor is buried deep, so that the charge passes into the ground.", k: ["p"] }
      ] },
    { t: "ist", img: "img/savant-franklin.webp", sursa: "Painting by Joseph-Siffred Duplessis, about 1785", titlu: "Benjamin Franklin (1706–1790)", h: "American scientist and statesman. He called the two kinds of charge “positive” and “negative” and proposed the lightning rod. In 1752, with a kite flown in a storm, he showed that storm clouds are electrified. <b>Do not repeat the experiment:</b> in 1753 the physicist Georg Richmann was killed by lightning in Saint Petersburg while studying storm electricity." },
    { t: "fig", id: "foto-cusca", foto: "img/t44-cusca.webp", alt: "A person sits calmly in a metal mesh cage while violet sparks strike it from outside", cap: "A Faraday cage in a science museum (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 16.2, y: 38.4, t: "The charged sphere", d: "The voltage between it and the cage is hundreds of thousands of volts.", k: ["s"] },
        { x: 41.7, y: 31.7, t: "The sparks", d: "They stop at the mesh. The charge stays on the outside of the cage.", k: ["sc"] },
        { x: 71.4, y: 30.4, t: "The metal mesh", d: "A solid wall is not needed: it is enough for the holes of the mesh to be small.", k: ["cus"] },
        { x: 56.0, y: 59.5, t: "The person inside", d: "They are safe because the field inside is practically zero. Do not try this experiment: only specialists do it.", k: ["om"] }
      ] },
    { t: "exp", titlu: "Experiment: the Faraday cage", h: `<p>Wrap a mobile phone in aluminium foil with no holes and call it from another phone. The call does not get through: the metal shell does not let the external field inside. The body of a car during a storm, the metal mesh in a microwave oven door and the metal braid of an aerial cable play the same role. This effect is called <b>electrostatic shielding</b>.</p>` },
    { t: "fig", id: "foto-telefon", foto: "img/t44-telefon.webp", alt: "A phone only half wrapped in aluminium foil on a wooden table", cap: "A phone wrapped in aluminium foil (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 74.1, t: "The foil", d: "It is a metal shell, that is, a very thin Faraday cage.", k: ["fo"] },
        { x: 35.7, y: 43.7, t: "The uncovered part", d: "Waves can still reach the phone here. For the experiment you must wrap it completely, without gaps.", k: ["li"] }
      ] },
    { t: "fig", id: "foto-cablu", foto: "img/t44-cablu.webp", alt: "The end of a coaxial cable in layers: black jacket, copper braid, white insulator and copper core", cap: "An aerial cable has a metal shield (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 81.1, y: 50.3, t: "The copper core", d: "The signal passes through it.", k: ["mi"] },
        { x: 64.0, y: 50.3, t: "The insulator", d: "It keeps the core away from the shield.", k: ["iz"] },
        { x: 45.4, y: 51.3, t: "The metal braid", d: "It is the shield: outside fields do not reach the core and the signal stays clean.", k: ["ecr"] },
        { x: 17.1, y: 50.3, t: "The jacket", d: "It is made of plastic and protects the cable from water and scratches.", k: ["ma"] }
      ] },
    { t: "exemplu", enunt: "A metal sphere of radius 10&nbsp;cm has a charge of 20&nbsp;nC. Find the field strength and the potential at the centre of the sphere, at its surface and 30&nbsp;cm from the centre (in air).",
      seDa: [`${q("Rs")} = 10&nbsp;cm`, `${q("q")} = 20&nbsp;nC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("Rs")} = 0.1&nbsp;m; ${q("q")} = ${s("2", -8, "C")}; ${q("r")} = 0.3&nbsp;m`],
      pasi: [`At the surface: ${q("E")} = ${q("kc")}${fr(q("q"), `${q("Rs")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.1<sup>2</sup>")}&nbsp;V/m = 18 000&nbsp;V/m; ${q("phi")} = ${q("kc")}${fr(q("q"), q("Rs"))} = 1800&nbsp;V`,
        `At the centre: ${q("E")} = 0, and the potential equals that of the surface: ${q("phi")} = 1800&nbsp;V`,
        `At 30&nbsp;cm: ${q("E")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.3<sup>2</sup>")}&nbsp;V/m = 2000&nbsp;V/m; ${q("phi")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.3")}&nbsp;V = 600&nbsp;V`], r: "centre: 0 and 1800&nbsp;V; surface: 18&nbsp;kV/m and 1800&nbsp;V; 30&nbsp;cm: 2&nbsp;kV/m and 600&nbsp;V" },
    { t: "ret", titlu: "Remember", h: `<p>In a conductor in electrostatic equilibrium: ${q("E")} = 0 inside, the charge is on the outer surface, the field lines are perpendicular to the surface and the potential is the same at all points.</p><p>Charge gathers more on points. A metal shell shields against an external electrostatic field.</p>` },
    { t: "marimi", lista: ["E", "phi", "q", "Rs", "r", "kc"] },
    { t: "concepte", lista: ["electron gas", "electrostatic induction", "electrostatic equilibrium", "equipotential body", "point effect", "lightning rod", "electrostatic shielding", "Faraday cage"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Where is the net charge of a conductor in electrostatic equilibrium?", opt: ["Spread evenly through the whole volume", "On the outer surface", "At the centre of the conductor", "Only on the inner surface of cavities"], c: 1, ex: "Charges of the same sign repel and move as far apart as they can: they end up on the outer surface." },
    { id: "q2", tip: "af", text: "Inside a charged conductor in equilibrium the electrostatic field is zero.", c: true, ex: "True. Otherwise the free electrons would move and there would be no equilibrium." },
    { id: "q3", tip: "unic", text: "How are the field lines directed next to the surface of a conductor in equilibrium?", opt: ["Parallel to the surface", "Perpendicular to the surface", "At an angle of 45°", "There are no field lines near a conductor"], c: 1, ex: "A component parallel to the surface would move the electrons along it." },
    { id: "q4", tip: "mult", text: "Which devices use electrostatic shielding?", opt: ["The microwave oven door with a metal mesh", "The metal braid of an aerial cable", "The body of a car during a storm", "An incandescent light bulb"], c: [0, 1, 2], ex: "A metal shell does not let the external electric field inside." },
    { id: "q5", tip: "unic", text: "Where is the charge most concentrated on an irregularly shaped conductor?", opt: ["On the flat parts", "In the hollows", "On points and edges", "Charge always spreads evenly"], c: 2, ex: "On points, where the curvature is large: this is the point effect." },
    { id: "q6", tip: "af", text: "Two points of the same conductor in equilibrium can have different potentials.", c: false, ex: "False. The conductor is an equipotential body: the voltage between any two of its points is zero." },
    { id: "q7", tip: "comp", text: "The appearance of charges on the surface of a neutral conductor placed in an electric field is called ___ induction.", c: ["electrostatic"], ex: "Or charging by influence." },
    { id: "q8", tip: "unic", text: "What is the potential inside a charged metal sphere?", opt: ["Zero", "Equal to the potential of the surface", "It increases towards the centre", "It decreases towards the centre"], c: 1, ex: "Inside E = 0, so the work of the field is zero and the potential does not change." },
    { id: "q9", tip: "unic", text: "Which way do the free electrons of a conductor placed in an electric field move?", opt: ["In the direction of the vector E", "Opposite to the vector E", "Perpendicular to E", "They do not move"], c: 1, ex: "The electron's charge is negative, so the force qE is opposite to E." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A metal sphere of radius 5&nbsp;cm has a charge of 10&nbsp;nC. Find the potential of the sphere (in air).",
      cer: [{ l: q("phi"), u: "V", v: 1800 }], indiciu: "The potential of the sphere's surface is kq/R.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("q")} = 10&nbsp;nC`], si: [`${q("Rs")} = 0.05&nbsp;m; ${q("q")} = ${s("1", -8, "C")}`], pasi: [`${q("phi")} = ${q("kc")}${fr(q("q"), q("Rs"))} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0.05")}&nbsp;V = 1800&nbsp;V`], r: `${q("phi")} = 1800&nbsp;V` } },
    { id: "p2", nivel: 1, text: "For the sphere in the previous problem (R = 5&nbsp;cm, q = 10&nbsp;nC), find the field strength at the centre of the sphere and next to its surface.",
      cer: [{ l: `${q("E")}<sub>centre</sub>`, u: "V/m", v: 0 }, { l: `${q("E")}<sub>surface</sub>`, u: U(4, "V/m"), v: 3.6 }], indiciu: "Inside the conductor the field is zero.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("q")} = 10&nbsp;nC`], si: [`${q("Rs")} = 0.05&nbsp;m; ${q("q")} = ${s("1", -8, "C")}`], pasi: ["At the centre, as at any point inside the conductor, E = 0.", `At the surface: ${q("E")} = ${q("kc")}${fr(q("q"), `${q("Rs")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0.05<sup>2</sup>")}&nbsp;V/m = ${s("3.6", 4, "V/m")}`], r: `0; ${s("3.6", 4, "V/m")}` } },
    { id: "p3", nivel: 2, text: "The potential of a metal sphere of radius 20&nbsp;cm is 9&nbsp;kV. What charge does the sphere have?",
      cer: [{ l: q("q"), u: U(-7, "C"), v: 2 }], indiciu: "From φ = kq/R express q.",
      rez: { seDa: [`${q("Rs")} = 20&nbsp;cm`, `${q("phi")} = 9&nbsp;kV`], si: [`${q("Rs")} = 0.2&nbsp;m; ${q("phi")} = 9000&nbsp;V`], pasi: [`${q("q")} = ${fr(`${q("phi")}${q("Rs")}`, q("kc"))} = ${fr("9000 × 0.2", `9${p10(9)}`)}&nbsp;C = ${s("2", -7, "C")}`], r: `${q("q")} = ${s("2", -7, "C")} = 0.2&nbsp;μC` } },
    { id: "p4", nivel: 2, text: "A metal sphere of radius 10&nbsp;cm has a charge of 4&nbsp;nC. Find the potential at a point 5&nbsp;cm from the centre and at a point 40&nbsp;cm from the centre.",
      cer: [{ l: q("phi1"), u: "V", v: 360 }, { l: q("phi2"), u: "V", v: 90 }], indiciu: "The first point is inside the sphere.",
      rez: { seDa: [`${q("Rs")} = 10&nbsp;cm`, `${q("q")} = 4&nbsp;nC`, `${sb("r", "1")} = 5&nbsp;cm; ${sb("r", "2")} = 40&nbsp;cm`], si: [`${q("Rs")} = 0.1&nbsp;m; ${q("q")} = ${s("4", -9, "C")}; ${sb("r", "2")} = 0.4&nbsp;m`], pasi: [`Inside, the potential equals that of the surface: ${q("phi1")} = ${q("kc")}${fr(q("q"), q("Rs"))} = ${fr("36", "0.1")}&nbsp;V = 360&nbsp;V`, `${q("phi2")} = ${q("kc")}${fr(q("q"), sb("r", "2"))} = ${fr("36", "0.4")}&nbsp;V = 90&nbsp;V`], r: "360&nbsp;V; 90&nbsp;V" } },
    { id: "p5", nivel: 3, text: `Air becomes a conductor (breaks down) when the field strength exceeds ${s("3", 6, "V/m")}. What is the largest charge that a metal ball of radius 2&nbsp;cm in air can take, and what is its potential then?`,
      cer: [{ l: q("q"), u: U(-7, "C"), v: 1.333 }, { l: q("phi"), u: U(4, "V"), v: 6 }], indiciu: "The field is strongest next to the surface: E = kq/R². Then φ = kq/R = ER.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("Rs")} = 2&nbsp;cm`], si: [`${q("Rs")} = 0.02&nbsp;m`], pasi: [`${q("q")} = ${fr(`${q("E")}${q("Rs")}<sup>2</sup>`, q("kc"))} = ${fr(`3${p10(6)} × 0.02<sup>2</sup>`, `9${p10(9)}`)}&nbsp;C ≈ ${s("1.33", -7, "C")}`, `${q("phi")} = ${q("E")}${q("Rs")} = 3${p10(6)} × 0.02&nbsp;V = ${s("6", 4, "V")}`], r: `${q("q")} ≈ ${s("1.33", -7, "C")}; ${q("phi")} = 60&nbsp;kV` } },
    { id: "p6", nivel: 3, text: "Two metal spheres of radii 2&nbsp;cm and 6&nbsp;cm, far apart, are joined by a thin conducting wire. Their total charge is 40&nbsp;nC. How is the charge shared, and what is the potential of the spheres?",
      cer: [{ l: q("q1"), u: U(-9, "C"), v: 10 }, { l: q("q2"), u: U(-9, "C"), v: 30 }, { l: q("phi"), u: "V", v: 4500 }], indiciu: "The joined spheres form a single conductor, so they are at the same potential: q₁/R₁ = q₂/R₂.",
      rez: { seDa: [`${sb("R", "1")} = 2&nbsp;cm; ${sb("R", "2")} = 6&nbsp;cm`, `${q("q1")} + ${q("q2")} = 40&nbsp;nC`], si: [`${sb("R", "1")} = 0.02&nbsp;m`], pasi: [`${fr(q("q1"), sb("R", "1"))} = ${fr(q("q2"), sb("R", "2"))} ⇒ ${q("q2")} = 3${q("q1")}; ${q("q1")} + 3${q("q1")} = 40&nbsp;nC ⇒ ${q("q1")} = 10&nbsp;nC, ${q("q2")} = 30&nbsp;nC`, `${q("phi")} = ${q("kc")}${fr(q("q1"), sb("R", "1"))} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0.02")}&nbsp;V = 4500&nbsp;V`, "The small sphere has the smaller charge, but per unit area its charge is 3 times denser: this explains the point effect."], r: "10&nbsp;nC; 30&nbsp;nC; 4500&nbsp;V" } }
  ]
};

/* ===================== 4.5* (profil real) ===================== */
T["4-5"] = {
  intro: "Water weakens the interaction of two charges 81 times, and a sheet of paper between the plates of a capacitor increases its capacitance. You will learn what happens inside a dielectric placed in an electric field.",
  invata: [
    { t: "p", h: `<span class="gl" data-d="A substance that practically does not conduct electric current: it has no free charged particles.">Dielectrics</span> (insulators) have no free charged particles: the electrons are bound to their atoms and molecules. So in a dielectric charges cannot move over large distances, but they can shift slightly within each molecule.` },
    { t: "fig", id: "foto-izolatori", foto: "img/t45-izolatori.webp", alt: "Three large brown porcelain insulators with metal cables attached at the top", cap: "Porcelain insulators in an electrical substation (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 70.7, y: 6.1, t: "The cable", d: "It is a conductor: it has free electrons and is at a high voltage.", k: ["fir"] },
        { x: 50.0, y: 23.3, t: "The metal cap", d: "It fixes the cable to the insulator.", k: ["met"] },
        { x: 50.0, y: 66.1, t: "The porcelain", d: "It is a dielectric. Its electrons are bound to atoms, so no current gets from the cable to the support.", k: ["cor"] },
        { x: 63.7, y: 45.0, t: "The wide rims", d: "They lengthen the path along the surface and keep the underside dry when it rains.", k: ["cor"] }
      ] },
    { t: "def", titlu: "Polar and non-polar molecules", h: `<p>In <b>non-polar</b> molecules (H₂, O₂, N₂, CH₄) the centre of positive charge coincides with the centre of negative charge. In an electric field the electron cloud shifts slightly opposite to ${q("E")}, and the molecule becomes a small <b>dipole</b>.</p><p><b>Polar</b> molecules (H₂O, HCl, NH₃) are dipoles even without a field: the centres of their charges do not coincide. Without a field the dipoles point randomly; in a field they turn and line up along the field lines.</p>` },
    { t: "fig", id: "foto-dielectric", foto: "img/t41-fond.webp", alt: "Non-polar and polar molecules without a field and in an electric field; bound charges appear on the faces of the dielectric between two plates", cap: "Polarisation of non-polar molecules and alignment of polar molecules. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.8, y: 50.0, t: "Non-polar molecule", d: "Without a field the charge centres coincide; in a field the nucleus shifts in the direction of E, and the electron cloud the opposite way.", k: ["nepol"] },
        { x: 52.1, y: 14.6, t: "Polar molecules without a field", d: "They are dipoles, but randomly oriented, so their fields cancel.", k: ["haos"] },
        { x: 80.4, y: 15.9, t: "Polar molecules in a field", d: "The dipoles turn with their positive end in the direction of E.", k: ["ord"] },
        { x: 92.9, y: 50.0, t: "Bound charges", d: "Uncompensated charges appear on the faces of the dielectric: negative facing the positive plate and positive facing the negative plate. They cannot be separated from the dielectric.", k: ["leg"] }
      ] },
    { t: "def", titlu: "Polarisation of a dielectric", h: `<p>The appearance of bound charges on the surface of a dielectric placed in an electric field is called <b>polarisation</b>. The field of the bound charges is opposite to the external field, so the field in the dielectric is weaker than in vacuum. Unlike in a conductor, the field in a dielectric does not become zero.</p>` },
    { t: "fig", id: "foto-hartie", foto: "img/t45-hartie.webp", alt: "A plastic comb held above a table attracts small pieces of paper", cap: "The paper is not charged, yet the comb attracts it (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.2, y: 14.8, t: "The comb", d: "It became charged by rubbing against dry hair.", k: ["p"] },
        { x: 74.4, y: 39.7, t: "The attracted paper", d: "In the field of the comb the paper is polarised. Its near side has a bound charge of opposite sign and is attracted more strongly than the far side is repelled.", k: ["lip"] },
        { x: 41.7, y: 83.3, t: "The paper on the table", d: "It is further away, where the field is weaker, and the force is not enough to lift it.", k: ["m"] }
      ] },
    { t: "fbox", titlu: "of the field in a dielectric", f: `${q("E")} = ${fr(q("E0"), q("epsr"))}`, q: ["E", "E0", "epsr"], forme: { epsr: `${q("epsr")} = ${fr(q("E0"), q("E"))}` }, nota: "The relative permittivity shows how many times weaker the field in the dielectric is than the external field (in vacuum)." },
    { t: "sim", nume: "dielectric" },
    { t: "p", h: `<b>Relative permittivity of some substances:</b> <table class="tab"><tr><th>Substance</th><th>εr</th><th>Substance</th><th>εr</th></tr><tr><td>vacuum</td><td>1</td><td>amber</td><td>2.7</td></tr><tr><td>air</td><td>1.0006</td><td>porcelain</td><td>4.4–6.8</td></tr><tr><td>petroleum</td><td>2.1</td><td>quartz</td><td>5</td></tr><tr><td>paraffin</td><td>2.2</td><td>glass</td><td>6–10</td></tr><tr><td>transformer oil</td><td>2.2</td><td>alcohol</td><td>25.8</td></tr><tr><td>glycerine</td><td>43</td><td>water</td><td>81</td></tr></table>` },
    { t: "fig", id: "foto-materiale", foto: "img/t45-materiale.webp", alt: "On a table: a piece of amber, a porcelain cup, a quartz crystal, a block of paraffin and a sheet of glass", cap: "The relative permittivity of a few dielectrics (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13.1, y: 55.6, t: "Amber", d: "The field in it is 2.7 times weaker than in vacuum.", k: ["a"] },
        { x: 29.8, y: 54.2, t: "Porcelain", d: "The value depends on its composition.", k: ["b"] },
        { x: 51.3, y: 51.6, t: "Quartz", d: "The field in it is 5 times weaker than in vacuum.", k: ["c"] },
        { x: 68.3, y: 54.2, t: "Paraffin", d: "It has the lowest permittivity of these five materials: it weakens the field the least.", k: ["d"] },
        { x: 87.2, y: 46.3, t: "Glass", d: "It weakens the field 6–10 times, depending on the type of glass.", k: ["e"] }
      ] },
    { t: "p", h: `The field of a point charge in a dielectric and the force between two charges are ${q("epsr")} times smaller than in vacuum: ${q("E")} = ${q("kc")}|${q("Q")}|/(${q("epsr")}${q("r")}<sup>2</sup>) and ${q("F")} = ${q("kc")}|${q("q1")}||${q("q2")}|/(${q("epsr")}${q("r")}<sup>2</sup>). The high permittivity of water explains why salts dissolve in it: the attraction between the ions of the crystal drops 81 times.` },
    { t: "fig", id: "foto-sare", foto: "img/t45-sare.webp", alt: "Salt crystals fall into a glass of water and dissolve", cap: "Salt dissolves in water (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 25.1, t: "The salt crystal", d: "It is made of Na⁺ and Cl⁻ ions that attract each other strongly.", k: ["cr"] },
        { x: 24.6, y: 74.1, t: "The water", d: "Its molecules are polar and εr = 81. The attraction between the ions becomes 81 times weaker.", k: ["apa"] },
        { x: 65.5, y: 80.7, t: "Dissolving", d: "Water molecules surround the ions and pull them off the crystal one by one.", k: ["io"] }
      ] },
    { t: "stop", q: "The field between the plates of a capacitor is 2000&nbsp;V/m. A glass slab with εr = 8 is inserted between the plates. What is the field in the glass (the charge on the plates stays the same)?",
      opt: ["16 000&nbsp;V/m", "2000&nbsp;V/m", "250&nbsp;V/m", "0"], c: 2,
      ex: "E = E₀/εr = 2000/8 = 250&nbsp;V/m.", indiciu: "The field in the dielectric is εr times weaker." },
    { t: "ext", titlu: "For the curious", h: "The electrostatic precipitator in the chimneys of power stations uses the strong electric field between electrodes: smoke particles become charged, are attracted to the electrodes and settle on them. Some materials, called electrets, keep their polarisation long after the field is removed; they are used in microphones and in the filters of protective masks." },
    { t: "fig", id: "foto-microfon", foto: "img/t45-microfon.webp", alt: "A small microphone capsule with two pins next to a metal disc", cap: "An electret microphone (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 54.5, t: "The capsule", d: "Inside, under the black felt, there is a membrane. A layer of electret, which stays polarised, produces an electric field all the time.", k: ["or"] },
        { x: 43.9, y: 33.1, t: "The pins", d: "Sound moves the membrane, the distance between the plates changes, and an electric signal appears at the output.", k: ["pi"] },
        { x: 65.5, y: 52.9, t: "The metal disc", d: "It is the size of a coin. It is placed there to show how small the capsule is.", k: ["di"] }
      ] },
    { t: "exemplu", enunt: "Two equal charges of 2&nbsp;nC each are in transformer oil (εr = 2.2), 3&nbsp;cm apart. Find the force between them and the strength of the field created by one charge at the position of the other.",
      seDa: [`${q("q1")} = ${q("q2")} = 2&nbsp;nC`, `${q("r")} = 3&nbsp;cm`, `${q("epsr")} = 2.2`], si: [`${q("q1")} = ${q("q2")} = ${s("2", -9, "C")}; ${q("r")} = 0.03&nbsp;m`],
      pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("epsr")}${q("r")}<sup>2</sup>`)} = ${fr(`9${p10(9)} × 2${p10(-9)} × 2${p10(-9)}`, "2.2 × 0.03<sup>2</sup>")}&nbsp;N ≈ ${s("1.82", -5, "N")}`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr(`1.82${p10(-5)}`, `2${p10(-9)}`)}&nbsp;V/m ≈ ${s("9.1", 3, "V/m")}`], r: `${q("F")} ≈ ${s("1.82", -5, "N")}; ${q("E")} ≈ 9.1&nbsp;kV/m` },
    { t: "ret", titlu: "Remember", h: `<p>Dielectrics have no free charges. In a field they become polarised: non-polar molecules become dipoles and polar ones line up along the field; bound charges appear on the surface.</p><p>The field in a dielectric: ${q("E")} = ${fr(q("E0"), q("epsr"))}. The force between charges decreases ${q("epsr")} times.</p>` },
    { t: "marimi", lista: ["E", "E0", "epsr", "F", "F0", "kc"] },
    { t: "concepte", lista: ["dielectric", "polar molecule", "non-polar molecule", "dipole", "polarisation", "bound charges", "relative permittivity"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How does a dielectric differ from a conductor?", opt: ["It has no electrons", "It has no free charged particles", "It has only positive charges", "It does not interact with the electric field"], c: 1, ex: "The electrons of a dielectric are bound to atoms and molecules." },
    { id: "q2", tip: "af", text: "Inside a dielectric in an electric field the field strength is zero.", c: false, ex: "False. The field only decreases εr times; it is zero inside a conductor." },
    { id: "q3", tip: "unic", text: "Which of the molecules is polar?", opt: ["H₂", "O₂", "H₂O", "N₂"], c: 2, ex: "In the water molecule the centres of positive and negative charge do not coincide." },
    { id: "q4", tip: "unic", text: "How does a dipole line up in a uniform electric field?", opt: ["With its positive end in the direction of E", "With its negative end in the direction of E", "Perpendicular to E", "It does not turn"], c: 0, ex: "The force on the positive end acts in the direction of E, on the negative end in the opposite direction: the dipole turns until it lines up along the field." },
    { id: "q5", tip: "comp", text: "The appearance of bound charges on the surface of a dielectric in an electric field is called ___ .", c: ["polarisation", "polarization"], ex: "Polarisation of the dielectric." },
    { id: "q6", tip: "mult", text: "What happens to two charges moved from air into water, at the same distance?", opt: ["The force between them decreases 81 times", "The field of each charge decreases 81 times", "The charges decrease 81 times", "The force increases 81 times"], c: [0, 1], ex: "The charges stay the same; the field decreases, and the force with it." },
    { id: "q7", tip: "unic", text: "The external field is 600&nbsp;V/m and the field in the dielectric is 200&nbsp;V/m. What is the relative permittivity of the dielectric?", opt: ["0.33", "3", "400", "800"], c: 1, ex: "εr = E₀/E = 600/200 = 3." },
    { id: "q8", tip: "af", text: "The bound charges on the surface of a polarised dielectric can be separated from it, for example by touching it with a conductor.", c: false, ex: "False. They belong to the molecules of the dielectric and cannot be taken off it." },
    { id: "q9", tip: "unic", text: "Why do salts dissolve well in water?", opt: ["Water has a high density", "The attraction between the ions drops 81 times in water", "Water contains free electrons", "Water is non-polar"], c: 1, ex: "The relative permittivity of water is 81." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Two charges interact in air with a force of 0.81&nbsp;N. With what force will they interact in water (εr = 81) at the same distance?",
      cer: [{ l: `${q("F")}′`, u: "N", v: 0.01 }], indiciu: "Divide the force by εr.",
      rez: { seDa: [`${q("F0")} = 0.81&nbsp;N`, `${q("epsr")} = 81`], si: ["the data are in SI units"], pasi: [`${q("F")}′ = ${fr(q("F0"), q("epsr"))} = ${fr("0.81&nbsp;N", "81")} = 0.01&nbsp;N`], r: `${q("F")}′ = 0.01&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A quartz slab (εr = 5) is in an external electric field of 1000&nbsp;V/m perpendicular to its faces. What is the field inside the slab?",
      cer: [{ l: q("E"), u: "V/m", v: 200 }], indiciu: "E = E₀/εr.",
      rez: { seDa: [`${q("E0")} = 1000&nbsp;V/m`, `${q("epsr")} = 5`], si: ["the data are in SI units"], pasi: [`${q("E")} = ${fr(q("E0"), q("epsr"))} = ${fr("1000", "5")}&nbsp;V/m = 200&nbsp;V/m`], r: `${q("E")} = 200&nbsp;V/m` } },
    { id: "p3", nivel: 2, text: "Two charges 18&nbsp;cm apart in air interact with a certain force. At what distance must they be placed in water (εr = 81) for the force to stay the same?",
      cer: [{ l: `${q("r")}′`, u: "m", v: 0.02 }], indiciu: "r² = εr r′².",
      rez: { seDa: [`${q("r")} = 18&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("r")} = 0.18&nbsp;m`], pasi: [`${fr("k|q₁||q₂|", `${q("r")}<sup>2</sup>`)} = ${fr("k|q₁||q₂|", `${q("epsr")}${q("r")}′<sup>2</sup>`)} ⇒ ${q("r")}′ = ${fr(q("r"), rad(q("epsr")))} = ${fr("0.18&nbsp;m", "9")} = 0.02&nbsp;m`], r: `${q("r")}′ = 2&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "Two charges interact in water (εr = 81) at a distance of 5&nbsp;mm. At what distance must they be in petroleum (εr = 2.5) for the force to be the same?",
      cer: [{ l: `${q("r")}′`, u: U(-2, "m"), v: 2.846 }], indiciu: "ε₁r₁² = ε₂r₂².",
      rez: { seDa: [`${sb("ε", "1")} = 81; ${sb("r", "1")} = 5&nbsp;mm`, `${sb("ε", "2")} = 2.5`], si: [`${sb("r", "1")} = ${s("5", -3, "m")}`], pasi: [`${sb("ε", "1")}${sb("r", "1")}<sup>2</sup> = ${sb("ε", "2")}${sb("r", "2")}<sup>2</sup> ⇒ ${sb("r", "2")} = ${sb("r", "1")}${rad(fr(sb("ε", "1"), sb("ε", "2")))}`, `${sb("r", "2")} = 5${p10(-3)} × ${rad("32.4")}&nbsp;m ≈ ${s("2.85", -2, "m")}`], r: `${q("r")}′ ≈ 2.85&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Two charged balls interact in air with a force of 1&nbsp;N, and in a liquid at the same distance with a force of 0.0388&nbsp;N. Find the relative permittivity of the liquid and, using the table, say what liquid it could be.",
      cer: [{ l: q("epsr"), u: "", v: 25.8 }], indiciu: "εr = F₀/F.",
      rez: { seDa: [`${q("F0")} = 1&nbsp;N`, `${q("F")} = 0.0388&nbsp;N`], si: ["the data are in SI units"], pasi: [`${q("epsr")} = ${fr(q("F0"), q("F"))} = ${fr("1", "0.0388")} ≈ 25.8`, "In the table this value corresponds to alcohol."], r: `${q("epsr")} ≈ 25.8 (alcohol)` } },
    { id: "p6", nivel: 3, text: "Two charges interact in air with a force of 8.6&nbsp;mN. They are placed in glycerine (εr = 43), and the distance between them is reduced 4 times. Find the new force.",
      cer: [{ l: `${q("F")}′`, u: U(-3, "N"), v: 3.2 }], indiciu: "A distance 4 times smaller increases the force 16 times, and the glycerine reduces it 43 times.",
      rez: { seDa: [`${q("F0")} = 8.6&nbsp;mN`, `${q("epsr")} = 43`, `${q("r")}′ = ${q("r")}/4`], si: [`${q("F0")} = ${s("8.6", -3, "N")}`], pasi: [`${q("F")}′ = ${q("kc")}${fr("|q₁||q₂|", `${q("epsr")}(${q("r")}/4)<sup>2</sup>`)} = ${fr("16", q("epsr"))}${q("F0")}`, `${q("F")}′ = ${fr("16", "43")} × 8.6&nbsp;mN = 3.2&nbsp;mN`], r: `${q("F")}′ = 3.2&nbsp;mN` } }
  ]
};

/* ===================== 4.6 ===================== */
T["4-6"] = {
  intro: "Camera flashes, defibrillators, keyboards with capacitive keys and almost every circuit board use capacitors. You will learn what capacitance is, how a parallel-plate capacitor is built and what its capacitance depends on.",
  invata: [
    { t: "p", h: `If we give an isolated conductor ever larger charges, its potential rises in proportion. The ratio of charge to potential does not depend on the charge, only on the shape and size of the conductor and on the surrounding medium. It describes the conductor's ability to store charge.` },
    { t: "fig", id: "foto-placa", foto: "img/t46-placa.webp", alt: "Cylindrical capacitors and ceramic disc capacitors on a green circuit board", cap: "Capacitors on a circuit board (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.3, y: 56.9, t: "Electrolytic capacitors", d: "They have a large capacitance: from a few microfarads to thousands of microfarads.", k: ["el"] },
        { x: 52.2, y: 62.2, t: "Ceramic capacitors", d: "They are small and have a small capacitance, of the order of picofarads and nanofarads.", k: ["cer"] },
        { x: 60.7, y: 86.0, t: "Parts soldered directly onto the board", d: "Among these tiny parts there are capacitors too. A phone has hundreds of them.", k: ["smd"] }
      ] },
    { t: "def", titlu: "The capacitor and its capacitance", h: `<p>A <b>capacitor</b> is a system of two conductors (<b>plates</b>) separated by a layer of dielectric. When it is connected to a source, the plates acquire charges equal in magnitude and opposite in sign, +${q("q")} and −${q("q")}; ${q("q")} is called the charge of the capacitor.</p><p>The <b>capacitance</b> of a capacitor is the ratio of its charge to the voltage between the plates. The SI unit is the <b>farad</b>: 1&nbsp;F = 1&nbsp;C/V.</p>` },
    { t: "fbox", titlu: "of capacitance", f: `${q("C")} = ${fr(q("q"), q("U"))}`, q: ["C", "q", "U"], forme: { q: `${q("q")} = ${q("C")} · ${q("U")}`, U: `${q("U")} = ${fr(q("q"), q("C"))}` }, nota: "The farad is a very large unit. In practice we use 1&nbsp;μF = 10<sup>−6</sup>&nbsp;F, 1&nbsp;nF = 10<sup>−9</sup>&nbsp;F, 1&nbsp;pF = 10<sup>−12</sup>&nbsp;F." },
    { t: "fig", id: "foto-defib", foto: "img/t46-defib.webp", alt: "A portable defibrillator with two paddles on a hospital trolley", cap: "A defibrillator has a capacitor inside (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.6, y: 44.3, t: "The device", d: "The capacitor inside charges in a few seconds and discharges in a few milliseconds.", k: ["cor"] },
        { x: 61.2, y: 40.3, t: "The dial", d: "The doctor uses it to choose the energy of the discharge.", k: ["b"] },
        { x: 36.5, y: 21.8, t: "The paddles", d: "They are placed on the patient's chest. The discharge helps the heart return to its normal rhythm.", k: ["pad"] }
      ] },
    { t: "fig", id: "foto-condPlan", foto: "img/t46-plan.webp", alt: "Two round metal plates facing each other on insulating stands, with signs and arrows added", cap: "The parallel-plate capacitor and its symbol. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.6, y: 35.7, t: "The plates", d: "Two parallel metal plates of area S; one carries the charge +q, the other −q.", k: ["arm", "s"] },
        { x: 48.3, y: 82.0, t: "The distance d", d: "The distance between the plates is small compared with their size, so the field between them is uniform.", k: ["d"] },
        { x: 48.3, y: 7.9, t: "The dielectric", d: "The space between the plates can be filled with a dielectric of permittivity εr: paper, mica, ceramic, air.", k: ["diel"] },
        { x: 48.3, y: 33.1, t: "The field", d: "It is concentrated between the plates and points from the positive plate to the negative one.", k: ["e"] },
        { x: 94.5, y: 26.5, t: "The capacitor symbol", d: "Two parallel lines in circuit diagrams.", k: ["simb"] }
      ] },
    { t: "fbox", titlu: "of the capacitance of a parallel-plate capacitor", f: `${q("C")} = ${fr(`${q("eps0")} · ${q("epsr")} · ${q("S")}`, q("d"))}`, q: ["C", "eps0", "epsr", "S", "d"], forme: { S: `${q("S")} = ${fr(`${q("C")}${q("d")}`, `${q("eps0")}${q("epsr")}`)}`, d: `${q("d")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("C"))}` }, nota: `${q("eps0")} = ${EPS}. The capacitance grows with the area of the plates, falls when the distance between them increases and grows ${q("epsr")} times when the space between the plates is filled with a dielectric: ${q("C")} = ${q("epsr")}${q("C0")}.` },
    { t: "sim", nume: "condensator" },
    { t: "fig", id: "foto-tasta", foto: "img/t46-tasta.webp", alt: "A black keyboard with one key removed, showing the mechanism under it", cap: "A keyboard with capacitive keys (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.7, y: 53.2, t: "The mechanism under the key", d: "When you press the key, the distance between the plates decreases and the capacitance grows. The circuit notices the change and finds out which key you pressed.", k: ["mec"] },
        { x: 35.7, y: 45.0, t: "The removed key", d: "It is only a plastic cap.", k: ["cap"] },
        { x: 81.8, y: 56.9, t: "The other keys", d: "Each key has its own capacitor.", k: ["al"] }
      ] },
    { t: "stop", q: "The distance between the plates of a parallel-plate capacitor was halved, and paraffin (εr = 2.2) was put between them. How many times has the capacitance increased?",
      opt: ["1.1 times", "2.2 times", "4.4 times", "8.8 times"], c: 2,
      ex: "C ∝ εr/d: 2 × 2.2 = 4.4.", indiciu: "Each change increases the capacitance; multiply the factors." },
    { t: "p", h: `<b>Types of capacitor.</b> By dielectric: air, paper, mica, ceramic, electrolytic. A paper capacitor has plates made of long strips of foil, separated by waxed paper and rolled up. In a <b>variable</b> capacitor (in radio receivers) the area of the plates facing each other changes. Every capacitor has a <b>breakdown voltage</b>: at a higher voltage the dielectric breaks down and the capacitor is ruined.` },
    { t: "fig", id: "foto-tipuri", foto: "img/t46-tipuri.webp", alt: "Four capacitors side by side: electrolytic, ceramic, plastic film and mica", cap: "Types of capacitors (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19.5, y: 41.0, t: "Electrolytic", d: "The dielectric is a very thin oxide layer, so the capacitance is large. It has “+” and “−” terminals: connected the wrong way round, it is damaged.", k: ["a"] },
        { x: 38.5, y: 42.3, t: "Ceramic", d: "The dielectric is a ceramic disc.", k: ["b"] },
        { x: 59.0, y: 42.3, t: "Plastic film", d: "It has thin plastic films between the plates. It has replaced the paper capacitor.", k: ["c"] },
        { x: 79.3, y: 43.7, t: "Mica", d: "Mica splits into thin sheets and withstands high voltages.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-hartieC", foto: "img/t46-hartie.webp", alt: "A partly unrolled paper capacitor: two strips of metal foil and two strips of waxed paper", cap: "A paper capacitor taken apart (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 50.9, t: "The first plate", d: "It is a long strip of metal foil.", k: ["f1"] },
        { x: 22.3, y: 62.7, t: "The waxed paper", d: "It is the dielectric. It keeps the two foils a very small distance apart, without touching.", k: ["h"] },
        { x: 35.7, y: 71.4, t: "The second plate", d: "It is the other strip of foil. It has an equal charge of opposite sign.", k: ["f2"] },
        { x: 75.1, y: 33.1, t: "The roll", d: "The long strips have a large area but take up little room when rolled: this makes the capacitance larger.", k: ["r"] },
        { x: 90.9, y: 62.7, t: "The lead", d: "It is the wire that connects the plate to the circuit.", k: ["t"] }
      ] },
    { t: "fig", id: "foto-variabil", foto: "img/t46-variabil.webp", alt: "A variable capacitor with parallel metal plates, some of them on a rotating shaft", cap: "A variable air capacitor (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.1, y: 62.2, t: "The shaft", d: "It is turned with a knob, for example when you look for a radio station.", k: ["ax"] },
        { x: 58.8, y: 35.7, t: "The moving plates", d: "They turn with the shaft and slide more or less between the fixed ones. The overlapping area S changes, and so does the capacitance.", k: ["mob"] },
        { x: 41.7, y: 35.7, t: "The fixed plates", d: "Between them and the moving plates there is air: it is the dielectric.", k: ["fix"] },
        { x: 29.4, y: 28.4, t: "The ceramic insulator", d: "It separates the fixed plates from the frame and from the moving plates.", k: ["cer"] }
      ] },
    { t: "exemplu", enunt: "A parallel-plate capacitor has plates of area 64&nbsp;cm², 0.5&nbsp;mm apart, with a glass slab of εr = 6 between them. It is charged to 9&nbsp;V and disconnected from the source. Find the charge of the capacitor, then the voltage and the field strength after the glass slab is taken out.",
      seDa: [`${q("S")} = 64&nbsp;cm²`, `${q("d")} = 0.5&nbsp;mm`, `${q("epsr")} = 6`, `${q("U")} = 9&nbsp;V`], si: [`${q("S")} = ${s("6.4", -3, "m²")}; ${q("d")} = ${s("5", -4, "m")}`],
      pasi: [`${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))} = ${fr(`8.85${p10(-12)} × 6 × 6.4${p10(-3)}`, `5${p10(-4)}`)}&nbsp;F ≈ ${s("6.8", -10, "F")}`, `${q("q")} = ${q("C")}${q("U")} = 6.8${p10(-10)} × 9&nbsp;C ≈ ${s("6.12", -9, "C")}`,
        `The capacitor is disconnected, so the charge stays the same, while the capacitance falls 6 times: ${q("U")}′ = ${fr(q("q"), `${q("C")}/6`)} = 6${q("U")} = 54&nbsp;V`, `${q("E")}′ = ${fr(`${q("U")}′`, q("d"))} = ${fr("54&nbsp;V", `5${p10(-4)}&nbsp;m`)} = ${s("1.08", 5, "V/m")}`], r: `${q("q")} ≈ 6.12&nbsp;nC; ${q("U")}′ = 54&nbsp;V; ${q("E")}′ = 108&nbsp;kV/m` },
    { t: "def", real: true, titlu: "Combining capacitors", h: `<p><b>In parallel:</b> plates of the same kind are joined together. All the capacitors have <b>the same voltage</b>, and the total charge is the sum of the charges: the capacitances add.</p><p><b>In series:</b> a plate of one capacitor is joined to only one plate of the next. All the capacitors carry <b>the same charge</b>, and the total voltage is the sum of the voltages: the reciprocals of the capacitances add. The capacitance of a series combination is smaller than the smallest of the capacitances.</p>` },
    { t: "fig", real: true, id: "foto-grupare", foto: "img/t41-fond.webp", alt: "Three capacitors in parallel and three capacitors in series", cap: "Capacitors in parallel and in series. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 4.5, y: 8.7, t: "Parallel combination", d: "The upper plates are joined together, and so are the lower ones: U₁ = U₂ = U₃ = U, and q = q₁ + q₂ + q₃.", k: ["par"] },
        { x: 55.1, y: 8.7, t: "Series combination", d: "The capacitors are connected one after another: q₁ = q₂ = q₃ = q, and U = U₁ + U₂ + U₃.", k: ["ser"] }
      ] },
    { t: "fbox", real: true, titlu: "of a parallel combination", f: `${q("Cp")} = ${q("C1")} + ${q("C2")} + … + ${sb("C", "n")}`, q: ["Cp", "C1", "C2"] },
    { t: "fbox", real: true, titlu: "of a series combination", f: `${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))} + … + ${fr("1", sb("C", "n"))}`, q: ["Cs", "C1", "C2"], forme: { Cs: `for two capacitors: ${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)}` } },
    { t: "sim", real: true, nume: "grupare" },
    { t: "p", real: true, h: `<b>Where we find combinations of capacitors</b> <table class="tab"><tr><th>Where</th><th>How they are connected</th><th>Why</th></tr><tr><td>A phone charger and a computer power supply</td><td>in parallel</td><td>a larger capacitance smooths the voltage better</td></tr><tr><td>Powerful speakers in a car</td><td>a large capacitor in parallel with the battery</td><td>it supplies charge quickly when the bass needs a large current</td></tr><tr><td>An electric bus with supercapacitors</td><td>hundreds of cells in series</td><td>one cell withstands only about 2.7&nbsp;V, while the motor needs hundreds of volts</td></tr><tr><td>A radio with a tuning knob</td><td>a variable capacitor in parallel with a small adjustable one</td><td>the station can be tuned more precisely</td></tr><tr><td>An electrical substation</td><td>both in series and in parallel</td><td>it withstands high voltage and has a large capacitance</td></tr></table>` },
    { t: "fig", real: true, id: "foto-legare", foto: "img/t41-fond.webp", alt: "Two electrolytic capacitors connected in parallel, then in series, with red and blue wires", cap: "Two 100 μF, 16 V capacitors connected in parallel and in series. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.3, y: 38.4, t: "The grey stripe", d: "It marks the negative lead. An electrolytic capacitor connected the wrong way round heats up and may burst.", k: ["s"] },
        { x: 4.5, y: 8.7, t: "In parallel", d: "Leads of the same sign are joined. The capacitance doubles, but the maximum voltage is still 16&nbsp;V.", k: ["par"] },
        { x: 55.1, y: 8.7, t: "In series", d: "The “+” lead of one is joined to the “−” lead of the other. The capacitance halves, but the two share the voltage and together withstand 32&nbsp;V.", k: ["ser"] }
      ] },
    { t: "exemplu", real: true, titlu: "Solved problem: capacitors in parallel", enunt: "Capacitors of 2&nbsp;μF and 6&nbsp;μF are connected in parallel to a 12&nbsp;V source. Find the capacitance of the combination, the charge of each capacitor and the total charge.",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`${q("Cp")} = ${q("C1")} + ${q("C2")} = 2${p10(-6)}&nbsp;F + 6${p10(-6)}&nbsp;F = ${s("8", -6, "F")}`,
        `The voltage is the same across each capacitor: ${sb("q", "1")} = ${q("C1")}${q("U")} = 2${p10(-6)} × 12&nbsp;C = ${s("2.4", -5, "C")}; ${sb("q", "2")} = ${q("C2")}${q("U")} = 6${p10(-6)} × 12&nbsp;C = ${s("7.2", -5, "C")}`,
        `${q("q")} = ${sb("q", "1")} + ${sb("q", "2")} = ${s("9.6", -5, "C")}. Check: ${q("Cp")}${q("U")} = 8${p10(-6)} × 12&nbsp;C = ${s("9.6", -5, "C")}`], r: `${q("Cp")} = 8&nbsp;μF; ${sb("q", "1")} = 24&nbsp;μC; ${sb("q", "2")} = 72&nbsp;μC; ${q("q")} = 96&nbsp;μC` },
    { t: "exemplu", real: true, titlu: "Solved problem: capacitors in series", enunt: "The same capacitors, 2&nbsp;μF and 6&nbsp;μF, are connected in series to the 12&nbsp;V source. Find the capacitance of the combination, and the charge and voltage of each capacitor.",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr(`2${p10(-6)} × 6${p10(-6)}`, `8${p10(-6)}`)}&nbsp;F = ${s("1.5", -6, "F")}`,
        `The charge is the same on each capacitor: ${q("q")} = ${q("Cs")}${q("U")} = 1.5${p10(-6)} × 12&nbsp;C = ${s("1.8", -5, "C")}`,
        `${sb("U", "1")} = ${fr(`${q("q")}`, `${q("C1")}`)} = 9&nbsp;V; ${sb("U", "2")} = ${fr(`${q("q")}`, `${q("C2")}`)} = 3&nbsp;V`,
        `Check: 9&nbsp;V + 3&nbsp;V = 12&nbsp;V. The larger voltage is across the smaller capacitance.`], r: `${q("Cs")} = 1.5&nbsp;μF; ${q("q")} = 18&nbsp;μC; ${sb("U", "1")} = 9&nbsp;V; ${sb("U", "2")} = 3&nbsp;V` },
    { t: "exemplu", real: true, titlu: "Practical problem: which connection do we choose?", enunt: "A circuit works at 24&nbsp;V and needs a 100&nbsp;μF capacitor. In the box there are only 100&nbsp;μF capacitors that withstand 16&nbsp;V at most. How many capacitors do we need, and how do we connect them?",
      seDa: [`${q("U")} = 24&nbsp;V`, `${q("C")} = 100&nbsp;μF`, `${q("C1")} = 100&nbsp;μF`, `maximum voltage of one: 16&nbsp;V`], si: [`${q("C")} = ${q("C1")} = ${s("1", -4, "F")}`],
      pasi: [`A single capacitor cannot withstand 24&nbsp;V. Two in series share the voltage: 24&nbsp;V ÷ 2 = 12&nbsp;V each, less than 16&nbsp;V.`,
        `The capacitance of a branch with two capacitors in series: ${q("Cs")} = ${fr(`${q("C1")}`, `2`)} = ${s("5", -5, "F")} = 50&nbsp;μF`,
        `Two such branches in parallel: ${q("C")} = 50&nbsp;μF + 50&nbsp;μF = 100&nbsp;μF`], r: `4 capacitors: two parallel branches, each with two capacitors in series` },
    { t: "exemplu", real: true, titlu: "Solved problem: a charged capacitor is connected to another one", enunt: "A 4&nbsp;μF capacitor is charged to 100&nbsp;V and disconnected from the source. Then it is connected in parallel with an uncharged 6&nbsp;μF capacitor. What voltage is reached and what charge does each one have?",
      seDa: [`${q("C1")} = 4&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${sb("U", "1")} = 100&nbsp;V`], si: [`${q("C1")} = ${s("4", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`The initial charge is conserved and is shared between the two capacitors: ${q("q")} = ${q("C1")}${sb("U", "1")} = 4${p10(-6)} × 100&nbsp;C = ${s("4", -4, "C")}`,
        `The common voltage: ${q("U")} = ${fr(`${q("q")}`, `${q("C1")} + ${q("C2")}`)} = ${fr(`4${p10(-4)}`, `10${p10(-6)}`)}&nbsp;V = 40&nbsp;V`,
        `${sb("q", "1")} = ${q("C1")}${q("U")} = ${s("1.6", -4, "C")}; ${sb("q", "2")} = ${q("C2")}${q("U")} = ${s("2.4", -4, "C")}`], r: `${q("U")} = 40&nbsp;V; ${sb("q", "1")} = 160&nbsp;μC; ${sb("q", "2")} = 240&nbsp;μC` },
    { t: "exemplu", real: true, titlu: "Solved problem: a mixed combination", enunt: "Capacitors of 6&nbsp;μF and 3&nbsp;μF are connected in series, and this group is connected in parallel with a 4&nbsp;μF capacitor. Find the equivalent capacitance.",
      seDa: [`${q("C1")} = 6&nbsp;μF; ${q("C2")} = 3&nbsp;μF`, `${sb("C", "3")} = 4&nbsp;μF`], si: ["the capacitances can be left in μF"],
      pasi: [`${sb("C", "12")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr("6 × 3", "6 + 3")}&nbsp;μF = 2&nbsp;μF`, `${sb("C", "e")} = ${sb("C", "12")} + ${sb("C", "3")} = 2&nbsp;μF + 4&nbsp;μF = 6&nbsp;μF`], r: `${sb("C", "e")} = 6&nbsp;μF` },
    { t: "ret", titlu: "Remember", h: `<p>${q("C")} = ${fr(q("q"), q("U"))}, in farads. Parallel-plate capacitor: ${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}; the dielectric increases the capacitance ${q("epsr")} times.</p><p>Science profile: in parallel ${q("Cp")} = ${q("C1")} + ${q("C2")} (same voltage); in series ${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))} (same charge).</p>` },
    { t: "marimi", lista: ["C", "q", "U", "eps0", "epsr", "S", "d", "C0", "Cp", "Cs"] },
    { t: "concepte", lista: ["capacitor", "plates", "capacitance", "farad", "parallel-plate capacitor", "breakdown voltage", "parallel combination", "series combination"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The voltage between the plates of a capacitor has doubled. What has happened to its capacitance?", opt: ["It has increased 2 times", "It has decreased 2 times", "It has not changed", "It has increased 4 times"], c: 2, ex: "The capacitance depends on how the capacitor is built; the charge doubles and the ratio q/U stays the same." },
    { id: "q2", tip: "comp", text: "The SI unit of capacitance is the ___ .", c: ["farad", "F", "farads"], ex: "1 F = 1 C/V." },
    { id: "q3", tip: "unic", text: "How does the capacitance of a parallel-plate capacitor change when the plate area increases 3 times?", opt: ["It increases 3 times", "It decreases 3 times", "It increases 9 times", "It does not change"], c: 0, ex: "C = ε₀εrS/d is directly proportional to S." },
    { id: "q4", tip: "mult", text: "What increases the capacitance of a parallel-plate capacitor?", opt: ["Increasing the plate area", "Reducing the distance between the plates", "Inserting a dielectric", "Increasing the voltage"], c: [0, 1, 2], ex: "The voltage does not change the capacitance." },
    { id: "q5", tip: "af", text: "The charges on the plates of a capacitor are equal in magnitude and opposite in sign.", c: true, ex: "True. The charge of a capacitor is the magnitude of the charge on one plate." },
    { id: "q6", tip: "unic", text: "How many microfarads is a 4700&nbsp;nF capacitor?", opt: ["0.47&nbsp;μF", "4.7&nbsp;μF", "47&nbsp;μF", "4700&nbsp;μF"], c: 1, ex: "1 μF = 1000 nF." },
    { id: "q7", tip: "af", text: "A capacitor can be charged to any voltage.", c: false, ex: "False. Above the breakdown voltage the dielectric becomes a conductor and the capacitor is ruined." },
    { id: "q8", tip: "unic", real: true, text: "Two 4&nbsp;μF capacitors are connected in series. What is the capacitance of the combination?", opt: ["8&nbsp;μF", "4&nbsp;μF", "2&nbsp;μF", "16&nbsp;μF"], c: 2, ex: "Cs = C₁C₂/(C₁ + C₂) = 16/8 = 2 μF." },
    { id: "q9", tip: "unic", real: true, text: "Which quantity is the same for all capacitors connected in parallel?", opt: ["Charge", "Voltage", "Capacitance", "Energy"], c: 1, ex: "In parallel the plates are joined, so the voltage is the same." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A 2&nbsp;μF capacitor is charged to 50&nbsp;V. What charge does it hold?",
      cer: [{ l: q("q"), u: U(-4, "C"), v: 1 }], indiciu: "q = CU.",
      rez: { seDa: [`${q("C")} = 2&nbsp;μF`, `${q("U")} = 50&nbsp;V`], si: [`${q("C")} = ${s("2", -6, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 2${p10(-6)} × 50&nbsp;C = ${s("1", -4, "C")}`], r: `${q("q")} = ${s("1", -4, "C")} = 0.1&nbsp;mC` } },
    { id: "p2", nivel: 1, text: "Find the capacitance of a parallel-plate air capacitor with plates of 100&nbsp;cm², 1&nbsp;mm apart.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 8.85 }], indiciu: "Convert the area to m² and the distance to m.",
      rez: { seDa: [`${q("S")} = 100&nbsp;cm²`, `${q("d")} = 1&nbsp;mm`, `${q("epsr")} = 1`], si: [`${q("S")} = 0.01&nbsp;m²; ${q("d")} = ${s("1", -3, "m")}`], pasi: [`${q("C")} = ${fr(`${q("eps0")}${q("S")}`, q("d"))} = ${fr(`8.85${p10(-12)} × 0.01`, `10<sup>−3</sup>`)}&nbsp;F = ${s("8.85", -11, "F")}`], r: `${q("C")} = ${s("8.85", -11, "F")} = 88.5&nbsp;pF` } },
    { id: "p3", nivel: 2, text: "The plates of a parallel-plate capacitor have an area of 50&nbsp;cm² and are separated by a layer of glass (εr = 7) 0.2&nbsp;mm thick. The capacitor is connected to a 12&nbsp;V source. Find its capacitance and charge.",
      cer: [{ l: q("C"), u: U(-9, "F"), v: 1.549 }, { l: q("q"), u: U(-8, "C"), v: 1.859 }], indiciu: "Calculate C with the parallel-plate formula, then q = CU.",
      rez: { seDa: [`${q("S")} = 50&nbsp;cm²`, `${q("d")} = 0.2&nbsp;mm`, `${q("epsr")} = 7`, `${q("U")} = 12&nbsp;V`], si: [`${q("S")} = ${s("5", -3, "m²")}; ${q("d")} = ${s("2", -4, "m")}`], pasi: [`${q("C")} = ${fr(`8.85${p10(-12)} × 7 × 5${p10(-3)}`, `2${p10(-4)}`)}&nbsp;F ≈ ${s("1.55", -9, "F")}`, `${q("q")} = ${q("C")}${q("U")} = 1.549${p10(-9)} × 12&nbsp;C ≈ ${s("1.86", -8, "C")}`], r: `${q("C")} ≈ 1.55&nbsp;nF; ${q("q")} ≈ 18.6&nbsp;nC` } },
    { id: "p4", nivel: 2, text: "A parallel-plate air capacitor of 40&nbsp;pF is charged to 100&nbsp;V and disconnected from the source. Then the distance between the plates is doubled. Find the charge of the capacitor and the new voltage.",
      cer: [{ l: q("q"), u: U(-9, "C"), v: 4 }, { l: `${q("U")}′`, u: "V", v: 200 }], indiciu: "A disconnected capacitor keeps its charge; the capacitance halves.",
      rez: { seDa: [`${q("C")} = 40&nbsp;pF`, `${q("U")} = 100&nbsp;V`, `${q("d")}′ = 2${q("d")}`], si: [`${q("C")} = ${s("4", -11, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 4${p10(-11)} × 100&nbsp;C = ${s("4", -9, "C")}`, `${q("C")}′ = ${fr(q("C"), "2")} = 20&nbsp;pF; ${q("U")}′ = ${fr(q("q"), `${q("C")}′`)} = ${fr(`4${p10(-9)}`, `2${p10(-11)}`)}&nbsp;V = 200&nbsp;V`], r: `${q("q")} = 4&nbsp;nC; ${q("U")}′ = 200&nbsp;V` } },
    { id: "p5", nivel: 2, real: true, text: "Capacitors of 2&nbsp;μF and 3&nbsp;μF are connected in series to a 10&nbsp;V source. Find the capacitance of the combination and the voltage across the first capacitor.",
      cer: [{ l: q("Cs"), u: U(-6, "F"), v: 1.2 }, { l: sb("U", "1"), u: "V", v: 6 }], indiciu: "In series the charge is the same: q = CsU, then U₁ = q/C₁.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 3&nbsp;μF`, `${q("U")} = 10&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("3", -6, "F")}`], pasi: [`${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr("2 × 3", "5")}&nbsp;μF = 1.2&nbsp;μF`, `${q("q")} = ${q("Cs")}${q("U")} = 1.2&nbsp;μF × 10&nbsp;V = 12&nbsp;μC`, `${sb("U", "1")} = ${fr(q("q"), q("C1"))} = ${fr("12&nbsp;μC", "2&nbsp;μF")} = 6&nbsp;V (and ${sb("U", "2")} = 4&nbsp;V)`], r: `${q("Cs")} = 1.2&nbsp;μF; ${sb("U", "1")} = 6&nbsp;V` } },
    { id: "p6", nivel: 3, real: true, text: "Capacitors of 2&nbsp;μF and 4&nbsp;μF are connected in parallel, and this group is in series with a 3&nbsp;μF capacitor. Everything is connected to a 12&nbsp;V source. Find the equivalent capacitance and the voltage across the 3&nbsp;μF capacitor.",
      cer: [{ l: sb("C", "e"), u: U(-6, "F"), v: 2 }, { l: sb("U", "3"), u: "V", v: 8 }], indiciu: "First the parallel combination, then the series one. The charge on the 3 μF capacitor is the total charge.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 4&nbsp;μF; ${sb("C", "3")} = 3&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: ["the capacitances can be left in μF"], pasi: [`${q("Cp")} = 2 + 4 = 6&nbsp;μF`, `${sb("C", "e")} = ${fr(`${q("Cp")}${sb("C", "3")}`, `${q("Cp")} + ${sb("C", "3")}`)} = ${fr("6 × 3", "9")}&nbsp;μF = 2&nbsp;μF`, `${q("q")} = ${sb("C", "e")}${q("U")} = 24&nbsp;μC; ${sb("U", "3")} = ${fr(q("q"), sb("C", "3"))} = ${fr("24", "3")}&nbsp;V = 8&nbsp;V`], r: `${sb("C", "e")} = 2&nbsp;μF; ${sb("U", "3")} = 8&nbsp;V` } },
    { id: "p7", nivel: 3, text: "A parallel-plate air capacitor has a capacitance of 50&nbsp;pF. The distance between the plates is halved, and the space between them is filled with glass (εr = 7). The capacitor is then charged to 20&nbsp;V. Find the new capacitance and the charge.",
      cer: [{ l: `${q("C")}′`, u: U(-10, "F"), v: 7 }, { l: q("q"), u: U(-8, "C"), v: 1.4 }], indiciu: "The capacitance increases 2 times because of the distance and 7 times because of the glass.",
      rez: { seDa: [`${q("C0")} = 50&nbsp;pF`, `${q("d")}′ = ${q("d")}/2`, `${q("epsr")} = 7`, `${q("U")} = 20&nbsp;V`], si: [`${q("C0")} = ${s("5", -11, "F")}`], pasi: [`${q("C")}′ = 2 · ${q("epsr")} · ${q("C0")} = 2 × 7 × 50&nbsp;pF = 700&nbsp;pF`, `${q("q")} = ${q("C")}′${q("U")} = 7${p10(-10)} × 20&nbsp;C = ${s("1.4", -8, "C")}`], r: `${q("C")}′ = 700&nbsp;pF; ${q("q")} = 14&nbsp;nC` } }
  ]
};

/* ===================== 4.7 ===================== */
T["4-7"] = {
  intro: "A camera flash shines for an instant far more brightly than its battery could manage directly. The energy is first stored in a capacitor. You will learn how to calculate the energy of a charged capacitor and where this energy is located.",
  invata: [
    { t: "fig", id: "foto-blit", foto: "img/t47-blit.webp", alt: "A camera with an external flash shining brightly on a dark background", cap: "A camera flash (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 57.0, y: 19.2, t: "The light", d: "It lasts a few milliseconds at most, so the power is very large.", k: ["f"] },
        { x: 46.1, y: 38.4, t: "The body of the flash", d: "It holds the batteries, the circuit that raises the voltage to about 300&nbsp;V, and the capacitor.", k: ["corp"] },
        { x: 41.7, y: 79.4, t: "The camera", d: "It gives the signal for the discharge exactly when the picture is taken.", k: ["ap"] }
      ] },
    { t: "p", h: `To charge a capacitor, the source must move charges from one plate to the other against the forces of a field that keeps growing. The work done turns into the <b>energy of the electric field</b> between the plates. When the capacitor discharges, this energy turns into heat, light or mechanical work.` },
    { t: "p", h: `During charging the voltage rises in proportion to the charge, from 0 to ${q("U")}. So the work equals the area of the triangle under the graph U(q), that is, the charge times the average voltage ${q("U")}/2.` },
    { t: "fig", id: "foto-deschis", foto: "img/t47-deschis.webp", alt: "The open case of a flash: a large black capacitor, a circuit board and a glass tube", cap: "A flash taken apart (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43.9, y: 63.5, t: "The capacitor", d: "It stores the energy in a few seconds.", k: ["cond"] },
        { x: 57.3, y: 50.3, t: "The circuit board", d: "It raises the low voltage of the batteries to hundreds of volts.", k: ["pl"] },
        { x: 68.8, y: 34.7, t: "The xenon tube", d: "The capacitor discharges through it and the gas gives off light.", k: ["tub"] },
        { x: 31.2, y: 45.2, t: "Danger", d: "Never take a flash apart! The capacitor may stay charged to hundreds of volts even after the batteries are removed.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-energie", foto: "img/t41-fond.webp", alt: "The graph of voltage against charge is a straight line; the area of the triangle under it is the energy of the capacitor", cap: "The energy of the capacitor is the area under the graph of voltage against charge. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 62.2, t: "The line U(q)", d: "The voltage rises in proportion to the charge: U = q/C.", k: ["dr"] },
        { x: 46.1, y: 58.2, t: "The area of the triangle", d: "It is numerically equal to the energy of the capacitor: W = qU/2.", k: ["arie"] },
        { x: 94.9, y: 21.8, t: "Three forms of the formula", d: "Using q = CU, the energy can be written in terms of any two of the quantities q, U and C.", k: ["f"] }
      ] },
    { t: "fbox", titlu: "of the energy of a capacitor", f: `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}`, q: ["W", "q", "U", "C"], forme: { U: `${q("U")} = ${rad(fr(`2${q("W")}`, q("C")))}`, C: `${q("C")} = ${fr(`2${q("W")}`, `${q("U")}<sup>2</sup>`)}` } },
    { t: "fig", id: "foto-tub", foto: "img/t47-tub.webp", alt: "A glass tube with metal electrodes at its ends and a very bright blue-white discharge", cap: "A xenon tube during the discharge (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 50.8, t: "The ionised gas", d: "The current passes through the xenon. The energy of the electric field turns into light and heat.", k: ["arc"] },
        { x: 79.2, y: 40.5, t: "The electrode", d: "It is connected to one plate of the capacitor.", k: ["el"] },
        { x: 54.3, y: 39.7, t: "The trigger wire", d: "A short high-voltage pulse ionises the gas and starts the discharge.", k: ["fir"] }
      ] },
    { t: "sim", nume: "energieC" },
    { t: "stop", q: "The voltage across a capacitor has doubled. How has its energy changed?",
      opt: ["It has increased 2 times", "It has increased 4 times", "It has decreased 2 times", "It has not changed"], c: 1,
      ex: "W = CU²/2: the energy is proportional to the square of the voltage.", indiciu: "The capacitance does not depend on the voltage." },
    { t: "p", h: `<b>Where is the energy?</b> For a parallel-plate capacitor ${q("C")} = ε₀εr${q("S")}/${q("d")} and ${q("U")} = ${q("E")}${q("d")}, so ${q("W")} = ε₀εr${q("E")}<sup>2</sup>${q("S")}${q("d")}/2. The product ${q("S")}${q("d")} is the volume of the space between the plates: the energy is spread through the whole volume occupied by the field. The energy in one cubic metre is called the <b>energy density</b> of the field.` },
    { t: "fbox", titlu: "of the energy density of the field", f: `${q("w")} = ${fr(q("W"), q("Vol"))} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}`, q: ["w", "W", "Vol", "eps0", "epsr", "E"] },
    { t: "p", h: `<b>How much energy can a capacitor store?</b> <table class="tab"><tr><th>Device</th><th>C</th><th>U</th><th>Energy</th></tr><tr><td>A small ceramic capacitor</td><td>1&nbsp;nF</td><td>10&nbsp;V</td><td>5·10<sup>−8</sup>&nbsp;J</td></tr><tr><td>A camera flash</td><td>100&nbsp;μF</td><td>300&nbsp;V</td><td>4.5&nbsp;J</td></tr><tr><td>A defibrillator</td><td>100&nbsp;μF</td><td>2000&nbsp;V</td><td>200&nbsp;J</td></tr><tr><td>A supercapacitor</td><td>3000&nbsp;F</td><td>2.7&nbsp;V</td><td>about 11&nbsp;kJ</td></tr></table>` },
    {"t": "fig", "id": "foto-super47", "foto": "img/t47-super.webp", "alt": "Three supercapacitors of different sizes on a workbench, next to a circuit board", "cap": "Supercapacitors of different sizes; the capacitances are approximate (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 27.5, "y": 67.7, "t": "The small supercapacitor", "d": "It has about 1&nbsp;F. It keeps the clock and memory of a device running when it is unplugged.", "k": ["mic"]}, {"x": 42.2, "y": 58.2, "t": "The medium supercapacitor", "d": "It has about 100&nbsp;F. It gives a large current for a short time, for example to start a small motor.", "k": ["med"]}, {"x": 61.0, "y": 43.7, "t": "The large supercapacitor", "d": "It has about 3000&nbsp;F at 2.7&nbsp;V. In buses and trams it stores the energy from braking and gives it back when starting.", "k": ["mare"]}, {"x": 61.2, "y": 17.5, "t": "The screw terminals", "d": "They are thick because currents of hundreds of amperes pass through them during discharge. Never bridge them with a metal object.", "k": ["bor"]}]},
    { t: "p", h: `For comparison, an ordinary 1.5&nbsp;V AA battery gives about 10&nbsp;kJ, although it is much smaller than the supercapacitor. The advantage of the capacitor is different: it gives up its energy very quickly. That is why we use it when a large power is needed for a short time, for example when an electric bus starts moving.` },
    { t: "exemplu", titlu: "Solved problem: the flash", enunt: "A flash capacitor of 100&nbsp;μF is charged to 300&nbsp;V. How much energy turns into light and heat when it discharges? What is the average power of the flash if the discharge lasts 1&nbsp;ms?",
      seDa: [`${q("C")} = 100&nbsp;μF`, `${q("U")} = 300&nbsp;V`, `${q("t")} = 1&nbsp;ms`], si: [`${q("C")} = ${s("1", -4, "F")}; ${q("t")} = ${s("1", -3, "s")}`],
      pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`10<sup>−4</sup> × 300<sup>2</sup>`, "2")}&nbsp;J = 4.5&nbsp;J`, `Average power: ${fr(q("W"), q("t"))} = ${fr("4.5&nbsp;J", `10<sup>−3</sup>&nbsp;s`)} = 4500&nbsp;W`], r: `${q("W")} = 4.5&nbsp;J; average power 4.5&nbsp;kW` },
    { t: "exemplu", titlu: "Solved problem: the defibrillator", enunt: "A defibrillator must deliver 200&nbsp;J of energy. Its capacitor has a capacitance of 100&nbsp;μF. To what voltage is it charged and what charge does it store?",
      seDa: [`${q("W")} = 200&nbsp;J`, `${q("C")} = 100&nbsp;μF`], si: [`${q("C")} = ${s("1", -4, "F")}`],
      pasi: [`From the energy formula: ${q("U")}<sup>2</sup> = ${fr(`2${q("W")}`, `${q("C")}`)} = ${fr(`2 × 200`, `10<sup>−4</sup>`)}&nbsp;V<sup>2</sup> = 4${p10(6)}&nbsp;V<sup>2</sup>, so ${q("U")} = 2${p10(3)}&nbsp;V = 2000&nbsp;V`,
        `${q("q")} = ${q("C")}${q("U")} = 10<sup>−4</sup> × 2000&nbsp;C = 0.2&nbsp;C`], r: `${q("U")} = 2000&nbsp;V; ${q("q")} = 0.2&nbsp;C` },
    { t: "exemplu", titlu: "Solved problem: the supercapacitor", enunt: "A supercapacitor has a capacitance of 3000&nbsp;F and a voltage of 2.7&nbsp;V. How much energy does it store? To what height could this energy lift a 60&nbsp;kg student if there were no losses?",
      seDa: [`${q("C")} = 3000&nbsp;F`, `${q("U")} = 2.7&nbsp;V`, `<i>m</i> = 60&nbsp;kg`], si: [`<i>g</i> = 9.8&nbsp;m/s²`],
      pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`3000 × 2.7<sup>2</sup>`, `2`)}&nbsp;J = 10&nbsp;935&nbsp;J`,
        `The energy turns into potential energy: ${q("W")} = <i>mgh</i>; <i>h</i> = ${fr(`${q("W")}`, `<i>mg</i>`)} = ${fr(`10&nbsp;935`, `60 × 9.8`)}&nbsp;m ≈ 18.6&nbsp;m`], r: `${q("W")} ≈ 10.9&nbsp;kJ; <i>h</i> ≈ 18.6&nbsp;m` },
    { t: "exemplu", real: true, titlu: "Solved problem: the energy of combined capacitors", enunt: "Capacitors of 2&nbsp;μF and 6&nbsp;μF are connected to a 12&nbsp;V source, first in parallel, then in series. In which case is the stored energy larger, and how many times?",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`In parallel: ${q("Cp")} = 8&nbsp;μF; ${sb("W", "p")} = ${fr(`${q("Cp")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`8${p10(-6)} × 12<sup>2</sup>`, `2`)}&nbsp;J = ${s("5.76", -4, "J")}`,
        `In series: ${q("Cs")} = 1.5&nbsp;μF; ${sb("W", "s")} = ${fr(`${q("Cs")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`1.5${p10(-6)} × 12<sup>2</sup>`, `2`)}&nbsp;J = ${s("1.08", -4, "J")}`,
        `The ratio: ${fr(`${sb("W", "p")}`, `${sb("W", "s")}`)} = ${fr(`5.76`, `1.08`)} ≈ 5.3`], r: `in parallel, about 5.3 times` },
    { t: "fig", id: "foto-baterii47", foto: "img/t47-baterii.webp", alt: "Metal racks with many grey capacitors and porcelain insulators in a substation", cap: "Capacitor banks in an electrical substation (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 48.4, y: 25.1, t: "The capacitors", d: "Each can is a capacitor. Those connected in parallel increase the capacitance, and those connected in series share the high voltage.", k: ["cut"] },
        { x: 41.8, y: 7.9, t: "The insulators", d: "They keep the high-voltage wires away from the metal cans.", k: ["iz"] },
        { x: 37.6, y: 66.1, t: "The rack", d: "It holds the cans and keeps them away from the ground.", k: ["st"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "The defibrillator used when the heart stops stores 150–360&nbsp;J of energy in a capacitor at a voltage of several thousand volts and discharges it through the patient's chest in a few milliseconds. In power grids, banks of large capacitors smooth out sudden changes in voltage." },
    { t: "ret", titlu: "Remember", h: `<p>The energy of a charged capacitor: ${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}.</p><p>The energy is spread through the volume occupied by the field, with density ${q("w")} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}.</p>` },
    { t: "marimi", lista: ["W", "q", "U", "C", "w", "Vol", "E", "eps0", "epsr"] },
    { t: "concepte", lista: ["energy of the electric field", "energy of a capacitor", "energy density"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The capacitance of a capacitor has doubled while the voltage stayed the same. How has the energy changed?", opt: ["It has increased 2 times", "It has increased 4 times", "It has decreased 2 times", "It has not changed"], c: 0, ex: "W = CU²/2 is directly proportional to C at constant U." },
    { id: "q2", tip: "unic", text: "Why does the factor 1/2 appear in the formula W = qU/2?", opt: ["Only one plate is charged", "During charging the voltage rises gradually from 0 to U", "Half the energy is always lost", "The field exists in only half of the capacitor"], c: 1, ex: "The work of charging is calculated with the average voltage U/2." },
    { id: "q3", tip: "af", text: "The energy of a charged capacitor is spread through the volume between the plates, where the field exists.", c: true, ex: "True. The energy belongs to the electric field." },
    { id: "q4", tip: "comp", text: "The SI unit of field energy density is J/m___ .", c: ["3", "³"], ex: "Joule per cubic metre." },
    { id: "q5", tip: "mult", text: "Which formulas correctly give the energy of a capacitor?", opt: ["W = qU/2", "W = CU²/2", "W = q²/(2C)", "W = CU/2"], c: [0, 1, 2], ex: "CU/2 is half the charge, not an energy." },
    { id: "q6", tip: "unic", text: "A capacitor disconnected from the source, with constant charge, has its capacitance halved. How does its energy change?", opt: ["It decreases 2 times", "It increases 2 times", "It increases 4 times", "It does not change"], c: 1, ex: "At constant charge W = q²/(2C): smaller C, larger energy. The difference comes from the work of the external force that pulled the plates apart." },
    { id: "q7", tip: "unic", text: "What happens to the energy of a capacitor when it discharges through a bulb?", opt: ["It disappears", "It turns into light and heat", "It stays in the capacitor", "It goes back to the source"], c: 1, ex: "Energy does not disappear: it turns into other forms." },
    { id: "q8", tip: "af", text: "The field strength between the plates has increased 3 times. The energy density has increased 9 times.", c: true, ex: "True: w = ε₀εrE²/2." },
    { id: "q9", tip: "pot", text: "Match each quantity with its unit.", st: ["Energy W", "Energy density w", "Capacitance C", "Voltage U"], dr: ["F", "V", "J", "J/m³"], c: [2, 3, 0, 1], ex: "[W] = J; [w] = J/m³; [C] = F; [U] = V." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A 10&nbsp;μF capacitor is charged to 200&nbsp;V. What is its energy?",
      cer: [{ l: q("W"), u: "J", v: 0.2 }], indiciu: "W = CU²/2.",
      rez: { seDa: [`${q("C")} = 10&nbsp;μF`, `${q("U")} = 200&nbsp;V`], si: [`${q("C")} = ${s("1", -5, "F")}`], pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`10<sup>−5</sup> × 200<sup>2</sup>`, "2")}&nbsp;J = 0.2&nbsp;J`], r: `${q("W")} = 0.2&nbsp;J` } },
    { id: "p2", nivel: 1, text: "A capacitor holds a charge of 4&nbsp;mC at a voltage of 500&nbsp;V. Find its energy.",
      cer: [{ l: q("W"), u: "J", v: 1 }], indiciu: "W = qU/2.",
      rez: { seDa: [`${q("q")} = 4&nbsp;mC`, `${q("U")} = 500&nbsp;V`], si: [`${q("q")} = ${s("4", -3, "C")}`], pasi: [`${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`4${p10(-3)} × 500`, "2")}&nbsp;J = 1&nbsp;J`], r: `${q("W")} = 1&nbsp;J` } },
    { id: "p3", nivel: 2, text: "A defibrillator capacitor has a capacitance of 50&nbsp;μF. To what voltage must it be charged to store 225&nbsp;J of energy?",
      cer: [{ l: q("U"), u: "V", v: 3000 }], indiciu: "From W = CU²/2 express U.",
      rez: { seDa: [`${q("C")} = 50&nbsp;μF`, `${q("W")} = 225&nbsp;J`], si: [`${q("C")} = ${s("5", -5, "F")}`], pasi: [`${q("U")} = ${rad(fr(`2${q("W")}`, q("C")))} = ${rad(fr("2 × 225", `5${p10(-5)}`))}&nbsp;V = ${rad(`9${p10(6)}`)}&nbsp;V = 3000&nbsp;V`], r: `${q("U")} = 3&nbsp;kV` } },
    { id: "p4", nivel: 2, text: "A charged parallel-plate capacitor has 2&nbsp;mJ of energy and is disconnected from the source. The distance between the plates is doubled. Find the new energy of the capacitor and the work of the external force that pulled the plates apart.",
      cer: [{ l: `${q("W")}′`, u: U(-3, "J"), v: 4 }, { l: q("L"), u: U(-3, "J"), v: 2 }], indiciu: "The charge stays the same, the capacitance halves, and W = q²/(2C).",
      rez: { seDa: [`${q("W")} = 2&nbsp;mJ`, `${q("d")}′ = 2${q("d")}`, `${q("q")} = const`], si: [`${q("W")} = ${s("2", -3, "J")}`], pasi: [`${q("C")}′ = ${fr(q("C"), "2")}, so ${q("W")}′ = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}′`)} = 2${q("W")} = 4&nbsp;mJ`, `The increase in energy comes from the work of the external force: ${q("L")} = ${q("W")}′ − ${q("W")} = 2&nbsp;mJ`], r: `${q("W")}′ = 4&nbsp;mJ; ${q("L")} = 2&nbsp;mJ` } },
    { id: "p5", nivel: 2, text: `Find the energy density of the electric field in air when its strength is ${s("3", 6, "V/m")} (the value at which air breaks down).`,
      cer: [{ l: q("w"), u: "J/m³", v: 39.8 }], indiciu: "w = ε₀E²/2.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("epsr")} = 1`], si: ["the data are in SI units"], pasi: [`${q("w")} = ${fr(`${q("eps0")}${q("E")}<sup>2</sup>`, "2")} = ${fr(`8.85${p10(-12)} × 9${p10(12)}`, "2")}&nbsp;J/m³ ≈ 39.8&nbsp;J/m³`], r: `${q("w")} ≈ 39.8&nbsp;J/m³` } },
    { id: "p6", nivel: 3, text: "A parallel-plate air capacitor has plates of 200&nbsp;cm², 2&nbsp;mm apart, and is charged to 400&nbsp;V. Find its energy and the energy density of the field between the plates.",
      cer: [{ l: q("W"), u: U(-6, "J"), v: 7.08 }, { l: q("w"), u: "J/m³", v: 0.177 }], indiciu: "Calculate C, then W = CU²/2. For the density find E = U/d.",
      rez: { seDa: [`${q("S")} = 200&nbsp;cm²`, `${q("d")} = 2&nbsp;mm`, `${q("U")} = 400&nbsp;V`], si: [`${q("S")} = 0.02&nbsp;m²; ${q("d")} = ${s("2", -3, "m")}`], pasi: [`${q("C")} = ${fr(`8.85${p10(-12)} × 0.02`, `2${p10(-3)}`)}&nbsp;F = ${s("8.85", -11, "F")}`, `${q("W")} = ${fr(`8.85${p10(-11)} × 400<sup>2</sup>`, "2")}&nbsp;J ≈ ${s("7.08", -6, "J")}`, `${q("E")} = ${fr(q("U"), q("d"))} = ${s("2", 5, "V/m")}; ${q("w")} = ${fr(`8.85${p10(-12)} × (2${p10(5)})<sup>2</sup>`, "2")}&nbsp;J/m³ = 0.177&nbsp;J/m³`, `Check: ${q("w")} · ${q("S")}${q("d")} = 0.177 × 4${p10(-5)}&nbsp;J ≈ ${s("7.08", -6, "J")}`], r: `${q("W")} ≈ 7.08&nbsp;μJ; ${q("w")} ≈ 0.177&nbsp;J/m³` } },
    { id: "p7", nivel: 3, real: true, text: "A 2&nbsp;μF capacitor charged to 100&nbsp;V is connected in parallel with an uncharged 3&nbsp;μF capacitor. Find the common voltage and the amount of energy turned into heat in the connecting wires.",
      cer: [{ l: `${q("U")}′`, u: "V", v: 40 }, { l: "Q", u: U(-3, "J"), v: 6 }], indiciu: "The total charge is conserved and spread over the capacitance C₁ + C₂.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("U")} = 100&nbsp;V`, `${q("C2")} = 3&nbsp;μF`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("3", -6, "F")}`], pasi: [`${q("q")} = ${q("C1")}${q("U")} = 200&nbsp;μC; ${q("U")}′ = ${fr(q("q"), `${q("C1")} + ${q("C2")}`)} = ${fr("200&nbsp;μC", "5&nbsp;μF")} = 40&nbsp;V`, `${sb("W", "1")} = ${fr(`2${p10(-6)} × 100<sup>2</sup>`, "2")}&nbsp;J = 0.01&nbsp;J; ${sb("W", "2")} = ${fr(`5${p10(-6)} × 40<sup>2</sup>`, "2")}&nbsp;J = 0.004&nbsp;J`, `Q = ${sb("W", "1")} − ${sb("W", "2")} = 0.006&nbsp;J`], r: `${q("U")}′ = 40&nbsp;V; Q = 6&nbsp;mJ` } }
  ]
};

/* ===================== 4.8 (e) ===================== */
T["4-8"] = {
  intro: "Field lines show the direction of the forces. There is also a second \"map\" of the field, which shows where the potential is the same. You will learn what equipotential surfaces are and how they lie relative to the field lines.",
  invata: [
    { t: "fig", id: "foto-terase", foto: "img/t48-terase.webp", alt: "Green hills with curved terraces seen from above", cap: "Terraces on a hill: the height is the same all along each terrace (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 52.6, t: "A terrace", d: "You walk along it without going up or down: the work of gravity is zero. In the same way, on an equipotential surface the work of the electric field is zero.", k: ["niv"] },
        { x: 65.5, y: 51.6, t: "The path", d: "It goes from one terrace to another. Here the height changes and gravity does work.", k: ["pot"] },
        { x: 75.1, y: 39.7, t: "The narrow terraces", d: "Where the hill is steeper, the terraces are narrower. In the same way, equipotential lines are closer together where the field is stronger.", k: ["des"] }
      ] },
    { t: "def", titlu: "Equipotential surface", h: `<p>An <b>equipotential surface</b> is the set of points of a field that are at the same potential.</p>` },
    { t: "fig", id: "foto-harta", foto: "img/t48-harta.webp", alt: "An old topographic map with many contour lines and a compass on a wooden table", cap: "A topographic map is like a map of the potential (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 31.1, t: "A contour line", d: "It joins places at the same height. An equipotential line joins points at the same potential.", k: ["c"] },
        { x: 51.3, y: 58.9, t: "Lines close together", d: "The slope is steep. In an electric field, lines close together show a large field strength.", k: ["d"] },
        { x: 73.3, y: 25.1, t: "Lines far apart", d: "The ground is gentler. In an electric field, lines far apart show a weak field.", k: ["r"] }
      ] },
    { t: "p", h: `On an equipotential surface the voltage between any two points is zero, so <b>the work of the field when a charge moves along this surface is zero</b>. The force ${q("q0")}${q("E")} does no work only if it is perpendicular to the displacement. It follows that <b>field lines are perpendicular to equipotential surfaces</b> and point towards surfaces of lower potential.` },
    { t: "fig", id: "foto-echipot", foto: "img/t41-fond.webp", alt: "Equipotential spheres around a positive charge and equipotential planes in a uniform field, perpendicular to the field lines", cap: "Equipotential surfaces (dotted) and field lines. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 4.5, y: 8.2, t: "Point charge", d: "The equipotential surfaces are concentric spheres centred on the charge (circles in the drawing), and the field lines are their radii.", k: ["q", "sp", "lp"] },
        { x: 55.7, y: 8.2, t: "Uniform field", d: "The equipotential surfaces are parallel planes perpendicular to the field lines. At equal spacings the potential drops by the same amount: U = Ed.", k: ["lo", "po"] }
      ] },
    { t: "sim", nume: "echipot" },
    { t: "fig", id: "foto-tava", foto: "img/t48-tava.webp", alt: "A glass tray of water, two straight electrodes, a power supply and a multimeter", cap: "Looking for equipotential lines in a tray of water (illustrative image, the values are an example). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 26.2, y: 44, t: "The electrode", d: "It is made of metal, so all its points are at the same potential: here 10&nbsp;V, and 0 at the other electrode.", k: ["el"] },
        { x: 52.1, y: 55.6, t: "The multimeter probe", d: "We move it through the water. The points where the device shows the same voltage are marked on the graph paper.", k: ["so"] },
        { x: 67.0, y: 51.6, t: "The equipotential lines", d: "Between straight electrodes they are almost straight and parallel to the electrodes.", k: ["lin"] }
      ] },
    { t: "p", h: `If we draw equipotential surfaces with the same potential step (for example, every 10&nbsp;V), they lie closer together where the field is stronger. The surface of any conductor in electrostatic equilibrium is an equipotential surface.` },
    { t: "fig", id: "foto-ecg", foto: "img/t48-ecg.webp", alt: "A patient lying down with electrodes on the arm and leg, next to an ECG machine", cap: "An electrocardiogram: potential differences are measured on the skin (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.1, y: 57.7, t: "The electrode on the arm", d: "It is at the potential of the skin at that place.", k: ["el"] },
        { x: 61.5, y: 36.5, t: "The electrode on the leg", d: "Between it and the one on the arm there is a voltage of about 1&nbsp;mV, which changes with every heartbeat.", k: ["el"] },
        { x: 84.1, y: 44.3, t: "The ECG machine", d: "It amplifies the voltage and draws it against time. The doctor sees whether the heart beats normally.", k: ["ap"] }
      ] },
    { t: "fig", id: "foto-liniar", foto: "img/t48-linie.webp", alt: "A lineman in a silver suit in a bucket next to the wires of a high-voltage line", cap: "Working on a live line (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 46.3, t: "The conductive suit", d: "It is made with metal fibres and connected to the wire. The suit and the wire are at the same potential, so no current passes through the body.", k: ["cos"] },
        { x: 24.6, y: 45.0, t: "The wires of the line", d: "They are at a voltage of hundreds of thousands of volts relative to the ground.", k: ["f"] },
        { x: 85.2, y: 17.2, t: "The insulator", d: "The whole voltage between the wire and the tower is across its ends.", k: ["iz"] },
        { x: 80.4, y: 57.1, t: "The arm of the bucket", d: "It has an insulating section: the lineman is not connected to the ground. Only trained specialists work like this.", k: ["br"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: surfaces every 50 V", enunt: "In a uniform field of strength 200&nbsp;V/m equipotential surfaces are drawn every 50&nbsp;V. How far apart are they?",
      seDa: [`${q("E")} = 200&nbsp;V/m`, `${q("U")} = 50&nbsp;V`], si: ["the data are in SI units"], pasi: [`${q("d")} = ${fr(q("U"), q("E"))} = ${fr("50&nbsp;V", "200&nbsp;V/m")} = 0.25&nbsp;m`], r: `${q("d")} = 25&nbsp;cm` },
    { t: "p", uz: 1, h: `<b>From everyday life: where we meet equal potential</b> <table class="tab"><tr><th>Situation</th><th>What has the same potential</th><th>Why it matters</th></tr><tr><td>A bird on a power line</td><td>the wire and both feet</td><td>no current passes through its body</td></tr><tr><td>A car struck by lightning</td><td>the whole metal body</td><td>the passengers do not touch points at different potentials</td></tr><tr><td>An earthed washing machine</td><td>the casing and the Earth</td><td>if a wire touches the casing, the circuit breaker cuts the current</td></tr><tr><td>The patient's skin during an ECG</td><td>the points are not at the same potential</td><td>differences of about 1&nbsp;mV show how the heart beats</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the tray of water", enunt: `In a tray of water two straight electrodes, 24&nbsp;cm apart, are connected to a 12&nbsp;V source. Students use a voltmeter to find equipotential lines every 2&nbsp;V. What is the field strength and how far apart are the lines? Treat the field as uniform.`,
      seDa: [`<i>d</i><sub>0</sub> = 24&nbsp;cm`, `<i>U</i><sub>0</sub> = 12&nbsp;V`, `${q("U")} = 2&nbsp;V`], si: [`<i>d</i><sub>0</sub> = 0.24&nbsp;m`],
      pasi: [`${q("E")} = ${fr(`<i>U</i><sub>0</sub>`, `<i>d</i><sub>0</sub>`)} = ${fr(`12&nbsp;V`, `0.24&nbsp;m`)} = 50&nbsp;V/m`, `${q("d")} = ${fr(`${q("U")}`, `${q("E")}`)} = ${fr(`2&nbsp;V`, `50&nbsp;V/m`)} = 0.04&nbsp;m`, `Between the electrodes 5 lines can be drawn: 10, 8, 6, 4 and 2&nbsp;V.`], r: `${q("E")} = 50&nbsp;V/m; ${q("d")} = 4&nbsp;cm` },
    { t: "exemplu", titlu: "Solved problem: the fallen wire and the step voltage", enunt: `Near a high-voltage wire that has fallen to the ground, the potential of the soil drops by 400&nbsp;V for every metre away from the wire. What voltage appears between the feet of a person who takes an 80&nbsp;cm step towards the wire? And with a 10&nbsp;cm step? And if both feet are on the same equipotential line?`,
      seDa: [`${q("E")} = 400&nbsp;V/m`, `<i>d</i><sub>1</sub> = 80&nbsp;cm`, `<i>d</i><sub>2</sub> = 10&nbsp;cm`], si: [`<i>d</i><sub>1</sub> = 0.8&nbsp;m`, `<i>d</i><sub>2</sub> = 0.1&nbsp;m`],
      pasi: [`<i>U</i><sub>1</sub> = ${q("E")}<i>d</i><sub>1</sub> = 400 × 0.8&nbsp;V = 320&nbsp;V`, `<i>U</i><sub>2</sub> = ${q("E")}<i>d</i><sub>2</sub> = 400 × 0.1&nbsp;V = 40&nbsp;V`, `On the same equipotential line: <i>U</i><sub>3</sub> = 0.`, `Do not go near a fallen wire and call 112. If you are already close, move away with very small steps, without lifting your feet.`], r: `<i>U</i><sub>1</sub> = 320&nbsp;V; <i>U</i><sub>2</sub> = 40&nbsp;V; <i>U</i><sub>3</sub> = 0` },
    { t: "exemplu", titlu: "Solved problem: the work from one surface to another", enunt: `A charge of 5&nbsp;nC moves from the 300&nbsp;V equipotential surface to the 100&nbsp;V one, then travels 20&nbsp;cm along the 100&nbsp;V surface. What work does the field do on each part?`,
      seDa: [`${q("q")} = 5&nbsp;nC`, `${q("phi1")} = 300&nbsp;V`, `${q("phi2")} = 100&nbsp;V`], si: [`${q("q")} = 5·10<sup>−9</sup>&nbsp;C`],
      pasi: [`<i>L</i><sub>1</sub> = ${q("q")}(${q("phi1")} − ${q("phi2")}) = 5·10<sup>−9</sup> × 200&nbsp;J = 10<sup>−6</sup>&nbsp;J`, `On the 100&nbsp;V surface the potential does not change, so <i>L</i><sub>2</sub> = 0 whatever the length of the path.`], r: `<i>L</i><sub>1</sub> = 1&nbsp;μJ; <i>L</i><sub>2</sub> = 0` },
    { t: "ret", titlu: "Remember", h: `<p>An equipotential surface joins points at the same potential. On it the work of the field is zero, and the field lines are perpendicular to it and point towards lower potentials.</p>` },
    { t: "marimi", lista: ["phi", "U", "E", "d", "L"] },
    { t: "concepte", lista: ["equipotential surface", "field lines"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How much work does the field do when a charge moves along an equipotential surface?", opt: ["Positive", "Negative", "Zero", "It depends on the charge"], c: 2, ex: "The voltage between points of the surface is zero, so L = qU = 0." },
    { id: "q2", tip: "unic", text: "What shape are the equipotential surfaces of a point charge?", opt: ["Planes", "Concentric spheres", "Cylinders", "Rays leaving the charge"], c: 1, ex: "All points at the same distance from the charge are at the same potential." },
    { id: "q3", tip: "af", text: "Field lines are perpendicular to equipotential surfaces.", c: true, ex: "True. Otherwise the field would do work when a charge moves along the surface." },
    { id: "q4", tip: "unic", text: "Towards which surfaces do field lines point?", opt: ["Towards higher potentials", "Towards lower potentials", "Parallel to them", "There is no rule"], c: 1, ex: "The vector E points in the direction of decreasing potential." },
    { id: "q5", tip: "af", text: "The surface of a conductor in electrostatic equilibrium is equipotential.", c: true, ex: "True. All points of the conductor are at the same potential." },
    { id: "q6", tip: "unic", text: "Equipotential surfaces drawn with the same potential step are closer together where:", opt: ["the field is weaker", "the field is stronger", "the potential is zero", "there are no charges"], c: 1, ex: "d = U/E: for larger E the same voltage corresponds to a smaller distance." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In a uniform field of strength 200&nbsp;V/m, what is the distance between equipotential surfaces whose potentials differ by 50&nbsp;V?",
      cer: [{ l: q("d"), u: "m", v: 0.25 }], indiciu: "d = U/E.",
      rez: { seDa: [`${q("E")} = 200&nbsp;V/m`, `${q("U")} = 50&nbsp;V`], si: ["the data are in SI units"], pasi: [`${q("d")} = ${fr(q("U"), q("E"))} = 0.25&nbsp;m`], r: `${q("d")} = 0.25&nbsp;m` } },
    { id: "p2", nivel: 2, text: "What is the radius of the 300&nbsp;V equipotential surface of the field created by a point charge of 10&nbsp;nC (in air)?",
      cer: [{ l: q("r"), u: "m", v: 0.3 }], indiciu: "From φ = kQ/r express r.",
      rez: { seDa: [`${q("Q")} = 10&nbsp;nC`, `${q("phi")} = 300&nbsp;V`], si: [`${q("Q")} = ${s("1", -8, "C")}`], pasi: [`${q("r")} = ${fr(`${q("kc")}${q("Q")}`, q("phi"))} = ${fr(`9${p10(9)} × 10<sup>−8</sup>`, "300")}&nbsp;m = 0.3&nbsp;m`], r: `${q("r")} = 30&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "A charge of 2&nbsp;μC is moved along the 300&nbsp;V equipotential surface over a path 40&nbsp;cm long. How much work does the field do?",
      cer: [{ l: q("L"), u: "J", v: 0 }], indiciu: "What is the voltage between points of an equipotential surface?",
      rez: { seDa: [`${q("q0")} = 2&nbsp;μC`, `${q("phi1")} = ${q("phi2")} = 300&nbsp;V`], si: [`${q("q0")} = ${s("2", -6, "C")}`], pasi: [`${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")} · 0 = 0`], r: `${q("L")} = 0` } },
    { id: "p4", nivel: 3, text: "Find the distance between the 300&nbsp;V and 200&nbsp;V equipotential surfaces of the field of a point charge of 10&nbsp;nC in air.",
      cer: [{ l: "Δr", u: "m", v: 0.15 }], indiciu: "Find the radius of each equipotential sphere.",
      rez: { seDa: [`${q("Q")} = 10&nbsp;nC`, `${q("phi1")} = 300&nbsp;V; ${q("phi2")} = 200&nbsp;V`], si: [`${q("Q")} = ${s("1", -8, "C")}`], pasi: [`${sb("r", "1")} = ${fr("90", "300")}&nbsp;m = 0.3&nbsp;m; ${sb("r", "2")} = ${fr("90", "200")}&nbsp;m = 0.45&nbsp;m`, `Δr = 0.45 − 0.3 = 0.15&nbsp;m`, "Between 400&nbsp;V and 300&nbsp;V the distance would be only 7.5&nbsp;cm: near the charge the surfaces are closer together."], r: "Δr = 15&nbsp;cm" } }
  ]
};

/* ===================== 4.9 (e) ===================== */
T["4-9"] = {
  intro: "Even a single conductor, far from other bodies, can store charge. You will learn what the capacitance of a conducting sphere depends on and how large the capacitance of the whole Earth is.",
  invata: [
    { t: "fig", id: "foto-vdg", foto: "img/t49-vdg.webp", alt: "A Van de Graaff generator with a shiny metal sphere on a transparent column", cap: "The Van de Graaff generator: its sphere is an isolated conductor (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 19.8, t: "The sphere", d: "It is far from other bodies and insulated from the Earth. The charge sits on its outer surface.", k: ["sf"] },
        { x: 52.5, y: 50.9, t: "The column", d: "It is made of insulating plastic, so the charge does not pass to the Earth.", k: ["col"] },
        { x: 48.4, y: 72.1, t: "The belt", d: "It carries charge from the bottom to the top. The potential of the sphere rises until the air around it breaks down and a spark appears.", k: ["cur"] }
      ] },
    { t: "def", titlu: "Capacitance of an isolated conductor", h: `<p>The capacitance of an isolated conductor is the ratio of its charge to its potential (with the potential of very distant points taken as zero): ${q("C")} = ${q("q")}/${q("phi")}. It depends on the shape and size of the conductor and on the surrounding medium, but not on the charge.</p>` },
    { t: "fig", id: "foto-vase", foto: "img/t49-vase.webp", alt: "Two glass cylinders, one narrow and one wide, with water at the same level", cap: "A comparison: two vessels with water at the same level (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 45.1, y: 39.9, t: "The water level", d: "It is like the potential φ. It is the same in both vessels.", k: ["niv"] },
        { x: 32.7, y: 62.2, t: "The narrow vessel", d: "It needs little water to reach this level. A conductor with a small capacitance behaves like this.", k: ["lat"] },
        { x: 62.7, y: 62.2, t: "The wide vessel", d: "It needs more water for the same level. A conductor with a large capacitance behaves like this: at the same potential it has more charge.", k: ["lat"] }
      ] },
    { t: "p", h: `For a sphere of radius ${q("Rs")}, the potential is ${q("phi")} = ${q("q")}/(4π${q("eps0")}${q("epsr")}${q("Rs")}). Dividing the charge by the potential gives the capacitance of the sphere: it is proportional to the radius.` },
    { t: "fbox", titlu: "of the capacitance of a conducting sphere", f: `${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}`, q: ["C", "eps0", "epsr", "Rs"], forme: { Rs: `${q("Rs")} = ${fr(q("C"), `4π${q("eps0")}${q("epsr")}`)}` }, nota: `In air: ${q("C")} = ${fr(q("Rs"), q("kc"))}, that is, about ${s("1.11", -10, "F")} for every metre of radius.` },
    { t: "fig", id: "foto-sfere", foto: "img/t49-sfere.webp", alt: "Three metal spheres of different sizes on insulating glass stands", cap: "The capacitance of a sphere in air grows in proportion to its radius (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 21.8, y: 47.6, t: "The small sphere", d: "With a radius of 6&nbsp;cm the capacitance is only 6.7&nbsp;pF.", k: ["raza"] },
        { x: 50.0, y: 44.3, t: "The medium sphere", d: "With a radius of 10&nbsp;cm the capacitance is 11&nbsp;pF. Every centimetre of radius adds about 1.1&nbsp;pF.", k: ["raza"] },
        { x: 22.0, y: 63.5, t: "The glass stand", d: "It insulates the sphere from the Earth. Without it the charge would leak away.", k: ["st"] }
      ] },
    { t: "sim", nume: "sferaC" },
    { t: "fig", id: "foto-pamant", foto: "img/t49-pamant.webp", alt: "The Earth seen from space with its radius marked, and an electrolytic capacitor beside it", cap: "The Earth as a conducting sphere: its capacitance is that of an ordinary capacitor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 39.7, t: "The Earth", d: "Its capacitance is much larger than that of bodies in the laboratory. That is why its potential practically does not change when we give it charge.", k: ["p"] },
        { x: 19.3, y: 43.7, t: "The electrolytic capacitor", d: "A capacitor the size of a finger can have the same capacitance, because its plates are very close together.", k: ["co"] },
        { x: 71.4, y: 35.7, t: "The radius of the Earth", d: "C = R/k = 6.4·10⁶ : 9·10⁹ F ≈ 7.1·10⁻⁴ F.", k: ["raza"] }
      ] },
    { t: "p", h: `Even the Earth, with a radius of 6400&nbsp;km, has a capacitance of only about 710&nbsp;μF, like an ordinary electrolytic capacitor. A parallel-plate air capacitor of the same capacitance, with its plates 0.05&nbsp;mm apart, would have a plate area of about 4000&nbsp;m². That is why capacitors, with their closely spaced plates, store far more charge than isolated conductors of the same size.` },
    { t: "exemplu", titlu: "Solved problem: the capacitance of the Earth", enunt: "Find the capacitance of the Earth, treating it as a conducting sphere of radius 6400&nbsp;km.",
      seDa: [`${q("Rs")} = 6400&nbsp;km`], si: [`${q("Rs")} = ${s("6.4", 6, "m")}`], pasi: [`${q("C")} = ${fr(q("Rs"), q("kc"))} = ${fr(`6.4${p10(6)}`, `9${p10(9)}`)}&nbsp;F ≈ ${s("7.1", -4, "F")}`], r: `${q("C")} ≈ 710&nbsp;μF` },
    { t: "fig", id: "foto-ecran", foto: "img/t49-ecran.webp", alt: "A finger touching the screen of a phone lying on a table", cap: "A touchscreen senses the capacitance of the finger (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 41.0, t: "The finger", d: "It is a conductor. When it comes close to the screen, it slightly changes the capacitance of the electrodes at that place.", k: ["deg"] },
        { x: 64.0, y: 52.9, t: "The grid of electrodes", d: "Under the glass there are transparent electrodes in rows and columns (drawn here). The phone measures the capacitance at every crossing and finds where the finger is.", k: ["gr"] },
        { x: 9.7, y: 31.7, t: "The human body", d: "It is a conductor with a capacitance of about 100&nbsp;pF. An ordinary glove keeps the finger too far away, so the screen does not respond.", k: ["om"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: the capacitance of things around us</b> <table class="tab"><tr><th>Body</th><th>Approximate capacitance</th><th>What we notice</th></tr><tr><td>The sphere of a school Van de Graaff generator</td><td>10&nbsp;pF</td><td>it reaches hundreds of thousands of volts with only a few microcoulombs</td></tr><tr><td>The human body</td><td>100&nbsp;pF</td><td>after walking on a carpet it reaches thousands of volts and a spark jumps</td></tr><tr><td>A car on rubber tyres</td><td>hundreds of pF</td><td>you sometimes get a shock when you touch the door</td></tr><tr><td>The Earth</td><td>710&nbsp;μF</td><td>through earthing it takes the charge, and its potential practically does not change</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the Van de Graaff generator", enunt: `The sphere of a laboratory Van de Graaff generator has a radius of 12&nbsp;cm. Air breaks down when the field strength reaches 3·10<sup>6</sup>&nbsp;V/m. What is the capacitance of the sphere, and what are the highest potential and the largest charge it can have?`,
      seDa: [`${q("Rs")} = 12&nbsp;cm`, `${q("E")} = 3·10<sup>6</sup>&nbsp;V/m`], si: [`${q("Rs")} = 0.12&nbsp;m`],
      pasi: [`${q("C")} = ${fr(`${q("Rs")}`, `${q("kc")}`)} = ${fr(`0.12`, `9·10<sup>9</sup>`)}&nbsp;F ≈ 1.33·10<sup>−11</sup>&nbsp;F`, `At the surface of the sphere ${q("E")} = ${fr(`${q("kc")}${q("q")}`, `${q("Rs")}<sup>2</sup>`)} and ${q("phi")} = ${fr(`${q("kc")}${q("q")}`, `${q("Rs")}`)}, so ${q("phi")} = ${q("E")}${q("Rs")} = 3·10<sup>6</sup> × 0.12&nbsp;V = 3.6·10<sup>5</sup>&nbsp;V`, `${q("q")} = ${q("C")}${q("phi")} = 1.33·10<sup>−11</sup> × 3.6·10<sup>5</sup>&nbsp;C ≈ 4.8·10<sup>−6</sup>&nbsp;C`], r: `${q("C")} ≈ 13.3&nbsp;pF; ${q("phi")} = 360&nbsp;kV; ${q("q")} ≈ 4.8&nbsp;μC` },
    { t: "exemplu", titlu: "Solved problem: a person as an isolated conductor", enunt: `The human body has a capacitance of about 100&nbsp;pF. After walking on a synthetic carpet, a person is at a potential of 8&nbsp;kV. What charge has built up on the body? What radius would a sphere of the same capacitance have?`,
      seDa: [`${q("C")} = 100&nbsp;pF`, `${q("phi")} = 8&nbsp;kV`], si: [`${q("C")} = 10<sup>−10</sup>&nbsp;F`, `${q("phi")} = 8000&nbsp;V`],
      pasi: [`${q("q")} = ${q("C")}${q("phi")} = 10<sup>−10</sup> × 8000&nbsp;C = 8·10<sup>−7</sup>&nbsp;C`, `${q("Rs")} = ${q("kc")}${q("C")} = 9·10<sup>9</sup> × 10<sup>−10</sup>&nbsp;m = 0.9&nbsp;m`], r: `${q("q")} = 0.8&nbsp;μC; ${q("Rs")} = 0.9&nbsp;m` },
    { t: "exemplu", titlu: "Solved problem: two spheres joined by a wire", enunt: `A metal sphere of radius 10&nbsp;cm has a charge of 8&nbsp;nC. It is joined by a long thin wire to an uncharged sphere of radius 30&nbsp;cm, placed far away. What potential is reached and what charge does each sphere have?`,
      seDa: [`<i>R</i><sub>1</sub> = 10&nbsp;cm`, `<i>R</i><sub>2</sub> = 30&nbsp;cm`, `${q("q")} = 8&nbsp;nC`], si: [`<i>R</i><sub>1</sub> = 0.1&nbsp;m`, `<i>R</i><sub>2</sub> = 0.3&nbsp;m`, `${q("q")} = 8·10<sup>−9</sup>&nbsp;C`],
      pasi: [`Once joined, the spheres have the same potential and the total charge is conserved: ${q("q")} = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)${q("phi")}.`, `${q("phi")} = ${fr(`${q("kc")}${q("q")}`, `<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>`)} = ${fr(`9·10<sup>9</sup> × 8·10<sup>−9</sup>`, `0.4`)}&nbsp;V = 180&nbsp;V`, `<i>q</i><sub>1</sub> = ${fr(`<i>R</i><sub>1</sub>${q("phi")}`, `${q("kc")}`)} = ${fr(`0.1 × 180`, `9·10<sup>9</sup>`)}&nbsp;C = 2·10<sup>−9</sup>&nbsp;C`, `<i>q</i><sub>2</sub> = ${q("q")} − <i>q</i><sub>1</sub> = 6·10<sup>−9</sup>&nbsp;C`, `The sphere with 3 times the radius takes 3 times the charge. For the same reason an earthed body gives practically all its charge to the Earth.`], r: `${q("phi")} = 180&nbsp;V; <i>q</i><sub>1</sub> = 2&nbsp;nC; <i>q</i><sub>2</sub> = 6&nbsp;nC` },
    { t: "ret", titlu: "Remember", h: `<p>Capacitance of an isolated conductor: ${q("C")} = ${q("q")}/${q("phi")}. Sphere: ${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}, proportional to the radius.</p>` },
    { t: "marimi", lista: ["C", "q", "phi", "Rs", "eps0", "epsr"] },
    { t: "concepte", lista: ["isolated conductor", "capacitance of a sphere"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The radius of a conducting sphere has increased 3 times. How has its capacitance changed?", opt: ["It has increased 3 times", "It has increased 9 times", "It has decreased 3 times", "It has not changed"], c: 0, ex: "C = 4πε₀εrR is proportional to the radius." },
    { id: "q2", tip: "af", text: "The capacitance of a conducting sphere increases if we increase its charge.", c: false, ex: "False. The potential rises in proportion to the charge, and the ratio q/φ stays constant." },
    { id: "q3", tip: "unic", text: "What is the capacitance of the Earth, approximately?", opt: ["710&nbsp;F", "710&nbsp;μF", "710&nbsp;pF", "7.1&nbsp;F"], c: 1, ex: `C = R/k = 6.4${p10(6)} / 9${p10(9)} F ≈ 7.1${p10(-4)} F.` },
    { id: "q4", tip: "unic", text: "How does the capacitance of a sphere change when it is placed in petroleum (εr = 2.1)?", opt: ["It increases 2.1 times", "It decreases 2.1 times", "It does not change", "It becomes zero"], c: 0, ex: "C is proportional to εr." },
    { id: "q5", tip: "af", text: "At the same voltage a capacitor stores far more charge than an isolated sphere of similar size.", c: true, ex: "True. Closely spaced plates and the dielectric greatly increase the capacitance." },
    { id: "q6", tip: "comp", text: "The capacitance of a sphere in air is C = R/k, where k = ___ ·10⁹ N·m²/C².", num: true, c: [9], ex: "k = 1/(4πε₀) = 9·10⁹ N·m²/C²." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Find the capacitance of a metal sphere of radius 9&nbsp;cm in air.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 1 }], indiciu: "C = R/k.",
      rez: { seDa: [`${q("Rs")} = 9&nbsp;cm`], si: [`${q("Rs")} = 0.09&nbsp;m`], pasi: [`${q("C")} = ${fr(q("Rs"), q("kc"))} = ${fr("0.09", `9${p10(9)}`)}&nbsp;F = ${s("1", -11, "F")}`], r: `${q("C")} = 10&nbsp;pF` } },
    { id: "p2", nivel: 1, text: "A conducting sphere of capacitance 10&nbsp;pF is charged to a potential of 3000&nbsp;V. What charge does it have?",
      cer: [{ l: q("q"), u: U(-8, "C"), v: 3 }], indiciu: "q = Cφ.",
      rez: { seDa: [`${q("C")} = 10&nbsp;pF`, `${q("phi")} = 3000&nbsp;V`], si: [`${q("C")} = ${s("1", -11, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("phi")} = 10<sup>−11</sup> × 3000&nbsp;C = ${s("3", -8, "C")}`], r: `${q("q")} = 30&nbsp;nC` } },
    { id: "p3", nivel: 2, text: "What radius must an isolated conducting sphere in air have for its capacitance to be 1&nbsp;μF?",
      cer: [{ l: q("Rs"), u: "m", v: 9000 }], indiciu: "R = kC.",
      rez: { seDa: [`${q("C")} = 1&nbsp;μF`], si: [`${q("C")} = ${s("1", -6, "F")}`], pasi: [`${q("Rs")} = ${q("kc")}${q("C")} = 9${p10(9)} × 10<sup>−6</sup>&nbsp;m = 9000&nbsp;m`], r: `${q("Rs")} = 9&nbsp;km: a single microfarad needs a huge sphere` } },
    { id: "p4", nivel: 3, text: "A metal sphere of radius 5&nbsp;cm is in petroleum (εr = 2) and has a charge of 2&nbsp;nC. Find the capacitance and the potential of the sphere.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 1.111 }, { l: q("phi"), u: "V", v: 180 }], indiciu: "C = 4πε₀εrR = εrR/k, then φ = q/C.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("epsr")} = 2`, `${q("q")} = 2&nbsp;nC`], si: [`${q("Rs")} = 0.05&nbsp;m; ${q("q")} = ${s("2", -9, "C")}`], pasi: [`${q("C")} = ${fr(`${q("epsr")}${q("Rs")}`, q("kc"))} = ${fr("2 × 0.05", `9${p10(9)}`)}&nbsp;F ≈ ${s("1.11", -11, "F")}`, `${q("phi")} = ${fr(q("q"), q("C"))} = ${fr(`2${p10(-9)}`, `1.11${p10(-11)}`)}&nbsp;V ≈ 180&nbsp;V`], r: `${q("C")} ≈ 11.1&nbsp;pF; ${q("phi")} ≈ 180&nbsp;V` } }
  ]
};

/* ===================== 4.10 (e) ===================== */
T["4-10"] = {
  intro: "In the cathode-ray tube, the electron microscope and particle accelerators, the electric field steers beams of electrons and protons. You will learn how a charged particle moves in a uniform electric field.",
  invata: [
    { t: "p", h: `A particle of charge ${q("q")} and mass ${q("m")}, in a uniform field, feels a constant force ${q("F")} = ${q("q")}${q("E")}. By Newton's second law the particle acquires a constant acceleration. The weight of elementary particles is negligibly small compared with the electric force.` },
    { t: "fbox", titlu: "of the particle's acceleration", f: `${q("a")} = ${fr(`|${q("q")}|${q("E")}`, q("m"))}`, q: ["a", "q", "E", "m"], nota: "For a positive particle the acceleration is in the direction of E, and for a negative one (the electron) in the opposite direction." },
    { t: "p", h: `<b>Acceleration along the field lines.</b> If the particle enters the field parallel to the lines, it moves in a straight line with uniform acceleration or deceleration. The work of the field ${q("q")}${q("U")} changes the kinetic energy: ${q("m")}${q("v")}<sup>2</sup>/2 − ${q("m")}${q("v0")}<sup>2</sup>/2 = ${q("q")}${q("U")}.` },
    { t: "fbox", titlu: "of the speed after passing through the voltage U", f: `${q("v")} = ${rad(`${q("v0")}<sup>2</sup> + ${fr(`2${q("q")}${q("U")}`, q("m"))}`)}`, q: ["v", "v0", "q", "U", "m"] },
    { t: "fig", id: "foto-accel", foto: "img/t410-accel.webp", alt: "A long tunnel with a row of copper accelerator sections", cap: "A linear particle accelerator (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 38.7, y: 55.6, t: "An accelerating section", d: "In it the electric field pushes the particle forward. After each section the energy of the particle grows.", k: ["t"] },
        { x: 4.5, y: 60.2, t: "The vacuum pipe", d: "The air is pumped out so that the particles do not collide with molecules.", k: ["v"] },
        { x: 73.3, y: 50.9, t: "The row of sections", d: "The particle receives energy step by step. In this way it reaches high energies without one huge voltage.", k: ["sens"] }
      ] },
    { t: "fig", id: "foto-micro", foto: "img/t410-micro.webp", alt: "An electron microscope with a tall metal column and a monitor showing a pollen grain", cap: "An electron microscope (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 42.6, y: 14.6, t: "The electron gun", d: "Here the electrons are accelerated by a voltage of tens or hundreds of thousands of volts.", k: ["t"] },
        { x: 42.6, y: 52.9, t: "The vacuum column", d: "The beam travels down it and is focused on the sample.", k: ["col"] },
        { x: 69.6, y: 59.5, t: "The image", d: "A pollen grain magnified thousands of times. An electron microscope shows much smaller details than an optical one.", k: ["m"] }
      ] },
    { t: "p", h: `<b>Deflection.</b> If the particle enters perpendicular to the field lines with speed ${q("v0")}, its motion is like that of a body thrown horizontally in the gravitational field: along the plates the speed stays ${q("v0")}, while perpendicular to them the particle moves with uniform acceleration. The path is an arc of a <b>parabola</b>.` },
    { t: "fig", id: "foto-bila", foto: "img/t410-bila.webp", alt: "Seven positions of a ball falling from a table along a parabolic arc", cap: "A ball thrown horizontally, photographed at equal time intervals (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 54.7, y: 25.9, t: "Horizontally", d: "The distances covered in equal times are equal: the horizontal velocity does not change. The electron moves along the plates in the same way.", k: ["oriz"] },
        { x: 64.0, y: 82.7, t: "Vertically", d: "The force of gravity is constant, so the motion is uniformly accelerated. For the electron its role is played by the electric force F = eE.", k: ["g"] },
        { x: 74.4, y: 62.2, t: "The parabola", d: "The two motions together give a parabolic arc, both for the ball and for the electron.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-deviere", foto: "img/t41-fond.webp", alt: "An electron enters between two metal plates and is deflected towards the positive plate along a parabolic arc", cap: "The electron is deflected towards the positive plate. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 24.6, t: "The capacitor plates", d: "The upper plate is positive and the lower one negative: the field E points downwards.", k: ["placi"] },
        { x: 11.2, y: 56.9, t: `Initial speed ${q("v0")}`, d: "The electron enters the field parallel to the plates.", k: ["v0"] },
        { x: 45.5, y: 31.5, t: "The force F", d: "The force on the electron is opposite to E, that is, upwards, towards the positive plate. It is constant throughout the space between the plates.", k: ["f"] },
        { x: 86.3, y: 27.1, t: "The deflection y", d: "On leaving, the electron has moved by y = at²/2, where t = l/v₀; after that it moves in a straight line.", k: ["y"] }
      ] },
    { t: "sim", nume: "particula" },
    { t: "fig", id: "foto-jet", foto: "img/t410-jet.webp", alt: "A nozzle sends a row of ink droplets between two metal plates and the droplets are deflected upwards", cap: "An industrial inkjet printer (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.9, y: 50.3, t: "The nozzle", d: "It breaks the ink into small droplets. On leaving it they receive a negative charge.", k: ["d"] },
        { x: 53.9, y: 33.1, t: "The deflection plates", d: "The field between the plates pushes the charged droplets towards the positive plate along a parabolic arc.", k: ["pl"] },
        { x: 88.8, y: 44.3, t: "After the plates", d: "The droplet flies almost in a straight line. The larger its charge, the higher it lands on the packaging.", k: ["dr"] }
      ] },
    { t: "fig", id: "foto-oscil", foto: "img/t410-oscil.webp", alt: "An old oscilloscope with a green screen showing a sine wave", cap: "An oscilloscope shows how a voltage changes with time (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 45.4, y: 34.4, t: "The screen", d: "The electron beam hits the screen and that spot glows. Moving quickly, the spot draws a curve.", k: ["ec"] },
        { x: 64.7, y: 60.2, t: "The knobs", d: "With them we choose how many volts and how many milliseconds one division of the screen stands for.", k: ["b"] }
      ] },
    { t: "fig", id: "foto-catodic", foto: "img/t410-tub.webp", alt: "A glass cathode-ray tube with an electron gun, deflection plates and a screen", cap: "The cathode-ray tube of an oscilloscope (illustrative image, the beam is drawn). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 50.3, t: "The electron gun", d: "A hot filament emits electrons and a voltage of a few thousand volts accelerates them.", k: ["tun"] },
        { x: 41.7, y: 58.2, t: "The deflection plates", d: "One pair deflects the beam horizontally, the other vertically.", k: ["pl"] },
        { x: 63.2, y: 50.5, t: "The beam", d: "There is a vacuum in the tube, so the electrons reach the screen without colliding with air.", k: ["fa"] },
        { x: 84.1, y: 33.1, t: "The screen", d: "It is coated with a substance that glows where the electrons hit it.", k: ["ec"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "In an oscilloscope the electron beam passes between two pairs of plates: one deflects it horizontally, the other vertically. The voltages applied to the plates \"draw\" the graph of the signal under study on the screen. Old televisions also had a cathode-ray tube, but in them the beam was deflected by the magnetic field of coils." },
    { t: "exemplu", titlu: "Solved problem: the proton and the electron", enunt: `What acceleration do a proton and an electron acquire in a uniform field of strength 100&nbsp;V/m? (mₚ = ${MPR}, mₑ = ${MEL})`,
      seDa: [`${q("E")} = 100&nbsp;V/m`, `${q("e")} = ${EL}`], si: ["the data are in SI units"],
      pasi: [`Proton: ${q("a")} = ${fr(`${q("e")}${q("E")}`, "mₚ")} = ${fr(`1.6${p10(-19)} × 100`, `1.67${p10(-27)}`)}&nbsp;m/s² ≈ ${s("9.58", 9, "m/s²")}`, `Electron: ${q("a")} = ${fr(`1.6${p10(-17)}`, `9.1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("1.76", 13, "m/s²")}, almost 1840 times greater, because its mass is much smaller`], r: `${s("9.58", 9, "m/s²")} and ${s("1.76", 13, "m/s²")}` },
    { t: "p", uz: 1, h: `<b>From everyday life: where an electric field steers particles</b> <table class="tab"><tr><th>Device</th><th>Particles</th><th>What the electric field does</th></tr><tr><td>A cathode-ray oscilloscope</td><td>electrons</td><td>it deflects the beam and draws the graph of the voltage</td></tr><tr><td>An X-ray machine</td><td>electrons</td><td>it accelerates them through tens of thousands of volts; when they hit the metal, X-rays appear</td></tr><tr><td>A medical accelerator</td><td>electrons</td><td>it gives them a large energy, used to treat tumours</td></tr><tr><td>An industrial printer that prints the date on packaging</td><td>charged ink droplets</td><td>it deflects each droplet to its place</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the electron in an oscilloscope", enunt: `In the tube of an oscilloscope, electrons start from rest and are accelerated by a voltage of 2&nbsp;kV. What kinetic energy and what speed does an electron gain? (${q("m")} = 9.1·10<sup>−31</sup>&nbsp;kg)`,
      seDa: [`${q("U")} = 2&nbsp;kV`, `${q("v0")} = 0`, `${q("e")} = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`${q("U")} = 2000&nbsp;V`],
      pasi: [`The work of the field becomes kinetic energy: <i>E</i><sub>c</sub> = ${q("e")}${q("U")} = 1.6·10<sup>−19</sup> × 2000&nbsp;J = 3.2·10<sup>−16</sup>&nbsp;J`, `${q("v")}<sup>2</sup> = ${fr(`2<i>E</i><sub>c</sub>`, `${q("m")}`)} = ${fr(`6.4·10<sup>−16</sup>`, `9.1·10<sup>−31</sup>`)}&nbsp;m²/s² ≈ 7.03·10<sup>14</sup>&nbsp;m²/s²`, `${q("v")} ≈ 2.65·10<sup>7</sup>&nbsp;m/s`], r: `<i>E</i><sub>c</sub> = 3.2·10<sup>−16</sup>&nbsp;J; ${q("v")} ≈ 2.65·10<sup>7</sup>&nbsp;m/s` },
    { t: "exemplu", titlu: "Solved problem: how far the spot on the screen rises", enunt: `Electrons accelerated by a voltage of 2&nbsp;kV then enter parallel to two deflection plates 4&nbsp;cm long and 1&nbsp;cm apart. The voltage between the plates is 50&nbsp;V and the screen is 20&nbsp;cm from the end of the plates. How far does the bright spot move on the screen?`,
      seDa: [`<i>U</i><sub>0</sub> = 2&nbsp;kV`, `${q("U")} = 50&nbsp;V`, `${q("l")} = 4&nbsp;cm`, `${q("d")} = 1&nbsp;cm`, `<i>l</i><sub>1</sub> = 20&nbsp;cm`], si: [`<i>U</i><sub>0</sub> = 2000&nbsp;V`, `${q("l")} = 0.04&nbsp;m`, `${q("d")} = 0.01&nbsp;m`, `<i>l</i><sub>1</sub> = 0.2&nbsp;m`],
      pasi: [`From the acceleration: ${q("m")}${q("v0")}<sup>2</sup> = 2${q("e")}<i>U</i><sub>0</sub>. Between the plates ${q("a")} = ${fr(`${q("e")}${q("U")}`, `${q("m")}${q("d")}`)} and ${q("t")} = ${fr(`${q("l")}`, `${q("v0")}`)}.`, `<i>y</i><sub>1</sub> = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, `2`)} = ${fr(`${q("U")}${q("l")}<sup>2</sup>`, `4${q("d")}<i>U</i><sub>0</sub>`)} = ${fr(`50 × 0.04<sup>2</sup>`, `4 × 0.01 × 2000`)}&nbsp;m = 10<sup>−3</sup>&nbsp;m`, `After the plates the electron moves in a straight line at an angle with tan α = ${fr(`2<i>y</i><sub>1</sub>`, `${q("l")}`)} = 0.05.`, `<i>y</i><sub>2</sub> = <i>l</i><sub>1</sub> · tan α = 0.2 × 0.05&nbsp;m = 0.01&nbsp;m`, `Displacement on the screen: <i>y</i><sub>1</sub> + <i>y</i><sub>2</sub> = 0.011&nbsp;m`], r: `11&nbsp;mm` },
    { t: "exemplu", titlu: "Solved problem: the ink droplet", enunt: `In an industrial printer a droplet of mass 10<sup>−10</sup>&nbsp;kg and charge 2·10<sup>−13</sup>&nbsp;C enters at 20&nbsp;m/s between plates 2&nbsp;cm long, where the field strength is 10<sup>6</sup>&nbsp;V/m. How far is it deflected on leaving the plates? Can the force of gravity be neglected?`,
      seDa: [`${q("m")} = 10<sup>−10</sup>&nbsp;kg`, `${q("q")} = 2·10<sup>−13</sup>&nbsp;C`, `${q("v0")} = 20&nbsp;m/s`, `${q("l")} = 2&nbsp;cm`, `${q("E")} = 10<sup>6</sup>&nbsp;V/m`], si: [`${q("l")} = 0.02&nbsp;m`],
      pasi: [`${q("F")} = ${q("q")}${q("E")} = 2·10<sup>−13</sup> × 10<sup>6</sup>&nbsp;N = 2·10<sup>−7</sup>&nbsp;N`, `${q("a")} = ${fr(`${q("F")}`, `${q("m")}`)} = 2000&nbsp;m/s²; ${q("t")} = ${fr(`${q("l")}`, `${q("v0")}`)} = 10<sup>−3</sup>&nbsp;s`, `<i>y</i> = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, `2`)} = ${fr(`2000 × 10<sup>−6</sup>`, `2`)}&nbsp;m = 10<sup>−3</sup>&nbsp;m`, `The force of gravity is ${q("m")}${q("g")} ≈ 10<sup>−9</sup>&nbsp;N, 200 times smaller than ${q("F")}, so it can be neglected.`], r: `<i>y</i> = 1&nbsp;mm` },
    { t: "ret", titlu: "Remember", h: `<p>In a uniform field the particle has a constant acceleration ${q("a")} = |${q("q")}|${q("E")}/${q("m")}. Along the lines it is accelerated or slowed down: ${q("v")}<sup>2</sup> = ${q("v0")}<sup>2</sup> + 2${q("q")}${q("U")}/${q("m")}. Perpendicular to the lines it is deflected along an arc of a parabola.</p>` },
    { t: "marimi", lista: ["a", "q", "E", "m", "v", "v0", "U"] },
    { t: "concepte", lista: ["acceleration of particles", "deflection of the beam", "cathode-ray tube"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "An electron is at rest in a uniform electric field pointing to the right. How does it start to move?", opt: ["To the right, accelerating", "To the left, accelerating", "It stays at rest", "Uniformly to the right"], c: 1, ex: "The force on the electron is opposite to E." },
    { id: "q2", tip: "unic", text: "What path does a proton follow when it enters perpendicular to the lines of a uniform field?", opt: ["A straight line", "A circle", "An arc of a parabola", "A spiral"], c: 2, ex: "The motion is like that of a body thrown horizontally." },
    { id: "q3", tip: "af", text: "A proton and an electron in the same field have accelerations of equal magnitude.", c: false, ex: "False. The charges have the same magnitude, but the electron's mass is about 1840 times smaller." },
    { id: "q4", tip: "mult", text: "Where is the motion of particles in an electric field used?", opt: ["In the oscilloscope", "In particle accelerators", "In the electron microscope", "In the mercury thermometer"], c: [0, 1, 2], ex: "A thermometer does not use charged particles steered by a field." },
    { id: "q5", tip: "unic", text: "A proton is accelerated from rest by the voltage U. How many times does its final speed increase if the voltage increases 4 times?", opt: ["2 times", "4 times", "16 times", "It does not change"], c: 0, ex: "v = √(2qU/m) is proportional to √U." },
    { id: "q6", tip: "af", text: "The weight of an electron in an ordinary electric field is negligible compared with the electric force.", c: true, ex: `True. mg ≈ 10<sup>−29</sup> N, while eE ≈ 10<sup>−17</sup> N even for E = 100 V/m.` }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `What acceleration does an electron acquire in a uniform field of strength 1000&nbsp;V/m? (mₑ = ${MEL})`,
      cer: [{ l: q("a"), u: U(14, "m/s²"), v: 1.758 }], indiciu: "a = eE/m.",
      rez: { seDa: [`${q("E")} = 1000&nbsp;V/m`, `${q("m")} = ${MEL}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("a")} = ${fr(`${q("e")}${q("E")}`, q("m"))} = ${fr(`1.6${p10(-19)} × 1000`, `9.1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("1.76", 14, "m/s²")}`], r: `${q("a")} ≈ ${s("1.76", 14, "m/s²")}` } },
    { id: "p2", nivel: 2, text: `A proton at rest is accelerated by a voltage of 500&nbsp;V. What speed does it reach? (mₚ = ${MPR})`,
      cer: [{ l: q("v"), u: U(5, "m/s"), v: 3.095 }], indiciu: "v = √(2eU/m).",
      rez: { seDa: [`${q("U")} = 500&nbsp;V`, `${q("m")} = ${MPR}`, `${q("v0")} = 0`], si: ["the data are in SI units"], pasi: [`${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("m")))} = ${rad(fr(`2 × 1.6${p10(-19)} × 500`, `1.67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3.1", 5, "m/s")}`], r: `${q("v")} ≈ ${s("3.1", 5, "m/s")}` } },
    { id: "p3", nivel: 2, text: `An electron moving at ${s("1", 7, "m/s")} enters a retarding field along the field lines. What voltage must it pass through to stop? (mₑ = ${MEL})`,
      cer: [{ l: q("U"), u: "V", v: 284.4 }], indiciu: "The initial kinetic energy equals the work of the retarding force: mv₀²/2 = eU.",
      rez: { seDa: [`${q("v0")} = ${s("1", 7, "m/s")}`, `${q("m")} = ${MEL}`], si: ["the data are in SI units"], pasi: [`${q("U")} = ${fr(`${q("m")}${q("v0")}<sup>2</sup>`, `2${q("e")}`)} = ${fr(`9.1${p10(-31)} × 10<sup>14</sup>`, `2 × 1.6${p10(-19)}`)}&nbsp;V ≈ 284&nbsp;V`], r: `${q("U")} ≈ 284&nbsp;V` } },
    { id: "p4", nivel: 3, text: `An electron enters at ${s("2", 7, "m/s")} parallel to the plates of a parallel-plate capacitor 5&nbsp;cm long. The plates are 2&nbsp;cm apart and the voltage between them is 100&nbsp;V. How far is the electron deflected when it leaves the capacitor? (mₑ = ${MEL})`,
      cer: [{ l: "y", u: U(-3, "m"), v: 2.747 }], indiciu: "E = U/d, a = eE/m, the time of flight t = l/v₀, and y = at²/2.",
      rez: { seDa: [`${q("v0")} = ${s("2", 7, "m/s")}`, `${q("l")} = 5&nbsp;cm`, `${q("d")} = 2&nbsp;cm`, `${q("U")} = 100&nbsp;V`], si: [`${q("l")} = 0.05&nbsp;m; ${q("d")} = 0.02&nbsp;m`], pasi: [`${q("E")} = ${fr(q("U"), q("d"))} = 5000&nbsp;V/m; ${q("a")} = ${fr(`1.6${p10(-19)} × 5000`, `9.1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("8.79", 14, "m/s²")}`, `${q("t")} = ${fr(q("l"), q("v0"))} = ${fr("0.05", `2${p10(7)}`)}&nbsp;s = ${s("2.5", -9, "s")}`, `y = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, "2")} = ${fr(`8.79${p10(14)} × (2.5${p10(-9)})<sup>2</sup>`, "2")}&nbsp;m ≈ ${s("2.75", -3, "m")}`, "The deflection is less than half the distance between the plates (1&nbsp;cm), so the electron leaves the capacitor."], r: "y ≈ 2.75&nbsp;mm, towards the positive plate" } }
  ]
};

/* ===================== Lucrarea de laborator* (profil real) ===================== */
P["c4-lab"] = {
  tip: "lab", cap: "c4", profil: "real", lab: "labCapacitate", titlu: "Laboratory work. Determining the capacitance of capacitors",
  scop: "Determining the capacitance of two capacitors and studying their parallel and series combinations.",
  teorie: `<p>When a charged capacitor discharges through a microammeter, the needle swings sharply and then slowly returns to zero. The maximum swing of the needle, <i>n</i> divisions, is proportional to the charge that passed through the meter: ${q("q")} ∼ <i>n</i>.</p> <p>We charge from the same source, that is, to the same voltage ${q("U")}, a capacitor of known capacitance ${q("C0")} and a capacitor of unknown capacitance ${q("C")}. From ${q("q")} = ${q("C")}${q("U")} it follows that:</p> <p style="text-align:center">${q("C")} = ${fr("<i>n</i>", "<i>n</i><sub>0</sub>")} · ${q("C0")}</p> <p>With the same method we measure the capacitance of the parallel and series combinations and compare the results with the theoretical values: ${q("Cp")} = ${q("C1")} + ${q("C2")} and ${q("Cs")} = ${q("C1")}${q("C2")}/(${q("C1")} + ${q("C2")}).</p> <p><b>Equipment:</b> a capacitor of known capacitance, two capacitors of unknown capacitance, a DC voltage source, a microammeter, a two-way switch, connecting wires.</p> <p><b>Errors.</b> For each measurement you calculate <i>C</i><sub>i</sub>, then the mean value, the mean absolute error Δ<i>C</i> = (|Δ<i>C</i><sub>1</sub>| + |Δ<i>C</i><sub>2</sub>| + |Δ<i>C</i><sub>3</sub>|)/3 and the relative error <i>ε</i> = Δ<i>C</i>/<i>C</i><sub>med</sub>.</p> <p><b>Questions:</b> 1. What is the idea behind the method used? 2. What does the capacitance of a capacitor depend on, and why does it not depend on the voltage?</p>`
};

/* ===================== Rezumat ===================== */
P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Summary of Chapter IV",
  cartonase: [
    ["Electric charge", `It is discrete: ${q("q")} = ${q("Ne")}${q("e")}, with ${q("e")} = ${EL}. In an isolated system the algebraic sum of the charges is constant.`],
    ["Coulomb's law", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, ${q("kc")} = ${KC} = 1/(4π${q("eps0")}). The forces of several charges add as vectors.`],
    ["The electrostatic field", `Field strength: ${q("E")} = ${fr(q("F"), q("q0"))}, in N/C = V/m. Point charge: ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}. Fields add as vectors.`],
    ["Field lines", "They start on positive charges, end on negative ones and do not cross. Between oppositely charged plates the field is uniform."],
    ["Work and potential", `The work of the field does not depend on the path. ${q("phi")} = ${fr(q("Wp"), q("q0"))}; ${q("U")} = ${q("phi1")} − ${q("phi2")}; ${q("L")} = ${q("q0")}${q("U")}. Point charge: ${q("phi")} = ${q("kc")}${q("Q")}/(${q("epsr")}${q("r")}).`],
    ["Uniform field", `${q("E")} = ${fr(q("U"), q("d"))}; the vector E points towards lower potentials.`],
    ["Conductors (science profile)", "In equilibrium: E = 0 inside, the charge on the outer surface, the lines perpendicular to the surface, the same potential at every point. Electrostatic shielding."],
    ["Dielectrics (science profile)", `They have no free charges. In a field they become polarised; the field decreases ${q("epsr")} times: ${q("E")} = ${fr(q("E0"), q("epsr"))}.`],
    ["Capacitance", `${q("C")} = ${fr(q("q"), q("U"))}, in farads. Parallel-plate capacitor: ${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}.`],
    ["Combinations (science profile)", `In parallel: ${q("Cp")} = ${q("C1")} + ${q("C2")}, same voltage. In series: 1/${q("Cs")} = 1/${q("C1")} + 1/${q("C2")}, same charge.`],
    ["Energy of a capacitor", `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}; density ${q("w")} = ${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>/2.`],
    ["Extension", `Equipotential surfaces are perpendicular to the field lines. Sphere: ${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}. A particle in a field: ${q("a")} = |${q("q")}|${q("E")}/${q("m")}.`]
  ],
  formule: [
    ["Charge of a body", `${q("q")} = ${q("Ne")}${q("e")}`, "C"],
    ["Coulomb's law", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N"],
    ["Field strength", `${q("E")} = ${fr(q("F"), q("q0"))}`, "N/C"],
    ["Field of a point charge", `${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N/C"],
    ["Potential", `${q("phi")} = ${fr(q("Wp"), q("q0"))}`, "V"],
    ["Potential of a point charge", `${q("phi")} = ${q("kc")}${fr(q("Q"), `${q("epsr")}${q("r")}`)}`, "V"],
    ["Work of the field", `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")}${q("U")}`, "J"],
    ["Uniform field", `${q("E")} = ${fr(q("U"), q("d"))}`, "V/m"],
    ["Field in a dielectric (science)", `${q("E")} = ${fr(q("E0"), q("epsr"))}`, "V/m"],
    ["Capacitance", `${q("C")} = ${fr(q("q"), q("U"))}`, "F"],
    ["Parallel-plate capacitor", `${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}`, "F"],
    ["Parallel combination (science)", `${q("Cp")} = ${q("C1")} + ${q("C2")}`, "F"],
    ["Series combination (science)", `${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))}`, "F"],
    ["Energy of a capacitor", `${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")}`, "J"],
    ["Energy density", `${q("w")} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}`, "J/m³"]
  ],
  obiective: [
    "I can explain electrification and apply the law of conservation of electric charge.",
    "I can apply Coulomb's law and the superposition principle for forces.",
    "I can calculate the strength of an electrostatic field and draw its field lines.",
    "I can calculate the work of the field, potential and voltage and use the relation E = U/d.",
    "Science profile: I can explain how conductors and dielectrics behave in an electrostatic field.",
    "I can calculate the capacitance of a parallel-plate capacitor and explain the role of the dielectric.",
    "Science profile: I can calculate the capacitance of combinations of capacitors and determine capacitance experimentally.",
    "I can calculate the energy of a charged capacitor and the energy density of the field."
  ],
  exemple: [
    { niv: "usor", text: "Two point charges of 3&nbsp;nC and 5&nbsp;nC are in air 5&nbsp;cm apart. Find the force between them.",
      rez: { seDa: [`${q("q1")} = 3&nbsp;nC`, `${q("q2")} = 5&nbsp;nC`, `${q("r")} = 5&nbsp;cm`], si: [`${q("q1")} = ${s("3", -9, "C")}; ${q("q2")} = ${s("5", -9, "C")}; ${q("r")} = 0.05&nbsp;m`], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`3${p10(-9)} × 5${p10(-9)}`, "0.05<sup>2</sup>")}&nbsp;N = ${s("5.4", -5, "N")}`], r: `${q("F")} = ${s("5.4", -5, "N")}` } },
    { niv: "usor", text: "A 4&nbsp;μF capacitor is charged to 25&nbsp;V. Find its charge and energy.",
      rez: { seDa: [`${q("C")} = 4&nbsp;μF`, `${q("U")} = 25&nbsp;V`], si: [`${q("C")} = ${s("4", -6, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 4${p10(-6)} × 25&nbsp;C = ${s("1", -4, "C")}`, `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`10<sup>−4</sup> × 25`, "2")}&nbsp;J = ${s("1.25", -3, "J")}`], r: `${q("q")} = 0.1&nbsp;mC; ${q("W")} = 1.25&nbsp;mJ` } },
    { niv: "mediu", text: "Between two parallel plates 4&nbsp;cm apart the voltage is 200&nbsp;V. Find the field strength and the force on a charge of 5&nbsp;nC between the plates.",
      rez: { seDa: [`${q("d")} = 4&nbsp;cm`, `${q("U")} = 200&nbsp;V`, `${q("q")} = 5&nbsp;nC`], si: [`${q("d")} = 0.04&nbsp;m; ${q("q")} = ${s("5", -9, "C")}`], pasi: [`${q("E")} = ${fr(q("U"), q("d"))} = ${fr("200", "0.04")}&nbsp;V/m = 5000&nbsp;V/m`, `${q("F")} = ${q("q")}${q("E")} = 5${p10(-9)} × 5000&nbsp;N = ${s("2.5", -5, "N")}`], r: `${q("E")} = 5000&nbsp;V/m; ${q("F")} = ${s("2.5", -5, "N")}` } },
    { niv: "mediu", text: "A parallel-plate air capacitor with plates of 0.02&nbsp;m², 1&nbsp;mm apart, is filled with paraffin (εr = 2.2) and connected to 100&nbsp;V. Find its capacitance and charge.",
      rez: { seDa: [`${q("S")} = 0.02&nbsp;m²`, `${q("d")} = 1&nbsp;mm`, `${q("epsr")} = 2.2`, `${q("U")} = 100&nbsp;V`], si: [`${q("d")} = ${s("1", -3, "m")}`], pasi: [`${q("C")} = ${fr(`8.85${p10(-12)} × 2.2 × 0.02`, `10<sup>−3</sup>`)}&nbsp;F ≈ ${s("3.89", -10, "F")}`, `${q("q")} = ${q("C")}${q("U")} ≈ ${s("3.89", -8, "C")}`], r: `${q("C")} ≈ 389&nbsp;pF; ${q("q")} ≈ 38.9&nbsp;nC` } },
    { niv: "avansat", text: "Two point charges of +4&nbsp;nC and −4&nbsp;nC are in air 12&nbsp;cm apart. Find the field strength and the potential at the midpoint of the segment joining them.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC; ${q("q2")} = −4&nbsp;nC`, "d = 12&nbsp;cm"], si: [`|${q("q")}| = ${s("4", -9, "C")}; ${q("r")} = 0.06&nbsp;m`], pasi: [`Each charge creates ${q("E")} = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0.06<sup>2</sup>")}&nbsp;V/m = 10 000&nbsp;V/m; both vectors point towards the negative charge, so they add: ${q("E")} = 20 000&nbsp;V/m`, `The potentials add algebraically: ${q("phi")} = ${q("kc")}${fr("4 nC", q("r"))} + ${q("kc")}${fr("(−4 nC)", q("r"))} = 0`], r: `${q("E")} = ${s("2", 4, "V/m")}, pointing towards the negative charge; ${q("phi")} = 0` } },
    { niv: "avansat", real: true, text: "Three 3&nbsp;μF capacitors are connected like this: two in series, and the third in parallel with this pair. The combination is connected to 12&nbsp;V. Find the equivalent capacitance and the total energy of the combination.",
      rez: { seDa: [`${q("C1")} = ${q("C2")} = ${sb("C", "3")} = 3&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: ["the capacitances can be left in μF"], pasi: [`The series pair: ${sb("C", "12")} = ${fr("3 × 3", "3 + 3")}&nbsp;μF = 1.5&nbsp;μF`, `${sb("C", "e")} = 1.5 + 3 = 4.5&nbsp;μF`, `${q("W")} = ${fr(`${sb("C", "e")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`4.5${p10(-6)} × 144`, "2")}&nbsp;J = ${s("3.24", -4, "J")}`], r: `${sb("C", "e")} = 4.5&nbsp;μF; ${q("W")} = 0.324&nbsp;mJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c4-evaluare-r"] = {
  tip: "evaluare", cap: "c4", profil: "real", titlu: "Summative assessment · Chapter IV · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "A body that has ___ electrons has a positive charge.", c: ["lost", "given up"] },
        { text: "The charge of any body is a ___ multiple of the elementary charge.", c: ["whole", "integer"] },
        { text: "When a dielectric is put between the plates of a capacitor, its capacitance ___ .", c: ["increases", "grows", "rises"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["Electric charge", "Field strength", "Voltage", "Capacitance"], dr: ["C/V", "J/C", "C", "V/m"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "Inside a conductor in electrostatic equilibrium the field strength is zero.", c: true },
        { text: "Electrostatic field lines can be closed curves.", c: false },
        { text: "When capacitors are connected in series, all of them carry the same charge.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`Electrostatic shielding`, `Charging by friction`, `The capacitor`], dr: [`Quickly gives its stored energy to a camera flash`, `The car body protects the passengers from lightning`, `Hair rises after a comb`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `The capacitor of a camera flash has a capacitance of 100&nbsp;μF and is charged to 300&nbsp;V. Find its charge and energy.`, cer: [{ l: "<i>q</i>", u: `mC`, v: 30, p: 1.5 }, { l: "<i>W</i>", u: `J`, v: 4.5, p: 1.5 }],
      rez: { seDa: [`<i>C</i> = 100&nbsp;μF`, `<i>U</i> = 300&nbsp;V`], si: [`<i>C</i> = 10<sup>−4</sup> F`], pasi: [`<i>q</i> = <i>CU</i> = 10<sup>−4</sup> × 300 = 0.03&nbsp;C = 30&nbsp;mC`, `<i>W</i> = ${fr(`<i>CU</i><sup>2</sup>`, `2`)} = ${fr(`10<sup>−4</sup> × 9·10<sup>4</sup>`, `2`)} = 4.5&nbsp;J`], r: `30&nbsp;mC; 4.5&nbsp;J` } },
    { id: "e6", pct: 3, tip: "prob", text: "Two point charges of +2&nbsp;nC and −4&nbsp;nC are in air 24&nbsp;cm apart. Find the field strength at the midpoint of the segment joining them and the force that would act there on a charge of 4&nbsp;μC.",
      cer: [{ l: q("E"), u: "V/m", v: 3750, p: 1.5 }, { l: q("F"), u: U(-3, "N"), v: 15, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = +2&nbsp;nC; ${q("q2")} = −4&nbsp;nC`, "d = 24&nbsp;cm", `${q("q")} = 4&nbsp;μC`], si: [`${q("r")} = 0.12&nbsp;m; ${q("q")} = ${s("4", -6, "C")}`], pasi: [`${sb("E", "1")} = 9${p10(9)} × ${fr(`2${p10(-9)}`, "0.12<sup>2</sup>")}&nbsp;V/m = 1250&nbsp;V/m; ${sb("E", "2")} = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0.12<sup>2</sup>")}&nbsp;V/m = 2500&nbsp;V/m`, `Both vectors point towards the negative charge: ${q("E")} = 1250 + 2500 = 3750&nbsp;V/m`, `${q("F")} = ${q("q")}${q("E")} = 4${p10(-6)} × 3750&nbsp;N = ${s("1.5", -2, "N")}`], r: `${q("E")} = 3750&nbsp;V/m; ${q("F")} = 15&nbsp;mN` } },
    { id: "e7", pct: 3, tip: "prob", text: "Two small identical metal balls with charges of +0.6&nbsp;μC and −0.2&nbsp;μC are in air 30&nbsp;cm apart. a) At what distance from the positive ball, on the segment joining them, is the potential zero? b) The balls are brought into contact and returned to the same points. What is the potential at the midpoint of the segment now?",
      cer: [{ l: "x", u: "m", v: 0.225, p: 1.5 }, { l: q("phi"), u: U(3, "V"), v: 24, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = +0.6&nbsp;μC; ${q("q2")} = −0.2&nbsp;μC`, "d = 30&nbsp;cm"], si: [`${q("q1")} = ${s("6", -7, "C")}; ${q("q2")} = −${s("2", -7, "C")}; d = 0.3&nbsp;m`], pasi: [`a) ${q("kc")}${fr("0.6", "x")} = ${q("kc")}${fr("0.2", "0.3 − x")} ⇒ 0.18 − 0.6x = 0.2x ⇒ x = 0.225&nbsp;m`, `b) After contact each ball has ${fr("0.6 − 0.2", "2")} = 0.2&nbsp;μC. At the midpoint: ${q("phi")} = 2 × 9${p10(9)} × ${fr(`2${p10(-7)}`, "0.15")}&nbsp;V = ${s("2.4", 4, "V")}`], r: `x = 22.5&nbsp;cm; ${q("phi")} = 24&nbsp;kV` } },
    { id: "e8", pct: 3, tip: "prob", text: "A parallel-plate capacitor of 7.2&nbsp;nF with a glass slab (εr = 6.5) between the plates is connected to a 36&nbsp;V source and stays connected. The glass slab is pulled halfway out sideways, so that half the space between the plates still has glass and the other half has air. Find: a) the initial charge; b) the final charge; c) by how much the energy of the capacitor has decreased.",
      cer: [{ l: q("q"), u: U(-7, "C"), v: 2.592, p: 1 }, { l: `${q("q")}′`, u: U(-7, "C"), v: 1.495, p: 1 }, { l: "ΔW", u: U(-6, "J"), v: 1.974, p: 1 }],
      rez: { seDa: [`${q("C")} = 7.2&nbsp;nF`, `${q("epsr")} = 6.5`, `${q("U")} = 36&nbsp;V`], si: [`${q("C")} = ${s("7.2", -9, "F")}`], pasi: [`a) ${q("q")} = ${q("C")}${q("U")} = 7.2${p10(-9)} × 36&nbsp;C ≈ ${s("2.59", -7, "C")}`, `b) Without the glass the capacitance would be ${q("C0")} = ${fr(q("C"), q("epsr"))} ≈ 1.108&nbsp;nF. The two halves act like two capacitors in parallel: ${q("C")}′ = ${fr(q("C0"), "2")} + ${fr(`${q("epsr")}${q("C0")}`, "2")} = ${fr(`${q("C0")}(1 + ${q("epsr")})`, "2")} ≈ 4.154&nbsp;nF; ${q("q")}′ = ${q("C")}′${q("U")} ≈ ${s("1.5", -7, "C")}`, `c) ΔW = ${fr(`(${q("C")} − ${q("C")}′)${q("U")}<sup>2</sup>`, "2")} = ${fr(`(7.2 − 4.154)${p10(-9)} × 36<sup>2</sup>`, "2")}&nbsp;J ≈ ${s("1.97", -6, "J")}`], r: `${q("q")} ≈ 0.259&nbsp;μC; ${q("q")}′ ≈ 0.150&nbsp;μC; the energy decreased by ≈ 1.97&nbsp;μJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c4-evaluare-u"] = {
  tip: "evaluare", cap: "c4", profil: "uman", titlu: "Summative assessment · Chapter IV · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "A body that has ___ electrons has a negative charge.", c: ["gained", "received"] },
        { text: "The smallest free charge in nature is called the ___ charge.", c: ["elementary"] },
        { text: "The work of electrostatic field forces along a closed path is ___ .", c: ["zero", "0", "nil"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["Capacitance", "Electric potential", "Field strength", "Electric charge"], dr: ["N/C", "C", "F", "V"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "Electric charges of the same sign attract each other.", c: false },
        { text: "The capacitance of a capacitor increases when the voltage between the plates increases.", c: false },
        { text: "The field strength vector of a positive charge points towards the charge.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The lightning rod`, `Charging by friction`, `The capacitor`], dr: [`Quickly gives its stored energy to a camera flash`, `Carries the charge of lightning into the ground`, `Hair rises after a comb`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `An electric field acts on a charge of 3&nbsp;μC with a force of 6&nbsp;mN. Find the field strength and the force that would act at the same point on a charge of 5&nbsp;μC.`, cer: [{ l: "<i>E</i>", u: `V/m`, v: 2000, p: 1.5 }, { l: "<i>F</i><sub>2</sub>", u: `mN`, v: 10, p: 1.5 }],
      rez: { seDa: [`<i>q</i><sub>1</sub> = 3&nbsp;μC`, `<i>F</i><sub>1</sub> = 6&nbsp;mN`, `<i>q</i><sub>2</sub> = 5&nbsp;μC`], si: [`<i>q</i><sub>1</sub> = 3·10<sup>−6</sup> C`, `<i>F</i><sub>1</sub> = 6·10<sup>−3</sup> N`, `<i>q</i><sub>2</sub> = 5·10<sup>−6</sup> C`], pasi: [`<i>E</i> = ${fr(`<i>F</i><sub>1</sub>`, `<i>q</i><sub>1</sub>`)} = ${fr(`6·10<sup>−3</sup>`, `3·10<sup>−6</sup>`)} = 2000&nbsp;V/m`, `<i>F</i><sub>2</sub> = <i>q</i><sub>2</sub><i>E</i> = 5·10<sup>−6</sup> × 2000 = 0.01&nbsp;N = 10&nbsp;mN`], r: `2000&nbsp;V/m; 10&nbsp;mN` } },
    { id: "e6", pct: 3, tip: "prob", text: "Two point charges of 6&nbsp;μC and 5&nbsp;μC repel each other in air with a force of 12&nbsp;N. Find the distance between them and the strength of the field created by the first charge where the second one is.",
      cer: [{ l: q("r"), u: "m", v: 0.15, p: 1.5 }, { l: q("E"), u: U(6, "N/C"), v: 2.4, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = 6&nbsp;μC; ${q("q2")} = 5&nbsp;μC`, `${q("F")} = 12&nbsp;N`], si: [`${q("q1")} = ${s("6", -6, "C")}; ${q("q2")} = ${s("5", -6, "C")}`], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}${q("q1")}${q("q2")}`, q("F")))} = ${rad(fr(`9${p10(9)} × 6${p10(-6)} × 5${p10(-6)}`, "12"))}&nbsp;m = ${rad("0.0225")}&nbsp;m = 0.15&nbsp;m`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr("12&nbsp;N", `5${p10(-6)}&nbsp;C`)} = ${s("2.4", 6, "N/C")}`], r: `${q("r")} = 15&nbsp;cm; ${q("E")} = ${s("2.4", 6, "N/C")}` } },
    { id: "e7", pct: 3, tip: "prob", text: "When a charge of 4&nbsp;μC moved from point 1, at a potential of 50&nbsp;V, to point 2, the field did 1.4&nbsp;mJ of work. Find the potential of point 2 and the potential energy of the charge at that point.",
      cer: [{ l: q("phi2"), u: "V", v: -300, p: 1.5 }, { l: sb("W", "p2"), u: U(-3, "J"), v: -1.2, p: 1.5 }],
      rez: { seDa: [`${q("q0")} = 4&nbsp;μC`, `${q("phi1")} = 50&nbsp;V`, `${q("L")} = 1.4&nbsp;mJ`], si: [`${q("q0")} = ${s("4", -6, "C")}; ${q("L")} = ${s("1.4", -3, "J")}`], pasi: [`${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) ⇒ ${q("phi2")} = ${q("phi1")} − ${fr(q("L"), q("q0"))} = 50 − ${fr(`1.4${p10(-3)}`, `4${p10(-6)}`)} = 50 − 350 = −300&nbsp;V`, `${sb("W", "p2")} = ${q("q0")}${q("phi2")} = 4${p10(-6)} × (−300)&nbsp;J = −${s("1.2", -3, "J")}`], r: `${q("phi2")} = −300&nbsp;V; ${sb("W", "p2")} = −1.2&nbsp;mJ` } },
    { id: "e8", pct: 3, tip: "prob", text: "An air capacitor of 0.8&nbsp;μF is charged to 55&nbsp;V and disconnected from the source. Then the space between the plates is filled with paraffin (εr = 2.2). Find the charge of the capacitor and the new voltage between the plates.",
      cer: [{ l: q("q"), u: U(-6, "C"), v: 44, p: 1.5 }, { l: `${q("U")}′`, u: "V", v: 25, p: 1.5 }],
      rez: { seDa: [`${q("C")} = 0.8&nbsp;μF`, `${q("U")} = 55&nbsp;V`, `${q("epsr")} = 2.2`], si: [`${q("C")} = ${s("8", -7, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 8${p10(-7)} × 55&nbsp;C = ${s("4.4", -5, "C")}`, `The charge stays the same, and the capacitance increases 2.2 times: ${q("U")}′ = ${fr(q("q"), `${q("epsr")}${q("C")}`)} = ${fr("55&nbsp;V", "2.2")} = 25&nbsp;V`], r: `${q("q")} = 44&nbsp;μC; ${q("U")}′ = 25&nbsp;V` } }
  ]
};
})();
