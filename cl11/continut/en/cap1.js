/* Capitolul I. Noțiuni termodinamice de bază. Teoria cinetico-moleculară a gazului ideal (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 1.1, 1.2 și 1.4–1.7 sunt comune ambelor profiluri; tema 1.3 (în manual: *) este doar pentru profilul real.
   Tema 1.8 este de extindere (e). Lucrarea de laborator 1 este pentru ambele profiluri, lucrările 2 și 3 (*) doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const NA = s("6.02", 23, "mol⁻¹"), KB = s("1.38", -23, "J/K");
const RG = "8.31&nbsp;J/(mol·K)";

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "The air in a ball, the water in a thermos, the steam from a pot: all of them are made of billions of billions of molecules. You find out how to describe the state of such a body without following every molecule, and what it means that a body has reached thermal equilibrium.",
  invata: [
    { t: "p", h: `<b>Macroscopic</b> bodies (from Greek <i>macros</i>, “large”) are made of a very large number of atoms and molecules, their <b>microscopic</b> constituents (from Greek <i>micros</i>, “small”). The thermal properties of bodies are studied in two ways that complement each other.` },
    { t: "def", titlu: "Kinetic-molecular theory and thermodynamics", h: `<p>The <b>kinetic-molecular theory</b> explains the thermal properties of bodies starting from their structure: a body is a system of atoms and molecules in continuous random motion. Microscopic quantities (the mass, speed and mean energy of molecules) determine the macroscopic quantities.</p><p><b>Thermodynamics</b> studies the same properties from the macroscopic point of view, without taking the internal structure into account. It links the quantities that are measured directly: pressure, volume, temperature.</p>` },
    { t: "p", h: `Pressure and temperature are properties of the whole set of molecules. It makes no sense to speak about the pressure or the temperature of a single molecule.` },
    { t: "def", titlu: "The thermodynamic system", h: `<p>The body or set of macroscopic bodies under study is called a <b>thermodynamic system</b>. By their exchanges with the surroundings, systems are:</p><p><b>open</b>: they exchange both matter and energy with the surroundings (water evaporating from an open vessel);<br><b>closed</b>: they exchange energy, but not matter, with the surroundings (the gas in a closed flask warmed by the Sun);<br><b>isolated</b>: they exchange neither matter nor energy (tea in a tightly stoppered thermos).</p>` },
    { t: "fig", id: "t1sisteme", cap: "Open, closed and isolated thermodynamic systems.",
      pts: [
        { x: 28.5, y: 39.3, t: "The open system", d: "The water in the open vessel evaporates: the system loses matter and exchanges heat with the air.", k: ["d"] },
        { x: 41.7, y: 35.7, t: "The closed system", d: "The flask is closed: the mass of the gas stays the same, but the sunrays warm it, so it receives energy.", k: ["i"] },
        { x: 91.7, y: 35.7, t: "The isolated system", d: "The double walls of the thermos and the stopper let through neither matter nor heat.", k: ["z"] }
      ] },
    { t: "def", titlu: "State, state parameters, process", h: `<p>All the properties of the system at a given moment form its <b>state</b>. The measurable physical quantities that describe the state are called <b>state parameters</b> (for a gas: the pressure ${q("pg")}, the volume ${q("Vg")}, the temperature ${q("Tk")}). The relation between the state parameters is called the <b>equation of state</b>.</p><p>The passage of the system from one state to another through a series of intermediate states is called a <b>thermodynamic process</b> or <b>transformation</b>.</p>` },
    { t: "p", h: `A gas left alone has parameters that do not change in time: it is in a <b>state of thermal equilibrium</b>. Such a state is represented by a point in a coordinate system of the parameters, for example ${q("pg")}, ${q("Vg")}. If the passage from one state to another is so slow that the gas is always in equilibrium, the process is called an <b>equilibrium process</b> and is represented by a curve.` },
    { t: "fig", id: "t1procesPV", cap: "An equilibrium state is a point, an equilibrium process is a curve.",
      pts: [
        { x: 19.4, y: 57.1, t: "State 1", d: "The gas has the parameters p₁ and V₁, which do not change as long as we do not act on it.", k: ["s1"] },
        { x: 68.1, y: 14.3, t: "State 2", d: "After the process the gas has the parameters p₂ and V₂.", k: ["s2"] },
        { x: 48.6, y: 66.1, t: "The equilibrium process", d: "Every point of the curve is an equilibrium state. The process must run slowly, so that at every moment the gas has the same pressure and temperature throughout its volume.", k: ["c"] }
      ] },
    { t: "stop", q: "A glass of hot tea stands on the table. What kind of system is the tea?",
      opt: ["Isolated", "Closed", "Open", "It is not a thermodynamic system"], c: 2,
      ex: "The tea evaporates (loses matter) and cools down (gives off energy): the system is open.",
      indiciu: "Check what the tea exchanges with the air of the room: matter, energy or both." },
    { t: "def", titlu: "The zeroth law of thermodynamics", h: `<p>An isolated system always reaches, after some time, the state of thermal equilibrium and stays in it as long as it is not disturbed from outside.</p>` },
    { t: "ext", titlu: "For the curious", h: "An equilibrium process is an idealization: every real process runs at a finite speed. The slower the process compared with the time in which the system restores its equilibrium, the closer it is to an equilibrium process. For a gas in a cylinder, pressure equilibrium is restored in thousandths of a second, so a compression lasting a few seconds can be considered an equilibrium process." },
    { t: "p", uz: 1, h: `<b>From everyday life: what kind of system is it?</b> <table class="tab"><tr><th>Example</th><th>What it exchanges with the surroundings</th><th>System</th></tr><tr><td>A pot of soup without a lid</td><td>steam and heat</td><td>open</td></tr><tr><td>A tightly closed bottle of water taken out of the fridge</td><td>only heat</td><td>closed</td></tr><tr><td>Tea in a flask, in the first minutes</td><td>almost nothing</td><td>almost isolated</td></tr><tr><td>The human body</td><td>air, water, food and heat</td><td>open</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the air in a tyre", enunt: `In the morning, at 7&nbsp;°C, the gauge shows that the air pressure in a tyre is 2.2&nbsp;bar above atmospheric pressure. The volume of the air is 30&nbsp;L. Write the state parameters of the air in SI units. (atmospheric pressure: 1&nbsp;bar = 10<sup>5</sup>&nbsp;Pa)`,
      seDa: [`Δ${q("pg")} = 2.2&nbsp;bar`, `${q("Vg")} = 30&nbsp;L`, `${q("tg")} = 7&nbsp;°C`], si: [`Δ${q("pg")} = 2.2·10<sup>5</sup>&nbsp;Pa`, `${q("Vg")} = 0.03&nbsp;m³`],
      pasi: [`The gauge shows only the excess pressure: ${q("pg")} = 10<sup>5</sup>&nbsp;Pa + 2.2·10<sup>5</sup>&nbsp;Pa = 3.2·10<sup>5</sup>&nbsp;Pa`, `${q("Tk")} = ${q("tg")} + 273 = 7 + 273 = 280&nbsp;K`], r: `${q("pg")} = 3.2·10<sup>5</sup>&nbsp;Pa; ${q("Vg")} = 0.03&nbsp;m³; ${q("Tk")} = 280&nbsp;K` },
    { t: "exemplu", titlu: "Solved problem: the medical thermometer", enunt: `A thermometer kept under the arm for a few minutes shows 38.5&nbsp;°C. Why do we have to wait? Express the temperature in kelvins and find by how many kelvins it is above the normal 36.6&nbsp;°C.`,
      seDa: [`<i>t</i><sub>1</sub> = 38.5&nbsp;°C`, `<i>t</i><sub>2</sub> = 36.6&nbsp;°C`], si: [`<i>T</i><sub>1</sub> = 311.5&nbsp;K`, `<i>T</i><sub>2</sub> = 309.6&nbsp;K`],
      pasi: [`We wait until the thermometer and the body reach thermal equilibrium: then they have the same temperature.`, `<i>T</i><sub>1</sub> = 38.5 + 273 = 311.5&nbsp;K`, `Δ${q("Tk")} = 311.5&nbsp;K − 309.6&nbsp;K = 1.9&nbsp;K`, `The change has the same value in kelvins and in degrees Celsius.`], r: `<i>T</i><sub>1</sub> = 311.5&nbsp;K; Δ${q("Tk")} = 1.9&nbsp;K` },
    { t: "ret", titlu: "Remember", h: `<p>Thermodynamic systems are open, closed or isolated. Their state is described by state parameters: pressure, volume and temperature.</p><p>An equilibrium state is represented by a point and an equilibrium process by a curve. An isolated system always reaches thermal equilibrium (the zeroth law).</p>` },
    { t: "marimi", lista: ["pg", "Vg", "Tk", "tg"] },
    { t: "concepte", lista: ["macroscopic", "microscopic", "Kinetic-molecular theory", "Thermodynamics", "thermodynamic system", "open", "closed", "isolated", "state", "state parameters", "equation of state", "thermodynamic process", "state of thermal equilibrium", "equilibrium process", "The zeroth law of thermodynamics"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does thermodynamics study?", opt: ["The motion of each individual molecule", "The thermal properties of bodies from the macroscopic point of view", "Ideal gases only", "The structure of atoms"], c: 1, ex: "Thermodynamics links the directly measured quantities (p, V, T) without taking the internal structure into account." },
    { id: "q2", tip: "af", text: "It makes sense to speak about the temperature of a single molecule.", c: false, ex: "False. Temperature and pressure are properties of the whole set of molecules." },
    { id: "q3", tip: "unic", text: "The gas in a closed cylinder is warmed in the sun. What kind of system is it?", opt: ["Open", "Closed", "Isolated", "It cannot be said"], c: 1, ex: "The mass of the gas does not change, but it receives energy: the system is closed." },
    { id: "q4", tip: "mult", text: "Which of these quantities are state parameters of a gas?", opt: ["Pressure", "Volume", "Temperature", "The speed of a particular molecule"], c: [0, 1, 2], ex: "The speed of a molecule is a microscopic quantity; the state parameters are macroscopic." },
    { id: "q5", tip: "unic", text: "How is an equilibrium state represented on a p, V graph?", opt: ["By a point", "By a straight line", "By a closed curve", "It cannot be represented"], c: 0, ex: "An equilibrium state has well-defined values of p and V, so a single point." },
    { id: "q6", tip: "af", text: "An equilibrium process must run as fast as possible.", c: false, ex: "False. It must run slowly, so that the system is in equilibrium at every moment." },
    { id: "q7", tip: "unic", text: "What does the zeroth law of thermodynamics state?", opt: ["Energy is conserved", "An isolated system always reaches the state of thermal equilibrium", "Temperature cannot drop below zero", "A gas fills the whole volume of the vessel"], c: 1, ex: "After some time an isolated system necessarily passes into the state of thermal equilibrium." },
    { id: "q8", tip: "comp", text: "A gas occupies 2.5&nbsp;L. Its volume in SI is ___ ·10⁻³&nbsp;m³.", num: true, c: [2.5], ex: "1 L = 10⁻³ m³, so 2.5 L = 2.5·10⁻³ m³." },
    { id: "q9", tip: "pot", text: "Match each system with its example.", st: ["Open system", "Closed system", "Isolated system"], dr: ["Tea in a stoppered thermos", "Water boiling in a pot without a lid", "Air in a closed bottle put in the fridge"], c: [1, 2, 0], ex: "The pot without a lid loses vapour, the closed bottle only gives off heat, the thermos exchanges nothing." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A gas occupies a volume of 2.5&nbsp;L at a temperature of 27&nbsp;°C. Express the volume and the temperature in SI.",
      cer: [{ l: q("Vg"), u: U(-3, "m³"), v: 2.5 }, { l: q("Tk"), u: "K", v: 300 }], indiciu: "1 L = 10⁻³ m³; T = t + 273.",
      rez: { seDa: [`${q("Vg")} = 2.5&nbsp;L`, `${q("tg")} = 27&nbsp;°C`], si: [`${q("Vg")} = ${s("2.5", -3, "m³")}`], pasi: [`${q("Tk")} = ${q("tg")} + 273 = 27 + 273 = 300&nbsp;K`], r: `${q("Vg")} = ${s("2.5", -3, "m³")}; ${q("Tk")} = 300&nbsp;K` } },
    { id: "p2", nivel: 1, text: "The pressure gauge of a gas cylinder shows a pressure of 250&nbsp;kPa. Express the pressure in pascals and say how many times it is greater than normal atmospheric pressure (1.013·10⁵&nbsp;Pa).",
      cer: [{ l: q("pg"), u: U(5, "Pa"), v: 2.5 }, { l: "n", u: "", v: 2.47 }], indiciu: "1 kPa = 10³ Pa; divide by normal atmospheric pressure.",
      rez: { seDa: [`${q("pg")} = 250&nbsp;kPa`, `${q("p0g")} = ${s("1.013", 5, "Pa")}`], si: [`${q("pg")} = ${s("2.5", 5, "Pa")}`], pasi: [`n = ${fr(q("pg"), q("p0g"))} = ${fr(`2.5${p10(5)}`, `1.013${p10(5)}`)} ≈ 2.47`], r: `${q("pg")} = ${s("2.5", 5, "Pa")}; about 2.47 times` } },
    { id: "p3", nivel: 2, text: "A gas passes from state 1 (100&nbsp;kPa; 6&nbsp;L) to state 2 (300&nbsp;kPa; 2&nbsp;L). Determine the change in pressure, the change in volume and the product pV in each state. What do you notice?",
      cer: [{ l: "Δp", u: "kPa", v: 200 }, { l: "ΔV", u: "L", v: -4 }, { l: sb("p", "1") + sb("V", "1"), u: "J", v: 600 }], indiciu: "The change is the final value minus the initial value; 1 kPa · 1 L = 1 J.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 6&nbsp;L`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("V", "2")} = 2&nbsp;L`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("V", "1")} = ${s("6", -3, "m³")}; ${sb("p", "2")} = ${s("3", 5, "Pa")}; ${sb("V", "2")} = ${s("2", -3, "m³")}`], pasi: [`Δp = ${sb("p", "2")} − ${sb("p", "1")} = 200&nbsp;kPa; ΔV = ${sb("V", "2")} − ${sb("V", "1")} = −4&nbsp;L`, `${sb("p", "1")}${sb("V", "1")} = 10<sup>5</sup> × 6${p10(-3)}&nbsp;J = 600&nbsp;J; ${sb("p", "2")}${sb("V", "2")} = 3${p10(5)} × 2${p10(-3)}&nbsp;J = 600&nbsp;J`], r: "Δp = 200 kPa; ΔV = −4 L; the product pV stayed 600 J (you will see that this is how a gas behaves at constant temperature)" } },
    { id: "p4", nivel: 2, text: "A vessel with a volume of 0.5&nbsp;m³ contains 0.65&nbsp;kg of air. 20% of the mass of the air was pumped out of the vessel. Determine the density of the air before and after pumping. What kind of system was the vessel during pumping?",
      cer: [{ l: sb("ρ", "1"), u: "kg/m³", v: 1.3 }, { l: sb("ρ", "2"), u: "kg/m³", v: 1.04 }], indiciu: "ρ = m/V; the volume of the vessel does not change.",
      rez: { seDa: [`${q("Vg")} = 0.5&nbsp;m³`, `${sb("m", "1")} = 0.65&nbsp;kg`, "20% pumped out"], si: ["the data are in SI"], pasi: [`${sb("ρ", "1")} = ${fr(sb("m", "1"), q("Vg"))} = ${fr("0.65", "0.5")}&nbsp;kg/m³ = 1.3&nbsp;kg/m³`, `${sb("m", "2")} = 0.8 × 0.65&nbsp;kg = 0.52&nbsp;kg; ${sb("ρ", "2")} = ${fr("0.52", "0.5")}&nbsp;kg/m³ = 1.04&nbsp;kg/m³`], r: `${sb("ρ", "1")} = 1.3&nbsp;kg/m³; ${sb("ρ", "2")} = 1.04&nbsp;kg/m³; the vessel was an open system` } },
    { id: "p5", nivel: 2, text: "The temperature of a gas rose from −23&nbsp;°C to 127&nbsp;°C. Determine the absolute temperatures and the change in temperature in kelvins.",
      cer: [{ l: sb("T", "1"), u: "K", v: 250 }, { l: sb("T", "2"), u: "K", v: 400 }, { l: "ΔT", u: "K", v: 150 }], indiciu: "T = t + 273; a change of 1 °C is equal to a change of 1 K.",
      rez: { seDa: [`${sb("t", "1")} = −23&nbsp;°C`, `${sb("t", "2")} = 127&nbsp;°C`], si: [`${sb("T", "1")} = 250&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], pasi: [`ΔT = ${sb("T", "2")} − ${sb("T", "1")} = 400 − 250 = 150&nbsp;K = Δt`], r: `${sb("T", "1")} = 250&nbsp;K; ${sb("T", "2")} = 400&nbsp;K; ΔT = 150&nbsp;K` } },
    { id: "p6", nivel: 3, text: "On the p, V graph an equilibrium process is represented by a straight segment from state 1 (100&nbsp;kPa; 2&nbsp;L) to state 2 (300&nbsp;kPa; 6&nbsp;L). Determine the pressure of the gas when the volume is 5&nbsp;L and the product pV in the state at the middle of the segment.",
      cer: [{ l: q("pg"), u: "kPa", v: 250 }, { l: "pV", u: "J", v: 800 }], indiciu: "Along the segment the pressure increases by the same amount for each litre: (300 − 100)/(6 − 2) kPa/L.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 2&nbsp;L`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("V", "2")} = 6&nbsp;L`], si: ["1 kPa · 1 L = 1 J"], pasi: [`Slope: ${fr("300 − 100", "6 − 2")} = 50&nbsp;kPa/L; at 5&nbsp;L: ${q("pg")} = 100 + 50 × (5 − 2) = 250&nbsp;kPa`, `Middle of the segment: 200&nbsp;kPa and 4&nbsp;L; pV = 200 × 4&nbsp;J = 800&nbsp;J`], r: `${q("pg")} = 250&nbsp;kPa; pV = 800&nbsp;J` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "We drop ink into water and the colour spreads by itself; we open a bottle of perfume and the smell fills the room. You find out what these phenomena prove about the structure of matter and how the molecules in a body are counted.",
  invata: [
    { t: "p", h: `Experimental data show that matter has a <b>discrete structure</b> (grainy): it is made of very small particles. The idea was put forward already in Antiquity by Leucippus and Democritus, but it became a scientific theory only when experiments confirmed it.` },
    { t: "def", titlu: "The molecule and the atom", h: `<p>The <b>molecule</b> is the smallest particle of a substance that keeps its chemical properties. A molecule is made of one or more <b>atoms</b>.</p><p>A substance whose molecules are made of identical atoms is called <b>simple</b> (hydrogen, iron); one whose molecules are made of different atoms is called <b>compound</b> (water, carbon dioxide).</p>` },
    { t: "p", h: `When two substances are in contact, the molecules of one get in between the molecules of the other without any action from outside. This phenomenon is called <b>diffusion</b> and is explained only by the random motion of the molecules. Without this motion the gases of the atmosphere would have settled on the Earth’s surface under the action of their weight.` },
    { t: "p", h: `In 1827 the botanist Robert Brown observed under the microscope that pollen grains in water move ceaselessly and randomly. The motion is more intense at higher temperatures and happens to any very small suspended particles: it is <b>Brownian motion</b>. The Brownian particle is hit from all sides by the molecules of the liquid; the hits do not cancel exactly, and the resultant of the impulses received moves it.` },
    { t: "fig", id: "t1brown", cap: "The path of a Brownian particle, recorded at equal time intervals.",
      pts: [
        { x: 8.3, y: 71.4, t: "Initial position", d: "The position of the particle is marked at equal time intervals, for example every 30 s.", k: ["a"] },
        { x: 32.8, y: 17.9, t: "Displacements s₁, s₂, …", d: "Between two marks the particle was hit billions of times; the segment shows only the total displacement during that interval.", k: ["seg"] },
        { x: 41.7, y: 71.4, t: "Total displacement s", d: "The segment joining the initial and final positions is much shorter than the path travelled.", k: ["s"] }
      ] },
    { t: "sim", nume: "brownSim" },
    { t: "def", titlu: "The principles of the kinetic-molecular theory", h: `<p>1. Matter is made of particles (molecules, atoms).</p><p>2. The particles of matter are in continuous chaotic motion.</p><p>3. The particles interact with each other.</p>` },
    { t: "p", h: `<b>Quantities that describe the discrete structure.</b> The masses of atoms are compared with the <b>atomic mass unit</b>, one twelfth of the mass of the carbon atom ¹²C: 1&nbsp;u = ${s("1.66", -27, "kg")}. The <b>relative molecular mass</b> ${q("Mr")} shows how many times the mass of the molecule is greater than 1&nbsp;u; for a compound molecule it is the sum of the relative atomic masses of its atoms (for H₂O: 2 × 1 + 16 = 18).` },
    { t: "def", titlu: "The mole, Avogadro’s number, the molar mass", h: `<p>The <b>mole</b> is the amount of substance that contains as many particles as there are atoms in 0.012&nbsp;kg of carbon ¹²C. This number is the same for every substance and is called <b>Avogadro’s number</b>: ${q("NA")} = ${NA}.</p><p>The <b>molar mass</b> ${q("Mm")} is the mass of one mole of substance: ${q("Mm")} = ${q("NA")}${q("m0")} = ${q("Mr")} · 10<sup>−3</sup>&nbsp;kg/mol. The number of moles in a body is the <b>amount of substance</b> ${q("niu")}, measured in moles (a base unit of the SI).</p>` },
    { t: "fbox", titlu: "amount of substance", f: `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}`, q: ["niu", "m", "Mm", "Nm", "NA"], forme: { Nm: `${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")}`, m0: `${q("m0")} = ${fr(q("Mm"), q("NA"))}` }, nota: "For water M = 18·10⁻³ kg/mol, for oxygen (O₂) M = 32·10⁻³ kg/mol, for helium M = 4·10⁻³ kg/mol." },
    { t: "p", h: `Experiments with gases showed that one mole of any gas occupies under normal conditions (0&nbsp;°C, ${s("1.013", 5, "Pa")}) the same volume, called the <b>molar volume</b>: ${q("VM")} = 22.4·10<sup>−3</sup>&nbsp;m³/mol = 22.4&nbsp;L/mol (<b>Avogadro’s law</b>).` },
    { t: "exemplu", enunt: "How many water molecules are there in a glass with 200&nbsp;g of water, and what is the mass of one water molecule?",
      seDa: [`${q("m")} = 200&nbsp;g`, `${q("Mm")} = ${s("18", -3, "kg/mol")}`, `${q("NA")} = ${NA}`], si: [`${q("m")} = 0.2&nbsp;kg`],
      pasi: [`${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr("0.2", `18${p10(-3)}`)} × 6.02${p10(23)} ≈ ${s("6.69", 24)}`, `${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`18${p10(-3)}`, `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("2.99", -26, "kg")}`], r: `${q("Nm")} ≈ ${s("6.7", 24)} molecules; ${q("m0")} ≈ ${s("3", -26, "kg")}` },
    { t: "stop", q: "Why does the Brownian motion of a pollen grain become more intense when the water is heated?",
      opt: ["The pollen expands", "The water molecules move faster and hit the grain harder", "The water becomes denser", "The grain becomes electrically charged"], c: 1,
      ex: "At a higher temperature the molecules of the liquid have greater speeds; the impulses received by the grain grow, and so does its motion.",
      indiciu: "Think about what sets the pollen grain in motion." },
    { t: "ist", img: "img/savant-avogadro.webp", sursa: "19th-century portrait", titlu: "Amedeo Avogadro (1776–1856)", h: "Italian physicist. In 1811 he put forward the hypothesis that equal volumes of different gases, at the same temperature and pressure, contain the same number of molecules. The number of particles in one mole bears his name." },
    { t: "ret", titlu: "Remember", h: `<p>Matter is made of molecules that move chaotically and interact. Diffusion and Brownian motion confirm the motion of molecules.</p><p>${q("niu")} = ${q("m")}/${q("Mm")} = ${q("Nm")}/${q("NA")}; ${q("Mm")} = ${q("Mr")} · 10⁻³&nbsp;kg/mol; ${q("NA")} = ${NA}; one mole of gas under normal conditions occupies 22.4&nbsp;L.</p>` },
    { t: "marimi", lista: ["uam", "Mr", "Mm", "NA", "niu", "Nm", "m0", "VM"] },
    { t: "concepte", lista: ["discrete structure", "Molecule", "atoms", "simple", "compound", "diffusion", "Brownian motion", "The principles of the kinetic-molecular theory", "atomic mass unit", "Relative molecular mass", "Mole", "Avogadro’s number", "Molar mass", "amount of substance", "molar volume"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Which phenomena confirm the motion of molecules?", opt: ["Diffusion", "Brownian motion", "Evaporation", "Reflection of light"], c: [0, 1, 2], ex: "The reflection of light has nothing to do with the motion of molecules." },
    { id: "q2", tip: "unic", text: "Why does a Brownian particle move?", opt: ["It is attracted by the walls of the vessel", "The hits of the liquid molecules do not cancel exactly", "It has its own engine", "Because of convection currents"], c: 1, ex: "The resultant of the impulses received from the molecules is not zero and keeps changing its direction." },
    { id: "q3", tip: "af", text: "Avogadro’s number depends on the kind of substance.", c: false, ex: "False. One mole of any substance contains 6.02·10²³ particles." },
    { id: "q4", tip: "comp", text: "The relative molecular mass of carbon dioxide CO₂ (C: 12, O: 16) is ___ .", num: true, c: [44], ex: "12 + 2 × 16 = 44." },
    { id: "q5", tip: "unic", text: "The molar mass of water is 18·10⁻³&nbsp;kg/mol. How many moles are there in 36&nbsp;g of water?", opt: ["0.5 mol", "2 mol", "18 mol", "36 mol"], c: 1, ex: "ν = m/M = 0.036/0.018 = 2 mol." },
    { id: "q6", tip: "unic", text: "What volume do 2 moles of gas occupy under normal conditions?", opt: ["11.2 L", "22.4 L", "44.8 L", "2 L"], c: 2, ex: "One mole occupies 22.4 L, so two moles occupy 44.8 L." },
    { id: "q7", tip: "af", text: "The particles of matter interact with each other.", c: true, ex: "True: it is the third principle of the kinetic-molecular theory." },
    { id: "q8", tip: "unic", text: "What is the atomic mass unit?", opt: ["The mass of the hydrogen atom", "One twelfth of the mass of the carbon atom ¹²C", "The mass of one mole of carbon", "The mass of a neutron"], c: 1, ex: "1 u = 1.66·10⁻²⁷ kg." },
    { id: "q9", tip: "pot", text: "Match each quantity with its SI unit.", st: ["Molar mass", "Amount of substance", "Avogadro’s number", "Mass of one molecule"], dr: ["mol", "kg", "kg/mol", "mol⁻¹"], c: [2, 0, 3, 1], ex: "M in kg/mol, ν in mol, NA in mol⁻¹, m₀ in kg." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Calculate the relative molecular mass and the molar mass of propane C₃H₈ (C: 12, H: 1).",
      cer: [{ l: q("Mr"), u: "", v: 44 }, { l: q("Mm"), u: U(-3, "kg/mol"), v: 44 }], indiciu: "Add the relative atomic masses of all the atoms; M = Mr·10⁻³ kg/mol.",
      rez: { seDa: ["C₃H₈", "C: 12; H: 1"], si: ["M is expressed in kg/mol"], pasi: [`${q("Mr")} = 3 × 12 + 8 × 1 = 44`, `${q("Mm")} = 44 · 10<sup>−3</sup>&nbsp;kg/mol`], r: `${q("Mr")} = 44; ${q("Mm")} = ${s("44", -3, "kg/mol")}` } },
    { id: "p2", nivel: 1, text: "Calculate the mass of a methane molecule CH₄.",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 2.66 }], indiciu: "M(CH₄) = 16·10⁻³ kg/mol; m₀ = M/NA.",
      rez: { seDa: ["CH₄: Mr = 12 + 4 = 16", `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("16", -3, "kg/mol")}`], pasi: [`${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`16${p10(-3)}`, `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("2.66", -26, "kg")}`], r: `${q("m0")} ≈ ${s("2.66", -26, "kg")}` } },
    { id: "p3", nivel: 2, text: "How many molecules are there in a drop of water of 2&nbsp;g and how many atoms in a drop of mercury of the same mass? How many times do the numbers differ? (M of mercury = 0.2&nbsp;kg/mol.)",
      cer: [{ l: sb("N", "water"), u: U(22, ""), v: 6.69 }, { l: sb("N", "Hg"), u: U(21, ""), v: 6.02 }, { l: "n", u: "", v: 11.1 }], indiciu: "N = mNA/M; for the same mass, the ratio of the numbers is the inverse ratio of the molar masses.",
      rez: { seDa: [`${q("m")} = 2&nbsp;g`, `${sb("M", "water")} = 0.018&nbsp;kg/mol; ${sb("M", "Hg")} = 0.2&nbsp;kg/mol`], si: [`${q("m")} = ${s("2", -3, "kg")}`], pasi: [`${sb("N", "water")} = ${fr(`2${p10(-3)}`, "0.018")} × 6.02${p10(23)} ≈ ${s("6.69", 22)}`, `${sb("N", "Hg")} = ${fr(`2${p10(-3)}`, "0.2")} × 6.02${p10(23)} = ${s("6.02", 21)}`, `n = ${fr("0.2", "0.018")} ≈ 11.1`], r: `${sb("N", "water")} ≈ ${s("6.7", 22)}; ${sb("N", "Hg")} ≈ ${s("6", 21)}; about 11 times more water molecules` } },
    { id: "p4", nivel: 2, text: "How many gas molecules does a vessel with a volume of 200&nbsp;cm³ contain, if the gas is under normal conditions?",
      cer: [{ l: q("niu"), u: U(-3, "mol"), v: 8.93 }, { l: q("Nm"), u: U(21, ""), v: 5.38 }], indiciu: "Under normal conditions one mole occupies 22.4·10⁻³ m³: ν = V/VM.",
      rez: { seDa: [`${q("Vg")} = 200&nbsp;cm³`, `${q("VM")} = ${s("22.4", -3, "m³/mol")}`], si: [`${q("Vg")} = ${s("2", -4, "m³")}`], pasi: [`${q("niu")} = ${fr(q("Vg"), q("VM"))} = ${fr(`2${p10(-4)}`, `22.4${p10(-3)}`)}&nbsp;mol ≈ ${s("8.93", -3, "mol")}`, `${q("Nm")} = ${q("niu")}${q("NA")} = 8.93${p10(-3)} × 6.02${p10(23)} ≈ ${s("5.38", 21)}`], r: `${q("Nm")} ≈ ${s("5.4", 21)} molecules` } },
    { id: "p5", nivel: 2, text: "What is the mass of a piece of gold that contains as many atoms as a piece of aluminium of 1&nbsp;kg? (M of gold = 0.197&nbsp;kg/mol; M of aluminium = 0.027&nbsp;kg/mol.)",
      cer: [{ l: sb("m", "Au"), u: "kg", v: 7.3 }], indiciu: "The same number of atoms means the same amount of substance: m₁/M₁ = m₂/M₂.",
      rez: { seDa: [`${sb("m", "Al")} = 1&nbsp;kg`, `${sb("M", "Al")} = 0.027&nbsp;kg/mol; ${sb("M", "Au")} = 0.197&nbsp;kg/mol`], si: ["the data are in SI"], pasi: [`${fr(sb("m", "Au"), sb("M", "Au"))} = ${fr(sb("m", "Al"), sb("M", "Al"))} ⇒ ${sb("m", "Au")} = ${sb("m", "Al")}${fr(sb("M", "Au"), sb("M", "Al"))} = 1 × ${fr("0.197", "0.027")}&nbsp;kg ≈ 7.3&nbsp;kg`], r: `${sb("m", "Au")} ≈ 7.3&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "A drop of oil of 0.2&nbsp;mg fell on the surface of water and spread into a film with an area of 200&nbsp;cm². The density of the oil is 830&nbsp;kg/m³. Assuming that the molecules arranged themselves in two layers, estimate the diameter of a molecule.",
      cer: [{ l: "h", u: U(-8, "m"), v: 1.2 }, { l: "d", u: U(-9, "m"), v: 6 }], indiciu: "The volume of the drop V = m/ρ equals the volume of the film Sh; the thickness h contains two diameters.",
      rez: { seDa: [`${q("m")} = 0.2&nbsp;mg`, `S = 200&nbsp;cm²`, `ρ = 830&nbsp;kg/m³`, "h = 2d"], si: [`${q("m")} = ${s("2", -7, "kg")}; S = ${s("2", -2, "m²")}`], pasi: [`V = ${fr(q("m"), "ρ")} = ${fr(`2${p10(-7)}`, "830")}&nbsp;m³ ≈ ${s("2.41", -10, "m³")}`, `h = ${fr("V", "S")} = ${fr(`2.41${p10(-10)}`, `2${p10(-2)}`)}&nbsp;m ≈ ${s("1.2", -8, "m")}`, `d = ${fr("h", "2")} ≈ ${s("6", -9, "m")}`], r: `d ≈ ${s("6", -9, "m")}` } }
  ]
};

/* ===================== 1.3* ===================== */
T["1-3"] = {
  intro: "Why does a piece of iron keep its shape, water take the shape of the glass, and air fill the whole room? You find out how molecules attract and repel each other and how these forces explain the three states of matter.",
  invata: [
    { t: "p", h: `Atoms are made of positive nuclei and negative electrons. As a whole they are neutral, but when they come close their charges interact: <b>forces of attraction</b> and <b>forces of repulsion</b> appear between the molecules at the same time. Their resultant is called the <b>intermolecular force</b>.` },
    { t: "fig", id: "t1fortaMol", cap: "The force of interaction between two molecules as a function of the distance between them.",
      pts: [
        { x: 63.9, y: 42.9, t: "The force of repulsion", d: "It has the direction of the vector r (positive projection) and grows very fast as the molecules come closer.", k: ["resp"] },
        { x: 69.4, y: 76.8, t: "The force of attraction", d: "It is opposite to the vector r (negative projection) and decreases more slowly with distance.", k: ["atr"] },
        { x: 29.9, y: 67.9, t: "The equilibrium distance r₀", d: "The forces of attraction and repulsion are equal in magnitude: the resultant is zero and molecule B is in stable equilibrium.", k: ["r0"] },
        { x: 77.8, y: 85.7, t: "The range of molecular action", d: "At distances greater than rₘ the intermolecular forces can be neglected. Its order of magnitude is that of the size of a molecule.", k: ["rm"] },
        { x: 25.7, y: 33.9, t: "The resultant F", d: "For r < r₀ repulsion prevails, for r > r₀ attraction prevails.", k: ["F"] }
      ] },
    { t: "def", titlu: "The equilibrium distance and the range of action", h: `<p>At the distance ${q("r0m")} the forces of attraction and repulsion are equal in magnitude and the intermolecular force is zero: this is the <b>equilibrium distance</b>. When the distance between the molecules is greater than ${q("r0m")}, attraction prevails; when it is smaller, repulsion prevails.</p><p>The smallest distance from which the intermolecular forces can be neglected is called the <b>range of molecular action</b>. It is of the same order as the size of the molecules.</p>` },
    { t: "p", h: `<b>The energy of interaction.</b> Molecules have kinetic energy (they move) and potential energy (they interact). When molecule B approaches molecule A, the attraction speeds it up: the kinetic energy grows and the potential energy decreases. At the distance ${q("r0m")} the potential energy is <b>minimal</b>; when they come even closer, repulsion slows the molecule down and the potential energy grows again.` },
    { t: "sim", nume: "stariSim" },
    { t: "def", titlu: "Models of the states of matter", h: `<p><b>The solid.</b> The kinetic energy of the molecules is much smaller than the magnitude of the minimum potential energy: ${sb("E", "c")} ≪ |${sb("E", "p min")}|. The molecules oscillate around fixed positions, the nodes of the <b>crystal lattice</b>. A solid has its own shape and volume.</p><p><b>The liquid.</b> ${sb("E", "c")} ~ |${sb("E", "p min")}|: some molecules oscillate, others move to new equilibrium positions. A liquid is fluid: it has its own volume but takes the shape of the vessel.</p><p><b>The gas.</b> ${sb("E", "c")} > |${sb("E", "p min")}|: the forces can no longer hold the molecules together, and they move through the whole space along broken paths because of collisions. A gas has neither its own shape nor its own volume.</p>` },
    { t: "fig", id: "t1stari", cap: "Kinetic-molecular models of the solid, liquid and gaseous states.",
      pts: [
        { x: 16.7, y: 19.6, t: "The solid state", d: "The molecules oscillate around the nodes of the crystal lattice. Shape and volume are kept.", k: ["s"] },
        { x: 50.0, y: 19.6, t: "The liquid state", d: "The molecules are just as close, but some change their place: the liquid flows.", k: ["l"] },
        { x: 81.9, y: 19.6, t: "The gaseous state", d: "The molecules are far from each other and fly freely until a collision. The gas fills the whole vessel.", k: ["g"] }
      ] },
    { t: "stop", q: "What happens to the potential energy of interaction of two molecules when the distance between them decreases from a large value to r₀?",
      opt: ["It increases", "It decreases to its minimum value", "It stays zero", "It becomes infinite"], c: 1,
      ex: "On this part attraction prevails: it speeds up the molecules, the kinetic energy grows and the potential energy decreases to the minimum at r₀.",
      indiciu: "Use the law of conservation of energy: Ek + Ep = const." },
    { t: "p", uz: 1, h: `<b>From everyday life: intermolecular forces at work</b> <table class="tab"><tr><th>Phenomenon</th><th>Which forces dominate</th><th>Explanation</th></tr><tr><td>A drop of water on a leaf is round</td><td>attraction</td><td>the molecules at the surface are pulled inwards</td></tr><tr><td>Two wet sheets of glass are hard to separate</td><td>attraction</td><td>the water brings the surfaces very close together</td></tr><tr><td>Water in a blocked syringe cannot be squeezed</td><td>repulsion</td><td>the molecules are already at the equilibrium distance</td></tr><tr><td>The smell of perfume fills the room</td><td>the forces are negligible</td><td>the gas molecules are far apart</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: aluminium foil", enunt: `Kitchen foil is 16&nbsp;μm thick. The distance between neighbouring aluminium atoms is about 2.9·10<sup>−10</sup>&nbsp;m. Estimate how many layers of atoms there are across the foil.`,
      seDa: [`<i>a</i> = 16&nbsp;μm`, `${q("r0m")} = 2.9·10<sup>−10</sup>&nbsp;m`], si: [`<i>a</i> = 1.6·10<sup>−5</sup>&nbsp;m`],
      pasi: [`<i>n</i> ≈ ${fr(`<i>a</i>`, `${q("r0m")}`)} = ${fr(`1.6·10<sup>−5</sup>`, `2.9·10<sup>−10</sup>`)} ≈ 5.5·10<sup>4</sup>`, `Even such a thin foil has about 55&nbsp;000 layers of atoms.`], r: `<i>n</i> ≈ 5.5·10<sup>4</sup>` },
    { t: "exemplu", titlu: "Solved problem: an oil film on water", enunt: `A drop of oil with a volume of 1&nbsp;mm³ spread over the calm surface of water into a patch with an area of 0.5&nbsp;m². If the layer is one molecule thick, estimate the size of an oil molecule.`,
      seDa: [`<i>V</i> = 1&nbsp;mm³`, `<i>S</i> = 0.5&nbsp;m²`], si: [`<i>V</i> = 10<sup>−9</sup>&nbsp;m³`],
      pasi: [`<i>V</i> = <i>S</i>·<i>a</i>; <i>a</i> = ${fr(`<i>V</i>`, `<i>S</i>`)} = ${fr(`10<sup>−9</sup>&nbsp;m³`, `0.5&nbsp;m²`)} = 2·10<sup>−9</sup>&nbsp;m`, `Oil molecules are long, so the result is several times larger than the distance between water molecules.`], r: `<i>a</i> ≈ 2·10<sup>−9</sup>&nbsp;m = 2&nbsp;nm` },
    { t: "ret", titlu: "Remember", h: `<p>Forces of attraction and repulsion act between molecules at the same time. At the equilibrium distance ${q("r0m")} the resultant is zero and the potential energy is minimal.</p><p>The state of matter depends on the ratio between the kinetic energy of thermal motion and the energy of interaction: solid (${sb("E", "c")} ≪ |${sb("E", "p min")}|), liquid (${sb("E", "c")} ~ |${sb("E", "p min")}|), gas (${sb("E", "c")} > |${sb("E", "p min")}|).</p>` },
    { t: "marimi", lista: ["Fm", "r0m", "Epm"] },
    { t: "concepte", lista: ["forces of attraction", "forces of repulsion", "intermolecular force", "equilibrium distance", "range of molecular action", "minimal", "crystal lattice", "Models of the states of matter"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the nature of intermolecular forces?", opt: ["Gravitational", "Electromagnetic", "Nuclear", "Magnetic"], c: 1, ex: "They come from the interaction of the electric charges of nuclei and electrons." },
    { id: "q2", tip: "af", text: "Between molecules there is either only attraction or only repulsion.", c: false, ex: "False. Both forces act at the same time; what matters is which one prevails." },
    { id: "q3", tip: "unic", text: "What happens at the equilibrium distance r₀?", opt: ["Attraction is maximal", "The intermolecular force is zero", "There is no repulsion", "The potential energy is maximal"], c: 1, ex: "At r₀ the forces of attraction and repulsion are equal in magnitude." },
    { id: "q4", tip: "unic", text: "Which force prevails when the molecules are closer than r₀?", opt: ["Attraction", "Repulsion", "Neither", "Weight"], c: 1, ex: "For r < r₀ the forces of repulsion prevail." },
    { id: "q5", tip: "mult", text: "What properties does a liquid have?", opt: ["Its own volume", "Its own shape", "Fluidity", "It fills the whole vessel like a gas"], c: [0, 2], ex: "A liquid has its own volume but takes the shape of the vessel." },
    { id: "q6", tip: "unic", text: "In which state is the kinetic energy of the molecules much smaller than the magnitude of the minimum potential energy?", opt: ["Gaseous", "Liquid", "Solid", "In all of them"], c: 2, ex: "In a solid the molecules only oscillate around the nodes of the lattice." },
    { id: "q7", tip: "af", text: "A gas has neither its own shape nor its own volume.", c: true, ex: "True: the forces of attraction are almost absent and the molecules fill the whole space." },
    { id: "q8", tip: "unic", text: "At what distances can the intermolecular forces be neglected?", opt: ["Smaller than r₀", "Greater than the range of molecular action", "Equal to r₀", "Never"], c: 1, ex: "The range of action is of the order of the size of molecules (10⁻⁹ m)." },
    { id: "q9", tip: "pot", text: "Match each state of matter with the motion of its molecules.", st: ["Solid", "Liquid", "Gaseous"], dr: ["Free flight between collisions", "Oscillations and jumps to new positions", "Oscillations around the nodes of the lattice"], c: [2, 1, 0], ex: "The greater the kinetic energy compared with the binding energy, the freer the molecules." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The equilibrium distance between two molecules is 3·10⁻¹⁰&nbsp;m. How many molecules placed in a line, at this distance from each other, fit in 1&nbsp;mm?",
      cer: [{ l: "N", u: U(6, ""), v: 3.33 }], indiciu: "Divide the length by the distance between the molecules.",
      rez: { seDa: [`${q("r0m")} = ${s("3", -10, "m")}`, "l = 1 mm"], si: [`l = ${s("1", -3, "m")}`], pasi: [`N = ${fr("l", q("r0m"))} = ${fr(`10<sup>−3</sup>`, `3${p10(-10)}`)} ≈ ${s("3.33", 6)}`], r: `N ≈ ${s("3.3", 6)}` } },
    { id: "p2", nivel: 1, text: "The volume that falls to one water molecule is about 3·10⁻²⁹&nbsp;m³. Estimate the mean distance between the centres of neighbouring molecules (the edge of a cube with this volume).",
      cer: [{ l: "a", u: U(-10, "m"), v: 3.1 }], indiciu: "a = ∛V₀.",
      rez: { seDa: [`${sb("V", "0")} = ${s("3", -29, "m³")}`], si: ["the data are in SI"], pasi: [`a = ∛${sb("V", "0")} = ∛(30${p10(-30)})&nbsp;m ≈ 3.1${p10(-10)}&nbsp;m`], r: `a ≈ ${s("3.1", -10, "m")}` } },
    { id: "p3", nivel: 2, text: "The molar volume of liquid water is 18&nbsp;cm³/mol, and that of water vapour under normal conditions is 22&nbsp;400&nbsp;cm³/mol. How many times greater is the mean distance between the vapour molecules than in water?",
      cer: [{ l: "n", u: "", v: 10.8 }], indiciu: "The mean distance is the edge of the cube that falls to one molecule: it grows as the cube root of the volume.",
      rez: { seDa: [`${sb("V", "l")} = 18&nbsp;cm³/mol`, `${sb("V", "g")} = 22&nbsp;400&nbsp;cm³/mol`], si: ["the ratio does not depend on the unit"], pasi: [`${fr(sb("V", "g"), sb("V", "l"))} = ${fr("22&nbsp;400", "18")} ≈ 1244`, `n = ∛1244 ≈ 10.8`], r: "The mean distance is about 11 times greater in the vapour" } },
    { id: "p4", nivel: 2, text: "How many water molecules are there in an ice cube with an edge of 2&nbsp;cm? The density of ice is 900&nbsp;kg/m³.",
      cer: [{ l: q("m"), u: "g", v: 7.2 }, { l: q("Nm"), u: U(23, ""), v: 2.41 }], indiciu: "Calculate the mass of the cube, then N = mNA/M.",
      rez: { seDa: ["a = 2 cm", "ρ = 900 kg/m³", `${q("Mm")} = ${s("18", -3, "kg/mol")}`], si: [`a = 0.02&nbsp;m; V = ${s("8", -6, "m³")}`], pasi: [`${q("m")} = ρV = 900 × 8${p10(-6)}&nbsp;kg = ${s("7.2", -3, "kg")}`, `${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr(`7.2${p10(-3)}`, `18${p10(-3)}`)} × 6.02${p10(23)} ≈ ${s("2.41", 23)}`], r: `${q("m")} = 7.2&nbsp;g; ${q("Nm")} ≈ ${s("2.4", 23)}` } },
    { id: "p5", nivel: 2, text: "Estimate the diameter of a water molecule, assuming that the molecules in water touch each other and each occupies a cube with an edge equal to its diameter.",
      cer: [{ l: "d", u: U(-10, "m"), v: 3.1 }], indiciu: "The volume of one molecule: V₀ = M/(ρNA); d = ∛V₀.",
      rez: { seDa: [`${q("Mm")} = ${s("18", -3, "kg/mol")}`, "ρ = 1000 kg/m³", `${q("NA")} = ${NA}`], si: ["the data are in SI"], pasi: [`${sb("V", "0")} = ${fr(q("Mm"), `ρ${q("NA")}`)} = ${fr(`18${p10(-3)}`, `10<sup>3</sup> × 6.02${p10(23)}`)}&nbsp;m³ ≈ ${s("2.99", -29, "m³")}`, `d = ∛${sb("V", "0")} ≈ ${s("3.1", -10, "m")}`], r: `d ≈ ${s("3.1", -10, "m")} = 0.31&nbsp;nm` } },
    { id: "p6", nivel: 3, text: "The minimum potential energy of interaction of two argon molecules is about 1.7·10⁻²¹&nbsp;J, and the mean kinetic energy of a molecule is 3kT/2 (you will learn it in topic 1.6). Estimate the temperature at which the mean kinetic energy becomes equal to |Ep min| and compare it with the boiling temperature of liquid argon (87&nbsp;K).",
      cer: [{ l: q("Tk"), u: "K", v: 82 }], indiciu: "From 3kT/2 = |Ep min| it follows that T = 2|Ep min|/(3k).",
      rez: { seDa: [`|${sb("E", "p min")}| = ${s("1.7", -21, "J")}`, `${q("kB")} = ${KB}`], si: ["the data are in SI"], pasi: [`${q("Tk")} = ${fr(`2|${sb("E", "p min")}|`, `3${q("kB")}`)} = ${fr(`2 × 1.7${p10(-21)}`, `3 × 1.38${p10(-23)}`)}&nbsp;K ≈ 82&nbsp;K`], r: `${q("Tk")} ≈ 82&nbsp;K, close to 87&nbsp;K: at this temperature argon passes from liquid to gas, as the model predicts` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "The air in a bicycle tyre holds the weight of the rider, although nothing solid pushes from inside. You find out how the pressure of a gas comes from the hits of molecules and how it is related to their energy.",
  invata: [
    { t: "p", h: `The molecules of a gas move chaotically, collide with each other and hit the walls of the vessel. Each hit is weak, but their number is huge: the mean force exerted on unit area of the wall is the <b>pressure of the gas</b>.` },
    { t: "def", titlu: "The ideal gas", h: `<p>The simplest model of a gas is the <b>ideal gas</b>:</p><p>• the molecules are point masses: their size is negligible compared with the distances between them;<br>• the intermolecular forces are negligible: between two collisions a molecule moves in a straight line at constant speed;<br>• the collisions of the molecules with each other and with the walls are perfectly elastic.</p><p>Real gases behave like an ideal gas at low pressures and temperatures that are not too low.</p>` },
    { t: "fig", id: "t1presiune", cap: "The molecule hits the wall and gives it the impulse 2m₀υ.",
      pts: [
        { x: 30.6, y: 21.4, t: "The molecule before the hit", d: "The component of the velocity perpendicular to the wall is υ; the momentum of the molecule in this direction is m₀υ.", k: ["in"] },
        { x: 30.6, y: 85.7, t: "After the elastic collision", d: "The molecule bounces back with the same speed in the opposite direction: its momentum changed by 2m₀υ.", k: ["out"] },
        { x: 83.3, y: 71.4, t: "The wall of the vessel", d: "At every hit the wall receives the impulse 2m₀υ. The more frequent and stronger the hits, the greater the pressure.", k: ["p"] }
      ] },
    { t: "p", h: `The pressure is greater when the hits are stronger (the momentum ${q("m0")}υ of the molecule is greater) and when they are more frequent. The number of hits per second on unit area is proportional to the concentration ${q("nm")} and to the speed υ. It follows that p ~ ${q("nm")}${q("m0")}υ². The exact calculation, which takes into account that the molecules move in all directions, gives the factor 1/3.` },
    { t: "fbox", titlu: "the fundamental equation of the kinetic-molecular theory", f: `${q("pg")} = ${fr("1", "3")}${q("nm")}${q("m0")}${q("vT")}<sup>2</sup> = ${fr("2", "3")}${q("nm")}${q("etr")}`, q: ["pg", "nm", "m0", "vT", "etr"], forme: { etr: `${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)}`, nm: `${q("nm")} = ${fr(`3${q("pg")}`, `${q("m0")}${q("vT")}<sup>2</sup>`)}` }, nota: "υT² is the mean of the squares of the speeds of the molecules, and ε̄tr = m₀υT²/2 is the mean kinetic energy of the translational motion of one molecule." },
    { t: "def", titlu: "The thermal speed and Clausius’s formula", h: `<p>The quantity ${q("vT")} = √(mean υ<sup>2</sup>) is called the <b>root-mean-square speed</b> or <b>thermal speed</b>. The formula ${q("pg")} = (2/3)${q("nm")}${q("etr")} was obtained by Rudolf Clausius and is called the <b>fundamental equation of the kinetic-molecular theory</b>:</p><p>the pressure of a gas is directly proportional to the kinetic energy of the translational motion of all the molecules in unit volume.</p>` },
    { t: "sim", nume: "gazPresiune" },
    { t: "p", h: `The formula links a macroscopic parameter, the pressure, with a microscopic one, the mean kinetic energy of the molecules. Multiplying by the volume: ${q("pg")}${q("Vg")} = (2/3)${q("Nm")}${q("etr")}, so the kinetic energy of all the molecules is ${q("Etr")} = (3/2)${q("pg")}${q("Vg")}.` },
    { t: "exemplu", enunt: "A 2&nbsp;L flask contains gas at a pressure of 10⁵&nbsp;Pa. There are 4.8·10²² molecules in the flask. Determine the kinetic energy of the translational motion of all the molecules and of one molecule.",
      seDa: [`${q("Vg")} = 2&nbsp;L`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Nm")} = ${s("4.8", 22)}`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`],
      pasi: [`${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1.5 × 10<sup>5</sup> × 2${p10(-3)}&nbsp;J = 300&nbsp;J`, `${q("etr")} = ${fr(q("Etr"), q("Nm"))} = ${fr("300", `4.8${p10(22)}`)}&nbsp;J = ${s("6.25", -21, "J")}`], r: `${q("Etr")} = 300&nbsp;J; ${q("etr")} ≈ ${s("6.25", -21, "J")}` },
    { t: "stop", q: "In a vessel the concentration of the molecules doubled while their speeds stayed the same. How did the pressure change?",
      opt: ["It halved", "It did not change", "It doubled", "It grew 4 times"], c: 2,
      ex: "p = n m₀υT²/3 is directly proportional to the concentration: the hits are twice as frequent.",
      indiciu: "Look in the fundamental equation for how p depends on n." },
    { t: "ist", img: "img/savant-clausius.webp", sursa: "19th-century photograph", titlu: "Rudolf Clausius (1822–1888)", h: "German physicist, one of the founders of thermodynamics and of the kinetic theory of gases. He was the first to calculate the pressure of a gas from the motion of molecules, introduced the notions of the sphere of molecular action and of the mean free path, formulated the second law of thermodynamics and introduced entropy." },
    { t: "ret", titlu: "Remember", h: `<p>The ideal gas: the molecules are point masses, with no interaction at a distance and perfectly elastic collisions.</p><p>${q("pg")} = (1/3)${q("nm")}${q("m0")}${q("vT")}² = (2/3)${q("nm")}${q("etr")}; the kinetic energy of all the molecules ${q("Etr")} = (3/2)${q("pg")}${q("Vg")}.</p>` },
    { t: "marimi", lista: ["pg", "nm", "m0", "vT", "etr", "Etr"] },
    { t: "concepte", lista: ["pressure of the gas", "ideal gas", "root-mean-square speed", "thermal speed", "fundamental equation of the kinetic-molecular theory"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Which assumptions does the ideal-gas model contain?", opt: ["The molecules are point masses", "The intermolecular forces are negligible", "The collisions are perfectly elastic", "The molecules stand still"], c: [0, 1, 2], ex: "The molecules of an ideal gas move ceaselessly; between collisions, in straight lines at constant speed." },
    { id: "q2", tip: "unic", text: "What impulse does the wall receive when a molecule with speed υ hits it perpendicularly and elastically?", opt: ["m₀υ", "2m₀υ", "m₀υ/2", "0"], c: 1, ex: "The momentum of the molecule changes from m₀υ to −m₀υ, by 2m₀υ; the wall receives the same impulse." },
    { id: "q3", tip: "af", text: "The ideal-gas model describes gases well at very high pressures.", c: false, ex: "False. At high pressures the molecules are close, they interact and their own volume matters." },
    { id: "q4", tip: "unic", text: "The thermal speed of the molecules doubled and the concentration stayed the same. How many times did the pressure increase?", opt: ["2 times", "4 times", "√2 times", "It did not change"], c: 1, ex: "p ~ υT², so it grows 2² = 4 times." },
    { id: "q5", tip: "comp", text: "The pressure of a gas is 3·10⁵&nbsp;Pa and the volume is 2&nbsp;L. The kinetic energy of all the molecules Etr = ___ J.", num: true, c: [900], ex: "Etr = 3pV/2 = 1.5 × 3·10⁵ × 2·10⁻³ J = 900 J." },
    { id: "q6", tip: "unic", text: "What does the formula p = 2nε̄tr/3 express?", opt: ["Avogadro’s law", "The link between pressure and the mean kinetic energy of the molecules", "The Boyle–Mariotte law", "The zeroth law"], c: 1, ex: "It is the fundamental equation of the kinetic-molecular theory (Clausius)." },
    { id: "q7", tip: "af", text: "The pressure of a gas is a microscopic parameter.", c: false, ex: "False. Pressure is macroscopic: the result of the hits of all the molecules." },
    { id: "q8", tip: "unic", text: "How is the thermal speed υT defined?", opt: ["The speed of the fastest molecule", "The mean of the speeds", "The square root of the mean of the squares of the speeds", "The speed of sound in the gas"], c: 2, ex: "υT = √(mean υ²)." },
    { id: "q9", tip: "pot", text: "Match each quantity with its formula.", st: ["Pressure", "Mean kinetic energy of one molecule", "Kinetic energy of all the molecules"], dr: ["3pV/2", "m₀υT²/2", "n m₀υT²/3"], c: [2, 1, 0], ex: "p = nm₀υT²/3; ε̄tr = m₀υT²/2; Etr = 3pV/2." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An ideal gas is at a pressure of 5&nbsp;MPa and the concentration of the molecules is 3·10²⁶&nbsp;m⁻³. Determine the mean kinetic energy of the translational motion of one molecule.",
      cer: [{ l: q("etr"), u: U(-20, "J"), v: 2.5 }], indiciu: "From p = 2nε̄tr/3 it follows that ε̄tr = 3p/(2n).",
      rez: { seDa: [`${q("pg")} = 5&nbsp;MPa`, `${q("nm")} = ${s("3", 26, "m⁻³")}`], si: [`${q("pg")} = ${s("5", 6, "Pa")}`], pasi: [`${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)} = ${fr(`3 × 5${p10(6)}`, `2 × 3${p10(26)}`)}&nbsp;J = ${s("2.5", -20, "J")}`], r: `${q("etr")} = ${s("2.5", -20, "J")}` } },
    { id: "p2", nivel: 1, text: "A vessel with a volume of 2&nbsp;L contains an ideal gas at normal atmospheric pressure (10⁵&nbsp;Pa). What is the kinetic energy of the translational motion of all the molecules?",
      cer: [{ l: q("Etr"), u: "J", v: 300 }], indiciu: "Etr = 3pV/2.",
      rez: { seDa: [`${q("Vg")} = 2&nbsp;L`, `${q("pg")} = ${s("1", 5, "Pa")}`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`], pasi: [`${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1.5 × 10<sup>5</sup> × 2${p10(-3)}&nbsp;J = 300&nbsp;J`], r: `${q("Etr")} = 300&nbsp;J` } },
    { id: "p3", nivel: 2, text: "A 3&nbsp;L cylinder contains an ideal gas at a pressure of 10&nbsp;MPa. The thermal speed of the molecules is 600&nbsp;m/s. Determine the density and the mass of the gas.",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 83.3 }, { l: q("m"), u: "kg", v: 0.25 }], indiciu: "nm₀ is the density of the gas: p = ρυT²/3.",
      rez: { seDa: [`${q("Vg")} = 3&nbsp;L`, `${q("pg")} = 10&nbsp;MPa`, `${q("vT")} = 600&nbsp;m/s`], si: [`${q("Vg")} = ${s("3", -3, "m³")}; ${q("pg")} = ${s("1", 7, "Pa")}`], pasi: [`${q("pg")} = ${fr("1", "3")}${q("rhoG")}${q("vT")}<sup>2</sup> ⇒ ${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`3${p10(7)}`, `3.6${p10(5)}`)}&nbsp;kg/m³ ≈ 83.3&nbsp;kg/m³`, `${q("m")} = ${q("rhoG")}${q("Vg")} = 83.3 × 3${p10(-3)}&nbsp;kg ≈ 0.25&nbsp;kg`], r: `${q("rhoG")} ≈ 83.3&nbsp;kg/m³; ${q("m")} = 0.25&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "A vessel with a volume of 0.05&nbsp;m³ contains 0.12 mol of an ideal gas at a pressure of 60&nbsp;kPa. Calculate the mean kinetic energy of the translational motion of one molecule.",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 7.22 }, { l: q("etr"), u: U(-20, "J"), v: 6.23 }], indiciu: "N = νNA; ε̄tr = 3pV/(2N).",
      rez: { seDa: [`${q("Vg")} = 0.05&nbsp;m³`, `${q("niu")} = 0.12&nbsp;mol`, `${q("pg")} = 60&nbsp;kPa`], si: [`${q("pg")} = ${s("6", 4, "Pa")}`], pasi: [`${q("Nm")} = ${q("niu")}${q("NA")} = 0.12 × 6.02${p10(23)} ≈ ${s("7.22", 22)}`, `${q("etr")} = ${fr(`3${q("pg")}${q("Vg")}`, `2${q("Nm")}`)} = ${fr(`3 × 6${p10(4)} × 0.05`, `2 × 7.22${p10(22)}`)}&nbsp;J ≈ ${s("6.23", -20, "J")}`], r: `${q("etr")} ≈ ${s("6.2", -20, "J")}` } },
    { id: "p5", nivel: 2, text: "How many oxygen molecules are there in 1&nbsp;cm³, if the pressure of the oxygen is 10³&nbsp;Pa and the thermal speed of the molecules is 500&nbsp;m/s? (M = 0.032&nbsp;kg/mol.)",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 5.32 }, { l: "N", u: U(17, ""), v: 2.26 }], indiciu: "m₀ = M/NA; n = 3p/(m₀υT²); N = nV.",
      rez: { seDa: [`${q("pg")} = ${s("1", 3, "Pa")}`, `${q("vT")} = 500&nbsp;m/s`, `${q("Mm")} = 0.032&nbsp;kg/mol`, `${q("Vg")} = 1&nbsp;cm³`], si: [`${q("Vg")} = ${s("1", -6, "m³")}`], pasi: [`${q("m0")} = ${fr("0.032", `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("5.32", -26, "kg")}`, `${q("nm")} = ${fr(`3${q("pg")}`, `${q("m0")}${q("vT")}<sup>2</sup>`)} = ${fr("3000", `5.32${p10(-26)} × 2.5${p10(5)}`)}&nbsp;m⁻³ ≈ ${s("2.26", 23, "m⁻³")}`, `N = ${q("nm")}${q("Vg")} ≈ ${s("2.26", 17)}`], r: `N ≈ ${s("2.3", 17)} molecules` } },
    { id: "p6", nivel: 3, text: "A stream of hydrogen molecules hits perpendicularly a disc with an area of 6.02&nbsp;cm². The speed of the molecules is 1000&nbsp;m/s and their concentration 10²¹&nbsp;m⁻³. The collisions are perfectly elastic. Determine how many molecules hit the disc in one second and the force acting on the disc. (M = 0.002&nbsp;kg/mol.)",
      cer: [{ l: "N/t", u: U(20, "s⁻¹"), v: 6.02 }, { l: "F", u: U(-3, "N"), v: 4 }], indiciu: "In one second the disc is hit by the molecules in a cylinder with base S and height υ·1 s; each gives 2m₀υ.",
      rez: { seDa: [`S = 6.02&nbsp;cm²`, "υ = 1000 m/s", `${q("nm")} = ${s("1", 21, "m⁻³")}`, `${q("Mm")} = 0.002&nbsp;kg/mol`], si: [`S = ${s("6.02", -4, "m²")}`], pasi: [`${fr("N", "t")} = ${q("nm")}υS = 10<sup>21</sup> × 1000 × 6.02${p10(-4)}&nbsp;s⁻¹ = ${s("6.02", 20, "s⁻¹")}`, `${q("m0")} = ${fr("0.002", `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("3.32", -27, "kg")}`, `F = ${fr("N", "t")} · 2${q("m0")}υ = 6.02${p10(20)} × 2 × 3.32${p10(-27)} × 1000&nbsp;N ≈ ${s("4", -3, "N")}`], r: `F ≈ ${s("4", -3, "N")}` } }
  ]
};

/* ===================== 1.5 ===================== */
T["1-5"] = {
  intro: "The weather forecast in the USA announces 95 degrees, and people do not boil, they only sweat. You find out what temperature actually measures, why there is a lowest temperature and how to go from one scale to another.",
  invata: [
    { t: "p", h: `We bring two gases into contact, a hot one and a cold one. The molecules of the hot gas have a greater mean kinetic energy; in collisions they give energy to the molecules of the cold gas. The transfer goes on until the mean kinetic energies of the molecules of the two gases become equal: the gases reach thermal equilibrium and have the same <b>temperature</b>.` },
    { t: "def", titlu: "Temperature", h: `<p>The <b>temperature</b> of an ideal gas is a measure of the random (thermal) motion of its molecules. Bodies in thermal equilibrium have the same temperature.</p><p>Temperature cannot drop indefinitely: the lower limit, at which thermal motion would stop, is called <b>absolute zero</b>.</p>` },
    { t: "def", titlu: "The Kelvin scale", h: `<p>In 1848 William Thomson (Lord Kelvin) introduced the <b>thermodynamic scale</b> of temperatures. Temperature measured from absolute zero is called <b>absolute temperature</b> ${q("Tk")}, is expressed in <b>kelvins</b> (K, a base unit of the SI) and has only positive values.</p>` },
    { t: "p", h: `The <b>Celsius scale</b> has two reference points at normal atmospheric pressure: 0&nbsp;°C, the temperature of melting ice, and 100&nbsp;°C, the temperature of boiling water. The interval is divided into 100 degrees. Absolute zero corresponds to −273.15&nbsp;°C, and the kelvin is equal to the Celsius degree.` },
    { t: "fbox", titlu: "the link between the Kelvin and Celsius scales", f: `${q("Tk")} = ${q("tg")} + 273`, q: ["Tk", "tg"], forme: { tg: `${q("tg")} = ${q("Tk")} − 273` }, nota: "A change in temperature of 1 K is equal to a change of 1 °C: ΔT = Δt." },
    { t: "p", h: `The <b>Fahrenheit scale</b>, used in the USA in everyday life, takes 32&nbsp;°F for melting ice and 212&nbsp;°F for boiling water. The interval has 180 degrees, so a Fahrenheit degree is 180/100 = 9/5 times smaller than a Celsius degree.` },
    { t: "fbox", titlu: "the link between the Celsius and Fahrenheit scales", f: `${q("TF")} = ${fr("9", "5")}${q("tg")} + 32`, q: ["TF", "tg"], forme: { tg: `${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32)` }, nota: "The temperature of the human body, 36.6 °C, is almost 98 °F." },
    { t: "fig", id: "t1scari", cap: "The Fahrenheit, Celsius and Kelvin temperature scales.",
      pts: [
        { x: 27.8, y: 20.0, t: "Boiling of water", d: "At normal atmospheric pressure: 212 °F, 100 °C, 373 K.", k: ["f"] },
        { x: 27.8, y: 50.0, t: "Melting of ice", d: "32 °F, 0 °C, 273 K.", k: ["t"] },
        { x: 27.8, y: 85.0, t: "Absolute zero", d: "−459 °F, −273 °C, 0 K. The Kelvin scale has no negative values.", k: ["z"] }
      ] },
    { t: "sim", nume: "termometre" },
    { t: "exemplu", enunt: "On a summer day the thermometer shows 95&nbsp;°F. What is the temperature on the Celsius scale and on the Kelvin scale?",
      seDa: [`${q("TF")} = 95&nbsp;°F`], si: ["absolute temperature is expressed in kelvins"],
      pasi: [`${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32) = ${fr("5", "9")} × (95 − 32)&nbsp;°C = ${fr("5", "9")} × 63&nbsp;°C = 35&nbsp;°C`, `${q("Tk")} = ${q("tg")} + 273 = 308&nbsp;K`], r: `${q("tg")} = 35&nbsp;°C; ${q("Tk")} = 308&nbsp;K` },
    { t: "stop", q: "The air temperature rose by 10&nbsp;°C. By how many kelvins did it rise?",
      opt: ["By 10 K", "By 283 K", "By 263 K", "By 18 K"], c: 0,
      ex: "The kelvin is equal to the Celsius degree: ΔT = Δt = 10 K.",
      indiciu: "The two scales are only shifted with respect to each other by 273 degrees." },
    { t: "ret", titlu: "Remember", h: `<p>Temperature is the measure of the thermal motion of molecules. Absolute zero (0&nbsp;K = −273&nbsp;°C) is the lowest possible temperature.</p><p>${q("Tk")} = ${q("tg")} + 273; ΔT = Δt; ${q("TF")} = (9/5)${q("tg")} + 32.</p>` },
    { t: "marimi", lista: ["Tk", "tg", "TF"] },
    { t: "concepte", lista: ["temperature", "absolute zero", "thermodynamic scale", "absolute temperature", "kelvins", "Celsius scale", "Fahrenheit scale"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does temperature describe from the kinetic-molecular point of view?", opt: ["The mass of the molecules", "The intensity of the thermal motion of the molecules", "The number of molecules", "The volume of the gas"], c: 1, ex: "Temperature is a measure of the random motion of the molecules." },
    { id: "q2", tip: "af", text: "Absolute temperature can also have negative values.", c: false, ex: "False. On the Kelvin scale temperature is measured from absolute zero and is always positive." },
    { id: "q3", tip: "comp", text: "A temperature of 27&nbsp;°C corresponds to ___ K.", num: true, c: [300], ex: "T = 27 + 273 = 300 K." },
    { id: "q4", tip: "unic", text: "What becomes equal when two different gases are in thermal contact?", opt: ["The speeds of the molecules", "The masses of the molecules", "The mean kinetic energies of the molecules", "The concentrations"], c: 2, ex: "In thermal equilibrium the mean kinetic energies of the molecules are equal; the speeds can differ." },
    { id: "q5", tip: "unic", text: "Which temperature is the lowest?", opt: ["0 °C", "0 °F", "0 K", "−100 °C"], c: 2, ex: "0 K = −273 °C; 0 °F ≈ −17.8 °C." },
    { id: "q6", tip: "unic", text: "At what temperature do the Celsius and Fahrenheit scales show the same number?", opt: ["0", "−40", "32", "100"], c: 1, ex: "t = 9t/5 + 32 ⇒ t = −40." },
    { id: "q7", tip: "af", text: "The kelvin is a base unit of the SI.", c: true, ex: "True: the kelvin is one of the seven base units." },
    { id: "q8", tip: "comp", text: "Water boils at ___ °F (at normal atmospheric pressure).", num: true, c: [212], ex: "The boiling point of water on the Fahrenheit scale is 212 °F." },
    { id: "q9", tip: "pot", text: "Match each temperature with its value on the Kelvin scale.", st: ["0 °C", "100 °C", "−273 °C", "−73 °C"], dr: ["0 K", "200 K", "273 K", "373 K"], c: [2, 3, 0, 1], ex: "T = t + 273." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Express the temperature of the human body, 36.6&nbsp;°C, on the Kelvin scale and on the Fahrenheit scale.",
      cer: [{ l: q("Tk"), u: "K", v: 309.6 }, { l: q("TF"), u: "°F", v: 97.88 }], indiciu: "T = t + 273; tF = 9t/5 + 32.",
      rez: { seDa: [`${q("tg")} = 36.6&nbsp;°C`], si: [`${q("Tk")} = 309.6&nbsp;K`], pasi: [`${q("Tk")} = 36.6 + 273 = 309.6&nbsp;K`, `${q("TF")} = ${fr("9", "5")} × 36.6 + 32 = 65.88 + 32 = 97.88&nbsp;°F`], r: `${q("Tk")} = 309.6&nbsp;K; ${q("TF")} ≈ 97.9&nbsp;°F` } },
    { id: "p2", nivel: 1, text: "Liquid nitrogen boils at 77&nbsp;K. What is this temperature in degrees Celsius?",
      cer: [{ l: q("tg"), u: "°C", v: -196 }], indiciu: "t = T − 273.",
      rez: { seDa: [`${q("Tk")} = 77&nbsp;K`], si: ["the temperature is in SI"], pasi: [`${q("tg")} = ${q("Tk")} − 273 = 77 − 273 = −196&nbsp;°C`], r: `${q("tg")} = −196&nbsp;°C` } },
    { id: "p3", nivel: 2, text: "At what temperature do the readings of the Celsius and Fahrenheit thermometers coincide?",
      cer: [{ l: q("tg"), u: "°C", v: -40 }], indiciu: "Put tF = t into the relation tF = 9t/5 + 32.",
      rez: { seDa: [`${q("TF")} = ${q("tg")}`], si: ["—"], pasi: [`${q("tg")} = ${fr("9", "5")}${q("tg")} + 32 ⇒ −${fr("4", "5")}${q("tg")} = 32 ⇒ ${q("tg")} = −40&nbsp;°C`], r: "−40 °C = −40 °F" } },
    { id: "p4", nivel: 2, text: "At what temperature do the readings on the Kelvin scale and on the Fahrenheit scale coincide?",
      cer: [{ l: q("Tk"), u: "K", v: 574.25 }], indiciu: "Express tF through T: tF = 9(T − 273)/5 + 32, then put tF = T.",
      rez: { seDa: [`${q("TF")} = ${q("Tk")}`], si: ["—"], pasi: [`${q("Tk")} = ${fr("9", "5")}(${q("Tk")} − 273) + 32 ⇒ ${q("Tk")} = 1.8${q("Tk")} − 491.4 + 32`, `0.8${q("Tk")} = 459.4 ⇒ ${q("Tk")} ≈ 574.25&nbsp;K`], r: `${q("Tk")} ≈ 574&nbsp;K (that is, 574 °F)` } },
    { id: "p5", nivel: 2, text: "A student built his own scale, °S: water freezes at −10&nbsp;°S and boils at 230&nbsp;°S. Write the link between t(°S) and t(°C) and find what his thermometer shows at 25&nbsp;°C.",
      cer: [{ l: "k", u: "°S/°C", v: 2.4 }, { l: sb("t", "S"), u: "°S", v: 50 }], indiciu: "The interval 0…100 °C corresponds to the interval −10…230 °S: one Celsius degree is worth 240/100 degrees S.",
      rez: { seDa: ["0 °C ↔ −10 °S", "100 °C ↔ 230 °S", `${q("tg")} = 25&nbsp;°C`], si: ["—"], pasi: [`k = ${fr("230 − (−10)", "100 − 0")} = 2.4&nbsp;°S/°C`, `${sb("t", "S")} = −10 + 2.4${q("tg")} = −10 + 2.4 × 25 = 50&nbsp;°S`], r: `${sb("t", "S")} = 2.4${q("tg")} − 10; at 25&nbsp;°C: 50&nbsp;°S` } },
    { id: "p6", nivel: 3, text: "Using the student’s scale from the previous problem (−10&nbsp;°S at freezing, 230&nbsp;°S at boiling), express t(°S) through t(°F) and find what his thermometer shows when an American thermometer shows 95&nbsp;°F.",
      cer: [{ l: sb("t", "S"), u: "°S", v: 74 }], indiciu: "From tF go first to Celsius degrees, then to S degrees: tS = −10 + 2.4·5(tF − 32)/9.",
      rez: { seDa: [`${sb("t", "S")} = 2.4${q("tg")} − 10`, `${q("TF")} = 95&nbsp;°F`], si: ["—"], pasi: [`${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32) ⇒ ${sb("t", "S")} = −10 + ${fr("4", "3")}(${q("TF")} − 32)`, `${sb("t", "S")} = −10 + ${fr("4", "3")} × 63 = −10 + 84 = 74&nbsp;°S`], r: `${sb("t", "S")} = ${fr("4", "3")}(${q("TF")} − 32) − 10; at 95&nbsp;°F: 74&nbsp;°S` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "An oxygen cylinder in a hospital, a helium balloon, the air in the classroom: all of them obey the same simple relation between pressure, volume and temperature. You find out how temperature is linked to the energy of molecules and how the equation of state of an ideal gas is written.",
  invata: [
    { t: "p", h: `Absolute temperature and the mean kinetic energy of the molecules behave in the same way, so they must be proportional. Ludwig Boltzmann showed that the mean kinetic energy of the translational motion of a molecule depends only on the absolute temperature.` },
    { t: "fbox", titlu: "the mean kinetic energy of a molecule", f: `${q("etr")} = ${fr(`${q("m0")}${q("vT")}<sup>2</sup>`, "2")} = ${fr("3", "2")}${q("kB")}${q("Tk")}`, q: ["etr", "m0", "vT", "kB", "Tk"], forme: { Tk: `${q("Tk")} = ${fr(`2${q("etr")}`, `3${q("kB")}`)}` }, nota: `k = ${s("1.38", -23, "J/K")} is Boltzmann’s constant. The relation also holds for real gases, liquids and solids.` },
    { t: "p", h: `Substituting ${q("etr")} into the fundamental equation ${q("pg")} = (2/3)${q("nm")}${q("etr")}, we get the link between pressure and temperature: ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}. It does not depend on the kind of gas: under normal conditions (${s("1.013", 5, "Pa")}, 273&nbsp;K) all gases have the same concentration of molecules, <b>Loschmidt’s number</b>, about ${s("2.69", 25, "m⁻³")}.` },
    { t: "fbox", titlu: "pressure in terms of concentration and temperature", f: `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, q: ["pg", "nm", "kB", "Tk"], forme: { nm: `${q("nm")} = ${fr(q("pg"), `${q("kB")}${q("Tk")}`)}` }, nota: "With n = N/V we get pV = NkT." },
    { t: "p", h: `The number of molecules is ${q("Nm")} = ${q("niu")}${q("NA")}. The product ${q("NA")}${q("kB")} = 6.02·10²³ × 1.38·10⁻²³&nbsp;J/(mol·K) ≈ ${RG} is a constant, called the <b>universal gas constant</b> ${q("Rg")}.` },
    { t: "def", titlu: "The equation of state of an ideal gas", h: `<p>The relation between the macroscopic parameters of a given mass of ideal gas (pressure, volume, temperature) is called the <b>equation of state of an ideal gas</b> (the Clapeyron–Mendeleev equation):</p><p style="text-align:center">${q("pg")}${q("Vg")} = ${q("niu")}${q("Rg")}${q("Tk")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}</p>` },
    { t: "fbox", titlu: "the state of an ideal gas", f: `${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, q: ["pg", "Vg", "m", "Mm", "Rg", "Tk"], forme: { m: `${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}`, Tk: `${q("Tk")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("m")}${q("Rg")}`)}`, rhoG: `${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}` }, nota: `R = ${RG}. The temperature is always taken in kelvins.` },
    { t: "p", h: `<b>The thermal speed.</b> From ${q("m0")}${q("vT")}²/2 = 3${q("kB")}${q("Tk")}/2 and ${q("m0")} = ${q("Mm")}/${q("NA")} it follows that ${q("vT")} = √(3${q("Rg")}${q("Tk")}/${q("Mm")}). At the same temperature heavier molecules are slower: at 300&nbsp;K oxygen molecules have about 483&nbsp;m/s, and helium atoms about 1370&nbsp;m/s.` },
    { t: "fbox", titlu: "the thermal speed", f: `${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}`, q: ["vT", "Rg", "Tk", "Mm"], forme: { Tk: `${q("Tk")} = ${fr(`${q("Mm")}${q("vT")}<sup>2</sup>`, `3${q("Rg")}`)}` }, nota: "The thermal speed is proportional to the square root of the absolute temperature: at a temperature 4 times higher the speed doubles." },
    { t: "sim", nume: "vitezeT" },
    { t: "exemplu", enunt: "A 40&nbsp;L cylinder contains oxygen at a pressure of 15&nbsp;MPa and a temperature of 27&nbsp;°C. What mass of oxygen is there in the cylinder? (M = 0.032&nbsp;kg/mol.)",
      seDa: [`${q("Vg")} = 40&nbsp;L`, `${q("pg")} = 15&nbsp;MPa`, `${q("tg")} = 27&nbsp;°C`, `${q("Mm")} = 0.032&nbsp;kg/mol`], si: [`${q("Vg")} = 0.04&nbsp;m³; ${q("pg")} = ${s("1.5", 7, "Pa")}; ${q("Tk")} = 300&nbsp;K`],
      pasi: [`${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1.5${p10(7)} × 0.04 × 0.032`, "8.31 × 300")}&nbsp;kg = ${fr("19&nbsp;200", "2493")}&nbsp;kg ≈ 7.7&nbsp;kg`], r: `${q("m")} ≈ 7.7&nbsp;kg` },
    { t: "exemplu", enunt: "A vessel contains gas at 27&nbsp;°C. After 40% of the mass of the gas was let out of the vessel, the temperature dropped by 50&nbsp;°C. How many times did the pressure decrease?",
      seDa: [`${sb("t", "1")} = 27&nbsp;°C`, `Δm = 0.4${sb("m", "1")}`, "Δt = 50 °C"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 250&nbsp;K`],
      pasi: [`${sb("p", "1")}V = ${fr(sb("m", "1"), "M")}R${sb("T", "1")}; ${sb("p", "2")}V = ${fr(sb("m", "2"), "M")}R${sb("T", "2")}`, `${fr(sb("p", "1"), sb("p", "2"))} = ${fr(`${sb("m", "1")}${sb("T", "1")}`, `${sb("m", "2")}${sb("T", "2")}`)} = ${fr("300", "0.6 × 250")} = 2`], r: "The pressure decreased 2 times" },
    { t: "stop", q: "Helium and oxygen are in the same vessel at the same temperature. Which molecules have the greater mean kinetic energy?",
      opt: ["Helium", "Oxygen", "They are equal", "It depends on the pressure"], c: 2,
      ex: "ε̄tr = 3kT/2 depends only on temperature. The speeds differ: the lighter helium atoms are faster.",
      indiciu: "Look at which quantities ε̄tr depends on." },
    { t: "ist", img: "img/savant-boltzmann.webp", sursa: "19th-century portrait", titlu: "Ludwig Boltzmann (1844–1906)", h: "Austrian physicist, one of the creators of statistical physics. He showed that the mean kinetic energy of molecules is proportional to the absolute temperature and gave the statistical interpretation of the second law of thermodynamics. The constant k bears his name." },
    { t: "ret", titlu: "Remember", h: `<p>${q("etr")} = 3${q("kB")}${q("Tk")}/2; ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}; ${q("vT")} = √(3${q("Rg")}${q("Tk")}/${q("Mm")}).</p><p>Equation of state: ${q("pg")}${q("Vg")} = ${q("niu")}${q("Rg")}${q("Tk")} = (${q("m")}/${q("Mm")})${q("Rg")}${q("Tk")}, with R ≈ ${RG}; density ${q("rhoG")} = ${q("pg")}${q("Mm")}/(${q("Rg")}${q("Tk")}).</p>` },
    { t: "marimi", lista: ["etr", "kB", "Tk", "nm", "Rg", "niu", "Mm", "vT", "rhoG"] },
    { t: "concepte", lista: ["Loschmidt’s number", "universal gas constant", "equation of state of an ideal gas", "Thermal speed"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The absolute temperature of a gas doubled. How did the mean kinetic energy of the molecules change?", opt: ["It doubled", "It grew 4 times", "It grew √2 times", "It did not change"], c: 0, ex: "ε̄tr = 3kT/2 is directly proportional to T." },
    { id: "q2", tip: "unic", text: "The absolute temperature grew 4 times. How many times did the thermal speed grow?", opt: ["4 times", "2 times", "16 times", "It did not change"], c: 1, ex: "υT ~ √T, and √4 = 2." },
    { id: "q3", tip: "af", text: "At the same temperature the molecules of all gases have the same thermal speed.", c: false, ex: "False. They have the same mean kinetic energy; the speed is smaller for heavier molecules." },
    { id: "q4", tip: "comp", text: "The universal gas constant R ≈ ___ J/(mol·K).", num: true, c: [8.31], ex: "R = kNA ≈ 8.31 J/(mol·K)." },
    { id: "q5", tip: "unic", text: "What is the equation of state of an ideal gas?", opt: ["pV = const", "pV = (m/M)RT", "p = ρgh", "V/T = const"], c: 1, ex: "The Clapeyron–Mendeleev equation links p, V and T for a given mass of gas." },
    { id: "q6", tip: "mult", text: "Which quantities must be known to find the mass of a gas from the equation of state?", opt: ["Pressure", "Volume", "Temperature", "Molar mass", "The speed of one molecule"], c: [0, 1, 2, 3], ex: "m = pVM/(RT)." },
    { id: "q7", tip: "af", text: "Under normal conditions all ideal gases have the same concentration of molecules.", c: true, ex: "True: n = p/(kT) does not depend on the kind of gas (Loschmidt’s number)." },
    { id: "q8", tip: "unic", text: "How does the pressure of a given mass of gas change if the volume and the absolute temperature both double?", opt: ["It doubles", "It halves", "It does not change", "It grows 4 times"], c: 2, ex: "p = νRT/V: doubling T and V does not change the ratio." },
    { id: "q9", tip: "pot", text: "Match each constant with its value.", st: ["Boltzmann’s constant", "Universal gas constant", "Avogadro’s number"], dr: ["8.31 J/(mol·K)", "6.02·10²³ mol⁻¹", "1.38·10⁻²³ J/K"], c: [2, 0, 1], ex: "R = kNA." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determine the temperature of a gas if the mean kinetic energy of the translational motion of its molecules is 4.14·10⁻²⁰&nbsp;J.",
      cer: [{ l: q("Tk"), u: "K", v: 2000 }], indiciu: "T = 2ε̄tr/(3k).",
      rez: { seDa: [`${q("etr")} = ${s("4.14", -20, "J")}`, `${q("kB")} = ${KB}`], si: ["the data are in SI"], pasi: [`${q("Tk")} = ${fr(`2${q("etr")}`, `3${q("kB")}`)} = ${fr(`2 × 4.14${p10(-20)}`, `3 × 1.38${p10(-23)}`)}&nbsp;K = 2000&nbsp;K`], r: `${q("Tk")} = 2000&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Calculate the concentration of the molecules of a gas under normal conditions (1.013·10⁵&nbsp;Pa; 273&nbsp;K), that is, Loschmidt’s number.",
      cer: [{ l: q("nm"), u: U(25, "m⁻³"), v: 2.69 }], indiciu: "n = p/(kT).",
      rez: { seDa: [`${q("pg")} = ${s("1.013", 5, "Pa")}`, `${q("Tk")} = 273&nbsp;K`, `${q("kB")} = ${KB}`], si: ["the data are in SI"], pasi: [`${q("nm")} = ${fr(q("pg"), `${q("kB")}${q("Tk")}`)} = ${fr(`1.013${p10(5)}`, `1.38${p10(-23)} × 273`)}&nbsp;m⁻³ ≈ ${s("2.69", 25, "m⁻³")}`], r: `${q("nm")} ≈ ${s("2.69", 25, "m⁻³")}` } },
    { id: "p3", nivel: 2, text: "The thermal speed of the molecules of a gas at 0&nbsp;°C is 493&nbsp;m/s. What is the molar mass of the gas and which gas could it be?",
      cer: [{ l: q("Mm"), u: U(-3, "kg/mol"), v: 28 }], indiciu: "From υT = √(3RT/M) it follows that M = 3RT/υT².",
      rez: { seDa: [`${q("vT")} = 493&nbsp;m/s`, `${q("tg")} = 0&nbsp;°C`], si: [`${q("Tk")} = 273&nbsp;K`], pasi: [`${q("Mm")} = ${fr(`3${q("Rg")}${q("Tk")}`, `${q("vT")}<sup>2</sup>`)} = ${fr("3 × 8.31 × 273", "493²")}&nbsp;kg/mol = ${fr("6806", "243&nbsp;049")}&nbsp;kg/mol ≈ ${s("28", -3, "kg/mol")}`], r: `${q("Mm")} ≈ 0.028&nbsp;kg/mol: nitrogen N₂` } },
    { id: "p4", nivel: 2, text: "Determine the density of a gas at a pressure of 5·10⁵&nbsp;Pa if the thermal speed of its molecules is 600&nbsp;m/s.",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 4.17 }], indiciu: "p = ρυT²/3.",
      rez: { seDa: [`${q("pg")} = ${s("5", 5, "Pa")}`, `${q("vT")} = 600&nbsp;m/s`], si: ["the data are in SI"], pasi: [`${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`1.5${p10(6)}`, `3.6${p10(5)}`)}&nbsp;kg/m³ ≈ 4.17&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 4.17&nbsp;kg/m³` } },
    { id: "p5", nivel: 2, text: "A 25&nbsp;L cylinder contains 1&nbsp;kg of oxygen at a pressure of 3&nbsp;MPa. Calculate the temperature of the oxygen in kelvins and in degrees Celsius. (M = 0.032&nbsp;kg/mol.)",
      cer: [{ l: q("Tk"), u: "K", v: 288.8 }, { l: q("tg"), u: "°C", v: 15.8 }], indiciu: "T = pVM/(mR).",
      rez: { seDa: [`${q("Vg")} = 25&nbsp;L`, `${q("m")} = 1&nbsp;kg`, `${q("pg")} = 3&nbsp;MPa`, `${q("Mm")} = 0.032&nbsp;kg/mol`], si: [`${q("Vg")} = 0.025&nbsp;m³; ${q("pg")} = ${s("3", 6, "Pa")}`], pasi: [`${q("Tk")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("m")}${q("Rg")}`)} = ${fr(`3${p10(6)} × 0.025 × 0.032`, "1 × 8.31")}&nbsp;K = ${fr("2400", "8.31")}&nbsp;K ≈ 288.8&nbsp;K`, `${q("tg")} = 288.8 − 273 ≈ 15.8&nbsp;°C`], r: `${q("Tk")} ≈ 289&nbsp;K; ${q("tg")} ≈ 16&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "A cylinder contains an ideal gas at 27&nbsp;°C. 40% of the initial amount of gas leaked out of the cylinder and the temperature dropped by 10&nbsp;°C. How many times did the pressure decrease?",
      cer: [{ l: "n", u: "", v: 1.72 }], indiciu: "At constant volume p ~ νT: p₁/p₂ = ν₁T₁/(ν₂T₂).",
      rez: { seDa: [`${sb("t", "1")} = 27&nbsp;°C`, `${sb("ν", "2")} = 0.6${sb("ν", "1")}`, "Δt = 10 °C"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 290&nbsp;K`], pasi: [`${fr(sb("p", "1"), sb("p", "2"))} = ${fr(`${sb("ν", "1")}${sb("T", "1")}`, `${sb("ν", "2")}${sb("T", "2")}`)} = ${fr("300", "0.6 × 290")} = ${fr("300", "174")} ≈ 1.72`], r: "The pressure decreased about 1.72 times" } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "A bicycle pump gets warm, tyres swell in summer, and air bubbles grow as they rise to the surface of the water. You find out the three simple gas laws and how they come together in a single equation.",
  invata: [
    { t: "p", h: `If one of the state parameters of a given mass of gas stays constant, the transformation is called <b>simple</b>: <b>isothermal</b> (T = const), <b>isobaric</b> (p = const) or <b>isochoric</b> (V = const). Their laws were first established experimentally.` },
    {"t": "fig", "id": "foto-seringa17", "foto": "img/t17-seringa.webp", "alt": "A vertical glass syringe with a weight on its plunger, connected by a tube to a pressure gauge", "cap": "A constant amount of air sealed in a syringe (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 49.7, "y": 15.2, "t": "The weight", "d": "It presses the plunger. With different weights we change the pressure of the air.", "k": ["g"]}, {"x": 54.7, "y": 57.4, "t": "The plunger", "d": "It stops where the pressure of the air in the syringe balances the weight, the plunger and the atmospheric pressure.", "k": ["p"]}, {"x": 49.7, "y": 66.1, "t": "The sealed air", "d": "Its mass does not change. If we press slowly, the temperature stays constant (isothermal process) and <i>pV</i> = const. If we heat it with the same weight, the process is isobaric.", "k": ["a"]}, {"x": 73.8, "y": 82.7, "t": "The pressure gauge", "d": "It measures the pressure of the air. If the plunger is locked and the air is heated, the volume is constant and the pressure rises isochorically.", "k": ["m"]}]},
    { t: "p", h: `<b>a. The law of the isothermal process.</b> A gas is enclosed in a corrugated vessel with adjustable volume, connected to a pressure gauge. Slowly compressing the gas at constant temperature, we see that the pressure grows while the product of pressure and volume stays almost the same: ${sb("p", "1")}${sb("V", "1")} ≈ ${sb("p", "2")}${sb("V", "2")} ≈ ${sb("p", "3")}${sb("V", "3")}. The result was obtained by Robert Boyle (1662) and, independently, by Edme Mariotte (1676).` },
    { t: "def", titlu: "The Boyle–Mariotte law", h: `<p>In an isothermal process of a given mass of gas, the product of the pressure and the volume of the gas is constant:</p><p style="text-align:center">${q("pg")}${q("Vg")} = const, for T = const, m = const.</p><p>The graph in p, V coordinates is a hyperbola, called an <b>isotherm</b>. The higher the temperature, the farther the isotherm lies from the axes.</p>` },
    { t: "fig", id: "t1izoterme", cap: "Isotherms of a given mass of gas at three temperatures.",
      pts: [
        { x: 20.8, y: 76.8, t: "The isotherm", d: "The hyperbola p = const/V: when the volume decreases 2 times, the pressure grows 2 times.", k: ["t1"] },
        { x: 83.3, y: 53.6, t: "Higher temperatures", d: "For the same mass of gas and the same volume, the warmer gas has the greater pressure: the isotherm T₃ is the farthest from the axes.", k: ["t3"] }
      ] },
    { t: "p", h: `The Boyle–Mariotte law holds well only at relatively low pressures. At high pressures the gas is compressed less than the law says, because the own volume of the molecules does not decrease. A gas that obeyed the law at any pressure would be an <b>ideal gas</b>; real gases behave like this up to about 10⁷&nbsp;Pa and at temperatures much higher than the liquefaction temperature.` },
    { t: "p", h: `<b>b. The law of the isobaric process.</b> A flask with air is closed with a stopper through which passes a horizontal tube with a drop of coloured liquid. When the water in which the flask stands is heated, the drop moves, but the pressure of the air stays equal to the atmospheric one. Joseph Gay-Lussac established in 1802 that the volume grows linearly with temperature, in the same way for all gases.` },
    { t: "def", titlu: "Gay-Lussac’s law", h: `<p>The relative change in volume of a given mass of gas at constant pressure is directly proportional to the change in temperature and does not depend on the kind of gas:</p><p style="text-align:center">${fr(`${q("Vg")} − ${q("V0g")}`, q("V0g"))} = ${q("alV")}${q("tg")}, so ${q("Vg")} = ${q("V0g")}(1 + ${q("alV")}${q("tg")}).</p><p>The coefficient of isobaric expansion is the same for all gases: ${q("alV")} = 1/273.15&nbsp;deg⁻¹ ≈ 0.00366&nbsp;deg⁻¹. The graph V(t) is a straight line, called an <b>isobar</b>.</p>` },
    { t: "p", h: `<b>c. The law of the isochoric process.</b> We fix the volume of the corrugated vessel and heat it in water. Jacques Charles discovered in 1787 that the pressure of the gas grows linearly with temperature.` },
    { t: "def", titlu: "Charles’s law", h: `<p>When a given mass of gas is heated isochorically, the relative change in pressure is directly proportional to the change in temperature and does not depend on the kind of gas:</p><p style="text-align:center">${fr(`${q("pg")} − ${q("p0g")}`, q("p0g"))} = ${q("betp")}${q("tg")}, so ${q("pg")} = ${q("p0g")}(1 + ${q("betp")}${q("tg")}).</p><p>The thermal coefficient of pressure is equal to the coefficient of expansion: ${q("betp")} = ${q("alV")} = 1/273.15&nbsp;deg⁻¹. The graph p(t) is a straight line, called an <b>isochore</b>.</p>` },
    { t: "fig", id: "t1izobare", cap: "Extended isobars and isochores cut the temperature axis at the same point, −273 °C.",
      pts: [
        { x: 77.8, y: 75.0, t: "The isobars V(t)", d: "For different pressures the lines have different slopes: at a lower pressure the volume is greater.", k: ["dr"] },
        { x: 13.9, y: 76.8, t: "The point −273 °C", d: "The extensions of all the lines pass through t₀ = −1/α = −273.15 °C. Here the volume (or pressure) of the ideal gas would become zero.", k: ["t0"] },
        { x: 21.4, y: 57.1, t: "The dotted part", d: "At low temperatures the substance is no longer a gas, and the laws no longer apply.", k: ["pct"] }
      ] },
    { t: "p", h: `<b>d. The laws in terms of absolute temperature.</b> The point t₀ = −1/${q("alV")} = −273.15&nbsp;°C, where the isobars and isochores cut the temperature axis, is absolute zero. Substituting ${q("tg")} = ${q("Tk")} − 273 into V = V₀(1 + αt), we get V = V₀αT: the volume is proportional to the absolute temperature. The laws take their simplest form.` },
    { t: "fbox", titlu: "Gay-Lussac’s and Charles’s laws in terms of absolute temperature", f: `${fr(q("Vg"), q("Tk"))} = const (p = const); &nbsp; ${fr(q("pg"), q("Tk"))} = const (V = const)`, q: ["Vg", "pg", "Tk"], forme: {}, nota: "In V, T and p, T coordinates the isobars and isochores are straight lines through the origin." },
    { t: "fig", id: "t1VTpT", cap: "Isobars in V, T coordinates and isochores in p, T coordinates.",
      pts: [
        { x: 16.7, y: 21.4, t: "Isobars in V, T", d: "Lines through the origin; the one with the greatest slope corresponds to the lowest pressure: V/T = νR/p.", k: ["vt"] },
        { x: 65.3, y: 21.4, t: "Isochores in p, T", d: "Lines through the origin; the one with the greatest slope corresponds to the smallest volume: p/T = νR/V.", k: ["pt"] }
      ] },
    { t: "sim", nume: "transformari" },
    { t: "p", h: `<b>e. The thermal equation of state.</b> Let us take the gas from state 1 (${sb("p", "1")}, ${sb("V", "1")}, ${sb("T", "1")}) to state 2 (${sb("p", "2")}, ${sb("V", "2")}, ${sb("T", "2")}) through two simple transformations: an isobaric one up to ${sb("T", "2")}, then an isothermal one. From ${sb("V", "1")}/${sb("T", "1")} = V′/${sb("T", "2")} and ${sb("p", "1")}V′ = ${sb("p", "2")}${sb("V", "2")} we eliminate V′. The same result is obtained on another path: the equation does not depend on the intermediate states.` },
    { t: "fig", id: "t1clapeyron", cap: "Two paths from state 1 to state 2: isobaric–isothermal and isothermal–isobaric.",
      pts: [
        { x: 17.4, y: 76.8, t: "State 1", d: "Parameters p₁, V₁, T₁.", k: ["1"] },
        { x: 65.3, y: 57.1, t: "Intermediate state 1′", d: "After isobaric heating up to T₂: p₁, V′, T₂.", k: ["1p"] },
        { x: 13.9, y: 62.5, t: "Intermediate state 2′", d: "After isothermal compression at T₁: p₂, V″, T₁.", k: ["2p"] },
        { x: 31.8, y: 62.5, t: "State 2", d: "Both paths lead to the same relation p₁V₁/T₁ = p₂V₂/T₂.", k: ["2"] }
      ] },
    { t: "fbox", titlu: "Clapeyron’s equation (the thermal equation of state)", f: `${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${sb("p", "2")}${sb("V", "2")}`, sb("T", "2"))}, that is ${fr(`${q("pg")}${q("Vg")}`, q("Tk"))} = const (m = const)`, q: ["pg", "Vg", "Tk"], forme: {}, nota: "Benoît Clapeyron obtained the relation in 1834. For one mole under normal conditions, p₀V_M/T₀ = R ≈ 8.31 J/(mol·K), hence pV = (m/M)RT (Clapeyron–Mendeleev)." },
    { t: "p", h: `All the simple laws follow from the Clapeyron–Mendeleev equation: for T = const, pV = const (Boyle–Mariotte); for p = const, V/T = const (Gay-Lussac); for V = const, p/T = const (Charles). From it too, the density of the gas is ${q("rhoG")} = ${q("pg")}${q("Mm")}/(${q("Rg")}${q("Tk")}).` },
    { t: "def", titlu: "Dalton’s law", h: `<p>The pressure of a mixture of gases is equal to the sum of the partial pressures of its components: p = p₁ + p₂ + … . The <b>partial pressure</b> of a component is the pressure it would have alone, filling the whole volume of the mixture at the same temperature.</p><p>For the mixture: pV = (m₁/M₁ + m₂/M₂ + …)RT.</p>` },
    { t: "exemplu", enunt: "The air pressure in the tyres of a car is 2.5·10⁵&nbsp;Pa at 17&nbsp;°C. While driving, the air in the tyres warmed up to 57&nbsp;°C. What is its pressure now? The volume of the tyres does not change.",
      seDa: [`${sb("p", "1")} = ${s("2.5", 5, "Pa")}`, `${sb("t", "1")} = 17&nbsp;°C`, `${sb("t", "2")} = 57&nbsp;°C`], si: [`${sb("T", "1")} = 290&nbsp;K; ${sb("T", "2")} = 330&nbsp;K`],
      pasi: [`Isochoric transformation: ${fr(sb("p", "1"), sb("T", "1"))} = ${fr(sb("p", "2"), sb("T", "2"))}`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 2.5${p10(5)} × ${fr("330", "290")}&nbsp;Pa ≈ ${s("2.84", 5, "Pa")}`], r: `${sb("p", "2")} ≈ ${s("2.84", 5, "Pa")}` },
    { t: "exemplu", enunt: "A rubber balloon contains air at 27&nbsp;°C and a pressure of 10⁵&nbsp;Pa. The balloon is sunk in water to a depth of 10&nbsp;m, where the temperature is 4&nbsp;°C. How many times does the volume of the air decrease? (g = 10&nbsp;m/s², ρ = 1000&nbsp;kg/m³.)",
      seDa: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`, `${sb("t", "1")} = 27&nbsp;°C; ${sb("t", "2")} = 4&nbsp;°C`, "h = 10 m"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 277&nbsp;K`],
      pasi: [`${sb("p", "2")} = ${sb("p", "1")} + ρgh = 10<sup>5</sup> + 10<sup>3</sup> × 10 × 10 = ${s("2", 5, "Pa")}`, `${fr(sb("V", "1"), sb("V", "2"))} = ${fr(`${sb("p", "2")}${sb("T", "1")}`, `${sb("p", "1")}${sb("T", "2")}`)} = ${fr(`2${p10(5)} × 300`, `10<sup>5</sup> × 277`)} ≈ 2.2`], r: "The volume decreases about 2.2 times" },
    { t: "stop", q: "An air bubble rises from the bottom of a lake, where the pressure is 2·10⁵&nbsp;Pa, to the surface (10⁵&nbsp;Pa). The temperature of the water is the same. What happens to the volume of the bubble?",
      opt: ["It halves", "It stays the same", "It doubles", "It grows 4 times"], c: 2,
      ex: "Isothermal transformation: pV = const. The pressure drops 2 times, so the volume doubles.",
      indiciu: "Which parameter stays constant? Apply the corresponding law." },
    { t: "ist", img: "img/savant-gay-lussac.webp", sursa: "19th-century lithograph", titlu: "Joseph Louis Gay-Lussac (1778–1850)", h: "French physicist and chemist. In balloon flights he studied the temperature and humidity of the air at different heights. He showed that all gases have the same coefficient of thermal expansion and investigated the behaviour of gases and vapours." },
    { t: "ret", titlu: "Remember", h: `<p>Isotherm: ${q("pg")}${q("Vg")} = const. Isobar: ${q("Vg")}/${q("Tk")} = const. Isochore: ${q("pg")}/${q("Tk")} = const (for m = const).</p><p>Clapeyron’s equation: ${q("pg")}${q("Vg")}/${q("Tk")} = const; Clapeyron–Mendeleev: ${q("pg")}${q("Vg")} = (${q("m")}/${q("Mm")})${q("Rg")}${q("Tk")}. Dalton’s law: the pressure of the mixture is the sum of the partial pressures.</p>` },
    { t: "marimi", lista: ["pg", "Vg", "Tk", "tg", "V0g", "p0g", "alV", "betp", "rhoG"] },
    { t: "concepte", lista: ["isothermal", "isobaric", "isochoric", "The Boyle–Mariotte law", "Gay-Lussac’s law", "Charles’s law", "ideal gas", "Dalton’s law", "Partial pressure"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which parameter stays constant in an isobaric transformation?", opt: ["Temperature", "Pressure", "Volume", "Density"], c: 1, ex: "Isobaric means at constant pressure (from Greek baros, “weight”)." },
    { id: "q2", tip: "unic", text: "The volume of a given mass of gas decreased isothermally 3 times. How did the pressure change?", opt: ["It decreased 3 times", "It increased 3 times", "It increased 9 times", "It did not change"], c: 1, ex: "pV = const, so p grows 3 times." },
    { id: "q3", tip: "af", text: "When a mass of gas is heated isochorically, its pressure decreases.", c: false, ex: "False. p/T = const: the pressure grows in proportion to the absolute temperature." },
    { id: "q4", tip: "unic", text: "What does an isotherm look like in p, V coordinates?", opt: ["A line through the origin", "A hyperbola", "A horizontal line", "A parabola"], c: 1, ex: "p = const/V: a rectangular hyperbola." },
    { id: "q5", tip: "comp", text: "A gas occupies 4&nbsp;L at 300&nbsp;K. At the same pressure, at 450&nbsp;K it will occupy ___ L.", num: true, c: [6], ex: "V₂ = V₁T₂/T₁ = 4 × 450/300 = 6 L." },
    { id: "q6", tip: "unic", text: "At which point do the extensions of the isobars V(t) cut the temperature axis?", opt: ["0 °C", "−100 °C", "−273.15 °C", "273 °C"], c: 2, ex: "t₀ = −1/α = −273.15 °C, that is, absolute zero." },
    { id: "q7", tip: "mult", text: "Which relations are correct for a given mass of ideal gas?", opt: ["pV/T = const", "V/T = const at p = const", "p/T = const at V = const", "pT = const at V = const"], c: [0, 1, 2], ex: "At constant volume the pressure is proportional to T, not inversely proportional." },
    { id: "q8", tip: "unic", text: "A mixture contains nitrogen with a partial pressure of 60&nbsp;kPa and oxygen with a partial pressure of 20&nbsp;kPa. What is the pressure of the mixture?", opt: ["40 kPa", "60 kPa", "80 kPa", "1200 kPa"], c: 2, ex: "Dalton’s law: p = 60 + 20 = 80 kPa." },
    { id: "q9", tip: "pot", text: "Match each transformation with its law.", st: ["Isothermal", "Isobaric", "Isochoric"], dr: ["p/T = const", "pV = const", "V/T = const"], c: [1, 2, 0], ex: "Boyle–Mariotte, Gay-Lussac, Charles." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "In an isothermal transformation the pressure of a gas grew by 20&nbsp;kPa and the volume decreased 3 times. What is the final pressure?",
      cer: [{ l: sb("p", "1"), u: "kPa", v: 10 }, { l: sb("p", "2"), u: "kPa", v: 30 }], indiciu: "p₂ = 3p₁, and p₂ − p₁ = 20 kPa.",
      rez: { seDa: [`${sb("V", "1")} = 3${sb("V", "2")}`, "Δp = 20 kPa"], si: ["the pressures can stay in kPa"], pasi: [`${sb("p", "1")}${sb("V", "1")} = ${sb("p", "2")}${sb("V", "2")} ⇒ ${sb("p", "2")} = 3${sb("p", "1")}`, `${sb("p", "2")} − ${sb("p", "1")} = 2${sb("p", "1")} = 20&nbsp;kPa ⇒ ${sb("p", "1")} = 10&nbsp;kPa; ${sb("p", "2")} = 30&nbsp;kPa`], r: `${sb("p", "2")} = 30&nbsp;kPa` } },
    { id: "p2", nivel: 1, text: "A gas occupies a volume of 5&nbsp;m³ at 273&nbsp;K. What volume will it occupy at the same pressure at 273&nbsp;°C?",
      cer: [{ l: sb("V", "2"), u: "m³", v: 10 }], indiciu: "An isobaric transformation; convert the temperature to kelvins.",
      rez: { seDa: [`${sb("V", "1")} = 5&nbsp;m³`, `${sb("T", "1")} = 273&nbsp;K`, `${sb("t", "2")} = 273&nbsp;°C`], si: [`${sb("T", "2")} = 546&nbsp;K`], pasi: [`${sb("V", "2")} = ${sb("V", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 5 × ${fr("546", "273")}&nbsp;m³ = 10&nbsp;m³`], r: `${sb("V", "2")} = 10&nbsp;m³` } },
    { id: "p3", nivel: 2, text: "The gas in a closed cylinder was heated from 0&nbsp;°C to 100&nbsp;°C, and its pressure grew by 0.37&nbsp;MPa. What was the initial pressure?",
      cer: [{ l: sb("p", "1"), u: "MPa", v: 1.01 }], indiciu: "p₂/p₁ = T₂/T₁, so Δp = p₁(T₂ − T₁)/T₁.",
      rez: { seDa: [`${sb("t", "1")} = 0&nbsp;°C; ${sb("t", "2")} = 100&nbsp;°C`, "Δp = 0.37 MPa"], si: [`${sb("T", "1")} = 273&nbsp;K; ${sb("T", "2")} = 373&nbsp;K`], pasi: [`Δp = ${sb("p", "2")} − ${sb("p", "1")} = ${sb("p", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}`, `${sb("p", "1")} = Δp${fr(sb("T", "1"), "ΔT")} = 0.37 × ${fr("273", "100")}&nbsp;MPa ≈ 1.01&nbsp;MPa`], r: `${sb("p", "1")} ≈ 1.01&nbsp;MPa` } },
    { id: "p4", nivel: 2, text: "An ideal gas occupies 20&nbsp;L at a pressure of 10⁵&nbsp;Pa and 17&nbsp;°C. What pressure will the same mass of gas have at 100&nbsp;°C in a volume of 10&nbsp;L?",
      cer: [{ l: sb("p", "2"), u: U(5, "Pa"), v: 2.57 }], indiciu: "Use Clapeyron’s equation p₁V₁/T₁ = p₂V₂/T₂.",
      rez: { seDa: [`${sb("V", "1")} = 20&nbsp;L; ${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("t", "1")} = 17&nbsp;°C`, `${sb("t", "2")} = 100&nbsp;°C; ${sb("V", "2")} = 10&nbsp;L`], si: [`${sb("T", "1")} = 290&nbsp;K; ${sb("T", "2")} = 373&nbsp;K (the volumes can stay in litres, only their ratio matters)`], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(`${sb("V", "1")}${sb("T", "2")}`, `${sb("V", "2")}${sb("T", "1")}`)} = 10<sup>5</sup> × ${fr("20 × 373", "10 × 290")}&nbsp;Pa ≈ ${s("2.57", 5, "Pa")}`], r: `${sb("p", "2")} ≈ ${s("2.57", 5, "Pa")}` } },
    { id: "p5", nivel: 2, text: "In the cylinder of an internal combustion engine, at the start of the compression, the pressure of the mixture is 10⁵&nbsp;Pa and the temperature is 330&nbsp;K. At the end of the compression the volume has decreased 4 times and the pressure has grown to 8·10⁵&nbsp;Pa. Determine the final temperature.",
      cer: [{ l: sb("T", "2"), u: "K", v: 660 }], indiciu: "T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: [`${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("T", "1")} = 330&nbsp;K`, `${sb("V", "1")} = 4${sb("V", "2")}; ${sb("p", "2")} = ${s("8", 5, "Pa")}`], si: ["the data are in SI"], pasi: [`${sb("T", "2")} = ${sb("T", "1")}${fr(`${sb("p", "2")}${sb("V", "2")}`, `${sb("p", "1")}${sb("V", "1")}`)} = 330 × ${fr("8", "4")}&nbsp;K = 660&nbsp;K`], r: `${sb("T", "2")} = 660&nbsp;K` } },
    { id: "p6", nivel: 3, text: "Determine the density of a mixture of 4&nbsp;g of helium and 28&nbsp;g of nitrogen at 300&nbsp;K and 100&nbsp;kPa. (M(He) = 0.004&nbsp;kg/mol; M(N₂) = 0.028&nbsp;kg/mol.)",
      cer: [{ l: q("niu"), u: "mol", v: 2 }, { l: q("Vg"), u: U(-2, "m³"), v: 4.99 }, { l: q("rhoG"), u: "kg/m³", v: 0.642 }], indiciu: "Apply the equation of state to the mixture: pV = (ν₁ + ν₂)RT; ρ = (m₁ + m₂)/V.",
      rez: { seDa: [`${sb("m", "1")} = 4&nbsp;g; ${sb("m", "2")} = 28&nbsp;g`, `${q("Tk")} = 300&nbsp;K; ${q("pg")} = 100&nbsp;kPa`], si: [`${sb("m", "1")} = 0.004&nbsp;kg; ${sb("m", "2")} = 0.028&nbsp;kg; ${q("pg")} = ${s("1", 5, "Pa")}`], pasi: [`${q("niu")} = ${fr("0.004", "0.004")} + ${fr("0.028", "0.028")} = 2&nbsp;mol`, `${q("Vg")} = ${fr(`${q("niu")}${q("Rg")}${q("Tk")}`, q("pg"))} = ${fr("2 × 8.31 × 300", `10<sup>5</sup>`)}&nbsp;m³ ≈ 0.0499&nbsp;m³`, `${q("rhoG")} = ${fr("0.032", "0.0499")}&nbsp;kg/m³ ≈ 0.642&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 0.64&nbsp;kg/m³` } }
  ]
};

/* ===================== 1.8 (e) ===================== */
T["1-8"] = {
  intro: "A cycle drawn in p, T coordinates can look completely different in p, V coordinates. You find out how to recognise a simple transformation on any graph and how to draw a sequence of transformations in other coordinates.",
  invata: [
    { t: "p", h: `Simple transformations can be represented in three pairs of coordinates: p, V; V, T; p, T. In each pair one of the transformations appears as a horizontal or vertical line, and the others as lines through the origin or hyperbolas.` },
    { t: "fig", id: "t1trei", cap: "The isotherm, the isobar and the isochore in p, V; V, T and p, T coordinates.",
      pts: [
        { x: 24.3, y: 12.0, t: "p, V coordinates", d: "The isotherm is a hyperbola, the isobar a horizontal line, the isochore a vertical line.", k: ["pv"] },
        { x: 57.6, y: 12.0, t: "V, T coordinates", d: "The isotherm is a vertical line (T = const), the isobar a line through the origin, the isochore a horizontal line.", k: ["vt"] },
        { x: 91.0, y: 12.0, t: "p, T coordinates", d: "The isotherm is a vertical line, the isobar a horizontal line, the isochore a line through the origin.", k: ["pt"] }
      ] },
    { t: "def", titlu: "How to recognise a transformation", h: `<p>If the graph is a line parallel to an axis, the parameter on the other axis is constant.</p><p>If the graph in V, T or p, T coordinates is a line through the origin, the transformation is isobaric or isochoric, respectively.</p><p>In p, V coordinates a hyperbola pV = const is an isotherm. Isotherms farther from the axes correspond to higher temperatures.</p>` },
    { t: "p", h: `To draw a <b>sequence of transformations</b> in other coordinates: 1) recognise each transformation and its direction (heating or cooling, expansion or compression); 2) use the equation of state to find the position of the initial state in the new coordinates; 3) draw each transformation in turn, with its arrow.` },
    { t: "fig", id: "t1ciclu", cap: "A cycle given in p, T coordinates and the same cycle in p, V coordinates.",
      pts: [
        { x: 37.5, y: 71.4, t: "1→2: isochoric heating", d: "A line through the origin in p, T, with rising temperature; in p, V it becomes a vertical line upwards.", k: ["12"] },
        { x: 39.6, y: 33.9, t: "2→3: isothermal compression", d: "The pressure grows at constant temperature, so the volume decreases.", k: ["23"] },
        { x: 34.7, y: 7.1, t: "3→4: isobaric compression", d: "The temperature drops at constant pressure: the volume decreases.", k: ["34"] },
        { x: 77.8, y: 71.4, t: "The cycle in p, V", d: "State 1 has the lowest pressure at its temperature, so the greatest volume: Vmax = νRT₁/pmin.", k: ["pv"] }
      ] },
    { t: "sim", nume: "reprezentari" },
    { t: "exemplu", enunt: "A mass of ideal gas goes through a cycle made of two isochores and two isobars (1→2 isochore, 2→3 isobar, 3→4 isochore, 4→1 isobar). States 2 and 4 lie on the same isotherm. The temperature in state 1 is 300&nbsp;K and in state 3 it is 600&nbsp;K. Determine the temperature in state 2.",
      seDa: [`${sb("T", "1")} = 300&nbsp;K`, `${sb("T", "3")} = 600&nbsp;K`, `${sb("T", "2")} = ${sb("T", "4")}`], si: ["the data are in SI"],
      pasi: [`The isochores: ${fr(sb("p", "1"), sb("T", "1"))} = ${fr(sb("p", "2"), sb("T", "2"))}; ${fr(sb("p", "3"), sb("T", "3"))} = ${fr(sb("p", "4"), sb("T", "4"))}`, `The isobars: ${sb("p", "2")} = ${sb("p", "3")}; ${sb("p", "4")} = ${sb("p", "1")}. Multiplying the relations: ${fr("1", `${sb("T", "1")}${sb("T", "3")}`)} = ${fr("1", `${sb("T", "2")}<sup>2</sup>`)}`, `${sb("T", "2")} = √(${sb("T", "1")}${sb("T", "3")}) = √(300 × 600)&nbsp;K ≈ 424.3&nbsp;K`], r: `${sb("T", "2")} ≈ 424&nbsp;K` },
    { t: "stop", q: "In V, T coordinates the graph of a transformation is a horizontal line. Which transformation is it?",
      opt: ["Isothermal", "Isobaric", "Isochoric", "It is not a simple transformation"], c: 2,
      ex: "On a horizontal line in V, T the volume is constant: the transformation is isochoric.",
      indiciu: "Which quantity does not change along a horizontal line?" },
    { t: "ret", titlu: "Remember", h: `<p>A line parallel to an axis: the parameter of the other axis is constant. A line through the origin is an isobar in V, T and an isochore in p, T. A hyperbola in p, V is an isotherm.</p><p>For a sequence of transformations first find the direction of each transformation and the position of the initial state in the new coordinates.</p>` },
    { t: "concepte", lista: ["sequence of transformations", "How to recognise a transformation"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does an isotherm look like in p, T coordinates?", opt: ["A vertical line", "A horizontal line", "A hyperbola", "A line through the origin"], c: 0, ex: "The temperature is constant: the points have the same abscissa T." },
    { id: "q2", tip: "unic", text: "What does an isobar look like in p, V coordinates?", opt: ["A vertical line", "A horizontal line", "A hyperbola", "A line through the origin"], c: 1, ex: "The pressure is constant." },
    { id: "q3", tip: "af", text: "In p, T coordinates an isochore is a line through the origin.", c: true, ex: "True: p/T = const." },
    { id: "q4", tip: "unic", text: "Two isobars in V, T coordinates have different slopes. Which corresponds to the higher pressure?", opt: ["The one with the greater slope", "The one with the smaller slope", "They have the same pressure", "It cannot be said"], c: 1, ex: "V/T = νR/p: the slope is inversely proportional to the pressure." },
    { id: "q5", tip: "unic", text: "In p, V coordinates two isotherms of the same mass of gas do not intersect. Which corresponds to the higher temperature?", opt: ["The one closest to the axes", "The one farthest from the axes", "They have the same temperature", "It depends on the gas"], c: 1, ex: "pV = νRT: at the same pressure the volume is greater at the higher temperature." },
    { id: "q6", tip: "mult", text: "A gas expands isobarically. What happens?", opt: ["The volume increases", "The temperature increases", "The pressure increases", "The temperature decreases"], c: [0, 1], ex: "V/T = const: if the volume grows, the absolute temperature grows too." },
    { id: "q7", tip: "af", text: "On an isotherm in V, T coordinates the volume stays constant.", c: false, ex: "False. On an isotherm the temperature is constant; the volume changes (a vertical line)." },
    { id: "q8", tip: "unic", text: "A gas expands according to the law p/V = const. What happens to its temperature?", opt: ["It increases", "It decreases", "It stays constant", "It becomes zero"], c: 0, ex: "p = aV ⇒ pV = aV² grows, so T grows." },
    { id: "q9", tip: "pot", text: "Match each graph with its transformation.", st: ["Line through the origin in V, T", "Line through the origin in p, T", "Hyperbola in p, V"], dr: ["Isochoric", "Isothermal", "Isobaric"], c: [2, 0, 1], ex: "V/T = const (isobar), p/T = const (isochore), pV = const (isotherm)." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A gas passes isothermally from state 1 (100&nbsp;kPa; 3&nbsp;L) to state 2 with a volume of 1&nbsp;L. What is the pressure in state 2 and what does the transformation look like in V, T coordinates?",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 300 }], indiciu: "pV = const; in V, T the temperature is constant.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 3&nbsp;L; ${sb("V", "2")} = 1&nbsp;L`], si: ["the pressure can stay in kPa"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("V", "1"), sb("V", "2"))} = 100 × 3&nbsp;kPa = 300&nbsp;kPa`], r: `${sb("p", "2")} = 300&nbsp;kPa; in V, T: a vertical segment from top to bottom (V decreases at constant T)` } },
    { id: "p2", nivel: 1, text: "On an isochore in p, T coordinates the gas has 150&nbsp;kPa at 300&nbsp;K. What is its pressure at 400&nbsp;K?",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 200 }], indiciu: "p/T = const.",
      rez: { seDa: [`${sb("p", "1")} = 150&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], si: ["the data are in SI or in kPa"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 150 × ${fr("400", "300")}&nbsp;kPa = 200&nbsp;kPa`], r: `${sb("p", "2")} = 200&nbsp;kPa` } },
    { id: "p3", nivel: 2, text: "A gas expands according to the law p/V = const from 2&nbsp;L to 4&nbsp;L. The initial temperature is 300&nbsp;K. Determine how many times the pressure grows and the final temperature.",
      cer: [{ l: "n", u: "", v: 2 }, { l: sb("T", "2"), u: "K", v: 1200 }], indiciu: "p₂/p₁ = V₂/V₁; then T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: ["p/V = const", `${sb("V", "1")} = 2&nbsp;L; ${sb("V", "2")} = 4&nbsp;L`, `${sb("T", "1")} = 300&nbsp;K`], si: ["only the ratios matter"], pasi: [`${fr(sb("p", "2"), sb("p", "1"))} = ${fr(sb("V", "2"), sb("V", "1"))} = 2`, `${sb("T", "2")} = ${sb("T", "1")}${fr(`${sb("p", "2")}${sb("V", "2")}`, `${sb("p", "1")}${sb("V", "1")}`)} = 300 × 2 × 2&nbsp;K = 1200&nbsp;K`], r: `The pressure doubles; ${sb("T", "2")} = 1200&nbsp;K (the gas heats up)` } },
    { id: "p4", nivel: 2, text: "A gas expands according to the law pV² = const, and its volume doubles. The initial temperature is 400&nbsp;K. Does the gas heat up or cool down? Determine the final temperature.",
      cer: [{ l: sb("T", "2"), u: "K", v: 200 }], indiciu: "p₂ = p₁/4; T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: ["pV² = const", `${sb("V", "2")} = 2${sb("V", "1")}`, `${sb("T", "1")} = 400&nbsp;K`], si: ["only the ratios matter"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(`${sb("V", "1")}<sup>2</sup>`, `${sb("V", "2")}<sup>2</sup>`)} = ${fr(sb("p", "1"), "4")}`, `${sb("T", "2")} = ${sb("T", "1")} × ${fr("1", "4")} × 2 = ${fr("400", "2")}&nbsp;K = 200&nbsp;K`], r: `The gas cools down: ${sb("T", "2")} = 200&nbsp;K` } },
    { id: "p5", nivel: 2, text: "One mole of ideal gas is at a constant pressure of 10⁵&nbsp;Pa. What is the slope of its isobar in V, T coordinates and what volume does the gas occupy at 300&nbsp;K and at 600&nbsp;K?",
      cer: [{ l: "V/T", u: U(-5, "m³/K"), v: 8.31 }, { l: sb("V", "1"), u: "L", v: 24.9 }, { l: sb("V", "2"), u: "L", v: 49.9 }], indiciu: "V/T = νR/p.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 600&nbsp;K`], si: ["the data are in SI"], pasi: [`${fr("V", "T")} = ${fr(`${q("niu")}${q("Rg")}`, q("pg"))} = ${fr("8.31", `10<sup>5</sup>`)}&nbsp;m³/K = ${s("8.31", -5, "m³/K")}`, `${sb("V", "1")} = 8.31${p10(-5)} × 300&nbsp;m³ ≈ 0.0249&nbsp;m³ = 24.9&nbsp;L; ${sb("V", "2")} ≈ 49.9&nbsp;L`], r: `Slope ${s("8.31", -5, "m³/K")}; 24.9&nbsp;L and 49.9&nbsp;L` } },
    { id: "p6", nivel: 3, text: "In a cycle the gas passes isochorically from state 1 (100&nbsp;kPa; 300&nbsp;K) to state 2 with 200&nbsp;kPa, then isobarically to state 3 with twice the volume, then returns to state 1 through a transformation in which the pressure is proportional to the volume. Determine the temperatures in states 2 and 3.",
      cer: [{ l: sb("T", "2"), u: "K", v: 600 }, { l: sb("T", "3"), u: "K", v: 1200 }], indiciu: "Isochore: p/T = const; isobar: V/T = const.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("p", "2")} = 200&nbsp;kPa`, `${sb("V", "3")} = 2${sb("V", "2")}`], si: ["only the ratios matter"], pasi: [`${sb("T", "2")} = ${sb("T", "1")}${fr(sb("p", "2"), sb("p", "1"))} = 300 × 2&nbsp;K = 600&nbsp;K`, `${sb("T", "3")} = ${sb("T", "2")}${fr(sb("V", "3"), sb("V", "2"))} = 600 × 2&nbsp;K = 1200&nbsp;K`, `Check: in state 3 p/V = 200/(2V₁) = 100/V₁, as in state 1, so 3→1 is the line p ~ V`], r: `${sb("T", "2")} = 600&nbsp;K; ${sb("T", "3")} = 1200&nbsp;K` } }
  ]
};

