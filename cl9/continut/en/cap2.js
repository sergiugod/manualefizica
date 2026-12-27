/* Capitolul II. Interacțiuni prin câmpuri (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără „accelerație”: g este intensitatea câmpului gravitațional la suprafața Pământului (N/kg).
   Numerele foarte mari și foarte mici se scriu cu puteri ale lui 10. În probleme, unitatea „·10<sup>n</sup> N” cere mantisa
   (se acceptă și valoarea întreagă, de exemplu 3,6·10^4 sau 36000).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 6,67·10⁻¹¹ N
const U = (e, u) => `${p10(e)} ${u === "electroni" ? "electrons" : u}`;                                        // unitatea unui răspuns cu putere
const F12 = q("F", "<i>F</i><sub>12</sub>"), F21 = q("F", "<i>F</i><sub>21</sub>");
const GAM = s("6.67", -11, "N·m²/kg²"), KC = s("9", 9, "N·m²/C²"), MU0 = `4π${p10(-7)}&nbsp;N/A²`, EL = s("1.6", -19, "C");
const pa = (x) => `(${x})<sup>2</sup>`;

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "An apple falls to the Earth, the Moon goes round the Earth and the Earth goes round the Sun. Newton realised that all these motions have the same cause: bodies attract one another. You will find out what the attractive force depends on and why we do not feel it between the objects around us.",
  invata: [
    { t: "fig", id: "foto-mar", foto: "img/t21-mar.webp", alt: "A red apple falling in an orchard, with the Moon in the sky", cap: "The apple falls and the Moon stays in its orbit: both are attracted by the Earth. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 39.4, y: 43.7, t: "The apple", d: "Not only does the Earth attract the apple: the apple also attracts the Earth, with an equal force. The motion of the Earth cannot be noticed because its mass is huge.", k: ["mar"] },
        { x: 29.8, y: 68.8, t: "The weight G", d: "This is the force of universal gravitation with which the Earth attracts the apple. It points towards the centre of the Earth, that is, vertically downwards.", k: ["g"] },
        { x: 88.5, y: 13.5, t: "The Moon", d: "It is attracted by the Earth too. It does not fall to the Earth because it moves fast along its orbit: the attraction keeps bending its path.", k: ["luna"] }
      ] },
    { t: "p", h: `Any body that has mass attracts any other body that has mass. The attraction between two apples on a table exists, but it is so small that we do not notice it. When one of the bodies is very massive, like the Earth or the Sun, the attraction becomes important: it keeps the atmosphere near the Earth, the Moon in its orbit and the planets around the Sun. This interaction is called <span class="gl" data-d="The mutual attraction of all bodies that have mass.">universal gravitation</span> (gravitational attraction).` },
    { t: "fig", id: "newton", foto: "img/t21-spatiu.webp", alt: "The Earth and the Moon against the sky, with the forces of attraction", cap: "The Earth and the Moon attract each other with forces equal in size and opposite in direction. Sizes and distance are not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13.4, y: 26.5, t: `The body of mass ${q("m1")}`, d: "The first body. The force with which it is attracted acts on it and points towards the second body.", k: ["c1"] },
        { x: 86.3, y: 35.7, t: `The body of mass ${q("m2")}`, d: "The second body is attracted towards the first with a force of the same size.", k: ["c2"] },
        { x: 59.5, y: 81.0, t: `Distance ${q("r")}`, d: "It is measured between the centres of the bodies (for spherical bodies or bodies that are very small compared with the distance between them).", k: ["r"] },
        { x: 50.2, y: 38.4, t: `The forces ${F12} and ${F21}`, d: "They are equal in size, opposite in direction, act along the line joining the centres and act on different bodies.", k: ["f"] }
      ] },
    { t: "def", titlu: "The law of universal gravitation", h: `<p>Two point bodies attract each other with a force <b>directly proportional to the product of their masses</b> and <b>inversely proportional to the square of the distance</b> between them.</p><p>The law holds for bodies whose sizes are small compared with the distance between them, and for spherical bodies; then ${q("r")} is the distance between the centres.</p>` },
    { t: "fbox", titlu: "law of universal gravitation", f: `${q("F")} = ${q("gam")} · ${fr(`${q("m1")} · ${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, q: ["F", "gam", "m1", "m2", "r"],
      forme: { m1: `${q("m1")} = ${fr(`${q("F")} · ${q("r")}<sup>2</sup>`, `${q("gam")} · ${q("m2")}`)}`, r: `${q("r")} = ${rad(fr(`${q("gam")} · ${q("m1")} · ${q("m2")}`, q("F")))}` },
      nota: `The gravitational constant: ${q("gam")} = ${GAM}.` },
    { t: "p", h: `The constant ${q("gam")} shows that two 1&nbsp;kg bodies 1&nbsp;m apart attract each other with a force of only ${s("6.67", -11, "N")}. That is why the attraction between ordinary objects goes unnoticed. If the distance doubles, the force becomes 2<sup>2</sup> = 4 times smaller; if the distance triples, the force becomes 9 times smaller.` },
    { t: "stop", q: "The distance between two bodies has doubled. How has the attractive force between them changed?",
      opt: ["It has halved", "It is 4 times smaller", "It has not changed", "It is 4 times greater"], c: 1,
      ex: "The force is inversely proportional to the square of the distance: 2<sup>2</sup> = 4, so the force becomes 4 times smaller.",
      indiciu: "In the formula the distance is squared and in the denominator." },
    { t: "fig", id: "cavendish", foto: "img/t21-balanta.webp", alt: "A torsion balance with two small balls and two large lead balls", cap: "The torsion balance used by Cavendish. In the corner, the same balance seen from above; the turning of the rod is greatly enlarged. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 33.1, t: "The thin fibre", d: "The rod with the small balls hangs from a very thin fibre, which twists even under very small forces.", k: ["fir"] },
        { x: 32.4, y: 78.0, t: "The small balls", d: "They are fixed to the ends of a light rod.", k: ["tija"] },
        { x: 14.9, y: 58.2, t: "The large lead balls", d: "One stands in front of the rod and the other behind it. They attract the small balls in opposite directions, so the rod turns slightly and the fibre twists.", k: ["mari", "f"] },
        { x: 55.4, y: 60.2, t: "The mirror and the light ray", d: "The mirror fixed to the fibre reflects the light ray. The movement of the ray on a distant screen shows the very small angle of twist.", k: ["oglinda"] }
      ] },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Isaac Newton · Godfrey Kneller, 1689", titlu: "Isaac Newton (1642–1727) and Henry Cavendish (1731–1810)", h: "Newton stated the law of universal gravitation in 1687. The value of the constant γ was measured only in 1798, by Cavendish, with the torsion balance. Knowing γ, scientists could calculate the mass of the Earth, which is why Cavendish's experiment is also called “weighing the Earth”." },
    { t: "sim", nume: "gravitatie" },
    { t: "exemplu", enunt: "Two pupils with masses of 50&nbsp;kg and 60&nbsp;kg stand 1&nbsp;m apart. With what force do they attract each other?",
      seDa: [`${q("m1")} = 50&nbsp;kg`, `${q("m2")} = 60&nbsp;kg`, `${q("r")} = 1&nbsp;m`, `${q("gam")} = ${GAM}`], si: ["the data are in SI units"],
      pasi: [`${q("F")} = ${q("gam")} · ${fr(`${q("m1")} · ${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6.67${p10(-11)} × ${fr("50 × 60", "1<sup>2</sup>")}&nbsp;N ≈ ${s("2", -7, "N")}`],
      r: `${q("F")} ≈ ${s("2", -7, "N")}: a force more than a hundred times smaller than the weight of an ant.` },
    { t: "exemplu", enunt: "Find the mass of the Earth, given that at its surface g = 9.8&nbsp;N/kg and the Earth's radius is 6400&nbsp;km.",
      seDa: [`${q("g")} = 9.8&nbsp;N/kg`, `${q("R")} = 6400&nbsp;km`, `${q("gam")} = ${GAM}`], si: [`${q("R")} = ${s("6.4", 6, "m")}`],
      pasi: [`A body of mass ${q("m")} at the surface is attracted with the force ${q("m")}${q("g")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("R")}<sup>2</sup>`)}, so ${q("M")} = ${fr(`${q("g")}${q("R")}<sup>2</sup>`, q("gam"))}`, `${q("M")} = ${fr(`9.8 × ${pa(`6.4${p10(6)}`)}`, `6.67${p10(-11)}`)}&nbsp;kg ≈ ${s("6", 24, "kg")}`],
      r: `${q("M")} ≈ ${s("6", 24, "kg")}` },
    { t: "ext", titlu: "For the curious", h: "Tides are caused by the Moon's attraction: the ocean water on the side facing the Moon is pulled more strongly than the Earth as a whole, and the water level rises and falls twice a day. The Sun also produces tides, but about half as large." },
    { t: "fig", id: "foto-maree", foto: "img/t21-maree.webp", alt: "A harbour at high tide with boats afloat and at low tide with boats on the sand", cap: "The same harbour at high tide and at low tide: the water level changes because of the Moon's attraction. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13.4, y: 79.4, t: "High tide", d: "The water level is high and the boats float near the edge of the quay.", k: ["flux"] },
        { x: 81.8, y: 71.4, t: "Low tide", d: "The water has gone out and the boats rest on the sandy bottom. The level usually starts to rise again after about 6 hours.", k: ["reflux"] },
        { x: 94.0, y: 55.6, t: "The difference in level", d: "The seaweed on the wall shows how high the water reaches at high tide. In some places on Earth the difference is more than 10&nbsp;m.", k: ["dif"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>All bodies that have mass attract each other. The force of universal gravitation ${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)} grows with the masses of the bodies and falls with the square of the distance between them.</p><p>The forces with which two bodies attract each other are equal in size and opposite in direction. The gravitational constant is very small: ${q("gam")} = ${GAM}.</p>` },
    { t: "marimi", lista: ["F", "gam", "m1", "m2", "r"] },
    { t: "concepte", lista: ["universal gravitation", "law of universal gravitation", "gravitational constant", "torsion balance", "distance between the centres"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Between which bodies does the force of universal gravitation act?",
      opt: ["Only between planets and stars", "Between any two bodies that have mass", "Only between electrically charged bodies", "Only between the Earth and the bodies on it"], c: 1,
      ex: "Gravitation is universal: all bodies that have mass attract, from apples to galaxies." },
    { id: "q2", tip: "unic", text: "The distance between two bodies has tripled. How has the attractive force changed?",
      opt: ["It is 3 times smaller", "It is 6 times smaller", "It is 9 times smaller", "It has not changed"], c: 2,
      ex: "The force is inversely proportional to the square of the distance: 3<sup>2</sup> = 9." },
    { id: "q3", tip: "unic", text: "The mass of one of the bodies has doubled and the distance has stayed the same. How has the attractive force changed?",
      opt: ["It has doubled", "It is 4 times greater", "It has halved", "It has not changed"], c: 0,
      ex: "The force is directly proportional to the product of the masses, so it doubles." },
    { id: "q4", tip: "af", text: "The Earth attracts an apple with a greater force than the apple attracts the Earth.", c: false,
      ex: "False. The forces are equal in size. The apple falls towards the Earth, and the Earth's motion cannot be seen because its mass is enormous." },
    { id: "q5", tip: "mult", text: `Tick the correct statements about the forces ${F12} and ${F21} with which two bodies attract each other.`,
      opt: ["They are equal in size", "They point the same way", "They act along the line joining the centres of the bodies", "They act on the same body"], c: [0, 2],
      ex: "The forces are equal in size, opposite in direction, act along the line joining the centres and act on different bodies." },
    { id: "q6", tip: "comp", text: `The gravitational constant is ${q("gam")} = ___ ${p10(-11)} N·m²/kg² (write the number with two decimal places).`, num: true, c: [6.67],
      ex: `${q("gam")} = ${GAM}.` },
    { id: "q7", tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Gravitational constant ${q("gam")}`, `Force ${q("F")}`, `Mass ${q("m")}`, `Distance ${q("r")}`], dr: ["m", "N", "kg", "N·m²/kg²"], c: [3, 1, 2, 0] },
    { id: "q8", tip: "af", text: "Cavendish measured the value of the gravitational constant with a torsion balance.", c: true,
      ex: "True. The experiment took place in 1798." },
    { id: "q9", tip: "unic", text: "Why do we not notice the attraction between two pupils sitting at the same desk?",
      opt: ["Because people do not have enough mass to attract each other at all", "Because the attractive force is very small", "Because the air cancels the attraction", "Because attraction exists only in space"], c: 1,
      ex: "The attraction exists, but for masses of tens of kilograms it is of the order of 10<sup>−7</sup>&nbsp;N, much smaller than the friction force with the floor." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Two iron balls, each of mass 10&nbsp;kg, are 0.5&nbsp;m apart. Find the attractive force between them.",
      cer: [{ l: q("F"), u: U(-8, "N"), v: 2.668 }],
      indiciu: "Apply the law of universal gravitation; the distance is squared.",
      rez: { seDa: [`${q("m1")} = ${q("m2")} = 10&nbsp;kg`, `${q("r")} = 0.5&nbsp;m`, `${q("gam")} = ${GAM}`], si: ["the data are in SI units"],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6.67${p10(-11)} × ${fr("10 × 10", "0.5<sup>2</sup>")}&nbsp;N ≈ ${s("2.67", -8, "N")}`], r: `${q("F")} ≈ ${s("2.67", -8, "N")}` } },
    { id: "p2", nivel: 1, text: "Two ships, each of mass 10 000&nbsp;t, are 100&nbsp;m apart. With what force do they attract each other?",
      cer: [{ l: q("F"), u: "N", v: 0.667 }],
      indiciu: "Convert tonnes to kilograms: 1&nbsp;t = 1000&nbsp;kg.",
      rez: { seDa: [`${q("m1")} = ${q("m2")} = 10 000&nbsp;t`, `${q("r")} = 100&nbsp;m`, `${q("gam")} = ${GAM}`], si: [`${q("m1")} = ${q("m2")} = ${s("1", 7, "kg")}`],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6.67${p10(-11)} × ${fr(`10<sup>7</sup> × 10<sup>7</sup>`, "100<sup>2</sup>")}&nbsp;N = 0.667&nbsp;N`], r: `${q("F")} ≈ 0.67&nbsp;N` } },
    { id: "p3", nivel: 2, text: `Find the force with which the Earth attracts the Moon. The mass of the Earth is ${s("6", 24, "kg")}, the mass of the Moon is ${s("7.35", 22, "kg")}, and the distance between their centres is ${s("3.84", 8, "m")}.`,
      cer: [{ l: q("F"), u: U(20, "N"), v: 1.995 }],
      indiciu: "Work out the product of the masses and the square of the distance separately.",
      rez: { seDa: [`${q("M")} = ${s("6", 24, "kg")}`, `${q("m")} = ${s("7.35", 22, "kg")}`, `${q("r")} = ${s("3.84", 8, "m")}`], si: ["the data are in SI units"],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6.67${p10(-11)} × ${fr(`6${p10(24)} × 7.35${p10(22)}`, pa(`3.84${p10(8)}`))}&nbsp;N ≈ ${s("2", 20, "N")}`], r: `${q("F")} ≈ ${s("2", 20, "N")}` } },
    { id: "p4", nivel: 2, text: `Two bodies with masses of 120&nbsp;kg and 50&nbsp;kg attract each other with a force of ${s("1", -7, "N")}. How far apart are they?`,
      cer: [{ l: q("r"), u: "m", v: 2 }],
      indiciu: "Express r from the law of universal gravitation and take the square root.",
      rez: { seDa: [`${q("m1")} = 120&nbsp;kg`, `${q("m2")} = 50&nbsp;kg`, `${q("F")} = ${s("1", -7, "N")}`], si: ["the data are in SI units"],
        pasi: [`${q("r")} = ${rad(fr(`${q("gam")}${q("m1")}${q("m2")}`, q("F")))}`, `${q("r")} = ${rad(fr(`6.67${p10(-11)} × 120 × 50`, `10<sup>−7</sup>`))}&nbsp;m = ${rad("4.0")}&nbsp;m = 2&nbsp;m`], r: `${q("r")} ≈ 2&nbsp;m` } },
    { id: "p5", nivel: 2, text: "The mass of one body has doubled and the distance between the bodies has halved. How many times greater is the attractive force?",
      cer: [{ l: `${q("F")}′ : ${q("F")}`, u: "times", v: 8 }],
      indiciu: "Doubling the mass doubles the force; halving the distance makes the force 2<sup>2</sup> times greater.",
      rez: { seDa: [`${q("m1")}′ = 2${q("m1")}`, `${q("r")}′ = ${fr(q("r"), "2")}`], si: ["no conversions are needed"],
        pasi: [`${q("F")}′ = ${q("gam")}${fr(`2${q("m1")}${q("m2")}`, `(${q("r")}/2)<sup>2</sup>`)} = 8 · ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)} = 8${q("F")}`], r: "the force becomes 8 times greater" } },
    { id: "p6", nivel: 3, text: `The mass of the Moon is 81 times smaller than the mass of the Earth, and the distance between their centres is ${s("3.84", 8, "m")}. At what point on the Earth–Moon line is a body attracted equally strongly by both? Find its distance to the centre of the Earth and to the centre of the Moon.`,
      cer: [{ l: `to the Earth`, u: U(8, "m"), v: 3.456 }, { l: `to the Moon`, u: U(7, "m"), v: 3.84 }],
      indiciu: "Set the forces equal: M/x² = m/(d − x)². Take the square root of both sides.",
      rez: { seDa: [`${q("M")} = 81${q("m")}`, `d = ${s("3.84", 8, "m")}`], si: ["the data are in SI units"],
        pasi: [`${q("gam")}${fr(`${q("M")}m<sub>c</sub>`, "x<sup>2</sup>")} = ${q("gam")}${fr(`${q("m")}m<sub>c</sub>`, "(d − x)<sup>2</sup>")} &nbsp;⇒&nbsp; ${fr("x", "d − x")} = ${rad(fr(q("M"), q("m")))} = 9`, `x = 9(d − x), so x = ${fr("9d", "10")} = 0.9 × 3.84${p10(8)}&nbsp;m = ${s("3.456", 8, "m")}`, `d − x = 0.1 × 3.84${p10(8)}&nbsp;m = ${s("3.84", 7, "m")}`], r: `${s("3.46", 8, "m")} from the Earth; ${s("3.84", 7, "m")} from the Moon` } }
  ]
};

/* ===================== 2.2 ===================== */
const PLT = [["Mercury", "0.39", "0.24", "terrestrial"], ["Venus", "0.72", "0.62", "terrestrial"], ["Earth", "1", "1", "terrestrial"], ["Mars", "1.52", "1.88", "terrestrial"], ["Jupiter", "5.2", "11.86", "giant"], ["Saturn", "9.5", "29.5", "giant"], ["Uranus", "19.2", "84", "giant"], ["Neptune", "30", "165", "giant"]];
T["2-2"] = {
  intro: "The Earth is one of the eight planets that go round the Sun. You will find out what bodies make up the Solar System, how the planets are grouped and what force keeps them in orbit.",
  invata: [
    { t: "p", h: `<span class="gl" data-d="The Sun and all the celestial bodies that move around it.">The Solar System</span> is made up of the Sun, eight large planets with their moons, several dwarf planets, a large number of asteroids, comets, meteoroids, cosmic dust and gas. In order of distance from the Sun, the planets are: <b>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune</b>.` },
    { t: "fig", id: "sistemSolar", foto: "img/t22-sistem.webp", alt: "The Sun and the eight planets on their orbits", cap: "The Sun and the planets in order of distance from the Sun. Distances and sizes are not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 4.5, y: 39.7, t: "The Sun", d: "The central and largest body of the system: its mass is about 333 000 times the mass of the Earth and its diameter 109 times larger.", k: ["soare"] },
        { x: 29.8, y: 74.1, t: "The terrestrial planets", d: "Mercury, Venus, Earth and Mars: fairly small planets with a solid surface.", k: ["tel"] },
        { x: 47.6, y: 71.4, t: "The asteroid belt", d: "Most asteroids move between the orbits of Mars and Jupiter.", k: ["ast"] },
        { x: 75.1, y: 74.1, t: "The giant planets", d: "Jupiter, Saturn, Uranus and Neptune: very large planets made mainly of gases, with many moons and with rings.", k: ["gig"] }
      ] },
    { t: "p", h: "All the planets move round the Sun in <b>the same direction</b>, on almost circular orbits lying almost in the same plane. What keeps them in orbit? The gravitational attraction of the Sun: without it, each planet would fly off into space in a straight line." },
    { t: "def", titlu: "The astronomical unit", h: `<p>Distances in the Solar System are conveniently expressed in <b>astronomical units</b>. One astronomical unit equals the mean distance from the Earth to the Sun:</p><p>1&nbsp;AU = 150 000 000&nbsp;km = ${s("1.5", 11, "m")}.</p>` },
    { t: "p", h: `<div style="overflow-x:auto"><table class="tab mt"><thead><tr><th>Planet</th><th>Mean distance from the Sun, AU</th><th>Orbital period, Earth years</th><th>Group</th></tr></thead><tbody>${PLT.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>` },
    { t: "def", titlu: "Groups of planets", h: "<p><b>The terrestrial planets</b> (the Earth group): Mercury, Venus, Earth, Mars. They are small, have a solid surface and few moons.</p><p><b>The giant planets</b>: Jupiter, Saturn, Uranus, Neptune. They are very large, made mostly of gases, and have many moons and rings. Jupiter is the largest planet, and Saturn's rings can be seen even with a small telescope.</p>" },
    { t: "sim", nume: "sistemSolar" },
    { t: "stop", q: "Which planet makes a complete turn round the Sun in the shortest time?",
      opt: ["Earth", "Mercury", "Jupiter", "Neptune"], c: 1,
      ex: "Mercury is the planet closest to the Sun and has the shortest orbit: a year on Mercury lasts only 0.24 Earth years (about 88 days).",
      indiciu: "The closer a planet is to the Sun, the shorter its year." },
    { t: "p", h: "The Sun is a star: a huge sphere of hot gas with a surface temperature of about 6000&nbsp;°C. <b>Sunspots</b> appear on its surface, about 2000&nbsp;°C cooler. The number of spots rises and falls periodically, on average once every 11 years: this is the <b>solar cycle</b>. The Sun's activity directly affects life on the Earth." },
    { t: "fig", id: "foto-pete", foto: "img/t22-pete.webp", alt: "The disc of the Sun with two groups of dark spots", cap: "Sunspots seen through a telescope with a special filter. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 33.1, t: "A group of spots", d: "Spots usually appear in groups. Their number rises and falls periodically, on average once every 11 years.", k: ["grup"] },
        { x: 49.1, y: 74.1, t: "A sunspot", d: "It looks dark because it is about 2000&nbsp;°C cooler than the surface around it. The centre is the coolest and the edge is lighter.", k: ["pata"] },
        { x: 64.0, y: 58.2, t: "The Earth to the same scale", d: "The blue dot shows how small the Earth is compared with the Sun. A large spot can be several times wider than our planet. <b>Warning:</b> never look at the Sun directly or through an instrument without a special filter!", k: ["pam"] }
      ] },
    { t: "def", titlu: "Asteroids, comets and meteorites", h: "<p><b>Asteroids</b> are small rocky bodies with no atmosphere and no regular shape. The largest, Ceres, has a diameter of about 1000&nbsp;km.</p><p><b>Comets</b> are bodies of ice and dust that move on very elongated orbits. As they approach the Sun they heat up and form a head and a tail pointing <b>away from the Sun</b>.</p><p><b>Meteorites</b> are fragments of celestial bodies that reach the Earth's surface. Very large ones form craters: the Arizona crater (USA) has a diameter of 1200&nbsp;m.</p>" },
    { t: "fig", id: "foto-asteroid", foto: "img/t22-asteroid.webp", alt: "A grey asteroid covered with craters against a black sky", cap: "An asteroid: a small rocky body with no regular shape. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 43.7, t: "The irregular shape", d: "The asteroid has a small mass, so its own gravitational attraction is too weak to make it a sphere, as in the case of planets.", k: ["fo"] },
        { x: 42.3, y: 39.7, t: "The craters", d: "They are marks of collisions with other bodies. With no atmosphere, wind or rain, they last for millions of years.", k: ["cr"] },
        { x: 86.3, y: 71.4, t: "Other asteroids", d: "The distances between asteroids are very large, so spacecraft pass through the asteroid belt without hitting them.", k: ["alti"] },
        { x: 14.9, y: 29.1, t: "Sunlight", d: "Asteroids do not give out light: we see them only because they reflect sunlight.", k: ["lum"] }
      ] },
    { t: "fig", id: "foto-cometa", foto: "img/t22-cometa.webp", alt: "A bright comet with two tails above hills, after sunset", cap: "A comet after sunset. Its tails point away from the Sun. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 26.8, y: 59.5, t: "The head of the comet", d: "Inside it there is a nucleus of ice and dust. Heated by the Sun, it surrounds itself with a cloud of gas and dust.", k: ["cap"] },
        { x: 38.7, y: 33.1, t: "The gas tail", d: "It is straight, bluish and points exactly away from the Sun.", k: ["gaz"] },
        { x: 56.5, y: 43.7, t: "The dust tail", d: "It is wider and slightly curved, because the grains of dust gradually fall behind the comet.", k: ["praf"] },
        { x: 29.8, y: 80.7, t: "The direction of the Sun", d: "The Sun has set, but the glow on the horizon shows where it is. Compare it with the direction of the tails.", k: ["soare"] }
      ] },
    { t: "fig", id: "foto-crater", foto: "img/t22-crater.webp", alt: "A large crater in the desert, seen from the air", cap: "The Arizona crater (USA), formed by the fall of a meteorite. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 43.7, t: "The diameter", d: "About 1200&nbsp;m: a pedestrian would cross it along the bottom in about a quarter of an hour.", k: ["d"] },
        { x: 75.1, y: 22.5, t: "The raised rim", d: "The rocks thrown out by the explosion piled up around the hole and formed a rim higher than the plain.", k: ["mar"] },
        { x: 40.6, y: 10.6, t: "The buildings", d: "A visitor centre. Compare it with the crater to imagine how large the crater is.", k: ["cl"] },
        { x: 50.0, y: 62.2, t: "The crater floor", d: "It lies about 170&nbsp;m below the rim. The crater was formed about 50 000 years ago.", k: ["fund"] }
      ] },
    { t: "exemplu", enunt: "How long does light take to travel from the Sun to the Earth? The speed of light is c = 300 000&nbsp;km/s.",
      seDa: [`${q("r")} = 1&nbsp;AU = 150 000 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: [`${q("r")} = ${s("1.5", 11, "m")}`, `${q("c")} = ${s("3", 8, "m/s")}`],
      pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`1.5${p10(11)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = 500&nbsp;s`], r: `${q("t")} = 500&nbsp;s ≈ 8.3&nbsp;min` },
    { t: "exemplu", enunt: `Find the force with which the Sun attracts the Earth. The mass of the Sun is ${s("2", 30, "kg")}, the mass of the Earth is ${s("6", 24, "kg")}.`,
      seDa: [`${q("M")} = ${s("2", 30, "kg")}`, `${q("m")} = ${s("6", 24, "kg")}`, `${q("r")} = 1&nbsp;AU`], si: [`${q("r")} = ${s("1.5", 11, "m")}`],
      pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`2${p10(30)} × 6${p10(24)}`, pa(`1.5${p10(11)}`))}&nbsp;N ≈ ${s("3.6", 22, "N")}`], r: `${q("F")} ≈ ${s("3.6", 22, "N")}` },
    { t: "ext", titlu: "For the curious", h: "Until 2006 Pluto was considered the ninth planet. However, astronomers discovered many similar bodies at the edge of the Solar System, and Pluto was moved into the category of dwarf planets, together with Ceres." },
    { t: "ret", titlu: "Remember", h: "<p>The Solar System is made up of the Sun, eight planets with their moons, dwarf planets, asteroids, comets and meteorites. The planets are divided into terrestrial planets (Mercury, Venus, Earth, Mars) and giant planets (Jupiter, Saturn, Uranus, Neptune).</p><p>The gravitational attraction of the Sun keeps the planets in orbit. Distances are measured in astronomical units: 1&nbsp;AU = 150 000 000&nbsp;km.</p>" },
    { t: "marimi", lista: ["F", "M", "r", "c"] },
    { t: "concepte", lista: ["the Solar System", "astronomical unit", "terrestrial planets", "giant planets", "asteroids", "comets", "meteorites", "solar cycle"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How many large planets does the Solar System have?", opt: ["7", "8", "9", "10"], c: 1, ex: "Eight: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune." },
    { id: "q2", tip: "unic", text: "Which planet is closest to the Sun?", opt: ["Venus", "Earth", "Mercury", "Mars"], c: 2, ex: "Mercury, about 0.39&nbsp;AU from the Sun." },
    { id: "q3", tip: "mult", text: "Tick the giant planets.", opt: ["Jupiter", "Mars", "Saturn", "Venus", "Neptune"], c: [0, 2, 4],
      ex: "The giant planets are Jupiter, Saturn, Uranus and Neptune. Mars and Venus are terrestrial planets." },
    { id: "q4", tip: "af", text: "All the planets move round the Sun in the same direction.", c: true, ex: "True: seen from above the Earth's North Pole, they move anticlockwise." },
    { id: "q5", tip: "comp", text: "1&nbsp;AU = ___ million kilometres", num: true, c: [150], ex: "1&nbsp;AU = 150 000 000&nbsp;km = 150 million kilometres." },
    { id: "q6", tip: "unic", text: "Where do most asteroids move?",
      opt: ["Between the Sun and Mercury", "Between the orbits of Mars and Jupiter", "Between the Earth and the Moon", "Beyond Neptune"], c: 1, ex: "Most asteroids form the belt between the orbits of Mars and Jupiter." },
    { id: "q7", tip: "af", text: "A comet's tail points towards the Sun.", c: false, ex: "False. The tail points away from the Sun, that is, to the side opposite it." },
    { id: "q8", tip: "unic", text: "What force keeps the planets in their orbits?",
      opt: ["The friction force", "The gravitational attraction of the Sun", "The elastic force", "The Earth's magnetic force"], c: 1, ex: "The Sun attracts the planets; without this force they would move in a straight line and leave the Solar System." },
    { id: "q9", tip: "pot", text: "Match each planet with its feature.",
      st: ["Jupiter", "Mercury", "Saturn", "Venus"], dr: ["closest to the Sun", "the largest planet", "closest to the Earth", "rings visible with a small telescope"], c: [1, 0, 3, 2] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Jupiter is 5.2&nbsp;AU from the Sun. Express this distance in kilometres.",
      cer: [{ l: q("r"), u: U(8, "km"), v: 7.8 }],
      indiciu: "1&nbsp;AU = 150 000 000&nbsp;km.",
      rez: { seDa: [`${q("r")} = 5.2&nbsp;AU`], si: [`1&nbsp;AU = ${s("1.5", 8, "km")}`], pasi: [`${q("r")} = 5.2 × 1.5${p10(8)}&nbsp;km = ${s("7.8", 8, "km")}`], r: `${q("r")} = ${s("7.8", 8, "km")} (780 million kilometres)` } },
    { id: "p2", nivel: 1, text: "The speed of light is 300 000&nbsp;km/s. In how many seconds does light travel from the Sun to the Earth?",
      cer: [{ l: q("t"), u: "s", v: 500 }],
      indiciu: "The Sun–Earth distance is 1&nbsp;AU = 150 000 000&nbsp;km.",
      rez: { seDa: [`${q("r")} = 150 000 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["kilometres can be used: the units cancel"], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("150 000 000&nbsp;km", "300 000&nbsp;km/s")} = 500&nbsp;s`], r: `${q("t")} = 500&nbsp;s` } },
    { id: "p3", nivel: 2, text: "Neptune is 30&nbsp;AU from the Sun. Express the distance in metres and find how long sunlight takes to reach Neptune.",
      cer: [{ l: q("r"), u: U(12, "m"), v: 4.5 }, { l: q("t"), u: "s", v: 15000 }],
      indiciu: `1&nbsp;AU = ${s("1.5", 11, "m")}; ${q("c")} = ${s("3", 8, "m/s")}.`,
      rez: { seDa: [`${q("r")} = 30&nbsp;AU`, `${q("c")} = ${s("3", 8, "m/s")}`], si: [`${q("r")} = 30 × 1.5${p10(11)}&nbsp;m = ${s("4.5", 12, "m")}`], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`4.5${p10(12)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = 15 000&nbsp;s`], r: `${q("r")} = ${s("4.5", 12, "m")}; ${q("t")} = 15 000&nbsp;s ≈ 4.2&nbsp;h` } },
    { id: "p4", nivel: 2, text: `Find the force with which the Sun attracts the planet Mars. The mass of the Sun is ${s("2", 30, "kg")}, the mass of Mars is ${s("6.4", 23, "kg")}, and the mean distance between them is 1.52&nbsp;AU.`,
      cer: [{ l: q("F"), u: U(21, "N"), v: 1.642 }],
      indiciu: `Convert the distance to metres: 1.52 × 1.5${p10(11)}&nbsp;m.`,
      rez: { seDa: [`${q("M")} = ${s("2", 30, "kg")}`, `${q("m")} = ${s("6.4", 23, "kg")}`, `${q("r")} = 1.52&nbsp;AU`], si: [`${q("r")} = ${s("2.28", 11, "m")}`],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`2${p10(30)} × 6.4${p10(23)}`, pa(`2.28${p10(11)}`))}&nbsp;N ≈ ${s("1.64", 21, "N")}`], r: `${q("F")} ≈ ${s("1.64", 21, "N")}` } },
    { id: "p5", nivel: 2, text: `The mass of the Earth is ${s("6", 24, "kg")}, and the mass of Mars is ${s("6.4", 23, "kg")}. Mars is 1.52 times farther from the Sun than the Earth. How many times greater is the force with which the Sun attracts the Earth than the force with which it attracts Mars?`,
      cer: [{ l: "ratio of the forces", u: "times", v: 21.66 }],
      indiciu: "Write the ratio of the two forces: the mass of the Sun and γ cancel.",
      rez: { seDa: [`${q("m")}<sub>P</sub> = ${s("6", 24, "kg")}`, `${q("m")}<sub>M</sub> = ${s("6.4", 23, "kg")}`, `${q("r")}<sub>M</sub> = 1.52 ${q("r")}<sub>P</sub>`], si: ["no conversions are needed"],
        pasi: [`${fr(`${q("F")}<sub>P</sub>`, `${q("F")}<sub>M</sub>`)} = ${fr(`${q("m")}<sub>P</sub>`, `${q("m")}<sub>M</sub>`)} · ${fr(`${q("r")}<sub>M</sub><sup>2</sup>`, `${q("r")}<sub>P</sub><sup>2</sup>`)}`, `${fr(`${q("F")}<sub>P</sub>`, `${q("F")}<sub>M</sub>`)} = ${fr(`6${p10(24)}`, `6.4${p10(23)}`)} × 1.52<sup>2</sup> ≈ 9.375 × 2.31 ≈ 21.7`], r: "the force is about 21.7 times greater" } },
    { id: "p6", nivel: 3, text: "The Earth goes round its orbit (a circle of radius 1&nbsp;AU) in 365 days. Find the Earth's orbital speed in kilometres per second.",
      cer: [{ l: q("v"), u: "km/s", v: 29.89 }],
      indiciu: "The circumference is 2πr. Convert the days to seconds.",
      rez: { seDa: [`${q("r")} = 1&nbsp;AU`, `${q("t")} = 365&nbsp;days`], si: [`${q("r")} = ${s("1.5", 8, "km")}`, `${q("t")} = 365 × 24 × 3600&nbsp;s = 31 536 000&nbsp;s`],
        pasi: [`Length of the orbit: 2π${q("r")} = 2 × 3.14 × 1.5${p10(8)}&nbsp;km ≈ ${s("9.42", 8, "km")}`, `${q("v")} = ${fr(`2π${q("r")}`, q("t"))} = ${fr(`9.42${p10(8)}&nbsp;km`, "31 536 000&nbsp;s")} ≈ 29.9&nbsp;km/s`], r: `${q("v")} ≈ 30&nbsp;km/s` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "The Earth attracts the apple without touching it. How is this action passed on? You will find out what a gravitational field is, how it is described by its intensity and why it weakens as we move away from the planet.",
  invata: [
    { t: "p", h: `All bodies in the Universe attract each other, even though they do not touch. The interaction takes place through a special form of matter that every body with mass creates around itself. It is called the <span class="gl" data-d="The form of existence of matter around bodies, through which gravitational attraction takes place.">gravitational field</span>.` },
    { t: "fig", id: "foto-satelit", foto: "img/t23-satelit.webp", alt: "An artificial satellite above the Earth", cap: "The gravitational field of the Earth acts in space too, on a satellite. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 33.1, t: "The satellite", d: "It does not touch the Earth and is not tied to it, but the gravitational field acts on it even in a vacuum.", k: ["sat"] },
        { x: 58.0, y: 45.0, t: "The attractive force F", d: "It points towards the centre of the Earth. Without it, the satellite would move away in a straight line.", k: ["f"] },
        { x: 96.0, y: 22.5, t: "Motion in orbit", d: "The satellite moves very fast. The attraction keeps bending its path, so it goes round the Earth and does not fall.", k: ["orb"] }
      ] },
    { t: "def", titlu: "The gravitational field", h: "<p>The <b>gravitational field</b> is the form of existence of matter around all bodies, through which gravitational attraction takes place.</p><p>The gravitational field is <b>all-penetrating</b>: it passes through any substance and cannot be screened.</p>" },
    { t: "def", titlu: "Intensity of the gravitational field", h: `<p>The <b>intensity of the gravitational field</b> ${q("Gam")} is the vector physical quantity numerically equal to the force with which the field acts on a test body of mass 1&nbsp;kg placed at the given point.</p><p>The vector ${q("Gam")} has the direction of the attractive force: towards the body that creates the field. SI unit: [${q("Gam")}] = N/kg.</p>` },
    { t: "fbox", titlu: "of the intensity of the gravitational field (definition)", f: `${q("Gam")} = ${fr(q("F"), q("m"))}`, q: ["Gam", "F", "m"],
      forme: { F: `${q("F")} = ${q("m")} · ${q("Gam")}`, m: `${q("m")} = ${fr(q("F"), q("Gam"))}` } },
    { t: "p", h: `A test body of mass ${q("m")}, at a distance ${q("r")} from the centre of a planet of mass ${q("M")}, is attracted with a force ${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)}. Dividing the force by the mass of the test body, we obtain the intensity of the field created by the planet:` },
    { t: "fbox", titlu: "of the intensity of a planet's gravitational field", f: `${q("Gam")} = ${q("gam")} · ${fr(q("M"), `${q("r")}<sup>2</sup>`)}`, q: ["Gam", "gam", "M", "r"],
      forme: { M: `${q("M")} = ${fr(`${q("Gam")} · ${q("r")}<sup>2</sup>`, q("gam"))}`, r: `${q("r")} = ${rad(fr(`${q("gam")} · ${q("M")}`, q("Gam")))}` },
      nota: "The intensity does not depend on the mass of the test body: it depends only on the mass of the planet and the distance to its centre." },
    { t: "fig", id: "campGrav", foto: "img/t21-spatiu.webp", alt: "The Earth, the lines of its gravitational field and a satellite", cap: "The gravitational field of the Earth and a satellite at height h. Sizes are not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 11.2, y: 17.2, t: "Field lines", d: "The field is shown by lines pointing radially, towards the centre of the planet. They are closer together near the planet, where the field is stronger.", k: ["linii"] },
        { x: 38.7, y: 39.7, t: "The planet", d: `It creates the gravitational field. The intensity of the field depends on its mass ${q("M")}.`, k: ["pl"] },
        { x: 19.0, y: 66.8, t: `Radius ${q("R")}`, d: "The radius of the planet. For the Earth R ≈ 6400&nbsp;km.", k: ["R"] },
        { x: 51.3, y: 85.3, t: `Height ${q("h")}`, d: "The distance from the surface to the body. The distance to the centre is r = R + h.", k: ["h"] },
        { x: 75.1, y: 39.7, t: `Test body ${q("m")}`, d: "The field acts on it with the force F = m · Γ, directed towards the centre of the planet.", k: ["corp", "vec"] }
      ] },
    { t: "p", h: `At the Earth's surface (${q("r")} = ${q("R")}) the intensity of the gravitational field is written as ${q("g")}: ${q("g")} = ${q("gam")}${fr(q("M"), `${q("R")}<sup>2</sup>`)} ≈ 9.8&nbsp;N/kg. The force of gravity, studied in grade 7, is the force with which the Earth attracts the body: ${q("F")} = ${q("m")}${q("g")}.` },
    { t: "fbox", titlu: "of the field intensity at height h", f: `${q("Gam")} = ${q("gam")} · ${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}`, q: ["Gam", "gam", "M", "R", "h"],
      nota: "As the height increases, the intensity of the gravitational field decreases." },
    { t: "stop", q: "At what height above the Earth is the intensity of the gravitational field 4 times smaller than at the surface?",
      opt: ["h = R/2", "h = R", "h = 2R", "h = 4R"], c: 1,
      ex: "Γ becomes 4 times smaller when the distance to the centre doubles: r = 2R, so h = r − R = R ≈ 6400&nbsp;km.",
      indiciu: "The intensity decreases with the square of the distance to the centre, not to the surface." },
    { t: "p", h: "On other celestial bodies the field intensity at the surface is different: <b>the Moon</b> ≈ 1.6&nbsp;N/kg, <b>Mars</b> ≈ 3.7&nbsp;N/kg, <b>Jupiter</b> ≈ 24.8&nbsp;N/kg. A planet with a larger mass does not necessarily have a stronger field: its radius matters too." },
    { t: "fig", id: "foto-astronaut", foto: "img/t23-astronaut.webp", alt: "An astronaut in a white spacesuit during a jump on the Moon", cap: "An astronaut jumps on the Moon, where the gravitational field is weaker than on the Earth. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 45.4, y: 52.9, t: "The weight G", d: "On the Moon Γ ≈ 1.6&nbsp;N/kg, compared with 9.8&nbsp;N/kg on the Earth. The weight of the astronaut is about 6 times smaller here.", k: ["g"] },
        { x: 71.4, y: 66.1, t: "The jump", d: "With the same effort, the astronaut rises higher and comes down more slowly than on the Earth.", k: ["salt"] },
        { x: 65.5, y: 13.2, t: "The mass of the astronaut", d: "It is the same on the Earth and on the Moon. Only the force with which the celestial body attracts the astronaut changes.", k: ["om"] },
        { x: 32.7, y: 22.5, t: "The Earth", d: "It attracts the astronaut too, but from about 384 000&nbsp;km away. Here its field is hundreds of times weaker than that of the Moon.", k: ["pam"] }
      ] },
    { t: "sim", nume: "campGrav" },
    { t: "exemplu", enunt: "Find the intensity of the Earth's gravitational field at a height of 1600&nbsp;km. (M = 6·10<sup>24</sup>&nbsp;kg, R = 6400&nbsp;km)",
      seDa: [`${q("h")} = 1600&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`, `${q("gam")} = ${GAM}`], si: [`${q("r")} = ${q("R")} + ${q("h")} = 8000&nbsp;km = ${s("8", 6, "m")}`],
      pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`8${p10(6)}`))}&nbsp;N/kg ≈ 6.25&nbsp;N/kg`], r: `${q("Gam")} ≈ 6.25&nbsp;N/kg` },
    { t: "def", titlu: "Inertial mass and gravitational mass", h: "<p>The mass of a body can be defined in two ways: as a measure of inertia (<b>inertial mass</b>) and by the force with which the body is attracted by other bodies (<b>gravitational mass</b>). Experiments show that the two are equal.</p><p><b>Mass</b> is the scalar physical quantity that describes the inertial and gravitational properties of bodies.</p>" },
    { t: "fig", id: "foto-ciocan", foto: "img/t23-ciocan.webp", alt: "A hammer and a feather falling side by side above the lunar ground", cap: "On the Moon, a hammer and a feather fall equally fast. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.9, y: 39.7, t: "The hammer", d: "It has a large mass: the Moon attracts it with a larger force, but its inertia is larger too.", k: ["c"] },
        { x: 66.2, y: 39.7, t: "The feather", d: "It is attracted with a much smaller force, but its inertia is smaller in the same proportion. That is why it falls just like the hammer.", k: ["p"] },
        { x: 81.1, y: 66.1, t: "No air", d: "The Moon has no atmosphere to slow the feather down. In 1971 the astronaut David Scott did this experiment on the Moon: the hammer and the feather touched the ground at the same moment.", k: ["umbra"] }
      ] },
    { t: "p", h: `In this topic's laboratory work you find ${q("g")} with a <b>simple pendulum</b>: a small ball hanging on a thread. Its period of oscillation is ${q("T")} = 2π${rad(fr(q("l"), q("g")))}, so ${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)}. You measure the length of the thread and the time of 10 complete oscillations.` },
    { t: "ext", titlu: "For the curious", h: "The intensity of the gravitational field is not the same everywhere on the Earth's surface: at the poles it is about 9.83&nbsp;N/kg and at the equator 9.78&nbsp;N/kg, because the Earth is slightly flattened at the poles and rotates. Under mountains and deposits of dense ores it is slightly greater, which helps geologists look for deposits." },
    { t: "fig", id: "foto-geolog", foto: "img/t23-geolog.webp", alt: "A geologist in an orange vest next to a gravimeter on a tripod", cap: "A geologist measures the intensity of the gravitational field with a gravimeter. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 67.0, y: 46.3, t: "The gravimeter", d: "A very sensitive instrument that measures small changes in the intensity of the gravitational field from place to place.", k: ["grav"] },
        { x: 41.7, y: 92.6, t: "The dense deposit", d: "An ore deposit is denser than the rocks around it, so the field above it is slightly stronger.", k: ["zac"] },
        { x: 75.1, y: 68.8, t: "The intensity Γ", d: "The differences are very small, usually less than one ten-thousandth of Γ, so we do not feel them.", k: ["gam"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>Every body that has mass creates a gravitational field around itself. The field intensity ${q("Gam")} = ${fr(q("F"), q("m"))} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} is measured in N/kg and decreases with the square of the distance to the centre of the body.</p><p>At the Earth's surface ${q("g")} ≈ 9.8&nbsp;N/kg; at height ${q("h")}: ${q("Gam")} = ${q("gam")}${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}.</p>` },
    { t: "marimi", lista: ["Gam", "g", "F", "m", "M", "r", "R", "h"] },
    { t: "concepte", lista: ["gravitational field", "intensity of the gravitational field", "field lines", "all-penetrating", "inertial mass", "gravitational mass", "simple pendulum"] }
  ],
  lab: { nume: "labg", titlu: "Determining the intensity of the gravitational field with a simple pendulum",
    scop: "Determining the intensity of the gravitational field g at the Earth's surface by measuring the period of oscillation of a simple pendulum with different thread lengths." },
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the intensity of the gravitational field show?",
      opt: ["The mass of the planet", "The force with which the field acts on a body of mass 1&nbsp;kg", "The speed at which the body falls", "The distance to the centre of the planet"], c: 1,
      ex: "Γ = F/m: the force for each kilogram of mass of the test body." },
    { id: "q2", tip: "unic", text: "In what units is the intensity of the gravitational field measured?", opt: ["N", "kg/N", "N/kg", "N·m²/kg²"], c: 2, ex: "[Γ] = N/kg." },
    { id: "q3", tip: "unic", text: "A body is raised from the Earth's surface to a height h = R. How does the intensity of the gravitational field change?",
      opt: ["It becomes 2 times smaller", "It becomes 4 times smaller", "It does not change", "It becomes 2 times greater"], c: 1, ex: "The distance to the centre grows from R to 2R, so Γ becomes 2<sup>2</sup> = 4 times smaller." },
    { id: "q4", tip: "af", text: "The gravitational field passes through any substance.", c: true, ex: "True: the gravitational field is all-penetrating." },
    { id: "q5", tip: "af", text: "The intensity of the Earth's gravitational field depends on the mass of the test body.", c: false,
      ex: "False. Γ = γM/r² depends only on the mass of the Earth and the distance to its centre. A heavier body is attracted with a greater force, but the ratio F/m stays the same." },
    { id: "q6", tip: "mult", text: "What does the intensity of the gravitational field created by a planet depend on?",
      opt: ["On the mass of the planet", "On the distance to the centre of the planet", "On the mass of the test body", "On the colour of the test body"], c: [0, 1], ex: "Γ = γM/r²: it depends on the mass of the planet M and the distance r." },
    { id: "q7", tip: "comp", text: "At the Earth's surface the intensity of the gravitational field is g ≈ ___ N/kg.", num: true, c: [9.8], ex: "g ≈ 9.8&nbsp;N/kg." },
    { id: "q8", tip: "unic", text: "How are the field lines of a planet's gravitational field directed?",
      opt: ["Outwards from the centre of the planet", "Towards the centre of the planet", "In circles around the planet", "Parallel to the surface"], c: 1, ex: "The field pulls bodies towards the planet, so the lines point radially, towards the centre." },
    { id: "q9", tip: "pot", text: "Match each celestial body with the intensity of the gravitational field at its surface.",
      st: ["Earth", "The Moon", "Mars", "Jupiter"], dr: ["≈ 1.6&nbsp;N/kg", "≈ 24.8&nbsp;N/kg", "≈ 9.8&nbsp;N/kg", "≈ 3.7&nbsp;N/kg"], c: [2, 0, 3, 1] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The gravitational field acts on a body of mass 5&nbsp;kg with a force of 49&nbsp;N. Find the field intensity at this place.",
      cer: [{ l: q("Gam"), u: "N/kg", v: 9.8 }], indiciu: "Γ = F/m.",
      rez: { seDa: [`${q("m")} = 5&nbsp;kg`, `${q("F")} = 49&nbsp;N`], si: ["the data are in SI units"], pasi: [`${q("Gam")} = ${fr(q("F"), q("m"))} = ${fr("49&nbsp;N", "5&nbsp;kg")} = 9.8&nbsp;N/kg`], r: `${q("Gam")} = 9.8&nbsp;N/kg` } },
    { id: "p2", nivel: 1, text: "An astronaut of mass 80&nbsp;kg (together with the suit) lands on the Moon, where Γ = 1.6&nbsp;N/kg. With what force does the Moon attract them? And the Earth, at its surface (g = 9.8&nbsp;N/kg)?",
      cer: [{ l: `${q("F")}<sub>L</sub>`, u: "N", v: 128 }, { l: `${q("F")}<sub>P</sub>`, u: "N", v: 784 }], indiciu: "F = m · Γ.",
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("Gam")}<sub>L</sub> = 1.6&nbsp;N/kg`, `${q("g")} = 9.8&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("F")}<sub>L</sub> = ${q("m")} · ${q("Gam")}<sub>L</sub> = 80&nbsp;kg × 1.6&nbsp;N/kg = 128&nbsp;N`, `${q("F")}<sub>P</sub> = ${q("m")} · ${q("g")} = 80&nbsp;kg × 9.8&nbsp;N/kg = 784&nbsp;N`], r: "128&nbsp;N on the Moon; 784&nbsp;N on the Earth" } },
    { id: "p3", nivel: 2, text: `A satellite of mass 100&nbsp;kg flies at a height of 1600&nbsp;km above the Earth. Find the intensity of the gravitational field at this height and the force with which the Earth attracts the satellite. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("Gam"), u: "N/kg", v: 6.253 }, { l: q("F"), u: "N", v: 625.3 }], indiciu: "The distance to the centre is r = R + h.",
      rez: { seDa: [`${q("m")} = 100&nbsp;kg`, `${q("h")} = 1600&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`], si: [`${q("r")} = ${q("R")} + ${q("h")} = ${s("8", 6, "m")}`],
        pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`8${p10(6)}`))}&nbsp;N/kg ≈ 6.25&nbsp;N/kg`, `${q("F")} = ${q("m")} · ${q("Gam")} = 100&nbsp;kg × 6.25&nbsp;N/kg ≈ 625&nbsp;N`], r: `${q("Gam")} ≈ 6.25&nbsp;N/kg; ${q("F")} ≈ 625&nbsp;N` } },
    { id: "p4", nivel: 2, text: `At what height above the Earth's surface is the intensity of the gravitational field equal to 1&nbsp;N/kg? (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("h"), u: "km", v: 13605 }], indiciu: "First find the distance r to the centre, then subtract the radius.",
      rez: { seDa: [`${q("Gam")} = 1&nbsp;N/kg`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`], si: [`${q("R")} = ${s("6.4", 6, "m")}`],
        pasi: [`${q("r")} = ${rad(fr(`${q("gam")}${q("M")}`, q("Gam")))} = ${rad(fr(`6.67${p10(-11)} × 6${p10(24)}`, "1"))}&nbsp;m ≈ ${s("2", 7, "m")} = 20 000&nbsp;km`, `${q("h")} = ${q("r")} − ${q("R")} ≈ 20 000&nbsp;km − 6400&nbsp;km = 13 600&nbsp;km`], r: `${q("h")} ≈ 13 600&nbsp;km` } },
    { id: "p5", nivel: 2, text: `What is the intensity of the Earth's gravitational field where the Moon is, ${s("3.84", 8, "m")} from the centre of the Earth? (M = ${s("6", 24, "kg")})`,
      cer: [{ l: q("Gam"), u: U(-3, "N/kg"), v: 2.714 }], indiciu: "Γ = γM/r².",
      rez: { seDa: [`${q("r")} = ${s("3.84", 8, "m")}`, `${q("M")} = ${s("6", 24, "kg")}`], si: ["the data are in SI units"], pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`3.84${p10(8)}`))}&nbsp;N/kg ≈ ${s("2.7", -3, "N/kg")}`], r: `${q("Gam")} ≈ ${s("2.7", -3, "N/kg")}, about 3600 times smaller than at the surface` } },
    { id: "p6", nivel: 3, text: "A pendulum with a thread length of 1&nbsp;m makes 20 complete oscillations in 40.2&nbsp;s. Find the period of oscillation and the intensity of the gravitational field at this place. (π² ≈ 9.87)",
      cer: [{ l: q("T"), u: "s", v: 2.01 }, { l: q("g"), u: "N/kg", v: 9.77 }], indiciu: "T = t/N; g = 4π²l/T².",
      rez: { seDa: [`${q("l")} = 1&nbsp;m`, "N = 20", `${q("t")} = 40.2&nbsp;s`], si: ["the data are in SI units"], pasi: [`${q("T")} = ${fr(q("t"), "N")} = ${fr("40.2&nbsp;s", "20")} = 2.01&nbsp;s`, `${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)} = ${fr("4 × 9.87 × 1&nbsp;m", "(2.01&nbsp;s)<sup>2</sup>")} ≈ 9.77&nbsp;N/kg`], r: `${q("T")} = 2.01&nbsp;s; ${q("g")} ≈ 9.77&nbsp;N/kg` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "A comb rubbed on hair attracts bits of paper, and two balloons charged in the same way repel each other. You will find out how the interaction force of charged bodies depends on their charges, on the distance between them and on the medium they are in.",
  invata: [
    { t: "fig", id: "foto-pieptene", foto: "img/t24-pieptene.webp", alt: "A black comb with small pieces of paper sticking to it", cap: "A comb charged by rubbing attracts small pieces of paper. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.1, y: 37.0, t: "The comb", d: "When rubbed against dry hair, a plastic comb gains electrons and usually becomes negatively charged.", k: ["pi"] },
        { x: 72.9, y: 74.1, t: "The pieces of paper", d: "They are neutral. Under the action of the comb, the charges in the paper shift slightly: the side near the comb becomes positive and the opposite side becomes negative.", k: ["ha"] },
        { x: 46.1, y: 60.8, t: "The attractive force F", d: "The positive side of the paper is closer to the comb than the negative side, so the attraction is stronger than the repulsion. The paper is very light, so it jumps up.", k: ["f"] }
      ] },
    { t: "p", h: `You know from grade 8 that there are two kinds of electric charge: <b>positive</b> and <b>negative</b>. Charged bodies interact: charges of <b>the same sign repel</b>, and charges of <b>opposite signs attract</b>. This interaction of charges at rest is called <span class="gl" data-d="The interaction of electric charges at rest.">electrostatic interaction</span>.` },
    { t: "fig", id: "sarcini", foto: "img/s-masa.webp", alt: "Three pairs of charged spheres hanging on threads", cap: "Charged spheres hanging on threads: those with charges of the same sign repel, those with charges of opposite signs attract. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.6, y: 39.7, t: "Same sign", d: "Two positive or two negative charges repel: the forces point outwards.", k: ["resp"] },
        { x: 80.7, y: 39.7, t: "Opposite signs", d: "A positive and a negative charge attract: the forces point towards each other and are equal in size.", k: ["atr"] }
      ] },
    { t: "fig", id: "foto-baloane", foto: "img/t24-baloane.webp", alt: "A red and a blue balloon hanging from the same point stay apart", cap: "Two balloons charged in the same way repel each other. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.0, y: 92.6, t: "Charges of the same sign", d: "Both balloons were rubbed with the same woollen cloth, so they have charges of the same sign. The colour of the balloon does not show the sign of the charge.", k: ["sar"] },
        { x: 18.6, y: 83.3, t: "The repulsive forces F", d: "They are equal in size and opposite in direction. Each force acts on a different balloon.", k: ["f"] },
        { x: 44.6, y: 34.4, t: "The threads", d: "Without charges, both threads would hang vertically, along the dashed line. The larger the charges, the larger the angle between the threads.", k: ["fir"] }
      ] },
    { t: "def", titlu: "Electric charge", h: `<p><b>Electric charge</b> ${q("q")} describes the property of bodies to take part in electric interactions. Its SI unit is the <b>coulomb</b> (C).</p><p>The smallest free charge in nature is the <b>elementary charge</b>, the size of the electron's charge: ${q("e")} = ${EL}. The charge of any body is a whole-number multiple of ${q("e")}.</p>` },
    { t: "p", h: `A charge is called a <b>point charge</b> if the size of the charged body is small compared with the distance to other bodies. In 1785 the Frenchman Charles Coulomb measured the interaction force of point charges with a torsion balance and established the law that bears his name.` },
    { t: "fig", id: "foto-coulomb", foto: "img/t24-coulomb.webp", alt: "A torsion balance made of glass and brass on a wooden table", cap: "The torsion balance used to measure the force between two charged spheres. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 35.7, t: "The thin fibre", d: "It twists under very small forces. The larger the force, the larger the angle of twist.", k: ["fir"] },
        { x: 47.6, y: 78.0, t: "The rod with the movable sphere", d: "It hangs from the fibre. When its sphere gets the same kind of charge as the fixed one, it is repelled and the rod turns.", k: ["ac"] },
        { x: 59.5, y: 71.4, t: "The fixed sphere", d: "It is inserted through the lid after being charged. It touches the movable sphere and passes part of its charge to it.", k: ["fix"] },
        { x: 37.2, y: 62.2, t: "The scale", d: "It shows the angle through which the rod has turned.", k: ["sc"] },
        { x: 57.3, y: 11.9, t: "The top knob", d: "By turning it we twist the fibre and bring the spheres closer. This is how the force is measured at different distances.", k: ["but"] }
      ] },
    { t: "def", titlu: "Coulomb's law", h: `<p>The interaction force of two point charges at rest in a vacuum is <b>directly proportional to the product of the sizes of the charges</b> and <b>inversely proportional to the square of the distance</b> between them. The force acts along the line joining the charges.</p>` },
    { t: "fbox", titlu: "of Coulomb's law (in a vacuum)", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "r"],
      forme: { r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("q1")}| · |${q("q2")}|`, q("F")))}`, q1: `|${q("q1")}| = ${fr(`${q("F")} · ${q("r")}<sup>2</sup>`, `${q("kc")} · |${q("q2")}|`)}` },
      nota: `${q("kc")} = ${KC} = ${fr("1", `4π${q("eps0")}`)}, where ${q("eps0")} = ${s("8.85", -12, "C²/(N·m²)")}.` },
    { t: "stop", q: "Two charges of 1&nbsp;C each are in a vacuum 1&nbsp;m apart. How large is the interaction force?",
      opt: ["1&nbsp;N", "9&nbsp;N", `${s("9", 9, "N")}`, `${s("6.67", -11, "N")}`], c: 2,
      ex: `F = k · 1 · 1 / 1<sup>2</sup> = ${s("9", 9, "N")}: as much as the weight of almost a million tonnes. The coulomb is a very large charge; in practice μC (10<sup>−6</sup>&nbsp;C) and nC (10<sup>−9</sup>&nbsp;C) are used.`,
      indiciu: "Substitute the values into Coulomb's law." },
    { t: "p", h: `In any medium the interaction force of charges is smaller than in a vacuum. <b>The relative permittivity of the medium</b> ${q("epsr")} shows how many times smaller the force is in the medium than in a vacuum: for a vacuum and air ${q("epsr")} = 1, for kerosene ≈ 2, for water ${q("epsr")} = 81.` },
    { t: "fbox", titlu: "of Coulomb's law (in a medium)", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "epsr", "r"] },
    { t: "sim", nume: "coulomb" },
    { t: "ist", img: "img/savant-coulomb.webp", sursa: "After a portrait by Hippolyte Lecomte", titlu: "Charles Augustin de Coulomb (1736–1806)", h: "French physicist and engineer. With the torsion balance he built, he measured the interaction forces between charged bodies and between magnets. The unit of electric charge bears his name." },
    { t: "exemplu", enunt: "Two point charges of 2&nbsp;μC and 3&nbsp;μC are in air 30&nbsp;cm apart. Find the interaction force.",
      seDa: [`${q("q1")} = 2&nbsp;μC`, `${q("q2")} = 3&nbsp;μC`, `${q("r")} = 30&nbsp;cm`, `${q("kc")} = ${KC}`], si: [`${q("q1")} = ${s("2", -6, "C")}`, `${q("q2")} = ${s("3", -6, "C")}`, `${q("r")} = 0.3&nbsp;m`],
      pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-6)} × 3${p10(-6)}`, "0.3<sup>2</sup>")}&nbsp;N = 0.6&nbsp;N`], r: `${q("F")} = 0.6&nbsp;N (the charges repel)` },
    { t: "ext", titlu: "For the curious", h: "The proton and the electron in a hydrogen atom attract each other electrically with a force about 10<sup>39</sup> times greater than their gravitational attraction. That is why electric forces dominate in the world of atoms, while in the world of planets, where bodies are practically neutral, gravitational attraction dominates." },
    { t: "fig", id: "foto-par", foto: "img/t24-par.webp", alt: "A pupil seen from behind holds a yellow balloon above her head and her hair rises", cap: "A balloon rubbed against hair attracts the hair. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 39.4, y: 14.6, t: "The balloon", d: "When rubbed against hair, the balloon gains electrons and becomes negatively charged.", k: ["bal"] },
        { x: 64.0, y: 52.9, t: "The hairs", d: "They have given away electrons and are left positively charged. Having charges of the same sign, they repel one another and spread out.", k: ["par"] },
        { x: 33.6, y: 26.5, t: "The attraction F", d: "Charges of opposite signs attract: the hairs are very light and rise towards the balloon. The experiment works best when the air and the hair are dry.", k: ["f"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>Charges of the same sign repel, charges of opposite signs attract. Coulomb's law: ${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, with ${q("kc")} = ${KC}.</p><p>The force decreases with the square of the distance and is ${q("epsr")} times smaller in a medium than in a vacuum. The elementary charge ${q("e")} = ${EL}.</p>` },
    { t: "marimi", lista: ["F", "q1", "q2", "kc", "eps0", "epsr", "r", "e"] },
    { t: "concepte", lista: ["electric charge", "elementary charge", "point charge", "Coulomb's law", "relative permittivity", "coulomb", "electrostatic interaction"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How do two negative charges interact?", opt: ["They attract", "They repel", "They do not interact", "It depends on the distance"], c: 1, ex: "Charges of the same sign repel." },
    { id: "q2", tip: "unic", text: "The distance between two charges has halved. How has the interaction force changed?", opt: ["It has doubled", "It is 4 times greater", "It is 4 times smaller", "It has not changed"], c: 1, ex: "The force is inversely proportional to the square of the distance: 2<sup>2</sup> = 4." },
    { id: "q3", tip: "unic", text: "Two charges were moved from air into water (εr = 81), at the same distance. How did the force change?", opt: ["It became 81 times greater", "It became 81 times smaller", "It is 9 times smaller", "It has not changed"], c: 1, ex: "In a medium the force is εr times smaller than in a vacuum (air)." },
    { id: "q4", tip: "af", text: "The electric charge of a body can be equal to half the charge of the electron.", c: false, ex: "False. The charge of any body is a whole-number multiple of the elementary charge." },
    { id: "q5", tip: "mult", text: "What does the interaction force of two point charges depend on?", opt: ["On the sizes of the charges", "On the distance between them", "On the medium they are in", "On the colour of the bodies"], c: [0, 1, 2], ex: "F = k|q₁||q₂|/(εr r²)." },
    { id: "q6", tip: "comp", text: `The elementary charge is ${q("e")} = ___ ${p10(-19)} C.`, num: true, c: [1.6], ex: `${q("e")} = ${EL}.` },
    { id: "q7", tip: "unic", text: "What is the SI unit of electric charge?", opt: ["The ampere", "The coulomb", "The volt", "The newton"], c: 1, ex: "[q] = C (coulomb)." },
    { id: "q8", tip: "af", text: "Like the force of universal gravitation, the Coulomb force decreases with the square of the distance.", c: true, ex: "True. The difference is that the electric force can be either attractive or repulsive." },
    { id: "q9", tip: "unic", text: "One of the charges became 3 times greater; the other and the distance stayed the same. How did the force change?", opt: ["It became 3 times greater", "It became 9 times greater", "It is 3 times smaller", "It has not changed"], c: 0, ex: "The force is directly proportional to the product of the charges." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Two charges of 1&nbsp;μC each are in a vacuum 1&nbsp;m apart. Find the interaction force.",
      cer: [{ l: q("F"), u: U(-3, "N"), v: 9 }], indiciu: "1&nbsp;μC = 10<sup>−6</sup>&nbsp;C.",
      rez: { seDa: [`${q("q1")} = ${q("q2")} = 1&nbsp;μC`, `${q("r")} = 1&nbsp;m`], si: [`${q("q1")} = ${q("q2")} = ${s("1", -6, "C")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−6</sup> × 10<sup>−6</sup>`, "1<sup>2</sup>")}&nbsp;N = ${s("9", -3, "N")}`], r: `${q("F")} = ${s("9", -3, "N")} = 9&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "Two charges of 2&nbsp;μC and 5&nbsp;μC are in air 10&nbsp;cm apart. Find the interaction force.",
      cer: [{ l: q("F"), u: "N", v: 9 }], indiciu: "Convert microcoulombs to coulombs and centimetres to metres.",
      rez: { seDa: [`${q("q1")} = 2&nbsp;μC`, `${q("q2")} = 5&nbsp;μC`, `${q("r")} = 10&nbsp;cm`], si: [`${q("q1")} = ${s("2", -6, "C")}`, `${q("q2")} = ${s("5", -6, "C")}`, `${q("r")} = 0.1&nbsp;m`], pasi: [`${q("F")} = 9${p10(9)} × ${fr(`2${p10(-6)} × 5${p10(-6)}`, "0.1<sup>2</sup>")}&nbsp;N = 9&nbsp;N`], r: `${q("F")} = 9&nbsp;N` } },
    { id: "p3", nivel: 2, text: "The charges from the previous problem (2&nbsp;μC and 5&nbsp;μC, 10&nbsp;cm apart) are placed first in kerosene (εr = 2), then in water (εr = 81). Find the interaction force in each case.",
      cer: [{ l: `${q("F")}<sub>kerosene</sub>`, u: "N", v: 4.5 }, { l: `${q("F")}<sub>water</sub>`, u: "N", v: 0.1111 }], indiciu: "Divide the force in a vacuum by εr.",
      rez: { seDa: [`${q("F")}<sub>0</sub> = 9&nbsp;N (in air)`, "εr = 2; εr = 81"], si: ["the data are in SI units"], pasi: [`${q("F")}<sub>kerosene</sub> = ${fr(`${q("F")}<sub>0</sub>`, q("epsr"))} = ${fr("9&nbsp;N", "2")} = 4.5&nbsp;N`, `${q("F")}<sub>water</sub> = ${fr("9&nbsp;N", "81")} ≈ 0.11&nbsp;N`], r: "4.5&nbsp;N; ≈ 0.11&nbsp;N" } },
    { id: "p4", nivel: 2, text: "Two equal charges of 4&nbsp;μC each repel each other in air with a force of 3.6&nbsp;N. How far apart are they?",
      cer: [{ l: q("r"), u: "m", v: 0.2 }], indiciu: "Express r from Coulomb's law.",
      rez: { seDa: [`${q("q1")} = ${q("q2")} = 4&nbsp;μC`, `${q("F")} = 3.6&nbsp;N`], si: [`${q("q1")} = ${q("q2")} = ${s("4", -6, "C")}`], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}|${q("q1")}||${q("q2")}|`, q("F")))} = ${rad(fr(`9${p10(9)} × 4${p10(-6)} × 4${p10(-6)}`, "3.6"))}&nbsp;m = ${rad("0.04")}&nbsp;m = 0.2&nbsp;m`], r: `${q("r")} = 0.2&nbsp;m = 20&nbsp;cm` } },
    { id: "p5", nivel: 2, text: `An oil drop has a charge of −${s("3.2", -9, "C")}. How many extra electrons does the drop have?`,
      cer: [{ l: "N", u: U(10, "electroni"), v: 2 }], indiciu: "Divide the size of the charge by the elementary charge.",
      rez: { seDa: [`${q("q")} = −${s("3.2", -9, "C")}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`N = ${fr(`|${q("q")}|`, q("e"))} = ${fr(`3.2${p10(-9)}&nbsp;C`, `1.6${p10(-19)}&nbsp;C`)} = ${s("2", 10)}`], r: `N = ${s("2", 10)} electrons` } },
    { id: "p6", nivel: 3, text: "Two identical metal balls with charges of +6&nbsp;μC and −2&nbsp;μC are in air 10&nbsp;cm apart. The balls are brought into contact and then returned to the same distance. Find the interaction force before and after contact.",
      cer: [{ l: `${q("F")}<sub>1</sub>`, u: "N", v: 10.8 }, { l: `${q("F")}<sub>2</sub>`, u: "N", v: 3.6 }], indiciu: "On contact the total charge is shared equally between the identical balls.",
      rez: { seDa: [`${q("q1")} = +6&nbsp;μC`, `${q("q2")} = −2&nbsp;μC`, `${q("r")} = 10&nbsp;cm`], si: [`${q("r")} = 0.1&nbsp;m`], pasi: [`Before (attraction): ${q("F")}<sub>1</sub> = 9${p10(9)} × ${fr(`6${p10(-6)} × 2${p10(-6)}`, "0.1<sup>2</sup>")}&nbsp;N = 10.8&nbsp;N`, `After contact each ball has ${fr("6&nbsp;μC − 2&nbsp;μC", "2")} = +2&nbsp;μC`, `After (repulsion): ${q("F")}<sub>2</sub> = 9${p10(9)} × ${fr(`2${p10(-6)} × 2${p10(-6)}`, "0.1<sup>2</sup>")}&nbsp;N = 3.6&nbsp;N`], r: "10.8&nbsp;N (attraction); 3.6&nbsp;N (repulsion)" } }
  ]
};

/* ===================== 2.5 ===================== */
T["2-5"] = {
  intro: "Electric charges attract or repel each other without touching, just like masses. You will find out what an electrostatic field is, how it is described by its intensity and how it can be seen with field lines.",
  invata: [
    { t: "p", h: `There is an electric field around every electric charge. The field created by charges at rest is called the <span class="gl" data-d="The electric field created by electric charges at rest.">electrostatic field</span>. Through it, one charge acts on another.` },
    { t: "fig", id: "foto-graaff", foto: "img/t25-graaff.webp", alt: "A Van de Graaff generator with paper strips spreading out around the sphere", cap: "A Van de Graaff generator: the charged sphere creates an electric field around it, and the paper strips make it visible. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59.5, y: 45.0, t: "The metal sphere", d: "A large electric charge collects on it, spread over the surface. The sign depends on how the generator is built; here we chose “+”.", k: ["sf"] },
        { x: 32.7, y: 17.2, t: "The paper strips", d: "They have charges of the same sign as the sphere. The field pushes them outwards, roughly along the field lines, which are radial.", k: ["fa"] },
        { x: 56.5, y: 62.2, t: "The belt", d: "It continuously carries charges upwards, to the sphere.", k: ["cur"] },
        { x: 72.5, y: 70.9, t: "The small sphere", d: "It is connected to the ground. When it is brought near the large sphere, the field between them becomes so strong that a spark jumps.", k: ["mic"] }
      ] },
    { t: "def", titlu: "The electrostatic field", h: "<p>The <b>electrostatic field</b> is the form of existence of matter around electric charges at rest, through which the interaction between them takes place.</p><p>The field is studied with a <b>test charge</b>: a small positive charge that does not change the field being studied.</p>" },
    { t: "def", titlu: "Electric field intensity", h: `<p>The <b>electric field intensity</b> ${q("E")} is the vector physical quantity equal to the ratio of the force with which the field acts on the test charge to the value of that charge. The vector ${q("E")} has the direction of the force acting on a <b>positive</b> charge.</p><p>SI unit: [${q("E")}] = N/C.</p>` },
    { t: "fbox", titlu: "of the electric field intensity (definition)", f: `${q("E")} = ${fr(q("F"), q("q"))}`, q: ["E", "F", "q"],
      forme: { F: `${q("F")} = ${q("q")} · ${q("E")}`, q: `${q("q")} = ${fr(q("F"), q("E"))}` },
      nota: "The field acts on a negative charge with a force directed opposite to the vector E." },
    { t: "p", h: `If a test charge ${q("q")} is at a distance ${q("r")} from the point charge ${q("Q")} that creates the field, the force is given by Coulomb's law. Dividing it by ${q("q")}, we obtain the field intensity of a point charge:` },
    { t: "fbox", titlu: "of the field intensity of a point charge", f: `${q("E")} = ${q("kc")} · ${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}`, q: ["E", "kc", "Q", "r"],
      forme: { Q: `|${q("Q")}| = ${fr(`${q("E")} · ${q("r")}<sup>2</sup>`, q("kc"))}`, r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("Q")}|`, q("E")))}` },
      nota: "In a medium the intensity is εr times smaller. The intensity does not depend on the test charge." },
    { t: "def", titlu: "Field lines", h: "<p>The electric field is shown by <b>field lines</b>: lines drawn so that the intensity vector is tangent to them at every point.</p><p>The lines <b>start on positive charges</b> and <b>end on negative charges</b> (or go off to infinity), <b>do not cross</b> and are <b>closer together</b> where the field is stronger.</p>" },
    { t: "fig", id: "foto-ulei", foto: "img/t25-ulei.webp", alt: "A dish of oil in which semolina grains form lines between two electrodes", cap: "Semolina grains in oil line up along the field lines of the two electrodes. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 27.1, t: "The field lines", d: "The arrows show the direction of the field: from the positive electrode to the negative one. Compare with the next drawing, for two charges of opposite signs.", k: ["lin"] },
        { x: 33.5, y: 58.2, t: "The electrodes", d: "They are connected to a high-voltage source and get charges of opposite signs.", k: ["el"] },
        { x: 50.0, y: 84.7, t: "The semolina grains", d: "In the electric field, the charges in each grain shift slightly. The grains turn, attract one another end to end and form chains. Where the chains are closer together, the field is stronger.", k: ["gr"] }
      ] },
    { t: "fig", id: "campE", cap: "Patterns of electric field lines, step by step. Use the arrows.", pasi: [
        { t: "The field of a positive charge: the lines are radial and start from the charge.", on: ["p"], ascunde: ["n", "d", "pl"] },
        { t: "The field of a negative charge: the lines are radial and go into the charge.", on: ["n"], ascunde: ["p", "d", "pl"] },
        { t: "Two charges of opposite signs: the lines start on the positive charge and end on the negative one.", on: ["d"], ascunde: ["p", "n", "pl"] },
        { t: "Between two plates with opposite charges the lines are parallel and equally spaced: the field is <b>uniform</b>, with the same intensity at every point.", on: ["pl"], ascunde: ["p", "n", "d"] }
      ] },
    { t: "fig", id: "foto-placi", foto: "img/t25-placi.webp", alt: "Two parallel metal plates connected to a source by red and blue wires", cap: "Two metal plates with opposite charges: the field between them is uniform. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 87.8, y: 55.6, t: "The lines of the uniform field", d: "Between the plates they are parallel and equally spaced. Only near the edges do they curve slightly.", k: ["lin"] },
        { x: 12.6, y: 41.0, t: "The plates", d: "They are connected to the poles of a source: the upper plate to the positive pole and the lower one to the negative pole. The lines start at “+” and end at “−”.", k: ["pl"] },
        { x: 39.4, y: 50.3, t: "The test charge", d: "Wherever it is placed between the plates, the same force acts on it: F = q · E.", k: ["q"] }
      ] },
    { t: "sim", nume: "campE" },
    { t: "stop", q: "Which way does the intensity vector of the field created by a <b>negative</b> charge point?",
      opt: ["Outwards from the charge", "Towards the charge", "Perpendicular to the line through the charge", "It has no direction"], c: 1,
      ex: "A positive test charge is attracted by the negative charge, so E points towards the charge.",
      indiciu: "The vector E has the direction of the force acting on a positive charge." },
    { t: "exemplu", enunt: `Find the intensity of the field created by a point charge of ${s("1", -6, "C")} in air, at a distance of 0.5&nbsp;m from it.`,
      seDa: [`${q("Q")} = ${s("1", -6, "C")}`, `${q("r")} = 0.5&nbsp;m`, `${q("kc")} = ${KC}`], si: ["the data are in SI units"],
      pasi: [`${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−6</sup>`, "0.5<sup>2</sup>")}&nbsp;N/C = ${s("3.6", 4, "N/C")}`], r: `${q("E")} = ${s("3.6", 4, "N/C")}` },
    { t: "exemplu", enunt: `With what force does a uniform field of intensity ${s("2", 4, "N/C")} act on an electron?`,
      seDa: [`${q("E")} = ${s("2", 4, "N/C")}`, `|${q("q")}| = ${q("e")} = ${EL}`], si: ["the data are in SI units"],
      pasi: [`${q("F")} = ${q("e")} · ${q("E")} = 1.6${p10(-19)} × 2${p10(4)}&nbsp;N = ${s("3.2", -15, "N")}`], r: `${q("F")} = ${s("3.2", -15, "N")}, directed opposite to the vector E` },
    { t: "ext", titlu: "For the curious", h: "Even in fine weather there is an electric field of about 100–150&nbsp;N/C near the Earth's surface, pointing downwards. Under storm clouds it becomes thousands of times stronger, and when the air can no longer withstand it, lightning appears." },
    { t: "fig", id: "foto-fulger", foto: "img/t25-fulger.webp", alt: "Branched lightning striking a field during a storm at night", cap: "Lightning: the air can no longer withstand the very strong electric field between the cloud and the ground. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 80.4, y: 30.4, t: "The storm cloud", d: "Charges separate inside the cloud. Usually the lower part of the cloud becomes negatively charged.", k: ["nor"] },
        { x: 41.7, y: 39.7, t: "The lightning", d: "When the field becomes very strong, the air starts to conduct and charges pass through it as a huge discharge. The channel of air heats up to tens of thousands of degrees.", k: ["ful"] },
        { x: 18.6, y: 91.3, t: "The surface of the ground", d: "Under the cloud, negative charges in the soil are repelled and positive charges remain at the surface.", k: ["sol"] },
        { x: 78.9, y: 66.1, t: "The building with a lightning rod", d: "The rod leads the charges into the ground and protects the building. <b>Warning:</b> during a storm do not stand in an open field or under isolated trees!", k: ["par"] }
      ] },
    { t: "fig", id: "foto-plasma", foto: "img/t25-plasma.webp", alt: "A plasma globe touched by a finger, with violet and pink filaments", cap: "A plasma globe: the gas glows where the electric field is strong. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51.3, y: 63.5, t: "The central electrode", d: "The voltage here is high. It changes direction thousands of times per second, so the field in the globe is alternating, not electrostatic.", k: ["el"] },
        { x: 46.1, y: 22.5, t: "The glowing filaments", d: "They go from the electrode to the glass, roughly along the field lines. The thin gas in the globe glows when a current passes through it.", k: ["fir"] },
        { x: 85.6, y: 29.1, t: "The finger", d: "The body conducts electric current. The field becomes stronger near the finger, so the filament there is brighter.", k: ["deg"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>Charges at rest create an electrostatic field. Its intensity ${q("E")} = ${fr(q("F"), q("q"))} is measured in N/C; for a point charge ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}.</p><p>Field lines start on positive charges, end on negative ones and do not cross. Between two plates with opposite charges the field is uniform.</p>` },
    { t: "marimi", lista: ["E", "F", "q", "Q", "kc", "r"] },
    { t: "concepte", lista: ["electrostatic field", "electric field intensity", "test charge", "field lines", "uniform field"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the SI unit of electric field intensity?", opt: ["N/kg", "N/C", "C/N", "N·C"], c: 1, ex: "[E] = N/C." },
    { id: "q2", tip: "unic", text: "Where do electric field lines start?", opt: ["On negative charges", "On positive charges", "On any body that has mass", "On the north pole of a magnet"], c: 1, ex: "The lines start on positive charges and end on negative ones." },
    { id: "q3", tip: "unic", text: "The distance to the charge that creates the field has doubled. How has the field intensity changed?", opt: ["It has halved", "It is 4 times smaller", "It is 4 times greater", "It has not changed"], c: 1, ex: "E = k|Q|/r² decreases with the square of the distance." },
    { id: "q4", tip: "af", text: "Electric field lines can cross.", c: false, ex: "False. At each point the field has only one direction, so the lines do not cross." },
    { id: "q5", tip: "af", text: "The electric field acts on an electron with a force directed opposite to the vector E.", c: true, ex: "True: the electron's charge is negative." },
    { id: "q6", tip: "mult", text: "Tick the correct statements about the uniform field.", opt: ["Its intensity is the same at every point", "Its lines are parallel and equally spaced", "It is obtained between two plates with opposite charges", "Its lines are concentric circles"], c: [0, 1, 2], ex: "A uniform field has the same intensity everywhere; its lines are parallel and equally spaced." },
    { id: "q7", tip: "comp", text: "A charge of 4&nbsp;μC in a field of intensity 500&nbsp;N/C is acted on by a force of ___ mN.", num: true, c: [2], ex: `F = qE = 4${p10(-6)}&nbsp;C × 500&nbsp;N/C = ${s("2", -3, "N")} = 2&nbsp;mN.` },
    { id: "q8", tip: "unic", text: "Does the field intensity depend on the value of the test charge?", opt: ["Yes, it grows with it", "Yes, it decreases with it", "No, it depends only on the source of the field and the chosen point", "It depends on its sign"], c: 2, ex: "The force depends on the test charge, but the ratio F/q stays the same." },
    { id: "q9", tip: "pot", text: "Match each physical quantity with its SI unit.", st: [`Electric field intensity ${q("E")}`, `Electric charge ${q("q")}`, `Force ${q("F")}`, `Coefficient ${q("kc")}`], dr: ["N", "N·m²/C²", "N/C", "C"], c: [2, 3, 0, 1] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `On a charge of ${s("3", -6, "C")} the field acts with a force of ${s("6", -3, "N")}. Find the field intensity.`,
      cer: [{ l: q("E"), u: "N/C", v: 2000 }], indiciu: "E = F/q.",
      rez: { seDa: [`${q("q")} = ${s("3", -6, "C")}`, `${q("F")} = ${s("6", -3, "N")}`], si: ["the data are in SI units"], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr(`6${p10(-3)}&nbsp;N`, `3${p10(-6)}&nbsp;C`)} = 2000&nbsp;N/C`], r: `${q("E")} = 2000&nbsp;N/C` } },
    { id: "p2", nivel: 1, text: `A charge of 5&nbsp;nC is in a field of intensity ${s("4", 4, "N/C")}. What force acts on it?`,
      cer: [{ l: q("F"), u: U(-4, "N"), v: 2 }], indiciu: "1&nbsp;nC = 10<sup>−9</sup>&nbsp;C; F = qE.",
      rez: { seDa: [`${q("q")} = 5&nbsp;nC`, `${q("E")} = ${s("4", 4, "N/C")}`], si: [`${q("q")} = ${s("5", -9, "C")}`], pasi: [`${q("F")} = ${q("q")} · ${q("E")} = 5${p10(-9)} × 4${p10(4)}&nbsp;N = ${s("2", -4, "N")}`], r: `${q("F")} = ${s("2", -4, "N")}` } },
    { id: "p3", nivel: 2, text: `Find the intensity of the field created in air by a charge of ${s("2", -8, "C")} at distances of 30&nbsp;cm and 60&nbsp;cm from it.`,
      cer: [{ l: `${q("E")}<sub>1</sub>`, u: "N/C", v: 2000 }, { l: `${q("E")}<sub>2</sub>`, u: "N/C", v: 500 }], indiciu: "When the distance doubles, the intensity becomes 4 times smaller.",
      rez: { seDa: [`${q("Q")} = ${s("2", -8, "C")}`, `${q("r")}<sub>1</sub> = 30&nbsp;cm`, `${q("r")}<sub>2</sub> = 60&nbsp;cm`], si: [`${q("r")}<sub>1</sub> = 0.3&nbsp;m; ${q("r")}<sub>2</sub> = 0.6&nbsp;m`], pasi: [`${q("E")}<sub>1</sub> = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0.3<sup>2</sup>")}&nbsp;N/C = 2000&nbsp;N/C`, `${q("E")}<sub>2</sub> = ${fr(`${q("E")}<sub>1</sub>`, "4")} = 500&nbsp;N/C`], r: "2000&nbsp;N/C; 500&nbsp;N/C" } },
    { id: "p4", nivel: 2, text: `At what distance from a charge of ${s("4", -9, "C")} is the field intensity in air equal to 900&nbsp;N/C?`,
      cer: [{ l: q("r"), u: "m", v: 0.2 }], indiciu: "Express r from the formula E = k|Q|/r².",
      rez: { seDa: [`${q("Q")} = ${s("4", -9, "C")}`, `${q("E")} = 900&nbsp;N/C`], si: ["the data are in SI units"], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}|${q("Q")}|`, q("E")))} = ${rad(fr(`9${p10(9)} × 4${p10(-9)}`, "900"))}&nbsp;m = ${rad("0.04")}&nbsp;m = 0.2&nbsp;m`], r: `${q("r")} = 0.2&nbsp;m` } },
    { id: "p5", nivel: 2, text: `An electron is in a field of intensity ${s("1.5", 4, "N/C")}. Find the electric force and the Earth's attractive force on it. The mass of the electron is ${s("9.1", -31, "kg")}, g = 9.8&nbsp;N/kg.`,
      cer: [{ l: `${q("F")}<sub>el</sub>`, u: U(-15, "N"), v: 2.4 }, { l: `${q("F")}<sub>g</sub>`, u: U(-30, "N"), v: 8.918 }], indiciu: "F = eE; the Earth's attractive force is mg.",
      rez: { seDa: [`${q("E")} = ${s("1.5", 4, "N/C")}`, `${q("e")} = ${EL}`, `${q("m")} = ${s("9.1", -31, "kg")}`], si: ["the data are in SI units"], pasi: [`${q("F")}<sub>el</sub> = ${q("e")}${q("E")} = 1.6${p10(-19)} × 1.5${p10(4)}&nbsp;N = ${s("2.4", -15, "N")}`, `${q("F")}<sub>g</sub> = ${q("m")}${q("g")} = 9.1${p10(-31)} × 9.8&nbsp;N ≈ ${s("8.9", -30, "N")}`], r: `${s("2.4", -15, "N")}; ${s("8.9", -30, "N")}: the electric force is about 10<sup>14</sup> times greater` } },
    { id: "p6", nivel: 3, text: "Charges of +4&nbsp;nC and −4&nbsp;nC are in air 20&nbsp;cm apart. Find the field intensity at the midpoint between them and the force that would act there on a charge of 1&nbsp;nC.",
      cer: [{ l: q("E"), u: "N/C", v: 7200 }, { l: q("F"), u: U(-6, "N"), v: 7.2 }], indiciu: "At the midpoint both vectors E point towards the negative charge, so they add up.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC`, `${q("q2")} = −4&nbsp;nC`, "d = 20&nbsp;cm", `${q("q")} = 1&nbsp;nC`], si: [`${q("r")} = 0.1&nbsp;m (to each charge)`, `4&nbsp;nC = ${s("4", -9, "C")}`], pasi: [`Each charge creates at the midpoint ${q("E")}<sub>1</sub> = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0.1<sup>2</sup>")}&nbsp;N/C = 3600&nbsp;N/C`, `Both vectors point towards the negative charge: ${q("E")} = 2 × 3600&nbsp;N/C = 7200&nbsp;N/C`, `${q("F")} = ${q("q")}${q("E")} = 10<sup>−9</sup> × 7200&nbsp;N = ${s("7.2", -6, "N")}`], r: `${q("E")} = 7200&nbsp;N/C; ${q("F")} = ${s("7.2", -6, "N")}` } }
  ]
};

/* ===================== 2.6 ===================== */
T["2-6"] = {
  intro: "A compass needle turns near a wire carrying a current, and two parallel wires carrying currents attract or repel each other. You will find out what the magnetic field of a current looks like, what its induction depends on and how the wires interact.",
  invata: [
    { t: "p", h: "You know from grades 6 and 8 that there is a magnetic field around magnets. Like the other fields, it is shown by field lines, whose shape is found with a compass needle. The direction of the lines is the direction in which the north pole of the needle points. Outside a magnet the lines leave the north pole and enter the south pole." },
    { t: "ist", img: "img/savant-oersted.webp", sursa: "After a portrait by C. W. Eckersberg, 1822", titlu: "Hans Christian Ørsted (1777–1851)", h: "Danish physicist. In 1820 he noticed that a magnetic needle turns near a current-carrying wire: electric current creates a magnetic field." },
    { t: "ist", img: "img/savant-ampere.webp", sursa: "Oil portrait, about 1807", titlu: "André-Marie Ampère (1775–1836)", h: "French physicist and mathematician. In the same year, 1820, he showed that magnetic interactions are in fact interactions between electric currents. The unit of electric current is named after him." },
    { t: "fig", id: "foto-oersted", foto: "img/t26-oersted.webp", alt: "A compass under a stretched copper wire, a battery and a switch", cap: "Ørsted's experiment: the magnetic needle turns under a current-carrying wire. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 87.1, y: 46.3, t: "The wire with current I", d: "The switch is closed and a current flows through the wire, here from left to right.", k: ["cur"] },
        { x: 58.8, y: 69.5, t: "The magnetic needle", d: "It turns until it is almost perpendicular to the wire. The north pole N shows the direction of the field under the wire. If the current is reversed, the needle turns the other way.", k: ["ac"] },
        { x: 35.0, y: 56.2, t: "The position without current", d: "Before the circuit is closed, the needle is parallel to the wire, which is placed along the north–south direction. The dashed line shows this position.", k: ["ini"] },
        { x: 55.1, y: 25.1, t: "The battery and the switch", d: "When the circuit is opened, the current stops and the needle returns to the north–south direction. So the field is created by the current.", k: ["sur"] }
      ] },
    { t: "fig", id: "foto-fir", foto: "img/t26-fir.webp", alt: "Iron filings arranged in circles on a card with a vertical copper wire passing through it", cap: "Iron filings show the magnetic field lines around a current-carrying wire. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59.5, y: 15.9, t: "The wire with current I", d: "The current is directed upwards. The magnetic field exists around the wire as long as a current flows through it.", k: ["fir"] },
        { x: 41.7, y: 24.3, t: "The corkscrew (right-hand) rule", d: "If a corkscrew advances in the direction of the current, the direction in which its handle turns gives the direction of the lines. Likewise, if you grip the wire with your right hand with the thumb along the current, the other fingers show the direction of the lines.", k: ["reg"] },
        { x: 71.4, y: 52.9, t: "The field lines", d: "They are concentric circles in planes perpendicular to the wire, centred on the wire. Seen from above, for a current directed upwards, they run anticlockwise.", k: ["lin"] },
        { x: 29.8, y: 39.7, t: "The iron filings", d: "In the field the filings become magnetised and line up along the lines. They show the shape of the lines but not their direction.", k: ["gr"] }
      ] },
    { t: "fig", id: "foto-mana", foto: "img/t26-mana.webp", alt: "A right hand gripping a vertical copper rod, with the thumb pointing up", cap: "The right-hand rule for a current-carrying wire. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 56.5, y: 23.8, t: `The thumb: the current`, d: "It lies along the wire, in the direction of the current. Here the current flows upwards.", k: ["cur"] },
        { x: 29.8, y: 74.1, t: `The other fingers: the field`, d: "The four fingers wrap around the wire and show the direction of the magnetic field lines. In front of the wire, the field points to the right.", k: ["deg"] },
        { x: 41.7, y: 8.7, t: `Check it yourself`, d: "Hold a pencil in your right hand and point the thumb down: the direction of the lines changes too.", k: ["maner"] }
      ] },
    { t: "def", titlu: "The magnetic field of a current", h: "<p>The magnetic field lines of a straight wire are <b>concentric circles</b> with their centre on the wire. Their direction is found with the <b>right-hand rule</b> (or the corkscrew rule): the outstretched thumb shows the direction of the current, and the other fingers, gripping the wire, show the direction of the magnetic field lines.</p>" },
    { t: "sim", nume: "campB" },
    { t: "def", titlu: "Magnetic induction", h: `<p>The magnetic field is described by the vector physical quantity called <b>magnetic induction</b> ${q("B")}. Its SI unit is the <b>tesla</b> (T).</p><p>The induction of the field of a straight wire grows as the current increases and decreases as the distance to the wire increases.</p>` },
    { t: "fbox", titlu: "of the magnetic induction of a straight wire", f: `${q("B")} = ${fr(`${q("mu0")} · ${q("I")}`, `2π · ${q("r")}`)}`, q: ["B", "mu0", "I", "r"],
      forme: { I: `${q("I")} = ${fr(`2π · ${q("r")} · ${q("B")}`, q("mu0"))}`, r: `${q("r")} = ${fr(`${q("mu0")} · ${q("I")}`, `2π · ${q("B")}`)}` },
      nota: `The magnetic constant ${q("mu0")} = ${MU0}. The formula is written for a vacuum; in air the value is practically the same.` },
    { t: "p", h: `Inside a solenoid (a long coil) the magnetic field is practically uniform, and its induction is ${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))}, where ${q("Ns")} is the number of turns and ${q("l")} the length of the solenoid.` },
    { t: "fig", id: "foto-bobina", foto: "img/t26-bobina.webp", alt: "A coil of thick copper wire wound around a transparent tube", cap: "The magnetic field of a solenoid: uniform inside, like that of a bar magnet outside. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 50.0, t: "The field inside", d: "The lines are parallel and equally spaced: the field is practically uniform. It is weaker near the ends.", k: ["int"] },
        { x: 50.0, y: 74.1, t: "The field outside", d: "The lines leave the north pole and enter the south pole, as for a bar magnet. They are closed lines.", k: ["ext"] },
        { x: 22.3, y: 79.4, t: "The direction of the current", d: "On the front side of the turns, the current flows downwards. If the fingers of the right hand curl around the coil in the direction of the current, the thumb shows the direction of the field inside.", k: ["cur"] },
        { x: 96.4, y: 39.7, t: "The poles of the coil", d: "The end where the lines come out is the north pole N, the other end is the south pole S. If the current is reversed, the poles swap.", k: ["pol"] }
      ] },
    { t: "p", h: `You know from grade 8 that a wire carrying a current in a magnetic field perpendicular to it is acted on by the <b>electromagnetic force</b> ${q("F")} = ${q("B")}${q("I")}${q("l")}, where ${q("l")} is the length of the part of the wire inside the field.` },
    { t: "fbox", titlu: "of the electromagnetic force", f: `${q("F")} = ${q("B")} · ${q("I")} · ${q("l")}`, q: ["F", "B", "I", "l"],
      forme: { B: `${q("B")} = ${fr(q("F"), `${q("I")} · ${q("l")}`)}`, I: `${q("I")} = ${fr(q("F"), `${q("B")} · ${q("l")}`)}` } },
    { t: "p", h: "Two wires carrying currents placed side by side interact: each is in the magnetic field of the other. Ampère established by experiment:" },
    { t: "fig", id: "foto-benzi", foto: "img/t26-benzi.webp", alt: "Two thin copper strips in a wooden frame: on the left they bend towards each other, on the right they move apart", cap: "The interaction of two parallel current-carrying conductors. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.0, y: 27.8, t: "Currents in the same direction", d: "The conductors attract: the forces point towards each other and have equal magnitudes. The strips are thin and flexible, so they bend; the bending is exaggerated in the picture.", k: ["atr"] },
        { x: 75.0, y: 27.8, t: "Currents in opposite directions", d: "The conductors repel: the forces point outwards and have equal magnitudes.", k: ["resp"] }
      ] },
    { t: "def", titlu: "Interaction of parallel wires", h: `<p>Parallel wires with currents <b>in the same direction attract</b>, and those with currents <b>in opposite directions repel</b>.</p><p>The first wire creates at the place of the second the field ${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)}, and this field acts on it with the force ${q("F")} = ${q("B")}${q("I2")}${q("l")}.</p>` },
    { t: "fbox", titlu: "of the interaction force of parallel wires", f: `${q("F")} = ${fr(`${q("mu0")} · ${q("I1")} · ${q("I2")} · ${q("l")}`, `2π · ${q("r")}`)}`, q: ["F", "mu0", "I1", "I2", "l", "r"] },
    { t: "sim", nume: "conductoare" },
    { t: "stop", q: "The current in both parallel wires has doubled. How has the interaction force changed?",
      opt: ["It has doubled", "It is 4 times greater", "It has not changed", "It has halved"], c: 1,
      ex: "The force is proportional to the product I₁ · I₂: 2 × 2 = 4.",
      indiciu: "Both currents appear in the formula, in the numerator." },
    { t: "exemplu", enunt: "Find the magnetic induction 10&nbsp;cm from a long straight wire carrying a current of 15&nbsp;A.",
      seDa: [`${q("I")} = 15&nbsp;A`, `${q("r")} = 10&nbsp;cm`, `${q("mu0")} = ${MU0}`], si: [`${q("r")} = 0.1&nbsp;m`],
      pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 15`, "2π × 0.1")}&nbsp;T = ${s("3", -5, "T")}`], r: `${q("B")} = ${s("3", -5, "T")}` },
    { t: "exemplu", enunt: "Two parallel wires 2&nbsp;m long are 25&nbsp;cm apart and carry currents in the same direction of 25&nbsp;A and 30&nbsp;A. Find the interaction force.",
      seDa: [`${q("I1")} = 25&nbsp;A`, `${q("I2")} = 30&nbsp;A`, `${q("l")} = 2&nbsp;m`, `${q("r")} = 25&nbsp;cm`], si: [`${q("r")} = 0.25&nbsp;m`],
      pasi: [`${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 25 × 30 × 2`, "2π × 0.25")}&nbsp;N = ${s("1.2", -3, "N")}`], r: `${q("F")} = ${s("1.2", -3, "N")}; the wires attract` },
    { t: "ext", titlu: "For the curious", h: "Until 2019 the unit of current, the ampere, was defined by this very interaction: 1&nbsp;A is the current that, flowing through two parallel wires 1&nbsp;m apart in a vacuum, produces a force of 2·10<sup>−7</sup>&nbsp;N on each metre of wire." },
    { t: "fig", id: "foto-macara", foto: "img/t26-macara.webp", alt: "A round electromagnet hanging from a crane holds pieces of scrap iron", cap: "A crane's electromagnet lifts scrap iron. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 46.3, t: "The electromagnet", d: "It contains a coil with many turns and an iron core, which makes the magnetic field much stronger.", k: ["mag"] },
        { x: 57.3, y: 26.5, t: "The electric cables", d: "They carry the current to the coil. When the crane operator switches the current off, the field almost disappears and the iron falls.", k: ["cab"] },
        { x: 24.6, y: 58.2, t: "The scrap iron", d: "Iron and many steels become magnetised and are attracted. Copper and aluminium are not attracted, so the electromagnet also helps to sort metals.", k: ["fier"] }
      ] },
    { t: "ext", titlu: "Laboratory work on FizicaLab", h: `The magnetic field of a current can be strengthened with an iron core: this is how an electromagnet is made. In the FizicaLab virtual laboratory you can investigate what the pulling force of an electromagnet depends on: <a href="https://sergiugod.github.io/fizicalab/lucrari/cl9-ll1.html?lang=en" target="_blank" rel="noopener">The pulling force of an electromagnet ↗</a>.` },
    { t: "ret", titlu: "Remember", h: `<p>An electric current creates a magnetic field around the wire; its lines are concentric circles, and their direction is found with the right-hand rule. The induction of the field of a straight wire ${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} is measured in teslas.</p><p>Parallel wires with currents in the same direction attract, and those with currents in opposite directions repel: ${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}.</p>` },
    { t: "marimi", lista: ["B", "I", "I1", "I2", "r", "l", "Ns", "mu0", "F"] },
    { t: "concepte", lista: ["magnetic field", "magnetic induction", "right-hand rule", "solenoid", "electromagnetic force", "parallel wires", "tesla"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Who discovered that a magnetic field appears around a wire carrying a current?", opt: ["Coulomb", "Ørsted", "Newton", "Maxwell"], c: 1, ex: "Ørsted, in 1820, when he noticed a compass needle turning near a wire carrying a current." },
    { id: "q2", tip: "unic", text: "What shape do the magnetic field lines of a straight wire have?", opt: ["Straight lines parallel to the wire", "Concentric circles centred on the wire", "Straight lines coming out of the wire", "Spirals"], c: 1, ex: "The lines are concentric circles in planes perpendicular to the wire." },
    { id: "q3", tip: "unic", text: "How do two parallel wires with currents in the same direction interact?", opt: ["They attract", "They repel", "They do not interact", "They turn"], c: 0, ex: "Currents in the same direction attract; currents in opposite directions repel." },
    { id: "q4", tip: "af", text: "If the current doubles, the magnetic induction of a straight wire doubles.", c: true, ex: "True: B is directly proportional to I." },
    { id: "q5", tip: "af", text: "If the distance to the wire doubles, the magnetic induction doubles.", c: false, ex: "False: B = μ₀I/(2πr) becomes 2 times smaller." },
    { id: "q6", tip: "mult", text: "What does the interaction force of two parallel wires depend on?", opt: ["On the currents", "On the length of the wires", "On the distance between them", "On the colour of the insulation"], c: [0, 1, 2], ex: "F = μ₀I₁I₂l/(2πr)." },
    { id: "q7", tip: "comp", text: `At a distance of 1&nbsp;m from a long wire carrying a current of 5&nbsp;A the magnetic induction is ___ ${p10(-6)} T.`, num: true, c: [1], ex: `B = 2${p10(-7)} × 5 / 1 = ${s("1", -6, "T")}.` },
    { id: "q8", tip: "unic", text: "What is the SI unit of magnetic induction?", opt: ["The weber", "The tesla", "The newton per coulomb", "The ampere"], c: 1, ex: "[B] = T (tesla)." },
    { id: "q9", tip: "unic", text: "How is the direction of the magnetic field lines of a wire carrying a current found?", opt: ["With the right-hand (corkscrew) rule", "With the left-hand rule", "With a spring balance", "With Coulomb's law"], c: 0, ex: "Right thumb in the direction of the current, the other fingers show the direction of the lines." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Find the magnetic induction 5&nbsp;cm from a long straight wire carrying a current of 10&nbsp;A.",
      cer: [{ l: q("B"), u: U(-5, "T"), v: 4 }], indiciu: "μ₀/(2π) = 2·10<sup>−7</sup>&nbsp;N/A².",
      rez: { seDa: [`${q("I")} = 10&nbsp;A`, `${q("r")} = 5&nbsp;cm`], si: [`${q("r")} = 0.05&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 10`, "2π × 0.05")}&nbsp;T = ${s("4", -5, "T")}`], r: `${q("B")} = ${s("4", -5, "T")}` } },
    { id: "p2", nivel: 1, text: "A wire 10&nbsp;cm long carrying a current of 5&nbsp;A is in a uniform magnetic field with an induction of 0.2&nbsp;T, perpendicular to the field lines. What force acts on the wire?",
      cer: [{ l: q("F"), u: "N", v: 0.1 }], indiciu: "F = BIl.",
      rez: { seDa: [`${q("B")} = 0.2&nbsp;T`, `${q("I")} = 5&nbsp;A`, `${q("l")} = 10&nbsp;cm`], si: [`${q("l")} = 0.1&nbsp;m`], pasi: [`${q("F")} = ${q("B")}${q("I")}${q("l")} = 0.2&nbsp;T × 5&nbsp;A × 0.1&nbsp;m = 0.1&nbsp;N`], r: `${q("F")} = 0.1&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Two long parallel wires 4&nbsp;cm apart each carry a current of 20&nbsp;A. Find the induction of the first wire's field at the place of the second and the force acting on a 1&nbsp;m section of the second wire.",
      cer: [{ l: q("B"), u: U(-4, "T"), v: 1 }, { l: q("F"), u: U(-3, "N"), v: 2 }], indiciu: "Work out B, then F = BI₂l.",
      rez: { seDa: [`${q("I1")} = ${q("I2")} = 20&nbsp;A`, `${q("r")} = 4&nbsp;cm`, `${q("l")} = 1&nbsp;m`], si: [`${q("r")} = 0.04&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 20`, "2π × 0.04")}&nbsp;T = ${s("1", -4, "T")}`, `${q("F")} = ${q("B")}${q("I2")}${q("l")} = 10<sup>−4</sup> × 20 × 1&nbsp;N = ${s("2", -3, "N")}`], r: `${q("B")} = ${s("1", -4, "T")}; ${q("F")} = ${s("2", -3, "N")}` } },
    { id: "p4", nivel: 2, text: "A solenoid 25&nbsp;cm long has 500 turns and carries a current of 2&nbsp;A. Find the magnetic induction inside it.",
      cer: [{ l: q("B"), u: U(-3, "T"), v: 5.027 }], indiciu: "B = μ₀NI/l; π ≈ 3.14.",
      rez: { seDa: [`${q("Ns")} = 500`, `${q("l")} = 25&nbsp;cm`, `${q("I")} = 2&nbsp;A`], si: [`${q("l")} = 0.25&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))} = ${fr(`4 × 3.14 × 10<sup>−7</sup> × 500 × 2`, "0.25")}&nbsp;T ≈ ${s("5", -3, "T")}`], r: `${q("B")} ≈ ${s("5", -3, "T")} = 5&nbsp;mT` } },
    { id: "p5", nivel: 2, text: `At what distance from a long straight wire carrying a current of 8&nbsp;A is the magnetic induction ${s("2", -5, "T")}?`,
      cer: [{ l: q("r"), u: "cm", v: 8 }], indiciu: "r = μ₀I/(2πB).",
      rez: { seDa: [`${q("I")} = 8&nbsp;A`, `${q("B")} = ${s("2", -5, "T")}`], si: ["the data are in SI units"], pasi: [`${q("r")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("B")}`)} = ${fr(`4π${p10(-7)} × 8`, `2π × 2${p10(-5)}`)}&nbsp;m = 0.08&nbsp;m`], r: `${q("r")} = 0.08&nbsp;m = 8&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Two long parallel wires 20&nbsp;cm apart carry currents of 30&nbsp;A and 10&nbsp;A. Find the resultant magnetic induction at the midpoint between them if the currents are: a) in the same direction; b) in opposite directions.",
      cer: [{ l: `a) ${q("B")}`, u: U(-5, "T"), v: 4 }, { l: `b) ${q("B")}`, u: U(-5, "T"), v: 8 }], indiciu: "Between the wires, the fields of currents in the same direction are opposite, and the fields of currents in opposite directions point the same way.",
      rez: { seDa: [`${q("I1")} = 30&nbsp;A`, `${q("I2")} = 10&nbsp;A`, "d = 20&nbsp;cm"], si: [`${q("r")} = 0.1&nbsp;m (to each wire)`], pasi: [`${q("B")}<sub>1</sub> = ${fr(`4π${p10(-7)} × 30`, "2π × 0.1")}&nbsp;T = ${s("6", -5, "T")}; &nbsp; ${q("B")}<sub>2</sub> = ${fr(`4π${p10(-7)} × 10`, "2π × 0.1")}&nbsp;T = ${s("2", -5, "T")}`, `a) Currents in the same direction: at the midpoint the fields are opposite, ${q("B")} = ${q("B")}<sub>1</sub> − ${q("B")}<sub>2</sub> = ${s("4", -5, "T")}`, `b) Opposite directions: the fields point the same way, ${q("B")} = ${q("B")}<sub>1</sub> + ${q("B")}<sub>2</sub> = ${s("8", -5, "T")}`], r: `a) ${s("4", -5, "T")}; b) ${s("8", -5, "T")}` } }
  ]
};

/* ===================== 2.7 ===================== */
T["2-7"] = {
  intro: "The electric field acts on any charge, while the magnetic field acts only on moving ones. You will find out what forces act on charged particles in these fields and how to find the direction of the Lorentz force.",
  invata: [
    { t: "p", h: "Every field has a source: the gravitational field is created by bodies that have mass, the electrostatic field by charges at rest, and the magnetic field by electric currents and magnets. By the action on test bodies we can find out which field exists at a point in space." },
    { t: "def", titlu: "The electric force", h: `<p>A charge ${q("q")}, in an electric field of intensity ${q("E")}, is acted on by the force ${q("F")} = ${q("q")}${q("E")}. The electric field acts <b>on charges both at rest and in motion</b>, and the force <b>does not depend on the speed</b> of the charge.</p>` },
    { t: "p", h: `A moving charged particle forms an elementary electric current. The magnetic field acts on a wire carrying a current with the force ${q("F")} = ${q("B")}${q("I")}${q("l")}. This force is the sum of the forces acting on all the free electrons in the wire. Each moving particle is acted on by the force called the <span class="gl" data-d="The force with which the magnetic field acts on a moving charged particle.">Lorentz force</span>.` },
    { t: "def", titlu: "The Lorentz force", h: `<p>A particle with charge ${q("q")}, moving with speed ${q("v")} perpendicular to the lines of a uniform magnetic field of induction ${q("B")}, is acted on by the Lorentz force ${q("FL")} = ${q("q")}${q("v")}${q("B")}.</p><p>The magnetic field acts <b>only on moving charges</b>. If the particle is at rest or moves along the field lines, the Lorentz force is zero.</p>` },
    { t: "fbox", titlu: "of the Lorentz force", f: `${q("FL")} = ${q("q")} · ${q("v")} · ${q("B")}`, q: ["FL", "q", "v", "B"],
      forme: { v: `${q("v")} = ${fr(q("FL"), `${q("q")} · ${q("B")}`)}`, B: `${q("B")} = ${fr(q("FL"), `${q("q")} · ${q("v")}`)}` },
      nota: "The formula holds when the velocity is perpendicular to the magnetic field lines." },
    { t: "fig", id: "foto-palma", foto: "img/t27-mana.webp", alt: "The palm of a left hand, with the fingers stretched to the right and the thumb up", cap: "The left-hand rule for the Lorentz force. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 43.7, t: `Field lines ${q("B")}`, d: "The field points into the drawing (the × sign). The lines go into the palm of the left hand.", k: ["B"] },
        { x: 64.0, y: 79.4, t: `Palm of the left hand`, d: "It is placed so that the field lines go into the palm.", k: ["mana"] },
        { x: 88.5, y: 52.9, t: `Velocity ${q("v")}`, d: "The four outstretched fingers show the direction of the velocity of a positive charge. For an electron the fingers point opposite to the velocity.", k: ["v"] },
        { x: 55.1, y: 25.1, t: `Force ${q("FL")}`, d: "The thumb, held out at 90°, shows the direction of the Lorentz force.", k: ["F"] },
        { x: 94.9, y: 68.8, t: `Current ${q("I")}`, d: "The direction of the current is the direction in which positive charges move. So, for a wire in the field, the four fingers point along the current and the thumb shows the electromagnetic force.", k: ["I"] }
      ] },
    { t: "def", titlu: "The left-hand rule", h: "<p>The palm of the left hand is placed so that the magnetic field lines go into it and the four outstretched fingers show the direction of motion of the <b>positive charge</b>. Then the thumb, held out at 90°, shows the direction of the Lorentz force.</p><p>For a <b>negative</b> charge (an electron), the four fingers point <b>opposite</b> to the velocity.</p><p>The same rule applies to a <b>current-carrying wire</b>: the four fingers show the direction of the current and the thumb shows the direction of the electromagnetic force.</p>" },
    { t: "fig", id: "foto-proton", foto: "img/t27-proton.webp", alt: "The round pole of an electromagnet seen from above, with the semicircular path of a proton", cap: "A proton enters a uniform magnetic field, describes a semicircle and leaves the field. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 68.8, y: 74.1, t: `The uniform magnetic field`, d: "It is created between the poles of an electromagnet. Only the lower pole is shown. The field lines go into the drawing (the × sign).", k: ["camp"] },
        { x: 18.6, y: 24.9, t: `The path`, d: "Before the field the proton moves in a straight line. In the field it describes an arc of a circle (here a semicircle), then leaves the field and again moves in a straight line, in the opposite direction.", k: ["traj"] },
        { x: 56.5, y: 26, t: `The velocity`, d: "The velocity is tangent to the path. Its size does not change, only its direction.", k: ["v"] },
        { x: 24.2, y: 64.5, t: `The Lorentz force`, d: "It is always perpendicular to the velocity and points towards the centre of the circle. Check the direction with the left-hand rule.", k: ["F"] }
      ] },
    { t: "p", h: "The Lorentz force is always perpendicular to the velocity. So it neither increases nor decreases the particle's speed, but only changes its direction: in a uniform magnetic field, a particle entering perpendicular to the lines moves in a circle. In an electric field, on the other hand, the force can increase or decrease the particle's speed." },
    { t: "fig", id: "foto-fascicul", foto: "img/t27-fascicul.webp", alt: "A glass bulb between two large coils; inside it, a glowing circle of electrons seen almost edge-on", cap: "An electron beam moves in a circle in the magnetic field of two coils. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.1, y: 47.6, t: `The coils`, d: "The current in the two coils creates an almost uniform magnetic field between them.", k: ["bob"] },
        { x: 67.7, y: 31.7, t: `The field ${q("B")}`, d: "It points along the axis of the coils.", k: ["B"] },
        { x: 55.1, y: 56.9, t: `The electron beam`, d: "The electrons move in a circle in a plane perpendicular to the field; here the circle is seen almost edge-on. The thin gas in the bulb glows when electrons hit it, so we can see the path.", k: ["fas"] },
        { x: 44.6, y: 78.0, t: `The electron gun`, d: "A hot filament emits electrons and an electric field accelerates them. The magnetic field only bends their path.", k: ["tun"] }
      ] },
    { t: "sim", nume: "lorentz" },
    { t: "stop", q: "An electron moves to the right in a magnetic field pointing into the drawing. Which way does the Lorentz force point?",
      opt: ["Up", "Down", "To the right", "To the left"], c: 1,
      ex: "For a proton the thumb would point up. For an electron the four fingers point opposite to the velocity (to the left), and the thumb points down.",
      indiciu: "Apply the left-hand rule and remember that the electron is negative." },
    { t: "ist", img: "img/savant-lorentz.webp", sursa: "Photo: Nobel Foundation, 1902", titlu: "Hendrik Antoon Lorentz (1853–1928)", h: "Dutch physicist, Nobel Prize winner (1902). He created the electron theory of matter and derived the expression for the force acting on a moving charge in electric and magnetic fields." },
    { t: "exemplu", enunt: `An electron enters with a speed of ${s("2", 5, "m/s")} perpendicular to the lines of a uniform magnetic field with an induction of 0.5&nbsp;T. What force acts on it?`,
      seDa: [`${q("v")} = ${s("2", 5, "m/s")}`, `${q("B")} = 0.5&nbsp;T`, `${q("e")} = ${EL}`], si: ["the data are in SI units"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 2${p10(5)} × 0.5&nbsp;N = ${s("1.6", -14, "N")}`], r: `${q("FL")} = ${s("1.6", -14, "N")}` },
    { t: "exemplu", enunt: `A proton moves with a speed of ${s("5", 6, "m/s")} perpendicular to the lines of a magnetic field with an induction of 0.04&nbsp;T. What force acts on it? What intensity would an electric field need to act with the same force?`,
      seDa: [`${q("v")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0.04&nbsp;T`, `${q("e")} = ${EL}`], si: ["the data are in SI units"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 5${p10(6)} × 0.04&nbsp;N = ${s("3.2", -14, "N")}`, `${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")}, so ${q("E")} = ${q("v")}${q("B")} = 5${p10(6)} × 0.04&nbsp;N/C = ${s("2", 5, "N/C")}`], r: `${q("FL")} = ${s("3.2", -14, "N")}; ${q("E")} = ${s("2", 5, "N/C")}` },
    { t: "fig", id: "foto-accelerator", foto: "img/t27-accelerator.webp", alt: "A long, slightly curved tunnel with a row of blue cylindrical magnets", cap: "The tunnel of a particle accelerator. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 84.7, t: `The magnets`, d: "The Lorentz force bends the path of the particles and keeps them on a circle. The faster the particles, the stronger the field must be.", k: ["mag"] },
        { x: 46.1, y: 55.6, t: `The particle beam`, d: "It moves in a vacuum tube inside the magnets. The energy of the particles is increased by the electric field, not by the magnetic one.", k: ["fas"] },
        { x: 74.4, y: 74.1, t: `The tunnel`, d: "The largest accelerator, the LHC at CERN, has a circular tunnel about 27 km long.", k: ["tun"] }
      ] },
    { t: "fig", id: "foto-tub", foto: "img/t27-tub.webp", alt: "A picture tube removed from a television, with a narrow neck, copper coils and a wide screen", cap: "The cathode-ray tube of an old television: the magnetic field deflects the electron beam. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27.2, y: 62.2, t: `The electron gun`, d: "A hot cathode emits electrons, which the electric field accelerates towards the screen.", k: ["tun"] },
        { x: 40.2, y: 29.1, t: `The deflection coils`, d: "They create a magnetic field perpendicular to the beam. The Lorentz force deflects the electrons.", k: ["bob"] },
        { x: 59.5, y: 43.7, t: `The electron beam`, d: "Without the field it would go straight (dashed line). After passing through the field of the coils, it goes straight in another direction.", k: ["fas"] },
        { x: 78.1, y: 39.7, t: `The screen`, d: "It glows at the point hit by the electrons. The current in the coils changes quickly, and the beam draws the picture line by line.", k: ["ecr"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "The Lorentz force is used in particle accelerators, where powerful magnets keep the particles on circular paths, in mass spectrographs, which separate atoms by mass, and in old cathode-ray-tube televisions, where a magnetic field deflected the electron beam across the screen. It also explains the polar lights, which you will learn about in the next topic." },
    { t: "ret", titlu: "Remember", h: `<p>The electric field acts on charges at rest and in motion: ${q("F")} = ${q("q")}${q("E")}, the force does not depend on the speed. The magnetic field acts only on moving charges: ${q("FL")} = ${q("q")}${q("v")}${q("B")}, the force depends on the size and direction of the velocity.</p><p>The direction of the Lorentz force is found with the left-hand rule. It is perpendicular to the velocity and changes only the direction of motion.</p>` },
    { t: "marimi", lista: ["FL", "F", "q", "e", "v", "B", "E"] },
    { t: "concepte", lista: ["Lorentz force", "left-hand rule", "electric force", "moving charges", "elementary electric current"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which charges does the magnetic field act on?", opt: ["On all charges", "Only on charges at rest", "Only on moving charges", "Only on positive charges"], c: 2, ex: "The magnetic field acts only on moving charges (that do not move along the lines)." },
    { id: "q2", tip: "unic", text: "The particle's speed has doubled. How has the Lorentz force changed?", opt: ["It has doubled", "It is 4 times greater", "It has not changed", "It has halved"], c: 0, ex: "F = qvB is directly proportional to v." },
    { id: "q3", tip: "af", text: "The Lorentz force increases the particle's speed.", c: false, ex: "False. It is perpendicular to the velocity and changes only the direction of motion." },
    { id: "q4", tip: "af", text: "The electric field acts on a charge at rest.", c: true, ex: "True: F = qE does not depend on the speed." },
    { id: "q5", tip: "unic", text: "Which rule gives the direction of the Lorentz force?", opt: ["The right-hand rule", "The left-hand rule", "The parallelogram rule", "The corkscrew rule"], c: 1, ex: "The left-hand rule." },
    { id: "q6", tip: "mult", text: "What does the size of the Lorentz force depend on?", opt: ["On the particle's charge", "On its speed", "On the magnetic induction", "On the particle's mass"], c: [0, 1, 2], ex: "F = qvB does not contain the mass." },
    { id: "q7", tip: "comp", text: `A proton moves with a speed of ${s("1", 6, "m/s")} perpendicular to the lines of a field with B = 1&nbsp;T. The Lorentz force is ___ ${p10(-13)} N.`, num: true, c: [1.6], ex: `F = 1.6${p10(-19)} × 10<sup>6</sup> × 1&nbsp;N = ${s("1.6", -13, "N")}.` },
    { id: "q8", tip: "unic", text: "A charged particle moves along the lines of a uniform magnetic field. What is the Lorentz force?", opt: ["qvB", "Zero", "qE", "2qvB"], c: 1, ex: "When the velocity is parallel to the field lines, the Lorentz force is zero." },
    { id: "q9", tip: "unic", text: "What path does a particle follow when it enters perpendicular to the lines of a uniform magnetic field?", opt: ["A straight line", "A parabola", "A circle", "A zigzag"], c: 2, ex: "A force perpendicular to the velocity bends the path into a circle." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `A proton moves with a speed of ${s("3", 6, "m/s")} perpendicular to the lines of a magnetic field with an induction of 0.2&nbsp;T. Find the Lorentz force.`,
      cer: [{ l: q("FL"), u: U(-14, "N"), v: 9.6 }], indiciu: "F = evB.",
      rez: { seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("B")} = 0.2&nbsp;T`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 3${p10(6)} × 0.2&nbsp;N = ${s("9.6", -14, "N")}`], r: `${q("FL")} = ${s("9.6", -14, "N")}` } },
    { id: "p2", nivel: 1, text: `What force acts on an electron in an electric field of intensity ${s("5", 3, "N/C")}?`,
      cer: [{ l: q("F"), u: U(-16, "N"), v: 8 }], indiciu: "F = eE.",
      rez: { seDa: [`${q("E")} = ${s("5", 3, "N/C")}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("F")} = ${q("e")}${q("E")} = 1.6${p10(-19)} × 5${p10(3)}&nbsp;N = ${s("8", -16, "N")}`], r: `${q("F")} = ${s("8", -16, "N")}` } },
    { id: "p3", nivel: 2, text: `A proton with a kinetic energy of ${s("8", -17, "J")} enters perpendicular to the lines of a magnetic field with an induction of 1&nbsp;T. The mass of the proton is ${s("1.67", -27, "kg")}. Find the proton's speed and the Lorentz force.`,
      cer: [{ l: q("v"), u: U(5, "m/s"), v: 3.095 }, { l: q("FL"), u: U(-14, "N"), v: 4.952 }], indiciu: "Find the speed from E<sub>c</sub> = mv²/2.",
      rez: { seDa: [`E<sub>c</sub> = ${s("8", -17, "J")}`, `${q("B")} = 1&nbsp;T`, `${q("m")} = ${s("1.67", -27, "kg")}`], si: ["the data are in SI units"], pasi: [`${q("v")} = ${rad(fr("2E<sub>c</sub>", q("m")))} = ${rad(fr(`2 × 8${p10(-17)}`, `1.67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3.1", 5, "m/s")}`, `${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 3.1${p10(5)} × 1&nbsp;N ≈ ${s("4.95", -14, "N")}`], r: `${q("v")} ≈ ${s("3.1", 5, "m/s")}; ${q("FL")} ≈ ${s("4.95", -14, "N")}` } },
    { id: "p4", nivel: 2, text: `A proton moving with a speed of ${s("2", 6, "m/s")} perpendicular to the magnetic field lines is acted on by a force of ${s("3.2", -14, "N")}. Find the induction of the field.`,
      cer: [{ l: q("B"), u: "T", v: 0.1 }], indiciu: "B = F/(ev).",
      rez: { seDa: [`${q("v")} = ${s("2", 6, "m/s")}`, `${q("FL")} = ${s("3.2", -14, "N")}`], si: ["the data are in SI units"], pasi: [`${q("B")} = ${fr(q("FL"), `${q("e")}${q("v")}`)} = ${fr(`3.2${p10(-14)}`, `1.6${p10(-19)} × 2${p10(6)}`)}&nbsp;T = 0.1&nbsp;T`], r: `${q("B")} = 0.1&nbsp;T` } },
    { id: "p5", nivel: 2, text: `A proton enters with a speed of 2000&nbsp;km/s perpendicular to the magnetic field lines. What is the induction of the field if the magnetic force equals the force that an electric field of intensity ${s("4.5", 4, "N/C")}?`,
      cer: [{ l: q("B"), u: U(-2, "T"), v: 2.25 }], indiciu: "Set the forces equal: evB = eE.",
      rez: { seDa: [`${q("v")} = 2000&nbsp;km/s`, `${q("E")} = ${s("4.5", 4, "N/C")}`], si: [`${q("v")} = ${s("2", 6, "m/s")}`], pasi: [`${q("e")}${q("v")}${q("B")} = ${q("e")}${q("E")} &nbsp;⇒&nbsp; ${q("B")} = ${fr(q("E"), q("v"))}`, `${q("B")} = ${fr(`4.5${p10(4)}`, `2${p10(6)}`)}&nbsp;T = ${s("2.25", -2, "T")}`], r: `${q("B")} = ${s("2.25", -2, "T")} = 22.5&nbsp;mT` } },
    { id: "p6", nivel: 3, text: `A negatively charged particle enters with a speed of ${s("1", 7, "m/s")} perpendicular to the lines of a magnetic field of induction ${s("2", -3, "T")}. The field acts on it with a force of ${s("3.2", -15, "N")}, and its kinetic energy is ${s("4.5", -17, "J")}. Find the charge and the mass of the particle. What particle is it?`,
      cer: [{ l: `|${q("q")}|`, u: U(-19, "C"), v: 1.6 }, { l: q("m"), u: U(-31, "kg"), v: 9 }], indiciu: "|q| = F/(vB); m = 2E<sub>c</sub>/v².",
      rez: { seDa: [`${q("v")} = ${s("1", 7, "m/s")}`, `${q("B")} = ${s("2", -3, "T")}`, `${q("FL")} = ${s("3.2", -15, "N")}`, `E<sub>c</sub> = ${s("4.5", -17, "J")}`], si: ["the data are in SI units"], pasi: [`|${q("q")}| = ${fr(q("FL"), `${q("v")}${q("B")}`)} = ${fr(`3.2${p10(-15)}`, `10<sup>7</sup> × 2${p10(-3)}`)}&nbsp;C = ${s("1.6", -19, "C")}`, `${q("m")} = ${fr("2E<sub>c</sub>", `${q("v")}<sup>2</sup>`)} = ${fr(`2 × 4.5${p10(-17)}`, `(10<sup>7</sup>)<sup>2</sup>`)}&nbsp;kg = ${s("9", -31, "kg")}`], r: `|${q("q")}| = ${s("1.6", -19, "C")}; ${q("m")} = ${s("9", -31, "kg")}: it is an electron` } }
  ]
};

/* ===================== 2.8 ===================== */
T["2-8"] = {
  intro: "The compass needle always points north, and coloured lights sometimes appear in the sky of the far north. Both phenomena are linked to the Earth's magnetic field. You will find out where this field comes from and how it protects us from particles coming from the Sun.",
  invata: [
    { t: "p", h: "The Earth is about 150 million kilometres from the Sun and moves round it at about 30&nbsp;km/s, completing its orbit in about 365 days. We distinguish four shells of the Earth: the <b>lithosphere</b>, the <b>hydrosphere</b>, the <b>atmosphere</b> and the <b>biosphere</b>. Inside the planet are the crust, the mantle, the liquid core and the solid core." },
    { t: "p", h: "The Earth's liquid core conducts electric current well. As the Earth turns on its axis, the cores form a kind of huge electric dynamo, which creates the planet's magnetic field. The field is not constant: its size and direction slowly change over time." },
    { t: "fig", id: "foto-structura", foto: "img/t28-structura.webp", alt: "The Earth with a part cut away, showing the crust, the mantle, the liquid core and the solid core", cap: "The interior of the Earth. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 28.3, y: 33.1, t: "The crust", d: "The solid outer shell. It is very thin: on average a few tens of kilometres under the continents and less under the oceans.", k: ["scoarta"] },
        { x: 64.7, y: 33.1, t: "The mantle", d: "The largest layer by volume, made of hot rock.", k: ["manta"] },
        { x: 57.3, y: 39.7, t: "The liquid core", d: "It is mostly molten iron, which conducts electricity well. Its motion creates the Earth's magnetic field.", k: ["lichid"] },
        { x: 51.3, y: 46.3, t: "The solid core", d: "It lies at the centre. It is mostly iron and stays solid because of the enormous pressure, although it is very hot.", k: ["solid"] }
      ] },
    { t: "ist", img: "img/savant-gilbert.webp", sursa: "Coloured engraving", titlu: "William Gilbert (1544–1603)", h: "Physician at the royal court of England. In his book “On the Magnet” (1600) he described about 600 experiments with magnets and compared the behaviour of a compass needle near a magnetised sphere with the behaviour of a compass on the Earth. His conclusion: the Earth is a huge magnet." },
    { t: "fig", id: "foto-gilbert", foto: "img/t28-gilbert.webp", alt: "A black magnetite sphere on a wooden stand, surrounded by small compasses, next to a candle and old sheets", cap: "Gilbert's experiment: magnetic needles around a magnetised sphere. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 44.6, y: 55.6, t: "The magnetised sphere", d: "Gilbert carved a sphere from magnetite, a naturally magnetic mineral, and used it as a model of the Earth.", k: ["sf"] },
        { x: 74.4, y: 43.7, t: "The magnetic needles", d: "Each needle lines up along the field lines of the sphere. At the “equator” the needles are parallel to the axis of the sphere, and near the poles they tilt towards it. A magnetic needle behaves in the same way on the Earth.", k: ["ac"] },
        { x: 55.1, y: 34.9, t: "The poles of the sphere", d: "The north pole of the needles (red) is attracted by the south pole of the sphere.", k: ["pol"] }
      ] },
    { t: "fig", id: "foto-poli", foto: "img/t28-cer.webp", alt: "The Earth is a huge magnet: the magnetic south pole lies near the geographic north pole", cap: "The Earth's magnetic and geographic poles do not coincide. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 84.1, y: 50.0, t: "Magnetic field lines", d: "They look like the field lines of a bar magnet. The compass needle lines up along them.", k: ["linii"] },
        { x: 47.6, y: 79.4, t: "Geographic poles", d: "The points through which the Earth's axis of rotation passes.", k: ["geo"] },
        { x: 55.1, y: 39.7, t: "Magnetic poles", d: "Near the geographic North Pole lies the magnetic south pole. That is why the north pole of the compass needle, attracted by it, points north. The bar magnet is only a model: there is no such magnet inside the Earth.", k: ["mag"] }
      ] },
    { t: "fig", id: "foto-busola", foto: "img/t28-busola.webp", alt: "A brass compass on a moss-covered rock in a forest", cap: "A compass in nature: the needle lines up along the Earth's magnetic field. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 65.5, y: 43.7, t: "The north pole of the needle", d: "The red end points north because it is attracted by the Earth's magnetic south pole, which lies near the geographic North Pole.", k: ["N"] },
        { x: 34.7, y: 58.2, t: "The south pole of the needle", d: "The white end points south.", k: ["S"] },
        { x: 71.4, y: 26.5, t: "The north direction", d: "The compass shows magnetic north, which differs slightly from geographic north. Hold the compass level and away from iron objects, magnets and your phone.", k: ["nord"] }
      ] },
    { t: "def", titlu: "The Earth's magnetic field", h: `<p>The Earth is a huge magnet. The <b>magnetic south pole</b> is near the geographic North Pole, and the <b>magnetic north pole</b> near the geographic South Pole. The magnetic poles do not coincide with the geographic ones and slowly move.</p><p>At the Earth's surface the magnetic induction is about ${s("5", -5, "T")} and decreases with distance from the planet.</p>` },
    { t: "def", titlu: "The magnetosphere and the solar wind", h: "<p>The Earth's magnetic field forms a shell around the planet called the <b>magnetosphere</b>. Together with the ionosphere (the highest layer of the atmosphere, up to 1300&nbsp;km), it protects us from the <b>solar wind</b>: the stream of charged particles (protons and electrons) given off by the Sun, especially during solar flares.</p><p>The particles of the solar wind move at speeds of 400–1000&nbsp;km/s and reach the Earth 1–2 days after a flare. When they reach the Earth's magnetic field, they change its features: <b>magnetic storms</b> occur.</p>" },
    { t: "fig", id: "foto-soare", foto: "img/t28-soare.webp", alt: "The edge of the Sun with a huge eruption of plasma to the right", cap: "A solar eruption throws charged particles into space. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.8, y: 52.9, t: "Active regions", d: "Here the Sun's magnetic field is very strong.", k: ["pete"] },
        { x: 49.1, y: 43.7, t: "The eruption", d: "Plasma is thrown into space at enormous speeds.", k: ["er"] },
        { x: 78.9, y: 33.1, t: "The solar wind", d: "It is made mostly of protons and electrons. The particles reach the Earth in a few days.", k: ["vant"] }
      ] },
    { t: "fig", id: "foto-magnetosfera", foto: "img/t28-cer.webp", alt: "The solar wind squeezes the Earth's magnetic field on the Sun's side; the radiation belts surround the Earth", cap: "The Earth's magnetosphere and the radiation belts (diagram; distances not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19.8, y: 26.5, t: "The solar wind", d: "Charged particles given off by the Sun, at speeds of hundreds of kilometres per second.", k: ["vant"] },
        { x: 31.2, y: 74.1, t: "The edge of the magnetosphere", d: "On the Sun's side the solar wind squeezes the Earth's magnetic field; most particles go round it.", k: ["front"] },
        { x: 80.4, y: 50.0, t: "Field lines", d: "On the side away from the Sun the field is stretched into a long “tail”.", k: ["linii"] },
        { x: 59.5, y: 63.5, t: "The radiation belts", d: "Charged particles trapped by the field form the inner belt (500–5000&nbsp;km, orange) and the outer belt (6000–30 000&nbsp;km, green).", k: ["cent"] },
        { x: 47.6, y: 35.7, t: "The polar lights", d: "Particles that come in along the field lines reach the atmosphere near the poles.", k: ["aur"] }
      ] },
    { t: "p", h: "Charged particles that enter the Earth's magnetic field are deflected by the Lorentz force. Most of them go round the planet, and some are trapped and form the <b>radiation belts</b>: the inner belt, between 500 and 5000&nbsp;km, and the outer belt, between 6000 and 30 000&nbsp;km above the surface." },
    { t: "sim", nume: "magnetosfera" },
    { t: "def", titlu: "The polar lights", h: "<p>The particles of the solar wind, guided by the magnetic field lines, enter the atmosphere near the poles. Colliding with the atoms and molecules of the ionosphere, they put them into an excited state, and these give off light. Red, blue or yellow-green bands appear in the night sky: the <b>polar lights</b>.</p><p>The northern lights are seen between 60° and 80° north latitude, and the southern lights between 60° and 80° south latitude.</p>" },
    { t: "fig", id: "foto-aurora", foto: "img/t28-aurora.webp", alt: "Green and red auroras in the night sky over snowy mountains and a lake", cap: "The polar lights over a mountain lake. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 43.7, t: "Green light", d: "It is emitted by oxygen at heights of about 100–150 km.", k: ["verde"] },
        { x: 55.1, y: 11.9, t: "Red light", d: "It is also emitted by oxygen, but higher up, above 200 km.", k: ["rosu"] },
        { x: 84.1, y: 26.5, t: "The rays", d: "The bright streaks follow the lines of the Earth's magnetic field.", k: ["linii"] }
      ] },
    { t: "fig", id: "foto-oval", foto: "img/t28-oval.webp", alt: "The Earth at night seen from orbit, with a green ring of aurora", cap: "Seen from space, the northern lights form a ring around the magnetic pole. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 61.0, y: 68.8, t: "The auroral ring", d: "The particles come down along the field lines, which enter the atmosphere in a ring around the magnetic pole. That is why the aurora is rarely seen far from the poles.", k: ["ov"] },
        { x: 87.8, y: 42.3, t: "The atmosphere", d: "It appears as a thin blue layer at the edge of the Earth.", k: ["atm"] },
        { x: 56.5, y: 49.2, t: "The polar region", d: "Inside the ring, auroras are fainter and rarer.", k: ["pol"] }
      ] },
    { t: "stop", q: "Why are the polar lights seen mostly near the poles and not at the equator?",
      opt: ["Because it is colder at the poles", "Because the magnetic field lines guide the particles towards the polar regions", "Because the Sun shines more strongly at the poles", "Because there is no atmosphere at the equator"], c: 1,
      ex: "Charged particles move along the magnetic field lines, which come down to the Earth in the polar regions.",
      indiciu: "Think about where the Earth's magnetic field lines lead." },
    { t: "exemplu", enunt: "The particles of the solar wind move at 1000&nbsp;km/s. How long do they take to travel from the Sun to the Earth (150 000 000&nbsp;km)?",
      seDa: [`${q("v")} = 1000&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: [`${q("v")} = ${s("1", 6, "m/s")}`, `${q("r")} = ${s("1.5", 11, "m")}`],
      pasi: [`${q("t")} = ${fr(q("r"), q("v"))} = ${fr(`1.5${p10(11)}&nbsp;m`, `10<sup>6</sup>&nbsp;m/s`)} = ${s("1.5", 5, "s")} ≈ 41.7&nbsp;h`], r: `${q("t")} ≈ 41.7&nbsp;h, that is almost 2 days` },
    { t: "exemplu", enunt: `A proton of the solar wind moves with a speed of ${s("4", 5, "m/s")} perpendicular to the lines of the Earth's magnetic field, where B = ${s("5", -5, "T")}. What force acts on it?`,
      seDa: [`${q("v")} = ${s("4", 5, "m/s")}`, `${q("B")} = ${s("5", -5, "T")}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 4${p10(5)} × 5${p10(-5)}&nbsp;N = ${s("3.2", -18, "N")}`], r: `${q("FL")} = ${s("3.2", -18, "N")}` },
    { t: "ext", titlu: "For the curious", h: "Volcanic rocks keep the direction of the magnetic field from the moment they cooled. From them geologists learned that the Earth's magnetic poles have swapped places many times in the last millions of years. Some migratory birds and sea turtles find their way by the Earth's magnetic field." },
    { t: "ret", titlu: "Remember", h: `<p>The Earth is a huge magnet: near the geographic North Pole lies the magnetic south pole. The magnetic field is created by the motion of the liquid core; at the surface ${q("B")} ≈ ${s("5", -5, "T")}.</p><p>The magnetosphere protects us from the solar wind. Trapped particles form the radiation belts, and those that reach the poles produce the polar lights. A strong solar wind produces magnetic storms.</p>` },
    { t: "marimi", lista: ["B", "v", "FL"] },
    { t: "concepte", lista: ["Earth's magnetic field", "magnetic south pole", "magnetosphere", "solar wind", "radiation belts", "magnetic storms", "polar lights"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which magnetic pole is near the geographic North Pole?", opt: ["The magnetic north pole", "The magnetic south pole", "Neither", "Both poles"], c: 1, ex: "The magnetic south pole; it attracts the north pole of the compass needle." },
    { id: "q2", tip: "unic", text: "What is the approximate magnetic induction of the Earth's field at the surface?", opt: ["5&nbsp;T", `${s("5", -5, "T")}`, `${s("5", 5, "T")}`, "0.5&nbsp;T"], c: 1, ex: `B ≈ ${s("5", -5, "T")}: a weak field, but enough to turn the compass needle.` },
    { id: "q3", tip: "af", text: "The magnetosphere protects us from the solar wind.", c: true, ex: "True: the magnetic field deflects the charged particles coming from the Sun." },
    { id: "q4", tip: "af", text: "The polar lights are seen most often at the equator.", c: false, ex: "False: they appear between 60° and 80° latitude, near the poles." },
    { id: "q5", tip: "unic", text: "What is the solar wind made of?", opt: ["Air molecules", "Charged particles: protons and electrons", "Cosmic dust", "Water vapour"], c: 1, ex: "The solar wind is a stream of charged particles given off by the Sun." },
    { id: "q6", tip: "mult", text: "Tick the shells of the Earth.", opt: ["Lithosphere", "Hydrosphere", "Atmosphere", "Biosphere", "Heliosphere"], c: [0, 1, 2, 3], ex: "The four shells are the lithosphere, the hydrosphere, the atmosphere and the biosphere." },
    { id: "q7", tip: "comp", text: "The inner radiation belt stretches from 500&nbsp;km up to ___ km above the Earth's surface.", num: true, c: [5000], ex: "Inner belt: 500–5000&nbsp;km; outer belt: 6000–30 000&nbsp;km." },
    { id: "q8", tip: "unic", text: "What are magnetic storms?", opt: ["Thunderstorms with strong lightning", "Changes in the Earth's magnetic field caused by a strong solar wind", "Very strong winds at the poles", "A change in the position of the geographic poles"], c: 1, ex: "Magnetic storms occur when the particles of a strong solar wind change the features of the Earth's magnetic field." },
    { id: "q9", tip: "unic", text: "How long does the cycle of solar activity last on average?", opt: ["1 year", "11 years", "30 years", "100 years"], c: 1, ex: "The number of sunspots and flares changes periodically, on average once every 11 years." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The particles of the solar wind move at 500&nbsp;km/s. How long do they take to cover the Sun–Earth distance (150 000 000&nbsp;km)? Give the time in seconds and in hours.",
      cer: [{ l: q("t"), u: U(5, "s"), v: 3 }, { l: q("t"), u: "h", v: 83.33 }], indiciu: "t = r/v; 1&nbsp;h = 3600&nbsp;s.",
      rez: { seDa: [`${q("v")} = 500&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: ["kilometres can be used: the units cancel"], pasi: [`${q("t")} = ${fr(q("r"), q("v"))} = ${fr("150 000 000&nbsp;km", "500&nbsp;km/s")} = 300 000&nbsp;s = ${s("3", 5, "s")}`, `${q("t")} = ${fr("300 000", "3600")}&nbsp;h ≈ 83.3&nbsp;h`], r: `${s("3", 5, "s")} ≈ 83.3&nbsp;h (almost 3.5 days)` } },
    { id: "p2", nivel: 1, text: `An electron moves with a speed of ${s("5", 5, "m/s")} perpendicular to the lines of the Earth's magnetic field (B = ${s("5", -5, "T")}). What force acts on it?`,
      cer: [{ l: q("FL"), u: U(-18, "N"), v: 4 }], indiciu: "F = evB.",
      rez: { seDa: [`${q("v")} = ${s("5", 5, "m/s")}`, `${q("B")} = ${s("5", -5, "T")}`], si: ["the data are in SI units"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 5${p10(5)} × 5${p10(-5)}&nbsp;N = ${s("4", -18, "N")}`], r: `${q("FL")} = ${s("4", -18, "N")}` } },
    { id: "p3", nivel: 2, text: `A proton of the solar wind moves with a speed of ${s("6", 5, "m/s")} perpendicular to the lines of a magnetic field of induction ${s("3", -5, "T")}. Compare the Lorentz force with the Earth's attractive force on the proton (m = ${s("1.67", -27, "kg")}, g = 9.8&nbsp;N/kg).`,
      cer: [{ l: q("FL"), u: U(-18, "N"), v: 2.88 }, { l: `${q("F")}<sub>g</sub>`, u: U(-26, "N"), v: 1.637 }], indiciu: "F = evB; F<sub>g</sub> = mg.",
      rez: { seDa: [`${q("v")} = ${s("6", 5, "m/s")}`, `${q("B")} = ${s("3", -5, "T")}`, `${q("m")} = ${s("1.67", -27, "kg")}`], si: ["the data are in SI units"], pasi: [`${q("FL")} = 1.6${p10(-19)} × 6${p10(5)} × 3${p10(-5)}&nbsp;N = ${s("2.88", -18, "N")}`, `${q("F")}<sub>g</sub> = ${q("m")}${q("g")} = 1.67${p10(-27)} × 9.8&nbsp;N ≈ ${s("1.64", -26, "N")}`], r: `${s("2.88", -18, "N")} and ${s("1.64", -26, "N")}: the Lorentz force is about 10<sup>8</sup> times greater` } },
    { id: "p4", nivel: 2, text: `A satellite of mass 1000&nbsp;kg flies at a height of 400&nbsp;km, below the inner radiation belt. Find the intensity of the gravitational field at this height and the force with which the Earth attracts the satellite. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("Gam"), u: "N/kg", v: 8.655 }, { l: q("F"), u: "N", v: 8655 }], indiciu: "r = R + h; Γ = γM/r².",
      rez: { seDa: [`${q("m")} = 1000&nbsp;kg`, `${q("h")} = 400&nbsp;km`], si: [`${q("r")} = 6800&nbsp;km = ${s("6.8", 6, "m")}`], pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`6.8${p10(6)}`))}&nbsp;N/kg ≈ 8.65&nbsp;N/kg`, `${q("F")} = ${q("m")}${q("Gam")} = 1000&nbsp;kg × 8.65&nbsp;N/kg ≈ 8650&nbsp;N`], r: `${q("Gam")} ≈ 8.65&nbsp;N/kg; ${q("F")} ≈ 8650&nbsp;N` } },
    { id: "p5", nivel: 2, text: "The speeds of solar-wind particles range from 400&nbsp;km/s to 1000&nbsp;km/s. Find, in days, the longest and the shortest time the particles take to travel from the Sun to the Earth (150 000 000&nbsp;km).",
      cer: [{ l: `${q("t")}<sub>max</sub>`, u: "days", v: 4.34 }, { l: `${q("t")}<sub>min</sub>`, u: "days", v: 1.736 }], indiciu: "1 day = 86 400&nbsp;s.",
      rez: { seDa: [`${q("v")}<sub>1</sub> = 400&nbsp;km/s`, `${q("v")}<sub>2</sub> = 1000&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: ["1 day = 24 × 3600&nbsp;s = 86 400&nbsp;s"], pasi: [`${q("t")}<sub>max</sub> = ${fr("150 000 000&nbsp;km", "400&nbsp;km/s")} = 375 000&nbsp;s ≈ 4.34&nbsp;days`, `${q("t")}<sub>min</sub> = ${fr("150 000 000&nbsp;km", "1000&nbsp;km/s")} = 150 000&nbsp;s ≈ 1.74&nbsp;days`], r: "between 1.74 and 4.34 days" } },
    { id: "p6", nivel: 3, text: `The top of the inner radiation belt is 5000&nbsp;km and that of the outer belt 30 000&nbsp;km above the Earth's surface. How many times smaller is the intensity of the gravitational field at the edge of the outer belt than at the edge of the inner belt? What is it at 30 000&nbsp;km? (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: "ratio", u: "times", v: 10.2 }, { l: q("Gam"), u: "N/kg", v: 0.302 }], indiciu: "The ratio of the intensities equals the square of the ratio of the distances to the centre.",
      rez: { seDa: [`${q("h")}<sub>1</sub> = 5000&nbsp;km`, `${q("h")}<sub>2</sub> = 30 000&nbsp;km`, `${q("R")} = 6400&nbsp;km`], si: [`${q("r")}<sub>1</sub> = 11 400&nbsp;km; ${q("r")}<sub>2</sub> = 36 400&nbsp;km = ${s("3.64", 7, "m")}`], pasi: [`${fr(`${q("Gam")}<sub>1</sub>`, `${q("Gam")}<sub>2</sub>`)} = ${fr(`${q("r")}<sub>2</sub><sup>2</sup>`, `${q("r")}<sub>1</sub><sup>2</sup>`)} = ${pa(fr("36 400", "11 400"))} ≈ 10.2`, `${q("Gam")}<sub>2</sub> = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`3.64${p10(7)}`))}&nbsp;N/kg ≈ 0.30&nbsp;N/kg`], r: "about 10.2 times; ≈ 0.30&nbsp;N/kg" } }
  ]
};

/* ===================== 2.9 ===================== */
T["2-9"] = {
  intro: "So far we have studied fields that do not change with time. What happens when the magnetic or the electric field changes? You will find out how the two fields create each other and what the electromagnetic field is.",
  invata: [
    { t: "p", h: `If both an electric and a magnetic field exist at a point, a moving charge is acted on by the total force ${q("F")} = ${q("F")}<sub>el</sub> + ${q("F")}<sub>M</sub>, where ${q("F")}<sub>el</sub> = ${q("q")}${q("E")} and ${q("F")}<sub>M</sub> = ${q("q")}${q("v")}${q("B")}. This total force is also sometimes called the Lorentz force. Next we study fields that <b>change with time</b>.` },
    { t: "p", h: "A wire is connected to a battery through a switch, and next to it is another wire closed through a milliammeter. When the switch is closed, the current in the first wire grows from zero to its final value, and with it the magnetic field around grows too. While the field is growing, an <b>induced current</b> appears in the second wire. When the current becomes steady, the induced current disappears. When the circuit is opened it appears again, but in the opposite direction." },
    { t: "fig", id: "circuite", cap: "Two neighbouring circuits, step by step. Use the arrows.", pasi: [
        { t: "The switch is open. No current flows in the first circuit and the needle shows zero.", on: ["des", "a0"], ascunde: ["inc", "i1", "ip", "im", "ap", "am"] },
        { t: "The switch has just been closed. The current I₁ grows, and the magnetic field grows with it. An <b>induced current</b> I₂ appears in the second circuit and the needle deflects.", on: ["inc", "i1", "ip", "ap"], ascunde: ["des", "im", "a0", "am"] },
        { t: "The current I₁ has become constant, so the magnetic field is constant too. The induced current has disappeared and the needle has returned to zero.", on: ["inc", "i1", "a0"], ascunde: ["des", "ip", "im", "ap", "am"] },
        { t: "The switch has just been opened. The magnetic field decreases and the induced current appears again, but <b>in the opposite direction</b>.", on: ["des", "im", "am"], ascunde: ["inc", "i1", "ip", "a0", "ap"] }
      ] },
    { t: "def", titlu: "A changing magnetic field creates an electric field", h: "<p>A steady magnetic field does not act on charges at rest. If the electrons in the wire nevertheless start to move, an electric field must be acting on them. The conclusion: <b>a changing magnetic field produces an electric field</b>, whose lines are <b>closed</b>.</p>" },
    { t: "fig", id: "foto-magnet", foto: "img/t29-magnet.webp", alt: "A copper coil on a transparent tube, a bar magnet half inserted into the tube and a galvanometer", cap: "A moving magnet induces a current in the coil. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 68.8, y: 50.3, t: "The magnet", d: "When it moves towards the coil, the magnetic field inside the coil grows. When it moves away, the field decreases.", k: ["mag"] },
        { x: 26.4, y: 71.4, t: "The coil", d: "The changing magnetic field creates an electric field, which sets the electrons in the turns in motion: an induced current appears.", k: ["bob"] },
        { x: 71.4, y: 31.7, t: "The galvanometer", d: "The needle deflects only while the magnet moves. If the magnet is at rest, even inside the coil, the needle shows zero.", k: ["gal"] }
      ] },
    { t: "sim", nume: "inductie" },
    { t: "fig", id: "foto-maxwell", foto: "img/t29-fond.webp", alt: "On the left, a growing magnetic field surrounded by a closed electric field line; on the right, a growing electric field surrounded by a magnetic field line", cap: "Changing fields create each other. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 6.0, y: 31.7, t: "Changing B → electric field", d: "When the magnetic induction grows, an electric field with closed lines appears around the magnetic field lines.", k: ["be"] },
        { x: 53.7, y: 31.7, t: "Changing E → magnetic field", d: "When the electric field intensity grows (for example between the plates of a capacitor being charged), a magnetic field appears around its lines.", k: ["eb"] }
      ] },
    { t: "p", h: "Two plates with charges +q and −q are connected in a circuit through a switch. When the circuit is closed, a current flows through the wires and a magnetic field appears around them. Between the plates no charges move; only the electric field changes there. Even so, a magnetic field appears there too." },
    { t: "def", titlu: "A changing electric field creates a magnetic field", h: "<p>A magnetic field is created both by an electric current and by a <b>changing electric field</b>. The faster the producing field changes, the stronger the produced field.</p>" },
    { t: "def", titlu: "The electromagnetic field", h: "<p>The <b>electromagnetic field</b> is the form of existence of matter through which the electric and magnetic fields that change in time and space interact.</p><p>The electromagnetic field has a <b>relative character</b>: for an observer at rest relative to a charge there is only an electric field, while for an observer relative to whom the charge moves there is also a magnetic field.</p>" },
    { t: "ist", img: "img/savant-maxwell.webp", sursa: "After an engraving by G. J. Stodart, 1881", titlu: "James Clerk Maxwell (1831–1879)", h: "Scottish physicist. Building on the experiments of Ørsted, Ampère and Faraday, in the 1860s he created the theory of the electromagnetic field. It followed from it that this field travels through space at the speed of light, and that light itself is an electromagnetic wave." },
    { t: "ret", titlu: "Maxwell's principles", h: "<p>1. There is always an electric field around electric charges.</p><p>2. Around moving electric charges there is both an electric and a magnetic field.</p><p>3. A change of the electric field at a point in space makes a magnetic field appear around that point.</p><p>4. A change of the magnetic field at a point in space makes an electric field appear, whose lines are closed.</p>" },
    { t: "stop", q: "A magnet lies at rest inside a coil connected to a galvanometer. What does the galvanometer show?",
      opt: ["A steady current", "Zero: the magnetic field does not change", "A growing current", "It depends on the pole of the magnet"], c: 1,
      ex: "The induced current appears only while the magnetic field in the coil changes, that is, only when the magnet moves.",
      indiciu: "What must happen to the magnetic field for an electric field to appear?" },
    { t: "fig", id: "foto-unda", foto: "img/t29-fond.webp", alt: "The electromagnetic wave: the vectors E and B are perpendicular to each other and to the direction of travel", cap: "The electromagnetic wave: the vectors E and B are perpendicular to each other and to the direction of travel. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.3, y: 11.9, t: `Electric field ${q("E")}`, d: "It oscillates in one plane.", k: ["E"] },
        { x: 8.2, y: 71.4, t: `Magnetic field ${q("B")}`, d: "It oscillates in a plane perpendicular to that of the electric field.", k: ["B"] },
        { x: 91.5, y: 59.5, t: `Speed of travel ${q("c")}`, d: "In a vacuum the electromagnetic field travels at the speed c = 3·10<sup>8</sup>&nbsp;m/s.", k: ["c"] }
      ] },
    { t: "p", h: "Changing electric and magnetic fields create each other and can break away from their source: the electromagnetic field travels through space as an <b>electromagnetic wave</b>, at 300 000&nbsp;km/s in a vacuum. You will study electromagnetic waves in the next chapter." },
    { t: "sim", nume: "undaEM" },
    { t: "exemplu", enunt: "A radio signal is sent from the Earth to the Moon, 384 000&nbsp;km away. How long does the signal take to arrive?",
      seDa: [`${q("r")} = 384 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["kilometres can be used: the units cancel"],
      pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("384 000&nbsp;km", "300 000&nbsp;km/s")} = 1.28&nbsp;s`], r: `${q("t")} = 1.28&nbsp;s` },
    { t: "exemplu", enunt: `A proton moves with a speed of ${s("3", 6, "m/s")} into a region with a magnetic field of 0.1&nbsp;T and an electric field of ${s("3", 5, "N/C")}, directed so that the forces acting on it are opposite. Find the total force.`,
      seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("B")} = 0.1&nbsp;T`, `${q("E")} = ${s("3", 5, "N/C")}`], si: ["the data are in SI units"],
      pasi: [`${q("F")}<sub>M</sub> = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 3${p10(6)} × 0.1&nbsp;N = ${s("4.8", -14, "N")}`, `${q("F")}<sub>el</sub> = ${q("e")}${q("E")} = 1.6${p10(-19)} × 3${p10(5)}&nbsp;N = ${s("4.8", -14, "N")}`, `The forces are equal and opposite: ${q("F")} = ${q("F")}<sub>M</sub> − ${q("F")}<sub>el</sub> = 0`], r: "the total force is zero: the proton passes through the fields without being deflected" },
    { t: "fig", id: "foto-turn", foto: "img/t29-turn.webp", alt: "A steel tower with antennas on a hill at sunset", cap: "A telecommunication tower sends and receives electromagnetic waves. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 58.8, y: 7.9, t: "The antennas", d: "Electrons oscillate very quickly in them. The changing fields they create break away from the antenna.", k: ["an"] },
        { x: 75.1, y: 39.7, t: "Electromagnetic waves", d: "They travel through space at the speed of light. They are invisible; here they are drawn schematically.", k: ["un"] },
        { x: 59.5, y: 62.2, t: "Dish antennas", d: "They send the waves in a narrow beam to another tower.", k: ["pa"] }
      ] },
    { t: "fig", id: "foto-hidro", foto: "img/t29-hidro.webp", alt: "A large hall with a row of round generators", cap: "The generators of a hydroelectric power station. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 39.7, t: "The rotor", d: "A huge electromagnet that rotates inside the generator.", k: ["ro"] },
        { x: 46.1, y: 74.1, t: "The stator", d: "The fixed coils around the rotor. The magnetic field in them changes all the time, so a current is induced in them.", k: ["st"] },
        { x: 31.2, y: 86.0, t: "The turbine", d: "It is under the floor. Falling water turns it, and its shaft turns the rotor.", k: ["tu"] }
      ] },
    { t: "fig", id: "foto-incarcator", foto: "img/t29-incarcator.webp", alt: "A black phone lying on a round charging pad", cap: "Wireless charging: energy passes through the changing magnetic field. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 64.7, y: 74.1, t: "The coil in the pad", d: "A current that reverses more than a hundred thousand times per second flows through it and creates a changing magnetic field.", k: ["jos"] },
        { x: 64.7, y: 39.7, t: "The coil in the phone", d: "The changing magnetic field induces a current in it, which charges the battery.", k: ["sus"] },
        { x: 41.7, y: 19.8, t: "The magnetic field", d: "It passes from one coil to the other. It weakens quickly with distance, so the phone must lie right on the pad.", k: ["camp"] }
      ] },
    { t: "fig", id: "foto-plita", foto: "img/t29-plita.webp", alt: "A steel pot of boiling water on a black induction hob", cap: "An induction hob heats the bottom of the pot directly. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 86.0, t: "The coil under the glass", d: "The alternating current in it creates a changing magnetic field.", k: ["bob"] },
        { x: 84.1, y: 67.5, t: "The bottom of the pot", d: "Induced currents appear here and heat the metal. The pot must be made of a material that a magnet attracts.", k: ["oala"] },
        { x: 18.8, y: 63.5, t: "The glass", d: "There is no flame. The glass is heated mainly by the pot, but it <b>can burn you</b> after cooking.", k: ["sticla"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "Power-station generators, transformers, wireless phone chargers and induction hobs are based on the production of an electric field by a changing magnetic field. Radio, television, mobile phones and wireless internet are based on the travel of the electromagnetic field." },
    { t: "marimi", lista: ["E", "B", "F", "q", "v", "c"] },
    { t: "concepte", lista: ["electromagnetic field", "changing magnetic field", "changing electric field", "induced current", "Maxwell's principles", "electromagnetic wave", "relative character"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does a changing magnetic field produce?", opt: ["Mass", "An electric field with closed lines", "Electric charges at rest", "A gravitational field"], c: 1, ex: "A changing magnetic field produces an electric field whose lines are closed." },
    { id: "q2", tip: "unic", text: "When does the induced current appear in the neighbouring wire when the battery circuit is closed?", opt: ["All the time the circuit is closed", "Only while the current in the circuit is growing", "Only after the current becomes steady", "Never"], c: 1, ex: "The induced current exists only while the magnetic field changes." },
    { id: "q3", tip: "af", text: "A steady magnetic field sets an electric charge at rest in motion.", c: false, ex: "False. A steady magnetic field does not act on a charge at rest." },
    { id: "q4", tip: "af", text: "A changing electric field creates a magnetic field.", c: true, ex: "True: it is Maxwell's third principle." },
    { id: "q5", tip: "unic", text: "Who created the theory of the electromagnetic field?", opt: ["Newton", "Coulomb", "Maxwell", "Ørsted"], c: 2, ex: "James Clerk Maxwell, in the 1860s." },
    { id: "q6", tip: "mult", text: "Tick the principles of Maxwell's theory.", opt: ["There is always an electric field around electric charges", "Around moving charges there are electric and magnetic fields", "A changing electric field creates a magnetic field", "A steady magnetic field creates an electric field"], c: [0, 1, 2], ex: "Only a changing magnetic field creates an electric field, not a steady one." },
    { id: "q7", tip: "comp", text: "The electromagnetic field travels in a vacuum at ___ km/s.", num: true, c: [300000], ex: "c = 300 000&nbsp;km/s = 3·10<sup>8</sup>&nbsp;m/s." },
    { id: "q8", tip: "unic", text: "What shape do the lines of the electric field produced by a changing magnetic field have?", opt: ["They start on positive charges", "They are closed", "They are parallel straight lines", "There are no lines"], c: 1, ex: "Unlike the electrostatic field, this field has closed lines." },
    { id: "q9", tip: "unic", text: "An observer moves together with an electric charge. What field does the observer see around it?", opt: ["Only an electric field", "Only a magnetic field", "Electric and magnetic fields", "No field"], c: 0, ex: "Relative to the observer the charge is at rest, so they see only the electric field: the electromagnetic field has a relative character." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The Earth–Moon distance is 384 000&nbsp;km. How long does a radio signal take to travel from the Earth to the Moon and back?",
      cer: [{ l: q("t"), u: "s", v: 2.56 }], indiciu: "The signal covers the distance twice.",
      rez: { seDa: [`${q("r")} = 384 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["kilometres can be used"], pasi: [`${q("t")} = ${fr(`2${q("r")}`, q("c"))} = ${fr("2 × 384 000&nbsp;km", "300 000&nbsp;km/s")} = 2.56&nbsp;s`], r: `${q("t")} = 2.56&nbsp;s` } },
    { id: "p2", nivel: 1, text: `A particle is acted on by an electric force of ${s("2", -14, "N")} and a magnetic force of ${s("3", -14, "N")}. Find the total force if the forces are: a) in the same direction; b) in opposite directions.`,
      cer: [{ l: `a) ${q("F")}`, u: U(-14, "N"), v: 5 }, { l: `b) ${q("F")}`, u: U(-14, "N"), v: 1 }], indiciu: "Forces along the same line are added or subtracted, as in grade 7.",
      rez: { seDa: [`${q("F")}<sub>el</sub> = ${s("2", -14, "N")}`, `${q("F")}<sub>M</sub> = ${s("3", -14, "N")}`], si: ["the data are in SI units"], pasi: [`a) ${q("F")} = ${q("F")}<sub>el</sub> + ${q("F")}<sub>M</sub> = ${s("5", -14, "N")}`, `b) ${q("F")} = ${q("F")}<sub>M</sub> − ${q("F")}<sub>el</sub> = ${s("1", -14, "N")}`], r: `a) ${s("5", -14, "N")}; b) ${s("1", -14, "N")}` } },
    { id: "p3", nivel: 2, text: `A charged particle passes undeflected through a region in which an electric field of ${s("2", 4, "N/C")} and a magnetic field of 0.01&nbsp;T act on it with opposite forces. What is the particle's speed?`,
      cer: [{ l: q("v"), u: U(6, "m/s"), v: 2 }], indiciu: "The forces are equal: qE = qvB.",
      rez: { seDa: [`${q("E")} = ${s("2", 4, "N/C")}`, `${q("B")} = 0.01&nbsp;T`], si: ["the data are in SI units"], pasi: [`${q("q")}${q("E")} = ${q("q")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("v")} = ${fr(q("E"), q("B"))} = ${fr(`2${p10(4)}`, "0.01")}&nbsp;m/s = ${s("2", 6, "m/s")}`], r: `${q("v")} = ${s("2", 6, "m/s")}` } },
    { id: "p4", nivel: 2, text: `A proton moves with a speed of ${s("2", 6, "m/s")} perpendicular to the lines of a 0.05&nbsp;T magnetic field. In the same region there is an electric field of ${s("1", 5, "N/C")}, which acts on the proton in the same direction as the magnetic field. Find the magnetic force and the total force.`,
      cer: [{ l: `${q("F")}<sub>M</sub>`, u: U(-14, "N"), v: 1.6 }, { l: q("F"), u: U(-14, "N"), v: 3.2 }], indiciu: "Work out qvB and qE separately, then add them.",
      rez: { seDa: [`${q("v")} = ${s("2", 6, "m/s")}`, `${q("B")} = 0.05&nbsp;T`, `${q("E")} = ${s("1", 5, "N/C")}`], si: ["the data are in SI units"], pasi: [`${q("F")}<sub>M</sub> = 1.6${p10(-19)} × 2${p10(6)} × 0.05&nbsp;N = ${s("1.6", -14, "N")}`, `${q("F")}<sub>el</sub> = 1.6${p10(-19)} × 10<sup>5</sup>&nbsp;N = ${s("1.6", -14, "N")}`, `${q("F")} = ${q("F")}<sub>M</sub> + ${q("F")}<sub>el</sub> = ${s("3.2", -14, "N")}`], r: `${q("F")}<sub>M</sub> = ${s("1.6", -14, "N")}; ${q("F")} = ${s("3.2", -14, "N")}` } },
    { id: "p5", nivel: 2, text: "At its closest, Mars is about 78 000 000&nbsp;km from the Earth, and Venus 41 000 000&nbsp;km. How long does a radio signal take to reach each of them from the Earth?",
      cer: [{ l: `${q("t")}<sub>Mars</sub>`, u: "s", v: 260 }, { l: `${q("t")}<sub>Venus</sub>`, u: "s", v: 136.7 }], indiciu: "t = r/c, with c = 300 000&nbsp;km/s.",
      rez: { seDa: [`${q("r")}<sub>1</sub> = 78 000 000&nbsp;km`, `${q("r")}<sub>2</sub> = 41 000 000&nbsp;km`], si: ["kilometres can be used"], pasi: [`${q("t")}<sub>Mars</sub> = ${fr("78 000 000", "300 000")}&nbsp;s = 260&nbsp;s`, `${q("t")}<sub>Venus</sub> = ${fr("41 000 000", "300 000")}&nbsp;s ≈ 136.7&nbsp;s`], r: "260&nbsp;s (4 min 20 s); ≈ 137&nbsp;s" } },
    { id: "p6", nivel: 3, text: `An electron moves in a straight line with a speed of ${s("3", 6, "m/s")} through an electric field of ${s("1.5", 4, "N/C")} and a perpendicular magnetic field whose forces balance. Find the magnetic induction. What force will act on the electron if the electric field is switched off?`,
      cer: [{ l: q("B"), u: U(-3, "T"), v: 5 }, { l: q("FL"), u: U(-15, "N"), v: 2.4 }], indiciu: "From the balance B = E/v; then F = evB.",
      rez: { seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("E")} = ${s("1.5", 4, "N/C")}`], si: ["the data are in SI units"], pasi: [`${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("B")} = ${fr(q("E"), q("v"))} = ${fr(`1.5${p10(4)}`, `3${p10(6)}`)}&nbsp;T = ${s("5", -3, "T")}`, `${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 3${p10(6)} × 5${p10(-3)}&nbsp;N = ${s("2.4", -15, "N")}`], r: `${q("B")} = ${s("5", -3, "T")}; ${q("FL")} = ${s("2.4", -15, "N")}` } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Summary of chapter II",
  cartonase: [
    ["Universal gravitation", `All bodies that have mass attract each other: ${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}, with ${q("gam")} = ${GAM}.`],
    ["The Solar System", "The Sun, eight planets (terrestrial and giant), dwarf planets, asteroids, comets, meteorites. 1&nbsp;AU = 150 000 000&nbsp;km."],
    ["The gravitational field", "The form of matter around bodies that have mass, through which attraction takes place. It is all-penetrating."],
    [`Intensity ${q("Gam")}`, `The force acting on a body of 1&nbsp;kg: ${q("Gam")} = ${fr(q("F"), q("m"))} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)}. At the Earth's surface ${q("g")} ≈ 9.8&nbsp;N/kg.`],
    ["Electric charge", `Two kinds: positive and negative. Measured in coulombs; the elementary charge ${q("e")} = ${EL}.`],
    ["Coulomb's law", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, with ${q("kc")} = ${KC}. Same sign: repulsion; opposite signs: attraction.`],
    [`Electric field ${q("E")}`, `${q("E")} = ${fr(q("F"), q("q"))}, in N/C. For a point charge ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}.`],
    ["Electric field lines", "They start on positive charges, end on negative ones and do not cross. Between oppositely charged plates the field is uniform."],
    [`Induction ${q("B")}`, `Describes the magnetic field, in teslas. Straight wire: ${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)}; the lines are circles (right-hand rule).`],
    ["Parallel wires", `Currents in the same direction: attraction; in opposite directions: repulsion. ${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}.`],
    [`Lorentz force ${q("FL")}`, `${q("FL")} = ${q("q")}${q("v")}${q("B")}: acts only on moving charges, perpendicular to the velocity. Direction: left-hand rule.`],
    ["The Earth's magnetic field", `Near the geographic North Pole lies the magnetic south pole. ${q("B")} ≈ ${s("5", -5, "T")}. The magnetosphere protects us from the solar wind; the polar lights appear near the poles.`],
    ["The electromagnetic field", "A changing magnetic field creates an electric field with closed lines, and a changing electric field creates a magnetic field (Maxwell's principles)."],
    ["Speed of travel", `The electromagnetic field travels in a vacuum at the speed ${q("c")} = ${s("3", 8, "m/s")}.`]
  ],
  formule: [
    ["The law of universal gravitation", `${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, "N"],
    ["Intensity of the gravitational field", `${q("Gam")} = ${fr(q("F"), q("m"))}`, "N/kg"],
    ["A planet's gravitational field", `${q("Gam")} = ${q("gam")}${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}`, "N/kg"],
    ["Coulomb's law", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N"],
    ["Electric field intensity", `${q("E")} = ${fr(q("F"), q("q"))}`, "N/C"],
    ["Field of a point charge", `${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}`, "N/C"],
    ["Straight wire", `${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)}`, "T"],
    ["Solenoid", `${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))}`, "T"],
    ["Electromagnetic force", `${q("F")} = ${q("B")}${q("I")}${q("l")}`, "N"],
    ["Parallel wires", `${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}`, "N"],
    ["The electric force", `${q("F")} = ${q("q")}${q("E")}`, "N"],
    ["The Lorentz force", `${q("FL")} = ${q("q")}${q("v")}${q("B")}`, "N"],
    ["Simple pendulum", `${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)}`, "N/kg"]
  ],
  obiective: [
    "I can apply the law of universal gravitation and explain why the attraction between ordinary objects is not noticed.",
    "I can describe what the Solar System is made of and the groups of planets.",
    "I can work out the intensity of the gravitational field at a planet's surface and at a given height.",
    "I can determine the intensity of the gravitational field by experiment with a pendulum.",
    "I can apply Coulomb's law in a vacuum and in a medium.",
    "I can work out the electric field intensity and draw the field lines of some charges.",
    "I can work out the magnetic induction of a wire and find the direction of the lines with the right-hand rule.",
    "I can explain and calculate the interaction of parallel wires carrying currents.",
    "I can work out the Lorentz force and find its direction with the left-hand rule.",
    "I can explain the role of the Earth's magnetic field and how the polar lights appear.",
    "I can state Maxwell's principles and explain what the electromagnetic field is."
  ],
  exemple: [
    { niv: "usor", text: "The electric field acts on a charge of 2&nbsp;μC with a force of 0.01&nbsp;N. Find the field intensity.",
      rez: { seDa: [`${q("q")} = 2&nbsp;μC`, `${q("F")} = 0.01&nbsp;N`], si: [`${q("q")} = ${s("2", -6, "C")}`], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr("0.01&nbsp;N", `2${p10(-6)}&nbsp;C`)} = 5000&nbsp;N/C`], r: `${q("E")} = 5000&nbsp;N/C` } },
    { niv: "usor", text: "A wire 0.5&nbsp;m long carrying a current of 4&nbsp;A lies perpendicular to the lines of a magnetic field with an induction of 0.3&nbsp;T. What force acts on it?",
      rez: { seDa: [`${q("l")} = 0.5&nbsp;m`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0.3&nbsp;T`], si: ["the data are in SI units"], pasi: [`${q("F")} = ${q("B")}${q("I")}${q("l")} = 0.3&nbsp;T × 4&nbsp;A × 0.5&nbsp;m = 0.6&nbsp;N`], r: `${q("F")} = 0.6&nbsp;N` } },
    { niv: "mediu", text: "Two charges of 3&nbsp;μC and 6&nbsp;μC are in air 30&nbsp;cm apart. Find the interaction force and the intensity of the field created by the first charge at the place of the second.",
      rez: { seDa: [`${q("q1")} = 3&nbsp;μC`, `${q("q2")} = 6&nbsp;μC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("q1")} = ${s("3", -6, "C")}; ${q("q2")} = ${s("6", -6, "C")}; ${q("r")} = 0.3&nbsp;m`],
        pasi: [`${q("F")} = 9${p10(9)} × ${fr(`3${p10(-6)} × 6${p10(-6)}`, "0.3<sup>2</sup>")}&nbsp;N = 1.8&nbsp;N`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr("1.8&nbsp;N", `6${p10(-6)}&nbsp;C`)} = ${s("3", 5, "N/C")}`], r: `${q("F")} = 1.8&nbsp;N; ${q("E")} = ${s("3", 5, "N/C")}` } },
    { niv: "mediu", text: `Find the intensity of the Earth's gravitational field at a height of 6400&nbsp;km above the surface. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      rez: { seDa: [`${q("h")} = 6400&nbsp;km`, `${q("R")} = 6400&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`], si: [`${q("r")} = ${q("R")} + ${q("h")} = ${s("1.28", 7, "m")}`],
        pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6.67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`1.28${p10(7)}`))}&nbsp;N/kg ≈ 2.44&nbsp;N/kg`, "The distance to the centre has doubled, so the intensity is 4 times smaller than at the surface."], r: `${q("Gam")} ≈ 2.44&nbsp;N/kg` } },
    { niv: "avansat", text: "Two long parallel wires 5&nbsp;cm apart carry currents in opposite directions of 10&nbsp;A and 15&nbsp;A. Find the force acting on a 2&nbsp;m section of each wire and say whether they attract or repel.",
      rez: { seDa: [`${q("I1")} = 10&nbsp;A`, `${q("I2")} = 15&nbsp;A`, `${q("r")} = 5&nbsp;cm`, `${q("l")} = 2&nbsp;m`], si: [`${q("r")} = 0.05&nbsp;m`],
        pasi: [`${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 10 × 15 × 2`, "2π × 0.05")}&nbsp;N = ${s("1.2", -3, "N")}`, "The currents are in opposite directions, so the wires repel."], r: `${q("F")} = ${s("1.2", -3, "N")}; the wires repel` } },
    { niv: "avansat", text: `An electron enters with a speed of ${s("4", 6, "m/s")} perpendicular to the lines of a magnetic field with an induction of 0.02&nbsp;T. Find the Lorentz force and the intensity of the electric field that would balance it.`,
      rez: { seDa: [`${q("v")} = ${s("4", 6, "m/s")}`, `${q("B")} = 0.02&nbsp;T`, `${q("e")} = ${EL}`], si: ["the data are in SI units"],
        pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 4${p10(6)} × 0.02&nbsp;N = ${s("1.28", -14, "N")}`, `Balance: ${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")}, so ${q("E")} = ${q("v")}${q("B")} = 4${p10(6)} × 0.02&nbsp;N/C = ${s("8", 4, "N/C")}`], r: `${q("FL")} = ${s("1.28", -14, "N")}; ${q("E")} = ${s("8", 4, "N/C")}` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c2-evaluare"] = {
  tip: "evaluare", cap: "c2", titlu: "Summative assessment · Chapter II", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "Electric charges of the same sign ___ .", c: ["repel", "repel each other"] },
        { text: "The SI unit of magnetic induction is the ___ .", c: ["tesla", "T"] },
        { text: "The force with which the magnetic field acts on a moving charged particle is called the ___ force.", c: ["Lorentz"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Gravitational constant ${q("gam")}`, `Electric field intensity ${q("E")}`, `Magnetic induction ${q("B")}`, `Intensity of the gravitational field ${q("Gam")}`], dr: ["T", "N/kg", "N·m²/kg²", "N/C"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "If the distance between two bodies becomes 3 times greater, the attractive force between them becomes 9 times smaller.", c: true },
        { text: "The magnetic field acts on an electric charge at rest.", c: false },
        { text: "Parallel wires with currents in the same direction attract.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "An astronaut of mass 80&nbsp;kg (together with the suit) is at a height h = R above the Earth's surface. Find the intensity of the gravitational field at this height and the force with which the Earth attracts the astronaut. (g = 9.8&nbsp;N/kg)",
      cer: [{ l: q("Gam"), u: "N/kg", v: 2.45, p: 1.5 }, { l: q("F"), u: "N", v: 196, p: 1.5 }],
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("h")} = ${q("R")}`, `${q("g")} = 9.8&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("r")} = ${q("R")} + ${q("h")} = 2${q("R")}, so ${q("Gam")} = ${fr(q("g"), "4")} = ${fr("9.8&nbsp;N/kg", "4")} = 2.45&nbsp;N/kg`, `${q("F")} = ${q("m")}${q("Gam")} = 80&nbsp;kg × 2.45&nbsp;N/kg = 196&nbsp;N`], r: `${q("Gam")} = 2.45&nbsp;N/kg; ${q("F")} = 196&nbsp;N` } },
    { id: "e5", pct: 4, tip: "prob", text: "Two point charges of +3&nbsp;μC and −4&nbsp;μC are in air 30&nbsp;cm apart. Find the interaction force in air and the interaction force in water (εr = 81) at the same distance.",
      cer: [{ l: `${q("F")}<sub>air</sub>`, u: "N", v: 1.2, p: 2 }, { l: `${q("F")}<sub>water</sub>`, u: U(-2, "N"), v: 1.481, p: 2 }],
      rez: { seDa: [`${q("q1")} = 3&nbsp;μC`, `${q("q2")} = −4&nbsp;μC`, `${q("r")} = 30&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("q1")} = ${s("3", -6, "C")}; |${q("q2")}| = ${s("4", -6, "C")}; ${q("r")} = 0.3&nbsp;m`], pasi: [`${q("F")}<sub>air</sub> = 9${p10(9)} × ${fr(`3${p10(-6)} × 4${p10(-6)}`, "0.3<sup>2</sup>")}&nbsp;N = 1.2&nbsp;N (attraction)`, `${q("F")}<sub>water</sub> = ${fr("1.2&nbsp;N", "81")} ≈ ${s("1.48", -2, "N")}`], r: `1.2&nbsp;N; ≈ ${s("1.48", -2, "N")}` } },
    { id: "e6", pct: 4, tip: "prob", text: "Two parallel wires 3&nbsp;m long are 10&nbsp;cm apart and each carries a current of 50&nbsp;A. Find the induction of the field created by the first wire at the place of the second, and the interaction force.",
      cer: [{ l: q("B"), u: U(-4, "T"), v: 1, p: 2 }, { l: q("F"), u: U(-2, "N"), v: 1.5, p: 2 }],
      rez: { seDa: [`${q("I1")} = ${q("I2")} = 50&nbsp;A`, `${q("l")} = 3&nbsp;m`, `${q("r")} = 10&nbsp;cm`], si: [`${q("r")} = 0.1&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 50`, "2π × 0.1")}&nbsp;T = ${s("1", -4, "T")}`, `${q("F")} = ${q("B")}${q("I2")}${q("l")} = 10<sup>−4</sup> × 50 × 3&nbsp;N = ${s("1.5", -2, "N")}`], r: `${q("B")} = ${s("1", -4, "T")}; ${q("F")} = ${s("1.5", -2, "N")}` } },
    { id: "e7", pct: 4, tip: "prob", text: `A proton moves with a speed of ${s("4", 6, "m/s")} perpendicular to the lines of a magnetic field with an induction of 0.05&nbsp;T. Find the Lorentz force and the intensity of the electric field that would act on the proton with an equal force.`,
      cer: [{ l: q("FL"), u: U(-14, "N"), v: 3.2, p: 2 }, { l: q("E"), u: U(5, "N/C"), v: 2, p: 2 }],
      rez: { seDa: [`${q("v")} = ${s("4", 6, "m/s")}`, `${q("B")} = 0.05&nbsp;T`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1.6${p10(-19)} × 4${p10(6)} × 0.05&nbsp;N = ${s("3.2", -14, "N")}`, `${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("E")} = ${q("v")}${q("B")} = 4${p10(6)} × 0.05&nbsp;N/C = ${s("2", 5, "N/C")}`], r: `${q("FL")} = ${s("3.2", -14, "N")}; ${q("E")} = ${s("2", 5, "N/C")}` } }
  ]
};
})();
