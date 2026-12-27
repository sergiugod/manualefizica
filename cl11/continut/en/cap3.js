/* Capitolul III. Lichide și solide. Transformări de fază (clasa a XI-a, doar profilul real)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 3.1–3.6 și lucrarea de laborator sunt pentru profilul real; tema 3.7 este de extindere (e). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const NA = `6.02${p10(23)}&nbsp;mol⁻¹`;

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "Water in a glass keeps its volume but takes the shape of the container, and if you pour it, it flows. You will learn how molecules are arranged in a liquid and which properties follow from this arrangement.",
  invata: [
    { t: "p", h: `In topic 1.3 you saw that the gaseous and the crystalline states are two extreme cases: in a gas the molecules are distributed completely at random, while in a crystal they are arranged in perfect order, in a spatial lattice. <b>The liquid state</b> is intermediate between the two.` },
    { t: "def", titlu: "General properties of liquids", h: `<p>Liquids have <b>their own volume</b> but no shape of their own: they take the shape of the container and have the property of <b>flowing</b> (fluidity).</p><p>The attractive forces between the molecules of a liquid are much larger than in gases but smaller than in solids. That is why the density of liquids is much greater than that of gases, and liquids are <b>practically incompressible</b>.</p>` },
    { t: "p", h: `The average energy of the thermal motion of the molecules of a liquid is approximately equal to the absolute value of the average potential energy of their interaction. For this reason thermal motion easily breaks the bonds between molecules: they can move from one place to another inside the liquid. This explains the fluidity of a liquid and the fact that it takes the shape of the container.` },
    { t: "def", titlu: "Short-range order", h: `<p>The molecules of a liquid are very close to each other and interact simultaneously with several neighbouring molecules, so a certain order appears in their arrangement. Because the molecules are mobile, this order is kept only over a distance of two or three molecular layers. We say that liquids have <b>short-range order</b> but no long-range order.</p>` },
    { t: "fig", id: "t3ordine", cap: "In a crystal the molecules form a lattice, in a liquid the order holds only between neighbours, and in a gas there is none.",
      pts: [
        { x: 17.8, y: 9.3, t: "The crystal", d: "The molecules oscillate about the sites of a lattice that repeats throughout the body: long-range order.", k: ["s"] },
        { x: 41.7, y: 9.3, t: "The liquid", d: "The molecules are as close as in a solid but ordered only over 2–3 layers: short-range order.", k: ["l"] },
        { x: 82.2, y: 9.3, t: "The gas", d: "The distances between the molecules are much larger than the molecules themselves, and their arrangement is completely disordered.", k: ["g"] },
        { x: 58.3, y: 9.3, t: "A region with short-range order", d: "The order appears and disappears continuously, so the properties of the liquid are the same in all directions.", k: ["o"] }
      ] },
    { t: "p", h: `The regions with short-range order are too small to remain stable. The molecules keep leaving their neighbours and enter the sphere of action of other molecules, forming a new temporary state of equilibrium. Thus short-range order appears and disappears continuously throughout the volume of the liquid, and its physical properties are the same in all directions.` },
    { t: "def", titlu: "Isotropy of liquids", h: `<p>The physical properties of a liquid do not depend on direction: <b>liquids are always isotropic</b>.</p>` },
    { t: "p", h: `The properties of liquids change with temperature. At low temperatures the degree of order of the molecules increases and the structure of the liquid approaches that of a solid. At high temperatures the short-range order breaks down, and at a high enough temperature the liquid turns into a gas.` },
    { t: "sim", nume: "lichid3" },
    { t: "exemplu", enunt: "The density of water is 1000&nbsp;kg/m³ and its molar mass is 18&nbsp;g/mol. Estimate the average distance between water molecules.",
      seDa: [`${q("rhl")} = 1000&nbsp;kg/m³`, `${q("Mm")} = 18&nbsp;g/mol`, `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("1.8", -2, "kg/mol")}`],
      pasi: [`Volume per molecule: ${sb("V", "1")} = ${fr(q("Mm"), `${q("rhl")}${q("NA")}`)} = ${fr(`1.8${p10(-2)}`, `1000 × 6.02${p10(23)}`)}&nbsp;m³ ≈ ${s("3.0", -29, "m³")}`, `Average distance: <i>d</i> ≈ ∛${sb("V", "1")} = ∛(${s("30", -30, "")})&nbsp;m ≈ ${s("3.1", -10, "m")}`],
      r: `<i>d</i> ≈ ${s("3", -10, "m")}, that is, water molecules almost touch each other` },
    { t: "stop", q: "Why does a liquid take the shape of its container while a solid does not?",
      opt: ["The molecules of a liquid do not attract each other at all", "Thermal motion easily breaks the bonds between the molecules of the liquid, which can move relative to each other", "A liquid has no volume of its own", "The molecules of a liquid are larger"], c: 1,
      ex: "In a liquid the energy of thermal motion is comparable to the interaction energy, so the molecules easily change neighbours and the liquid flows.",
      indiciu: "Compare the energy of thermal motion with the interaction energy of the molecules." },
    { t: "ret", titlu: "Remember", h: `<p>A liquid has its own volume but no shape of its own; it flows and is practically incompressible.</p><p>The molecules of a liquid have short-range order (2–3 layers) but no long-range order; that is why liquids are isotropic.</p>` },
    { t: "marimi", lista: ["rhl", "Mm", "NA", "m0"] },
    { t: "concepte", lista: ["The liquid state", "own volume", "flowing", "practically incompressible", "short-range order", "liquids are always isotropic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which statement correctly describes a liquid?", opt: ["It has its own volume and its own shape", "It has its own volume but takes the shape of the container", "It has neither its own volume nor its own shape", "It has its own shape but not its own volume"], c: 1, ex: "A liquid keeps its volume, but it flows and takes the shape of the container." },
    { id: "q2", tip: "af", text: "Liquids are anisotropic: their properties depend on direction.", c: false, ex: "False. Short-range order appears and disappears continuously, so liquids are isotropic." },
    { id: "q3", tip: "unic", text: "Over what distance is the order in the arrangement of the molecules of a liquid kept?", opt: ["Throughout the volume of the liquid", "Over 2–3 molecular layers", "Over a few centimetres", "There is no order at all"], c: 1, ex: "Liquids have short-range order, which is kept only over 2–3 molecular layers." },
    { id: "q4", tip: "mult", text: "What properties do liquids have?", opt: ["Fluidity", "Their own volume", "They are practically incompressible", "Their own shape"], c: [0, 1, 2], ex: "Liquids flow, keep their volume and are very hard to compress, but they have no shape of their own." },
    { id: "q5", tip: "af", text: "When a liquid cools, the degree of order of its molecules increases.", c: true, ex: "True: at low temperatures the structure of the liquid approaches that of a solid." },
    { id: "q6", tip: "unic", text: "In a liquid, how does the energy of the thermal motion of the molecules compare with their interaction energy?", opt: ["The thermal energy is much smaller", "The thermal energy is approximately equal to the absolute value of the interaction energy", "The thermal energy is much larger", "The interaction energy is zero"], c: 1, ex: "That is why the molecules of a liquid are bound together but can easily change neighbours." },
    { id: "q7", tip: "comp", text: "The mass of one water molecule (M = 18&nbsp;g/mol) is ___ ·10⁻²⁶ kg.", num: true, c: [2.99], ex: "m₀ = M/NA = 0.018 / (6.02·10²³) ≈ 2.99·10⁻²⁶ kg." },
    { id: "q8", tip: "unic", text: "In which state do the molecules have long-range order?", opt: ["In a gas", "In a liquid", "In a crystal", "In all three"], c: 2, ex: "Only in a crystal do the molecules form a lattice that repeats throughout the body." },
    { id: "q9", tip: "pot", text: "Match the state of matter with its property.", st: ["The gas", "The liquid", "The crystal", "Short-range order"], dr: ["Extends over 2–3 molecular layers", "Has its own shape and long-range order", "Fills the whole volume of the container", "It has its own volume but takes the shape of the container"], c: [2, 3, 1, 0], ex: "A gas fills the whole container, a liquid has a volume but no shape, a crystal has a lattice; short-range order is typical of liquids." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determine the mass of one water molecule. The molar mass of water is 18&nbsp;g/mol.",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 2.99 }], indiciu: "One mole contains NA molecules: m₀ = M/NA.",
      rez: { seDa: [`${q("Mm")} = 18&nbsp;g/mol`, `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("1.8", -2, "kg/mol")}`], pasi: [`${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`1.8${p10(-2)}`, `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("2.99", -26, "kg")}`], r: `${q("m0")} ≈ ${s("3.0", -26, "kg")}` } },
    { id: "p2", nivel: 1, text: "How many molecules are there in a drop of water with a mass of 1&nbsp;g?",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 3.34 }], indiciu: "N = mNA/M.",
      rez: { seDa: [`${q("m")} = 1&nbsp;g`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("m")} = ${s("1", -3, "kg")}; ${q("Mm")} = ${s("1.8", -2, "kg/mol")}`], pasi: [`${q("Nm")} = ${fr(`${q("m")}${q("NA")}`, q("Mm"))} = ${fr(`10<sup>−3</sup> × 6.02${p10(23)}`, `1.8${p10(-2)}`)} ≈ ${s("3.34", 22, "")}`], r: `${q("Nm")} ≈ ${s("3.3", 22, "")} molecules` } },
    { id: "p3", nivel: 2, text: "Estimate the average distance between water molecules, assuming that each molecule occupies a cube. The density of water is 1000&nbsp;kg/m³.",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 3.1 }], indiciu: "The volume per molecule is V₁ = M/(ρNA), and d = ∛V₁.",
      rez: { seDa: [`${q("rhl")} = 1000&nbsp;kg/m³`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("Mm")} = ${s("1.8", -2, "kg/mol")}`], pasi: [`${sb("V", "1")} = ${fr(q("Mm"), `${q("rhl")}${q("NA")}`)} ≈ ${s("2.99", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("3.1", -10, "m")}`], r: `<i>d</i> ≈ ${s("3.1", -10, "m")}` } },
    { id: "p4", nivel: 2, text: "Water vapour at 100&nbsp;°C and a pressure of 1.01·10⁵&nbsp;Pa can be treated as an ideal gas. Estimate the average distance between its molecules. How many times larger is it than in liquid water (3.1·10⁻¹⁰&nbsp;m)?",
      cer: [{ l: "<i>d</i>", u: U(-9, "m"), v: 3.70 }, { l: "<i>d</i>/<i>d</i><sub>water</sub>", u: "", v: 11.9 }], indiciu: "From p = nkT we get the volume per molecule: V₁ = 1/n = kT/p.",
      rez: { seDa: [`${q("Tk")} = 373&nbsp;K`, `${q("pg")} = ${s("1.01", 5, "Pa")}`, `<i>d</i><sub>water</sub> = ${s("3.1", -10, "m")}`], si: ["the data are in SI units"], pasi: [`${sb("V", "1")} = ${fr(`${q("kB")}${q("Tk")}`, q("pg"))} = ${fr(`1.38${p10(-23)} × 373`, `1.01${p10(5)}`)}&nbsp;m³ ≈ ${s("5.1", -26, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("3.7", -9, "m")}; &nbsp; ${fr("<i>d</i>", "<i>d</i><sub>water</sub>")} ≈ ${fr(`3.7${p10(-9)}`, `3.1${p10(-10)}`)} ≈ 12`], r: `<i>d</i> ≈ ${s("3.7", -9, "m")}, about 12 times larger` } },
    { id: "p5", nivel: 3, text: "The density of mercury is 13&nbsp;600&nbsp;kg/m³ and its molar mass is 200.6&nbsp;g/mol. Estimate the average distance between the atoms of liquid mercury and compare it with the distance between water molecules (3.1·10⁻¹⁰&nbsp;m).",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 2.9 }], indiciu: "Volume per atom: V₁ = M/(ρNA).",
      rez: { seDa: [`${q("rhl")} = 13&nbsp;600&nbsp;kg/m³`, `${q("Mm")} = 200.6&nbsp;g/mol`], si: [`${q("Mm")} = 0.2006&nbsp;kg/mol`], pasi: [`${sb("V", "1")} = ${fr("0.2006", `13&nbsp;600 × 6.02${p10(23)}`)}&nbsp;m³ ≈ ${s("2.45", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("2.9", -10, "m")}, almost the same as for water`], r: `<i>d</i> ≈ ${s("2.9", -10, "m")}` } },
    { id: "p6", nivel: 3, text: "The density of water at 100&nbsp;°C is 958&nbsp;kg/m³. How many times larger is it than the density of water vapour at the same temperature and a pressure of 1.01·10⁵&nbsp;Pa? What does the result tell us about the distances between the molecules?",
      cer: [{ l: `${q("rhl")}/${q("rhoG")}`, u: "", v: 1633 }], indiciu: "Density of the vapour (ideal gas): ρ = pM/(RT).",
      rez: { seDa: [`${q("rhl")} = 958&nbsp;kg/m³`, `${q("Tk")} = 373&nbsp;K; ${q("pg")} = ${s("1.01", 5, "Pa")}`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("Mm")} = ${s("1.8", -2, "kg/mol")}`], pasi: [`${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1.01${p10(5)} × 1.8${p10(-2)}`, "8.31 × 373")}&nbsp;kg/m³ ≈ 0.587&nbsp;kg/m³`, `${fr(q("rhl"), q("rhoG"))} = ${fr("958", "0.587")} ≈ 1630; the volume per molecule is 1630 times larger, so the distance is ∛1630 ≈ 12 times larger`], r: `about 1630 times` } }
  ]
};
P["3-1"] = { p: 91 };

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "An insect walks on water without sinking, and water rises by itself in a paper napkin. You will learn why the surface of a liquid behaves like a stretched film and why liquids rise or fall in very thin tubes.",
  invata: [
    { t: "p", h: `The free surface of a liquid separates it from another medium: a gas, another liquid or a solid. New phenomena appear at this surface, called <b>surface phenomena</b>. They are caused by the attractive forces between the molecules at the surface and those inside the liquid or in the neighbouring medium.` },
    {"t": "fig", "id": "foto-fugau32", "foto": "img/t32-fugau.webp", "alt": "A water strider stands on the surface of a pond next to a leaf with round drops", "cap": "Surface tension in nature (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 77.4, "y": 43.7, "t": "The dimple under the leg", "d": "The water surface bends but does not break. The surface tension forces along the edge of the dimple have an upward component that holds the insect.", "k": ["d"]}, {"x": 48.7, "y": 62.2, "t": "The leg", "d": "It is covered with very fine hairs that water does not wet.", "k": ["p"]}, {"x": 14.6, "y": 66.1, "t": "The round drop", "d": "Water does not wet the waxy leaf well, and the free surface tends to be as small as possible, so the drop is rounded.", "k": ["c"]}]},
    { t: "def", titlu: "Cohesive and adhesive forces", h: `<p>The attractive forces between molecules of the same medium are called <b>cohesive forces</b>, and those between molecules of different media are called <b>adhesive forces</b>.</p>` },
    { t: "p", h: `The attractive forces between molecules act only at small distances, of the order of the radius of molecular action ${sb("r", "m")} ~ 10⁻⁹&nbsp;m. A molecule inside the liquid is attracted equally in all directions, so the resultant of the cohesive forces acting on it is zero. A molecule at the surface is strongly attracted by the molecules of the liquid below and very weakly by the gas molecules above: a resultant force acts on it, ${sb("F", "i")}, perpendicular to the surface and directed into the liquid.` },
    { t: "fig", id: "t3strat", cap: "The molecules of the surface layer are pulled into the liquid.",
      pts: [
        { x: 20.8, y: 60.7, t: "Molecule D inside", d: "Its sphere of action lies entirely in the liquid: the cohesive forces cancel out and the resultant is zero.", k: ["d"] },
        { x: 63.9, y: 20.0, t: "Molecule B at the surface", d: "Half of its sphere of action is in the gas. The adhesive force Fa with the gas is small, so the resultant Fi ≈ Fc points downwards, into the liquid.", k: ["b"] },
        { x: 81.3, y: 62.5, t: "Molecule C in the surface layer", d: "It lies below the surface at a depth smaller than rm: some of the forces cancel out, and the resultant Fi is smaller than for B.", k: ["c"] },
        { x: 93.9, y: 60.7, t: "The surface layer", d: "The layer whose thickness equals the radius of molecular action rm; all its molecules are pulled inwards.", k: ["st"] }
      ] },
    { t: "def", titlu: "The surface layer", h: `<p>The layer at the surface of the liquid whose thickness equals the radius of molecular action, in which all molecules are pulled into the liquid, is called the <b>surface layer</b>.</p><p>The surface layer presses on the liquid with a very large pressure, called the internal or molecular pressure; for water it is about 1079&nbsp;MPa. That is why liquids are practically incompressible.</p>` },
    { t: "p", h: `To increase the area of the free surface, molecules have to be brought from the inside into the surface layer, that is, work has to be done against the cohesive forces. Conversely, when molecules move from the surface layer into the liquid, the internal forces do positive work and the surface area decreases. The work of the internal forces is proportional to the change in the area of the free surface.` },
    { t: "fbox", titlu: "for the surface tension coefficient", f: `${q("sgs")} = ${fr(`|${q("Ls3")}|`, `|Δ${q("Ss")}|`)}`, q: ["sgs", "Ls3", "Ss"], forme: { Ls3: `${q("Ls3")} = −${q("sgs")}Δ${q("Ss")}` }, nota: "The minus sign shows that the work of the internal forces is positive when the surface decreases. In SI [σ] = J/m² = N/m." },
    { t: "def", titlu: "Surface tension coefficient", h: `<p><b>The surface tension coefficient</b> ${q("sgs")} is equal to the work needed to increase the area of the free surface of the liquid by one unit. It depends on the kind of liquid and on the temperature.</p><p>The molecules of the surface layer have a larger potential energy than those inside. This excess is <b>the energy of the surface layer</b>: Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}.</p>` },
    { t: "p", h: `Any system tends towards the state with the lowest potential energy, so the area of the free surface tends to be as small as possible. Of all bodies with the same volume, a sphere has the smallest area. That is why small water drops, whose weight can be neglected, are almost spherical.` },
    { t: "p", h: `The tendency of a liquid to shrink its surface gives rise to forces directed along the surface. On every part of the contour that bounds the free surface there acts a force perpendicular to the contour and tangent to the surface, directed towards the inside of the surface. These forces are called <b>surface tension forces</b>.` },
    { t: "fig", id: "t3cadru", cap: "The soap film pulls the movable side of the frame with the force 2Fs.",
      pts: [
        { x: 30.6, y: 50.0, t: "The liquid film", d: "The film has two surfaces, each acting on the movable side with the force Fs = σl.", k: ["p"] },
        { x: 71.5, y: 28.6, t: "The movable side l", d: "The surface tension forces are perpendicular to the side and directed towards the film: they tend to reduce its area.", k: ["l", "f"] },
        { x: 72.2, y: 89.3, t: "The displacement Δx", d: "If the side moves by Δx towards the film, the area of each surface decreases by lΔx, and the work of the forces is Ls = 2σlΔx.", k: ["x"] }
      ] },
    { t: "p", h: `On a rectangular frame with a movable side of length ${q("lcn")} a film of a glycerine solution forms. The film has two surfaces. If the side moves by Δ<i>x</i>, the area of each surface decreases by ${q("lcn")}Δ<i>x</i>, and the work of the surface forces is ${q("Ls3")} = 2${q("sgs")}${q("lcn")}Δ<i>x</i>. The same work equals 2${q("Fs3")}Δ<i>x</i>. Comparing the two, we obtain the formula below.` },
    { t: "fbox", titlu: "for the surface tension force", f: `${q("Fs3")} = ${q("sgs")}${q("lcn")}`, q: ["Fs3", "sgs", "lcn"], forme: { sgs: `${q("sgs")} = ${fr(q("Fs3"), q("lcn"))}`, lcn: `${q("lcn")} = ${fr(q("Fs3"), q("sgs"))}` }, nota: "σ is numerically equal to the surface force per unit length of the contour. For water at 20 °C σ ≈ 0.073 N/m." },
    { t: "p", h: `The surface layer is not an elastic film: the elastic force of a rubber film grows when you stretch it, whereas the surface tension force does not depend on the surface area, because the number of molecules per unit area stays the same.` },
    { t: "def", titlu: "Wetting and non-wetting liquids", h: `<p>At contact with a solid, what matters is the ratio between the adhesive force ${sb("F", "a")} (liquid–solid) and the cohesive force ${sb("F", "c")}:</p><p>• if ${sb("F", "a")} &gt; ${sb("F", "c")}, the liquid is <b>wetting</b>: it wets the solid (water on glass), and the <b>meniscus</b> is concave;</p><p>• if ${sb("F", "a")} &lt; ${sb("F", "c")}, the liquid is <b>non-wetting</b>: it does not wet the solid (mercury on glass, water on paraffin), and the meniscus is convex.</p>` },
    { t: "fig", id: "t3menisc", cap: "The resultant of the adhesive and cohesive forces is perpendicular to the free surface near the wall.",
      pts: [
        { x: 3.3, y: 71.4, t: "The adhesive force Fa", d: "The attraction of the molecules of the wall: perpendicular to the wall, directed towards it.", k: ["fa1", "fa2"] },
        { x: 31.9, y: 71.4, t: "The cohesive force Fc", d: "The attraction of the molecules of the liquid: directed into the liquid.", k: ["fc1", "fc2"] },
        { x: 41.7, y: 21.4, t: "a) Fa > Fc: concave meniscus", d: "The resultant F points out of the liquid, and the surface, perpendicular to F, climbs up the wall.", k: ["a"] },
        { x: 91.7, y: 21.4, t: "b) Fa < Fc: convex meniscus", d: "The resultant F points into the liquid, and the surface curves down near the wall.", k: ["b"] }
      ] },
    { t: "p", h: `Tubes with a diameter of at most one millimetre are called <b>capillary tubes</b>. In them the whole free surface has the shape of a meniscus. The curved surface exerts an additional pressure directed towards the centre of curvature: with a concave meniscus the liquid rises in the tube to a height ${q("hc")}, and with a convex one it falls. These are <b>capillary phenomena</b>.` },
    { t: "p", h: `The liquid in the tube is in equilibrium when the resultant of the surface tension forces on the contour 2π${q("rc")} equals the weight of the column: 2π${q("rc")}${q("sgs")} = ${q("rhl")}${q("g")}${q("hc")}π${q("rc")}<sup>2</sup>.` },
    { t: "fbox", titlu: "for Jurin's law", f: `${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)}`, q: ["hc", "sgs", "rhl", "g", "rc"], forme: { sgs: `${q("sgs")} = ${fr(`${q("rhl")}${q("g")}${q("hc")}${q("rc")}`, "2")}`, rc: `${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)}` }, nota: "The height to which a wetting liquid rises (a non-wetting one falls) in a capillary tube is inversely proportional to the radius of the tube." },
    { t: "fig", id: "t3capilar", cap: "Water rises in a glass capillary tube, while mercury falls.",
      pts: [
        { x: 13.9, y: 42.9, t: "a) Water in glass", d: "Water wets glass, the meniscus is concave and the water rises by the height h.", k: ["a"] },
        { x: 86.1, y: 32.1, t: "b) Mercury in glass", d: "Mercury does not wet glass, the meniscus is convex and the mercury falls by h below the level in the vessel.", k: ["b"] },
        { x: 36.1, y: 42.9, t: "The height h", d: "h = 2σ/(ρgr): the thinner the tube, the larger h.", k: ["h"] }
      ] },
    { t: "sim", nume: "capilar" },
    { t: "p", h: `Capillary phenomena are very common. Water and nutrients rise through the capillaries of the soil and of plant stems. Moisture rises through the foundations of buildings if they are not insulated. The soil is loosened to break the capillaries and keep the moisture in. Towels, napkins and sponges soak up water thanks to capillaries, and melted wax rises along the wick of a candle.` },
    { t: "exemplu", enunt: "A glass capillary tube with a radius of 0.5&nbsp;mm contains water (σ = 0.073&nbsp;N/m). To what height does the water rise in the tube?",
      seDa: [`${q("rc")} = 0.5&nbsp;mm`, `${q("sgs")} = 0.073&nbsp;N/m`, `${q("rhl")} = 1000&nbsp;kg/m³`, `${q("g")} = 9.8&nbsp;m/s²`], si: [`${q("rc")} = ${s("5", -4, "m")}`],
      pasi: [`${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)} = ${fr("2 × 0.073", `1000 × 9.8 × 5${p10(-4)}`)}&nbsp;m ≈ 0.0298&nbsp;m`], r: `${q("hc")} ≈ 3.0&nbsp;cm` },
    { t: "exemplu", enunt: "64 water drops with a radius of 0.5&nbsp;mm merge into one large drop. How much energy is released? (σ = 0.073&nbsp;N/m; the weight is neglected.)",
      seDa: [`<i>N</i> = 64`, `<i>r</i> = 0.5&nbsp;mm`, `${q("sgs")} = 0.073&nbsp;N/m`], si: [`<i>r</i> = ${s("5", -4, "m")}`],
      pasi: [`The volume is conserved: <i>N</i> · ${fr("4", "3")}π<i>r</i><sup>3</sup> = ${fr("4", "3")}π<i>R</i><sup>3</sup> ⇒ <i>R</i> = <i>r</i>∛<i>N</i> = 4<i>r</i> = 2&nbsp;mm`, `|Δ${q("Ss")}| = 4π<i>r</i><sup>2</sup><i>N</i> − 4π<i>R</i><sup>2</sup> = 4π(64 × 0.25 − 4)${p10(-6)}&nbsp;m² = 4π × 12${p10(-6)}&nbsp;m² ≈ ${s("1.51", -4, "m²")}`, `Δ${q("Eps3")} = ${q("sgs")}|Δ${q("Ss")}| = 0.073 × 1.51${p10(-4)}&nbsp;J ≈ ${s("1.1", -5, "J")}`], r: `Released ≈ ${s("1.1", -5, "J")}` },
    { t: "stop", q: "One capillary tube is 2 times thinner than another. How does the height to which water rises in it differ?",
      opt: ["It is 2 times smaller", "It is the same", "It is 2 times larger", "It is 4 times larger"], c: 2,
      ex: "h = 2σ/(ρgr): the height is inversely proportional to the radius of the tube.",
      indiciu: "Use Jurin's law." },
    { t: "ret", titlu: "Remember", h: `<p>The molecules of the surface layer are pulled inwards. ${q("Ls3")} = −${q("sgs")}Δ${q("Ss")}; Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}; ${q("Fs3")} = ${q("sgs")}${q("lcn")}; [σ] = N/m.</p><p>${sb("F", "a")} &gt; ${sb("F", "c")}: wetting liquid, concave meniscus, rises in a capillary tube; ${sb("F", "a")} &lt; ${sb("F", "c")}: non-wetting, convex meniscus, falls. Jurin's law: ${q("hc")} = 2${q("sgs")}/(${q("rhl")}${q("g")}${q("rc")}).</p>` },
    { t: "marimi", lista: ["sgs", "Fs3", "lcn", "Ls3", "Eps3", "Ss", "hc", "rc", "rhl"] },
    { t: "concepte", lista: ["cohesive forces", "adhesive forces", "surface layer", "Surface tension coefficient", "surface tension forces", "wetting", "non-wetting", "capillary tubes", "capillary phenomena"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What are cohesive forces?", opt: ["The attractive forces between molecules of the same medium", "The attractive forces between molecules of different media", "The gravitational forces on the liquid", "The friction forces between the liquid and the container"], c: 0, ex: "Cohesion binds the molecules of the same medium, adhesion those of different media." },
    { id: "q2", tip: "af", text: "The resultant of the cohesive forces acting on a molecule inside the liquid is zero.", c: true, ex: "True: the molecule is attracted equally in all directions." },
    { id: "q3", tip: "unic", text: "What is the SI unit of the surface tension coefficient?", opt: ["N", "N/m", "N/m²", "J"], c: 1, ex: "σ = Fs/l, so [σ] = N/m = J/m²." },
    { id: "q4", tip: "comp", text: "A soap film (σ = 0.04&nbsp;N/m) is stretched on a frame with a movable side of 5&nbsp;cm. The film pulls the side with a force of ___ mN.", num: true, c: [4], ex: "The film has two surfaces: F = 2σl = 2 × 0.04 × 0.05 = 0.004 N = 4 mN." },
    { id: "q5", tip: "mult", text: "In which cases does the liquid wet the solid?", opt: ["Water on clean glass", "Mercury on glass", "Water on paraffin", "Mercury on copper"], c: [0, 3], ex: "Water wets glass and mercury wets metals; mercury does not wet glass and water does not wet paraffin." },
    { id: "q6", tip: "unic", text: "The radius of a capillary tube is reduced 3 times. How does the height to which water rises change?", opt: ["It decreases 3 times", "It does not change", "It increases 3 times", "It increases 9 times"], c: 2, ex: "h = 2σ/(ρgr) is inversely proportional to r." },
    { id: "q7", tip: "af", text: "The meniscus of mercury in a glass tube is concave.", c: false, ex: "False. Mercury does not wet glass (Fa < Fc), so the meniscus is convex." },
    { id: "q8", tip: "unic", text: "Why are small water drops almost spherical?", opt: ["Because they are attracted by the Earth", "Because for a given volume a sphere has the smallest surface area, so the energy of the surface layer is minimal", "Because the air compresses them uniformly", "Because water is incompressible"], c: 1, ex: "The system tends towards the minimum of energy, and ΔEps = σΔS: the surface tends to be as small as possible." },
    { id: "q9", tip: "pot", text: "Match the relation or condition with what it expresses.", st: ["Fa > Fc", "Fa < Fc", "h = 2σ/(ρgr)", "ΔEps = σΔS"], dr: ["Jurin's law", "Non-wetting liquid, convex meniscus", "The energy of the surface layer", "Wetting liquid, concave meniscus"], c: [3, 1, 0, 2], ex: "Greater adhesion gives a concave meniscus, greater cohesion a convex one." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A soap film with σ = 0.04&nbsp;N/m has formed on a frame with a movable side of 4&nbsp;cm. What force must be applied to the movable side to keep it in equilibrium?",
      cer: [{ l: "<i>F</i>", u: "mN", v: 3.2 }], indiciu: "The film has two surfaces: F = 2σl.",
      rez: { seDa: [`${q("lcn")} = 4&nbsp;cm`, `${q("sgs")} = 0.04&nbsp;N/m`], si: [`${q("lcn")} = 0.04&nbsp;m`], pasi: [`<i>F</i> = 2${q("Fs3")} = 2${q("sgs")}${q("lcn")} = 2 × 0.04 × 0.04&nbsp;N = ${s("3.2", -3, "N")}`], r: `<i>F</i> = 3.2&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "A soap bubble (σ = 0.025&nbsp;N/m) is blown up, and the area of each of the two surfaces of the film increases by 10&nbsp;cm². How much work is done against the surface tension forces?",
      cer: [{ l: "<i>L</i>", u: U(-5, "J"), v: 5 }], indiciu: "The film has two surfaces: L = σ · 2ΔS.",
      rez: { seDa: [`${q("sgs")} = 0.025&nbsp;N/m`, `Δ${q("Ss")} = 10&nbsp;cm²`], si: [`Δ${q("Ss")} = ${s("1", -3, "m²")}`], pasi: [`<i>L</i> = ${q("sgs")} · 2Δ${q("Ss")} = 0.025 × 2 × 10<sup>−3</sup>&nbsp;J = ${s("5", -5, "J")}`], r: `<i>L</i> = ${s("5", -5, "J")}` } },
    { id: "p3", nivel: 2, text: "A liquid with a density of 800&nbsp;kg/m³ and σ = 0.022&nbsp;N/m rises in a capillary tube to a height of 11&nbsp;mm. Determine the inner diameter of the tube (g = 9.8&nbsp;m/s²).",
      cer: [{ l: "<i>d</i>", u: "mm", v: 1.02 }], indiciu: "From Jurin's law r = 2σ/(ρgh), and d = 2r.",
      rez: { seDa: [`${q("rhl")} = 800&nbsp;kg/m³`, `${q("sgs")} = 0.022&nbsp;N/m`, `${q("hc")} = 11&nbsp;mm`], si: [`${q("hc")} = ${s("1.1", -2, "m")}`], pasi: [`${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)} = ${fr("2 × 0.022", "800 × 9.8 × 0.011")}&nbsp;m ≈ ${s("5.1", -4, "m")}`, `<i>d</i> = 2${q("rc")} ≈ ${s("1.02", -3, "m")}`], r: `<i>d</i> ≈ 1.0&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "A capillary tube with a radius of 0.2&nbsp;mm is dipped into a liquid with a density of 800&nbsp;kg/m³, which rises in it to a height of 2.75&nbsp;cm. Determine the surface tension coefficient (g = 10&nbsp;m/s²).",
      cer: [{ l: q("sgs"), u: "N/m", v: 0.022 }], indiciu: "σ = ρghr/2.",
      rez: { seDa: [`${q("rc")} = 0.2&nbsp;mm`, `${q("hc")} = 2.75&nbsp;cm`, `${q("rhl")} = 800&nbsp;kg/m³`], si: [`${q("rc")} = ${s("2", -4, "m")}; ${q("hc")} = 0.0275&nbsp;m`], pasi: [`${q("sgs")} = ${fr(`${q("rhl")}${q("g")}${q("hc")}${q("rc")}`, "2")} = ${fr(`800 × 10 × 0.0275 × 2${p10(-4)}`, "2")}&nbsp;N/m = 0.022&nbsp;N/m`], r: `${q("sgs")} = 0.022&nbsp;N/m` } },
    { id: "p5", nivel: 3, text: "A volume of water (σ = 0.073&nbsp;N/m) flows out of a narrow tube in 80 drops, and the same volume of kerosene (ρ = 800&nbsp;kg/m³) flows out of the same tube in 156 drops. Determine the surface tension coefficient of kerosene.",
      cer: [{ l: `${q("sgs")}<sub>p</sub>`, u: "N/m", v: 0.03 }], indiciu: "A drop breaks off when mg = σπD, so the mass of one drop is proportional to σ.",
      rez: { seDa: [`${sb("n", "a")} = 80; ${sb("n", "p")} = 156`, `${q("sgs")}<sub>a</sub> = 0.073&nbsp;N/m`, `${sb("ρ", "a")} = 1000&nbsp;kg/m³; ${sb("ρ", "p")} = 800&nbsp;kg/m³`], si: ["the data are in SI units"], pasi: [`Mass of one drop: <i>m</i> = ${fr(`${q("sgs")}π<i>D</i>`, q("g"))}; for the volume <i>V</i>: ${sb("ρ", "a")}<i>V</i> = ${sb("n", "a")}${fr(`${q("sgs")}<sub>a</sub>π<i>D</i>`, q("g"))}, ${sb("ρ", "p")}<i>V</i> = ${sb("n", "p")}${fr(`${q("sgs")}<sub>p</sub>π<i>D</i>`, q("g"))}`, `${q("sgs")}<sub>p</sub> = ${q("sgs")}<sub>a</sub>${fr(sb("ρ", "p"), sb("ρ", "a"))}${fr(sb("n", "a"), sb("n", "p"))} = 0.073 × 0.8 × ${fr("80", "156")}&nbsp;N/m ≈ 0.030&nbsp;N/m`], r: `${q("sgs")}<sub>p</sub> ≈ 0.030&nbsp;N/m` } },
    { id: "p6", nivel: 3, text: "A steel needle coated with grease (water does not wet it) is placed on the surface of water. What is the largest diameter of the needle for which it does not sink? (ρ = 7850&nbsp;kg/m³, σ = 0.072&nbsp;N/m, g = 9.8&nbsp;m/s².)",
      cer: [{ l: "<i>d</i>", u: "mm", v: 1.54 }], indiciu: "The weight of the needle ρg(πd²/4)l must be balanced by the surface forces on the two long sides: 2σl.",
      rez: { seDa: [`${q("rhl")} = 7850&nbsp;kg/m³`, `${q("sgs")} = 0.072&nbsp;N/m`, `${q("g")} = 9.8&nbsp;m/s²`], si: ["the data are in SI units"], pasi: [`Limiting equilibrium: ${q("rhl")}${q("g")}${fr("π<i>d</i><sup>2</sup>", "4")}<i>l</i> = 2${q("sgs")}<i>l</i> ⇒ <i>d</i> = ${rad(fr(`8${q("sgs")}`, `π${q("rhl")}${q("g")}`))}`, `<i>d</i> = ${rad(fr("8 × 0.072", "π × 7850 × 9.8"))}&nbsp;m ≈ ${s("1.54", -3, "m")}`], r: `<i>d</i> ≈ 1.5&nbsp;mm` } }
  ]
};
P["3-2"] = { p: 92 };

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "Salt, ice and metals have an ordered structure, while glass and wax do not. You will learn how the particles are arranged in solids, why some crystals have different properties in different directions and what the liquid crystals in phone screens are.",
  invata: [
    { t: "p", h: `Solids keep their shape and volume. According to the arrangement of their particles, they are divided into two large groups: <b>crystalline bodies</b> and <b>amorphous bodies</b>.` },
    { t: "def", titlu: "Crystalline bodies", h: `<p>In crystalline bodies the particles (atoms, ions or molecules) are arranged in order, forming a <b>crystal lattice</b>. The points about which the particles oscillate are called the <b>lattice sites</b>.</p><p>The order is kept throughout the volume of the crystal: crystals have <b>long-range order</b>.</p>` },
    { t: "p", h: `A crystal lattice can be built by repeating in space a small parallelepiped called the <b>unit cell</b>. For example, in sodium chloride NaCl the unit cell is a cube: the Na⁺ and Cl⁻ ions alternate at its sites, and each ion is surrounded by 6 ions of the opposite sign. The regular shape of salt crystals, with flat faces and constant angles, reflects the symmetry of the lattice.` },
    { t: "fig", id: "t3retea", cap: "The unit cell of sodium chloride: the Na⁺ and Cl⁻ ions alternate at the sites of a cube.",
      pts: [
        { x: 69.4, y: 39.3, t: "The chloride ion Cl⁻", d: "The large balls are chloride ions; each has 6 sodium neighbours on the three axes.", k: ["cl"] },
        { x: 69.4, y: 57.1, t: "The sodium ion Na⁺", d: "The small balls are sodium ions, placed between the chloride ions.", k: ["na"] },
        { x: 55.6, y: 93.6, t: "The unit cell", d: "Repeating this cube in all directions, we obtain the whole salt crystal. Its edge is about 5.6·10⁻¹⁰ m.", k: ["a"] }
      ] },
    { t: "def", titlu: "Anisotropy", h: `<p>In a crystal the distances between particles and the bonding forces differ in different directions. That is why the physical properties of a crystal (mechanical strength, thermal and electrical conductivity, optical properties) depend on direction. This property is called <b>anisotropy</b>.</p>` },
    { t: "p", h: `A good example is graphite. Carbon atoms form flat layers in which the bonds are very strong, while between the layers the bonds are weak. The layers slide easily over each other, which is why graphite leaves a mark on paper but is hard to break along the layers. Its electrical conductivity along the layers is several thousand times greater than perpendicular to them.` },
    { t: "def", titlu: "Single crystals and polycrystals", h: `<p>A large crystal with a single lattice throughout its volume is called a <b>single crystal</b> (crystals of quartz, diamond, salt). Single crystals are anisotropic.</p><p>Most crystalline solids, for example metals, are <b>polycrystals</b>: they consist of very many small crystals oriented at random. Their properties are averaged over all directions, which is why <b>polycrystals are isotropic</b>.</p>` },
    { t: "def", titlu: "Amorphous bodies", h: `<p>In <b>amorphous bodies</b> (glass, wax, amber, resins, many plastics) the particles have only <b>short-range order</b>, as in liquids. Amorphous bodies can be regarded as supercooled liquids with a very high viscosity: over time they flow very slowly.</p><p>Amorphous bodies are <b>isotropic</b> and have no definite melting point: when heated they soften gradually.</p>` },
    { t: "fig", id: "t3amorf", cap: "Crystalline quartz has long-range order, while quartz glass has only short-range order.",
      pts: [
        { x: 45.8, y: 14.3, t: "Crystalline quartz", d: "The same groups of atoms repeat regularly throughout the crystal: a crystal lattice.", k: ["a"] },
        { x: 95.8, y: 14.3, t: "Quartz glass (amorphous)", d: "Each atom has almost the same neighbours, but the order is not kept over a distance.", k: ["b"] }
      ] },
    { t: "def", titlu: "Liquid crystals", h: `<p>Some organic substances made of elongated molecules pass through an intermediate state when heated: they flow like liquids, but their molecules share a common orientation, so they are anisotropic like crystals. This state is called a <b>liquid crystal</b>. It was observed in 1888 by the Austrian botanist Friedrich Reinitzer.</p><p>According to how the molecules are ordered, liquid crystals can be <b>nematic</b> (the molecules are parallel, but their centres are placed at random), <b>smectic</b> (the molecules form layers) and <b>cholesteric</b> (the direction of the molecules rotates from one layer to the next).</p>` },
    { t: "p", h: `The orientation of the molecules of a liquid crystal changes easily under an electric field, and with it changes the way it lets light through. Liquid crystal displays (LCD) of watches, calculators, televisions and phones work on this phenomenon.` },
    { t: "sim", nume: "cristal3" },
    { t: "exemplu", enunt: "The edge of the unit cell of a NaCl crystal is <i>a</i> = 5.64·10⁻¹⁰&nbsp;m, and one cell contains on average 4 Na⁺ ions and 4 Cl⁻ ions. Calculate the density of salt (M(NaCl) = 58.5&nbsp;g/mol).",
      seDa: [`<i>a</i> = ${s("5.64", -10, "m")}`, `4 NaCl “molecules” per cell`, `${q("Mm")} = 58.5&nbsp;g/mol`], si: [`${q("Mm")} = ${s("5.85", -2, "kg/mol")}`],
      pasi: [`Mass of the cell: <i>m</i> = 4${fr(q("Mm"), q("NA"))} = 4 × ${fr(`5.85${p10(-2)}`, `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("3.89", -25, "kg")}`, `Volume of the cell: <i>V</i> = <i>a</i><sup>3</sup> = (5.64${p10(-10)})<sup>3</sup>&nbsp;m³ ≈ ${s("1.79", -28, "m³")}`, `${q("rhl")} = ${fr("<i>m</i>", "<i>V</i>")} = ${fr(`3.89${p10(-25)}`, `1.79${p10(-28)}`)}&nbsp;kg/m³ ≈ 2170&nbsp;kg/m³`],
      r: `ρ ≈ 2170&nbsp;kg/m³ (the table value is 2160&nbsp;kg/m³)` },
    { t: "stop", q: "Why does a piece of copper have the same properties in all directions, although copper is a crystalline substance?",
      opt: ["Copper is an amorphous body", "The piece of copper is a polycrystal made of many small crystals oriented at random", "Copper crystals have no lattice", "Copper is a liquid crystal"], c: 1,
      ex: "Each small crystal is anisotropic, but their random orientation averages out the properties, and the polycrystal is isotropic.",
      indiciu: "Think about what an ordinary metal is made of." },
    { t: "ret", titlu: "Remember", h: `<p>Crystals have a crystal lattice and long-range order; single crystals are anisotropic, polycrystals isotropic.</p><p>Amorphous bodies have only short-range order, are isotropic and have no definite melting point. Liquid crystals flow like liquids and are anisotropic like crystals.</p>` },
    { t: "marimi", lista: ["rhl", "Mm", "NA"] },
    { t: "concepte", lista: ["crystalline bodies", "crystal lattice", "lattice sites", "long-range order", "unit cell", "anisotropy", "single crystal", "polycrystals are isotropic", "amorphous bodies", "liquid crystal"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How do crystals differ from amorphous bodies?", opt: ["Crystals have long-range order, amorphous bodies only short-range order", "Amorphous bodies have a crystal lattice, crystals do not", "Crystals are always isotropic", "Amorphous bodies have a definite melting point"], c: 0, ex: "In crystals the particles form a lattice that repeats throughout the volume; in amorphous bodies the order is only short-range." },
    { id: "q2", tip: "af", text: "Single crystals are anisotropic.", c: true, ex: "True: the properties of a single crystal depend on direction." },
    { id: "q3", tip: "mult", text: "Which of the bodies below are amorphous?", opt: ["Glass", "Table salt", "Wax", "Amber", "Iron"], c: [0, 2, 3], ex: "Glass, wax and amber are amorphous; salt and iron are crystalline." },
    { id: "q4", tip: "unic", text: "Why does graphite leave a mark on paper?", opt: ["Because it is amorphous", "Because the layers of atoms, weakly bound to each other, slide easily over each other", "Because it melts from friction", "Because it is a liquid crystal"], c: 1, ex: "In graphite the bonds within a layer are strong and those between layers weak: an example of anisotropy." },
    { id: "q5", tip: "af", text: "Amorphous bodies have a well-defined melting point.", c: false, ex: "False. When heated, amorphous bodies soften gradually." },
    { id: "q6", tip: "unic", text: "How many ions of the opposite sign surround an ion in a NaCl crystal?", opt: ["4", "6", "8", "12"], c: 1, ex: "Each ion has two neighbours of the opposite sign on each of the three axes of the cube: 6." },
    { id: "q7", tip: "comp", text: "The liquid crystal was discovered in the year ___.", num: true, c: [1888], ex: "Friedrich Reinitzer observed the liquid crystal state in 1888." },
    { id: "q8", tip: "unic", text: "Which property of liquid crystals are LCD screens based on?", opt: ["They melt at a low temperature", "The orientation of their molecules changes easily in an electric field", "They emit light by themselves", "They are very hard"], c: 1, ex: "The electric field turns the molecules, and with them the passage of light through the layer changes." },
    { id: "q9", tip: "pot", text: "Match the concept with its description.", st: ["Single crystal", "Polycrystal", "Amorphous body", "Liquid crystal"], dr: ["Only short-range order, isotropic", "Flows but is anisotropic", "A single lattice throughout the volume, anisotropic", "Many small crystals oriented at random, isotropic"], c: [2, 3, 0, 1], ex: "Single crystal: one lattice; polycrystal: many crystals; amorphous body: short-range order; liquid crystal: flows and is anisotropic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "How many copper atoms does a copper cube with a volume of 1&nbsp;cm³ contain? (ρ = 8900&nbsp;kg/m³, M = 64&nbsp;g/mol.)",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 8.37 }], indiciu: "The mass of the cube is m = ρV, and N = mNA/M.",
      rez: { seDa: [`<i>V</i> = 1&nbsp;cm³`, `${q("rhl")} = 8900&nbsp;kg/m³`, `${q("Mm")} = 64&nbsp;g/mol`], si: [`<i>V</i> = ${s("1", -6, "m³")}; ${q("Mm")} = ${s("6.4", -2, "kg/mol")}`], pasi: [`${q("m")} = ${q("rhl")}<i>V</i> = 8900 × 10<sup>−6</sup>&nbsp;kg = ${s("8.9", -3, "kg")}`, `${q("Nm")} = ${fr(`${q("m")}${q("NA")}`, q("Mm"))} = ${fr(`8.9${p10(-3)} × 6.02${p10(23)}`, `6.4${p10(-2)}`)} ≈ ${s("8.37", 22, "")}`], r: `${q("Nm")} ≈ ${s("8.4", 22, "")} atoms` } },
    { id: "p2", nivel: 1, text: "Estimate the average distance between copper atoms, assuming that each atom occupies a cube. Use the data of the previous problem.",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 2.29 }], indiciu: "V₁ = V/N, and d = ∛V₁.",
      rez: { seDa: [`<i>V</i> = ${s("1", -6, "m³")}`, `${q("Nm")} = ${s("8.37", 22, "")}`], si: ["the data are in SI units"], pasi: [`${sb("V", "1")} = ${fr("<i>V</i>", q("Nm"))} = ${fr("10<sup>−6</sup>", `8.37${p10(22)}`)}&nbsp;m³ ≈ ${s("1.19", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("2.29", -10, "m")}`], r: `<i>d</i> ≈ ${s("2.3", -10, "m")}` } },
    { id: "p3", nivel: 2, text: "The edge of the cubic unit cell of a potassium chloride KCl crystal is 6.29·10⁻¹⁰&nbsp;m, and the cell contains 4 K⁺ ions and 4 Cl⁻ ions. Calculate the density of the crystal (M(KCl) = 74.5&nbsp;g/mol).",
      cer: [{ l: q("rhl"), u: "kg/m³", v: 1990 }], indiciu: "ρ = 4M/(NA·a³).",
      rez: { seDa: [`<i>a</i> = ${s("6.29", -10, "m")}`, `${q("Mm")} = 74.5&nbsp;g/mol`], si: [`${q("Mm")} = ${s("7.45", -2, "kg/mol")}`], pasi: [`<i>m</i> = 4${fr(q("Mm"), q("NA"))} = ${fr(`4 × 7.45${p10(-2)}`, `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("4.95", -25, "kg")}`, `<i>V</i> = <i>a</i><sup>3</sup> ≈ ${s("2.49", -28, "m³")}`, `${q("rhl")} = ${fr("<i>m</i>", "<i>V</i>")} ≈ 1990&nbsp;kg/m³`], r: `${q("rhl")} ≈ 1990&nbsp;kg/m³` } },
    { id: "p4", nivel: 2, text: "The density of iron is 7800&nbsp;kg/m³ and its molar mass is 56&nbsp;g/mol. How many atoms are there on a 1&nbsp;cm long part of a row of atoms, if the distance between them is approximately ∛(M/(ρNA))?",
      cer: [{ l: "<i>n</i>", u: U(7, ""), v: 4.38 }], indiciu: "First calculate the distance d between the atoms, then n = l/d.",
      rez: { seDa: [`${q("rhl")} = 7800&nbsp;kg/m³`, `${q("Mm")} = 56&nbsp;g/mol`, `<i>l</i> = 1&nbsp;cm`], si: [`${q("Mm")} = ${s("5.6", -2, "kg/mol")}; <i>l</i> = 0.01&nbsp;m`], pasi: [`<i>d</i> = ∛(${fr(q("Mm"), `${q("rhl")}${q("NA")}`)}) = ∛(1.19${p10(-29)})&nbsp;m ≈ ${s("2.28", -10, "m")}`, `<i>n</i> = ${fr("<i>l</i>", "<i>d</i>")} = ${fr("0.01", `2.28${p10(-10)}`)} ≈ ${s("4.38", 7, "")}`], r: `<i>n</i> ≈ ${s("4.4", 7, "")} atoms (about 44 million)` } },
    { id: "p5", nivel: 3, text: "Diamond and graphite are made of the same carbon atoms (M = 12&nbsp;g/mol). The density of diamond is 3500&nbsp;kg/m³ and that of graphite 2200&nbsp;kg/m³. How many atoms are there in 1&nbsp;cm³ of each, and how many times does the volume per atom differ?",
      cer: [{ l: `${q("Nm")}<sub>d</sub>`, u: U(23, ""), v: 1.76 }, { l: `${q("Nm")}<sub>g</sub>`, u: U(23, ""), v: 1.10 }, { l: `${sb("V", "g")}/${sb("V", "d")}`, u: "", v: 1.59 }], indiciu: "N = ρVNA/M; the volume per atom is inversely proportional to the density.",
      rez: { seDa: [`${sb("ρ", "d")} = 3500&nbsp;kg/m³; ${sb("ρ", "g")} = 2200&nbsp;kg/m³`, `<i>V</i> = 1&nbsp;cm³; ${q("Mm")} = 12&nbsp;g/mol`], si: [`<i>V</i> = ${s("1", -6, "m³")}; ${q("Mm")} = ${s("1.2", -2, "kg/mol")}`], pasi: [`${q("Nm")}<sub>d</sub> = ${fr(`${sb("ρ", "d")}<i>V</i>${q("NA")}`, q("Mm"))} = ${fr(`3500 × 10<sup>−6</sup> × 6.02${p10(23)}`, `1.2${p10(-2)}`)} ≈ ${s("1.76", 23, "")}`, `${q("Nm")}<sub>g</sub> = ${fr(`2200 × 10<sup>−6</sup> × 6.02${p10(23)}`, `1.2${p10(-2)}`)} ≈ ${s("1.10", 23, "")}`, `${fr(sb("V", "g"), sb("V", "d"))} = ${fr(sb("ρ", "d"), sb("ρ", "g"))} = ${fr("3500", "2200")} ≈ 1.59`], r: `in diamond the atoms are packed ≈1.6 times more densely` } },
    { id: "p6", nivel: 3, text: "The density of ice is 900&nbsp;kg/m³ and that of water 1000&nbsp;kg/m³. By what percentage does the volume of water increase on freezing? Explain why the crystal structure of ice is “looser” than the structure of water.",
      cer: [{ l: "Δ<i>V</i>/<i>V</i>", u: "%", v: 11.1 }], indiciu: "On freezing the mass is conserved: V = m/ρ.",
      rez: { seDa: [`${sb("ρ", "g")} = 900&nbsp;kg/m³`, `${sb("ρ", "a")} = 1000&nbsp;kg/m³`], si: ["the data are in SI units"], pasi: [`${fr("Δ<i>V</i>", "<i>V</i>")} = ${fr(`${sb("V", "g")} − ${sb("V", "a")}`, sb("V", "a"))} = ${fr(sb("ρ", "a"), sb("ρ", "g"))} − 1 = ${fr("1000", "900")} − 1 ≈ 0.111`, `In ice each water molecule is bound to only 4 neighbours in a lattice with large gaps; in liquid water the molecules partly fill these gaps.`], r: `the volume increases by ≈ 11&nbsp;%` } }
  ]
};
P["3-3"] = { p: 101 };

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "A spring returns to its original shape, while a bent copper wire stays bent. You will learn which quantities describe the deformation of a body, how Hooke's law is written for a bar and how hard a cable can be stretched before it breaks.",
  invata: [
    { t: "p", h: `Under external forces solids change their shape or size, that is, they are <b>deformed</b>. Deformation occurs because the external forces change the distances between the particles of the crystal lattice, and forces appear between the particles that oppose this change: <b>elastic forces</b>.` },
    { t: "def", titlu: "Elastic and plastic deformation", h: `<p>A deformation that disappears after the force stops acting is called an <b>elastic deformation</b>. A deformation that remains, at least partly, is called a <b>plastic deformation</b> (permanent).</p><p>The main kinds of deformation are: <b>tension</b> (compression), <b>shear</b>, <b>bending</b> and <b>torsion</b>.</p>` },
    { t: "p", h: `Let us study the tensile deformation of a bar with the initial length ${q("l0")} and the cross-sectional area ${q("Sec")}. Under the deforming force ${q("Fd")}, the bar lengthens by ${q("dl")}.` },
    { t: "fbox", titlu: "for the relative elongation", f: `${q("epl")} = ${fr(q("dl"), q("l0"))}`, q: ["epl", "dl", "l0"], forme: { dl: `${q("dl")} = ${q("epl")}${q("l0")}` }, nota: "The relative elongation shows what fraction of the initial length the elongation represents. It has no unit; it is often expressed as a percentage." },
    { t: "fbox", titlu: "for the mechanical stress", f: `${q("smc")} = ${fr(q("Fd"), q("Sec"))}`, q: ["smc", "Fd", "Sec"], forme: { Fd: `${q("Fd")} = ${q("smc")}${q("Sec")}`, Sec: `${q("Sec")} = ${fr(q("Fd"), q("smc"))}` }, nota: "The mechanical stress is the elastic force per unit area of the cross-section. In SI [σ] = N/m² = Pa." },
    { t: "p", h: `The dependence of the mechanical stress on the relative elongation is called the <b>stress–strain diagram</b>. For a metal it has several parts.` },
    { t: "fig", id: "t3diagrama", cap: "The stress–strain diagram of a metal bar: the mechanical stress as a function of the relative elongation.",
      pts: [
        { x: 22.9, y: 71.4, t: "Part OA: Hooke's law", d: "The stress is proportional to the relative elongation: σ = Eε. Point A corresponds to the limit of proportionality.", k: ["oa"] },
        { x: 34.7, y: 50.0, t: "The elastic limit σe", d: "Up to point B the deformation is elastic: after the force is removed the bar returns to its initial length.", k: ["b"] },
        { x: 47.2, y: 46.4, t: "Yielding and plastic deformation", d: "After B the bar lengthens a lot for a small increase in stress, and part of the elongation remains.", k: ["cd"] },
        { x: 83.3, y: 10.7, t: "The ultimate strength σr", d: "The largest stress the material can withstand; after it the bar narrows locally and breaks at point E.", k: ["r"] }
      ] },
    { t: "def", titlu: "Hooke's law", h: `<p>For small elastic deformations the mechanical stress is directly proportional to the relative elongation (Robert Hooke, 1676):</p><p style="text-align:center">${q("smc")} = ${q("Ey")}${q("epl")}</p><p>The coefficient ${q("Ey")} is called <b>Young's modulus</b> (the modulus of elasticity). It depends only on the material and is measured, like the stress, in pascals.</p>` },
    { t: "fbox", titlu: "for Hooke's law", f: `${fr(q("Fd"), q("Sec"))} = ${q("Ey")}${fr(q("dl"), q("l0"))}`, q: ["Fd", "Sec", "Ey", "dl", "l0"], forme: { dl: `${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)}`, Ey: `${q("Ey")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Sec")}${q("dl")}`)}`, Fd: `${q("Fd")} = ${fr(`${q("Ey")}${q("Sec")}`, q("l0"))}${q("dl")}` }, nota: "Comparing with F = kΔl, we obtain the spring constant of the bar: k = ES/l₀. It depends on the material and on the dimensions of the bar." },
    { t: "sim", nume: "hooke3" },
    { t: "def", titlu: "Ultimate strength and safety factor", h: `<p>The largest stress a material can withstand without breaking is called the <b>ultimate strength</b> ${q("sgr")}. For steel it is about 5·10⁸&nbsp;Pa, and for aluminium 1.1·10⁸&nbsp;Pa.</p><p>In construction the allowed stress is several times smaller than ${q("sgr")}. The ratio <i>x</i> = ${q("sgr")}/${q("smc")} is called the <b>safety factor</b>.</p><p>Materials that break at small deformations, without plastic deformation (glass, porcelain, cast iron), are called <b>brittle</b>, and those that withstand large plastic deformations (copper, lead, gold) are called <b>ductile</b>.</p>` },
    { t: "exemplu", enunt: "A body with a mass of 200&nbsp;kg hangs on an aluminium cable. What cross-sectional area must the cable have if the safety factor is 5? What is the relative elongation of the cable? (σr = 1.1·10⁸&nbsp;Pa, E = 7·10¹⁰&nbsp;Pa, g = 10&nbsp;m/s².)",
      seDa: [`${q("m")} = 200&nbsp;kg`, `<i>x</i> = 5`, `${q("sgr")} = ${s("1.1", 8, "Pa")}`, `${q("Ey")} = ${s("7", 10, "Pa")}`], si: ["the data are in SI units"],
      pasi: [`Allowed stress: ${q("smc")} = ${fr(q("sgr"), "<i>x</i>")} = ${fr(`1.1${p10(8)}`, "5")}&nbsp;Pa = ${s("2.2", 7, "Pa")}`, `${q("Sec")} = ${fr(`${q("m")}${q("g")}`, q("smc"))} = ${fr("2000", `2.2${p10(7)}`)}&nbsp;m² ≈ ${s("9.1", -5, "m²")} = 0.91&nbsp;cm²`, `${q("epl")} = ${fr(q("smc"), q("Ey"))} = ${fr(`2.2${p10(7)}`, `7${p10(10)}`)} ≈ ${s("3.1", -4, "")}`],
      r: `${q("Sec")} ≈ 0.91&nbsp;cm²; ${q("epl")} ≈ ${s("3.1", -4, "")} (0.031&nbsp;%)` },
    { t: "stop", q: "Two wires made of the same material have the same length, but the diameter of one is 2 times larger. Under the same force, how do their elongations differ?",
      opt: ["They are equal", "The thick wire lengthens 2 times less", "The thick wire lengthens 4 times less", "The thick wire lengthens 2 times more"], c: 2,
      ex: "Δl = Fl₀/(ES), and the cross-sectional area increases 4 times when the diameter doubles.",
      indiciu: "The cross-sectional area is proportional to the square of the diameter." },
    { t: "ist", titlu: "Robert Hooke (1635–1703)", h: `<p>English physicist, a contemporary of Newton. He formulated the law of elastic deformations, improved the microscope and introduced the term “cell” into biology while studying a piece of cork under the microscope.</p>` },
    { t: "ret", titlu: "Remember", h: `<p>${q("epl")} = ${q("dl")}/${q("l0")}; ${q("smc")} = ${q("Fd")}/${q("Sec")}; Hooke's law: ${q("smc")} = ${q("Ey")}${q("epl")}, valid for small elastic deformations.</p><p>The ultimate strength ${q("sgr")} is the largest stress the material can bear; the safety factor is <i>x</i> = ${q("sgr")}/${q("smc")}.</p>` },
    { t: "marimi", lista: ["epl", "dl", "l0", "smc", "Fd", "Sec", "Ey", "sgr"] },
    { t: "concepte", lista: ["deformed", "elastic deformation", "plastic deformation", "stress–strain diagram", "Hooke's law", "Young's modulus", "ultimate strength", "safety factor", "brittle"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which deformation disappears after the force stops acting?", opt: ["Plastic", "Elastic", "Permanent", "Any deformation"], c: 1, ex: "An elastic deformation disappears, a plastic one remains." },
    { id: "q2", tip: "unic", text: "What is the SI unit of mechanical stress?", opt: ["N", "N/m", "Pa", "J"], c: 2, ex: "σ = F/S, so [σ] = N/m² = Pa." },
    { id: "q3", tip: "af", text: "Young's modulus depends on the length of the bar.", c: false, ex: "False. Young's modulus depends only on the material; the spring constant k = ES/l₀ depends on the dimensions." },
    { id: "q4", tip: "comp", text: "A bar 2&nbsp;m long has lengthened by 1&nbsp;mm. Its relative elongation is ___ ·10⁻⁴.", num: true, c: [5], ex: "ε = Δl/l₀ = 0.001/2 = 5·10⁻⁴." },
    { id: "q5", tip: "mult", text: "Which materials are brittle?", opt: ["Glass", "Copper", "Porcelain", "Cast iron", "Lead"], c: [0, 2, 3], ex: "Glass, porcelain and cast iron break without plastic deformation; copper and lead are ductile." },
    { id: "q6", tip: "unic", text: "How does the spring constant of a wire change if we cut it in half?", opt: ["It decreases 2 times", "It does not change", "It increases 2 times", "It increases 4 times"], c: 2, ex: "k = ES/l₀: for a length 2 times smaller, k increases 2 times." },
    { id: "q7", tip: "af", text: "Hooke's law is valid up to the ultimate strength.", c: false, ex: "False. Hooke's law is valid only for small elastic deformations, up to the limit of proportionality." },
    { id: "q8", tip: "unic", text: "The safety factor of a cable is 4. What does this mean?", opt: ["The cable can lengthen 4 times", "The stress in the cable is 4 times smaller than the ultimate strength", "The cable can hold 4 bodies", "Young's modulus is 4 times larger"], c: 1, ex: "x = σr/σ = 4: the allowed stress is a quarter of the ultimate strength." },
    { id: "q9", tip: "pot", text: "Match the quantity with its formula.", st: ["Relative elongation", "Mechanical stress", "Hooke's law", "Spring constant of the bar"], dr: ["σ = Eε", "k = ES/l₀", "ε = Δl/l₀", "σ = F/S"], c: [2, 3, 0, 1], ex: "ε = Δl/l₀; σ = F/S; σ = Eε; k = ES/l₀." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A wire 4&nbsp;m long has lengthened by 2&nbsp;mm under a force. Determine the relative elongation.",
      cer: [{ l: q("epl"), u: U(-4, ""), v: 5 }], indiciu: "ε = Δl/l₀.",
      rez: { seDa: [`${q("l0")} = 4&nbsp;m`, `${q("dl")} = 2&nbsp;mm`], si: [`${q("dl")} = ${s("2", -3, "m")}`], pasi: [`${q("epl")} = ${fr(q("dl"), q("l0"))} = ${fr(`2${p10(-3)}`, "4")} = ${s("5", -4, "")}`], r: `${q("epl")} = ${s("5", -4, "")} (0.05&nbsp;%)` } },
    { id: "p2", nivel: 1, text: "A body with a mass of 400&nbsp;kg hangs from a bar with a cross-sectional area of 2&nbsp;cm². Determine the mechanical stress in the bar (g = 10&nbsp;m/s²).",
      cer: [{ l: q("smc"), u: U(7, "Pa"), v: 2 }], indiciu: "σ = F/S = mg/S.",
      rez: { seDa: [`${q("Sec")} = 2&nbsp;cm²`, `${q("m")} = 400&nbsp;kg`], si: [`${q("Sec")} = ${s("2", -4, "m²")}`], pasi: [`${q("smc")} = ${fr(`${q("m")}${q("g")}`, q("Sec"))} = ${fr("4000", `2${p10(-4)}`)}&nbsp;Pa = ${s("2", 7, "Pa")}`], r: `${q("smc")} = ${s("2", 7, "Pa")} = 20&nbsp;MPa` } },
    { id: "p3", nivel: 2, text: "A steel wire 2&nbsp;m long with a diameter of 0.15&nbsp;mm is stretched by a force of 2.25&nbsp;N. By how much does the wire lengthen? (E = 2·10¹¹&nbsp;Pa.)",
      cer: [{ l: q("dl"), u: "mm", v: 1.27 }], indiciu: "S = πd²/4, and Δl = Fl₀/(ES).",
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `<i>d</i> = 0.15&nbsp;mm`, `${q("Fd")} = 2.25&nbsp;N`, `${q("Ey")} = ${s("2", 11, "Pa")}`], si: [`<i>d</i> = ${s("1.5", -4, "m")}`], pasi: [`${q("Sec")} = ${fr("π<i>d</i><sup>2</sup>", "4")} = ${fr(`3.14 × (1.5${p10(-4)})<sup>2</sup>`, "4")}&nbsp;m² ≈ ${s("1.77", -8, "m²")}`, `${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr("2.25 × 2", `2${p10(11)} × 1.77${p10(-8)}`)}&nbsp;m ≈ ${s("1.27", -3, "m")}`], r: `${q("dl")} ≈ 1.3&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "A copper wire 1&nbsp;m long with a cross-sectional area of 1&nbsp;mm² has lengthened by 2&nbsp;mm under a force of 240&nbsp;N. Determine Young's modulus of copper. Is the deformation elastic if the elastic limit of copper is 2.4·10⁸&nbsp;Pa?",
      cer: [{ l: q("Ey"), u: U(11, "Pa"), v: 1.2 }], indiciu: "E = Fl₀/(SΔl); compare σ = F/S with the elastic limit.",
      rez: { seDa: [`${q("l0")} = 1&nbsp;m`, `${q("Sec")} = 1&nbsp;mm²`, `${q("dl")} = 2&nbsp;mm`, `${q("Fd")} = 240&nbsp;N`], si: [`${q("Sec")} = ${s("1", -6, "m²")}; ${q("dl")} = ${s("2", -3, "m")}`], pasi: [`${q("Ey")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Sec")}${q("dl")}`)} = ${fr("240 × 1", `10<sup>−6</sup> × 2${p10(-3)}`)}&nbsp;Pa = ${s("1.2", 11, "Pa")}`, `${q("smc")} = ${fr(q("Fd"), q("Sec"))} = ${s("2.4", 8, "Pa")}: the stress has reached exactly the elastic limit, so the deformation is still elastic, but at the limit`], r: `${q("Ey")} = ${s("1.2", 11, "Pa")}` } },
    { id: "p5", nivel: 3, text: "An aluminium bar 2&nbsp;m long with a cross-sectional area of 5&nbsp;cm² is compressed by a force of 5&nbsp;kN. Determine the shortening of the bar and the potential energy of the elastic deformation (E = 7·10¹⁰&nbsp;Pa).",
      cer: [{ l: q("dl"), u: U(-4, "m"), v: 2.86 }, { l: "<i>E</i><sub>p</sub>", u: "J", v: 0.714 }], indiciu: "Δl = Fl₀/(ES); the energy of the elastic deformation is Ep = FΔl/2.",
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `${q("Sec")} = 5&nbsp;cm²`, `${q("Fd")} = 5&nbsp;kN`, `${q("Ey")} = ${s("7", 10, "Pa")}`], si: [`${q("Sec")} = ${s("5", -4, "m²")}; ${q("Fd")} = ${s("5", 3, "N")}`], pasi: [`${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr(`5${p10(3)} × 2`, `7${p10(10)} × 5${p10(-4)}`)}&nbsp;m ≈ ${s("2.86", -4, "m")}`, `<i>E</i><sub>p</sub> = ${fr(`${q("Fd")}${q("dl")}`, "2")} = ${fr(`5${p10(3)} × 2.86${p10(-4)}`, "2")}&nbsp;J ≈ 0.71&nbsp;J`], r: `${q("dl")} ≈ 0.29&nbsp;mm; <i>E</i><sub>p</sub> ≈ 0.71&nbsp;J` } },
    { id: "p6", nivel: 3, text: "What is the greatest length a vertically hanging steel wire can have without breaking under its own weight? (σr = 5·10⁸&nbsp;Pa, ρ = 7800&nbsp;kg/m³, g = 9.8&nbsp;m/s².)",
      cer: [{ l: "<i>l</i>", u: "km", v: 6.54 }], indiciu: "At the point of suspension the stress is ρSlg/S = ρgl; it does not depend on the cross-sectional area.",
      rez: { seDa: [`${q("sgr")} = ${s("5", 8, "Pa")}`, `${q("rhl")} = 7800&nbsp;kg/m³`, `${q("g")} = 9.8&nbsp;m/s²`], si: ["the data are in SI units"], pasi: [`The largest stress is at the top: ${q("smc")} = ${fr(`${q("rhl")}${q("Sec")}<i>l</i>${q("g")}`, q("Sec"))} = ${q("rhl")}${q("g")}<i>l</i>`, `<i>l</i> = ${fr(q("sgr"), `${q("rhl")}${q("g")}`)} = ${fr(`5${p10(8)}`, "7800 × 9.8")}&nbsp;m ≈ 6540&nbsp;m`], r: `<i>l</i> ≈ 6.5&nbsp;km, whatever the thickness of the wire` } }
  ]
};
P["3-4"] = { p: 106 };

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "Railway rails are laid with small gaps between them, and power lines sag more in summer than in winter. You will learn how the dimensions of bodies change when heated, how to calculate this change and why water behaves differently from other liquids.",
  invata: [
    { t: "p", h: `When heated, the amplitude of the oscillations of the particles grows and the average distance between them increases. That is why almost all bodies increase their dimensions when heated. This phenomenon is called <b>thermal expansion</b>.` },
    { t: "def", titlu: "Volume expansion", h: `<p>Experiment shows that the relative change in the volume of a body is proportional to the change in temperature: Δ<i>V</i>/${q("V0d")} = ${q("beV")}Δ<i>T</i>. The coefficient ${q("beV")} is called the <b>coefficient of volume thermal expansion</b>; in SI it is measured in K⁻¹.</p><p>For liquids ${q("beV")} is of the order of 10⁻³…10⁻⁴&nbsp;K⁻¹, and for solids 10⁻⁵…10⁻⁶&nbsp;K⁻¹: liquids expand much more strongly than solids.</p>` },
    { t: "fbox", titlu: "for the volume at the temperature t", f: `<i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")})`, q: ["V0d", "beV", "tg"], forme: { beV: `${q("beV")} = ${fr("Δ<i>V</i>", `${q("V0d")}Δ<i>T</i>`)}` }, nota: "V₀ is the volume at 0 °C and t is the temperature in degrees Celsius. The formula applies to liquids and solids." },
    { t: "p", h: `The mass of a body does not change when it is heated, while its volume grows. That is why the density decreases: ${q("rhl")} = ${fr(sb("ρ", "0"), `1 + ${q("beV")}${q("tg")}`)}. That is why a liquid heated from below rises and the cold one sinks: this is how convection currents appear.` },
    { t: "def", titlu: "The anomaly of water", h: `<p>Water behaves differently from other liquids: when heated from 0&nbsp;°C to 4&nbsp;°C its volume <b>decreases</b>, and above 4&nbsp;°C it increases. Thus water has its <b>maximum density at 4&nbsp;°C</b> (1000&nbsp;kg/m³).</p><p>In winter the water at the surface of a lake cools and sinks, until all the water reaches 4&nbsp;°C. Cooling further, the upper water becomes lighter and stays at the surface, where it freezes. Ice, lighter than water, floats and protects the water below from freezing, and fish spend the winter in it.</p>` },
    { t: "fig", id: "t3anomalie", cap: "The density of water as a function of temperature: the maximum is at 4 °C.",
      pts: [
        { x: 41.7, y: 14.3, t: "Maximum density at 4 °C", d: "Water at 4 °C is the heaviest and in winter ends up at the bottom of lakes.", k: ["m"] },
        { x: 20.8, y: 67.9, t: "Between 0 and 4 °C", d: "When heated, the volume of water decreases and its density increases: anomalous behaviour.", k: ["a"] },
        { x: 77.8, y: 71.4, t: "Above 4 °C", d: "Water expands like any liquid: the density decreases as the temperature rises.", k: ["b"] }
      ] },
    { t: "def", titlu: "Linear expansion of solids", h: `<p>For elongated bodies (bars, rails, wires) what matters most is the change in length: Δ<i>l</i>/${q("l0")} = ${q("alL")}Δ<i>T</i>. The coefficient ${q("alL")} is called the <b>coefficient of linear thermal expansion</b>.</p><p>For an isotropic body the coefficients are related by ${q("beV")} = 3${q("alL")}, and the surface area changes according to <i>S</i> = ${sb("S", "0")}(1 + 2${q("alL")}${q("tg")}).</p>` },
    { t: "fbox", titlu: "for the length at the temperature t", f: `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")})`, q: ["l0", "alL", "tg"], forme: { alL: `${q("alL")} = ${fr("Δ<i>l</i>", `${q("l0")}Δ<i>T</i>`)}` }, nota: "Here l₀ is the length at 0 °C. For steel α ≈ 1.2·10⁻⁵ K⁻¹, for copper 1.7·10⁻⁵ K⁻¹, for aluminium 2.4·10⁻⁵ K⁻¹." },
    { t: "sim", nume: "dilatare3" },
    { t: "p", h: `Thermal expansion must be taken into account in engineering. Gaps are left between rails, bridges rest on rollers, long pipelines have bent sections (expansion joints), and power lines are strung more loosely in summer. If a body cannot expand freely, large mechanical stresses appear in it: a steel bar fixed between two walls and heated by only 20&nbsp;K would have a stress σ = <i>E</i>${q("alL")}Δ<i>T</i> ≈ 53&nbsp;MPa. Expansion is also put to use: a <b>bimetallic strip</b>, made of two metals with different coefficients, bends when heated and closes or opens a circuit in thermostats.` },
    { t: "exemplu", enunt: "An iron ball receives a quantity of heat of 2&nbsp;MJ. By how much does its volume increase? (ρ = 7800&nbsp;kg/m³, c = 460&nbsp;J/(kg·K), α = 1.2·10⁻⁵&nbsp;K⁻¹.)",
      seDa: [`${q("Qc")} = 2&nbsp;MJ`, `${q("rhl")} = 7800&nbsp;kg/m³`, `${q("cs")} = 460&nbsp;J/(kg·K)`, `${q("alL")} = ${s("1.2", -5, "K⁻¹")}`], si: [`${q("Qc")} = ${s("2", 6, "J")}`],
      pasi: [`Heating of the ball: Δ<i>T</i> = ${fr(q("Qc"), `${q("m")}${q("cs")}`)}, where ${q("m")} = ${q("rhl")}<i>V</i>`, `Δ<i>V</i> = ${q("beV")}<i>V</i>Δ<i>T</i> = 3${q("alL")}<i>V</i>${fr(q("Qc"), `${q("rhl")}<i>V</i>${q("cs")}`)} = ${fr(`3${q("alL")}${q("Qc")}`, `${q("rhl")}${q("cs")}`)}`, `Δ<i>V</i> = ${fr(`3 × 1.2${p10(-5)} × 2${p10(6)}`, "7800 × 460")}&nbsp;m³ ≈ ${s("2.0", -5, "m³")}`],
      r: `Δ<i>V</i> ≈ 20&nbsp;cm³, whatever the volume of the ball` },
    { t: "stop", q: "Why do lakes freeze in winter only at the surface and not at the bottom?",
      opt: ["Because the bottom is heated by the Sun", "Because water has its maximum density at 4 °C, and colder water and ice stay on top", "Because ice is heavier than water", "Because water does not expand"], c: 1,
      ex: "Water at 4 °C, the densest, gathers at the bottom; colder water stays on top and freezes, and the ice floats and insulates the lake.",
      indiciu: "Remember at what temperature water has its maximum density." },
    { t: "ret", titlu: "Remember", h: `<p><i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")}); <i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")}); ${q("beV")} = 3${q("alL")}; ${q("rhl")} = ${sb("ρ", "0")}/(1 + ${q("beV")}${q("tg")}).</p><p>Water has its maximum density at 4&nbsp;°C. A body that cannot expand freely acquires the stress σ = <i>E</i>${q("alL")}Δ<i>T</i>.</p>` },
    { t: "marimi", lista: ["beV", "V0d", "alL", "l0", "tg", "rhl"] },
    { t: "concepte", lista: ["thermal expansion", "coefficient of volume thermal expansion", "maximum density at 4", "coefficient of linear thermal expansion", "bimetallic strip"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Why do bodies expand when heated?", opt: ["The number of particles increases", "The amplitude of the oscillations of the particles and the average distance between them increase", "The mass of the particles increases", "The particles melt"], c: 1, ex: "When heated, the particles oscillate more strongly and the average distance between them grows." },
    { id: "q2", tip: "af", text: "Liquids expand more strongly than solids.", c: true, ex: "True: β for liquids is 10–100 times larger than for solids." },
    { id: "q3", tip: "unic", text: "What is the relation between the coefficients of volume and linear expansion?", opt: ["β = α", "β = 2α", "β = 3α", "β = α³"], c: 2, ex: "Each of the three dimensions increases by αΔT, so the volume increases by ≈ 3αΔT." },
    { id: "q4", tip: "comp", text: "A steel rail (α = 1.2·10⁻⁵&nbsp;K⁻¹) 12.5&nbsp;m long is heated from 0 to 50&nbsp;°C. It lengthens by ___ mm.", num: true, c: [7.5], ex: "Δl = l₀αΔT = 12.5 × 1.2·10⁻⁵ × 50 = 7.5·10⁻³ m." },
    { id: "q5", tip: "af", text: "When water is heated from 0 to 4&nbsp;°C its volume increases.", c: false, ex: "False. Between 0 and 4 °C the volume of water decreases: this is the anomaly of water." },
    { id: "q6", tip: "unic", text: "How does the density of an ordinary liquid change when heated?", opt: ["It increases", "It decreases", "It does not change", "It first increases, then decreases"], c: 1, ex: "The mass stays the same and the volume grows: ρ = ρ₀/(1 + βt)." },
    { id: "q7", tip: "mult", text: "In which situations is thermal expansion taken into account?", opt: ["The gaps between rails", "The expansion joints of pipelines", "The bimetallic strip of a thermostat", "The colour of the paint on a bridge"], c: [0, 1, 2], ex: "Gaps, expansion joints and the bimetallic strip take expansion into account; the colour of the paint has nothing to do with it." },
    { id: "q8", tip: "unic", text: "A metal plate has a hole in the middle. What happens to the hole when the plate is heated?", opt: ["It gets smaller", "It gets larger", "It stays the same", "It closes up"], c: 1, ex: "The plate expands like an enlarged photograph: all its dimensions grow, including the hole." },
    { id: "q9", tip: "pot", text: "Match the formula with what it describes.", st: ["l = l₀(1 + αt)", "V = V₀(1 + βt)", "S = S₀(1 + 2αt)", "ρ = ρ₀/(1 + βt)"], dr: ["The area at the temperature t", "The density at the temperature t", "The length at the temperature t", "The volume at the temperature t"], c: [2, 3, 0, 1], ex: "The length, volume, area and density at the temperature t." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A copper wire (α = 1.7·10⁻⁵&nbsp;K⁻¹) is 50&nbsp;m long at 0&nbsp;°C. How long is it at 40&nbsp;°C?",
      cer: [{ l: "<i>l</i>", u: "m", v: 50.034 }], indiciu: "l = l₀(1 + αt).",
      rez: { seDa: [`${q("l0")} = 50&nbsp;m`, `${q("alL")} = ${s("1.7", -5, "K⁻¹")}`, `${q("tg")} = 40&nbsp;°C`], si: ["the data are in SI units"], pasi: [`Δ<i>l</i> = ${q("l0")}${q("alL")}${q("tg")} = 50 × 1.7${p10(-5)} × 40&nbsp;m = 0.034&nbsp;m`, `<i>l</i> = ${q("l0")} + Δ<i>l</i> = 50.034&nbsp;m`], r: `<i>l</i> = 50.034&nbsp;m (3.4&nbsp;cm longer)` } },
    { id: "p2", nivel: 1, text: "A liquid with β = 10⁻³&nbsp;K⁻¹ is heated by 25&nbsp;K. By what percentage does its volume increase?",
      cer: [{ l: "Δ<i>V</i>/<i>V</i>", u: "%", v: 2.5 }], indiciu: "ΔV/V₀ = βΔT.",
      rez: { seDa: [`${q("beV")} = 10<sup>−3</sup>&nbsp;K⁻¹`, `Δ<i>T</i> = 25&nbsp;K`], si: ["the data are in SI units"], pasi: [`${fr("Δ<i>V</i>", q("V0d"))} = ${q("beV")}Δ<i>T</i> = 10<sup>−3</sup> × 25 = 0.025`], r: `the volume increases by 2.5&nbsp;%` } },
    { id: "p3", nivel: 2, text: "A zinc plate (α = 2.6·10⁻⁵&nbsp;K⁻¹) has an area of 80&nbsp;cm² at 20&nbsp;°C. By how much does its area increase when it is heated to 60&nbsp;°C?",
      cer: [{ l: "Δ<i>S</i>", u: "cm²", v: 0.166 }], indiciu: "ΔS ≈ S·2αΔT.",
      rez: { seDa: [`<i>S</i> = 80&nbsp;cm²`, `${q("alL")} = ${s("2.6", -5, "K⁻¹")}`, `Δ<i>T</i> = 40&nbsp;K`], si: ["we keep the area in cm²"], pasi: [`Δ<i>S</i> ≈ <i>S</i> · 2${q("alL")}Δ<i>T</i> = 80 × 2 × 2.6${p10(-5)} × 40&nbsp;cm² ≈ 0.166&nbsp;cm²`], r: `Δ<i>S</i> ≈ 0.17&nbsp;cm²` } },
    { id: "p4", nivel: 2, text: "A copper disc has a hole with a diameter of 5.99&nbsp;mm, into which a rod with a diameter of 6.00&nbsp;mm must fit. By how many degrees must the disc be heated? (α = 1.7·10⁻⁵&nbsp;K⁻¹.)",
      cer: [{ l: "Δ<i>T</i>", u: "K", v: 98 }], indiciu: "The hole expands just like the metal: Δd = d·αΔT.",
      rez: { seDa: [`<i>d</i> = 5.99&nbsp;mm`, `Δ<i>d</i> = 0.01&nbsp;mm`, `${q("alL")} = ${s("1.7", -5, "K⁻¹")}`], si: ["the ratio does not depend on the unit"], pasi: [`Δ<i>T</i> = ${fr("Δ<i>d</i>", `<i>d</i>${q("alL")}`)} = ${fr("0.01", `5.99 × 1.7${p10(-5)}`)}&nbsp;K ≈ 98&nbsp;K`], r: `by about 98&nbsp;K` } },
    { id: "p5", nivel: 3, text: "A steel bar is fixed tightly between two walls and heated by 20&nbsp;K. What mechanical stress appears in it? (α = 1.2·10⁻⁵&nbsp;K⁻¹, E = 2.2·10¹¹&nbsp;Pa.)",
      cer: [{ l: q("smc"), u: "MPa", v: 52.8 }], indiciu: "The walls prevent the thermal elongation Δl = l₀αΔT; the bar is compressed by exactly this amount: σ = E·Δl/l₀.",
      rez: { seDa: [`Δ<i>T</i> = 20&nbsp;K`, `${q("alL")} = ${s("1.2", -5, "K⁻¹")}`, `${q("Ey")} = ${s("2.2", 11, "Pa")}`], si: ["the data are in SI units"], pasi: [`Prevented relative elongation: ${q("epl")} = ${q("alL")}Δ<i>T</i> = 1.2${p10(-5)} × 20 = ${s("2.4", -4, "")}`, `${q("smc")} = ${q("Ey")}${q("epl")} = 2.2${p10(11)} × 2.4${p10(-4)}&nbsp;Pa = ${s("5.28", 7, "Pa")}`], r: `${q("smc")} ≈ 52.8&nbsp;MPa, independent of the length of the bar` } },
    { id: "p6", nivel: 3, text: "The density of mercury at 0&nbsp;°C is 13&nbsp;600&nbsp;kg/m³, and β = 1.8·10⁻⁴&nbsp;K⁻¹. What is the density of mercury at 100&nbsp;°C? By what percentage has the height of the column of a mercury barometer changed if the atmospheric pressure has stayed the same?",
      cer: [{ l: q("rhl"), u: "kg/m³", v: 13360 }, { l: "Δ<i>h</i>/<i>h</i>", u: "%", v: 1.8 }], indiciu: "ρ = ρ₀/(1 + βt); at the same pressure p = ρgh, so h is inversely proportional to ρ.",
      rez: { seDa: [`${sb("ρ", "0")} = 13&nbsp;600&nbsp;kg/m³`, `${q("beV")} = ${s("1.8", -4, "K⁻¹")}`, `${q("tg")} = 100&nbsp;°C`], si: ["the data are in SI units"], pasi: [`${q("rhl")} = ${fr(sb("ρ", "0"), `1 + ${q("beV")}${q("tg")}`)} = ${fr("13&nbsp;600", "1.018")}&nbsp;kg/m³ ≈ 13&nbsp;360&nbsp;kg/m³`, `${fr("<i>h</i>", sb("h", "0"))} = ${fr(sb("ρ", "0"), q("rhl"))} = 1.018: the column is 1.8&nbsp;% taller`], r: `${q("rhl")} ≈ 13&nbsp;360&nbsp;kg/m³; the height increases by 1.8&nbsp;%` } }
  ]
};
P["3-5"] = { p: 109 };

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "Laundry dries faster in the wind, and in the morning the grass is covered with dew. You will learn what saturated vapour is, how air humidity is measured and why water boils below 100 °C in the mountains.",
  invata: [
    { t: "p", h: `The change of a substance from the liquid to the gaseous state is called <b>vaporization</b>, and the reverse process <b>condensation</b>. Vaporization takes place in two ways: by evaporation and by boiling.` },
    { t: "def", titlu: "Evaporation", h: `<p><b>Evaporation</b> is vaporization from the free surface of a liquid, at any temperature. Only the fastest molecules can leave the liquid, those whose kinetic energy is enough to overcome the attraction of the molecules of the surface layer.</p><p>Since the liquid loses its fast molecules, the average kinetic energy of the remaining ones decreases: <b>evaporation cools the liquid</b>. The rate of evaporation increases with temperature, with the area of the free surface and when the vapour is carried away (by the wind) from above the liquid.</p>` },
    { t: "p", h: `Let us pour a liquid into a container and close it. Molecules leave the liquid, but some of the vapour molecules return to the liquid. The concentration of the vapour grows until the number of molecules leaving equals the number returning to the liquid in the same time. A <b>dynamic equilibrium</b> is established between the liquid and the vapour.` },
    { t: "def", titlu: "Saturated vapour", h: `<p>Vapour in dynamic equilibrium with its liquid is called <b>saturated vapour</b>. Its pressure ${q("psat")} and density ${q("rhs")}:</p><p>• <b>do not depend on the volume</b>: on compression some of the vapour condenses, on expansion some liquid evaporates, and the pressure stays the same;</p><p>• <b>increase quickly with temperature</b>, because both the concentration and the speed of the molecules increase.</p><p>Vapour whose pressure is lower than ${q("psat")} at the same temperature is called <b>unsaturated</b>; it approximately obeys the ideal gas laws.</p>` },
    { t: "fig", id: "t3saturat", cap: "On isothermal compression the pressure of saturated vapour does not change: part of the vapour condenses.",
      pts: [
        { x: 13.9, y: 25.0, t: "Saturated vapour above the liquid", d: "As many molecules leave the liquid as return to it in the same time: dynamic equilibrium.", k: ["a"] },
        { x: 51.4, y: 25.0, t: "The piston lowered", d: "The volume of the vapour decreases, but the pressure stays ps: the excess vapour has condensed and the liquid level has risen.", k: ["b"] },
        { x: 95.8, y: 21.4, t: "The pressure gauge", d: "It shows the same pressure ps in both cases, at the same temperature.", k: ["m"] }
      ] },
    { t: "def", titlu: "Air humidity", h: `<p>Air always contains water vapour. The density of the water vapour in the air is called the <b>absolute humidity</b> ${q("rha")}; it is usually expressed in g/m³.</p><p>However, the feeling of dryness or dampness depends on how far the vapour is from saturation. That is why the <b>relative humidity</b> is used.</p>` },
    { t: "fbox", titlu: "for the relative humidity", f: `${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;% = ${fr(q("pv"), q("psat"))} · 100&nbsp;%`, q: ["phiu", "rha", "rhs", "pv", "psat"], forme: { rha: `${q("rha")} = ${fr(`${q("phiu")}${q("rhs")}`, "100&nbsp;%")}`, pv: `${q("pv")} = ${fr(`${q("phiu")}${q("psat")}`, "100&nbsp;%")}` }, nota: "ρs and ps are taken from the table for the air temperature. Values of φ = 40–60 % are best for people." },
    { t: "def", titlu: "Pressure and density of saturated water vapour", h: `<div style="overflow-x:auto"><table class="tab"><tr><th>t, °C</th><th>0</th><th>5</th><th>10</th><th>12</th><th>14</th><th>16</th><th>18</th><th>20</th><th>22</th><th>25</th><th>30</th></tr><tr><td>p<sub>s</sub>, kPa</td><td>0.611</td><td>0.872</td><td>1.226</td><td>1.402</td><td>1.599</td><td>1.817</td><td>2.064</td><td>2.333</td><td>2.644</td><td>3.173</td><td>4.242</td></tr><tr><td>ρ<sub>s</sub>, g/m³</td><td>4.8</td><td>6.8</td><td>9.4</td><td>10.7</td><td>12.0</td><td>13.6</td><td>15.4</td><td>17.3</td><td>19.4</td><td>23.0</td><td>30.3</td></tr></table></div>` },
    { t: "def", titlu: "The dew point", h: `<p>If humid air cools, the absolute humidity stays the same, while ${q("rhs")} decreases. At a certain temperature the vapour becomes saturated, and on further cooling it starts to condense: dew or fog appears. The temperature at which the water vapour in the air becomes saturated is called the <b>dew point</b> ${q("trs")}.</p><p>Humidity is measured with a <b>hygrometer</b> (a condensation or a hair hygrometer) and with a <b>psychrometer</b>, made of two thermometers: a dry one and one whose bulb is wrapped in wet gauze. The drier the air, the faster water evaporates from the gauze and the lower the wet thermometer reads.</p>` },
    { t: "sim", nume: "umiditate3" },
    { t: "exemplu", enunt: "The air temperature is 20&nbsp;°C and the absolute humidity is 10&nbsp;g/m³. Determine the relative humidity and the dew point.",
      seDa: [`${q("tg")} = 20&nbsp;°C`, `${q("rha")} = 10&nbsp;g/m³`, `from the table ${q("rhs")}(20&nbsp;°C) = 17.3&nbsp;g/m³`], si: ["the ratio does not depend on the unit"],
      pasi: [`${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;% = ${fr("10", "17.3")} · 100&nbsp;% ≈ 58&nbsp;%`, `The dew point is the temperature at which ${q("rhs")} = 10&nbsp;g/m³; the table gives 9.4&nbsp;g/m³ at 10&nbsp;°C and 10.7&nbsp;g/m³ at 12&nbsp;°C, so ${q("trs")} ≈ 11&nbsp;°C`],
      r: `${q("phiu")} ≈ 58&nbsp;%; ${q("trs")} ≈ 11&nbsp;°C` },
    { t: "def", titlu: "Boiling", h: `<p><b>Boiling</b> is vaporization throughout the volume of the liquid. A liquid always contains small bubbles of air or gas. The liquid evaporates into them, and they fill with saturated vapour. A bubble grows and rises to the surface when the pressure of the saturated vapour in it reaches the external pressure in the liquid: ${q("psat")} ≥ ${sb("p", "e")}.</p><p>That is why the boiling point depends on the external pressure: at a lower pressure the liquid boils at a lower temperature. In the mountains, at 3000&nbsp;m, water boils at about 90&nbsp;°C, and in a pressure cooker, at 2·10⁵&nbsp;Pa, at about 120&nbsp;°C. During boiling the temperature of the liquid stays constant.</p>` },
    { t: "fbox", titlu: "for the heat of vaporization", f: `${q("Qc")} = ${q("lamV")}${q("m")}`, q: ["Qc", "lamV", "m"], forme: { lamV: `${q("lamV")} = ${fr(q("Qc"), q("m"))}` }, nota: "For water at 100 °C λv = 2.26·10⁶ J/kg. On condensation the same quantity of heat is released." },
    { t: "sim", nume: "fierbere3" },
    { t: "stop", q: "In the evening the air temperature is 20 °C and the relative humidity is 70 %. At night the air cools to 14 °C. Will dew fall?",
      opt: ["No, the absolute humidity decreases on cooling", "Yes, because 0.7 × 17.3 ≈ 12.1 g/m³ is more than ρs(14 °C) = 12.0 g/m³", "No, dew appears only at 0 °C", "Yes, dew falls on any cooling"], c: 1,
      ex: "ρa = 0.7 × 17.3 ≈ 12.1 g/m³ exceeds the density of saturated vapour at 14 °C: the dew point is slightly above 14 °C, so the vapour condenses.",
      indiciu: "Calculate the absolute humidity and compare it with ρs at 14 °C." },
    { t: "ret", titlu: "Remember", h: `<p>Saturated vapour is in dynamic equilibrium with the liquid; ${q("psat")} does not depend on the volume and increases with temperature.</p><p>${q("phiu")} = ${q("rha")}/${q("rhs")} · 100&nbsp;% = ${q("pv")}/${q("psat")} · 100&nbsp;%. Dew point: the vapour becomes saturated. Boiling: ${q("psat")} ≥ ${sb("p", "e")}; ${q("Qc")} = ${q("lamV")}${q("m")}.</p>` },
    { t: "marimi", lista: ["psat", "rhs", "rha", "pv", "phiu", "trs", "lamV", "Qc"] },
    { t: "concepte", lista: ["vaporization", "Evaporation", "evaporation cools the liquid", "dynamic equilibrium", "saturated vapour", "unsaturated", "absolute humidity", "relative humidity", "dew point", "psychrometer", "Boiling"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Why does a liquid cool when it evaporates?", opt: ["Because the air cools it", "Because the fastest molecules leave it, and the average kinetic energy of the remaining ones decreases", "Because its mass decreases", "Because the pressure increases"], c: 1, ex: "The fast molecules leave the liquid, and the average energy of the remaining ones, and hence the temperature, decreases." },
    { id: "q2", tip: "af", text: "The pressure of saturated vapour does not depend on the volume it occupies.", c: true, ex: "True: when the volume changes, the vapour condenses or the liquid evaporates, and the pressure stays the same." },
    { id: "q3", tip: "unic", text: "What happens to the pressure of saturated vapour when the temperature rises?", opt: ["It decreases", "It stays the same", "It increases quickly", "It becomes zero"], c: 2, ex: "Both the concentration and the speed of the molecules increase, so ps increases quickly." },
    { id: "q4", tip: "comp", text: "At 25&nbsp;°C the absolute humidity of the air is 11.5&nbsp;g/m³, and ρs = 23.0&nbsp;g/m³. The relative humidity is ___ %.", num: true, c: [50], ex: "φ = 11.5/23.0 · 100 % = 50 %." },
    { id: "q5", tip: "mult", text: "What increases the rate of evaporation?", opt: ["A higher temperature", "A larger free surface", "Wind above the liquid", "Covering the container with a lid"], c: [0, 1, 2], ex: "The lid stops the vapour from being carried away, so it slows down evaporation." },
    { id: "q6", tip: "unic", text: "When does boiling start?", opt: ["When the liquid reaches 100 °C", "When the pressure of the saturated vapour in the bubbles reaches the external pressure", "When the air disappears from the liquid", "When the liquid cools down"], c: 1, ex: "The bubbles grow and rise when ps ≥ pe." },
    { id: "q7", tip: "af", text: "In the mountains water boils at a higher temperature than at sea level.", c: false, ex: "False. In the mountains the pressure is lower, so water boils at a lower temperature." },
    { id: "q8", tip: "unic", text: "The wet thermometer of a psychrometer reads much less than the dry one. What does this mean?", opt: ["The air is very humid", "The air is dry", "The relative humidity is 100 %", "The thermometer is broken"], c: 1, ex: "In dry air water evaporates quickly from the gauze and cools the wet thermometer a lot." },
    { id: "q9", tip: "pot", text: "Match the concept with its definition.", st: ["Absolute humidity", "Relative humidity", "The dew point", "Saturated vapour"], dr: ["The temperature at which the vapour in the air becomes saturated", "Vapour in dynamic equilibrium with the liquid", "The density of the water vapour in the air", "The ratio ρa/ρs expressed as a percentage"], c: [2, 3, 0, 1], ex: "ρa is the density of the vapour; φ is ρa/ρs; the dew point and saturated vapour as above." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "At a temperature of 18&nbsp;°C the absolute humidity of the air is 9.24&nbsp;g/m³. Determine the relative humidity (ρs = 15.4&nbsp;g/m³).",
      cer: [{ l: q("phiu"), u: "%", v: 60 }], indiciu: "φ = ρa/ρs · 100 %.",
      rez: { seDa: [`${q("rha")} = 9.24&nbsp;g/m³`, `${q("rhs")} = 15.4&nbsp;g/m³`], si: ["the ratio does not depend on the unit"], pasi: [`${q("phiu")} = ${fr("9.24", "15.4")} · 100&nbsp;% = 60&nbsp;%`], r: `${q("phiu")} = 60&nbsp;%` } },
    { id: "p2", nivel: 1, text: "What quantity of heat is needed to vaporize 0.5&nbsp;kg of water taken at its boiling point? (λv = 2.26·10⁶&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 1.13 }], indiciu: "Q = λv m.",
      rez: { seDa: [`${q("m")} = 0.5&nbsp;kg`, `${q("lamV")} = ${s("2.26", 6, "J/kg")}`], si: ["the data are in SI units"], pasi: [`${q("Qc")} = ${q("lamV")}${q("m")} = 2.26${p10(6)} × 0.5&nbsp;J = ${s("1.13", 6, "J")}`], r: `${q("Qc")} = 1.13&nbsp;MJ` } },
    { id: "p3", nivel: 2, text: "In a room with a volume of 60&nbsp;m³ the temperature is 20&nbsp;°C and the relative humidity is 60&nbsp;%. What mass of water vapour is in the air of the room? (ρs = 17.3&nbsp;g/m³.)",
      cer: [{ l: q("m"), u: "g", v: 623 }], indiciu: "ρa = φρs, and m = ρaV.",
      rez: { seDa: [`<i>V</i> = 60&nbsp;m³`, `${q("phiu")} = 60&nbsp;%`, `${q("rhs")} = 17.3&nbsp;g/m³`], si: ["we keep the mass in grams"], pasi: [`${q("rha")} = ${q("phiu")}${q("rhs")} = 0.6 × 17.3&nbsp;g/m³ = 10.38&nbsp;g/m³`, `${q("m")} = ${q("rha")}<i>V</i> = 10.38 × 60&nbsp;g ≈ 623&nbsp;g`], r: `${q("m")} ≈ 0.62&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "At a temperature of 25&nbsp;°C the relative humidity of the air is 40&nbsp;%. Determine the partial pressure of the water vapour (ps = 3.173&nbsp;kPa) and the dew point, using the table in the topic.",
      cer: [{ l: q("pv"), u: "kPa", v: 1.269 }], indiciu: "pa = φps; the dew point is the temperature at which ps equals pa.",
      rez: { seDa: [`${q("tg")} = 25&nbsp;°C`, `${q("phiu")} = 40&nbsp;%`, `${q("psat")} = 3.173&nbsp;kPa`], si: ["we keep the pressure in kPa"], pasi: [`${q("pv")} = ${q("phiu")}${q("psat")} = 0.4 × 3.173&nbsp;kPa ≈ 1.269&nbsp;kPa`, `The table gives ${q("psat")} = 1.226&nbsp;kPa at 10&nbsp;°C and 1.402&nbsp;kPa at 12&nbsp;°C, so ${q("trs")} ≈ 10.5&nbsp;°C`], r: `${q("pv")} ≈ 1.27&nbsp;kPa; ${q("trs")} ≈ 10.5&nbsp;°C` } },
    { id: "p5", nivel: 3, text: "The pressure of the water vapour in the air at 20&nbsp;°C is 1.4&nbsp;kPa. Treating the unsaturated vapour as an ideal gas, calculate the absolute humidity and the relative humidity (ps = 2.333&nbsp;kPa, M = 18&nbsp;g/mol).",
      cer: [{ l: q("rha"), u: "g/m³", v: 10.35 }, { l: q("phiu"), u: "%", v: 60 }], indiciu: "From the equation of state: ρa = paM/(RT).",
      rez: { seDa: [`${q("pv")} = 1.4&nbsp;kPa`, `${q("Tk")} = 293&nbsp;K`, `${q("psat")} = 2.333&nbsp;kPa`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("pv")} = 1400&nbsp;Pa; ${q("Mm")} = ${s("1.8", -2, "kg/mol")}`], pasi: [`${q("rha")} = ${fr(`${q("pv")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1400 × 1.8${p10(-2)}`, "8.31 × 293")}&nbsp;kg/m³ ≈ ${s("1.035", -2, "kg/m³")} ≈ 10.35&nbsp;g/m³`, `${q("phiu")} = ${fr(q("pv"), q("psat"))} · 100&nbsp;% = ${fr("1.4", "2.333")} · 100&nbsp;% ≈ 60&nbsp;%`], r: `${q("rha")} ≈ 10.4&nbsp;g/m³; ${q("phiu")} ≈ 60&nbsp;%` } },
    { id: "p6", nivel: 3, text: "In the evening, at 20&nbsp;°C, the relative humidity of the air is 70&nbsp;%. At night the temperature drops to 10&nbsp;°C. What mass of dew falls from each cubic metre of air? (ρs(20&nbsp;°C) = 17.3&nbsp;g/m³, ρs(10&nbsp;°C) = 9.4&nbsp;g/m³.)",
      cer: [{ l: q("m"), u: "g", v: 2.71 }], indiciu: "At 10 °C each cubic metre can hold at most 9.4 g of vapour; the rest condenses.",
      rez: { seDa: [`${q("phiu")} = 70&nbsp;%`, `${q("rhs")}(20&nbsp;°C) = 17.3&nbsp;g/m³`, `${q("rhs")}(10&nbsp;°C) = 9.4&nbsp;g/m³`], si: ["we keep the mass in grams"], pasi: [`In the evening: ${q("rha")} = 0.7 × 17.3&nbsp;g/m³ ≈ 12.11&nbsp;g/m³`, `At 10&nbsp;°C at most 9.4&nbsp;g/m³ remains, so what condenses is ${q("m")} = 12.11 − 9.4 ≈ 2.71&nbsp;g`], r: `about 2.7&nbsp;g from each cubic metre` } }
  ]
};
P["3-6"] = { p: 114 };

/* ===================== 3.7 (e) ===================== */
T["3-7"] = {
  intro: "Ice melts at 0 °C, but wax softens gradually, and in winter snow disappears even without melting. You will learn how melting, solidification and sublimation take place and how to read the phase diagram of a substance.",
  invata: [
    { t: "p", h: `The change of a substance from the solid to the liquid state is called <b>melting</b>, and the reverse process <b>solidification</b> (crystallization). During melting the heat received breaks the bonds of the crystal lattice, and the particles move on to the kind of motion typical of a liquid.` },
    { t: "def", titlu: "Melting of crystalline bodies", h: `<p>A crystalline body melts at a definite <b>melting point</b>, which, at constant pressure, stays the same during the whole melting. All the heat received during this time is used to destroy the crystal lattice.</p><p>Solidification takes place at the same temperature, and the body gives off the same quantity of heat that it received on melting. Amorphous bodies have no melting point: they soften gradually.</p>` },
    { t: "fbox", titlu: "for the heat of melting", f: `${q("Qc")} = ${q("lamT")}${q("m")}`, q: ["Qc", "lamT", "m"], forme: { lamT: `${q("lamT")} = ${fr(q("Qc"), q("m"))}` }, nota: "For ice λt = 3.3·10⁵ J/kg. On solidification the same quantity of heat is released." },
    { t: "fig", id: "t3incalzire", cap: "The graph of the temperature as ice is heated until it has turned completely into vapour.",
      pts: [
        { x: 19.4, y: 83.9, t: "AB: heating the ice", d: "The temperature rises from its initial value to 0 °C: Q = mcΔT (c of ice).", k: ["ab"] },
        { x: 28.5, y: 76.8, t: "BC: melting at 0 °C", d: "The temperature stays constant; the heat received, Q = λt m, destroys the crystal lattice.", k: ["bc"] },
        { x: 48.6, y: 53.6, t: "CD: heating the water", d: "The water is heated from 0 to 100 °C: Q = mcΔT (c of water).", k: ["cd"] },
        { x: 70.8, y: 35.7, t: "DE: boiling at 100 °C", d: "The temperature stays constant again; here the largest quantity of heat is used: Q = λv m.", k: ["de"] }
      ] },
    { t: "p", h: `The melting point depends on pressure. For most substances the volume increases on melting, and the melting point rises with pressure. Water is an exception: ice has a larger volume than water, and when the pressure increases by about 1.3·10⁷&nbsp;Pa the melting point of ice drops by 1&nbsp;°C. Under the blade of a skate the pressure is high, the ice melts a little, and the layer of water reduces friction.` },
    { t: "def", titlu: "Sublimation and deposition", h: `<p>The change of a substance directly from the solid to the gaseous state, without passing through the liquid state, is called <b>sublimation</b>, and the reverse process <b>deposition</b>. In winter snow and frozen laundry sublimate, as do naphthalene and dry ice (solid CO₂). The deposition of water vapour forms frost and the ice patterns on windows.</p><p>The heat of sublimation equals the sum of the heats of melting and vaporization: ${q("lamS")} = ${q("lamT")} + ${q("lamV")}.</p>` },
    { t: "def", titlu: "The phase diagram", h: `<p>The states of a substance can be shown on a <b>phase diagram</b>, in (<i>T</i>, <i>p</i>) coordinates. Three curves separate the regions of the solid, the liquid and the gas: the melting curve, the vaporization curve and the sublimation curve.</p><p>The three curves meet at the <b>triple point</b>, where the three states coexist in equilibrium. For water the triple point is at 0.01&nbsp;°C (273.16&nbsp;K) and 611&nbsp;Pa; the kelvin is defined through it, as 1/273.16 of the temperature of the triple point of water. The vaporization curve ends at the <b>critical point</b>, above which liquid and gas can no longer be told apart.</p>` },
    { t: "fig", id: "t3faze", cap: "The phase diagram of water (schematic): the melting, vaporization and sublimation curves meet at the triple point.",
      pts: [
        { x: 41.7, y: 76.8, t: "The triple point", d: "273.16 K and 611 Pa: ice, water and vapour are in equilibrium.", k: ["t"] },
        { x: 90.3, y: 32.1, t: "The critical point", d: "For water 647 K and 22 MPa: above it liquid and vapour can no longer be told apart.", k: ["k"] },
        { x: 28.5, y: 25.0, t: "The melting curve", d: "For water it leans to the left: at a higher pressure ice melts at a lower temperature.", k: ["c1"] },
        { x: 20.8, y: 73.2, t: "The sublimation curve", d: "Below the pressure of the triple point ice turns directly into vapour.", k: ["c3"] }
      ] },
    { t: "sim", nume: "faze3" },
    { t: "exemplu", enunt: "What quantity of heat is needed to turn 2&nbsp;kg of ice taken at −10&nbsp;°C into water at 20&nbsp;°C? (c<sub>ice</sub> = 2100&nbsp;J/(kg·K), c<sub>water</sub> = 4200&nbsp;J/(kg·K), λt = 3.3·10⁵&nbsp;J/kg.)",
      seDa: [`${q("m")} = 2&nbsp;kg`, `${sb("t", "1")} = −10&nbsp;°C; ${sb("t", "2")} = 20&nbsp;°C`, `${q("lamT")} = ${s("3.3", 5, "J/kg")}`], si: ["the data are in SI units"],
      pasi: [`Heating the ice to 0&nbsp;°C: ${sb("Q", "1")} = ${q("m")}${sb("c", "g")} · 10 = 2 × 2100 × 10&nbsp;J = 42&nbsp;000&nbsp;J`, `Melting: ${sb("Q", "2")} = ${q("lamT")}${q("m")} = 3.3${p10(5)} × 2&nbsp;J = 660&nbsp;000&nbsp;J`, `Heating the water: ${sb("Q", "3")} = ${q("m")}${sb("c", "a")} · 20 = 2 × 4200 × 20&nbsp;J = 168&nbsp;000&nbsp;J`, `${q("Qc")} = ${sb("Q", "1")} + ${sb("Q", "2")} + ${sb("Q", "3")} = 870&nbsp;000&nbsp;J`],
      r: `${q("Qc")} = 870&nbsp;kJ; most of it is used for melting` },
    { t: "stop", q: "Why does the temperature of melting ice not rise, although it receives heat?",
      opt: ["Because the ice gives its heat to the air", "Because all the heat received is used to destroy the crystal lattice", "Because the thermometer does not work in water", "Because the mass of the ice decreases"], c: 1,
      ex: "During melting the energy received increases the potential energy of the particles, not their average kinetic energy, so the temperature stays constant.",
      indiciu: "Think about what happens to the bonds in the lattice." },
    { t: "ret", titlu: "Remember", h: `<p>Crystalline bodies melt at a constant temperature; ${q("Qc")} = ${q("lamT")}${q("m")}. Amorphous bodies soften gradually.</p><p>Sublimation: solid → gas; ${q("lamS")} = ${q("lamT")} + ${q("lamV")}. On the phase diagram the three curves meet at the triple point (for water 273.16&nbsp;K and 611&nbsp;Pa).</p>` },
    { t: "marimi", lista: ["lamT", "lamV", "lamS", "Qc", "m"] },
    { t: "concepte", lista: ["melting", "solidification", "melting point", "sublimation", "deposition", "phase diagram", "triple point", "critical point"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What happens to the temperature of a crystalline body during melting?", opt: ["It rises steadily", "It stays constant", "It decreases", "It rises, then falls"], c: 1, ex: "At constant pressure melting takes place at a constant temperature." },
    { id: "q2", tip: "af", text: "Wax has a well-defined melting point.", c: false, ex: "False. Wax is amorphous and softens gradually." },
    { id: "q3", tip: "mult", text: "In which examples does sublimation take place?", opt: ["Frozen laundry dries in winter", "Naphthalene gradually disappears", "Ice melts in spring", "Dry ice “smokes” in the air"], c: [0, 1, 3], ex: "The melting of ice is a solid → liquid change, not sublimation." },
    { id: "q4", tip: "comp", text: "To melt 3&nbsp;kg of ice at 0&nbsp;°C (λt = 3.3·10⁵&nbsp;J/kg) you need ___ kJ.", num: true, c: [990], ex: "Q = λt m = 3.3·10⁵ × 3 = 9.9·10⁵ J = 990 kJ." },
    { id: "q5", tip: "unic", text: "How does the melting point of ice change when the pressure increases?", opt: ["It increases", "It decreases", "It does not change", "It becomes 100 °C"], c: 1, ex: "Ice has a larger volume than water, so a higher pressure lowers its melting point." },
    { id: "q6", tip: "unic", text: "What does the triple point represent on the phase diagram?", opt: ["The state in which solid, liquid and gas coexist in equilibrium", "The boiling point", "The state above which liquid and gas can no longer be told apart", "The melting point at normal pressure"], c: 0, ex: "At the triple point the three curves meet and all three states coexist." },
    { id: "q7", tip: "af", text: "Frost forms by the deposition of water vapour.", c: true, ex: "True: the vapour turns directly into ice crystals." },
    { id: "q8", tip: "unic", text: "Which relation is correct for the specific latent heats of the same substance?", opt: ["λs = λt − λv", "λs = λt + λv", "λs = λt · λv", "λs = λv"], c: 1, ex: "Sublimation is equivalent to melting followed by vaporization: λs = λt + λv." },
    { id: "q9", tip: "pot", text: "Match the process with the change it describes.", st: ["Melting", "Solidification", "Sublimation", "Deposition"], dr: ["Gas → solid", "Liquid → solid", "Solid → liquid", "Solid → gas"], c: [2, 1, 3, 0], ex: "Melting: solid → liquid; solidification: liquid → solid; sublimation: solid → gas; deposition: gas → solid." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "What quantity of heat is released when 5&nbsp;kg of water solidifies at 0&nbsp;°C? (λt = 3.3·10⁵&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 1.65 }], indiciu: "On solidification Q = λt m is released.",
      rez: { seDa: [`${q("m")} = 5&nbsp;kg`, `${q("lamT")} = ${s("3.3", 5, "J/kg")}`], si: ["the data are in SI units"], pasi: [`${q("Qc")} = ${q("lamT")}${q("m")} = 3.3${p10(5)} × 5&nbsp;J = ${s("1.65", 6, "J")}`], r: `${q("Qc")} = 1.65&nbsp;MJ` } },
    { id: "p2", nivel: 1, text: "To melt 200&nbsp;g of lead taken at its melting point, 5&nbsp;kJ were used. Determine the specific latent heat of melting of lead.",
      cer: [{ l: q("lamT"), u: "kJ/kg", v: 25 }], indiciu: "λt = Q/m.",
      rez: { seDa: [`${q("m")} = 200&nbsp;g`, `${q("Qc")} = 5&nbsp;kJ`], si: [`${q("m")} = 0.2&nbsp;kg; ${q("Qc")} = 5000&nbsp;J`], pasi: [`${q("lamT")} = ${fr(q("Qc"), q("m"))} = ${fr("5000", "0.2")}&nbsp;J/kg = ${s("2.5", 4, "J/kg")}`], r: `${q("lamT")} = 25&nbsp;kJ/kg` } },
    { id: "p3", nivel: 2, text: "What quantity of heat is needed to turn 1&nbsp;kg of ice at −20&nbsp;°C into vapour at 100&nbsp;°C? (c<sub>ice</sub> = 2100&nbsp;J/(kg·K), c<sub>water</sub> = 4200&nbsp;J/(kg·K), λt = 3.3·10⁵&nbsp;J/kg, λv = 2.26·10⁶&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 3.052 }], indiciu: "Add up four stages: heating the ice, melting, heating the water and vaporization.",
      rez: { seDa: [`${q("m")} = 1&nbsp;kg`, `${sb("t", "1")} = −20&nbsp;°C`], si: ["the data are in SI units"], pasi: [`${sb("Q", "1")} = 1 × 2100 × 20&nbsp;J = 42&nbsp;000&nbsp;J; ${sb("Q", "2")} = 330&nbsp;000&nbsp;J`, `${sb("Q", "3")} = 1 × 4200 × 100&nbsp;J = 420&nbsp;000&nbsp;J; ${sb("Q", "4")} = 2&nbsp;260&nbsp;000&nbsp;J`, `${q("Qc")} = 3&nbsp;052&nbsp;000&nbsp;J`], r: `${q("Qc")} ≈ 3.05&nbsp;MJ` } },
    { id: "p4", nivel: 2, text: "A piece of ice with a mass of 0.5&nbsp;kg at 0&nbsp;°C is dropped into 2&nbsp;kg of water at 30&nbsp;°C. What temperature is reached? (c = 4200&nbsp;J/(kg·K), λt = 3.3·10⁵&nbsp;J/kg; losses are neglected.)",
      cer: [{ l: q("tg"), u: "°C", v: 8.29 }], indiciu: "First check whether the water has enough heat to melt all the ice; then write the heat balance equation.",
      rez: { seDa: [`${sb("m", "1")} = 2&nbsp;kg; ${sb("t", "1")} = 30&nbsp;°C`, `${sb("m", "2")} = 0.5&nbsp;kg; ${sb("t", "2")} = 0&nbsp;°C`], si: ["the data are in SI units"], pasi: [`Cooling to 0&nbsp;°C, the water can give off: 2 × 4200 × 30&nbsp;J = 252&nbsp;000&nbsp;J &gt; ${q("lamT")}${sb("m", "2")} = 165&nbsp;000&nbsp;J, so all the ice melts`, `${q("lamT")}${sb("m", "2")} + ${sb("m", "2")}<i>c</i>${q("tg")} = ${sb("m", "1")}<i>c</i>(30 − ${q("tg")}) ⇒ 165&nbsp;000 + 2100${q("tg")} = 252&nbsp;000 − 8400${q("tg")}`, `${q("tg")} = ${fr("87&nbsp;000", "10&nbsp;500")}&nbsp;°C ≈ 8.3&nbsp;°C`], r: `${q("tg")} ≈ 8.3&nbsp;°C` } },
    { id: "p5", nivel: 3, text: "A skater with a mass of 60&nbsp;kg stands on one skate whose blade touches the ice over an area of 0.5&nbsp;cm². By how much does the melting point of the ice under the blade drop, if it drops by 1&nbsp;°C when the pressure increases by 1.3·10⁷&nbsp;Pa? (g = 10&nbsp;m/s².)",
      cer: [{ l: "Δ<i>t</i>", u: "°C", v: 0.92 }], indiciu: "Calculate the pressure p = mg/S and compare it with 1.3·10⁷ Pa.",
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `<i>S</i> = 0.5&nbsp;cm²`], si: [`<i>S</i> = ${s("5", -5, "m²")}`], pasi: [`<i>p</i> = ${fr(`${q("m")}${q("g")}`, "<i>S</i>")} = ${fr("600", `5${p10(-5)}`)}&nbsp;Pa = ${s("1.2", 7, "Pa")}`, `Δ<i>t</i> = ${fr(`1.2${p10(7)}`, `1.3${p10(7)}`)} × 1&nbsp;°C ≈ 0.92&nbsp;°C`], r: `the melting point drops by ≈ 0.9&nbsp;°C, to ≈ −0.9&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "The specific latent heat of vaporization of water at 0&nbsp;°C is 2.5·10⁶&nbsp;J/kg. What quantity of heat is needed to sublimate 100&nbsp;g of ice at 0&nbsp;°C? How many times larger is it than the heat needed just to melt it? (λt = 3.3·10⁵&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: U(5, "J"), v: 2.83 }, { l: "<i>n</i>", u: "", v: 8.58 }], indiciu: "λs = λt + λv.",
      rez: { seDa: [`${q("m")} = 100&nbsp;g`, `${q("lamT")} = ${s("3.3", 5, "J/kg")}`, `${q("lamV")} = ${s("2.5", 6, "J/kg")}`], si: [`${q("m")} = 0.1&nbsp;kg`], pasi: [`${q("lamS")} = ${q("lamT")} + ${q("lamV")} = ${s("2.83", 6, "J/kg")}`, `${q("Qc")} = ${q("lamS")}${q("m")} = ${s("2.83", 5, "J")}`, `<i>n</i> = ${fr(q("lamS"), q("lamT"))} = ${fr(`2.83${p10(6)}`, `3.3${p10(5)}`)} ≈ 8.6`], r: `${q("Qc")} ≈ 283&nbsp;kJ, about 8.6 times more` } }
  ]
};
P["3-7"] = { p: 125 };

/* ===================== Lucrarea de laborator (profilul real) ===================== */
P["c3-lab1"] = {
  tip: "lab", cap: "c3", profil: "real", lab: "labPicaturi", titlu: "Laboratory work. Determining the surface tension coefficient of water by the drop-detachment method",
  scop: "Determining the surface tension coefficient of water by counting the drops that break off a narrow tube.",
  teorie: `<p>A liquid flows out of the end of a narrow tube (a burette or a pipette) in drops. The drop grows, and a neck forms at its base. The drop breaks off at the moment when its weight becomes equal to the surface tension force acting along the contour of the neck, of length π<i>D</i>, where <i>D</i> is the diameter of the neck, taken to be equal to the inner diameter of the tube:</p>\n    <p style="text-align:center">${sb("m", "0")}${q("g")} = ${q("sgs")}π<i>D</i></p>\n    <p>The mass of one drop is hard to measure, so <i>n</i> drops are counted and their total mass <i>M</i> is weighed: ${sb("m", "0")} = <i>M</i>/<i>n</i>. This gives</p>\n    <p style="text-align:center">${q("sgs")} = ${fr(`<i>M</i>${q("g")}`, "<i>n</i>π<i>D</i>")}</p>\n    <p>The measurements are made for <i>n</i> = 60, 90 and 120 drops. The mean value ${q("sgs")}<sub>med</sub>, the mean absolute error Δ${q("sgs")} and the relative error ε = Δ${q("sgs")}/${q("sgs")}<sub>med</sub> · 100&nbsp;% are calculated. The table value for water at 20&nbsp;°C is 0.073&nbsp;N/m.</p>\n    <p><b>Apparatus and materials:</b> a burette or pipette with a known inner diameter, a glass, a balance, distilled water.</p>\n    <p><b>Questions:</b> 1. Why must the drops fall slowly, one at a time? 2. How does the number of drops in a given volume of water change if a little soap is dissolved in it? 3. Why is the result more accurate when more drops are counted?</p>`
};

/* ===================== Rezumatul ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Summary of Chapter III",
  cartonase: [
    ["Liquids", "They have their own volume but no shape of their own; they flow and are practically incompressible. The molecules have short-range order (2–3 layers), so liquids are isotropic."],
    ["Surface phenomena", `The molecules of the surface layer are pulled inwards. ${q("sgs")} = ${q("Ls3")}/|Δ${q("Ss")}|; Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}; ${q("Fs3")} = ${q("sgs")}${q("lcn")}. The free surface tends to be as small as possible.`],
    ["Wetting and capillarity", `${sb("F", "a")} &gt; ${sb("F", "c")}: wetting liquid, concave meniscus, rises in a capillary tube; ${sb("F", "a")} &lt; ${sb("F", "c")}: non-wetting, convex meniscus, falls. Jurin: ${q("hc")} = 2${q("sgs")}/(${q("rhl")}${q("g")}${q("rc")}).`],
    ["Solids", "Crystals have a lattice and long-range order; single crystals are anisotropic, polycrystals isotropic. Amorphous bodies have short-range order and soften gradually. Liquid crystals flow and are anisotropic."],
    ["Deformation", `${q("epl")} = ${q("dl")}/${q("l0")}; ${q("smc")} = ${q("Fd")}/${q("Sec")}; Hooke's law ${q("smc")} = ${q("Ey")}${q("epl")}; k = ES/l₀. Ultimate strength ${q("sgr")}; safety factor x = σr/σ.`],
    ["Thermal expansion", `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")}); <i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")}); ${q("beV")} = 3${q("alL")}. Water has its maximum density at 4&nbsp;°C.`],
    ["Vapour and humidity", `Saturated vapour: dynamic equilibrium, ${q("psat")} does not depend on the volume and increases with temperature. ${q("phiu")} = ${q("rha")}/${q("rhs")} · 100&nbsp;%. Dew point. Boiling: ${q("psat")} ≥ ${sb("p", "e")}.`],
    ["Extension", `Melting at a constant temperature: ${q("Qc")} = ${q("lamT")}${q("m")}. Sublimation: ${q("lamS")} = ${q("lamT")} + ${q("lamV")}. Phase diagram, triple point (water: 273.16&nbsp;K, 611&nbsp;Pa), critical point.`]
  ],
  formule: [
    ["Surface tension coefficient", `${q("sgs")} = ${fr(q("Fs3"), q("lcn"))}`, "N/m"],
    ["The energy of the surface layer", `Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}`, "J"],
    ["Jurin's law", `${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)}`, "m"],
    ["Hooke's law", `${q("smc")} = ${q("Ey")}${q("epl")}`, "Pa"],
    ["Elongation on heating", `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")})`, "m"],
    ["Volume on heating", `<i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")})`, "m³"],
    ["Relative humidity", `${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;%`, "%"],
    ["Heat of vaporization", `${q("Qc")} = ${q("lamV")}${q("m")}`, "J"]
  ],
  obiective: [
    "I can describe the structure of liquids and explain their general properties.",
    "I can explain surface phenomena and calculate the surface tension force and the energy of the surface layer.",
    "I can explain wetting and capillary phenomena and apply Jurin's law.",
    "I can tell crystalline bodies, amorphous bodies and liquid crystals apart by their structure and properties.",
    "I can apply Hooke's law and read the stress–strain diagram.",
    "I can calculate the thermal expansion of bodies and explain the anomaly of water.",
    "I can explain vaporization and boiling, calculate the relative humidity and find the dew point.",
    "Extension: I can calculate the heat of melting and of sublimation and read the phase diagram."
  ],
  exemple: [
    { niv: "usor", text: "What force acts on the 6&nbsp;cm movable side of a frame covered with a soap film (σ = 0.04&nbsp;N/m)?",
      rez: { seDa: [`${q("lcn")} = 6&nbsp;cm`, `${q("sgs")} = 0.04&nbsp;N/m`], si: [`${q("lcn")} = 0.06&nbsp;m`], pasi: [`The film has two surfaces: <i>F</i> = 2${q("sgs")}${q("lcn")} = 2 × 0.04 × 0.06&nbsp;N = ${s("4.8", -3, "N")}`], r: `<i>F</i> = 4.8&nbsp;mN` } },
    { niv: "usor", text: "At 22&nbsp;°C the absolute humidity of the air is 9.7&nbsp;g/m³. Determine the relative humidity (ρs = 19.4&nbsp;g/m³).",
      rez: { seDa: [`${q("rha")} = 9.7&nbsp;g/m³`, `${q("rhs")} = 19.4&nbsp;g/m³`], si: ["the ratio does not depend on the unit"], pasi: [`${q("phiu")} = ${fr("9.7", "19.4")} · 100&nbsp;% = 50&nbsp;%`], r: `${q("phiu")} = 50&nbsp;%` } },
    { niv: "mediu", text: "To what height does water (σ = 0.073&nbsp;N/m) rise in a capillary tube with a diameter of 0.4&nbsp;mm? (g = 9.8&nbsp;m/s².)",
      rez: { seDa: [`<i>d</i> = 0.4&nbsp;mm`, `${q("sgs")} = 0.073&nbsp;N/m`, `${q("rhl")} = 1000&nbsp;kg/m³`], si: [`${q("rc")} = ${s("2", -4, "m")}`], pasi: [`${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)} = ${fr("0.146", `1000 × 9.8 × 2${p10(-4)}`)}&nbsp;m ≈ 0.0745&nbsp;m`], r: `${q("hc")} ≈ 7.4&nbsp;cm` } },
    { niv: "mediu", text: "What elongation does a steel cable 10&nbsp;m long with a cross-sectional area of 1&nbsp;cm² get under a force of 10&nbsp;kN? (E = 2·10¹¹&nbsp;Pa.)",
      rez: { seDa: [`${q("l0")} = 10&nbsp;m`, `${q("Sec")} = 1&nbsp;cm²`, `${q("Fd")} = 10&nbsp;kN`], si: [`${q("Sec")} = 10<sup>−4</sup>&nbsp;m²; ${q("Fd")} = 10<sup>4</sup>&nbsp;N`], pasi: [`${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr("10<sup>4</sup> × 10", `2${p10(11)} × 10<sup>−4</sup>`)}&nbsp;m = ${s("5", -3, "m")}`], r: `${q("dl")} = 5&nbsp;mm` } },
    { niv: "avansat", text: "An aluminium bar (α = 2.4·10⁻⁵&nbsp;K⁻¹) is 1&nbsp;m long at 20&nbsp;°C. How long is it at 120&nbsp;°C? Use the approximate relation <i>l</i>₂ = <i>l</i>₁(1 + αΔT).",
      rez: { seDa: [`${sb("l", "1")} = 1&nbsp;m`, `Δ<i>T</i> = 100&nbsp;K`, `${q("alL")} = ${s("2.4", -5, "K⁻¹")}`], si: ["the data are in SI units"], pasi: [`Δ<i>l</i> = ${sb("l", "1")}${q("alL")}Δ<i>T</i> = 1 × 2.4${p10(-5)} × 100&nbsp;m = ${s("2.4", -3, "m")}`, `${sb("l", "2")} = 1.0024&nbsp;m`], r: `${sb("l", "2")} = 1.0024&nbsp;m` } },
    { niv: "avansat", text: "In a room with a volume of 50&nbsp;m³ the temperature is 20&nbsp;°C and the relative humidity is 40&nbsp;%. What mass of water must be evaporated for the relative humidity to become 60&nbsp;%? (ρs = 17.3&nbsp;g/m³.)",
      rez: { seDa: [`<i>V</i> = 50&nbsp;m³`, `${sb("φ", "1")} = 40&nbsp;%; ${sb("φ", "2")} = 60&nbsp;%`, `${q("rhs")} = 17.3&nbsp;g/m³`], si: ["we keep the mass in grams"], pasi: [`Δ${q("rha")} = (${sb("φ", "2")} − ${sb("φ", "1")})${q("rhs")} = 0.2 × 17.3&nbsp;g/m³ = 3.46&nbsp;g/m³`, `${q("m")} = Δ${q("rha")}<i>V</i> = 3.46 × 50&nbsp;g = 173&nbsp;g`], r: `${q("m")} = 173&nbsp;g` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c3-evaluare-r"] = {
  tip: "evaluare", cap: "c3", profil: "real", titlu: "Summative assessment · Chapter III · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The attractive forces between molecules of different media are called ___ forces.", c: ["adhesion", "adhesive"] },
        { text: "The change of a substance from the liquid to the gaseous state is called ___ .", c: ["vaporization", "vaporisation", "evaporation"] },
        { text: "The density of the water vapour in the air is called the ___ humidity.", c: ["absolute"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (A) or false (F).",
      rand: [
        { text: "Liquids are isotropic.", c: true },
        { text: "On isothermal compression of saturated vapour its pressure increases.", c: false },
        { text: "If the air cools and the mass of vapour in it does not change, the relative humidity increases.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`Surface tension`, `Capillarity`, `Thermal expansion`], dr: [`In summer power lines hang lower`, `An insect walks on the surface of water`, `Water climbs up a napkin by itself`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `A soap film is stretched on a frame with a movable side of 5&nbsp;cm (<i>σ</i> = 0.04&nbsp;N/m). The film has two faces. Find the force acting on the movable side and the work needed to move it slowly by 2&nbsp;cm.`, cer: [{ l: "<i>F</i>", u: `mN`, v: 4, p: 1.5 }, { l: "<i>L</i>", u: `μJ`, v: 80, p: 1.5 }],
      rez: { seDa: [`<i>l</i> = 5&nbsp;cm`, `<i>σ</i> = 0.04&nbsp;N/m`, `<i>h</i> = 2&nbsp;cm`], si: [`<i>l</i> = 0.05&nbsp;m`, `<i>h</i> = 0.02&nbsp;m`], pasi: [`<i>F</i> = 2<i>σl</i> = 2 × 0.04 × 0.05 = 0.004&nbsp;N = 4&nbsp;mN`, `<i>L</i> = <i>Fh</i> = 0.004 × 0.02 = 8·10<sup>−5</sup> J = 80&nbsp;μJ`], r: `4&nbsp;mN; 80&nbsp;μJ` } },
    { id: "e5", pct: 3, tip: "prob", text: "Kerosene (σ = 0.021&nbsp;N/m, ρ = 800&nbsp;kg/m³) rises in a capillary tube to a height of 2&nbsp;cm. Determine the inner diameter of the tube (g = 9.8&nbsp;m/s²).",
      cer: [{ l: "<i>d</i>", u: "mm", v: 0.536, p: 3 }],
      rez: { seDa: [`${q("sgs")} = 0.021&nbsp;N/m`, `${q("rhl")} = 800&nbsp;kg/m³`, `${q("hc")} = 2&nbsp;cm`], si: [`${q("hc")} = 0.02&nbsp;m`], pasi: [`${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)} = ${fr("0.042", "800 × 9.8 × 0.02")}&nbsp;m ≈ ${s("2.68", -4, "m")}`, `<i>d</i> = 2${q("rc")} ≈ ${s("5.36", -4, "m")}`], r: `<i>d</i> ≈ 0.54&nbsp;mm` } },
    { id: "e6", pct: 3, tip: "prob", text: "A zinc bar is 2&nbsp;m long at 0&nbsp;°C. By how much does it lengthen when heated to 40&nbsp;°C? (α = 2.6·10⁻⁵&nbsp;K⁻¹.)",
      cer: [{ l: "Δ<i>l</i>", u: "mm", v: 2.08, p: 3 }],
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `${q("tg")} = 40&nbsp;°C`, `${q("alL")} = ${s("2.6", -5, "K⁻¹")}`], si: ["the data are in SI units"], pasi: [`Δ<i>l</i> = ${q("l0")}${q("alL")}${q("tg")} = 2 × 2.6${p10(-5)} × 40&nbsp;m = ${s("2.08", -3, "m")}`], r: `Δ<i>l</i> ≈ 2.1&nbsp;mm` } },
    { id: "e7", pct: 3, tip: "prob", text: "A steel wire 3&nbsp;m long with a cross-sectional area of 1&nbsp;mm² is stretched by a force of 200&nbsp;N. Determine: a) the mechanical stress in the wire; b) the elongation of the wire (E = 2·10¹¹&nbsp;Pa).",
      cer: [{ l: q("smc"), u: U(8, "Pa"), v: 2, p: 1.5 }, { l: q("dl"), u: "mm", v: 3, p: 1.5 }],
      rez: { seDa: [`${q("l0")} = 3&nbsp;m`, `${q("Sec")} = 1&nbsp;mm²`, `${q("Fd")} = 200&nbsp;N`, `${q("Ey")} = ${s("2", 11, "Pa")}`], si: [`${q("Sec")} = 10<sup>−6</sup>&nbsp;m²`], pasi: [`a) ${q("smc")} = ${fr(q("Fd"), q("Sec"))} = ${fr("200", "10<sup>−6</sup>")}&nbsp;Pa = ${s("2", 8, "Pa")}`, `b) ${q("dl")} = ${fr(`${q("smc")}${q("l0")}`, q("Ey"))} = ${fr(`2${p10(8)} × 3`, `2${p10(11)}`)}&nbsp;m = ${s("3", -3, "m")}`], r: `${q("smc")} = ${s("2", 8, "Pa")}; ${q("dl")} = 3&nbsp;mm` } },
    { id: "e8", pct: 4, tip: "prob", text: "A water drop (σ = 0.073&nbsp;N/m) with a radius of 2&nbsp;mm splits into two equal drops. Determine: a) the radius of the small drops; b) by how much the area of the free surface increases; c) how much work must be done to split it.",
      cer: [{ l: "<i>r</i>", u: "mm", v: 1.59, p: 1 }, { l: `Δ${q("Ss")}`, u: U(-5, "m²"), v: 1.31, p: 1.5 }, { l: "<i>L</i>", u: U(-7, "J"), v: 9.54, p: 1.5 }],
      rez: { seDa: [`<i>R</i> = 2&nbsp;mm`, `${q("sgs")} = 0.073&nbsp;N/m`], si: [`<i>R</i> = ${s("2", -3, "m")}`], pasi: [`a) The volume is conserved: ${fr("4", "3")}π<i>R</i><sup>3</sup> = 2 · ${fr("4", "3")}π<i>r</i><sup>3</sup> ⇒ <i>r</i> = ${fr("<i>R</i>", "∛2")} ≈ 1.587&nbsp;mm`, `b) Δ${q("Ss")} = 2 · 4π<i>r</i><sup>2</sup> − 4π<i>R</i><sup>2</sup> = 4π(2 × 2.52 − 4)${p10(-6)}&nbsp;m² ≈ ${s("1.31", -5, "m²")}`, `c) <i>L</i> = ${q("sgs")}Δ${q("Ss")} = 0.073 × 1.31${p10(-5)}&nbsp;J ≈ ${s("9.5", -7, "J")}`], r: `<i>r</i> ≈ 1.59&nbsp;mm; Δ${q("Ss")} ≈ ${s("1.31", -5, "m²")}; <i>L</i> ≈ ${s("9.5", -7, "J")}` } }
  ]
};
})();