/* ===================== Lucrarea de laborator 1 ===================== */
P["c1-lab1"] = {
  tip: "lab", cap: "c1", lab: "labIzoterm", titlu: "Laboratory work 1. Studying the isothermal transformation",
  scop: "Experimental determination of the pressure of a given mass of air and verification of the Boyle–Mariotte law.",
  teorie: `<p>A glass tube of length <i>l</i>, closed at one end, contains air at atmospheric pressure ${q("p0g")}. We lower the tube with the open end down into a tall vessel with water: a column of water of height <i>h</i> enters the tube, and the air column shortens to <i>l</i> − <i>h</i>. The temperature does not change, so ${q("p0g")}<i>lS</i> = <i>p</i>(<i>l</i> − <i>h</i>)<i>S</i>, that is ${q("p0g")}<i>l</i> = <i>p</i>(<i>l</i> − <i>h</i>).</p> <p>The pressure of the air in the tube is found from the difference of levels <i>H</i> − <i>h</i> between the water in the vessel and the water in the tube, where <i>H</i> is the depth of the open end of the tube:</p> <p style="text-align:center"><i>p</i> = ${q("p0g")} + ρ<i>g</i>(<i>H</i> − <i>h</i>)</p> <p><b>Equipment and materials:</b> a glass tube closed at one end (60–70&nbsp;cm, diameter 8–10&nbsp;mm), a transparent cylindrical vessel with water (50–60&nbsp;cm), a barometer, a ruler with millimetre divisions.</p> <p><b>Questions:</b> 1. A student did the experiment with hot water. Will the result confirm the Boyle–Mariotte law? Why? 2. How is the pressure of the air trapped in the tube determined?</p>`
};

