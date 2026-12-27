/* Capitolul 5. Echilibrul de rotație (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație. În probleme g = 10 N/kg, dacă nu se spune altfel. Greutatea pârghiei și a scripetelui
   și frecarea se neglijează, dacă nu se spune altfel. Forțele pornesc din punctul de aplicație. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [F1, F2, b, b1, b2, F, G, m, g, h, lp, cf, L, t, Pu, d, eta, Lu, Lc, N, Ff] = ["F1", "F2", "b", "b1", "b2", "F", "G", "m", "g", "h", "lp", "cf", "L", "t", "Pu", "d", "eta", "Lu", "Lc", "N", "Ff"].map((k) => q(k));
const d1 = q("d", "<i>d</i><sub>1</sub>"), d2 = q("d", "<i>d</i><sub>2</sub>"), L1 = q("L", "<i>L</i><sub>1</sub>"), L2 = q("L", "<i>L</i><sub>2</sub>");
const Ps = q("P", "<i>P</i><sub>s</sub>"), LA = q("L", "<i>L</i><sub>A</sub>"), LR = q("L", "<i>L</i><sub>R</sub>"), FA = q("F", "<i>F</i><sub>A</sub>");
const m1 = q("m", "<i>m</i><sub>1</sub>"), m2 = q("m", "<i>m</i><sub>2</sub>"), G1 = q("G", "<i>G</i><sub>1</sub>"), G2 = q("G", "<i>G</i><sub>2</sub>");
const g10 = `${g} = 10&nbsp;N/kg`;

/* ===================== 5.1 ===================== */
T["5-1"] = {
  intro: "With a crowbar you can shift a stone you could never lift with your hands. Shears cut sheet metal, pincers pull out a nail. All of these are levers. You will learn what a lever is, when it is in balance and why gaining in force does not mean gaining in mechanical work.",
  invata: [
    { t: "p", h: "In everyday life we often have to overcome a large force with a small one: lift a load, shift a stone block, cut sheet metal. For this, people invented devices that change the size of a force or its direction." },
    { t: "def", titlu: "Simple machines", h: "<p>Devices that serve to transform a force are called <b>machines</b>.</p><p>The simplest machines are the <b>lever</b>, the <b>pulley</b>, the <b>inclined plane</b>, the wedge, the wheel and axle and the screw. They have been used for thousands of years and are part of many modern machines.</p>" },
    { t: "ist", titlu: "The Pyramid of Khufu", h: "The largest Egyptian pyramid is 147&nbsp;m high and is made of about 2&nbsp;300&nbsp;000 stone blocks, each with an average mass of 2.5&nbsp;tonnes. According to the Greek historian Herodotus, about 100&nbsp;000 people worked on it for 30 years. The blocks were moved using the inclined plane, levers and other simple machines." },
    { t: "def", titlu: "The lever", h: `<p>A <b>lever</b> is a simple machine made of a rigid body, usually a bar, that can turn about an axis. The axis passes through the <b>fulcrum</b> O.</p><p>Usually two forces act on a lever: the <b>effort</b> ${F1}, which we apply, and the <b>load</b> ${F2}, which has to be overcome. We neglect the weight of the lever and friction.</p>` },
    { t: "fig", id: "parghii", foto: "img/t51-tipuri.webp", h: 756, cap: "The three kinds of levers. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 3.6, y: 6, t: "First-class lever", d: "The fulcrum O lies between the point where the effort is applied and the point where the load acts. Examples: the crowbar, scissors, pliers, the balance, the seesaw.", k: ["o1"] },
        { x: 53.8, y: 6, t: "Second-class lever", d: "The point where the load acts lies between the fulcrum and the point where the effort is applied. Examples: the wheelbarrow, the nutcracker, the bottle opener.", k: ["o2"] },
        { x: 3.6, y: 56, t: "Third-class lever", d: "The point where the effort is applied lies between the fulcrum and the point where the load acts. Examples: tweezers, the human forearm, the fishing rod.", k: ["o3"] },
        { x: 21.5, y: 17, t: "The arms of the forces", d: "The arm b<sub>1</sub> is the distance from the fulcrum to the line of action of the effort, and b<sub>2</sub> is the distance to the line of action of the load. The smaller force has the longer arm.", k: ["brat"] }
      ] },
    { t: "def", titlu: "Kinds of levers", h: "<p><b>First class</b>: the fulcrum is between the points where the two forces are applied.</p><p><b>Second class</b>: the load acts between the fulcrum and the effort.</p><p><b>Third class</b>: the effort acts between the fulcrum and the load.</p>" },
    { t: "stop", q: "A wheelbarrow lifts its load with the help of its wheel, and a person holds the handles. What kind of lever is a wheelbarrow?",
      opt: ["first class", "second class", "third class", "it is not a lever"], c: 1,
      ex: "The fulcrum is the wheel's axle, the load is in the middle and the person (the effort) acts at the end. It is a second-class lever.",
      indiciu: "Find the fulcrum and see what lies between it and the person's hands." },
    { t: "p", h: "The turning effect of a force depends not only on its size but also on its distance from the axis of rotation. A door opens easily if you push near the handle and very hard if you push near the hinges. This distance is called the <b>arm of the force</b>." },
    { t: "fig", id: "brat", foto: "img/t51-suport.webp", h: 756, cap: "The arm of a force is the perpendicular drawn from the fulcrum to the line of action of the force. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 54, y: 25, t: "The fulcrum", d: "The lever's axis of rotation passes through point O. The arms are always measured from this point.", k: ["o"] },
        { x: 98, y: 10, t: "The line of action", d: "The dotted line is the straight line along which the force F<sub>1</sub> acts. It is the extension of the force arrow.", k: ["suport"] },
        { x: 75, y: 26, t: "The arm of the force", d: "The arm b<sub>1</sub> is the shortest distance from the fulcrum to the line of action, that is, the length of the perpendicular. When the force is slanted, its arm is shorter than the distance to the point of application.", k: ["brat1"] },
        { x: 19, y: 30, t: "The load", d: "The force F<sub>2</sub> is vertical and the bar is horizontal, so its arm b<sub>2</sub> is just the distance from O to the point of application.", k: ["brat2"] }
      ] },
    { t: "def", titlu: "The arm of the force", h: `<p>The <b>arm of a force</b> ${b} is the shortest distance between the axis of rotation and the line of action of the force, that is, the length of the perpendicular drawn from the fulcrum to the line along which the force acts.</p><p>The SI unit of the arm is the metre (m).</p>` },
    { t: "p", h: "A lever can turn about the fulcrum or stay at rest. <b>Rotational motion</b> is motion in which all points of a body move along circles whose centres lie on one straight line, called the axis of rotation." },
    { t: "def", titlu: "Rotational balance", h: "<p>The state of rest or of uniform rotation of a body about an axis is called <b>rotational balance</b>.</p><p>The balance of a lever depends on the forces acting on it and on the arms of these forces.</p>" },
    { t: "sim", nume: "parghie" },
    { t: "fbox", titlu: "of the lever's balance condition", f: `${fr(F1, F2)} = ${fr(b2, b1)} &nbsp; or &nbsp; ${F1} · ${b1} = ${F2} · ${b2}`, q: ["F1", "F2", "b1", "b2"],
      forme: { F1: `${F1} = ${fr(`${F2} · ${b2}`, b1)}`, F2: `${F2} = ${fr(`${F1} · ${b1}`, b2)}`, b1: `${b1} = ${fr(`${F2} · ${b2}`, F1)}`, b2: `${b2} = ${fr(`${F1} · ${b1}`, F2)}` },
      nota: "A lever acted on by two forces is in balance when the ratio of the forces equals the inverse ratio of their arms." },
    { t: "p", h: `The balance condition shows that a lever changes the force as many times as the arm of the effort is longer than the arm of the load. The ratio ${fr(F2, F1)} is called the <b>mechanical advantage</b>.` },
    { t: "stop", q: "The arms of a balanced lever are 20&nbsp;cm and 60&nbsp;cm. A force of 10&nbsp;N acts on the long arm. What force acts on the short arm?",
      opt: ["3.3&nbsp;N", "10&nbsp;N", "30&nbsp;N", "120&nbsp;N"], c: 2,
      ex: "F<sub>2</sub> = F<sub>1</sub> · b<sub>1</sub> : b<sub>2</sub> = 10&nbsp;N × 60&nbsp;cm : 20&nbsp;cm = 30&nbsp;N. The force on the arm that is 3 times shorter is 3 times larger.",
      indiciu: "The short arm is 3 times shorter than the long arm." },
    { t: "exemplu", enunt: "A crowbar 1.5&nbsp;m long is used to shift a stone. The fulcrum is 30&nbsp;cm from the end under the stone, and a person presses on the other end with a force of 200&nbsp;N. What force does the crowbar overcome? What is the mechanical advantage?",
      seDa: ["l = 1.5&nbsp;m", `${b2} = 30&nbsp;cm`, `${F1} = 200&nbsp;N`], si: [`${b2} = 0.3&nbsp;m`],
      pasi: [`${b1} = l − ${b2} = 1.5&nbsp;m − 0.3&nbsp;m = 1.2&nbsp;m`, `${F1} · ${b1} = ${F2} · ${b2}, so ${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("200&nbsp;N × 1.2&nbsp;m", "0.3&nbsp;m")} = 800&nbsp;N`, `Mechanical advantage: ${fr(F2, F1)} = ${fr("800&nbsp;N", "200&nbsp;N")} = 4`],
      r: `${F2} = 800&nbsp;N; mechanical advantage of 4` },
    { t: "fig", id: "foto-ranga", foto: "img/t51-ranga.webp", alt: "The crowbar from the problem, not drawn to scale. The man's small force overcomes a force 4 times greater.", cap: "The crowbar from the problem, not drawn to scale. The man's small force overcomes a force 4 times greater. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 63, y: 80, t: "The fulcrum", d: "The small rock under the bar. The bar turns about the point O.", k: ["o"] },
        { x: 12, y: 41, t: "The effort", d: "The man pushes down with F<sub>1</sub> = 200 N at the long end of the bar.", k: ["a"] },
        { x: 78, y: 71, t: "The load", d: "The stone presses on the short end with F<sub>2</sub> = 800 N, pointing down.", k: ["b"] },
        { x: 52, y: 27.5, t: "The arms", d: "b<sub>1</sub> = 1.2 m and b<sub>2</sub> = 0.3 m. Check: 200 N × 1.2 m = 800 N × 0.3 m.", k: ["br"] }
      ] },
    { t: "p", h: "If a lever gives a gain in force, does it also give a gain in mechanical work? Let us see how far the ends of the lever move when it turns." },
    { t: "fig", id: "regulaAur", foto: "img/t51-suport.webp", h: 756, cap: "The end of the long arm moves a greater distance than the end of the short arm. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 97, y: 7, t: "The end of the long arm", d: "The effort F<sub>1</sub>, the smaller force, moves the long end down by the distance d<sub>1</sub>.", k: ["d1"] },
        { x: 25.5, y: 9, t: "The end of the short arm", d: "The load F<sub>2</sub>, the larger force, is overcome over a smaller distance d<sub>2</sub>. The distances are proportional to the arms: d<sub>1</sub> : d<sub>2</sub> = b<sub>1</sub> : b<sub>2</sub>.", k: ["d2"] },
        { x: 61, y: 62, t: "The work of the two forces", d: "F<sub>1</sub> · d<sub>1</sub> = F<sub>2</sub> · d<sub>2</sub>. The work of the effort equals the work of the load: there is no gain in work.", k: ["d1", "d2"] }
      ] },
    { t: "def", titlu: "The golden rule of mechanics", h: `<p>A lever gives no gain in mechanical work: ${L1} = ${F1} · ${d1} equals ${L2} = ${F2} · ${d2}.</p><p><b>Whatever is gained in force is lost in distance, by the same factor.</b> This rule, established by Archimedes, holds for all simple machines.</p>` },
    { t: "ist", img: "img/savant-arhimede.webp", sursa: "As imagined by the painter Domenico Fetti, c. 1620", titlu: "Archimedes (about 287–212 BC)", h: "A Greek scholar from Syracuse. He stated the law of the lever and the \"golden rule\" of mechanics. He is said to have written to King Hiero: \"Give me a place to stand and I will move the Earth.\" Calculations show, however, that pushing with a force of 600&nbsp;N he would have needed about 3 · 10<sup>13</sup> years to move the Earth by one centimetre." },
    { t: "exp", titlu: "Experiment at home", h: "Place a 30&nbsp;cm ruler on a round pencil, with the pencil under the 15 mark. Put one coin at one end and two identical coins on the other side. Where must the two coins go for the ruler to balance? Measure the arms and check whether the number of coins times the arm is the same on both sides." },
    { t: "fig", id: "foto-monede", foto: "img/t51-monede.webp", alt: "The ruler in equilibrium: two coins lie twice as close to the pencil as a single one. Compare with your result.", cap: "The ruler in equilibrium: two coins lie twice as close to the pencil as a single one. Compare with your result. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55, y: 79, t: "The pencil", d: "It is the fulcrum O, right under the middle of the ruler.", k: ["o"] },
        { x: 5, y: 45, t: "One coin", d: "It lies at the distance b<sub>1</sub> from the pencil. The product is 1 · b<sub>1</sub>.", k: ["a"] },
        { x: 80, y: 42, t: "Two coins", d: "They press twice as hard, so they lie at b<sub>2</sub> = b<sub>1</sub> : 2. The product 2 · b<sub>2</sub> equals 1 · b<sub>1</sub>.", k: ["b"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>A lever is in balance when ${F1} · ${b1} = ${F2} · ${b2}: the smaller force acts on the longer arm.</p><p>The arm of a force is the shortest distance from the fulcrum to the line of action of the force.</p><p>A lever gives no gain in work: whatever is gained in force is lost in distance.</p>` },
    { t: "marimi", lista: ["F1", "F2", "b1", "b2"] },
    { t: "concepte", lista: ["simple machine", "the lever", "fulcrum", "effort", "load", "arm of a force", "rotational balance", "mechanical advantage", "golden rule of mechanics"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the arm of a force?",
      opt: ["the length of the lever", "the distance from the point where the force acts to the end of the lever", "the shortest distance from the fulcrum to the line of action of the force", "the length of the arrow that shows the force"], c: 2,
      ex: "The arm of a force is the length of the perpendicular drawn from the fulcrum to the line of action of the force." },
    { id: "q2", tip: "comp", text: "The SI unit of the arm of a force is the ___ (write the unit symbol).", c: ["m", "metre", "meter", "metres", "meters"], ex: "The arm is a distance, so it is measured in metres." },
    { id: "q3", tip: "af", text: "The smaller force that balances the lever acts on the longer arm.", c: true, ex: "True. From F<sub>1</sub> · b<sub>1</sub> = F<sub>2</sub> · b<sub>2</sub>, the smaller force has the longer arm." },
    { id: "q4", tip: "af", text: "A lever can give a gain in mechanical work.", c: false, ex: "False. A lever gives a gain in force, but the same factor is lost in distance, so the work stays the same." },
    { id: "q5", tip: "pot", text: "Match each object with its kind of lever.",
      st: ["scissors", "the wheelbarrow", "tweezers", "a balance with equal arms"], dr: ["first class", "second class", "third class"], c: [0, 1, 2, 0] },
    { id: "q6", tip: "mult", text: "Tick the objects that work as levers.",
      opt: ["pliers", "the crowbar", "a nail", "the bottle opener", "a ruler lying on the table"], c: [0, 1, 3],
      ex: "Pliers, the crowbar and the bottle opener turn about a fulcrum. A nail and a ruler lying on the table have no axis of rotation." },
    { id: "q7", tip: "comp", text: "The arms of a balanced lever are 5&nbsp;cm and 40&nbsp;cm. A force of 15&nbsp;N acts on the long arm. The force on the short arm is ___ N.", num: true, c: [120], ex: "F<sub>2</sub> = 15&nbsp;N × 40&nbsp;cm : 5&nbsp;cm = 120&nbsp;N." },
    { id: "q8", tip: "unic", text: "Why do we open the shears as wide as possible when cutting sheet metal?",
      opt: ["so that the metal sits as close as possible to the pivot, where the arm of the load is short", "to cut faster", "to make the arm of the effort shorter", "to gain in mechanical work"], c: 0,
      ex: "The metal ends up close to the pivot, so the arm of the load gets shorter and the mechanical advantage grows." },
    { id: "q9", tip: "unic", text: "A lever gives a mechanical advantage of 5. The end of the long arm moves down 50&nbsp;cm. How far does the other end rise?",
      opt: ["5&nbsp;cm", "10&nbsp;cm", "50&nbsp;cm", "250&nbsp;cm"], c: 1,
      ex: "Whatever is gained in force is lost in distance: 50&nbsp;cm : 5 = 10&nbsp;cm." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The arms of a balanced lever are 10&nbsp;cm and 60&nbsp;cm. The smaller force acting on the lever is 2&nbsp;N. Find the larger force.",
      cer: [{ l: F2, u: "N", v: 12 }],
      indiciu: "The smaller force acts on the longer arm.",
      rez: { seDa: [`${b1} = 60&nbsp;cm`, `${b2} = 10&nbsp;cm`, `${F1} = 2&nbsp;N`], si: [`${b1} = 0.6&nbsp;m`, `${b2} = 0.1&nbsp;m`], pasi: [`${F1} · ${b1} = ${F2} · ${b2}, so ${F2} = ${fr(`${F1} · ${b1}`, b2)}`, `${F2} = ${fr("2&nbsp;N × 0.6&nbsp;m", "0.1&nbsp;m")} = 12&nbsp;N`], r: `${F2} = 12&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A crowbar gives a mechanical advantage of 15. A person presses on it with a force of 400&nbsp;N. What force does the crowbar overcome, and what is the mass of a body it can lift? (g = 10&nbsp;N/kg)",
      cer: [{ l: F2, u: "N", v: 6000 }, { l: m, u: "kg", v: 600 }],
      indiciu: "The load is 15 times the effort and equals the weight of the body.",
      rez: { seDa: [`${fr(F2, F1)} = 15`, `${F1} = 400&nbsp;N`, g10], si: ["the data are in SI"], pasi: [`${F2} = 15 · ${F1} = 15 × 400&nbsp;N = 6000&nbsp;N`, `${F2} = ${G} = ${m} · ${g}, so ${m} = ${fr(F2, g)} = ${fr("6000&nbsp;N", "10&nbsp;N/kg")} = 600&nbsp;kg`], r: `${F2} = 6000&nbsp;N; ${m} = 600&nbsp;kg` } },
    { id: "p3", nivel: 2, text: "Forces of 30&nbsp;N and 120&nbsp;N act at the ends of a horizontal first-class lever. The arm of the larger force is 4&nbsp;cm. Find the arm of the smaller force and the length of the lever if it is in balance.",
      cer: [{ l: b1, u: "m", v: 0.16 }, { l: "l", u: "m", v: 0.2 }],
      indiciu: "In a first-class lever the fulcrum is between the forces, so its length is the sum of the arms.",
      rez: { seDa: [`${F1} = 30&nbsp;N`, `${F2} = 120&nbsp;N`, `${b2} = 4&nbsp;cm`], si: [`${b2} = 0.04&nbsp;m`], pasi: [`${b1} = ${fr(`${F2} · ${b2}`, F1)} = ${fr("120&nbsp;N × 0.04&nbsp;m", "30&nbsp;N")} = 0.16&nbsp;m`, `l = ${b1} + ${b2} = 0.16&nbsp;m + 0.04&nbsp;m = 0.2&nbsp;m`], r: `${b1} = 16&nbsp;cm; l = 20&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "Forces of 5&nbsp;N and 20&nbsp;N act at the ends of a lever 1&nbsp;m long, and the lever is in balance. How far from the point where the larger force acts is the fulcrum?",
      cer: [{ l: b2, u: "m", v: 0.2 }],
      indiciu: "Call the arm of the larger force x. The arm of the smaller force is 1&nbsp;m − x.",
      rez: { seDa: [`${F1} = 5&nbsp;N`, `${F2} = 20&nbsp;N`, "l = 1&nbsp;m"], si: ["the data are in SI"], pasi: [`${b2} = x, ${b1} = l − x`, `${F1} · (l − x) = ${F2} · x: 5 · (1 − x) = 20 · x, so 5 = 25 · x`, `x = ${fr("5", "25")}&nbsp;m = 0.2&nbsp;m`], r: `${b2} = 0.2&nbsp;m = 20&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "A nail puller is a lever with arms of 4&nbsp;cm and 36&nbsp;cm. A force of 30&nbsp;N acts on the long arm. Find the force holding the nail in the board. How far does the hand move if the nail comes out of the board by 5&nbsp;mm?",
      cer: [{ l: F2, u: "N", v: 270 }, { l: d1, u: "m", v: 0.045 }],
      indiciu: "Whatever is gained in force is lost in distance.",
      rez: { seDa: [`${b1} = 36&nbsp;cm`, `${b2} = 4&nbsp;cm`, `${F1} = 30&nbsp;N`, `${d2} = 5&nbsp;mm`], si: [`${b1} = 0.36&nbsp;m`, `${b2} = 0.04&nbsp;m`, `${d2} = 0.005&nbsp;m`],
        pasi: [`${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("30&nbsp;N × 0.36&nbsp;m", "0.04&nbsp;m")} = 270&nbsp;N`, `The mechanical advantage is ${fr("270&nbsp;N", "30&nbsp;N")} = 9, so ${d1} = 9 · ${d2} = 9 × 0.005&nbsp;m = 0.045&nbsp;m`], r: `${F2} = 270&nbsp;N; ${d1} = 4.5&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Bodies with masses of 2&nbsp;kg and 4&nbsp;kg hang from the ends of a light bar 1.2&nbsp;m long. How far from the lighter body must the fulcrum be placed for the bar to balance? With what force does the support act on the bar? (g = 10&nbsp;N/kg)",
      cer: [{ l: b1, u: "m", v: 0.8 }, { l: N, u: "N", v: 60 }],
      indiciu: "The weights act downwards, so the support has to hold the bar with a force equal to their sum.",
      rez: { seDa: [`${m1} = 2&nbsp;kg`, `${m2} = 4&nbsp;kg`, "l = 1.2&nbsp;m", g10], si: ["the data are in SI"],
        pasi: [`${G1} = ${m1} · ${g} = 20&nbsp;N; ${G2} = ${m2} · ${g} = 40&nbsp;N`, `${b1} = x, ${b2} = l − x: 20 · x = 40 · (1.2 − x), so 60 · x = 48 and x = 0.8&nbsp;m`, `The bar is at rest, so the support force balances both weights: ${N} = ${G1} + ${G2} = 20&nbsp;N + 40&nbsp;N = 60&nbsp;N`], r: `${b1} = 0.8&nbsp;m; ${N} = 60&nbsp;N` } }
  ]
};

/* ===================== 5.2 ===================== */
T["5-2"] = {
  intro: "A flag rises up the pole when you pull the rope down, and a crane lifts concrete blocks with wheels that cables run over. These wheels are pulleys. You will learn how a fixed pulley differs from a movable pulley and what gain each one gives.",
  invata: [
    { t: "p", h: "A pulley is a wheel with a groove around its rim that can turn about an axle through its centre. A string or cable runs in the groove. A frame with a hook is attached to the axle." },
    { t: "fig", id: "foto-carlig", foto: "img/t52-carlig.webp", alt: "The hook block of a crane: the wheels, the axle, the frame and the hook.", cap: "The hook block of a crane: the wheels, the axle, the frame and the hook. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 63, y: 17, t: "The grooved wheels", d: "Each cable runs in the groove around the rim of a wheel, so that it does not slip off.", k: ["r"] },
        { x: 83, y: 31, t: "The axle", d: "It passes through the centre of the wheels. All the wheels turn about it.", k: ["a"] },
        { x: 77, y: 54, t: "The frame", d: "The thick steel plates hold the axle and connect it to the hook.", k: ["f"] },
        { x: 80, y: 83, t: "The hook", d: "The body to be lifted hangs from it. The whole block rises together with the body, so it is a movable pulley.", k: ["c"] }
      ] },
    { t: "def", titlu: "The pulley", h: "<p>A <b>pulley</b> is a simple machine made of a wheel with a grooved rim that turns about an axle through its centre.</p><p>A pulley whose axle stays in place is called a <b>fixed pulley</b>. A pulley whose axle moves together with the body is called a <b>movable pulley</b>.</p>" },
    { t: "fig", id: "scripeti", foto: "img/t52-suport.webp", h: 756, cap: "A fixed pulley and a movable pulley in balance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41, y: 26, t: "The axle of the fixed pulley", d: "The fixed pulley is attached to a support and its axle stays in place. The wheel only turns.", k: ["fix"] },
        { x: 18.5, y: 74, t: "The load", d: "The body hangs on the string. The load F<sub>2</sub> equals the weight of the body.", k: ["f2a"] },
        { x: 46, y: 67, t: "The effort on the fixed pulley", d: "We pull the string down with a force F<sub>1</sub> equal to F<sub>2</sub>. A fixed pulley gives no gain in force, but it changes the direction of the force.", k: ["f1a"] },
        { x: 51.5, y: 21, t: "The fixed end of the string", d: "With a movable pulley one end of the string is tied to the support at point C.", k: ["c"] },
        { x: 75, y: 52, t: "The movable pulley", d: "The body hangs from the pulley's axle. When we pull the string, the pulley rises with the body. The body is held by two parts of the string.", k: ["mobil"] },
        { x: 78, y: 26, t: "The effort on the movable pulley", d: "Each part of the string holds half the weight, so the effort F<sub>1</sub> is half of F<sub>2</sub>.", k: ["f1b"] }
      ] },
    { t: "def", titlu: "What each pulley does", h: `<p>A <b>fixed pulley</b> gives no gain in force. In balance ${F1} = ${F2}. It is used to change the direction of the effort: you pull down and the body goes up.</p><p>A <b>movable pulley</b> gives a gain in force of two. In balance the effort is half the load.</p>` },
    { t: "fig", id: "foto-steag", foto: "img/t52-steag.webp", alt: "The flag is raised with a fixed pulley: the student pulls down and the flag goes up.", cap: "The flag is raised with a fixed pulley: the student pulls down and the flag goes up. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 44.5, y: 6, t: "The fixed pulley", d: "It is attached to the top of the pole. Its axle stays in place while the wheel turns.", k: ["s"] },
        { x: 38, y: 77, t: "The effort", d: "The student pulls the rope down with the force F<sub>1</sub>. This is easier than pulling up.", k: ["a"] },
        { x: 69, y: 36, t: "The load", d: "It is the force of gravity on the flag. If we neglect friction and the weight of the rope, F<sub>1</sub> = F<sub>2</sub>: there is no gain in force, only its direction changes.", k: ["b"] }
      ] },
    { t: "fbox", titlu: "of the movable pulley", f: `${F1} = ${fr(F2, "2")}`, q: ["F1", "F2"],
      forme: { F2: `${F2} = 2 · ${F1}` }, nota: "The relation holds when the parts of the string are vertical and the weight of the pulley and friction are neglected." },
    { t: "stop", q: "A body weighing 80&nbsp;N is lifted steadily with a movable pulley. What force is applied to the end of the string?",
      opt: ["20&nbsp;N", "40&nbsp;N", "80&nbsp;N", "160&nbsp;N"], c: 1,
      ex: "A movable pulley gives a gain in force of two: F<sub>1</sub> = 80&nbsp;N : 2 = 40&nbsp;N.",
      indiciu: "The body is held by two parts of the string." },
    { t: "p", h: "The golden rule of mechanics also holds for the pulley. Watch how far the hand and the body move." },
    { t: "fig", id: "scripeteMobil", cap: "Movable pulley: the body rises by h and the hand rises by 2h. Use the arrows.", pasi: [
        { t: "The body hangs on the movable pulley. The hand holds the free end of the string.", on: ["start"], ascunde: ["final", "h", "dh"] },
        { t: "We pull the string steadily. The body and the pulley rise to a height <b>h</b>.", on: ["final", "h"], ascunde: ["start", "dh"] },
        { t: "Each part of the string got shorter by h, so the hand rose by <b>2h</b>. We gained a factor of two in force but lost the same factor in distance: F<sub>1</sub> · 2h = F<sub>2</sub> · h.", on: ["final", "h", "dh"], ascunde: ["start"] }
      ] },
    { t: "def", titlu: "The golden rule for the pulley", h: `<p>With a movable pulley the end of the string moves twice as far as the body: ${d1} = 2${h}.</p><p>The work of the effort ${F1} · ${d1} = ${fr(F2, "2")} · 2${h} = ${F2} · ${h} equals the work of the load. A pulley gives no gain in mechanical work.</p>` },
    { t: "sim", nume: "scripete" },
    { t: "p", h: `If the weight of the movable pulley ${Ps} is not small, the string also has to hold the pulley. The load is then the sum of the weights of the body and the pulley: ${F2} = ${G} + ${Ps}, and ${F1} = ${fr(`${G} + ${Ps}`, "2")}.` },
    { t: "exemplu", enunt: "A body is lifted steadily with a movable pulley weighing 20&nbsp;N. A force of 160&nbsp;N is applied to the free end of the string. Find the mass of the body. Neglect friction. (g = 10&nbsp;N/kg)",
      seDa: [`${Ps} = 20&nbsp;N`, `${F1} = 160&nbsp;N`, g10], si: ["the data are in SI"],
      pasi: [`${F1} = ${fr(`${G} + ${Ps}`, "2")}, so ${G} = 2 · ${F1} − ${Ps} = 2 × 160&nbsp;N − 20&nbsp;N = 300&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("300&nbsp;N", "10&nbsp;N/kg")} = 30&nbsp;kg`],
      r: `${m} = 30&nbsp;kg` },
    { t: "ext", titlu: "For the curious", h: "Cranes and gyms use systems of several pulleys called <b>block and tackle</b>. A block and tackle with two movable pulleys holds the body on four parts of the string and gives a gain in force of four. In return, the end of the string has to be pulled four times as far as the body rises." },
    { t: "fig", id: "foto-palan", foto: "img/t52-palan.webp", alt: "A block and tackle with two fixed and two movable pulleys lifts an engine.", cap: "A block and tackle with two fixed and two movable pulleys lifts an engine. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41, y: 31, t: "Four rope sections", d: "The load is shared by the four sections that hold the movable pulleys.", k: ["r"] },
        { x: 41, y: 44, t: "The movable pulleys", d: "They rise together with the engine. When the engine rises by h, each section gets shorter by h.", k: ["m"] },
        { x: 65, y: 34, t: "The effort", d: "The free end of the rope is pulled with F<sub>1</sub> = F<sub>2</sub> : 4, if we neglect friction and the weight of the pulleys. The end moves a distance of 4h.", k: ["a"] },
        { x: 63, y: 86, t: "The load", d: "It is the force of gravity on the engine, F<sub>2</sub>.", k: ["b"] }
      ] },
    { t: "exp", titlu: "Experiment at home", h: "Tie one end of a thread to a door handle, pass the thread under an empty spool with a small bag of sweets hanging from it, and pull the free end up through a rubber band. Compare how much the band stretches when you hold the bag directly and when you lift it with the spool. Measure how far the bag rises and how far your hand rises." },
    { t: "ret", titlu: "Remember", h: `<p>A fixed pulley gives no gain in force (${F1} = ${F2}), but it changes the direction of the force.</p><p>A movable pulley gives a gain in force of two (${F1} = ${fr(F2, "2")}), but the hand moves twice as far.</p><p>Pulleys give no gain in mechanical work.</p>` },
    { t: "marimi", lista: ["F1", "F2", "h", "d"] },
    { t: "concepte", lista: ["pulley", "fixed pulley", "movable pulley", "mechanical advantage", "golden rule of mechanics", "block and tackle"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is a fixed pulley used for?",
      opt: ["to gain a factor of two in force", "to change the direction of the force", "to gain in mechanical work", "to shorten the distance the hand moves"], c: 1,
      ex: "A fixed pulley gives no gain in force. It lets you pull down or sideways while the body goes up." },
    { id: "q2", tip: "comp", text: "A movable pulley gives a gain in force of ___ .", num: true, c: [2], ex: "F<sub>1</sub> = F<sub>2</sub> : 2." },
    { id: "q3", tip: "af", text: "With a fixed pulley the wheel's axle moves together with the body.", c: false, ex: "False. The axle of a fixed pulley stays in place. The axle moves with a movable pulley." },
    { id: "q4", tip: "af", text: "With a movable pulley the hand moves twice as far as the body.", c: true, ex: "True. We gain a factor of two in force but lose the same factor in distance." },
    { id: "q5", tip: "comp", text: "A 30&nbsp;kg body is lifted steadily with a movable pulley. The applied force is ___ N. (g = 10&nbsp;N/kg)", num: true, c: [150], ex: "G = 300&nbsp;N, F<sub>1</sub> = 300&nbsp;N : 2 = 150&nbsp;N." },
    { id: "q6", tip: "pot", text: "Match each pulley with its property.",
      st: ["the fixed pulley", "the movable pulley", "a block and tackle with two movable pulleys"], dr: ["F<sub>1</sub> = F<sub>2</sub>", "F<sub>1</sub> = F<sub>2</sub> : 2", "F<sub>1</sub> = F<sub>2</sub> : 4"], c: [0, 1, 2] },
    { id: "q7", tip: "mult", text: "Tick the true statements about the movable pulley.",
      opt: ["the body is held by two parts of the string", "it gives a gain in force of two", "it doubles the mechanical work gained", "its axle rises together with the body"], c: [0, 1, 3],
      ex: "No simple machine gives a gain in mechanical work." },
    { id: "q8", tip: "unic", text: "The end of the string of a movable pulley rose by 3&nbsp;m. How far did the body rise?",
      opt: ["1.5&nbsp;m", "3&nbsp;m", "6&nbsp;m", "0.75&nbsp;m"], c: 0, ex: "The body rises half as far as the end of the string: 3&nbsp;m : 2 = 1.5&nbsp;m." },
    { id: "q9", tip: "unic", text: "What machine is at the top of a flagpole, where you pull the rope down to make the flag go up?",
      opt: ["a fixed pulley", "a movable pulley", "an inclined plane", "a second-class lever"], c: 0,
      ex: "The wheel at the top of the pole stays in place and changes the direction of the force: you pull down, the flag goes up." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A body with a mass of 25&nbsp;kg is lifted steadily with a fixed pulley. What force is applied to the end of the string? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 250 }],
      indiciu: "A fixed pulley gives no gain in force.",
      rez: { seDa: [`${m} = 25&nbsp;kg`, g10], si: ["the data are in SI"], pasi: [`${F2} = ${G} = ${m} · ${g} = 25&nbsp;kg × 10&nbsp;N/kg = 250&nbsp;N`, `For a fixed pulley ${F1} = ${F2} = 250&nbsp;N`], r: `${F1} = 250&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A sack with a mass of 36&nbsp;kg is lifted steadily with a movable pulley. What force is applied to the end of the string? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 180 }],
      indiciu: "A movable pulley gives a gain in force of two.",
      rez: { seDa: [`${m} = 36&nbsp;kg`, g10], si: ["the data are in SI"], pasi: [`${F2} = ${G} = ${m} · ${g} = 36&nbsp;kg × 10&nbsp;N/kg = 360&nbsp;N`, `${F1} = ${fr(F2, "2")} = ${fr("360&nbsp;N", "2")} = 180&nbsp;N`], r: `${F1} = 180&nbsp;N` } },
    { id: "p3", nivel: 2, text: "A body with a mass of 20&nbsp;kg is lifted steadily with a movable pulley, and the end of the string rises by 4&nbsp;m. How high does the body rise? What force is applied and how much work does it do? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 2 }, { l: F1, u: "N", v: 100 }, { l: L, u: "J", v: 400 }],
      indiciu: "The body rises half as far as the end of the string.",
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${d} = 4&nbsp;m`, g10], si: ["the data are in SI"],
        pasi: [`${h} = ${fr(d, "2")} = ${fr("4&nbsp;m", "2")} = 2&nbsp;m`, `${F1} = ${fr(`${m} · ${g}`, "2")} = ${fr("200&nbsp;N", "2")} = 100&nbsp;N`, `${L} = ${F1} · ${d} = 100&nbsp;N × 4&nbsp;m = 400&nbsp;J (the same as ${G} · ${h} = 200&nbsp;N × 2&nbsp;m)`], r: `${h} = 2&nbsp;m; ${F1} = 100&nbsp;N; ${L} = 400&nbsp;J` } },
    { id: "p4", nivel: 2, text: "A movable pulley weighs 15&nbsp;N. A force of 220&nbsp;N is applied to the free end of the string. What is the mass of the body lifted steadily? Neglect friction. (g = 10&nbsp;N/kg)",
      cer: [{ l: m, u: "kg", v: 42.5 }],
      indiciu: "The string holds both the body and the pulley: 2 · F<sub>1</sub> = G + P<sub>s</sub>.",
      rez: { seDa: [`${Ps} = 15&nbsp;N`, `${F1} = 220&nbsp;N`, g10], si: ["the data are in SI"], pasi: [`2 · ${F1} = ${G} + ${Ps}, so ${G} = 2 × 220&nbsp;N − 15&nbsp;N = 425&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("425&nbsp;N", "10&nbsp;N/kg")} = 42.5&nbsp;kg`], r: `${m} = 42.5&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "A crate of bricks is lifted steadily with a movable pulley to a height of 15&nbsp;m in 1&nbsp;min. The force applied to the end of the string is 300&nbsp;N. Find the mechanical work done and the power developed.",
      cer: [{ l: L, u: "J", v: 9000 }, { l: Pu, u: "W", v: 150 }],
      indiciu: "The end of the string moves twice as far as the crate.",
      rez: { seDa: [`${h} = 15&nbsp;m`, `${t} = 1&nbsp;min`, `${F1} = 300&nbsp;N`], si: [`${t} = 60&nbsp;s`], pasi: [`${d} = 2 · ${h} = 30&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 30&nbsp;m = 9000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("9000&nbsp;J", "60&nbsp;s")} = 150&nbsp;W`], r: `${L} = 9&nbsp;kJ; ${Pu} = 150&nbsp;W` } },
    { id: "p6", nivel: 3, text: "A body with a mass of 60&nbsp;kg is lifted by a system of a movable pulley and a fixed pulley, so that the worker pulls the string down. The end of the string moves down 3&nbsp;m. What force does the worker apply, how high does the body rise and how much mechanical work does the worker do? (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 300 }, { l: h, u: "m", v: 1.5 }, { l: L, u: "J", v: 900 }],
      indiciu: "The fixed pulley only changes the direction of the force. The gain in force comes from the movable pulley.",
      rez: { seDa: [`${m} = 60&nbsp;kg`, `${d} = 3&nbsp;m`, g10], si: ["the data are in SI"],
        pasi: [`${G} = ${m} · ${g} = 600&nbsp;N; movable pulley: ${F1} = ${fr(G, "2")} = 300&nbsp;N; the fixed pulley does not change the size of the force`, `${h} = ${fr(d, "2")} = ${fr("3&nbsp;m", "2")} = 1.5&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 3&nbsp;m = 900&nbsp;J`], r: `${F1} = 300&nbsp;N; ${h} = 1.5&nbsp;m; ${L} = 900&nbsp;J` } }
  ]
};

