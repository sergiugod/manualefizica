/* Capitolul 4. Lucrul mecanic, puterea și energia mecanică (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); în probleme g = 10 N/kg, dacă nu se spune altfel.
   Forțele pornesc din punctul de aplicație; viteza se desenează cu albastru. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const [L, F, d, t, v, Pu, Ec, Ep, E, G, m, g, h, Ft, Ff] = ["L", "F", "d", "t", "v", "Pu", "Ec", "Ep", "E", "G", "m", "g", "h", "Ft", "Ff"].map((k) => q(k));
const L1 = q("L", "<i>L</i><sub>1</sub>"), L2 = q("L", "<i>L</i><sub>2</sub>"), Lt = q("L", "<i>L</i><sub>t</sub>"), Lf = q("L", "<i>L</i><sub>f</sub>"), LG = q("L", "<i>L</i><sub>G</sub>");
const P1 = q("Pu", "<i>P</i><sub>1</sub>"), P2 = q("Pu", "<i>P</i><sub>2</sub>");
const h0 = q("h", "<i>h</i><sub>0</sub>"), h1 = q("h", "<i>h</i><sub>1</sub>"), v1 = q("v", "<span class='mi'>𝓋</span><sub>1</sub>"), v0 = q("v", "<span class='mi'>𝓋</span><sub>0</sub>");
const Ec1 = q("Ec", "<i>E</i><sub>c1</sub>"), Ep1 = q("Ep", "<i>E</i><sub>p1</sub>"), Ec2 = q("Ec", "<i>E</i><sub>c2</sub>"), Ep2 = q("Ep", "<i>E</i><sub>p2</sub>");
const g10 = `${g} = 10&nbsp;N/kg`;
const v2 = `${v}<sup>2</sup>`;

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "You climb the stairs, carry the bag from the shop, push the trolley: in all these cases a force moves a body. Physicists say that the force does mechanical work. You will learn when mechanical work is done, how to calculate it and why it can be positive, zero or negative.",
  invata: [
    { t: "p", h: "To set a body in motion, you have to act on it with a force: the horse pulls the cart, the locomotive pulls the wagons, you push the trolley. The force that sets the body in motion and pulls or pushes it is called the <b>traction force</b>. If the traction force stops acting, friction gradually stops the body." },
    { t: "fig", id: "lucru", foto: "img/t41-lada.webp", h: 756, cap: "The traction force moves the crate over the distance d, in its own direction. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 20, y: 67, t: "Initial position", d: "The crate was here before the force moved it. The faded drawing shows where it started.", k: ["start"] },
        { x: 70, y: 59, t: "Traction force", d: "The force F is applied to the crate and points in the direction of motion. It moves the crate, so it does mechanical work.", k: ["forta"] },
        { x: 35, y: 92, t: "Distance travelled", d: "The distance d is the path travelled by the crate along the direction of the force, from the initial position to the final one.", k: ["dist"] },
        { x: 59, y: 29, t: "Speed of the crate", d: "The crate moves in the same direction as the force. Its velocity has the same direction as the force.", k: ["viteza"] }
      ] },
    { t: "def", titlu: "Mechanical work", h: `<p><b>Mechanical work</b> ${L} done by a constant force that moves a body in its own direction is the physical quantity equal to the product of the magnitude of the force and the distance travelled by the body.</p>` },
    { t: "fbox", titlu: "of mechanical work", f: `${L} = ${F} · ${d}`, q: ["L", "F", "d"],
      forme: { F: `${F} = ${fr(L, d)}`, d: `${d} = ${fr(L, F)}` }, nota: "The formula applies when the force is constant and the body moves in the direction of the force." },
    { t: "def", titlu: "Unit of mechanical work", h: `<p>The SI unit of mechanical work is the <b>joule</b> (J): [${L}] = [${F}] · [${d}] = N · m = J.</p><p><b>1&nbsp;J</b> is the work done by a force of 1&nbsp;N that moves a body over a distance of 1&nbsp;m in the direction of the force.</p><p>Common multiples: 1&nbsp;kJ = 1000&nbsp;J (kilojoule), 1&nbsp;MJ = 1&nbsp;000&nbsp;000&nbsp;J (megajoule).</p>` },
    { t: "ist", img: "img/savant-joule.webp", sursa: "John Collier, 1882", titlu: "James Prescott Joule (1818–1889)", h: "English physicist, a student of the chemist John Dalton. He showed by experiments that heat can be obtained from mechanical work and contributed to the discovery of the law of conservation of energy. He also studied the heat released by an electric current in a conductor. The unit of work and energy is named after him." },
    { t: "stop", q: "A force of 25&nbsp;N moves a body 4&nbsp;m in its own direction. How much work does the force do?",
      opt: ["6.25&nbsp;J", "29&nbsp;J", "100&nbsp;J", "21&nbsp;J"], c: 2,
      ex: "L = F · d = 25&nbsp;N × 4&nbsp;m = 100&nbsp;J.",
      indiciu: "Multiply the force by the distance." },
    { t: "p", h: "A force does not always do mechanical work. If the body does not move, the work is zero: a person holding a sack motionless on their back gets tired but does no mechanical work. The work also depends on the direction of the force relative to the motion." },
    { t: "fig", id: "foto-sac", foto: "img/t41-sac.webp", alt: "The man holds the sack still: he gets tired but does no mechanical work.", cap: "The man holds the sack still: he gets tired but does no mechanical work. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 89, y: 27, t: "The man's force", d: "The sack is drawn separately. The man's shoulders and hands support it with an upward force equal in value to the force of gravity on it.", k: ["f"] },
        { x: 89, y: 64, t: "The force of gravity on the sack", d: "The Earth pulls the sack vertically down. G and F act on the same body along the same vertical line, in opposite directions, and balance each other.", k: ["g"] },
        { x: 62, y: 92, t: "The distance is zero", d: "The sack does not move, so d = 0 and L = F · 0 = 0. The tiredness comes from the effort of the muscles.", k: ["d"] }
      ] },
    { t: "fig", id: "semnLucru", foto: "img/t41-semn.webp", h: 756, cap: "The same motion, three different forces. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40, y: 59, t: "Force in the direction of motion", d: "The traction force points the same way as the velocity of the body. It helps the motion, and its work is positive: L = F · d.", k: ["poz"] },
        { x: 27, y: 89, t: "Force perpendicular to the motion", d: "The force of gravity points vertically down, while the body moves horizontally. A force perpendicular to the direction of motion does no mechanical work: L = 0.", k: ["zero"] },
        { x: 6, y: 69, t: "Force opposite to the motion", d: "The friction force is applied to the body at the contact surface and points opposite to the motion. It slows the body down, and its work is negative: L = −F<sub>f</sub> · d.", k: ["neg"] }
      ] },
    { t: "def", titlu: "Sign of mechanical work", h: "<p>The work of a force is <b>positive</b> when the force points in the direction of motion (the traction force).</p><p>The work of a force is <b>zero</b> when the force is perpendicular to the direction of motion or when the body does not move.</p><p>The work of a force is <b>negative</b> when the force points opposite to the motion (the friction force, the air resistance force).</p>" },
    { t: "p", h: `The force of gravity does mechanical work when the body goes up or down. If a body of weight ${G} rises to the height ${h}, the force of gravity is opposite to the motion and ${LG} = −${G} · ${h}. When the body comes down from the same height, the force of gravity points in the direction of motion and ${LG} = ${G} · ${h}.` },
    { t: "fig", id: "lucruG", foto: "img/t41-macara.webp", h: 756, cap: "The force of gravity going up and coming down. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35, y: 14, t: "Going up", d: "The body rises, and the force of gravity points down, opposite to the velocity. The work of the force of gravity is negative: L = −G · h.", k: ["urca"] },
        { x: 66, y: 14, t: "Coming down", d: "The body comes down, and the force of gravity points the same way as the velocity. Its work is positive: L = G · h.", k: ["coboara"] }
      ] },
    { t: "sim", nume: "lucru" },
    { t: "exemplu", enunt: "A stone with a mass of 0.2&nbsp;kg is thrown vertically upward and rises 5&nbsp;m. Find the work of the force of gravity: a) going up; b) coming down to the launch point. (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 0.2&nbsp;kg`, `${h} = 5&nbsp;m`, g10], si: ["the data are in SI"],
      pasi: [`${G} = ${m} · ${g} = 0.2&nbsp;kg × 10&nbsp;N/kg = 2&nbsp;N`, `a) Going up, the force of gravity is opposite to the motion: ${LG} = −${G} · ${h} = −2&nbsp;N × 5&nbsp;m = −10&nbsp;J`, `b) Coming down, the force of gravity points in the direction of motion: ${LG} = ${G} · ${h} = 2&nbsp;N × 5&nbsp;m = 10&nbsp;J`],
      r: `a) ${LG} = −10&nbsp;J; b) ${LG} = 10&nbsp;J` },
    { t: "exp", titlu: "Experiment at home", h: "Tie a rubber band to a notebook and pull the notebook evenly across the table for 50&nbsp;cm, then for 1&nbsp;m. Watch how much the rubber band stretches. Put a book on the notebook and repeat. In which case did you do the most mechanical work? Explain why." },
    { t: "fig", id: "foto-elastic", foto: "img/t41-elastic.webp", alt: "The notebook and the book are pulled uniformly with a rubber band.", cap: "The notebook and the book are pulled uniformly with a rubber band. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59, y: 31, t: "The force of the rubber band", d: "The more the rubber band stretches, the greater the force you pull with. Its work is positive.", k: ["f"] },
        { x: 9, y: 90, t: "The force of friction", d: "It is opposite to the motion. The book placed on the notebook increases it, and its work is negative.", k: ["r"] },
        { x: 80, y: 87, t: "The distance", d: "With the same force, over twice the distance you do twice as much mechanical work.", k: ["d"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>The mechanical work of a constant force that moves a body in its own direction is ${L} = ${F} · ${d}; [${L}] = J = N · m.</p><p>The work is positive when the force points in the direction of motion, zero when the force is perpendicular to the motion and negative when the force is opposite to the motion.</p>` },
    { t: "marimi", lista: ["L", "F", "d"] },
    { t: "concepte", lista: ["traction force", "mechanical work", "joule", "kilojoule", "positive work", "zero work", "negative work"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the SI unit of mechanical work?",
      opt: ["the newton (N)", "the joule (J)", "the watt (W)", "the metre (m)"], c: 1, ex: "[L] = N · m = J (joule)." },
    { id: "q2", tip: "comp", text: "1&nbsp;J = 1&nbsp;N · 1&nbsp;___ (write the unit symbol)", c: ["m", "metre", "meter", "metres", "meters"], ex: "1&nbsp;J = 1&nbsp;N · 1&nbsp;m." },
    { id: "q3", tip: "comp", text: "2.5&nbsp;kJ = ___ J", num: true, c: [2500], ex: "1&nbsp;kJ = 1000&nbsp;J, so 2.5&nbsp;kJ = 2500&nbsp;J." },
    { id: "q4", tip: "af", text: "A person holding a heavy bag motionless does mechanical work on the bag.", c: false, ex: "False. The bag does not move, so d = 0 and L = 0, even though the person gets tired." },
    { id: "q5", tip: "af", text: "The work of the friction force on a sliding sledge is negative.", c: true, ex: "True. The friction force is opposite to the motion, so its work is negative." },
    { id: "q6", tip: "mult", text: "Tick the cases in which the given force does mechanical work.",
      opt: ["a horse pulls a cart along the road", "a pupil holds a schoolbag motionless", "a crane lifts a beam", "the force of gravity on a ball rolling on a horizontal floor", "the force of gravity on a falling apple"], c: [0, 2, 4],
      ex: "Mechanical work is done when the body moves along the direction of the force. The schoolbag held motionless does not move, and the weight of the ball is perpendicular to its motion." },
    { id: "q7", tip: "pot", text: "Match each force with the sign of its work.",
      st: ["the traction force of the locomotive", "the friction force on a sliding sledge", "the force of gravity on a trolley on a horizontal road", "the force of gravity on a falling ball"], dr: ["L > 0", "L = 0", "L < 0"], c: [0, 2, 1, 0] },
    { id: "q8", tip: "unic", text: "Two pupils with different masses climb the same stairs, from the first floor to the second. Which statement is true?",
      opt: ["both do the same work", "the heavier pupil does more work", "the lighter pupil does more work", "neither of them does work"], c: 1,
      ex: "The height is the same, but the weight of the heavier pupil is greater. The work L = G · h is greater for him." },
    { id: "q9", tip: "comp", text: "A force of 20&nbsp;N moves a body 15&nbsp;m in its own direction. L = ___ J", num: true, c: [300], ex: "L = F · d = 20&nbsp;N × 15&nbsp;m = 300&nbsp;J." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A force of 50&nbsp;N moves a trolley 12&nbsp;m in its own direction. Find the mechanical work done by the force.",
      cer: [{ l: L, u: "J", v: 600 }],
      indiciu: "Multiply the force by the distance travelled.",
      rez: { seDa: [`${F} = 50&nbsp;N`, `${d} = 12&nbsp;m`], si: ["the data are in SI"], pasi: [`${L} = ${F} · ${d}; &nbsp; ${L} = 50&nbsp;N × 12&nbsp;m = 600&nbsp;J`], r: `${L} = 600&nbsp;J` } },
    { id: "p2", nivel: 1, text: "What force, moving a body 60&nbsp;cm in its own direction, does 30&nbsp;J of mechanical work?",
      cer: [{ l: F, u: "N", v: 50 }],
      indiciu: "Convert the distance to metres, then express the force from L = F · d.",
      rez: { seDa: [`${L} = 30&nbsp;J`, `${d} = 60&nbsp;cm`], si: [`${d} = 0.6&nbsp;m`], pasi: [`${F} = ${fr(L, d)}; &nbsp; ${F} = ${fr("30&nbsp;J", "0.6&nbsp;m")} = 50&nbsp;N`], r: `${F} = 50&nbsp;N` } },
    { id: "p3", nivel: 2, text: "An apple with a mass of 200&nbsp;g falls from a tree from a height of 2.5&nbsp;m. Find the mechanical work done by the force of gravity. (g = 10&nbsp;N/kg)",
      cer: [{ l: LG, u: "J", v: 5 }],
      indiciu: "The apple comes down, so the force of gravity points in the direction of motion: L = G · h.",
      rez: { seDa: [`${m} = 200&nbsp;g`, `${h} = 2.5&nbsp;m`, g10], si: [`${m} = 0.2&nbsp;kg`], pasi: [`${G} = ${m} · ${g} = 0.2&nbsp;kg × 10&nbsp;N/kg = 2&nbsp;N`, `${LG} = ${G} · ${h} = 2&nbsp;N × 2.5&nbsp;m = 5&nbsp;J`], r: `${LG} = 5&nbsp;J` } },
    { id: "p4", nivel: 2, text: "A lift with a mass of 400&nbsp;kg is raised evenly to a height of 12&nbsp;m. Find the traction force and the mechanical work it does. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ft, u: "N", v: 4000 }, { l: L, u: "J", v: 48000 }],
      indiciu: "When the lift is raised evenly, the traction force equals the weight of the lift.",
      rez: { seDa: [`${m} = 400&nbsp;kg`, `${h} = 12&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`The motion is uniform, so ${Ft} = ${G} = ${m} · ${g} = 400&nbsp;kg × 10&nbsp;N/kg = 4000&nbsp;N`, `${L} = ${Ft} · ${h} = 4000&nbsp;N × 12&nbsp;m = 48&nbsp;000&nbsp;J`], r: `${Ft} = 4000&nbsp;N; ${L} = 48&nbsp;kJ` } },
    { id: "p5", nivel: 2, text: "A trolley is pulled evenly for 6&nbsp;m along a horizontal road. The friction force is 150&nbsp;N. Find the work of the traction force and the work of the friction force.",
      cer: [{ l: Lt, u: "J", v: 900 }, { l: Lf, u: "J", v: -900 }],
      indiciu: "In uniform motion the traction force equals the friction force. The friction force is opposite to the motion.",
      rez: { seDa: [`${Ff} = 150&nbsp;N`, `${d} = 6&nbsp;m`, "uniform motion"], si: ["the data are in SI"], pasi: [`The motion is uniform, so ${Ft} = ${Ff} = 150&nbsp;N`, `${Lt} = ${Ft} · ${d} = 150&nbsp;N × 6&nbsp;m = 900&nbsp;J`, `${Lf} = −${Ff} · ${d} = −150&nbsp;N × 6&nbsp;m = −900&nbsp;J`], r: `${Lt} = 900&nbsp;J; ${Lf} = −900&nbsp;J` } },
    { id: "p6", nivel: 3, text: "A tractor ploughs a field with an area of 0.6&nbsp;ha. The plough is 1.5&nbsp;m wide, and the traction force is 12&nbsp;kN. Find the distance travelled by the tractor and the mechanical work done. (1&nbsp;ha = 10&nbsp;000&nbsp;m²)",
      cer: [{ l: d, u: "m", v: 4000 }, { l: L, u: "MJ", v: 48 }],
      indiciu: "The ploughed field is a rectangle: area = width of the plough × distance travelled.",
      rez: { seDa: ["S = 0.6&nbsp;ha", "b = 1.5&nbsp;m", `${F} = 12&nbsp;kN`], si: ["S = 6000&nbsp;m²", `${F} = 12&nbsp;000&nbsp;N`],
        pasi: [`${d} = ${fr("S", "b")} = ${fr("6000&nbsp;m²", "1.5&nbsp;m")} = 4000&nbsp;m`, `${L} = ${F} · ${d} = 12&nbsp;000&nbsp;N × 4000&nbsp;m = 48&nbsp;000&nbsp;000&nbsp;J = 48&nbsp;MJ`], r: `${d} = 4&nbsp;km; ${L} = 48&nbsp;MJ` } }
  ]
};

/* ===================== 4.2 ===================== */
T["4-2"] = {
  intro: "One worker carries a sack up to the third floor in two minutes, another in three. The work is the same, but the first one did it faster. You will learn what mechanical power is, how it is measured and why cars slow down going uphill.",
  invata: [
    { t: "p", h: "When doing mechanical work, time matters too. A modern crane lifts a beam in a few seconds, while a person would need whole hours. To compare how fast work is done, we use a new physical quantity, <b>mechanical power</b>." },
    { t: "fig", id: "putere", foto: "img/t42-macarale.webp", h: 756, cap: "Two cranes lift the same crate to the same height. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.5, y: 23, t: "The first crane", d: "It lifts the crate in 60&nbsp;s. The work is the same as for the second crane, but it is done faster, so its power is greater.", k: ["rapid"] },
        { x: 68, y: 23, t: "The second crane", d: "It lifts the same crate to the same height in 90&nbsp;s. The work is the same, the time is longer, so the power is smaller.", k: ["lent"] },
        { x: 95.5, y: 82, t: "The same height", d: "Both crates are lifted to the same height h, so the traction force does the same mechanical work L = G · h.", k: ["h"] }
      ] },
    { t: "def", titlu: "Mechanical power", h: `<p><b>Mechanical power</b> ${Pu} is the physical quantity equal to the ratio of the mechanical work to the time interval in which it was done.</p>` },
    { t: "fbox", titlu: "of mechanical power", f: `${Pu} = ${fr(L, t)}`, q: ["Pu", "L", "t"],
      forme: { L: `${L} = ${Pu} · ${t}`, t: `${t} = ${fr(L, Pu)}` }, nota: "The faster the work is done, the greater the power." },
    { t: "def", titlu: "Unit of power", h: `<p>The SI unit of power is the <b>watt</b> (W): [${Pu}] = ${fr("[" + L + "]", "[" + t + "]")} = ${fr("J", "s")} = W.</p><p><b>1&nbsp;W</b> is the power developed when 1&nbsp;J of work is done in 1&nbsp;s.</p><p>Multiples: 1&nbsp;kW = 1000&nbsp;W, 1&nbsp;MW = 1&nbsp;000&nbsp;000&nbsp;W. For engines the <b>metric horsepower</b> is also used: 1&nbsp;hp ≈ 736&nbsp;W.</p>` },
    { t: "ist", img: "img/savant-watt.webp", sursa: "Henry Howard, c. 1797", titlu: "James Watt (1736–1819)", h: "Scottish inventor. He improved the steam engine, which could then be installed in factories, pumps, steamships and trains. Steam engines gradually replaced manual labour. Watt introduced the horsepower to compare the power of the engine with that of horses. The unit of power is named after him." },
    { t: "fig", id: "foto-abur", foto: "img/t42-abur.webp", alt: "A beam steam engine from Watt's time.", cap: "A beam steam engine from Watt's time. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14, y: 60, t: "The cylinder", d: "Steam sets the piston in the cylinder in motion, so it does mechanical work.", k: ["c"] },
        { x: 51, y: 7, t: "The beam", d: "The heavy beam rocks and passes the motion of the piston to the wheel.", k: ["b"] },
        { x: 93, y: 58, t: "The flywheel", d: "The heavy wheel turns and makes the motion more uniform. The other machines receive their motion from it.", k: ["v"] }
      ] },
    { t: "stop", q: "One crane lifts a crate to the seventh floor in 60&nbsp;s, and another lifts the same crate to the same floor in 90&nbsp;s. How many times greater is the power of the first crane?",
      opt: ["1.5 times", "2 times", "30 times", "the powers are equal"], c: 0,
      ex: "The work is the same, so P<sub>1</sub> : P<sub>2</sub> = t<sub>2</sub> : t<sub>1</sub> = 90&nbsp;s : 60&nbsp;s = 1.5.",
      indiciu: "For the same work, power is inversely proportional to time." },
    { t: "p", h: `From ${Pu} = ${fr(L, t)} it follows that ${L} = ${Pu} · ${t}. That is why the energy used by electrical appliances is often expressed in <b>kilowatt-hours</b>: 1&nbsp;kW · h = 1000&nbsp;W × 3600&nbsp;s = 3&nbsp;600&nbsp;000&nbsp;J = 3.6&nbsp;MJ.` },
    { t: "p", h: `When the traction force moves the body uniformly with the speed ${v}, the power can be expressed through force and speed: ${Pu} = ${fr(L, t)} = ${fr(`${F} · ${d}`, t)} = ${F} · ${v}, because ${v} = ${fr(d, t)}.` },
    { t: "fbox", titlu: "of power in uniform motion", f: `${Pu} = ${F} · ${v}`, q: ["Pu", "F", "v"],
      forme: { F: `${F} = ${fr(Pu, v)}`, v: `${v} = ${fr(Pu, F)}` }, nota: "The speed is expressed in metres per second: 36&nbsp;km/h = 10&nbsp;m/s." },
    { t: "p", h: "For the same engine power, the traction force and the speed are inversely proportional. To pull with a large force, the engine has to move the car more slowly. That is why on uphill climbs and difficult roads the driver reduces speed." },
    { t: "fig", id: "foto-urcus", foto: "img/t42-urcus.webp", alt: "Going uphill, the car needs a greater traction force.", cap: "Going uphill, the car needs a greater traction force. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 83, y: 58, t: "The traction force", d: "Uphill it must be greater than on a level road, because the force of gravity opposes the climb.", k: ["f"] },
        { x: 42, y: 34, t: "The speed", d: "The driver reduces it: at the same power, a lower speed allows a greater force.", k: ["v"] },
        { x: 10, y: 14, t: "The power of the engine", d: "P = F · <span class=\"mi\">𝓋</span>. If the power stays the same and the force becomes 2 times greater, the speed becomes 2 times smaller.", k: ["p"] }
      ] },
    { t: "sim", nume: "putere" },
    { t: "exemplu", enunt: "A pupil with a mass of 50&nbsp;kg climbs the stairs from the ground floor to the third floor, to a height of 9&nbsp;m, in 15&nbsp;s. How much mechanical work does he do and what power does he develop? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 50&nbsp;kg`, `${h} = 9&nbsp;m`, `${t} = 15&nbsp;s`, g10], si: ["the data are in SI"],
      pasi: [`${G} = ${m} · ${g} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${L} = ${G} · ${h} = 500&nbsp;N × 9&nbsp;m = 4500&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("4500&nbsp;J", "15&nbsp;s")} = 300&nbsp;W`],
      r: `${L} = 4.5&nbsp;kJ; ${Pu} = 300&nbsp;W` },
    { t: "fig", id: "foto-scari", foto: "img/t42-scari.webp", alt: "The pupil climbing the stairs does work against the force of gravity.", cap: "The pupil climbing the stairs does work against the force of gravity. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37, y: 49, t: "The force of gravity on the pupil", d: "G = m · g = 50 kg × 10 N/kg = 500 N. It points vertically down.", k: ["g"] },
        { x: 90, y: 66, t: "The height", d: "Only the height h climbed, measured vertically, matters, not the length of the stairs. In total the pupil climbs h = 9 m.", k: ["h"] },
        { x: 20, y: 18, t: "The power", d: "P = L : t = 4500 J : 15 s = 300 W. If the climb took 30 s, the work would be the same and the power two times smaller.", k: ["p"] }
      ] },
    { t: "exemplu", enunt: "A car moves uniformly at 72&nbsp;km/h. The traction force of the engine is 1500&nbsp;N. What power does the engine develop?",
      seDa: [`${v} = 72&nbsp;km/h`, `${F} = 1500&nbsp;N`], si: [`${v} = ${fr("72 000&nbsp;m", "3600&nbsp;s")} = 20&nbsp;m/s`],
      pasi: [`${Pu} = ${F} · ${v} = 1500&nbsp;N × 20&nbsp;m/s = 30&nbsp;000&nbsp;W`],
      r: `${Pu} = 30&nbsp;kW` },
    { t: "exp", titlu: "Experiment at home", h: "Measure the height of one step and count the steps to the next floor. Climb once slowly and once quickly, and time yourself. Calculate the mechanical work and the power in both cases (you can find your mass with the scales). What changed and what stayed the same?" },
    { t: "ret", titlu: "Remember", h: `<p>Mechanical power shows how fast work is done: ${Pu} = ${fr(L, t)}; [${Pu}] = W = J/s.</p><p>In uniform motion ${Pu} = ${F} · ${v}. For the same power, a greater force means a smaller speed.</p>` },
    { t: "marimi", lista: ["Pu", "L", "t", "F", "v"] },
    { t: "concepte", lista: ["mechanical power", "watt", "kilowatt-hour", "horsepower", "force and speed"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the SI unit of mechanical power?",
      opt: ["the joule (J)", "the newton (N)", "the watt (W)", "the kilowatt-hour (kW · h)"], c: 2, ex: "[P] = J/s = W (watt)." },
    { id: "q2", tip: "comp", text: "1&nbsp;kW · h = ___ MJ", num: true, c: [3.6], ex: "1&nbsp;kW · h = 1000&nbsp;W × 3600&nbsp;s = 3&nbsp;600&nbsp;000&nbsp;J = 3.6&nbsp;MJ." },
    { id: "q3", tip: "af", text: "Of two cranes that lift the same beam to the same height, the one that lifts it faster has the greater power.", c: true, ex: "True: the work is the same, and a shorter time means greater power." },
    { id: "q4", tip: "af", text: "The longer it takes to do the same work, the greater the power.", c: false, ex: "False. For the same work, the power decreases when the time increases: P = L : t." },
    { id: "q5", tip: "unic", text: "An engine does 6000&nbsp;J of work in 2&nbsp;min. What power does it develop?",
      opt: ["3000&nbsp;W", "50&nbsp;W", "12&nbsp;000&nbsp;W", "100&nbsp;W"], c: 1, ex: "t = 2&nbsp;min = 120&nbsp;s; P = 6000&nbsp;J : 120&nbsp;s = 50&nbsp;W." },
    { id: "q6", tip: "comp", text: "2.4&nbsp;kW = ___ W", num: true, c: [2400], ex: "1&nbsp;kW = 1000&nbsp;W, so 2.4&nbsp;kW = 2400&nbsp;W." },
    { id: "q7", tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: ["mechanical work", "mechanical power", "time", "speed"], dr: ["J", "W", "s", "m/s"], c: [0, 1, 2, 3] },
    { id: "q8", tip: "mult", text: "Tick the correct statements.",
      opt: ["for the same power, a greater traction force means a smaller speed", "going uphill, the driver reduces speed to increase the traction force", "power is measured in joules", "1&nbsp;hp ≈ 736&nbsp;W", "power does not depend on time"], c: [0, 1, 3],
      ex: "P = F · 𝓋: for the same power, force and speed are inversely proportional. Power is measured in watts and depends on the time in which the work is done." },
    { id: "q9", tip: "comp", text: "An engine of 1&nbsp;kW runs for 10&nbsp;min. The work done is ___ kJ", num: true, c: [600], ex: "L = P · t = 1000&nbsp;W × 600&nbsp;s = 600&nbsp;000&nbsp;J = 600&nbsp;kJ." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The motor of a toy car does 24&nbsp;J of work in 8&nbsp;s. Find the power of the motor.",
      cer: [{ l: Pu, u: "W", v: 3 }],
      indiciu: "Divide the work by the time.",
      rez: { seDa: [`${L} = 24&nbsp;J`, `${t} = 8&nbsp;s`], si: ["the data are in SI"], pasi: [`${Pu} = ${fr(L, t)}; &nbsp; ${Pu} = ${fr("24&nbsp;J", "8&nbsp;s")} = 3&nbsp;W`], r: `${Pu} = 3&nbsp;W` } },
    { id: "p2", nivel: 1, text: "A weightlifter lifts a 150&nbsp;kg barbell to a height of 2&nbsp;m in 3&nbsp;s. Find the mechanical work and the power developed. (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 3000 }, { l: Pu, u: "W", v: 1000 }],
      indiciu: "The work when lifting is L = G · h.",
      rez: { seDa: [`${m} = 150&nbsp;kg`, `${h} = 2&nbsp;m`, `${t} = 3&nbsp;s`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 150&nbsp;kg × 10&nbsp;N/kg = 1500&nbsp;N`, `${L} = ${G} · ${h} = 1500&nbsp;N × 2&nbsp;m = 3000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("3000&nbsp;J", "3&nbsp;s")} = 1000&nbsp;W`], r: `${L} = 3000&nbsp;J; ${Pu} = 1&nbsp;kW` } },
    { id: "p3", nivel: 2, text: "The power of a machine is 8&nbsp;kW. How much mechanical work does it do in 2&nbsp;h 30&nbsp;min? Express the result in megajoules and in kilowatt-hours.",
      cer: [{ l: L, u: "MJ", v: 72 }, { l: L, u: "kW · h", v: 20 }],
      indiciu: "Convert the time to seconds. 1&nbsp;kW · h = 3.6&nbsp;MJ.",
      rez: { seDa: [`${Pu} = 8&nbsp;kW`, `${t} = 2&nbsp;h 30&nbsp;min`], si: [`${Pu} = 8000&nbsp;W`, `${t} = 9000&nbsp;s`], pasi: [`${L} = ${Pu} · ${t} = 8000&nbsp;W × 9000&nbsp;s = 72&nbsp;000&nbsp;000&nbsp;J = 72&nbsp;MJ`, `In kilowatt-hours: ${L} = 8&nbsp;kW × 2.5&nbsp;h = 20&nbsp;kW · h`], r: `${L} = 72&nbsp;MJ = 20&nbsp;kW · h` } },
    { id: "p4", nivel: 2, text: "A person evenly pulls a bucket of water with a mass of 12&nbsp;kg out of a well 10&nbsp;m deep in 15&nbsp;s. What power does he develop? (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 1200 }, { l: Pu, u: "W", v: 80 }],
      indiciu: "When the bucket is raised evenly, the traction force equals its weight.",
      rez: { seDa: [`${m} = 12&nbsp;kg`, `${h} = 10&nbsp;m`, `${t} = 15&nbsp;s`, g10], si: ["the data are in SI"], pasi: [`${G} = ${m} · ${g} = 12&nbsp;kg × 10&nbsp;N/kg = 120&nbsp;N`, `${L} = ${G} · ${h} = 120&nbsp;N × 10&nbsp;m = 1200&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("1200&nbsp;J", "15&nbsp;s")} = 80&nbsp;W`], r: `${L} = 1200&nbsp;J; ${Pu} = 80&nbsp;W` } },
    { id: "p5", nivel: 2, text: "A car moves uniformly at 90&nbsp;km/h, and the engine develops a power of 60&nbsp;kW. Find the traction force of the engine.",
      cer: [{ l: F, u: "N", v: 2400 }],
      indiciu: "Convert the speed to m/s and use P = F · 𝓋.",
      rez: { seDa: [`${v} = 90&nbsp;km/h`, `${Pu} = 60&nbsp;kW`], si: [`${v} = 25&nbsp;m/s`, `${Pu} = 60&nbsp;000&nbsp;W`], pasi: [`${F} = ${fr(Pu, v)}; &nbsp; ${F} = ${fr("60&nbsp;000&nbsp;W", "25&nbsp;m/s")} = 2400&nbsp;N`], r: `${F} = 2400&nbsp;N` } },
    { id: "p6", nivel: 3, text: "A crane evenly lifts a 600&nbsp;kg beam to a height of 18&nbsp;m in 45&nbsp;s. Another crane lifts the same beam to the same height in 1&nbsp;min 30&nbsp;s. Find the powers of the cranes and how many times more powerful the first one is. (g = 10&nbsp;N/kg)",
      cer: [{ l: P1, u: "W", v: 2400 }, { l: P2, u: "W", v: 1200 }, { l: `${fr(P1, P2)}`, u: "", v: 2 }],
      indiciu: "The work is the same for both cranes. Convert the time of the second crane to seconds.",
      rez: { seDa: [`${m} = 600&nbsp;kg`, `${h} = 18&nbsp;m`, `${q("t", "<i>t</i><sub>1</sub>")} = 45&nbsp;s`, `${q("t", "<i>t</i><sub>2</sub>")} = 1&nbsp;min 30&nbsp;s`, g10], si: [`${q("t", "<i>t</i><sub>2</sub>")} = 90&nbsp;s`],
        pasi: [`${L} = ${m} · ${g} · ${h} = 600&nbsp;kg × 10&nbsp;N/kg × 18&nbsp;m = 108&nbsp;000&nbsp;J`, `${P1} = ${fr("108&nbsp;000&nbsp;J", "45&nbsp;s")} = 2400&nbsp;W; &nbsp; ${P2} = ${fr("108&nbsp;000&nbsp;J", "90&nbsp;s")} = 1200&nbsp;W`, `${fr(P1, P2)} = ${fr("2400&nbsp;W", "1200&nbsp;W")} = 2`],
        r: `${P1} = 2.4&nbsp;kW; ${P2} = 1.2&nbsp;kW; 2 times` } }
  ]
};

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "A stone falling on a stake drives it into the ground, and a rolling ball can push a block. Moving bodies or bodies raised to a height can do mechanical work. You will learn what mechanical energy is and what kinetic and potential energy depend on.",
  invata: [
    { t: "p", h: "A hammer striking a nail drives it into the wood, flowing water turns the mill wheel, a raised pile driver drives a stake into the ground. In all these cases bodies can do mechanical work on other bodies." },
    { t: "def", titlu: "Mechanical energy", h: "<p>The physical quantity that expresses the ability of a body to do mechanical work is called <b>mechanical energy</b>. Energy, like mechanical work, is measured in joules (J).</p><p>The energy that bodies have because of their motion is called <b>kinetic energy</b> (energy of motion).</p>" },
    { t: "fig", id: "foto-demolare", foto: "img/t43-demolare.webp", alt: "The wrecking ball has mechanical energy: it can do mechanical work.", cap: "The wrecking ball has mechanical energy: it can do mechanical work. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49, y: 72, t: "The moving ball", d: "It has a large mass and it moves, so it has energy. On impact, part of it is passed to the wall.", k: ["b"] },
        { x: 91, y: 30, t: "The wall", d: "The ball acts on the bricks with a force and moves them, so it does mechanical work.", k: ["z"] }
      ] },
    { t: "p", h: "What does kinetic energy depend on? We let two iron balls roll down the same inclined plane from the same height so that they hit a wooden block. The farther the block moves, the more work the ball has done on it." },
    { t: "fig", id: "cinetica", foto: "img/t43-bile.webp", h: 756, cap: "Two balls with different masses hit the same block at the same speed. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17, y: 8, t: "The small ball", d: "Its mass is smaller. When it hits the block, it moves it over the distance d<sub>1</sub>.", k: ["a"] },
        { x: 18, y: 57, t: "The large ball", d: "Its mass is greater and it starts from the same height, so it hits the block at the same speed. The block moves a greater distance d<sub>2</sub>: the large ball has more kinetic energy.", k: ["b"] },
        { x: 44, y: 92.5, t: "Distance travelled by the block", d: "The work done on the block is the greater, the farther the block moves. This is how we compare the kinetic energies of the balls.", k: ["a", "b"] }
      ] },
    { t: "p", h: "If we let the same ball roll from different heights, it hits the block at different speeds. The faster ball moves the block farther. Kinetic energy is the greater, the greater the <b>mass</b> and the <b>speed</b> of the body." },
    { t: "fbox", titlu: "of kinetic energy", f: `${Ec} = ${fr(`${m} · ${v2}`, "2")}`, q: ["Ec", "m", "v"],
      forme: { m: `${m} = ${fr(`2 · ${Ec}`, v2)}`, v: `${v} = ${rad(fr(`2 · ${Ec}`, m))}` }, nota: "The speed appears squared in the formula: if the speed doubles, the kinetic energy increases 4 times." },
    { t: "stop", q: "Two cars with the same mass travel at 60&nbsp;km/h and at 120&nbsp;km/h. How many times greater is the kinetic energy of the second car?",
      opt: ["2 times", "4 times", "60 times", "they are equal"], c: 1,
      ex: "The speed is 2 times greater, and kinetic energy depends on the square of the speed: 2 × 2 = 4.",
      indiciu: "In the formula for kinetic energy the speed is squared." },
    { t: "p", h: `Bodies can have energy without moving. A body of mass ${m}, raised to the height ${h} above the ground, can fall, and the force of gravity then does the work ${L} = ${G} · ${h} = ${m} · ${g} · ${h}. The raised body has energy because of its position.` },
    { t: "fig", id: "potentiala", foto: "img/t43-berbec.webp", h: 756, cap: "The pile driver raised above the stake. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 34, y: 32, t: "The raised pile driver", d: "The heavy body is raised to the height h above the stake. The body–Earth system has potential energy.", k: ["corp"] },
        { x: 42, y: 78, t: "The stake", d: "When the pile driver falls, the force of gravity does work, and the pile driver hits the stake and drives it into the ground.", k: ["tarus"] },
        { x: 75, y: 54, t: "Height", d: "The higher the pile driver is raised, the greater its potential energy and the deeper the stake goes.", k: ["h"] }
      ] },
    { t: "def", titlu: "Potential energy", h: "<p>The energy that a body has because of its position relative to the Earth is called <b>gravitational potential energy</b> (energy of position). It characterises the body–Earth system.</p>" },
    { t: "fbox", titlu: "of potential energy", f: `${Ep} = ${m} · ${g} · ${h}`, q: ["Ep", "m", "g", "h"],
      forme: { m: `${m} = ${fr(Ep, `${g} · ${h}`)}`, h: `${h} = ${fr(Ep, `${m} · ${g}`)}` }, nota: "The height h is measured from the level chosen as zero, usually the surface of the ground." },
    { t: "def", titlu: "Mechanical energy of the body", h: `<p>Kinetic energy and potential energy together make up the <b>mechanical energy</b> of the body: ${E} = ${Ec} + ${Ep}.</p>` },
    { t: "ist", titlu: "Where the word “energy” comes from", h: "The term “energy” was introduced in 1807 by the English scientist Thomas Young, but it was accepted only 50 years later. The word comes from the Greek “energeia”, which means “activity”, and “kinetic” comes from the Greek “kinetikos”, which means “moving”." },
    { t: "sim", nume: "energie" },
    { t: "exemplu", enunt: "A football with a mass of 0.45&nbsp;kg flies at 20&nbsp;m/s. What kinetic energy does the ball have?",
      seDa: [`${m} = 0.45&nbsp;kg`, `${v} = 20&nbsp;m/s`], si: ["the data are in SI"],
      pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0.45&nbsp;kg × (20&nbsp;m/s)²", "2")} = ${fr("0.45 × 400", "2")}&nbsp;J = 90&nbsp;J`],
      r: `${Ec} = 90&nbsp;J` },
    { t: "fig", id: "foto-mingefotbal", foto: "img/t43-minge.webp", alt: "The football in flight has kinetic energy.", cap: "The football in flight has kinetic energy. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29, y: 52, t: "The mass of the ball", d: "m = 0.45 kg. At the same speed, a ball with twice the mass would have twice the kinetic energy.", k: ["m"] },
        { x: 84, y: 60, t: "The speed of the ball", d: "<span class=\"mi\">𝓋</span> = 20 m/s = 72 km/h. If the speed doubled, the kinetic energy would become 4 times greater.", k: ["v"] },
        { x: 6, y: 12, t: "The kinetic energy", d: "E<sub>c</sub> = 0.45 × 20² : 2 = 90 J. The ball received this energy when it was kicked.", k: ["e"] }
      ] },
    { t: "exemplu", enunt: "At what height above the ground is a lamp with a mass of 8&nbsp;kg if its potential energy is 480&nbsp;J? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 8&nbsp;kg`, `${Ep} = 480&nbsp;J`, g10], si: ["the data are in SI"],
      pasi: [`${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("480&nbsp;J", "8&nbsp;kg × 10&nbsp;N/kg")} = 6&nbsp;m`],
      r: `${h} = 6&nbsp;m` },
    { t: "exp", titlu: "Experiment at home", h: "Put an empty matchbox on the floor next to a book propped up as an inclined plane. Let a small ball and then a large ball roll down from the same height so that they hit the box. Then let the same ball roll from different heights. Each time measure how far the box moved and draw conclusions." },
    { t: "ret", titlu: "Remember", h: `<p>Mechanical energy expresses the ability of a body to do mechanical work and is measured in joules.</p><p>Kinetic energy ${Ec} = ${fr(`${m} · ${v2}`, "2")} depends on the mass and the speed of the body. Potential energy ${Ep} = ${m} · ${g} · ${h} depends on the mass of the body and its height. ${E} = ${Ec} + ${Ep}.</p>` },
    { t: "marimi", lista: ["Ec", "Ep", "E", "m", "v", "h"] },
    { t: "concepte", lista: ["mechanical energy", "kinetic energy", "gravitational potential energy", "mass", "speed", "height"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the energy that a body has because of its motion called?",
      opt: ["potential energy", "kinetic energy", "mechanical power", "mechanical work"], c: 1, ex: "The energy of motion is called kinetic energy." },
    { id: "q2", tip: "af", text: "The kinetic energy of a body depends on its mass and its speed.", c: true, ex: "True: E<sub>c</sub> = m · 𝓋² : 2." },
    { id: "q3", tip: "af", text: "A book lying motionless on a shelf has kinetic energy.", c: false, ex: "False. The book does not move, so its kinetic energy is zero. It has potential energy relative to the floor." },
    { id: "q4", tip: "unic", text: "The speed of a body has doubled. How has its kinetic energy changed?",
      opt: ["it doubled", "it increased 4 times", "it stayed the same", "it decreased 2 times"], c: 1, ex: "The speed is squared in the formula: 2² = 4." },
    { id: "q5", tip: "comp", text: "A body with a mass of 2&nbsp;kg moves at 3&nbsp;m/s. E<sub>c</sub> = ___ J", num: true, c: [9], ex: "E<sub>c</sub> = 2&nbsp;kg × (3&nbsp;m/s)² : 2 = 9&nbsp;J." },
    { id: "q6", tip: "comp", text: "A body with a mass of 5&nbsp;kg is raised 4&nbsp;m. E<sub>p</sub> = ___ J (g = 10&nbsp;N/kg)", num: true, c: [200], ex: "E<sub>p</sub> = m · g · h = 5&nbsp;kg × 10&nbsp;N/kg × 4&nbsp;m = 200&nbsp;J." },
    { id: "q7", tip: "mult", text: "Tick the bodies that have kinetic energy.",
      opt: ["a flying ball", "a parked car", "water flowing in a river", "a book on the shelf", "the wind"], c: [0, 2, 4],
      ex: "Moving bodies have kinetic energy: the ball, the flowing water and the moving air (the wind)." },
    { id: "q8", tip: "pot", text: "Match each example with the main kind of energy that the body has.",
      st: ["a moving car", "water in the reservoir behind the dam", "an arrow in flight", "a pile driver raised above the stake"], dr: ["kinetic energy", "potential energy"], c: [0, 1, 0, 1] },
    { id: "q9", tip: "unic", text: "Two pupils with different masses sit in the same tree and have equal potential energies relative to the ground. What can we say?",
      opt: ["they are at the same height", "the lighter pupil sits higher", "the heavier pupil sits higher", "the situation is impossible"], c: 1,
      ex: "E<sub>p</sub> = m · g · h. For the products to be equal, the pupil with the smaller mass must be higher up." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A toy car with a mass of 500&nbsp;g moves at 2&nbsp;m/s. Find its kinetic energy.",
      cer: [{ l: Ec, u: "J", v: 1 }],
      indiciu: "Convert the mass to kilograms.",
      rez: { seDa: [`${m} = 500&nbsp;g`, `${v} = 2&nbsp;m/s`], si: [`${m} = 0.5&nbsp;kg`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0.5&nbsp;kg × (2&nbsp;m/s)²", "2")} = 1&nbsp;J`], r: `${Ec} = 1&nbsp;J` } },
    { id: "p2", nivel: 1, text: "A worker raises a load with a mass of 20&nbsp;kg to a height of 9&nbsp;m above the ground. What potential energy does the load have relative to the ground? (g = 10&nbsp;N/kg)",
      cer: [{ l: Ep, u: "J", v: 1800 }],
      indiciu: "E<sub>p</sub> = m · g · h.",
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${h} = 9&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${Ep} = ${m} · ${g} · ${h} = 20&nbsp;kg × 10&nbsp;N/kg × 9&nbsp;m = 1800&nbsp;J`], r: `${Ep} = 1.8&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "A car with a mass of 1.2&nbsp;t moves at 54&nbsp;km/h. Find its kinetic energy.",
      cer: [{ l: Ec, u: "J", v: 135000 }],
      indiciu: "Convert the mass to kilograms and the speed to m/s.",
      rez: { seDa: [`${m} = 1.2&nbsp;t`, `${v} = 54&nbsp;km/h`], si: [`${m} = 1200&nbsp;kg`, `${v} = 15&nbsp;m/s`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("1200&nbsp;kg × (15&nbsp;m/s)²", "2")} = ${fr("1200 × 225", "2")}&nbsp;J = 135&nbsp;000&nbsp;J`], r: `${Ec} = 135&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "An arrow with a mass of 40&nbsp;g, shot vertically upward, has a maximum potential energy of 30&nbsp;J. To what height did the arrow rise? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 75 }],
      indiciu: "Express the height from E<sub>p</sub> = m · g · h.",
      rez: { seDa: [`${m} = 40&nbsp;g`, `${Ep} = 30&nbsp;J`, g10], si: [`${m} = 0.04&nbsp;kg`], pasi: [`${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("30&nbsp;J", "0.04&nbsp;kg × 10&nbsp;N/kg")} = 75&nbsp;m`], r: `${h} = 75&nbsp;m` } },
    { id: "p5", nivel: 2, text: "The kinetic energy of a car travelling at 72&nbsp;km/h is 240&nbsp;kJ. Find the mass of the car.",
      cer: [{ l: m, u: "kg", v: 1200 }],
      indiciu: "Express the mass from the formula for kinetic energy: m = 2 · E<sub>c</sub> : 𝓋².",
      rez: { seDa: [`${Ec} = 240&nbsp;kJ`, `${v} = 72&nbsp;km/h`], si: [`${Ec} = 240&nbsp;000&nbsp;J`, `${v} = 20&nbsp;m/s`], pasi: [`${m} = ${fr(`2 · ${Ec}`, v2)} = ${fr("2 × 240&nbsp;000&nbsp;J", "(20&nbsp;m/s)²")} = ${fr("480&nbsp;000", "400")}&nbsp;kg = 1200&nbsp;kg`], r: `${m} = 1200&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "A pupil with a mass of 50&nbsp;kg climbs a rope evenly at 0.4&nbsp;m/s for 12&nbsp;s. Find the kinetic energy of the pupil and by how much the potential energy of the pupil–Earth system increased. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 4 }, { l: `Δ${Ep}`, u: "J", v: 2400 }],
      indiciu: "The height climbed is h = 𝓋 · t. The kinetic energy stays the same, because the speed is constant.",
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${v} = 0.4&nbsp;m/s`, `${t} = 12&nbsp;s`, g10], si: ["the data are in SI"],
        pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("50&nbsp;kg × (0.4&nbsp;m/s)²", "2")} = 4&nbsp;J`, `${h} = ${v} · ${t} = 0.4&nbsp;m/s × 12&nbsp;s = 4.8&nbsp;m`, `Δ${Ep} = ${m} · ${g} · ${h} = 50&nbsp;kg × 10&nbsp;N/kg × 4.8&nbsp;m = 2400&nbsp;J`],
        r: `${Ec} = 4&nbsp;J; Δ${Ep} = 2.4&nbsp;kJ` } }
  ]
};

/* ===================== 4.4 ===================== */
T["4-4"] = {
  intro: "A ball thrown upward slows down, stops and falls back faster and faster. A swing goes up and down. In these motions potential energy turns into kinetic energy and back. You will learn what stays unchanged in such transformations.",
  invata: [
    { t: "p", h: "In nature and in technology we often see one kind of mechanical energy turning into another. This can be seen well with a disc fixed on an axle and hung from two threads, called Maxwell's wheel." },
    { t: "fig", id: "maxwell", cap: "Maxwell's wheel, step by step. Use the arrows.", pasi: [
        { t: "We wind the threads on the axle and raise the disc to the height h. We have done mechanical work, and the disc now has maximum potential energy. Its speed is zero, so its kinetic energy is zero.", on: ["sus"], ascunde: ["mijloc", "jos"] },
        { t: "We release the disc. It goes down, spinning faster and faster: the potential energy decreases and the kinetic energy increases.", on: ["mijloc"], ascunde: ["sus", "jos"] },
        { t: "At the lowest level (OO′) the potential energy is zero and the kinetic energy is maximum. Then the disc rises again almost to the initial height: the kinetic energy turns into potential energy.", on: ["jos"], ascunde: ["sus", "mijloc"] }
      ] },
    { t: "p", h: "The disc does not rise exactly to the initial height, because a small part of the energy is lost through friction with the air and in the threads. If there were no friction, the disc would rise and fall forever, and its mechanical energy would stay the same." },
    { t: "def", titlu: "Law of conservation of mechanical energy", h: `<p>The mechanical energy of an <b>isolated system</b> of bodies in which no friction forces act is conserved: ${E} = ${Ec} + ${Ep} = const.</p><p>Mechanical energy can change from one form to another or pass from one body to another, but the sum of the kinetic and potential energies stays the same.</p>` },
    { t: "fig", id: "foto-montagne", foto: "img/t44-montagne.webp", alt: "The train goes down: potential energy turns into kinetic energy.", cap: "The train goes down: potential energy turns into kinetic energy. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53, y: 12, t: "At the top", d: "The train moves slowly: its potential energy is large and its kinetic energy is small.", k: ["s"] },
        { x: 65, y: 48, t: "On the way down", d: "The height decreases and the speed increases: as much as the potential energy drops, the kinetic energy grows, if we neglect friction.", k: ["c"] },
        { x: 96, y: 77, t: "At the bottom", d: "The speed is greatest, so the kinetic energy is maximum. Thanks to it the train can climb the next hill, which must be lower because part of the energy is lost to friction.", k: ["j"] }
      ] },
    { t: "fbox", titlu: "of conservation of mechanical energy", f: `${Ec1} + ${Ep1} = ${Ec2} + ${Ep2}`, q: ["Ec", "Ep"],
      nota: "The indices 1 and 2 show any two positions of the same body, for example at the top and at the bottom." },
    { t: "fig", id: "cadere", foto: "img/s-masa.webp", h: 756, cap: "A ball falls freely from the height h, through the positions a, b, c, d and e. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 3.6, y: 13, t: "Position a", d: "The ball is at rest at the height h. The potential energy is maximum, the kinetic energy is zero.", k: ["bila", "bare"] },
        { x: 60, y: 24, t: "Positions b, c, d", d: "As the ball comes down, the potential energy decreases and the kinetic energy increases by the same amount. The yellow bar gets shorter, the blue bar grows.", k: ["bare"] },
        { x: 88, y: 24, t: "Position e", d: "Just before reaching the ground the potential energy is zero, and the kinetic energy is maximum and equal to the potential energy at the start.", k: ["bare"] },
        { x: 97.3, y: 12, t: "Mechanical energy", d: "The total height of the two bars is the same in all positions: the mechanical energy of the ball is conserved.", k: ["leg"] }
      ] },
    { t: "stop", q: "A ball is thrown vertically upward. What energy does it have at the highest point of its path?",
      opt: ["only kinetic energy", "maximum potential energy and zero kinetic energy", "maximum kinetic energy", "no energy"], c: 1,
      ex: "At the top the ball stops for an instant, so the kinetic energy is zero and the potential energy is maximum.",
      indiciu: "What is the speed of the ball at the highest point?" },
    { t: "p", h: `The law of conservation of energy lets us find the speed of a body falling from the height ${h0}, without friction. At the top ${Ec1} = 0 and ${Ep1} = ${m} · ${g} · ${h0}; at the bottom ${Ep2} = 0. From ${m} · ${g} · ${h0} = ${fr(`${m} · ${v2}`, "2")} it follows that ${v} = ${rad(`2 · ${g} · ${h0}`)}. The mass of the body cancelled out: without air, all bodies fall in the same way.` },
    { t: "sim", nume: "conservare" },
    { t: "exemplu", enunt: "An apple comes off a tree at a height of 5&nbsp;m and falls. Find the speed of the apple when it reaches the ground and at the point 1.8&nbsp;m above the ground. Air resistance is neglected. (g = 10&nbsp;N/kg)",
      seDa: [`${h0} = 5&nbsp;m`, `${v0} = 0`, `${h1} = 1.8&nbsp;m`, g10], si: ["the data are in SI"],
      pasi: [`Law of conservation of energy: ${m} · ${g} · ${h0} = ${fr(`${m} · ${v2}`, "2")}, so at the ground ${v} = ${rad(`2 · ${g} · ${h0}`)} = ${rad("2 × 10 × 5")}&nbsp;m/s = ${rad("100")}&nbsp;m/s = 10&nbsp;m/s`, `At the height ${h1}: ${m} · ${g} · ${h0} = ${fr(`${m} · ${v1}<sup>2</sup>`, "2")} + ${m} · ${g} · ${h1}, so ${v1} = ${rad(`2 · ${g} · (${h0} − ${h1})`)} = ${rad("2 × 10 × 3.2")}&nbsp;m/s = ${rad("64")}&nbsp;m/s = 8&nbsp;m/s`],
      r: `${v} = 10&nbsp;m/s; ${v1} = 8&nbsp;m/s` },
    { t: "fig", id: "foto-mar", foto: "img/t44-mar.webp", alt: "The apple from the solved problem, in three positions.", cap: "The apple from the solved problem, in three positions. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 64.5, y: 42, t: "Leaving the branch", d: "At the height h<sub>0</sub> = 5 m the apple is at rest: <span class=\"mi\">𝓋</span><sub>0</sub> = 0. It has only potential energy.", k: ["a"] },
        { x: 64.5, y: 68, t: "At 1.8 m above the ground", d: "Part of the potential energy has turned into kinetic energy: <span class=\"mi\">𝓋</span><sub>1</sub> = 8 m/s.", k: ["b"] },
        { x: 64.5, y: 93, t: "On reaching the ground", d: "All the potential energy has turned into kinetic energy: <span class=\"mi\">𝓋</span> = 10 m/s.", k: ["c"] }
      ] },
    { t: "exemplu", enunt: "A ball is thrown vertically upward at 10&nbsp;m/s. To what height does the ball rise if air resistance is neglected? (g = 10&nbsp;N/kg)",
      seDa: [`${v0} = 10&nbsp;m/s`, g10], si: ["the data are in SI"],
      pasi: [`At the bottom the ball has only kinetic energy, at the top only potential energy: ${fr(`${m} · ${v0}<sup>2</sup>`, "2")} = ${m} · ${g} · ${h}`, `${h} = ${fr(`${v0}<sup>2</sup>`, `2 · ${g}`)} = ${fr("(10&nbsp;m/s)²", "2 × 10&nbsp;N/kg")} = 5&nbsp;m`],
      r: `${h} = 5&nbsp;m` },
    { t: "ext", titlu: "For the curious", h: "In reality part of the mechanical energy always turns into heat through friction and air resistance. That is why the swing stops if we do not push it and the ball bounces lower and lower. The energy does not disappear: it passes into another form. This is the general law of conservation of energy, to whose discovery James Joule also contributed." },
    { t: "exp", titlu: "Experiment at home", h: "Tie a ball or a nut to a long thread and hang the thread from a door. Bring the ball up to your nose and let it go without pushing it. Stand still. Will the ball come back and hit you? Explain which energy transformations take place and why the ball does not rise higher than its starting point." },
    { t: "fig", id: "foto-penduldeacasa", foto: "img/t44-pendul.webp", alt: "The ball released at the nose comes back, but no higher than where it started. Compare with your answer.", cap: "The ball released at the nose comes back, but no higher than where it started. Compare with your answer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 62, y: 33, t: "The start", d: "The ball is at rest at the height h. The potential energy is maximum, the kinetic energy is zero.", k: ["a"] },
        { x: 41, y: 71, t: "The lowest point", d: "The ball moves fastest here: the kinetic energy is maximum and the potential energy is minimum.", k: ["b"] },
        { x: 12, y: 33, t: "The opposite end", d: "The ball stops for a moment at almost the same height, then comes back. Because of air friction it ends up slightly lower, so it does not touch you. Careful: do not push the ball and do not lean forward.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>When bodies move, potential energy turns into kinetic energy and back.</p><p>The mechanical energy of an isolated system of bodies without friction is conserved: ${E} = ${Ec} + ${Ep} = const. A body falling without friction from the height ${h0} reaches the ground with the speed ${v} = ${rad(`2 · ${g} · ${h0}`)}.</p>` },
    { t: "marimi", lista: ["E", "Ec", "Ep", "v", "h"] },
    { t: "concepte", lista: ["energy transformation", "law of conservation of mechanical energy", "isolated system", "Maxwell's wheel", "friction"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the law of conservation of mechanical energy state?",
      opt: ["the kinetic energy of a body does not change", "the sum of the kinetic and potential energies of an isolated system without friction stays constant", "the potential energy always increases", "mechanical energy always turns into mechanical work"], c: 1,
      ex: "E = E<sub>c</sub> + E<sub>p</sub> = const for an isolated system without friction." },
    { id: "q2", tip: "af", text: "When a body falls, its potential energy decreases and its kinetic energy increases.", c: true, ex: "True: the height decreases and the speed increases." },
    { id: "q3", tip: "af", text: "A ball dropped from 3.5&nbsp;m can bounce by itself, after hitting the ground, up to 3.65&nbsp;m.", c: false, ex: "False. Without receiving energy from outside, the ball cannot rise higher than its starting point." },
    { id: "q4", tip: "unic", text: "A ball thrown vertically upward reaches its highest point. What happens to its energies there?",
      opt: ["E<sub>c</sub> is maximum, E<sub>p</sub> is zero", "E<sub>c</sub> is zero, E<sub>p</sub> is maximum", "both are zero", "both are maximum"], c: 1, ex: "At the top the speed is zero and the height is maximum." },
    { id: "q5", tip: "mult", text: "Tick the situations in which potential energy turns into kinetic energy.",
      opt: ["water falls in a waterfall", "a ball thrown upward is rising", "a sledge slides down a hill", "an arrow shot upward is rising", "an apple falls from a tree"], c: [0, 2, 4],
      ex: "Potential energy decreases and kinetic energy increases when the body comes down. When the body goes up, the reverse transformation takes place." },
    { id: "q6", tip: "comp", text: "The mechanical energy of a body is 50&nbsp;J and its potential energy is 20&nbsp;J. E<sub>c</sub> = ___ J", num: true, c: [30], ex: "E<sub>c</sub> = E − E<sub>p</sub> = 50&nbsp;J − 20&nbsp;J = 30&nbsp;J." },
    { id: "q7", tip: "comp", text: "A body falls freely, without friction, from a height of 5&nbsp;m. Its speed at the ground is ___ m/s (g = 10&nbsp;N/kg)", num: true, c: [10], ex: "𝓋 = √(2 · g · h) = √(2 × 10 × 5) = √100 = 10&nbsp;m/s." },
    { id: "q8", tip: "pot", text: "Match each position with the energies of the body.",
      st: ["the swing at its highest point", "the swing at its lowest point", "the ball at the moment it is thrown upward", "the ball at the top of its path"], dr: ["E<sub>p</sub> maximum, E<sub>c</sub> zero", "E<sub>c</sub> maximum, E<sub>p</sub> minimum"], c: [0, 1, 1, 0] },
    { id: "q9", tip: "unic", text: "A body falls without friction from a height of 2.4&nbsp;m. At what height is its kinetic energy 3 times greater than its potential energy?",
      opt: ["0.6&nbsp;m", "0.8&nbsp;m", "1.2&nbsp;m", "1.8&nbsp;m"], c: 0,
      ex: "E = E<sub>c</sub> + E<sub>p</sub> = 3E<sub>p</sub> + E<sub>p</sub> = 4E<sub>p</sub>. So E<sub>p</sub> is a quarter of the initial energy, and h = 2.4&nbsp;m : 4 = 0.6&nbsp;m." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "When thrown vertically upward, a ball has 12&nbsp;J of kinetic energy. What potential energy does the ball have at the highest point if air resistance is neglected?",
      cer: [{ l: Ep, u: "J", v: 12 }],
      indiciu: "At the highest point the kinetic energy is zero.",
      rez: { seDa: [`${Ec1} = 12&nbsp;J`, `${Ep1} = 0`, `${Ec2} = 0`], si: ["the data are in SI"], pasi: [`${Ec1} + ${Ep1} = ${Ec2} + ${Ep2}`, `12&nbsp;J + 0 = 0 + ${Ep2}, so ${Ep2} = 12&nbsp;J`], r: `${Ep} = 12&nbsp;J` } },
    { id: "p2", nivel: 1, text: "A body falls without friction. At a certain point its potential energy is 30&nbsp;J and its kinetic energy is 50&nbsp;J. Find the mechanical energy of the body and its kinetic energy at the ground.",
      cer: [{ l: E, u: "J", v: 80 }, { l: `${Ec} (at the ground)`, u: "J", v: 80 }],
      indiciu: "The mechanical energy stays the same, and at the ground the potential energy is zero.",
      rez: { seDa: [`${Ep} = 30&nbsp;J`, `${Ec} = 50&nbsp;J`], si: ["the data are in SI"], pasi: [`${E} = ${Ec} + ${Ep} = 50&nbsp;J + 30&nbsp;J = 80&nbsp;J`, `At the ground ${Ep} = 0, so ${Ec} = ${E} = 80&nbsp;J`], r: `${E} = 80&nbsp;J; ${Ec} = 80&nbsp;J` } },
    { id: "p3", nivel: 2, text: "An apple falls from a tree from a height of 1.25&nbsp;m. At what speed does the apple reach the ground? Air resistance is neglected. (g = 10&nbsp;N/kg)",
      cer: [{ l: v, u: "m/s", v: 5 }],
      indiciu: "Use 𝓋 = √(2 · g · h).",
      rez: { seDa: [`${h} = 1.25&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${m} · ${g} · ${h} = ${fr(`${m} · ${v2}`, "2")}, so ${v} = ${rad(`2 · ${g} · ${h}`)}`, `${v} = ${rad("2 × 10 × 1.25")}&nbsp;m/s = ${rad("25")}&nbsp;m/s = 5&nbsp;m/s`], r: `${v} = 5&nbsp;m/s` } },
    { id: "p4", nivel: 2, text: "A ball is thrown vertically upward at 12&nbsp;m/s. To what height does it rise if air resistance is neglected? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 7.2 }],
      indiciu: "The kinetic energy at the bottom becomes potential energy at the top: h = 𝓋² : (2 · g).",
      rez: { seDa: [`${v} = 12&nbsp;m/s`, g10], si: ["the data are in SI"], pasi: [`${fr(`${m} · ${v2}`, "2")} = ${m} · ${g} · ${h}, so ${h} = ${fr(v2, `2 · ${g}`)}`, `${h} = ${fr("(12&nbsp;m/s)²", "2 × 10&nbsp;N/kg")} = ${fr("144", "20")}&nbsp;m = 7.2&nbsp;m`], r: `${h} = 7.2&nbsp;m` } },
    { id: "p5", nivel: 2, text: "An arrow with a mass of 50&nbsp;g is shot vertically upward at 30&nbsp;m/s. Find its kinetic energy at launch, its potential energy at the highest point and its maximum height. Air resistance is neglected. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 22.5 }, { l: Ep, u: "J", v: 22.5 }, { l: h, u: "m", v: 45 }],
      indiciu: "At the top all the kinetic energy becomes potential energy.",
      rez: { seDa: [`${m} = 50&nbsp;g`, `${v} = 30&nbsp;m/s`, g10], si: [`${m} = 0.05&nbsp;kg`],
        pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0.05&nbsp;kg × (30&nbsp;m/s)²", "2")} = 22.5&nbsp;J`, `At the top ${Ec} = 0, so ${Ep} = 22.5&nbsp;J`, `${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("22.5&nbsp;J", "0.05&nbsp;kg × 10&nbsp;N/kg")} = 45&nbsp;m`],
        r: `${Ec} = 22.5&nbsp;J; ${Ep} = 22.5&nbsp;J; ${h} = 45&nbsp;m` } },
    { id: "p6", nivel: 3, text: "A body falls without friction from a height of 2.4&nbsp;m. At a certain moment its kinetic energy is 3 times greater than its potential energy. Find the height at which the body is and its speed at that moment. (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 0.6 }, { l: v, u: "m/s", v: 6 }],
      indiciu: "The initial mechanical energy m · g · h<sub>0</sub> equals E<sub>c</sub> + E<sub>p</sub> = 4E<sub>p</sub>.",
      rez: { seDa: [`${h0} = 2.4&nbsp;m`, `${Ec} = 3 · ${Ep}`, g10], si: ["the data are in SI"],
        pasi: [`${m} · ${g} · ${h0} = ${Ec} + ${Ep} = 4 · ${Ep} = 4 · ${m} · ${g} · ${h}, so ${h} = ${fr(h0, "4")} = ${fr("2.4&nbsp;m", "4")} = 0.6&nbsp;m`, `The body has come down by ${h0} − ${h} = 1.8&nbsp;m, so ${v} = ${rad(`2 · ${g} · (${h0} − ${h})`)} = ${rad("2 × 10 × 1.8")}&nbsp;m/s = ${rad("36")}&nbsp;m/s = 6&nbsp;m/s`],
        r: `${h} = 0.6&nbsp;m; ${v} = 6&nbsp;m/s` } }
  ]
};

/* ===================== Rezumatul capitolului 4 ===================== */
P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Summary of chapter 4",
  cartonase: [
    ["Traction force", "The force that sets the body in motion and pulls or pushes it in the direction of motion."],
    [`Mechanical work ${L}`, "The product of a constant force and the distance travelled by the body in its direction: L = F · d. It is measured in joules: 1&nbsp;J = 1&nbsp;N · m."],
    ["Sign of the work", "Positive when the force points in the direction of motion, zero when the force is perpendicular to the motion or the body stays in place, negative when the force is opposite to the motion."],
    [`Mechanical power ${Pu}`, "The ratio of the mechanical work to the time in which it was done: P = L : t. It is measured in watts: 1&nbsp;W = 1&nbsp;J/s."],
    ["Power and speed", "In uniform motion P = F · 𝓋. For the same power, the traction force and the speed are inversely proportional."],
    ["Kilowatt-hour", "A practical unit of work and energy: 1&nbsp;kW · h = 3.6&nbsp;MJ."],
    ["Mechanical energy", "The ability of a body to do mechanical work. It is measured in joules. E = E<sub>c</sub> + E<sub>p</sub>."],
    [`Kinetic energy ${Ec}`, "The energy of motion: E<sub>c</sub> = m · 𝓋² : 2. It grows with the mass and, above all, with the speed."],
    [`Potential energy ${Ep}`, "The energy of position of the body–Earth system: E<sub>p</sub> = m · g · h."],
    ["Energy transformation", "Coming down, potential energy turns into kinetic energy; going up, kinetic energy turns into potential energy."],
    ["Law of conservation of mechanical energy", "In an isolated system without friction, mechanical energy stays constant: E<sub>c</sub> + E<sub>p</sub> = const."]
  ],
  formule: [
    ["Mechanical work", `${L} = ${F} · ${d}`, "J"],
    ["Work of the force of gravity", `${LG} = ± ${G} · ${h}`, "J"],
    ["Mechanical power", `${Pu} = ${fr(L, t)}`, "W"],
    ["Power in uniform motion", `${Pu} = ${F} · ${v}`, "W"],
    ["Kinetic energy", `${Ec} = ${fr(`${m} · ${v2}`, "2")}`, "J"],
    ["Potential energy", `${Ep} = ${m} · ${g} · ${h}`, "J"],
    ["Mechanical energy", `${E} = ${Ec} + ${Ep}`, "J"],
    ["Speed in a fall without friction", `${v} = ${rad(`2 · ${g} · ${h}`)}`, "m/s"]
  ],
  obiective: [
    "I can explain when a force does mechanical work and I can calculate the work.",
    "I can tell whether the work of a force is positive, zero or negative.",
    "I can calculate mechanical power and compare the powers of two machines.",
    "I can use the relation P = F · 𝓋 in uniform motion.",
    "I can calculate the kinetic and the potential energy of a body.",
    "I can describe transformations of mechanical energy in examples from everyday life.",
    "I can apply the law of conservation of mechanical energy to falling and thrown bodies."
  ],
  exemple: [
    { niv: "usor", text: "A force of 80&nbsp;N pulls a sledge 25&nbsp;m in its own direction. How much mechanical work does the force do?",
      rez: { seDa: [`${F} = 80&nbsp;N`, `${d} = 25&nbsp;m`], si: ["the data are in SI"], pasi: [`${L} = ${F} · ${d} = 80&nbsp;N × 25&nbsp;m = 2000&nbsp;J`], r: `${L} = 2&nbsp;kJ` } },
    { niv: "usor", text: "A body with a mass of 3&nbsp;kg is at a height of 5&nbsp;m. What potential energy does it have relative to the ground? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 3&nbsp;kg`, `${h} = 5&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${Ep} = ${m} · ${g} · ${h} = 3&nbsp;kg × 10&nbsp;N/kg × 5&nbsp;m = 150&nbsp;J`], r: `${Ep} = 150&nbsp;J` } },
    { niv: "mediu", text: "A pump raises 600&nbsp;kg of water to a height of 8&nbsp;m in 2&nbsp;min. What power does the pump develop? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 600&nbsp;kg`, `${h} = 8&nbsp;m`, `${t} = 2&nbsp;min`, g10], si: [`${t} = 120&nbsp;s`], pasi: [`${L} = ${m} · ${g} · ${h} = 600&nbsp;kg × 10&nbsp;N/kg × 8&nbsp;m = 48&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("48&nbsp;000&nbsp;J", "120&nbsp;s")} = 400&nbsp;W`], r: `${Pu} = 400&nbsp;W` } },
    { niv: "mediu", text: "A lorry with a mass of 4&nbsp;t travels at 36&nbsp;km/h. What kinetic energy does it have? How many times would it increase if the speed doubled?",
      rez: { seDa: [`${m} = 4&nbsp;t`, `${v} = 36&nbsp;km/h`], si: [`${m} = 4000&nbsp;kg`, `${v} = 10&nbsp;m/s`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("4000&nbsp;kg × (10&nbsp;m/s)²", "2")} = 200&nbsp;000&nbsp;J`, "At double speed the kinetic energy increases 2² = 4 times."], r: `${Ec} = 200&nbsp;kJ; 4 times` } },
    { niv: "avansat", text: "A tractor with a traction force of 8&nbsp;kN ploughs a field with an area of 1.2&nbsp;ha with a plough 2&nbsp;m wide in 1&nbsp;h 20&nbsp;min. Find the average power of the tractor and its average speed. (1&nbsp;ha = 10&nbsp;000&nbsp;m²)",
      rez: { seDa: [`${F} = 8&nbsp;kN`, "b = 2&nbsp;m", "S = 1.2&nbsp;ha", `${t} = 1&nbsp;h 20&nbsp;min`], si: [`${F} = 8000&nbsp;N`, "S = 12&nbsp;000&nbsp;m²", `${t} = 4800&nbsp;s`],
        pasi: [`${d} = ${fr("S", "b")} = ${fr("12&nbsp;000&nbsp;m²", "2&nbsp;m")} = 6000&nbsp;m`, `${L} = ${F} · ${d} = 8000&nbsp;N × 6000&nbsp;m = 48&nbsp;000&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("48&nbsp;000&nbsp;000&nbsp;J", "4800&nbsp;s")} = 10&nbsp;000&nbsp;W`, `${v} = ${fr(d, t)} = ${fr("6000&nbsp;m", "4800&nbsp;s")} = 1.25&nbsp;m/s`], r: `${Pu} = 10&nbsp;kW; ${v} = 1.25&nbsp;m/s` } },
    { niv: "avansat", text: "A ball with a mass of 0.5&nbsp;kg falls without friction from a height of 7.2&nbsp;m. Find its mechanical energy, its speed at the ground and its kinetic energy at a height of 2&nbsp;m. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 0.5&nbsp;kg`, `${h0} = 7.2&nbsp;m`, `${h1} = 2&nbsp;m`, g10], si: ["the data are in SI"],
        pasi: [`${E} = ${m} · ${g} · ${h0} = 0.5&nbsp;kg × 10&nbsp;N/kg × 7.2&nbsp;m = 36&nbsp;J`, `${v} = ${rad(`2 · ${g} · ${h0}`)} = ${rad("2 × 10 × 7.2")}&nbsp;m/s = ${rad("144")}&nbsp;m/s = 12&nbsp;m/s`, `At 2&nbsp;m: ${Ep} = 0.5&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 10&nbsp;J, so ${Ec} = ${E} − ${Ep} = 36&nbsp;J − 10&nbsp;J = 26&nbsp;J`], r: `${E} = 36&nbsp;J; ${v} = 12&nbsp;m/s; ${Ec} = 26&nbsp;J` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c4-evaluare"] = {
  tip: "evaluare", cap: "c4", titlu: "Summative assessment · Chapter 4", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The energy of motion of a body is called ___ energy.", c: ["kinetic"] },
        { text: "The SI unit of power is called the ___ .", c: ["watt", "the watt", "w", "watts"] },
        { text: "The mechanical energy of an isolated system of bodies without friction stays ___ .", c: ["constant", "the same", "unchanged"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Mechanical power ${Pu}`, `Mechanical work ${L}`, `Speed ${v}`, `Traction force ${Ft}`], dr: ["J", "N", "W", "m/s"], c: [2, 0, 3, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "When a lift goes up, its potential energy decreases.", c: false },
        { text: "Mechanical power shows how fast mechanical work is done.", c: true },
        { text: "A force perpendicular to the direction of motion does no mechanical work.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A ball with a mass of 0.6&nbsp;kg flies at 10&nbsp;m/s at a height of 2&nbsp;m above the ground. Find its kinetic energy and its potential energy relative to the ground. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 30, p: 1.5 }, { l: Ep, u: "J", v: 12, p: 1.5 }],
      rez: { seDa: [`${m} = 0.6&nbsp;kg`, `${v} = 10&nbsp;m/s`, `${h} = 2&nbsp;m`, g10], si: ["the data are in SI"], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0.6&nbsp;kg × (10&nbsp;m/s)²", "2")} = 30&nbsp;J`, `${Ep} = ${m} · ${g} · ${h} = 0.6&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 12&nbsp;J`], r: `${Ec} = 30&nbsp;J; ${Ep} = 12&nbsp;J` } },
    { id: "e5", pct: 4, tip: "prob", text: "A pupil lifts a 20&nbsp;kg barbell to a height of 2&nbsp;m in 2.5&nbsp;s. Find the mechanical work done, the power developed and by how much the potential energy of the barbell–Earth system increased. (g = 10&nbsp;N/kg)",
      cer: [{ l: L, u: "J", v: 400, p: 1.5 }, { l: Pu, u: "W", v: 160, p: 1.5 }, { l: `Δ${Ep}`, u: "J", v: 400, p: 1 }],
      rez: { seDa: [`${m} = 20&nbsp;kg`, `${h} = 2&nbsp;m`, `${t} = 2.5&nbsp;s`, g10], si: ["the data are in SI"], pasi: [`${L} = ${m} · ${g} · ${h} = 20&nbsp;kg × 10&nbsp;N/kg × 2&nbsp;m = 400&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("400&nbsp;J", "2.5&nbsp;s")} = 160&nbsp;W`, `The potential energy increases by the work done when lifting: Δ${Ep} = 400&nbsp;J`], r: `${L} = 400&nbsp;J; ${Pu} = 160&nbsp;W; Δ${Ep} = 400&nbsp;J` } },
    { id: "e6", pct: 4, tip: "prob", text: "An arrow with a mass of 50&nbsp;g is shot vertically upward at 20&nbsp;m/s. Find the kinetic energy at launch, the potential energy at the highest point and the maximum height. Air resistance is neglected. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ec, u: "J", v: 10, p: 1.5 }, { l: Ep, u: "J", v: 10, p: 1 }, { l: h, u: "m", v: 20, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;g`, `${v} = 20&nbsp;m/s`, g10], si: [`${m} = 0.05&nbsp;kg`], pasi: [`${Ec} = ${fr(`${m} · ${v2}`, "2")} = ${fr("0.05&nbsp;kg × (20&nbsp;m/s)²", "2")} = 10&nbsp;J`, `At the top ${Ec} = 0, so ${Ep} = 10&nbsp;J`, `${h} = ${fr(Ep, `${m} · ${g}`)} = ${fr("10&nbsp;J", "0.05&nbsp;kg × 10&nbsp;N/kg")} = 20&nbsp;m`], r: `${Ec} = 10&nbsp;J; ${Ep} = 10&nbsp;J; ${h} = 20&nbsp;m` } },
    { id: "e7", pct: 4, tip: "prob", text: "A bus moves uniformly 2&nbsp;km in 2&nbsp;min 30&nbsp;s. The traction force of the engine is 6&nbsp;kN. Find the speed of the bus and the power developed by the engine.",
      cer: [{ l: v, u: "m/s", v: 13.33, p: 2, tol: 0.01 }, { l: Pu, u: "kW", v: 80, p: 2 }],
      rez: { seDa: [`${d} = 2&nbsp;km`, `${t} = 2&nbsp;min 30&nbsp;s`, `${F} = 6&nbsp;kN`], si: [`${d} = 2000&nbsp;m`, `${t} = 150&nbsp;s`, `${F} = 6000&nbsp;N`],
        pasi: [`${v} = ${fr(d, t)} = ${fr("2000&nbsp;m", "150&nbsp;s")} ≈ 13.33&nbsp;m/s`, `${L} = ${F} · ${d} = 6000&nbsp;N × 2000&nbsp;m = 12&nbsp;000&nbsp;000&nbsp;J`, `${Pu} = ${fr(L, t)} = ${fr("12&nbsp;000&nbsp;000&nbsp;J", "150&nbsp;s")} = 80&nbsp;000&nbsp;W`], r: `${v} ≈ 13.3&nbsp;m/s; ${Pu} = 80&nbsp;kW` } }
  ]
};
})();