/* ===================== Lucrarea de laborator 2 (profilul real) ===================== */
P["c1-lab2"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "labIzobar", titlu: "Laboratory work 2. Studying the isobaric transformation",
  scop: "Experimental verification of Gay-Lussac’s law.",
  teorie: `<p>We measure the volume and the temperature of the same mass of air in two states with the same (atmospheric) pressure. From Gay-Lussac’s law ${sb("V", "1")}/${sb("T", "1")} = ${sb("V", "2")}/${sb("T", "2")}. The cross-section of the tube is the same, so <i>V</i> = <i>Sl</i> and we must check that</p> <p style="text-align:center">${fr(sb("l", "1"), sb("l", "2"))} = ${fr(sb("T", "1"), sb("T", "2"))}</p> <p>State 1: the open tube stays a few minutes in hot water, then it is stoppered. State 2: the tube is cooled in water at room temperature, the stopper is removed under water, and the tube is lowered until the water levels in the tube and in the glass are equal (the air again has atmospheric pressure).</p> <p><b>Equipment and materials:</b> a glass tube closed at one end, a cylindrical vessel with hot water, a glass of water at room temperature, a rubber stopper, a thermometer, a ruler (or graph paper stuck on the tube).</p> <p><b>Questions:</b> 1. Why does water rise in the tube when it is cooled? 2. Why, when the water levels in the glass and in the tube are equal, is the pressure of the air in the tube equal to the atmospheric one?</p>`
};

