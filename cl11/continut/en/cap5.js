/* Capitolul V. Electrocinetica (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 5.1–5.3 sunt comune ambelor profiluri; temele 5.4–5.6 sunt de extindere (e).
   Lucrarea de laborator 1 este pentru ambele profiluri, lucrarea 2 (în manual: *) doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const EL = s("1.6", -19, "C");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const O = "&nbsp;Ω";

/* ===================== 5.1 ===================== */
T["5-1"] = {
  intro: "You press the switch and the bulb lights up at the same instant, even though the electrons in the wires advance by fractions of a millimetre per second. You find out what electric current is, how its strength is measured and why a circuit needs a source in which forces of a non-electric nature act.",
  invata: [
    { t: "fig", id: "foto-circuit", foto: "img/t51-circuit.webp", alt: "A battery, a closed switch and a lit bulb joined by wires on a wooden table", cap: "A simple circuit: source, closed switch, bulb and wires (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 43.7, t: "The source", d: "The battery keeps a voltage between its terminals. The right-hand end is the positive terminal.", k: ["i"] },
        { x: 44.6, y: 52.2, t: "The switch", d: "It is closed: the copper blade joins the two contacts and current can pass.", k: ["i"] },
        { x: 76.8, y: 33.1, t: "The bulb", d: "The filament heats up and glows when electrons pass through it.", k: ["i"] },
        { x: 64.0, y: 62.2, t: "The closed circuit", d: "The current goes from the positive terminal through the bulb and the switch to the negative terminal. If the circuit is broken in just one place, the current stops everywhere.", k: ["i"] }
      ] },
    { t: "p", h: `Conductors contain charged particles that can move freely: <b>free electrons</b> in metals, <b>ions</b> in electrolyte solutions, ions and electrons in gases. Without an electric field they move chaotically, and on average as many particles cross any section in one direction as in the opposite one. When an electric field appears in the conductor, a directed drift is superimposed on the chaotic motion.` },
    { t: "def", titlu: "Electric current", h: `<p><b>Electric current</b> is the ordered (directed) motion of particles carrying electric charge.</p><p>The <b>direction of the current</b> is taken to be the direction of motion of <b>positively</b> charged particles, that is, the direction of the electric field strength vector. In metals the electrons move opposite to the direction of the current.</p>` },
    { t: "fig", id: "foto-curent", foto: "img/t51-fir.webp", alt: "A copper wire in which the electrons move against the field while the current has the direction of the field", cap: "Electric current in a metal conductor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 70.7, y: 26.5, t: "The electric field", d: "The field in the conductor points from the end with the higher potential (φ₁) to the end with the lower potential (φ₂).", k: ["e"] },
        { x: 61.8, y: 60.2, t: "Free electrons", d: "Electrons have a negative charge, so the field pushes them opposite to the vector E. Besides this slow drift, they keep moving chaotically.", k: ["el"] },
        { x: 75.3, y: 42.1, t: "The cross-section", d: "We count the charge Δq that crosses this section during the time interval Δt.", k: ["s"] },
        { x: 70.7, y: 74.1, t: "Direction of the current", d: "The conventional direction of the current coincides with the direction of the field, that is, it is opposite to the direction in which the electrons move.", k: ["i"] }
      ] },
    { t: "def", titlu: "Electric current (intensity)", h: `<p><b>The current</b> ${q("I")} is the physical quantity equal to the ratio of the charge ${q("Dq")} that passes through the cross-section of the conductor to the time interval ${q("Dt")} during which this charge passes.</p><p>The SI unit is the <b>ampere</b> (A), one of the base units. 1&nbsp;A = 1&nbsp;C/s.</p><p>A current whose strength and direction do not change in time is called a <b>steady</b> (direct) current.</p>` },
    { t: "fbox", titlu: "current", f: `${q("I")} = ${fr(q("Dq"), q("Dt"))}`, q: ["I", "Dq", "Dt"], forme: { Dq: `${q("Dq")} = ${q("I")} · ${q("Dt")}`, Dt: `${q("Dt")} = ${fr(q("Dq"), q("I"))}` }, nota: "For a direct current the formula holds for any time interval: the charge carried is q = It." },
    { t: "sim", nume: "curent" },
    { t: "stop", q: "A charge of 30&nbsp;C passes through the cross-section of a conductor in one minute. What is the current?",
      opt: ["30&nbsp;A", "2&nbsp;A", "0.5&nbsp;A", "1800&nbsp;A"], c: 2,
      ex: "A minute has 60&nbsp;s: I = 30&nbsp;C : 60&nbsp;s = 0.5&nbsp;A.",
      indiciu: "Convert the minute into seconds and divide the charge by the time." },
    { t: "p", h: `Electric charge does not accumulate in conductors. Therefore, at a point where three or more conductors meet, called a <span class="gl" data-d="A point where at least three conductors are connected.">junction</span>, the charge entering in one second equals the charge leaving: the sum of the currents entering the junction equals the sum of the currents leaving it. For example, ${q("I1")} = ${q("I2")} + ${sb("I", "3")}.` },
    { t: "fig", id: "foto-nod", foto: "img/t51-nod.webp", alt: "Three thick copper wires soldered together at one point", cap: "A junction: three conductors meet here (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 50.9, t: "The junction", d: "Charge does not build up here: as much charge leaves each second as enters.", k: ["n"] },
        { x: 13.4, y: 47.6, t: "The current that enters", d: "I₁ is equal to the sum of the other two currents.", k: ["i1"] },
        { x: 75.1, y: 28.4, t: "The first branch", d: "The current I₂ leaves through it.", k: ["i2"] },
        { x: 75.1, y: 74.1, t: "The second branch", d: "The current I₃ leaves through it. For example, if I₁ = 5&nbsp;A and I₂ = 3&nbsp;A, then I₃ = 2&nbsp;A.", k: ["i3"] }
      ] },
    { t: "p", h: `Why is an electrostatic field alone not enough? If we connect two charged bodies with a wire, the current flows only for an instant: the charges redistribute, the potentials become equal and the current stops. For a lasting current we need a device that keeps moving the positive charges towards the pole with the higher potential, <b>against</b> the Coulomb forces. This device is the <b>current source</b>, and the forces of non-electric nature in it are called <span class="gl" data-d="Forces of non-electric nature (chemical, magnetic, from light, etc.) that act in the source and separate the charges.">extraneous forces</span>.` },
    { t: "fig", id: "foto-apa", foto: "img/t51-apa.webp", alt: "Two tanks of water, one above the other, a paddle wheel and a pump that lifts the water", cap: "A comparison: the pump lifts water, the source lifts charges (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59.3, y: 84.7, t: "The pump", d: "It is like the current source. It lifts the water against gravity, just as the extraneous forces move charges against the field.", k: ["sus"] },
        { x: 48.4, y: 21.8, t: "The upper tank", d: "The water here has more potential energy, like a positive charge at the terminal with the higher potential.", k: ["jos"] },
        { x: 42.9, y: 57.7, t: "The wheel", d: "It is like the consumer: the falling water gives it energy. If the pump stops, the upper tank empties and the flow stops.", k: ["jos"] }
      ] },
    { t: "fig", id: "foto-sursa", foto: "img/t41-fond.webp", alt: "A circuit with a resistor and a source; inside the source the extraneous force moves the positive charge to the positive terminal", cap: "A closed electric circuit and the forces inside the source. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 91.1, y: 19.8, t: "The current source", d: "The long plate is the positive terminal, and the short, thick plate is the negative terminal.", k: ["sursa"] },
        { x: 24.6, y: 11.1, t: "The external circuit", d: "Outside the source the positive charges move under the action of the field from the positive terminal to the negative one.", k: ["iext"] },
        { x: 14.9, y: 33.1, t: "The load", d: "The resistor R converts the energy of the current into other forms of energy, for example into heat.", k: ["r"] },
        { x: 68.8, y: 39.7, t: "The extraneous force", d: "Inside the source the extraneous force moves the positive charge from the negative terminal to the positive one, against the field.", k: ["fsec"] },
        { x: 68.8, y: 60.2, t: "The Coulomb force", d: "The field between the terminals pushes the positive charge towards the negative terminal. The extraneous force has to overcome it.", k: ["fc"] }
      ] },
    { t: "def", titlu: "Conditions for an electric current to exist", h: `<p>1) There must be <b>free carriers</b> of electric charge.</p><p>2) There must be an <b>electric field</b> in the conductor, that is, a voltage between its ends.</p><p>3) The circuit must be <b>closed</b> and contain a <b>source</b> in which extraneous forces act.</p>` },
    { t: "fig", id: "foto-surse", foto: "img/t51-surse.webp", alt: "A cylindrical battery, a coin battery, a car battery, a solar panel and a bicycle dynamo", cap: "Current sources and their usual electromotive forces (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 10.4, y: 62.2, t: "The battery", d: "The charges are separated by chemical reactions. The electromotive force does not depend on the size of the battery: it is 1.5&nbsp;V for a small one and for a large one.", k: ["a"] },
        { x: 20.5, y: 68.1, t: "The coin battery", d: "Also a chemical source, used in watches, car keys and scales. Keep it away from small children: it is very dangerous if swallowed.", k: ["a"] },
        { x: 38.3, y: 56.9, t: "The car battery", d: "It has six cells of 2&nbsp;V each, joined in series. It can be recharged.", k: ["a"] },
        { x: 65.5, y: 50.3, t: "The solar panel", d: "Light separates the charges in the silicon plates.", k: ["a"] },
        { x: 87.8, y: 60.8, t: "The dynamo", d: "A magnet turns next to a coil and the changing magnetic field moves the charges. The voltage grows when the wheel turns faster.", k: ["a"] }
      ] },
    { t: "def", titlu: "Electromotive force", h: `<p>The <b>electromotive force</b> (emf) ${q("emf")} of a source is the physical quantity equal to the ratio of the work ${q("Lsec")} done by the extraneous forces in moving a positive charge ${q("q")} inside the source to this charge.</p><p>The SI unit is the <b>volt</b> (V). A 1.5&nbsp;V source does 1.5&nbsp;J of work for every coulomb of charge carried from the negative terminal to the positive one.</p>` },
    { t: "fbox", titlu: "electromotive force", f: `${q("emf")} = ${fr(q("Lsec"), q("q"))}`, q: ["emf", "Lsec", "q"], forme: { Lsec: `${q("Lsec")} = ${q("emf")} · ${q("q")}`, q: `${q("q")} = ${fr(q("Lsec"), q("emf"))}` }, nota: "The emf characterises the source and does not depend on the load connected to it." },
    { t: "exemplu", titlu: "Solved problem: the battery and the bulb", enunt: "A battery with an emf of 4.5&nbsp;V powers a bulb carrying a current of 0.2&nbsp;A. How much work do the extraneous forces do in 2 minutes?",
      seDa: [`${q("emf")} = 4.5&nbsp;V`, `${q("I")} = 0.2&nbsp;A`, `${q("t")} = 2&nbsp;min`], si: [`${q("t")} = 120&nbsp;s`],
      pasi: [`Charge carried: ${q("q")} = ${q("I")}${q("t")} = 0.2&nbsp;A × 120&nbsp;s = 24&nbsp;C`, `${q("Lsec")} = ${q("emf")}${q("q")} = 4.5&nbsp;V × 24&nbsp;C = 108&nbsp;J`], r: `${q("Lsec")} = 108&nbsp;J` },
    { t: "ist", img: "img/savant-ampere.webp", sursa: "Illustrative portrait", titlu: "André-Marie Ampère (1775–1836)", h: "French physicist and mathematician. He studied the interaction of current-carrying conductors and introduced the notions of electric current and voltage. The unit of current is named after him." },
    { t: "ext", titlu: "For the curious", h: "In a copper wire carrying a current of a few amperes, the electrons advance at speeds of the order of tenths of a millimetre per second. The bulb still lights up at once, because the electric field is set up along the whole wire at a speed close to the speed of light and sets the electrons of the whole circuit moving almost simultaneously." },
    { t: "p", uz: 1, h: `<b>From everyday life: how large the current is</b> <table class="tab"><tr><th>Where</th><th>Approximate current</th><th>Good to know</th></tr><tr><td>A battery wristwatch</td><td>1&nbsp;μA</td><td>that is why the battery lasts for years</td></tr><tr><td>An indicator LED</td><td>10&nbsp;mA</td><td>a larger current can burn it out</td></tr><tr><td>Charging a phone</td><td>2&nbsp;A</td><td>2&nbsp;C pass through the cable every second</td></tr><tr><td>Starting a car engine</td><td>200&nbsp;A</td><td>the starter motor needs thick cables</td></tr><tr><td>Lightning</td><td>30&nbsp;000&nbsp;A</td><td>it lasts a very short time, less than a thousandth of a second</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: charging a phone", enunt: `The battery of a phone is marked 4000&nbsp;mA·h: this is the charge a full battery can deliver. How long does it take to charge fully with a current of 2&nbsp;A if there are no losses? How many electrons pass through the cable?`,
      seDa: [`${q("q")} = 4000&nbsp;mA·h`, `${q("I")} = 2&nbsp;A`, `${q("e")} = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`${q("q")} = 4&nbsp;A × 3600&nbsp;s = 14&nbsp;400&nbsp;C`],
      pasi: [`${q("t")} = ${fr(`${q("q")}`, `${q("I")}`)} = ${fr(`14&nbsp;400&nbsp;C`, `2&nbsp;A`)} = 7200&nbsp;s`, `<i>N</i> = ${fr(`${q("q")}`, `${q("e")}`)} = ${fr(`14&nbsp;400`, `1.6·10<sup>−19</sup>`)} = 9·10<sup>22</sup>`], r: `${q("t")} = 7200&nbsp;s = 2&nbsp;h; <i>N</i> = 9·10<sup>22</sup> electrons` },
    { t: "exemplu", titlu: "Solved problem: how fast the electrons move", enunt: `A current of 3&nbsp;A passes through a copper wire with a cross-section of 1.5&nbsp;mm². There are 8.5·10<sup>28</sup> free electrons in 1&nbsp;m³ of copper. At what average speed do the electrons advance? How long would an electron take to travel along a 3&nbsp;m cable?`,
      seDa: [`<i>S</i> = 1.5&nbsp;mm²`, `${q("I")} = 3&nbsp;A`, `<i>n</i> = 8.5·10<sup>28</sup>&nbsp;m<sup>−3</sup>`, `<i>l</i> = 3&nbsp;m`], si: [`<i>S</i> = 1.5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`In the time ${q("Dt")} the electrons from the volume <i>S</i><i>v</i>${q("Dt")} pass through the cross-section: ${q("Dq")} = <i>n</i>${q("e")}<i>S</i><i>v</i>${q("Dt")}, so ${q("I")} = <i>n</i>${q("e")}<i>S</i><i>v</i>.`, `<i>v</i> = ${fr(`${q("I")}`, `<i>n</i>${q("e")}<i>S</i>`)} = ${fr(`3`, `8.5·10<sup>28</sup> × 1.6·10<sup>−19</sup> × 1.5·10<sup>−6</sup>`)}&nbsp;m/s ≈ 1.5·10<sup>−4</sup>&nbsp;m/s`, `${q("t")} = ${fr(`<i>l</i>`, `<i>v</i>`)} = ${fr(`3`, `1.5·10<sup>−4</sup>`)}&nbsp;s = 2·10<sup>4</sup>&nbsp;s`, `The bulb still lights up at once, because the electric field sets the electrons of the whole circuit in motion almost simultaneously.`], r: `<i>v</i> ≈ 0.15&nbsp;mm/s; ${q("t")} ≈ 5.6&nbsp;h` },
    { t: "exemplu", titlu: "Solved problem: a junction in the wiring of a car", enunt: `From the battery of a car the current reaches a junction and divides between the headlights (9&nbsp;A), the fan (8&nbsp;A) and the rear window heater (15&nbsp;A). What current does the battery supply and what charge passes through it in one minute?`,
      seDa: [`<i>I</i><sub>1</sub> = 9&nbsp;A`, `<i>I</i><sub>2</sub> = 8&nbsp;A`, `<i>I</i><sub>3</sub> = 15&nbsp;A`, `${q("Dt")} = 1&nbsp;min`], si: [`${q("Dt")} = 60&nbsp;s`],
      pasi: [`Charge does not build up in the junction: ${q("I")} = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub> = 32&nbsp;A.`, `${q("Dq")} = ${q("I")}${q("Dt")} = 32&nbsp;A × 60&nbsp;s = 1920&nbsp;C`], r: `${q("I")} = 32&nbsp;A; ${q("Dq")} = 1920&nbsp;C` },
    { t: "ret", titlu: "Remember", h: `<p>Electric current is the ordered motion of charge carriers; its direction is the direction of motion of positive charges. ${q("I")} = ${fr(q("Dq"), q("Dt"))}, in amperes.</p><p>A lasting current exists only in a closed circuit with a source. The emf of the source: ${q("emf")} = ${fr(q("Lsec"), q("q"))}, in volts.</p>` },
    { t: "marimi", lista: ["I", "Dq", "Dt", "q", "emf", "Lsec"] },
    { t: "concepte", lista: ["electric current", "direction of the current", "current", "steady current", "junction", "current source", "extraneous forces", "electromotive force"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is called an electric current?", opt: ["The chaotic motion of electrons", "The ordered motion of charged particles", "Any displacement of a charged body", "The propagation of the electric field"], c: 1, ex: "Electric current is the ordered (directed) motion of charge carriers." },
    { id: "q2", tip: "af", text: "In metals the conventional direction of the current coincides with the direction of motion of the electrons.", c: false, ex: "False. The direction of the current is the direction of motion of positive charges; electrons move the opposite way." },
    { id: "q3", tip: "unic", text: "What is one ampere equal to?", opt: ["1&nbsp;C·s", "1&nbsp;C/s", "1&nbsp;J/C", "1&nbsp;V/s"], c: 1, ex: "I = Δq/Δt, so 1&nbsp;A = 1&nbsp;C/1&nbsp;s." },
    { id: "q4", tip: "mult", text: "What are the conditions for a lasting electric current to exist?", opt: ["Free charge carriers are present", "There is an electric field in the conductor", "The circuit is closed and contains a source", "The conductor is made of copper"], c: [0, 1, 2], ex: "The material of the conductor does not matter; what matters is that it has free carriers." },
    { id: "q5", tip: "comp", text: "12&nbsp;C pass through the cross-section of a conductor in 4&nbsp;s. The current: I = ___ A.", num: true, c: [3], ex: "I = 12&nbsp;C : 4&nbsp;s = 3&nbsp;A." },
    { id: "q6", tip: "unic", text: "Which forces move the positive charges inside the source from the negative terminal to the positive one?", opt: ["Coulomb forces", "Extraneous forces of non-electric nature", "Gravitational forces", "Elastic forces"], c: 1, ex: "Coulomb forces push the positive charge towards the negative terminal; only extraneous forces can carry it back." },
    { id: "q7", tip: "af", text: "The emf is measured in volts.", c: true, ex: "True: ℰ = Lsec/q, and 1&nbsp;J/C = 1&nbsp;V." },
    { id: "q8", tip: "unic", text: "Two currents, of 5&nbsp;A and 2&nbsp;A, enter a junction, and the current leaves through a third conductor. What is the outgoing current?", opt: ["3&nbsp;A", "7&nbsp;A", "2.5&nbsp;A", "10&nbsp;A"], c: 1, ex: "Charge does not accumulate at the junction: 5&nbsp;A + 2&nbsp;A = 7&nbsp;A." },
    { id: "q9", tip: "pot", text: "Match each quantity with its SI unit.", st: ["Current", "Electric charge", "Electromotive force", "Work of the extraneous forces"], dr: ["J", "A", "V", "C"], c: [1, 3, 2, 0], ex: "[I] = A; [q] = C; [ℰ] = V; [Lsec] = J." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A current of 0.4&nbsp;A flows through the filament of a bulb. What charge passes through the cross-section of the filament in 5 minutes?",
      cer: [{ l: q("Dq"), u: "C", v: 120 }], indiciu: "Convert the minutes into seconds: Δq = IΔt.",
      rez: { seDa: [`${q("I")} = 0.4&nbsp;A`, `${q("Dt")} = 5&nbsp;min`], si: [`${q("Dt")} = 300&nbsp;s`], pasi: [`${q("Dq")} = ${q("I")}${q("Dt")} = 0.4&nbsp;A × 300&nbsp;s = 120&nbsp;C`], r: `${q("Dq")} = 120&nbsp;C` } },
    { id: "p2", nivel: 1, text: `Through the cross-section of a conductor pass ${s("3.75", 19)} electrons in 2&nbsp;s. Find the current.`,
      cer: [{ l: q("I"), u: "A", v: 3 }], indiciu: "The charge is the number of electrons multiplied by the elementary charge.",
      rez: { seDa: [`N = ${s("3.75", 19)}`, `${q("Dt")} = 2&nbsp;s`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("Dq")} = N${q("e")} = 3.75${p10(19)} × 1.6${p10(-19)}&nbsp;C = 6&nbsp;C`, `${q("I")} = ${fr(q("Dq"), q("Dt"))} = ${fr("6&nbsp;C", "2&nbsp;s")} = 3&nbsp;A`], r: `${q("I")} = 3&nbsp;A` } },
    { id: "p3", nivel: 2, text: "The extraneous forces in an accumulator with an emf of 12&nbsp;V did 7.2&nbsp;kJ of work. What charge passed through the accumulator and how long did the process last if the current was 2&nbsp;A?",
      cer: [{ l: q("q"), u: "C", v: 600 }, { l: q("t"), u: "s", v: 300 }], indiciu: "From ℰ = Lsec/q find the charge, then t = q/I.",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("Lsec")} = 7.2&nbsp;kJ`, `${q("I")} = 2&nbsp;A`], si: [`${q("Lsec")} = 7200&nbsp;J`], pasi: [`${q("q")} = ${fr(q("Lsec"), q("emf"))} = ${fr("7200&nbsp;J", "12&nbsp;V")} = 600&nbsp;C`, `${q("t")} = ${fr(q("q"), q("I"))} = ${fr("600&nbsp;C", "2&nbsp;A")} = 300&nbsp;s`], r: `${q("q")} = 600&nbsp;C; ${q("t")} = 300&nbsp;s = 5&nbsp;min` } },
    { id: "p4", nivel: 2, text: "The current in a conductor increases uniformly from 0 to 4&nbsp;A in 10&nbsp;s. What charge passes through the cross-section of the conductor in this time?",
      cer: [{ l: q("Dq"), u: "C", v: 20 }], indiciu: "The charge is the area under the graph I(t); here the graph is a triangle.",
      rez: { seDa: [`${sb("I", "0")} = 0`, `${q("I")} = 4&nbsp;A`, `${q("Dt")} = 10&nbsp;s`], si: ["the data are in SI units"], pasi: ["The graph I(t) is a straight line starting at the origin, and the charge is the area of the triangle under the graph.", `${q("Dq")} = ${fr(`${q("I")}${q("Dt")}`, "2")} = ${fr("4&nbsp;A × 10&nbsp;s", "2")} = 20&nbsp;C`], r: `${q("Dq")} = 20&nbsp;C` } },
    { id: "p5", nivel: 2, text: "How many electrons pass through a cross-section of the conductor in 1&nbsp;min if the current is 1.6&nbsp;mA?",
      cer: [{ l: "N", u: U(17, ""), v: 6 }], indiciu: "Calculate the charge, then divide it by the elementary charge.",
      rez: { seDa: [`${q("I")} = 1.6&nbsp;mA`, `${q("Dt")} = 1&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("I")} = ${s("1.6", -3, "A")}`, `${q("Dt")} = 60&nbsp;s`], pasi: [`${q("Dq")} = ${q("I")}${q("Dt")} = 1.6${p10(-3)} × 60&nbsp;C = 0.096&nbsp;C`, `N = ${fr(q("Dq"), q("e"))} = ${fr("0.096&nbsp;C", `1.6${p10(-19)}&nbsp;C`)} = ${s("6", 17)}`], r: `N = ${s("6", 17)} electrons` } },
    { id: "p6", nivel: 3, text: "An accumulator with an emf of 12&nbsp;V supplies a current of 2&nbsp;A for 30&nbsp;min. Find the work of the extraneous forces and the number of electrons that passed through the accumulator.",
      cer: [{ l: q("Lsec"), u: U(4, "J"), v: 4.32 }, { l: "N", u: U(22, ""), v: 2.25 }], indiciu: "q = It; Lsec = ℰq; N = q/e.",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("I")} = 2&nbsp;A`, `${q("t")} = 30&nbsp;min`], si: [`${q("t")} = 1800&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 2&nbsp;A × 1800&nbsp;s = 3600&nbsp;C`, `${q("Lsec")} = ${q("emf")}${q("q")} = 12&nbsp;V × 3600&nbsp;C = 43&nbsp;200&nbsp;J = ${s("4.32", 4, "J")}`, `N = ${fr(q("q"), q("e"))} = ${fr("3600", `1.6${p10(-19)}`)} = ${s("2.25", 22)}`], r: `${q("Lsec")} = 43.2&nbsp;kJ; N = ${s("2.25", 22)}` } }
  ]
};

