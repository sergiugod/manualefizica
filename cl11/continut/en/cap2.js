/* Capitolul II. Bazele termodinamicii (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 2.1–2.4 și 2.6–2.8 sunt comune ambelor profiluri; tema 2.5 (în manual: *) este doar pentru profilul real.
   Temele 2.9–2.11 sunt de extindere (e). Lucrarea de laborator (*) este doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const RG = "8.31&nbsp;J/(mol·K)";
const dU = `Δ${q("Ui")}`;

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "A helium balloon left in the sun warms up, while a cylinder from which gas escapes quickly cools down. You will learn what the internal energy of a body is, what it depends on and how it is calculated for a monatomic ideal gas.",
  invata: [
    { t: "p", h: `The bodies studied in thermodynamics are usually at rest, so their mechanical energy does not change. In thermal phenomena, however, the energy linked to the internal structure of the body changes, that is, to the motion and interaction of its molecules.` },
    { t: "def", titlu: "Internal energy", h: `<p>The <b>internal energy</b> ${q("Ui")} of a thermodynamic system equals the sum of the kinetic energies of the motion of its molecules and the potential energies of their interaction:</p><p style="text-align:center">${q("Ui")} = ${sb("E", "c")} + ${sb("E", "p")}</p><p>When water is heated or ice melts, the molecules stay the same; only their motion and interaction change. That is why the energy inside the molecules is not part of the internal energy.</p>` },
    { t: "p", h: `The kinetic energies of the molecules depend on the temperature ${q("Tk")}, while the potential energies of interaction depend on the distances between the molecules, that is, on the volume ${q("Vg")}. Therefore the internal energy is a function of volume and temperature: ${q("Ui")} = ${q("Ui")}(${q("Vg")}, ${q("Tk")}). This relation is called the <b>caloric equation of state</b>.` },
    { t: "def", titlu: "Internal energy is a state quantity", h: `<p>The value of the internal energy is set by the state of the system (its volume and temperature) and does not depend on the states the system went through before. Internal energy is a <b>state quantity</b>.</p><p>The change in internal energy on going from state 1 to state 2 does not depend on the path: ${dU}<sub>12</sub> = ${sb("U", "2")} − ${sb("U", "1")}.</p><p>A process in which the final state coincides with the initial one is called a <b>cyclic process</b>. In a cyclic process ${dU} = 0.</p>` },
    { t: "fig", id: "t2stari", cap: "Along paths 1a2 and 1b2 the change in internal energy is the same.",
      pts: [
        { x: 23.6, y: 72.9, t: "State 1", d: "The parameters V₁ and T₁ determine the internal energy U₁.", k: ["s1"] },
        { x: 75.0, y: 27.1, t: "State 2", d: "The parameters V₂ and T₂ determine the internal energy U₂.", k: ["s2"] },
        { x: 48.6, y: 20.0, t: "Two different paths", d: "The gas can go from state 1 to state 2 along different paths, but ΔU = U₂ − U₁ is the same.", k: ["a", "b"] }
      ] },
    { t: "p", h: `In an <b>ideal gas</b> the molecules do not interact at a distance, so ${sb("E", "p")} = 0. The internal energy of an ideal gas depends only on temperature. This was established experimentally by James Joule.` },
    { t: "def", titlu: "Joule's law", h: `<p>At constant temperature the internal energy of an ideal gas does not depend on volume.</p>` },
    { t: "p", h: `The molecules of the noble gases (helium, neon, argon) consist of a single atom. They have only kinetic energy of translational motion, whose average value is ${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}. The internal energy of a <b>monatomic ideal gas</b> with ${q("Nm")} molecules is ${q("Ui")} = ${q("Nm")}${q("etr")} = ${fr("3", "2")}${q("Nm")}${q("kB")}${q("Tk")}. Since ${q("Nm")} = ${q("niu")}${q("NA")} and ${q("NA")}${q("kB")} = ${q("Rg")}, we obtain the formula below.` },
    { t: "fbox", titlu: "for the internal energy of a monatomic ideal gas", f: `${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = ${fr("3", "2")}${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, q: ["Ui", "niu", "Rg", "Tk"], forme: { Tk: `${q("Tk")} = ${fr(`2${q("Ui")}`, `3${q("niu")}${q("Rg")}`)}`, niu: `${q("niu")} = ${fr(`2${q("Ui")}`, `3${q("Rg")}${q("Tk")}`)}` }, nota: "Using the equation of state pV = νRT, the internal energy can also be written as U = (3/2)pV." },
    { t: "fbox", titlu: "for the change in internal energy of a monatomic ideal gas", f: `${dU} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")}`, q: ["Ui", "niu", "Rg", "Tk"], forme: {}, nota: "If the temperature rises, the internal energy increases; if the temperature does not change, ΔU = 0." },
    { t: "sim", nume: "energieGaz" },
    { t: "exemplu", enunt: "A monatomic ideal gas with a molecular concentration of 5·10²⁴&nbsp;m⁻³ occupies 2&nbsp;L at a temperature of 300&nbsp;K. What is the internal energy of the gas?",
      seDa: [`${q("nm")} = ${s("5", 24, "m⁻³")}`, `${q("Vg")} = 2&nbsp;L`, `${q("Tk")} = 300&nbsp;K`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`],
      pasi: [`${q("Ui")} = ${fr("3", "2")}${q("pg")}${q("Vg")}, and ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, `${q("Ui")} = ${fr("3", "2")}${q("nm")}${q("kB")}${q("Tk")}${q("Vg")} = 1.5 × 5${p10(24)} × 1.38${p10(-23)} × 300 × 2${p10(-3)}&nbsp;J = 62.1&nbsp;J`], r: `${q("Ui")} = 62.1&nbsp;J` },
    { t: "stop", q: "An ideal gas expands at constant temperature. What happens to its internal energy?",
      opt: ["It increases", "It decreases", "It stays the same", "It becomes zero"], c: 2,
      ex: "The internal energy of an ideal gas depends only on temperature (Joule's law), so it does not change at constant temperature.",
      indiciu: "Which quantity does the internal energy of an ideal gas depend on?" },
    { t: "ist", img: "img/savant-joule.webp", sursa: "Illustrative portrait", titlu: "James Prescott Joule (1818–1889)", h: "English physicist. He studied the heat released by an electric current and measured how much mechanical work is equivalent to a given quantity of heat. He showed experimentally that the internal energy of a rarefied gas does not depend on volume. The SI unit of energy is named after him." },
    { t: "ret", titlu: "Remember", h: `<p>${q("Ui")} = ${sb("E", "c")} + ${sb("E", "p")}; internal energy is a state quantity, and over a cycle ${dU} = 0.</p><p>Monatomic ideal gas: ${q("Ui")} = (3/2)${q("niu")}${q("Rg")}${q("Tk")} = (3/2)${q("pg")}${q("Vg")}; ${dU} = (3/2)${q("niu")}${q("Rg")}Δ${q("Tk")}.</p>` },
    { t: "marimi", lista: ["Ui", "niu", "Rg", "Tk", "pg", "Vg"] },
    { t: "concepte", lista: ["Internal energy", "caloric equation of state", "state quantity", "cyclic process", "Joule's law", "monatomic ideal gas"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the internal energy of a body consist of?", opt: ["The kinetic energy of the body as a whole", "The sum of the kinetic energies of the molecules and the potential energies of their interaction", "The potential energy of the body in the gravitational field", "The chemical energy of the fuel"], c: 1, ex: "Internal energy is linked to the motion and interaction of the molecules, not to the motion of the body as a whole." },
    { id: "q2", tip: "af", text: "The internal energy of an ideal gas depends on its volume.", c: false, ex: "False. The molecules of an ideal gas do not interact at a distance, so the internal energy depends only on temperature." },
    { id: "q3", tip: "comp", text: "The change in internal energy in a cyclic process equals ___ J.", num: true, c: [0], ex: "The system returns to its initial state, and internal energy is a state quantity: ΔU = 0." },
    { id: "q4", tip: "unic", text: "What is the internal energy of a monatomic ideal gas?", opt: ["U = (3/2)νRT", "U = νRT", "U = (5/2)νRT", "U = pV/2"], c: 0, ex: "Each molecule has an average energy of (3/2)kT, and Nk = νR." },
    { id: "q5", tip: "mult", text: "Which quantities does the internal energy of a given mass of real gas depend on?", opt: ["On temperature", "On volume", "On the shape of the vessel", "On the colour of the vessel"], c: [0, 1], ex: "U = U(V, T): the kinetic energy depends on T, the potential energy on the distances between the molecules, that is, on V." },
    { id: "q6", tip: "unic", text: "On going from state 1 to state 2 the internal energy changes by 150&nbsp;J, and from state 1 to state 3 by −60&nbsp;J. By how much does it change from state 2 to state 3?", opt: ["90 J", "−210 J", "210 J", "−90 J"], c: 1, ex: "U₃ − U₂ = (U₃ − U₁) − (U₂ − U₁) = −60 − 150 = −210 J." },
    { id: "q7", tip: "af", text: "Internal energy is a state quantity.", c: true, ex: "True: its value is set by the state of the system, not by the path taken." },
    { id: "q8", tip: "comp", text: "The internal energy of 2&nbsp;mol of helium at 300&nbsp;K is ___ J (R = 8.31&nbsp;J/(mol·K)).", num: true, c: [7479], ex: "U = 1.5 × 2 × 8.31 × 300 = 7479 J." },
    { id: "q9", tip: "pot", text: "Match the quantity with its property.", st: ["Sum of the kinetic energies of the molecules", "Sum of the potential energies of interaction", "Internal energy", "Change in internal energy over a cycle"], dr: ["It equals zero", "It depends on volume", "It depends on temperature", "It is the sum Ec + Ep"], c: [2, 1, 3, 0], ex: "Ec(T), Ep(V), U = Ec + Ep, and over a cycle ΔU = 0." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The temperature of 0.2&nbsp;mol of helium rises from 240&nbsp;K to 320&nbsp;K. Find the change in the internal energy of the helium.",
      cer: [{ l: dU, u: "J", v: 199.44 }], indiciu: "Helium is a monatomic gas: ΔU = (3/2)νRΔT.",
      rez: { seDa: [`${q("niu")} = 0.2&nbsp;mol`, `${sb("T", "1")} = 240&nbsp;K; ${sb("T", "2")} = 320&nbsp;K`], si: ["the data are in SI units"], pasi: [`Δ${q("Tk")} = 320 − 240 = 80&nbsp;K`, `${dU} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")} = 1.5 × 0.2 × 8.31 × 80&nbsp;J ≈ 199.4&nbsp;J`], r: `${dU} ≈ 199.4&nbsp;J` } },
    { id: "p2", nivel: 1, text: "When a system goes from state 1 to state 2 its internal energy changes by 700&nbsp;J, and from state 2 to state 3 by −180&nbsp;J. By how much does the internal energy change on going from state 3 to state 1?",
      cer: [{ l: `${dU}<sub>31</sub>`, u: "J", v: -520 }], indiciu: "Along the path 1 → 2 → 3 → 1 the system returns to its initial state, so the sum of the changes is zero.",
      rez: { seDa: [`${dU}<sub>12</sub> = 700&nbsp;J`, `${dU}<sub>23</sub> = −180&nbsp;J`], si: ["the data are in SI units"], pasi: [`${dU}<sub>12</sub> + ${dU}<sub>23</sub> + ${dU}<sub>31</sub> = 0`, `${dU}<sub>31</sub> = −(700 − 180)&nbsp;J = −520&nbsp;J`], r: `${dU}<sub>31</sub> = −520&nbsp;J` } },
    { id: "p3", nivel: 2, text: "A mass of neon occupies 3&nbsp;L at a pressure of 2·10⁵&nbsp;Pa. After an isobaric expansion its internal energy has increased by 1.2&nbsp;kJ. What volume does the neon occupy at the end?",
      cer: [{ l: sb("V", "2"), u: "L", v: 7 }], indiciu: "For a monatomic gas U = (3/2)pV; at constant pressure ΔU = (3/2)pΔV.",
      rez: { seDa: [`${sb("V", "1")} = 3&nbsp;L`, `${q("pg")} = ${s("2", 5, "Pa")}`, `${dU} = 1.2&nbsp;kJ`], si: [`${sb("V", "1")} = ${s("3", -3, "m³")}; ${dU} = 1200&nbsp;J`], pasi: [`${dU} = ${fr("3", "2")}${q("pg")}Δ${q("Vg")} ⇒ Δ${q("Vg")} = ${fr(`2${dU}`, `3${q("pg")}`)} = ${fr("2 × 1200", `3 × 2${p10(5)}`)}&nbsp;m³ = ${s("4", -3, "m³")}`, `${sb("V", "2")} = ${sb("V", "1")} + Δ${q("Vg")} = 3&nbsp;L + 4&nbsp;L = 7&nbsp;L`], r: `${sb("V", "2")} = 7&nbsp;L` } },
    { id: "p4", nivel: 2, text: "A 2500&nbsp;cm³ vessel contains a monatomic ideal gas at 300&nbsp;K. The internal energy of the gas is 1380&nbsp;J. Find the concentration of the molecules.",
      cer: [{ l: q("nm"), u: U(25, "m⁻³"), v: 8.89 }], indiciu: "U = (3/2)pV = (3/2)nkTV.",
      rez: { seDa: [`${q("Vg")} = 2500&nbsp;cm³`, `${q("Tk")} = 300&nbsp;K`, `${q("Ui")} = 1380&nbsp;J`], si: [`${q("Vg")} = ${s("2.5", -3, "m³")}`], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("nm")}${q("kB")}${q("Tk")}${q("Vg")} ⇒ ${q("nm")} = ${fr(`2${q("Ui")}`, `3${q("kB")}${q("Tk")}${q("Vg")}`)}`, `${q("nm")} = ${fr("2 × 1380", `3 × 1.38${p10(-23)} × 300 × 2.5${p10(-3)}`)}&nbsp;m⁻³ ≈ ${s("8.89", 25, "m⁻³")}`], r: `${q("nm")} ≈ ${s("8.9", 25, "m⁻³")}` } },
    { id: "p5", nivel: 3, text: "2&nbsp;kmol of a monatomic ideal gas are at 300&nbsp;K and 1&nbsp;MPa. In an isochoric process the internal energy of the gas decreased by 2.493&nbsp;MJ. Find the volume of the gas and its final temperature and pressure.",
      cer: [{ l: q("Vg"), u: "m³", v: 4.986, p: 1 }, { l: sb("T", "2"), u: "K", v: 200, p: 1 }, { l: sb("p", "2"), u: "kPa", v: 666.7, p: 1 }], indiciu: "The volume comes from the equation of state; ΔT from ΔU = (3/2)νRΔT; the pressure from the isochoric law.",
      rez: { seDa: [`${q("niu")} = 2&nbsp;kmol`, `${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = 1&nbsp;MPa`, `${dU} = −2.493&nbsp;MJ`], si: [`${q("niu")} = 2000&nbsp;mol; ${sb("p", "1")} = ${s("1", 6, "Pa")}; ${dU} = ${s("−2.493", 6, "J")}`], pasi: [`${q("Vg")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "1")}`, sb("p", "1"))} = ${fr("2000 × 8.31 × 300", `10<sup>6</sup>`)}&nbsp;m³ ≈ 4.99&nbsp;m³`, `Δ${q("Tk")} = ${fr(`2${dU}`, `3${q("niu")}${q("Rg")}`)} = ${fr(`2 × (−2.493${p10(6)})`, "3 × 2000 × 8.31")}&nbsp;K = −100&nbsp;K ⇒ ${sb("T", "2")} = 200&nbsp;K`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 1000 × ${fr("200", "300")}&nbsp;kPa ≈ 666.7&nbsp;kPa`], r: `${q("Vg")} ≈ 5&nbsp;m³; ${sb("T", "2")} = 200&nbsp;K; ${sb("p", "2")} ≈ 667&nbsp;kPa` } },
    { id: "p6", nivel: 3, text: "A 10&nbsp;L vessel contains helium at a pressure of 2·10⁵&nbsp;Pa. Find the internal energy of the helium. What does it become if half of the gas is released and the temperature stays the same?",
      cer: [{ l: sb("U", "1"), u: "J", v: 3000 }, { l: sb("U", "2"), u: "J", v: 1500 }], indiciu: "U = (3/2)pV; at the same temperature the internal energy is proportional to the amount of substance.",
      rez: { seDa: [`${q("Vg")} = 10&nbsp;L`, `${q("pg")} = ${s("2", 5, "Pa")}`, `${sb("ν", "2")} = ${sb("ν", "1")}/2; ${q("Tk")} = const`], si: [`${q("Vg")} = 0.01&nbsp;m³`], pasi: [`${sb("U", "1")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1.5 × 2${p10(5)} × 0.01&nbsp;J = 3000&nbsp;J`, `${sb("U", "2")} = ${fr("3", "2")}${sb("ν", "2")}${q("Rg")}${q("Tk")} = ${fr(sb("U", "1"), "2")} = 1500&nbsp;J`], r: `${sb("U", "1")} = 3000&nbsp;J; ${sb("U", "2")} = 1500&nbsp;J` } }
  ]
};

/* ===================== 2.2 ===================== */
T["2-2"] = {
  intro: "Steam lifts the lid of a pot, and hot gases push the piston of an engine. You will learn how the work done by a gas is calculated, how it is read from a graph and why it depends on the path by which the gas goes from one state to another.",
  invata: [
    { t: "p", h: `Under the locked piston of a cylinder there is air at high pressure, and a few bodies lie on the piston. We release the piston: the air expands and lifts the piston together with the bodies. The gas has done mechanical work at the expense of its internal energy, and the potential energy of the lifted bodies has increased.` },
    { t: "fig", id: "t2piston", cap: "The pressure force of the gas moves the piston by Δh.",
      pts: [
        { x: 30.6, y: 49.6, t: "The gas", d: "The gas pushes on the piston with the pressure force F = pS.", k: ["g"] },
        { x: 30.6, y: 18.0, t: "The pressure force", d: "The force points in the direction of the piston's displacement during expansion, so its work is positive.", k: ["f"] },
        { x: 52.8, y: 32.0, t: "The displacement Δh", d: "For a small displacement the pressure stays practically constant. The volume increases by ΔV = SΔh.", k: ["dh"] },
        { x: 80.6, y: 40.0, t: "The p(V) graph", d: "The work ΔL = pΔV is the area of the narrow strip under the graph.", k: ["gr"] }
      ] },
    { t: "p", h: `Assume that the piston moves very little, by Δh, so that the pressure stays practically the same. The pressure force is ${sb("F", "p")} = ${q("pg")}<i>S</i>, and its work is Δ${q("Lgz")} = ${q("pg")}<i>S</i>Δ<i>h</i>. The product <i>S</i>Δ<i>h</i> is the change in volume, Δ${q("Vg")}. The work calculated for such a small displacement is called <b>elementary work</b>.` },
    { t: "fbox", titlu: "for the elementary work of a gas", f: `Δ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}`, q: ["Lgz", "pg", "Vg"], forme: { pg: `${q("pg")} = ${fr(`Δ${q("Lgz")}`, `Δ${q("Vg")}`)}` }, nota: "During expansion (ΔV > 0) the work of the gas is positive: the gas does work on the surroundings. During compression (ΔV < 0) the work of the gas is negative." },
    { t: "def", titlu: "Work of the external forces", h: `<p>The piston pushes on the gas with a force equal in magnitude and opposite in direction to the pressure force (law of action and reaction). That is why the work ${q("Lpr")} done on the gas by the external bodies is equal in magnitude to the work of the gas but has the opposite sign:</p><p style="text-align:center">${q("Lpr")} = −${q("Lgz")}</p><p>During compression the gas does negative work, and the external forces do positive work.</p>` },
    { t: "p", h: `A gas does work only if its volume changes. In an isochoric process (Δ${q("Vg")} = 0) the work of the gas is zero. In an isobaric process the pressure is constant, so the work is easy to calculate.` },
    { t: "fbox", titlu: "for the work of a gas at constant pressure", f: `${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = ${q("niu")}${q("Rg")}Δ${q("Tk")}`, q: ["Lgz", "pg", "Vg", "niu", "Rg", "Tk"], forme: {}, nota: "The second form follows from the equation of state: pV₁ = νRT₁ and pV₂ = νRT₂." },
    { t: "def", titlu: "Graphical meaning of work", h: `<p>In the coordinates ${q("pg")}, ${q("Vg")} the work of the gas is numerically equal to the <b>area of the figure under the graph</b>. At constant pressure this is the area of a rectangle. When the pressure varies, we split the change in volume into small parts; the work on each part is the area of a narrow strip, and the total work is the sum of these areas.</p>` },
    { t: "fig", id: "t2arie", cap: "The work of the gas is the area under the graph: at constant pressure (a) and at varying pressure (b).",
      pts: [
        { x: 25.0, y: 50.0, t: "Constant pressure", d: "The work L = p(V₂ − V₁) is the area of the rectangle under the isobar.", k: ["a"] },
        { x: 72.2, y: 55.0, t: "Varying pressure", d: "The area under the curve is obtained by adding up the areas of the narrow strips pᵢΔVᵢ.", k: ["b"] },
        { x: 70.0, y: 78.0, t: "A narrow strip", d: "Over a small interval ΔVᵢ the pressure pᵢ is practically constant.", k: ["f"] }
      ] },
    { t: "sim", nume: "lucruGaz" },
    { t: "def", titlu: "The work of a gas is a process quantity", h: `<p>A gas can go from state 1 to state 2 along different paths. The areas under the graphs are different, so the work done is different too. Quantities that depend on the path taken are called <b>process quantities</b>. The work of a gas is a process quantity.</p>` },
    { t: "fig", id: "t2drumuri", cap: "Along path 1a2 the gas does more work than along path 1b2.",
      pts: [
        { x: 38.9, y: 25.7, t: "Path 1a2", d: "Expansion at high pressure, then isochoric cooling: the area under the graph is large.", k: ["a"] },
        { x: 64.0, y: 72.0, t: "Path 1b2", d: "Isochoric cooling, then expansion at low pressure: the area is smaller.", k: ["b"] }
      ] },
    { t: "p", h: `In a <b>cyclic process</b> the work of the gas equals the area enclosed by the graph. If the cycle runs clockwise, the expansion happens at higher pressures than the compression, and the work over the cycle is positive. If the cycle runs anticlockwise, the work over the cycle is negative. The fact that the work over a cycle is not zero is what makes heat engines possible.` },
    { t: "fig", id: "t2ciclu", cap: "The work over a cycle is the area enclosed by the graph: positive clockwise (a), negative anticlockwise (b).",
      pts: [
        { x: 25.0, y: 46.0, t: "Clockwise", d: "The work during expansion (abc) is greater than the work during compression (cda): L > 0.", k: ["a"] },
        { x: 75.0, y: 46.0, t: "Anticlockwise", d: "The expansion happens along the lower curve, so the work over the cycle is negative: L < 0.", k: ["b"] }
      ] },
    { t: "exemplu", enunt: "5&nbsp;mol of an ideal gas go through a cycle made of two isobars and two isochores: 1→2 isochoric heating, 2→3 isobaric expansion, 3→4 isochoric cooling, 4→1 isobaric compression. States 2 and 4 lie on the same isotherm, and the temperatures in states 1 and 3 are 320&nbsp;K and 500&nbsp;K. Calculate the work of the gas over the cycle.",
      seDa: [`${q("niu")} = 5&nbsp;mol`, `${sb("T", "1")} = 320&nbsp;K; ${sb("T", "3")} = 500&nbsp;K`, `${sb("T", "2")} = ${sb("T", "4")}`], si: ["the data are in SI units"],
      pasi: [`${q("Lgz")} = (${sb("p", "2")} − ${sb("p", "1")})(${sb("V", "4")} − ${sb("V", "1")}); from the isochore 1→2 and the isobar 4→1: ${sb("p", "2")} − ${sb("p", "1")} = ${sb("p", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}, ${sb("V", "4")} − ${sb("V", "1")} = ${sb("V", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}`, `With ${sb("p", "1")}${sb("V", "1")} = ${q("niu")}${q("Rg")}${sb("T", "1")}: ${q("Lgz")} = ${fr(`${q("niu")}${q("Rg")}(${sb("T", "2")} − ${sb("T", "1")})<sup>2</sup>`, sb("T", "1"))}`, `Multiplying the equations of the isochores: ${sb("T", "2")}<sup>2</sup> = ${sb("T", "1")}${sb("T", "3")} ⇒ ${sb("T", "2")} = ${rad("320 × 500")}&nbsp;K = 400&nbsp;K`, `${q("Lgz")} = ${fr("5 × 8.31 × 80<sup>2</sup>", "320")}&nbsp;J = 831&nbsp;J`], r: `${q("Lgz")} = 831&nbsp;J` },
    { t: "stop", q: "In which process does the gas do no mechanical work?",
      opt: ["Isobaric", "Isothermal", "Isochoric", "None of them"], c: 2,
      ex: "At constant volume ΔV = 0, so L = pΔV = 0.",
      indiciu: "The work of a gas is linked to the change in volume." },
    { t: "ret", titlu: "Remember", h: `<p>Δ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}; at constant pressure ${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = ${q("niu")}${q("Rg")}Δ${q("Tk")}; ${q("Lpr")} = −${q("Lgz")}.</p><p>The work is the area under the p(V) graph and depends on the path. Over a cycle the work is the area enclosed by the graph: positive clockwise, negative anticlockwise.</p>` },
    { t: "marimi", lista: ["Lgz", "Lpr", "pg", "Vg"] },
    { t: "concepte", lista: ["elementary work", "Graphical meaning of work", "area of the figure under the graph", "process quantities", "cyclic process"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the sign of the work of a gas during compression?", opt: ["Positive", "Negative", "Zero", "It depends on temperature"], c: 1, ex: "During compression ΔV < 0, so L = pΔV < 0." },
    { id: "q2", tip: "af", text: "In an isochoric process the gas does no mechanical work.", c: true, ex: "True: ΔV = 0, so L = 0." },
    { id: "q3", tip: "comp", text: "At a pressure of 100&nbsp;kPa a gas expands from 2&nbsp;L to 5&nbsp;L. The work of the gas is ___ J.", num: true, c: [300], ex: "L = pΔV = 10⁵ × 3·10⁻³ J = 300 J." },
    { id: "q4", tip: "unic", text: "How is the work of a gas found from the graph of pressure versus volume?", opt: ["From the slope of the graph", "From the area under the graph", "From the ordinate of the final point", "From the length of the graph"], c: 1, ex: "The work is numerically equal to the area of the figure under the graph." },
    { id: "q5", tip: "af", text: "The work of a gas is a state quantity.", c: false, ex: "False. The work depends on the path by which the gas goes from one state to another: it is a process quantity." },
    { id: "q6", tip: "unic", text: "A cycle in the p, V coordinates runs clockwise. What is the sign of the work of the gas over the cycle?", opt: ["Positive", "Negative", "Zero", "It depends on the gas"], c: 0, ex: "The expansion happens at higher pressures than the compression, so the total work is positive." },
    { id: "q7", tip: "unic", text: "How are the work of the gas L and the work L′ of the external forces on the gas related?", opt: ["L′ = L", "L′ = −L", "L′ = 2L", "L′ = 0"], c: 1, ex: "The forces are equal and opposite, and the displacement is the same: L′ = −L." },
    { id: "q8", tip: "comp", text: "One mole of an ideal gas is heated isobarically by 1&nbsp;K. The work of the gas is ___ J.", num: true, c: [8.31], ex: "L = νRΔT = 1 × 8.31 × 1 J. This is the physical meaning of the constant R." },
    { id: "q9", tip: "pot", text: "Match the process with the work of the gas.", st: ["Isobaric", "Isochoric", "Expansion", "Compression"], dr: ["L < 0", "L = 0", "L = p(V₂ − V₁)", "L > 0"], c: [2, 1, 3, 0], ex: "At constant volume L = 0; during expansion L > 0, during compression L < 0." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An ideal gas is compressed at a constant pressure of 400&nbsp;kPa, and its volume decreases from 5&nbsp;L to 2&nbsp;L. Find the work done by the gas.",
      cer: [{ l: q("Lgz"), u: "J", v: -1200 }], indiciu: "L = p(V₂ − V₁); during compression the work is negative.",
      rez: { seDa: [`${q("pg")} = 400&nbsp;kPa`, `${sb("V", "1")} = 5&nbsp;L; ${sb("V", "2")} = 2&nbsp;L`], si: [`${q("pg")} = ${s("4", 5, "Pa")}; Δ${q("Vg")} = ${s("−3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = 4${p10(5)} × (−3${p10(-3)})&nbsp;J = −1200&nbsp;J`], r: `${q("Lgz")} = −1.2&nbsp;kJ` } },
    { id: "p2", nivel: 1, text: "The gas in a container expands at normal atmospheric pressure (10⁵&nbsp;Pa) and does 200&nbsp;J of work. The initial volume was 3&nbsp;dm³. What is the final volume?",
      cer: [{ l: sb("V", "2"), u: "dm³", v: 5 }], indiciu: "ΔV = L/p.",
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Lgz")} = 200&nbsp;J`, `${sb("V", "1")} = 3&nbsp;dm³`], si: [`${sb("V", "1")} = ${s("3", -3, "m³")}`], pasi: [`Δ${q("Vg")} = ${fr(q("Lgz"), q("pg"))} = ${fr("200", `10<sup>5</sup>`)}&nbsp;m³ = ${s("2", -3, "m³")}`, `${sb("V", "2")} = 3&nbsp;dm³ + 2&nbsp;dm³ = 5&nbsp;dm³`], r: `${sb("V", "2")} = 5&nbsp;dm³` } },
    { id: "p3", nivel: 2, text: "50&nbsp;mol of an ideal gas, heated at constant pressure up to 227&nbsp;°C, did 83.1&nbsp;kJ of work. What was the initial temperature of the gas?",
      cer: [{ l: sb("t", "1"), u: "°C", v: 27 }], indiciu: "At constant pressure L = νRΔT.",
      rez: { seDa: [`${q("niu")} = 50&nbsp;mol`, `${sb("t", "2")} = 227&nbsp;°C`, `${q("Lgz")} = 83.1&nbsp;kJ`], si: [`${sb("T", "2")} = 500&nbsp;K; ${q("Lgz")} = 83&nbsp;100&nbsp;J`], pasi: [`Δ${q("Tk")} = ${fr(q("Lgz"), `${q("niu")}${q("Rg")}`)} = ${fr("83 100", "50 × 8.31")}&nbsp;K = 200&nbsp;K`, `${sb("T", "1")} = 500 − 200 = 300&nbsp;K ⇒ ${sb("t", "1")} = 27&nbsp;°C`], r: `${sb("t", "1")} = 27&nbsp;°C` } },
    { id: "p4", nivel: 2, text: "A gas goes from a state with 160&nbsp;kPa and 3&nbsp;L to a state with 120&nbsp;kPa and 7&nbsp;L. On the p, V diagram the process is a straight-line segment. Find the work of the gas.",
      cer: [{ l: q("Lgz"), u: "J", v: 560 }], indiciu: "The area under the segment is the area of a trapezium.",
      rez: { seDa: [`${sb("p", "1")} = 160&nbsp;kPa; ${sb("V", "1")} = 3&nbsp;L`, `${sb("p", "2")} = 120&nbsp;kPa; ${sb("V", "2")} = 7&nbsp;L`], si: [`Δ${q("Vg")} = ${s("4", -3, "m³")}`], pasi: [`${q("Lgz")} = ${fr(`${sb("p", "1")} + ${sb("p", "2")}`, "2")}(${sb("V", "2")} − ${sb("V", "1")}) = ${fr(`(160 + 120)${p10(3)}`, "2")} × 4${p10(-3)}&nbsp;J = 560&nbsp;J`], r: `${q("Lgz")} = 560&nbsp;J` } },
    { id: "p5", nivel: 3, text: "One mole of an ideal gas expands at constant pressure, and its volume increases 4 times. The initial temperature is 300&nbsp;K. Find the work done by the gas.",
      cer: [{ l: q("Lgz"), u: "J", v: 7479 }], indiciu: "At constant pressure V/T = const, so the temperature also rises 4 times.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol`, `${sb("V", "2")} = 4${sb("V", "1")}`, `${sb("T", "1")} = 300&nbsp;K`], si: ["the data are in SI units"], pasi: [`${sb("T", "2")} = 4${sb("T", "1")} = 1200&nbsp;K`, `${q("Lgz")} = ${q("niu")}${q("Rg")}(${sb("T", "2")} − ${sb("T", "1")}) = 1 × 8.31 × 900&nbsp;J = 7479&nbsp;J`], r: `${q("Lgz")} ≈ 7.48&nbsp;kJ` } },
    { id: "p6", nivel: 3, text: "A gas goes from state 1 (2·10⁵&nbsp;Pa; 0.1&nbsp;m³) to state 2 (10⁵&nbsp;Pa; 0.4&nbsp;m³) along two paths: a) isobaric expansion at 2·10⁵&nbsp;Pa up to 0.4&nbsp;m³, then isochoric cooling; b) isochoric cooling down to 10⁵&nbsp;Pa, then isobaric expansion. Calculate the work of the gas along each path.",
      cer: [{ l: sb("L", "a"), u: "kJ", v: 60 }, { l: sb("L", "b"), u: "kJ", v: 30 }], indiciu: "On the isochoric parts the work is zero.",
      rez: { seDa: [`${sb("p", "1")} = ${s("2", 5, "Pa")}; ${sb("V", "1")} = 0.1&nbsp;m³`, `${sb("p", "2")} = ${s("1", 5, "Pa")}; ${sb("V", "2")} = 0.4&nbsp;m³`], si: ["the data are in SI units"], pasi: [`a) ${sb("L", "a")} = ${sb("p", "1")}(${sb("V", "2")} − ${sb("V", "1")}) = 2${p10(5)} × 0.3&nbsp;J = 60&nbsp;kJ`, `b) ${sb("L", "b")} = ${sb("p", "2")}(${sb("V", "2")} − ${sb("V", "1")}) = 10<sup>5</sup> × 0.3&nbsp;J = 30&nbsp;kJ`], r: `${sb("L", "a")} = 60&nbsp;kJ; ${sb("L", "b")} = 30&nbsp;kJ: the work depends on the path` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "You put a cold spoon into hot tea: the spoon warms up and the tea cools a little. You will learn how energy passes from one body to another through heat exchange and which quantities describe how hard it is to heat a substance.",
  invata: [
    { t: "p", h: `A hot solid body A is placed in a colder liquid B. At the contact surface the molecules of the solid, which have larger kinetic energies, collide with the molecules of the liquid and give them part of their energy. In this way part of the internal energy of the solid passes into the internal energy of the liquid.` },
    { t: "fig", id: "t2schimb", cap: "The hot body gives energy to the colder liquid through collisions of molecules.",
      pts: [
        { x: 50.0, y: 50.0, t: "The hot body A", d: "Its molecules have a larger average kinetic energy, so its temperature is higher.", k: ["a"] },
        { x: 22.2, y: 67.0, t: "The cold liquid B", d: "The molecules of the liquid gain energy in collisions, and the temperature of the liquid rises.", k: ["b"] },
        { x: 77.8, y: 32.0, t: "Energy transfer", d: "Energy passes from the hot body to the cold one until the temperatures become equal.", k: ["q"] }
      ] },
    { t: "def", titlu: "Heat exchange", h: `<p>The transfer of internal energy from one body to another without doing mechanical work is called <b>heat exchange</b>. The energy transferred in this way is called the <b>quantity of heat</b> ${q("Qc")} and is measured in joules.</p><p>Heat exchange takes place only between bodies at different temperatures and stops when they reach thermal equilibrium.</p>` },
    { t: "p", h: `So there are two ways to change internal energy: <b>doing work</b> and <b>heat exchange</b>. When work is done, the energy of the random motion of the gas molecules passes into the energy of the ordered motion of the piston (or the other way round). In heat exchange, the energy of the random motion of the molecules of one body passes again into energy of random motion, that of the molecules of another body.` },
    { t: "def", titlu: "Sign convention", h: `<p>Heat received by the system is taken as positive (${q("Qc")} > 0), and heat given away as negative (${q("Qc")} < 0). If over a cycle the system receives in total ${sb("Q", "1")} and gives away in total an amount of heat of magnitude ${sb("Q", "2")}, the heat exchanged over the cycle is ${sb("Q", "cycle")} = ${sb("Q", "1")} − ${sb("Q", "2")}.</p><p>An old unit of heat is the calorie: 1&nbsp;cal ≈ 4.19&nbsp;J. It is still used on food labels.</p>` },
    { t: "fbox", titlu: "for the specific heat capacity", f: `${q("cs")} = ${fr(q("Qc"), `${q("m")}Δ${q("Tk")}`)}, &nbsp; ${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")}`, q: ["cs", "Qc", "m", "Tk"], forme: { m: `${q("m")} = ${fr(q("Qc"), `${q("cs")}Δ${q("Tk")}`)}` }, nota: "The specific heat capacity is numerically equal to the heat needed to warm 1 kg of a substance by 1 K. For water c = 4200 J/(kg·K)." },
    { t: "fbox", titlu: "for the molar heat capacity", f: `${q("CM")} = ${fr(q("Qc"), `${q("niu")}Δ${q("Tk")}`)} = ${q("cs")}${q("Mm")}, &nbsp; ${q("Qc")} = ${q("niu")}${q("CM")}Δ${q("Tk")}`, q: ["CM", "Qc", "niu", "Tk", "cs", "Mm"], forme: {}, nota: "The molar heat capacity is numerically equal to the heat needed to warm 1 mol of a substance by 1 K. For gases it is more convenient than the specific heat capacity." },
    { t: "fbox", titlu: "for the heat capacity of a body", f: `${q("Cc")} = ${fr(q("Qc"), `Δ${q("Tk")}`)} = ${q("m")}${q("cs")} = ${q("niu")}${q("CM")}`, q: ["Cc", "Qc", "Tk"], forme: {}, nota: "Specific heat capacity, molar heat capacity and heat capacity are called caloric coefficients." },
    { t: "p", h: `The quantities ${q("cs")}, ${q("CM")} and ${q("Cc")} are called <b>caloric coefficients</b>. The specific heat capacity is the heat capacity of 1&nbsp;kg of substance, and the molar heat capacity is the heat capacity of one mole.` },
    { t: "sim", nume: "incalzire" },
    { t: "exemplu", enunt: "What quantity of heat is needed to warm 2&nbsp;kg of water from 20&nbsp;°C to 100&nbsp;°C? The specific heat capacity of water is 4200&nbsp;J/(kg·K).",
      seDa: [`${q("m")} = 2&nbsp;kg`, `${sb("t", "1")} = 20&nbsp;°C; ${sb("t", "2")} = 100&nbsp;°C`, `${q("cs")} = 4200&nbsp;J/(kg·K)`], si: ["Δt = ΔT = 80 K"],
      pasi: [`${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = 2 × 4200 × 80&nbsp;J = 672&nbsp;000&nbsp;J`], r: `${q("Qc")} = 672&nbsp;kJ` },
    { t: "stop", q: "Two bodies at the same temperature but with different masses are put in contact. What happens?",
      opt: ["Heat passes from the heavier body to the lighter one", "Heat passes from the lighter body to the heavier one", "No heat exchange takes place", "Both bodies warm up"], c: 2,
      ex: "Heat exchange takes place only between bodies at different temperatures.",
      indiciu: "What must be different for energy to pass from one body to another?" },
    { t: "ret", titlu: "Remember", h: `<p>Internal energy changes through mechanical work or through heat exchange. Heat received is positive, heat given away is negative.</p><p>${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = ${q("niu")}${q("CM")}Δ${q("Tk")} = ${q("Cc")}Δ${q("Tk")}; ${q("CM")} = ${q("cs")}${q("Mm")}; ${q("Cc")} = ${q("m")}${q("cs")}.</p>` },
    { t: "marimi", lista: ["Qc", "cs", "CM", "Cc", "m", "niu", "Mm"] },
    { t: "concepte", lista: ["heat exchange", "quantity of heat", "doing work", "Sign convention", "caloric coefficients"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "When does heat exchange take place between two bodies in contact?", opt: ["When their masses are different", "When their temperatures are different", "When their volumes are different", "Always"], c: 1, ex: "Heat passes from the body at higher temperature to the body at lower temperature." },
    { id: "q2", tip: "af", text: "The quantity of heat given away by a body is taken as negative.", c: true, ex: "True: heat received is positive, heat given away is negative." },
    { id: "q3", tip: "comp", text: "To warm 2&nbsp;kg of water (c = 4200&nbsp;J/(kg·K)) by 10&nbsp;K you need ___ kJ.", num: true, c: [84], ex: "Q = mcΔT = 2 × 4200 × 10 J = 84 000 J." },
    { id: "q4", tip: "unic", text: "What is the unit of molar heat capacity?", opt: ["J/(kg·K)", "J/(mol·K)", "J/K", "J/kg"], c: 1, ex: "CM = Q/(νΔT), so it is measured in J/(mol·K)." },
    { id: "q5", tip: "unic", text: "How are the molar and the specific heat capacity related?", opt: ["CM = c/M", "CM = cM", "CM = c + M", "CM = cν"], c: 1, ex: "Q = mcΔT = νCMΔT and m = νM, so CM = cM." },
    { id: "q6", tip: "mult", text: "In which ways can the internal energy of a system change?", opt: ["By doing mechanical work", "By heat exchange", "By changing the speed of the body as a whole", "By raising the body to a height"], c: [0, 1], ex: "The speed and height of the body as a whole change its mechanical energy, not its internal energy." },
    { id: "q7", tip: "af", text: "In heat exchange the energy of the ordered motion of one body passes into the energy of the random motion of the molecules of another body.", c: false, ex: "False. In heat exchange the energy of random motion passes again into energy of random motion; ordered motion is converted when work is done." },
    { id: "q8", tip: "comp", text: "The heat capacity of a 3&nbsp;kg aluminium body (c = 900&nbsp;J/(kg·K)) is ___ J/K.", num: true, c: [2700], ex: "C = mc = 3 × 900 J/K = 2700 J/K." },
    { id: "q9", tip: "pot", text: "Match the quantity with its SI unit.", st: ["Specific heat capacity", "Molar heat capacity", "Heat capacity", "Quantity of heat"], dr: ["J", "J/K", "J/(mol·K)", "J/(kg·K)"], c: [3, 2, 1, 0], ex: "c = Q/(mΔT), CM = Q/(νΔT), C = Q/ΔT, and Q is measured in joules." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Calculate the molar heat capacity of water and the heat capacity of 5&nbsp;kmol of water. The specific heat capacity of water is 4.2&nbsp;kJ/(kg·K), and its molar mass 0.018&nbsp;kg/mol.",
      cer: [{ l: q("CM"), u: "J/(mol·K)", v: 75.6 }, { l: q("Cc"), u: "kJ/K", v: 378 }], indiciu: "CM = cM; C = νCM.",
      rez: { seDa: [`${q("cs")} = 4.2&nbsp;kJ/(kg·K)`, `${q("Mm")} = 0.018&nbsp;kg/mol`, `${q("niu")} = 5&nbsp;kmol`], si: [`${q("cs")} = 4200&nbsp;J/(kg·K); ${q("niu")} = 5000&nbsp;mol`], pasi: [`${q("CM")} = ${q("cs")}${q("Mm")} = 4200 × 0.018&nbsp;J/(mol·K) = 75.6&nbsp;J/(mol·K)`, `${q("Cc")} = ${q("niu")}${q("CM")} = 5000 × 75.6&nbsp;J/K = 378&nbsp;000&nbsp;J/K`], r: `${q("CM")} = 75.6&nbsp;J/(mol·K); ${q("Cc")} = 378&nbsp;kJ/K` } },
    { id: "p2", nivel: 1, text: "2&nbsp;mol of a monatomic ideal gas received 4986&nbsp;J isochorically, and its temperature rose by 200&nbsp;K. Find the molar heat capacity of the gas under these conditions.",
      cer: [{ l: q("CM"), u: "J/(mol·K)", v: 12.465 }], indiciu: "CM = Q/(νΔT).",
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `${q("Qc")} = 4986&nbsp;J`, `Δ${q("Tk")} = 200&nbsp;K`], si: ["the data are in SI units"], pasi: [`${q("CM")} = ${fr(q("Qc"), `${q("niu")}Δ${q("Tk")}`)} = ${fr("4986", "2 × 200")}&nbsp;J/(mol·K) ≈ 12.47&nbsp;J/(mol·K)`], r: `${q("CM")} ≈ 12.5&nbsp;J/(mol·K)` } },
    { id: "p3", nivel: 2, text: "An aluminium body with a mass of 1.5&nbsp;kg received 68.7&nbsp;kJ. Up to what temperature did it warm, if the initial temperature was 23&nbsp;°C? (c = 900&nbsp;J/(kg·K).)",
      cer: [{ l: sb("t", "2"), u: "°C", v: 73.9 }], indiciu: "Δt = Q/(mc).",
      rez: { seDa: [`${q("m")} = 1.5&nbsp;kg`, `${q("Qc")} = 68.7&nbsp;kJ`, `${sb("t", "1")} = 23&nbsp;°C`, `${q("cs")} = 900&nbsp;J/(kg·K)`], si: [`${q("Qc")} = 68&nbsp;700&nbsp;J`], pasi: [`Δ${q("tg")} = ${fr(q("Qc"), `${q("m")}${q("cs")}`)} = ${fr("68 700", "1.5 × 900")}&nbsp;°C ≈ 50.9&nbsp;°C`, `${sb("t", "2")} = 23 + 50.9 ≈ 73.9&nbsp;°C`], r: `${sb("t", "2")} ≈ 74&nbsp;°C` } },
    { id: "p4", nivel: 2, text: "Constantan is an alloy containing, by mass, 55% copper and 45% nickel. The specific heat capacities of copper and nickel are 380&nbsp;J/(kg·K) and 460&nbsp;J/(kg·K). Find the specific heat capacity of constantan.",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 416 }], indiciu: "The heat capacity of 1 kg of alloy is the sum of the heat capacities of the two metals.",
      rez: { seDa: [`${sb("c", "Cu")} = 380&nbsp;J/(kg·K); 55%`, `${sb("c", "Ni")} = 460&nbsp;J/(kg·K); 45%`], si: ["we take 1 kg of alloy"], pasi: [`${q("cs")} = 0.55 × 380 + 0.45 × 460 = 209 + 207 = 416&nbsp;J/(kg·K)`], r: `${q("cs")} = 416&nbsp;J/(kg·K)` } },
    { id: "p5", nivel: 2, text: "A copper body with a mass of 0.5&nbsp;kg (c = 380&nbsp;J/(kg·K)) gives away 7.6&nbsp;kJ as it cools. Find the heat capacity of the body and by how much its temperature dropped.",
      cer: [{ l: q("Cc"), u: "J/K", v: 190 }, { l: `Δ${q("tg")}`, u: "°C", v: 40 }], indiciu: "C = mc; Δt = |Q|/C.",
      rez: { seDa: [`${q("m")} = 0.5&nbsp;kg`, `${q("cs")} = 380&nbsp;J/(kg·K)`, `${q("Qc")} = −7.6&nbsp;kJ`], si: [`|${q("Qc")}| = 7600&nbsp;J`], pasi: [`${q("Cc")} = ${q("m")}${q("cs")} = 0.5 × 380&nbsp;J/K = 190&nbsp;J/K`, `Δ${q("tg")} = ${fr(`|${q("Qc")}|`, q("Cc"))} = ${fr("7600", "190")}&nbsp;°C = 40&nbsp;°C`], r: `${q("Cc")} = 190&nbsp;J/K; the temperature dropped by 40&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "An aluminium vessel with a mass of 0.3&nbsp;kg (c = 900&nbsp;J/(kg·K)) contains 1&nbsp;kg of water (c = 4200&nbsp;J/(kg·K)). Find the heat capacity of the system and the heat needed to warm it from 20&nbsp;°C to 70&nbsp;°C.",
      cer: [{ l: q("Cc"), u: "J/K", v: 4470 }, { l: q("Qc"), u: "kJ", v: 223.5 }], indiciu: "The heat capacity of the system is the sum of the heat capacities of the bodies.",
      rez: { seDa: [`${sb("m", "1")} = 0.3&nbsp;kg; ${sb("c", "1")} = 900&nbsp;J/(kg·K)`, `${sb("m", "2")} = 1&nbsp;kg; ${sb("c", "2")} = 4200&nbsp;J/(kg·K)`, `Δ${q("tg")} = 50&nbsp;°C`], si: ["Δt = ΔT = 50 K"], pasi: [`${q("Cc")} = ${sb("m", "1")}${sb("c", "1")} + ${sb("m", "2")}${sb("c", "2")} = 270 + 4200 = 4470&nbsp;J/K`, `${q("Qc")} = ${q("Cc")}Δ${q("Tk")} = 4470 × 50&nbsp;J = 223&nbsp;500&nbsp;J`], r: `${q("Cc")} = 4470&nbsp;J/K; ${q("Qc")} = 223.5&nbsp;kJ` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "In winter you rub your hands to warm up, and a bicycle pump gets hot when you inflate a tyre. You will learn the law that links heat, work and internal energy, and what happens to the energy in each simple process of an ideal gas.",
  invata: [
    { t: "p", h: `When friction forces act on bodies, their mechanical energy decreases, but the bodies warm up: their internal energy increases. This is how people made fire as far back as antiquity. The laws of these conversions were established in the 1840s by Julius Robert Mayer, James Joule and Hermann Helmholtz. They make up the law of conservation and transformation of energy for thermal phenomena.` },
    { t: "def", titlu: "The first law of thermodynamics", h: `<p>The internal energy of a system changes only through exchange of energy with the surrounding bodies: through heat exchange and through work. The change in internal energy equals the heat received plus the work done on the system by the external bodies: Δ${q("Ui")} = ${q("Qc")} + ${q("Lpr")}.</p><p>Since ${q("Lpr")} = −${q("Lgz")}, the law is also written as: <b>the quantity of heat received by a system equals the sum of the change in its internal energy and the work done by the system</b> on the external bodies.</p>` },
    { t: "fbox", titlu: "for the first law of thermodynamics", f: `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}`, q: ["Qc", "Ui", "Lgz"], forme: { Ui: `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")}`, Lgz: `${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")}` }, nota: "ΔU does not depend on the path, but L does; so Q is a process quantity too." },
    { t: "p", h: `In a <b>cyclic process</b> Δ${q("Ui")} = 0, and the heat exchanged is ${sb("Q", "1")} − ${sb("Q", "2")}. It follows that the work of the system over a cycle equals the difference between the heat received and the magnitude of the heat given away: ${sb("L", "cycle")} = ${sb("Q", "1")} − ${sb("Q", "2")}.` },
    { t: "ist", img: "img/savant-mayer.webp", sursa: "19th-century photograph", titlu: "Julius Robert Mayer (1814–1878)", h: "German physician and physicist. As a ship's doctor he noticed that sailors' blood had a different colour in the tropics than in the north and suspected a link between heat and mechanical work. He determined the mechanical equivalent of heat, established the relation between the molar heat capacities of gases at constant pressure and at constant volume, and formulated the law of conservation and transformation of energy." },
    { t: "fig", id: "t2bilant", cap: "How the heat received is shared out in the simple processes of an ideal gas.",
      pts: [
        { x: 16.0, y: 48.0, t: "Isochoric", d: "L = 0: all the heat received increases the internal energy, Q = ΔU.", k: ["v"] },
        { x: 39.0, y: 48.0, t: "Isothermal", d: "ΔU = 0: all the heat received turns into work, Q = L.", k: ["t"] },
        { x: 62.0, y: 48.0, t: "Isobaric", d: "Part of the heat increases the internal energy, the rest turns into work: Q = ΔU + L.", k: ["p"] },
        { x: 85.0, y: 48.0, t: "Adiabatic (science profile)", d: "Q = 0: the gas does work at the expense of its internal energy, L = −ΔU.", k: ["a"] }
      ] },
    { t: "def", titlu: "The isochoric process", h: `<p>At constant volume Δ${q("Vg")} = 0, so ${q("Lgz")} = 0 and ${sb("Q", "V")} = Δ${q("Ui")}: <b>the heat received equals the change in internal energy</b>. With ${sb("Q", "V")} = ${q("niu")}${q("CMV")}Δ${q("Tk")} and Δ${q("Ui")} = (3/2)${q("niu")}${q("Rg")}Δ${q("Tk")} we obtain the molar heat capacity of a monatomic ideal gas at constant volume.</p>` },
    { t: "fbox", titlu: "for the molar heat capacity of a monatomic ideal gas at constant volume", f: `${q("CMV")} = ${fr("3", "2")}${q("Rg")}, &nbsp; Δ${q("Ui")} = ${q("niu")}${q("CMV")}Δ${q("Tk")}`, q: ["CMV", "Rg", "Ui", "niu", "Tk"], forme: {}, nota: "CMV ≈ 12.5 J/(mol·K) for all monatomic gases. Diatomic gases also share a common molar heat capacity, but with a different value." },
    { t: "def", titlu: "The isothermal process", h: `<p>At constant temperature the internal energy of an ideal gas does not change, Δ${q("Ui")} = 0, so ${sb("Q", "T")} = ${q("Lgz")}: <b>all the heat received turns into work</b>. In isothermal compression the work of the external forces equals the magnitude of the heat given away. The work is the area under the hyperbola of the isotherm.</p>` },
    { t: "def", titlu: "The isobaric process", h: `<p>At constant pressure all the terms are different from zero: ${sb("Q", "p")} = Δ${q("Ui")} + ${q("Lgz")}, where ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}. For ${q("niu")} = 1&nbsp;mol and Δ${q("Tk")} = 1&nbsp;K it follows that <b>the universal gas constant is numerically equal to the work done by one mole of ideal gas when heated isobarically by 1&nbsp;K</b>.</p>` },
    { t: "fbox", titlu: "for Mayer's relation", f: `${q("CMp")} = ${q("CMV")} + ${q("Rg")}`, q: ["CMp", "CMV", "Rg"], forme: { CMV: `${q("CMV")} = ${q("CMp")} − ${q("Rg")}` }, nota: "Valid for any ideal gas. For a monatomic gas CMp = (5/2)R ≈ 20.8 J/(mol·K). For specific heat capacities: cp − cV = R/M." },
    { t: "p", h: `${q("CMp")} > ${q("CMV")}: in isochoric heating all the heat increases the internal energy, while in isobaric heating part of the heat goes into work, so more heat is needed for the same rise in temperature.` },
    { t: "def", real: true, titlu: "The adiabatic process", h: `<p>A process in which the system exchanges no heat with the surroundings (${q("Qc")} = 0) is called an <b>adiabatic process</b>. It happens in vessels with a heat-insulating wall or so quickly that heat has no time to pass. From the first law: ${q("Lgz")} = −Δ${q("Ui")}, that is, <b>the gas does work at the expense of its internal energy</b>.</p><p>From ${q("pg")}Δ${q("Vg")} = −${q("niu")}${q("CMV")}Δ${q("Tk")} it follows that the gas cools during adiabatic expansion and warms up during adiabatic compression. In a glass cylinder with a piston, a sharp blow on the piston ignites the cotton wool with sulphur at the bottom.</p>` },
    { t: "fig", real: true, id: "t2adiabata", cap: "The adiabat (red) is steeper than the isotherm (blue) passing through the same state.",
      pts: [
        { x: 30.6, y: 21.4, t: "The initial state", d: "An isotherm and an adiabat start from the same state.", k: ["s"] },
        { x: 61.9, y: 59.3, t: "The isotherm", d: "In isothermal expansion the pressure falls only because the volume increases.", k: ["t"] },
        { x: 61.9, y: 78.6, t: "The adiabat", d: "In adiabatic expansion the pressure also falls because of cooling, so it falls faster: the adiabat lies below the isotherm.", k: ["a"] }
      ] },
    { t: "sim", nume: "principiu1" },
    { t: "exemplu", enunt: "A monatomic ideal gas starts at 4·10⁵&nbsp;Pa and 10&nbsp;L. The gas doubles its pressure at constant volume, then expands at constant pressure up to a volume 4 times larger than the initial one. Calculate the heat received by the gas.",
      seDa: [`${sb("p", "1")} = ${s("4", 5, "Pa")}; ${sb("V", "1")} = 10&nbsp;L`, `${sb("p", "2")} = 2${sb("p", "1")}; ${sb("V", "3")} = 4${sb("V", "1")}`], si: [`${sb("V", "1")} = 0.01&nbsp;m³; ${sb("p", "1")}${sb("V", "1")} = 4000&nbsp;J`],
      pasi: [`1→2 (isochoric): ${sb("Q", "12")} = Δ${sb("U", "12")} = ${fr("3", "2")}(${sb("p", "2")}${sb("V", "1")} − ${sb("p", "1")}${sb("V", "1")}) = ${fr("3", "2")}${sb("p", "1")}${sb("V", "1")} = 6000&nbsp;J`, `2→3 (isobaric): ${sb("L", "23")} = 2${sb("p", "1")}(4${sb("V", "1")} − ${sb("V", "1")}) = 6${sb("p", "1")}${sb("V", "1")} = 24&nbsp;000&nbsp;J`, `Δ${sb("U", "23")} = ${fr("3", "2")}(2${sb("p", "1")} · 4${sb("V", "1")} − 2${sb("p", "1")}${sb("V", "1")}) = 9${sb("p", "1")}${sb("V", "1")} = 36&nbsp;000&nbsp;J`, `${q("Qc")} = ${sb("Q", "12")} + Δ${sb("U", "23")} + ${sb("L", "23")} = 16.5${sb("p", "1")}${sb("V", "1")} = 66&nbsp;000&nbsp;J`], r: `${q("Qc")} = 66&nbsp;kJ` },
    { t: "exemplu", enunt: "A vertical cylinder with a piston holds an ideal gas with a volume of 1&nbsp;L at 300&nbsp;K. The piston has a mass of 20&nbsp;kg and an area of 100&nbsp;cm²; friction is neglected. The gas receives 90&nbsp;J, and its temperature rises by 100&nbsp;K. By how much does its internal energy change? (p₀ = 10⁵&nbsp;Pa, g = 10&nbsp;m/s².)",
      seDa: [`${sb("V", "1")} = 1&nbsp;L; ${sb("T", "1")} = 300&nbsp;K`, `${q("m")} = 20&nbsp;kg; <i>S</i> = 100&nbsp;cm²`, `${q("Qc")} = 90&nbsp;J; Δ${q("Tk")} = 100&nbsp;K`], si: [`${sb("V", "1")} = ${s("1", -3, "m³")}; <i>S</i> = 0.01&nbsp;m²`],
      pasi: [`The pressure of the gas is constant: ${q("pg")} = ${sb("p", "0")} + ${fr("<i>mg</i>", "<i>S</i>")} = 10<sup>5</sup> + ${fr("200", "0.01")} = ${s("1.2", 5, "Pa")}`, `Isobar: ${sb("V", "2")} = ${sb("V", "1")}${fr(`${sb("T", "1")} + Δ${q("Tk")}`, sb("T", "1"))} = ${fr("4", "3")}&nbsp;L ⇒ Δ${q("Vg")} = ${s("3.33", -4, "m³")}`, `${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 1.2${p10(5)} × 3.33${p10(-4)}&nbsp;J = 40&nbsp;J`, `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")} = 90 − 40 = 50&nbsp;J`], r: `Δ${q("Ui")} = 50&nbsp;J` },
    { t: "stop", q: "A gas receives 500&nbsp;J of heat and does 200&nbsp;J of work. How does its internal energy change?",
      opt: ["It increases by 700 J", "It increases by 300 J", "It decreases by 300 J", "It does not change"], c: 1,
      ex: "ΔU = Q − L = 500 − 200 = 300 J.",
      indiciu: "Write the first law as ΔU = Q − L." },
    { t: "ret", titlu: "Remember", h: `<p>${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}. Isochoric: ${q("Qc")} = Δ${q("Ui")}. Isothermal: ${q("Qc")} = ${q("Lgz")}. Isobaric: ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}, ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}. Cycle: ${q("Lgz")} = ${sb("Q", "1")} − ${sb("Q", "2")}.</p><p>Monatomic gas: ${q("CMV")} = (3/2)${q("Rg")}, ${q("CMp")} = ${q("CMV")} + ${q("Rg")} = (5/2)${q("Rg")}.</p>` },
    { t: "marimi", lista: ["Qc", "Ui", "Lgz", "CMV", "CMp"] },
    { t: "concepte", lista: ["The first law of thermodynamics", "The isochoric process", "The isothermal process", "The isobaric process", "cyclic process"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How is the first law of thermodynamics written?", opt: ["Q = ΔU + L", "Q = ΔU − L", "ΔU = Q + L", "L = Q + ΔU"], c: 0, ex: "The heat received goes into increasing the internal energy and into the work done by the system." },
    { id: "q2", tip: "unic", text: "In which process of an ideal gas is all the heat received turned into mechanical work?", opt: ["Isochoric", "Isothermal", "Isobaric", "Adiabatic"], c: 1, ex: "At constant temperature ΔU = 0, so Q = L." },
    { id: "q3", tip: "af", text: "In an isochoric process the heat received by the gas equals the change in its internal energy.", c: true, ex: "True: L = 0, so Q = ΔU." },
    { id: "q4", tip: "comp", text: "A gas receives 1.5&nbsp;kJ of heat, and its internal energy increases by 900&nbsp;J. The work of the gas is ___ J.", num: true, c: [600], ex: "L = Q − ΔU = 1500 − 900 = 600 J." },
    { id: "q5", tip: "unic", text: "What does Mayer's relation express?", opt: ["CMp = CMV + R", "CMp = CMV − R", "CMp = CMV", "CMp · CMV = R"], c: 0, ex: "At constant pressure part of the heat goes into work: CMp is larger by R." },
    { id: "q6", tip: "unic", real: true, text: "What happens to the temperature of a gas during adiabatic compression?", opt: ["It increases", "It decreases", "It stays constant", "It becomes zero"], c: 0, ex: "Q = 0 and the work of the external forces is positive, so the internal energy and the temperature increase." },
    { id: "q7", tip: "af", text: "The molar heat capacity of a gas at constant pressure is smaller than at constant volume.", c: false, ex: "False: CMp = CMV + R > CMV." },
    { id: "q8", tip: "comp", text: "For any ideal gas the difference CMp − CMV is ___ J/(mol·K).", num: true, c: [8.31], ex: "CMp − CMV = R = 8.31 J/(mol·K)." },
    { id: "q9", tip: "pot", text: "Match the process with the form of the first law.", st: ["Isochoric", "Isothermal", "Isobaric", "Cycle"], dr: ["Q = ΔU + L", "Q = L", "L = Q₁ − Q₂", "Q = ΔU"], c: [3, 1, 0, 2], ex: "Isochoric: L = 0; isothermal: ΔU = 0; cycle: ΔU = 0, so L = Q₁ − Q₂." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The ideal gas in a vessel receives 490&nbsp;J of heat, and its internal energy increases by 350&nbsp;J. What work does the gas do?",
      cer: [{ l: q("Lgz"), u: "J", v: 140 }], indiciu: "L = Q − ΔU.",
      rez: { seDa: [`${q("Qc")} = 490&nbsp;J`, `Δ${q("Ui")} = 350&nbsp;J`], si: ["the data are in SI units"], pasi: [`${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")} = 490 − 350 = 140&nbsp;J`], r: `${q("Lgz")} = 140&nbsp;J` } },
    { id: "p2", nivel: 1, text: "When a gas is heated isobarically at 10⁵&nbsp;Pa, its internal energy increases by 9&nbsp;kJ and its volume by 0.06&nbsp;m³. Find the work done by the gas and the heat received.",
      cer: [{ l: q("Lgz"), u: "kJ", v: 6 }, { l: q("Qc"), u: "kJ", v: 15 }], indiciu: "L = pΔV; Q = ΔU + L.",
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `Δ${q("Ui")} = 9&nbsp;kJ`, `Δ${q("Vg")} = 0.06&nbsp;m³`], si: [`Δ${q("Ui")} = 9000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 10<sup>5</sup> × 0.06&nbsp;J = 6000&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 9000 + 6000 = 15&nbsp;000&nbsp;J`], r: `${q("Lgz")} = 6&nbsp;kJ; ${q("Qc")} = 15&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "Argon with a mass of 400&nbsp;g (M = 0.04&nbsp;kg/mol) at 300&nbsp;K expands isothermally and does 30&nbsp;kJ of work. Find the initial internal energy of the argon, its change and the heat received.",
      cer: [{ l: sb("U", "1"), u: "kJ", v: 37.395, p: 1 }, { l: `Δ${q("Ui")}`, u: "J", v: 0, p: 1 }, { l: q("Qc"), u: "kJ", v: 30, p: 1 }], indiciu: "Argon is monatomic; at constant temperature ΔU = 0, so Q = L.",
      rez: { seDa: [`${q("m")} = 400&nbsp;g; ${q("Mm")} = 0.04&nbsp;kg/mol`, `${q("Tk")} = 300&nbsp;K`, `${q("Lgz")} = 30&nbsp;kJ`], si: [`${q("m")} = 0.4&nbsp;kg; ${q("niu")} = 10&nbsp;mol`], pasi: [`${sb("U", "1")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1.5 × 10 × 8.31 × 300&nbsp;J ≈ 37&nbsp;400&nbsp;J`, `Isothermal: Δ${q("Ui")} = 0; ${q("Qc")} = ${q("Lgz")} = 30&nbsp;kJ`], r: `${sb("U", "1")} ≈ 37.4&nbsp;kJ; Δ${q("Ui")} = 0; ${q("Qc")} = 30&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "A mass of ideal gas goes from state 1 to state 2 once along path 1a2 and a second time along path 1b2. Along the first path the gas receives 1800&nbsp;J and does 1050&nbsp;J of work. What work does the gas do along the second path, if it receives 2250&nbsp;J?",
      cer: [{ l: sb("L", "b"), u: "J", v: 1500 }], indiciu: "The change in internal energy does not depend on the path.",
      rez: { seDa: [`${sb("Q", "a")} = 1800&nbsp;J; ${sb("L", "a")} = 1050&nbsp;J`, `${sb("Q", "b")} = 2250&nbsp;J`], si: ["the data are in SI units"], pasi: [`Δ${q("Ui")} = ${sb("Q", "a")} − ${sb("L", "a")} = 750&nbsp;J (the same on both paths)`, `${sb("L", "b")} = ${sb("Q", "b")} − Δ${q("Ui")} = 2250 − 750 = 1500&nbsp;J`], r: `${sb("L", "b")} = 1500&nbsp;J` } },
    { id: "p5", nivel: 3, text: "A 10&nbsp;dm³ vessel contains a monatomic ideal gas at 27&nbsp;°C and 10&nbsp;MPa. Warmed by the Sun's rays, the gas receives 4&nbsp;kJ of heat. What will the temperature and pressure of the gas be?",
      cer: [{ l: sb("t", "2"), u: "°C", v: 35, p: 2 }, { l: sb("p", "2"), u: "MPa", v: 10.27, p: 2 }], indiciu: "The volume is constant: Q = ΔU = (3/2)νRΔT, and νR = p₁V/T₁.",
      rez: { seDa: [`${q("Vg")} = 10&nbsp;dm³`, `${sb("t", "1")} = 27&nbsp;°C; ${sb("p", "1")} = 10&nbsp;MPa`, `${q("Qc")} = 4&nbsp;kJ`], si: [`${q("Vg")} = 0.01&nbsp;m³; ${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = ${s("1", 7, "Pa")}`], pasi: [`${q("niu")}${q("Rg")} = ${fr(`${sb("p", "1")}${q("Vg")}`, sb("T", "1"))} = ${fr(`10<sup>7</sup> × 0.01`, "300")}&nbsp;J/K ≈ 333.3&nbsp;J/K`, `Δ${q("Tk")} = ${fr(`2${q("Qc")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("8000", "1000")}&nbsp;K = 8&nbsp;K ⇒ ${sb("t", "2")} = 35&nbsp;°C`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 10 × ${fr("308", "300")}&nbsp;MPa ≈ 10.27&nbsp;MPa`], r: `${sb("t", "2")} = 35&nbsp;°C; ${sb("p", "2")} ≈ 10.3&nbsp;MPa` } },
    { id: "p6", nivel: 3, text: "One mole of an ideal gas at 310&nbsp;K received 1452.5&nbsp;J isobarically, and its internal energy increased by 1037.5&nbsp;J. Find the work of the gas and its final temperature.",
      cer: [{ l: q("Lgz"), u: "J", v: 415 }, { l: sb("T", "2"), u: "K", v: 360 }], indiciu: "L = Q − ΔU, and at constant pressure L = νRΔT.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol; ${sb("T", "1")} = 310&nbsp;K`, `${q("Qc")} = 1452.5&nbsp;J`, `Δ${q("Ui")} = 1037.5&nbsp;J`], si: ["the data are in SI units"], pasi: [`${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")} = 415&nbsp;J`, `Δ${q("Tk")} = ${fr(q("Lgz"), `${q("niu")}${q("Rg")}`)} = ${fr("415", "8.31")}&nbsp;K ≈ 50&nbsp;K ⇒ ${sb("T", "2")} ≈ 360&nbsp;K`], r: `${q("Lgz")} = 415&nbsp;J; ${sb("T", "2")} ≈ 360&nbsp;K` } },
    { id: "p7", nivel: 3, real: true, text: "8&nbsp;mol of a monatomic ideal gas at 600&nbsp;K expand adiabatically and do 30&nbsp;kJ of work. Find the change in internal energy and the final temperature of the gas.",
      cer: [{ l: `Δ${q("Ui")}`, u: "kJ", v: -30 }, { l: sb("T", "2"), u: "K", v: 299.2 }], indiciu: "In an adiabatic process Q = 0, so ΔU = −L.",
      rez: { seDa: [`${q("niu")} = 8&nbsp;mol; ${sb("T", "1")} = 600&nbsp;K`, `${q("Lgz")} = 30&nbsp;kJ; ${q("Qc")} = 0`], si: [`${q("Lgz")} = 30&nbsp;000&nbsp;J`], pasi: [`Δ${q("Ui")} = −${q("Lgz")} = −30&nbsp;kJ`, `Δ${q("Tk")} = ${fr(`2Δ${q("Ui")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("−60 000", "3 × 8 × 8.31")}&nbsp;K ≈ −300.8&nbsp;K ⇒ ${sb("T", "2")} ≈ 299&nbsp;K`], r: `Δ${q("Ui")} = −30&nbsp;kJ; ${sb("T", "2")} ≈ 299&nbsp;K` } }
  ]
};

/* ===================== 2.5* ===================== */
T["2-5"] = {
  intro: "A vacuum flask keeps tea hot for hours. The calorimeter, the device used to measure specific heat capacities and latent heats, works on the same principle. You will learn the equation on which all these measurements rest.",
  invata: [
    { t: "p", h: `<b>Calorimetry</b> is the branch of experimental physics in which the quantities of heat accompanying various processes are measured: specific heat capacities, latent heats of fusion and vaporisation, the calorific value of fuels. For accurate measurements, uncontrolled heat exchange with the surroundings must be avoided, that is, the system must be thermally insulated.` },
    { t: "def", titlu: "The calorimeter", h: `<p>The simplest <b>calorimeter</b> has an inner vessel (1) standing on heat-insulating supports (3) inside an outer vessel (2). The heat-insulating lid (4) has holes for the thermometer (5) and for the rod of the stirrer (6). The inner vessel contains a liquid (7), usually water. The stirrer quickly evens out the temperature, and the air between the vessels conducts heat poorly.</p>` },
    { t: "fig", id: "t2calorimetru", cap: "The calorimeter: the inner vessel, the outer vessel, the supports, the lid, the thermometer and the stirrer.",
      pts: [
        { x: 33.3, y: 64.3, t: "The inner vessel and the liquid", d: "The inner vessel holds the water and the bodies that exchange heat.", k: ["v1"] },
        { x: 15.3, y: 75.0, t: "The outer vessel", d: "Between the two vessels there is air, which conducts heat poorly.", k: ["v2"] },
        { x: 40.3, y: 14.3, t: "The thermometer", d: "It shows the temperature of the mixture once thermal equilibrium is reached.", k: ["t"] },
        { x: 24.0, y: 14.3, t: "The stirrer", d: "It stirs the liquid so that thermal equilibrium is reached faster.", k: ["a"] },
        { x: 77.8, y: 50.0, t: "The Dewar flask", d: "Double silvered walls with a vacuum between them: heat hardly passes through. It is the main part of a vacuum flask.", k: ["d"] }
      ] },
    { t: "p", h: `Heat exchange would be even smaller if there were a vacuum between the vessels. This is how James Dewar built a container with double glass walls, silvered on the inside, with a vacuum between them: the <b>Dewar flask</b>. It is the main part of a vacuum flask. Calorimeters with a Dewar flask are much more accurate.` },
    { t: "p", h: `After bodies at different temperatures are placed in the calorimeter, the system reaches thermal equilibrium and the temperature becomes the same everywhere. It is called the <b>temperature of the mixture</b> ${q("th")}. The bodies in the calorimeter do no work and the system exchanges no heat with the surroundings, so its internal energy does not change: Δ${sb("U", "1")} + Δ${sb("U", "2")} + … = 0. For each body Δ<i>U</i> = <i>Q</i>.` },
    { t: "def", titlu: "The heat balance equation", h: `<p><b>The algebraic sum of the quantities of heat exchanged by the bodies of an isolated system is zero:</b> ${sb("Q", "1")} + ${sb("Q", "2")} + … + ${sb("Q", "n")} = 0.</p><p>In other words, the sum of the heats received by some bodies equals the absolute value of the sum of the heats given away by the others: ${sb("Q", "rec")} = |${sb("Q", "giv")}|.</p>` },
    { t: "fbox", titlu: "for the heat balance equation", f: `${sb("Q", "rec")} = |${sb("Q", "giv")}|`, q: ["Qc"], forme: {}, nota: "On heating or cooling Q = mc(θ − t); on melting Q = mλt (received), on solidifying −mλt (given away); on vaporisation mλv, on condensation −mλv." },
    { t: "p", h: `We determine the specific heat capacity ${sb("c", "x")} of a body of mass ${sb("m", "2")} heated to ${sb("t", "2")}. The calorimeter contains water of mass ${sb("m", "1")} (specific heat capacity ${sb("c", "1")}) at temperature ${sb("t", "1")}. The inner vessel, the stirrer and the thermometer together have the heat capacity <i>C</i> = ${sb("m", "c")}${sb("c", "c")} + ${sb("m", "a")}${sb("c", "a")} + ${sb("m", "t")}${sb("c", "t")}, which does not depend on the experiment. The heat received is (${sb("m", "1")}${sb("c", "1")} + <i>C</i>)(${q("th")} − ${sb("t", "1")}), and the heat given away by the body is ${sb("m", "2")}${sb("c", "x")}(${sb("t", "2")} − ${q("th")}).` },
    { t: "fbox", titlu: "for the specific heat capacity measured with the calorimeter", f: `${sb("c", "x")} = ${fr(`(${sb("m", "1")}${sb("c", "1")} + <i>C</i>)(${q("th")} − ${sb("t", "1")})`, `${sb("m", "2")}(${sb("t", "2")} − ${q("th")})`)}`, q: ["cs", "th"], forme: {}, nota: "If the heat capacity of the calorimeter is neglected, C = 0." },
    { t: "def", titlu: "Latent heats", h: `<p>On melting a body receives the heat ${sb("Q", "t")} = ${q("m")}${q("lamT")}, where ${q("lamT")} is the <b>specific latent heat of fusion</b>; on solidifying the same heat is given away. On vaporisation the liquid receives ${sb("Q", "v")} = ${q("m")}${q("lamV")}, where ${q("lamV")} is the <b>specific latent heat of vaporisation</b>; on condensation it is given away.</p><p>For ice ${q("lamT")} = 334&nbsp;kJ/kg, for water ${q("lamV")} = 2.26&nbsp;MJ/kg.</p>` },
    { t: "sim", nume: "calorimetru" },
    { t: "exemplu", enunt: "A calorimeter of negligible heat capacity holds 0.8&nbsp;kg of water at 80&nbsp;°C. 0.6&nbsp;kg of water at 10&nbsp;°C is added. What temperature is reached?",
      seDa: [`${sb("m", "1")} = 0.8&nbsp;kg; ${sb("t", "1")} = 80&nbsp;°C`, `${sb("m", "2")} = 0.6&nbsp;kg; ${sb("t", "2")} = 10&nbsp;°C`], si: ["the temperatures can stay in °C, only the differences matter"],
      pasi: [`${sb("m", "2")}<i>c</i>(${q("th")} − ${sb("t", "2")}) = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")})`, `${q("th")} = ${fr(`${sb("m", "1")}${sb("t", "1")} + ${sb("m", "2")}${sb("t", "2")}`, `${sb("m", "1")} + ${sb("m", "2")}`)} = ${fr("0.8 × 80 + 0.6 × 10", "1.4")}&nbsp;°C = 50&nbsp;°C`], r: `${q("th")} = 50&nbsp;°C` },
    { t: "exemplu", enunt: "A calorimeter contains 0.9&nbsp;kg of ice at 0&nbsp;°C. What minimum mass of steam at 100&nbsp;°C must be let in so that all the ice melts? What mass of water will then be in the calorimeter? (λt = 334&nbsp;kJ/kg, λv = 2260&nbsp;kJ/kg, c = 4190&nbsp;J/(kg·K); the heat capacity of the calorimeter is neglected.)",
      seDa: [`${sb("m", "1")} = 0.9&nbsp;kg`, `${q("lamT")} = 334&nbsp;kJ/kg; ${q("lamV")} = 2260&nbsp;kJ/kg`, `<i>c</i> = 4190&nbsp;J/(kg·K)`], si: [`${q("lamT")} = ${s("3.34", 5, "J/kg")}; ${q("lamV")} = ${s("2.26", 6, "J/kg")}`],
      pasi: [`Minimum mass: at the end everything is water at 0&nbsp;°C. The steam condenses and the resulting water cools from 100&nbsp;°C to 0&nbsp;°C`, `${sb("m", "2")}(${q("lamV")} + <i>c</i> · 100) = ${sb("m", "1")}${q("lamT")} ⇒ ${sb("m", "2")} = ${fr(`0.9 × 3.34${p10(5)}`, `2.26${p10(6)} + 4.19${p10(5)}`)}&nbsp;kg ≈ 0.112&nbsp;kg`, `Mass of water: ${sb("m", "1")} + ${sb("m", "2")} ≈ 1.01&nbsp;kg`], r: `${sb("m", "2")} ≈ 0.112&nbsp;kg; water ≈ 1.01&nbsp;kg` },
    { t: "stop", q: "Why does a calorimeter with a stirrer give more accurate results than one without?",
      opt: ["The stirrer heats the water", "Thermal equilibrium is reached faster, so less heat is lost to the surroundings", "The stirrer increases the mass of the water", "The stirrer cools the bodies"], c: 1,
      ex: "The faster equilibrium is reached, the less time the system has to exchange heat with the surroundings.",
      indiciu: "Think about how long the uncontrolled heat exchange with the surroundings lasts." },
    { t: "ret", titlu: "Remember", h: `<p>The heat balance equation: ${sb("Q", "1")} + ${sb("Q", "2")} + … = 0, or ${sb("Q", "rec")} = |${sb("Q", "giv")}|.</p><p>Heating: <i>mc</i>Δ<i>t</i>; melting: <i>m</i>${q("lamT")}; vaporisation: <i>m</i>${q("lamV")}. In the reverse processes heat is given away.</p>` },
    { t: "marimi", lista: ["Qc", "cs", "th", "lamT", "lamV", "Cc"] },
    { t: "concepte", lista: ["Calorimetry", "calorimeter", "Dewar flask", "temperature of the mixture", "The heat balance equation", "specific latent heat of fusion", "specific latent heat of vaporisation"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What condition must the calorimeter ensure for the bodies inside it?", opt: ["Thermal insulation from the surroundings", "Quick heating", "Constant pressure", "A very large volume"], c: 0, ex: "The calorimeter must prevent uncontrolled heat exchange with the surroundings." },
    { id: "q2", tip: "af", text: "In a calorimeter with a stirrer, thermal equilibrium is reached faster.", c: true, ex: "True: the stirrer evens out the temperature." },
    { id: "q3", tip: "unic", text: "What does the heat balance equation state?", opt: ["The algebraic sum of the quantities of heat exchanged in the isolated system is zero", "All the bodies receive heat", "The heat given away is larger than the heat received", "The temperature of the mixture is the arithmetic mean of the temperatures"], c: 0, ex: "The internal energy of the isolated system does not change, so Q₁ + Q₂ + … = 0." },
    { id: "q4", tip: "comp", text: "1&nbsp;kg of water at 20&nbsp;°C is mixed with 1&nbsp;kg of water at 60&nbsp;°C. The temperature of the mixture is ___ °C.", num: true, c: [40], ex: "For equal masses of the same substance θ is the mean of the temperatures: 40 °C." },
    { id: "q5", tip: "unic", text: "What is a Dewar flask?", opt: ["A vessel with double walls with a vacuum between them", "A copper vessel", "A thermometer", "A stirrer"], c: 0, ex: "The vacuum between the walls hardly lets heat through." },
    { id: "q6", tip: "af", text: "On solidifying a body receives heat.", c: false, ex: "False. On solidifying a body gives away the latent heat mλt." },
    { id: "q7", tip: "comp", text: "To melt 2&nbsp;kg of ice at 0&nbsp;°C (λ = 334&nbsp;kJ/kg), ___ kJ are needed.", num: true, c: [668], ex: "Q = mλ = 2 × 334 kJ = 668 kJ." },
    { id: "q8", tip: "mult", text: "A hot body is put into the water of the calorimeter. Which bodies receive heat?", opt: ["The water", "The inner vessel", "The stirrer", "The thermometer"], c: [0, 1, 2, 3], ex: "All of them warm up from t₁ to θ; that is why the heat capacity C of the calorimeter appears in the calculations." },
    { id: "q9", tip: "pot", text: "Match the process with the heat exchanged by the body of mass m.", st: ["Melting", "Vaporisation", "Solidifying", "Condensation"], dr: ["Q = −mλv", "Q = mλt", "Q = −mλt", "Q = mλv"], c: [1, 3, 2, 0], ex: "In melting and vaporisation heat is received, in solidifying and condensation it is given away." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "3&nbsp;L of water at 80&nbsp;°C is mixed with 2&nbsp;L of water at 20&nbsp;°C. What is the temperature of the mixture? Heat losses are neglected.",
      cer: [{ l: q("th"), u: "°C", v: 56 }], indiciu: "The masses are proportional to the volumes: 3 kg and 2 kg.",
      rez: { seDa: [`${sb("V", "1")} = 3&nbsp;L; ${sb("t", "1")} = 80&nbsp;°C`, `${sb("V", "2")} = 2&nbsp;L; ${sb("t", "2")} = 20&nbsp;°C`], si: [`${sb("m", "1")} = 3&nbsp;kg; ${sb("m", "2")} = 2&nbsp;kg`], pasi: [`${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")}) = ${sb("m", "2")}<i>c</i>(${q("th")} − ${sb("t", "2")})`, `${q("th")} = ${fr("3 × 80 + 2 × 20", "5")}&nbsp;°C = 56&nbsp;°C`], r: `${q("th")} = 56&nbsp;°C` } },
    { id: "p2", nivel: 2, text: "An aluminium calorimeter with a mass of 0.2&nbsp;kg (c = 900&nbsp;J/(kg·K)) holds 0.3&nbsp;kg of water at 20&nbsp;°C. 0.2&nbsp;kg of water at 80&nbsp;°C is poured in. What temperature is reached? (c<sub>water</sub> = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("th"), u: "°C", v: 42.11 }], indiciu: "The cold water and the vessel receive heat; the hot water gives it away.",
      rez: { seDa: [`${sb("m", "c")} = 0.2&nbsp;kg; ${sb("c", "c")} = 900&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0.3&nbsp;kg; ${sb("t", "1")} = 20&nbsp;°C`, `${sb("m", "2")} = 0.2&nbsp;kg; ${sb("t", "2")} = 80&nbsp;°C`], si: ["only the temperature differences matter"], pasi: [`(${sb("m", "1")}<i>c</i> + ${sb("m", "c")}${sb("c", "c")})(${q("th")} − 20) = ${sb("m", "2")}<i>c</i>(80 − ${q("th")})`, `(1260 + 180)(${q("th")} − 20) = 840(80 − ${q("th")}) ⇒ 2280${q("th")} = 28&nbsp;800 + 67&nbsp;200`, `${q("th")} = ${fr("96 000", "2280")}&nbsp;°C ≈ 42.1&nbsp;°C`], r: `${q("th")} ≈ 42.1&nbsp;°C` } },
    { id: "p3", nivel: 2, text: "The brass inner vessel of a calorimeter has a mass of 0.15&nbsp;kg and holds 0.1&nbsp;kg of a liquid at 18&nbsp;°C. A 0.3&nbsp;kg steel body at 70.6&nbsp;°C is put in, and the temperature settles at 36&nbsp;°C. Specific heat capacities: brass 380&nbsp;J/(kg·K), steel 470&nbsp;J/(kg·K). What is the specific heat capacity of the liquid?",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 2140 }], indiciu: "The heat given away by the steel is received by the liquid and the vessel.",
      rez: { seDa: [`${sb("m", "c")} = 0.15&nbsp;kg; ${sb("c", "c")} = 380&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0.1&nbsp;kg; ${sb("t", "1")} = 18&nbsp;°C`, `${sb("m", "2")} = 0.3&nbsp;kg; ${sb("c", "2")} = 470&nbsp;J/(kg·K); ${sb("t", "2")} = 70.6&nbsp;°C`, `${q("th")} = 36&nbsp;°C`], si: ["only the temperature differences matter"], pasi: [`|${sb("Q", "giv")}| = ${sb("m", "2")}${sb("c", "2")}(${sb("t", "2")} − ${q("th")}) = 0.3 × 470 × 34.6&nbsp;J ≈ 4878.6&nbsp;J`, `(${sb("m", "1")}<i>c</i> + ${sb("m", "c")}${sb("c", "c")})(${q("th")} − ${sb("t", "1")}) = 4878.6 ⇒ 0.1<i>c</i> + 57 = ${fr("4878.6", "18")} ≈ 271.0`, `<i>c</i> ≈ 2140&nbsp;J/(kg·K)`], r: `<i>c</i> ≈ 2140&nbsp;J/(kg·K)` } },
    { id: "p4", nivel: 2, text: "A zinc calorimeter with a mass of 0.2&nbsp;kg (c = 400&nbsp;J/(kg·K)) holds 0.4&nbsp;kg of water at 17&nbsp;°C. After a 0.5&nbsp;kg silver body at 92.4&nbsp;°C is put in, the temperature becomes 22&nbsp;°C. Find the specific heat capacity of silver. (c<sub>water</sub> = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 250 }], indiciu: "The water and the zinc receive heat, the silver gives it away.",
      rez: { seDa: [`${sb("m", "c")} = 0.2&nbsp;kg; ${sb("c", "c")} = 400&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0.4&nbsp;kg; ${sb("t", "1")} = 17&nbsp;°C`, `${sb("m", "2")} = 0.5&nbsp;kg; ${sb("t", "2")} = 92.4&nbsp;°C; ${q("th")} = 22&nbsp;°C`], si: ["only the temperature differences matter"], pasi: [`${sb("Q", "rec")} = (0.4 × 4200 + 0.2 × 400) × 5&nbsp;J = 8800&nbsp;J`, `${sb("c", "Ag")} = ${fr("8800", "0.5 × 70.4")}&nbsp;J/(kg·K) = 250&nbsp;J/(kg·K)`], r: `${sb("c", "Ag")} = 250&nbsp;J/(kg·K)` } },
    { id: "p5", nivel: 3, text: "To determine the latent heat of vaporisation, steam at 100&nbsp;°C was let into 0.5&nbsp;kg of water at 15&nbsp;°C in a calorimeter with a heat capacity of 200&nbsp;J/K. After 30&nbsp;g of steam condensed, the temperature became 47.4&nbsp;°C. What is the value of the latent heat of vaporisation? (c = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("lamV"), u: "MJ/kg", v: 2.263 }], indiciu: "The steam gives away the heat of condensation, then the resulting water cools from 100 °C to θ.",
      rez: { seDa: [`${sb("m", "1")} = 0.5&nbsp;kg; ${sb("t", "1")} = 15&nbsp;°C; <i>C</i> = 200&nbsp;J/K`, `${sb("m", "2")} = 30&nbsp;g; ${sb("t", "f")} = 100&nbsp;°C`, `${q("th")} = 47.4&nbsp;°C`], si: [`${sb("m", "2")} = 0.03&nbsp;kg`], pasi: [`${sb("Q", "rec")} = (${sb("m", "1")}<i>c</i> + <i>C</i>)(${q("th")} − ${sb("t", "1")}) = 2300 × 32.4&nbsp;J = 74&nbsp;520&nbsp;J`, `${sb("m", "2")}${q("lamV")} + ${sb("m", "2")}<i>c</i>(${sb("t", "f")} − ${q("th")}) = ${sb("Q", "rec")} ⇒ ${q("lamV")} = ${fr("74 520 − 0.03 × 4200 × 52.6", "0.03")}&nbsp;J/kg`, `${q("lamV")} ≈ ${s("2.26", 6, "J/kg")}`], r: `${q("lamV")} ≈ 2.26&nbsp;MJ/kg` } },
    { id: "p6", nivel: 3, text: "0.5&nbsp;kg of ice at 0&nbsp;°C is dropped into 2&nbsp;kg of water at 50&nbsp;°C. What temperature is reached after the ice melts? (λt = 334&nbsp;kJ/kg, c = 4200&nbsp;J/(kg·K); losses are neglected.)",
      cer: [{ l: q("th"), u: "°C", v: 24.1 }], indiciu: "The ice receives heat for melting, then the water from the ice warms up from 0 °C to θ.",
      rez: { seDa: [`${sb("m", "1")} = 2&nbsp;kg; ${sb("t", "1")} = 50&nbsp;°C`, `${sb("m", "2")} = 0.5&nbsp;kg; ${sb("t", "0")} = 0&nbsp;°C`, `${q("lamT")} = 334&nbsp;kJ/kg`], si: [`${q("lamT")} = ${s("3.34", 5, "J/kg")}`], pasi: [`${sb("m", "2")}${q("lamT")} + ${sb("m", "2")}<i>c</i>${q("th")} = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")})`, `167&nbsp;000 + 2100${q("th")} = 420&nbsp;000 − 8400${q("th")} ⇒ 10&nbsp;500${q("th")} = 253&nbsp;000`, `${q("th")} ≈ 24.1&nbsp;°C`], r: `${q("th")} ≈ 24&nbsp;°C` } }
  ]
};

/* ===================== 2.6 ===================== */
T["2-6"] = {
  intro: "The car, the tractor, the locomotive and the power station turn the heat obtained by burning fuel into mechanical work. You will learn what parts every heat engine has, how the internal combustion engine works and why its efficiency is always less than 100&nbsp;%.",
  invata: [
    { t: "p", h: `A device that turns part of the internal energy of a fuel into mechanical work is called a <b>heat engine</b>. The first heat engines were the steam engines built in the 18th century; today the most widespread are internal combustion engines, steam turbines and gas turbines.` },
    { t: "def", titlu: "The parts of every heat engine", h: `<p>Every heat engine has three parts:</p><p>1) the <b>heater</b>, at temperature ${q("T1t")}, from which the working body receives the quantity of heat ${q("Q1t")};</p><p>2) the <b>working body</b> (usually a gas or steam), which does the work ${q("Lgz")} when it expands;</p><p>3) the <b>cooler</b>, at temperature ${q("T2t")} < ${q("T1t")}, to which the working body gives away the heat ${q("Q2t")}. For a car engine the cooler is the atmosphere.</p>` },
    { t: "fig", id: "t2motor", cap: "Diagram of a heat engine: the working body receives Q₁ from the heater, does the work L and gives away Q₂ to the cooler.",
      pts: [
        { x: 50.0, y: 13.0, t: "The heater", d: "It has the temperature T₁. From it the working body receives the quantity of heat Q₁.", k: ["i"] },
        { x: 50.0, y: 50.0, t: "The working body", d: "The gas or steam that expands and does work.", k: ["c"] },
        { x: 84.0, y: 50.0, t: "Mechanical work", d: "L = Q₁ − Q₂: only part of the heat received becomes work.", k: ["l"] },
        { x: 50.0, y: 87.0, t: "The cooler", d: "It has the temperature T₂ < T₁. It receives the heat Q₂ from the working body.", k: ["r"] }
      ] },
    { t: "p", h: `The engine works in cycles: after each cycle the working body returns to its initial state, so Δ${q("Ui")} = 0, and the work per cycle is ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}. For the gas to return to its initial state it must be compressed; for the work of compression to be smaller than the work of expansion, the gas is compressed when it is colder. That is why <b>the cooler is necessary</b> and part of the heat received is always given away to the cooler.` },
    { t: "def", titlu: "The efficiency of a heat engine", h: `<p>The <b>efficiency</b> ${q("etm")} of a heat engine is the ratio of the work done in one cycle to the quantity of heat received from the heater in that cycle.</p>` },
    { t: "fbox", titlu: "for the efficiency of a heat engine", f: `${q("etm")} = ${fr(q("Lgz"), q("Q1t"))} = ${fr(`${q("Q1t")} − ${q("Q2t")}`, q("Q1t"))}`, q: ["etm", "Lgz", "Q1t", "Q2t"], forme: { Lgz: `${q("Lgz")} = ${q("etm")}${q("Q1t")}`, Q1t: `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))}` }, nota: "The efficiency is also expressed as a percentage. Since Q₂ > 0, η < 1 (η < 100 %)." },
    { t: "p", h: `The heat ${q("Q1t")} is obtained by burning fuel: ${q("Q1t")} = ${q("m")}${q("qcb")}, where ${q("qcb")} is the <b>calorific value</b> of the fuel (petrol: 46&nbsp;MJ/kg, diesel: 42&nbsp;MJ/kg, coal: 29&nbsp;MJ/kg). If the engine has the useful power <i>P</i> and runs for the time <i>t</i>, then ${q("Lgz")} = <i>Pt</i> and ${q("etm")} = <i>Pt</i>/(${q("m")}${q("qcb")}).` },
    { t: "def", real: true, titlu: "The four-stroke internal combustion engine (Otto)", h: `<p>A piston moves in the engine's cylinder, linked by a connecting rod to the crankshaft. A cycle has four strokes, that is, four movements of the piston:</p><p>1) <b>intake</b>: the intake valve is open, the piston moves down and the mixture of air and petrol vapour enters the cylinder;</p><p>2) <b>compression</b>: both valves are closed, the piston moves up and compresses the mixture, which warms up;</p><p>3) <b>combustion and expansion</b> (power stroke): the spark plug makes a spark, the mixture burns very quickly, the pressure and temperature rise sharply and the gases push the piston down; useful work is done only in this stroke;</p><p>4) <b>exhaust</b>: the exhaust valve opens, the piston moves up and pushes the burnt gases out into the atmosphere.</p>` },
    { t: "def", real: true, titlu: "The Diesel engine", h: `<p>In a Diesel engine only air enters the cylinder; it is compressed 15–20 times and heats up above 500&nbsp;°C. The diesel fuel sprayed by the injector ignites by itself in the hot air, without a spark plug. The higher compression makes the efficiency of the Diesel engine (up to 40&nbsp;%) higher than that of a petrol engine (25–30&nbsp;%).</p>` },
    { t: "sim", nume: "motorOtto" },
    { t: "ist", imgs: [["img/savant-otto-2.webp", "Nicolaus Otto"], ["img/savant-diesel.webp", "Rudolf Diesel"]], titlu: "Nicolaus Otto (1832–1891) and Rudolf Diesel (1858–1913)", h: "The German engineer Nicolaus Otto built in 1876 the first four-stroke internal combustion engine that worked reliably. Rudolf Diesel patented in 1892 the engine in which the fuel is ignited by air heated through strong compression; the engine that bears his name is used today in lorries, tractors, locomotives and ships." },
    { t: "exemplu", enunt: "In one cycle a heat engine gives away to the cooler 4 times more heat than the work it does. What is the efficiency of the engine?",
      seDa: [`${q("Q2t")} = 4${q("Lgz")}`], si: ["no conversions are needed"],
      pasi: [`${q("Q1t")} = ${q("Lgz")} + ${q("Q2t")} = 5${q("Lgz")}`, `${q("etm")} = ${fr(q("Lgz"), q("Q1t"))} = ${fr(q("Lgz"), `5${q("Lgz")}`)} = 0.2 = 20&nbsp;%`], r: `${q("etm")} = 20&nbsp;%` },
    { t: "exemplu", enunt: "A car engine has a useful power of 30&nbsp;kW and an efficiency of 18&nbsp;%. What mass of petrol does it use in one hour? (q = 46&nbsp;MJ/kg.)",
      seDa: [`<i>P</i> = 30&nbsp;kW; ${q("etm")} = 18&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("3", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4.6", 7, "J/kg")}`],
      pasi: [`${q("Lgz")} = <i>Pt</i> = 3${p10(4)} × 3600&nbsp;J = ${s("1.08", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${fr(`1.08${p10(8)}`, "0.18")}&nbsp;J = ${s("6", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} = ${fr(`6${p10(8)}`, `4.6${p10(7)}`)}&nbsp;kg ≈ 13&nbsp;kg`], r: `${q("m")} ≈ 13&nbsp;kg` },
    { t: "stop", q: "Why can no heat engine have an efficiency of 100&nbsp;%?",
      opt: ["Because of friction, which can be removed completely", "The working body must always give away part of the heat to the cooler", "The fuel never burns completely", "The gas cannot do work"], c: 1,
      ex: "To return to its initial state the gas must be compressed at a lower temperature; for that it gives away the heat Q₂ > 0 to the cooler, so L < Q₁.",
      indiciu: "Think about what must happen to the working body for the engine to work in cycles." },
    { t: "ret", titlu: "Remember", h: `<p>The heat engine: heater (${q("T1t")}, ${q("Q1t")}), working body, cooler (${q("T2t")}, ${q("Q2t")}). Per cycle ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}.</p><p>${q("etm")} = ${q("Lgz")}/${q("Q1t")} = (${q("Q1t")} − ${q("Q2t")})/${q("Q1t")} < 1; ${q("Q1t")} = ${q("m")}${q("qcb")}.</p>` },
    { t: "marimi", lista: ["etm", "Q1t", "Q2t", "Lgz", "qcb"] },
    { t: "concepte", lista: ["heat engine", "heater", "working body", "cooler", "Efficiency", "calorific value"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What are the three parts of every heat engine?", opt: ["The heater, the working body, the cooler", "The cylinder, the piston, the spark plug", "The tank, the pump, the wheels", "The heater, the piston, the wheels"], c: 0, ex: "Every heat engine has a heater, a working body and a cooler." },
    { id: "q2", tip: "unic", text: "What does the efficiency of a heat engine express?", opt: ["The ratio of the work per cycle to the heat received from the heater", "The ratio of the heat given away to the heat received", "The work done in one second", "The heat given away to the cooler"], c: 0, ex: "η = L/Q₁." },
    { id: "q3", tip: "af", text: "A heat engine can work without a cooler.", c: false, ex: "False. The working body must give away heat to the cooler to return to its initial state." },
    { id: "q4", tip: "comp", text: "In one cycle an engine receives 2&nbsp;kJ and gives away 1.5&nbsp;kJ. Its efficiency is ___ %.", num: true, c: [25], ex: "η = (2 − 1.5)/2 = 0.25 = 25 %." },
    { id: "q5", tip: "comp", text: "An engine with an efficiency of 30&nbsp;% receives 10&nbsp;kJ per cycle. The work per cycle is ___ kJ.", num: true, c: [3], ex: "L = ηQ₁ = 0.3 × 10 kJ = 3 kJ." },
    { id: "q6", tip: "unic", real: true, text: "In which stroke of the four-stroke engine is useful work done?", opt: ["Intake", "Compression", "Combustion and expansion", "Exhaust"], c: 2, ex: "Only in the third stroke do the burnt gases push the piston and do useful work." },
    { id: "q7", tip: "unic", real: true, text: "How is the fuel ignited in a Diesel engine?", opt: ["By the spark of the plug", "By air heated through strong compression", "By the flame of a burner", "By the friction of the piston"], c: 1, ex: "Air compressed 15–20 times heats up so much that the sprayed fuel ignites by itself." },
    { id: "q8", tip: "af", text: "The efficiency of a heat engine is always less than 1.", c: true, ex: "True: Q₂ > 0, so L = Q₁ − Q₂ < Q₁." },
    { id: "q9", tip: "pot", real: true, text: "Match the engine stroke with what happens in the cylinder.", st: ["Intake", "Compression", "Combustion and expansion", "Exhaust"], dr: ["The burnt gases leave into the atmosphere", "The mixture is compressed and warms up", "The mixture of air and petrol enters", "The gases push the piston down"], c: [2, 1, 3, 0], ex: "Intake, compression, combustion and expansion, exhaust." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In one cycle the working body of an engine receives 6.5&nbsp;kJ from the heater and gives away 5&nbsp;kJ to the cooler. What work does the engine do and what is its efficiency?",
      cer: [{ l: q("Lgz"), u: "kJ", v: 1.5, p: 1 }, { l: q("etm"), u: "%", v: 23.08, p: 1 }], indiciu: "L = Q₁ − Q₂; η = L/Q₁.",
      rez: { seDa: [`${q("Q1t")} = 6.5&nbsp;kJ`, `${q("Q2t")} = 5&nbsp;kJ`], si: [`${q("Q1t")} = 6500&nbsp;J; ${q("Q2t")} = 5000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 1500&nbsp;J`, `${q("etm")} = ${fr("1500", "6500")} ≈ 0.231 = 23.1&nbsp;%`], r: `${q("Lgz")} = 1.5&nbsp;kJ; ${q("etm")} ≈ 23&nbsp;%` } },
    { id: "p2", nivel: 1, text: "An engine with an efficiency of 32&nbsp;% receives 3&nbsp;kJ per cycle from the heater. What work does it do per cycle?",
      cer: [{ l: q("Lgz"), u: "J", v: 960 }], indiciu: "L = ηQ₁.",
      rez: { seDa: [`${q("etm")} = 32&nbsp;%`, `${q("Q1t")} = 3&nbsp;kJ`], si: [`${q("etm")} = 0.32; ${q("Q1t")} = 3000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("etm")}${q("Q1t")} = 0.32 × 3000&nbsp;J = 960&nbsp;J`], r: `${q("Lgz")} = 960&nbsp;J` } },
    { id: "p3", nivel: 2, text: "An engine with an efficiency of 18&nbsp;% does 360&nbsp;J of work per cycle. What heat does it receive from the heater and what heat does it give away to the cooler?",
      cer: [{ l: q("Q1t"), u: "J", v: 2000 }, { l: q("Q2t"), u: "J", v: 1640 }], indiciu: "Q₁ = L/η; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("etm")} = 18&nbsp;%`, `${q("Lgz")} = 360&nbsp;J`], si: [`${q("etm")} = 0.18`], pasi: [`${q("Q1t")} = ${fr("360", "0.18")}&nbsp;J = 2000&nbsp;J`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 1640&nbsp;J`], r: `${q("Q1t")} = 2000&nbsp;J; ${q("Q2t")} = 1640&nbsp;J` } },
    { id: "p4", nivel: 2, text: "A car engine used 2&nbsp;kg of petrol (q = 46&nbsp;MJ/kg). Its efficiency is 25&nbsp;%. How much heat was released by burning the petrol and what useful work did the engine do?",
      cer: [{ l: q("Q1t"), u: "MJ", v: 92 }, { l: q("Lgz"), u: "MJ", v: 23 }], indiciu: "Q₁ = mq; L = ηQ₁.",
      rez: { seDa: [`${q("m")} = 2&nbsp;kg; ${q("qcb")} = 46&nbsp;MJ/kg`, `${q("etm")} = 25&nbsp;%`], si: [`${q("qcb")} = ${s("4.6", 7, "J/kg")}; ${q("etm")} = 0.25`], pasi: [`${q("Q1t")} = ${q("m")}${q("qcb")} = 2 × 46&nbsp;MJ = 92&nbsp;MJ`, `${q("Lgz")} = ${q("etm")}${q("Q1t")} = 0.25 × 92&nbsp;MJ = 23&nbsp;MJ`], r: `${q("Q1t")} = 92&nbsp;MJ; ${q("Lgz")} = 23&nbsp;MJ` } },
    { id: "p5", nivel: 3, text: "A car engine has a useful power of 30&nbsp;kW and an efficiency of 18&nbsp;%. What mass of petrol (q = 46&nbsp;MJ/kg) does the engine use in 1&nbsp;h?",
      cer: [{ l: q("m"), u: "kg", v: 13.04 }], indiciu: "L = Pt; Q₁ = L/η; m = Q₁/q.",
      rez: { seDa: [`<i>P</i> = 30&nbsp;kW; ${q("etm")} = 18&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("3", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4.6", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = ${s("1.08", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${s("6", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} ≈ 13.04&nbsp;kg`], r: `${q("m")} ≈ 13&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "A tractor with a useful power of 21&nbsp;kW worked for 2&nbsp;h and used 16.2&nbsp;kg of diesel fuel (q = 42&nbsp;MJ/kg). What is the efficiency of the engine?",
      cer: [{ l: q("etm"), u: "%", v: 22.22 }], indiciu: "η = Pt/(mq).",
      rez: { seDa: [`<i>P</i> = 21&nbsp;kW; <i>t</i> = 2&nbsp;h`, `${q("m")} = 16.2&nbsp;kg; ${q("qcb")} = 42&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("2.1", 4, "W")}; <i>t</i> = 7200&nbsp;s; ${q("qcb")} = ${s("4.2", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = 2.1${p10(4)} × 7200&nbsp;J = ${s("1.512", 8, "J")}`, `${q("Q1t")} = ${q("m")}${q("qcb")} = 16.2 × 4.2${p10(7)}&nbsp;J = ${s("6.804", 8, "J")}`, `${q("etm")} = ${fr("1.512", "6.804")} ≈ 0.222 = 22.2&nbsp;%`], r: `${q("etm")} ≈ 22&nbsp;%` } }
  ]
};

/* ===================== 2.7 ===================== */
T["2-7"] = {
  intro: "Engineers always try to raise the efficiency of engines. Is there a limit that no engine can exceed? The answer was given in 1824 by the young French engineer Sadi Carnot, who analysed an ideal engine.",
  invata: [
    { t: "p", h: `Sadi Carnot considered an ideal heat engine with no friction and no heat losses, whose working body is an ideal gas. Its cycle, called the <b>Carnot cycle</b>, consists of two isotherms and two adiabats.` },
    { t: "def", titlu: "The Carnot cycle", h: `<p>1→2: <b>isothermal expansion</b> at temperature ${q("T1t")}: the gas receives from the heater the heat ${q("Q1t")} and does work;</p><p>2→3: <b>adiabatic expansion</b>: the gas cools from ${q("T1t")} to ${q("T2t")};</p><p>3→4: <b>isothermal compression</b> at temperature ${q("T2t")}: the gas gives away to the cooler the heat ${q("Q2t")};</p><p>4→1: <b>adiabatic compression</b>: the gas warms up from ${q("T2t")} to ${q("T1t")} and returns to its initial state.</p>` },
    { t: "fig", id: "t2carnot", cap: "The Carnot cycle in p, V coordinates: two isotherms (red and blue) and two adiabats.",
      pts: [
        { x: 33.1, y: 35.4, t: "1→2, the isotherm T₁", d: "Isothermal expansion at the temperature of the heater; the gas receives Q₁.", k: ["a"] },
        { x: 65.6, y: 64.3, t: "2→3, the adiabat", d: "The gas expands with no heat exchange and cools down to T₂.", k: ["b"] },
        { x: 57.5, y: 81.4, t: "3→4, the isotherm T₂", d: "Isothermal compression at the temperature of the cooler; the gas gives away Q₂.", k: ["c"] },
        { x: 27.5, y: 50.0, t: "4→1, the adiabat", d: "Compression with no heat exchange brings the gas back to T₁.", k: ["d"] },
        { x: 52.8, y: 61.4, t: "The work per cycle", d: "The area enclosed by the cycle is the work L = Q₁ − Q₂.", k: ["l"] }
      ] },
    { t: "p", h: `Carnot showed that for his cycle the ratio of the heats equals the ratio of the absolute temperatures of the sources: ${q("Q2t")}/${q("Q1t")} = ${q("T2t")}/${q("T1t")}. From this follows the efficiency of the ideal engine.` },
    { t: "fbox", titlu: "for the efficiency of the ideal (Carnot) engine", f: `${sb("η", "max")} = ${fr(`${q("T1t")} − ${q("T2t")}`, q("T1t"))} = 1 − ${fr(q("T2t"), q("T1t"))}`, q: ["etm", "T1t", "T2t"], forme: { T1t: `${q("T1t")} = ${fr(q("T2t"), `1 − ${sb("η", "max")}`)}`, T2t: `${q("T2t")} = ${q("T1t")}(1 − ${sb("η", "max")})` }, nota: "Temperatures are taken only in kelvins. The efficiency depends only on the temperatures of the heater and the cooler, not on the working body." },
    { t: "def", titlu: "Carnot's theorem", h: `<p><b>No heat engine working between the same temperatures of the heater and the cooler can have an efficiency larger than the ideal Carnot engine.</b> The efficiency of a real engine is smaller because of friction and heat losses.</p><p>The efficiency can be raised by increasing the temperature of the heater or by lowering the temperature of the cooler. The cooler usually has the temperature of the surroundings, so in practice one raises ${q("T1t")}, which is limited by how materials withstand high temperatures.</p>` },
    { t: "sim", nume: "carnot" },
    { t: "ist", img: "img/savant-carnot.webp", sursa: "Coloured portrait", titlu: "Sadi Carnot (1796–1832)", h: "French engineer and physicist. In his work Reflections on the Motive Power of Fire (1824) he showed that a heat engine works only if there is a temperature difference between the heater and the cooler, and he set the limit of efficiency. The work laid the foundations of thermodynamics; he died of cholera at 36." },
    { t: "exemplu", enunt: "An ideal engine has its heater at 400&nbsp;K and its cooler at 300&nbsp;K and does 15&nbsp;kJ of work per cycle. What heat does it receive from the heater and what heat does it give away to the cooler per cycle?",
      seDa: [`${q("T1t")} = 400&nbsp;K; ${q("T2t")} = 300&nbsp;K`, `${q("Lgz")} = 15&nbsp;kJ`], si: [`${q("Lgz")} = ${s("1.5", 4, "J")}`],
      pasi: [`${q("etm")} = 1 − ${fr("300", "400")} = 0.25`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${fr("15", "0.25")}&nbsp;kJ = 60&nbsp;kJ`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 45&nbsp;kJ`], r: `${q("Q1t")} = 60&nbsp;kJ; ${q("Q2t")} = 45&nbsp;kJ` },
    { t: "stop", q: "The cooler of an ideal engine is at 27&nbsp;°C and the heater at 327&nbsp;°C. What is the efficiency of the engine?",
      opt: ["≈ 92 %", "50 %", "8 %", "100 %"], c: 1,
      ex: "T₁ = 600 K, T₂ = 300 K: η = 1 − 300/600 = 0.5. The ratio 27/327 in degrees Celsius gives a wrong result.",
      indiciu: "Convert the temperatures to kelvins." },
    { t: "ret", titlu: "Remember", h: `<p>The Carnot cycle: two isotherms and two adiabats. ${q("Q2t")}/${q("Q1t")} = ${q("T2t")}/${q("T1t")}.</p><p>${sb("η", "max")} = 1 − ${q("T2t")}/${q("T1t")} (temperatures in K). No real engine has a larger efficiency.</p>` },
    { t: "marimi", lista: ["etm", "T1t", "T2t", "Q1t", "Q2t"] },
    { t: "concepte", lista: ["Carnot cycle", "isothermal expansion", "adiabatic expansion", "isothermal compression", "adiabatic compression", "Carnot's theorem"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What processes make up the Carnot cycle?", opt: ["Two isotherms and two adiabats", "Two isobars and two isochores", "Two isotherms and two isobars", "Four adiabats"], c: 0, ex: "The Carnot cycle has two isotherms and two adiabats." },
    { id: "q2", tip: "unic", text: "What does the efficiency of the ideal Carnot engine depend on?", opt: ["Only on the temperatures of the heater and the cooler", "On the nature of the working body", "On the mass of the gas", "On the volume of the cylinder"], c: 0, ex: "η = 1 − T₂/T₁." },
    { id: "q3", tip: "comp", text: "The heater of an ideal engine is at 500&nbsp;K and the cooler at 300&nbsp;K. The efficiency is ___ %.", num: true, c: [40], ex: "η = 1 − 300/500 = 0.4 = 40 %." },
    { id: "q4", tip: "af", text: "A real engine can have a larger efficiency than the Carnot engine working between the same temperatures.", c: false, ex: "False. By Carnot's theorem the ideal engine has the largest possible efficiency." },
    { id: "q5", tip: "mult", text: "How can the efficiency of an ideal engine be raised?", opt: ["By raising the temperature of the heater", "By lowering the temperature of the cooler", "By increasing the mass of the working body", "By replacing the gas with another one"], c: [0, 1], ex: "η depends only on T₁ and T₂: it rises when T₁ rises or T₂ falls." },
    { id: "q6", tip: "af", text: "In the Carnot efficiency formula the temperatures can be taken in degrees Celsius.", c: false, ex: "False: only absolute temperatures, in kelvins." },
    { id: "q7", tip: "comp", text: "An ideal engine with an efficiency of 30&nbsp;% has its cooler at 280&nbsp;K. The temperature of the heater is ___ K.", num: true, c: [400], ex: "T₁ = T₂/(1 − η) = 280/0.7 = 400 K." },
    { id: "q8", tip: "unic", text: "In which part of the Carnot cycle does the gas receive heat from the heater?", opt: ["During isothermal expansion", "During adiabatic expansion", "During isothermal compression", "During adiabatic compression"], c: 0, ex: "On the adiabats there is no heat exchange; during isothermal compression the gas gives away heat." },
    { id: "q9", tip: "pot", text: "Match the stage of the Carnot cycle with what happens.", st: ["Isothermal expansion", "Adiabatic expansion", "Isothermal compression", "Adiabatic compression"], dr: ["The gas gives away Q₂ at T₂", "The gas warms up from T₂ to T₁", "The gas receives Q₁ at T₁", "The gas cools from T₁ to T₂"], c: [2, 3, 0, 1], ex: "1→2 receives Q₁; 2→3 cools; 3→4 gives away Q₂; 4→1 warms up." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The efficiency of an ideal engine is 40&nbsp;%, and the temperature of the cooler is 282&nbsp;K. What is the temperature of the heater?",
      cer: [{ l: q("T1t"), u: "K", v: 470 }], indiciu: "T₁ = T₂/(1 − η).",
      rez: { seDa: [`${q("etm")} = 40&nbsp;%`, `${q("T2t")} = 282&nbsp;K`], si: [`${q("etm")} = 0.4`], pasi: [`${q("T1t")} = ${fr(q("T2t"), `1 − ${q("etm")}`)} = ${fr("282", "0.6")}&nbsp;K = 470&nbsp;K`], r: `${q("T1t")} = 470&nbsp;K` } },
    { id: "p2", nivel: 1, text: "An ideal engine works between 500&nbsp;K and 380&nbsp;K and receives 250&nbsp;kJ per cycle from the heater. How much heat does it give away to the cooler?",
      cer: [{ l: q("Q2t"), u: "kJ", v: 190 }], indiciu: "Q₂/Q₁ = T₂/T₁.",
      rez: { seDa: [`${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 380&nbsp;K`, `${q("Q1t")} = 250&nbsp;kJ`], si: ["the temperatures are already in K"], pasi: [`${q("Q2t")} = ${q("Q1t")}${fr(q("T2t"), q("T1t"))} = 250 × ${fr("380", "500")}&nbsp;kJ = 190&nbsp;kJ`], r: `${q("Q2t")} = 190&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "An ideal engine turns 2/5 of the heat received from the heater into work. The temperature of the cooler is 21&nbsp;°C. What is the temperature of the heater?",
      cer: [{ l: q("T1t"), u: "K", v: 490 }], indiciu: "η = 2/5; convert the temperature of the cooler to kelvins.",
      rez: { seDa: [`${q("etm")} = 2/5`, `${sb("t", "2")} = 21&nbsp;°C`], si: [`${q("T2t")} = 294&nbsp;K; ${q("etm")} = 0.4`], pasi: [`${q("T1t")} = ${fr("294", "1 − 0.4")}&nbsp;K = 490&nbsp;K`], r: `${q("T1t")} = 490&nbsp;K (217&nbsp;°C)` } },
    { id: "p4", nivel: 2, text: "In one cycle an ideal engine receives 5&nbsp;kJ from a heater at 450&nbsp;K and gives away 4&nbsp;kJ to the cooler. Find the temperature of the cooler and the efficiency.",
      cer: [{ l: q("T2t"), u: "K", v: 360 }, { l: q("etm"), u: "%", v: 20 }], indiciu: "T₂ = T₁Q₂/Q₁.",
      rez: { seDa: [`${q("Q1t")} = 5&nbsp;kJ; ${q("T1t")} = 450&nbsp;K`, `${q("Q2t")} = 4&nbsp;kJ`], si: ["the ratio of the heats needs no conversions"], pasi: [`${q("T2t")} = ${q("T1t")}${fr(q("Q2t"), q("Q1t"))} = 450 × 0.8&nbsp;K = 360&nbsp;K`, `${q("etm")} = 1 − 0.8 = 0.2 = 20&nbsp;%`], r: `${q("T2t")} = 360&nbsp;K; ${q("etm")} = 20&nbsp;%` } },
    { id: "p5", nivel: 3, text: "An ideal engine with its heater at 450&nbsp;K and its cooler at 350&nbsp;K did 40&nbsp;MJ of work. How much heat did it receive from the heater and how much did it give away to the cooler?",
      cer: [{ l: q("Q1t"), u: "MJ", v: 180 }, { l: q("Q2t"), u: "MJ", v: 140 }], indiciu: "First calculate the efficiency.",
      rez: { seDa: [`${q("T1t")} = 450&nbsp;K; ${q("T2t")} = 350&nbsp;K`, `${q("Lgz")} = 40&nbsp;MJ`], si: ["the temperatures are already in K"], pasi: [`${q("etm")} = 1 − ${fr("350", "450")} = ${fr("2", "9")} ≈ 0.222`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = 40 × ${fr("9", "2")}&nbsp;MJ = 180&nbsp;MJ`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 140&nbsp;MJ`], r: `${q("Q1t")} = 180&nbsp;MJ; ${q("Q2t")} = 140&nbsp;MJ` } },
    { id: "p6", nivel: 3, text: "The efficiency of an ideal engine is 30&nbsp;%. How many times must the absolute temperature of the heater be increased, with the same cooler temperature, for the efficiency to become 60&nbsp;%?",
      cer: [{ l: `${sb("T", "1")}′/${sb("T", "1")}`, u: "", v: 1.75 }], indiciu: "Write T₂ = T₁(1 − η) for both cases.",
      rez: { seDa: [`${sb("η", "1")} = 30&nbsp;%; ${sb("η", "2")} = 60&nbsp;%`, `${q("T2t")} = const`], si: [`${sb("η", "1")} = 0.3; ${sb("η", "2")} = 0.6`], pasi: [`${q("T2t")} = ${sb("T", "1")}(1 − ${sb("η", "1")}) = ${sb("T", "1")}′(1 − ${sb("η", "2")})`, `${fr(`${sb("T", "1")}′`, sb("T", "1"))} = ${fr("0.7", "0.4")} = 1.75`], r: `1.75 times` } }
  ]
};

/* ===================== 2.8 ===================== */
T["2-8"] = {
  intro: "Heat engines take us to school, produce electricity and work in the fields. But they also have a cost for nature. You will learn how heat engines affect the environment and what can be done to protect it.",
  invata: [
    { t: "p", h: `More than 80&nbsp;% of the energy used by humankind today comes from burning fossil fuels: coal, oil and natural gas. Heat engines have transformed transport, agriculture and industry, but their operation affects the air, the water and the climate.` },
    { t: "def", titlu: "Thermal pollution", h: `<p>Every heat engine gives away to the cooler, that is, to the surroundings, the heat ${q("Q2t")}. At an efficiency of 30–40&nbsp;% more than half of the fuel's heat ends up in the surroundings. The warming of the water used to cool thermal and nuclear power stations is called <b>thermal pollution</b>: less oxygen dissolves in warm water, and fish and water plants suffer.</p>` },
    { t: "def", titlu: "Chemical air pollution", h: `<p>Burning fuel releases into the air <b>carbon dioxide</b> CO₂, <b>carbon monoxide</b> CO (a toxic gas), <b>nitrogen oxides</b> and sulphur oxides (which form acid rain), soot and fine particles. In large cities cars are the main source of air pollution.</p>` },
    { t: "fig", id: "t2sera", cap: "The greenhouse effect: the Sun's radiation passes through the atmosphere, and part of the Earth's infrared radiation is held back by greenhouse gases.",
      pts: [
        { x: 18.0, y: 22.0, t: "The Sun's radiation", d: "Visible light passes almost freely through the atmosphere and warms the Earth's surface.", k: ["s"] },
        { x: 54.0, y: 40.0, t: "Greenhouse gases", d: "CO₂, water vapour and methane absorb the infrared radiation given off by the Earth and send it back towards the surface.", k: ["g"] },
        { x: 80.0, y: 18.0, t: "Outgoing radiation", d: "Only part of the infrared radiation escapes into space.", k: ["o"] },
        { x: 50.0, y: 86.0, t: "The Earth's surface", d: "The more CO₂ there is in the atmosphere, the higher the average surface temperature.", k: ["p"] }
      ] },
    { t: "def", titlu: "The greenhouse effect", h: `<p>The atmosphere lets sunlight through but holds back part of the infrared radiation given off by the warmed Earth. This is called the <b>greenhouse effect</b>; without it the Earth's average temperature would be about −18&nbsp;°C instead of +15&nbsp;°C. However, burning fuel increases the concentration of CO₂ in the atmosphere, and the greenhouse effect grows stronger: the average temperature rises, glaciers melt, the sea level rises, and droughts and storms become more frequent.</p>` },
    { t: "def", titlu: "How we can protect the environment", h: `<p>• raising the efficiency of engines and power stations, so that the same energy comes from less fuel;</p><p>• filters and <b>catalytic converters</b>, which turn CO and nitrogen oxides into less harmful gases;</p><p>• renewable energy sources: the Sun, the wind, water;</p><p>• public transport, cycling, electric cars;</p><p>• saving energy: LED bulbs, thermal insulation of buildings, efficient appliances;</p><p>• planting trees, which absorb CO₂.</p>` },
    { t: "exemplu", enunt: "Burning one litre of petrol releases about 2.3&nbsp;kg of CO₂. A car uses 7&nbsp;L of petrol per 100&nbsp;km and covers 15&nbsp;000&nbsp;km a year. What mass of CO₂ does it give off in a year?",
      seDa: [`2.3&nbsp;kg CO₂ per 1&nbsp;L`, `7&nbsp;L per 100&nbsp;km`, `<i>s</i> = 15&nbsp;000&nbsp;km`], si: ["no conversions are needed"],
      pasi: [`Volume of petrol: <i>V</i> = 7 × ${fr("15 000", "100")}&nbsp;L = 1050&nbsp;L`, `${sb("m", "CO₂")} = 2.3 × 1050&nbsp;kg = 2415&nbsp;kg`], r: `about 2.4&nbsp;t of CO₂` },
    { t: "stop", q: "Why does raising the efficiency of heat engines help protect the environment?",
      opt: ["The engine becomes lighter", "Less fuel is burnt for the same work, so fewer gases and less heat are released", "The engine no longer needs a cooler", "The exhaust gases become cold"], c: 1,
      ex: "Q₁ = L/η: the larger η is, the less heat, and so the less fuel, is needed for the same work.",
      indiciu: "Use the relation Q₁ = L/η." },
    { t: "ret", titlu: "Remember", h: `<p>Heat engines pollute the environment thermally (the heat ${q("Q2t")}) and chemically (CO₂, CO, nitrogen and sulphur oxides, soot). The rising concentration of CO₂ strengthens the greenhouse effect.</p><p>Solutions: higher efficiency, filters and catalytic converters, renewable sources, saving energy.</p>` },
    { t: "concepte", lista: ["thermal pollution", "carbon dioxide", "carbon monoxide", "nitrogen oxides", "greenhouse effect", "catalytic converters"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is thermal pollution?", opt: ["The warming of the surroundings by the heat given away by engines and power stations", "Burning fuel", "Cooling of the atmosphere", "The release of soot"], c: 0, ex: "The heat Q₂ given away to the cooler warms the water and the air." },
    { id: "q2", tip: "unic", text: "Which gas does most to strengthen the greenhouse effect when fuel is burnt?", opt: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], c: 0, ex: "CO₂ forms when any fuel containing carbon is burnt." },
    { id: "q3", tip: "af", text: "Without the greenhouse effect the Earth's average temperature would be much lower.", c: true, ex: "True: about −18 °C instead of +15 °C." },
    { id: "q4", tip: "mult", text: "Which measures reduce the pollution produced by heat engines?", opt: ["Catalytic converters", "Raising the efficiency of engines", "Using renewable sources", "Burning a larger amount of fuel"], c: [0, 1, 2], ex: "More fuel burnt means more pollution." },
    { id: "q5", tip: "unic", text: "Which toxic gas forms when fuel burns incompletely?", opt: ["Carbon monoxide", "Carbon dioxide", "Oxygen", "Water vapour"], c: 0, ex: "Carbon monoxide CO forms when there is not enough oxygen for complete combustion." },
    { id: "q6", tip: "comp", text: "A car gives off 2.3&nbsp;kg of CO₂ per litre of petrol. For 10&nbsp;L, ___ kg of CO₂ are given off.", num: true, c: [23], ex: "2.3 × 10 = 23 kg." },
    { id: "q7", tip: "af", text: "Acid rain is caused by the sulphur and nitrogen oxides in exhaust gases.", c: true, ex: "True: these oxides form acids with the water in the atmosphere." },
    { id: "q8", tip: "unic", text: "Why does the warm water released by power stations harm fish?", opt: ["Less oxygen dissolves in warm water", "Warm water is toxic", "Warm water freezes quickly", "Warm water has a higher density"], c: 0, ex: "The solubility of oxygen falls as the water temperature rises." },
    { id: "q9", tip: "pot", text: "Match the environmental problem with its cause.", st: ["The stronger greenhouse effect", "Acid rain", "Thermal pollution", "Gas poisoning"], dr: ["Sulphur and nitrogen oxides", "The heat given away to the cooler", "The rising concentration of CO₂", "Carbon monoxide"], c: [2, 0, 1, 3], ex: "CO₂ strengthens the greenhouse effect; SO₂ and NOₓ cause acid rain; Q₂ warms the surroundings; CO is toxic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Burning one litre of petrol releases about 2.3&nbsp;kg of CO₂. A car uses 7&nbsp;L per 100&nbsp;km. What mass of CO₂ does it give off per 100&nbsp;km?",
      cer: [{ l: sb("m", "CO₂"), u: "kg", v: 16.1 }], indiciu: "Multiply the mass of CO₂ per litre by the number of litres.",
      rez: { seDa: [`2.3&nbsp;kg CO₂ per 1&nbsp;L`, `<i>V</i> = 7&nbsp;L`], si: ["no conversions are needed"], pasi: [`${sb("m", "CO₂")} = 2.3 × 7&nbsp;kg = 16.1&nbsp;kg`], r: `${sb("m", "CO₂")} = 16.1&nbsp;kg` } },
    { id: "p2", nivel: 1, text: "A thermal power station with an efficiency of 25&nbsp;% receives 240&nbsp;MJ by burning fuel. How much energy does it turn into useful work and how much heat does it give away to the surroundings?",
      cer: [{ l: q("Lgz"), u: "MJ", v: 60 }, { l: q("Q2t"), u: "MJ", v: 180 }], indiciu: "L = ηQ₁; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("etm")} = 25&nbsp;%`, `${q("Q1t")} = 240&nbsp;MJ`], si: [`${q("etm")} = 0.25`], pasi: [`${q("Lgz")} = 0.25 × 240&nbsp;MJ = 60&nbsp;MJ`, `${q("Q2t")} = 240 − 60 = 180&nbsp;MJ`], r: `${q("Lgz")} = 60&nbsp;MJ; ${q("Q2t")} = 180&nbsp;MJ` } },
    { id: "p3", nivel: 2, text: "A car uses 7&nbsp;L of petrol per 100&nbsp;km and covers 15&nbsp;000&nbsp;km a year. Burning one litre releases 2.3&nbsp;kg of CO₂. A mature tree absorbs about 22&nbsp;kg of CO₂ a year. How many trees would absorb the CO₂ given off by the car in a year?",
      cer: [{ l: "<i>N</i>", u: "copaci", v: 110 }], indiciu: "First calculate the mass of CO₂ given off in a year.",
      rez: { seDa: [`7&nbsp;L per 100&nbsp;km; <i>s</i> = 15&nbsp;000&nbsp;km`, `2.3&nbsp;kg CO₂ per 1&nbsp;L`, `22&nbsp;kg CO₂ per year for one tree`], si: ["no conversions are needed"], pasi: [`<i>V</i> = 1050&nbsp;L; ${sb("m", "CO₂")} = 2.3 × 1050&nbsp;kg = 2415&nbsp;kg`, `<i>N</i> = ${fr("2415", "22")} ≈ 110`], r: `about 110 trees` } },
    { id: "p4", nivel: 2, text: "A family replaces 10 bulbs of 100&nbsp;W with 12&nbsp;W LED bulbs. The bulbs are on for 4&nbsp;h a day, 30 days a month. How much electrical energy is saved in a month? What mass of CO₂ is kept out of the atmosphere, if producing one kilowatt-hour gives off 0.45&nbsp;kg of CO₂?",
      cer: [{ l: "<i>W</i>", u: "kWh", v: 105.6 }, { l: sb("m", "CO₂"), u: "kg", v: 47.52 }], indiciu: "The power saved is 10 × (100 − 12) W.",
      rez: { seDa: [`<i>N</i> = 10; ${sb("P", "1")} = 100&nbsp;W; ${sb("P", "2")} = 12&nbsp;W`, `<i>t</i> = 4&nbsp;h × 30 = 120&nbsp;h`, `0.45&nbsp;kg CO₂ per 1&nbsp;kWh`], si: ["the energy is expressed in kWh"], pasi: [`Δ<i>P</i> = 10 × 88&nbsp;W = 880&nbsp;W = 0.88&nbsp;kW`, `<i>W</i> = 0.88 × 120&nbsp;kWh = 105.6&nbsp;kWh`, `${sb("m", "CO₂")} = 0.45 × 105.6&nbsp;kg ≈ 47.5&nbsp;kg`], r: `<i>W</i> = 105.6&nbsp;kWh; ${sb("m", "CO₂")} ≈ 47.5&nbsp;kg` } },
    { id: "p5", nivel: 3, text: "A coal-fired power station (q = 29&nbsp;MJ/kg) has an efficiency of 35&nbsp;%. What mass of coal is burnt to produce 1000&nbsp;kWh of electrical energy? How much heat is given away to the surroundings? (1&nbsp;kWh = 3.6&nbsp;MJ.)",
      cer: [{ l: q("m"), u: "kg", v: 354.7 }, { l: q("Q2t"), u: "GJ", v: 6.686 }], indiciu: "L = 3600 MJ; Q₁ = L/η; m = Q₁/q; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("qcb")} = 29&nbsp;MJ/kg; ${q("etm")} = 35&nbsp;%`, `<i>W</i> = 1000&nbsp;kWh`], si: [`${q("Lgz")} = 3600&nbsp;MJ = ${s("3.6", 9, "J")}`], pasi: [`${q("Q1t")} = ${fr("3600", "0.35")}&nbsp;MJ ≈ 10&nbsp;286&nbsp;MJ`, `${q("m")} = ${fr("10 286", "29")}&nbsp;kg ≈ 354.7&nbsp;kg`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} ≈ 6686&nbsp;MJ ≈ 6.69&nbsp;GJ`], r: `${q("m")} ≈ 355&nbsp;kg; ${q("Q2t")} ≈ 6.7&nbsp;GJ` } },
    { id: "p6", nivel: 3, text: "A power station has an efficiency of 30&nbsp;%. After modernisation the efficiency becomes 40&nbsp;%, and the useful power stays the same. By what percentage does the fuel consumption fall?",
      cer: [{ l: "decrease", u: "%", v: 25 }], indiciu: "The consumption is proportional to Q₁ = L/η.",
      rez: { seDa: [`${sb("η", "1")} = 30&nbsp;%; ${sb("η", "2")} = 40&nbsp;%`, `${q("Lgz")} = const`], si: [`${sb("η", "1")} = 0.3; ${sb("η", "2")} = 0.4`], pasi: [`${fr(`${sb("m", "2")}`, `${sb("m", "1")}`)} = ${fr(`${sb("Q", "1")}′`, sb("Q", "1"))} = ${fr(sb("η", "1"), sb("η", "2"))} = ${fr("0.3", "0.4")} = 0.75`, `The consumption falls by 1 − 0.75 = 0.25 = 25&nbsp;%`], r: `by 25&nbsp;%` } }
  ]
};

/* ===================== 2.9 (e) ===================== */
T["2-9"] = {
  intro: "A bicycle pump warms up, and the gas leaving a spray can cools it. Both are almost adiabatic processes. You will learn the equation that links the pressure and the volume of a gas in an adiabatic process.",
  invata: [
    { t: "p", h: `In an adiabatic process the gas exchanges no heat with the surroundings: ${q("Qc")} = 0, so ${q("Lgz")} = −Δ${q("Ui")} = −${q("niu")}${q("CMV")}Δ${q("Tk")}. The pressure, the volume and the temperature change at the same time, so the Boyle–Mariotte, Gay-Lussac and Charles laws do not apply.` },
    { t: "def", titlu: "The adiabatic index", h: `<p>The ratio of the molar heat capacity at constant pressure to the molar heat capacity at constant volume is called the <b>adiabatic index</b> (adiabatic exponent): ${q("gad")} = ${q("CMp")}/${q("CMV")} = ${sb("c", "p")}/${sb("c", "V")}.</p><p>For a monatomic ideal gas ${q("CMV")} = (3/2)${q("Rg")}, ${q("CMp")} = (5/2)${q("Rg")}, so ${q("gad")} = 5/3 ≈ 1.67. For diatomic gases (nitrogen, oxygen, air) ${q("gad")} ≈ 1.4.</p>` },
    { t: "fbox", titlu: "for Poisson's equation", f: `${q("pg")}${q("Vg")}<sup>${q("gad")}</sup> = const`, q: ["pg", "Vg", "gad"], forme: { pg: `${sb("p", "2")} = ${sb("p", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ</sup>` }, nota: "Using pV = νRT we also get TVᵞ⁻¹ = const: T₂ = T₁(V₁/V₂)ᵞ⁻¹." },
    { t: "fig", id: "t2poisson", cap: "The adiabat pV^γ = const falls more steeply than the isotherm pV = const passing through the same state.",
      pts: [
        { x: 30.6, y: 21.4, t: "The common state", d: "An isotherm and an adiabat pass through state 1.", k: ["s"] },
        { x: 70.0, y: 62.9, t: "The isotherm", d: "pV = const: the pressure falls 2 times when the volume grows 2 times.", k: ["t"] },
        { x: 70.0, y: 80.7, t: "The adiabat", d: "pV^γ = const: the pressure falls 2^γ ≈ 3.2 times for a monatomic gas.", k: ["a"] }
      ] },
    { t: "p", h: `In adiabatic expansion the volume grows and the temperature falls, so the pressure falls faster than in isothermal expansion: the adiabat is steeper than the isotherm. The work in an adiabatic process is ${q("Lgz")} = ${q("niu")}${q("CMV")}(${sb("T", "1")} − ${sb("T", "2")}) = (${sb("p", "1")}${sb("V", "1")} − ${sb("p", "2")}${sb("V", "2")})/(${q("gad")} − 1).` },
    { t: "p", h: `Heating by adiabatic compression ignites the fuel in a Diesel engine. Cooling by adiabatic expansion forms clouds: rising moist air expands, cools, and the water vapour condenses.` },
    { t: "ist", img: "img/savant-poisson.webp", sursa: "19th-century lithograph", titlu: "Siméon Denis Poisson (1781–1840)", h: "French mathematician and physicist, professor at the École Polytechnique in Paris. He derived the equation of the adiabatic process in 1823 and worked in mechanics, electrostatics and probability theory; the Poisson distribution in statistics bears his name." },
    { t: "sim", nume: "adiabata" },
    { t: "exemplu", enunt: "A monatomic ideal gas has a pressure of 100&nbsp;kPa and a temperature of 300&nbsp;K. The gas expands adiabatically to twice its volume. Find the final pressure and temperature.",
      seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("V", "2")} = 2${sb("V", "1")}; ${q("gad")} = 5/3`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`],
      pasi: [`${sb("p", "2")} = ${sb("p", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ</sup> = 100 × 2<sup>−5/3</sup>&nbsp;kPa ≈ ${fr("100", "3.175")}&nbsp;kPa ≈ 31.5&nbsp;kPa`, `${sb("T", "2")} = ${sb("T", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ−1</sup> = 300 × 2<sup>−2/3</sup>&nbsp;K ≈ 300 × 0.63&nbsp;K ≈ 189&nbsp;K`], r: `${sb("p", "2")} ≈ 31.5&nbsp;kPa; ${sb("T", "2")} ≈ 189&nbsp;K` },
    { t: "stop", q: "A gas expands once isothermally and once adiabatically, from the same volume to the same final volume. In which case is the final pressure smaller?",
      opt: ["During isothermal expansion", "During adiabatic expansion", "The pressures are equal", "It cannot be said"], c: 1,
      ex: "In adiabatic expansion the gas also cools, so the pressure falls more.",
      indiciu: "Think about what happens to the temperature in each case." },
    { t: "ret", titlu: "Remember", h: `<p>${q("gad")} = ${q("CMp")}/${q("CMV")}: 5/3 for a monatomic gas, 1.4 for a diatomic one.</p><p>Poisson's equation: ${q("pg")}${q("Vg")}<sup>γ</sup> = const; ${q("Tk")}${q("Vg")}<sup>γ−1</sup> = const. The adiabat is steeper than the isotherm.</p>` },
    { t: "marimi", lista: ["gad", "CMp", "CMV", "pg", "Vg"] },
    { t: "concepte", lista: ["adiabatic index", "Poisson's equation", "adiabat"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the adiabatic index γ?", opt: ["The ratio CMp/CMV", "The difference CMp − CMV", "The product pV", "The ratio T₂/T₁"], c: 0, ex: "γ = CMp/CMV = cp/cV." },
    { id: "q2", tip: "comp", text: "For a monatomic ideal gas the adiabatic index is γ = 5/___.", num: true, c: [3], ex: "γ = (5/2)R : (3/2)R = 5/3." },
    { id: "q3", tip: "unic", text: "How is Poisson's equation written?", opt: ["pV^γ = const", "pV = const", "p/T = const", "V/T = const"], c: 0, ex: "The equation of the adiabatic process: pV^γ = const." },
    { id: "q4", tip: "af", text: "The adiabat through a given state is steeper than the isotherm through the same state.", c: true, ex: "True: in adiabatic expansion the pressure also falls because of cooling." },
    { id: "q5", tip: "unic", text: "What happens to the temperature of a gas during adiabatic expansion?", opt: ["It decreases", "It increases", "It stays constant", "It depends on the pressure"], c: 0, ex: "L = −ΔU > 0, so the internal energy and the temperature decrease." },
    { id: "q6", tip: "comp", text: "For air (diatomic) the adiabatic index is about ___.", num: true, c: [1.4], ex: "For diatomic gases γ ≈ 1.4." },
    { id: "q7", tip: "af", text: "The formation of clouds is explained by the cooling of air during adiabatic expansion.", c: true, ex: "True: rising air expands, cools, and the vapour condenses." },
    { id: "q8", tip: "unic", text: "Which relation links the temperature and the volume in an adiabatic process?", opt: ["TVᵞ⁻¹ = const", "TV = const", "T/V = const", "TV^γ = const"], c: 0, ex: "From pV^γ = const and pV = νRT it follows that TVᵞ⁻¹ = const." },
    { id: "q9", tip: "pot", text: "Match the process with its equation.", st: ["Isothermal", "Adiabatic", "Isobaric", "Isochoric"], dr: ["V/T = const", "pV^γ = const", "p/T = const", "pV = const"], c: [3, 1, 0, 2], ex: "Isothermal: pV; adiabatic: pV^γ; isobaric: V/T; isochoric: p/T." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "External forces do 5.49&nbsp;kJ of work in the adiabatic compression of 2&nbsp;mol of helium. By how much does the internal energy increase and by how much does the temperature of the helium rise?",
      cer: [{ l: `Δ${q("Ui")}`, u: "kJ", v: 5.49 }, { l: `Δ${q("Tk")}`, u: "K", v: 220.2 }], indiciu: "Q = 0, so ΔU = L′.",
      rez: { seDa: [`${q("Lpr")} = 5.49&nbsp;kJ`, `${q("niu")} = 2&nbsp;mol`], si: [`${q("Lpr")} = 5490&nbsp;J`], pasi: [`Δ${q("Ui")} = ${q("Lpr")} = 5.49&nbsp;kJ`, `Δ${q("Tk")} = ${fr(`2Δ${q("Ui")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("10 980", "49.86")}&nbsp;K ≈ 220&nbsp;K`], r: `Δ${q("Ui")} = 5.49&nbsp;kJ; Δ${q("Tk")} ≈ 220&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Find the specific heat capacities of helium (M = 0.004&nbsp;kg/mol) at constant volume and at constant pressure.",
      cer: [{ l: sb("c", "V"), u: "J/(kg·K)", v: 3116 }, { l: sb("c", "p"), u: "J/(kg·K)", v: 5194 }], indiciu: "c = C_M/M.",
      rez: { seDa: [`${q("Mm")} = 0.004&nbsp;kg/mol`, `monatomic gas`], si: ["the data are in SI units"], pasi: [`${sb("c", "V")} = ${fr(`1.5${q("Rg")}`, q("Mm"))} = ${fr("12.465", "0.004")}&nbsp;J/(kg·K) ≈ 3116&nbsp;J/(kg·K)`, `${sb("c", "p")} = ${fr(`2.5${q("Rg")}`, q("Mm"))} = ${fr("20.775", "0.004")}&nbsp;J/(kg·K) ≈ 5194&nbsp;J/(kg·K)`], r: `${sb("c", "V")} ≈ 3.1&nbsp;kJ/(kg·K); ${sb("c", "p")} ≈ 5.2&nbsp;kJ/(kg·K)` } },
    { id: "p3", nivel: 2, text: "For a gas the difference between the specific heat capacity at constant pressure and that at constant volume is 260&nbsp;J/(kg·K). What is the molar mass of the gas? Which gas could it be?",
      cer: [{ l: q("Mm"), u: "kg/mol", v: 0.032 }], indiciu: "cp − cV = R/M.",
      rez: { seDa: [`${sb("c", "p")} − ${sb("c", "V")} = 260&nbsp;J/(kg·K)`], si: ["the data are in SI units"], pasi: [`${q("Mm")} = ${fr(q("Rg"), `${sb("c", "p")} − ${sb("c", "V")}`)} = ${fr("8.31", "260")}&nbsp;kg/mol ≈ 0.032&nbsp;kg/mol`, `The gas is oxygen O₂`], r: `${q("Mm")} ≈ 0.032&nbsp;kg/mol (oxygen)` } },
    { id: "p4", nivel: 2, text: "A monatomic ideal gas at a pressure of 100&nbsp;kPa and a temperature of 300&nbsp;K expands adiabatically to twice its volume. Find the final pressure and temperature.",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 31.5 }, { l: sb("T", "2"), u: "K", v: 189 }], indiciu: "p₂ = p₁(V₁/V₂)^γ; T₂ = T₁(V₁/V₂)ᵞ⁻¹.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("V", "2")}/${sb("V", "1")} = 2; ${q("gad")} = 5/3`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("p", "2")} = 100 × 2<sup>−5/3</sup>&nbsp;kPa ≈ 31.5&nbsp;kPa`, `${sb("T", "2")} = 300 × 2<sup>−2/3</sup>&nbsp;K ≈ 189&nbsp;K`], r: `${sb("p", "2")} ≈ 31.5&nbsp;kPa; ${sb("T", "2")} ≈ 189&nbsp;K` } },
    { id: "p5", nivel: 3, text: "In the cylinder of a Diesel engine, air (γ = 1.4) at 300&nbsp;K and 100&nbsp;kPa is compressed adiabatically 16 times. Find the temperature and pressure of the air at the end of compression.",
      cer: [{ l: sb("T", "2"), u: "K", v: 909.4 }, { l: sb("p", "2"), u: "MPa", v: 4.85 }], indiciu: "16^0.4 ≈ 3.03; 16^1.4 ≈ 48.5.",
      rez: { seDa: [`${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "1")}/${sb("V", "2")} = 16; ${q("gad")} = 1.4`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("T", "2")} = ${sb("T", "1")} · 16<sup>0.4</sup> ≈ 300 × 3.03&nbsp;K ≈ 909&nbsp;K`, `${sb("p", "2")} = ${sb("p", "1")} · 16<sup>1.4</sup> ≈ 10<sup>5</sup> × 48.5&nbsp;Pa ≈ 4.85&nbsp;MPa`], r: `${sb("T", "2")} ≈ 909&nbsp;K; ${sb("p", "2")} ≈ 4.85&nbsp;MPa` } },
    { id: "p6", nivel: 3, text: "A monatomic ideal gas occupies 2&nbsp;L at a pressure of 100&nbsp;kPa. The gas expands adiabatically to 4&nbsp;L. What work does the gas do?",
      cer: [{ l: q("Lgz"), u: "J", v: 111 }], indiciu: "Calculate p₂, then L = (p₁V₁ − p₂V₂)/(γ − 1).",
      rez: { seDa: [`${sb("V", "1")} = 2&nbsp;L; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "2")} = 4&nbsp;L; ${q("gad")} = 5/3`], si: [`${sb("V", "1")} = ${s("2", -3, "m³")}; ${sb("V", "2")} = ${s("4", -3, "m³")}; ${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("p", "2")} = ${sb("p", "1")} · 2<sup>−5/3</sup> ≈ 31.5&nbsp;kPa`, `${sb("p", "1")}${sb("V", "1")} = 200&nbsp;J; ${sb("p", "2")}${sb("V", "2")} ≈ 126&nbsp;J`, `${q("Lgz")} = ${fr("200 − 126", "2/3")}&nbsp;J ≈ 111&nbsp;J`], r: `${q("Lgz")} ≈ 111&nbsp;J` } }
  ]
};

/* ===================== 2.10 (e) ===================== */
T["2-10"] = {
  intro: "The kitchen fridge takes heat out of its cold inside and gives it to the warmer air of the room. Heat never passes this way by itself. You will learn how refrigerators and heat pumps work and how efficient they can be.",
  invata: [
    { t: "p", h: `If the cycle of a heat engine is run in reverse, the working body receives the heat ${q("Q2t")} from the cold body, receives the work ${q("Lpr")} from external forces and gives away to the hot body the heat ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}. Such a device is called a <b>refrigerator</b>.` },
    { t: "fig", id: "t2frigider", cap: "Diagram of a refrigerator: the work L′ of the compressor carries the heat Q₂ from the cold body to the hot body.",
      pts: [
        { x: 50.0, y: 13.0, t: "The hot body (the room)", d: "It has the temperature T₁ and receives the heat Q₁ = Q₂ + L′.", k: ["c"] },
        { x: 50.0, y: 50.0, t: "The refrigerant", d: "A highly volatile liquid that evaporates inside the fridge and condenses in the grille at the back.", k: ["a"] },
        { x: 16.0, y: 50.0, t: "The work of the compressor", d: "The compressor, driven by the electric motor, does the work L′.", k: ["l"] },
        { x: 50.0, y: 87.0, t: "The cold body (the inside of the fridge)", d: "It has the temperature T₂ < T₁. The refrigerant takes the heat Q₂ from it.", k: ["r"] }
      ] },
    { t: "def", titlu: "The compressor fridge", h: `<p>The refrigerant is a liquid that boils at a low temperature. In the <b>evaporator</b> inside the fridge it evaporates and takes the heat ${q("Q2t")} from the food. The <b>compressor</b> compresses the vapour, which warms up. In the <b>condenser</b> (the grille at the back) the vapour condenses and gives away to the room air the heat ${q("Q1t")}. The liquid then passes through a narrow tube back to the evaporator, and the cycle repeats.</p>` },
    { t: "fbox", titlu: "for the coefficient of performance of a refrigerator", f: `${q("epf")} = ${fr(q("Q2t"), q("Lpr"))}`, q: ["epf", "Q2t", "Lpr"], forme: { Lpr: `${q("Lpr")} = ${fr(q("Q2t"), q("epf"))}`, Q2t: `${q("Q2t")} = ${q("epf")}${q("Lpr")}` }, nota: "The coefficient of performance can be greater than 1: the fridge removes more heat from inside than the electrical energy it uses." },
    { t: "p", h: `For an ideal refrigerator (the Carnot cycle run in reverse) ${q("epf")}<sub>max</sub> = ${q("T2t")}/(${q("T1t")} − ${q("T2t")}). The smaller the temperature difference, the more efficiently the fridge works; that is why a fridge is not placed next to a cooker or a radiator.` },
    { t: "def", titlu: "The heat pump", h: `<p>The same machine can heat a house: it takes the heat ${q("Q2t")} from the outside air, the ground or water and gives the home the heat ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}. Its efficiency is judged by the ratio ${q("Q1t")}/${q("Lpr")}, which for an ideal pump equals ${q("T1t")}/(${q("T1t")} − ${q("T2t")}). A heat pump gives the home 3–5 times more heat than the electrical energy it uses.</p>` },
    { t: "sim", nume: "frigider" },
    { t: "exemplu", enunt: "The compressor of a fridge does 290&nbsp;J of work, and 870&nbsp;J is taken from inside the fridge. What is the coefficient of performance and what heat does the room air receive?",
      seDa: [`${q("Lpr")} = 290&nbsp;J`, `${q("Q2t")} = 870&nbsp;J`], si: ["the data are in SI units"],
      pasi: [`${q("epf")} = ${fr("870", "290")} = 3 = 300&nbsp;%`, `${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")} = 1160&nbsp;J`], r: `${q("epf")} = 3; ${q("Q1t")} = 1160&nbsp;J` },
    { t: "stop", q: "Does a kitchen warm up or cool down if the fridge is left running with its door open?",
      opt: ["It cools down", "It warms up", "The temperature does not change", "It depends on the season"], c: 1,
      ex: "The fridge gives the room Q₁ = Q₂ + L′: the heat taken out of the room returns to it, plus the work of the compressor.",
      indiciu: "Compare the heat taken from the room with the heat given to the room." },
    { t: "ret", titlu: "Remember", h: `<p>The refrigerator: ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}; ${q("epf")} = ${q("Q2t")}/${q("Lpr")}; ideal ${q("epf")} = ${q("T2t")}/(${q("T1t")} − ${q("T2t")}).</p><p>The heat pump heats the home with heat taken from the cold surroundings.</p>` },
    { t: "marimi", lista: ["epf", "Q1t", "Q2t", "Lpr"] },
    { t: "concepte", lista: ["refrigerator", "evaporator", "Compressor", "condenser", "The heat pump"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does a refrigerator do?", opt: ["It carries heat from a cold body to a hot one using the work of external forces", "It turns heat into work", "It makes cold out of nothing", "It cools the air without using energy"], c: 0, ex: "Q₁ = Q₂ + L′: without work, heat does not pass from cold to hot." },
    { id: "q2", tip: "comp", text: "A fridge takes 600&nbsp;J from its inside while the compressor does 200&nbsp;J. The coefficient of performance is ___.", num: true, c: [3], ex: "ε = 600/200 = 3." },
    { id: "q3", tip: "af", text: "The coefficient of performance cannot be greater than 1.", c: false, ex: "False. ε = Q₂/L′ can be greater than 1." },
    { id: "q4", tip: "unic", text: "Where does the fridge give away the heat taken from inside?", opt: ["To the room air, through the grille at the back", "To the food", "To the power grid", "Nowhere, the heat disappears"], c: 0, ex: "In the condenser at the back the refrigerant gives away heat to the room air." },
    { id: "q5", tip: "comp", text: "A fridge with ε = 4 takes 2000&nbsp;J from inside. The work of the compressor is ___ J.", num: true, c: [500], ex: "L′ = Q₂/ε = 500 J." },
    { id: "q6", tip: "af", text: "A heat pump can give the home more heat than the electrical energy it uses.", c: true, ex: "True: Q₁ = Q₂ + L′ > L′." },
    { id: "q7", tip: "unic", text: "Why is a fridge not placed next to a radiator?", opt: ["The temperature difference grows and the efficiency falls", "The radiator damages the compressor", "The refrigerant freezes", "The fridge discharges electrically"], c: 0, ex: "ε_max = T₂/(T₁ − T₂) falls as T₁ rises." },
    { id: "q8", tip: "comp", text: "A fridge takes 870&nbsp;J from inside, and the compressor does 290&nbsp;J. The room receives ___ J.", num: true, c: [1160], ex: "Q₁ = 870 + 290 = 1160 J." },
    { id: "q9", tip: "pot", text: "Match the part of the fridge with its role.", st: ["The evaporator", "Compressor", "The condenser", "The narrow tube"], dr: ["It compresses the refrigerant vapour", "The refrigerant condenses and gives away heat to the room", "The refrigerant evaporates and takes heat from inside", "It returns the liquid to the evaporator at low pressure"], c: [2, 0, 1, 3], ex: "Evaporation inside, compression, condensation at the back, then the liquid returns." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The compressor of a fridge does 200&nbsp;J of work, and 600&nbsp;J is taken from inside. Find the coefficient of performance and the heat given away to the room.",
      cer: [{ l: q("epf"), u: "", v: 3 }, { l: q("Q1t"), u: "J", v: 800 }], indiciu: "ε = Q₂/L′; Q₁ = Q₂ + L′.",
      rez: { seDa: [`${q("Lpr")} = 200&nbsp;J`, `${q("Q2t")} = 600&nbsp;J`], si: ["the data are in SI units"], pasi: [`${q("epf")} = ${fr("600", "200")} = 3`, `${q("Q1t")} = 600 + 200 = 800&nbsp;J`], r: `${q("epf")} = 3; ${q("Q1t")} = 800&nbsp;J` } },
    { id: "p2", nivel: 1, text: "A fridge has a coefficient of performance of 4. What heat does it take from inside when the compressor does 500&nbsp;J of work?",
      cer: [{ l: q("Q2t"), u: "J", v: 2000 }], indiciu: "Q₂ = εL′.",
      rez: { seDa: [`${q("epf")} = 4`, `${q("Lpr")} = 500&nbsp;J`], si: ["the data are in SI units"], pasi: [`${q("Q2t")} = ${q("epf")}${q("Lpr")} = 4 × 500&nbsp;J = 2000&nbsp;J`], r: `${q("Q2t")} = 2000&nbsp;J` } },
    { id: "p3", nivel: 2, text: "In the freezer of an ideal fridge the temperature is −18&nbsp;°C, and in the room 30&nbsp;°C. What is the maximum coefficient of performance?",
      cer: [{ l: q("epf"), u: "", v: 5.31 }], indiciu: "ε = T₂/(T₁ − T₂), with the temperatures in kelvins.",
      rez: { seDa: [`${sb("t", "2")} = −18&nbsp;°C; ${sb("t", "1")} = 30&nbsp;°C`], si: [`${q("T2t")} = 255&nbsp;K; ${q("T1t")} = 303&nbsp;K`], pasi: [`${q("epf")} = ${fr("255", "303 − 255")} = ${fr("255", "48")} ≈ 5.3`], r: `${q("epf")} ≈ 5.3` } },
    { id: "p4", nivel: 2, text: "The compressor of a fridge has a power of 100&nbsp;W, and the coefficient of performance is 3. What heat does the fridge take from inside in one hour and what heat does it give away to the room?",
      cer: [{ l: q("Q2t"), u: "MJ", v: 1.08 }, { l: q("Q1t"), u: "MJ", v: 1.44 }], indiciu: "L′ = Pt; Q₂ = εL′.",
      rez: { seDa: [`<i>P</i> = 100&nbsp;W; ${q("epf")} = 3`, `<i>t</i> = 1&nbsp;h`], si: [`<i>t</i> = 3600&nbsp;s`], pasi: [`${q("Lpr")} = <i>Pt</i> = 360&nbsp;000&nbsp;J`, `${q("Q2t")} = 3 × 360&nbsp;000&nbsp;J = 1.08&nbsp;MJ`, `${q("Q1t")} = 1.08 + 0.36 = 1.44&nbsp;MJ`], r: `${q("Q2t")} = 1.08&nbsp;MJ; ${q("Q1t")} = 1.44&nbsp;MJ` } },
    { id: "p5", nivel: 3, text: "An ideal heat pump heats a house to 25&nbsp;°C, taking heat from the outside air at 0&nbsp;°C. What work must the compressor do for the home to receive 36&nbsp;MJ of heat?",
      cer: [{ l: q("Lpr"), u: "MJ", v: 3.02 }], indiciu: "Q₁/L′ = T₁/(T₁ − T₂).",
      rez: { seDa: [`${sb("t", "1")} = 25&nbsp;°C; ${sb("t", "2")} = 0&nbsp;°C`, `${q("Q1t")} = 36&nbsp;MJ`], si: [`${q("T1t")} = 298&nbsp;K; ${q("T2t")} = 273&nbsp;K`], pasi: [`${fr(q("Q1t"), q("Lpr"))} = ${fr("298", "25")} ≈ 11.92`, `${q("Lpr")} = ${fr("36", "11.92")}&nbsp;MJ ≈ 3.02&nbsp;MJ`], r: `${q("Lpr")} ≈ 3&nbsp;MJ` } },
    { id: "p6", nivel: 3, text: "In a fridge with a coefficient of performance of 4, 1&nbsp;kg of water at 0&nbsp;°C is turned into ice. What work does the compressor do and what heat does the room receive? (λ = 334&nbsp;kJ/kg.)",
      cer: [{ l: q("Lpr"), u: "kJ", v: 83.5 }, { l: q("Q1t"), u: "kJ", v: 417.5 }], indiciu: "The heat taken from the water is Q₂ = mλ.",
      rez: { seDa: [`${q("epf")} = 4`, `${q("m")} = 1&nbsp;kg; ${q("lamT")} = 334&nbsp;kJ/kg`], si: [`${q("lamT")} = ${s("3.34", 5, "J/kg")}`], pasi: [`${q("Q2t")} = ${q("m")}${q("lamT")} = 334&nbsp;kJ`, `${q("Lpr")} = ${fr("334", "4")}&nbsp;kJ = 83.5&nbsp;kJ`, `${q("Q1t")} = 334 + 83.5 = 417.5&nbsp;kJ`], r: `${q("Lpr")} = 83.5&nbsp;kJ; ${q("Q1t")} = 417.5&nbsp;kJ` } }
  ]
};

/* ===================== 2.11 (e) ===================== */
T["2-11"] = {
  intro: "Hot tea left on the table cools down, but cold tea never warms up by itself by taking heat from the room air. The first law does not forbid the second process. You will learn the law that sets the direction in which processes in nature run.",
  invata: [
    { t: "p", h: `The first law of thermodynamics only shows that energy is conserved. It does not say in which direction processes run. Experience shows, however, that many processes run by themselves in one direction only: heat passes from the hot body to the cold one, a gas fills the whole vessel, a pendulum stopped by friction does not start swinging again by itself.` },
    { t: "def", titlu: "Reversible and irreversible processes", h: `<p>A process is called <b>reversible</b> if it can also run in the opposite direction, passing through the same intermediate states, with no changes in the surrounding bodies. Processes without this property are called <b>irreversible</b>. All real processes involving friction, heat exchange across a finite temperature difference or diffusion are irreversible.</p>` },
    { t: "fig", id: "t2ireversibil", cap: "Heat passes by itself only from the hot body to the cold one; in the opposite direction it passes only with the help of external work.",
      pts: [
        { x: 18.0, y: 40.0, t: "The hot body", d: "It has the higher temperature; it gives away heat until the temperatures are equal.", k: ["c"] },
        { x: 82.0, y: 40.0, t: "The cold body", d: "It receives heat and warms up.", k: ["r"] },
        { x: 50.0, y: 28.0, t: "The natural direction", d: "From hot to cold, heat passes by itself.", k: ["n"] },
        { x: 50.0, y: 74.0, t: "The opposite direction", d: "From cold to hot, heat passes only in a refrigerator, at the expense of external work.", k: ["i"] }
      ] },
    { t: "def", titlu: "The second law of thermodynamics", h: `<p><b>Clausius's statement:</b> heat cannot pass by itself from a colder body to a hotter body.</p><p><b>Thomson's (Lord Kelvin's) statement:</b> no cyclic process is possible whose only result is to turn into work the heat received from a single body (without giving part of the heat to a colder body).</p><p>The two statements are equivalent: if one were broken, the other would be broken too.</p>` },
    { t: "p", h: `An engine that turned into work all the heat taken, for example, from ocean water, with no cooler, would be called a <b>perpetual motion machine of the second kind</b>. It would not break the law of conservation of energy, but it is impossible by the second law. That is why every heat engine needs a cooler, and its efficiency is less than 1 and cannot exceed the Carnot efficiency.` },
    { t: "ist", imgs: [["img/savant-clausius.webp", "Rudolf Clausius"], ["img/savant-kelvin.webp", "William Thomson, Lord Kelvin"]], titlu: "Rudolf Clausius (1822–1888) and William Thomson, Lord Kelvin (1824–1907)", h: "The German physicist Rudolf Clausius stated the second law in 1850 and introduced the quantity called entropy. The British physicist William Thomson, who became Lord Kelvin, gave an equivalent statement in 1851 and introduced the absolute temperature scale that bears his name." },
    { t: "exemplu", enunt: "An inventor claims that his engine receives 2&nbsp;kJ from a heater at 500&nbsp;K and gives away 1.2&nbsp;kJ to a cooler at 350&nbsp;K. Is such an engine possible?",
      seDa: [`${q("Q1t")} = 2&nbsp;kJ; ${q("T1t")} = 500&nbsp;K`, `${q("Q2t")} = 1.2&nbsp;kJ; ${q("T2t")} = 350&nbsp;K`], si: ["the ratio of the heats needs no conversions"],
      pasi: [`Claimed efficiency: ${q("etm")} = ${fr("2 − 1.2", "2")} = 0.4 = 40&nbsp;%`, `Maximum efficiency: ${sb("η", "max")} = 1 − ${fr("350", "500")} = 0.3 = 30&nbsp;%`, `40&nbsp;% > 30&nbsp;%, so the engine would break the second law`], r: `the engine is impossible` },
    { t: "stop", q: "Which of these processes would break the second law of thermodynamics but not the first?",
      opt: ["Cold tea warming up by itself by taking heat from the colder room air", "Hot tea cooling down", "Ice melting in a warm room", "A gas cooling during adiabatic expansion"], c: 0,
      ex: "Energy would be conserved, but heat would pass by itself from a colder body to a hotter one.",
      indiciu: "Find the process in which heat would pass by itself from cold to hot." },
    { t: "ret", titlu: "Remember", h: `<p>Real processes are irreversible. Heat does not pass by itself from a colder body to a hotter one (Clausius). All the heat taken from a single body cannot be turned into work (Thomson).</p><p>A perpetual motion machine of the second kind is impossible; ${q("etm")} ≤ 1 − ${q("T2t")}/${q("T1t")}.</p>` },
    { t: "marimi", lista: ["etm", "T1t", "T2t"] },
    { t: "concepte", lista: ["reversible", "irreversible", "Clausius's statement", "Thomson's statement", "perpetual motion machine of the second kind"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does Clausius's statement of the second law say?", opt: ["Heat does not pass by itself from a colder body to a hotter one", "Energy is conserved", "Heat turns completely into work", "The temperature cannot fall"], c: 0, ex: "Heat passes by itself only from hot to cold." },
    { id: "q2", tip: "af", text: "A perpetual motion machine of the second kind would break the law of conservation of energy.", c: false, ex: "False. It breaks not the first law but the second." },
    { id: "q3", tip: "unic", text: "Which process is irreversible?", opt: ["Hot tea cooling in a room", "The swinging of a pendulum without friction", "Very slow isothermal compression of an ideal gas", "The motion of a body without friction"], c: 0, ex: "Heat exchange across a finite temperature difference is irreversible." },
    { id: "q4", tip: "comp", text: "An engine works between 400&nbsp;K and 300&nbsp;K. Its efficiency cannot exceed ___ %.", num: true, c: [25], ex: "η_max = 1 − 300/400 = 25 %." },
    { id: "q5", tip: "af", text: "Clausius's and Thomson's statements of the second law are equivalent.", c: true, ex: "True: breaking one would lead to breaking the other." },
    { id: "q6", tip: "unic", text: "Why does every heat engine need a cooler?", opt: ["By the second law, all the heat taken from a single body cannot be turned into work", "So that it does not melt", "So that it uses less fuel", "Because the law of conservation of energy requires it"], c: 0, ex: "Thomson's statement requires part of the heat to be given to a colder body." },
    { id: "q7", tip: "comp", text: "An ideal engine receives 10&nbsp;kJ from a heater at 600&nbsp;K and has its cooler at 300&nbsp;K. The maximum work per cycle is ___ kJ.", num: true, c: [5], ex: "η_max = 0.5; L_max = 5 kJ." },
    { id: "q8", tip: "mult", text: "Which processes run by themselves in one direction only?", opt: ["Heat passing from the hot body to the cold one", "A gas diffusing through the whole vessel", "A body being stopped by friction", "The motion of the Moon without friction"], c: [0, 1, 2], ex: "Processes with heat exchange, diffusion and friction are irreversible." },
    { id: "q9", tip: "pot", text: "Match the statement with the law or idea.", st: ["Energy is conserved", "Heat does not pass by itself from cold to hot", "An engine without a cooler", "The maximum efficiency"], dr: ["Perpetual motion machine of the second kind", "The first law", "1 − T₂/T₁", "The second law"], c: [1, 3, 0, 2], ex: "First law: conservation of energy; second law: the direction of processes; the limit: the Carnot efficiency." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An engine works between a heater at 400&nbsp;K and a cooler at 300&nbsp;K. What is the largest possible efficiency?",
      cer: [{ l: sb("η", "max"), u: "%", v: 25 }], indiciu: "η_max = 1 − T₂/T₁.",
      rez: { seDa: [`${q("T1t")} = 400&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["the temperatures are already in K"], pasi: [`${sb("η", "max")} = 1 − ${fr("300", "400")} = 0.25 = 25&nbsp;%`], r: `${sb("η", "max")} = 25&nbsp;%` } },
    { id: "p2", nivel: 1, text: "An engine receives 10&nbsp;kJ from a heater at 600&nbsp;K and has its cooler at 300&nbsp;K. What is the largest work it can do?",
      cer: [{ l: sb("L", "max"), u: "kJ", v: 5 }], indiciu: "L_max = η_max · Q₁.",
      rez: { seDa: [`${q("Q1t")} = 10&nbsp;kJ`, `${q("T1t")} = 600&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["the temperatures are already in K"], pasi: [`${sb("η", "max")} = 1 − ${fr("300", "600")} = 0.5`, `${sb("L", "max")} = 0.5 × 10&nbsp;kJ = 5&nbsp;kJ`], r: `${sb("L", "max")} = 5&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "An inventor claims that his engine receives 2&nbsp;kJ from a heater at 500&nbsp;K and gives away 1.2&nbsp;kJ to a cooler at 350&nbsp;K. Calculate the claimed efficiency and the maximum efficiency. Is the engine possible?",
      cer: [{ l: q("etm"), u: "%", v: 40 }, { l: sb("η", "max"), u: "%", v: 30 }], indiciu: "Compare the claimed efficiency with that of the Carnot engine.",
      rez: { seDa: [`${q("Q1t")} = 2&nbsp;kJ; ${q("Q2t")} = 1.2&nbsp;kJ`, `${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 350&nbsp;K`], si: ["the ratio of the heats needs no conversions"], pasi: [`${q("etm")} = ${fr("0.8", "2")} = 40&nbsp;%`, `${sb("η", "max")} = 1 − 0.7 = 30&nbsp;%`, `40&nbsp;% > 30&nbsp;%: the engine is impossible`], r: `${q("etm")} = 40&nbsp;%; ${sb("η", "max")} = 30&nbsp;%; impossible` } },
    { id: "p4", nivel: 2, text: "An engine receives 8&nbsp;kJ from a heater at 800&nbsp;K and has its cooler at 300&nbsp;K. What is the smallest heat it must give away to the cooler?",
      cer: [{ l: sb("Q", "2 min"), u: "kJ", v: 3 }], indiciu: "The smallest Q₂ belongs to the ideal engine: Q₂/Q₁ = T₂/T₁.",
      rez: { seDa: [`${q("Q1t")} = 8&nbsp;kJ`, `${q("T1t")} = 800&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["the temperatures are already in K"], pasi: [`${sb("Q", "2 min")} = ${q("Q1t")}${fr(q("T2t"), q("T1t"))} = 8 × ${fr("300", "800")}&nbsp;kJ = 3&nbsp;kJ`], r: `${sb("Q", "2 min")} = 3&nbsp;kJ` } },
    { id: "p5", nivel: 3, text: "The efficiency of a real engine is 30&nbsp;%, that is, 60&nbsp;% of the efficiency of the ideal engine working between the same temperatures. The cooler is at 300&nbsp;K. What is the temperature of the heater?",
      cer: [{ l: q("T1t"), u: "K", v: 600 }], indiciu: "η_max = 0.30 : 0.60.",
      rez: { seDa: [`${q("etm")} = 30&nbsp;%`, `${q("etm")} = 0.6${sb("η", "max")}`, `${q("T2t")} = 300&nbsp;K`], si: [`${q("etm")} = 0.3`], pasi: [`${sb("η", "max")} = ${fr("0.3", "0.6")} = 0.5`, `${q("T1t")} = ${fr("300", "1 − 0.5")}&nbsp;K = 600&nbsp;K`], r: `${q("T1t")} = 600&nbsp;K` } },
    { id: "p6", nivel: 3, text: "A refrigerator removes 1&nbsp;MJ of heat from a cold store at 250&nbsp;K and gives it to the air at 300&nbsp;K. What is the smallest work the compressor must do?",
      cer: [{ l: sb("L′", "min"), u: "kJ", v: 200 }], indiciu: "For the ideal machine L′ = Q₂(T₁ − T₂)/T₂.",
      rez: { seDa: [`${q("Q2t")} = 1&nbsp;MJ`, `${q("T2t")} = 250&nbsp;K; ${q("T1t")} = 300&nbsp;K`], si: [`${q("Q2t")} = ${s("1", 6, "J")}`], pasi: [`${sb("L′", "min")} = ${q("Q2t")}${fr(`${q("T1t")} − ${q("T2t")}`, q("T2t"))} = 10<sup>6</sup> × ${fr("50", "250")}&nbsp;J = ${s("2", 5, "J")}`], r: `${sb("L′", "min")} = 200&nbsp;kJ` } }
  ]
};

/* ===================== Lucrarea de laborator (profilul real) ===================== */
P["c2-lab1"] = {
  tip: "lab", cap: "c2", profil: "real", lab: "labTopire", titlu: "Laboratory work. Determining the specific latent heat of fusion of ice",
  scop: "Determining the specific latent heat of fusion of ice with a calorimeter and hot water.",
  teorie: `<p>Hot water is poured into the calorimeter vessel, which is at room temperature ${sb("t", "2")}; the water has mass ${sb("m", "1")} and temperature ${sb("t", "1")}. Then pieces of ice at ${sb("t", "0")} = 0&nbsp;°C are added. The ice melts, and the resulting water warms up to the temperature of the mixture. Ice is added until the temperature of the mixture equals the room temperature ${sb("t", "2")}. The calorimeter then returns to its initial temperature and exchanges no more heat with the water, and the heat balance equation becomes:</p>${sb("m", "2")}${q("lamT")} + ${sb("m", "2")}<i>c</i>(${sb("t", "2")} − ${sb("t", "0")}) = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${sb("t", "2")})</p>${sb("t", "0")} = 0&nbsp;°C we get</p>${q("lamT")} = <i>c</i>[${fr(sb("m", "1"), sb("m", "2"))}(${sb("t", "1")} − ${sb("t", "2")}) − ${sb("t", "2")}]</p>${sb("m", "2")} = ρΔ<i>V</i> is found from the increase in the volume of water in the measuring cup. Take <i>c</i> = 4.19&nbsp;kJ/(kg·K) and ${sb("λ", "tab")} = 330&nbsp;kJ/kg; the absolute error is Δλ = |λ − ${sb("λ", "tab")}|, and the relative error is ε = Δλ/${sb("λ", "tab")} · 100&nbsp;%.</p>`
};

/* ===================== Rezumatul ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Summary of chapter II",
  cartonase: [
    ["Internal energy", `The sum of the kinetic energies of the molecules and the potential energies of their interaction. Monatomic ideal gas: ${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")}; it depends only on the temperature. ΔU does not depend on the path.`],
    ["The work of a gas", `At constant pressure ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}; in general, the area under the p(V) graph. In expansion L > 0, in compression L < 0. The work depends on the path; per cycle it is the enclosed area.`],
    ["Quantity of heat", `Energy passed on without work, through heat exchange. ${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = ${q("niu")}${q("CM")}Δ${q("Tk")} = ${q("Cc")}Δ${q("Tk")}. Melting: ${q("m")}${q("lamT")}; vaporisation: ${q("m")}${q("lamV")}.`],
    ["The first law", `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}. Isochoric: Q = ΔU; isothermal: Q = L; isobaric: Q = ΔU + L. ${q("CMV")} = (3/2)R; ${q("CMp")} = ${q("CMV")} + ${q("Rg")} (Mayer).`],
    ["Science profile: the adiabat and calorimetry", `Adiabatic: Q = 0, L = −ΔU; in compression the gas warms up. The heat balance equation: ${sb("Q", "rec")} = |${sb("Q", "giv")}|.`],
    ["Heat engines", `Heater, working body, cooler. ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}; ${q("etm")} = ${q("Lgz")}/${q("Q1t")} < 1; ${q("Q1t")} = ${q("m")}${q("qcb")}.`],
    ["The Carnot cycle", `Two isotherms and two adiabats. ${sb("η", "max")} = 1 − ${q("T2t")}/${q("T1t")} (in K). No engine exceeds this efficiency.`],
    ["Engines and the environment", "Thermal pollution (the heat Q₂), chemical pollution (CO₂, CO, nitrogen and sulphur oxides), a stronger greenhouse effect. Solutions: higher efficiency, catalytic converters, renewable energy, saving energy."],
    ["Extension", `Poisson: ${q("pg")}${q("Vg")}<sup>γ</sup> = const, γ = 5/3 (monatomic). The fridge: ${q("epf")} = ${q("Q2t")}/${q("Lpr")}. The second law: heat does not pass by itself from cold to hot.`]
  ],
  formule: [
    ["Internal energy", `${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")}`, "J"],
    ["Work at constant pressure", `${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}`, "J"],
    ["Quantity of heat", `${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")}`, "J"],
    ["The first law", `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}`, "J"],
    ["Mayer's relation", `${q("CMp")} = ${q("CMV")} + ${q("Rg")}`, "J/(mol·K)"],
    ["Efficiency", `${q("etm")} = ${fr(`${q("Q1t")} − ${q("Q2t")}`, q("Q1t"))}`, "—"],
    ["The Carnot efficiency", `${sb("η", "max")} = 1 − ${fr(q("T2t"), q("T1t"))}`, "—"],
    ["Heat from fuel", `${q("Q1t")} = ${q("m")}${q("qcb")}`, "J"]
  ],
  obiective: [
    "I can explain what internal energy is and calculate the internal energy of a monatomic ideal gas.",
    "I can calculate the work of a gas at constant pressure and find it as an area on the p(V) graph.",
    "I can calculate the quantity of heat in heating, melting and vaporisation.",
    "I can apply the first law of thermodynamics to the simple processes of an ideal gas.",
    "Science profile: I can explain the adiabatic process and solve problems with the heat balance equation.",
    "I can explain how heat engines work and calculate their efficiency.",
    "I can calculate the efficiency of the ideal Carnot engine and explain why it is the largest.",
    "I can argue about the effect of heat engines on the environment and the measures to protect it.",
    "Extension: I can apply Poisson's equation, calculate the coefficient of performance and state the second law."
  ],
  exemple: [
    { niv: "usor", text: "What internal energy do 3&nbsp;mol of helium have at 400&nbsp;K?",
      rez: { seDa: [`${q("niu")} = 3&nbsp;mol`, `${q("Tk")} = 400&nbsp;K`], si: ["the data are in SI units"], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1.5 × 3 × 8.31 × 400&nbsp;J ≈ 14&nbsp;958&nbsp;J`], r: `${q("Ui")} ≈ 15&nbsp;kJ` } },
    { niv: "usor", text: "In one cycle an engine receives 4&nbsp;kJ and gives away 3&nbsp;kJ. What is its efficiency?",
      rez: { seDa: [`${q("Q1t")} = 4&nbsp;kJ`, `${q("Q2t")} = 3&nbsp;kJ`], si: ["the ratio needs no conversions"], pasi: [`${q("etm")} = ${fr("4 − 3", "4")} = 0.25 = 25&nbsp;%`], r: `${q("etm")} = 25&nbsp;%` } },
    { niv: "mediu", text: "In isobaric heating at 200&nbsp;kPa the volume of a gas increased by 3&nbsp;L and its internal energy by 900&nbsp;J. What heat did the gas receive?",
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `Δ${q("Vg")} = 3&nbsp;L`, `Δ${q("Ui")} = 900&nbsp;J`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; Δ${q("Vg")} = ${s("3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 600&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 1500&nbsp;J`], r: `${q("Qc")} = 1.5&nbsp;kJ` } },
    { niv: "mediu", text: "An ideal engine has its heater at 527&nbsp;°C and its cooler at 27&nbsp;°C. In one cycle it receives 8&nbsp;kJ. What work does it do?",
      rez: { seDa: [`${sb("t", "1")} = 527&nbsp;°C; ${sb("t", "2")} = 27&nbsp;°C`, `${q("Q1t")} = 8&nbsp;kJ`], si: [`${q("T1t")} = 800&nbsp;K; ${q("T2t")} = 300&nbsp;K`], pasi: [`${q("etm")} = 1 − ${fr("300", "800")} = 0.625`, `${q("Lgz")} = 0.625 × 8&nbsp;kJ = 5&nbsp;kJ`], r: `${q("Lgz")} = 5&nbsp;kJ` } },
    { niv: "avansat", text: "Two moles of a monatomic ideal gas are heated isobarically by 100&nbsp;K. Find the work of the gas, the change in internal energy and the heat received.",
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `Δ${q("Tk")} = 100&nbsp;K`], si: ["the data are in SI units"], pasi: [`${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")} = 2 × 8.31 × 100&nbsp;J = 1662&nbsp;J`, `Δ${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")} = 2493&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 4155&nbsp;J`], r: `${q("Lgz")} = 1662&nbsp;J; Δ${q("Ui")} = 2493&nbsp;J; ${q("Qc")} = 4155&nbsp;J` } },
    { niv: "avansat", text: "A car with a useful power of 46&nbsp;kW has an efficiency of 25&nbsp;%. What mass of petrol (q = 46&nbsp;MJ/kg) does it use in one hour?",
      rez: { seDa: [`<i>P</i> = 46&nbsp;kW; ${q("etm")} = 25&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("4.6", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4.6", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = ${s("1.656", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${s("6.624", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} = 14.4&nbsp;kg`], r: `${q("m")} = 14.4&nbsp;kg` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c2-evaluare-r"] = {
  tip: "evaluare", cap: "c2", profil: "real", titlu: "Summative assessment · Chapter II · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "In an adiabatic process the system exchanges no ___ with the surroundings.", c: ["heat"] },
        { text: "In isochoric heating of an ideal gas, the work done by the gas equals ___ .", c: ["zero", "0"] },
        { text: "The efficiency of the ideal engine depends only on the temperatures of the heater and the ___ .", c: ["cooler", "the cooler"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "The change in internal energy of an ideal gas depends on the path by which the gas goes from one state to another.", c: false },
        { text: "The molar heat capacity of an ideal gas at constant pressure is larger than at constant volume.", c: true },
        { text: "In a cyclic process the work done by the gas equals the difference between the heat received and the magnitude of the heat given away.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`Adiabatic compression`, `The isochoric process`, `The isothermal process`], dr: [`All the heat received turns into work`, `A bicycle pump gets hot when you pump quickly`, `All the heat received increases the internal energy`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `In one cycle an engine receives 60&nbsp;kJ of heat and gives 42&nbsp;kJ to the surroundings. Find the work done and the efficiency.`, cer: [{ l: "<i>L</i>", u: `kJ`, v: 18, p: 1.5 }, { l: "<i>η</i>", u: `%`, v: 30, p: 1.5 }],
      rez: { seDa: [`<i>Q</i><sub>1</sub> = 60&nbsp;kJ`, `|<i>Q</i><sub>2</sub>| = 42&nbsp;kJ`], si: [`<i>Q</i><sub>1</sub> = 6·10<sup>4</sup> J`, `|<i>Q</i><sub>2</sub>| = 4.2·10<sup>4</sup> J`], pasi: [`<i>L</i> = <i>Q</i><sub>1</sub> − |<i>Q</i><sub>2</sub>| = 60 − 42 = 18&nbsp;kJ`, `<i>η</i> = ${fr(`<i>L</i>`, `<i>Q</i><sub>1</sub>`)} = ${fr(`18`, `60`)} = 0.3 = 30%`], r: `18&nbsp;kJ; 30%` } },
    { id: "e5", pct: 3, tip: "prob", text: "An ideal gas goes through the cycle 1→2→3→1. On the part 1→2 its internal energy rises by 200&nbsp;J, and on the part 2→3 it falls by 60&nbsp;J. How does the internal energy change on the part 3→1?",
      cer: [{ l: `Δ${sb("U", "31")}`, u: "J", v: -140, p: 3 }],
      rez: { seDa: [`Δ${sb("U", "12")} = 200&nbsp;J`, `Δ${sb("U", "23")} = −60&nbsp;J`], si: ["the data are in SI units"], pasi: [`Per cycle Δ${q("Ui")} = 0: Δ${sb("U", "12")} + Δ${sb("U", "23")} + Δ${sb("U", "31")} = 0`, `Δ${sb("U", "31")} = −(200 − 60)&nbsp;J = −140&nbsp;J`], r: `Δ${sb("U", "31")} = −140&nbsp;J (the internal energy decreases)` } },
    { id: "e6", pct: 3, tip: "prob", text: "A gas receives 900&nbsp;J of heat, and its volume increases isobarically by 5&nbsp;L at a pressure of 50&nbsp;kPa. By how much does the internal energy of the gas change?",
      cer: [{ l: `Δ${q("Ui")}`, u: "J", v: 650, p: 3 }],
      rez: { seDa: [`${q("Qc")} = 900&nbsp;J`, `Δ${q("Vg")} = 5&nbsp;L; ${q("pg")} = 50&nbsp;kPa`], si: [`Δ${q("Vg")} = ${s("5", -3, "m³")}; ${q("pg")} = ${s("5", 4, "Pa")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 250&nbsp;J`, `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")} = 650&nbsp;J`], r: `Δ${q("Ui")} = 650&nbsp;J` } },
    { id: "e7", pct: 3, tip: "prob", text: "Two moles of a monatomic ideal gas are heated isobarically by 50&nbsp;K. Find: a) the work done by the gas; b) the heat received.",
      cer: [{ l: q("Lgz"), u: "J", v: 831, p: 1.5 }, { l: q("Qc"), u: "J", v: 2077.5, p: 1.5 }],
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `Δ${q("Tk")} = 50&nbsp;K`], si: ["the data are in SI units"], pasi: [`a) ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")} = 2 × 8.31 × 50&nbsp;J = 831&nbsp;J`, `b) Δ${q("Ui")} = ${fr("3", "2")} × 831&nbsp;J = 1246.5&nbsp;J; ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 2077.5&nbsp;J`], r: `${q("Lgz")} = 831&nbsp;J; ${q("Qc")} ≈ 2078&nbsp;J` } },
    { id: "e8", pct: 4, tip: "prob", text: "An ideal engine has its heater at 500&nbsp;K and its cooler at 380&nbsp;K. In one cycle it gives away 1140&nbsp;J to the cooler. Find: a) the efficiency; b) the heat received from the heater; c) the work per cycle; d) the temperature the heater must be brought to for the efficiency to become 30&nbsp;%.",
      cer: [{ l: q("etm"), u: "%", v: 24, p: 1 }, { l: q("Q1t"), u: "J", v: 1500, p: 1 }, { l: q("Lgz"), u: "J", v: 360, p: 1 }, { l: `${sb("T", "1")}′`, u: "K", v: 542.9, p: 1 }],
      rez: { seDa: [`${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 380&nbsp;K`, `${q("Q2t")} = 1140&nbsp;J`, `η′ = 30&nbsp;%`], si: ["the temperatures are already in K"], pasi: [`a) ${q("etm")} = 1 − ${fr("380", "500")} = 0.24 = 24&nbsp;%`, `b) ${q("Q1t")} = ${q("Q2t")}${fr(q("T1t"), q("T2t"))} = 1140 × ${fr("500", "380")}&nbsp;J = 1500&nbsp;J`, `c) ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 360&nbsp;J`, `d) ${sb("T", "1")}′ = ${fr("380", "1 − 0.3")}&nbsp;K ≈ 543&nbsp;K`], r: `24&nbsp;%; 1500&nbsp;J; 360&nbsp;J; ≈ 543&nbsp;K` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c2-evaluare-u"] = {
  tip: "evaluare", cap: "c2", profil: "uman", titlu: "Summative assessment · Chapter II · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The internal energy of a monatomic ideal gas depends only on its ___ .", c: ["temperature", "absolute temperature", "its temperature"] },
        { text: "The SI unit of quantity of heat is the ___ .", c: ["joule", "the joule", "J"] },
        { text: "The part of a heat engine to which the working body gives away heat is called the ___ .", c: ["cooler", "the cooler"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "When a gas expands, the work done by the gas is positive.", c: true },
        { text: "In an isothermal process of an ideal gas all the heat received increases the internal energy.", c: false },
        { text: "The efficiency of every heat engine is less than 1.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The heater`, `The cooler`, `The working body`], dr: [`The gas that pushes the piston`, `The hot gases that give heat to the engine`, `The surrounding air that receives heat from the engine`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `A gas receives 800&nbsp;J of heat and does 300&nbsp;J of work. Then, at constant volume, it gives off 120&nbsp;J of heat. Find the change of the internal energy in each process.`, cer: [{ l: "Δ<i>U</i><sub>1</sub>", u: `J`, v: 500, p: 1.5 }, { l: "Δ<i>U</i><sub>2</sub>", u: `J`, v: -120, p: 1.5 }],
      rez: { seDa: [`<i>Q</i><sub>1</sub> = 800&nbsp;J`, `<i>L</i><sub>1</sub> = 300&nbsp;J`, `<i>Q</i><sub>2</sub> = −120&nbsp;J`], si: [`the quantities are in SI`], pasi: [`Δ<i>U</i><sub>1</sub> = <i>Q</i><sub>1</sub> − <i>L</i><sub>1</sub> = 800 − 300 = 500&nbsp;J`, `<i>L</i><sub>2</sub> = 0; Δ<i>U</i><sub>2</sub> = <i>Q</i><sub>2</sub> = −120&nbsp;J`], r: `500&nbsp;J; −120&nbsp;J` } },
    { id: "e5", pct: 3, tip: "prob", text: "What internal energy do 2&nbsp;mol of a monatomic ideal gas have at 300&nbsp;K?",
      cer: [{ l: q("Ui"), u: "J", v: 7479, p: 3 }],
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `${q("Tk")} = 300&nbsp;K`], si: ["the data are in SI units"], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1.5 × 2 × 8.31 × 300&nbsp;J = 7479&nbsp;J`], r: `${q("Ui")} ≈ 7.5&nbsp;kJ` } },
    { id: "e6", pct: 3, tip: "prob", text: "A gas expands isobarically at a pressure of 200&nbsp;kPa, and its volume increases by 3&nbsp;L. What work does the gas do?",
      cer: [{ l: q("Lgz"), u: "J", v: 600, p: 3 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `Δ${q("Vg")} = 3&nbsp;L`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; Δ${q("Vg")} = ${s("3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 2${p10(5)} × 3${p10(-3)}&nbsp;J = 600&nbsp;J`], r: `${q("Lgz")} = 600&nbsp;J` } },
    { id: "e7", pct: 3, tip: "prob", text: "In one cycle an engine receives 5&nbsp;kJ from the heater and gives away 3.5&nbsp;kJ to the cooler. Find: a) the work per cycle; b) the efficiency.",
      cer: [{ l: q("Lgz"), u: "kJ", v: 1.5, p: 1.5 }, { l: q("etm"), u: "%", v: 30, p: 1.5 }],
      rez: { seDa: [`${q("Q1t")} = 5&nbsp;kJ`, `${q("Q2t")} = 3.5&nbsp;kJ`], si: ["the ratio needs no conversions"], pasi: [`a) ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 1.5&nbsp;kJ`, `b) ${q("etm")} = ${fr("1.5", "5")} = 0.3 = 30&nbsp;%`], r: `${q("Lgz")} = 1.5&nbsp;kJ; ${q("etm")} = 30&nbsp;%` } },
    { id: "e8", pct: 4, tip: "prob", text: "Four moles of a monatomic ideal gas expand isobarically at a pressure of 100&nbsp;kPa from 0.1&nbsp;m³ to 0.12&nbsp;m³. Find: a) the initial temperature of the gas; b) the work done by the gas; c) the change in internal energy; d) the heat received.",
      cer: [{ l: sb("T", "1"), u: "K", v: 300.8, p: 1 }, { l: q("Lgz"), u: "J", v: 2000, p: 1 }, { l: `Δ${q("Ui")}`, u: "J", v: 3000, p: 1 }, { l: q("Qc"), u: "J", v: 5000, p: 1 }],
      rez: { seDa: [`${q("niu")} = 4&nbsp;mol; ${q("pg")} = 100&nbsp;kPa`, `${sb("V", "1")} = 0.1&nbsp;m³; ${sb("V", "2")} = 0.12&nbsp;m³`], si: [`${q("pg")} = ${s("1", 5, "Pa")}`], pasi: [`a) ${sb("T", "1")} = ${fr(`${q("pg")}${sb("V", "1")}`, `${q("niu")}${q("Rg")}`)} = ${fr("10 000", "33.24")}&nbsp;K ≈ 300.8&nbsp;K`, `b) ${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 10<sup>5</sup> × 0.02&nbsp;J = 2000&nbsp;J`, `c) Δ${q("Ui")} = ${fr("3", "2")}${q("pg")}Δ${q("Vg")} = 3000&nbsp;J`, `d) ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 5000&nbsp;J`], r: `≈ 301&nbsp;K; 2000&nbsp;J; 3000&nbsp;J; 5000&nbsp;J` } }
  ]
};
})();