/* ===================== Lucrarea de laborator 3 (profilul real) ===================== */
P["c1-lab3"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "labIzocor", titlu: "Laboratory work 3. Studying the isochoric transformation",
  scop: "Experimental verification of Charles’s law.",
  teorie: `<p>The air in the tube initially has the room temperature ${sb("T", "1")} and atmospheric pressure ${sb("p", "1")} = ${q("p0g")}. The tube is put with the open end down into a vessel with warm water (temperature ${sb("T", "2")}). After 3–5 minutes the air has the temperature of the water. To keep the volume the same as at the start, the tube is raised until only air is left in it: then the open end is at depth <i>h</i> and the pressure of the air is ${sb("p", "2")} = ${q("p0g")} + ρ<i>gh</i>.</p> <p>From Charles’s law ${sb("p", "1")}/${sb("T", "1")} = ${sb("p", "2")}/${sb("T", "2")} we must check that</p> <p style="text-align:center">${fr(q("p0g"), `${q("p0g")} + ρ<i>gh</i>`)} = ${fr(sb("T", "1"), sb("T", "2"))}</p> <p>The water must not be too hot: the air would expand so much that it would leave the tube as bubbles, and its mass would no longer be constant.</p> <p><b>Equipment and materials:</b> a glass tube closed at one end, with graph paper stuck on it, a cylindrical vessel with warm water, a thermometer, a barometer, a ruler.</p> <p><b>Questions:</b> 1. Why, after the tube is put into the warm water, does the water column in the tube go down in time? 2. How are the conditions m = const and V = const ensured in the work?</p>`
};

