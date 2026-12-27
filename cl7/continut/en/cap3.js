/* Capitolul 3. Statica fluidelor (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); în probleme g = 10 N/kg, dacă nu se spune altfel.
   Forțele de presiune se desenează cu originea în punctul de aplicație, perpendicular pe suprafață. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const F1 = q("F", "<i>F</i><sub>1</sub>"), F2 = q("F", "<i>F</i><sub>2</sub>");
const S1 = q("S", "<i>S</i><sub>1</sub>"), S2 = q("S", "<i>S</i><sub>2</sub>");
const p1 = q("p", "<i>p</i><sub>1</sub>"), p2 = q("p", "<i>p</i><sub>2</sub>");
const h1 = q("h", "<i>h</i><sub>1</sub>"), h2 = q("h", "<i>h</i><sub>2</sub>");
const r1 = q("rho", "<i>ρ</i><sub>1</sub>"), r2 = q("rho", "<i>ρ</i><sub>2</sub>");
const [p, Fn, S, h, rho, g, FA, Vd, Vc, rl, rc, P1, P2, p0, G, m, V] = ["p", "Fn", "S", "h", "rho", "g", "FA", "Vd", "Vc", "rhol", "rhoc", "P1", "P2", "p0", "G", "m", "V"].map((k) => q(k));
const g10 = `${g} = 10&nbsp;N/kg`;

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "Why do you sink into the snow when you walk in boots but not when you are on skis? You press on the snow with the same force, but it is spread over different areas. You will learn what pressure is, how to calculate it and how we can increase or decrease it.",
  invata: [
    { t: "p", h: "Place a brick on sand, first on its largest face, then on its smallest face. Each time the brick presses with the same force, equal to its weight. Yet the mark left by the small face is much deeper. The result of a force depends not only on its value but also on the <b>surface area</b> it acts on: the smaller the area, the stronger the effect." },
    { t: "fig", id: "apasare", foto: "img/t31-apasare.webp", h: 668, cap: "The same brick, placed on different faces, presses on the sand with the same force but leaves different marks. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.8, y: 47, t: "The large face", d: "The pressing force is spread over a large area. Each part of the sand gets a small force, so the mark is shallow.", k: ["mare"] },
        { x: 75, y: 20, t: "The small face", d: "The same force is spread over an area several times smaller. The pressure is greater and the brick sinks deeper.", k: ["mica"] },
        { x: 38, y: 85, t: "The normal force", d: "The force with which the brick presses on the sand is applied to the sand, on the contact surface, and is directed perpendicular to that surface. For a body resting on a horizontal support it equals the weight of the body.", k: ["forta"] }
      ] },
    { t: "p", h: `To describe the effect of a force acting perpendicular to a surface we use a new physical quantity, <span class="gl" data-d="The physical quantity equal to the ratio of the force acting perpendicular to a surface to the area of that surface.">pressure</span>.` },
    { t: "def", titlu: "Pressure", h: `<p><b>Pressure</b> ${p} is the scalar physical quantity equal to the ratio of the force acting perpendicular to a surface to the area of that surface.</p><p>The force acting perpendicular to the surface is called the <b>normal force</b> ${Fn}.</p>` },
    { t: "fbox", titlu: "pressure", f: `${p} = ${fr(Fn, S)}`, q: ["p", "Fn", "S"],
      forme: { Fn: `${Fn} = ${p} · ${S}`, S: `${S} = ${fr(Fn, p)}` }, nota: "Area is expressed in square metres: 1&nbsp;cm² = 0.0001&nbsp;m², 1&nbsp;mm² = 0.000001&nbsp;m²." },
    { t: "def", titlu: "The unit of pressure", h: `<p>The SI unit of pressure is the <b>pascal</b> (Pa): [${p}] = ${fr("[" + Fn + "]", "[" + S + "]")} = ${fr("N", "m²")} = Pa.</p><p><b>1&nbsp;Pa</b> is the pressure produced by a force of 1&nbsp;N acting perpendicular to a surface with an area of 1&nbsp;m².</p><p>Multiples used often: 1&nbsp;hPa = 100&nbsp;Pa (hectopascal), 1&nbsp;kPa = 1000&nbsp;Pa (kilopascal), 1&nbsp;MPa = 1&nbsp;000&nbsp;000&nbsp;Pa (megapascal). In practice we also use: 1&nbsp;bar = 100&nbsp;000&nbsp;Pa and 1&nbsp;mm Hg ≈ 133.3&nbsp;Pa.</p>` },
    { t: "ist", img: "img/savant-pascal.webp", sursa: "Blaise Pascal, portrait", titlu: "Blaise Pascal (1623–1662)", h: "French scientist, mathematician, physicist and inventor. He studied the pressure of liquids and of air, stated the law that bears his name and showed that atmospheric pressure decreases with altitude. He held that experiment must be the basis of physics. The unit of pressure is named after him." },
    { t: "stop", q: "How many pascals is 2.5&nbsp;kPa?",
      opt: ["25&nbsp;Pa", "250&nbsp;Pa", "2500&nbsp;Pa", "25&nbsp;000&nbsp;Pa"], c: 2,
      ex: "1&nbsp;kPa = 1000&nbsp;Pa, so 2.5&nbsp;kPa = 2.5 × 1000&nbsp;Pa = 2500&nbsp;Pa.",
      indiciu: "The prefix “kilo” means 1000 times more." },
    { t: "p", h: "The pressure formula shows that pressure can be changed in two ways: by changing the pressing force or by changing the contact area. Both ways are used in technology and in nature." },
    { t: "fig", id: "aria", foto: "img/t31-aria.webp", h: 848, cap: "Sometimes pressure has to be decreased, sometimes increased. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 5, y: 42, t: "Skis", d: "They have a large area. The skier's weight is spread over a large surface, the pressure on the snow is small and the skier does not sink.", k: ["schi"] },
        { x: 94.5, y: 42, t: "Tractor tracks", d: "Tracks increase the contact area with the ground. A heavy tractor can move on soft ground without getting stuck.", k: ["senile"] },
        { x: 5, y: 68, t: "The knife blade", d: "The sharp edge has a very small area. With a small force we produce a very large pressure that cuts the material.", k: ["cutit"] },
        { x: 94.5, y: 68, t: "The nail tip", d: "The tip has an area hundreds of times smaller than the nail head. The pressure under the tip is very large and the nail goes into wood easily.", k: ["cui"] }
      ] },
    { t: "def", titlu: "Increasing and decreasing pressure", h: "<p>To <b>decrease pressure</b>, we increase the contact area: skis, wide wheels on lorries, tracks, sleepers under rails, wide foundations of buildings, wide backpack straps.</p><p>To <b>increase pressure</b>, we decrease the contact area: we sharpen knives, scissors, needles and drills; animals have sharp fangs and claws.</p>" },
    { t: "sim", nume: "presiune" },
    { t: "stop", q: "The largest face of a brick has an area of 0.02&nbsp;m², and the smallest face 0.005&nbsp;m². How many times greater is the pressure when the brick stands on the small face?",
      opt: ["2 times", "4 times", "10 times", "the pressure is the same"], c: 1,
      ex: "The pressing force stays the same and the area decreases 0.02 : 0.005 = 4 times. So the pressure increases 4 times.",
      indiciu: "The force is the same. Compare the areas." },
    { t: "exemplu", enunt: "A skater with a mass of 54&nbsp;kg stands on both skates. Each blade is 30&nbsp;cm long and 4&nbsp;mm wide. What pressure does the skater exert on the ice? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 54&nbsp;kg`, "blade length a = 30&nbsp;cm", "blade width b = 4&nbsp;mm", "2 skates", g10], si: ["a = 0.3&nbsp;m", "b = 0.004&nbsp;m"],
      pasi: [`Contact area: ${S} = 2 · a · b = 2 × 0.3&nbsp;m × 0.004&nbsp;m = 0.0024&nbsp;m²`, `The pressing force equals the weight: ${Fn} = ${m} · ${g} = 54&nbsp;kg × 10&nbsp;N/kg = 540&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("540&nbsp;N", "0.0024&nbsp;m²")} = 225&nbsp;000&nbsp;Pa = 225&nbsp;kPa`],
      r: `${p} = 225&nbsp;kPa` },
    { t: "fig", id: "foto-patine", foto: "img/t31-patine.webp", alt: "The skates in the example: the whole weight presses on two narrow blades.", cap: "The skates in the example: the whole weight presses on two narrow blades. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55, y: 88, t: "The length of the blade", d: "a = 30&nbsp;cm = 0.3&nbsp;m.", k: ["a"] },
        { x: 72, y: 62, t: "The pressing force", d: "Each skate takes half of the 540&nbsp;N, that is 270&nbsp;N.", k: ["f"] },
        { x: 9, y: 60, t: "The width of the blade", d: "b is only 4&nbsp;mm. The two blades touch the ice over 0.0024&nbsp;m², so the pressure is high: 225&nbsp;kPa.", k: ["b"] }
      ] },
    { t: "exp", titlu: "Experiment", h: "Hold a sharpened pencil between the thumbs of both hands and press it gently from both ends. The forces you press with are equal, but which thumb feels it more? Explain why. Then put a book on a piece of dough or modelling clay: once lying flat, once standing up. Compare the marks." },
    { t: "ret", titlu: "Remember", h: `<p>Pressure shows how large the force acting perpendicular on each unit of area is: ${p} = ${fr(Fn, S)}; [${p}] = Pa = N/m².</p><p>For the same force, the smaller the contact area, the greater the pressure.</p>` },
    { t: "marimi", lista: ["p", "Fn", "S"] },
    { t: "concepte", lista: ["pressure", "normal force", "surface area", "pascal", "kilopascal", "decreasing pressure", "increasing pressure"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which physical quantity shows how large the force pressing perpendicular on each unit of area is?",
      opt: ["force", "pressure", "mass", "area"], c: 1, ex: "Pressure: p = F<sub>n</sub> : S." },
    { id: "q2", tip: "comp", text: "The SI unit of pressure is called the ___ .", c: ["pascal", "the pascal", "pa"], ex: "[p] = Pa (pascal), 1&nbsp;Pa = 1&nbsp;N/m²." },
    { id: "q3", tip: "comp", text: "1.5&nbsp;kPa = ___ Pa", num: true, c: [1500], ex: "1&nbsp;kPa = 1000&nbsp;Pa, so 1.5&nbsp;kPa = 1500&nbsp;Pa." },
    { id: "q4", tip: "af", text: "For the same pressing force, the smaller the contact area, the greater the pressure.", c: true, ex: "True: the area is in the denominator of the formula p = F<sub>n</sub> : S." },
    { id: "q5", tip: "af", text: "Pressure is a vector physical quantity.", c: false, ex: "False. Pressure is a scalar quantity: it has only a numerical value and a unit." },
    { id: "q6", tip: "mult", text: "Tick the examples in which pressure is <b>decreased</b>.",
      opt: ["heavy lorries have wide wheels", "the knife is sharpened", "the skier goes on skis", "rails are laid on wide sleepers", "the syringe needle is very thin"], c: [0, 2, 3],
      ex: "Wide wheels, skis and sleepers increase the contact area, so they decrease the pressure. A sharp knife and a thin needle increase the pressure." },
    { id: "q7", tip: "pot", text: "Match each situation with its purpose.",
      st: ["We sharpen scissors", "The backpack has wide straps", "The house foundation is wide", "The nail has a sharp tip"], dr: ["increasing pressure", "decreasing pressure"], c: [0, 1, 1, 0] },
    { id: "q8", tip: "unic", text: "A brick is turned from its largest face onto its smallest face. What happens to the pressing force and to the pressure?",
      opt: ["the force increases, the pressure stays the same", "the force stays the same, the pressure increases", "both decrease", "both stay the same"], c: 1,
      ex: "The pressing force equals the weight of the brick, so it does not change. The area decreases, so the pressure increases." },
    { id: "q9", tip: "comp", text: "0.4&nbsp;MPa = ___ kPa", num: true, c: [400], ex: "1&nbsp;MPa = 1000&nbsp;kPa, so 0.4&nbsp;MPa = 400&nbsp;kPa." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A crate presses on the floor with a force of 120&nbsp;N. The contact area is 0.4&nbsp;m². Find the pressure the crate exerts on the floor.",
      cer: [{ l: p, u: "Pa", v: 300 }],
      indiciu: "Divide the pressing force by the contact area.",
      rez: { seDa: [`${Fn} = 120&nbsp;N`, `${S} = 0.4&nbsp;m²`], si: ["the data are in SI units"], pasi: [`${p} = ${fr(Fn, S)}; &nbsp; ${p} = ${fr("120&nbsp;N", "0.4&nbsp;m²")} = 300&nbsp;Pa`], r: `${p} = 300&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "Express in pascals the pressures: 3.2&nbsp;kPa and 15&nbsp;hPa.",
      cer: [{ l: `${p1} = 3.2&nbsp;kPa =`, u: "Pa", v: 3200 }, { l: `${p2} = 15&nbsp;hPa =`, u: "Pa", v: 1500 }],
      indiciu: "1&nbsp;kPa = 1000&nbsp;Pa; 1&nbsp;hPa = 100&nbsp;Pa.",
      rez: { seDa: [`${p1} = 3.2&nbsp;kPa`, `${p2} = 15&nbsp;hPa`], si: [`${p1} = 3.2 × 1000&nbsp;Pa = 3200&nbsp;Pa`, `${p2} = 15 × 100&nbsp;Pa = 1500&nbsp;Pa`], pasi: ["The conversion to SI is the solution itself."], r: `${p1} = 3200&nbsp;Pa; ${p2} = 1500&nbsp;Pa` } },
    { id: "p3", nivel: 2, text: "A pupil with a mass of 45&nbsp;kg stands still on the floor. The sole of one shoe has an area of 150&nbsp;cm². Find the pressure on the floor when the pupil stands on both feet and when standing on one foot. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${p1} (two feet)`, u: "Pa", v: 15000 }, { l: `${p2} (one foot)`, u: "Pa", v: 30000 }],
      indiciu: "On two feet the area doubles. The pressing force is the same in both cases.",
      rez: { seDa: [`${m} = 45&nbsp;kg`, "area of one sole: 150&nbsp;cm²", g10], si: ["150&nbsp;cm² = 0.015&nbsp;m²"],
        pasi: [`${Fn} = ${m} · ${g} = 45&nbsp;kg × 10&nbsp;N/kg = 450&nbsp;N`, `On two feet: ${S} = 2 × 0.015&nbsp;m² = 0.03&nbsp;m²; ${p1} = ${fr("450&nbsp;N", "0.03&nbsp;m²")} = 15&nbsp;000&nbsp;Pa`, `On one foot: ${S} = 0.015&nbsp;m²; ${p2} = ${fr("450&nbsp;N", "0.015&nbsp;m²")} = 30&nbsp;000&nbsp;Pa`],
        r: `${p1} = 15&nbsp;kPa; ${p2} = 30&nbsp;kPa` } },
    { id: "p4", nivel: 2, text: "A skier stands on two skis. Each ski is 1.6&nbsp;m long and 10&nbsp;cm wide. The pressure on the snow is 2.5&nbsp;kPa. Find the mass of the skier together with the skis. (g = 10&nbsp;N/kg)",
      cer: [{ l: S, u: "m²", v: 0.32 }, { l: m, u: "kg", v: 80 }],
      indiciu: "Find the area of the two skis, then the pressing force F<sub>n</sub> = p · S.",
      rez: { seDa: ["a = 1.6&nbsp;m", "b = 10&nbsp;cm", `${p} = 2.5&nbsp;kPa`, g10], si: ["b = 0.1&nbsp;m", `${p} = 2500&nbsp;Pa`],
        pasi: [`${S} = 2 · a · b = 2 × 1.6&nbsp;m × 0.1&nbsp;m = 0.32&nbsp;m²`, `${Fn} = ${p} · ${S} = 2500&nbsp;Pa × 0.32&nbsp;m² = 800&nbsp;N`, `${Fn} = ${m} · ${g}, so ${m} = ${fr(Fn, g)} = ${fr("800&nbsp;N", "10&nbsp;N/kg")} = 80&nbsp;kg`],
        r: `${S} = 0.32&nbsp;m²; ${m} = 80&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "An aluminium cube with an edge of 10&nbsp;cm has a mass of 2.7&nbsp;kg. What pressure does the cube exert on the horizontal table it stands on? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 2700 }],
      indiciu: "The contact area is the area of one face of the cube: a · a.",
      rez: { seDa: ["a = 10&nbsp;cm", `${m} = 2.7&nbsp;kg`, g10], si: ["a = 0.1&nbsp;m"],
        pasi: [`${S} = a · a = 0.1&nbsp;m × 0.1&nbsp;m = 0.01&nbsp;m²`, `${Fn} = ${m} · ${g} = 2.7&nbsp;kg × 10&nbsp;N/kg = 27&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("27&nbsp;N", "0.01&nbsp;m²")} = 2700&nbsp;Pa`],
        r: `${p} = 2700&nbsp;Pa = 2.7&nbsp;kPa` } },
    { id: "p6", nivel: 3, text: "The ice on a lake can withstand a pressure of at most 70&nbsp;kPa. A tractor with a mass of 6&nbsp;t has two tracks, each 2&nbsp;m long and 30&nbsp;cm wide. Find the area of the tracks and the pressure of the tractor. Can the tractor cross the ice? What is the largest mass a vehicle with the same tracks could have to cross it?",
      cer: [{ l: S, u: "m²", v: 1.2 }, { l: p, u: "Pa", v: 50000 }, { l: `${m}<sub>max</sub>`, u: "kg", v: 8400 }],
      indiciu: "Compare the tractor's pressure with 70&nbsp;kPa. For the largest mass: F<sub>n max</sub> = p<sub>max</sub> · S.",
      rez: { seDa: [`${m} = 6&nbsp;t`, "a = 2&nbsp;m; b = 30&nbsp;cm", `${p}<sub>max</sub> = 70&nbsp;kPa`, g10], si: [`${m} = 6000&nbsp;kg`, "b = 0.3&nbsp;m", `${p}<sub>max</sub> = 70&nbsp;000&nbsp;Pa`],
        pasi: [`${S} = 2 · a · b = 2 × 2&nbsp;m × 0.3&nbsp;m = 1.2&nbsp;m²`, `${Fn} = ${m} · ${g} = 6000&nbsp;kg × 10&nbsp;N/kg = 60&nbsp;000&nbsp;N`, `${p} = ${fr("60&nbsp;000&nbsp;N", "1.2&nbsp;m²")} = 50&nbsp;000&nbsp;Pa = 50&nbsp;kPa < 70&nbsp;kPa, so the tractor can cross`, `${Fn}<sub>max</sub> = 70&nbsp;000&nbsp;Pa × 1.2&nbsp;m² = 84&nbsp;000&nbsp;N; &nbsp; ${m}<sub>max</sub> = ${fr("84&nbsp;000&nbsp;N", "10&nbsp;N/kg")} = 8400&nbsp;kg`],
        r: `${S} = 1.2&nbsp;m²; ${p} = 50&nbsp;kPa, the tractor crosses; ${m}<sub>max</sub> = 8400&nbsp;kg` } }
  ]
};

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "Divers feel the water pressing harder and harder on their ears as they go down, and dams are much thicker at the base than at the top. Liquids press on the bottom, on the walls and on any body inside them. You will learn what the pressure in a liquid depends on and how it is measured.",
  invata: [
    { t: "p", h: "Liquids have weight, so they press on the bottom of the container. Unlike solids, they also press on the side walls. Make a few holes in a plastic bottle at different heights and fill it with water, leaving the cap off: a jet spurts out of each hole, and the lowest jet is the strongest. So pressure increases with depth." },
    { t: "fig", id: "vasP", foto: "img/t32-sticla.webp", h: 756, cap: "Water presses on the walls of the container. The lower the hole, the stronger the jet. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 39, y: 21, t: "The top hole", d: "Above it there is a thin layer of water. The pressure is small and the jet falls close to the container.", k: ["sus"] },
        { x: 39, y: 45, t: "The bottom hole", d: "Above it is the tallest column of water. The pressure is the greatest, so the water comes out at the highest speed. The bottle stands high up, on the table, so this jet also reaches the farthest. If the water fell onto the table itself, the lowest jet would not have time to get far.", k: ["jos"] },
        { x: 16, y: 33, t: "Pressure on the wall", d: "The pressure forces act perpendicular to the wall. The arrows are longer lower down, where the pressure is greater.", k: ["perete"] },
        { x: 31.5, y: 68, t: "The bottom of the container", d: "The whole column of water presses on the bottom. Here the pressure is the greatest.", k: ["fund"] }
      ] },
    { t: "def", titlu: "Hydrostatic pressure", h: "<p>The pressure exerted by a liquid at rest is called <b>hydrostatic pressure</b>.</p>" },
    { t: "p", h: `Let us calculate the pressure on the bottom of a cylindrical container with base area ${S}, in which the water has a height ${h}. The column of liquid has the volume ${V} = ${S} · ${h} and the mass ${m} = ${rho} · ${V} = ${rho} · ${S} · ${h}. It presses on the bottom with a force equal to its weight: ${Fn} = ${m} · ${g} = ${rho} · ${S} · ${h} · ${g}. Then the pressure is ${p} = ${fr(Fn, S)} = ${fr(`${rho} · ${S} · ${h} · ${g}`, S)}, and the area cancels out.` },
    { t: "fbox", titlu: "hydrostatic pressure", f: `${p} = ${rho} · ${g} · ${h}`, q: ["p", "rho", "g", "h"],
      forme: { h: `${h} = ${fr(p, `${rho} · ${g}`)}`, rho: `${rho} = ${fr(p, `${g} · ${h}`)}` }, nota: "The depth h is measured vertically, from the free surface of the liquid down to the chosen point." },
    { t: "def", titlu: "What hydrostatic pressure depends on", h: "<p>Hydrostatic pressure depends only on the <b>density of the liquid</b> and on the <b>depth</b> (the height of the liquid column). It does not depend on the area of the bottom or on the shape of the container.</p><p>At the same depth, the pressure of a liquid is the same in all directions: down, up and sideways.</p>" },
    { t: "fig", id: "foto-baraj", foto: "img/t32-baraj.webp", alt: "The dam is much thicker at the base than at the top.", cap: "The dam is much thicker at the base than at the top. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27, y: 36, t: "The lake", d: "The water presses on the wall of the dam, perpendicular to it.", k: ["a"] },
        { x: 46, y: 48, t: "The top", d: "The depth is small, so the pressure is low. A thinner wall is enough here.", k: ["s"] },
        { x: 66, y: 90, t: "The base", d: "The depth is the greatest, so the pressure is also the greatest. That is why the wall is thickest here.", k: ["j"] }
      ] },
    { t: "fig", id: "forme", foto: "img/t32-vase.webp", h: 756, cap: "The hydrostatic paradox: in containers of different shapes filled with water to the same level, the pressure on the bottom is the same. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24, y: 66, t: "The wide container", d: "It holds the most water, but the pressure on the bottom is the same as in the other containers, because the depth h is the same.", k: ["v1"] },
        { x: 50, y: 66, t: "The narrow container", d: "It holds little water. The pressure on the bottom depends only on the height of the column, not on the amount of water.", k: ["v2"] },
        { x: 76, y: 66, t: "The widening container", d: "Here too the pressure on the bottom is ρ · g · h. The shape of the container does not matter.", k: ["v3"] },
        { x: 6, y: 33, t: "The same level", d: "The dashed line shows that the water has the same height h in all containers.", k: ["nivel"] }
      ] },
    { t: "stop", q: "A narrow container and a wide one are filled with water to the same level. In which container is the pressure on the bottom greater?",
      opt: ["in the wide container", "in the narrow container", "the pressure is the same"], c: 2,
      ex: "Hydrostatic pressure p = ρ · g · h depends only on density and depth. Both are the same, so the pressures are equal.",
      indiciu: "Look at the formula p = ρ · g · h. Is the area of the bottom in it?" },
    { t: "p", h: "The pressure inside a liquid is measured with a <b>liquid manometer</b>. It is a U-shaped glass tube half filled with coloured liquid. One end is open, and the other is connected by a rubber tube to a <b>manometer capsule</b> covered with an elastic membrane. When the water presses on the membrane, the coloured liquid goes down in one arm and up in the other." },
    { t: "fig", id: "manometru", foto: "img/t32-manometru.webp", h: 756, cap: "The liquid manometer and the manometer capsule. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 11, y: 79, t: "The manometer capsule", d: "It is covered with an elastic membrane. In the water the membrane is pushed inwards, and the air in the tube presses on the coloured liquid.", k: ["caps"] },
        { x: 29, y: 38, t: "The rubber tube", d: "It connects the capsule to one arm of the manometer. The pressure is passed on through the air inside it.", k: ["cauciuc"] },
        { x: 50, y: 55, t: "The U-shaped tube", d: "It contains coloured liquid. Without pressure, the levels in the two arms are equal.", k: ["tub"] },
        { x: 71, y: 49, t: "The level difference h", d: "The difference in level between the arms shows the measured pressure. For water, a difference of 1&nbsp;cm corresponds to a pressure of about 100&nbsp;Pa.", k: ["den"] }
      ] },
    { t: "sim", nume: "hidro" },
    { t: "exemplu", enunt: "In a container the water is 36&nbsp;cm deep. To what height must oil (ρ = 900&nbsp;kg/m³) be poured into another container so that the pressure on the bottom is the same?",
      seDa: [`${r1} = 1000&nbsp;kg/m³`, `${h1} = 36&nbsp;cm`, `${r2} = 900&nbsp;kg/m³`, `${p1} = ${p2}`], si: [`${h1} = 0.36&nbsp;m`],
      pasi: [`${p1} = ${r1} · ${g} · ${h1}; &nbsp; ${p2} = ${r2} · ${g} · ${h2}`, `From ${p1} = ${p2} we get ${r1} · ${h1} = ${r2} · ${h2}`, `${h2} = ${fr(`${r1} · ${h1}`, r2)} = ${fr("1000&nbsp;kg/m³ × 0.36&nbsp;m", "900&nbsp;kg/m³")} = 0.4&nbsp;m`],
      r: `${h2} = 0.4&nbsp;m = 40&nbsp;cm` },
    { t: "ext", titlu: "For the curious", h: "The deepest part of the ocean, the Mariana Trench, is almost 11&nbsp;km deep. There the water pressure exceeds 110 million pascals, so a force of more than 11&nbsp;000&nbsp;N, about the weight of a car, presses on each square centimetre. People have gone down there only in bathyscaphes with very thick steel walls." },
    { t: "exp", titlu: "Experiment", h: "With the help of an adult, make three holes one above the other in a plastic bottle using a heated nail. Cover them with tape, fill the bottle with water and put it next to the sink. Pull the tape off in one go. Compare the jets and explain what you see." },
    { t: "ret", titlu: "Remember", h: `<p>The hydrostatic pressure ${p} = ${rho} · ${g} · ${h} increases with depth and with the density of the liquid. It does not depend on the shape of the container.</p><p>At the same depth the pressure is the same in all directions. The pressure in a liquid is measured with a manometer.</p>` },
    { t: "marimi", lista: ["p", "rho", "g", "h"] },
    { t: "concepte", lista: ["hydrostatic pressure", "depth", "density of the liquid", "hydrostatic paradox", "liquid manometer", "manometer capsule"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which quantities does hydrostatic pressure depend on?",
      opt: ["on the area of the bottom of the container", "on the density of the liquid and on the depth", "on the shape of the container", "on the mass of all the liquid in the container"], c: 1, ex: "p = ρ · g · h: what matters is the density of the liquid and the depth." },
    { id: "q2", tip: "af", text: "At the same depth, the pressure of a liquid is the same in all directions.", c: true, ex: "True. At the same depth the liquid presses equally down, up and sideways." },
    { id: "q3", tip: "af", text: "A narrow container and a wide one are filled with water to the same level. The pressure on the bottom is greater in the wide container.", c: false, ex: "False. The depth and the liquid are the same, so the pressures are equal." },
    { id: "q4", tip: "unic", text: "In which liquid is the hydrostatic pressure at a depth of 1&nbsp;m the greatest?",
      opt: ["oil (900&nbsp;kg/m³)", "fresh water (1000&nbsp;kg/m³)", "sea water (1030&nbsp;kg/m³)", "alcohol (800&nbsp;kg/m³)"], c: 2, ex: "At the same depth the pressure is greater in the liquid with the greater density: sea water." },
    { id: "q5", tip: "comp", text: "The instrument used to measure the pressure of liquids and gases is called a ___ .", c: ["manometer", "pressure gauge", "a manometer"], ex: "A manometer." },
    { id: "q6", tip: "comp", text: "By how many kilopascals does water pressure increase for every 10&nbsp;m of depth? (g = 10&nbsp;N/kg) ___ kPa", num: true, c: [100], ex: "p = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 10&nbsp;m = 100&nbsp;000&nbsp;Pa = 100&nbsp;kPa." },
    { id: "q7", tip: "pot", text: "Match the depth in fresh water with the hydrostatic pressure. (g = 10&nbsp;N/kg)",
      st: ["0.5&nbsp;m", "2&nbsp;m", "10&nbsp;m", "40&nbsp;m"], dr: ["100&nbsp;kPa", "5&nbsp;kPa", "400&nbsp;kPa", "20&nbsp;kPa"], c: [1, 3, 0, 2] },
    { id: "q8", tip: "mult", text: "Tick the correct statements about the water in a glass.",
      opt: ["it presses on the bottom of the glass", "it presses on the side walls", "its pressure is greater near the surface", "its pressure is the greatest at the bottom", "the pressure depends on the shape of the glass"], c: [0, 1, 3],
      ex: "Water presses on the bottom and on the walls, and the pressure increases with depth. The shape of the glass does not matter." },
    { id: "q9", tip: "unic", text: "Why are the dams of hydroelectric power stations wider at the base than at the top?",
      opt: ["to look nicer", "because water pressure increases with depth", "because the water is warmer at the bottom", "because at the top the water does not press at all"], c: 1, ex: "Down below the water pressure is the greatest, so that is where the dam wall must be the strongest." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Find the hydrostatic pressure of water at a depth of 3&nbsp;m. (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 30000 }],
      rez: { seDa: [`${rho} = 1000&nbsp;kg/m³`, `${h} = 3&nbsp;m`, g10], si: ["the data are in SI units"], pasi: [`${p} = ${rho} · ${g} · ${h}; &nbsp; ${p} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 3&nbsp;m = 30&nbsp;000&nbsp;Pa`], r: `${p} = 30&nbsp;kPa` } },
    { id: "p2", nivel: 1, text: "An aquarium is filled with water to a height of 40&nbsp;cm. Find the water pressure at the bottom of the aquarium and at half the depth. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${p1} (at the bottom)`, u: "Pa", v: 4000 }, { l: `${p2} (at half depth)`, u: "Pa", v: 2000 }],
      indiciu: "At half the depth, h is half as large.",
      rez: { seDa: [`${rho} = 1000&nbsp;kg/m³`, `${h1} = 40&nbsp;cm`, `${h2} = 20&nbsp;cm`, g10], si: [`${h1} = 0.4&nbsp;m; ${h2} = 0.2&nbsp;m`],
        pasi: [`${p1} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.4&nbsp;m = 4000&nbsp;Pa`, `${p2} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.2&nbsp;m = 2000&nbsp;Pa`], r: `${p1} = 4000&nbsp;Pa; ${p2} = 2000&nbsp;Pa` } },
    { id: "p3", nivel: 2, text: "A liquid 15&nbsp;cm high exerts a pressure of 1200&nbsp;Pa on the bottom of the container. Find the density of the liquid. What liquid could it be? (g = 10&nbsp;N/kg)",
      cer: [{ l: rho, u: "kg/m³", v: 800 }],
      indiciu: "Express the density from the formula p = ρ · g · h.",
      rez: { seDa: [`${h} = 15&nbsp;cm`, `${p} = 1200&nbsp;Pa`, g10], si: [`${h} = 0.15&nbsp;m`], pasi: [`${rho} = ${fr(p, `${g} · ${h}`)} = ${fr("1200&nbsp;Pa", "10&nbsp;N/kg × 0.15&nbsp;m")} = 800&nbsp;kg/m³`, "Alcohol (or kerosene) has a density of 800&nbsp;kg/m³."], r: `${rho} = 800&nbsp;kg/m³, alcohol` } },
    { id: "p4", nivel: 2, text: "A diver is in a sea where the water density is 1030&nbsp;kg/m³. The hydrostatic pressure of the water on the diver is 206&nbsp;kPa. At what depth is the diver? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 20 }],
      rez: { seDa: [`${rho} = 1030&nbsp;kg/m³`, `${p} = 206&nbsp;kPa`, g10], si: [`${p} = 206&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("206&nbsp;000&nbsp;Pa", "1030&nbsp;kg/m³ × 10&nbsp;N/kg")} = 20&nbsp;m`], r: `${h} = 20&nbsp;m` } },
    { id: "p5", nivel: 2, text: "A water manometer shows a level difference of 6&nbsp;cm between its arms. What pressure does it measure? What level difference would it show at the same pressure if it contained alcohol (800&nbsp;kg/m³)? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 600 }, { l: `${h} (alcohol)`, u: "cm", v: 7.5 }],
      indiciu: "The measured pressure equals the pressure of a liquid column whose height is the level difference.",
      rez: { seDa: [`${h1} = 6&nbsp;cm (water)`, `${r1} = 1000&nbsp;kg/m³`, `${r2} = 800&nbsp;kg/m³`, g10], si: [`${h1} = 0.06&nbsp;m`],
        pasi: [`${p} = ${r1} · ${g} · ${h1} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.06&nbsp;m = 600&nbsp;Pa`, `${h2} = ${fr(p, `${r2} · ${g}`)} = ${fr("600&nbsp;Pa", "800&nbsp;kg/m³ × 10&nbsp;N/kg")} = 0.075&nbsp;m = 7.5&nbsp;cm`], r: `${p} = 600&nbsp;Pa; ${h2} = 7.5&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "A stopper with an area of 5&nbsp;cm² closes a hole in the bottom of a petrol can (750&nbsp;kg/m³). The distance from the stopper to the surface of the petrol is 40&nbsp;cm. Find the pressure of the petrol on the bottom and the force with which the petrol presses on the stopper. (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 3000 }, { l: q("F"), u: "N", v: 1.5 }],
      indiciu: "First the pressure p = ρ · g · h, then the force F = p · S.",
      rez: { seDa: [`${rho} = 750&nbsp;kg/m³`, `${h} = 40&nbsp;cm`, `${S} = 5&nbsp;cm²`, g10], si: [`${h} = 0.4&nbsp;m`, `${S} = 0.0005&nbsp;m²`],
        pasi: [`${p} = ${rho} · ${g} · ${h} = 750&nbsp;kg/m³ × 10&nbsp;N/kg × 0.4&nbsp;m = 3000&nbsp;Pa`, `${q("F")} = ${p} · ${S} = 3000&nbsp;Pa × 0.0005&nbsp;m² = 1.5&nbsp;N`], r: `${p} = 3000&nbsp;Pa; ${q("F")} = 1.5&nbsp;N` } }
  ]
};

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "We live at the bottom of an ocean of air. Air has mass, so the atmosphere presses on all bodies on Earth, including us. You will learn how Torricelli measured this pressure and how a barometer works.",
  invata: [
    { t: "p", h: "Air has mass. If we weigh a container full of air and then weigh it again after pumping the air out, the mass is smaller the second time. One cubic metre of dry air at 20&nbsp;°C has a mass of about 1.2&nbsp;kg. The Earth's atmosphere extends tens of kilometres upwards and presses on all bodies in it, just as water presses on the bodies in it." },
    { t: "def", titlu: "Atmospheric pressure", h: "<p>The pressure that the atmosphere exerts on bodies is called <b>atmospheric pressure</b>.</p>" },
    { t: "exp", titlu: "Experiment", h: "Fill a glass with water to the brim and cover it with a sheet of cardboard. Holding the cardboard with your palm, turn the glass upside down over the sink, then take your hand away. The cardboard does not fall and the water does not pour out. What holds it?" },
    { t: "fig", id: "foto-pahar", foto: "img/t33-pahar.webp", alt: "The upside-down glass: the cardboard does not fall although nobody holds it.", cap: "The upside-down glass: the cardboard does not fall although nobody holds it. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 67, y: 66, t: "Atmospheric pressure", d: "The air presses the cardboard upwards. Its force is much larger than the force of gravity on the water, so the cardboard stays against the glass.", k: ["p"] },
        { x: 37, y: 58, t: "The force of gravity on the water", d: "The water pulls the cardboard down, but a column of only 10&nbsp;cm has a pressure of about 1&nbsp;kPa, a hundred times less than atmospheric pressure.", k: ["g"] }
      ] },
    { t: "p", h: "In 1643 the Italian Evangelista Torricelli filled a glass tube about 1&nbsp;m long, closed at one end, with mercury. He covered the open end with his finger, turned the tube over and dipped it into a dish of mercury. When he removed his finger, some of the mercury flowed out, but a column about 760&nbsp;mm high remained in the tube. Above the mercury there formed a space with no air, called the <b>Torricellian vacuum</b>." },
    { t: "fig", id: "torricelli", foto: "img/t33-tub.webp", h: 756, cap: "Torricelli's experiment. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 57, y: 13, t: "The Torricellian vacuum", d: "There is no air above the mercury in the tube. There is no pressure here pushing the column down.", k: ["vid"] },
        { x: 60, y: 46, t: "The mercury column", d: "Its height is about 760&nbsp;mm, measured vertically from the surface of the mercury in the dish.", k: ["col"] },
        { x: 71, y: 71, t: "Atmospheric pressure", d: "The air presses on the free surface of the mercury in the dish and holds up the column in the tube.", k: ["atm"] },
        { x: 37, y: 88, t: "The dish of mercury", d: "At the level of the mercury surface in the dish, the pressure of the column in the tube equals the atmospheric pressure.", k: ["vas"] }
      ] },
    { t: "p", h: `At the level of the mercury surface in the dish, the pressure of the mercury column in the tube equals the atmospheric pressure. So atmospheric pressure can be calculated with the hydrostatic pressure formula, where ${rho} is the density of mercury (13&nbsp;600&nbsp;kg/m³) and ${h} is the height of the column: ${p0} = 13&nbsp;600&nbsp;kg/m³ × 9.8&nbsp;N/kg × 0.76&nbsp;m ≈ 101&nbsp;300&nbsp;Pa.` },
    { t: "fbox", titlu: "atmospheric pressure (from Torricelli's experiment)", f: `${p0} = ${rho} · ${g} · ${h}`, q: ["p0", "rho", "g", "h"],
      nota: "ρ is the density of mercury, h is the height of the mercury column in the tube." },
    { t: "def", titlu: "Normal atmospheric pressure", h: "<p>The atmospheric pressure equal to the pressure of a 760&nbsp;mm column of mercury is called <b>normal atmospheric pressure</b>: p<sub>0</sub> = 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa.</p><p>The unit <b>millimetre of mercury</b> (mm Hg) is often used in meteorology and in medicine: 1&nbsp;mm Hg ≈ 133.3&nbsp;Pa.</p>" },
    { t: "ist", img: "img/savant-torricelli.webp", sursa: "Torricelli with the barometer, portrait", titlu: "Evangelista Torricelli (1608–1647)", h: "An Italian physicist and mathematician, a pupil of Galileo Galilei. He introduced the idea of atmospheric pressure and proposed the first way to measure it. Watching the mercury tube every day, he noticed that the height of the column changed from day to day along with the weather." },
    { t: "p", h: "Atmospheric pressure is not constant. It <b>decreases as altitude increases</b>, because a thinner and less dense layer of air remains above. Near the ground, for every rise of about 12&nbsp;m the pressure falls by about 1&nbsp;mm Hg. In 1648, at Pascal's suggestion, the pressure was measured at the foot of a mountain and at its top: at the top the mercury column was almost 85&nbsp;mm shorter. Pressure also depends on the weather: it usually falls before rainy weather and rises in clear weather." },
    { t: "stop", q: "On the ground floor of a tall building a barometer reads 760&nbsp;mm Hg. What will it read on the roof?",
      opt: ["more than 760&nbsp;mm Hg", "less than 760&nbsp;mm Hg", "still 760&nbsp;mm Hg"], c: 1,
      ex: "On the roof the layer of air above is thinner, so the atmospheric pressure is lower.",
      indiciu: "How does atmospheric pressure change with altitude?" },
    { t: "sim", nume: "torricelli" },
    { t: "p", h: "A mercury tube is hard to carry and dangerous, because mercury vapour is toxic. That is why in practice atmospheric pressure is measured with an <b>aneroid barometer</b> (\"without liquid\")." },
    { t: "fig", id: "barometru", foto: "img/t33-barometru.webp", h: 668, cap: "The aneroid barometer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18, y: 57, t: "The metal box", d: "Part of the air has been pumped out of it. Its lid is a thin, elastic, corrugated membrane.", k: ["cutie"] },
        { x: 36.5, y: 28, t: "The spring", d: "When atmospheric pressure rises, the membrane bends down. When the pressure falls, the spring lifts it.", k: ["resort"] },
        { x: 39, y: 71, t: "The levers", d: "They pass the very small movement of the membrane on to the pointer and magnify it.", k: ["parghie"] },
        { x: 95, y: 40, t: "The pointer and the scale", d: "The pointer turns in front of a scale marked in millimetres of mercury or in hectopascals.", k: ["ac"] }
      ] },
    { t: "stop", q: "How long would the tube have had to be if Torricelli had used water instead of mercury?",
      opt: ["0.76&nbsp;m", "7.6&nbsp;m", "about 10&nbsp;m", "100&nbsp;m"], c: 2,
      ex: "Water is 13.6 times less dense than mercury, so the column would be 13.6 times taller: 0.76&nbsp;m × 13.6 ≈ 10.3&nbsp;m.",
      indiciu: "Mercury is 13.6 times denser than water." },
    { t: "ext", titlu: "For the curious", h: "In the middle of the 17th century the mayor of Magdeburg, Otto von Guericke, joined two copper hemispheres and pumped the air out from between them. Two teams of eight horses each could not pull them apart: atmospheric pressure pressed the hemispheres together. When air was let back in, the hemispheres came apart by themselves." },
    { t: "fig", id: "foto-magdeburg", foto: "img/t33-magdeburg.webp", alt: "The Magdeburg hemispheres (simplified reconstruction).", cap: "The Magdeburg hemispheres (simplified reconstruction). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50, y: 76, t: "Inside the sphere", d: "The air has been pumped out, so almost nothing presses on the hemispheres from inside.", k: ["v"] },
        { x: 39, y: 24, t: "Atmospheric pressure", d: "The air presses from all sides and holds the hemispheres together.", k: ["a"] },
        { x: 53, y: 41, t: "The tap", d: "When it is opened, air enters and the pressures become equal. The hemispheres come apart by themselves.", k: ["r"] },
        { x: 20, y: 82, t: "The horses", d: "Eight horses pulled on each side. The picture shows fewer, and the sphere is drawn larger than the real one.", k: ["c"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: the atmosphere works for us</b> <table class="tab"><tr><th>Object</th><th>What we do</th><th>What atmospheric pressure does</th></tr><tr><td>A drinking straw</td><td>we remove some of the air from it</td><td>it pushes the juice up</td></tr><tr><td>A suction-cup hook</td><td>we press the air out from under the cup</td><td>it presses the cup against the wall</td></tr><tr><td>A syringe</td><td>we pull the plunger</td><td>it pushes the liquid into the syringe</td></tr><tr><td>A jar of preserves</td><td>the air in it was thinned by boiling</td><td>it keeps the lid pressed down until we open it</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the suction-cup hook", enunt: `A suction cup with an area of 20&nbsp;cm² is stuck to a tile. We assume that no air is left under it. With what force does the atmosphere press it against the wall? (take ${q("p0")} = 100&nbsp;kPa)`,
      seDa: [`${q("S")} = 20&nbsp;cm²`, `${q("p0")} = 100&nbsp;kPa`], si: [`${q("S")} = 0.002&nbsp;m²`, `${q("p0")} = 100&nbsp;000&nbsp;Pa`],
      pasi: [`From ${q("p")} = ${fr(`${q("Fn")}`, `${q("S")}`)} we get ${q("Fn")} = ${q("p0")} · ${q("S")}`, `${q("Fn")} = 100&nbsp;000&nbsp;Pa × 0.002&nbsp;m² = 200&nbsp;N`, `In reality a little air remains, so the force is smaller.`], r: `${q("Fn")} = 200&nbsp;N` },
    { t: "exemplu", titlu: "Solved problem: the phone that counts floors", enunt: `Some phones and watches have a barometer. You went up in a lift and the pressure fell by 2&nbsp;mm Hg. Near the ground the pressure falls by 1&nbsp;mm Hg for every 12&nbsp;m climbed. One floor is 3&nbsp;m high. How many floors did you go up? By how many pascals did the pressure fall? (1&nbsp;mm Hg ≈ 133.3&nbsp;Pa)`,
      seDa: [`Δ${q("p0")} = 2&nbsp;mm Hg`, `1&nbsp;mm Hg → 12&nbsp;m`, `one floor: 3&nbsp;m`], si: [`Δ${q("p0")} = 2 × 133.3&nbsp;Pa ≈ 267&nbsp;Pa`],
      pasi: [`${q("h")} = 2 × 12&nbsp;m = 24&nbsp;m`, `The number of floors: ${fr(`24&nbsp;m`, `3&nbsp;m`)} = 8`], r: `8 floors; the pressure fell by about 267&nbsp;Pa` },
    { t: "ret", titlu: "Remember", h: `<p>The atmosphere presses on all bodies. Normal atmospheric pressure is ${p0} = 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa.</p><p>Atmospheric pressure decreases with altitude and changes with the weather. It is measured with an aneroid barometer.</p>` },
    { t: "marimi", lista: ["p0", "rho", "g", "h"] },
    { t: "concepte", lista: ["atmospheric pressure", "Torricelli's experiment", "Torricellian vacuum", "normal atmospheric pressure", "millimetre of mercury", "altitude", "aneroid barometer"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Who was the first to measure atmospheric pressure?",
      opt: ["Blaise Pascal", "Evangelista Torricelli", "Archimedes", "Isaac Newton"], c: 1, ex: "Torricelli, in 1643, using a tube filled with mercury." },
    { id: "q2", tip: "comp", text: "Normal atmospheric pressure equals the pressure of a mercury column ___ mm high.", num: true, c: [760], ex: "760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa." },
    { id: "q3", tip: "af", text: "Atmospheric pressure decreases as altitude increases.", c: true, ex: "True: a thinner and thinner, less dense layer of air remains above." },
    { id: "q4", tip: "af", text: "In the same place, atmospheric pressure is the same every day.", c: false, ex: "False. Torricelli noticed that the pressure changes from day to day along with the weather." },
    { id: "q5", tip: "comp", text: "The instrument used in practice to measure atmospheric pressure without a liquid is called an ___ barometer.", c: ["aneroid"], ex: "The aneroid barometer." },
    { id: "q6", tip: "unic", text: "The tube in Torricelli's experiment is tilted. What happens to the height of the mercury column, measured vertically?",
      opt: ["it increases", "it decreases", "it stays the same"], c: 2, ex: "Pressure depends only on the vertical height. The mercury rises further along the tube, but the vertical height stays the same." },
    { id: "q7", tip: "mult", text: "Tick the phenomena that are explained by the action of atmospheric pressure.",
      opt: ["the liquid rises into a dropper when we let go of the rubber bulb", "a suction cup sticks to the tiles", "a boat floats on a lake", "we drink juice through a straw", "a sharp knife cuts bread easily"], c: [0, 1, 3],
      ex: "In the dropper, the suction cup and the straw the air inside is thinned out, and the atmosphere presses on the liquid or the suction cup from outside." },
    { id: "q8", tip: "comp", text: "A pressure of 760&nbsp;mm Hg is about ___ kPa (round to whole numbers).", num: true, c: [101], ex: "760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa ≈ 101&nbsp;kPa." },
    { id: "q9", tip: "unic", text: "What is the mass of the air in a room with a volume of 50&nbsp;m³? (air density ≈ 1.2&nbsp;kg/m³)",
      opt: ["1.2&nbsp;kg", "6&nbsp;kg", "60&nbsp;kg", "600&nbsp;kg"], c: 2, ex: "m = ρ · V = 1.2&nbsp;kg/m³ × 50&nbsp;m³ = 60&nbsp;kg." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Express an atmospheric pressure of 750&nbsp;mm Hg in pascals. (1&nbsp;mm Hg ≈ 133.3&nbsp;Pa)",
      cer: [{ l: p0, u: "Pa", v: 99975, tol: 0.005 }],
      rez: { seDa: [`${p0} = 750&nbsp;mm Hg`, "1&nbsp;mm Hg ≈ 133.3&nbsp;Pa"], si: [`${p0} = 750 × 133.3&nbsp;Pa`], pasi: [`${p0} = 750 × 133.3&nbsp;Pa = 99&nbsp;975&nbsp;Pa ≈ 100&nbsp;kPa`], r: `${p0} ≈ 99&nbsp;975&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "A glass flask with air in it has a mass of 312.4&nbsp;g, and 310&nbsp;g after the air is pumped out. What were the mass and the volume of the air pumped out? (air density 1.2&nbsp;kg/m³)",
      cer: [{ l: m, u: "g", v: 2.4 }, { l: V, u: "L", v: 2 }],
      indiciu: "The mass of the air is the difference between the two weighings. Volume: V = m : ρ.",
      rez: { seDa: ["312.4&nbsp;g; 310&nbsp;g", `${rho} = 1.2&nbsp;kg/m³`], si: [`${m} = 312.4&nbsp;g − 310&nbsp;g = 2.4&nbsp;g = 0.0024&nbsp;kg`],
        pasi: [`${V} = ${fr(m, rho)} = ${fr("0.0024&nbsp;kg", "1.2&nbsp;kg/m³")} = 0.002&nbsp;m³ = 2&nbsp;L`], r: `${m} = 2.4&nbsp;g; ${V} = 2&nbsp;L` } },
    { id: "p3", nivel: 2, text: "How high would the water column be in a tube like Torricelli's, at an atmospheric pressure of 101&nbsp;300&nbsp;Pa? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 10.13 }],
      rez: { seDa: [`${p0} = 101&nbsp;300&nbsp;Pa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["the data are in SI units"], pasi: [`${h} = ${fr(p0, `${rho} · ${g}`)} = ${fr("101&nbsp;300&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} ≈ 10.13&nbsp;m`], r: `${h} ≈ 10&nbsp;m` } },
    { id: "p4", nivel: 2, text: "The blood pressure of a healthy person is about 120 and 80&nbsp;mm Hg. Express these values in kilopascals. (1&nbsp;mm Hg ≈ 133.3&nbsp;Pa)",
      cer: [{ l: p1, u: "kPa", v: 15.996 }, { l: p2, u: "kPa", v: 10.664 }],
      rez: { seDa: [`${p1} = 120&nbsp;mm Hg`, `${p2} = 80&nbsp;mm Hg`], si: [`${p1} = 120 × 133.3&nbsp;Pa = 15&nbsp;996&nbsp;Pa`, `${p2} = 80 × 133.3&nbsp;Pa = 10&nbsp;664&nbsp;Pa`], pasi: ["1&nbsp;kPa = 1000&nbsp;Pa, so we divide by 1000."], r: `${p1} ≈ 16.0&nbsp;kPa; ${p2} ≈ 10.7&nbsp;kPa` } },
    { id: "p5", nivel: 2, text: "With what force does the atmosphere press on a table top measuring 1.2&nbsp;m × 0.6&nbsp;m at a pressure of 100&nbsp;kPa? Why doesn't the table break?",
      cer: [{ l: q("F"), u: "N", v: 72000 }],
      indiciu: "F = p · S. Think about the air under the table too.",
      rez: { seDa: [`${p0} = 100&nbsp;kPa`, "a = 1.2&nbsp;m; b = 0.6&nbsp;m"], si: [`${p0} = 100&nbsp;000&nbsp;Pa`],
        pasi: [`${S} = a · b = 1.2&nbsp;m × 0.6&nbsp;m = 0.72&nbsp;m²`, `${q("F")} = ${p0} · ${S} = 100&nbsp;000&nbsp;Pa × 0.72&nbsp;m² = 72&nbsp;000&nbsp;N`, "The air also presses on the table top from below, with almost the same force, so the forces balance."], r: `${q("F")} = 72&nbsp;000&nbsp;N` } },
    { id: "p6", nivel: 3, text: "At the base of a tower a barometer reads 760&nbsp;mm Hg, and at its top 752&nbsp;mm Hg. Assuming the pressure falls by 1&nbsp;mm Hg for every 12&nbsp;m of climb, estimate the height of the tower. Express the pressure at the top in pascals. (1&nbsp;mm Hg ≈ 133.3&nbsp;Pa)",
      cer: [{ l: h, u: "m", v: 96 }, { l: `${p0} (top)`, u: "Pa", v: 100241.6, tol: 0.005 }],
      rez: { seDa: [`${p1} = 760&nbsp;mm Hg`, `${p2} = 752&nbsp;mm Hg`, "1&nbsp;mm Hg per 12&nbsp;m"], si: ["1&nbsp;mm Hg ≈ 133.3&nbsp;Pa"],
        pasi: ["The pressure fell by 760 − 752 = 8&nbsp;mm Hg", `${h} = 8 × 12&nbsp;m = 96&nbsp;m`, `${p0} = 752 × 133.3&nbsp;Pa ≈ 100&nbsp;242&nbsp;Pa`], r: `${h} ≈ 96&nbsp;m; ${p0} ≈ 100&nbsp;kPa` } }
  ]
};

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "An inflated ball is hard, and a soap bubble is round. The molecules of a gas hit the walls from all sides. You will learn why gases exert pressure and how pressure is transmitted in liquids and gases.",
  invata: [
    { t: "p", h: "All bodies, gases included, are made of particles (molecules). The molecules of a gas move at random and collide both with each other and with the walls of the container. At each collision a molecule presses on the wall with a very small force. But there are so many molecules that together they create a considerable pressure. For example, the air in a car tyre has a pressure of about 200&nbsp;kPa." },
    { t: "fig", id: "gazP", foto: "img/t34-vas.webp", h: 756, cap: "The gas molecules hit the walls of the container from all sides. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 44, y: 24, t: "The molecules", d: "They move at random, in all directions, at high speeds.", k: ["mol"] },
        { x: 85, y: 45, t: "Hitting the wall", d: "When it hits the wall, a molecule acts on it with a very small force, perpendicular to the wall.", k: ["lov"] },
        { x: 50, y: 94, t: "All the walls", d: "The molecules hit all the walls equally often, so the gas presses equally on each of them.", k: ["pereti"] }
      ] },
    { t: "def", titlu: "Gas pressure", h: "<p>The pressure of a gas is caused by the <b>collisions of the molecules</b> of the gas with the walls of the container.</p><p>The pressure of a gas increases if we reduce its volume (compress it), put more gas into the same container (pump it in) or heat it.</p>" },
    { t: "sim", nume: "gaz" },
    { t: "stop", q: "You cover the opening of a syringe full of air with your finger and push the plunger. What happens to the air pressure in the syringe?",
      opt: ["it increases", "it decreases", "it stays the same"], c: 0,
      ex: "The volume decreases, the same molecules hit the walls more often, so the pressure rises. You feel the plunger pushing you back.",
      indiciu: "What happens to the number of hits on the wall when the space gets smaller?" },
    { t: "p", h: "A balloon with a little air in it, placed under a glass bell jar, swells up when the air is pumped out from under the bell jar. The balloon becomes round: the gas inside presses equally in all directions. What happens if we press on a liquid or a gas that is enclosed?" },
    { t: "fig", id: "foto-balon", foto: "img/t34-balon.webp", alt: "The same tied balloon under a bell jar with air and under one from which the air has been pumped out.", cap: "The same tied balloon under a bell jar with air and under one from which the air has been pumped out. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13, y: 67, t: "There is air under the jar", d: "The outside air presses on the balloon and keeps it small.", k: ["m"] },
        { x: 63, y: 30, t: "The air has been pumped out", d: "Almost nothing presses from outside. The gas inside swells the balloon although we added no air.", k: ["a"] },
        { x: 89, y: 48, t: "The round shape", d: "The gas presses equally in all directions, so the balloon becomes round.", k: ["f"] }
      ] },
    { t: "fig", id: "pascal", cap: "Pascal's ball, step by step. Use the arrows.", pasi: [
        { t: "The ball with holes and the cylinder are full of water. The piston is not being pushed.", on: ["bila"], ascunde: ["forta", "jet"] },
        { t: "We push the piston towards the ball with the force F. The water in front of the piston receives extra pressure.", on: ["forta"], ascunde: ["jet"] },
        { t: "Water spurts out of <b>all</b> the holes equally strongly: the pressure was transmitted in all directions, not only in the direction of the force.", on: ["jet", "forta"] }
      ] },
    { t: "def", titlu: "Pascal's law", h: "<p>Pressure applied to a liquid or a gas is transmitted <b>equally in all directions</b>.</p>" },
    { t: "p", h: "A solid passes a force on only in the direction in which it acts: if you push on a nail, it goes in only forwards. The particles of liquids and gases can move freely relative to each other, so the transmission of pressure takes place in all directions. Pascal's law explains why soap bubbles and balloons are round and why a bottle full of water can break if you hit its stopper." },
    { t: "fig", id: "manometruM", foto: "img/t34-manometru.webp", h: 668, cap: "The metal (tube) manometer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 33, y: 88, t: "The connector", d: "Through it the gas or liquid enters the manometer tube.", k: ["rac"] },
        { x: 42, y: 30, t: "The curved metal tube", d: "It is a thin tube bent into an arc. When the pressure inside it rises, the tube straightens a little.", k: ["tub"] },
        { x: 12, y: 72, t: "The pointer", d: "It is linked to the end of the tube and turns when the tube straightens.", k: ["ac"] },
        { x: 94, y: 86, t: "The scale", d: "It shows the pressure, usually in kilopascals, bars or megapascals.", k: ["scala"] }
      ] },
    { t: "p", h: "Metal manometers are used to measure the air pressure in tyres, the gas in cylinders and the oil in engines." },
    { t: "exp", titlu: "Experiment", h: "Fill a plastic bag with water and tie it well. Over the sink, make a few holes with a needle in different parts of the bag, then squeeze the bag gently from the top. From which holes does the water spurt? Which law have you checked?" },
    { t: "fig", id: "foto-punga", foto: "img/t34-punga.webp", alt: "The bag of water, squeezed gently from the top. Answer the question first, then check.", cap: "The bag of water, squeezed gently from the top. Answer the question first, then check. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37, y: 37, t: "We squeeze the bag", d: "The hands press the water only at the top.", k: ["s"] },
        { x: 24, y: 78, t: "The holes", d: "Water spurts out of <b>all</b> the holes, perpendicular to the bag: pressure is transmitted equally in all directions. This is Pascal's law.", k: ["j"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "It is said that Galileo Galilei noticed that an empty bottle does not break if you hit its stopper with a wooden bar. But if the bottle is full of water and stoppered, the same blow smashes it to pieces. The force of the blow creates a large pressure under the stopper, which is transmitted through the water to the whole surface of the bottle." },
    { t: "p", uz: 1, h: `<b>From everyday life: the pressure of gases and liquids</b> <table class="tab"><tr><th>Object</th><th>What happens</th><th>Explanation</th></tr><tr><td>A tube of toothpaste</td><td>you press anywhere and the paste comes out at the end</td><td>the pressure is transmitted in all directions</td></tr><tr><td>A bicycle pump</td><td>the tyre becomes hard</td><td>more gas in the same volume</td></tr><tr><td>A ball left in the cold</td><td>it goes soft</td><td>cold gas presses less</td></tr><tr><td>A spray can</td><td>it must not be kept near fire</td><td>the heated gas can burst the can</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the tube of toothpaste", enunt: `You press a tube of toothpaste with a force of 10&nbsp;N over an area of 4&nbsp;cm². What extra pressure appears in the paste? With what force does it push the cap if the area of the opening is 0.5&nbsp;cm²?`,
      seDa: [`<i>F</i><sub>1</sub> = 10&nbsp;N`, `<i>S</i><sub>1</sub> = 4&nbsp;cm²`, `<i>S</i><sub>2</sub> = 0.5&nbsp;cm²`], si: [`<i>S</i><sub>1</sub> = 0.0004&nbsp;m²`, `<i>S</i><sub>2</sub> = 0.00005&nbsp;m²`],
      pasi: [`${q("p")} = ${fr(`<i>F</i><sub>1</sub>`, `<i>S</i><sub>1</sub>`)} = ${fr(`10&nbsp;N`, `0.0004&nbsp;m²`)} = 25&nbsp;000&nbsp;Pa`, `The paste transmits the pressure equally in all directions (Pascal's law):`, `<i>F</i><sub>2</sub> = ${q("p")} · <i>S</i><sub>2</sub> = 25&nbsp;000&nbsp;Pa × 0.00005&nbsp;m² = 1.25&nbsp;N`], r: `${q("p")} = 25&nbsp;kPa; <i>F</i><sub>2</sub> = 1.25&nbsp;N` },
    { t: "exemplu", titlu: "Solved problem: the aeroplane window", enunt: `In the cabin of a plane the air pressure is 80&nbsp;kPa, while outside, at high altitude, it is 30&nbsp;kPa. With what extra force is a window with an area of 0.08&nbsp;m² pushed outwards?`,
      seDa: [`<i>p</i><sub>1</sub> = 80&nbsp;kPa`, `<i>p</i><sub>2</sub> = 30&nbsp;kPa`, `${q("S")} = 0.08&nbsp;m²`], si: [`<i>p</i><sub>1</sub> = 80&nbsp;000&nbsp;Pa`, `<i>p</i><sub>2</sub> = 30&nbsp;000&nbsp;Pa`],
      pasi: [`The pressure difference: 80&nbsp;000&nbsp;Pa − 30&nbsp;000&nbsp;Pa = 50&nbsp;000&nbsp;Pa`, `${q("F")} = 50&nbsp;000&nbsp;Pa × 0.08&nbsp;m² = 4000&nbsp;N`, `This is the weight of a body of about 400&nbsp;kg, which is why the window is thick and firmly fixed.`], r: `${q("F")} = 4000&nbsp;N` },
    { t: "ret", titlu: "Remember", h: "<p>The pressure of a gas is caused by the collisions of the molecules with the walls of the container. It increases when the gas is compressed, pumped in or heated.</p><p>Pascal's law: pressure applied to a liquid or a gas is transmitted equally in all directions. The pressure of liquids and gases is measured with manometers.</p>" },
    { t: "marimi", lista: ["p", "Fn", "S"] },
    { t: "concepte", lista: ["gas pressure", "collisions of the molecules", "Pascal's law", "transmission of pressure", "metal manometer"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What produces the pressure of a gas on the walls of the container?",
      opt: ["the weight of the container", "the collisions of the molecules with the walls", "light", "friction against the walls"], c: 1, ex: "The gas molecules keep hitting the walls of the container." },
    { id: "q2", tip: "af", text: "A gas enclosed in a container presses equally on all the walls.", c: true, ex: "True: the molecules move at random and hit all the walls equally often." },
    { id: "q3", tip: "af", text: "A solid transmits pressure equally in all directions.", c: false, ex: "False. A solid passes a force on only in its own direction. Pascal's law is for liquids and gases." },
    { id: "q4", tip: "mult", text: "Tick the ways in which the air pressure in a ball increases.",
      opt: ["we pump air into it", "we leave it in the sun", "we take it to a cold place", "we squeeze it, reducing its volume", "we let a little air out of it"], c: [0, 1, 3],
      ex: "The pressure increases when we put gas in, when we heat it or when we reduce its volume." },
    { id: "q5", tip: "comp", text: "Pressure applied to a liquid or a gas is transmitted equally in all ___ .", c: ["directions"], ex: "Pascal's law." },
    { id: "q6", tip: "unic", text: "Why are soap bubbles round?",
      opt: ["because the air inside presses equally in all directions", "because soap is heavy", "because the wind rounds them"], c: 0, ex: "The gas presses equally on every part of the film, so it takes the shape of a sphere." },
    { id: "q7", tip: "unic", text: "Why are gas cylinders not kept in the sun?",
      opt: ["the gas cools down", "when heated the gas pressure rises, and the cylinder can burst", "the cylinder gets smaller"], c: 1, ex: "Heated gas hits the walls more often and harder: the pressure rises." },
    { id: "q8", tip: "pot", text: "Match the instrument with the quantity it measures.",
      st: ["the manometer", "the barometer", "the dynamometer", "the scales"], dr: ["force", "the pressure of liquids and gases", "mass", "atmospheric pressure"], c: [1, 3, 0, 2] },
    { id: "q9", tip: "af", text: "When a lorry is loaded, the air pressure in its tyres increases.", c: true, ex: "True: the tyres flatten a little, the volume of the air decreases and its pressure rises." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A tyre gauge reads 2.2&nbsp;bar. Express this pressure in kilopascals and in pascals. (1&nbsp;bar = 100&nbsp;000&nbsp;Pa)",
      cer: [{ l: `${p} =`, u: "kPa", v: 220 }, { l: `${p} =`, u: "Pa", v: 220000 }],
      rez: { seDa: [`${p} = 2.2&nbsp;bar`], si: [`${p} = 2.2 × 100&nbsp;000&nbsp;Pa = 220&nbsp;000&nbsp;Pa = 220&nbsp;kPa`], pasi: ["The conversion is the solution itself."], r: `${p} = 220&nbsp;kPa = 220&nbsp;000&nbsp;Pa` } },
    { id: "p2", nivel: 1, text: "The plunger of a syringe has an area of 2&nbsp;cm². With what force must the plunger be pushed so that the water pressure in the closed syringe rises by 50&nbsp;kPa?",
      cer: [{ l: q("F"), u: "N", v: 10 }],
      rez: { seDa: [`${S} = 2&nbsp;cm²`, `${p} = 50&nbsp;kPa`], si: [`${S} = 0.0002&nbsp;m²`, `${p} = 50&nbsp;000&nbsp;Pa`], pasi: [`${q("F")} = ${p} · ${S} = 50&nbsp;000&nbsp;Pa × 0.0002&nbsp;m² = 10&nbsp;N`], r: `${q("F")} = 10&nbsp;N` } },
    { id: "p3", nivel: 2, text: "The air in a bicycle inner tube presses with a pressure 300&nbsp;kPa higher than the pressure of the outside air. With what extra force does the air press on a part of the tube with an area of 4&nbsp;cm²?",
      cer: [{ l: q("F"), u: "N", v: 120 }],
      rez: { seDa: [`${p} = 300&nbsp;kPa`, `${S} = 4&nbsp;cm²`], si: [`${p} = 300&nbsp;000&nbsp;Pa`, `${S} = 0.0004&nbsp;m²`], pasi: [`${q("F")} = ${p} · ${S} = 300&nbsp;000&nbsp;Pa × 0.0004&nbsp;m² = 120&nbsp;N`], r: `${q("F")} = 120&nbsp;N` } },
    { id: "p4", nivel: 2, text: "In a closed container full of water, we push a piston with an area of 5&nbsp;cm² with a force of 20&nbsp;N. What extra pressure appears in the water? With what extra force does the water press on a side wall with an area of 0.1&nbsp;m²?",
      cer: [{ l: p, u: "Pa", v: 40000 }, { l: q("F"), u: "N", v: 4000 }],
      indiciu: "By Pascal's law, the extra pressure is the same throughout the water.",
      rez: { seDa: [`${F1} = 20&nbsp;N`, `${S1} = 5&nbsp;cm²`, `${S2} = 0.1&nbsp;m²`], si: [`${S1} = 0.0005&nbsp;m²`],
        pasi: [`${p} = ${fr(F1, S1)} = ${fr("20&nbsp;N", "0.0005&nbsp;m²")} = 40&nbsp;000&nbsp;Pa`, `The pressure is transmitted equally in all directions: ${F2} = ${p} · ${S2} = 40&nbsp;000&nbsp;Pa × 0.1&nbsp;m² = 4000&nbsp;N`], r: `${p} = 40&nbsp;kPa; ${F2} = 4000&nbsp;N` } },
    { id: "p5", nivel: 2, text: "A manometer connected to a water main reads 250&nbsp;kPa. At what depth in a lake would the hydrostatic pressure of the water be the same? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 25 }],
      rez: { seDa: [`${p} = 250&nbsp;kPa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: [`${p} = 250&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("250&nbsp;000&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 25&nbsp;m`], r: `${h} = 25&nbsp;m` } },
    { id: "p6", nivel: 3, text: "A bottle full of water is closed with a stopper with an area of 3&nbsp;cm². We hit the stopper with a force of 60&nbsp;N. What extra pressure appears in the water, and with what extra force does the water press on the bottom of the bottle, which has an area of 50&nbsp;cm²? Explain why the bottle can break.",
      cer: [{ l: p, u: "Pa", v: 200000 }, { l: q("F"), u: "N", v: 1000 }],
      rez: { seDa: [`${F1} = 60&nbsp;N`, `${S1} = 3&nbsp;cm²`, `${S2} = 50&nbsp;cm²`], si: [`${S1} = 0.0003&nbsp;m²`, `${S2} = 0.005&nbsp;m²`],
        pasi: [`${p} = ${fr(F1, S1)} = ${fr("60&nbsp;N", "0.0003&nbsp;m²")} = 200&nbsp;000&nbsp;Pa`, `${F2} = ${p} · ${S2} = 200&nbsp;000&nbsp;Pa × 0.005&nbsp;m² = 1000&nbsp;N`, "The pressure is transmitted to the whole surface of the bottle. The forces on the bottom and the walls are much greater than the blow, so the bottle can break."],
        r: `${p} = 200&nbsp;kPa; ${F2} = 1000&nbsp;N` } }
  ]
};

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "A kettle, a watering can, a town's water supply and a car's brakes have something in common: in them the liquid passes from one part to another. You will learn the law of communicating vessels and how a hydraulic press turns a small force into a large one.",
  invata: [
    { t: "p", h: "Liquids have no shape of their own: they take the shape of the container they are poured into. It is interesting to see how a liquid settles in containers that are joined together, for example in the body of a kettle and in its spout." },
    { t: "def", titlu: "Communicating vessels", h: "<p>Containers joined together at the bottom, so that the liquid can pass from one to another, are called <b>communicating vessels</b>.</p>" },
    { t: "fig", id: "vase", foto: "img/t35-vase.webp", h: 632, cap: "Communicating vessels. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 72.5, y: 82, t: "The U-shaped tube", d: "However much we tilt the tube, the water settles at the same level in both arms.", k: ["u"] },
        { x: 21, y: 32, t: "Containers of different shapes", d: "Even if the containers are wide, narrow or slanted, the water reaches the same level in all of them.", k: ["forme"] },
        { x: 93, y: 46, t: "The kettle", d: "The body of the kettle and its spout form communicating vessels. The kettle can be filled only up to the level of the spout.", k: ["ceai"] }
      ] },
    { t: "def", titlu: "The law of communicating vessels", h: "<p>In communicating vessels containing the same liquid at rest, the free surfaces of the liquid are <b>at the same level</b>.</p>" },
    { t: "p", h: "Why? Imagine a thin layer of liquid right where the vessels join. From the left it is pressed by the column in the first vessel, with the pressure ρ · g · h<sub>1</sub>, and from the right by the column in the second vessel, with ρ · g · h<sub>2</sub>. If the levels were different, the pressures would be different, and the liquid would flow towards the side with the lower pressure until the levels became equal." },
    { t: "stop", q: "The spout of a kettle is lower than the rim of the lid. Up to what level can the kettle be filled with water?",
      opt: ["up to the rim of the lid", "up to the level of the spout", "only halfway"], c: 1,
      ex: "The kettle and its spout are communicating vessels. When the water reaches the level of the spout, it starts to pour out.",
      indiciu: "Apply the law of communicating vessels." },
    { t: "p", h: "The water supply of towns and villages is based on the law of communicating vessels: water is pumped into a <b>water tower</b> or into a tank on high ground and flows through pipes into homes, at heights lower than the water level in the tower. River locks, fountains, artesian wells and the glass gauge that shows the water level in a boiler work by the same law." },
    { t: "fig", id: "foto-turn", foto: "img/t35-turn.webp", alt: "Water supply from a water tower: the tank and the pipes are communicating vessels.", cap: "Water supply from a water tower: the tank and the pipes are communicating vessels. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31, y: 17, t: "The tank", d: "Water is pumped into the tank of the tower, higher than all the houses.", k: ["t"] },
        { x: 47, y: 90, t: "The pipe", d: "It runs underground and connects the tower to every house.", k: ["c"] },
        { x: 84, y: 63, t: "The tap in the house", d: "It is lower than the water in the tank by h. The pressure at the tap is p = ρ · g · h, so the water flows without another pump.", k: ["h"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "The law of communicating vessels holds only for the same liquid. If we pour water into a U-tube and add oil to one arm, the levels are no longer equal. The pressures of the columns above the boundary level are equal: ρ<sub>1</sub> · h<sub>1</sub> = ρ<sub>2</sub> · h<sub>2</sub>. Oil, being lighter, forms a taller column than water." },
    { t: "p", h: `Pascal's law is the basis of hydraulic machines. The simplest one is the <b>hydraulic press</b>. It has two cylinders of different diameters, joined together, filled with oil and closed by pistons. We push the small piston, with area ${S1}, with the force ${F1}. Under it there is the pressure ${p} = ${fr(F1, S1)}. By Pascal's law, this pressure is passed on unchanged to the large piston, with area ${S2}, which is pushed upwards with the force ${F2} = ${p} · ${S2}.` },
    { t: "fig", id: "presa", foto: "img/s-depozit.webp", h: 756, cap: "The hydraulic press. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8, y: 50, t: "The small piston", d: "We act on it with a small force F<sub>1</sub>, pointing downwards.", k: ["mic"] },
        { x: 86, y: 56, t: "The large piston", d: "The oil pushes it upwards with the force F<sub>2</sub>, which is as many times greater than F<sub>1</sub> as its area is greater.", k: ["mare"] },
        { x: 41, y: 86, t: "The oil", d: "It passes the pressure on from the small piston to the large one, equally in all directions.", k: ["ulei"] },
        { x: 47, y: 40, t: "The body being pressed", d: "The large piston lifts or presses the body placed on it: a car, a bale of hay, a metal part.", k: ["corp"] }
      ] },
    { t: "fbox", titlu: "the hydraulic press", f: `${fr(F2, F1)} = ${fr(S2, S1)}`, q: ["F", "S"],
      forme: { F: `${F2} = ${F1} · ${fr(S2, S1)}`, S: `${S2} = ${S1} · ${fr(F2, F1)}` },
      nota: "The force acting on the large piston is as many times greater as its area is greater than the area of the small piston." },
    { t: "p", h: "The press gives us a gain in force, but not in distance: the small piston has to be pushed a long way down while the large one rises only a little, because the volume of oil passing from one cylinder to the other is the same." },
    { t: "sim", nume: "presa" },
    { t: "exemplu", enunt: "The pistons of a hydraulic press have areas of 4&nbsp;cm² and 200&nbsp;cm². A force of 150&nbsp;N acts on the small piston. What force acts on the large piston?",
      seDa: [`${S1} = 4&nbsp;cm²`, `${S2} = 200&nbsp;cm²`, `${F1} = 150&nbsp;N`], si: ["The areas can be compared directly, in the same units (cm²)."],
      pasi: [`${fr(S2, S1)} = ${fr("200&nbsp;cm²", "4&nbsp;cm²")} = 50`, `${F2} = ${F1} · ${fr(S2, S1)} = 150&nbsp;N × 50 = 7500&nbsp;N`], r: `${F2} = 7500&nbsp;N` },
    { t: "fig", id: "frana", foto: "img/t35-frana.webp", h: 560, cap: "A car's hydraulic brake. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37, y: 64, t: "The brake pedal", d: "The driver presses the pedal with their foot, with a fairly small force.", k: ["pedala"] },
        { x: 43, y: 29, t: "The master cylinder", d: "Its piston pushes the brake fluid into the pipes.", k: ["princ"] },
        { x: 73, y: 24, t: "The pipe with brake fluid", d: "Through the fluid the pressure is passed on equally to all the wheels.", k: ["conducta"] },
        { x: 94, y: 70, t: "The wheel cylinder and the pads", d: "The larger pistons of the wheel cylinders press the brake pads hard against the disc fixed to the wheel.", k: ["roata"] }
      ] },
    { t: "exp", titlu: "Experiment", h: "Take two syringes without needles, a small one and a large one, and join them with a thin tube. Fill the system with water, with no air bubbles. Push the plunger of the small syringe and hold the plunger of the large syringe with your other hand. Then the other way round. In which case is it easier to hold? How do the plungers move?" },
    { t: "fig", id: "foto-seringi", foto: "img/t35-seringi.webp", alt: "Two joined syringes full of water. Try it first, then compare with the answer.", cap: "Two joined syringes full of water. Try it first, then compare with the answer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19, y: 35, t: "The small syringe", d: "Its piston has a small area, so the same pressure pushes it with a <b>small</b> force. It is easy to hold, but it moves a long way.", k: ["m"] },
        { x: 80, y: 30, t: "The large syringe", d: "Its piston has a large area, so the force is <b>large</b>: it is harder to hold. In return, it moves only a little.", k: ["g"] },
        { x: 48, y: 60, t: "The tube", d: "Through the water the pressure is transmitted equally to both syringes, by Pascal's law.", k: ["t"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>In communicating vessels with the same liquid at rest, the free surfaces are at the same level.</p><p>The hydraulic press is based on Pascal's law: ${fr(F2, F1)} = ${fr(S2, S1)}. The gain in force is as many times as the area of the large piston is greater than that of the small one.</p>` },
    { t: "marimi", lista: ["p", "F", "S"] },
    { t: "concepte", lista: ["communicating vessels", "law of communicating vessels", "water tower", "hydraulic press", "gain in force", "hydraulic brake"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the law of communicating vessels state?",
      opt: ["the liquid is higher in the wider container", "in communicating vessels with the same liquid, the free surfaces are at the same level", "the liquid is higher in the narrower container", "the pressure is greater in the larger container"], c: 1, ex: "The free surfaces of the same liquid at rest are at the same level." },
    { id: "q2", tip: "mult", text: "Tick the examples of communicating vessels.",
      opt: ["the kettle", "the watering can", "a glass", "the U-tube", "a closed bottle"], c: [0, 1, 3], ex: "The kettle and the watering can have a body joined to a spout, and the U-tube has two joined arms." },
    { id: "q3", tip: "af", text: "In a U-tube containing water, the water level is higher in the wider arm.", c: false, ex: "False. The level does not depend on how wide the arms are: it is the same." },
    { id: "q4", tip: "af", text: "The hydraulic press works on the basis of Pascal's law.", c: true, ex: "True: the pressure created by the small piston is passed on to the large piston." },
    { id: "q5", tip: "unic", text: "The area of the large piston of a press is 30 times greater than the area of the small piston. We push on the small piston with 50&nbsp;N. What force acts on the large piston?",
      opt: ["50&nbsp;N", "80&nbsp;N", "1500&nbsp;N", "1.7&nbsp;N"], c: 2, ex: "F<sub>2</sub> = 50&nbsp;N × 30 = 1500&nbsp;N." },
    { id: "q6", tip: "comp", text: "A car's hydraulic brake works on the basis of ___ 's law.", c: ["pascal", "pascal's"], ex: "Pascal's law: the pressure is passed on through the brake fluid to all the wheels." },
    { id: "q7", tip: "unic", text: "Why is a water tower built on high ground?",
      opt: ["the water rises through the pipes into homes up to the level of the water in the tower", "the water stays colder", "so that it can be seen from far away"], c: 0, ex: "The tower and the pipes form communicating vessels. The water can reach only the places that are lower than its level in the tower." },
    { id: "q8", tip: "pot", text: "Match the device with the law it is based on.",
      st: ["hydraulic press", "the kettle", "the boiler's water-level glass", "hydraulic brake"], dr: ["law of communicating vessels", "Pascal's law"], c: [1, 0, 0, 1] },
    { id: "q9", tip: "comp", text: "The small piston of a press has an area of 2&nbsp;cm², and the large one 80&nbsp;cm². How many times greater is the force on the large piston? ___", num: true, c: [40], ex: "80&nbsp;cm² : 2&nbsp;cm² = 40." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The pistons of a hydraulic press have areas of 5&nbsp;cm² and 500&nbsp;cm². A force of 200&nbsp;N acts on the small piston. What force acts on the large piston?",
      cer: [{ l: F2, u: "N", v: 20000 }],
      rez: { seDa: [`${S1} = 5&nbsp;cm²`, `${S2} = 500&nbsp;cm²`, `${F1} = 200&nbsp;N`], si: ["the areas are compared in the same units"], pasi: [`${fr(S2, S1)} = ${fr("500&nbsp;cm²", "5&nbsp;cm²")} = 100`, `${F2} = ${F1} · ${fr(S2, S1)} = 200&nbsp;N × 100 = 20&nbsp;000&nbsp;N`], r: `${F2} = 20&nbsp;000&nbsp;N = 20&nbsp;kN` } },
    { id: "p2", nivel: 1, text: "A tap is 25&nbsp;m below the water level in the water tower. What is the water pressure in the closed tap? (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 250000 }],
      rez: { seDa: [`${h} = 25&nbsp;m`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["the data are in SI units"], pasi: [`${p} = ${rho} · ${g} · ${h} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 25&nbsp;m = 250&nbsp;000&nbsp;Pa`], r: `${p} = 250&nbsp;kPa` } },
    { id: "p3", nivel: 2, text: "A car with a mass of 1200&nbsp;kg stands on the large piston of a press, with an area of 0.06&nbsp;m². The small piston has an area of 6&nbsp;cm². What force must be applied to the small piston to lift the car? (g = 10&nbsp;N/kg)",
      cer: [{ l: F2, u: "N", v: 12000 }, { l: F1, u: "N", v: 120 }],
      indiciu: "The large piston must balance the weight of the car.",
      rez: { seDa: [`${m} = 1200&nbsp;kg`, `${S2} = 0.06&nbsp;m²`, `${S1} = 6&nbsp;cm²`, g10], si: [`${S1} = 0.0006&nbsp;m²`],
        pasi: [`${F2} = ${G} = ${m} · ${g} = 1200&nbsp;kg × 10&nbsp;N/kg = 12&nbsp;000&nbsp;N`, `${fr(S2, S1)} = ${fr("0.06&nbsp;m²", "0.0006&nbsp;m²")} = 100`, `${F1} = ${fr(F2, "100")} = 120&nbsp;N`], r: `${F1} = 120&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Water comes out of a fountain at a pressure of 300&nbsp;kPa. How much higher than the fountain is the water level in the tank? (g = 10&nbsp;N/kg)",
      cer: [{ l: h, u: "m", v: 30 }],
      rez: { seDa: [`${p} = 300&nbsp;kPa`, `${rho} = 1000&nbsp;kg/m³`, g10], si: [`${p} = 300&nbsp;000&nbsp;Pa`], pasi: [`${h} = ${fr(p, `${rho} · ${g}`)} = ${fr("300&nbsp;000&nbsp;Pa", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 30&nbsp;m`], r: `${h} = 30&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Water was poured into a U-tube, and then oil (900&nbsp;kg/m³) was added to one arm. The oil column above the boundary level is 20&nbsp;cm high. What is the height of the water column in the other arm, above the same level? By how much do the levels differ?",
      cer: [{ l: `${h1} (water)`, u: "cm", v: 18 }, { l: "level difference", u: "cm", v: 2 }],
      indiciu: "At the boundary level the pressures of the columns are equal: ρ<sub>1</sub> · h<sub>1</sub> = ρ<sub>2</sub> · h<sub>2</sub>.",
      rez: { seDa: [`${r1} = 1000&nbsp;kg/m³`, `${r2} = 900&nbsp;kg/m³`, `${h2} = 20&nbsp;cm`], si: ["the heights can be left in centimetres"],
        pasi: [`${r1} · ${g} · ${h1} = ${r2} · ${g} · ${h2}, so ${h1} = ${fr(`${r2} · ${h2}`, r1)}`, `${h1} = ${fr("900&nbsp;kg/m³ × 20&nbsp;cm", "1000&nbsp;kg/m³")} = 18&nbsp;cm`, "Level difference: 20&nbsp;cm − 18&nbsp;cm = 2&nbsp;cm (the oil is higher)."], r: `${h1} = 18&nbsp;cm; difference 2&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "The small piston of a hydraulic press goes down 20&nbsp;cm, and the large piston rises 4&nbsp;mm. A force of 100&nbsp;N acts on the small piston, and its area is 3&nbsp;cm². Find the force with which the large piston presses on the body and the area of the large piston.",
      cer: [{ l: F2, u: "N", v: 5000 }, { l: S2, u: "cm²", v: 150 }],
      indiciu: "The volume of oil passing from one cylinder to the other is the same: S<sub>1</sub> · d<sub>1</sub> = S<sub>2</sub> · d<sub>2</sub>.",
      rez: { seDa: [`${F1} = 100&nbsp;N`, `${S1} = 3&nbsp;cm²`, "d<sub>1</sub> = 20&nbsp;cm", "d<sub>2</sub> = 4&nbsp;mm"], si: ["d<sub>1</sub> = 200&nbsp;mm"],
        pasi: [`The volume of oil is the same: ${S1} · d<sub>1</sub> = ${S2} · d<sub>2</sub>, so ${fr(S2, S1)} = ${fr("d<sub>1</sub>", "d<sub>2</sub>")} = ${fr("200&nbsp;mm", "4&nbsp;mm")} = 50`, `${F2} = ${F1} · 50 = 100&nbsp;N × 50 = 5000&nbsp;N`, `${S2} = ${S1} · 50 = 3&nbsp;cm² × 50 = 150&nbsp;cm²`], r: `${F2} = 5000&nbsp;N; ${S2} = 150&nbsp;cm²` } }
  ]
};

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "In water you can easily lift a friend, and a steel ship of thousands of tonnes floats. A force pointing upwards acts on bodies in a liquid. You will learn how large this force is and why some bodies float while others sink.",
  invata: [
    { t: "p", h: "When you go into water, you feel lighter. Let us check with a dynamometer. A stone hanging from a dynamometer in air makes it read 3&nbsp;N. When we dip it into water, the dynamometer reads only 1.8&nbsp;N. The stone's weight has decreased, because the water pushes it upwards." },
    { t: "fig", id: "arhDin", foto: "img/t36-cantarire.webp", h: 756, cap: "The same body weighed in air and in water. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13, y: 70, t: "The body in air", d: "The dynamometer shows the weight of the body in air, P<sub>1</sub> = 3&nbsp;N.", k: ["aer"] },
        { x: 84, y: 74, t: "The body in water", d: "The dynamometer shows less: P<sub>2</sub> = 1.8&nbsp;N. The spring is stretched less.", k: ["apa"] },
        { x: 60, y: 62, t: "The Archimedes force", d: "The water pushes the body vertically upwards with the force F<sub>A</sub> = 3&nbsp;N − 1.8&nbsp;N = 1.2&nbsp;N. The force is applied to the body.", k: ["fa"] }
      ] },
    { t: "def", titlu: "The Archimedes force", h: `<p>A force pointing vertically upwards acts on bodies immersed in a liquid (or a gas). It is called the <b>Archimedes force</b> ${FA}.</p><p>It is found by measuring the weight of the body twice, in air and in the liquid, and working out the difference.</p>` },
    { t: "fbox", titlu: "the Archimedes force (with a dynamometer)", f: `${FA} = ${P1} − ${P2}`, q: ["FA", "P1", "P2"],
      forme: { P2: `${P2} = ${P1} − ${FA}`, P1: `${P1} = ${P2} + ${FA}` } },
    { t: "p", h: "Where does this force come from? The liquid presses on the body from all sides, but the pressure increases with depth." },
    { t: "fig", id: "arhimede", cap: "Why the Archimedes force appears, step by step. Use the arrows.", pasi: [
        { t: `A body shaped like a rectangular block is fully immersed in water. The top face is at the depth ${h1}, and the bottom face at the depth ${h2}.`, on: ["corp", "adanc"], ascunde: ["f1", "f2", "lat", "fa"] },
        { t: `On the top face the water presses down with the force ${F1} = ${p1} · ${S}. On the bottom face it presses up with the force ${F2} = ${p2} · ${S}. The bottom face is deeper, so ${F2} > ${F1}.`, on: ["f1", "f2"], ascunde: ["lat", "fa"] },
        { t: "The forces pressing on the side faces are equal and opposite, so they balance.", on: ["lat"], ascunde: ["fa"] },
        { t: `The resultant points upwards: ${FA} = ${F2} − ${F1}. This is the Archimedes force, applied to the body.`, on: ["fa"], ascunde: ["f1", "f2", "lat"] }
      ] },
    { t: "p", h: `Let us calculate: ${FA} = ${F2} − ${F1} = ${rho} · ${g} · ${h2} · ${S} − ${rho} · ${g} · ${h1} · ${S} = ${rho} · ${g} · ${S} · (${h2} − ${h1}). The product ${S} · (${h2} − ${h1}) is the volume of the body, that is, the volume of liquid the body displaces. And ${rho} · ${Vd} · ${g} is the weight of this liquid.` },
    { t: "def", titlu: "Archimedes' law", h: "<p>A body immersed in a liquid (or a gas) is acted on by a force pointing vertically upwards, <b>equal to the weight of the liquid (gas) displaced</b> by the body.</p>" },
    { t: "fbox", titlu: "the Archimedes force", f: `${FA} = ${rl} · ${g} · ${Vd}`, q: ["FA", "rhol", "g", "Vd"],
      forme: { Vd: `${Vd} = ${fr(FA, `${rl} · ${g}`)}`, rhol: `${rl} = ${fr(FA, `${g} · ${Vd}`)}` },
      nota: "The Archimedes force depends on the density of the liquid and on the volume of the immersed part. It depends neither on the density of the body nor on the depth." },
    { t: "ist", img: "img/savant-arhimede.webp", sursa: "As imagined by the painter Domenico Fetti, c. 1620", titlu: "Archimedes (287–212 BC)", h: "A mathematician, physicist and inventor from Syracuse in Sicily, one of the greatest scientists of the ancient world. He established the law of the lever and the law that bears his name. It is said that he discovered it in the bath while trying to find out whether King Hiero's crown was made of pure gold, and that he then shouted \"Eureka!\" (\"I have found it!\")." },
    { t: "stop", q: "An aluminium cube and an iron cube of the same volume are fully immersed in water. On which of them does a greater Archimedes force act?",
      opt: ["on the aluminium cube", "on the iron cube", "the forces are equal"], c: 2,
      ex: "The Archimedes force depends only on the density of the liquid and on the displaced volume. The volumes are equal and the liquid is the same, so the forces are equal.",
      indiciu: "Is the density of the body in the formula for the Archimedes force?" },
    { t: "sim", nume: "arhimede" },
    { t: "p", h: `Two forces act on a body in a liquid: the force of gravity ${G}, pointing down, and the Archimedes force ${FA}, pointing up. By comparing them we find out what happens to the body.` },
    { t: "fig", id: "plutire", foto: "img/s-acvariu.webp", h: 756, cap: "How bodies float. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 20, y: 69, t: "G > F<sub>A</sub>", d: "The force of gravity is greater than the Archimedes force. The body sinks to the bottom of the container. This happens when the density of the body is greater than that of the liquid.", k: ["a"] },
        { x: 35, y: 50, t: "G = F<sub>A</sub>", d: "The forces balance. The body floats inside the liquid, at any depth. The density of the body equals that of the liquid.", k: ["b"] },
        { x: 50, y: 50, t: "Floating at the surface", d: "The density of the body is less than that of the liquid. The body rises and floats at the surface, only partly immersed: the Archimedes force on the immersed part equals the force of gravity on the body. It is applied at the centre of the immersed part.", k: ["c"] }
      ] },
    { t: "def", titlu: "Conditions for floating", h: "<p>If <b>ρ<sub>c</sub> > ρ<sub>l</sub></b>, the body sinks.</p><p>If <b>ρ<sub>c</sub> = ρ<sub>l</sub></b>, the body floats inside the liquid.</p><p>If <b>ρ<sub>c</sub> < ρ<sub>l</sub></b>, the body floats at the surface, partly immersed.</p>" },
    { t: "p", h: `For a body floating at the surface, the Archimedes force equals the force of gravity: ${rl} · ${g} · ${Vd} = ${rc} · ${g} · ${Vc}. From this we find what part of the body is in the liquid.` },
    { t: "fbox", titlu: "floating at the surface", f: `${fr(Vd, Vc)} = ${fr(rc, rl)}`, q: ["Vd", "Vc", "rhoc", "rhol"],
      nota: "The ratio of the volume of the immersed part to the volume of the body equals the ratio of the density of the body to the density of the liquid." },
    { t: "stop", q: "What part of the volume of a block of ice (900&nbsp;kg/m³) is under fresh water (1000&nbsp;kg/m³)?",
      opt: ["one tenth", "half", "nine tenths", "the whole block"], c: 2,
      ex: "V<sub>d</sub> : V<sub>c</sub> = 900 : 1000 = 0.9. That is why only a small part of an iceberg can be seen.",
      indiciu: "Use the ratio of the densities." },
    { t: "fig", id: "foto-aisberg", foto: "img/t36-aisberg.webp", alt: "An iceberg: only a small part of its volume is seen above the water.", cap: "An iceberg: only a small part of its volume is seen above the water. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 72, y: 20, t: "Above the water", d: "About one tenth of the volume of the ice.", k: ["s"] },
        { x: 73, y: 66, t: "Under the water", d: "About nine tenths of the volume. The water displaced by this part weighs as much as the whole iceberg.", k: ["j"] }
      ] },
    { t: "sim", nume: "plutire" },
    { t: "p", h: "A steel ship floats because it has a hollow hull full of air: it displaces a large volume of water, whose weight balances the force of gravity on the ship. The depth to which the ship sinks is marked on it by the <b>waterline</b>. A <b>submarine</b> dives by filling its tanks with water and comes up by pushing the water out with compressed air. Archimedes' law holds for gases too: <b>hot-air balloons</b> and helium balloons rise because the Archimedes force from the air is greater than the force of gravity on them." },
    { t: "fig", id: "foto-navaplut", foto: "img/t36-navaplut.webp", alt: "The ship floats: the Archimedes force balances the force of gravity on it.", cap: "The ship floats: the Archimedes force balances the force of gravity on it. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 91, y: 56, t: "The waterline", d: "It shows how deep the ship may sink into the water. With a larger load, the ship sits deeper.", k: ["l"] },
        { x: 15, y: 62, t: "The hollow hull", d: "There is a lot of air inside, so the average density of the ship is lower than that of water.", k: ["c"] },
        { x: 42, y: 94, t: "The submerged part", d: "It is under the water (the dashed outline shows it approximately) and displaces a large volume of water.", k: ["v"] },
        { x: 61, y: 85, t: "The forces", d: "The weight of the displaced water equals the force of gravity on the ship with its load: F<sub>A</sub> = G.", k: ["f"] }
      ] },
    { t: "exemplu", enunt: "An aluminium cube (2700&nbsp;kg/m³) with an edge of 4&nbsp;cm hangs from a dynamometer and is fully immersed in water. Find the Archimedes force, the weight of the cube in air and the dynamometer reading in water. (g = 10&nbsp;N/kg)",
      seDa: ["a = 4&nbsp;cm", `${rc} = 2700&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["a = 0.04&nbsp;m"],
      pasi: [`${Vc} = a³ = (0.04&nbsp;m)³ = 0.000064&nbsp;m³ = ${Vd}`, `${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.000064&nbsp;m³ = 0.64&nbsp;N`, `${P1} = ${rc} · ${Vc} · ${g} = 2700&nbsp;kg/m³ × 0.000064&nbsp;m³ × 10&nbsp;N/kg ≈ 1.73&nbsp;N`, `${P2} = ${P1} − ${FA} = 1.728&nbsp;N − 0.64&nbsp;N ≈ 1.09&nbsp;N`],
      r: `${FA} = 0.64&nbsp;N; ${P1} ≈ 1.73&nbsp;N; ${P2} ≈ 1.09&nbsp;N` },
    { t: "exp", titlu: "Experiment", h: "Put a raw egg into a glass of water: the egg sinks. Take it out, dissolve a few spoonfuls of salt in the water and put the egg back in. What do you see? Then slowly pour fresh water on top of the salt water: the egg can stay \"hanging\" in the middle. Explain using the conditions for floating." },
    { t: "fig", id: "foto-ou", foto: "img/t36-ou.webp", alt: "The egg in fresh water, between fresh and salt water, and in very salty water. Compare with your result.", cap: "The egg in fresh water, between fresh and salt water, and in very salty water. Compare with your result. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 26, y: 28, t: "Fresh water", d: "The density of the egg is greater than that of water: G > F<sub>A</sub>, so the egg sinks.", k: ["a"] },
        { x: 50.5, y: 28, t: "Fresh water over salt water", d: "The egg sinks in the fresh water but floats on the denser salt water below. It stays in the middle.", k: ["b"] },
        { x: 75, y: 28, t: "Very salty water", d: "Salt raises the density of the water above that of the egg, so the egg floats at the surface.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>Archimedes' law: a body immersed in a liquid or a gas is acted on by a force pointing vertically upwards, equal to the weight of the fluid it displaces: ${FA} = ${rl} · ${g} · ${Vd}. With a dynamometer: ${FA} = ${P1} − ${P2}.</p><p>A body sinks if ρ<sub>c</sub> > ρ<sub>l</sub>, floats inside the liquid if ρ<sub>c</sub> = ρ<sub>l</sub> and floats at the surface if ρ<sub>c</sub> < ρ<sub>l</sub>.</p>` },
    { t: "marimi", lista: ["FA", "P1", "P2", "rhol", "Vd", "Vc", "rhoc"] },
    { t: "concepte", lista: ["Archimedes force", "Archimedes' law", "displaced liquid", "conditions for floating", "waterline", "submarine", "hot-air balloons"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which way does the Archimedes force point?",
      opt: ["vertically downwards", "vertically upwards", "horizontally", "in any direction"], c: 1, ex: "The Archimedes force points vertically upwards." },
    { id: "q2", tip: "comp", text: "A body hanging from a dynamometer shows 5&nbsp;N in air and 3.2&nbsp;N in water. The Archimedes force is ___ N.", num: true, c: [1.8], ex: "F<sub>A</sub> = 5&nbsp;N − 3.2&nbsp;N = 1.8&nbsp;N." },
    { id: "q3", tip: "af", text: "The Archimedes force depends on the density of the substance the body is made of.", c: false, ex: "False. It depends on the density of the liquid and on the volume of the immersed part." },
    { id: "q4", tip: "af", text: "The Archimedes force also acts on bodies in air.", c: true, ex: "True. That is why balloons with helium or hot air rise." },
    { id: "q5", tip: "unic", text: "A potato is fully immersed once in water (1000&nbsp;kg/m³) and once in alcohol (800&nbsp;kg/m³). In which case is the Archimedes force greater?",
      opt: ["in water", "in alcohol", "the forces are equal"], c: 0, ex: "The displaced volume is the same, and water has the greater density." },
    { id: "q6", tip: "pot", text: "What happens to each body placed in water (1000&nbsp;kg/m³)?",
      st: ["pine wood, 500&nbsp;kg/m³", "iron, 7800&nbsp;kg/m³", "ice, 900&nbsp;kg/m³", "a body with a density of 1000&nbsp;kg/m³"], dr: ["it sinks", "it floats at the surface", "it floats inside the water"], c: [1, 0, 1, 2] },
    { id: "q7", tip: "unic", text: "Why does a person float very easily in the Dead Sea?",
      opt: ["the water is very warm", "the water is very salty and has a high density", "there are no waves there"], c: 1, ex: "The water of the Dead Sea has a density of about 1200&nbsp;kg/m³, greater than the density of the human body." },
    { id: "q8", tip: "mult", text: "Tick what increases the Archimedes force on a fully immersed body.",
      opt: ["a body with a larger volume", "a liquid with a higher density", "a greater depth", "a heavier body with the same volume"], c: [0, 1],
      ex: "F<sub>A</sub> = ρ<sub>l</sub> · g · V<sub>d</sub>: what matters is the density of the liquid and the displaced volume, not the depth or the mass of the body." },
    { id: "q9", tip: "unic", text: "A wooden beam floats in water, half immersed. What is the density of the wood?",
      opt: ["250&nbsp;kg/m³", "500&nbsp;kg/m³", "1000&nbsp;kg/m³", "2000&nbsp;kg/m³"], c: 1, ex: "ρ<sub>c</sub> = ρ<sub>l</sub> · V<sub>d</sub> : V<sub>c</sub> = 1000&nbsp;kg/m³ × 0.5 = 500&nbsp;kg/m³." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A body hanging from a dynamometer makes it read 4&nbsp;N in air and 2.5&nbsp;N in water. Find the Archimedes force.",
      cer: [{ l: FA, u: "N", v: 1.5 }],
      rez: { seDa: [`${P1} = 4&nbsp;N`, `${P2} = 2.5&nbsp;N`], si: ["the data are in SI units"], pasi: [`${FA} = ${P1} − ${P2} = 4&nbsp;N − 2.5&nbsp;N = 1.5&nbsp;N`], r: `${FA} = 1.5&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Find the Archimedes force acting on a body with a volume of 200&nbsp;cm³, fully immersed in water. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 2 }],
      rez: { seDa: [`${Vd} = 200&nbsp;cm³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0.0002&nbsp;m³`], pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.0002&nbsp;m³ = 2&nbsp;N`], r: `${FA} = 2&nbsp;N` } },
    { id: "p3", nivel: 2, text: "A metal cylinder with a volume of 50&nbsp;cm³ is fully immersed once in water and once in oil (900&nbsp;kg/m³). Find the Archimedes force in each case. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${FA} (water)`, u: "N", v: 0.5 }, { l: `${FA} (oil)`, u: "N", v: 0.45 }],
      rez: { seDa: [`${Vd} = 50&nbsp;cm³`, `${r1} = 1000&nbsp;kg/m³`, `${r2} = 900&nbsp;kg/m³`, g10], si: [`${Vd} = 0.00005&nbsp;m³`],
        pasi: [`In water: ${FA} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.00005&nbsp;m³ = 0.5&nbsp;N`, `In oil: ${FA} = 900&nbsp;kg/m³ × 10&nbsp;N/kg × 0.00005&nbsp;m³ = 0.45&nbsp;N`], r: "0.5&nbsp;N in water; 0.45&nbsp;N in oil" } },
    { id: "p4", nivel: 2, text: "A stone hanging from a dynamometer makes it read 26&nbsp;N in air and 16&nbsp;N in water. Find the Archimedes force, the volume of the stone and its density. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 10 }, { l: V, u: "m³", v: 0.001 }, { l: rc, u: "kg/m³", v: 2600 }],
      indiciu: "From F<sub>A</sub> = ρ<sub>l</sub> · g · V you find the volume. You find the mass from the weight in air.",
      rez: { seDa: [`${P1} = 26&nbsp;N`, `${P2} = 16&nbsp;N`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["the data are in SI units"],
        pasi: [`${FA} = ${P1} − ${P2} = 26&nbsp;N − 16&nbsp;N = 10&nbsp;N`, `${V} = ${fr(FA, `${rl} · ${g}`)} = ${fr("10&nbsp;N", "1000&nbsp;kg/m³ × 10&nbsp;N/kg")} = 0.001&nbsp;m³`, `${m} = ${fr(P1, g)} = ${fr("26&nbsp;N", "10&nbsp;N/kg")} = 2.6&nbsp;kg`, `${rc} = ${fr(m, V)} = ${fr("2.6&nbsp;kg", "0.001&nbsp;m³")} = 2600&nbsp;kg/m³`],
        r: `${FA} = 10&nbsp;N; ${V} = 0.001&nbsp;m³ = 1&nbsp;L; ${rc} = 2600&nbsp;kg/m³` } },
    { id: "p5", nivel: 2, text: "A uniform wooden beam floats in water with 60&nbsp;% of its volume under water. Find the density of the wood.",
      cer: [{ l: rc, u: "kg/m³", v: 600 }],
      rez: { seDa: [`${fr(Vd, Vc)} = 0.6`, `${rl} = 1000&nbsp;kg/m³`], si: ["the data are in SI units"], pasi: [`${fr(Vd, Vc)} = ${fr(rc, rl)}, so ${rc} = ${rl} · ${fr(Vd, Vc)} = 1000&nbsp;kg/m³ × 0.6 = 600&nbsp;kg/m³`], r: `${rc} = 600&nbsp;kg/m³` } },
    { id: "p6", nivel: 3, text: "A block of ice (900&nbsp;kg/m³) floats in fresh water. 2&nbsp;m³ of the block is above the water. Find the volume of the whole block and its mass.",
      cer: [{ l: Vc, u: "m³", v: 20 }, { l: m, u: "kg", v: 18000 }],
      indiciu: "9/10 of the block is under water, so 1/10 is above.",
      rez: { seDa: [`${rc} = 900&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, "above the water: 2&nbsp;m³"], si: ["the data are in SI units"],
        pasi: [`${fr(Vd, Vc)} = ${fr("900", "1000")} = 0.9, so above the water there is 0.1 · ${Vc}`, `0.1 · ${Vc} = 2&nbsp;m³, which gives ${Vc} = 20&nbsp;m³`, `${m} = ${rc} · ${Vc} = 900&nbsp;kg/m³ × 20&nbsp;m³ = 18&nbsp;000&nbsp;kg`], r: `${Vc} = 20&nbsp;m³; ${m} = 18&nbsp;t` } }
  ]
};

/* ===================== Rezumat ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Chapter 3 summary",
  cartonase: [
    [`Pressure ${p}`, "A scalar quantity equal to the ratio of the force acting perpendicular to a surface to the area of that surface. It is measured in pascals: 1&nbsp;Pa = 1&nbsp;N/m²."],
    ["Increasing and decreasing pressure", "For the same force, pressure increases when the area decreases (knife, needle) and decreases when the area increases (skis, tracks)."],
    ["Hydrostatic pressure", "The pressure of a liquid at rest. It depends only on the density of the liquid and on the depth, not on the shape of the container."],
    ["The manometer", "The instrument for measuring the pressure of liquids and gases: a liquid one (U-tube) or a metal one (with a curved tube)."],
    ["Atmospheric pressure", "It is exerted by the air of the atmosphere. Normal: 760&nbsp;mm Hg = 101&nbsp;325&nbsp;Pa. It decreases with altitude and changes with the weather."],
    ["Torricelli's experiment", "The mercury column about 760&nbsp;mm high in the tube is held up by atmospheric pressure."],
    ["The aneroid barometer", "It measures atmospheric pressure by the deformation of a metal box from which part of the air has been pumped out."],
    ["Gas pressure", "It is caused by the collisions of the molecules with the walls. It increases when the gas is compressed, pumped in or heated."],
    ["Pascal's law", "Pressure applied to a liquid or a gas is transmitted equally in all directions."],
    ["Communicating vessels", "In communicating vessels with the same liquid at rest, the free surfaces are at the same level."],
    ["The hydraulic press", "The gain in force is as many times as the area of the large piston is greater than that of the small one."],
    [`The Archimedes force ${FA}`, "A force pointing vertically upwards, equal to the weight of the liquid (gas) displaced by the body."],
    ["How bodies float", "ρ<sub>c</sub> > ρ<sub>l</sub>: sinks; ρ<sub>c</sub> = ρ<sub>l</sub>: floats inside; ρ<sub>c</sub> < ρ<sub>l</sub>: floats at the surface."]
  ],
  formule: [
    ["Pressure", `${p} = ${fr(Fn, S)}`, "Pa"],
    ["Hydrostatic pressure", `${p} = ${rho} · ${g} · ${h}`, "Pa"],
    ["Atmospheric pressure (Torricelli)", `${p0} = ${rho}<sub>Hg</sub> · ${g} · ${h}`, "Pa"],
    ["The hydraulic press", `${fr(F2, F1)} = ${fr(S2, S1)}`, "–"],
    ["Different liquids in communicating vessels", `${r1} · ${h1} = ${r2} · ${h2}`, "–"],
    ["The Archimedes force (with a dynamometer)", `${FA} = ${P1} − ${P2}`, "N"],
    ["Archimedes' law", `${FA} = ${rl} · ${g} · ${Vd}`, "N"],
    ["Floating at the surface", `${fr(Vd, Vc)} = ${fr(rc, rl)}`, "–"]
  ],
  obiective: [
    "I can explain what pressure is and calculate the pressure of solids.",
    "I can give examples of increasing and reducing pressure in technology and in nature.",
    "I can calculate hydrostatic pressure and explain why it does not depend on the shape of the container.",
    "I can describe Torricelli's experiment and convert mm Hg to pascals.",
    "I can explain where gas pressure comes from and Pascal's law.",
    "I can apply the law of communicating vessels and calculate the force produced by a hydraulic press.",
    "I can find the Archimedes force with a dynamometer and by calculation.",
    "I can predict whether a body sinks or floats by comparing densities."
  ],
  exemple: [
    { niv: "usor", text: "A box with a mass of 6&nbsp;kg stands on a table. The contact area is 0.03&nbsp;m². What pressure does the box exert? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 6&nbsp;kg`, `${S} = 0.03&nbsp;m²`, g10], si: ["the data are in SI units"], pasi: [`${Fn} = ${m} · ${g} = 6&nbsp;kg × 10&nbsp;N/kg = 60&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("60&nbsp;N", "0.03&nbsp;m²")} = 2000&nbsp;Pa`], r: `${p} = 2&nbsp;kPa` } },
    { niv: "usor", text: "What pressure does the water exert on the bottom of a swimming pool 2.5&nbsp;m deep? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${h} = 2.5&nbsp;m`, `${rho} = 1000&nbsp;kg/m³`, g10], si: ["the data are in SI units"], pasi: [`${p} = ${rho} · ${g} · ${h} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 2.5&nbsp;m = 25&nbsp;000&nbsp;Pa`], r: `${p} = 25&nbsp;kPa` } },
    { niv: "mediu", text: "The pistons of a hydraulic press have areas of 10&nbsp;cm² and 0.05&nbsp;m². What mass can the press lift if a force of 80&nbsp;N acts on the small piston? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${S1} = 10&nbsp;cm²`, `${S2} = 0.05&nbsp;m²`, `${F1} = 80&nbsp;N`, g10], si: [`${S1} = 0.001&nbsp;m²`],
        pasi: [`${fr(S2, S1)} = ${fr("0.05&nbsp;m²", "0.001&nbsp;m²")} = 50`, `${F2} = ${F1} · 50 = 80&nbsp;N × 50 = 4000&nbsp;N`, `${m} = ${fr(F2, g)} = ${fr("4000&nbsp;N", "10&nbsp;N/kg")} = 400&nbsp;kg`], r: `${m} = 400&nbsp;kg` } },
    { niv: "mediu", text: "A ball with a volume of 30&nbsp;cm³ is fully immersed in water. Hanging from a dynamometer in air, the ball shows 0.81&nbsp;N. What does the dynamometer show in water? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${Vd} = 30&nbsp;cm³`, `${P1} = 0.81&nbsp;N`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0.00003&nbsp;m³`],
        pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.00003&nbsp;m³ = 0.3&nbsp;N`, `${P2} = ${P1} − ${FA} = 0.81&nbsp;N − 0.3&nbsp;N = 0.51&nbsp;N`], r: `${P2} = 0.51&nbsp;N` } },
    { niv: "avansat", text: "A stone shows 2.5&nbsp;N on a dynamometer in air and 1.5&nbsp;N when fully immersed in an unknown liquid. The volume of the stone is 125&nbsp;cm³. Find the density of the liquid. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${P1} = 2.5&nbsp;N`, `${P2} = 1.5&nbsp;N`, `${Vd} = 125&nbsp;cm³`, g10], si: [`${Vd} = 0.000125&nbsp;m³`],
        pasi: [`${FA} = ${P1} − ${P2} = 2.5&nbsp;N − 1.5&nbsp;N = 1&nbsp;N`, `${rl} = ${fr(FA, `${g} · ${Vd}`)} = ${fr("1&nbsp;N", "10&nbsp;N/kg × 0.000125&nbsp;m³")} = 800&nbsp;kg/m³`], r: `${rl} = 800&nbsp;kg/m³ (alcohol)` } },
    { niv: "avansat", text: "What is the smallest area that a slab of ice 25&nbsp;cm thick, floating in water, must have so that a child with a mass of 30&nbsp;kg can stand on it without it sinking completely? (density of ice 900&nbsp;kg/m³; g = 10&nbsp;N/kg)",
      rez: { seDa: ["thickness d = 25&nbsp;cm", `${m} = 30&nbsp;kg`, `${rc} = 900&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: ["d = 0.25&nbsp;m"],
        pasi: [`In the limiting case the slab is fully immersed: ${FA} = ${rl} · ${g} · ${S} · d, and the total weight is (${rc} · ${S} · d + ${m}) · ${g}`, `We set them equal: 1000 · ${S} · 0.25 = 900 · ${S} · 0.25 + 30, so 25 · ${S} = 30`, `${S} = 1.2&nbsp;m²`], r: `${S} = 1.2&nbsp;m²` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c3-evaluare"] = {
  tip: "evaluare", cap: "c3", titlu: "Summative assessment · Chapter 3", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "Pressure applied to a liquid or a gas is transmitted equally in all ___ .", c: ["directions"] },
        { text: "The pressure of a gas is caused by the collisions of the ___ with the walls of the container.", c: ["molecules", "particles", "its molecules"] },
        { text: "The instrument for measuring atmospheric pressure is called a ___ .", c: ["barometer", "aneroid barometer", "an aneroid barometer"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`The Archimedes force ${FA}`, `Volume ${V}`, `Pressure ${p}`, `Gravitational field strength ${g}`], dr: ["N/kg", "Pa", "m³", "N"], c: [3, 2, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The pressure of a liquid on the bottom of the container does not depend on the shape of the container.", c: true },
        { text: "The Archimedes force equals the volume of liquid displaced by the body.", c: false },
        { text: "Atmospheric pressure decreases as altitude increases.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A pupil with a mass of 50&nbsp;kg is skiing. The area of the two skis is 0.25&nbsp;m². Find the pressing force and the pressure on the snow. (g = 10&nbsp;N/kg)",
      cer: [{ l: Fn, u: "N", v: 500, p: 1.5 }, { l: p, u: "Pa", v: 2000, p: 1.5 }],
      rez: { seDa: [`${m} = 50&nbsp;kg`, `${S} = 0.25&nbsp;m²`, g10], si: ["the data are in SI units"], pasi: [`${Fn} = ${m} · ${g} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${p} = ${fr(Fn, S)} = ${fr("500&nbsp;N", "0.25&nbsp;m²")} = 2000&nbsp;Pa`], r: `${Fn} = 500&nbsp;N; ${p} = 2&nbsp;kPa` } },
    { id: "e5", pct: 4, tip: "prob", text: "A submarine is at a depth of 120&nbsp;m in sea water (1030&nbsp;kg/m³). Find the hydrostatic pressure and the force with which the water presses on a porthole with an area of 0.05&nbsp;m². (g = 10&nbsp;N/kg)",
      cer: [{ l: p, u: "Pa", v: 1236000, p: 2 }, { l: q("F"), u: "N", v: 61800, p: 2 }],
      rez: { seDa: [`${h} = 120&nbsp;m`, `${rho} = 1030&nbsp;kg/m³`, `${S} = 0.05&nbsp;m²`, g10], si: ["the data are in SI units"],
        pasi: [`${p} = ${rho} · ${g} · ${h} = 1030&nbsp;kg/m³ × 10&nbsp;N/kg × 120&nbsp;m = 1&nbsp;236&nbsp;000&nbsp;Pa`, `${q("F")} = ${p} · ${S} = 1&nbsp;236&nbsp;000&nbsp;Pa × 0.05&nbsp;m² = 61&nbsp;800&nbsp;N`], r: `${p} ≈ 1.24&nbsp;MPa; ${q("F")} = 61.8&nbsp;kN` } },
    { id: "e6", pct: 4, tip: "prob", text: "A steel cylinder (7800&nbsp;kg/m³), fully immersed in water, displaces 20&nbsp;cm³ of water. Find the Archimedes force and the weight of the cylinder in water. (g = 10&nbsp;N/kg)",
      cer: [{ l: FA, u: "N", v: 0.2, p: 2 }, { l: P2, u: "N", v: 1.36, p: 2 }],
      rez: { seDa: [`${Vd} = 20&nbsp;cm³`, `${rc} = 7800&nbsp;kg/m³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 0.00002&nbsp;m³`],
        pasi: [`${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.00002&nbsp;m³ = 0.2&nbsp;N`, `${P1} = ${rc} · ${Vd} · ${g} = 7800&nbsp;kg/m³ × 0.00002&nbsp;m³ × 10&nbsp;N/kg = 1.56&nbsp;N`, `${P2} = ${P1} − ${FA} = 1.56&nbsp;N − 0.2&nbsp;N = 1.36&nbsp;N`], r: `${FA} = 0.2&nbsp;N; ${P2} = 1.36&nbsp;N` } },
    { id: "e7", pct: 4, tip: "prob", text: "A body floats at the surface of water with two thirds of its volume immersed. The volume of the body is 300&nbsp;cm³. Find the density of the body and the Archimedes force acting on it. (g = 10&nbsp;N/kg)",
      cer: [{ l: rc, u: "kg/m³", v: 666.67, p: 2, tol: 0.01 }, { l: FA, u: "N", v: 2, p: 2 }],
      rez: { seDa: [`${fr(Vd, Vc)} = ${fr("2", "3")}`, `${Vc} = 300&nbsp;cm³`, `${rl} = 1000&nbsp;kg/m³`, g10], si: [`${Vd} = 200&nbsp;cm³ = 0.0002&nbsp;m³`],
        pasi: [`${rc} = ${rl} · ${fr(Vd, Vc)} = 1000&nbsp;kg/m³ × ${fr("2", "3")} ≈ 667&nbsp;kg/m³`, `${FA} = ${rl} · ${g} · ${Vd} = 1000&nbsp;kg/m³ × 10&nbsp;N/kg × 0.0002&nbsp;m³ = 2&nbsp;N`, "The body floats, so the Archimedes force equals the force of gravity on it: G = 2&nbsp;N."], r: `${rc} ≈ 667&nbsp;kg/m³; ${FA} = 2&nbsp;N` } }
  ]
};

/* ===================== Lucrarea de laborator: pe FizicaLab ===================== */
P["c3-lab37"] = {
  tip: "lab", cap: "c3", titlu: "Lab work \"Finding the density of an unknown liquid using Archimedes' law\"", lab: "l37", fl: true,
  desc: "You apply Archimedes' law to find a density, on FizicaLab.",
  scop: "Finding the density of an unknown liquid (for example, a solution of table salt) using Archimedes' law.",
  teorie: `<p>The body is weighed with a dynamometer in air (${P1}) and fully immersed in the liquid (${P2}): ${FA} = ${P1} − ${P2}. The volume of displaced liquid is read on the measuring cylinder: ${Vd} = ${V} − ${q("V", "<i>V</i><sub>0</sub>")}. From Archimedes' law: ${rl} = ${fr(FA, `${g} · ${Vd}`)}. The measurements are repeated with three bodies, then the mean value and the mean absolute error are calculated.</p><p>On FizicaLab the lab applies the same law in the version "The density of a substance by Archimedes' law": the density of the body is found from its weight in air and in water. Reread topic 3.6 and topic 2.8 (absolute error).</p>`,
  materiale: "a dynamometer, a measuring cylinder (250&nbsp;ml), three bodies with hooks, a stand with a clamp, thread, a paper towel, a solution of table salt of unknown concentration.",
  legatura: `The result is written ${rl} = (${q("rho", "<i>ρ</i><sub>med</sub>")} ± Δ${q("rho", "<i>ρ</i><sub>med</sub>")})&nbsp;kg/m³.`,
  inapoi: ["#tema-3-6", "Topic 3.6"], inainte: ["#c3-rezumat", "Chapter summary"]
};
})();