/* ===================== 5.3 ===================== */
T["5-3"] = {
  intro: "Barrels are rolled into a lorry up a sloping board, and mountain roads climb in zigzags. Why do we not go straight up? You will learn what an inclined plane is, how much it multiplies force and how the golden rule of mechanics applies here.",
  invata: [
    { t: "def", titlu: "The inclined plane", h: `<p>A plane that makes an acute angle with the horizontal plane is called an <b>inclined plane</b>.</p><p>An inclined plane has a length ${lp} (along the surface) and a height ${h} (vertically).</p>` },
    { t: "fig", id: "plan", foto: "img/t53-masa.webp", h: 756, cap: "The forces on a body pulled steadily up a smooth inclined plane. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 54.2, y: 74, t: "The force of gravity", d: "The force of gravity G acts at the centre of the body and points vertically down, not perpendicular to the plane.", k: ["G"] },
        { x: 37, y: 44, t: "The normal reaction force", d: "The plane acts on the body with a force N perpendicular to its surface. It acts on the contact surface.", k: ["N"] },
        { x: 62.2, y: 25.5, t: "The effort", d: "The force F pulls the body along the plane, parallel to it. On a smooth plane it is smaller than the weight: F = G · h : l.", k: ["F"] },
        { x: 92.5, y: 54, t: "The height of the plane", d: "The height h is the vertical distance between the base of the plane and its top.", k: ["h"] },
        { x: 59, y: 13.5, t: "The length of the plane", d: "The length l is the distance along the plane from the base to the top. It is greater than the height.", k: ["l"] }
      ] },
    { t: "p", h: `A body with weight ${G} can be lifted steadily to a height ${h} vertically, with a force equal to its weight. The work done is ${L} = ${G} · ${h}. The same body can be moved up a smooth inclined plane with a force ${F} directed along the plane. Then the work is ${L} = ${F} · ${lp}. The body reaches the same height, so the work is the same: ${F} · ${lp} = ${G} · ${h}.` },
    { t: "fbox", titlu: "of the effort on an inclined plane", f: `${F} = ${G} · ${fr(h, lp)}`, q: ["F", "G", "h", "lp"],
      forme: { G: `${G} = ${fr(`${F} · ${lp}`, h)}`, h: `${h} = ${fr(`${F} · ${lp}`, G)}`, lp: `${lp} = ${fr(`${G} · ${h}`, F)}` },
      nota: "The relation holds when the body is pulled steadily, parallel to the plane, and friction is neglected." },
    { t: "def", titlu: "Mechanical advantage", h: `<p>The height of the plane is less than its length, so the effort is smaller than the weight. An inclined plane multiplies force by as many times as its length is greater than its height.</p>` },
    { t: "fbox", titlu: "of the mechanical advantage of an inclined plane", f: `${cf} = ${fr(G, F)} = ${fr(lp, h)}`, q: ["cf", "G", "F", "lp", "h"],
      forme: { G: `${G} = ${cf} · ${F}`, F: `${F} = ${fr(G, cf)}` },
      nota: "The longer the plane for the same height, the smaller the force needed." },
    { t: "stop", q: "An inclined plane is 1.2&nbsp;m high and 4.8&nbsp;m long. What is its mechanical advantage if friction is neglected?",
      opt: ["2 times", "4 times", "6 times", "no gain"], c: 1,
      ex: "x = l : h = 4.8&nbsp;m : 1.2&nbsp;m = 4.",
      indiciu: "Divide the length of the plane by its height." },
    { t: "sim", nume: "plan" },
    { t: "p", h: "The gain in force is paid for with distance: to raise a body by h, you have to pull it the longer distance l. The golden rule of mechanics holds for the inclined plane too. That is why stairs slope, mountain roads zigzag and ramps for buggies are long." },
    { t: "fig", id: "foto-serpentine", foto: "img/t53-serpentine.webp", alt: "A road with hairpin bends is a very long inclined plane.", cap: "A road with hairpin bends is a very long inclined plane. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 73, y: 60, t: "The long road", d: "The bends make the length l of the road greater, but the height h the car climbs stays the same.", k: ["l"] },
        { x: 25, y: 44, t: "Straight up", d: "A straight road up the slope would be much shorter but very steep: the car would need a much greater traction force.", k: ["h"] },
        { x: 60, y: 54, t: "The car", d: "On the gentler road the engine pulls with a smaller force but over a greater distance. We gain in force and lose in distance.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-rampa", foto: "img/t53-rampa.webp", alt: "The ramp and the stairs rise to the same height.", cap: "The ramp and the stairs rise to the same height. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 33, y: 88, t: "The length of the ramp", d: "The longer the ramp, the gentler the slope and the smaller the force needed to go up.", k: ["l"] },
        { x: 60, y: 55, t: "The height", d: "It is the same for the ramp and for the stairs, so the work done against gravity is also the same.", k: ["h"] },
        { x: 88, y: 51, t: "The stairs", d: "The way is shorter, but it cannot be climbed in a wheelchair. That is why buildings must also have a ramp.", k: ["t"] }
      ] },
    { t: "exemplu", enunt: "A barrel with a mass of 120&nbsp;kg is rolled steadily into a lorry up a board 3&nbsp;m long. The lorry's platform is 1&nbsp;m high. What force is applied to the barrel along the board and how much mechanical work is done? Neglect friction. (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 120&nbsp;kg`, `${lp} = 3&nbsp;m`, `${h} = 1&nbsp;m`, g10], si: ["the data are in SI"],
      pasi: [`${G} = ${m} · ${g} = 120&nbsp;kg × 10&nbsp;N/kg = 1200&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 1200&nbsp;N × ${fr("1&nbsp;m", "3&nbsp;m")} = 400&nbsp;N`, `${L} = ${F} · ${lp} = 400&nbsp;N × 3&nbsp;m = 1200&nbsp;J (the same as ${G} · ${h})`],
      r: `${F} = 400&nbsp;N; ${L} = 1200&nbsp;J` },
    { t: "fig", id: "foto-butoi", foto: "img/t53-butoi.webp", alt: "The barrel from the problem, moved into the truck along the plank.", cap: "The barrel from the problem, moved into the truck along the plank. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37, y: 14, t: "The effort", d: "It points along the plank: F = G · h : l = 400 N. It is 3 times smaller than the weight.", k: ["f"] },
        { x: 54.5, y: 65.5, t: "The weight", d: "G = m · g = 1200 N, vertically down. This is the force needed to lift the barrel straight up.", k: ["g"] },
        { x: 33.5, y: 91.5, t: "The length of the plane", d: "l = 3 m. The barrel lies across the plank so that it rolls: this way the friction is much smaller than if it were pushed along the plank.", k: ["l"] },
        { x: 91, y: 86, t: "The height of the plane", d: "h = 1 m, from the ground to the truck bed. The gain in force is l : h = 3.", k: ["h"] }
      ] },
    { t: "p", h: `In reality the body rubs against the plane. The effort then also has to overcome friction: ${F} = ${G} · ${fr(h, lp)} + ${Ff}. The work of the effort is greater than the work needed to lift the body.` },
    { t: "ext", titlu: "Going further: the efficiency of simple machines", h: `<p>The work done to lift the body, ${Lu} = ${m} · ${g} · ${h}, is called <b>useful work</b>. The work done by the effort, ${Lc} = ${F} · ${lp}, is called <b>total work</b> (work input).</p><p>The ratio of useful work to total work is called <b>efficiency</b> and is written with the Greek letter η (eta): η = ${fr(Lu, Lc)} · 100&nbsp;%.</p><p>Because of friction the efficiency of any machine is less than 100&nbsp;%. A smoother inclined plane has a higher efficiency.</p>` },
    { t: "fbox", titlu: "of efficiency", f: `${eta} = ${fr(Lu, Lc)} · 100&nbsp;%`, q: ["eta", "Lu", "Lc"],
      forme: { Lu: `${Lu} = ${eta} · ${Lc}`, Lc: `${Lc} = ${fr(Lu, eta)}` }, nota: "In the rearranged formulas efficiency is written as a decimal (for example, 0.8 instead of 80&nbsp;%)." },
    { t: "exp", titlu: "Experiment at home", h: "Tie a rubber band to a toy car and lift it straight up by 20&nbsp;cm. Then move it to the same height up a sloping book resting on a pile of exercise books. Compare how much the band stretches. Make the book steeper and repeat. When is the force smaller?" },
    { t: "ret", titlu: "Remember", h: `<p>On a smooth inclined plane ${F} · ${lp} = ${G} · ${h}, so ${F} = ${G} · ${fr(h, lp)}.</p><p>An inclined plane multiplies force by as many times as its length is greater than its height: ${fr(G, F)} = ${fr(lp, h)}.</p><p>The gain in force is paid for with distance: an inclined plane gives no gain in mechanical work.</p>` },
    { t: "marimi", lista: ["F", "G", "h", "lp", "cf", "eta"] },
    { t: "concepte", lista: ["inclined plane", "length of the plane", "height of the plane", "mechanical advantage", "golden rule of mechanics", "useful work", "total work", "efficiency"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is an inclined plane?",
      opt: ["a vertical plane", "a plane that makes an acute angle with the horizontal plane", "a smooth horizontal surface", "a vertical ladder"], c: 1, ex: "An inclined plane makes an acute angle with the horizontal." },
    { id: "q2", tip: "comp", text: "An inclined plane is 1.5&nbsp;m high and 3&nbsp;m long. Its mechanical advantage is ___ .", num: true, c: [2], ex: "x = l : h = 3&nbsp;m : 1.5&nbsp;m = 2." },
    { id: "q3", tip: "af", text: "On a smooth inclined plane the force that pulls the body steadily is smaller than the body's weight.", c: true, ex: "True. F = G · h : l, and h &lt; l." },
    { id: "q4", tip: "af", text: "An inclined plane gives a gain in mechanical work.", c: false, ex: "False. We gain in force, but the body has to be pulled a longer distance." },
    { id: "q5", tip: "unic", text: "Which way does the force of gravity on a body on an inclined plane point?",
      opt: ["perpendicular to the plane", "down along the plane", "vertically down", "up along the plane"], c: 2,
      ex: "The force of gravity always points vertically, towards the centre of the Earth. The force perpendicular to the plane is the normal reaction." },
    { id: "q6", tip: "mult", text: "Tick the examples that use an inclined plane.",
      opt: ["a ramp for buggies", "a zigzag mountain road", "a well sweep", "the sloping stairs between floors", "scissors"], c: [0, 1, 3],
      ex: "The well sweep and scissors are levers." },
    { id: "q7", tip: "comp", text: "A body weighing 600&nbsp;N is pulled steadily up a smooth plane 1&nbsp;m high and 4&nbsp;m long. The effort is ___ N.", num: true, c: [150], ex: "F = 600&nbsp;N × 1&nbsp;m : 4&nbsp;m = 150&nbsp;N." },
    { id: "q8", tip: "unic", text: "Two planes have the same height. The first is 2&nbsp;m long, the second 5&nbsp;m. On which one is the body moved up with a smaller force?",
      opt: ["on the first", "on the second", "the force is the same", "it cannot be decided"], c: 1, ex: "For the same height, the longer plane gives a greater gain in force." },
    { id: "q9", tip: "unic", text: "A machine does 800&nbsp;J of useful work out of 1000&nbsp;J of total work. What is its efficiency?",
      opt: ["8&nbsp;%", "80&nbsp;%", "125&nbsp;%", "200&nbsp;%"], c: 1, ex: "η = 800&nbsp;J : 1000&nbsp;J · 100&nbsp;% = 80&nbsp;%." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An inclined plane is 2&nbsp;m high and 8&nbsp;m long. What is its mechanical advantage? Neglect friction.",
      cer: [{ l: cf, u: "", v: 4 }],
      indiciu: "The mechanical advantage is the ratio of the length of the plane to its height.",
      rez: { seDa: [`${h} = 2&nbsp;m`, `${lp} = 8&nbsp;m`], si: ["the data are in SI"], pasi: [`${cf} = ${fr(lp, h)} = ${fr("8&nbsp;m", "2&nbsp;m")} = 4`], r: `${cf} = 4` } },
    { id: "p2", nivel: 1, text: "How long must a smooth inclined plane 1&nbsp;m high be for a 90&nbsp;kg body to be moved up steadily with a force of 180&nbsp;N? (g = 10&nbsp;N/kg)",
      cer: [{ l: lp, u: "m", v: 5 }],
      indiciu: "Express the length from F · l = G · h.",
      rez: { seDa: [`${h} = 1&nbsp;m`, `${m} = 90&nbsp;kg`, `${F} = 180&nbsp;N`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 900&nbsp;N`, `${lp} = ${fr(`${G} · ${h}`, F)} = ${fr("900&nbsp;N × 1&nbsp;m", "180&nbsp;N")} = 5&nbsp;m`], r: `${lp} = 5&nbsp;m` } },
    { id: "p3", nivel: 2, text: "A body with a mass of 600&nbsp;g is moved steadily up a smooth inclined plane 0.8&nbsp;m long and 20&nbsp;cm high. What force parallel to the plane is applied and how much mechanical work does it do? (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 1.5 }, { l: L, u: "J", v: 1.2 }],
      indiciu: "Convert the mass and the height to SI, then use F = G · h : l.",
      rez: { seDa: [`${m} = 600&nbsp;g`, `${lp} = 0.8&nbsp;m`, `${h} = 20&nbsp;cm`, g10], si: [`${m} = 0.6&nbsp;kg`, `${h} = 0.2&nbsp;m`],
        pasi: [`${G} = ${m} · ${g} = 0.6&nbsp;kg × 10&nbsp;N/kg = 6&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 6&nbsp;N × ${fr("0.2&nbsp;m", "0.8&nbsp;m")} = 1.5&nbsp;N`, `${L} = ${F} · ${lp} = 1.5&nbsp;N × 0.8&nbsp;m = 1.2&nbsp;J`], r: `${F} = 1.5&nbsp;N; ${L} = 1.2&nbsp;J` } },
    { id: "p4", nivel: 2, text: "A worker moves an 80&nbsp;kg crate steadily up a smooth inclined plane 2.5&nbsp;m long and 0.5&nbsp;m high. Find the force the worker applies and the mechanical work done. (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 160 }, { l: L, u: "J", v: 400 }],
      indiciu: "The work of the effort equals G · h.",
      rez: { seDa: [`${m} = 80&nbsp;kg`, `${lp} = 2.5&nbsp;m`, `${h} = 0.5&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 800&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 800&nbsp;N × ${fr("0.5&nbsp;m", "2.5&nbsp;m")} = 160&nbsp;N`, `${L} = ${F} · ${lp} = 160&nbsp;N × 2.5&nbsp;m = 400&nbsp;J`], r: `${F} = 160&nbsp;N; ${L} = 400&nbsp;J` } },
    { id: "p5", nivel: 2, text: "One inclined plane is 5&nbsp;m long and 1&nbsp;m high, and another is 6&nbsp;m long and 1.5&nbsp;m high. Which gives the greater mechanical advantage? Neglect friction.",
      cer: [{ l: `${cf}<sub>1</sub>`, u: "", v: 5 }, { l: `${cf}<sub>2</sub>`, u: "", v: 4 }],
      indiciu: "Work out the ratio l : h for each plane.",
      rez: { seDa: ["l<sub>1</sub> = 5&nbsp;m, h<sub>1</sub> = 1&nbsp;m", "l<sub>2</sub> = 6&nbsp;m, h<sub>2</sub> = 1.5&nbsp;m"], si: ["the data are in SI"], pasi: [`${cf}<sub>1</sub> = ${fr("5&nbsp;m", "1&nbsp;m")} = 5`, `${cf}<sub>2</sub> = ${fr("6&nbsp;m", "1.5&nbsp;m")} = 4`, "The first plane gives the greater gain in force, even though it is shorter."], r: `${cf}<sub>1</sub> = 5; ${cf}<sub>2</sub> = 4; the first plane` } },
    { id: "p6", nivel: 3, text: "A 300&nbsp;kg crate is moved steadily up an inclined plane 10&nbsp;m long and 4&nbsp;m high. The friction force is 600&nbsp;N. Find the effort, its work and the efficiency of the plane. (g = 10&nbsp;N/kg)",
      cer: [{ l: F, u: "N", v: 1800 }, { l: Lc, u: "J", v: 18000 }, { l: eta, u: "%", v: 66.67, tol: 0.01 }],
      indiciu: "The work of the effort equals the work to lift the crate plus the work to overcome friction.",
      rez: { seDa: [`${lp} = 10&nbsp;m`, `${h} = 4&nbsp;m`, `${m} = 300&nbsp;kg`, `${Ff} = 600&nbsp;N`, g10], si: ["the data are in SI"],
        pasi: [`${G} = ${m} · ${g} = 3000&nbsp;N`, `${F} · ${lp} = ${G} · ${h} + ${Ff} · ${lp}, so ${F} = ${G} · ${fr(h, lp)} + ${Ff} = 3000&nbsp;N × ${fr("4&nbsp;m", "10&nbsp;m")} + 600&nbsp;N = 1800&nbsp;N`, `${Lc} = ${F} · ${lp} = 1800&nbsp;N × 10&nbsp;m = 18&nbsp;000&nbsp;J; ${Lu} = ${G} · ${h} = 3000&nbsp;N × 4&nbsp;m = 12&nbsp;000&nbsp;J`, `${eta} = ${fr(Lu, Lc)} · 100&nbsp;% = ${fr("12&nbsp;000&nbsp;J", "18&nbsp;000&nbsp;J")} · 100&nbsp;% ≈ 66.7&nbsp;%`],
        r: `${F} = 1800&nbsp;N; ${Lc} = 18&nbsp;kJ; ${eta} ≈ 66.7&nbsp;%` } }
  ]
};

/* ===================== 5.4 Lucrarea de laborator (pe FizicaLab) ===================== */
P["c5-lab54"] = {
  tip: "lab", cap: "c5", titlu: "Laboratory work \"Finding the work of the driving force and of the resistive force, and comparing them\"", lab: "l54", fl: true,
  desc: "You move a body steadily up an inclined plane and compare the work of the two forces on FizicaLab.",
  scop: "Finding the work of the driving force and of the resistive force when a body is moved steadily up an inclined plane, and comparing the values.",
  teorie: `<p>The weight of the body ${G} is measured with a spring balance. The body is pulled steadily up the sloping friction board, and the spring balance shows the driving force ${FA}. A ruler is used to measure the distance moved along the plane, ${d} and the height the body rose, ${h}.</p><p>Work of the driving force: ${LA} = ${FA} · ${d}. Work of the resistive force: ${LR} = ${G} · ${h}. Work out the ratio ${fr(LR, LA)} and repeat the measurements with slotted masses placed on the body. Because of friction ${LA} comes out larger than ${LR}. Reread topics 5.3 and 4.1.</p>`,
  materiale: "a stand with clamps, a friction board, a wooden block with a hook, a set of slotted masses, a spring balance, a ruler or tape measure.",
  legatura: `The results go in a table with the columns ${G}, ${h}, ${FA}, ${d}, ${LA}, ${LR} and ${fr(LR, LA)}, and then the conclusions are written.`,
  inapoi: ["#tema-5-3", "Topic 5.3"], inainte: ["#c5-rezumat", "Chapter summary"]
};

/* ===================== Rezumatul capitolului 5 ===================== */
P["c5-rezumat"] = {
  tip: "rezumat", cap: "c5", titlu: "Chapter 5 summary",
  cartonase: [
    ["Simple machines", "Devices that transform a force: they change its size or its direction. Examples: the lever, the pulley, the inclined plane."],
    ["The lever", "A rigid body that can turn about an axis through the fulcrum. There are three kinds, depending on where the fulcrum is."],
    [`Arm of a force ${b}`, "The shortest distance from the fulcrum to the line of action of the force. Measured in metres."],
    ["Rotational balance", "The state of rest or of uniform rotation of a body about an axis."],
    ["Balance condition of a lever", "F<sub>1</sub> · b<sub>1</sub> = F<sub>2</sub> · b<sub>2</sub>: the smaller force acts on the longer arm."],
    ["The fixed pulley", "Its axle stays in place. It gives no gain in force (F<sub>1</sub> = F<sub>2</sub>), but it changes the direction of the force."],
    ["The movable pulley", "Its axle moves together with the body. It gives a gain in force of two: F<sub>1</sub> = F<sub>2</sub> : 2."],
    ["The inclined plane", "A plane that makes an acute angle with the horizontal. On a smooth plane F = G · h : l."],
    ["Mechanical advantage", "Shows how many times smaller the effort is than the load. For an inclined plane x = G : F = l : h."],
    ["The golden rule of mechanics", "Whatever is gained in force is lost in distance. No simple machine gives a gain in mechanical work."],
    ["Efficiency", "The ratio of useful work to total work: η = L<sub>u</sub> : L<sub>t</sub> · 100&nbsp;%. Because of friction it is less than 100&nbsp;%."]
  ],
  formule: [
    ["Balance condition of a lever", `${F1} · ${b1} = ${F2} · ${b2}`, "N · m"],
    ["Golden rule (lever)", `${F1} · ${d1} = ${F2} · ${d2}`, "J"],
    ["The movable pulley", `${F1} = ${fr(F2, "2")}`, "N"],
    ["Distance with a movable pulley", `${d} = 2 · ${h}`, "m"],
    ["Smooth inclined plane", `${F} · ${lp} = ${G} · ${h}`, "J"],
    ["Mechanical advantage (inclined plane)", `${cf} = ${fr(G, F)} = ${fr(lp, h)}`, "–"],
    ["Efficiency", `${eta} = ${fr(Lu, Lc)} · 100&nbsp;%`, "%"]
  ],
  obiective: [
    "I can recognise first-, second- and third-class levers in objects around me.",
    "I can draw the arm of a force and apply the balance condition of a lever.",
    "I can explain the difference between a fixed pulley and a movable pulley.",
    "I can work out the effort for a movable pulley and for an inclined plane.",
    "I can explain the golden rule of mechanics with examples.",
    "I can draw correctly the forces on a body on an inclined plane.",
    "I can find by experiment the work of the driving force and of the resistive force on an inclined plane."
  ],
  exemple: [
    { niv: "usor", text: "A force of 6&nbsp;N acts on the 40&nbsp;cm arm of a lever. What force must act on the 12&nbsp;cm arm for the lever to balance?",
      rez: { seDa: [`${F1} = 6&nbsp;N`, `${b1} = 40&nbsp;cm`, `${b2} = 12&nbsp;cm`], si: [`${b1} = 0.4&nbsp;m`, `${b2} = 0.12&nbsp;m`], pasi: [`${F2} = ${fr(`${F1} · ${b1}`, b2)} = ${fr("6&nbsp;N × 0.4&nbsp;m", "0.12&nbsp;m")} = 20&nbsp;N`], r: `${F2} = 20&nbsp;N` } },
    { niv: "usor", text: "A 45&nbsp;kg body is lifted steadily with a movable pulley. What force is applied to the end of the string? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 45&nbsp;kg`, g10], si: ["the data are in SI"], pasi: [`${F2} = ${m} · ${g} = 450&nbsp;N`, `${F1} = ${fr(F2, "2")} = ${fr("450&nbsp;N", "2")} = 225&nbsp;N`], r: `${F1} = 225&nbsp;N` } },
    { niv: "mediu", text: "A worker moves a 50&nbsp;kg sack steadily up a smooth board 4&nbsp;m long to a height of 1.2&nbsp;m. What force does the worker apply and what is the mechanical advantage? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${lp} = 4&nbsp;m`, `${h} = 1.2&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 500&nbsp;N`, `${F} = ${G} · ${fr(h, lp)} = 500&nbsp;N × ${fr("1.2&nbsp;m", "4&nbsp;m")} = 150&nbsp;N`, `${cf} = ${fr(G, F)} = ${fr("500&nbsp;N", "150&nbsp;N")} ≈ 3.3`], r: `${F} = 150&nbsp;N; ${cf} ≈ 3.3` } },
    { niv: "mediu", text: "A lever is used to lift a 120&nbsp;kg body by 5&nbsp;cm, applying a force of 300&nbsp;N. How far does the end being pressed move down? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 120&nbsp;kg`, `${d2} = 5&nbsp;cm`, `${F1} = 300&nbsp;N`, g10], si: [`${d2} = 0.05&nbsp;m`], pasi: [`${F2} = ${m} · ${g} = 1200&nbsp;N`, `${F1} · ${d1} = ${F2} · ${d2}, so ${d1} = ${fr(`${F2} · ${d2}`, F1)} = ${fr("1200&nbsp;N × 0.05&nbsp;m", "300&nbsp;N")} = 0.2&nbsp;m`], r: `${d1} = 20&nbsp;cm` } },
    { niv: "avansat", text: "Bodies of 1&nbsp;kg and 4&nbsp;kg hang from the ends of a light bar 1.5&nbsp;m long. Where must the bar be supported to balance? With what force does the bar press on the support? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m1} = 1&nbsp;kg`, `${m2} = 4&nbsp;kg`, "l = 1.5&nbsp;m", g10], si: ["the data are in SI"],
        pasi: [`${G1} = 10&nbsp;N; ${G2} = 40&nbsp;N`, `${b1} = x, ${b2} = 1.5&nbsp;m − x: 10 · x = 40 · (1.5 − x), so 50 · x = 60 and x = 1.2&nbsp;m`, `Force on the support: ${G1} + ${G2} = 50&nbsp;N`], r: `1.2&nbsp;m from the lighter body; 50&nbsp;N` } },
    { niv: "avansat", text: "A 200&nbsp;kg crate is moved steadily up an inclined plane 6&nbsp;m long to a height of 1.5&nbsp;m with a force of 625&nbsp;N. Find the useful work, the total work and the efficiency of the plane. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 200&nbsp;kg`, `${lp} = 6&nbsp;m`, `${h} = 1.5&nbsp;m`, `${F} = 625&nbsp;N`, g10], si: ["the data are in SI"],
        pasi: [`${Lu} = ${m} · ${g} · ${h} = 200&nbsp;kg × 10&nbsp;N/kg × 1.5&nbsp;m = 3000&nbsp;J`, `${Lc} = ${F} · ${lp} = 625&nbsp;N × 6&nbsp;m = 3750&nbsp;J`, `${eta} = ${fr(Lu, Lc)} · 100&nbsp;% = ${fr("3000&nbsp;J", "3750&nbsp;J")} · 100&nbsp;% = 80&nbsp;%`], r: `${Lu} = 3000&nbsp;J; ${Lc} = 3750&nbsp;J; ${eta} = 80&nbsp;%` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c5-evaluare"] = {
  tip: "evaluare", cap: "c5", titlu: "Summative assessment · Chapter 5", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "A pulley whose axle moves is called a ___ pulley.", c: ["movable", "moveable", "mobile"] },
        { text: "An inclined plane makes an acute angle with the ___ plane.", c: ["horizontal"] },
        { text: "The ratio of the forces acting on a balanced lever equals the inverse ratio of their ___ .", c: ["arms", "arm"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Effort ${F1}`, `Arm of a force ${b}`, `Mechanical work ${L}`, `Mechanical power ${Pu}`], dr: ["J", "N", "m", "W"], c: [1, 2, 0, 3] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether each statement is true (T) or false (F).",
      rand: [
        { text: "Whatever is gained in force is lost in mechanical work.", c: false },
        { text: "A fixed pulley is used to change the direction of the effort.", c: true },
        { text: "On a smooth inclined plane the effort is smaller than the weight of the body.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A 50&nbsp;kg body is lifted steadily with a movable pulley, and the end of the string rises by 2&nbsp;m. Find the effort and the height the body rises. (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 250, p: 1.5 }, { l: h, u: "m", v: 1, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${d} = 2&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${F2} = ${m} · ${g} = 500&nbsp;N; ${F1} = ${fr(F2, "2")} = 250&nbsp;N`, `${h} = ${fr(d, "2")} = ${fr("2&nbsp;m", "2")} = 1&nbsp;m`], r: `${F1} = 250&nbsp;N; ${h} = 1&nbsp;m` } },
    { id: "e5", pct: 4, tip: "prob", text: "A worker moves a 150&nbsp;kg crate steadily up a smooth inclined plane 5&nbsp;m long, applying a force of 450&nbsp;N. How high does the worker raise the crate and how much mechanical work is done? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 1.5, p: 2 }, { l: L, u: "J", v: 2250, p: 2 }],
      rez: { seDa: [`${m} = 150&nbsp;kg`, `${lp} = 5&nbsp;m`, `${F} = 450&nbsp;N`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 1500&nbsp;N`, `${h} = ${fr(`${F} · ${lp}`, G)} = ${fr("450&nbsp;N × 5&nbsp;m", "1500&nbsp;N")} = 1.5&nbsp;m`, `${L} = ${F} · ${lp} = 450&nbsp;N × 5&nbsp;m = 2250&nbsp;J`], r: `${h} = 1.5&nbsp;m; ${L} = 2250&nbsp;J` } },
    { id: "e6", pct: 4, tip: "prob", text: "Bodies of 0.5&nbsp;kg and 2&nbsp;kg hang from the ends of a balanced lever 1&nbsp;m long. How far from the end with the lighter body is the fulcrum? What are the arms of the forces? (g = 10&nbsp;N/kg)",
      cer: [{ l: b1, u: "m", v: 0.8, p: 2 }, { l: b2, u: "m", v: 0.2, p: 2 }],
      rez: { seDa: [`${m1} = 0.5&nbsp;kg`, `${m2} = 2&nbsp;kg`, "l = 1&nbsp;m", g10], si: ["the data are in SI"], pasi: [`${G1} = 5&nbsp;N; ${G2} = 20&nbsp;N`, `${b1} = x, ${b2} = 1&nbsp;m − x: 5 · x = 20 · (1 − x), so 25 · x = 20 and x = 0.8&nbsp;m`, `${b2} = 1&nbsp;m − 0.8&nbsp;m = 0.2&nbsp;m`], r: `${b1} = 0.8&nbsp;m; ${b2} = 0.2&nbsp;m` } },
    { id: "e7", pct: 4, tip: "prob", text: "A worker lifts a 60&nbsp;kg crate steadily to a height of 4&nbsp;m with a movable pulley in 40&nbsp;s. Find the applied force, the distance moved by the end of the string and the power the worker develops. (g = 10&nbsp;N/kg)",
      cer: [{ l: F1, u: "N", v: 300, p: 1 }, { l: d, u: "m", v: 8, p: 1 }, { l: Pu, u: "W", v: 60, p: 2 }],
      rez: { seDa: [`${m} = 60&nbsp;kg`, `${h} = 4&nbsp;m`, `${t} = 40&nbsp;s`, g10], si: ["the data are in SI"],
        pasi: [`${F1} = ${fr(`${m} · ${g}`, "2")} = ${fr("600&nbsp;N", "2")} = 300&nbsp;N`, `${d} = 2 · ${h} = 8&nbsp;m`, `${L} = ${F1} · ${d} = 300&nbsp;N × 8&nbsp;m = 2400&nbsp;J; ${Pu} = ${fr(L, t)} = ${fr("2400&nbsp;J", "40&nbsp;s")} = 60&nbsp;W`], r: `${F1} = 300&nbsp;N; ${d} = 8&nbsp;m; ${Pu} = 60&nbsp;W` } }
  ]
};
})();