/* ===================== Rezumat ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Summary of chapter I",
  cartonase: [
    ["The thermodynamic system", "Open (exchanges matter and energy), closed (only energy), isolated (nothing). The state is described by state parameters: p, V, T."],
    ["Equilibrium", "An equilibrium state is a point on the graph, an equilibrium (slow) process is a curve. An isolated system reaches thermal equilibrium (the zeroth law)."],
    ["The principles of the kinetic-molecular theory", "Matter is made of particles that move chaotically and interact. Evidence: diffusion, Brownian motion."],
    ["Mole", `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}; ${q("NA")} = ${NA}; ${q("Mm")} = ${q("Mr")}·10⁻³&nbsp;kg/mol; one mole of gas under normal conditions occupies 22.4&nbsp;L.`],
    ["Science profile: intermolecular forces", "At the equilibrium distance r₀ attraction and repulsion balance and the potential energy is minimal. The state of matter depends on the ratio between kinetic energy and energy of interaction."],
    ["The ideal gas", `The molecules are point masses, with no interaction at a distance and elastic collisions. ${q("pg")} = ${fr("1", "3")}${q("nm")}${q("m0")}${q("vT")}<sup>2</sup> = ${fr("2", "3")}${q("nm")}${q("etr")}.`],
    ["Temperature", `The measure of thermal motion. ${q("Tk")} = ${q("tg")} + 273; ΔT = Δt; ${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}; absolute zero: 0&nbsp;K = −273&nbsp;°C.`],
    ["The equation of state", `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}; ${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}; R ≈ ${RG}; ${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}.`],
    ["Simple transformations", `Isotherm: ${q("pg")}${q("Vg")} = const. Isobar: ${fr(q("Vg"), q("Tk"))} = const. Isochore: ${fr(q("pg"), q("Tk"))} = const. Clapeyron: ${fr(`${q("pg")}${q("Vg")}`, q("Tk"))} = const. Dalton: p = p₁ + p₂ + …`],
    ["Extension: graphs", "A line parallel to an axis: the other parameter is constant. A line through the origin: isobar in V, T, isochore in p, T. A hyperbola in p, V: isotherm."]
  ],
  formule: [
    ["Amount of substance", `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}`, "mol"],
    ["The fundamental equation", `${q("pg")} = ${fr("2", "3")}${q("nm")}${q("etr")}`, "Pa"],
    ["The mean kinetic energy", `${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}`, "J"],
    ["Pressure and temperature", `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, "Pa"],
    ["The equation of state", `${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, "J"],
    ["Thermal speed", `${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}`, "m/s"],
    ["Clapeyron’s equation", `${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${sb("p", "2")}${sb("V", "2")}`, sb("T", "2"))}`, "—"],
    ["The density of a gas", `${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}`, "kg/m³"]
  ],
  obiective: [
    "I can tell apart open, closed and isolated systems and explain what a state and an equilibrium process are.",
    "I can state the principles of the kinetic-molecular theory and support them with diffusion and Brownian motion.",
    "I can calculate the amount of substance, the number of molecules and the mass of one molecule.",
    "I can explain the pressure of an ideal gas and apply the fundamental equation of the kinetic-molecular theory.",
    "I can convert temperature from one scale to another and link temperature with the mean kinetic energy of the molecules.",
    "I can apply the equation of state and the laws of the simple transformations of an ideal gas.",
    "Science profile: I can explain the intermolecular forces and the models of the states of matter.",
    "Extension: I can draw a sequence of transformations in p, V; V, T and p, T coordinates."
  ],
  exemple: [
    { niv: "usor", text: "How many molecules are there in 1&nbsp;g of hydrogen H₂ (M = 0.002&nbsp;kg/mol)?",
      rez: { seDa: [`${q("m")} = 1&nbsp;g`, `${q("Mm")} = 0.002&nbsp;kg/mol`], si: [`${q("m")} = 0.001&nbsp;kg`], pasi: [`${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr("0.001", "0.002")} × 6.02${p10(23)} = ${s("3.01", 23)}`], r: `${q("Nm")} = ${s("3.01", 23)}` } },
    { niv: "usor", text: "A gas occupies 6&nbsp;L at a pressure of 100&nbsp;kPa. At the same temperature it is compressed to 2&nbsp;L. What is its pressure?",
      rez: { seDa: [`${sb("V", "1")} = 6&nbsp;L; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "2")} = 2&nbsp;L`], si: ["the ratio of the volumes matters"], pasi: [`${sb("p", "1")}${sb("V", "1")} = ${sb("p", "2")}${sb("V", "2")} ⇒ ${sb("p", "2")} = 100 × ${fr("6", "2")}&nbsp;kPa = 300&nbsp;kPa`], r: `${sb("p", "2")} = 300&nbsp;kPa` } },
    { niv: "mediu", text: "What is the thermal speed of nitrogen molecules (M = 0.028&nbsp;kg/mol) at 27&nbsp;°C?",
      rez: { seDa: [`${q("Mm")} = 0.028&nbsp;kg/mol`, `${q("tg")} = 27&nbsp;°C`], si: [`${q("Tk")} = 300&nbsp;K`], pasi: [`${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))} = ${rad(fr("3 × 8.31 × 300", "0.028"))}&nbsp;m/s ≈ 517&nbsp;m/s`], r: `${q("vT")} ≈ 517&nbsp;m/s` } },
    { niv: "mediu", text: "What is the mass of the air in a classroom measuring 8&nbsp;m × 6&nbsp;m × 3&nbsp;m at 20&nbsp;°C and 10⁵&nbsp;Pa? (M = 0.029&nbsp;kg/mol.)",
      rez: { seDa: ["8 m × 6 m × 3 m", `${q("tg")} = 20&nbsp;°C`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Mm")} = 0.029&nbsp;kg/mol`], si: [`${q("Vg")} = 144&nbsp;m³; ${q("Tk")} = 293&nbsp;K`], pasi: [`${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`10<sup>5</sup> × 144 × 0.029`, "8.31 × 293")}&nbsp;kg ≈ 171.5&nbsp;kg`], r: `${q("m")} ≈ 172&nbsp;kg` } },
    { niv: "avansat", text: "The air pressure in a bicycle tyre is 2·10⁵&nbsp;Pa at 7&nbsp;°C. The bicycle stands in the sun and the air in the tyre warms up to 42&nbsp;°C. What is the pressure of the air if the volume of the tyre does not change?",
      rez: { seDa: [`${sb("p", "1")} = ${s("2", 5, "Pa")}`, `${sb("t", "1")} = 7&nbsp;°C; ${sb("t", "2")} = 42&nbsp;°C`], si: [`${sb("T", "1")} = 280&nbsp;K; ${sb("T", "2")} = 315&nbsp;K`], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 2${p10(5)} × ${fr("315", "280")}&nbsp;Pa = ${s("2.25", 5, "Pa")}`], r: `${sb("p", "2")} = ${s("2.25", 5, "Pa")}` } },
    { niv: "avansat", text: "An air bubble rises from the bottom of a lake to the surface and its volume doubles. At the bottom the water has 7&nbsp;°C, at the surface 17&nbsp;°C. Atmospheric pressure is 10⁵&nbsp;Pa. How deep is the lake? (g = 10&nbsp;m/s², ρ = 1000&nbsp;kg/m³.)",
      rez: { seDa: [`${sb("V", "2")} = 2${sb("V", "1")}`, `${sb("t", "1")} = 7&nbsp;°C; ${sb("t", "2")} = 17&nbsp;°C`, `${q("p0g")} = ${s("1", 5, "Pa")}`], si: [`${sb("T", "1")} = 280&nbsp;K; ${sb("T", "2")} = 290&nbsp;K`], pasi: [`${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${q("p0g")} · 2${sb("V", "1")}`, sb("T", "2"))} ⇒ ${sb("p", "1")} = 2${q("p0g")}${fr(sb("T", "1"), sb("T", "2"))} = 2${p10(5)} × ${fr("280", "290")}&nbsp;Pa ≈ ${s("1.931", 5, "Pa")}`, `h = ${fr(`${sb("p", "1")} − ${q("p0g")}`, "ρg")} = ${fr("93&nbsp;100", "10<sup>4</sup>")}&nbsp;m ≈ 9.3&nbsp;m`], r: "h ≈ 9.3 m" } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c1-evaluare-r"] = {
  tip: "evaluare", cap: "c1", profil: "real", titlu: "Summative assessment · Chapter I · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "In an isothermal transformation of a given mass of gas the product of the pressure and the ___ stays constant.", c: ["volume", "the volume"] },
        { text: "The relative change in volume of a given mass of gas at constant pressure is directly ___ to the change in temperature.", c: ["proportional"] },
        { text: "For one mole of ideal gas the product of the pressure and the volume is equal to ___ .", c: ["RT"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The number of molecules in one mole depends on the kind of substance.", c: false },
        { text: "Forces of attraction and forces of repulsion act between the molecules of a substance at the same time.", c: true },
        { text: "When an ideal gas expands isobarically, its temperature decreases.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The isothermal process`, `The isobaric process`, `The isochoric process`], dr: [`The pressure rises in a closed cylinder left in the sun`, `The gas is compressed very slowly at the same temperature`, `The heated gas lifts a piston that moves freely`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `The air in a closed vessel has a pressure of 150&nbsp;kPa at 27&nbsp;°C. The vessel is heated to 127&nbsp;°C. Find the final pressure and by how much the pressure has increased.`, cer: [{ l: "<i>p</i><sub>2</sub>", u: `kPa`, v: 200, p: 1.5 }, { l: "Δ<i>p</i>", u: `kPa`, v: 50, p: 1.5 }],
      rez: { seDa: [`<i>p</i><sub>1</sub> = 150&nbsp;kPa`, `<i>t</i><sub>1</sub> = 27&nbsp;°C`, `<i>t</i><sub>2</sub> = 127&nbsp;°C`], si: [`<i>T</i><sub>1</sub> = 300&nbsp;K`, `<i>T</i><sub>2</sub> = 400&nbsp;K`], pasi: [`<i>p</i><sub>2</sub> = <i>p</i><sub>1</sub>${fr(`<i>T</i><sub>2</sub>`, `<i>T</i><sub>1</sub>`)} = 150 × ${fr(`400`, `300`)} = 200&nbsp;kPa`, `Δ<i>p</i> = 200 − 150 = 50&nbsp;kPa`], r: `200&nbsp;kPa; 50&nbsp;kPa` } },
    { id: "e5", pct: 3, tip: "prob", text: "An ideal gas is at a pressure of 10⁵&nbsp;Pa. The thermal speed of its molecules is 600&nbsp;m/s. What is the density of the gas?",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 0.833, p: 3 }],
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `${q("vT")} = 600&nbsp;m/s`], si: ["the data are in SI"], pasi: [`${q("pg")} = ${fr("1", "3")}${q("rhoG")}${q("vT")}<sup>2</sup> ⇒ ${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`3${p10(5)}`, `3.6${p10(5)}`)}&nbsp;kg/m³ ≈ 0.833&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 0.83&nbsp;kg/m³` } },
    { id: "e6", pct: 3, tip: "prob", text: "In the isothermal compression of an ideal gas from 30&nbsp;L to 10&nbsp;L its pressure grew by 50&nbsp;kPa. What was the initial pressure?",
      cer: [{ l: sb("p", "1"), u: "kPa", v: 25, p: 3 }],
      rez: { seDa: [`${sb("V", "1")} = 30&nbsp;L; ${sb("V", "2")} = 10&nbsp;L`, "Δp = 50 kPa"], si: ["the ratio of the volumes matters"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("V", "1"), sb("V", "2"))} = 3${sb("p", "1")}`, `Δp = 2${sb("p", "1")} = 50&nbsp;kPa ⇒ ${sb("p", "1")} = 25&nbsp;kPa`], r: `${sb("p", "1")} = 25&nbsp;kPa` } },
    { id: "e7", pct: 3, tip: "prob", text: "A 1&nbsp;L vessel contains 6·10²² nitrogen molecules and 6.4&nbsp;g of oxygen (M = 0.032&nbsp;kg/mol) at 27&nbsp;°C. Calculate: a) the pressure of the mixture; b) the volume occupied by the mixture after isobaric heating by 100&nbsp;°C.",
      cer: [{ l: q("pg"), u: U(5, "Pa"), v: 7.47, p: 1.5 }, { l: sb("V", "2"), u: "L", v: 1.33, p: 1.5 }],
      rez: { seDa: [`${q("Vg")} = 1&nbsp;L`, `${sb("N", "1")} = ${s("6", 22)}`, `${sb("m", "2")} = 6.4&nbsp;g; ${sb("M", "2")} = 0.032&nbsp;kg/mol`, `${q("tg")} = 27&nbsp;°C; Δt = 100&nbsp;°C`], si: [`${q("Vg")} = ${s("1", -3, "m³")}; ${q("Tk")} = 300&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], pasi: [`a) ${q("niu")} = ${fr(`6${p10(22)}`, `6.02${p10(23)}`)} + ${fr("6.4", "32")} ≈ 0.0997 + 0.2 = 0.2997&nbsp;mol`, `${q("pg")} = ${fr(`${q("niu")}${q("Rg")}${q("Tk")}`, q("Vg"))} = ${fr("0.2997 × 8.31 × 300", `10<sup>−3</sup>`)}&nbsp;Pa ≈ ${s("7.47", 5, "Pa")}`, `b) ${sb("V", "2")} = ${q("Vg")}${fr(sb("T", "2"), q("Tk"))} = 1 × ${fr("400", "300")}&nbsp;L ≈ 1.33&nbsp;L`], r: `${q("pg")} ≈ ${s("7.5", 5, "Pa")}; ${sb("V", "2")} ≈ 1.33&nbsp;L` } },
    { id: "e8", pct: 4, tip: "prob", text: "A 10&nbsp;L vessel contains oxygen (M = 0.032&nbsp;kg/mol) at 27&nbsp;°C and 3&nbsp;MPa. Determine: a) the mass of the oxygen; b) how many moles must be let out so that, at the same temperature, the pressure drops to 300&nbsp;kPa; c) what mass of oxygen must still be let out so that, when it is heated to 127&nbsp;°C, the pressure stays 300&nbsp;kPa; d) the thermal speed of the molecules in the initial state.",
      cer: [{ l: q("m"), u: "kg", v: 0.385, p: 1 }, { l: "Δν", u: "mol", v: 10.83, p: 1 }, { l: "Δm", u: "g", v: 9.63, p: 1 }, { l: q("vT"), u: "m/s", v: 483, p: 1 }],
      rez: { seDa: [`${q("Vg")} = 10&nbsp;L; ${sb("t", "1")} = 27&nbsp;°C; ${sb("p", "1")} = 3&nbsp;MPa`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("t", "3")} = 127&nbsp;°C`], si: [`${q("Vg")} = 0.01&nbsp;m³; ${sb("T", "1")} = 300&nbsp;K; ${sb("T", "3")} = 400&nbsp;K; ${sb("p", "1")} = ${s("3", 6, "Pa")}; ${sb("p", "2")} = ${s("3", 5, "Pa")}`], pasi: [`a) ${q("m")} = ${fr(`${sb("p", "1")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${sb("T", "1")}`)} = ${fr("960", "2493")}&nbsp;kg ≈ 0.385&nbsp;kg`, `b) ${sb("ν", "1")} = ${fr(`3${p10(4)}`, "2493")} ≈ 12.03&nbsp;mol; ${sb("ν", "2")} = ${fr(sb("ν", "1"), "10")} ≈ 1.20&nbsp;mol; Δν ≈ 10.83&nbsp;mol`, `c) ${sb("ν", "3")} = ${fr(`${sb("p", "2")}${q("Vg")}`, `${q("Rg")}${sb("T", "3")}`)} = ${fr("3000", "3324")} ≈ 0.903&nbsp;mol; Δm = (1.203 − 0.903) × 32&nbsp;g ≈ 9.6&nbsp;g`, `d) ${q("vT")} = ${rad(fr("3 × 8.31 × 300", "0.032"))}&nbsp;m/s ≈ 483&nbsp;m/s`], r: `${q("m")} ≈ 0.385&nbsp;kg; Δν ≈ 10.8&nbsp;mol; Δm ≈ 9.6&nbsp;g; ${q("vT")} ≈ 483&nbsp;m/s` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c1-evaluare-u"] = {
  tip: "evaluare", cap: "c1", profil: "uman", titlu: "Summative assessment · Chapter I · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The SI unit of amount of substance is the ___ .", c: ["mole", "mol"] },
        { text: "The pressure of a gas is directly ___ to the kinetic energy of translational motion of all the molecules in unit volume.", c: ["proportional"] },
        { text: "In an isobaric transformation of a given mass of ideal gas the ratio of the volume to the ___ stays constant.", c: ["absolute temperature", "temperature", "the absolute temperature", "the temperature"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The change in temperature expressed in degrees Celsius is numerically equal to the change expressed in kelvins.", c: true },
        { text: "The equation of state of an ideal gas links the macroscopic parameters of a given mass of gas.", c: true },
        { text: "When a mass of gas is heated isochorically, its pressure decreases.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`Diffusion`, `Brownian motion`, `The pressure of a gas`], dr: [`The molecules hit the walls of the vessel`, `The smell of perfume spreads through the room`, `Pollen grains jiggle in water`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `A cylinder contains 64&nbsp;g of oxygen (<i>M</i> = 0.032&nbsp;kg/mol). Find the amount of substance and the number of molecules. (<i>N</i><sub>A</sub> = 6.02·10<sup>23</sup> mol<sup>−1</sup>)`, cer: [{ l: "<i>ν</i>", u: `mol`, v: 2, p: 1.5 }, { l: "<i>N</i>", u: `·10<sup>24</sup>`, v: 1.204, p: 1.5 }],
      rez: { seDa: [`<i>m</i> = 64&nbsp;g`, `<i>M</i> = 0.032&nbsp;kg/mol`], si: [`<i>m</i> = 0.064&nbsp;kg`], pasi: [`<i>ν</i> = ${fr(`<i>m</i>`, `<i>M</i>`)} = ${fr(`0.064`, `0.032`)} = 2&nbsp;mol`, `<i>N</i> = <i>νN</i><sub>A</sub> = 2 × 6.02·10<sup>23</sup> ≈ 1.2·10<sup>24</sup>`], r: `2&nbsp;mol; ≈ 1.2·10<sup>24</sup>` } },
    { id: "e5", pct: 3, tip: "prob", text: "At a pressure of 200&nbsp;kPa the concentration of the molecules of an ideal gas is 3·10²⁵&nbsp;m⁻³. Determine the mean kinetic energy of translational motion of one molecule.",
      cer: [{ l: q("etr"), u: U(-20, "J"), v: 1, p: 3 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `${q("nm")} = ${s("3", 25, "m⁻³")}`], si: [`${q("pg")} = ${s("2", 5, "Pa")}`], pasi: [`${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)} = ${fr(`6${p10(5)}`, `6${p10(25)}`)}&nbsp;J = ${s("1", -20, "J")}`], r: `${q("etr")} = ${s("1", -20, "J")}` } },
    { id: "e6", pct: 3, tip: "prob", text: "A gas under normal conditions has a mass of 42&nbsp;g and occupies 30&nbsp;L. What is the molar mass of the gas? (Molar volume under normal conditions: 22.4&nbsp;L/mol.)",
      cer: [{ l: q("Mm"), u: U(-3, "kg/mol"), v: 31.4, p: 3 }],
      rez: { seDa: [`${q("m")} = 42&nbsp;g`, `${q("Vg")} = 30&nbsp;L`, `${q("VM")} = 22.4&nbsp;L/mol`], si: [`${q("m")} = 0.042&nbsp;kg`], pasi: [`${q("niu")} = ${fr(q("Vg"), q("VM"))} = ${fr("30", "22.4")}&nbsp;mol ≈ 1.339&nbsp;mol`, `${q("Mm")} = ${fr(q("m"), q("niu"))} = ${fr("0.042", "1.339")}&nbsp;kg/mol ≈ ${s("31.4", -3, "kg/mol")}`], r: `${q("Mm")} ≈ 0.031&nbsp;kg/mol (close to that of oxygen)` } },
    { id: "e7", pct: 3, tip: "prob", text: "A container holds oxygen (M = 0.032&nbsp;kg/mol) at 200&nbsp;kPa and 300&nbsp;K. The kinetic energy of translational motion of all the molecules is 12.42&nbsp;kJ. Determine: a) the mass of the oxygen; b) the volume of the container.",
      cer: [{ l: q("m"), u: "g", v: 106.3, p: 1.5 }, { l: q("Vg"), u: "L", v: 41.4, p: 1.5 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa; ${q("Tk")} = 300&nbsp;K`, `${q("Etr")} = 12.42&nbsp;kJ`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; ${q("Etr")} = 12&nbsp;420&nbsp;J`], pasi: [`a) ${q("Etr")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} ⇒ ${q("niu")} = ${fr(`2${q("Etr")}`, `3${q("Rg")}${q("Tk")}`)} = ${fr("24&nbsp;840", "7479")}&nbsp;mol ≈ 3.32&nbsp;mol; ${q("m")} = 3.32 × 32&nbsp;g ≈ 106&nbsp;g`, `b) ${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} ⇒ ${q("Vg")} = ${fr(`2${q("Etr")}`, `3${q("pg")}`)} = ${fr("24&nbsp;840", `6${p10(5)}`)}&nbsp;m³ = 0.0414&nbsp;m³`], r: `${q("m")} ≈ 106&nbsp;g; ${q("Vg")} ≈ 41.4&nbsp;L` } },
    { id: "e8", pct: 4, tip: "prob", text: "Two containers are joined by a tube with a tap. One holds 1&nbsp;kmol of hydrogen (M = 0.002&nbsp;kg/mol) at 4&nbsp;MPa and 300&nbsp;K, the other is evacuated. After the tap is opened the pressure becomes 2&nbsp;MPa and the temperature 270&nbsp;K. Determine: a) the volume of the first container; b) the density of the hydrogen before the tap is opened; c) the volume of the second container; d) the ratio of the thermal speeds before and after opening.",
      cer: [{ l: sb("V", "1"), u: "m³", v: 0.623, p: 1 }, { l: q("rhoG"), u: "kg/m³", v: 3.21, p: 1 }, { l: sb("V", "2"), u: "m³", v: 0.499, p: 1 }, { l: "n", u: "", v: 1.054, p: 1 }],
      rez: { seDa: [`${q("niu")} = 1&nbsp;kmol; ${sb("p", "1")} = 4&nbsp;MPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("p", "2")} = 2&nbsp;MPa; ${sb("T", "2")} = 270&nbsp;K`], si: [`${q("niu")} = 1000&nbsp;mol; ${sb("p", "1")} = ${s("4", 6, "Pa")}; ${sb("p", "2")} = ${s("2", 6, "Pa")}; ${q("m")} = 2&nbsp;kg`], pasi: [`a) ${sb("V", "1")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "1")}`, sb("p", "1"))} = ${fr("1000 × 8.31 × 300", `4${p10(6)}`)}&nbsp;m³ ≈ 0.623&nbsp;m³`, `b) ${q("rhoG")} = ${fr(q("m"), sb("V", "1"))} = ${fr("2", "0.623")}&nbsp;kg/m³ ≈ 3.21&nbsp;kg/m³`, `c) ${sb("V", "1")} + ${sb("V", "2")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "2")}`, sb("p", "2"))} ≈ 1.122&nbsp;m³ ⇒ ${sb("V", "2")} ≈ 0.499&nbsp;m³`, `d) ${fr(sb("υ", "T1"), sb("υ", "T2"))} = ${rad(fr(sb("T", "1"), sb("T", "2")))} = ${rad(fr("300", "270"))} ≈ 1.054`], r: `${sb("V", "1")} ≈ 0.62&nbsp;m³; ${q("rhoG")} ≈ 3.2&nbsp;kg/m³; ${sb("V", "2")} ≈ 0.50&nbsp;m³; ratio ≈ 1.05` } }
  ]
};
})();