/* ===================== 5.2 ===================== */
T["5-2"] = {
  intro: "Why does the coil of a hot plate glow red while the copper wires feeding it stay cold? How do you choose a bulb, a fuse or a battery? The answers come from the laws of direct current: Ohm's law for a section of a circuit and for the complete circuit, and Joule's law.",
  invata: [
    { t: "fig", id: "foto-resou", foto: "img/t52-resou.webp", alt: "An electric hot plate with a glowing coil on a dark counter", cap: "An electric hot plate in use (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.7, y: 49.2, t: "The coil", d: "It is made of nichrome, which has a large resistivity. Almost all the heat is released here.", k: ["sp"] },
        { x: 11.2, y: 40.5, t: "The cable", d: "It is made of copper, with a small resistivity and thick wires. The same current passes through it, but the cable stays almost cold.", k: ["c"] },
        { x: 65.5, y: 71.4, t: "The knob", d: "It sets how hot the coil gets.", k: ["b"] }
      ] },
    { t: "p", h: `<b>a. Ohm's law for a homogeneous section of a circuit.</b> A section of a circuit with no sources is called <span class="gl" data-d="A section of a circuit in which no extraneous forces act, that is, it contains no sources.">homogeneous</span>. Experiment shows that the current in a metal conductor is directly proportional to the voltage between its ends. The proportionality coefficient depends on the conductor.` },
    { t: "def", titlu: "Ohm's law for a section of a circuit", h: `<p>The current in a homogeneous section of a circuit is <b>directly proportional to the voltage</b> across its ends and <b>inversely proportional to the resistance</b> of the section.</p><p><b>Electric resistance</b> ${q("Rr")} describes how strongly a conductor opposes the passage of current. Its SI unit is the <b>ohm</b> (Ω): 1&nbsp;Ω = 1&nbsp;V/A.</p>` },
    { t: "fbox", titlu: "Ohm's law for a section of a circuit", f: `${q("I")} = ${fr(q("U"), q("Rr"))}`, q: ["I", "U", "Rr"], forme: { U: `${q("U")} = ${q("I")} · ${q("Rr")}`, Rr: `${q("Rr")} = ${fr(q("U"), q("I"))}` }, nota: "The resistance of a conductor depends neither on the voltage nor on the current: if the voltage increases several times, the current increases by the same factor." },
    { t: "fig", id: "foto-grafic-iu", foto: "img/t41-fond.webp", alt: "Two I(U) straight lines with different slopes for two conductors", cap: "The graph I(U), the current–voltage characteristic of two conductors. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 25.1, t: "Conductor R₁", d: "The steeper line: at the same voltage the current is larger, so the resistance is smaller.", k: ["r1"] },
        { x: 67.0, y: 59.8, t: "Conductor R₂", d: "The less steep line corresponds to the larger resistance: R₂ > R₁.", k: ["r2"] },
        { x: 41.7, y: 49.2, t: "A point on the graph", d: "The ratio of voltage to current at any point of the line gives the resistance: R = U/I.", k: ["pt"] }
      ] },
    { t: "def", titlu: "Resistivity", h: `<p>The resistance of a homogeneous conductor of constant cross-section is directly proportional to its length ${q("lf")} and inversely proportional to its cross-sectional area ${q("Sf")}. The coefficient ${q("rho")} is called the <b>resistivity</b>: it characterises the substance and depends on temperature.</p><p>The SI unit of resistivity is the <b>ohm-metre</b> (Ω·m).</p>` },
    { t: "fbox", titlu: "resistance of a conductor", f: `${q("Rr")} = ${q("rho")} · ${fr(q("lf"), q("Sf"))}`, q: ["Rr", "rho", "lf", "Sf"], forme: { rho: `${q("rho")} = ${fr(`${q("Rr")} · ${q("Sf")}`, q("lf"))}`, lf: `${q("lf")} = ${fr(`${q("Rr")} · ${q("Sf")}`, q("rho"))}`, Sf: `${q("Sf")} = ${fr(`${q("rho")} · ${q("lf")}`, q("Rr"))}` }, nota: `Resistivity at 20&nbsp;°C: silver 1.6${p10(-8)}, copper 1.7${p10(-8)}, aluminium 2.8${p10(-8)}, iron 1.0${p10(-7)}, nickeline 4.2${p10(-7)}, nichrome 1.1${p10(-6)}&nbsp;Ω·m.` },
    { t: "fig", id: "foto-fire", foto: "img/t52-fire.webp", alt: "Three copper wires stretched on a wooden board: a short one, a long thin one and a long thick one", cap: "The quantities on which the resistance of a wire depends. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 75.1, y: 68.8, t: "The substance of the wire", d: "The resistivity ρ shows how well the substance conducts: copper has a small ρ, nichrome has a ρ almost 65 times larger.", k: ["rho"] },
        { x: 28.3, y: 45.2, t: "Length", d: "A wire twice as long has twice the resistance.", k: ["l"] },
        { x: 65.5, y: 63.2, t: "Cross-sectional area", d: "A thicker wire has a smaller resistance: if the cross-sectional area doubles, the resistance halves.", k: ["s"] }
      ] },
    { t: "sim", nume: "ohm" },
    { t: "stop", q: "A copper wire is stretched to twice its length while its volume stays the same. How does the resistance of the wire change?",
      opt: ["It increases 2 times", "It increases 4 times", "It does not change", "It decreases 2 times"], c: 1,
      ex: "The length increases 2 times and the cross-sectional area decreases 2 times so that the volume stays the same: R = ρl/S increases 2 · 2 = 4 times.",
      indiciu: "The volume of the wire is V = lS: if l doubles, what happens to S?" },
    { t: "p", h: `A circuit element with a known resistance is called a <b>resistor</b>. Resistors can be connected in <b>series</b> (one after another, with no branches) or in <b>parallel</b> (between the same two junctions). A combination can be replaced by a single resistor with the <b>equivalent resistance</b>.` },
    { t: "fig", id: "foto-grupari", foto: "img/t52-grupari.webp", alt: "Three resistors in series and three resistors in parallel", cap: "Connecting resistors: a) in series; b) in parallel. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.0, y: 31.5, t: "Series connection", d: "The same current flows through all the resistors, and the voltages add up. The equivalent resistance is larger than the largest of the resistances.", k: ["s"] },
        { x: 84.8, y: 19.8, t: "Parallel connection", d: "All the resistors have the same voltage, and the current divides between the branches. The equivalent resistance is smaller than the smallest of the resistances.", k: ["p"] }
      ] },
    { t: "fbox", titlu: "series connection", f: `${q("Rsr")} = ${q("R1")} + ${q("R2")} + ${sb("R", "3")}`, q: ["Rsr", "R1", "R2"], nota: "For n identical resistors of R each: Rs = nR." },
    { t: "fbox", titlu: "parallel connection", f: `${fr("1", q("Rpl"))} = ${fr("1", q("R1"))} + ${fr("1", q("R2"))} + ${fr("1", sb("R", "3"))}`, q: ["Rpl", "R1", "R2"], nota: `For two resistors: ${q("Rpl")} = ${fr(`${q("R1")}${q("R2")}`, `${q("R1")} + ${q("R2")}`)}. For n identical resistors: Rp = R/n. The currents divide in inverse proportion to the resistances: I₁/I₂ = R₂/R₁.` },
    { t: "sim", nume: "grupareR" },
    { t: "exemplu", titlu: "Solved problem: a mixed combination", enunt: "The resistor R₁ = 2&nbsp;Ω is connected in series with a parallel combination of the resistors R₂ = 6&nbsp;Ω and R₃ = 3&nbsp;Ω. A voltage of 12&nbsp;V is applied across the whole combination. Find the equivalent resistance and the current through each resistor.",
      seDa: [`${q("R1")} = 2${O}`, `${q("R2")} = 6${O}`, `${sb("R", "3")} = 3${O}`, `${q("U")} = 12&nbsp;V`], si: ["the data are in SI units"],
      pasi: [`${sb("R", "23")} = ${fr("6 × 3", "6 + 3")}${O} = 2${O}; &nbsp; ${sb("R", "e")} = ${q("R1")} + ${sb("R", "23")} = 4${O}`, `${q("I")} = ${fr(q("U"), sb("R", "e"))} = ${fr("12&nbsp;V", `4${O}`)} = 3&nbsp;A (the current through R₁)`, `The voltage across the parallel combination: ${sb("U", "23")} = ${q("I")}${sb("R", "23")} = 3 × 2 = 6&nbsp;V`, `${q("I2")} = ${fr("6&nbsp;V", `6${O}`)} = 1&nbsp;A; &nbsp; ${sb("I", "3")} = ${fr("6&nbsp;V", `3${O}`)} = 2&nbsp;A`],
      r: `${sb("R", "e")} = 4${O}; ${q("I1")} = 3&nbsp;A; ${q("I2")} = 1&nbsp;A; ${sb("I", "3")} = 2&nbsp;A` },
    { t: "ist", img: "img/savant-ohm.webp", sursa: "Illustrative portrait", titlu: "Georg Simon Ohm (1789–1854)", h: "German physicist. In 1826 he established the relation between current, voltage and the resistance of a conductor and introduced the notions of resistance and electromotive force. He compared electric current with water flowing through pipes and with the spread of heat. The unit of resistance bears his name." },
    { t: "p", h: `<b>b. Work and power of the current.</b> When a section of a circuit with the voltage ${q("U")} carries the charge ${q("q")} = ${q("I")}${q("t")}, the field does the work ${q("Lc")} = ${q("q")}${q("U")}. This work shows how much electrical energy has been converted into other forms: mechanical, chemical, internal.` },
    { t: "fbox", titlu: "work of an electric current", f: `${q("Lc")} = ${q("I")} · ${q("U")} · ${q("t")}`, q: ["Lc", "I", "U", "t"], forme: { t: `${q("t")} = ${fr(q("Lc"), `${q("I")}${q("U")}`)}` }, nota: "For a resistor (where the energy turns only into heat) we can also write L = I²Rt = U²t/R." },
    { t: "fbox", titlu: "power of an electric current", f: `${q("P")} = ${fr(q("Lc"), q("t"))} = ${q("I")} · ${q("U")}`, q: ["P", "I", "U"], forme: { I: `${q("I")} = ${fr(q("P"), q("U"))}` }, nota: `For a resistor: P = I²R = U²/R. The unit of power is the watt (W). The energy used is often measured in kilowatt-hours: 1&nbsp;kW·h = 3.6${p10(6)}&nbsp;J.` },
    { t: "fig", id: "foto-contor", foto: "img/t52-contor.webp", alt: "A white electronic meter on a wall with a display and a red indicator", cap: "The meter measures the electrical energy used (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 31.7, t: "The display", d: "It shows the energy in kilowatt-hours. The use over a month is the difference between two readings.", k: ["d"] },
        { x: 61.2, y: 48.9, t: "The indicator light", d: "It blinks for every small portion of energy. The more often it blinks, the greater the power used.", k: ["l"] },
        { x: 53.6, y: 76.7, t: "The terminal cover", d: "It is sealed. Only the supplier's electrician may open it.", k: ["s"] }
      ] },
    { t: "def", titlu: "Joule's law", h: `<p>The quantity of heat ${q("Qj")} released in a conductor carrying a current equals the product of the square of the current, the resistance of the conductor and the time.</p><p>The law was established independently by James Prescott Joule (1841) and Emil Lenz (1842), which is why it is also called the Joule–Lenz law.</p>` },
    { t: "fbox", titlu: "Joule's law", f: `${q("Qj")} = ${q("I")}<sup>2</sup> · ${q("Rr")} · ${q("t")}`, q: ["Qj", "I", "Rr", "t"], forme: { t: `${q("t")} = ${fr(q("Qj"), `${q("I")}<sup>2</sup>${q("Rr")}`)}` }, nota: "In a series connection more heat is released in the resistor with the larger resistance; in a parallel connection, in the one with the smaller resistance (Q = U²t/R)." },
    { t: "fig", id: "foto-aparate", foto: "img/t52-aparate.webp", alt: "A kettle, a toaster, an iron and a hair dryer on a kitchen counter", cap: "Appliances that turn electrical energy into heat (illustrative image, the powers are approximate). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 60.8, t: "The kettle", d: "At 220&nbsp;V its current is I = P/U = 2200 : 220 = 10&nbsp;A.", k: ["a"] },
        { x: 40.6, y: 55.6, t: "The toaster", d: "The nichrome wires glow red. The current is about 4&nbsp;A.", k: ["a"] },
        { x: 59.5, y: 52.9, t: "The iron", d: "A thermostat switches the current off when the plate reaches the chosen temperature.", k: ["a"] },
        { x: 87.8, y: 41.0, t: "The hair dryer", d: "It has a heated coil and a motor with a fan. Do not use it near water!", k: ["a"] }
      ] },
    { t: "ist", img: "img/savant-joule.webp", sursa: "Illustrative portrait", titlu: "James Prescott Joule (1818–1889)", h: "English physicist and owner of a brewery. He measured the heat released by a current very precisely and showed, with a paddle wheel turning in water, that mechanical work turns into heat. The unit of energy and work, the joule, is named after him." },
    { t: "p", h: `<b>c. Ohm's law for the complete circuit.</b> A simple circuit consists of the <b>external section</b> (the load with the resistance ${q("Rr")}) and the <b>internal section</b> (the source with the resistance ${q("rin")}). The work of the extraneous forces ${q("Lsec")} = ${q("emf")}${q("I")}${q("t")} turns into heat in both sections: ${q("emf")}${q("I")}${q("t")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} + ${q("I")}<sup>2</sup>${q("rin")}${q("t")}. Dividing by ${q("I")}${q("t")}, we obtain ${q("emf")} = ${q("I")}(${q("Rr")} + ${q("rin")}).` },
    { t: "def", titlu: "Ohm's law for the complete circuit", h: `<p>The current in a simple circuit equals the ratio of the emf of the source to the total resistance of the circuit, that is, the sum of the external and internal resistances.</p><p>The emf equals the sum of the voltages across the external and the internal sections: ${q("emf")} = ${q("U")} + ${q("ui")}, where ${q("U")} = ${q("I")}${q("Rr")} and ${q("ui")} = ${q("I")}${q("rin")}.</p>` },
    { t: "fbox", titlu: "Ohm's law for the complete circuit", f: `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}`, q: ["I", "emf", "Rr", "rin"], forme: { emf: `${q("emf")} = ${q("I")}(${q("Rr")} + ${q("rin")})`, rin: `${q("rin")} = ${fr(q("emf"), q("I"))} − ${q("Rr")}` }, nota: "The voltage across the terminals of the source: U = ℰ − Ir. It is smaller than ℰ and approaches ℰ when the current is small (R ≫ r)." },
    { t: "fig", id: "foto-intreg", foto: "img/t52-intreg.webp", alt: "A battery, a resistor, an ammeter and a voltmeter joined by wires on a table", cap: "The complete circuit: the source (ℰ, r), the load R, the voltmeter and the ammeter. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 15.3, y: 56.9, t: "The source", d: "The source has the emf ℰ and the internal resistance r. The voltage across the internal section is u = Ir.", k: ["sursa"] },
        { x: 83.7, y: 62.2, t: "The voltmeter", d: "Connected in parallel with R, it measures the voltage across the external section U = IR.", k: ["v"] },
        { x: 58.4, y: 62.2, t: "The ammeter", d: "Connected in series, it measures the current, which is the same throughout the unbranched circuit.", k: ["a"] },
        { x: 41.7, y: 27.2, t: "Ohm's law", d: "The current is determined by the emf and the total resistance of the circuit, R + r.", k: ["f"] }
      ] },
    { t: "def", titlu: "Short circuit", h: `<p>If the terminals of the source are joined by a conductor with a very small resistance (${q("Rr")} → 0), the current becomes maximum: ${q("Isc")} = ${fr(q("emf"), q("rin"))}. This is the <b>short-circuit current</b>.</p><p>For sources with a small internal resistance (accumulators, the mains) a short circuit is dangerous: the wires heat up strongly and can cause fires. That is why <b>fuses</b> and <b>circuit breakers</b> are fitted in circuits.</p>` },
    { t: "fig", id: "foto-sigurante", foto: "img/t52-sigurante.webp", alt: "A white electrical panel with a row of circuit breakers", cap: "Circuit breakers in an electrical panel (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 28.6, y: 47.6, t: "The lever", d: "Up: the circuit is closed. If the current is too large the lever drops by itself and breaks the circuit.", k: ["l"] },
        { x: 64.7, y: 55.6, t: "One circuit of the house", d: "Each breaker protects a different circuit: sockets, lights, kitchen. The largest current, for example 16&nbsp;A, is written on it.", k: ["m"] },
        { x: 19.0, y: 50.3, t: "The safety rule", d: "If a breaker trips often, do not replace it with a larger one. Look for the cause together with an electrician.", k: ["g"] }
      ] },
    { t: "fig", id: "foto-grafic-ui", foto: "img/t41-fond.webp", alt: "The terminal voltage falls linearly as the current grows", cap: "The terminal voltage of the source as a function of the current. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14.6, y: 15.9, t: "Electromotive force", d: "When the current is zero (open circuit), the terminal voltage equals ℰ.", k: ["em"] },
        { x: 46.1, y: 47.6, t: "The slope of the line", d: "The larger the internal resistance, the faster the terminal voltage drops: r = (U₁ − U₂)/(I₂ − I₁).", k: ["lin"] },
        { x: 83.3, y: 78.8, t: "Short circuit", d: "When U = 0, the current is the short-circuit current: Isc = ℰ/r.", k: ["sc"] }
      ] },
    { t: "sim", nume: "circuitIntreg" },
    { t: "p", h: `<b>Power and efficiency.</b> The power developed in the external circuit is ${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = ${fr(`${q("emf")}<sup>2</sup>${q("Rr")}`, `(${q("Rr")} + ${q("rin")})<sup>2</sup>`)}. It is maximum when the external resistance equals the internal one (${q("Rr")} = ${q("rin")}): ${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}. The <b>efficiency</b> of the circuit is the ratio of the useful power in the external circuit to the total power of the source: ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.` },
    { t: "fig", id: "foto-grafic-p", foto: "img/t41-fond.webp", alt: "The power has a maximum when R equals r, and the efficiency grows with R", cap: "The power in the external circuit and the efficiency as functions of the external resistance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 26.5, t: "Maximum power", d: "It is reached for R = r. In this case the efficiency is only 50 %: half of the energy is lost in the source.", k: ["max"] },
        { x: 47.6, y: 52.9, t: "Useful power", d: "For a large R the current is small and the power decreases again.", k: ["p"] },
        { x: 64.0, y: 27.1, t: "Efficiency", d: "It grows with R and approaches 100 % when R ≫ r. That is why loads have a resistance much larger than that of the source.", k: ["eta"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: the source and the resistor", enunt: "A source with ℰ = 12&nbsp;V and r = 1&nbsp;Ω powers a 5&nbsp;Ω resistor. Find the current, the terminal voltage of the source, the power in the resistor and the efficiency of the circuit.",
      seDa: [`${q("emf")} = 12&nbsp;V`, `${q("rin")} = 1${O}`, `${q("Rr")} = 5${O}`], si: ["the data are in SI units"],
      pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("12&nbsp;V", `6${O}`)} = 2&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 2 × 5 = 10&nbsp;V (check: ℰ − Ir = 12 − 2 = 10&nbsp;V)`, `${q("P")} = ${q("I")}${q("U")} = 2 × 10 = 20&nbsp;W`, `${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)} = ${fr("5", "6")} ≈ 0.833 = 83.3&nbsp;%`],
      r: `${q("I")} = 2&nbsp;A; ${q("U")} = 10&nbsp;V; ${q("P")} = 20&nbsp;W; ${q("eta")} ≈ 83.3&nbsp;%` },
    { t: "ext", titlu: "For the curious", h: "A car battery has an internal resistance of only a few hundredths of an ohm. When the engine starts it delivers a current of 150–200&nbsp;A and the terminal voltage drops noticeably: that is why the headlights dim for a moment when the starter turns." },
    { t: "p", uz: 1, h: `<b>From everyday life: the power and current of home appliances (at 220&nbsp;V)</b> <table class="tab"><tr><th>Appliance</th><th>Power</th><th>Current</th><th>Energy in one hour</th></tr><tr><td>LED bulb</td><td>10&nbsp;W</td><td>0.05&nbsp;A</td><td>0.01&nbsp;kW·h</td></tr><tr><td>Television</td><td>110&nbsp;W</td><td>0.5&nbsp;A</td><td>0.11&nbsp;kW·h</td></tr><tr><td>Hot plate</td><td>1100&nbsp;W</td><td>5&nbsp;A</td><td>1.1&nbsp;kW·h</td></tr><tr><td>Kettle</td><td>2200&nbsp;W</td><td>10&nbsp;A</td><td>2.2&nbsp;kW·h</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the overloaded extension lead", enunt: `An extension lead is marked “maximum 10&nbsp;A”. A 2200&nbsp;W kettle and an 1100&nbsp;W electric heater are plugged into it. The voltage is 220&nbsp;V. Can the lead cope?`,
      seDa: [`<i>P</i><sub>1</sub> = 2200&nbsp;W`, `<i>P</i><sub>2</sub> = 1100&nbsp;W`, `${q("U")} = 220&nbsp;V`], si: [`the data are in SI units`],
      pasi: [`The appliances are in parallel, so they have the same voltage and their currents add up.`, `<i>I</i><sub>1</sub> = ${fr(`<i>P</i><sub>1</sub>`, `${q("U")}`)} = ${fr(`2200`, `220`)}&nbsp;A = 10&nbsp;A; <i>I</i><sub>2</sub> = ${fr(`<i>P</i><sub>2</sub>`, `${q("U")}`)} = ${fr(`1100`, `220`)}&nbsp;A = 5&nbsp;A`, `${q("I")} = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> = 15&nbsp;A > 10&nbsp;A`, `The heat released grows with the square of the current: (15 : 10)² = 2.25 times more than at the limit. The insulation can melt and catch fire.`], r: `no, the current would be 15&nbsp;A` },
    { t: "exemplu", titlu: "Solved problem: what the tea costs", enunt: `A 2200&nbsp;W kettle runs for 6&nbsp;minutes a day. How much energy does it use in 30 days and what does it cost if 1&nbsp;kW·h costs 4&nbsp;lei? (The price is chosen for the calculation; you will find the real one on your bill.)`,
      seDa: [`${q("P")} = 2200&nbsp;W`, `${q("t")} = 30 × 6&nbsp;min = 180&nbsp;min`], si: [`${q("t")} = 10&nbsp;800&nbsp;s`],
      pasi: [`${q("Lc")} = ${q("P")}${q("t")} = 2200 × 10&nbsp;800&nbsp;J = 23&nbsp;760&nbsp;000&nbsp;J`, `In kilowatt-hours: ${q("Lc")} = 2.2&nbsp;kW × 3&nbsp;h = 6.6&nbsp;kW·h`, `Cost: 6.6 × 4 = 26.4&nbsp;lei`], r: `${q("Lc")} ≈ 23.8&nbsp;MJ = 6.6&nbsp;kW·h; 26.4&nbsp;lei` },
    { t: "exemplu", titlu: "Solved problem: why the cable heats up", enunt: `A 25&nbsp;m extension lead has two copper wires, each with a cross-section of 1.5&nbsp;mm². A current of 10&nbsp;A passes through it. Find the resistance of the wires, the voltage lost along them and the power released as heat (${q("rho")} = 1.7·10<sup>−8</sup>&nbsp;Ω·m).`,
      seDa: [`${q("lf")} = 2 × 25&nbsp;m = 50&nbsp;m`, `${q("Sf")} = 1.5&nbsp;mm²`, `${q("I")} = 10&nbsp;A`], si: [`${q("Sf")} = 1.5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`${q("Rr")} = ${q("rho")}${fr(`${q("lf")}`, `${q("Sf")}`)} = 1.7·10<sup>−8</sup> × ${fr(`50`, `1.5·10<sup>−6</sup>`)}&nbsp;Ω ≈ 0.57&nbsp;Ω`, `<i>U</i><sub>1</sub> = ${q("I")}${q("Rr")} = 10 × 0.57&nbsp;V = 5.7&nbsp;V`, `${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = 100 × 0.57&nbsp;W = 57&nbsp;W`, `When the lead is wound on its reel the heat cannot escape. That is why it must be fully unwound for powerful appliances.`], r: `${q("Rr")} ≈ 0.57&nbsp;Ω; <i>U</i><sub>1</sub> ≈ 5.7&nbsp;V; ${q("P")} ≈ 57&nbsp;W` },
    { t: "exemplu", titlu: "Solved problem: starting a car", enunt: `A car battery has an electromotive force of 12.6&nbsp;V and an internal resistance of 0.02&nbsp;Ω. When starting the engine it supplies a current of 150&nbsp;A. What voltage is left at its terminals? What current would flow in a short circuit?`,
      seDa: [`${q("emf")} = 12.6&nbsp;V`, `${q("rin")} = 0.02&nbsp;Ω`, `${q("I")} = 150&nbsp;A`], si: [`the data are in SI units`],
      pasi: [`${q("U")} = ${q("emf")} − ${q("I")}${q("rin")} = 12.6 − 150 × 0.02 = 9.6&nbsp;V`, `${q("Isc")} = ${fr(`${q("emf")}`, `${q("rin")}`)} = ${fr(`12.6`, `0.02`)}&nbsp;A = 630&nbsp;A`, `Such a current melts a metal spanner. That is why the battery terminals must never be joined by a metal object.`], r: `${q("U")} = 9.6&nbsp;V; ${q("Isc")} = 630&nbsp;A` },
    { t: "ret", titlu: "Remember", h: `<p>${q("I")} = ${fr(q("U"), q("Rr"))}; ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}. In series: ${q("Rsr")} = ${q("R1")} + ${q("R2")} + …; in parallel: 1/${q("Rpl")} = 1/${q("R1")} + 1/${q("R2")} + …</p><p>${q("Lc")} = ${q("I")}${q("U")}${q("t")}; ${q("P")} = ${q("I")}${q("U")}; ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}.</p><p>${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}; ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}; ${q("Isc")} = ${fr(q("emf"), q("rin"))}; ${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}; ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.</p>` },
    { t: "marimi", lista: ["I", "U", "Rr", "rho", "lf", "Sf", "Rsr", "Rpl", "Lc", "P", "Qj", "emf", "rin", "ui", "Isc", "Pmax", "eta"] },
    { t: "concepte", lista: ["homogeneous section", "Ohm's law for a section of a circuit", "electric resistance", "resistivity", "resistor", "series connection", "parallel connection", "equivalent resistance", "work of the current", "power of the current", "Joule's law", "Ohm's law for the complete circuit", "internal resistance", "short circuit", "efficiency of the circuit"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The voltage across a resistor has increased 3 times. How has the current through it changed?", opt: ["It increased 3 times", "It decreased 3 times", "It increased 9 times", "It did not change"], c: 0, ex: "The resistance stays the same, and I = U/R grows in proportion to U." },
    { id: "q2", tip: "af", text: "The resistance of a conductor depends on the voltage across its ends.", c: false, ex: "False. The resistance depends on the substance, the dimensions of the conductor and the temperature: R = ρl/S." },
    { id: "q3", tip: "unic", text: "A wire with the resistance R is cut into two equal halves, which are then connected in parallel. What is the resistance of the combination?", opt: ["R/2", "R/4", "2R", "R"], c: 1, ex: "Each half has R/2, and two equal resistances in parallel give (R/2)/2 = R/4." },
    { id: "q4", tip: "mult", text: "What is true for resistors connected in series?", opt: ["The current is the same through all the resistors", "The voltages across the resistors add up", "The equivalent resistance is larger than each resistance", "The voltage is the same across all the resistors"], c: [0, 1, 2], ex: "The voltage is the same in a parallel connection, not in a series one." },
    { id: "q5", tip: "comp", text: "Three 6&nbsp;Ω resistors connected in parallel have an equivalent resistance of ___ Ω.", num: true, c: [2], ex: "For n identical resistors in parallel: Rp = R/n = 6/3 = 2&nbsp;Ω." },
    { id: "q6", tip: "unic", text: "How many joules is 1&nbsp;kW·h equal to?", opt: ["1000&nbsp;J", "3600&nbsp;J", s("3.6", 6, "J"), s("3.6", 5, "J")], c: 2, ex: `1&nbsp;kW·h = 1000&nbsp;W × 3600&nbsp;s = 3.6${p10(6)}&nbsp;J.` },
    { id: "q7", tip: "unic", text: "When is the power delivered by the source to the external circuit maximum?", opt: ["When R = 0", "When R = r", "When R is very large", "The power does not depend on R"], c: 1, ex: "Pmax = ℰ²/(4r) is reached for R = r; the efficiency is then 50 %." },
    { id: "q8", tip: "af", text: "The short-circuit current is calculated with the formula Isc = ℰ/r.", c: true, ex: "True: in a short circuit R ≈ 0, so I = ℰ/(0 + r)." },
    { id: "q9", tip: "pot", text: "Match each law with its formula.", st: ["Ohm's law for a section of a circuit", "Joule's law", "Ohm's law for the complete circuit", "Resistance of a conductor"], dr: ["R = ρl/S", "I = ℰ/(R + r)", "I = U/R", "Q = I²Rt"], c: [2, 3, 1, 0], ex: "Each formula expresses one of the laws studied in this topic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The voltage across a 20&nbsp;Ω resistor is 4.8&nbsp;V. Find the current through the resistor.",
      cer: [{ l: q("I"), u: "A", v: 0.24 }], indiciu: "Apply Ohm's law for a section of a circuit.",
      rez: { seDa: [`${q("Rr")} = 20${O}`, `${q("U")} = 4.8&nbsp;V`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4.8&nbsp;V", `20${O}`)} = 0.24&nbsp;A`], r: `${q("I")} = 0.24&nbsp;A` } },
    { id: "p2", nivel: 1, text: "Find the resistance of a copper wire 50&nbsp;m long with a cross-sectional area of 1&nbsp;mm² (ρ = 1.7·10⁻⁸&nbsp;Ω·m).",
      cer: [{ l: q("Rr"), u: "Ω", v: 0.85 }], indiciu: "Convert square millimetres into square metres: 1&nbsp;mm² = 10⁻⁶&nbsp;m².",
      rez: { seDa: [`${q("lf")} = 50&nbsp;m`, `${q("Sf")} = 1&nbsp;mm²`, `${q("rho")} = ${s("1.7", -8, "Ω·m")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = 1.7${p10(-8)} × ${fr("50", `10<sup>−6</sup>`)}${O} = 0.85${O}`], r: `${q("Rr")} = 0.85${O}` } },
    { id: "p3", nivel: 2, text: "Resistors of 6&nbsp;Ω and 12&nbsp;Ω are connected in parallel to a voltage of 12&nbsp;V. Find the equivalent resistance, the total current and the current through the 6&nbsp;Ω resistor.",
      cer: [{ l: q("Rpl"), u: "Ω", v: 4 }, { l: q("I"), u: "A", v: 3 }, { l: q("I1"), u: "A", v: 2 }], indiciu: "For two resistors in parallel: Rp = R₁R₂/(R₁ + R₂). The voltage is the same across both.",
      rez: { seDa: [`${q("R1")} = 6${O}`, `${q("R2")} = 12${O}`, `${q("U")} = 12&nbsp;V`], si: ["the data are in SI units"], pasi: [`${q("Rpl")} = ${fr(`${q("R1")}${q("R2")}`, `${q("R1")} + ${q("R2")}`)} = ${fr("6 × 12", "18")}${O} = 4${O}`, `${q("I")} = ${fr(q("U"), q("Rpl"))} = ${fr("12", "4")}&nbsp;A = 3&nbsp;A`, `${q("I1")} = ${fr(q("U"), q("R1"))} = ${fr("12", "6")}&nbsp;A = 2&nbsp;A (and through the second: 1&nbsp;A)`], r: `${q("Rpl")} = 4${O}; ${q("I")} = 3&nbsp;A; ${q("I1")} = 2&nbsp;A` } },
    { id: "p4", nivel: 2, text: "A hot plate has a power of 1100&nbsp;W at a voltage of 220&nbsp;V. Find the current, the resistance of the coil and the heat released in 10&nbsp;min.",
      cer: [{ l: q("I"), u: "A", v: 5 }, { l: q("Rr"), u: "Ω", v: 44 }, { l: q("Qj"), u: "kJ", v: 660 }], indiciu: "I = P/U; R = U/I; Q = Pt.",
      rez: { seDa: [`${q("P")} = 1100&nbsp;W`, `${q("U")} = 220&nbsp;V`, `${q("t")} = 10&nbsp;min`], si: [`${q("t")} = 600&nbsp;s`], pasi: [`${q("I")} = ${fr(q("P"), q("U"))} = ${fr("1100", "220")}&nbsp;A = 5&nbsp;A`, `${q("Rr")} = ${fr(q("U"), q("I"))} = ${fr("220", "5")}${O} = 44${O}`, `${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} = 25 × 44 × 600&nbsp;J = 660&nbsp;000&nbsp;J = 660&nbsp;kJ`], r: `${q("I")} = 5&nbsp;A; ${q("Rr")} = 44${O}; ${q("Qj")} = 660&nbsp;kJ` } },
    { id: "p5", nivel: 2, text: "A source with an emf of 4.5&nbsp;V and an internal resistance of 0.5&nbsp;Ω powers a bulb with a resistance of 8.5&nbsp;Ω. Find the current and the terminal voltage of the source.",
      cer: [{ l: q("I"), u: "A", v: 0.5 }, { l: q("U"), u: "V", v: 4.25 }], indiciu: "Apply Ohm's law for the complete circuit, then U = IR.",
      rez: { seDa: [`${q("emf")} = 4.5&nbsp;V`, `${q("rin")} = 0.5${O}`, `${q("Rr")} = 8.5${O}`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("4.5", "8.5 + 0.5")}&nbsp;A = 0.5&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 0.5 × 8.5 = 4.25&nbsp;V`], r: `${q("I")} = 0.5&nbsp;A; ${q("U")} = 4.25&nbsp;V` } },
    { id: "p6", nivel: 3, text: "When a 4&nbsp;Ω resistor is connected to a source, the current is 1&nbsp;A, and when the resistor is replaced with a 9&nbsp;Ω one, the current becomes 0.5&nbsp;A. Find the emf, the internal resistance and the short-circuit current.",
      cer: [{ l: q("emf"), u: "V", v: 5 }, { l: q("rin"), u: "Ω", v: 1 }, { l: q("Isc"), u: "A", v: 5 }], indiciu: "Write Ohm's law for the complete circuit in both cases and set the expressions for ℰ equal.",
      rez: { seDa: [`${q("R1")} = 4${O}; ${q("I1")} = 1&nbsp;A`, `${q("R2")} = 9${O}; ${q("I2")} = 0.5&nbsp;A`], si: ["the data are in SI units"], pasi: [`${q("emf")} = ${q("I1")}(${q("R1")} + ${q("rin")}) = ${q("I2")}(${q("R2")} + ${q("rin")})`, `1 × (4 + r) = 0.5 × (9 + r) ⇒ 4 + r = 4.5 + 0.5r ⇒ 0.5r = 0.5 ⇒ ${q("rin")} = 1${O}`, `${q("emf")} = 1 × (4 + 1) = 5&nbsp;V; &nbsp; ${q("Isc")} = ${fr(q("emf"), q("rin"))} = 5&nbsp;A`], r: `${q("emf")} = 5&nbsp;V; ${q("rin")} = 1${O}; ${q("Isc")} = 5&nbsp;A` } }
  ]
};

/* ===================== 5.3 ===================== */
T["5-3"] = {
  intro: "The scales in a shop, the thermometer at the pharmacy, the stopwatch in PE class: more and more measuring instruments show the digits directly. In physics the most used one is the digital multimeter. You find out what advantages digital instruments have and which rules you must follow to measure correctly without damaging the instrument.",
  invata: [
    { t: "fig", id: "foto-digitale", foto: "img/t53-aparate.webp", alt: "A kitchen scale, a medical thermometer, a stopwatch and a blood pressure monitor, all with displays", cap: "Digital instruments in everyday life (illustrative image, the values are examples). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13.4, y: 46.3, t: "The scale", d: "It shows the mass in grams. The usual resolution is 1&nbsp;g.", k: ["a"] },
        { x: 41.1, y: 62.2, t: "The thermometer", d: "A sensor in the tip changes its resistance with temperature and an electronic circuit works out the temperature.", k: ["a"] },
        { x: 51.3, y: 62.2, t: "The stopwatch", d: "It shows hundredths of a second, but the finger that presses it is 0.1–0.2&nbsp;s late. Many digits do not always mean high accuracy.", k: ["a"] },
        { x: 75.1, y: 68.8, t: "The blood pressure monitor", d: "It shows the highest and lowest blood pressure and the pulse.", k: ["a"] }
      ] },
    { t: "p", h: `<b>Digital</b> instruments automatically turn the measured value, which changes continuously, into a number shown on the screen. The result goes into the instrument's memory, and an electronic unit decides which digit to light up and where on the screen.` },
    { t: "fig", id: "foto-ac", foto: "img/t53-ac.webp", alt: "An old needle voltmeter and a digital multimeter side by side", cap: "The same voltage read on a needle instrument and on a digital one (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 52.9, t: "The needle instrument", d: "You have to read the position of the needle between two marks. Here you can only say “about 6.4&nbsp;V”.", k: ["ac"] },
        { x: 63.2, y: 44.3, t: "The digital instrument", d: "It shows 6.42&nbsp;V directly. There are no reading errors.", k: ["dig"] },
        { x: 26.2, y: 51.9, t: "Parallax", d: "If you look at the needle from the side, you see it at another place on the scale. That is why some instruments have a mirror under the scale: you read when the needle covers its image.", k: ["p"] }
      ] },
    { t: "def", titlu: "Advantages of digital instruments", h: `<p>1) <b>Reading is objective and convenient</b>: the instrument has no scale, so reading and parallax errors disappear.</p><p>2) <b>The precision is high</b> and grows with the number of digits shown.</p><p>3) <b>Measuring is fast</b>, up to hundreds of measurements per second.</p><p>4) The results can be <b>sent over a distance</b> and to a computer, where they are processed with special programs.</p>` },
    { t: "p", h: `The digital <b>multimeter</b> measures direct and alternating voltage and current, resistance and sometimes capacitance; it can test diodes and beeps when a circuit is unbroken. With a <b>rotary switch</b> you choose the quantity measured and the <b>range</b>, that is, the largest value the instrument can measure in that position.` },
    { t: "fig", id: "foto-multimetru", foto: "img/t53-multimetru.webp", alt: "A yellow digital multimeter with a display, a rotary switch and three sockets; connected as an ammeter on the left and as a voltmeter on the right", cap: "The digital multimeter and how it is connected in a circuit. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40.6, y: 26.5, t: "The screen", d: "It shows the measured value. The digit “1” on the left means the value exceeds the chosen range, and the “−” sign means the probes are connected the wrong way round.", k: ["ecr"] },
        { x: 43.5, y: 64.8, t: "The switch", d: "It selects the quantity (V⎓ direct voltage, V~ alternating voltage, A⎓ current, Ω resistance) and the measuring range. OFF switches the instrument off.", k: ["com"] },
        { x: 50.0, y: 84.7, t: "The sockets", d: "The black probe goes into the COM socket, the red one into the VΩmA socket. For large currents the red probe is moved to the 10A socket.", k: ["borne"] },
        { x: 6.0, y: 23.8, t: "As an ammeter", d: "The multimeter is connected in series, after the circuit has been broken at that point.", k: ["a"] },
        { x: 89.3, y: 7.9, t: "As a voltmeter", d: "The multimeter is connected in parallel with the section of the circuit across which you measure the voltage.", k: ["v"] }
      ] },
    { t: "def", titlu: "Rules for measuring voltage", h: `<p>1) Choose the direct (V⎓) or alternating (V~) voltage sector.</p><p>2) If you do not know how large the voltage is, start with the <b>largest range</b> and then go down to the right one.</p><p>3) Connect the probes <b>in parallel</b> with the section of the circuit. For direct voltage respect the polarity: otherwise a minus sign appears on the screen.</p><p><b>Do not touch the metal parts of the probes</b> and check that their insulation is not damaged.</p>` },
    { t: "fig", id: "foto-bat-masura", foto: "img/t53-baterie.webp", alt: "Two hands touching the ends of a battery with probes", cap: "Measuring the voltage of a battery (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 31.1, t: "The red probe", d: "It touches the positive terminal.", k: ["r"] },
        { x: 81.1, y: 24.5, t: "The black probe", d: "It touches the negative terminal. If you swap them, a minus sign appears on the display.", k: ["n"] },
        { x: 21.6, y: 45.6, t: "The fingers", d: "They stay on the plastic part, behind the collar. Never touch the metal tip, especially at high voltages.", k: ["dg"] },
        { x: 38.3, y: 9.5, t: "The display", d: "A new 1.5&nbsp;V battery usually shows a little more, about 1.6&nbsp;V.", k: ["ecr"] }
      ] },
    { t: "def", titlu: "Rules for measuring current", h: `<p>1) Choose the A⎓ or A~ sector and the largest range if you do not know the value of the current.</p><p>2) Break the circuit and connect the multimeter <b>in series</b> with the load.</p><p><b>Never connect the multimeter in ammeter mode directly to the terminals of a battery or to a socket</b>: its resistance is very small and a short circuit occurs.</p>` },
    { t: "def", titlu: "Rules for measuring resistance", h: `<p>1) Choose the Ω sector and the range that contains the approximate value of the resistance; if the screen shows “1”, move to a larger range.</p><p>2) <b>Disconnect the source</b> of the circuit and free one end of the resistor, so that the other elements do not affect the result.</p><p>3) Do not touch both probes and the ends of the resistor with your fingers at the same time: the instrument would measure the parallel combination of the resistor and your body.</p>` },
    { t: "fig", id: "foto-rez-masura", foto: "img/t53-rezistor.webp", alt: "A resistor with coloured bands touched at its ends by two probes", cap: "Measuring a resistor taken out of the circuit (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.9, y: 39.7, t: "The coloured bands", d: "Brown = 1, black = 0, red = two zeros: 10 × 100 = 1000&nbsp;Ω. The gold band shows the tolerance, ±5&nbsp;%.", k: ["cod"] },
        { x: 30.5, y: 68.8, t: "The free ends", d: "The resistor is not connected to anything. In a circuit you would also measure the other elements in parallel with it.", k: ["l"] },
        { x: 37.0, y: 13.5, t: "The display", d: "0.998&nbsp;kΩ = 998&nbsp;Ω: the value is within the allowed limits.", k: ["ecr"] }
      ] },
    { t: "sim", nume: "multimetru" },
    { t: "stop", q: "You want to measure the voltage of a battery marked 1.5&nbsp;V. The multimeter has the ranges 200&nbsp;mV, 2&nbsp;V, 20&nbsp;V and 200&nbsp;V. Which range do you choose?",
      opt: ["200&nbsp;mV", "2&nbsp;V", "20&nbsp;V", "200&nbsp;V"], c: 1,
      ex: "The 2&nbsp;V range contains the value 1.5&nbsp;V and gives the most digits after the decimal point, that is, the highest precision.",
      indiciu: "Choose the smallest range that is still larger than the measured value." },
    { t: "p", h: `The <b>resolution</b> of a digital instrument is the smallest change of the value it can show: one unit of the last digit. For example, on the 20&nbsp;V range a four-digit multimeter shows 12.48&nbsp;V, and the resolution is 0.01&nbsp;V. The manufacturer gives the instrument's error as ±(a&nbsp;% of the reading + n units of the last digit).` },
    { t: "exemplu", titlu: "Solved problem: the error of the multimeter", enunt: "On the 20&nbsp;V range the multimeter shows 12.48&nbsp;V. Its manual says the error is ±(0.5&nbsp;% + 2 digits). Find the absolute error of the measurement and write the result.",
      seDa: ["U = 12.48&nbsp;V", "a = 0.5&nbsp;%", "n = 2; resolution 0.01&nbsp;V"], si: ["the data are in SI units"],
      pasi: ["Percentage part: 0.005 × 12.48&nbsp;V ≈ 0.062&nbsp;V", "The 2 units of the last digit: 2 × 0.01&nbsp;V = 0.02&nbsp;V", "ΔU ≈ 0.062 + 0.02 ≈ 0.08&nbsp;V"], r: "U = (12.48 ± 0.08)&nbsp;V" },
    { t: "ext", titlu: "For the curious", h: "Ordinary school multimeters have three and a half digits: they can show at most 1999 units, so their ranges are 200&nbsp;mV, 2&nbsp;V, 20&nbsp;V, 200&nbsp;V. The internal resistance of a multimeter in voltmeter mode is about 10&nbsp;MΩ, and in ammeter mode a few ohms or even less on the large ranges." },
    { t: "p", uz: 1, h: `<b>From everyday life: digital instruments and their resolution</b> <table class="tab"><tr><th>Instrument</th><th>What it measures</th><th>Usual resolution</th></tr><tr><td>Kitchen scale</td><td>mass</td><td>1&nbsp;g</td></tr><tr><td>Medical thermometer</td><td>temperature</td><td>0.1&nbsp;°C</td></tr><tr><td>Stopwatch</td><td>time</td><td>0.01&nbsp;s</td></tr><tr><td>Blood pressure monitor</td><td>blood pressure</td><td>1&nbsp;mmHg</td></tr><tr><td>Multimeter on the 20&nbsp;V range</td><td>voltage</td><td>0.01&nbsp;V</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: why the range matters", enunt: `The voltage of the same battery is measured on two ranges: on 2&nbsp;V the multimeter shows 1.523&nbsp;V and on 200&nbsp;V it shows 1.5&nbsp;V. The error of the device is ±(0.5&nbsp;% + 2 digits). Compare the errors of the two measurements.`,
      seDa: [`<i>U</i><sub>1</sub> = 1.523&nbsp;V`, `<i>U</i><sub>2</sub> = 1.5&nbsp;V`], si: [`the data are in SI units`],
      pasi: [`On the 2&nbsp;V range the resolution is 0.001&nbsp;V: Δ<i>U</i><sub>1</sub> = 0.005 × 1.523 + 2 × 0.001 ≈ 0.01&nbsp;V`, `On the 200&nbsp;V range the resolution is 0.1&nbsp;V: Δ<i>U</i><sub>2</sub> = 0.005 × 1.5 + 2 × 0.1 ≈ 0.2&nbsp;V`, `The error is about 20 times larger on the unsuitable range.`], r: `<i>U</i><sub>1</sub> = (1.52 ± 0.01)&nbsp;V; <i>U</i><sub>2</sub> = (1.5 ± 0.2)&nbsp;V` },
    { t: "exemplu", titlu: "Solved problem: testing an old battery", enunt: `A multimeter shows 1.50&nbsp;V at the terminals of a battery. When a 10&nbsp;Ω resistor is connected to the battery, it shows 1.25&nbsp;V. What is the internal resistance of the battery? (Neglect the current through the voltmeter.)`,
      seDa: [`${q("emf")} = 1.50&nbsp;V`, `${q("U")} = 1.25&nbsp;V`, `${q("Rr")} = 10&nbsp;Ω`], si: [`the data are in SI units`],
      pasi: [`With no load the voltmeter shows practically the electromotive force: ${q("emf")} = 1.50&nbsp;V.`, `${q("I")} = ${fr(`${q("U")}`, `${q("Rr")}`)} = ${fr(`1.25`, `10`)}&nbsp;A = 0.125&nbsp;A`, `<i>r</i> = ${fr(`${q("emf")} − ${q("U")}`, `${q("I")}`)} = ${fr(`0.25`, `0.125`)}&nbsp;Ω = 2&nbsp;Ω`, `A new battery has an internal resistance of a few tenths of an ohm. That is why a battery is tested with a load connected, not without one.`], r: `<i>r</i> = 2&nbsp;Ω` },
    { t: "exemplu", titlu: "Solved problem: is the resistor good?", enunt: `The coloured bands of a resistor are brown, black, red and gold, that is 10 × 100&nbsp;Ω with a tolerance of ±5&nbsp;%. On the 2&nbsp;kΩ range the multimeter shows 0.998. Is the resistor good?`,
      seDa: [`<i>R</i><sub>n</sub> = 1000&nbsp;Ω`, `tolerance ±5&nbsp;%`, `<i>R</i><sub>m</sub> = 0.998&nbsp;kΩ`], si: [`<i>R</i><sub>m</sub> = 998&nbsp;Ω`],
      pasi: [`Allowed deviation: 0.05 × 1000&nbsp;Ω = 50&nbsp;Ω, so the resistance can be between 950&nbsp;Ω and 1050&nbsp;Ω.`, `Actual deviation: 1000 − 998 = 2&nbsp;Ω, that is 0.2&nbsp;%.`], r: `yes, the deviation is only 0.2&nbsp;%` },
    { t: "ret", titlu: "Remember", h: "<p>The ammeter is connected in series, the voltmeter in parallel. Start with the largest range, then choose the smallest one that contains the value. Resistance is measured with the source disconnected.</p><p>Black probe in COM, red one in VΩmA (or in 10A for large currents). “1” on the screen means the range is exceeded, “−” means reversed polarity.</p>" },
    { t: "marimi", lista: ["U", "I", "Rr", "RA", "RV"] },
    { t: "concepte", lista: ["digital instrument", "multimeter", "rotary switch", "measuring range", "COM socket", "resolution"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Into which socket of the multimeter does the black probe go?", opt: ["10A", "COM", "VΩmA", "Into any"], c: 1, ex: "The black probe always goes into the common COM socket." },
    { id: "q2", tip: "af", text: "When measuring current, the multimeter is connected in parallel with the load.", c: false, ex: "False. As an ammeter the multimeter is connected in series; connected in parallel it would short-circuit the load." },
    { id: "q3", tip: "unic", text: "You do not know how large the voltage you are measuring is. Which range do you start with?", opt: ["The smallest", "The middle one", "The largest", "It does not matter"], c: 2, ex: "You start with the largest range so as not to overload the instrument, then go down to the right one." },
    { id: "q4", tip: "unic", text: "The multimeter screen shows only the digit “1” on the left. What does this mean?", opt: ["The measured value is 1", "The value exceeds the chosen range", "The multimeter's battery is flat", "The probes are connected the wrong way round"], c: 1, ex: "You must move to a larger range." },
    { id: "q5", tip: "af", text: "The resistance of a resistor in a circuit is measured after the source has been disconnected.", c: true, ex: "True. Otherwise the current of the source distorts the result and can damage the instrument." },
    { id: "q6", tip: "mult", text: "What are the advantages of digital measuring instruments?", opt: ["Objective reading, with no errors in reading a scale", "High precision", "High speed and sending data to a computer", "They need no power supply"], c: [0, 1, 2], ex: "Digital instruments need a power supply, usually a battery." },
    { id: "q7", tip: "unic", text: "When measuring a direct voltage the screen shows “−4.52”. What has happened?", opt: ["The voltage is alternating", "The probes are connected the wrong way round", "The range is too small", "The resistor has burnt out"], c: 1, ex: "The value is correct, only the polarity of the probes is reversed: the voltage is 4.52&nbsp;V." },
    { id: "q8", tip: "comp", text: "The voltmeter is connected in ___ with the section of the circuit across which you measure the voltage.", c: ["parallel"], ex: "In parallel: the voltmeter has the same voltage as the section studied." },
    { id: "q9", tip: "pot", text: "Match each measured quantity with the sign on the multimeter switch.", st: ["Direct voltage", "Alternating voltage", "Direct current", "Resistance"], dr: ["Ω", "A⎓", "V~", "V⎓"], c: [3, 2, 1, 0], ex: "The straight line (⎓) means direct current, the wave (~) alternating current." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "On the 2&nbsp;V range the multimeter shows 1.523. What is the resolution of the instrument on this range, in millivolts?",
      cer: [{ l: "resolution", u: "mV", v: 1 }], indiciu: "The resolution is one unit of the last digit shown.",
      rez: { seDa: ["U = 1.523&nbsp;V"], si: ["1&nbsp;mV = 0.001&nbsp;V"], pasi: ["The last digit stands for thousandths of a volt, so the smallest change shown is 0.001&nbsp;V = 1&nbsp;mV."], r: "The resolution is 1&nbsp;mV" } },
    { id: "p2", nivel: 1, text: "On the 200&nbsp;mA range the multimeter shows 45.6. Write the current in amperes.",
      cer: [{ l: q("I"), u: "A", v: 0.0456 }], indiciu: "1&nbsp;mA = 0.001&nbsp;A.",
      rez: { seDa: [`${q("I")} = 45.6&nbsp;mA`], si: [`${q("I")} = 45.6 × 0.001&nbsp;A`], pasi: [`${q("I")} = 0.0456&nbsp;A`], r: `${q("I")} = 0.0456&nbsp;A` } },
    { id: "p3", nivel: 2, text: "A voltmeter shows 4.50&nbsp;V across a 150&nbsp;Ω resistor. What current flows through the resistor, in milliamperes, and which of the ranges 20&nbsp;mA, 200&nbsp;mA and 10&nbsp;A is best for measuring it?",
      cer: [{ l: q("I"), u: "mA", v: 30 }], indiciu: "I = U/R; choose the smallest range that contains the value.",
      rez: { seDa: [`${q("Rr")} = 150${O}`, `${q("U")} = 4.5&nbsp;V`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4.5", "150")}&nbsp;A = 0.03&nbsp;A = 30&nbsp;mA`, "The 20&nbsp;mA range is exceeded, so the 200&nbsp;mA range is chosen."], r: `${q("I")} = 30&nbsp;mA; the 200&nbsp;mA range` } },
    { id: "p4", nivel: 2, text: "On the 20&nbsp;V range the multimeter shows 9.36&nbsp;V. The instrument's error is ±(0.8&nbsp;% + 3 digits). Find the absolute error of the measurement.",
      cer: [{ l: "ΔU", u: "V", v: 0.105, tol: 0.06 }], indiciu: "Add the percentage part of the reading to 3 units of the last digit (0.01&nbsp;V).",
      rez: { seDa: ["U = 9.36&nbsp;V", "a = 0.8&nbsp;%; n = 3"], si: ["resolution: 0.01&nbsp;V"], pasi: ["0.008 × 9.36&nbsp;V ≈ 0.075&nbsp;V", "3 × 0.01&nbsp;V = 0.03&nbsp;V", "ΔU ≈ 0.075 + 0.03 ≈ 0.105&nbsp;V ≈ 0.1&nbsp;V"], r: "U = (9.36 ± 0.11)&nbsp;V" } },
    { id: "p5", nivel: 2, text: "On the 2&nbsp;kΩ range the multimeter shows 0.470 when measuring a resistor. What is its resistance and what current will flow through it at a voltage of 9&nbsp;V?",
      cer: [{ l: q("Rr"), u: "Ω", v: 470 }, { l: q("I"), u: "mA", v: 19.15, tol: 0.02 }], indiciu: "On the 2&nbsp;kΩ range the reading is in kilohms.",
      rez: { seDa: [`${q("Rr")} = 0.470&nbsp;kΩ`, `${q("U")} = 9&nbsp;V`], si: [`${q("Rr")} = 470${O}`], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("9", "470")}&nbsp;A ≈ 0.0191&nbsp;A ≈ 19.1&nbsp;mA`], r: `${q("Rr")} = 470${O}; ${q("I")} ≈ 19.1&nbsp;mA` } },
    { id: "p6", nivel: 3, text: "A student measures a 47&nbsp;kΩ resistor while pressing both probes to its ends with his fingers. The resistance of the body between the hands is about 100&nbsp;kΩ. What does the multimeter show?",
      cer: [{ l: q("Rr") + "′", u: "kΩ", v: 31.97, tol: 0.02 }], indiciu: "The resistor and the body form a parallel combination.",
      rez: { seDa: [`${q("Rr")} = 47&nbsp;kΩ`, `${sb("R", "c")} = 100&nbsp;kΩ`], si: ["the resistances can be left in kΩ"], pasi: [`${q("Rr")}′ = ${fr(`${q("Rr")}${sb("R", "c")}`, `${q("Rr")} + ${sb("R", "c")}`)} = ${fr("47 × 100", "147")}&nbsp;kΩ ≈ 32&nbsp;kΩ`, "The instrument shows almost a third less than the real resistance."], r: `${q("Rr")}′ ≈ 32&nbsp;kΩ` } }
  ]
};

/* ===================== 5.4 (e) ===================== */
T["5-4"] = {
  intro: "The wiring of a building or the circuit of a phone is not a simple ring: the conductors branch, and sometimes there are several sources in different branches. With two simple rules, Kirchhoff's rules, the currents in any branched circuit can be calculated.",
  invata: [
    { t: "fig", id: "foto-placa54", foto: "img/t54-placa.webp", alt: "A green electronic board with copper tracks, chips and small resistors", cap: "An electronic board is a circuit with hundreds of junctions and branches (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19.7, y: 35.7, t: "The chip", d: "It contains millions of elements joined together.", k: ["a"] },
        { x: 46.1, y: 31.1, t: "The copper tracks", d: "They are the “wires” of the board. A point where at least three tracks meet is a junction.", k: ["a"] },
        { x: 65.5, y: 62.2, t: "The resistors", d: "Each one is in a branch of the circuit. Engineers work out the currents with Kirchhoff's laws, using a computer.", k: ["a"] }
      ] },
    { t: "def", titlu: "Elements of a branched circuit", h: `<p>A <b>junction</b> is a point where at least three conductors meet. A <b>branch</b> is the section of a circuit between two neighbouring junctions; the same current flows through all the elements of a branch. A <b>loop</b> is any closed path made of branches.</p><p>A section of a circuit containing a source is called <b>non-homogeneous</b>. For it the generalised Ohm's law reads ${q("I")}(${q("Rr")} + ${q("rin")}) = φ<sub>A</sub> − φ<sub>B</sub> + ${q("emf")}.</p>` },
    { t: "fig", id: "foto-kirchhoff", foto: "img/t41-fond.webp", alt: "A branched circuit with two sources, three resistors, junctions A and B and two loops", cap: "A branched circuit with two sources: two junctions, three branches, two independent loops. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.9, y: 11.4, t: "Junction A", d: "The currents I₁ and I₃ enter junction A and the current I₂ leaves it: I₁ + I₃ = I₂. The equation for junction B is the same, so it brings no new information.", k: ["nod"] },
        { x: 24.6, y: 78.8, t: "The branches", d: "There are three branches between junctions A and B: with the source ℰ₁ and the resistor R₁, with the resistor R₂, and with the source ℰ₂ and the resistor R₃.", k: ["ram"] },
        { x: 34.7, y: 68.8, t: "The loops", d: "Loops I and II are traversed clockwise. The direction of traversal is chosen arbitrarily but kept the same around the whole loop.", k: ["och"] },
        { x: 75.1, y: 10.6, t: "The directions of the currents", d: "The directions of the currents are chosen arbitrarily at the start. If a current comes out negative in the calculation, the real current flows the opposite way.", k: ["i"] }
      ] },
    { t: "def", titlu: "Kirchhoff's first rule", h: `<p><b>The algebraic sum of the currents meeting at a junction is zero</b>: Σ${q("I")} = 0. Currents entering the junction are taken with a plus sign, those leaving with a minus sign.</p><p>The rule expresses the law of conservation of electric charge. For a circuit with n junctions it gives n − 1 independent equations.</p>` },
    { t: "fig", id: "foto-rau", foto: "img/t54-rau.webp", alt: "A river seen from above, splitting into two branches around a green island", cap: "A comparison: the river splits around the island and joins again (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.7, y: 29.8, t: "The river splits here", d: "It is like a junction: as much water leaves through the two branches each second as arrives.", k: ["a"] },
        { x: 47.6, y: 63.5, t: "The island", d: "The two branches of the river are like two branches of a circuit. More water flows through the wider one, just as a larger current passes through the branch with the smaller resistance.", k: ["r"] },
        { x: 79.6, y: 75.4, t: "The branches join here", d: "The second junction: the flow is again the same as at the beginning.", k: ["b"] }
      ] },
    { t: "def", titlu: "Kirchhoff's second rule", h: `<p><b>For any loop, the algebraic sum of the products of the currents and the resistances of the branches equals the algebraic sum of the emfs</b> in that loop: Σ${q("I")}${q("Rr")} = Σ${q("emf")}.</p><p>The product IR is taken with a plus sign if the direction of the current coincides with the direction of traversal. ℰ is taken with a plus sign if, while traversing, you go through the source from the negative terminal to the positive one. The rule expresses the law of conservation of energy.</p>` },
    { t: "fig", id: "foto-munte54", foto: "img/t54-munte.webp", alt: "A mountain trail that starts at a hut, climbs to the ridge and comes back down", cap: "A comparison: a closed route in the mountains (illustrative image, the heights are an example). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.5, y: 84, t: "The hut", d: "You start here and come back here. The final height equals the initial one.", k: ["c"] },
        { x: 17.9, y: 39.7, t: "The climb", d: "It is like passing through the source from minus to plus: the potential rises by ℰ.", k: ["sus"] },
        { x: 47.6, y: 22.8, t: "The ridge", d: "The highest point corresponds to the highest potential.", k: ["cr"] },
        { x: 73.3, y: 58.2, t: "The descent", d: "It is like passing through the resistors in the direction of the current: the potential falls by IR. Round the whole loop the rises and falls cancel out.", k: ["jos"] }
      ] },
    { t: "ist", img: "img/savant-kirchhoff.webp", sursa: "Illustrative portrait", titlu: "Gustav Robert Kirchhoff (1824–1887)", h: "German physicist. He formulated the two laws in 1845, while he was still a student. Later, together with the chemist Robert Bunsen, he laid the foundations of spectral analysis and discovered the elements caesium and rubidium." },
    { t: "sim", nume: "kirchhoff" },
    { t: "exemplu", titlu: "Solved problem: the circuit with two sources", enunt: "In the circuit in the figure ℰ₁ = 12&nbsp;V, ℰ₂ = 6&nbsp;V, R₁ = 2&nbsp;Ω, R₂ = 4&nbsp;Ω, R₃ = 2&nbsp;Ω (the internal resistances are included in R₁ and R₃). Find the currents.",
      seDa: [`${sb("ℰ", "1")} = 12&nbsp;V; ${sb("ℰ", "2")} = 6&nbsp;V`, `${q("R1")} = 2${O}; ${q("R2")} = 4${O}; ${sb("R", "3")} = 2${O}`], si: ["the data are in SI units"],
      pasi: [`Junction A: ${q("I1")} + ${sb("I", "3")} = ${q("I2")}`, `Loop I: ${q("I1")}${q("R1")} + ${q("I2")}${q("R2")} = ${sb("ℰ", "1")} ⇒ 2${q("I1")} + 4${q("I2")} = 12`, `Loop II: ${sb("I", "3")}${sb("R", "3")} + ${q("I2")}${q("R2")} = ${sb("ℰ", "2")} ⇒ 2${sb("I", "3")} + 4${q("I2")} = 6`, `Substituting ${q("I2")}: 3${q("I1")} + 2${sb("I", "3")} = 6 and 2${q("I1")} + 3${sb("I", "3")} = 3 ⇒ ${q("I1")} = 2.4&nbsp;A; ${sb("I", "3")} = −0.6&nbsp;A; ${q("I2")} = 1.8&nbsp;A`, "The minus sign shows that in the third branch the current flows from top to bottom: the source ℰ₂ is being charged."],
      r: `${q("I1")} = 2.4&nbsp;A; ${q("I2")} = 1.8&nbsp;A; ${sb("I", "3")} = 0.6&nbsp;A, in the direction opposite to the one chosen` },
    { t: "p", h: `<b>Connecting sources.</b> Kirchhoff's rules show how several identical sources (${q("emf")}, ${q("rin")}) behave when connected together to a load ${q("Rr")}.` },
    { t: "fig", id: "foto-surse-g", foto: "img/t41-fond.webp", alt: "Three identical sources in series and three identical sources in parallel, each group with a resistor", cap: "Identical sources connected: a) in series; b) in parallel. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.2, y: 19.8, t: "In series", d: "n identical sources in series behave like a source with an ℰ n times larger and an r n times larger. This is how higher voltages are obtained, for example the 4.5&nbsp;V battery made of three cells.", k: ["s"] },
        { x: 92.0, y: 18.5, t: "In parallel", d: "m identical sources in parallel have the same ℰ, and the internal resistance decreases m times. The short-circuit current grows m times, so a short circuit is even more dangerous.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-lanterna", foto: "img/t54-lanterna.webp", alt: "A torch cut lengthwise with three batteries one after another", cap: "Three batteries in series in a torch (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40.2, y: 62.2, t: "The batteries", d: "The plus of each one touches the minus of the next, and the electromotive forces add up.", k: ["b"] },
        { x: 12.6, y: 47.6, t: "The spring", d: "It presses the batteries together and makes contact with the minus terminal.", k: ["r"] },
        { x: 85.6, y: 39.7, t: "The bulb", d: "It receives almost 4.5&nbsp;V. The current returns to the minus terminal through the metal body of the torch.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-extern", foto: "img/t54-extern.webp", alt: "An opened power bank with four cylindrical cells joined by metal strips", cap: "Four cells in parallel in a power bank (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.8, y: 50.9, t: "The strip on the left", d: "It joins the negative terminals of the four cells.", k: ["m"] },
        { x: 61.9, y: 50.9, t: "The strip on the right", d: "It joins the positive terminals. The voltage is still 3.7&nbsp;V, but each cell supplies only a quarter of the current.", k: ["p"] },
        { x: 74.4, y: 39.7, t: "The electronic board", d: "It raises the voltage to 5&nbsp;V and stops the charging in time. Do not open a lithium battery: it can catch fire!", k: ["c"] }
      ] },
    { t: "fbox", titlu: "current with sources connected", f: `${q("I")} = ${fr(`n${q("emf")}`, `${q("Rr")} + n${q("rin")}`)} &nbsp;(series); &nbsp; ${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}/m`)} &nbsp;(parallel)`, q: ["I", "emf", "Rr", "rin"], nota: "In both cases the current through the same load is larger than with a single source." },
    { t: "fig", id: "foto-cabluri", foto: "img/t54-cabluri.webp", alt: "Two cars facing each other with their bonnets up, joined by two cables", cap: "Starting a car with the help of another one (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.1, y: 49.2, t: "The red cable", d: "It joins plus to plus.", k: ["r"] },
        { x: 47.6, y: 63.5, t: "The black cable", d: "It goes from the minus terminal of the good battery to a metal part of the other engine, away from the battery.", k: ["n"] },
        { x: 80.7, y: 58.2, t: "The good battery", d: "It is connected in parallel with the discharged one: the voltage stays at about 12&nbsp;V, but the available current grows.", k: ["a"] },
        { x: 37.2, y: 42.3, t: "Warning", d: "Connecting them the wrong way round causes strong sparks and can destroy the batteries. Only an adult who knows the car's instructions should do this.", k: ["a"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: how sources are grouped</b> <table class="tab"><tr><th>Device</th><th>Grouping</th><th>What we get</th></tr><tr><td>Remote control</td><td>2 batteries of 1.5&nbsp;V in series</td><td>3&nbsp;V</td></tr><tr><td>Car battery</td><td>6 cells of 2&nbsp;V in series</td><td>12&nbsp;V</td></tr><tr><td>Power bank for a phone</td><td>4 cells of 3.7&nbsp;V in parallel</td><td>3.7&nbsp;V and 4 times the charge</td></tr><tr><td>Electric car</td><td>about 100 groups in series, each with cells in parallel</td><td>about 400&nbsp;V and a large charge</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the torch and the battery put in backwards", enunt: `A torch has three batteries in series, each with an electromotive force of 1.5&nbsp;V and an internal resistance of 0.2&nbsp;Ω. The bulb has a resistance of 8.4&nbsp;Ω. What current passes through the bulb? And if one of the batteries is put in backwards?`,
      seDa: [`<i>n</i> = 3`, `${q("emf")} = 1.5&nbsp;V`, `${q("rin")} = 0.2&nbsp;Ω`, `${q("Rr")} = 8.4&nbsp;Ω`], si: [`the data are in SI units`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>n</i>${q("emf")}`, `${q("Rr")} + <i>n</i>${q("rin")}`)} = ${fr(`4.5`, `8.4 + 0.6`)}&nbsp;A = 0.5&nbsp;A`, `The reversed battery enters the sum with a minus sign: 1.5 + 1.5 − 1.5 = 1.5&nbsp;V, while all three internal resistances remain.`, `<i>I</i><sub>2</sub> = ${fr(`1.5`, `8.4 + 0.6`)}&nbsp;A ≈ 0.17&nbsp;A`, `The current falls 3 times, so the power falls 9 times: the bulb barely glows.`], r: `<i>I</i><sub>1</sub> = 0.5&nbsp;A; <i>I</i><sub>2</sub> ≈ 0.17&nbsp;A` },
    { t: "exemplu", titlu: "Solved problem: the power bank", enunt: `A power bank has four identical cells in parallel, each with an electromotive force of 3.7&nbsp;V, an internal resistance of 0.04&nbsp;Ω and a charge of 2.5&nbsp;A·h. The load has a resistance of 3.69&nbsp;Ω. What current passes through the load and through each cell? How long can the load work?`,
      seDa: [`<i>m</i> = 4`, `${q("emf")} = 3.7&nbsp;V`, `${q("rin")} = 0.04&nbsp;Ω`, `${q("Rr")} = 3.69&nbsp;Ω`, `<i>q</i><sub>1</sub> = 2.5&nbsp;A·h`], si: [`<i>q</i><sub>1</sub> = 9000&nbsp;C`],
      pasi: [`${q("I")} = ${fr(`${q("emf")}`, `${q("Rr")} + ${q("rin")}/<i>m</i>`)} = ${fr(`3.7`, `3.69 + 0.01`)}&nbsp;A = 1&nbsp;A`, `Through each cell: <i>I</i><sub>1</sub> = ${q("I")} : <i>m</i> = 0.25&nbsp;A`, `<i>t</i> = ${fr(`<i>m</i><i>q</i><sub>1</sub>`, `${q("I")}`)} = ${fr(`36&nbsp;000`, `1`)}&nbsp;s = 36&nbsp;000&nbsp;s`], r: `${q("I")} = 1&nbsp;A; <i>I</i><sub>1</sub> = 0.25&nbsp;A; <i>t</i> = 10&nbsp;h` },
    { t: "exemplu", titlu: "Solved problem: jump-starting a car", enunt: `A good battery (${q("emf")} = 12.6&nbsp;V, resistance 0.02&nbsp;Ω) is joined by cables to a discharged one (11.4&nbsp;V, 0.04&nbsp;Ω): plus to plus, minus to minus. The starter is off and the resistance of the cables is neglected. What current passes through the cables and what is the voltage at the terminals?`,
      seDa: [`<i>ℰ</i><sub>1</sub> = 12.6&nbsp;V; <i>r</i><sub>1</sub> = 0.02&nbsp;Ω`, `<i>ℰ</i><sub>2</sub> = 11.4&nbsp;V; <i>r</i><sub>2</sub> = 0.04&nbsp;Ω`], si: [`the data are in SI units`],
      pasi: [`We go round the loop formed by the two sources. We pass through the second source from plus to minus, so <i>ℰ</i><sub>2</sub> enters with a minus sign: ${q("I")}(<i>r</i><sub>1</sub> + <i>r</i><sub>2</sub>) = <i>ℰ</i><sub>1</sub> − <i>ℰ</i><sub>2</sub>.`, `${q("I")} = ${fr(`12.6 − 11.4`, `0.02 + 0.04`)}&nbsp;A = 20&nbsp;A`, `<i>U</i> = <i>ℰ</i><sub>1</sub> − ${q("I")}<i>r</i><sub>1</sub> = 12.6 − 0.4 = 12.2&nbsp;V`, `The discharged battery is being charged. If plus were joined to minus, the electromotive forces would add up and the current would be (12.6 + 11.4) : 0.06 = 400&nbsp;A: very dangerous!`], r: `${q("I")} = 20&nbsp;A; <i>U</i> = 12.2&nbsp;V` },
    { t: "ret", titlu: "Remember", h: `<p>Junction: Σ${q("I")} = 0 (conservation of charge). Loop: Σ${q("I")}${q("Rr")} = Σ${q("emf")} (conservation of energy). Directions are chosen arbitrarily; a negative current shows that the real direction is the opposite one.</p><p>Identical sources in series: n${q("emf")}, n${q("rin")}; in parallel: ${q("emf")}, ${q("rin")}/m.</p>` },
    { t: "marimi", lista: ["I", "emf", "Rr", "rin"] },
    { t: "concepte", lista: ["junction", "branch", "loop", "non-homogeneous section", "Kirchhoff's first rule", "Kirchhoff's second rule", "connecting sources"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is called a junction of a circuit?", opt: ["Any point of a conductor", "A point where at least three conductors meet", "The positive terminal of the source", "The place where a resistor is"], c: 1, ex: "A junction joins at least three conductors; between two neighbouring junctions there is a branch." },
    { id: "q2", tip: "af", text: "Kirchhoff's first rule expresses the law of conservation of electric charge.", c: true, ex: "True: charge does not accumulate at the junction." },
    { id: "q3", tip: "unic", text: "From which fundamental law does Kirchhoff's second rule follow?", opt: ["Conservation of charge", "Conservation of energy", "Coulomb's law", "Conservation of mass"], c: 1, ex: "It is based on Ohm's law for a non-homogeneous section, derived from the law of conservation of energy." },
    { id: "q4", tip: "unic", text: "A circuit has 4 junctions. How many independent equations can be written with Kirchhoff's first rule?", opt: ["4", "3", "5", "2"], c: 1, ex: "The number of independent equations is one less than the number of junctions." },
    { id: "q5", tip: "unic", text: "What emf and internal resistance does a battery of n identical sources connected in series have?", opt: ["ℰ and r", "nℰ and nr", "nℰ and r/n", "ℰ and r/n"], c: 1, ex: "In a series connection both the emfs and the internal resistances add up." },
    { id: "q6", tip: "af", text: "When identical sources are connected in parallel, the emf of the combination increases.", c: false, ex: "False. ℰ stays the same; only the internal resistance decreases, m times." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Four conductors meet at a junction. Currents of 3&nbsp;A and 1&nbsp;A enter through two of them, and a current of 2.5&nbsp;A leaves through the third. What current flows in the fourth conductor, and in which direction?",
      cer: [{ l: sb("I", "4"), u: "A", v: 1.5 }], indiciu: "The sum of the incoming currents equals the sum of the outgoing ones.",
      rez: { seDa: [`${q("I1")} = 3&nbsp;A (in); ${q("I2")} = 1&nbsp;A (in)`, `${sb("I", "3")} = 2.5&nbsp;A (out)`], si: ["the data are in SI units"], pasi: [`${q("I1")} + ${q("I2")} − ${sb("I", "3")} − ${sb("I", "4")} = 0 ⇒ ${sb("I", "4")} = 3 + 1 − 2.5 = 1.5&nbsp;A`, "The value is positive, so the current leaves the junction."], r: `${sb("I", "4")} = 1.5&nbsp;A, leaving the junction` } },
    { id: "p2", nivel: 2, text: "Three identical galvanic cells with ℰ = 1.5&nbsp;V and r = 0.5&nbsp;Ω are connected in series to a 3&nbsp;Ω resistor. Find the current.",
      cer: [{ l: q("I"), u: "A", v: 1 }], indiciu: "The combination has 3ℰ and 3r.",
      rez: { seDa: ["n = 3", `${q("emf")} = 1.5&nbsp;V; ${q("rin")} = 0.5${O}`, `${q("Rr")} = 3${O}`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(`n${q("emf")}`, `${q("Rr")} + n${q("rin")}`)} = ${fr("4.5", "3 + 1.5")}&nbsp;A = 1&nbsp;A`], r: `${q("I")} = 1&nbsp;A` } },
    { id: "p3", nivel: 2, text: "The same three cells (ℰ = 1.5&nbsp;V, r = 0.5&nbsp;Ω) are connected in parallel to the same 3&nbsp;Ω resistor. Find the current through the resistor.",
      cer: [{ l: q("I"), u: "A", v: 0.4737, tol: 0.02 }], indiciu: "The combination has ℰ and r/3.",
      rez: { seDa: ["m = 3", `${q("emf")} = 1.5&nbsp;V; ${q("rin")} = 0.5${O}`, `${q("Rr")} = 3${O}`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}/m`)} = ${fr("1.5", "3 + 0.167")}&nbsp;A ≈ 0.47&nbsp;A`, "For a resistor that is large compared with r, the series connection gives a larger current than the parallel one."], r: `${q("I")} ≈ 0.47&nbsp;A` } },
    { id: "p4", nivel: 3, text: "In the circuit in the topic's figure ℰ₁ = 10&nbsp;V, ℰ₂ = 4&nbsp;V, R₁ = 1&nbsp;Ω, R₂ = 2&nbsp;Ω, R₃ = 2&nbsp;Ω, and the directions of the currents are those in the figure. Find the currents I₁, I₂ and I₃, with their signs.",
      cer: [{ l: q("I1"), u: "A", v: 4 }, { l: q("I2"), u: "A", v: 3 }, { l: sb("I", "3"), u: "A", v: -1 }], indiciu: "Write the equation for junction A and the equations for the two loops, as in the worked example.",
      rez: { seDa: [`${sb("ℰ", "1")} = 10&nbsp;V; ${sb("ℰ", "2")} = 4&nbsp;V`, `${q("R1")} = 1${O}; ${q("R2")} = 2${O}; ${sb("R", "3")} = 2${O}`], si: ["the data are in SI units"], pasi: [`${q("I2")} = ${q("I1")} + ${sb("I", "3")}`, `Loop I: ${q("I1")} + 2${q("I2")} = 10 ⇒ 3${q("I1")} + 2${sb("I", "3")} = 10`, `Loop II: 2${sb("I", "3")} + 2${q("I2")} = 4 ⇒ 2${q("I1")} + 4${sb("I", "3")} = 4`, `From the second: ${q("I1")} = 2 − 2${sb("I", "3")}; into the first: 6 − 6${sb("I", "3")} + 2${sb("I", "3")} = 10 ⇒ ${sb("I", "3")} = −1&nbsp;A; ${q("I1")} = 4&nbsp;A; ${q("I2")} = 3&nbsp;A`], r: `${q("I1")} = 4&nbsp;A; ${q("I2")} = 3&nbsp;A; ${sb("I", "3")} = −1&nbsp;A (the real current flows the opposite way)` } }
  ]
};

/* ===================== 5.5 (e) ===================== */
T["5-5"] = {
  intro: "The ammeter and the voltmeter are not mere spectators: once connected in a circuit, they slightly change the current they measure. You find out what resistance the instruments must have to affect the circuit as little as possible, and how to extend their range with a suitable resistor.",
  invata: [
    { t: "fig", id: "foto-interior", foto: "img/t55-interior.webp", alt: "The inside of an old ammeter: the coil, the magnet, a thick copper strip and two small wire coils", cap: "An old ammeter seen from the back without its cover (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.7, y: 39.7, t: "The coil and the magnet", d: "The current passes through the moving coil and the magnet turns it together with the needle. Only a very small current may pass through it.", k: ["a"] },
        { x: 49.9, y: 63.2, t: "The copper strip", d: "This is the shunt: it joins the terminals directly and has a very small resistance. Almost all the current passes through it.", k: ["s"] },
        { x: 61.3, y: 43.7, t: "The wire coil", d: "A carefully adjusted resistor that makes the readings of the instrument correct.", k: ["r"] },
        { x: 38.7, y: 68.8, t: "The terminal", d: "The circuit is connected here.", k: ["b"] }
      ] },
    { t: "p", h: `The <b>ammeter</b> is connected in series, so its resistance ${q("RA")} adds to the resistance of the circuit and slightly reduces the current. That is why ammeters have a very small resistance: tenths, hundredths or even thousandths of an ohm (${q("RA")} ≪ ${q("Rr")}). The <b>voltmeter</b> is connected in parallel and reduces the resistance of the section: ${q("Rr")}′ = ${fr(`${q("Rr")}${q("RV")}`, `${q("Rr")} + ${q("RV")}`)}. For the effect to be small, its resistance must be very large (${q("RV")} ≫ ${q("Rr")}).` },
    { t: "def", titlu: "The ammeter shunt", h: `<p>A <b>shunt</b> is a resistor connected <b>in parallel</b> with the ammeter, through which part of the current flows. In this way an ammeter with the limit ${q("Im")} can measure currents ${q("nf")} times larger: ${q("I")} = ${q("nf")}${q("Im")}.</p><p>The ammeter and the shunt have the same voltage: ${sb("I", "A")}${q("RA")} = ${sb("I", "sh")}${q("Rsh")}, and ${sb("I", "sh")} = ${q("I")} − ${sb("I", "A")} = (${q("nf")} − 1)${q("Im")}.</p>` },
    { t: "fig", id: "foto-ocol", foto: "img/t55-ocol.webp", alt: "A small town crossed by a narrow street, with a motorway full of cars going round it", cap: "A comparison: the bypass road is like a shunt (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 74.4, y: 83.3, t: "The junction", d: "The traffic divides here. The other junction is where the roads join again.", k: ["n"] },
        { x: 52.1, y: 46.3, t: "The street in the town", d: "It is like the ammeter: it can take few cars. The bypass protects it from congestion.", k: ["a"] },
        { x: 18.6, y: 55.6, t: "The bypass", d: "It is like the shunt: wide, with a small resistance. Most of the traffic goes this way.", k: ["s"] }
      ] },
    { t: "fbox", titlu: "shunt resistance", f: `${q("Rsh")} = ${fr(q("RA"), `${q("nf")} − 1`)}`, q: ["Rsh", "RA", "nf"], forme: { nf: `${q("nf")} = 1 + ${fr(q("RA"), q("Rsh"))}` }, nota: "With a shunt, one scale division corresponds to a current n times larger." },
    { t: "fig", id: "foto-sunt", foto: "img/t55-sunt.webp", alt: "A shunt made of two brass blocks joined by metal strips, with a millivoltmeter connected to the small screws", cap: "A shunt for large currents (illustrative image, the value is an example). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.7, y: 43.7, t: "The large bolts", d: "All the measured current enters and leaves through them, for example 100&nbsp;A.", k: ["b"] },
        { x: 52.1, y: 46.3, t: "The strips", d: "They are made of an alloy whose resistance hardly changes when it heats up. Their total resistance is less than a thousandth of an ohm.", k: ["l"] },
        { x: 35.3, y: 62.2, t: "The small screws", d: "A millivoltmeter is connected to them. The current is found from the measured voltage: I = U/Rsh.", k: ["v"] }
      ] },
    { t: "def", titlu: "The voltmeter's series (multiplier) resistor", h: `<p>The <b>series resistor</b> is connected <b>in series</b> with the voltmeter. Part of the voltage “drops” across it, and a voltmeter with the limit ${q("Um")} can measure voltages up to ${q("nf")} times larger: ${q("U")} = ${q("nf")}${q("Um")}.</p><p>The same current flows through the voltmeter and the series resistor: ${fr(q("Um"), q("RV"))} = ${fr(`${q("U")} − ${q("Um")}`, q("Rad"))}.</p>` },
    { t: "fbox", titlu: "series resistor", f: `${q("Rad")} = ${q("RV")}(${q("nf")} − 1)`, q: ["Rad", "RV", "nf"], forme: { nf: `${q("nf")} = 1 + ${fr(q("Rad"), q("RV"))}` }, nota: "A voltmeter with a series resistor affects the circuit even less, because its total resistance grows." },
    { t: "fig", id: "foto-sunt-ad", foto: "img/t41-fond.webp", alt: "The shunt is connected in parallel with the ammeter and the series resistor in series with the voltmeter", cap: "a) An ammeter with a shunt; b) a voltmeter with a series resistor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 30.1, y: 28.6, t: "The ammeter", d: "Only the current IA flows through the ammeter, and it does not exceed its limit Im.", k: ["a"] },
        { x: 33.9, y: 73.8, t: "The shunt", d: "The low-resistance resistor in parallel with the ammeter takes the rest of the current: Ish = I − IA.", k: ["s"] },
        { x: 60.3, y: 41.0, t: "The series resistor", d: "Connected in series with the voltmeter, it takes part of the measured voltage.", k: ["ad"] },
        { x: 90.4, y: 42.6, t: "The voltmeter", d: "Only the voltage Um remains across the voltmeter; the total measured voltage is U = nUm.", k: ["v"] }
      ] },
    { t: "sim", nume: "sunt" },
    { t: "fig", id: "foto-solar", foto: "img/t55-solar.webp", alt: "An inverter on a wall, two battery cabinets and thick red and black cables", cap: "The solar installation of a house (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.6, y: 14.6, t: "The inverter", d: "It turns direct current into alternating current and shows the power.", k: ["i"] },
        { x: 47.6, y: 78.0, t: "The thick cables", d: "Tens of amperes pass through them. An ordinary ammeter would not survive, so the current is measured with a shunt or a magnetic sensor.", k: ["c"] },
        { x: 58.0, y: 71.4, t: "The batteries", d: "From the current measured at every moment the computer works out how full they are.", k: ["b"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: an ammeter and a voltmeter from one instrument", enunt: "An ammeter has a limit of 1&nbsp;A and a resistance of 0.05&nbsp;Ω. Which resistor must be connected, and how, so that the instrument measures a) currents up to 5&nbsp;A; b) voltages up to 100&nbsp;V?",
      seDa: [`${q("Im")} = 1&nbsp;A`, `${q("RA")} = 0.05${O}`, `${q("I")} = 5&nbsp;A; ${q("U")} = 100&nbsp;V`], si: ["the data are in SI units"],
      pasi: [`a) ${q("nf")} = ${fr("5", "1")} = 5; the shunt, in parallel: ${q("Rsh")} = ${fr("0.05", "5 − 1")}${O} = 0.0125${O}`, `b) The maximum voltage across the ammeter: ${q("Um")} = ${q("Im")}${q("RA")} = 1 × 0.05 = 0.05&nbsp;V; ${q("nf")} = ${fr("100", "0.05")} = 2000`, `The series resistor, in series: ${q("Rad")} = ${q("RA")}(${q("nf")} − 1) = 0.05 × 1999 ≈ 99.95${O}`],
      r: `a) ${q("Rsh")} = 0.0125${O}, in parallel; b) ${q("Rad")} ≈ 100${O}, in series` },
    { t: "p", h: `A <b>potentiometer</b> (voltage divider) is a rheostat connected differently: the source is connected to the ends of the coil, and the load between one end and the slider. Moving the slider changes the voltage across the load smoothly from zero up to the voltage of the source. Potentiometers control sound volume, screen brightness and the gradual switching on of lights.` },
    { t: "fig", id: "foto-reostat", foto: "img/t55-reostat.webp", alt: "A rheostat with a slider; the source is connected to the ends of the coil and the bulb between one end and the slider", cap: "A rheostat connected as a potentiometer (illustrative image, the connections are drawn). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 56.9, t: "The coil", d: "The source is connected to both ends. The voltage is shared along the coil in proportion to its length.", k: ["u1"] },
        { x: 50.0, y: 27.1, t: "The slider", d: "It touches a single turn. When you move it to the right, the voltage on the bulb grows.", k: ["c"] },
        { x: 29.8, y: 91.3, t: "The source", d: "Its voltage U₀ stays the same.", k: ["u0"] },
        { x: 37.2, y: 19.8, t: "The bulb", d: "It is connected between the left end and the slider, through the metal rod. It receives only the voltage U.", k: ["u"] }
      ] },
    { t: "sim", nume: "potentiometru" },
    { t: "fig", id: "foto-volum", foto: "img/t55-volum.webp", alt: "A hand turning the large volume knob of an amplifier", cap: "The volume knob of an amplifier (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 56.5, y: 58.2, t: "The knob", d: "In many amplifiers it turns the slider of a circular potentiometer. A weaker signal gives a quieter sound.", k: ["b"] },
        { x: 69.2, y: 33.1, t: "Inside", d: "An arc-shaped track takes the place of the coil and the slider moves along it. Some new devices have only a rotation sensor here.", k: ["p"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: where shunts and potentiometers are hidden</b> <table class="tab"><tr><th>Device</th><th>What it contains</th><th>What it is for</th></tr><tr><td>Multimeter, the 10A socket</td><td>a shunt</td><td>it measures currents up to 10&nbsp;A</td></tr><tr><td>Voltmeter, the 200&nbsp;V range</td><td>series resistors</td><td>only a small part of the voltage reaches the instrument itself</td></tr><tr><td>Electric car</td><td>a shunt on the battery cable</td><td>the computer finds the current supplied by the battery</td></tr><tr><td>Joystick</td><td>two potentiometers</td><td>the voltage shows how far you pushed the stick</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the shunt of a solar installation", enunt: `The shunt fitted to the batteries of a house is marked “100&nbsp;A, 75&nbsp;mV”: at 100&nbsp;A the voltage on it is 75&nbsp;mV. What is the resistance of the shunt? What current flows when 30&nbsp;mV is measured on it? What power is lost in the shunt at 100&nbsp;A?`,
      seDa: [`<i>I</i><sub>1</sub> = 100&nbsp;A`, `<i>U</i><sub>1</sub> = 75&nbsp;mV`, `<i>U</i><sub>2</sub> = 30&nbsp;mV`], si: [`<i>U</i><sub>1</sub> = 0.075&nbsp;V`, `<i>U</i><sub>2</sub> = 0.03&nbsp;V`],
      pasi: [`${q("Rsh")} = ${fr(`<i>U</i><sub>1</sub>`, `<i>I</i><sub>1</sub>`)} = ${fr(`0.075`, `100`)}&nbsp;Ω = 7.5·10<sup>−4</sup>&nbsp;Ω`, `<i>I</i><sub>2</sub> = ${fr(`<i>U</i><sub>2</sub>`, `${q("Rsh")}`)} = ${fr(`0.03`, `7.5·10<sup>−4</sup>`)}&nbsp;A = 40&nbsp;A`, `<i>P</i> = <i>I</i><sub>1</sub><i>U</i><sub>1</sub> = 100 × 0.075&nbsp;W = 7.5&nbsp;W`], r: `${q("Rsh")} = 7.5·10<sup>−4</sup>&nbsp;Ω; <i>I</i><sub>2</sub> = 40&nbsp;A; <i>P</i> = 7.5&nbsp;W` },
    { t: "exemplu", titlu: "Solved problem: making a voltmeter", enunt: `A needle instrument shows at most 100&nbsp;μA and has a resistance of 1&nbsp;kΩ. What resistor does it need to measure voltages up to 10&nbsp;V?`,
      seDa: [`${q("Im")} = 100&nbsp;μA`, `${q("RV")} = 1&nbsp;kΩ`, `<i>U</i> = 10&nbsp;V`], si: [`${q("Im")} = 10<sup>−4</sup>&nbsp;A`, `${q("RV")} = 1000&nbsp;Ω`],
      pasi: [`${q("Um")} = ${q("Im")}${q("RV")} = 10<sup>−4</sup> × 1000&nbsp;V = 0.1&nbsp;V`, `${q("nf")} = ${fr(`<i>U</i>`, `${q("Um")}`)} = ${fr(`10`, `0.1`)} = 100`, `${q("Rad")} = ${q("RV")}(${q("nf")} − 1) = 1000 × 99&nbsp;Ω = 99&nbsp;000&nbsp;Ω`], r: `${q("Rad")} = 99&nbsp;kΩ, in series` },
    { t: "exemplu", titlu: "Solved problem: the potentiometer without and with a load", enunt: `A 100&nbsp;Ω potentiometer is connected to a 12&nbsp;V source. The slider is at a quarter of the coil. What voltage is obtained without a load? And with a 25&nbsp;Ω bulb?`,
      seDa: [`<i>R</i> = 100&nbsp;Ω`, `<i>U</i><sub>0</sub> = 12&nbsp;V`, `<i>R</i><sub>b</sub> = 25&nbsp;Ω`], si: [`the data are in SI units`],
      pasi: [`The part between the end and the slider has <i>R</i><sub>1</sub> = 25&nbsp;Ω and the rest <i>R</i><sub>2</sub> = 75&nbsp;Ω.`, `<i>U</i><sub>1</sub> = <i>U</i><sub>0</sub>${fr(`<i>R</i><sub>1</sub>`, `<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>`)} = 12 × ${fr(`25`, `100`)}&nbsp;V = 3&nbsp;V`, `With the bulb, <i>R</i><sub>1</sub> and <i>R</i><sub>b</sub> are in parallel: <i>R</i><sub>p</sub> = 12.5&nbsp;Ω.`, `<i>U</i><sub>2</sub> = 12 × ${fr(`12.5`, `12.5 + 75`)}&nbsp;V ≈ 1.7&nbsp;V`, `The load lowers the voltage. That is why the resistance of the potentiometer is chosen much smaller than that of the load.`], r: `<i>U</i><sub>1</sub> = 3&nbsp;V; <i>U</i><sub>2</sub> ≈ 1.7&nbsp;V` },
    { t: "ret", titlu: "Remember", h: `<p>Ammeter: in series, ${q("RA")} as small as possible. Voltmeter: in parallel, ${q("RV")} as large as possible.</p><p>Shunt (in parallel with the ammeter): ${q("Rsh")} = ${q("RA")}/(${q("nf")} − 1). Series resistor (in series with the voltmeter): ${q("Rad")} = ${q("RV")}(${q("nf")} − 1).</p>` },
    { t: "marimi", lista: ["RA", "RV", "Rsh", "Rad", "nf", "Im", "Um"] },
    { t: "concepte", lista: ["resistance of the ammeter", "resistance of the voltmeter", "shunt", "series resistor", "potentiometer"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What resistance should a good ammeter have?", opt: ["As large as possible", "As small as possible", "Equal to that of the load", "It does not matter"], c: 1, ex: "The ammeter is connected in series; the smaller RA is, the less it changes the current." },
    { id: "q2", tip: "unic", text: "How is the shunt connected?", opt: ["In series with the ammeter", "In parallel with the ammeter", "In series with the voltmeter", "In parallel with the source"], c: 1, ex: "The shunt takes part of the current, so it is connected in parallel with the ammeter." },
    { id: "q3", tip: "af", text: "The series resistor is connected in series with the voltmeter.", c: true, ex: "True: part of the measured voltage drops across it." },
    { id: "q4", tip: "comp", text: "To extend the range of a voltmeter 10 times, the series resistor must be ___ times larger than the resistance of the voltmeter.", num: true, c: [9], ex: "Rad = RV(n − 1) = 9RV." },
    { id: "q5", tip: "unic", text: "What is a potentiometer used for?", opt: ["To measure potential", "To adjust the voltage across a load smoothly", "To increase the emf", "To protect against short circuits"], c: 1, ex: "A potentiometer is a voltage divider: it gives the load an adjustable part of the source voltage." },
    { id: "q6", tip: "af", text: "A voltmeter whose resistance is much larger than that of the measured section changes the current in the circuit very little.", c: true, ex: "True: then R′ = RRV/(R + RV) ≈ R." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "How many times smaller than the ammeter's resistance must the shunt resistance be for the range to increase 15 times?",
      cer: [{ l: `${q("RA")}/${q("Rsh")}`, u: "", v: 14 }], indiciu: "Rsh = RA/(n − 1).",
      rez: { seDa: [`${q("nf")} = 15`], si: ["dimensionless quantity"], pasi: [`${fr(q("RA"), q("Rsh"))} = ${q("nf")} − 1 = 14`], r: "14 times" } },
    { id: "p2", nivel: 2, text: "An ammeter with a limit of 1.5&nbsp;A has a resistance of 0.07&nbsp;Ω. What shunt does it need to measure currents up to 12&nbsp;A?",
      cer: [{ l: q("Rsh"), u: "Ω", v: 0.01 }], indiciu: "First calculate n = I/Im.",
      rez: { seDa: [`${q("Im")} = 1.5&nbsp;A`, `${q("RA")} = 0.07${O}`, `${q("I")} = 12&nbsp;A`], si: ["the data are in SI units"], pasi: [`${q("nf")} = ${fr("12", "1.5")} = 8`, `${q("Rsh")} = ${fr(q("RA"), `${q("nf")} − 1`)} = ${fr("0.07", "7")}${O} = 0.01${O}`], r: `${q("Rsh")} = 0.01${O}` } },
    { id: "p3", nivel: 2, text: "A voltmeter with a resistance of 2&nbsp;kΩ measures voltages up to 10&nbsp;V. What series resistor does it need to measure voltages up to 150&nbsp;V?",
      cer: [{ l: q("Rad"), u: "kΩ", v: 28 }], indiciu: "n = 150/10; Rad = RV(n − 1).",
      rez: { seDa: [`${q("RV")} = 2&nbsp;kΩ`, `${q("Um")} = 10&nbsp;V`, `${q("U")} = 150&nbsp;V`], si: [`${q("RV")} = 2000${O}`], pasi: [`${q("nf")} = ${fr("150", "10")} = 15`, `${q("Rad")} = ${q("RV")}(${q("nf")} − 1) = 2000 × 14${O} = 28&nbsp;000${O} = 28&nbsp;kΩ`], r: `${q("Rad")} = 28&nbsp;kΩ` } },
    { id: "p4", nivel: 3, text: "Two 1&nbsp;kΩ resistors are connected in series to a voltage of 12&nbsp;V. The voltage across one of them is measured with a voltmeter whose resistance is 1&nbsp;kΩ. What does the voltmeter show, and what would the real voltage be without the voltmeter?",
      cer: [{ l: `${q("U")}′`, u: "V", v: 4 }, { l: q("U"), u: "V", v: 6 }], indiciu: "The voltmeter and the resistor form a 500&nbsp;Ω parallel combination.",
      rez: { seDa: [`${q("R1")} = ${q("R2")} = 1000${O}`, `${q("RV")} = 1000${O}`, `U<sub>tot</sub> = 12&nbsp;V`], si: ["the data are in SI units"], pasi: ["Without the voltmeter the voltage divides equally: U = 6&nbsp;V.", `With the voltmeter: ${q("Rr")}′ = ${fr("1000 × 1000", "2000")}${O} = 500${O}; ${q("I")} = ${fr("12", "1000 + 500")}&nbsp;A = 0.008&nbsp;A`, `${q("U")}′ = ${q("I")}${q("Rr")}′ = 0.008 × 500 = 4&nbsp;V. A voltmeter with too small a resistance “shows” a third less.`], r: `${q("U")}′ = 4&nbsp;V; ${q("U")} = 6&nbsp;V` } }
  ]
};

/* ===================== 5.6 (e) ===================== */
T["5-6"] = {
  intro: "On the scale of a laboratory ammeter you see, besides the numbers, a few small signs and a number, for example 2.5. They tell you how the instrument works, how it must be placed and how far you can rely on its reading. You find out what the accuracy class means and how to choose the range so that the error is as small as possible.",
  invata: [
    { t: "p", h: `Establishing the link between the measured quantity and the instrument's reading is called <b>calibration</b>. In analogue instruments the measured quantity produces a torque that turns the pointer, and a spiral spring balances it. The deflection angle depends on the value of the quantity, and this value is read on the scale.` },
    { t: "fig", id: "foto-etalon", foto: "img/t56-etalon.webp", alt: "An electronic balance with glass walls and a box of brass weights", cap: "A precision balance is checked with standard weights (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 67.0, y: 82.0, t: "The standard weights", d: "Their mass is known very exactly. A 200&nbsp;g weight is placed on the balance and the device should show 200&nbsp;g.", k: ["g"] },
        { x: 40.2, y: 80.7, t: "The balance", d: "If the reading differs, the device is adjusted. The glass walls protect it from draughts.", k: ["e"] },
        { x: 72.2, y: 72.1, t: "The tweezers", d: "The weights are not touched by hand: finger marks change their mass.", k: ["p"] }
      ] },
    { t: "def", titlu: "Sensitivity and scale division value", h: `<p>The <b>sensitivity</b> ${q("sens")} is the ratio of the increase in the pointer's deflection Δα (in divisions) to the increase in the measured quantity ΔX: ${q("sens")} = Δα/ΔX.</p><p>The <b>value of one division</b> ${q("cdiv")} = 1/${q("sens")} shows what value of the quantity corresponds to one division.</p>` },
    { t: "def", titlu: "Classification of electrical measuring instruments", h: `<p>by the <b>quantity measured</b>: ammeters, voltmeters, ohmmeters, wattmeters; by the <b>kind of current</b>: direct (⎓), alternating (~) or both; by the <b>operating principle</b>: magnetoelectric, electromagnetic, electrodynamic, thermal; by the <b>accuracy class</b>: 0.1; 0.2; 0.5; 1.0; 1.5; 2.5; 4.0.</p><p>The scale also shows the working position of the instrument (vertical, horizontal, inclined) and the insulation test voltage.</p>` },
    { t: "fig", id: "foto-scala", foto: "img/t56-scala.webp", alt: "An old voltmeter with the needle in the middle of the scale", cap: "The signs on the scale of a voltmeter (illustrative image, the signs are drawn). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 64.4, y: 60.2, t: "The accuracy class", d: "1.5 means that the absolute error is 1.5&nbsp;% of 40&nbsp;V, that is 0.6&nbsp;V, wherever the needle is.", k: ["cl"] },
        { x: 43.5, y: 43.7, t: "The reading", d: "The needle shows 20&nbsp;V. The result: U = (20.0 ± 0.6)&nbsp;V.", k: ["ac"] },
        { x: 38.4, y: 58.2, t: "The signs", d: "From the left: direct current; the instrument is used with its scale vertical; the magnetoelectric principle (a horseshoe magnet).", k: ["s"] },
        { x: 48.9, y: 74.5, t: "The adjusting screw", d: "It sets the needle to zero before measuring.", k: ["b"] }
      ] },
    { t: "def", titlu: "Errors of measuring instruments", h: `<p>The <b>absolute error</b> is the modulus of the difference between the reading ${sb("X", "")} and the true value ${sb("X", "0")}: ${q("DX")} = |X − X₀|.</p><p>The ratio of the absolute error to the full scale ${q("Xm")} (the maximum value of the range), expressed as a percentage, is the <b>accuracy class</b> ${q("epsK")}. It is written on the instrument's scale.</p>` },
    { t: "fig", id: "foto-tinte", foto: "img/t56-tinte.webp", alt: "Two targets: on the first the arrows are grouped in the centre, on the second they are scattered", cap: "A comparison: a precise instrument and a less precise one (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.2, y: 58.2, t: "An instrument of a good class", d: "The results are close to one another and to the true value, like the arrows in the centre.", k: ["b"] },
        { x: 67.0, y: 43.7, t: "An instrument of a poor class", d: "The results can be far off. The average of several measurements helps, but only if the instrument does not always err in the same direction.", k: ["d"] }
      ] },
    { t: "fbox", titlu: "absolute error of the instrument", f: `${q("DX")} = ${q("epsK")} · ${q("Xm")}`, q: ["DX", "epsK", "Xm"], forme: { epsK: `${q("epsK")} = ${fr(q("DX"), q("Xm"))}` }, nota: "The absolute error does not depend on the position of the pointer. The relative error of the reading, ΔX/X, is smaller the more the pointer deflects: choose the range at which the pointer comes as close as possible to the end of the scale." },
    { t: "fig", id: "foto-eroare", foto: "img/t41-fond.webp", alt: "A graph: the relative error falls as the measured voltage approaches the end of the scale", cap: "The relative error of the reading for a class 2.5 instrument. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 56.9, t: "The start of the scale", d: "The absolute error is the same, but the measured value is small. At one fifth of the scale the relative error is 12.5&nbsp;%.", k: ["c"] },
        { x: 75.1, y: 39.7, t: "The last third", d: "Here the relative error is smallest, below 4&nbsp;%. Choose the range so that the needle reaches this zone.", k: ["z"] }
      ] },
    { t: "sim", nume: "clasaPrecizie" },
    { t: "stop", q: "A class 2 voltmeter has the ranges 3&nbsp;V and 45&nbsp;V. You measure a voltage of about 2.4&nbsp;V. What is the absolute error of the measurement on the 45&nbsp;V range?",
      opt: ["0.06&nbsp;V", "0.9&nbsp;V", "0.048&nbsp;V", "2&nbsp;V"], c: 1,
      ex: "ΔU = 0.02 × 45&nbsp;V = 0.9&nbsp;V, that is, more than a third of the measured value. On the 3&nbsp;V range the error would be only 0.02 × 3 = 0.06&nbsp;V.",
      indiciu: "Multiply the accuracy class (as a decimal fraction) by the full scale of the range." },
    { t: "p", h: `If the accuracy class is not shown on the scale, the absolute error of the reading is taken as <b>half the value of the smallest division</b>. For example, a 100&nbsp;mA milliammeter with 50 divisions has a division of 2&nbsp;mA, so the reading error is 1&nbsp;mA.` },
    { t: "exemplu", titlu: "Solved problem: the error of a voltmeter", enunt: "A class 1.5 voltmeter has a 10&nbsp;V range and shows 6.0&nbsp;V. Find the absolute error and the relative error of this measurement.",
      seDa: [`${q("epsK")} = 1.5&nbsp;%`, `${q("Xm")} = 10&nbsp;V`, "U = 6.0&nbsp;V"], si: [`${q("epsK")} = 0.015`],
      pasi: [`ΔU = ${q("epsK")}${q("Xm")} = 0.015 × 10&nbsp;V = 0.15&nbsp;V`, `Relative error of the reading: ${fr("ΔU", "U")} = ${fr("0.15", "6.0")} = 0.025 = 2.5&nbsp;%`], r: "U = (6.00 ± 0.15)&nbsp;V; relative error 2.5&nbsp;%" },
    { t: "fig", id: "foto-manometru", foto: "img/t56-manometru.webp", alt: "A hand holding a round pressure gauge connected to the valve of a wheel", cap: "Checking the pressure in a tyre (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 67.3, y: 33.1, t: "The needle", d: "It shows 2.2&nbsp;bar. The orange zone is the interval in which the pressure lies.", k: ["ac"] },
        { x: 52.1, y: 74.1, t: "The class", d: "Class 2.5 with a 4&nbsp;bar scale: the error is 0.025 × 4 = 0.1&nbsp;bar.", k: ["cl"] },
        { x: 33.5, y: 27.1, t: "The wheel valve", d: "The pressure is measured with a cold tyre. After a drive the air is warmer and the pressure rises.", k: ["v"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: where instruments of different classes are used</b> <table class="tab"><tr><th>Class</th><th>Where it is used</th><th>Error on the 100&nbsp;V range</th></tr><tr><td>0.1 and 0.2</td><td>reference instruments used to check others</td><td>0.1–0.2&nbsp;V</td></tr><tr><td>0.5 and 1.0</td><td>laboratory measurements</td><td>0.5–1&nbsp;V</td></tr><tr><td>1.5 and 2.5</td><td>school instruments, electrical panels, pressure gauges</td><td>1.5–2.5&nbsp;V</td></tr><tr><td>4.0</td><td>simple indicators</td><td>4&nbsp;V</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: tyre pressure", enunt: `A class 2.5 pressure gauge has a scale from 0 to 4&nbsp;bar and shows 2.2&nbsp;bar. Between what limits is the pressure? Is it suitable if the car says 2.3&nbsp;bar? (1&nbsp;bar = 10<sup>5</sup>&nbsp;Pa)`,
      seDa: [`class 2.5&nbsp;%`, `<i>p</i><sub>m</sub> = 4&nbsp;bar`, `<i>p</i> = 2.2&nbsp;bar`], si: [`${q("epsK")} = 0.025`, `<i>p</i><sub>m</sub> = 4·10<sup>5</sup>&nbsp;Pa`, `<i>p</i> = 2.2·10<sup>5</sup>&nbsp;Pa`],
      pasi: [`Δ<i>p</i> = ${q("epsK")}<i>p</i><sub>m</sub> = 0.025 × 4·10<sup>5</sup>&nbsp;Pa = 10<sup>4</sup>&nbsp;Pa`, `The pressure is between 2.1·10<sup>5</sup>&nbsp;Pa and 2.3·10<sup>5</sup>&nbsp;Pa.`, `The recommended value is at the edge of the interval. The difference is no larger than the error of the gauge, so we cannot say for sure that the pressure is too low.`], r: `<i>p</i> = (2.2 ± 0.1)&nbsp;bar` },
    { t: "exemplu", titlu: "Solved problem: which ammeter to choose", enunt: `We need to measure a current of about 0.8&nbsp;A. We have a class 0.5 ammeter with a 10&nbsp;A range and a class 1.5 one with a 1&nbsp;A range. Which gives the more accurate result?`,
      seDa: [`class 0.5; 10&nbsp;A`, `class 1.5; 1&nbsp;A`, `<i>I</i> = 0.8&nbsp;A`], si: [`<i>ε</i><sub>1</sub> = 0.005; <i>ε</i><sub>2</sub> = 0.015`],
      pasi: [`Δ<i>I</i><sub>1</sub> = 0.005 × 10&nbsp;A = 0.05&nbsp;A; ${fr(`Δ<i>I</i><sub>1</sub>`, `<i>I</i>`)} ≈ 6.3&nbsp;%`, `Δ<i>I</i><sub>2</sub> = 0.015 × 1&nbsp;A = 0.015&nbsp;A; ${fr(`Δ<i>I</i><sub>2</sub>`, `<i>I</i>`)} ≈ 1.9&nbsp;%`, `Here the right range matters more than the better class.`], r: `the second ammeter, with an error of 1.9&nbsp;%` },
    { t: "exemplu", titlu: "Solved problem: the error of a power", enunt: `A class 1.5 voltmeter with a 15&nbsp;V range shows 12&nbsp;V, and a class 2.5 ammeter with a 1&nbsp;A range shows 0.8&nbsp;A. What is the power of the bulb and with what error was it found? (When multiplying, relative errors add up.)`,
      seDa: [`<i>U</i> = 12&nbsp;V; <i>U</i><sub>m</sub> = 15&nbsp;V`, `<i>I</i> = 0.8&nbsp;A; <i>I</i><sub>m</sub> = 1&nbsp;A`], si: [`<i>ε</i><sub>U</sub> = 0.015; <i>ε</i><sub>I</sub> = 0.025`],
      pasi: [`<i>P</i> = <i>U</i><i>I</i> = 12 × 0.8&nbsp;W = 9.6&nbsp;W`, `Δ<i>U</i> = 0.015 × 15&nbsp;V = 0.225&nbsp;V; ${fr(`Δ<i>U</i>`, `<i>U</i>`)} ≈ 0.019`, `Δ<i>I</i> = 0.025 × 1&nbsp;A = 0.025&nbsp;A; ${fr(`Δ<i>I</i>`, `<i>I</i>`)} ≈ 0.031`, `${fr(`Δ<i>P</i>`, `<i>P</i>`)} = 0.019 + 0.031 = 0.05; Δ<i>P</i> = 0.05 × 9.6&nbsp;W ≈ 0.5&nbsp;W`], r: `<i>P</i> = (9.6 ± 0.5)&nbsp;W` },
    { t: "ret", titlu: "Remember", h: `<p>${q("sens")} = Δα/ΔX; ${q("cdiv")} = 1/${q("sens")}. Accuracy class: ${q("epsK")} = ${q("DX")}/${q("Xm")}, so ${q("DX")} = ${q("epsK")}${q("Xm")}.</p><p>Choose the range at which the pointer deflects as much as possible. With no class shown, the error is half the smallest division.</p>` },
    { t: "marimi", lista: ["sens", "cdiv", "DX", "Xm", "epsK"] },
    { t: "concepte", lista: ["calibration", "sensitivity of the instrument", "value of one division", "accuracy class", "absolute error", "full scale"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the marking 1.5 on the scale of an ammeter mean?", opt: ["The instrument measures at most 1.5&nbsp;A", "The absolute error is 1.5&nbsp;% of the full scale", "The relative error of any reading is 1.5&nbsp;%", "The instrument has 1.5 divisions per ampere"], c: 1, ex: "The accuracy class is the absolute error relative to the full scale, as a percentage." },
    { id: "q2", tip: "af", text: "The absolute error of an analogue instrument depends on the position of the pointer on the scale.", c: false, ex: "False. ΔX = εXmax is the same at any point of the scale; only the relative error of the reading changes." },
    { id: "q3", tip: "unic", text: "How do you choose the instrument's range so that the relative error of the measurement is as small as possible?", opt: ["The largest range", "The range at which the pointer deflects the most without going off the scale", "Any range", "The smallest range, even if the pointer goes off the scale"], c: 1, ex: "The absolute error is proportional to the full scale, so a small but sufficient range gives the smallest error." },
    { id: "q4", tip: "unic", text: "The accuracy class is not written on the scale. What absolute error do you take?", opt: ["One whole division", "Half the smallest division", "Zero", "10&nbsp;% of the reading"], c: 1, ex: "With no class shown, the reading error is taken as half the value of the smallest division." },
    { id: "q5", tip: "mult", text: "By which criteria are electrical measuring instruments classified?", opt: ["The quantity measured", "The kind of current", "The operating principle", "The accuracy class", "The colour of the case"], c: [0, 1, 2, 3], ex: "The colour of the case is not a classification criterion." },
    { id: "q6", tip: "unic", text: "The pointer of a milliammeter deflects by 40 divisions when the current increases by 20&nbsp;mA. What is its sensitivity?", opt: ["0.5&nbsp;div/mA", "2&nbsp;div/mA", "20&nbsp;div/mA", "800&nbsp;div/mA"], c: 1, ex: "S = Δα/ΔI = 40 div : 20 mA = 2 div/mA; the value of a division is 0.5 mA." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A class 2.5 ammeter has a full scale of 2&nbsp;A. Find the absolute error of the measurements made with it.",
      cer: [{ l: "ΔI", u: "A", v: 0.05 }], indiciu: "ΔI = εImax.",
      rez: { seDa: [`${q("epsK")} = 2.5&nbsp;%`, `${q("Xm")} = 2&nbsp;A`], si: [`${q("epsK")} = 0.025`], pasi: ["ΔI = 0.025 × 2&nbsp;A = 0.05&nbsp;A"], r: "ΔI = 0.05&nbsp;A" } },
    { id: "p2", nivel: 2, text: "A milliammeter with no accuracy class shown has a full scale of 100&nbsp;mA and 50 divisions. Find the absolute error of the reading.",
      cer: [{ l: "ΔI", u: "mA", v: 1 }], indiciu: "Calculate the value of a division and take half of it.",
      rez: { seDa: [`${q("Xm")} = 100&nbsp;mA`, "N = 50 divisions"], si: ["the result can be left in mA"], pasi: [`${q("cdiv")} = ${fr("100&nbsp;mA", "50")} = 2&nbsp;mA/div`, "ΔI = 0.5 × 2&nbsp;mA = 1&nbsp;mA"], r: "ΔI = 1&nbsp;mA" } },
    { id: "p3", nivel: 2, text: "A class 1.5 voltmeter has the ranges 3&nbsp;V and 30&nbsp;V. It is used to measure a voltage of 2.4&nbsp;V. Find the absolute error on each range.",
      cer: [{ l: "ΔU (3 V)", u: "V", v: 0.045 }, { l: "ΔU (30 V)", u: "V", v: 0.45 }], indiciu: "ΔU = εUmax for each range.",
      rez: { seDa: [`${q("epsK")} = 1.5&nbsp;%`, "ranges: 3&nbsp;V and 30&nbsp;V", "U = 2.4&nbsp;V"], si: [`${q("epsK")} = 0.015`], pasi: ["The 3&nbsp;V range: ΔU = 0.015 × 3 = 0.045&nbsp;V (relative error ≈ 1.9&nbsp;%)", "The 30&nbsp;V range: ΔU = 0.015 × 30 = 0.45&nbsp;V (relative error ≈ 19&nbsp;%)"], r: "0.045&nbsp;V and 0.45&nbsp;V; the 3&nbsp;V range is the right one" } },
    { id: "p4", nivel: 3, text: "The pointer of a milliammeter deflects by 40 divisions when the current increases by 20&nbsp;mA. Find the sensitivity of the instrument and the value of a division. What current does the pointer show when deflected by 75 divisions?",
      cer: [{ l: q("sens"), u: "div/mA", v: 2 }, { l: q("cdiv"), u: "mA", v: 0.5 }, { l: q("I"), u: "mA", v: 37.5 }], indiciu: "S = Δα/ΔI; C = 1/S; I = C · n.",
      rez: { seDa: ["Δα = 40 div", "ΔI = 20&nbsp;mA", "n = 75 div"], si: ["the quantities can be left in mA"], pasi: [`${q("sens")} = ${fr("Δα", "ΔI")} = ${fr("40 div", "20 mA")} = 2&nbsp;div/mA`, `${q("cdiv")} = ${fr("1", q("sens"))} = 0.5&nbsp;mA/div`, `${q("I")} = ${q("cdiv")} · n = 0.5 × 75 = 37.5&nbsp;mA`], r: `${q("sens")} = 2&nbsp;div/mA; ${q("cdiv")} = 0.5&nbsp;mA/div; ${q("I")} = 37.5&nbsp;mA` } }
  ]
};

/* ===================== Lucrarea de laborator 1 (ambele profiluri) ===================== */
P["c5-lab1"] = {
  tip: "lab", cap: "c5", lab: "labTEM", titlu: "Laboratory work 1. Determining the emf and the internal resistance of a source",
  scop: "Experimental study of Ohm's law for the complete circuit and determination of the emf and internal resistance of a source.",
  teorie: `<p>A voltmeter connected directly to the terminals of the source shows ${sb("U", "V")} = ${fr(`${q("emf")}${q("RV")}`, `${q("RV")} + ${q("rin")}`)}. The resistance of the voltmeter is much larger than the internal resistance of the source (${q("RV")} ≫ ${q("rin")}), so its reading is practically equal to the emf: ${sb("U", "V")} ≈ ${q("emf")}. We denote this value by ${sb("ℰ", "0")}.</p> <p>When the source powers a rheostat, the terminal voltage is ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}. The graph U(I) is a straight line: it crosses the voltage axis at the point ${q("emf")} and the current axis at the point ${q("Isc")}. For two points of the line:</p> <p style="text-align:center">${q("rin")} = ${fr(`${sb("U", "1")} − ${sb("U", "2")}`, `${sb("I", "2")} − ${sb("I", "1")}`)}</p> <p><b>Equipment and materials:</b> voltage source, rheostat, ammeter, voltmeter, switch, connecting wires.</p> <p><b>Questions:</b> 1. What does Ohm's law state for a section of a circuit and for the complete circuit? 2. What resistance should the voltmeter have, and why? 3. Why are positions of the rheostat with a very small resistance avoided?</p>`
};

/* ===================== Lucrarea de laborator 2 (profilul real) ===================== */
P["c5-lab2"] = {
  tip: "lab", cap: "c5", profil: "real", lab: "labRezistivitate", titlu: "Laboratory work 2. Determining the resistivity of a conductor",
  scop: "Experimental determination of the resistivity of a metal conductor using an ammeter and a voltmeter.",
  teorie: `<p>We use a <b>slide-wire potentiometer</b>: a metal wire stretched along a graduated ruler and a contact C that slides along it. Moving the contact changes the length ${q("lf")} of the part of the wire carrying the current. The rheostat adjusts the current.</p> <p>From ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}, ${q("Rr")} = ${fr(q("U"), q("I"))} and ${q("Sf")} = ${fr(`π${q("df")}<sup>2</sup>`, "4")} it follows that:</p> <p style="text-align:center">${q("rho")} = ${fr(`π${q("U")}${q("df")}<sup>2</sup>`, `4${q("I")}${q("lf")}`)}</p> <p><b>Errors.</b> The relative error is estimated with the formula <i>ε</i> = Δ<i>U</i>/<i>U</i> + Δ<i>I</i>/<i>I</i> + Δ<i>l</i>/<i>l</i> + 2Δ<i>d</i>/<i>d</i> + Δπ/π, and the absolute error is Δρ = <i>ε</i>ρ. The result is written as ρ = (ρ ± Δρ)&nbsp;Ω·m.</p> <p><b>Equipment and materials:</b> voltage source, rheostat, ammeter, voltmeter, slide-wire potentiometer, micrometer (or calliper), switch, connecting wires.</p> <p><b>Questions:</b> 1. How does the resistance of a conductor depend on its dimensions and substance? 2. What is resistivity and what is its unit? 3. Which measurement introduces the largest error?</p>`
};

/* ===================== Rezumat ===================== */
P["c5-rezumat"] = {
  tip: "rezumat", cap: "c5", titlu: "Summary of chapter V",
  cartonase: [
    ["Electric current", `The ordered motion of charge carriers; its direction is the direction of motion of positive charges. ${q("I")} = ${fr(q("Dq"), q("Dt"))}, in amperes.`],
    ["The current source", `In the source, extraneous forces carry the positive charges to the positive terminal. ${q("emf")} = ${fr(q("Lsec"), q("q"))}, in volts.`],
    ["Ohm's law for a section", `${q("I")} = ${fr(q("U"), q("Rr"))}; the resistance ${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} does not depend on U and I.`],
    ["Connecting resistors", `In series: the same current, ${q("Rsr")} = ${q("R1")} + ${q("R2")} + … In parallel: the same voltage, 1/${q("Rpl")} = 1/${q("R1")} + 1/${q("R2")} + …`],
    ["Work, power, Joule's law", `${q("Lc")} = ${q("I")}${q("U")}${q("t")}; ${q("P")} = ${q("I")}${q("U")}; ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}; 1&nbsp;kW·h = 3.6${p10(6)}&nbsp;J.`],
    ["The complete circuit", `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}; ${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}; in a short circuit ${q("Isc")} = ${fr(q("emf"), q("rin"))}.`],
    ["Power and efficiency", `${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)} for ${q("Rr")} = ${q("rin")}; ${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}.`],
    ["The multimeter", "Ammeter in series, voltmeter in parallel; start with the largest range; measure resistance with the source disconnected. “1” means the range is exceeded."],
    ["Extension: Kirchhoff", `Junction: Σ${q("I")} = 0. Loop: Σ${q("I")}${q("Rr")} = Σ${q("emf")}. Sources in series: n${q("emf")}, n${q("rin")}; in parallel: ${q("emf")}, ${q("rin")}/m.`],
    ["Extension: the instruments", `Shunt: ${q("Rsh")} = ${q("RA")}/(n − 1); series resistor: ${q("Rad")} = ${q("RV")}(n − 1). Accuracy class: ${q("DX")} = ${q("epsK")}${q("Xm")}.`]
  ],
  formule: [
    ["Current", `${q("I")} = ${fr(q("Dq"), q("Dt"))}`, "A"],
    ["Electromotive force", `${q("emf")} = ${fr(q("Lsec"), q("q"))}`, "V"],
    ["Ohm's law (section)", `${q("I")} = ${fr(q("U"), q("Rr"))}`, "A"],
    ["Resistance of a conductor", `${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))}`, "Ω"],
    ["Series connection", `${q("Rsr")} = ${q("R1")} + ${q("R2")}`, "Ω"],
    ["Parallel connection", `${fr("1", q("Rpl"))} = ${fr("1", q("R1"))} + ${fr("1", q("R2"))}`, "Ω"],
    ["Work of the current", `${q("Lc")} = ${q("I")}${q("U")}${q("t")}`, "J"],
    ["Power of the current", `${q("P")} = ${q("I")}${q("U")}`, "W"],
    ["Joule's law", `${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}`, "J"],
    ["Ohm's law (complete circuit)", `${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)}`, "A"],
    ["Terminal voltage of the source", `${q("U")} = ${q("emf")} − ${q("I")}${q("rin")}`, "V"],
    ["Short-circuit current", `${q("Isc")} = ${fr(q("emf"), q("rin"))}`, "A"],
    ["Maximum power", `${q("Pmax")} = ${fr(`${q("emf")}<sup>2</sup>`, `4${q("rin")}`)}`, "W"],
    ["Efficiency", `${q("eta")} = ${fr(q("Rr"), `${q("Rr")} + ${q("rin")}`)}`, "–"]
  ],
  obiective: [
    "I can explain what electric current is, what the conditions for it to exist are and what role the source plays.",
    "I can calculate the current, the charge carried and the work of the extraneous forces.",
    "I can apply Ohm's law for a section of a circuit and calculate the resistance of a conductor.",
    "I can calculate the equivalent resistance of resistor combinations and the currents in them.",
    "I can calculate the work and power of the current and the heat released according to Joule's law.",
    "I can apply Ohm's law for the complete circuit and calculate the efficiency and the maximum power.",
    "I can correctly measure voltage, current and resistance with the digital multimeter.",
    "I can determine experimentally the emf and the internal resistance of a source.",
    "Science profile: I can determine experimentally the resistivity of a conductor and estimate the errors."
  ],
  exemple: [
    { niv: "usor", text: "The voltage across a 40&nbsp;Ω resistor is 10&nbsp;V. What current flows through it, and what charge passes through its cross-section in 2&nbsp;min?",
      rez: { seDa: [`${q("Rr")} = 40${O}`, `${q("U")} = 10&nbsp;V`, `${q("t")} = 2&nbsp;min`], si: [`${q("t")} = 120&nbsp;s`], pasi: [`${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("10", "40")}&nbsp;A = 0.25&nbsp;A`, `${q("q")} = ${q("I")}${q("t")} = 0.25 × 120&nbsp;C = 30&nbsp;C`], r: `${q("I")} = 0.25&nbsp;A; ${q("q")} = 30&nbsp;C` } },
    { niv: "usor", text: "A current of 0.5&nbsp;A flows through the bulb of a desk lamp supplied with 220&nbsp;V. Find the power of the bulb and the energy used in 3&nbsp;h, in kilowatt-hours.",
      rez: { seDa: [`${q("U")} = 220&nbsp;V`, `${q("I")} = 0.5&nbsp;A`, `${q("t")} = 3&nbsp;h`], si: ["the energy is required in kW·h, so the time stays in hours"], pasi: [`${q("P")} = ${q("I")}${q("U")} = 0.5 × 220 = 110&nbsp;W = 0.11&nbsp;kW`, `W = ${q("P")}${q("t")} = 0.11&nbsp;kW × 3&nbsp;h = 0.33&nbsp;kW·h`], r: `${q("P")} = 110&nbsp;W; W = 0.33&nbsp;kW·h` } },
    { niv: "mediu", text: "The coil of a heater is made of nichrome wire (ρ = 1.1·10⁻⁶&nbsp;Ω·m) 2&nbsp;m long with a cross-sectional area of 0.5&nbsp;mm². Find the resistance of the coil and the current through it at a voltage of 4.4&nbsp;V.",
      rez: { seDa: [`${q("rho")} = ${s("1.1", -6, "Ω·m")}`, `${q("lf")} = 2&nbsp;m`, `${q("Sf")} = 0.5&nbsp;mm²`, `${q("U")} = 4.4&nbsp;V`], si: [`${q("Sf")} = ${s("5", -7, "m²")}`], pasi: [`${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = ${fr(`1.1${p10(-6)} × 2`, `5${p10(-7)}`)}${O} = 4.4${O}`, `${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("4.4", "4.4")}&nbsp;A = 1&nbsp;A`], r: `${q("Rr")} = 4.4${O}; ${q("I")} = 1&nbsp;A` } },
    { niv: "mediu", text: "A source with ℰ = 6&nbsp;V and r = 0.5&nbsp;Ω powers a 2.5&nbsp;Ω resistor. Find the current, the terminal voltage of the source and the efficiency of the circuit.",
      rez: { seDa: [`${q("emf")} = 6&nbsp;V`, `${q("rin")} = 0.5${O}`, `${q("Rr")} = 2.5${O}`], si: ["the data are in SI units"], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("6", "3")}&nbsp;A = 2&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 2 × 2.5 = 5&nbsp;V`, `${q("eta")} = ${fr("2.5", "3")} ≈ 83.3&nbsp;%`], r: `${q("I")} = 2&nbsp;A; ${q("U")} = 5&nbsp;V; ${q("eta")} ≈ 83.3&nbsp;%` } },
    { niv: "avansat", text: "The resistor R₁ = 3&nbsp;Ω is connected in series with two 6&nbsp;Ω resistors connected in parallel. The combination is connected to 18&nbsp;V. Find the current through each resistor and the total power.",
      rez: { seDa: [`${q("R1")} = 3${O}`, `${q("R2")} = ${sb("R", "3")} = 6${O}`, `${q("U")} = 18&nbsp;V`], si: ["the data are in SI units"], pasi: [`${sb("R", "23")} = ${fr("6", "2")}${O} = 3${O}; ${sb("R", "e")} = 3 + 3 = 6${O}`, `${q("I1")} = ${fr("18", "6")}&nbsp;A = 3&nbsp;A; in equal branches the current divides in half: ${q("I2")} = ${sb("I", "3")} = 1.5&nbsp;A`, `${q("P")} = ${q("U")}${q("I")} = 18 × 3 = 54&nbsp;W`], r: `${q("I1")} = 3&nbsp;A; ${q("I2")} = ${sb("I", "3")} = 1.5&nbsp;A; ${q("P")} = 54&nbsp;W` } },
    { niv: "avansat", text: "A source has ℰ = 12&nbsp;V and r = 2&nbsp;Ω. What external resistance gives the maximum power, and how large is it? What power and efficiency are obtained with a 6&nbsp;Ω resistor?",
      rez: { seDa: [`${q("emf")} = 12&nbsp;V`, `${q("rin")} = 2${O}`, `${q("Rr")} = 6${O}`], si: ["the data are in SI units"], pasi: [`The power is maximum for ${q("Rr")} = ${q("rin")} = 2${O}: ${q("Pmax")} = ${fr("12<sup>2</sup>", "4 × 2")}&nbsp;W = 18&nbsp;W`, `With 6${O}: ${q("I")} = ${fr("12", "6 + 2")}&nbsp;A = 1.5&nbsp;A; ${q("P")} = ${q("I")}<sup>2</sup>${q("Rr")} = 2.25 × 6 = 13.5&nbsp;W`, `${q("eta")} = ${fr("6", "8")} = 75&nbsp;%`], r: `${q("Pmax")} = 18&nbsp;W at 2${O}; with 6${O}: ${q("P")} = 13.5&nbsp;W, ${q("eta")} = 75&nbsp;%` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c5-evaluare-r"] = {
  tip: "evaluare", cap: "c5", profil: "real", titlu: "Summative assessment · Chapter V · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "If the length of a wire triples, its resistance increases ___ times.", c: ["3", "three"] },
        { text: "The forces of non-electric nature acting in the source are called ___ forces.", c: ["extraneous", "external", "non-electric"] },
        { text: "In a ___ connection of resistors the voltage is the same across all of them.", c: ["parallel"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["Resistivity", "Electromotive force", "Power of the current", "Electric charge"], dr: ["A·s", "W", "Ω·m", "V"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The short-circuit current equals the ratio of the emf to the internal resistance.", c: true },
        { text: "In a series connection the equivalent resistance is smaller than the smallest of the resistances.", c: false },
        { text: "The power delivered by the source to the external circuit is maximum when the external resistance equals the internal one.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The short circuit`, `The fuse`, `The rheostat`], dr: [`Gradually changes the current in the circuit`, `The external resistance is almost zero and the current is very large`, `Breaks the circuit when the current is too large`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `A copper wire (<i>ρ</i> = 1.7·10<sup>−8</sup> Ω·m) is 20&nbsp;m long and has a cross-section of 1&nbsp;mm². Find the resistance of the wire and the power lost in it at a current of 10&nbsp;A.`, cer: [{ l: "<i>R</i>", u: `Ω`, v: 0.34, p: 1.5 }, { l: "<i>P</i>", u: `W`, v: 34, p: 1.5 }],
      rez: { seDa: [`<i>ρ</i> = 1.7·10<sup>−8</sup> Ω·m`, `<i>l</i> = 20&nbsp;m`, `<i>S</i> = 1&nbsp;mm²`, `<i>I</i> = 10&nbsp;A`], si: [`<i>S</i> = 10<sup>−6</sup> m²`], pasi: [`<i>R</i> = ${fr(`<i>ρl</i>`, `<i>S</i>`)} = ${fr(`1.7·10<sup>−8</sup> × 20`, `10<sup>−6</sup>`)} = 0.34&nbsp;Ω`, `<i>P</i> = <i>I</i><sup>2</sup><i>R</i> = 100 × 0.34 = 34&nbsp;W`], r: `0.34&nbsp;Ω; 34&nbsp;W` } },
    { id: "e6", pct: 3, tip: "prob", text: "A current of 0.8&nbsp;A flows through a conductor with a resistance of 15&nbsp;Ω. Find: a) the voltage between the ends of the conductor; b) the charge that passes through its cross-section in 50&nbsp;s.",
      cer: [{ l: q("U"), u: "V", v: 12, p: 1.5 }, { l: q("q"), u: "C", v: 40, p: 1.5 }],
      rez: { seDa: [`${q("Rr")} = 15${O}`, `${q("I")} = 0.8&nbsp;A`, `${q("t")} = 50&nbsp;s`], si: ["the data are in SI units"], pasi: [`a) ${q("U")} = ${q("I")}${q("Rr")} = 0.8 × 15 = 12&nbsp;V`, `b) ${q("q")} = ${q("I")}${q("t")} = 0.8 × 50 = 40&nbsp;C`], r: `${q("U")} = 12&nbsp;V; ${q("q")} = 40&nbsp;C` } },
    { id: "e7", pct: 3, tip: "prob", text: "The resistor R₁ = 4&nbsp;Ω is connected in series with the parallel combination of the resistors R₂ = 12&nbsp;Ω and R₃ = 6&nbsp;Ω. A current of 2&nbsp;A flows through R₁. Find: a) the equivalent resistance; b) the current through R₃; c) the voltage applied to the combination.",
      cer: [{ l: sb("R", "e"), u: "Ω", v: 8, p: 1 }, { l: sb("I", "3"), u: "A", v: 1.333, p: 1 }, { l: q("U"), u: "V", v: 16, p: 1 }],
      rez: { seDa: [`${q("R1")} = 4${O}; ${q("R2")} = 12${O}; ${sb("R", "3")} = 6${O}`, `${q("I1")} = 2&nbsp;A`], si: ["the data are in SI units"], pasi: [`a) ${sb("R", "23")} = ${fr("12 × 6", "18")}${O} = 4${O}; ${sb("R", "e")} = 4 + 4 = 8${O}`, `b) ${sb("U", "23")} = ${q("I1")}${sb("R", "23")} = 2 × 4 = 8&nbsp;V; ${sb("I", "3")} = ${fr("8", "6")}&nbsp;A ≈ 1.33&nbsp;A`, `c) ${q("U")} = ${q("I1")}${sb("R", "e")} = 2 × 8 = 16&nbsp;V`], r: `${sb("R", "e")} = 8${O}; ${sb("I", "3")} ≈ 1.33&nbsp;A; ${q("U")} = 16&nbsp;V` } },
    { id: "e8", pct: 3, tip: "prob", text: "When a 1&nbsp;Ω resistor is connected to a source, a power of 16&nbsp;W is developed in it. If the resistor is replaced with a 4&nbsp;Ω one, the power is still 16&nbsp;W. Find: a) the emf of the source; b) its internal resistance; c) the efficiency of the circuit in the second case.",
      cer: [{ l: q("emf"), u: "V", v: 12, p: 1 }, { l: q("rin"), u: "Ω", v: 2, p: 1 }, { l: q("eta"), u: "%", v: 66.67, p: 1 }],
      rez: { seDa: [`${q("R1")} = 1${O}; ${sb("P", "1")} = 16&nbsp;W`, `${q("R2")} = 4${O}; ${sb("P", "2")} = 16&nbsp;W`], si: ["the data are in SI units"], pasi: [`From P = I²R: ${q("I1")} = ${rad(fr("16", "1"))} = 4&nbsp;A; ${q("I2")} = ${rad(fr("16", "4"))} = 2&nbsp;A`, `${q("emf")} = ${q("I1")}(${q("R1")} + ${q("rin")}) = ${q("I2")}(${q("R2")} + ${q("rin")}) ⇒ 4 + 4r = 8 + 2r ⇒ ${q("rin")} = 2${O}; ${q("emf")} = 4 × 3 = 12&nbsp;V`, `${q("eta")} = ${fr(q("R2"), `${q("R2")} + ${q("rin")}`)} = ${fr("4", "6")} ≈ 66.7&nbsp;%`], r: `${q("emf")} = 12&nbsp;V; ${q("rin")} = 2${O}; ${q("eta")} ≈ 66.7&nbsp;%` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c5-evaluare-u"] = {
  tip: "evaluare", cap: "c5", profil: "uman", titlu: "Summative assessment · Chapter V · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "Electric current is the ___ motion of charged particles.", c: ["ordered", "directed"] },
        { text: "The SI unit of electric resistance is the ___ .", c: ["ohm", "Ω", "ohms"] },
        { text: "In a ___ connection of resistors the same current flows through all of them.", c: ["series"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["Electric resistance", "Current", "Work of the current", "Voltage"], dr: ["V", "J", "Ω", "A"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "In metals the free carriers of electric charge are electrons.", c: true },
        { text: "The resistance of a wire does not depend on its length.", c: false },
        { text: "The ammeter is connected in parallel with the load.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The ammeter`, `The voltmeter`, `The fuse`], dr: [`Breaks the circuit when the current is too large`, `Is connected in series with the load`, `Is connected in parallel with the load`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `An electric heater of 1100&nbsp;W works at a voltage of 220&nbsp;V. Find the current through it and its resistance.`, cer: [{ l: "<i>I</i>", u: `A`, v: 5, p: 1.5 }, { l: "<i>R</i>", u: `Ω`, v: 44, p: 1.5 }],
      rez: { seDa: [`<i>P</i> = 1100&nbsp;W`, `<i>U</i> = 220&nbsp;V`], si: [`the quantities are in SI`], pasi: [`<i>I</i> = ${fr(`<i>P</i>`, `<i>U</i>`)} = ${fr(`1100`, `220`)} = 5&nbsp;A`, `<i>R</i> = ${fr(`<i>U</i>`, `<i>I</i>`)} = ${fr(`220`, `5`)} = 44&nbsp;Ω`], r: `5&nbsp;A; 44&nbsp;Ω` } },
    { id: "e6", pct: 3, tip: "prob", text: "A charge of 36&nbsp;C passes through the cross-section of a conductor in 2&nbsp;min. Find: a) the current; b) how long it takes for a charge of 90&nbsp;C to pass through the cross-section.",
      cer: [{ l: q("I"), u: "A", v: 0.3, p: 1.5 }, { l: q("t"), u: "s", v: 300, p: 1.5 }],
      rez: { seDa: [`${q("q")} = 36&nbsp;C`, `${q("t")} = 2&nbsp;min`, `${q("q")}′ = 90&nbsp;C`], si: [`${q("t")} = 120&nbsp;s`], pasi: [`a) ${q("I")} = ${fr(q("q"), q("t"))} = ${fr("36", "120")}&nbsp;A = 0.3&nbsp;A`, `b) ${q("t")}′ = ${fr(`${q("q")}′`, q("I"))} = ${fr("90", "0.3")}&nbsp;s = 300&nbsp;s`], r: `${q("I")} = 0.3&nbsp;A; ${q("t")}′ = 300&nbsp;s = 5&nbsp;min` } },
    { id: "e7", pct: 3, tip: "prob", text: "The resistors R₁ = 6&nbsp;Ω and R₂ = 3&nbsp;Ω are connected in parallel, and their combination is connected in series with R₃ = 4&nbsp;Ω. A current of 1.5&nbsp;A flows through R₃. Find: a) the equivalent resistance of the circuit; b) the current through R₂.",
      cer: [{ l: sb("R", "e"), u: "Ω", v: 6, p: 1.5 }, { l: q("I2"), u: "A", v: 1, p: 1.5 }],
      rez: { seDa: [`${q("R1")} = 6${O}; ${q("R2")} = 3${O}; ${sb("R", "3")} = 4${O}`, `${sb("I", "3")} = 1.5&nbsp;A`], si: ["the data are in SI units"], pasi: [`a) ${sb("R", "12")} = ${fr("6 × 3", "9")}${O} = 2${O}; ${sb("R", "e")} = 2 + 4 = 6${O}`, `b) ${sb("U", "12")} = ${sb("I", "3")}${sb("R", "12")} = 1.5 × 2 = 3&nbsp;V; ${q("I2")} = ${fr("3", "3")}&nbsp;A = 1&nbsp;A`], r: `${sb("R", "e")} = 6${O}; ${q("I2")} = 1&nbsp;A` } },
    { id: "e8", pct: 3, tip: "prob", text: "A 17.5&nbsp;Ω load is connected to the terminals of a source with an emf of 9&nbsp;V and an internal resistance of 0.5&nbsp;Ω. Find: a) the current; b) the heat released in the load in 5&nbsp;min.",
      cer: [{ l: q("I"), u: "A", v: 0.5, p: 1.5 }, { l: q("Qj"), u: "J", v: 1312.5, p: 1.5 }],
      rez: { seDa: [`${q("emf")} = 9&nbsp;V`, `${q("rin")} = 0.5${O}`, `${q("Rr")} = 17.5${O}`, `${q("t")} = 5&nbsp;min`], si: [`${q("t")} = 300&nbsp;s`], pasi: [`a) ${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("9", "18")}&nbsp;A = 0.5&nbsp;A`, `b) ${q("Qj")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")} = 0.25 × 17.5 × 300&nbsp;J = 1312.5&nbsp;J`], r: `${q("I")} = 0.5&nbsp;A; ${q("Qj")} ≈ 1.31&nbsp;kJ` } }
  ]
};
})();
