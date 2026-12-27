/* Capitolul VI. Curentul electric în diferite medii (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 6.1–6.5 sunt comune ambelor profiluri; subtemele marcate * în manual (supraconductibilitatea, purtătorii din semiconductoare,
   impuritățile, joncțiunea p–n, tubul cu fascicul electronic) au „real: true”. Temele 6.6–6.9 sunt de extindere (e). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const EL = s("1.6", -19, "C");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const O = "&nbsp;Ω";

/* ===================== 6.1 ===================== */
T["6-1"] = {
  intro: "The tungsten filament of a light bulb has, when glowing, a resistance more than ten times greater than when cold. You will find out what carries charge through metals, why their resistance increases when heated and how a resistance thermometer works. The real profile also meets metals that lose their resistance completely when cooled.",
  invata: [
    { t: "p", h: `<b>a. Electrical conduction in metals.</b> In metals the free charge carriers are the <b>free electrons</b>: the valence electrons, weakly bound to the atoms, break away from them and belong to the whole crystal. The positive ions stay at the sites of the crystal lattice and oscillate around them.` },
    { t: "p", h: `In 1901 Eduard Riecke passed a current of about 10&nbsp;A for a whole year through three cylinders of copper, aluminium and copper pressed against one another. Their mass did not change and the metals did not pass into one another: <b>atoms do not carry the charge</b> through metals. Paul Drude assumed (1900) that the free electrons form an <span class="gl" data-d="All the free electrons of a metal, which move randomly like the molecules of a gas.">electron gas</span>: with no field they move randomly, while in a field an ordered motion is added to the random one, that is, an <b>electric current</b>.` },
    { t: "fig", id: "foto-riecke", foto: "img/t61-riecke.webp", alt: "Three metal cylinders stacked on one another: copper, aluminium, copper, held between two brass clamps", cap: "Riecke's cylinders: copper, aluminium, copper (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 31.1, t: "The copper cylinder", d: "After a year of current its mass was still the same.", k: ["cu"] },
        { x: 55.1, y: 50.0, t: "The aluminium cylinder", d: "No more copper atoms were found in it than simple diffusion can bring. So atoms do not carry the charge.", k: ["al"] },
        { x: 29.5, y: 39.7, t: "The direction of the current", d: "The current of about 10&nbsp;A always flowed in the same direction.", k: ["i"] },
        { x: 66.2, y: 39.7, t: "The electrons", d: "They move opposite to the current. They are the same in all metals, so they pass from one cylinder to another without changing the metal.", k: ["e"] }
      ] },
    { t: "fig", id: "foto-tolman", foto: "img/t61-tolman.webp", alt: "An old apparatus with a coil on an axle, two discs with brushes and a galvanometer", cap: "The Tolman–Stewart experiment (1916). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 33.1, t: "Fast rotation", d: "The coil, fixed on an axle together with two metal discs, is spun very fast.", k: ["rot"] },
        { x: 50.0, y: 26.5, t: "The coil", d: "The coil has a large number of turns of wire. The ends of the wire are soldered to the two discs.", k: ["bob"] },
        { x: 68.9, y: 25.1, t: "The discs and the contacts", d: "Two strips, joined by wires to the galvanometer, always touch the discs, so the circuit stays closed while it rotates.", k: ["disc"] },
        { x: 50.0, y: 58.2, t: "Sudden stop", d: "When the coil stops suddenly, the charge carriers keep moving by inertia. A short current appears.", k: ["in"] },
        { x: 54.7, y: 93.4, t: "The galvanometer", d: "The direction of the deflection shows the sign of the carriers, and its size allows the ratio of their charge to their mass to be calculated. The values found were those of the electron.", k: ["galv"] }
      ] },
    { t: "def", titlu: "Charge carriers in metals", h: `<p>The <b>Tolman–Stewart experiment</b> proved directly that the free charge carriers in metals are <b>electrons</b>: their sign is negative and their charge-to-mass ratio is that of the electron.</p><p>Current through metals <b>does not carry matter</b>.</p>` },
    { t: "p", h: `<b>b. How the resistivity of metals depends on temperature.</b> Experiments show that the relative change in resistivity is proportional to the rise in temperature: ${fr(`${q("rho")} − ${q("rho0")}`, q("rho0"))} ~ ${q("tc")}. The proportionality coefficient ${q("alT")} is called the <b>temperature coefficient of resistivity</b> and depends on the kind of metal.` },
    { t: "def", titlu: "The temperature coefficient of resistivity", h: `<p>The temperature coefficient ${q("alT")} is the physical quantity equal to the relative change in resistivity when heated by one degree. Its unit is K⁻¹.</p><p>For most pure metals α ≈ 0.004&nbsp;K⁻¹. This is hundreds of times larger than the coefficient of thermal expansion (about 10⁻⁵&nbsp;K⁻¹), so resistance increases when heated because of the resistivity, not because the wire gets longer.</p>` },
    { t: "fbox", titlu: "resistivity as a function of temperature", f: `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")})`, q: ["rho", "rho0", "alT", "tc"], forme: { alT: `${q("alT")} = ${fr(`${q("rho")} − ${q("rho0")}`, `${q("rho0")}${q("tc")}`)}`, rho0: `${q("rho0")} = ${fr(q("rho"), `1 + ${q("alT")}${q("tc")}`)}` }, nota: "The temperature t is taken in degrees Celsius, and ρ₀ is the resistivity at 0 °C." },
    { t: "fig", id: "foto-rho-t", foto: "img/t41-fond.webp", alt: "The resistivity of a pure metal grows linearly with temperature while that of constantan hardly changes", cap: "Resistivity of a pure metal and of constantan as a function of temperature. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 33.1, t: "The line ρ(t)", d: "The resistivity of a pure metal increases linearly with temperature.", k: ["graf"] },
        { x: 14.1, y: 56.9, t: "Resistivity at 0 °C", d: "The line crosses the resistivity axis at the point ρ₀.", k: ["rho0"] },
        { x: 54.7, y: 43.7, t: "Resistivity at temperature t", d: "From the graph we read ρ at temperature t. The formula gives the same result: ρ = ρ₀(1 + αt).", k: ["pt"] },
        { x: 75.1, y: 60.8, t: "The increase in resistivity", d: "The increase Δρ = ρ₀αt is proportional to the temperature. The slope of the line is ρ₀α.", k: ["dr"] },
        { x: 52.1, y: 74.1, t: "Constantan", d: "The alloy of copper and nickel has α ≈ 10⁻⁵ K⁻¹: its resistivity hardly changes. Standard resistors are made of it.", k: ["const"] }
      ] },
    { t: "fbox", titlu: "the resistance of a conductor as a function of temperature", f: `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")})`, q: ["Rr", "R0t", "alT", "tc"], forme: { R0t: `${q("R0t")} = ${fr(q("Rr"), `1 + ${q("alT")}${q("tc")}`)}`, tc: `${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)}` }, nota: "The formula is obtained by multiplying the relation for resistivity by l/S, which hardly changes when heated." },
    { t: "sim", nume: "rezTemp" },
    { t: "stop", q: "A metal wire has a resistance of 10&nbsp;Ω at 0&nbsp;°C and α = 0.004&nbsp;K⁻¹. What is its resistance at 250&nbsp;°C?",
      opt: ["10&nbsp;Ω", "12.5&nbsp;Ω", "20&nbsp;Ω", "25&nbsp;Ω"], c: 2,
      ex: "R = R₀(1 + αt) = 10 × (1 + 0.004 × 250) = 10 × 2 = 20&nbsp;Ω.",
      indiciu: "First calculate the product αt." },
    { t: "fig", id: "foto-filament", foto: "img/t61-filament.webp", alt: "The glowing coiled filament of a glass bulb", cap: "The tungsten filament of a bulb (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.7, y: 28.4, t: "The filament", d: "A very thin tungsten wire wound into a coil. At about 2400&nbsp;°C its resistance is about 13 times larger than at 0&nbsp;°C.", k: ["f"] },
        { x: 40.2, y: 62.2, t: "The support wires", d: "They are thicker, have a small resistance and stay much cooler.", k: ["s"] },
        { x: 22.3, y: 43.7, t: "The glass bulb", d: "It contains an inert gas. In air the filament would burn up at once.", k: ["g"] }
      ] },
    { t: "p", h: `Heating has two practical consequences. The current heats the conductor, its resistance increases and the current becomes smaller than it would be with a constant resistance: at high voltages the graph I(U) bends away from a straight line. On the other hand, the temperature can be found from the resistance of a wire: the <b>resistance thermometer</b> has a thin wire of platinum, copper or nickel wound on a quartz or ceramic frame. The platinum thermometer measures from −263&nbsp;°C to +1063&nbsp;°C, where liquid thermometers cannot be used.` },
    { t: "fig", id: "foto-platina", foto: "img/t61-platina.webp", alt: "A thin platinum wire wound on a white ceramic rod next to its metal tube", cap: "The element of a resistance thermometer (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 58.2, t: "The platinum wire", d: "Its resistance grows by 0.39&nbsp;Ω for each degree if it is 100&nbsp;Ω at 0&nbsp;°C.", k: ["p"] },
        { x: 56.9, y: 68.8, t: "The ceramic rod", d: "It is an insulator and withstands high temperatures.", k: ["c"] },
        { x: 19.0, y: 37.7, t: "The connecting wires", d: "They lead to the device that measures the resistance and shows the temperature directly.", k: ["l"] },
        { x: 52.1, y: 37.0, t: "The steel tube", d: "It protects the wire from knocks, moisture and furnace gases.", k: ["t"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: the heated coil", enunt: "A coil of copper wire with a resistance of 20&nbsp;Ω at 0&nbsp;°C is connected in series with an ammeter of 0.02&nbsp;Ω to a source of negligible internal resistance. At 0&nbsp;°C the ammeter reads 2&nbsp;A. What will it read when the coil is at 60&nbsp;°C? For copper α = 4.3·10⁻³&nbsp;K⁻¹.",
      seDa: [`${q("R0t")} = 20${O}`, `${q("RA")} = 0.02${O}`, `${sb("I", "0")} = 2&nbsp;A`, `${q("tc")} = 60&nbsp;°C`, `${q("alT")} = ${s("4.3", -3, "K⁻¹")}`], si: ["the data are in SI (a change of 1 °C is 1 K)"],
      pasi: [`The source is the same: ${q("emf")} = ${sb("I", "0")}(${q("R0t")} + ${q("RA")}) = ${q("I")}(${q("Rr")} + ${q("RA")})`, `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × (1 + 0.258) = 25.16${O}`, `${q("I")} = ${fr(`${q("R0t")} + ${q("RA")}`, `${q("Rr")} + ${q("RA")}`)}${sb("I", "0")} = ${fr("20.02", "25.18")} × 2&nbsp;A ≈ 1.59&nbsp;A`], r: `${q("I")} ≈ 1.59&nbsp;A` },
    { t: "p", real: true, h: `<b>c. Superconductivity.</b> In 1908, in the laboratory of Heike Kamerlingh Onnes, liquid helium was obtained, which boils at 4.21&nbsp;K. This made it possible to study the resistance of metals at very low temperatures. In 1911 it was found that the resistance of mercury decreases slowly on cooling and at 4.15&nbsp;K becomes <b>suddenly equal to zero</b>.` },
    { t: "fig", real: true, id: "foto-supra-r", foto: "img/t41-fond.webp", alt: "The resistance of mercury falls slowly on cooling and suddenly becomes zero at 4.15 K", cap: "Resistance of mercury as a function of temperature. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 80.4, y: 43.7, t: "The normal state", d: "Above the critical temperature the resistance of mercury decreases slowly on cooling, as for any metal.", k: ["normal"] },
        { x: 53.6, y: 22.5, t: "The critical temperature", d: "At TC = 4.15 K the resistance of mercury drops suddenly to zero.", k: ["tc"] },
        { x: 22.3, y: 68.8, t: "The superconducting state", d: "Below the critical temperature the resistance is zero: a current started in a superconducting ring flows for a long time without a source.", k: ["supra"] }
      ] },
    { t: "def", real: true, titlu: "Superconductivity", h: `<p><b>Superconductivity</b> is the property of some substances to lose their resistance suddenly, down to zero, when cooled below a certain temperature called the <b>critical temperature</b> ${q("Tcr")}.</p><p>Below ${q("Tcr")} the substance is in the <b>superconducting state</b>, and above it, in the normal state. A superconductor expels the magnetic field: a magnet can float above it.</p>` },
    { t: "fig", real: true, id: "foto-magnet", foto: "img/t61-magnet.webp", alt: "A magnetic cube floating above a black disc in a dish of liquid nitrogen", cap: "A magnet floats above a superconductor (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 28.4, t: "The magnet", d: "The repulsive force F balances the weight G, so the magnet stays suspended.", k: ["f"] },
        { x: 50.0, y: 62.2, t: "The superconducting disc", d: "A special ceramic. Below the critical temperature currents without resistance appear in it and push away the field of the magnet.", k: ["d"] },
        { x: 77.4, y: 62.2, t: "The liquid nitrogen", d: "It boils at 77&nbsp;K (−196&nbsp;°C) and cools the disc. It is handled only with protective gloves and goggles.", k: ["n"] }
      ] },
    { t: "sim", real: true, nume: "supra" },
    { t: "ist", real: true, img: "img/savant-onnes.webp", sursa: "Illustrative portrait", titlu: "Heike Kamerlingh Onnes (1853–1926)", h: "Dutch physicist. In his laboratory in Leiden he obtained liquid helium (1908) and discovered the superconductivity of mercury (1911). He received the Nobel Prize in Physics in 1913." },
    { t: "p", real: true, h: `About half of the pure metals become superconducting; niobium has the highest critical temperature among them, 9.22&nbsp;K. A strong magnetic field, however, destroys the superconducting state. The current in a superconducting cable itself creates a magnetic field, so its strength cannot exceed a <b>critical value</b>. The cables made so far carry currents of about 7500&nbsp;A.` },
    { t: "p", real: true, h: `The applications are many: transmitting energy without losses, very strong and compact electromagnets, and trains on a "magnetic cushion" that can reach 500&nbsp;km/h. They need expensive liquid helium, however. In 1986 Johannes Bednorz and Karl Müller obtained a superconducting ceramic at 35&nbsp;K, and later materials were obtained with ${q("Tcr")} = 98&nbsp;K, which can be cooled with liquid nitrogen, which is much cheaper.` },
    { t: "fig", real: true, id: "foto-tren61", foto: "img/t61-tren.webp", alt: "A white train without wheels whose edges wrap around a concrete beam", cap: "A magnetic levitation train (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 47.6, t: "The train", d: "Magnetic forces hold it a small distance from the track. There is no friction with rails, only air resistance.", k: ["t"] },
        { x: 41.7, y: 74.1, t: "The beam", d: "It takes the place of rails. Coils in it pull the train forward.", k: ["g"] },
        { x: 74.4, y: 58.2, t: "The electromagnets", d: "The train in the picture has them under its edges. The Japanese train with superconducting coils runs in a trough and exceeded 600&nbsp;km/h in tests in 2015.", k: ["b"] }
      ] },
    { t: "ist", img: "img/savant-moscalenco.webp", sursa: "Photograph", titlu: "Vsevolod Moscalenco (1928–2018)", h: "Theoretical physicist, member of the Academy of Sciences of Moldova, a native of Bravicea in Călărași district. In Moscow his scientific supervisor was Nikolai Bogoliubov, one of the authors of the theory of superconductivity. His name is linked with the scientific school of superconductors with several energy bands. Under his guidance a model of a superconductor was developed that applies at both low and high temperatures. His twin brother, Sveatoslav, also chose physics." },
    { t: "ext", titlu: "For the curious", h: "The experiment in which a magnet floats above a superconducting dish is called \"Mahomet's coffin\" in the textbook. The theory of superconductivity was worked out in 1957 by John Bardeen, Leon Cooper and John Schrieffer and, independently, by Nikolai Bogoliubov. It shows that superconductivity is the laws of quantum physics showing on a large scale." },
    { t: "p", uz: 1, h: `<b>From everyday life: resistance and temperature around us</b> <table class="tab"><tr><th>Device</th><th>Conductor</th><th>What happens</th></tr><tr><td>Filament bulb</td><td>tungsten wire</td><td>when switched on, its resistance grows more than ten times</td></tr><tr><td>Temperature probe of a furnace</td><td>platinum wire</td><td>the temperature is found from the measured resistance</td></tr><tr><td>Standard resistor</td><td>constantan wire</td><td>its resistance hardly changes when heated</td></tr><tr><td>MRI scanner in a hospital</td><td>superconducting coil in liquid helium</td><td>the current creates a strong magnetic field without heating the coil</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: why bulbs burn out when switched on", enunt: `A 60&nbsp;W bulb with a tungsten filament works at 220&nbsp;V and its filament is at 2400&nbsp;°C. What current passes through the glowing bulb and what current passes at the first instant, if the filament is at 0&nbsp;°C? Take α = 0.005&nbsp;K⁻¹.`,
      seDa: [`<i>P</i> = 60&nbsp;W`, `<i>U</i> = 220&nbsp;V`, `${q("tc")} = 2400&nbsp;°C`, `${q("alT")} = 0.005&nbsp;K⁻¹`], si: [`the data are in SI units (a change of 1&nbsp;°C is 1&nbsp;K)`],
      pasi: [`<i>I</i> = ${fr(`<i>P</i>`, `<i>U</i>`)} = ${fr(`60`, `220`)}&nbsp;A ≈ 0.27&nbsp;A`, `${q("Rr")} = ${fr(`<i>U</i>`, `<i>I</i>`)} = ${fr(`<i>U</i><sup>2</sup>`, `<i>P</i>`)} = ${fr(`220<sup>2</sup>`, `60`)}&nbsp;Ω ≈ 807&nbsp;Ω`, `${q("R0t")} = ${fr(`${q("Rr")}`, `1 + ${q("alT")}${q("tc")}`)} = ${fr(`807`, `13`)}&nbsp;Ω ≈ 62&nbsp;Ω`, `<i>I</i><sub>0</sub> = ${fr(`<i>U</i>`, `${q("R0t")}`)} = ${fr(`220`, `62`)}&nbsp;A ≈ 3.5&nbsp;A`, `At switch-on the current is 13 times larger. That is why a thinned filament most often breaks exactly then.`], r: `<i>I</i> ≈ 0.27&nbsp;A; <i>I</i><sub>0</sub> ≈ 3.5&nbsp;A` },
    { t: "exemplu", titlu: "Solved problem: how hot the furnace is", enunt: `The platinum probe of a furnace has 100&nbsp;Ω at 0&nbsp;°C. In the furnace its resistance is 217&nbsp;Ω. What is the temperature there? By how much does the resistance grow for each degree? Treat the dependence as linear, α = 3.9·10⁻³&nbsp;K⁻¹.`,
      seDa: [`${q("R0t")} = 100&nbsp;Ω`, `${q("Rr")} = 217&nbsp;Ω`, `${q("alT")} = 3.9·10⁻³&nbsp;K⁻¹`], si: [`the data are in SI units`],
      pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("R0t")}${q("alT")}`)} = ${fr(`217 − 100`, `100 × 3.9·10⁻³`)}&nbsp;°C = ${fr(`117`, `0.39`)}&nbsp;°C = 300&nbsp;°C`, `For each degree the resistance grows by ${q("R0t")}${q("alT")} = 0.39&nbsp;Ω, which is easy to measure.`], r: `${q("tc")} = 300&nbsp;°C; 0.39&nbsp;Ω for each degree` },
    { t: "exemplu", titlu: "Solved problem: a power line in winter and in summer", enunt: `An aluminium cable of a power line has a resistance of 10&nbsp;Ω at 0&nbsp;°C. A current of 100&nbsp;A passes through it. What power is lost in winter, at −20&nbsp;°C, and in summer, when the sun and the current heat it to 50&nbsp;°C? Take α = 0.004&nbsp;K⁻¹.`,
      seDa: [`${q("R0t")} = 10&nbsp;Ω`, `<i>I</i> = 100&nbsp;A`, `<i>t</i><sub>1</sub> = −20&nbsp;°C; <i>t</i><sub>2</sub> = 50&nbsp;°C`, `${q("alT")} = 0.004&nbsp;K⁻¹`], si: [`the data are in SI units`],
      pasi: [`<i>R</i><sub>1</sub> = 10 × (1 − 0.004 × 20)&nbsp;Ω = 9.2&nbsp;Ω`, `<i>R</i><sub>2</sub> = 10 × (1 + 0.004 × 50)&nbsp;Ω = 12&nbsp;Ω`, `<i>P</i><sub>1</sub> = <i>I</i><sup>2</sup><i>R</i><sub>1</sub> = 100<sup>2</sup> × 9.2&nbsp;W = 92&nbsp;000&nbsp;W`, `<i>P</i><sub>2</sub> = <i>I</i><sup>2</sup><i>R</i><sub>2</sub> = 100<sup>2</sup> × 12&nbsp;W = 120&nbsp;000&nbsp;W`, `In summer the losses are about 30&nbsp;% larger. In a superconducting cable they would be zero.`], r: `<i>P</i><sub>1</sub> = 92&nbsp;kW; <i>P</i><sub>2</sub> = 120&nbsp;kW` },
    { t: "ret", titlu: "Remember", h: `<p>In metals the free carriers are electrons (the Tolman–Stewart experiment); the current does not carry matter.</p><p>${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}) and ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}); for metals α ≈ 0.004&nbsp;K⁻¹. Science profile: below the critical temperature the resistance of a superconductor is zero.</p>` },
    { t: "marimi", lista: ["rho", "rho0", "alT", "tc", "Rr", "R0t", "Tcr"] },
    { t: "concepte", lista: ["free electrons", "electron gas", "Tolman–Stewart experiment", "temperature coefficient of resistivity", "resistance thermometer", "constantan", "superconductivity", "critical temperature"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What are the free charge carriers in metals?", opt: ["Positive ions", "Negative ions", "Free electrons", "Electrons and holes"], c: 2, ex: "The valence electrons break away from the atoms and can move freely through the whole crystal." },
    { id: "q2", tip: "af", text: "Current through metals is accompanied by the transport of matter.", c: false, ex: "False. Riecke's experiment showed that the mass of the conductors does not change: atoms take no part in carrying the charge." },
    { id: "q3", tip: "unic", text: "What did the Tolman–Stewart experiment show?", opt: ["That metals expand when heated", "That the charge carriers in metals are electrons", "That resistance increases with temperature", "That atoms carry the charge"], c: 1, ex: "The sign of the carriers and their charge-to-mass ratio were those of the electron." },
    { id: "q4", tip: "unic", text: "How does the resistivity of a pure metal change when heated?", opt: ["It decreases", "It increases linearly", "It does not change", "It increases, then decreases"], c: 1, ex: "ρ = ρ₀(1 + αt): the resistivity increases linearly with temperature." },
    { id: "q5", tip: "comp", text: "A wire has R₀ = 50&nbsp;Ω and α = 0.004&nbsp;K⁻¹. At 100&nbsp;°C its resistance is R = ___ Ω.", num: true, c: [70], ex: "R = 50 × (1 + 0.4) = 70 Ω." },
    { id: "q6", tip: "unic", text: "Why is constantan used for standard resistors?", opt: ["It has a very small resistivity", "Its resistivity hardly depends on temperature", "It is a superconductor", "It is very cheap"], c: 1, ex: "For constantan α ≈ 10⁻⁵ K⁻¹, hundreds of times smaller than for pure metals." },
    { id: "q7", tip: "mult", text: "Which statements about the resistance thermometer are true?", opt: ["The temperature is found from the resistance of a thin metal wire", "It can measure very low and very high temperatures", "It uses the expansion of a liquid", "It can be very precise"], c: [0, 1, 3], ex: "The resistance thermometer uses no liquid and can be very precise, down to 0.001 K." },
    { id: "q8", tip: "unic", real: true, text: "What happens to the resistance of mercury at 4.15&nbsp;K?", opt: ["It doubles", "It suddenly becomes zero", "It decreases slowly", "It becomes infinite"], c: 1, ex: "4.15 K is the critical temperature of mercury; below it mercury is superconducting." },
    { id: "q9", tip: "af", real: true, text: "Any current, however large, can pass through a superconducting cable without turning it back to the normal state.", c: false, ex: "False. The current creates a magnetic field, and a strong field destroys the superconducting state; there is a critical current." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "At 500&nbsp;°C a copper conductor has a resistance of 94.5&nbsp;Ω. What is its resistance at 0&nbsp;°C? For copper α = 0.0043&nbsp;K⁻¹.",
      cer: [{ l: q("R0t"), u: "Ω", v: 30 }], indiciu: "Express R₀ from R = R₀(1 + αt).",
      rez: { seDa: [`${q("Rr")} = 94.5${O}`, `${q("tc")} = 500&nbsp;°C`, `${q("alT")} = 0.0043&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("R0t")} = ${fr(q("Rr"), `1 + ${q("alT")}${q("tc")}`)} = ${fr("94.5", "1 + 0.0043 × 500")}${O} = ${fr("94.5", "3.15")}${O} = 30${O}`], r: `${q("R0t")} = 30${O}` } },
    { id: "p2", nivel: 1, text: "A steel coil has a resistance of 20&nbsp;Ω at 0&nbsp;°C. What is its resistance at 150&nbsp;°C? For steel α = 0.006&nbsp;K⁻¹.",
      cer: [{ l: q("Rr"), u: "Ω", v: 38 }], indiciu: "Apply R = R₀(1 + αt) directly.",
      rez: { seDa: [`${q("R0t")} = 20${O}`, `${q("tc")} = 150&nbsp;°C`, `${q("alT")} = 0.006&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × (1 + 0.006 × 150)${O} = 20 × 1.9${O} = 38${O}`], r: `${q("Rr")} = 38${O}` } },
    { id: "p3", nivel: 2, text: `The resistivity of aluminium at 20&nbsp;°C is ${s("2.8", -8, "Ω·m")}. Determine its resistivity at 0&nbsp;°C and at 220&nbsp;°C. For aluminium α = ${s("3.9", -3, "K⁻¹")}.`,
      cer: [{ l: q("rho0"), u: U(-8, "Ω·m"), v: 2.597 }, { l: sb("ρ", "220"), u: U(-8, "Ω·m"), v: 4.826 }], indiciu: "First find ρ₀ from the value at 20 °C, then calculate ρ at 220 °C.",
      rez: { seDa: [`${sb("ρ", "20")} = ${s("2.8", -8, "Ω·m")}`, `${q("alT")} = ${s("3.9", -3, "K⁻¹")}`], si: ["the data are in SI"], pasi: [`${q("rho0")} = ${fr(sb("ρ", "20"), `1 + ${q("alT")} · 20`)} = ${fr(`2.8${p10(-8)}`, "1.078")}&nbsp;Ω·m ≈ ${s("2.6", -8, "Ω·m")}`, `${sb("ρ", "220")} = ${q("rho0")}(1 + ${q("alT")} · 220) = 2.597${p10(-8)} × 1.858&nbsp;Ω·m ≈ ${s("4.83", -8, "Ω·m")}`], r: `${q("rho0")} ≈ ${s("2.6", -8, "Ω·m")}; ${sb("ρ", "220")} ≈ ${s("4.8", -8, "Ω·m")}` } },
    { id: "p4", nivel: 2, text: "The tungsten filament of a light bulb has a resistance of 2.5&nbsp;Ω at 20&nbsp;°C and of 30&nbsp;Ω when the bulb is lit. What is the temperature of the glowing filament? For tungsten α = 4.8·10⁻³&nbsp;K⁻¹.",
      cer: [{ l: q("tc"), u: "°C", v: 2532 }], indiciu: "Write R₂₀ = R₀(1 + α·20) and R = R₀(1 + αt), then divide the relations.",
      rez: { seDa: [`${sb("R", "20")} = 2.5${O}`, `${q("Rr")} = 30${O}`, `${q("alT")} = ${s("4.8", -3, "K⁻¹")}`], si: ["the data are in SI"], pasi: [`${fr(q("Rr"), sb("R", "20"))} = ${fr(`1 + ${q("alT")}${q("tc")}`, `1 + ${q("alT")} · 20`)} ⇒ 12 = ${fr(`1 + 0.0048${q("tc")}`, "1.096")}`, `1 + 0.0048${q("tc")} = 13.152 ⇒ ${q("tc")} = ${fr("12.152", "0.0048")}&nbsp;°C ≈ 2530&nbsp;°C`], r: `${q("tc")} ≈ 2530&nbsp;°C` } },
    { id: "p5", nivel: 2, text: "A copper coil with a resistance of 40&nbsp;Ω at 0&nbsp;°C is connected to a 12&nbsp;V source of negligible internal resistance. What is the current through the coil at 80&nbsp;°C? For copper α = 4.3·10⁻³&nbsp;K⁻¹.",
      cer: [{ l: q("I"), u: "A", v: 0.2232 }], indiciu: "Calculate the resistance at 80 °C, then apply Ohm's law.",
      rez: { seDa: [`${q("R0t")} = 40${O}`, `${q("U")} = 12&nbsp;V`, `${q("tc")} = 80&nbsp;°C`, `${q("alT")} = ${s("4.3", -3, "K⁻¹")}`], si: ["the data are in SI"], pasi: [`${q("Rr")} = 40 × (1 + 0.0043 × 80)${O} = 40 × 1.344${O} = 53.76${O}`, `${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("12", "53.76")}&nbsp;A ≈ 0.223&nbsp;A`], r: `${q("I")} ≈ 0.22&nbsp;A (at 0 °C it would be 0.3 A)` } },
    { id: "p6", nivel: 3, text: "A bulb with a tungsten filament, rated for 220&nbsp;V, uses 60&nbsp;W. The diameter of the filament is 0.01&nbsp;mm and its working temperature is 2000&nbsp;°C. Determine the length of the filament. The resistivity of tungsten at 0&nbsp;°C is 5·10⁻⁸&nbsp;Ω·m, and α = 0.005&nbsp;K⁻¹.",
      cer: [{ l: q("lf"), u: "cm", v: 11.52 }], indiciu: "R = U²/P; ρ = ρ₀(1 + αt); S = πd²/4; l = RS/ρ.",
      rez: { seDa: [`${q("U")} = 220&nbsp;V`, `${q("P")} = 60&nbsp;W`, `${q("df")} = 0.01&nbsp;mm`, `${q("tc")} = 2000&nbsp;°C`, `${q("rho0")} = ${s("5", -8, "Ω·m")}`, `${q("alT")} = 0.005&nbsp;K⁻¹`], si: [`${q("df")} = ${s("1", -5, "m")}`], pasi: [`${q("Rr")} = ${fr(`${q("U")}<sup>2</sup>`, q("P"))} = ${fr("48&nbsp;400", "60")}${O} ≈ 806.7${O}`, `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}) = 5${p10(-8)} × 11&nbsp;Ω·m = ${s("5.5", -7, "Ω·m")}`, `${q("Sf")} = ${fr(`π${q("df")}<sup>2</sup>`, "4")} = ${fr(`3.14 × 10<sup>−10</sup>`, "4")}&nbsp;m² ≈ ${s("7.85", -11, "m²")}`, `${q("lf")} = ${fr(`${q("Rr")}${q("Sf")}`, q("rho"))} = ${fr(`806.7 × 7.85${p10(-11)}`, `5.5${p10(-7)}`)}&nbsp;m ≈ 0.115&nbsp;m`], r: `${q("lf")} ≈ 11.5&nbsp;cm` } }
  ]
};

/* ===================== 6.2 ===================== */
T["6-2"] = {
  intro: "An electronic thermometer, the light sensor that switches on street lamps in the evening, the phone charger: semiconductors work in all of them. You will find out what sets them apart from metals and insulators and how the thermistor and the photoresistor work. The real profile also finds out what carries charge in them and why a diode lets current through in one direction only.",
  invata: [
    { t: "p", h: `<b>a. Electrical properties of semiconductors.</b> Conductors have a resistivity below 10⁻⁶&nbsp;Ω·m, insulators above 10⁸&nbsp;Ω·m. Between these limits lie the <b>semiconductors</b>, with a resistivity roughly between 10⁻³ and 10⁷&nbsp;Ω·m. They include silicon (Si), germanium (Ge), selenium (Se) and compounds such as gallium arsenide (GaAs), indium phosphide (InP) and some oxides.` },
    { t: "def", titlu: "Semiconductors", h: `<p><b>Semiconductors</b> are substances whose resistivity lies between that of conductors and that of insulators and depends strongly on outside conditions.</p><p>The resistivity of semiconductors <b>decreases when heated</b> and <b>decreases when lit</b>.</p>` },
    { t: "fig", id: "foto-placheta", foto: "img/t62-placheta.webp", alt: "A round silicon wafer with coloured squares held by a gloved hand", cap: "A silicon wafer with hundreds of chips (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 50.3, t: "The silicon wafer", d: "It is cut from a single very pure crystal. Silicon is obtained from sand.", k: ["a"] },
        { x: 37.2, y: 33.1, t: "The chip", d: "Each square becomes a chip. It can hold billions of semiconductor elements. The colours appear because the very fine pattern splits the light.", k: ["c"] },
        { x: 81.1, y: 56.9, t: "The glove", d: "A speck of dust or a fingerprint can spoil a chip, so the work is done in very clean rooms.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-rho-semi", foto: "img/t41-fond.webp", alt: "The resistivity of a semiconductor falls when heated while that of a metal grows", cap: "Resistivity of a semiconductor (1) and of a metal (2) as a function of temperature. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 52.9, t: "The semiconductor", d: "When heated, the resistivity of the semiconductor decreases, often tens of times: the current increases strongly.", k: ["semi"] },
        { x: 52.1, y: 49.2, t: "The metal", d: "The resistivity of the metal increases linearly and slowly when heated.", k: ["metal"] }
      ] },
    { t: "p", h: `The strong dependence on temperature and on light is used in measuring devices and in automatic control. The <b>thermistor</b> is the semiconductor device whose resistance depends on temperature. The <b>photoresistor</b> is the semiconductor device whose resistance depends on light.` },
    { t: "fig", id: "foto-senzori62", foto: "img/t41-fond.webp", alt: "A disc-shaped thermistor and a photoresistor with a zigzag track", cap: "The thermistor and the photoresistor (illustrative images). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 39.7, t: "The thermistor", d: "A small disc made of a mixture of oxides. When heated, its resistance falls a lot.", k: ["t"] },
        { x: 79.6, y: 31.7, t: "The photoresistor", d: "The zigzag track is made of a semiconductor. In light the resistance falls tens of times.", k: ["f"] }
      ] },
    { t: "sim", nume: "semicond" },
    { t: "p", h: `Here is how a thermistor keeps the temperature in an incubator. The thermistor is connected in series with an electromagnet. When the temperature nears the upper limit, the resistance of the thermistor decreases, the current through the electromagnet increases, and it pulls a springy strip and opens the heater's circuit. On cooling the resistance increases, the current decreases, the strip springs back and the heater switches on again. The same circuit, with a photoresistor in place of the thermistor, switches street lighting on in the evening and off in the morning.` },
    { t: "fig", id: "foto-incubator", foto: "img/t62-incubator.webp", alt: "A transparent incubator with eggs and two chicks", cap: "An egg incubator (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.7, y: 66.1, t: "The temperature", d: "Hen's eggs need about 37.5&nbsp;°C day and night. The thermistor watches it all the time.", k: ["d"] },
        { x: 52.5, y: 28.0, t: "The heater", d: "It switches on when the air cools and off when the thermistor shows that it is warm enough.", k: ["b"] },
        { x: 46.1, y: 48.9, t: "The chicks", d: "They hatch after about 21 days. A difference of a few degrees could kill them.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-felinar", foto: "img/t62-felinar.webp", alt: "A street at dusk with its lamps lit", cap: "Street lamps switch themselves on in the evening (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 36.2, y: 13.2, t: "The light sensor", d: "It is on top, where the light of the sky reaches it and not that of the lamp. A photoresistor or a photodiode works in it.", k: ["s"] },
        { x: 47.6, y: 25.9, t: "The LED lamp", d: "It too is made of semiconductors. It uses far less energy than a filament bulb.", k: ["l"] },
        { x: 80.4, y: 52.9, t: "The street", d: "Each lamp with a sensor switches itself on when it gets dark around it.", k: ["r"] }
      ] },
    { t: "stop", q: "A thermistor is connected to a battery through an ammeter. What does the ammeter show when the thermistor is heated?",
      opt: ["A smaller current", "A larger current", "The same current", "Zero"], c: 1,
      ex: "The resistance of the thermistor decreases when heated, so the current increases.",
      indiciu: "Think about what happens to the resistivity of a semiconductor when heated." },
    { t: "p", real: true, h: `<b>b. Free charge carriers. Intrinsic conduction.</b> In a silicon crystal each atom is bound to four neighbouring atoms by <b>covalent bonds</b>; each bond holds two electrons. At low temperatures all electrons are held in bonds and the crystal is practically an insulator. When heated, some electrons leave the bonds and become free: these are the <b>conduction electrons</b> (marked n). Where the electron left, an incomplete bond with a positive charge remains, called a <b>hole</b> (marked p).` },
    { t: "fig", real: true, id: "foto-cristal", foto: "img/t41-fond.webp", alt: "A silicon crystal: an electron has left the covalent bond and a hole remains in its place", cap: "Formation of an electron–hole pair in a silicon crystal (flat picture). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 20.1, y: 11.9, t: "The covalent bond", d: "Two neighbouring atoms are bound by two electrons, one from each atom.", k: ["leg"] },
        { x: 29.0, y: 9.5, t: "Silicon atoms", d: "Silicon is tetravalent: each atom has four neighbours and four bonds.", k: ["at"] },
        { x: 50.6, y: 26.5, t: "The conduction electron", d: "When heated or lit, the electron gains energy, leaves the bond and becomes free. In a field it moves against the vector E.", k: ["el"] },
        { x: 59.5, y: 39.7, t: "The hole", d: "The abandoned bond has a positive charge. A neighbouring electron can move into it, and the hole moves the opposite way, that is, along the field.", k: ["gol"] },
        { x: 85.6, y: 86.0, t: "The electric field", d: "In a field the holes move along E and the conduction electrons the opposite way.", k: ["e"] }
      ] },
    { t: "def", real: true, titlu: "Intrinsic conduction", h: `<p>Semiconductors have two kinds of free carriers: <b>conduction electrons</b> and <b>holes</b>. In a pure crystal there are equal numbers of them.</p><p>The conduction of a pure semiconductor is called <b>intrinsic conduction</b>. Heating and light form more electron–hole pairs, so the resistivity decreases. When light frees electrons that stay inside the crystal, the <b>internal photoelectric effect</b> takes place.</p>` },
    { t: "p", real: true, h: `<b>c. Doped semiconductors. Extrinsic conduction.</b> The properties of a semiconductor change strongly if, at some sites of the lattice, silicon atoms are replaced by atoms of another valence, called <b>impurities</b>.` },
    { t: "fig", real: true, id: "foto-dopaj", foto: "img/t41-fond.webp", alt: "On the left a phosphorus atom gives up an electron; on the right a hole appears next to an indium atom", cap: "An n-type semiconductor (left) and a p-type one (right). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.6, y: 89.9, t: "n-type", d: "The silicon contains pentavalent atoms, for example phosphorus (P), arsenic or antimony.", k: ["pn"] },
        { x: 21.0, y: 37.0, t: "The donor atom", d: "Phosphorus uses four electrons for the bonds. The fifth electron is weakly bound and becomes free. The atom stays as a fixed positive ion.", k: ["donor"] },
        { x: 63.2, y: 89.9, t: "p-type", d: "The silicon contains trivalent atoms, for example indium (In), gallium or boron.", k: ["pp"] },
        { x: 71.9, y: 37.0, t: "The acceptor atom", d: "Indium lacks one electron for the fourth bond. It takes it from a neighbouring bond, and a hole appears there. The atom becomes a fixed negative ion.", k: ["acc"] }
      ] },
    { t: "def", real: true, titlu: "n-type and p-type semiconductors", h: `<p>Pentavalent atoms are called <b>donors</b>. A semiconductor with donors is <b>n-type</b>: the conduction electrons are the <b>majority carriers</b> and the holes are the <b>minority carriers</b>.</p><p>Trivalent atoms are called <b>acceptors</b>. A semiconductor with acceptors is <b>p-type</b>: the holes are the majority carriers and the electrons the minority ones.</p><p>Conduction due to impurities is called <b>extrinsic conduction</b>. The difference between the concentrations of majority and minority carriers equals the concentration of impurity atoms.</p>` },
    { t: "p", real: true, h: `<b>d. The p–n junction. The semiconductor diode.</b> If a p-type region is brought into contact with an n-type one, electrons from the n side diffuse into the p side and fill the holes: the electron–hole pair disappears and the bond is restored. This process is called <b>recombination</b>. The p side becomes negatively charged and the n side positively, and the field that appears at the contact stops the diffusion. Near the contact a layer poor in carriers remains, called the <b>depletion layer</b>. The transition region between the two sides is called the <b>p–n junction</b>.` },
    { t: "fig", real: true, id: "foto-jonctiune", foto: "img/t41-fond.webp", alt: "The p–n junction in the forward and reverse directions, the characteristic and the symbol of the diode", cap: "The p–n junction: a) in the forward direction; b) in the reverse direction. On the right, the current–voltage characteristic and the symbol of the diode. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 4.2, y: 7.9, t: "Forward direction", d: "The p side is connected to the positive terminal. The majority carriers move towards the contact, the depletion layer narrows and current flows.", k: ["dir"] },
        { x: 4.2, y: 55.6, t: "Reverse direction", d: "The p side is connected to the negative terminal. The majority carriers are pulled away from the contact, the depletion layer widens and there is almost no current.", k: ["inv"] },
        { x: 29.0, y: 57.4, t: "The depletion layer", d: "The region around the contact, poor in charge carriers; its width depends on the applied voltage.", k: ["baraj"] },
        { x: 84.1, y: 33.1, t: "The diode characteristic", d: "At forward voltages the current rises quickly; at reverse voltages it is almost zero. Ohm's law does not hold.", k: ["graf"] },
        { x: 67.0, y: 81.0, t: "The diode symbol", d: "The arrow shows the direction in which current passes through the diode.", k: ["simb"] }
      ] },
    { t: "def", real: true, titlu: "The semiconductor diode", h: `<p>The p–n junction lets current through <b>in one direction only</b>: it rectifies and is called a <b>semiconductor diode</b>.</p><p>Four diodes joined in a bridge turn alternating current into current of one direction through the load (a rectifier).</p>` },
    { t: "fig", real: true, id: "foto-dioda62", foto: "img/t62-dioda.webp", alt: "A black cylindrical diode with a silver ring and the diode symbol below it", cap: "A rectifier diode and its symbol (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 39.7, t: "The ring", d: "It marks the end joined to the n part. It is called the cathode.", k: ["c"] },
        { x: 47.6, y: 50.3, t: "The body", d: "Inside is a small piece of silicon with a p–n junction.", k: ["b"] },
        { x: 50.0, y: 66.1, t: "The symbol", d: "The line at the tip of the triangle corresponds to the ring on the body.", k: ["s"] },
        { x: 31.2, y: 27.2, t: "The direction of the current", d: "The current passes only from the p part to the n part.", k: ["i"] }
      ] },
    { t: "fig", real: true, id: "foto-punte", foto: "img/t41-fond.webp", alt: "A diagram with four diodes in a rhombus, an alternating current source and a load; two graphs on the right", cap: "The bridge rectifier: four diodes. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.2, y: 58.2, t: "The source", d: "The sign of its voltage keeps changing.", k: ["ac"] },
        { x: 49.1, y: 30.4, t: "The diodes", d: "At every moment two opposite diodes conduct. When the sign of the voltage changes, the other two conduct.", k: ["d"] },
        { x: 38.7, y: 39.7, t: "The load", d: "The current always passes through it in the same direction, from + to −.", k: ["r"] },
        { x: 83.3, y: 11.9, t: "The input voltage", d: "It is alternating: now positive, now negative.", k: ["g1"] },
        { x: 83.3, y: 58.2, t: "The current through the load", d: "It has a single direction but it pulsates. In chargers a capacitor smooths it.", k: ["g2"] }
      ] },
    { t: "sim", real: true, nume: "dioda" },
    { t: "ext", titlu: "For the curious", h: "A diode is made from a plate of n-type silicon or germanium with indium melted onto one face. The indium atoms enter the plate by diffusion and turn one region into a p-type semiconductor. The junction obtained this way is sealed in a metal or plastic case." },
    { t: "fig", id: "foto-incarcator", foto: "img/t62-incarcator.webp", alt: "A small charger board with diodes, capacitors, a yellow transformer and a USB socket", cap: "An opened phone charger (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 58.2, t: "The diodes", d: "They turn the alternating current of the mains into current of a single direction.", k: ["d"] },
        { x: 52.1, y: 45.0, t: "The capacitor", d: "It smooths the current, which pulsates after the diodes.", k: ["c"] },
        { x: 59.5, y: 52.9, t: "The transformer", d: "It lowers the voltage and separates the phone from the mains.", k: ["t"] },
        { x: 71.4, y: 68.8, t: "The USB socket", d: "Here there are 5&nbsp;V. Do not open chargers: the capacitor can stay charged to hundreds of volts!", k: ["u"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: semiconductors around us</b> <table class="tab"><tr><th>Device</th><th>Where we find it</th><th>What it does</th></tr><tr><td>Thermistor</td><td>an electronic thermometer, a phone battery</td><td>it senses the temperature; the phone stops charging if the battery gets hot</td></tr><tr><td>Photoresistor</td><td>garden lamps, street lights</td><td>it switches the light on in the evening</td></tr><tr><td>Diode</td><td>a phone charger</td><td>it lets the current pass one way only</td></tr><tr><td>LED</td><td>bulbs, screens, traffic lights</td><td>it turns electrical energy into light</td></tr><tr><td>Solar panel</td><td>house roof, pocket calculator</td><td>turns light into electrical energy</td></tr><tr><td>Processor</td><td>phone, computer</td><td>billions of very small semiconductor elements process information</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the electronic thermometer", enunt: `In an electronic thermometer the thermistor is connected in series with a 10&nbsp;kΩ resistor to a 3&nbsp;V battery. At 25&nbsp;°C the thermistor has 10&nbsp;kΩ, and at 37&nbsp;°C it has 6&nbsp;kΩ. What is the voltage across the thermistor in each case?`,
      seDa: [`${q("Rr")} = 10&nbsp;kΩ`, `<i>R</i><sub>1</sub> = 10&nbsp;kΩ; <i>R</i><sub>2</sub> = 6&nbsp;kΩ`, `${q("U")} = 3&nbsp;V`], si: [`${q("Rr")} = <i>R</i><sub>1</sub> = 10<sup>4</sup>&nbsp;Ω`, `<i>R</i><sub>2</sub> = 6·10<sup>3</sup>&nbsp;Ω`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`${q("U")}`, `${q("Rr")} + <i>R</i><sub>1</sub>`)} = ${fr(`3&nbsp;V`, `2·10<sup>4</sup>&nbsp;Ω`)} = 1.5·10<sup>−4</sup>&nbsp;A; <i>U</i><sub>1</sub> = <i>I</i><sub>1</sub><i>R</i><sub>1</sub> = 1.5&nbsp;V`, `<i>I</i><sub>2</sub> = ${fr(`3&nbsp;V`, `1.6·10<sup>4</sup>&nbsp;Ω`)} = 1.875·10<sup>−4</sup>&nbsp;A; <i>U</i><sub>2</sub> = <i>I</i><sub>2</sub><i>R</i><sub>2</sub> ≈ 1.13&nbsp;V`, `The device measures the voltage and works out the temperature from it.`], r: `<i>U</i><sub>1</sub> = 1.5&nbsp;V; <i>U</i><sub>2</sub> ≈ 1.13&nbsp;V` },
    { t: "fig", real: true, id: "foto-led", foto: "img/t62-led.webp", alt: "A transparent red LED in which the chip, the metal cup and the thin gold wire can be seen", cap: "A close-up of an LED (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51.5, y: 50.9, t: "The chip", d: "The p–n junction is here. When electrons fill holes, the energy released comes out as light.", k: ["c"] },
        { x: 43.5, y: 35.7, t: "The gold wire", d: "Thinner than a hair, it joins the chip to the other electrode.", k: ["f"] },
        { x: 57.7, y: 19.8, t: "The case", d: "The transparent resin protects the chip and gathers the light like a lens.", k: ["l"] },
        { x: 45.5, y: 84.7, t: "The legs", d: "An LED is a diode: it glows only if plus is connected to the p part. On a new LED this leg is longer.", k: ["p"] }
      ] },
    { t: "exemplu", real: true, titlu: "Solved problem: the resistor of an LED", enunt: `An LED works at a voltage of 2&nbsp;V and a current of 15&nbsp;mA. You want to power it from a 5&nbsp;V USB port. What resistor must be connected in series with it?`,
      seDa: [`${q("U")} = 5&nbsp;V`, `<i>U</i><sub>1</sub> = 2&nbsp;V`, `${q("I")} = 15&nbsp;mA`], si: [`${q("I")} = 0.015&nbsp;A`],
      pasi: [`The voltage left across the resistor: <i>U</i><sub>2</sub> = ${q("U")} − <i>U</i><sub>1</sub> = 5&nbsp;V − 2&nbsp;V = 3&nbsp;V`, `${q("Rr")} = ${fr(`<i>U</i><sub>2</sub>`, `${q("I")}`)} = ${fr(`3&nbsp;V`, `0.015&nbsp;A`)} = 200&nbsp;Ω`, `Without the resistor the current would rise greatly and the LED would burn out.`], r: `${q("Rr")} = 200&nbsp;Ω` },
    { t: "exemplu", titlu: "Solved problem: the lamp that switches itself on", enunt: `In a garden lamp a photoresistor is connected in series with a 10&nbsp;kΩ resistor to a 5&nbsp;V source. The lamp switches on when the voltage on the photoresistor reaches 3&nbsp;V. What is the voltage on it in daytime, when it has 2&nbsp;kΩ? At what resistance of the photoresistor does the lamp switch on?`,
      seDa: [`<i>R</i> = 10&nbsp;kΩ`, `<i>R</i><sub>1</sub> = 2&nbsp;kΩ`, `<i>U</i> = 5&nbsp;V`, `<i>U</i><sub>2</sub> = 3&nbsp;V`], si: [`<i>R</i> = 10<sup>4</sup>&nbsp;Ω`, `<i>R</i><sub>1</sub> = 2·10<sup>3</sup>&nbsp;Ω`],
      pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>U</i>`, `<i>R</i> + <i>R</i><sub>1</sub>`)} = ${fr(`5`, `1.2·10<sup>4</sup>`)}&nbsp;A ≈ 4.2·10<sup>−4</sup>&nbsp;A`, `<i>U</i><sub>1</sub> = <i>I</i><sub>1</sub><i>R</i><sub>1</sub> ≈ 0.83&nbsp;V`, `In the evening the voltage left on the resistor is <i>U</i> − <i>U</i><sub>2</sub> = 2&nbsp;V, so <i>I</i><sub>2</sub> = ${fr(`2`, `10<sup>4</sup>`)}&nbsp;A = 2·10<sup>−4</sup>&nbsp;A.`, `<i>R</i><sub>2</sub> = ${fr(`<i>U</i><sub>2</sub>`, `<i>I</i><sub>2</sub>`)} = ${fr(`3`, `2·10<sup>−4</sup>`)}&nbsp;Ω = 1.5·10<sup>4</sup>&nbsp;Ω`], r: `<i>U</i><sub>1</sub> ≈ 0.83&nbsp;V; <i>R</i><sub>2</sub> = 15&nbsp;kΩ` },
    { t: "exemplu", titlu: "Solved problem: what senses a fever better", enunt: `When the temperature rises from 37&nbsp;°C to 39&nbsp;°C, the resistance of a thermistor falls from 6&nbsp;kΩ to 5.5&nbsp;kΩ and that of a platinum wire rises from 114.4&nbsp;Ω to 115.2&nbsp;Ω. By what percentage does each resistance change? Which element is better for a medical thermometer?`,
      seDa: [`<i>R</i><sub>1</sub> = 6&nbsp;kΩ; <i>R</i><sub>2</sub> = 5.5&nbsp;kΩ`, `<i>R</i><sub>3</sub> = 114.4&nbsp;Ω; <i>R</i><sub>4</sub> = 115.2&nbsp;Ω`], si: [`<i>R</i><sub>1</sub> = 6000&nbsp;Ω`, `<i>R</i><sub>2</sub> = 5500&nbsp;Ω`],
      pasi: [`${fr(`<i>R</i><sub>1</sub> − <i>R</i><sub>2</sub>`, `<i>R</i><sub>1</sub>`)} = ${fr(`500`, `6000`)} ≈ 0.083 = 8.3&nbsp;%`, `${fr(`<i>R</i><sub>4</sub> − <i>R</i><sub>3</sub>`, `<i>R</i><sub>3</sub>`)} = ${fr(`0.8`, `114.4`)} ≈ 0.007 = 0.7&nbsp;%`, `The thermistor reacts about 12 times more strongly. Platinum is preferred where temperatures are high and great accuracy is needed.`], r: `the thermistor: 8.3&nbsp;% against 0.7&nbsp;%` },
    { t: "exemplu", real: true, titlu: "Solved problem: the LED strip in a car", enunt: `A strip of white LEDs is connected to a 12&nbsp;V battery. Each LED works at 3.2&nbsp;V and 20&nbsp;mA. How many LEDs can be joined in series and what resistor must be added?`,
      seDa: [`<i>U</i> = 12&nbsp;V`, `<i>U</i><sub>1</sub> = 3.2&nbsp;V`, `<i>I</i> = 20&nbsp;mA`], si: [`<i>I</i> = 0.02&nbsp;A`],
      pasi: [`12 : 3.2 = 3.75, so at most <i>n</i> = 3 LEDs are joined in series.`, `<i>U</i><sub>R</sub> = <i>U</i> − <i>n</i><i>U</i><sub>1</sub> = 12 − 9.6 = 2.4&nbsp;V`, `<i>R</i> = ${fr(`<i>U</i><sub>R</sub>`, `<i>I</i>`)} = ${fr(`2.4`, `0.02`)}&nbsp;Ω = 120&nbsp;Ω`, `A long strip has many such groups of three joined in parallel. That is why it can be cut only between groups.`], r: `3 LEDs and a 120&nbsp;Ω resistor` },
    { t: "exemplu", real: true, titlu: "Solved problem: how much the rectifier bridge loses", enunt: `In a rectifier bridge the current always passes through two diodes. The voltage on each is 0.7&nbsp;V. What voltage reaches the load if the input is 12&nbsp;V, and what power is lost in the diodes at 2&nbsp;A?`,
      seDa: [`<i>U</i> = 12&nbsp;V`, `<i>U</i><sub>d</sub> = 0.7&nbsp;V`, `<i>I</i> = 2&nbsp;A`], si: [`the data are in SI units`],
      pasi: [`<i>U</i><sub>1</sub> = <i>U</i> − 2<i>U</i><sub>d</sub> = 12 − 1.4 = 10.6&nbsp;V`, `<i>P</i> = 2<i>U</i><sub>d</sub><i>I</i> = 1.4 × 2&nbsp;W = 2.8&nbsp;W`, `This power heats the diodes, so at large currents they are fixed on metal heat sinks.`], r: `<i>U</i><sub>1</sub> = 10.6&nbsp;V; <i>P</i> = 2.8&nbsp;W` },
    { t: "ret", titlu: "Remember", h: `<p>Semiconductors have a resistivity between that of conductors and that of insulators; it decreases when heated and when lit. The thermistor and the photoresistor use these properties.</p><p>Science profile: the carriers are conduction electrons and holes; donors give n-type, acceptors p-type; the p–n junction (the diode) conducts current in one direction.</p>` },
    { t: "concepte", lista: ["semiconductors", "thermistor", "photoresistor", "conduction electrons", "hole", "intrinsic conduction", "donors", "acceptors", "majority carriers", "extrinsic conduction", "depletion layer", "p–n junction", "semiconductor diode"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Roughly between which values does the resistivity of semiconductors lie?", opt: ["Below 10⁻⁶ Ω·m", "Between 10⁻³ and 10⁷ Ω·m", "Above 10⁸ Ω·m", "It is zero"], c: 1, ex: "Semiconductors have a resistivity between that of conductors and insulators." },
    { id: "q2", tip: "af", text: "The resistivity of semiconductors increases when heated, as for metals.", c: false, ex: "False. When heated, the resistivity of a semiconductor decreases." },
    { id: "q3", tip: "unic", text: "Which device changes its resistance when lit?", opt: ["The thermistor", "The photoresistor", "The rheostat", "Constantan"], c: 1, ex: "The resistance of the photoresistor decreases as the light increases." },
    { id: "q4", tip: "mult", text: "Which substances are semiconductors?", opt: ["Silicon", "Germanium", "Copper", "Gallium arsenide"], c: [0, 1, 3], ex: "Copper is a metal, that is, a good conductor." },
    { id: "q5", tip: "unic", text: "Evening falls and it gets dark. What happens in the device that switches on street lighting automatically?", opt: ["The resistance of the photoresistor decreases", "The resistance of the photoresistor increases and the current through the electromagnet decreases", "The thermistor heats up", "The bulbs burn out"], c: 1, ex: "In the dark the resistance of the photoresistor increases, the electromagnet releases the strip and the lamp circuit closes." },
    { id: "q6", tip: "unic", real: true, text: "What are the free charge carriers in a pure semiconductor?", opt: ["Only electrons", "Only holes", "Conduction electrons and holes, in equal numbers", "Positive and negative ions"], c: 2, ex: "Each electron that leaves a bond leaves a hole behind." },
    { id: "q7", tip: "unic", real: true, text: "What is the valence of the impurity atoms in an n-type semiconductor made from silicon?", opt: ["3", "4", "5", "2"], c: 2, ex: "Pentavalent atoms (P, As, Sb) give up their fifth electron: they are donors." },
    { id: "q8", tip: "af", real: true, text: "In a p-type semiconductor the majority carriers are holes.", c: true, ex: "True: trivalent acceptors create holes." },
    { id: "q9", tip: "pot", real: true, text: "Match each term with its description.", st: ["Donor", "Acceptor", "Depletion layer", "Recombination"], dr: ["Disappearance of an electron–hole pair", "An impurity atom that gives up an electron", "A region near the contact poor in carriers", "An impurity atom that takes an electron"], c: [1, 3, 2, 0], ex: "Donors give up electrons, acceptors take electrons; recombination and the depletion layer appear at the p–n junction." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A thermistor has a resistance of 2&nbsp;kΩ at 20&nbsp;°C and of 500&nbsp;Ω at 60&nbsp;°C. The thermistor is connected to a 6&nbsp;V source. Determine the current at the two temperatures.",
      cer: [{ l: sb("I", "1"), u: "mA", v: 3 }, { l: sb("I", "2"), u: "mA", v: 12 }], indiciu: "Apply Ohm's law for each temperature.",
      rez: { seDa: [`${q("R1")} = 2&nbsp;kΩ`, `${q("R2")} = 500${O}`, `${q("U")} = 6&nbsp;V`], si: [`${q("R1")} = 2000${O}`], pasi: [`${sb("I", "1")} = ${fr(q("U"), q("R1"))} = ${fr("6", "2000")}&nbsp;A = 0.003&nbsp;A = 3&nbsp;mA`, `${sb("I", "2")} = ${fr(q("U"), q("R2"))} = ${fr("6", "500")}&nbsp;A = 0.012&nbsp;A = 12&nbsp;mA`], r: `${sb("I", "1")} = 3&nbsp;mA; ${sb("I", "2")} = 12&nbsp;mA (4 times larger)` } },
    { id: "p2", nivel: 1, text: "A photoresistor has a resistance of 100&nbsp;kΩ in the dark and of 2&nbsp;kΩ in bright light. It is connected to 10&nbsp;V. Determine the current in both cases and how many times the current increases when lit.",
      cer: [{ l: sb("I", "d"), u: "mA", v: 0.1 }, { l: sb("I", "l"), u: "mA", v: 5 }, { l: "n", u: "", v: 50 }], indiciu: "The ratio of the currents is the inverse ratio of the resistances.",
      rez: { seDa: [`${sb("R", "d")} = 100&nbsp;kΩ`, `${sb("R", "l")} = 2&nbsp;kΩ`, `${q("U")} = 10&nbsp;V`], si: [`${sb("R", "d")} = ${s("1", 5, "Ω")}; ${sb("R", "l")} = 2000${O}`], pasi: [`${sb("I", "d")} = ${fr("10", `10<sup>5</sup>`)}&nbsp;A = ${s("1", -4, "A")} = 0.1&nbsp;mA`, `${sb("I", "l")} = ${fr("10", "2000")}&nbsp;A = 0.005&nbsp;A = 5&nbsp;mA`, `n = ${fr(sb("I", "l"), sb("I", "d"))} = ${fr("5", "0.1")} = 50`], r: `${sb("I", "d")} = 0.1&nbsp;mA; ${sb("I", "l")} = 5&nbsp;mA; the current increases 50 times` } },
    { id: "p3", nivel: 2, text: "A thermistor is connected in series with a 1&nbsp;kΩ resistor to a 9&nbsp;V source. At temperature t₁ the thermistor has 2&nbsp;kΩ, and at t₂, 500&nbsp;Ω. Determine the voltage across the resistor in both cases.",
      cer: [{ l: sb("U", "1"), u: "V", v: 3 }, { l: sb("U", "2"), u: "V", v: 6 }], indiciu: "Calculate the current through the series connection, then U = IR.",
      rez: { seDa: [`${q("Rr")} = 1&nbsp;kΩ`, `${sb("R", "T1")} = 2&nbsp;kΩ`, `${sb("R", "T2")} = 500${O}`, `${q("U")} = 9&nbsp;V`], si: [`${q("Rr")} = 1000${O}; ${sb("R", "T1")} = 2000${O}`], pasi: [`${q("I1")} = ${fr("9", "1000 + 2000")}&nbsp;A = 3&nbsp;mA; ${sb("U", "1")} = 0.003 × 1000 = 3&nbsp;V`, `${q("I2")} = ${fr("9", "1000 + 500")}&nbsp;A = 6&nbsp;mA; ${sb("U", "2")} = 0.006 × 1000 = 6&nbsp;V`], r: `${sb("U", "1")} = 3&nbsp;V; ${sb("U", "2")} = 6&nbsp;V: the temperature can be found from the voltage across the resistor` } },
    { id: "p4", nivel: 2, real: true, text: `In pure silicon at room temperature the concentration of conduction electrons is ${s("1.5", 16, "m⁻³")}. Phosphorus atoms are added to the crystal with a concentration of 10²¹&nbsp;m⁻³. About how many times does the concentration of conduction electrons increase? What type of semiconductor is obtained?`,
      cer: [{ l: "N", u: U(4, ""), v: 6.667 }], indiciu: "Each phosphorus atom gives up one electron; their concentration is much larger than the intrinsic one.",
      rez: { seDa: [`${sb("n", "i")} = ${s("1.5", 16, "m⁻³")}`, `${sb("n", "P")} = 10<sup>21</sup>&nbsp;m⁻³`], si: ["the data are in SI"], pasi: ["Each donor gives up one electron, so n ≈ 10²¹ m⁻³ (the intrinsic contribution is negligible).", `N = ${fr("10<sup>21</sup>", `1.5${p10(16)}`)} ≈ ${s("6.7", 4)}`], r: `About ${s("6.7", 4)} times; an n-type semiconductor` } },
    { id: "p5", nivel: 2, real: true, text: "At a forward voltage of 0.7&nbsp;V a current of 20&nbsp;mA passes through a diode, and at a reverse voltage of 10&nbsp;V, a current of 1&nbsp;μA. Determine the resistance of the diode in both directions and their ratio.",
      cer: [{ l: sb("R", "d"), u: "Ω", v: 35 }, { l: sb("R", "i"), u: U(7, "Ω"), v: 1 }, { l: "n", u: U(5, ""), v: 2.857 }], indiciu: "R = U/I for each direction.",
      rez: { seDa: [`${sb("U", "d")} = 0.7&nbsp;V; ${sb("I", "d")} = 20&nbsp;mA`, `${sb("U", "i")} = 10&nbsp;V; ${sb("I", "i")} = 1&nbsp;μA`], si: [`${sb("I", "d")} = 0.02&nbsp;A; ${sb("I", "i")} = ${s("1", -6, "A")}`], pasi: [`${sb("R", "d")} = ${fr("0.7", "0.02")}${O} = 35${O}`, `${sb("R", "i")} = ${fr("10", `10<sup>−6</sup>`)}${O} = ${s("1", 7, "Ω")}`, `n = ${fr(sb("R", "i"), sb("R", "d"))} = ${fr(`10<sup>7</sup>`, "35")} ≈ ${s("2.9", 5)}`], r: `${sb("R", "d")} = 35${O}; ${sb("R", "i")} = 10<sup>7</sup>${O}; in the reverse direction the resistance is about ${s("2.9", 5)} times larger` } },
    { id: "p6", nivel: 3, text: "An electromagnet pulls its strip and switches off an incubator's heater when the current through it reaches 15&nbsp;mA. The electromagnet's coil has 300&nbsp;Ω and is connected in series with a thermistor to a 12&nbsp;V source. The thermistor has 1200&nbsp;Ω at 20&nbsp;°C, 500&nbsp;Ω at 30&nbsp;°C and 300&nbsp;Ω at 40&nbsp;°C. What current flows at 20&nbsp;°C and at what temperature does the heater switch off?",
      cer: [{ l: q("I"), u: "mA", v: 8 }, { l: sb("R", "T"), u: "Ω", v: 500 }], indiciu: "The total resistance at which the current reaches 15 mA is R = U/I.",
      rez: { seDa: [`${sb("R", "b")} = 300${O}`, `${q("U")} = 12&nbsp;V`, `${sb("I", "min")} = 15&nbsp;mA`], si: [`${sb("I", "min")} = 0.015&nbsp;A`], pasi: [`At 20&nbsp;°C: ${q("I")} = ${fr("12", "300 + 1200")}&nbsp;A = 0.008&nbsp;A = 8&nbsp;mA: the strip is not pulled and the heater works`, `The current reaches 15&nbsp;mA when the total resistance is ${fr("12", "0.015")}${O} = 800${O}, that is ${sb("R", "T")} = 800 − 300 = 500${O}`, `The thermistor has 500${O} at 30&nbsp;°C`], r: `${q("I")} = 8&nbsp;mA at 20&nbsp;°C; the heater switches off at 30&nbsp;°C (${sb("R", "T")} = 500${O})` } }
  ]
};

/* ===================== 6.3 ===================== */
T["6-3"] = {
  intro: "Table salt and distilled water do not conduct current, but salt solution does. You will find out why, what carries charge through solutions and how current is used to obtain aluminium, purify copper or coat an object with a thin layer of nickel or gold.",
  invata: [
    { t: "p", h: `<b>a. Electrolytic dissociation.</b> Substances (salts, acids, bases) whose solutions in water or other liquids conduct electric current are called <b>electrolytes</b>. Some molten substances are electrolytes too. In the NaCl molecule the sodium atom gives an electron to the chlorine atom: the ions Na⁺ and Cl⁻ are formed. In water, interaction with the water molecules weakens the bond between the ions, and thermal motion splits the molecules into ions.` },
    { t: "fig", id: "foto-sare63", foto: "img/t63-sare.webp", alt: "Cubic salt crystals falling into a glass of water and dissolving", cap: "Salt dissolves in water (illustrative image, the ions are drawn greatly enlarged). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 14.6, t: "The salt crystal", d: "It is made of Na⁺ and Cl⁻ ions in a regular order, strongly bound to one another. When dry, it does not conduct current.", k: ["c"] },
        { x: 46.1, y: 79.4, t: "Dissolving", d: "Water molecules pull ions off the surface of the crystal. The fine streaks in the picture are a more concentrated solution.", k: ["d"] },
        { x: 79.3, y: 74.1, t: "The free ions", d: "In the solution the ions move randomly. If an electric field appears, they form the current.", k: ["i"] }
      ] },
    { t: "def", titlu: "Electrolytic dissociation", h: `<p><b>Electrolytic dissociation</b> is the splitting of the molecules of a dissolved substance into ions of opposite signs.</p><p>The reverse process, the joining of ions of opposite signs into neutral molecules, is called <b>recombination</b>. Under unchanged conditions a <b>dynamic equilibrium</b> is set up between the two processes, and the ion concentration is constant. When heated, the equilibrium is reached at a higher ion concentration.</p>` },
    { t: "p", h: `So the free charge carriers in electrolytes are <b>positive and negative ions</b>: electrolytes have <b>ionic conduction</b>. Unlike in metals and semiconductors, here the ions carry, besides charge, <b>matter</b> as well.` },
    { t: "fig", id: "foto-baia63", foto: "img/t63-cuva.webp", alt: "A glass tank with a solution, a copper anode and a steel cathode connected to a source; the ions move to the electrodes", cap: "The electrolytic bath: the ions move towards the electrodes. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 74.4, y: 78.0, t: "The electrolyte", d: "The solution contains ions of both signs, which move randomly when there is no field.", k: ["sol"] },
        { x: 50.0, y: 11.1, t: "The source", d: "The source creates the electric field between the electrodes and keeps the current going.", k: ["sursa"] },
        { x: 33.3, y: 39.7, t: "The anode", d: "The electrode connected to the positive terminal of the source. Negative ions that reach it give electrons to the outer circuit.", k: ["anod"] },
        { x: 66.7, y: 39.7, t: "The cathode", d: "The electrode connected to the negative terminal. Positive ions that reach it receive electrons and become neutral atoms, which are deposited on the cathode.", k: ["catod"] },
        { x: 60.0, y: 50.9, t: "Cations", d: "Positive ions move towards the cathode, so they are called cations.", k: ["cat"] },
        { x: 40.0, y: 43.7, t: "Anions", d: "Negative ions move towards the anode, so they are called anions.", k: ["an"] }
      ] },
    { t: "def", titlu: "Electrolysis", h: `<p>A vessel with an electrolyte and two electrodes is called an <b>electrolytic bath</b> (electrolyser). The electrode connected to the positive terminal is the <b>anode</b>, the one connected to the negative terminal is the <b>cathode</b>. Positive ions go to the cathode (<b>cations</b>) and negative ions to the anode (<b>anions</b>).</p><p><b>Electrolysis</b> is the set of electrochemical processes that take place at the electrodes when current passes through an electrolyte. The substances formed are deposited on the electrodes, stay in the solution or are given off as gas.</p>` },
    { t: "sim", nume: "electroliza" },
    { t: "stop", q: "What is deposited on the cathode in the electrolysis of copper sulfate solution (CuSO₄)?",
      opt: ["Sulfur", "Copper", "Oxygen", "Nothing"], c: 1,
      ex: "The positive ions Cu²⁺ go to the cathode, each receive two electrons and are deposited as copper atoms.",
      indiciu: "Positive ions go to the cathode. Which ion of copper sulfate is positive?" },
    { t: "fig", id: "foto-cheie63", foto: "img/t63-cheie.webp", alt: "A steel key and a copper plate in a beaker of blue solution; the lower part of the key is covered with copper", cap: "Copper-plating a steel key (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 74.1, t: "The key: the cathode", d: "It is connected to the negative terminal. The part in the solution becomes covered with copper.", k: ["c"] },
        { x: 58.8, y: 62.2, t: "The copper plate: the anode", d: "It dissolves slowly and sends Cu²⁺ ions into the solution, so the solution stays blue.", k: ["a"] },
        { x: 55.1, y: 46.6, t: "The copper ions", d: "They move to the key, receive two electrons each and become atoms.", k: ["i"] }
      ] },
    { t: "p", h: `<b>b. Uses of electrolysis.</b> <b>Electrometallurgy</b> obtains metals from ores: aluminium is obtained by electrolysis of molten bauxite between graphite anodes and the bottom of the bath, which is the cathode; sodium, magnesium and beryllium are obtained the same way. <b>Electrolytic refining</b> purifies metals: the anode is impure copper, the cathode pure copper and the solution CuSO₄. The Cu²⁺ ions are deposited on the cathode, the SO₄²⁻ ions dissolve the copper of the anode, and the impurities fall to the bottom of the bath.` },
    { t: "fig", id: "foto-aluminiu63", foto: "img/t63-aluminiu.webp", alt: "A long hall with electrolysis cells; the orange melt can be seen in one of them", cap: "Obtaining aluminium (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.3, y: 83.3, t: "The melt", d: "Aluminium oxide, obtained from bauxite, is dissolved in a molten salt, cryolite, at about 960&nbsp;°C. The liquid aluminium gathers at the bottom, which is the cathode.", k: ["t"] },
        { x: 51.3, y: 41.0, t: "The thick bars", d: "They bring a current of hundreds of thousands of amperes.", k: ["b"] },
        { x: 40.6, y: 63.5, t: "The anodes", d: "They are made of graphite and enter the melt from above. They are gradually used up and must be replaced.", k: ["a"] },
        { x: 81.8, y: 43.7, t: "The row of cells", d: "The cells are connected in series: the same current passes through all of them.", k: ["r"] }
      ] },
    { t: "fig", id: "foto-rafinare63", foto: "img/t63-rafinare.webp", alt: "A row of large copper plates lifted by a crane above tanks of blue solution", cap: "Electrolytic refining of copper (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 36.8, y: 51.6, t: "The cathodes", d: "Copper plates about 99.99&nbsp;% pure. Electric cables are made from them.", k: ["c"] },
        { x: 56.5, y: 79.4, t: "The solution", d: "It contains copper sulfate and sulfuric acid.", k: ["s"] },
        { x: 67.0, y: 91.3, t: "The tanks", d: "In each one anodes of impure copper alternate with cathodes. Gold and silver are extracted from the impurities that fall to the bottom.", k: ["a"] }
      ] },
    { t: "def", titlu: "Electroplating and electroforming", h: `<p><b>Electroplating</b> is coating objects with a thin layer of a metal that does not corrode and makes them look better: nickel, chrome, silver or gold plating. The object is the cathode, and the anode is made of the metal being deposited.</p><p><b>Electroforming</b> is making metal copies of objects by electrolysis: a wax model coated with graphite is the cathode; the deposited layer of metal forms a mould.</p>` },
    { t: "fig", id: "foto-galvano63", foto: "img/t63-galvano.webp", alt: "A chrome tap, a gold-plated ring, a silver-plated spoon and a nickel-plated key", cap: "Objects coated by electrolysis (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 47.6, t: "Chromium plating", d: "A very thin layer of chromium over nickel: hard, shiny and free of corrosion.", k: ["cr"] },
        { x: 49.6, y: 52.9, t: "Gold plating", d: "The gold layer can be thinner than a micrometre. Electrical contacts are gold-plated in the same way because gold does not oxidise.", k: ["au"] },
        { x: 69.2, y: 31.7, t: "Silver plating", d: "It gives the spoon the look of silver. In time the layer can wear off.", k: ["ag"] },
        { x: 82.6, y: 48.9, t: "Nickel plating", d: "Nickel protects against rust but can cause allergies in long contact with the skin.", k: ["ni"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: the ions deposited on the cathode", enunt: "A current of 2&nbsp;A passes through a bath of CuSO₄ solution for 10&nbsp;min. How many Cu²⁺ ions have been deposited on the cathode?",
      seDa: [`${q("I")} = 2&nbsp;A`, `${q("t")} = 10&nbsp;min`, `${q("val")} = 2`, `${q("e")} = ${EL}`], si: [`${q("t")} = 600&nbsp;s`],
      pasi: [`Charge carried: ${q("q")} = ${q("I")}${q("t")} = 2 × 600&nbsp;C = 1200&nbsp;C`, `Each ion has the charge 2e, so N = ${fr(q("q"), `2${q("e")}`)} = ${fr("1200", `3.2${p10(-19)}`)} = ${s("3.75", 21)}`], r: `N = ${s("3.75", 21)} ions` },
    { t: "ext", titlu: "For the curious", h: "The electrolysis of water was observed in 1800 by Anthony Carlisle and William Nicholson, a few weeks after Alessandro Volta built the first electric battery. The quantitative laws of electrolysis were found by Michael Faraday in 1833 (topic 6.8)." },
    { t: "fig", id: "foto-acumulator63", foto: "img/t63-acumulator.webp", alt: "A flat silvery battery next to an open phone", cap: "A phone battery (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 33.5, y: 48.9, t: "The battery", d: "Inside are very thin sheets of electrodes with an electrolyte containing lithium ions between them. When discharging, the ions move one way; when charging, they return.", k: ["e"] },
        { x: 32.7, y: 19.8, t: "The contact strip", d: "It also carries a small circuit that stops the charging in time.", k: ["b"] },
        { x: 62.5, y: 52.9, t: "Its place in the phone", d: "Do not bend, pierce or heat a lithium battery: the electrolyte can catch fire.", k: ["t"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: electrolytes and metal coatings</b> <table class="tab"><tr><th>Where</th><th>Electrolyte or coating</th><th>Why it matters</th></tr><tr><td>Bathroom tap</td><td>chromium over nickel</td><td>it shines and does not corrode</td></tr><tr><td>Food can</td><td>steel coated with tin</td><td>the food does not touch the steel</td></tr><tr><td>Phone battery</td><td>a liquid with lithium ions</td><td>the ions move from one electrode to the other when charging and discharging</td></tr><tr><td>Tap water</td><td>dissolved salts</td><td>it conducts current: do not use electrical devices with wet hands</td></tr><tr><td>Human body</td><td>salt solutions in the blood and cells</td><td>this is why electric current is dangerous, but also why an electrocardiogram can be recorded</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: silver-plating a spoon", enunt: `A spoon is silver-plated at a current of 0.5&nbsp;A for 32&nbsp;min. Each Ag⁺ ion receives one electron at the cathode. How many silver atoms are deposited and what is the mass of the layer? The mass of a silver atom is 1.79·10<sup>−25</sup>&nbsp;kg.`,
      seDa: [`<i>I</i> = 0.5&nbsp;A`, `<i>t</i> = 32&nbsp;min`, `<i>m</i><sub>0</sub> = 1.79·10<sup>−25</sup>&nbsp;kg`], si: [`<i>t</i> = 1920&nbsp;s`],
      pasi: [`<i>q</i> = <i>I</i><i>t</i> = 0.5 × 1920&nbsp;C = 960&nbsp;C`, `<i>N</i> = ${fr(`<i>q</i>`, `<i>e</i>`)} = ${fr(`960`, `1.6·10<sup>−19</sup>`)} = 6·10<sup>21</sup>`, `<i>m</i> = <i>N</i><i>m</i><sub>0</sub> = 6·10<sup>21</sup> × 1.79·10<sup>−25</sup>&nbsp;kg ≈ 1.07·10<sup>−3</sup>&nbsp;kg`], r: `<i>N</i> = 6·10<sup>21</sup>; <i>m</i> ≈ 1.07&nbsp;g` },
    { t: "exemplu", titlu: "Solved problem: why we recycle aluminium cans", enunt: `To obtain aluminium the cell works at 4.5&nbsp;V and each Al³⁺ ion receives three electrons. One kilogram of aluminium contains 2.23·10<sup>25</sup> atoms. How much electrical energy is used for 1&nbsp;kg of aluminium? How long could it light a 10&nbsp;W LED bulb?`,
      seDa: [`<i>U</i> = 4.5&nbsp;V`, `<i>N</i> = 2.23·10<sup>25</sup>`, `<i>n</i> = 3`, `<i>P</i> = 10&nbsp;W`], si: [`the data are in SI units`],
      pasi: [`<i>q</i> = <i>N</i><i>n</i><i>e</i> = 2.23·10<sup>25</sup> × 3 × 1.6·10<sup>−19</sup>&nbsp;C ≈ 1.07·10<sup>7</sup>&nbsp;C`, `<i>W</i> = <i>q</i><i>U</i> ≈ 1.07·10<sup>7</sup> × 4.5&nbsp;J ≈ 4.8·10<sup>7</sup>&nbsp;J`, `<i>t</i> = ${fr(`<i>W</i>`, `<i>P</i>`)} = ${fr(`4.8·10<sup>7</sup>`, `10`)}&nbsp;s = 4.8·10<sup>6</sup>&nbsp;s`, `That is about 13&nbsp;kWh: the bulb would shine for almost 56 days. Melting old cans needs about 20 times less energy.`], r: `<i>W</i> ≈ 4.8·10<sup>7</sup>&nbsp;J; about 56 days` },
    { t: "exemplu", titlu: "Solved problem: the ions in a phone battery", enunt: `A phone battery is marked 4000&nbsp;mA·h. What charge passes through it during a full charge and how many Li⁺ ions move from one electrode to the other? How long does it take to charge at a constant current of 2&nbsp;A?`,
      seDa: [`<i>q</i> = 4000&nbsp;mA·h`, `<i>I</i> = 2&nbsp;A`], si: [`<i>q</i> = 4 × 3600&nbsp;C = 14&nbsp;400&nbsp;C`],
      pasi: [`<i>N</i> = ${fr(`<i>q</i>`, `<i>e</i>`)} = ${fr(`14&nbsp;400`, `1.6·10<sup>−19</sup>`)} = 9·10<sup>22</sup>`, `<i>t</i> = ${fr(`<i>q</i>`, `<i>I</i>`)} = ${fr(`14&nbsp;400`, `2`)}&nbsp;s = 7200&nbsp;s`, `In reality it takes longer, because towards the end the phone lowers the current to protect the battery.`], r: `<i>q</i> = 14&nbsp;400&nbsp;C; <i>N</i> = 9·10<sup>22</sup>; <i>t</i> = 2&nbsp;h` },
    { t: "ret", titlu: "Remember", h: `<p>In electrolytes the charge carriers are ions formed by electrolytic dissociation; the current also carries matter.</p><p>Cations go to the cathode (−), anions to the anode (+). Electrolysis is used to obtain and purify metals, in electroplating and in electroforming.</p>` },
    { t: "marimi", lista: ["I", "q", "t", "e", "val"] },
    { t: "concepte", lista: ["electrolytes", "electrolytic dissociation", "recombination", "ionic conduction", "electrolytic bath", "anode", "cathode", "electrolysis", "electrolytic refining", "electroplating", "electroforming"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What are the free charge carriers in electrolytes?", opt: ["Free electrons", "Positive and negative ions", "Holes", "Neutral molecules"], c: 1, ex: "In electrolytic dissociation the molecules split into ions of opposite signs." },
    { id: "q2", tip: "af", text: "Electrolytic dissociation happens only when current passes through the solution.", c: false, ex: "False. Dissociation happens on dissolving, because of interaction with the water molecules and thermal motion." },
    { id: "q3", tip: "unic", text: "Towards which electrode do positive ions move?", opt: ["Towards the anode", "Towards the cathode", "They stay in place", "Towards the bottom of the bath"], c: 1, ex: "The cathode is connected to the negative terminal and attracts the positive ions (cations)." },
    { id: "q4", tip: "af", text: "Current through electrolytes is accompanied by the transport of matter.", c: true, ex: "True: the ions carry both charge and their mass." },
    { id: "q5", tip: "unic", text: "What happens to the ion concentration in an electrolyte when heated?", opt: ["It decreases", "It increases", "It does not change", "It becomes zero"], c: 1, ex: "Thermal motion becomes more intense, and the balance between dissociation and recombination is reached at a higher concentration." },
    { id: "q6", tip: "unic", text: "When nickel plating a part, the part is connected as the", opt: ["anode", "cathode", "not connected to the source", "either way"], c: 1, ex: "The metal is deposited on the cathode, so the object being coated is the cathode." },
    { id: "q7", tip: "mult", text: "Where is electrolysis used?", opt: ["To obtain aluminium", "To purify copper", "To chrome-plate parts", "To heat water"], c: [0, 1, 2], ex: "Electrometallurgy, electrolytic refining and electroplating are uses of electrolysis." },
    { id: "q8", tip: "comp", text: "A current of 0.5&nbsp;A passes through an electrolytic bath for 4&nbsp;min. The charge carried is q = ___ C.", num: true, c: [120], ex: "q = It = 0.5 × 240 = 120 C." },
    { id: "q9", tip: "pot", text: "Match each process with its description.", st: ["Electroplating", "Electroforming", "Electrolytic refining", "Electrometallurgy"], dr: ["Obtaining metals from ores", "Metal copies of objects", "Purifying metals", "Coating objects with a layer of metal"], c: [3, 1, 2, 0], ex: "All four are uses of electrolysis." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A battery is charged at a voltage of 6&nbsp;V with a current of 1.5&nbsp;A for 2&nbsp;h. How much electrical energy is used?",
      cer: [{ l: "W", u: "kJ", v: 64.8 }], indiciu: "W = UIt; convert the hours into seconds.",
      rez: { seDa: [`${q("U")} = 6&nbsp;V`, `${q("I")} = 1.5&nbsp;A`, `${q("t")} = 2&nbsp;h`], si: [`${q("t")} = 7200&nbsp;s`], pasi: [`W = ${q("U")}${q("I")}${q("t")} = 6 × 1.5 × 7200&nbsp;J = 64&nbsp;800&nbsp;J = 64.8&nbsp;kJ`], r: "W = 64.8 kJ (0.018 kW·h)" } },
    { id: "p2", nivel: 1, text: "A current of 2&nbsp;A passes through the solution in an electrolytic bath for 10&nbsp;min. Determine the charge carried and the number of electrons received by the positive ions at the cathode.",
      cer: [{ l: q("q"), u: "C", v: 1200 }, { l: "N", u: U(21, ""), v: 7.5 }], indiciu: "q = It; N = q/e.",
      rez: { seDa: [`${q("I")} = 2&nbsp;A`, `${q("t")} = 10&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("t")} = 600&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 2 × 600&nbsp;C = 1200&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("1200", `1.6${p10(-19)}`)} = ${s("7.5", 21)}`], r: `${q("q")} = 1200&nbsp;C; N = ${s("7.5", 21)}` } },
    { id: "p3", nivel: 2, text: "An electrolytic bath with a resistance of 2&nbsp;Ω is connected to a source with an emf of 12&nbsp;V and an internal resistance of 1&nbsp;Ω. What charge passes through the bath in 30&nbsp;min?",
      cer: [{ l: q("I"), u: "A", v: 4 }, { l: q("q"), u: "C", v: 7200 }], indiciu: "Use Ohm's law for the whole circuit.",
      rez: { seDa: [`${q("Rr")} = 2${O}`, `${q("emf")} = 12&nbsp;V`, `${q("rin")} = 1${O}`, `${q("t")} = 30&nbsp;min`], si: [`${q("t")} = 1800&nbsp;s`], pasi: [`${q("I")} = ${fr(q("emf"), `${q("Rr")} + ${q("rin")}`)} = ${fr("12", "3")}&nbsp;A = 4&nbsp;A`, `${q("q")} = ${q("I")}${q("t")} = 4 × 1800&nbsp;C = 7200&nbsp;C`], r: `${q("I")} = 4&nbsp;A; ${q("q")} = 7200&nbsp;C` } },
    { id: "p4", nivel: 2, text: "Nickel plating deposited 0.89&nbsp;g of nickel on a part with a surface area of 100&nbsp;cm². Determine the thickness of the layer if the density of nickel is 8900&nbsp;kg/m³.",
      cer: [{ l: "h", u: "μm", v: 10 }], indiciu: "The volume of the layer is V = m/ρ, and the thickness h = V/S.",
      rez: { seDa: [`${q("m")} = 0.89&nbsp;g`, `${q("S")} = 100&nbsp;cm²`, `ρ = 8900&nbsp;kg/m³`], si: [`${q("m")} = ${s("8.9", -4, "kg")}`, `${q("S")} = 0.01&nbsp;m²`], pasi: [`V = ${fr(q("m"), "ρ")} = ${fr(`8.9${p10(-4)}`, "8900")}&nbsp;m³ = ${s("1", -7, "m³")}`, `h = ${fr("V", q("S"))} = ${fr(`10<sup>−7</sup>`, "0.01")}&nbsp;m = ${s("1", -5, "m")} = 10&nbsp;μm`], r: "h = 10 μm" } },
    { id: "p5", nivel: 2, text: "A charge of 1200&nbsp;C has passed through CuSO₄ solution. How many Cu²⁺ ions were neutralised at the cathode?",
      cer: [{ l: "N", u: U(21, ""), v: 3.75 }], indiciu: "Each Cu²⁺ ion receives two electrons.",
      rez: { seDa: [`${q("q")} = 1200&nbsp;C`, `${q("val")} = 2`, `${q("e")} = ${EL}`], si: ["the data are in SI"], pasi: [`N = ${fr(q("q"), `${q("val")}${q("e")}`)} = ${fr("1200", `2 × 1.6${p10(-19)}`)} = ${s("3.75", 21)}`], r: `N = ${s("3.75", 21)} ions` } },
    { id: "p6", nivel: 3, text: `In the electrolysis of CuSO₄ solution a charge of 1200&nbsp;C passed through the bath. The molar mass of copper is 0.064&nbsp;kg/mol, and Avogadro's number ${s("6.02", 23, "mol⁻¹")}. Determine the mass of a copper ion and the mass of copper deposited on the cathode.`,
      cer: [{ l: sb("m", "0"), u: U(-25, "kg"), v: 1.063 }, { l: q("mdep"), u: "g", v: 0.3987 }], indiciu: "The mass of an ion is M/NA; the number of ions is q/(2e).",
      rez: { seDa: [`${q("q")} = 1200&nbsp;C`, `${q("Mm")} = 0.064&nbsp;kg/mol`, `${q("NA")} = ${s("6.02", 23, "mol⁻¹")}`, `${q("val")} = 2`], si: ["the data are in SI"], pasi: [`${sb("m", "0")} = ${fr(q("Mm"), q("NA"))} = ${fr("0.064", `6.02${p10(23)}`)}&nbsp;kg ≈ ${s("1.06", -25, "kg")}`, `N = ${fr(q("q"), `2${q("e")}`)} = ${s("3.75", 21)}`, `${q("mdep")} = N${sb("m", "0")} = 3.75${p10(21)} × 1.063${p10(-25)}&nbsp;kg ≈ ${s("3.99", -4, "kg")} ≈ 0.40&nbsp;g`], r: `${sb("m", "0")} ≈ ${s("1.06", -25, "kg")}; ${q("mdep")} ≈ 0.40&nbsp;g (the deposited mass is proportional to the charge, see 6.8)` } }
  ]
};

/* ===================== 6.4 ===================== */
T["6-4"] = {
  intro: "The wires of overhead power lines are not insulated: the air between them is a good insulator. Yet lightning crosses kilometres of air and neon tubes glow. You will find out how a gas becomes a conductor and which kinds of electric discharge in gases are used in practice.",
  invata: [
    { t: "p", h: `Under ordinary conditions gases are <b>insulators</b>: they are made of neutral molecules and atoms. In air the concentration of free electrons is about 10¹⁴ times smaller than in metals. The passage of electric current through gases is called an <b>electric discharge in gases</b>.` },
    { t: "fig", id: "foto-discuri64", foto: "img/t64-discuri.webp", alt: "Two charged brass discs with a lit candle below them, connected to an electrometer", cap: "A flame ionises the air between two charged discs. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 43.7, t: "The charged discs", d: "The discs carry charges of opposite signs. Without the flame, the deflection of the electrometer needle stays the same for a long time: there is no current.", k: ["disc"] },
        { x: 89.3, y: 81.0, t: "The electrometer", d: "When a current appears between the discs, the discs discharge and the deflection of the needle decreases.", k: ["electro"] },
        { x: 50.1, y: 68.8, t: "The flame", d: "The flame heats the air. In collisions between fast molecules some lose an electron and become positive ions.", k: ["flac"] },
        { x: 49.7, y: 18.5, t: "The charge carriers", d: "Positive ions go to the negative disc, and electrons and negative ions to the positive disc.", k: ["ioni"] }
      ] },
    { t: "def", titlu: "Ionisation of a gas", h: `<p><b>Ionisation</b> is the process in which a neutral molecule loses an electron and becomes a positive ion. The factor that causes it is called an <b>ionizer</b>: a flame, light, ultraviolet and X-rays, cosmic rays, radioactive particles.</p><p>The <b>ionisation energy</b> ${q("W0")} is the least energy needed to remove an electron from a neutral molecule. The free carriers in gases are <b>electrons, positive ions and negative ions</b>. The reverse of ionisation, <b>recombination</b>, is accompanied by the emission of light.</p>` },
    { t: "def", titlu: "Non-self-sustained and self-sustained discharge", h: `<p>A discharge that takes place only while an ionizer acts is called a <b>non-self-sustained discharge</b>. If the discharge continues after the ionizer stops acting, it is called a <b>self-sustained discharge</b>.</p>` },
    { t: "sim", nume: "descarcare" },
    { t: "stop", q: "The ionizer is off and the voltage between the electrodes is small. What does the ammeter in the gas tube's circuit show?",
      opt: ["A large current", "Practically zero", "A current that grows with time", "The saturation current"], c: 1,
      ex: "Without an ionizer and at low voltages no new carriers form in the gas, so there is practically no current.",
      indiciu: "Think about where the charge carriers would come from." },
    { t: "p", h: `Depending on the gas pressure, the shape of the electrodes and the field strength, there are several kinds of self-sustained discharge.` },
    { t: "def", titlu: "Kinds of self-sustained discharge", h: `<p>The <b>glow discharge</b> takes place at low pressures: intense recombination gives light whose colour depends on the gas (neon red, argon blue-green). It is used in advertising signs, fluorescent lamps and gas lasers.</p><p>The <b>spark discharge</b> takes place at atmospheric pressure between strongly charged electrodes: lightning is a huge spark.</p><p>The <b>corona discharge</b> appears in very non-uniform fields, near sharp points, when the field strength reaches about 3·10⁶&nbsp;V/m.</p><p>The <b>arc discharge</b> forms between close electrodes carrying a large current at low voltages: it is used in welding, in cutting metals and in electric furnaces.</p>` },
    { t: "fig", id: "foto-fulger64", foto: "img/t64-fulger.webp", alt: "A branched lightning bolt at night behind a small town", cap: "Lightning: a giant spark (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 52.9, t: "The lightning channel", d: "The air in it is heated to about 30&nbsp;000&nbsp;°C, several times hotter than the surface of the Sun, and expands suddenly. This is how thunder appears.", k: ["c"] },
        { x: 41.7, y: 43.7, t: "The branches", d: "The discharge searches for a path through ionized air step by step, so lightning is branched.", k: ["r"] },
        { x: 51.3, y: 17.2, t: "The cloud", d: "The lower part of the cloud usually has a negative charge. The voltage relative to the Earth reaches tens of millions of volts.", k: ["n"] },
        { x: 35.0, y: 86.0, t: "Shelter", d: "You are safe in a building, away from windows, sockets and pipes. Do not shelter under a lone tree.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-neon64", foto: "img/t64-neon.webp", alt: "Three glowing tubes on a brick wall: an orange one, a blue one and a pink one", cap: "Tubes with a glow discharge (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 21.6, y: 50.0, t: "Neon", d: "It gives red-orange light. The gas pressure in the tube is about a hundred times lower than atmospheric pressure.", k: ["n"] },
        { x: 49.9, y: 38.4, t: "Argon with mercury vapour", d: "It gives blue light.", k: ["a"] },
        { x: 79.5, y: 28.0, t: "The tube with a phosphor", d: "A layer on the inside changes the colour of the light. This is how pink, white, green and other colours are obtained.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-corona64", foto: "img/t64-corona.webp", alt: "An insulator and a thick cable at night with a faint violet glow around the metal parts", cap: "Corona discharge on a high-voltage line (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 51.9, t: "The corona", d: "Near edges and water drops the field is very strong and ionizes the air. A crackling can be heard and energy is lost.", k: ["c"] },
        { x: 51.3, y: 66.1, t: "The metal rings", d: "Their rounded shape lowers the field strength and weakens the corona.", k: ["i"] },
        { x: 36.5, y: 34.4, t: "The insulator", d: "The discs lengthen the path that the current could follow along the surface, especially in rain.", k: ["z"] },
        { x: 73.3, y: 66.1, t: "The tower", d: "Do not go near fallen cables: stay at least 10&nbsp;m away and call 112.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-sudura64", foto: "img/t64-sudura.webp", alt: "A welder with a mask and gloves; a very bright arc burns between the electrode and the steel plates", cap: "Arc welding (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 76.1, t: "The electric arc", d: "It has a temperature of several thousand degrees and melts steel. The voltage is only 20–30&nbsp;V, but the current exceeds 100&nbsp;A.", k: ["a"] },
        { x: 48.0, y: 31.1, t: "The mask", d: "The dark filter stops ultraviolet radiation and light that is too bright. Without a mask the eyes can be burnt in a few seconds.", k: ["m"] },
        { x: 38.7, y: 64.8, t: "The electrode", d: "It is connected to one terminal of the source and the workpiece to the other.", k: ["e"] },
        { x: 63.2, y: 56.9, t: "The sparks", d: "They are drops of molten metal, not electric discharges.", k: ["s"] }
      ] },
    { t: "p", h: `In <b>fluorescent lamps</b> the discharge takes place in mercury vapour and gives ultraviolet radiation. This falls on a layer that coats the inside of the tube and makes it give off light close to sunlight. These lamps use less energy than incandescent bulbs. The lightning channel is 10–25&nbsp;cm across and up to tens of kilometres long, the current reaches hundreds of thousands of amperes, and the sudden heating of the air produces the shock wave we hear as thunder.` },
    { t: "def", titlu: "Plasma", h: `<p>An ionised gas in which the positive and negative charges have the same density, so that as a whole it is neutral, is called <b>plasma</b>. Plasma is considered the fourth state of matter: solid → liquid → gas → plasma.</p><p>About 99&nbsp;% of the matter in the Universe is plasma: the stars, the Sun, nebulae, the Earth's ionosphere.</p>` },
    { t: "fig", id: "foto-plasma64", foto: "img/t64-plasma.webp", alt: "A glass globe with violet glowing filaments; the fingers of a hand touch the glass", cap: "A plasma globe (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 51.6, t: "The central electrode", d: "It receives an alternating voltage of several thousand volts at a high frequency, but the current is very small.", k: ["e"] },
        { x: 44.6, y: 30.4, t: "The plasma filaments", d: "The rarefied gas is ionized only along them. Recombination gives the light.", k: ["f"] },
        { x: 64.7, y: 23.8, t: "The fingers", d: "The human body conducts, so the field is stronger near the fingers and the filaments gather there. Do not touch the globe if you have a pacemaker.", k: ["d"] }
      ] },
    { t: "ist", img: "img/savant-lazarenco.webp", sursa: "Photograph", titlu: "Boris Lazarenco (1910–1979)", h: "Member of the Academy of Sciences of Moldova, founder of the scientific school of spark machining of metals (electrical erosion) at the Institute of Applied Physics in Chișinău. The method uses the fact that a spark between close electrodes wears away the surface of the anode." },
    { t: "ext", titlu: "For the curious", h: "Before or during storms, glowing crowns sometimes appear on the tops of masts and trees, called St Elmo's fire: this is a corona discharge in the electric field of the atmosphere. Plasma at temperatures of tens of millions of kelvins is studied for controlled fusion, a future and practically endless source of energy." },
    { t: "fig", id: "foto-bujie64", foto: "img/t64-bujie.webp", alt: "A car spark plug with a blue spark between its electrodes", cap: "The spark plug of a petrol engine (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 83.7, y: 50.9, t: "The spark", d: "It ignites the mixture of air and petrol vapour. It lasts about a thousandth of a second.", k: ["s"] },
        { x: 29.8, y: 47.6, t: "The ceramic insulator", d: "It withstands voltages of tens of thousands of volts and high temperatures.", k: ["i"] },
        { x: 81.1, y: 74.1, t: "The side electrode", d: "It is connected to the engine block. The distance to the central electrode is less than 1&nbsp;mm.", k: ["e"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: electric discharges around us</b> <table class="tab"><tr><th>Example</th><th>Kind of discharge</th><th>Remark</th></tr><tr><td>Lightning</td><td>spark</td><td>take shelter in a building or a car, not under trees</td></tr><tr><td>The spark plug of a petrol engine</td><td>spark</td><td>it ignites the mixture of air and petrol vapour</td></tr><tr><td>A welding machine</td><td>arc</td><td>do not look at the arc without a mask: ultraviolet radiation harms the eyes</td></tr><tr><td>Neon signs</td><td>glow</td><td>the colour depends on the gas in the tube</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the spark from a door handle", enunt: `In winter, when you bring your finger near a door handle, a spark jumps from 3&nbsp;mm. Air breaks down at a field strength of about 3·10<sup>6</sup>&nbsp;V/m. Estimate the voltage between the finger and the handle, treating the field as uniform.`,
      seDa: [`<i>d</i> = 3&nbsp;mm`, `${q("E")} = 3·10<sup>6</sup>&nbsp;V/m`], si: [`<i>d</i> = 3·10<sup>−3</sup>&nbsp;m`],
      pasi: [`${q("U")} = ${q("E")}·<i>d</i> = 3·10<sup>6</sup> × 3·10<sup>−3</sup>&nbsp;V = 9000&nbsp;V`, `The voltage is high, but the charge is very small and the discharge is very short, so we feel only a prick.`], r: `${q("U")} ≈ 9&nbsp;kV` },
    { t: "exemplu", titlu: "Solved problem: the welding arc", enunt: `A welding arc burns at 25&nbsp;V and 120&nbsp;A. What is its power and how much energy does it release in one minute?`,
      seDa: [`${q("U")} = 25&nbsp;V`, `${q("I")} = 120&nbsp;A`, `${q("t")} = 1&nbsp;min`], si: [`${q("t")} = 60&nbsp;s`],
      pasi: [`${q("P")} = ${q("U")}${q("I")} = 25 × 120&nbsp;W = 3000&nbsp;W`, `<i>W</i> = ${q("P")}${q("t")} = 3000 × 60&nbsp;J = 1.8·10<sup>5</sup>&nbsp;J`, `The voltage is low, but the current is very large: the energy melts the metal.`], r: `${q("P")} = 3&nbsp;kW; <i>W</i> = 180&nbsp;kJ` },
    { t: "exemplu", titlu: "Solved problem: the spark plug", enunt: `Between the electrodes of a spark plug, 0.8&nbsp;mm apart, the spark jumps at 20&nbsp;kV. What is the field strength? One spark has an energy of 0.05&nbsp;J. What power does the plug need if the engine makes 25 sparks per second?`,
      seDa: [`<i>d</i> = 0.8&nbsp;mm`, `<i>U</i> = 20&nbsp;kV`, `<i>W</i><sub>1</sub> = 0.05&nbsp;J`, `<i>N</i> = 25; <i>t</i> = 1&nbsp;s`], si: [`<i>d</i> = 8·10<sup>−4</sup>&nbsp;m`, `<i>U</i> = 2·10<sup>4</sup>&nbsp;V`],
      pasi: [`<i>E</i> = ${fr(`<i>U</i>`, `<i>d</i>`)} = ${fr(`2·10<sup>4</sup>`, `8·10<sup>−4</sup>`)}&nbsp;V/m = 2.5·10<sup>7</sup>&nbsp;V/m`, `The field is about 8 times stronger than the one that breaks down ordinary air, because the gas in the cylinder is compressed and the electrons have no room to speed up.`, `<i>P</i> = ${fr(`<i>N</i><i>W</i><sub>1</sub>`, `<i>t</i>`)} = 25 × 0.05&nbsp;W = 1.25&nbsp;W`], r: `<i>E</i> = 2.5·10<sup>7</sup>&nbsp;V/m; <i>P</i> = 1.25&nbsp;W` },
    { t: "exemplu", titlu: "Solved problem: why a neon tube holds gas at low pressure", enunt: `To ionize a molecule, an electron must gain an energy of 15.6&nbsp;eV between two collisions. At atmospheric pressure it travels about 0.5&nbsp;μm between collisions, and in a tube with a pressure 1000 times lower, about 0.5&nbsp;mm. What field strength is needed in each case?`,
      seDa: [`<i>W</i> = 15.6&nbsp;eV`, `<i>λ</i><sub>1</sub> = 0.5&nbsp;μm`, `<i>λ</i><sub>2</sub> = 0.5&nbsp;mm`], si: [`<i>W</i> ≈ 2.5·10<sup>−18</sup>&nbsp;J`, `<i>λ</i><sub>1</sub> = 5·10<sup>−7</sup>&nbsp;m`, `<i>λ</i><sub>2</sub> = 5·10<sup>−4</sup>&nbsp;m`],
      pasi: [`The work of the field is <i>W</i> = <i>e</i><i>E</i><i>λ</i>, so <i>E</i> = ${fr(`<i>W</i>`, `<i>e</i><i>λ</i>`)}.`, `<i>E</i><sub>1</sub> = ${fr(`2.5·10<sup>−18</sup>`, `1.6·10<sup>−19</sup> × 5·10<sup>−7</sup>`)}&nbsp;V/m ≈ 3.1·10<sup>7</sup>&nbsp;V/m`, `<i>E</i><sub>2</sub> = ${fr(`2.5·10<sup>−18</sup>`, `1.6·10<sup>−19</sup> × 5·10<sup>−4</sup>`)}&nbsp;V/m ≈ 3.1·10<sup>4</sup>&nbsp;V/m`, `In the rarefied gas a field 1000 times weaker is enough. This is an estimate: some electrons fly much farther than average without colliding, so air breaks down already at about 3·10<sup>6</sup>&nbsp;V/m.`], r: `<i>E</i><sub>1</sub> ≈ 3.1·10<sup>7</sup>&nbsp;V/m; <i>E</i><sub>2</sub> ≈ 3.1·10<sup>4</sup>&nbsp;V/m` },
    { t: "exemplu", titlu: "Solved problem: how far away the storm is", enunt: `You see the lightning and hear the thunder 6&nbsp;s later. How far away did the lightning strike? The speed of sound in air is 340&nbsp;m/s.`,
      seDa: [`<i>t</i> = 6&nbsp;s`, `<i>v</i> = 340&nbsp;m/s`], si: [`the data are in SI units`],
      pasi: [`The light arrives almost at once, so the delay is the travel time of the sound: <i>s</i> = <i>v</i><i>t</i> = 340 × 6&nbsp;m = 2040&nbsp;m.`, `The next bolt can strike near you. If less than 30&nbsp;s pass between lightning and thunder, take shelter in a building or a car.`], r: `<i>s</i> ≈ 2&nbsp;km` },
    { t: "ret", titlu: "Remember", h: `<p>Gases become conductors through ionisation; the carriers are electrons and positive and negative ions. A non-self-sustained discharge exists only with an ionizer, a self-sustained one keeps itself going.</p><p>Self-sustained discharges: glow, spark, corona and arc. An ionised gas that is neutral as a whole is plasma.</p>` },
    { t: "marimi", lista: ["W0", "E", "U", "I"] },
    { t: "concepte", lista: ["electric discharge in gases", "ionisation", "ionizer", "ionisation energy", "non-self-sustained discharge", "self-sustained discharge", "glow discharge", "spark discharge", "corona discharge", "arc discharge", "plasma"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What are the free charge carriers in gases?", opt: ["Only electrons", "Electrons, positive ions and negative ions", "Holes", "Neutral molecules"], c: 1, ex: "Ionisation produces electrons and positive ions; some electrons attach to neutral molecules and form negative ions." },
    { id: "q2", tip: "unic", text: "How does the ionisation of gases differ from electrolytic dissociation?", opt: ["They do not differ", "In ionisation the molecule loses an electron, in dissociation it splits into ions of opposite signs", "Ionisation happens only in liquids", "Dissociation needs an ionizer"], c: 1, ex: "In ionisation an electron is torn from the molecule; in dissociation the molecule splits into two ions." },
    { id: "q3", tip: "af", text: "A non-self-sustained discharge stops when the ionizer stops acting.", c: true, ex: "True: without an ionizer no new carriers form." },
    { id: "q4", tip: "unic", text: "Which kind of discharge is used in advertising tubes?", opt: ["Arc", "Spark", "Glow", "Corona"], c: 2, ex: "The glow discharge takes place at low pressure, and the colour of the light depends on the gas." },
    { id: "q5", tip: "unic", text: "What kind of discharge is lightning?", opt: ["Glow", "Spark", "Arc", "Non-self-sustained"], c: 1, ex: "Lightning and a lightning strike are spark discharges in the atmosphere." },
    { id: "q6", tip: "mult", text: "What can ionise a gas?", opt: ["The flame", "Ultraviolet radiation", "Cosmic rays", "A permanent magnet"], c: [0, 1, 2], ex: "A magnet does not give the molecules the energy needed for ionisation." },
    { id: "q7", tip: "af", text: "A self-sustained discharge in gases is accompanied by the emission of light because of recombination.", c: true, ex: "True: in recombination the energy is usually given off as light." },
    { id: "q8", tip: "comp", text: "The state of an ionised gas that is neutral as a whole is called ___ .", c: ["plasma"], ex: "Plasma is considered the fourth state of matter." },
    { id: "q9", tip: "pot", text: "Match each discharge with its use.", st: ["Arc", "Glow", "Spark", "Corona"], dr: ["Spark machining of metals", "St Elmo's fire", "Welding of metals", "Daylight lamps"], c: [2, 3, 0, 1], ex: "The arc welds, the glow discharge gives light, the spark machines surfaces, the corona appears near sharp points." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The ionisation energy of the nitrogen molecule is 15.6&nbsp;eV. Express this energy in joules (1&nbsp;eV = 1.6·10⁻¹⁹&nbsp;J).",
      cer: [{ l: q("W0"), u: U(-18, "J"), v: 2.496 }], indiciu: "Multiply the number of electronvolts by 1.6·10⁻¹⁹ J.",
      rez: { seDa: [`${q("W0")} = 15.6&nbsp;eV`], si: [`1&nbsp;eV = ${s("1.6", -19, "J")}`], pasi: [`${q("W0")} = 15.6 × 1.6${p10(-19)}&nbsp;J ≈ ${s("2.5", -18, "J")}`], r: `${q("W0")} ≈ ${s("2.5", -18, "J")}` } },
    { id: "p2", nivel: 1, text: "The concentration of free electrons in metals is about 10²⁹&nbsp;m⁻³. In air, under ordinary conditions, it is about 10¹⁴ times smaller. Determine the concentration of free electrons in air.",
      cer: [{ l: q("nc"), u: U(15, "m⁻³"), v: 1 }], indiciu: "Divide the concentration in the metal by 10¹⁴.",
      rez: { seDa: [`${sb("n", "m")} = 10<sup>29</sup>&nbsp;m⁻³`, "the ratio is 10¹⁴"], si: ["the data are in SI"], pasi: [`${q("nc")} = ${fr("10<sup>29</sup>", "10<sup>14</sup>")}&nbsp;m⁻³ = 10<sup>15</sup>&nbsp;m⁻³`], r: `${q("nc")} ≈ 10<sup>15</sup>&nbsp;m⁻³` } },
    { id: "p3", nivel: 2, text: "Through what minimum voltage must an electron be accelerated to ionise a nitrogen molecule with an ionisation energy of 15.6&nbsp;eV?",
      cer: [{ l: q("U"), u: "V", v: 15.6 }], indiciu: "The field does the work eU on the electron, which becomes its kinetic energy.",
      rez: { seDa: [`${q("W0")} = 15.6&nbsp;eV`], si: [`${q("W0")} = 15.6 × 1.6${p10(-19)}&nbsp;J`], pasi: [`${q("e")}${q("U")} = ${q("W0")} ⇒ ${q("U")} = ${fr(q("W0"), q("e"))} = ${fr(`15.6 × 1.6${p10(-19)}`, `1.6${p10(-19)}`)}&nbsp;V = 15.6&nbsp;V`], r: `${q("U")} = 15.6&nbsp;V` } },
    { id: "p4", nivel: 2, text: "Air breaks down when the field strength reaches about 3·10⁶&nbsp;V/m. What voltage must be applied between two parallel plates 2&nbsp;cm apart for a spark to jump?",
      cer: [{ l: q("U"), u: "kV", v: 60 }], indiciu: "In the uniform field between the plates U = Ed.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("d")} = 2&nbsp;cm`], si: [`${q("d")} = 0.02&nbsp;m`], pasi: [`${q("U")} = ${q("E")}${q("d")} = 3${p10(6)} × 0.02&nbsp;V = ${s("6", 4, "V")} = 60&nbsp;kV`], r: `${q("U")} = 60&nbsp;kV` } },
    { id: "p5", nivel: 2, text: "A charge of 20&nbsp;C passes through a lightning channel in 1&nbsp;ms at a voltage of 50&nbsp;MV. Determine the average current and the energy released.",
      cer: [{ l: q("I"), u: "kA", v: 20 }, { l: "W", u: U(9, "J"), v: 1 }], indiciu: "I = q/t; W = qU.",
      rez: { seDa: [`${q("q")} = 20&nbsp;C`, `${q("t")} = 1&nbsp;ms`, `${q("U")} = 50&nbsp;MV`], si: [`${q("t")} = 0.001&nbsp;s`, `${q("U")} = ${s("5", 7, "V")}`], pasi: [`${q("I")} = ${fr(q("q"), q("t"))} = ${fr("20", "0.001")}&nbsp;A = 20&nbsp;000&nbsp;A = 20&nbsp;kA`, `W = ${q("q")}${q("U")} = 20 × 5${p10(7)}&nbsp;J = ${s("1", 9, "J")}`], r: `${q("I")} = 20&nbsp;kA; W = 10<sup>9</sup>&nbsp;J` } },
    { id: "p6", nivel: 3, text: "An 18&nbsp;W fluorescent lamp gives the same light as a 75&nbsp;W incandescent bulb. How much energy is saved in 30 days if the lamp is on for 4&nbsp;h a day? What is the saved energy worth at a price of 2&nbsp;lei per 1&nbsp;kW·h?",
      cer: [{ l: "ΔW", u: "kW·h", v: 6.84 }, { l: "C", u: "lei", v: 13.68 }], indiciu: "The difference in power times the total working time.",
      rez: { seDa: [`${sb("P", "1")} = 75&nbsp;W`, `${sb("P", "2")} = 18&nbsp;W`, `${q("t")} = 30 × 4&nbsp;h`, "price: 2 lei/(kW·h)"], si: ["the energy is asked for in kW·h, so the power is in kW and the time in hours"], pasi: [`${q("t")} = 120&nbsp;h; ΔP = 75 − 18 = 57&nbsp;W = 0.057&nbsp;kW`, `ΔW = ΔP · ${q("t")} = 0.057 × 120&nbsp;kW·h = 6.84&nbsp;kW·h`, "C = 6.84 × 2 lei = 13.68 lei"], r: "ΔW = 6.84 kW·h; C ≈ 13.7 lei" } }
  ]
};

/* ===================== 6.5 ===================== */
T["6-5"] = {
  intro: "The first radios and televisions and the first computers worked with vacuum tubes. You will find out how current can pass through a vacuum, where there are no charge carriers, and how the vacuum diode and triode work. The real profile also studies the cathode-ray tube, which drew the picture on old screens.",
  invata: [
    { t: "p", h: `<b>a. Thermionic emission.</b> While looking for why the bulb of a lamp darkens inside, Thomas Edison placed a metal plate in the bulb next to the filament. When the plate was connected to the positive terminal and the glowing filament to the negative one, current flowed through the circuit although the plate and the filament did not touch. The effect could be explained only after the electron was discovered (1897).` },
    { t: "fig", id: "foto-edison65", foto: "img/t65-edison.webp", alt: "An old bulb with a glowing filament and a small metal plate inside", cap: "Edison's bulb with a plate (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.6, y: 22.5, t: "The glowing filament", d: "It emits electrons when heated.", k: ["f"] },
        { x: 50.0, y: 42.3, t: "The metal plate", d: "It does not touch the filament. If it is connected to plus, it attracts the electrons and a current flows in the circuit.", k: ["p"] },
        { x: 58.0, y: 34.4, t: "The glass bulb", d: "The air is removed, otherwise the filament would burn. In time the glass darkens because matter evaporated from the filament settles on it.", k: ["s"] },
        { x: 60.9, y: 66.1, t: "The terminals", d: "Two are for the filament, the third for the plate.", k: ["b"] }
      ] },
    { t: "def", titlu: "Thermionic emission", h: `<p>To leave the metal, an electron must overcome the attraction of the positive ions: the least work needed is called the <b>work function</b> ${q("Lex")}. When heated, some electrons gain kinetic energies larger than the work function and leave the metal.</p><p>The emission of electrons by heated metals is called <b>thermionic emission</b> (the Edison effect). It provides the charge carriers for current in a vacuum.</p>` },
    { t: "p", h: `Thermionic emission is like the evaporation of a liquid. The metal that loses electrons becomes positively charged and pulls them back: an <b>electron cloud</b> forms near the metal. Some electrons of the cloud return, others leave, and a dynamic equilibrium is set up. At higher temperatures the cloud is denser.` },
    { t: "fig", id: "foto-dioda65", foto: "img/t65-dioda.webp", alt: "A vacuum diode with a glowing filament, an electron cloud and the anode plate; its symbol below", cap: "The vacuum diode and its symbol. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 33.1, t: "The evacuated tube", d: "The air has been pumped out of the tube, so there are no molecules to be ionised. The only carriers are the electrons given off by the cathode.", k: ["tub"] },
        { x: 76.6, y: 43.7, t: "The anode", d: "The metal plate A. When its potential is higher than that of the cathode, it attracts the electrons from the cloud.", k: ["anod"] },
        { x: 22.3, y: 50.3, t: "The cathode", d: "The filament C, heated by a separate source to about 1000 °C, gives off electrons.", k: ["catod"] },
        { x: 41.7, y: 60.8, t: "The electron cloud", d: "The emitted electrons stay near the cathode. A forward voltage sends them to the anode.", k: ["nor"] },
        { x: 41.7, y: 86.0, t: "The vacuum diode symbol", d: "The anode is drawn as a bar and the cathode as a filament.", k: ["simb"] }
      ] },
    { t: "def", titlu: "The vacuum diode", h: `<p>The <b>vacuum diode</b> (Fleming, 1904) is an evacuated tube with two electrodes: the heated <b>cathode</b>, which gives off electrons, and the <b>anode</b>.</p><p>If the potential of the anode is higher than that of the cathode (forward voltage), the electrons of the cloud are attracted to the anode and current flows through the diode. At a reverse voltage the anode repels the electrons and no current flows. The vacuum diode lets current through <b>in one direction only</b>.</p>` },
    { t: "fig", id: "foto-lampa65", foto: "img/t65-lampa.webp", alt: "A glass electronic valve with the metal cylinder of the anode and a cathode glowing orange", cap: "A radio valve (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 51.6, t: "The anode", d: "The dark metal cylinder. It surrounds the cathode to collect the electrons from all sides.", k: ["a"] },
        { x: 50.0, y: 28.6, t: "The cathode", d: "It glows orange because it is heated to almost 1000&nbsp;°C.", k: ["c"] },
        { x: 59.5, y: 50.3, t: "The vacuum", d: "The pressure is hundreds of millions of times lower than atmospheric pressure: the electron flies to the anode without hitting molecules.", k: ["s"] },
        { x: 55.1, y: 95.2, t: "The pins", d: "They connect it to the circuit. A burnt-out valve is pulled from its socket and replaced.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-grafic65", foto: "img/t41-fond.webp", alt: "The current of a vacuum diode grows with the voltage up to saturation, which is larger at temperature T₂", cap: "Characteristic of the vacuum diode for two cathode temperatures, T₂ > T₁. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 80.4, y: 60.8, t: "Temperature T₁", d: "At the lower cathode temperature the saturation current is smaller.", k: ["t1"] },
        { x: 80.4, y: 33.1, t: "Temperature T₂", d: "At the higher temperature the cathode gives off more electrons per second: the saturation current increases.", k: ["t2"] },
        { x: 46.1, y: 51.9, t: "The saturation current", d: "When all the electrons emitted in a second reach the anode, the current no longer increases as the voltage rises.", k: ["sat"] },
        { x: 8.2, y: 86.0, t: "Zero and reverse voltage", d: "At zero voltage a small current flows: the fastest electrons reach the anode on their own. The current drops to zero at a small reverse voltage.", k: ["neg"] }
      ] },
    { t: "p", h: `As the forward voltage rises, more and more electrons reach the anode, the cloud thins and emission becomes easier: the current increases faster than in proportion to the voltage, so <b>Ohm's law does not hold</b>. When all the electrons emitted in a second reach the anode, the current reaches the <b>saturation</b> value ${q("Isat")}, which increases with the temperature of the cathode. A cathode coated with oxides of barium, calcium or strontium has a smaller work function and works at lower temperatures.` },
    { t: "sim", nume: "diodaVid" },
    { t: "stop", q: "How can the saturation current of a vacuum diode be increased?",
      opt: ["By raising the anode voltage", "By heating the cathode more", "By reversing the polarity", "It cannot be increased"], c: 1,
      ex: "At a higher temperature the cathode gives off more electrons per second, so the saturation current increases.",
      indiciu: "The saturation current depends on the number of electrons emitted per second." },
    { t: "def", titlu: "The triode", h: `<p>The <b>triode</b> has a third electrode, the <b>grid</b>: a spiral or a fine mesh placed between the cathode and the anode, close to the cathode. If the potential of the grid is higher than that of the cathode, the electrons are accelerated and the current through the tube increases a lot; if it is lower, the electrons are slowed and the current decreases.</p><p>A small change in the grid potential produces a large change in the anode current: the triode <b>amplifies</b> electric signals.</p>` },
    { t: "fig", id: "foto-trioda65", foto: "img/t65-trioda.webp", alt: "The inside of an electronic valve: the white cathode, the spiral grid and the metal anode", cap: "A triode cut open to show its inside (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51.3, y: 51.6, t: "The cathode", d: "The white tube is covered with oxides that emit electrons easily. The heating wire is inside it.", k: ["c"] },
        { x: 44.6, y: 39.7, t: "The grid", d: "The thin spiral lets the electrons pass between its turns. Its potential decides how many reach the anode.", k: ["g"] },
        { x: 46.1, y: 66.1, t: "The anode", d: "The metal cylinder, cut in half here, collects the electrons.", k: ["a"] }
      ] },
    { t: "fig", id: "foto-amplificator65", foto: "img/t65-amplificator.webp", alt: "An amplifier with four electronic valves glowing orange", cap: "A valve audio amplifier (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 35.7, t: "The valves", d: "The weak signal from a guitar or a record player reaches the grid and controls the large current in the anode circuit.", k: ["l"] },
        { x: 77.4, y: 37.0, t: "The transformers", d: "They supply hundreds of volts for the anodes and match the amplifier to the loudspeaker.", k: ["t"] },
        { x: 29.8, y: 55.6, t: "Heat", d: "Much of the energy is lost heating the cathodes. That is why valves were replaced by transistors.", k: ["r"] },
        { x: 52.1, y: 74.1, t: "The controls", d: "The knobs turn potentiometers like those in topic 5.5.", k: ["b"] }
      ] },
    { t: "p", h: `Vacuum tubes were the basis of radio electronics in the early 20th century. After the transistor was invented (topic 6.7), they were gradually replaced by semiconductor elements, which are smaller and need no energy to heat a cathode. Tubes are still used where large currents flow that would destroy semiconductors, for example in the transmitters of radio and television stations.` },
    { t: "p", real: true, h: `<b>b. The cathode-ray tube.</b> At very low pressures Johann Hittorf (1869) and William Crookes noticed that radiation comes out of the cathode and makes the walls of the tube glow: <b>cathode rays</b>. They press on objects and heat them, produce X-rays when stopped, make fluorescent substances glow and are deflected by electric and magnetic fields. After 1897 it was established that cathode rays are a <b>beam of electrons</b>.` },
    { t: "fig", real: true, id: "foto-crt65", foto: "img/t41-fond.webp", alt: "The electron beam tube: the gun, the deflection plates, the beam and the fluorescent screen", cap: "Diagram of the cathode-ray tube. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 39.7, t: "The electron gun", d: "The filament F heats the cathode C, which gives off electrons. The control electrode Em sets their number, and the anodes A₁ and A₂ accelerate and focus them.", k: ["tun"] },
        { x: 31.2, y: 66.1, t: "The vertical deflection plates", d: "The electrons are attracted to the plate with the higher potential: the beam moves up or down.", k: ["pv"] },
        { x: 53.6, y: 45.0, t: "The horizontal deflection plates", d: "The second pair of plates moves the beam left or right.", k: ["po"] },
        { x: 67.0, y: 33.1, t: "The beam", d: "The fast electrons fly in a straight line after leaving the space between the plates.", k: ["fas"] },
        { x: 84.8, y: 74.1, t: "The screen", d: "The screen is coated inside with a fluorescent substance. Where the beam falls, the bright spot Sp appears.", k: ["ecran"] }
      ] },
    { t: "def", real: true, titlu: "The cathode-ray tube", h: `<p>The filament, cathode, control electrode and anodes form the <b>electron gun</b>, which produces a narrow beam of fast electrons. Two pairs of <b>deflection plates</b> move the beam up and down and sideways, and a bright spot appears on the fluorescent <b>screen</b>.</p><p>Sweeping across the screen with different brightness, the spot draws the picture: this is how television picture tubes, old monitors and oscilloscopes worked. Colour tubes have three electron guns, for red, green and blue.</p>` },
    { t: "fig", real: true, id: "foto-cinescop65", foto: "img/t65-cinescop.webp", alt: "A television tube with a thin glass neck, a wide cone and the screen on the right", cap: "The tube of an old television seen from the side (illustrative image, the beam is drawn). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.6, y: 43.7, t: "The electron gun", d: "It is in the neck of the tube and produces the electron beam.", k: ["t"] },
        { x: 43.9, y: 39.7, t: "The place of the coils", d: "In televisions the beam is deflected by magnetic coils placed around the neck, not by plates. Plates are used in oscilloscopes.", k: ["b"] },
        { x: 63.2, y: 42.3, t: "The cone", d: "It is covered inside with a conducting layer connected to the high voltage.", k: ["c"] },
        { x: 57.3, y: 17.2, t: "The high-voltage contact", d: "15–25&nbsp;kV are applied here. Do not open an old television: the tube can stay charged long after it is switched off.", k: ["k"] },
        { x: 79.6, y: 55.6, t: "The screen", d: "The glass is thick, to withstand atmospheric pressure and stop weak X-rays.", k: ["e"] }
      ] },
    { t: "sim", real: true, nume: "tubCatodic" },
    { t: "ist", img: "img/savant-edison.webp", sursa: "Illustrative portrait", titlu: "Thomas Alva Edison (1847–1931)", h: "American inventor. He improved the incandescent lamp and built the phonograph and the first power stations. Studying the darkening of bulbs, he observed electric current in a vacuum, later called the Edison effect." },
    { t: "p", uz: 1, h: `<b>From everyday life: where vacuum tubes still work</b> <table class="tab"><tr><th>Device</th><th>Which tube it has</th><th>What it is for</th></tr><tr><td>A microwave oven</td><td>a magnetron</td><td>it produces the microwaves that heat the food</td></tr><tr><td>An X-ray machine</td><td>an X-ray tube</td><td>accelerated electrons hit the anode and X-rays appear</td></tr><tr><td>A guitar amplifier</td><td>triodes and other valves</td><td>it amplifies the signal; musicians value its sound</td></tr><tr><td>An old television set</td><td>a cathode-ray tube</td><td>it drew the picture on the screen</td></tr><tr><td>Electron microscope</td><td>an electron gun and magnetic lenses</td><td>it shows viruses and even atoms, too small for an optical microscope</td></tr></table>` },
    { t: "fig", id: "foto-razex65", foto: "img/t65-razex.webp", alt: "A glass bulb with a small cathode on the left and a tilted metal disc on the right", cap: "An X-ray tube (illustrative image, the electrons and the rays are drawn). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43.9, y: 58.2, t: "The cathode", d: "The heated filament emits electrons. Its heating current sets how many X-rays are produced.", k: ["c"] },
        { x: 55.1, y: 42.3, t: "The anode", d: "The tungsten disc stops the electrons suddenly. Almost 99&nbsp;% of the energy becomes heat and only 1&nbsp;% X-rays.", k: ["a"] },
        { x: 75.1, y: 43.7, t: "The rotor", d: "In medical tubes the anode rotates so that it does not melt in one place.", k: ["r"] },
        { x: 63.7, y: 73.5, t: "The X-rays", d: "They leave sideways. The doctor stands behind a wall with lead and the patient receives the smallest possible dose.", k: ["x"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: the X-ray tube", enunt: `In an X-ray machine the electrons are accelerated by a voltage of 60&nbsp;kV, and the current through the tube is 5&nbsp;mA. What energy does an electron have when it hits the anode? What power does the anode receive?`,
      seDa: [`${q("U")} = 60&nbsp;kV`, `${q("I")} = 5&nbsp;mA`, `${q("e")} = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`${q("U")} = 6·10<sup>4</sup>&nbsp;V`, `${q("I")} = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`<i>E</i><sub>c</sub> = ${q("e")}${q("U")} = 1.6·10<sup>−19</sup> × 6·10<sup>4</sup>&nbsp;J = 9.6·10<sup>−15</sup>&nbsp;J = 60&nbsp;keV`, `${q("P")} = ${q("U")}${q("I")} = 6·10<sup>4</sup> × 5·10<sup>−3</sup>&nbsp;W = 300&nbsp;W`, `Almost all of this power becomes heat, so the anode is made of a metal with a high melting point.`], r: `<i>E</i><sub>c</sub> = 9.6·10<sup>−15</sup>&nbsp;J; ${q("P")} = 300&nbsp;W` },
    { t: "exemplu", titlu: "Solved problem: how many electrons in one X-ray picture?", enunt: `Taking an X-ray picture lasts 0.1&nbsp;s, with a current of 5&nbsp;mA through the tube. How many electrons reach the anode in this time?`,
      seDa: [`<i>t</i> = 0.1&nbsp;s`, `${q("I")} = 5&nbsp;mA`, `${q("e")} = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`${q("I")} = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`${q("q")} = ${q("I")}<i>t</i> = 5·10<sup>−3</sup> × 0.1&nbsp;C = 5·10<sup>−4</sup>&nbsp;C`, `${q("Ne")} = ${fr(`${q("q")}`, `${q("e")}`)} = ${fr(`5·10<sup>−4</sup>`, `1.6·10<sup>−19</sup>`)} ≈ 3.1·10<sup>15</sup>`], r: `${q("Ne")} ≈ 3.1·10<sup>15</sup>` },
    { t: "exemplu", titlu: "Solved problem: how fast the electrons fly", enunt: `In a vacuum diode the voltage between the cathode and the anode is 100&nbsp;V. At what speed does an electron that left the cathode with almost no speed reach the anode? The mass of the electron is 9.1·10<sup>−31</sup>&nbsp;kg.`,
      seDa: [`<i>U</i> = 100&nbsp;V`, `<i>e</i> = 1.6·10<sup>−19</sup>&nbsp;C`, `<i>m</i> = 9.1·10<sup>−31</sup>&nbsp;kg`], si: [`the data are in SI units`],
      pasi: [`The work of the field becomes kinetic energy: <i>e</i><i>U</i> = ${fr(`<i>m</i><i>v</i><sup>2</sup>`, `2`)}.`, `<i>v</i><sup>2</sup> = ${fr(`2<i>e</i><i>U</i>`, `<i>m</i>`)} = ${fr(`2 × 1.6·10<sup>−19</sup> × 100`, `9.1·10<sup>−31</sup>`)} ≈ 3.5·10<sup>13</sup>`, `<i>v</i> ≈ 5.9·10<sup>6</sup>&nbsp;m/s`, `That is almost 6000&nbsp;km/s! In a vacuum there are no molecules to slow the electrons down.`], r: `<i>v</i> ≈ 5.9·10<sup>6</sup>&nbsp;m/s` },
    { t: "exemplu", titlu: "Solved problem: how many times the triode amplifies", enunt: `When the grid voltage rises by 0.2&nbsp;V, the anode current of a triode grows by 1&nbsp;mA. The current passes through a 10&nbsp;kΩ resistor. By how much does the voltage on the resistor change? How many times is the signal amplified?`,
      seDa: [`Δ<i>U</i><sub>g</sub> = 0.2&nbsp;V`, `Δ<i>I</i> = 1&nbsp;mA`, `<i>R</i> = 10&nbsp;kΩ`], si: [`Δ<i>I</i> = 10<sup>−3</sup>&nbsp;A`, `<i>R</i> = 10<sup>4</sup>&nbsp;Ω`],
      pasi: [`Δ<i>U</i> = <i>R</i>·Δ<i>I</i> = 10<sup>4</sup> × 10<sup>−3</sup>&nbsp;V = 10&nbsp;V`, `<i>k</i> = ${fr(`Δ<i>U</i>`, `Δ<i>U</i><sub>g</sub>`)} = ${fr(`10`, `0.2`)} = 50`, `The extra energy comes from the source in the anode circuit, not from the grid: the grid only controls the current.`], r: `Δ<i>U</i> = 10&nbsp;V; <i>k</i> = 50` },
    { t: "exemplu", real: true, titlu: "Solved problem: the spot on the oscilloscope screen", enunt: `Electrons accelerated by a voltage of 2&nbsp;kV pass between two horizontal plates 4&nbsp;cm long and 1&nbsp;cm apart. There are 50&nbsp;V on the plates and the screen is 20&nbsp;cm from the middle of the plates. By how much does the spot move?`,
      seDa: [`<i>U</i><sub>0</sub> = 2&nbsp;kV; <i>U</i> = 50&nbsp;V`, `<i>l</i> = 4&nbsp;cm; <i>d</i> = 1&nbsp;cm`, `<i>L</i> = 20&nbsp;cm`], si: [`<i>U</i><sub>0</sub> = 2000&nbsp;V`, `<i>l</i> = 0.04&nbsp;m; <i>d</i> = 0.01&nbsp;m`, `<i>L</i> = 0.2&nbsp;m`],
      pasi: [`On entering the plates: <i>m</i><i>v</i><sub>0</sub><sup>2</sup> = 2<i>e</i><i>U</i><sub>0</sub>. Between the plates the electron gains the vertical speed <i>v</i><sub>y</sub> = <i>a</i><i>t</i> = ${fr(`<i>e</i><i>U</i>`, `<i>m</i><i>d</i>`)}·${fr(`<i>l</i>`, `<i>v</i><sub>0</sub>`)}.`, `tg α = ${fr(`<i>v</i><sub>y</sub>`, `<i>v</i><sub>0</sub>`)} = ${fr(`<i>U</i><i>l</i>`, `2<i>d</i><i>U</i><sub>0</sub>`)} = ${fr(`50 × 0.04`, `2 × 0.01 × 2000`)} = 0.05`, `<i>y</i> = <i>L</i>·tg α = 0.2 × 0.05&nbsp;m = 0.01&nbsp;m`, `The mass and the charge of the electron have cancelled out. The displacement is proportional to the voltage <i>U</i>, which is why an oscilloscope can measure voltages.`], r: `<i>y</i> = 1&nbsp;cm` },
    { t: "ret", titlu: "Remember", h: `<p>In a vacuum the charge carriers are electrons given off by the heated cathode (thermionic emission). The vacuum diode conducts in one direction; its current does not obey Ohm's law and reaches saturation. The triode amplifies signals.</p><p>Science profile: the cathode-ray tube has the electron gun, the deflection plates and the fluorescent screen.</p>` },
    { t: "marimi", lista: ["Lex", "Isat", "U", "I", "e", "me"] },
    { t: "concepte", lista: ["work function", "thermionic emission", "electron cloud", "vacuum diode", "saturation", "triode", "grid", "cathode rays", "electron gun", "deflection plates"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is thermionic emission?", opt: ["The emission of light by a heated metal", "The emission of electrons by a heated metal", "The ionisation of a gas by a flame", "The splitting of molecules into ions"], c: 1, ex: "When heated, some electrons gain more energy than the work function and leave the metal." },
    { id: "q2", tip: "unic", text: "What is the least work needed to remove an electron from a metal called?", opt: ["Ionisation energy", "Work function", "Electromotive force", "Work of the extraneous forces"], c: 1, ex: "The work function depends on the kind of metal." },
    { id: "q3", tip: "af", text: "Current passes through a vacuum diode in both directions.", c: false, ex: "False. At a reverse voltage the anode repels the electrons and no current flows." },
    { id: "q4", tip: "unic", text: "Why does the current through a vacuum diode not rise above the saturation value?", opt: ["The anode melts", "All electrons emitted in a second already reach the anode", "The voltage decreases", "The cathode cools"], c: 1, ex: "The current is limited by the number of electrons the cathode emits per second." },
    { id: "q5", tip: "af", text: "The current through a vacuum diode obeys Ohm's law.", c: false, ex: "False. Until saturation the current rises faster than the voltage, then stays constant." },
    { id: "q6", tip: "unic", text: "What is the role of the triode's grid?", opt: ["It heats the cathode", "It controls the current through the tube and allows signals to be amplified", "It gives off electrons", "It absorbs X-rays"], c: 1, ex: "A small change in the grid potential changes the current through the tube a lot." },
    { id: "q7", tip: "mult", text: "What advantages do semiconductor elements have over vacuum tubes?", opt: ["Smaller size", "No cathode to heat", "They use less energy", "They can carry any current, however large"], c: [0, 1, 2], ex: "Vacuum tubes remain in use precisely where large currents destroy semiconductors." },
    { id: "q8", tip: "unic", real: true, text: "What are cathode rays?", opt: ["Electromagnetic radiation", "A beam of electrons", "A beam of positive ions", "X-rays"], c: 1, ex: "After the electron was discovered, it was established that cathode rays are electrons given off by the cathode." },
    { id: "q9", tip: "unic", real: true, text: "The upper plate of the vertical deflection pair has the higher potential. Which way does the spot on the screen move?", opt: ["Up", "Down", "To the right", "It does not move"], c: 0, ex: "Being negatively charged, the electrons are attracted to the plate with the higher potential." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The saturation current of a vacuum diode is 10&nbsp;mA. How many electrons does the cathode give off in a second?",
      cer: [{ l: "N", u: U(16, ""), v: 6.25 }], indiciu: "At saturation all emitted electrons reach the anode: N = It/e.",
      rez: { seDa: [`${q("Isat")} = 10&nbsp;mA`, `${q("t")} = 1&nbsp;s`, `${q("e")} = ${EL}`], si: [`${q("Isat")} = 0.01&nbsp;A`], pasi: [`N = ${fr(`${q("Isat")}${q("t")}`, q("e"))} = ${fr("0.01 × 1", `1.6${p10(-19)}`)} = ${s("6.25", 16)}`], r: `N = ${s("6.25", 16)} electrons per second` } },
    { id: "p2", nivel: 2, text: `An electron starts from rest at the cathode of a diode and is accelerated by a voltage of 100&nbsp;V. Determine its kinetic energy and the speed with which it reaches the anode (me = ${s("9.1", -31, "kg")}).`,
      cer: [{ l: "E<sub>c</sub>", u: U(-17, "J"), v: 1.6 }, { l: q("v"), u: U(6, "m/s"), v: 5.93 }], indiciu: "The work of the field eU becomes kinetic energy: mv²/2 = eU.",
      rez: { seDa: [`${q("U")} = 100&nbsp;V`, `${q("e")} = ${EL}`, `${q("me")} = ${s("9.1", -31, "kg")}`], si: ["the data are in SI"], pasi: [`E<sub>c</sub> = ${q("e")}${q("U")} = 1.6${p10(-19)} × 100&nbsp;J = ${s("1.6", -17, "J")}`, `${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("me")))} = ${rad(fr(`2 × 1.6${p10(-17)}`, `9.1${p10(-31)}`))}&nbsp;m/s ≈ ${s("5.93", 6, "m/s")}`], r: `E<sub>c</sub> = ${s("1.6", -17, "J")}; ${q("v")} ≈ ${s("5.9", 6, "m/s")}` } },
    { id: "p3", nivel: 2, text: "A vacuum diode works at saturation with a current of 20&nbsp;mA at an anode voltage of 200&nbsp;V. What power does the anode receive and how much heat is released in it in a minute?",
      cer: [{ l: q("P"), u: "W", v: 4 }, { l: q("Qj"), u: "J", v: 240 }], indiciu: "The energy of the electrons striking the anode turns into heat: P = UI.",
      rez: { seDa: [`${q("I")} = 20&nbsp;mA`, `${q("U")} = 200&nbsp;V`, `${q("t")} = 1&nbsp;min`], si: [`${q("I")} = 0.02&nbsp;A`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("P")} = ${q("U")}${q("I")} = 200 × 0.02&nbsp;W = 4&nbsp;W`, `${q("Qj")} = ${q("P")}${q("t")} = 4 × 60&nbsp;J = 240&nbsp;J`], r: `${q("P")} = 4&nbsp;W; ${q("Qj")} = 240&nbsp;J` } },
    { id: "p4", nivel: 2, text: `The work function of tungsten is 4.5&nbsp;eV. Express it in joules and find the minimum speed an electron in the metal must have, perpendicular to the surface, to get out (me = ${s("9.1", -31, "kg")}).`,
      cer: [{ l: q("Lex"), u: U(-19, "J"), v: 7.2 }, { l: q("v"), u: U(6, "m/s"), v: 1.258 }], indiciu: "The kinetic energy of the electron must be at least equal to the work function.",
      rez: { seDa: [`${q("Lex")} = 4.5&nbsp;eV`, `${q("me")} = ${s("9.1", -31, "kg")}`], si: [`${q("Lex")} = 4.5 × 1.6${p10(-19)}&nbsp;J = ${s("7.2", -19, "J")}`], pasi: [`${fr(`${q("me")}${q("v")}<sup>2</sup>`, "2")} = ${q("Lex")} ⇒ ${q("v")} = ${rad(fr(`2${q("Lex")}`, q("me")))} = ${rad(fr(`2 × 7.2${p10(-19)}`, `9.1${p10(-31)}`))}&nbsp;m/s ≈ ${s("1.26", 6, "m/s")}`], r: `${q("Lex")} = ${s("7.2", -19, "J")}; ${q("v")} ≈ ${s("1.26", 6, "m/s")}` } },
    { id: "p5", nivel: 3, real: true, text: `In the electron gun of a tube, electrons start from rest and are accelerated by a voltage of 2&nbsp;kV. With what speed do they leave the gun and how long do they take to cover the 30&nbsp;cm to the screen (me = ${s("9.1", -31, "kg")})?`,
      cer: [{ l: q("v"), u: U(7, "m/s"), v: 2.652 }, { l: q("t"), u: U(-8, "s"), v: 1.131 }], indiciu: "mv²/2 = eU; after the gun the motion is uniform.",
      rez: { seDa: [`${q("U")} = 2&nbsp;kV`, "s = 30 cm", `${q("me")} = ${s("9.1", -31, "kg")}`], si: [`${q("U")} = 2000&nbsp;V`, "s = 0.3 m"], pasi: [`${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("me")))} = ${rad(fr(`2 × 1.6${p10(-19)} × 2000`, `9.1${p10(-31)}`))}&nbsp;m/s ≈ ${s("2.65", 7, "m/s")}`, `${q("t")} = ${fr("s", q("v"))} = ${fr("0.3", `2.65${p10(7)}`)}&nbsp;s ≈ ${s("1.13", -8, "s")}`], r: `${q("v")} ≈ ${s("2.65", 7, "m/s")}; ${q("t")} ≈ ${s("1.1", -8, "s")}` } },
    { id: "p6", nivel: 3, real: true, text: `An electron with a speed of ${s("2.65", 7, "m/s")} enters parallel to deflection plates 4&nbsp;cm long and 1&nbsp;cm apart. The voltage between the plates is 50&nbsp;V. How far does the electron move perpendicular to the plates by the time it leaves them (me = ${s("9.1", -31, "kg")})?`,
      cer: [{ l: "y", u: "mm", v: 1.0 }], indiciu: "Acceleration a = eU/(md); time t = l/v; displacement y = at²/2.",
      rez: { seDa: [`${q("v")} = ${s("2.65", 7, "m/s")}`, `${q("lf")} = 4&nbsp;cm`, `${q("d")} = 1&nbsp;cm`, `${q("U")} = 50&nbsp;V`], si: [`${q("lf")} = 0.04&nbsp;m; ${q("d")} = 0.01&nbsp;m`], pasi: [`${q("a")} = ${fr(`${q("e")}${q("U")}`, `${q("me")}${q("d")}`)} = ${fr(`1.6${p10(-19)} × 50`, `9.1${p10(-31)} × 0.01`)}&nbsp;m/s² ≈ ${s("8.8", 14, "m/s²")}`, `${q("t")} = ${fr(q("lf"), q("v"))} = ${fr("0.04", `2.65${p10(7)}`)}&nbsp;s ≈ ${s("1.51", -9, "s")}`, `y = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, "2")} = ${fr(`8.8${p10(14)} × (1.51${p10(-9)})<sup>2</sup>`, "2")}&nbsp;m ≈ ${s("1.0", -3, "m")}`], r: "y ≈ 1 mm" } }
  ]
};

/* ===================== 6.6 (e) ===================== */
T["6-6"] = {
  intro: "Ohm's and Joule's laws were discovered by experiment. The electron theory of metals derives them from the motion of free electrons and explains why resistance increases when heated. You will find out how slowly electrons actually move in a wire carrying current.",
  invata: [
    { t: "p", h: `Consider a section of conductor of length ${q("lf")} and cross-sectional area ${q("Sf")}. If ${q("nc")} is the concentration of free electrons, the section contains N = ${q("nc")}${q("lf")}${q("Sf")} electrons with a total charge ${q("nc")}${q("e")}${q("lf")}${q("Sf")}. Moving in an ordered way with the average speed ${q("vdr")}, all of them pass through section 1 in the time t = l/υ.` },
    { t: "fig", id: "foto-cablu66", foto: "img/t66-cablu.webp", alt: "A cut cable with copper strands coming out of it", cap: "A thick copper cable (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.6, y: 63.5, t: "The copper strands", d: "One cubic millimetre of copper contains about 8.4·10¹⁹ free electrons, roughly one from each atom.", k: ["f"] },
        { x: 64.0, y: 74.1, t: "The insulation", d: "Almost all its electrons are bound to atoms, so the current stays in the strands.", k: ["i"] },
        { x: 24.6, y: 39.7, t: "Why many thin strands", d: "The cable bends easily and the cross-sections of the strands add up.", k: ["s"] }
      ] },
    { t: "fig", id: "foto-drift66", foto: "img/t66-fir.webp", alt: "A portion of copper wire between sections 1 and 2; the electrons move to the left, opposite to the field E", cap: "Ordered motion of electrons in a section of conductor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 20.1, y: 60.8, t: "Sections 1 and 2", d: "In the time t = l/υ all the electrons between the sections pass through section 1. It is as if the same positive charge passed through section 2 the opposite way.", k: ["sec"] },
        { x: 41.7, y: 63.5, t: "Free electrons", d: "The electrons move in an ordered way, with the average speed υ, against the field.", k: ["el"] },
        { x: 32.7, y: 25.1, t: "The electric field", d: "The field acts on the electron with the force F = eE and gives it the acceleration a = eE/mₑ.", k: ["e"] },
        { x: 90.4, y: 45.0, t: "Direction of the current", d: "The direction of the current is opposite to the direction in which the electrons move.", k: ["i"] },
        { x: 41.7, y: 81.0, t: "Length of the section", d: "The section has the length l; the voltage across its ends is U = El.", k: ["l"] }
      ] },
    { t: "fbox", titlu: "current in the electron theory", f: `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}`, q: ["I", "nc", "e", "Sf", "vdr"], forme: { vdr: `${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)}` }, nota: "For copper n ≈ 8.4·10²⁸ m⁻³: at a current of a few amperes the average speed of the electrons is of the order of tenths of a millimetre per second." },
    { t: "fig", id: "foto-furtun66", foto: "img/t66-furtun.webp", alt: "A green hose on the grass connected to a tap; water flows from the other end", cap: "A comparison: a hose full of water (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.6, y: 17.2, t: "The tap", d: "When you open it, the pressure is quickly passed on through all the water in the hose.", k: ["r"] },
        { x: 18.6, y: 78.0, t: "The full hose", d: "The water that was already there comes out at once, not the water from the tap. In the same way, a wire is full of free electrons.", k: ["f"] },
        { x: 75.9, y: 74.1, t: "The end of the hose", d: "If the hose is empty, you have to wait. A metal wire is never empty.", k: ["c"] }
      ] },
    { t: "fig", id: "foto-intrerupator66", foto: "img/t66-intrerupator.webp", alt: "A finger pressing a switch while the lamp in the room is on", cap: "Why the lamp lights at once (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 42.0, y: 46.3, t: "The switch", d: "When the circuit closes, the electric field travels along the wires at almost the speed of light.", k: ["i"] },
        { x: 76.9, y: 7.9, t: "The lamp", d: "The electrons in it start moving at almost the same instant as those at the switch.", k: ["l"] },
        { x: 18.6, y: 50.3, t: "The wires in the wall", d: "In the home mains the current is alternating: the electrons oscillate in place over distances smaller than a micrometre.", k: ["f"] }
      ] },
    { t: "p", h: `The field gives the electron the acceleration ${q("a")} = ${fr(`${q("e")}${q("E")}`, q("me"))}. The accelerated motion lasts only until a collision with an ion, when the electron passes it the energy of the ordered motion and starts again from zero speed. If ${q("tau")} is the average time between collisions, the maximum speed is υmax = aτ and the average speed is half of it: ${q("vdr")} = ${fr(`${q("e")}${q("tau")}`, `2${q("me")}`)}${q("E")}.` },
    { t: "fig", id: "foto-bile66", foto: "img/t66-bile.webp", alt: "A tilted board with many pins and a few blue marbles", cap: "A comparison: marbles rolling between pins (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 39.4, y: 17.2, t: "The marbles", d: "They are like electrons: they speed up between two collisions.", k: ["b"] },
        { x: 21.9, y: 55.6, t: "The pins", d: "They are like the ions of the lattice: they stop the marble, which starts again.", k: ["c"] },
        { x: 74.4, y: 15.9, t: "The tilt", d: "It is like the voltage: the steeper the board, the larger the mean speed.", k: ["p"] },
        { x: 11.2, y: 92.6, t: "Where the comparison ends", d: "The ions vibrate, and electrons move randomly and very fast even without a field. The ordered motion is only added to the random one.", k: ["l"] }
      ] },
    { t: "def", titlu: "Ohm's law in the electron theory", h: `<p>Putting the average speed into I = neSυ and E = U/l gives ${q("I")} = ${fr(`${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`, `2${q("me")}`)} · ${fr(q("Sf"), q("lf"))}${q("U")}: the current is proportional to the voltage, that is, <b>Ohm's law</b>.</p><p>Comparing with R = ρl/S gives the resistivity of the metal:</p>` },
    { t: "fbox", titlu: "resistivity in the electron theory", f: `${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}`, q: ["rho", "me", "nc", "e", "tau"], forme: { tau: `${q("tau")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("rho")}`)}` }, nota: "When heated, the ions oscillate more strongly, collisions become more frequent, τ decreases and ρ increases. The concentration n hardly changes." },
    { t: "sim", nume: "drude" },
    { t: "p", h: `In each collision the electron passes the ions the kinetic energy ${q("me")}υmax²/2, and the metal heats up. Adding up the energy passed on in the time t by all the electrons of the conductor gives ${q("Qj")} = ${fr(`${q("U")}<sup>2</sup>`, q("Rr"))}${q("t")} = ${q("I")}<sup>2</sup>${q("Rr")}${q("t")}, that is, <b>Joule's law</b>.` },
    { t: "fig", id: "foto-prajitor66", foto: "img/t66-prajitor.webp", alt: "A toaster with glowing wires and a slice of bread", cap: "Electron collisions heat the wire (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 70.8, t: "The nichrome wires", d: "Nickel and chromium atoms are mixed irregularly, so collisions are very frequent and the resistivity is about 65 times larger than that of copper.", k: ["f"] },
        { x: 52.1, y: 52.9, t: "The bread", d: "It receives heat mainly by radiation.", k: ["p"] },
        { x: 88.5, y: 74.1, t: "The casing", d: "It heats up too. Do not take the bread out with a metal object while the toaster is plugged in.", k: ["c"] }
      ] },
    { t: "stop", q: "How does the average time τ between the electron's collisions with ions change when the metal is heated?",
      opt: ["It increases", "It decreases", "It does not change", "It becomes zero"], c: 1,
      ex: "The ions oscillate with larger amplitudes, the electrons hit them more often, so τ decreases and the resistivity increases.",
      indiciu: "Think about the oscillations of the lattice ions at a higher temperature." },
    { t: "exemplu", titlu: "Solved problem: the speed of electrons in a wire", enunt: "A current of 2&nbsp;A flows through a copper wire with a cross-sectional area of 1&nbsp;mm². The concentration of free electrons in copper is 8.4·10²⁸&nbsp;m⁻³. Determine the average speed of the ordered motion of the electrons.",
      seDa: [`${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8.4", 28, "m⁻³")}`, `${q("e")} = ${EL}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`],
      pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} = ${fr("2", `8.4${p10(28)} × 1.6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("1.5", -4, "m/s")}`], r: `${q("vdr")} ≈ 0.15&nbsp;mm/s` },
    { t: "fig", id: "foto-cabluri66", foto: "img/t66-cabluri.webp", alt: "Five black cables of different thickness with bare copper ends", cap: "Copper cables with different cross-sections (illustrative image, the cross-sections are examples). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.0, y: 19.3, t: "The thin cable", d: "It is suitable for small currents, for example for a lamp.", k: ["s"] },
        { x: 32.0, y: 56.2, t: "The medium cable", d: "It carries a larger current at the same electron speed, because I = neSυ.", k: ["m"] },
        { x: 32.0, y: 76.1, t: "The thick cable", d: "It is used for electric cookers and where the supply enters the house. The electrician chooses the cross-section according to the largest current.", k: ["g"] }
      ] },
    { t: "ist", img: "img/savant-drude.webp", sursa: "Illustrative portrait", titlu: "Paul Drude (1863–1906)", h: "German physicist. In 1900, three years after the discovery of the electron, he proposed the electronic theory of metals: free electrons move among the ions like the molecules of a gas. Hendrik Lorentz developed the theory further. Quantum mechanics later corrected it, but the basic idea is still used today." },
    { t: "p", uz: 1, h: `<b>From everyday life: electrons explain what we see</b> <table class="tab"><tr><th>What we observe</th><th>The explanation through the motion of electrons</th></tr><tr><td>The lamp lights at once</td><td>the electric field sets all the electrons in the wire in motion at almost the same time</td></tr><tr><td>The toaster wires glow while its cord stays almost cool</td><td>the current is the same, but in nichrome collisions are far more frequent than in copper, and the wire is thin</td></tr><tr><td>A thin extension cord warms up</td><td>at the same current electrons move faster through the thin wire and give the ions more energy</td></tr><tr><td>A fast-charging cable is thicker</td><td>more electrons pass through the larger cross-section each second without moving faster</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: how long an electron takes to reach the bulb", enunt: `The wire from the battery to the bulb is 5&nbsp;m long and the electrons drift at a mean speed of 0.15&nbsp;mm/s. How long would an electron take to cover this distance? How long does the electric field, whose speed is about 3·10<sup>8</sup>&nbsp;m/s, take to reach the bulb?`,
      seDa: [`<i>l</i> = 5&nbsp;m`, `<i>υ</i> = 0.15&nbsp;mm/s`, `<i>c</i> = 3·10<sup>8</sup>&nbsp;m/s`], si: [`<i>υ</i> = 1.5·10<sup>−4</sup>&nbsp;m/s`],
      pasi: [`<i>t</i><sub>1</sub> = ${fr(`<i>l</i>`, `<i>υ</i>`)} = ${fr(`5`, `1.5·10<sup>−4</sup>`)}&nbsp;s ≈ 3.3·10<sup>4</sup>&nbsp;s`, `<i>t</i><sub>2</sub> = ${fr(`<i>l</i>`, `<i>c</i>`)} = ${fr(`5`, `3·10<sup>8</sup>`)}&nbsp;s ≈ 1.7·10<sup>−8</sup>&nbsp;s`, `The electron would need more than 9 hours! The bulb lights at once because the electrons of the filament are already there and start moving as soon as the field arrives.`], r: `<i>t</i><sub>1</sub> ≈ 3.3·10<sup>4</sup>&nbsp;s (about 9&nbsp;h); <i>t</i><sub>2</sub> ≈ 1.7·10<sup>−8</sup>&nbsp;s` },
    { t: "exemplu", titlu: "Solved problem: how many times a second an electron collides", enunt: `The resistivity of copper is 1.7·10<sup>−8</sup>&nbsp;Ω·m and the concentration of free electrons is 8.4·10²⁸&nbsp;m⁻³. Find the mean interval between two collisions of an electron with the ions and the number of collisions in one second.`,
      seDa: [`<i>ρ</i> = 1.7·10<sup>−8</sup>&nbsp;Ω·m`, `<i>n</i> = 8.4·10²⁸&nbsp;m⁻³`, `<i>m</i><sub>e</sub> = 9.1·10<sup>−31</sup>&nbsp;kg`, `<i>e</i> = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`the data are in SI units`],
      pasi: [`<i>τ</i> = ${fr(`2<i>m</i><sub>e</sub>`, `<i>n</i><i>e</i><sup>2</sup><i>ρ</i>`)}`, `<i>n</i><i>e</i><sup>2</sup><i>ρ</i> = 8.4·10<sup>28</sup> × (1.6·10<sup>−19</sup>)<sup>2</sup> × 1.7·10<sup>−8</sup> ≈ 3.66·10<sup>−17</sup> (in SI units)`, `<i>τ</i> = ${fr(`18.2·10<sup>−31</sup>`, `3.66·10<sup>−17</sup>`)}&nbsp;s ≈ 5·10<sup>−14</sup>&nbsp;s`, `<i>N</i> = ${fr(`1`, `<i>τ</i>`)} ≈ 2·10<sup>13</sup>`, `That is twenty thousand billion collisions every second.`], r: `<i>τ</i> ≈ 5·10<sup>−14</sup>&nbsp;s; <i>N</i> ≈ 2·10<sup>13</sup>` },
    { t: "exemplu", titlu: "Solved problem: an extension cord that is too thin", enunt: `An electric heater draws a current of 10&nbsp;A. Compare the mean speed of the electrons and the heat released in one second on each metre of copper wire for an extension cord with a cross-section of 0.75&nbsp;mm² and one with 1.5&nbsp;mm². For copper <i>n</i> = 8.4·10²⁸&nbsp;m⁻³, <i>ρ</i> = 1.7·10<sup>−8</sup>&nbsp;Ω·m.`,
      seDa: [`<i>I</i> = 10&nbsp;A`, `<i>S</i><sub>1</sub> = 0.75&nbsp;mm²; <i>S</i><sub>2</sub> = 1.5&nbsp;mm²`, `<i>l</i> = 1&nbsp;m; <i>t</i> = 1&nbsp;s`], si: [`<i>S</i><sub>1</sub> = 0.75·10<sup>−6</sup>&nbsp;m²`, `<i>S</i><sub>2</sub> = 1.5·10<sup>−6</sup>&nbsp;m²`],
      pasi: [`<i>υ</i><sub>1</sub> = ${fr(`<i>I</i>`, `<i>n</i><i>e</i><i>S</i><sub>1</sub>`)} = ${fr(`10`, `8.4·10<sup>28</sup> × 1.6·10<sup>−19</sup> × 0.75·10<sup>−6</sup>`)}&nbsp;m/s ≈ 10<sup>−3</sup>&nbsp;m/s`, `<i>R</i><sub>1</sub> = ${fr(`<i>ρ</i><i>l</i>`, `<i>S</i><sub>1</sub>`)} ≈ 0.023&nbsp;Ω; <i>Q</i><sub>1</sub> = <i>I</i><sup>2</sup><i>R</i><sub>1</sub><i>t</i> ≈ 2.3&nbsp;J`, `With twice the cross-section the speed and the heat are two times smaller: <i>υ</i><sub>2</sub> ≈ 0.5&nbsp;mm/s; <i>Q</i><sub>2</sub> ≈ 1.1&nbsp;J.`, `The cord has two such wires. Do not keep it coiled or covered: the heat cannot escape and the insulation may melt.`], r: `<i>υ</i><sub>1</sub> ≈ 1&nbsp;mm/s; <i>υ</i><sub>2</sub> ≈ 0.5&nbsp;mm/s; <i>Q</i><sub>1</sub> ≈ 2.3&nbsp;J; <i>Q</i><sub>2</sub> ≈ 1.1&nbsp;J` },
    { t: "ret", titlu: "Remember", h: `<p>${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}; ${q("vdr")} = ${fr(`${q("e")}${q("tau")}`, `2${q("me")}`)}${q("E")}; ${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}.</p><p>The electron theory explains Ohm's and Joule's laws and the rise in resistivity on heating by the decrease of τ.</p>` },
    { t: "marimi", lista: ["I", "nc", "e", "Sf", "vdr", "me", "tau", "rho"] },
    { t: "concepte", lista: ["electron theory", "average speed", "collision", "average time", "Ohm's law", "Joule's law"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the current depend on, according to the formula I = neSυ?", opt: ["Only on the voltage", "On the concentration of electrons, their charge, the cross-sectional area and the average speed", "Only on the length of the wire", "On the mass of the electron"], c: 1, ex: "I = neSυ links the current to microscopic quantities." },
    { id: "q2", tip: "af", text: "The electrons in a wire carrying current move in an ordered way at speeds close to the speed of light.", c: false, ex: "False. The average speed of the ordered motion is of the order of tenths of a millimetre per second; it is the field that is set up at the speed of light." },
    { id: "q3", tip: "unic", text: "What happens to an electron when it collides with a lattice ion?", opt: ["It doubles its speed", "It passes the ion the energy of the ordered motion and starts it again from zero", "It joins the ion", "It leaves the metal"], c: 1, ex: "The energy passed to the ions heats the metal: this is how Joule's law is explained." },
    { id: "q4", tip: "unic", text: "Which factor mainly causes the resistivity of metals to rise when heated?", opt: ["A drop in the concentration of electrons", "A decrease in the average time between collisions", "An increase in the mass of the electron", "The wire getting longer"], c: 1, ex: "The concentration n drops by only about 1 % on heating by 1000 K; τ drops much more." },
    { id: "q5", tip: "comp", text: "The maximum speed of an electron before a collision is 0.4&nbsp;mm/s. Its average speed is ___ mm/s.", num: true, c: [0.2], ex: "In uniformly accelerated motion from rest the average speed is half of the final speed." },
    { id: "q6", tip: "af", text: "The electron theory of metals makes it possible to derive Ohm's law.", c: true, ex: "True: I comes out proportional to U." },
    { id: "q7", tip: "unic", text: "When the circuit of a lamp is closed, the ammeter first shows a larger current and then a smaller one. Why?", opt: ["The source runs down", "The filament heats up and its resistance increases", "The ammeter breaks", "The bulb cools"], c: 1, ex: "A cold filament has a resistance tens of times smaller than a glowing one." },
    { id: "q8", tip: "mult", text: "Which quantities appear in the expression for resistivity ρ = 2mₑ/(ne²τ)?", opt: ["The mass of the electron", "The concentration of free electrons", "The average time between collisions", "The length of the wire"], c: [0, 1, 2], ex: "Resistivity does not depend on the dimensions of the wire." },
    { id: "q9", tip: "unic", text: "How many times does the average speed of the electrons in a wire increase if the current increases 3 times?", opt: ["It stays the same", "3 times", "9 times", "1.7 times"], c: 1, ex: "υ = I/(neS) is proportional to I." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `A current of 2&nbsp;A flows through a copper wire with a cross-sectional area of 1&nbsp;mm². The concentration of free electrons is ${s("8.4", 28, "m⁻³")}. Determine the average speed of the ordered motion of the electrons.`,
      cer: [{ l: q("vdr"), u: U(-4, "m/s"), v: 1.488 }], indiciu: "υ = I/(neS).",
      rez: { seDa: [`${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8.4", 28, "m⁻³")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} = ${fr("2", `8.4${p10(28)} × 1.6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("1.49", -4, "m/s")}`], r: `${q("vdr")} ≈ ${s("1.5", -4, "m/s")}` } },
    { id: "p2", nivel: 1, text: `In a copper wire with a cross-sectional area of 2&nbsp;mm² the electrons move in an ordered way with an average speed of 0.1&nbsp;mm/s. Determine the current (n = ${s("8.4", 28, "m⁻³")}).`,
      cer: [{ l: q("I"), u: "A", v: 2.688 }], indiciu: "I = neSυ.",
      rez: { seDa: [`${q("vdr")} = 0.1&nbsp;mm/s`, `${q("Sf")} = 2&nbsp;mm²`, `${q("nc")} = ${s("8.4", 28, "m⁻³")}`], si: [`${q("vdr")} = ${s("1", -4, "m/s")}`, `${q("Sf")} = ${s("2", -6, "m²")}`], pasi: [`${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")} = 8.4${p10(28)} × 1.6${p10(-19)} × 2${p10(-6)} × 10<sup>−4</sup>&nbsp;A ≈ 2.69&nbsp;A`], r: `${q("I")} ≈ 2.7&nbsp;A` } },
    { id: "p3", nivel: 2, text: `Estimate the average time between two successive collisions of an electron in copper. The resistivity of copper is ${s("1.7", -8, "Ω·m")}, n = ${s("8.4", 28, "m⁻³")}, mₑ = ${s("9.1", -31, "kg")}.`,
      cer: [{ l: q("tau"), u: U(-14, "s"), v: 4.98 }], indiciu: "Express τ from ρ = 2mₑ/(ne²τ).",
      rez: { seDa: [`${q("rho")} = ${s("1.7", -8, "Ω·m")}`, `${q("nc")} = ${s("8.4", 28, "m⁻³")}`, `${q("me")} = ${s("9.1", -31, "kg")}`], si: ["the data are in SI"], pasi: [`${q("tau")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("rho")}`)} = ${fr(`2 × 9.1${p10(-31)}`, `8.4${p10(28)} × (1.6${p10(-19)})<sup>2</sup> × 1.7${p10(-8)}`)}&nbsp;s ≈ ${s("5", -14, "s")}`], r: `${q("tau")} ≈ ${s("5", -14, "s")}` } },
    { id: "p4", nivel: 2, text: `How long does an electron take to travel along a copper wire 1&nbsp;m long if a current of 2&nbsp;A flows through the wire, which has a cross-sectional area of 1&nbsp;mm² (n = ${s("8.4", 28, "m⁻³")})?`,
      cer: [{ l: q("t"), u: "s", v: 6720 }], indiciu: "Find the average speed, then t = l/υ.",
      rez: { seDa: [`${q("lf")} = 1&nbsp;m`, `${q("I")} = 2&nbsp;A`, `${q("Sf")} = 1&nbsp;mm²`, `${q("nc")} = ${s("8.4", 28, "m⁻³")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("vdr")} = ${fr(q("I"), `${q("nc")}${q("e")}${q("Sf")}`)} ≈ ${s("1.49", -4, "m/s")}`, `${q("t")} = ${fr(q("lf"), q("vdr"))} = ${fr("1", `1.49${p10(-4)}`)}&nbsp;s ≈ 6720&nbsp;s`], r: `${q("t")} ≈ 6720&nbsp;s ≈ 1.9&nbsp;h` } },
    { id: "p5", nivel: 2, text: `In a metal the concentration of free electrons is ${s("6", 28, "m⁻³")}, and the average time between collisions is ${s("3", -14, "s")}. Determine the resistivity of the metal (mₑ = ${s("9.1", -31, "kg")}).`,
      cer: [{ l: q("rho"), u: U(-8, "Ω·m"), v: 3.95 }], indiciu: "ρ = 2mₑ/(ne²τ).",
      rez: { seDa: [`${q("nc")} = ${s("6", 28, "m⁻³")}`, `${q("tau")} = ${s("3", -14, "s")}`], si: ["the data are in SI"], pasi: [`${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)} = ${fr(`1.82${p10(-30)}`, `6${p10(28)} × 2.56${p10(-38)} × 3${p10(-14)}`)}&nbsp;Ω·m ≈ ${s("3.95", -8, "Ω·m")}`], r: `${q("rho")} ≈ ${s("4", -8, "Ω·m")}` } },
    { id: "p6", nivel: 3, text: `A voltage of 0.17&nbsp;V is applied across the ends of a copper wire 1&nbsp;m long with a cross-sectional area of 1&nbsp;mm². Determine the field strength in the wire, the current and the average speed of the electrons (ρ = ${s("1.7", -8, "Ω·m")}, n = ${s("8.4", 28, "m⁻³")}).`,
      cer: [{ l: q("E"), u: "V/m", v: 0.17 }, { l: q("I"), u: "A", v: 10 }, { l: q("vdr"), u: U(-4, "m/s"), v: 7.44 }], indiciu: "E = U/l; R = ρl/S; I = U/R; υ = I/(neS).",
      rez: { seDa: [`${q("lf")} = 1&nbsp;m`, `${q("Sf")} = 1&nbsp;mm²`, `${q("U")} = 0.17&nbsp;V`, `${q("rho")} = ${s("1.7", -8, "Ω·m")}`], si: [`${q("Sf")} = ${s("1", -6, "m²")}`], pasi: [`${q("E")} = ${fr(q("U"), q("lf"))} = 0.17&nbsp;V/m`, `${q("Rr")} = ${q("rho")}${fr(q("lf"), q("Sf"))} = 0.017${O}; ${q("I")} = ${fr("0.17", "0.017")}&nbsp;A = 10&nbsp;A`, `${q("vdr")} = ${fr("10", `8.4${p10(28)} × 1.6${p10(-19)} × 10<sup>−6</sup>`)}&nbsp;m/s ≈ ${s("7.4", -4, "m/s")}`], r: `${q("E")} = 0.17&nbsp;V/m; ${q("I")} = 10&nbsp;A; ${q("vdr")} ≈ 0.74&nbsp;mm/s` } }
  ]
};

/* ===================== 6.7 (e) ===================== */
T["6-7"] = {
  intro: "A phone's processor holds billions of transistors, each smaller than a virus. You will find out how a transistor is built, how a small voltage in the emitter circuit controls a current in the collector circuit, and why transistors changed electronics.",
  invata: [
    { t: "p", h: `In the late 1940s John Bardeen, Walter Brattain and William Shockley invented the <b>transistor</b> (the semiconductor triode). It is a semiconductor crystal with three regions of extrinsic conduction: two n-type regions with a p-type one between them (the <b>n–p–n transistor</b>), or two p-type and one n-type (the <b>p–n–p transistor</b>).` },
    { t: "fig", id: "foto-primul67", foto: "img/t67-primul.webp", alt: "A plastic wedge with gold foil pressed by a spring onto a grey crystal", cap: "The first transistor, 1947 (replica, illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 48.7, y: 51.6, t: "The plastic wedge", d: "It holds the gold foil and presses it onto the crystal.", k: ["p"] },
        { x: 56.0, y: 57.5, t: "The gold foil", d: "It is cut at the tip with a blade. The two edges, less than 0.1 mm apart, are the emitter and the collector.", k: ["a"] },
        { x: 50.0, y: 74.7, t: "The germanium crystal", d: "It is the base. Its name comes from this device.", k: ["g"] },
        { x: 55.1, y: 35.1, t: "The spring", d: "It presses the wedge so that both contacts touch the crystal.", k: ["r"] }
      ] },
    { t: "fig", id: "foto-inventatori67", foto: "img/t67-inventatori.webp", alt: "Three physicists in suits in a laboratory, one seated at a bench with instruments", cap: "The inventors of the transistor (illustrative portrait). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 43.7, t: "John Bardeen (1908–1991)", d: "A theorist. He is the only person to have received the Nobel Prize in Physics twice: in 1956 for the transistor and in 1972 for the theory of superconductivity.", k: ["a"] },
        { x: 41.7, y: 74.1, t: "William Shockley (1910–1989)", d: "He conceived the junction transistor, the one studied in this lesson.", k: ["b"] },
        { x: 69.2, y: 47.6, t: "Walter Brattain (1902–1987)", d: "An experimenter. Together with Bardeen he made the first transistor in December 1947.", k: ["c"] },
        { x: 58.8, y: 84.7, t: "The apparatus", d: "They worked at Bell Laboratories in the USA. In 1956 they shared the Nobel Prize.", k: ["t"] }
      ] },
    { t: "fig", id: "foto-tranz67", foto: "img/t67-tranz.webp", alt: "A small transistor; on the left the three regions n, p, n of the crystal, on the right the symbol", cap: "The n–p–n transistor and its symbol. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 6.7, y: 63.5, t: "The emitter", d: "The region from which the majority carriers (here electrons) set off towards the base.", k: ["e"] },
        { x: 22.3, y: 25.1, t: "The base", d: "The middle region, very thin (about 10 μm). Most electrons cross it without recombining.", k: ["b"] },
        { x: 33.5, y: 63.5, t: "The collector", d: "The region that collects the carriers coming from the emitter through the base.", k: ["c"] },
        { x: 18.3, y: 66.1, t: "The two junctions", d: "The transistor has two p–n junctions with opposite forward directions; being very close, they affect each other.", k: ["j"] },
        { x: 79.6, y: 68.8, t: "The symbol", d: "The arrow on the emitter shows the forward direction of the current between emitter and base, from the p region to the n region.", k: ["simb"] },
        { x: 50.1, y: 74.1, t: "The legs", d: "They are connected to the emitter, the base and the collector. Their order depends on the model and is given in the data sheet.", k: ["pic"] }
      ] },
    { t: "fig", id: "foto-tipuri67", foto: "img/t67-tipuri.webp", alt: "Three transistors: a small plastic one, a round metal one and a large one with a metal tab", cap: "Transistors in different packages (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.0, y: 45.6, t: "A small transistor", d: "It is for small currents, up to a few hundred milliamperes. It is found in toys and robotics kits.", k: ["a"] },
        { x: 50.0, y: 38.4, t: "A transistor in a metal can", d: "The metal protects the crystal and gives off heat better.", k: ["b"] },
        { x: 69.3, y: 45.0, t: "A power transistor", d: "It lets through currents of a few amperes, for example through motors.", k: ["c"] },
        { x: 70.4, y: 18.5, t: "The metal tab", d: "It is screwed to a heat sink, because the transistor must not overheat.", k: ["d"] }
      ] },
    { t: "def", titlu: "The transistor", h: `<p>The middle region is called the <b>base</b> (B), and the outer ones the <b>emitter</b> (E) and the <b>collector</b> (C). The transistor is a system of two very close p–n junctions with opposite forward directions.</p><p>The transistor can <b>amplify</b> electric signals and can <b>close and open</b> circuits, like a switch with no moving parts.</p>` },
    { t: "p", h: `In the <b>common-base connection</b> the base belongs to both circuits: emitter–base and base–collector. The collector junction is connected in the reverse direction; on its own it lets through only a very small current of minority carriers. When the emitter junction is connected in the forward direction, electrons pass in large numbers from the emitter into the base. Since the base is thin, almost all of them reach the collector: the collector current is almost equal to the emitter current.` },
    { t: "p", h: `If the collector circuit holds a resistor of large resistance and a high-voltage source, a small change of voltage in the emitter circuit produces a large change of voltage across the resistor. This is how the transistor <b>amplifies</b> signals. For a p–n–p transistor the polarities of the sources are reversed.` },
    { t: "sim", nume: "tranz" },
    { t: "stop", q: "The emitter current of a transistor is 5&nbsp;mA and the base current 0.1&nbsp;mA. What is the collector current?",
      opt: ["5.1&nbsp;mA", "4.9&nbsp;mA", "0.1&nbsp;mA", "50&nbsp;mA"], c: 1,
      ex: "Charge does not build up: the emitter current splits between base and collector, Ic = 5 − 0.1 = 4.9 mA.",
      indiciu: "Apply the junction rule: the current going in equals the sum of the currents going out." },
    { t: "fig", id: "foto-integrat67", foto: "img/t67-integrat.webp", alt: "An opened integrated circuit: a silicon die in the centre connected to the pins by gold wires", cap: "An integrated circuit without its lid (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 50.3, t: "The silicon die", d: "It holds the transistors, diodes, resistors and capacitors, connected by very thin metal tracks.", k: ["s"] },
        { x: 59.5, y: 38.4, t: "The gold wires", d: "They are thinner than a hair and connect the die to the pins.", k: ["f"] },
        { x: 74.4, y: 74.1, t: "The pins", d: "They are soldered to the board of the device.", k: ["p"] },
        { x: 41.7, y: 19.8, t: "The package", d: "It protects the die from dust, light and knocks.", k: ["c"] }
      ] },
    { t: "p", h: `Modern technology made <b>integrated circuits</b> possible: semiconductor crystals holding a large number of diodes, transistors, resistors and capacitors. Thanks to them computers have shrunk to the size of a school bag and smaller. Diodes and transistors cannot work at high temperatures: the concentration of intrinsic carriers becomes so large that the impurities no longer play any role.` },
    { t: "ist", titlu: "Research in Moldova", h: "<p>The group led by Academician Sergiu Rădăuțanu obtained and studied new semiconductor substances. Under Academician Alexei Simașchevici semiconductor solar cells were developed, and Academician Andrei Andrieș's team obtained semiconductor fibres for optical communication.</p><div class='savanti'><figure><img src='img/savant-radautanu.webp' alt='Sergiu Rădăuțanu' loading='lazy'><figcaption><b>Sergiu Rădăuțanu</b>new semiconductor substances</figcaption></figure><figure><img src='img/savant-simaschevici.webp' alt='Alexei Simașchevici' loading='lazy'><figcaption><b>Alexei Simașchevici</b>semiconductor solar cells</figcaption></figure><figure><img src='img/savant-andries.webp' alt='Andrei Andrieș' loading='lazy'><figcaption><b>Andrei Andrieș</b>semiconductor fibres</figcaption></figure></div>" },
    { t: "fig", id: "foto-solara67", foto: "img/t67-solara.webp", alt: "A blue solar cell held by gloved hands in a laboratory", cap: "A silicon solar cell (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 52.9, t: "The silicon", d: "Close to the surface it has a p–n junction. Light creates electron–hole pairs and the field of the junction separates them.", k: ["s"] },
        { x: 37.2, y: 48.9, t: "The contact strips", d: "They collect the current from the whole surface.", k: ["c"] },
        { x: 47.6, y: 31.7, t: "The thin lines", d: "They are narrow so as to shade the silicon as little as possible.", k: ["l"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: what the transistor does</b> <table class="tab"><tr><th>Where</th><th>Its role</th><th>Effect</th></tr><tr><td>A phone processor</td><td>a switch</td><td>billions of transistors switch on and off, and this is how calculations are made</td></tr><tr><td>A portable speaker</td><td>an amplifier</td><td>the weak signal from the phone becomes loud sound</td></tr><tr><td>A lamp with a sensor</td><td>a switch</td><td>the small current of the sensor turns on a powerful bulb</td></tr><tr><td>A hearing aid</td><td>an amplifier</td><td>it makes weak sounds louder for a person who is hard of hearing</td></tr></table>` },
    { t: "fig", id: "foto-boxa67", foto: "img/t67-boxa.webp", alt: "A round speaker and a phone on a wooden table", cap: "A portable speaker amplifies the phone's signal (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.2, y: 52.9, t: "The speaker", d: "Its transistors control the large current in the loudspeaker. The energy comes from the speaker's own battery.", k: ["b"] },
        { x: 62.5, y: 66.1, t: "The phone", d: "It sends a very low-power signal by radio waves.", k: ["t"] },
        { x: 41.3, y: 65.6, t: "The indicator", d: "It is an LED showing that the speaker is on.", k: ["l"] }
      ] },
    { t: "fig", id: "foto-auditiv67", foto: "img/t67-auditiv.webp", alt: "A hearing aid and a round battery on a light cloth", cap: "A hearing aid (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.7, y: 30.7, t: "The microphones", d: "They turn sound into a weak electric signal.", k: ["m"] },
        { x: 46.1, y: 52.9, t: "The amplifier", d: "It is inside the case: an integrated circuit with a great many transistors boosts mainly the sounds the person does not hear well.", k: ["a"] },
        { x: 31.6, y: 39.7, t: "The tube", d: "It carries the amplified sound into the ear.", k: ["t"] },
        { x: 68.9, y: 63.5, t: "The battery", d: "It supplies the energy. Never leave button batteries within reach of small children: they are very dangerous if swallowed.", k: ["b"] }
      ] },
    { t: "fig", id: "foto-robot67", foto: "img/t67-robot.webp", alt: "A two-wheeled robot with an electronic board on top and a lit LED strip in front", cap: "A school robot with an LED strip (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 52.1, y: 43.0, t: "The board", d: "One of its pins can give only a few milliamperes, enough for the base of a transistor.", k: ["p"] },
        { x: 53.0, y: 69.3, t: "The LED strip", d: "It draws a much larger current, which passes through the collector of the transistor.", k: ["l"] },
        { x: 65.5, y: 55.6, t: "The ultrasonic sensor", d: "It measures the distance to an obstacle. Following its signal, the board can light the strip.", k: ["u"] },
        { x: 47.6, y: 58.2, t: "The batteries", d: "They supply the current for the strip and the motors. The transistor only controls it.", k: ["a"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: a robot switches on an LED strip", enunt: `A robot's board can supply only a few milliamperes on a pin, but the LED strip needs 0.5&nbsp;A. A transistor has a collector current 100 times larger than its base current. What base current is needed? What is the emitter current?`,
      seDa: [`<i>I</i><sub>c</sub> = 0.5&nbsp;A`, `<i>I</i><sub>c</sub> = 100·<i>I</i><sub>b</sub>`], si: [`the data are in SI units`],
      pasi: [`<i>I</i><sub>b</sub> = ${fr(`<i>I</i><sub>c</sub>`, `100`)} = ${fr(`0.5&nbsp;A`, `100`)} = 0.005&nbsp;A = 5&nbsp;mA`, `<i>I</i><sub>e</sub> = <i>I</i><sub>b</sub> + <i>I</i><sub>c</sub> = 0.005&nbsp;A + 0.5&nbsp;A = 0.505&nbsp;A`, `A small current controls one that is 100 times larger.`], r: `<i>I</i><sub>b</sub> = 5&nbsp;mA; <i>I</i><sub>e</sub> = 505&nbsp;mA` },
    { t: "exemplu", titlu: "Solved problem: the microphone amplifier", enunt: `A microphone changes the voltage in the emitter circuit by 10&nbsp;mV, and the collector current changes by 2&nbsp;mA. There is a 1&nbsp;kΩ resistor in the collector circuit. How many times is the voltage amplified?`,
      seDa: [`Δ<i>U</i><sub>1</sub> = 10&nbsp;mV`, `Δ<i>I</i><sub>c</sub> = 2&nbsp;mA`, `<i>R</i> = 1&nbsp;kΩ`], si: [`Δ<i>U</i><sub>1</sub> = 0.01&nbsp;V`, `Δ<i>I</i><sub>c</sub> = 2·10<sup>−3</sup>&nbsp;A`, `<i>R</i> = 10<sup>3</sup>&nbsp;Ω`],
      pasi: [`Δ<i>U</i><sub>2</sub> = <i>R</i>·Δ<i>I</i><sub>c</sub> = 10<sup>3</sup> × 2·10<sup>−3</sup>&nbsp;V = 2&nbsp;V`, `${fr(`Δ<i>U</i><sub>2</sub>`, `Δ<i>U</i><sub>1</sub>`)} = ${fr(`2&nbsp;V`, `0.01&nbsp;V`)} = 200`], r: `200 times` },
    { t: "exemplu", titlu: "Solved problem: the resistor in the base circuit", enunt: `A pin on a robot's board gives a voltage of 5&nbsp;V. To light the LED strip fully, the base of the transistor needs a current of 5&nbsp;mA. The voltage between base and emitter is 0.7&nbsp;V. What resistor must be connected between the pin and the base?`,
      seDa: [`<i>U</i> = 5&nbsp;V`, `<i>U</i><sub>1</sub> = 0.7&nbsp;V`, `<i>I</i> = 5&nbsp;mA`], si: [`<i>I</i> = 5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`The resistor and the base–emitter junction are in series, so the resistor is left with <i>U</i><sub>2</sub> = <i>U</i> − <i>U</i><sub>1</sub> = 4.3&nbsp;V.`, `<i>R</i> = ${fr(`<i>U</i><sub>2</sub>`, `<i>I</i>`)} = ${fr(`4.3&nbsp;V`, `5·10<sup>−3</sup>&nbsp;A`)} = 860&nbsp;Ω`, `Without the resistor the current would be far too large and both the transistor and the pin could be damaged.`], r: `<i>R</i> = 860&nbsp;Ω` },
    { t: "exemplu", titlu: "Solved problem: how many electrons are lost in the base", enunt: `The emitter current of an n–p–n transistor is 10&nbsp;mA. Of the electrons leaving the emitter, 99&nbsp;% reach the collector and the others recombine in the base. Find the collector current, the base current and the number of electrons that recombine in one second.`,
      seDa: [`<i>I</i><sub>E</sub> = 10&nbsp;mA`, `<i>I</i><sub>C</sub> = 0.99<i>I</i><sub>E</sub>`, `<i>e</i> = 1.6·10<sup>−19</sup>&nbsp;C`, `<i>t</i> = 1&nbsp;s`], si: [`<i>I</i><sub>E</sub> = 0.01&nbsp;A`],
      pasi: [`<i>I</i><sub>C</sub> = 0.99 × 10&nbsp;mA = 9.9&nbsp;mA`, `<i>I</i><sub>B</sub> = <i>I</i><sub>E</sub> − <i>I</i><sub>C</sub> = 0.1&nbsp;mA = 10<sup>−4</sup>&nbsp;A`, `<i>N</i> = ${fr(`<i>I</i><sub>B</sub><i>t</i>`, `<i>e</i>`)} = ${fr(`10<sup>−4</sup>`, `1.6·10<sup>−19</sup>`)} ≈ 6.3·10<sup>14</sup>`, `If the base were thick, far more electrons would recombine and the transistor would amplify poorly.`], r: `<i>I</i><sub>C</sub> = 9.9&nbsp;mA; <i>I</i><sub>B</sub> = 0.1&nbsp;mA; <i>N</i> ≈ 6.3·10<sup>14</sup>` },
    { t: "exemplu", titlu: "Solved problem: how long a hearing-aid battery lasts", enunt: `A hearing-aid battery has a voltage of 1.45&nbsp;V and a capacity of 300&nbsp;mA·h. The transistor amplifier draws a mean current of 1.5&nbsp;mA. How many days does the battery last if the device is worn 12&nbsp;h a day? What energy does it supply?`,
      seDa: [`<i>U</i> = 1.45&nbsp;V`, `<i>q</i> = 300&nbsp;mA·h`, `<i>I</i> = 1.5&nbsp;mA`], si: [`<i>q</i> = 0.3 × 3600&nbsp;C = 1080&nbsp;C`, `<i>I</i> = 1.5·10<sup>−3</sup>&nbsp;A`],
      pasi: [`<i>t</i> = ${fr(`<i>q</i>`, `<i>I</i>`)} = ${fr(`1080`, `1.5·10<sup>−3</sup>`)}&nbsp;s = 7.2·10<sup>5</sup>&nbsp;s = 200&nbsp;h`, `200 : 12 ≈ 16.7, so the battery lasts about 16 days.`, `<i>W</i> = <i>q</i><i>U</i> = 1080 × 1.45&nbsp;J ≈ 1570&nbsp;J`], r: `about 16 days; <i>W</i> ≈ 1570&nbsp;J` },
    { t: "ret", titlu: "Remember", h: `<p>The transistor has three regions (emitter, base, collector) and two very close p–n junctions. The collector current is almost equal to the emitter current.</p><p>A small change of voltage in the emitter circuit produces a large change of voltage in the collector circuit: the transistor amplifies signals.</p>` },
    { t: "concepte", lista: ["transistor", "n–p–n transistor", "p–n–p transistor", "base", "emitter", "collector", "common-base connection", "amplify", "integrated circuits"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How many p–n junctions does a transistor have?", opt: ["One", "Two", "Three", "None"], c: 1, ex: "Between emitter and base, and between base and collector." },
    { id: "q2", tip: "unic", text: "What is the middle region of the transistor called?", opt: ["Emitter", "Collector", "Base", "Grid"], c: 2, ex: "The base is very thin, about 10 μm." },
    { id: "q3", tip: "af", text: "The base of a transistor is thick so that as many electrons as possible recombine in it.", c: false, ex: "False. The base is thin so that most carriers pass into the collector." },
    { id: "q4", tip: "unic", text: "In the common-base connection the collector junction is connected", opt: ["in the forward direction", "in the reverse direction", "short-circuited", "not connected"], c: 1, ex: "With no current in the emitter, only the small current of minority carriers flows through the collector." },
    { id: "q5", tip: "mult", text: "What can a transistor do?", opt: ["Amplify signals", "Close and open circuits", "Produce electrical energy", "Rectify alternating current with a single junction"], c: [0, 1], ex: "The transistor is not a source of energy: amplification uses the energy of the source in the collector circuit." },
    { id: "q6", tip: "comp", text: "The emitter current is 10&nbsp;mA and the collector current 9.8&nbsp;mA. The base current is ___ mA.", num: true, c: [0.2], ex: "Ib = Ie − Ic = 0.2 mA." },
    { id: "q7", tip: "unic", text: "What changes in the circuit when the n–p–n transistor is replaced by a p–n–p one?", opt: ["Nothing", "The polarities of the sources are reversed", "The resistor is removed", "The collector is joined to the base"], c: 1, ex: "The forward directions of the junctions are reversed." },
    { id: "q8", tip: "af", text: "Transistors work well at any temperature.", c: false, ex: "False. At high temperatures conduction becomes intrinsic and the impurities no longer play any role." },
    { id: "q9", tip: "pot", text: "Match each term with its description.", st: ["The emitter", "The base", "The collector", "The integrated circuit"], dr: ["Collects the carriers that came through the base", "A crystal with many semiconductor elements", "The middle, very thin region", "Sends the majority carriers into the base"], c: [3, 2, 0, 1], ex: "The emitter sends, the base controls, the collector collects." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The emitter current of a transistor is 5&nbsp;mA and the base current 0.1&nbsp;mA. Determine the collector current.",
      cer: [{ l: sb("I", "C"), u: "mA", v: 4.9 }], indiciu: "The emitter current is the sum of the base and collector currents.",
      rez: { seDa: [`${sb("I", "E")} = 5&nbsp;mA`, `${sb("I", "B")} = 0.1&nbsp;mA`], si: ["the currents can stay in mA"], pasi: [`${sb("I", "E")} = ${sb("I", "B")} + ${sb("I", "C")} ⇒ ${sb("I", "C")} = 5 − 0.1 = 4.9&nbsp;mA`], r: `${sb("I", "C")} = 4.9&nbsp;mA` } },
    { id: "p2", nivel: 1, text: "A transistor has a base current of 0.1&nbsp;mA and a collector current of 4.9&nbsp;mA. How many times larger is the collector current than the base current?",
      cer: [{ l: "β", u: "", v: 49 }], indiciu: "Divide the collector current by the base current.",
      rez: { seDa: [`${sb("I", "B")} = 0.1&nbsp;mA`, `${sb("I", "C")} = 4.9&nbsp;mA`], si: ["the ratio does not depend on the unit"], pasi: [`β = ${fr(sb("I", "C"), sb("I", "B"))} = ${fr("4.9", "0.1")} = 49`], r: "β = 49" } },
    { id: "p3", nivel: 2, text: "In the emitter circuit the voltage changes by 0.05&nbsp;V, and the collector current changes by 1&nbsp;mA. The collector circuit holds a 10&nbsp;kΩ resistor. How many times is the voltage amplified?",
      cer: [{ l: "ΔU", u: "V", v: 10 }, { l: "K", u: "", v: 200 }], indiciu: "The change of voltage across the resistor is ΔU = ΔI·R.",
      rez: { seDa: [`Δ${sb("U", "E")} = 0.05&nbsp;V`, `Δ${sb("I", "C")} = 1&nbsp;mA`, `${q("Rr")} = 10&nbsp;kΩ`], si: [`Δ${sb("I", "C")} = 0.001&nbsp;A; ${q("Rr")} = 10&nbsp;000${O}`], pasi: [`ΔU = Δ${sb("I", "C")}${q("Rr")} = 0.001 × 10&nbsp;000&nbsp;V = 10&nbsp;V`, `K = ${fr("ΔU", `Δ${sb("U", "E")}`)} = ${fr("10", "0.05")} = 200`], r: "ΔU = 10 V; the voltage is amplified 200 times" } },
    { id: "p4", nivel: 2, text: "In the emitter circuit a current of 5&nbsp;mA flows at a voltage of 0.2&nbsp;V. The collector current of 4.9&nbsp;mA flows through a 2&nbsp;kΩ resistor. How many times larger is the power in the resistor than the power in the emitter circuit?",
      cer: [{ l: sb("P", "1"), u: "mW", v: 1 }, { l: sb("P", "2"), u: "mW", v: 48.02 }], indiciu: "P₁ = UI; P₂ = I²R.",
      rez: { seDa: [`${sb("U", "E")} = 0.2&nbsp;V; ${sb("I", "E")} = 5&nbsp;mA`, `${sb("I", "C")} = 4.9&nbsp;mA; ${q("Rr")} = 2&nbsp;kΩ`], si: [`${sb("I", "E")} = 0.005&nbsp;A; ${sb("I", "C")} = 0.0049&nbsp;A; ${q("Rr")} = 2000${O}`], pasi: [`${sb("P", "1")} = 0.2 × 0.005&nbsp;W = 0.001&nbsp;W = 1&nbsp;mW`, `${sb("P", "2")} = ${sb("I", "C")}<sup>2</sup>${q("Rr")} = 0.0049² × 2000&nbsp;W ≈ 0.048&nbsp;W = 48&nbsp;mW`, `${fr(sb("P", "2"), sb("P", "1"))} ≈ 48`], r: "The power is about 48 times larger; the energy comes from the source in the collector circuit" } },
    { id: "p5", nivel: 2, text: "The filament of a vacuum triode is heated at 6.3&nbsp;V with a current of 0.3&nbsp;A. How much energy is used just for heating in 8&nbsp;h? A transistor needs no such energy.",
      cer: [{ l: q("P"), u: "W", v: 1.89 }, { l: "W", u: "kJ", v: 54.43 }], indiciu: "P = UI; W = Pt.",
      rez: { seDa: [`${q("U")} = 6.3&nbsp;V`, `${q("I")} = 0.3&nbsp;A`, `${q("t")} = 8&nbsp;h`], si: [`${q("t")} = 28&nbsp;800&nbsp;s`], pasi: [`${q("P")} = ${q("U")}${q("I")} = 6.3 × 0.3&nbsp;W = 1.89&nbsp;W`, `W = ${q("P")}${q("t")} = 1.89 × 28&nbsp;800&nbsp;J ≈ 54&nbsp;400&nbsp;J`], r: `${q("P")} = 1.89&nbsp;W; W ≈ 54.4&nbsp;kJ` } },
    { id: "p6", nivel: 3, text: "An integrated circuit holds 10⁹ transistors per 1&nbsp;cm². What area is there for one transistor, and what side would a square of that area have?",
      cer: [{ l: sb("S", "1"), u: U(-13, "m²"), v: 1 }, { l: "a", u: "nm", v: 316.2 }], indiciu: "Divide the area by the number of transistors and take the square root.",
      rez: { seDa: ["N = 10⁹", `${q("S")} = 1&nbsp;cm²`], si: [`${q("S")} = ${s("1", -4, "m²")}`], pasi: [`${sb("S", "1")} = ${fr(q("S"), "N")} = ${fr(`10<sup>−4</sup>`, `10<sup>9</sup>`)}&nbsp;m² = ${s("1", -13, "m²")}`, `a = ${rad(sb("S", "1"))} = ${rad(`10<sup>−13</sup>`)}&nbsp;m ≈ ${s("3.16", -7, "m")} ≈ 316&nbsp;nm`], r: `${sb("S", "1")} = 10<sup>−13</sup>&nbsp;m²; a ≈ 316&nbsp;nm` } }
  ]
};

/* ===================== 6.8 (e) ===================== */
T["6-8"] = {
  intro: "How many grams of copper are deposited on the cathode in an hour? How long must a part stay in the bath to coat it with silver? The answer comes from the laws of electrolysis, found by Michael Faraday in 1833, which also pointed to the existence of an elementary electric charge.",
  invata: [
    { t: "p", h: `Suppose N positive ions have reached the cathode, each with mass ${sb("m", "0i")} and charge ${sb("q", "0i")}. The deposited mass is ${q("mdep")} = N${sb("m", "0i")}, and the charge carried ${q("q")} = N${sb("q", "0i")}. Their ratio does not depend on N: ${fr(q("mdep"), q("q"))} = ${fr(sb("m", "0i"), sb("q", "0i"))} = ${q("kel")}.` },
    { t: "fig", id: "foto-argintare68", foto: "img/t68-argintare.webp", alt: "A spoon lifted out of a vessel with solution; next to it a silver plate", cap: "Silver-plating a spoon (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.1, y: 52.9, t: "The spoon is the cathode", d: "Here each Ag⁺ ion receives one electron and becomes a silver atom.", k: ["c"] },
        { x: 58.6, y: 74.1, t: "The silver plate is the anode", d: "Its atoms pass into the solution as ions, so the plate gets thinner while the concentration of the solution stays the same.", k: ["a"] },
        { x: 41.7, y: 80.7, t: "The solution", d: "It carries the ions. Industrial silver baths contain toxic substances, so the work is done only in specialised workshops.", k: ["s"] },
        { x: 50.3, y: 15.9, t: "The wire", d: "It connects the spoon to the negative terminal of the source. The deposited mass depends on the current and the time.", k: ["f"] }
      ] },
    { t: "def", titlu: "Faraday's first law", h: `<p>The mass of substance deposited at an electrode is <b>directly proportional to the electric charge</b> carried through the electrolyte.</p><p>The coefficient ${q("kel")} is called the <b>electrochemical equivalent</b>: it is numerically equal to the mass deposited when a charge of 1&nbsp;C passes through the electrolyte. Its unit is kg/C.</p>` },
    { t: "fbox", titlu: "Faraday's first law", f: `${q("mdep")} = ${q("kel")}${q("q")} = ${q("kel")}${q("I")}${q("t")}`, q: ["mdep", "kel", "q", "I", "t"], forme: { kel: `${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)}`, t: `${q("t")} = ${fr(q("mdep"), `${q("kel")}${q("I")}`)}`, I: `${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)}` }, nota: "The form m = kIt holds for a constant current." },
    { t: "p", h: `The mass of an ion is ${fr(q("Mm"), q("NA"))}, and its charge is ${q("val")}${q("e")}, where ${q("val")} is the valence. Then ${q("kel")} = ${fr(q("Mm"), `${q("NA")}${q("e")}${q("val")}`)}. The product of two universal constants, ${q("Fy")} = ${q("NA")}${q("e")} = 96&nbsp;500&nbsp;C/mol, is called the <b>Faraday constant</b>. The ratio ${fr(q("Mm"), q("val"))} is called the <b>chemical equivalent</b>.` },
    { t: "def", titlu: "Faraday's second law", h: `<p>The electrochemical equivalent of a substance is <b>directly proportional to its chemical equivalent</b>: ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))}.</p>` },
    { t: "fbox", titlu: "the combined law of electrolysis", f: `${q("mdep")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))} · ${q("I")}${q("t")}`, q: ["mdep", "Fy", "Mm", "val", "I", "t"], nota: "For copper (Cu²⁺): k = 0.064/(96 500 × 2) ≈ 3.3·10⁻⁷ kg/C; for silver (Ag⁺): k ≈ 1.12·10⁻⁶ kg/C." },
    { t: "sim", nume: "galvanizare" },
    { t: "stop", q: "The same current passes through two baths in series, one with AgNO₃ solution and the other with CuSO₄. On which cathode is a larger mass of metal deposited?",
      opt: ["On the copper one", "On the silver one", "Equal masses are deposited", "Nothing is deposited"], c: 1,
      ex: "The charge is the same, but k(Ag) = 0.108/96 500 ≈ 1.12·10⁻⁶ kg/C is larger than k(Cu) = 0.064/(2 × 96 500) ≈ 3.3·10⁻⁷ kg/C.",
      indiciu: "Compare the chemical equivalents M/n of the two metals." },
    { t: "fig", id: "foto-bai68", foto: "img/t68-bai.webp", alt: "Two beakers connected in series: one with silver plates, the other with copper plates in blue solution", cap: "Two baths in series: the same charge, different masses (illustrative image, the masses are an example). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.9, y: 39.7, t: "The silver anode", d: "Silver passes into the solution as Ag⁺ ions.", k: ["a"] },
        { x: 38.2, y: 39.7, t: "The silver cathode", d: "Each electron deposits one silver atom.", k: ["c"] },
        { x: 61.8, y: 39.7, t: "The copper anode", d: "Copper passes into the solution as Cu²⁺ ions.", k: ["d"] },
        { x: 75.1, y: 39.7, t: "The copper cathode", d: "One copper atom needs two electrons, and the atom is also lighter. That is why the mass is about 3.4 times smaller.", k: ["e"] },
        { x: 50.3, y: 25.1, t: "The connecting wire", d: "The baths are in series, so the same charge passes through both.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-balanta68", foto: "img/t68-balanta.webp", alt: "A balance with a display holding a copper plate, next to a beaker with blue solution", cap: "Weighing the cathode after electrolysis (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43.9, y: 43.0, t: "The copper plate (the cathode)", d: "It is rinsed and dried before weighing, otherwise the water adds to the mass.", k: ["p"] },
        { x: 20.1, y: 55.6, t: "The display", d: "It shows 24.7 g. Before the experiment the plate had 23.2 g, so 1.5 g of copper was deposited.", k: ["a"] },
        { x: 75.1, y: 63.5, t: "The CuSO₄ solution", d: "It is toxic: wear gloves and goggles and do not pour it down the sink.", k: ["s"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: a student measures the electrochemical equivalent", enunt: "A student determines the electrochemical equivalent of copper. The electrolysis of CuSO₄ solution lasted 30&nbsp;min at a current of 2.5&nbsp;A. The mass of the cathode was 23.2&nbsp;g before and 24.7&nbsp;g after the experiment. What value did the student get?",
      seDa: [`${q("t")} = 30&nbsp;min`, `${q("I")} = 2.5&nbsp;A`, `${sb("m", "1")} = 23.2&nbsp;g; ${sb("m", "2")} = 24.7&nbsp;g`], si: [`${q("t")} = 1800&nbsp;s`, `${q("mdep")} = ${sb("m", "2")} − ${sb("m", "1")} = 1.5&nbsp;g = ${s("1.5", -3, "kg")}`],
      pasi: [`${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`1.5${p10(-3)}`, "2.5 × 1800")}&nbsp;kg/C ≈ ${s("3.3", -7, "kg/C")}`], r: `${q("kel")} ≈ ${s("3.3", -7, "kg/C")}, the same as the value calculated from M/(Fn)` },
    { t: "p", h: `The laws of electrolysis mattered a great deal in physics. Faraday noticed that chemically equivalent atoms carry equal amounts of electricity. The elementary charge can be found from the combined law: ${q("e")} = ${fr(`${q("Mm")}${q("I")}${q("t")}`, `${q("mdep")}${q("NA")}${q("val")}`)}. With today's data the result is 1.6·10⁻¹⁹&nbsp;C. George Stoney was the first to estimate this charge in this way, in 1874.` },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "19th-century photograph", titlu: "Michael Faraday (1791–1867)", h: "English physicist and chemist, self-taught, the son of a blacksmith. He discovered electromagnetic induction, established the laws of electrolysis and introduced the terms electrode, anode, cathode, ion and electrolyte. He introduced the idea of a field, on which Maxwell's theory was built." },
    { t: "ist", img: "img/savant-stoney.webp", sursa: "Illustrative portrait", titlu: "George Johnstone Stoney (1826–1911)", h: "Irish physicist. In 1874 he showed that in electrolysis charge is carried in equal portions and made the first estimate of the elementary charge, about 10⁻²⁰ C. It was some 16 times too small, because the number of molecules was not yet well known. In 1891 he proposed the name “electron” for this portion." },
    { t: "fig", id: "foto-robinet68", foto: "img/t68-robinet.webp", alt: "A shiny tap with water drops above a white sink", cap: "A chrome-plated tap (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.7, y: 43.7, t: "The chromium layer", d: "It is thinner than one micrometre, but hard and shiny.", k: ["c"] },
        { x: 58.8, y: 45.0, t: "The nickel layer", d: "It lies under the chromium, is thicker and protects the brass from corrosion.", k: ["n"] },
        { x: 51.3, y: 11.2, t: "The handle", d: "If it is plastic, it first gets a conducting layer, otherwise it cannot be a cathode.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-memorie68", foto: "img/t68-memorie.webp", alt: "A green memory module with a row of golden contacts along its edge", cap: "The gold-plated contacts of a memory module (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 63.2, y: 74.1, t: "The gold-plated contacts", d: "Gold conducts well and does not oxidise. The layer is under one micrometre.", k: ["c"] },
        { x: 46.1, y: 39.7, t: "The integrated circuits", d: "They store the data with the help of billions of transistors and capacitors.", k: ["m"] },
        { x: 34.6, y: 58.2, t: "The notch", d: "It prevents the module from being inserted the wrong way round.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-aurite68", foto: "img/t68-aurite.webp", alt: "A grey ring, a golden ring and a chain on a stone", cap: "A ring before and after gold-plating (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.8, y: 62.2, t: "The ring before plating", d: "It is carefully cleaned of grease, otherwise the gold does not stick.", k: ["i"] },
        { x: 54.7, y: 62.2, t: "The gold-plated ring", d: "Its surface has a gold layer usually a few micrometres thick or thinner.", k: ["a"] },
        { x: 89.3, y: 58.2, t: "The chain", d: "It has a large area, so for the same thickness it needs more gold.", k: ["l"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: metal layers deposited by electrolysis</b> <table class="tab"><tr><th>The object</th><th>The layer</th><th>What it is for</th></tr><tr><td>Silver-plated cutlery</td><td>silver, 20–30 μm</td><td>shine and hygiene with far less silver than solid cutlery</td></tr><tr><td>The tap</td><td>nickel, about 10 μm, then chromium, under 1 μm</td><td>nickel protects against corrosion, chromium does not scratch easily</td></tr><tr><td>Computer memory contacts</td><td>gold, under 1 μm</td><td>gold does not oxidise, so the contact stays good</td></tr><tr><td>The food can</td><td>tin, about 1 μm</td><td>the steel does not touch the food</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: how long it takes to silver-plate a teaspoon", enunt: `A teaspoon with an area of 50&nbsp;cm² must be covered with a silver layer 20&nbsp;μm thick. The current is 0.5&nbsp;A. How long does the spoon stay in the bath? The density of silver is 10&nbsp;500&nbsp;kg/m³ and its electrochemical equivalent is 1.12·10<sup>−6</sup>&nbsp;kg/C.`,
      seDa: [`<i>S</i> = 50&nbsp;cm²`, `<i>h</i> = 20&nbsp;μm`, `<i>I</i> = 0.5&nbsp;A`, `<i>ρ</i> = 10&nbsp;500&nbsp;kg/m³`, `<i>k</i> = 1.12·10<sup>−6</sup>&nbsp;kg/C`], si: [`<i>S</i> = 5·10<sup>−3</sup>&nbsp;m²`, `<i>h</i> = 2·10<sup>−5</sup>&nbsp;m`],
      pasi: [`<i>m</i> = <i>ρ</i><i>S</i><i>h</i> = 10&nbsp;500 × 5·10<sup>−3</sup> × 2·10<sup>−5</sup>&nbsp;kg = 1.05·10<sup>−3</sup>&nbsp;kg`, `<i>t</i> = ${fr(`<i>m</i>`, `<i>k</i><i>I</i>`)} = ${fr(`1.05·10<sup>−3</sup>`, `1.12·10<sup>−6</sup> × 0.5`)}&nbsp;s ≈ 1.9·10<sup>3</sup>&nbsp;s ≈ 31&nbsp;min`, `Check it in the simulation: silver, 0.5 A, 31 min.`], r: `<i>t</i> ≈ 31&nbsp;min; about 1&nbsp;g of silver is deposited on the spoon` },
    { t: "exemplu", titlu: "Solved problem: how much gold is on the contacts of a memory module", enunt: `A memory module has 288 contacts, each with an area of 2.5&nbsp;mm², covered with a gold layer 0.8&nbsp;μm thick. What mass of gold was deposited and what charge passed through the bath? In the solution gold is in the form of ions with valence 1; <i>M</i> = 0.197&nbsp;kg/mol, <i>ρ</i> = 19&nbsp;300&nbsp;kg/m³.`,
      seDa: [`<i>N</i> = 288`, `<i>S</i><sub>1</sub> = 2.5&nbsp;mm²`, `<i>h</i> = 0.8&nbsp;μm`, `<i>n</i> = 1`], si: [`<i>S</i><sub>1</sub> = 2.5·10<sup>−6</sup>&nbsp;m²`, `<i>h</i> = 8·10<sup>−7</sup>&nbsp;m`],
      pasi: [`<i>S</i> = <i>N</i><i>S</i><sub>1</sub> = 288 × 2.5·10<sup>−6</sup>&nbsp;m² = 7.2·10<sup>−4</sup>&nbsp;m²`, `<i>m</i> = <i>ρ</i><i>S</i><i>h</i> = 19&nbsp;300 × 7.2·10<sup>−4</sup> × 8·10<sup>−7</sup>&nbsp;kg ≈ 1.1·10<sup>−5</sup>&nbsp;kg`, `<i>q</i> = ${fr(`<i>m</i><i>F</i><i>n</i>`, `<i>M</i>`)} = ${fr(`1.1·10<sup>−5</sup> × 96&nbsp;500 × 1`, `0.197`)}&nbsp;C ≈ 5.4&nbsp;C`, `That is only 11 mg of gold. Millions of old devices add up to kilograms, so electronics should be recycled.`], r: `<i>m</i> ≈ 1.1·10<sup>−5</sup>&nbsp;kg = 11&nbsp;mg; <i>q</i> ≈ 5.4&nbsp;C` },
    { t: "exemplu", titlu: "Solved problem: the energy for one kilogram of refined copper", enunt: `Copper for cables is refined by electrolysis at a voltage of 0.3&nbsp;V. What charge passes through the bath for 1&nbsp;kg of copper and how much energy is used? For copper <i>k</i> = 3.3·10<sup>−7</sup>&nbsp;kg/C.`,
      seDa: [`<i>m</i> = 1&nbsp;kg`, `<i>U</i> = 0.3&nbsp;V`, `<i>k</i> = 3.3·10<sup>−7</sup>&nbsp;kg/C`], si: [`the data are in SI units`],
      pasi: [`<i>q</i> = ${fr(`<i>m</i>`, `<i>k</i>`)} = ${fr(`1`, `3.3·10<sup>−7</sup>`)}&nbsp;C ≈ 3·10<sup>6</sup>&nbsp;C`, `<i>W</i> = <i>q</i><i>U</i> = 3·10<sup>6</sup> × 0.3&nbsp;J = 9·10<sup>5</sup>&nbsp;J`, `1 kW·h = 3.6·10<sup>6</sup>&nbsp;J, so <i>W</i> = 0.25&nbsp;kW·h: what a 2&nbsp;kW kettle uses in 7.5 minutes.`], r: `<i>q</i> ≈ 3·10<sup>6</sup>&nbsp;C; <i>W</i> ≈ 9·10<sup>5</sup>&nbsp;J = 0.25&nbsp;kW·h` },
    { t: "ret", titlu: "Remember", h: `<p>${q("mdep")} = ${q("kel")}${q("I")}${q("t")} (first law); ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))} (second law); ${q("Fy")} = 96&nbsp;500&nbsp;C/mol.</p><p>The electrochemical equivalent is the mass deposited when a charge of 1&nbsp;C passes.</p>` },
    { t: "marimi", lista: ["mdep", "kel", "q", "I", "t", "Mm", "val", "Fy", "NA"] },
    { t: "concepte", lista: ["Faraday's first law", "electrochemical equivalent", "Faraday constant", "chemical equivalent", "Faraday's second law", "combined law of electrolysis"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "According to Faraday's first law, what does the mass deposited at an electrode depend on?", opt: ["On the concentration of the solution", "On the charge carried through the electrolyte", "On the shape of the electrodes", "On the voltage"], c: 1, ex: "m = kq: the mass is proportional to the charge." },
    { id: "q2", tip: "unic", text: "What is the SI unit of the electrochemical equivalent?", opt: ["C/kg", "kg/C", "kg/mol", "C/mol"], c: 1, ex: "k = m/q, so kg/C." },
    { id: "q3", tip: "af", text: "The same charge passes through two electrolytes of different concentrations. The masses of the same substance deposited are equal.", c: true, ex: "True: the mass depends on the charge and the substance, not on the concentration." },
    { id: "q4", tip: "comp", text: "The Faraday constant is F = ___ C/mol.", num: true, c: [96500], ex: "F = NAe ≈ 6.02·10²³ × 1.6·10⁻¹⁹ ≈ 96 500 C/mol." },
    { id: "q5", tip: "unic", text: "What is the chemical equivalent?", opt: ["The ratio of the molar mass to the valence", "The mass deposited when 1 C passes", "The product NAe", "The mass of an ion"], c: 0, ex: "The chemical equivalent is M/n." },
    { id: "q6", tip: "unic", text: "How many times does the deposited mass increase if the current is doubled and the time tripled?", opt: ["2 times", "3 times", "5 times", "6 times"], c: 3, ex: "m = kIt increases 2 × 3 = 6 times." },
    { id: "q7", tip: "mult", text: "Which quantities must be known to find the elementary charge from electrolysis?", opt: ["The deposited mass and the time", "The current", "The molar mass and the valence", "Avogadro's number"], c: [0, 1, 2, 3], ex: "e = MIt/(mNAn)." },
    { id: "q8", tip: "af", text: "The electrochemical equivalent of copper (Cu²⁺) is smaller than that of silver (Ag⁺).", c: true, ex: "True: M/n is 0.032 kg/mol for copper and 0.108 kg/mol for silver." },
    { id: "q9", tip: "pot", text: "Match each quantity with its unit.", st: ["Electrochemical equivalent", "Faraday constant", "Molar mass", "Electric charge"], dr: ["kg/mol", "C", "kg/C", "C/mol"], c: [2, 3, 0, 1], ex: "[k] = kg/C; [F] = C/mol; [M] = kg/mol; [q] = C." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `What charge passed through the electrolyte while 1.7&nbsp;g of zinc was deposited on the cathode? The electrochemical equivalent of zinc is ${s("3.4", -7, "kg/C")}.`,
      cer: [{ l: q("q"), u: "C", v: 5000 }], indiciu: "Express the charge from m = kq.",
      rez: { seDa: [`${q("mdep")} = 1.7&nbsp;g`, `${q("kel")} = ${s("3.4", -7, "kg/C")}`], si: [`${q("mdep")} = ${s("1.7", -3, "kg")}`], pasi: [`${q("q")} = ${fr(q("mdep"), q("kel"))} = ${fr(`1.7${p10(-3)}`, `3.4${p10(-7)}`)}&nbsp;C = 5000&nbsp;C`], r: `${q("q")} = 5000&nbsp;C` } },
    { id: "p2", nivel: 1, text: "Determine the electrochemical equivalent and the mass of copper deposited in an hour at a current of 5&nbsp;A. For copper M = 0.064&nbsp;kg/mol, n = 2.",
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 3.316 }, { l: q("mdep"), u: "g", v: 5.969 }], indiciu: "k = M/(Fn); m = kIt.",
      rez: { seDa: [`${q("Mm")} = 0.064&nbsp;kg/mol`, `${q("val")} = 2`, `${q("I")} = 5&nbsp;A`, `${q("t")} = 1&nbsp;h`], si: [`${q("t")} = 3600&nbsp;s`], pasi: [`${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)} = ${fr("0.064", "96&nbsp;500 × 2")}&nbsp;kg/C ≈ ${s("3.32", -7, "kg/C")}`, `${q("mdep")} = ${q("kel")}${q("I")}${q("t")} = 3.32${p10(-7)} × 5 × 3600&nbsp;kg ≈ ${s("5.97", -3, "kg")}`], r: `${q("kel")} ≈ ${s("3.3", -7, "kg/C")}; ${q("mdep")} ≈ 5.97&nbsp;g` } },
    { id: "p3", nivel: 2, text: `In the electrolysis of zinc sulfate solution 10.2&nbsp;g of zinc was deposited in an hour. The electrochemical equivalent of zinc is ${s("3.4", -7, "kg/C")}, and the resistance of the bath is 3&nbsp;Ω. Determine the voltage between the electrodes.`,
      cer: [{ l: q("I"), u: "A", v: 8.333 }, { l: q("U"), u: "V", v: 25 }], indiciu: "Find the current from m = kIt, then U = IR.",
      rez: { seDa: [`${q("mdep")} = 10.2&nbsp;g`, `${q("t")} = 1&nbsp;h`, `${q("kel")} = ${s("3.4", -7, "kg/C")}`, `${q("Rr")} = 3${O}`], si: [`${q("mdep")} = ${s("1.02", -2, "kg")}`, `${q("t")} = 3600&nbsp;s`], pasi: [`${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)} = ${fr(`1.02${p10(-2)}`, `3.4${p10(-7)} × 3600`)}&nbsp;A ≈ 8.33&nbsp;A`, `${q("U")} = ${q("I")}${q("Rr")} = 8.33 × 3&nbsp;V ≈ 25&nbsp;V`], r: `${q("U")} ≈ 25&nbsp;V` } },
    { id: "p4", nivel: 2, text: `In 10&nbsp;h of electrolysis 144&nbsp;g of silver was deposited on the electrode, and the power used was 200&nbsp;W. The electrochemical equivalent of silver is ${s("1.12", -6, "kg/C")}. Determine the resistance of the electrolyte.`,
      cer: [{ l: q("I"), u: "A", v: 3.571 }, { l: q("Rr"), u: "Ω", v: 15.68 }], indiciu: "Find the current from m = kIt, then R = P/I².",
      rez: { seDa: [`${q("t")} = 10&nbsp;h`, `${q("mdep")} = 144&nbsp;g`, `${q("P")} = 200&nbsp;W`, `${q("kel")} = ${s("1.12", -6, "kg/C")}`], si: [`${q("t")} = 36&nbsp;000&nbsp;s`, `${q("mdep")} = 0.144&nbsp;kg`], pasi: [`${q("I")} = ${fr(q("mdep"), `${q("kel")}${q("t")}`)} = ${fr("0.144", `1.12${p10(-6)} × 36&nbsp;000`)}&nbsp;A ≈ 3.57&nbsp;A`, `${q("Rr")} = ${fr(q("P"), `${q("I")}<sup>2</sup>`)} = ${fr("200", "3.57²")}${O} ≈ 15.7${O}`], r: `${q("Rr")} ≈ 15.7${O}` } },
    { id: "p5", nivel: 2, text: `A student kept a part in CuSO₄ solution for 20&nbsp;min at a current of 1.5&nbsp;A, and the mass of the part increased by 0.6&nbsp;g. What value of the electrochemical equivalent did the student get?`,
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 3.333 }], indiciu: "k = m/(It).",
      rez: { seDa: [`${q("t")} = 20&nbsp;min`, `${q("I")} = 1.5&nbsp;A`, `${q("mdep")} = 0.6&nbsp;g`], si: [`${q("t")} = 1200&nbsp;s`, `${q("mdep")} = ${s("6", -4, "kg")}`], pasi: [`${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`6${p10(-4)}`, "1.5 × 1200")}&nbsp;kg/C ≈ ${s("3.33", -7, "kg/C")}`], r: `${q("kel")} ≈ ${s("3.3", -7, "kg/C")}` } },
    { id: "p6", nivel: 3, text: "A statuette with a surface area of 60&nbsp;cm² is the cathode of a bath of AgNO₃ solution. How long does it take to be covered with a layer of silver 75&nbsp;μm thick at a current of 2&nbsp;A? For silver M = 0.108&nbsp;kg/mol, n = 1, density 10&nbsp;500&nbsp;kg/m³.",
      cer: [{ l: q("mdep"), u: "g", v: 4.725 }, { l: q("t"), u: "min", v: 35.18 }], indiciu: "m = ρSh; k = M/(Fn); t = m/(kI).",
      rez: { seDa: [`${q("S")} = 60&nbsp;cm²`, "h = 75 μm", `${q("I")} = 2&nbsp;A`, `${q("Mm")} = 0.108&nbsp;kg/mol; ${q("val")} = 1`, "ρ = 10 500 kg/m³"], si: [`${q("S")} = ${s("6", -3, "m²")}`, `h = ${s("7.5", -5, "m")}`], pasi: [`${q("mdep")} = ρ${q("S")}h = 10&nbsp;500 × 6${p10(-3)} × 7.5${p10(-5)}&nbsp;kg ≈ ${s("4.73", -3, "kg")}`, `${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)} = ${fr("0.108", "96&nbsp;500")}&nbsp;kg/C ≈ ${s("1.12", -6, "kg/C")}`, `${q("t")} = ${fr(q("mdep"), `${q("kel")}${q("I")}`)} = ${fr(`4.73${p10(-3)}`, `1.12${p10(-6)} × 2`)}&nbsp;s ≈ 2110&nbsp;s`], r: `${q("t")} ≈ 2110&nbsp;s ≈ 35&nbsp;min` } }
  ]
};

/* ===================== 6.9 (e) ===================== */
T["6-9"] = {
  intro: "Why does the current through a gas sometimes stop at a fixed value however much you raise the voltage, and then rise sharply? You will find out how ionisation by collisions turns a few electrons into an avalanche and under what conditions the discharge becomes self-sustained.",
  invata: [
    { t: "p", h: `The tube holding the gas being studied has two electrodes, the cathode and the anode, and the voltage between them is changed with a potentiometer. An ionizer forms a constant number of carriers every second. Electrons and negative ions go to the anode, positive ions to the cathode; on reaching the electrodes they are neutralised.` },
    { t: "fig", id: "foto-montaj69", foto: "img/t69-montaj.webp", alt: "A glass tube with two electrodes, a voltage source and a meter on a laboratory table", cap: "A set-up for studying discharges in gases (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.1, y: 49.7, t: "The cathode", d: "The positive ions arrive here.", k: ["c"] },
        { x: 65.0, y: 54.2, t: "The anode", d: "The electrons and the negative ions arrive here.", k: ["a"] },
        { x: 49.9, y: 62.2, t: "The gas tube", d: "Without an ionizer it has very few free carriers and hardly conducts.", k: ["t"] },
        { x: 11.2, y: 58.2, t: "The source", d: "Its voltage is changed from zero to large values. Only the teacher works with it.", k: ["s"] },
        { x: 85.6, y: 58.2, t: "The meter", d: "The current in the tube is very small, of the order of microamperes, so a microammeter is used.", k: ["m"] }
      ] },
    { t: "fig", id: "foto-iu69", foto: "img/t41-fond.webp", alt: "Graph of current against voltage: linear rise OA, slower rise AB, saturation BC and sharp rise CD", cap: "The current–voltage characteristic of a discharge in a gas. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 79.4, t: "Section OA", d: "At low voltages the current is proportional to the voltage: Ohm's law holds.", k: ["oa"] },
        { x: 41.7, y: 55.6, t: "Section AB", d: "The current rises more slowly: more and more carriers reach the electrodes before they recombine.", k: ["ab"] },
        { x: 63.2, y: 46.3, t: "Saturation BC", d: "Every second as many carriers reach the electrodes as the ionizer forms. The saturation current Iₛ no longer rises with the voltage.", k: ["bc"] },
        { x: 75.9, y: 26.5, t: "Section CD", d: "The current rises sharply: the accelerated electrons ionise molecules in collisions and new carriers appear.", k: ["cd"] }
      ] },
    { t: "def", titlu: "The saturation current", h: `<p>When all the carriers formed by the ionizer in a second reach the electrodes, the current reaches the <b>saturation</b> value ${q("Isat")}. If the ionizer is switched off, no new carriers appear and the discharge stops: it is a <b>non-self-sustained discharge</b>.</p>` },
    { t: "p", h: `Over the mean free path ${q("lmb")} between two collisions the field does the work L = eEλ on a carrier with charge e, which increases its kinetic energy. Ions are larger and collide more often, so their free path ${sb("λ", "i")} is much smaller than that of electrons ${sb("λ", "e")}.` },
    { t: "def", titlu: "Ionisation by collisions", h: `<p>When the energy an electron gains between two collisions reaches the ionisation energy, it can ionise the molecule it hits: <b>ionisation by electron collisions</b> takes place. The condition is ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "e")}.</p><p>After each ionisation there are two free electrons, then 4, 8, 16…: an <b>electron avalanche</b> forms. Without an ionizer the discharge is still non-self-sustained.</p>` },
    { t: "fig", id: "foto-zapada69", foto: "img/t69-zapada.webp", alt: "A snow avalanche spreading out on a steep slope", cap: "A comparison: a snow avalanche (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.9, y: 7.9, t: "The start", d: "A few lumps of snow are enough, just as one free electron is enough.", k: ["p"] },
        { x: 35.7, y: 39.7, t: "The growth", d: "Moving snow sets more snow in motion. In the same way each electron frees others.", k: ["c"] },
        { x: 64.0, y: 74.1, t: "At the end", d: "The mass is huge compared with the beginning. After 20 doublings one electron becomes a million.", k: ["j"] }
      ] },
    { t: "fbox", titlu: "the condition for ionisation by collisions", f: `${q("W0")} = ${q("e")}${q("E")}${q("lmb")}`, q: ["W0", "e", "E", "lmb"], forme: { E: `${q("E")} = ${fr(q("W0"), `${q("e")}${q("lmb")}`)}` }, nota: "For electrons λe is used; for ions, λi, which is much smaller, so ions need a much stronger field." },
    { t: "sim", nume: "avalansa" },
    { t: "p", h: `At still higher voltages the field reaches the value at which positive ions also cause ionisation by collisions: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "i")}. The ions strike the cathode hard and knock electrons out of it, which start new avalanches. The discharge goes on after the ionizer is switched off: it becomes a <b>self-sustained discharge</b>. This relation is the condition for the change from a non-self-sustained to a self-sustained discharge.` },
    { t: "sim", nume: "descarcare" },
    { t: "stop", q: "What happens to the saturation current if the ionizer forms twice as many carriers per second?",
      opt: ["It halves", "It doubles", "It does not change", "It becomes zero"], c: 1,
      ex: "At saturation all carriers formed in a second reach the electrodes, so Iₛ is proportional to their number.",
      indiciu: "Think about what the saturation current depends on." },
    { t: "fig", id: "foto-detector69", foto: "img/t69-detector.webp", alt: "A smoke detector taken apart: the circuit board, a round metal chamber and the white cover", cap: "An ionisation smoke detector, opened (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 42.8, y: 41.0, t: "The ionisation chamber", d: "A very weak radioactive source ionises the air in it. The current is the saturation current, so the discharge is not self-sustained. The chamber must never be opened.", k: ["c"] },
        { x: 31.2, y: 63.5, t: "The integrated circuit", d: "It notices that smoke has reduced the current and sets off the alarm.", k: ["i"] },
        { x: 28.8, y: 47.6, t: "The buzzer", d: "It is a piezoelectric disc that makes the sound of the alarm.", k: ["d"] },
        { x: 67.0, y: 37.0, t: "The slots", d: "Smoke enters through them. Do not paint or cover them.", k: ["g"] }
      ] },
    { t: "fig", id: "foto-aragaz69", foto: "img/t69-aragaz.webp", alt: "A gas burner; a spark jumps from an electrode with a white insulator and the gas lights", cap: "The electric ignition of a gas cooker (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.3, y: 71.4, t: "The electrode", d: "It has a ceramic insulator. A voltage of about 10 kV appears on it.", k: ["e"] },
        { x: 41.7, y: 50.3, t: "The spark", d: "It is a very short self-sustained discharge: the avalanches turn the air into a conductor.", k: ["s"] },
        { x: 22.3, y: 41.0, t: "The flame", d: "The spark heats the gas at a single point, then the burning spreads. If the gas does not light within a few seconds, close the tap and air the room.", k: ["f"] }
      ] },
    { t: "ist", img: "img/savant-townsend.webp", sursa: "Illustrative portrait", titlu: "John Sealy Townsend (1868–1957)", h: "A physicist born in Ireland, a student of J. J. Thomson and a professor at Oxford. Around 1900 he explained the sharp rise of the current in gases: electrons accelerated by the field ionise molecules by collisions and form avalanches. The electron avalanche is still called the “Townsend avalanche” today." },
    { t: "p", uz: 1, h: `<b>From everyday life: the electron avalanche in practice</b> <table class="tab"><tr><th>Where</th><th>What happens</th><th>What it is for</th></tr><tr><td>A Geiger counter</td><td>a radioactive particle starts an avalanche</td><td>each avalanche is heard as a click</td></tr><tr><td>A spark plug</td><td>the high voltage produces an avalanche in air</td><td>it ignites the fuel</td></tr><tr><td>A neon tube</td><td>the gas is at low pressure</td><td>the discharge starts in a weaker field</td></tr><tr><td>A lighter or a cooker with electric ignition</td><td>a spark jumps between two points</td><td>it ignites the gas</td></tr><tr><td>A smoke detector</td><td>a weak ionizer keeps up a saturation current</td><td>smoke reduces the current and sets off the alarm; there is no avalanche here</td></tr></table>` },
    { t: "fig", id: "foto-geiger69", foto: "img/t69-geiger.webp", alt: "A device with a metal probe on a cable next to a piece of rock", cap: "A Geiger counter (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 77.4, y: 52.9, t: "The probe", d: "It contains the Geiger tube. A single particle that ionises the gas starts an avalanche.", k: ["s"] },
        { x: 26.4, y: 63.5, t: "The device", d: "It counts the current pulses and gives a click for each one.", k: ["a"] },
        { x: 47.6, y: 74.1, t: "The rock sample", d: "Granite, for example, has a little uranium and thorium, so the probe clicks slightly more often near it. This is not dangerous.", k: ["p"] }
      ] },
    { t: "fig", id: "foto-tub69", foto: "img/t69-tub.webp", alt: "A glass tube with a metal cylinder and a thin wire along its axis", cap: "A Geiger–Müller tube (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.4, y: 56.9, t: "The metal cylinder", d: "It is the cathode. It receives the positive ions.", k: ["c"] },
        { x: 53.6, y: 47.9, t: "The thin wire", d: "It is the anode. Near it the field is very strong, so the avalanches form here.", k: ["a"] },
        { x: 80.4, y: 38.4, t: "The gas", d: "It is rarefied, so that the free path of the electrons is long.", k: ["g"] },
        { x: 13.4, y: 56.9, t: "The contacts", d: "A voltage of a few hundred volts is applied through them.", k: ["b"] }
      ] },
    { t: "exemplu", titlu: "Solved problem: the Geiger counter", enunt: `One free electron starts an avalanche in which the number of electrons doubles 20 times. How many electrons reach the anode and what charge do they carry?`,
      seDa: [`20 doublings`, `${q("e")} = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`the data are in SI units`],
      pasi: [`<i>N</i> = 2<sup>20</sup> = 1&nbsp;048&nbsp;576 ≈ 1.05·10<sup>6</sup>`, `The charge: <i>q</i> = <i>N</i>${q("e")} = 1.05·10<sup>6</sup> × 1.6·10<sup>−19</sup>&nbsp;C ≈ 1.7·10<sup>−13</sup>&nbsp;C`], r: `<i>N</i> ≈ 1.05·10<sup>6</sup>; <i>q</i> ≈ 1.7·10<sup>−13</sup>&nbsp;C` },
    { t: "exemplu", titlu: "Solved problem: why do neon tubes have low pressure?", enunt: `The ionisation energy of a gas is 15&nbsp;eV, and the mean free path of an electron at atmospheric pressure is 5·10<sup>−6</sup>&nbsp;m. What field is needed for ionisation by collisions? And if the pressure falls 100 times and the free path grows 100 times?`,
      seDa: [`${q("W0")} = 15&nbsp;eV`, `<i>λ</i><sub>1</sub> = 5·10<sup>−6</sup>&nbsp;m`, `<i>λ</i><sub>2</sub> = 100·<i>λ</i><sub>1</sub>`], si: [`${q("W0")} = 2.4·10<sup>−18</sup>&nbsp;J`, `<i>λ</i><sub>2</sub> = 5·10<sup>−4</sup>&nbsp;m`],
      pasi: [`<i>E</i><sub>1</sub> = ${fr(`${q("W0")}`, `${q("e")}<i>λ</i><sub>1</sub>`)} = ${fr(`2.4·10<sup>−18</sup>`, `1.6·10<sup>−19</sup> × 5·10<sup>−6</sup>`)}&nbsp;V/m = 3·10<sup>6</sup>&nbsp;V/m`, `<i>E</i><sub>2</sub> = ${fr(`<i>E</i><sub>1</sub>`, `100`)} = 3·10<sup>4</sup>&nbsp;V/m: at low pressure the discharge starts much more easily.`], r: `<i>E</i><sub>1</sub> = 3·10<sup>6</sup>&nbsp;V/m; <i>E</i><sub>2</sub> = 3·10<sup>4</sup>&nbsp;V/m` },
    { t: "exemplu", titlu: "Solved problem: the spark of a gas cooker", enunt: `When a gas cooker is lit, the spark jumps between the electrode and the burner, 4&nbsp;mm apart. In air the avalanche starts at a field of about 3·10<sup>6</sup>&nbsp;V/m. What voltage is needed? What charge passes through the spark if its energy is 2&nbsp;mJ?`,
      seDa: [`<i>d</i> = 4&nbsp;mm`, `<i>E</i> = 3·10<sup>6</sup>&nbsp;V/m`, `<i>W</i> = 2&nbsp;mJ`], si: [`<i>d</i> = 4·10<sup>−3</sup>&nbsp;m`, `<i>W</i> = 2·10<sup>−3</sup>&nbsp;J`],
      pasi: [`<i>U</i> = <i>E</i><i>d</i> = 3·10<sup>6</sup> × 4·10<sup>−3</sup>&nbsp;V = 12&nbsp;000&nbsp;V = 12&nbsp;kV`, `<i>q</i> = ${fr(`<i>W</i>`, `<i>U</i>`)} = ${fr(`2·10<sup>−3</sup>`, `12&nbsp;000`)}&nbsp;C ≈ 1.7·10<sup>−7</sup>&nbsp;C`, `The voltage is high, but the charge and the energy are very small. Still, do not touch the electrode: the shock is unpleasant.`], r: `<i>U</i> = 12&nbsp;kV; <i>q</i> ≈ 1.7·10<sup>−7</sup>&nbsp;C` },
    { t: "exemplu", titlu: "Solved problem: the current in a smoke detector", enunt: `In the chamber of a smoke detector the ionizer forms 6·10<sup>8</sup> ion pairs per second. What saturation current passes through the chamber? When smoke enters, the current falls by 30&nbsp;%, because the ions stick to the smoke particles and recombine. How many carriers of one sign now reach the electrode in one second?`,
      seDa: [`<i>N</i> = 6·10<sup>8</sup>`, `<i>t</i> = 1&nbsp;s`, `<i>e</i> = 1.6·10<sup>−19</sup>&nbsp;C`], si: [`the data are in SI units`],
      pasi: [`<i>I</i><sub>s</sub> = ${fr(`<i>N</i><i>e</i>`, `<i>t</i>`)} = ${fr(`6·10<sup>8</sup> × 1.6·10<sup>−19</sup>`, `1`)}&nbsp;A ≈ 9.6·10<sup>−11</sup>&nbsp;A`, `<i>N</i><sub>1</sub> = 0.7<i>N</i> = 4.2·10<sup>8</sup>`, `Such a small current is amplified by the transistors of the integrated circuit, which sets off the alarm.`], r: `<i>I</i><sub>s</sub> ≈ 9.6·10<sup>−11</sup>&nbsp;A; <i>N</i><sub>1</sub> = 4.2·10<sup>8</sup>` },
    { t: "exemplu", titlu: "Solved problem: when the avalanche starts", enunt: `The electrodes of a tube are 1&nbsp;cm apart. At a pressure of 2&nbsp;kPa the mean free path of the electrons is 250&nbsp;μm and the ionisation energy is 15&nbsp;eV. From what voltage does ionisation by electron collisions start? And if the pressure rises to 4&nbsp;kPa?`,
      seDa: [`<i>d</i> = 1&nbsp;cm`, `<i>λ</i><sub>1</sub> = 250&nbsp;μm`, `<i>W</i><sub>0</sub> = 15&nbsp;eV`], si: [`<i>d</i> = 0.01&nbsp;m`, `<i>λ</i><sub>1</sub> = 2.5·10<sup>−4</sup>&nbsp;m`, `<i>W</i><sub>0</sub> = 2.4·10<sup>−18</sup>&nbsp;J`],
      pasi: [`<i>E</i><sub>1</sub> = ${fr(`<i>W</i><sub>0</sub>`, `<i>e</i><i>λ</i><sub>1</sub>`)} = ${fr(`2.4·10<sup>−18</sup>`, `1.6·10<sup>−19</sup> × 2.5·10<sup>−4</sup>`)}&nbsp;V/m = 6·10<sup>4</sup>&nbsp;V/m`, `<i>U</i><sub>1</sub> = <i>E</i><sub>1</sub><i>d</i> = 6·10<sup>4</sup> × 0.01&nbsp;V = 600&nbsp;V`, `At twice the pressure the free path is halved, so twice the voltage is needed: <i>U</i><sub>2</sub> = 1200&nbsp;V. Check it in the simulation.`], r: `<i>U</i><sub>1</sub> = 600&nbsp;V; <i>U</i><sub>2</sub> = 1200&nbsp;V` },
    { t: "ret", titlu: "Remember", h: `<p>The characteristic of a discharge in a gas: the ohmic section, saturation (${q("Isat")}, non-self-sustained) and the sharp rise due to ionisation by collisions.</p><p>Ionisation by collisions: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "e")}; the electron avalanche. The discharge becomes self-sustained when the ions ionise too: ${q("W0")} = ${q("e")}${q("E")}${sb("λ", "i")}.</p>` },
    { t: "marimi", lista: ["Isat", "W0", "E", "lmb", "e"] },
    { t: "concepte", lista: ["saturation", "non-self-sustained discharge", "mean free path", "ionisation by collisions", "electron avalanche", "self-sustained discharge"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the horizontal section BC of the characteristic of a discharge in a gas show?", opt: ["Breakdown of the gas", "Saturation: all the carriers formed reach the electrodes", "Switching off the ionizer", "Ohm's law"], c: 1, ex: "The saturation current no longer rises with the voltage." },
    { id: "q2", tip: "af", text: "At low voltages the current through an ionised gas obeys Ohm's law.", c: true, ex: "True: on section OA the current is proportional to the voltage." },
    { id: "q3", tip: "unic", text: "Why do electrons cause ionisation by collisions in weaker fields than ions?", opt: ["They have a larger charge", "They have a much longer mean free path", "They are heavier", "They move randomly"], c: 1, ex: "The work of the field over the free path is eEλ, and λe ≫ λi." },
    { id: "q4", tip: "comp", text: "After 4 successive ionisations starting from one electron there are ___ electrons.", num: true, c: [16], ex: "The number doubles with each ionisation: 2, 4, 8, 16." },
    { id: "q5", tip: "unic", text: "Under what condition does a non-self-sustained discharge become self-sustained?", opt: ["When the ionizer switches off", "When positive ions also cause ionisation by collisions", "When the current reaches saturation", "When the voltage decreases"], c: 1, ex: "The ions knock electrons out of the cathode, and the avalanches keep going without an ionizer." },
    { id: "q6", tip: "mult", text: "How can the saturation current be changed?", opt: ["By changing the strength of the ionizer", "By raising the voltage on section BC", "By changing the number of carriers formed per second", "By changing the shape of the graph"], c: [0, 2], ex: "On the saturation section the current does not depend on the voltage." },
    { id: "q7", tip: "af", text: "An electron avalanche is a self-sustained discharge.", c: false, ex: "False. If only electrons ionise, the discharge stops along with the ionizer." },
    { id: "q8", tip: "unic", text: "What work does the field do on the electron over the mean free path?", opt: ["L = eE/λ", "L = eEλ", "L = Eλ/e", "L = eλ"], c: 1, ex: "The force eE acts over the distance λ." },
    { id: "q9", tip: "unic", text: "What happens on section CD if the ionizer is switched off before the discharge becomes self-sustained?", opt: ["The current keeps rising", "The discharge stops", "The current stays at saturation", "An arc appears"], c: 1, ex: "Without initial carriers no new avalanches form." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An ionizer forms 10¹⁰ pairs of singly charged ions per second in a gas tube. What is the saturation current?",
      cer: [{ l: q("Isat"), u: U(-9, "A"), v: 1.6 }], indiciu: "At saturation all the charges formed in a second reach the electrodes.",
      rez: { seDa: ["N = 10¹⁰ s⁻¹", `${q("e")} = ${EL}`], si: ["the data are in SI"], pasi: [`${q("Isat")} = N${q("e")} = 10<sup>10</sup> × 1.6${p10(-19)}&nbsp;A = ${s("1.6", -9, "A")}`], r: `${q("Isat")} = ${s("1.6", -9, "A")}` } },
    { id: "p2", nivel: 1, text: "The saturation current through a gas tube is 3&nbsp;μA. How many carriers with charge e reach an electrode in a minute?",
      cer: [{ l: "N", u: U(15, ""), v: 1.125 }], indiciu: "q = It; N = q/e.",
      rez: { seDa: [`${q("Isat")} = 3&nbsp;μA`, `${q("t")} = 1&nbsp;min`], si: [`${q("Isat")} = ${s("3", -6, "A")}`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("q")} = ${q("Isat")}${q("t")} = 3${p10(-6)} × 60&nbsp;C = ${s("1.8", -4, "C")}`, `N = ${fr(q("q"), q("e"))} = ${fr(`1.8${p10(-4)}`, `1.6${p10(-19)}`)} ≈ ${s("1.13", 15)}`], r: `N ≈ ${s("1.1", 15)}` } },
    { id: "p3", nivel: 2, text: "The ionisation energy of a gas's molecules is 15&nbsp;eV and the mean free path of the electrons is 5&nbsp;μm. At what field strength does ionisation by electron collisions begin?",
      cer: [{ l: q("E"), u: U(6, "V/m"), v: 3 }], indiciu: "W₀ = eEλ; express the energy in joules or note that W₀/e = 15 V.",
      rez: { seDa: [`${q("W0")} = 15&nbsp;eV`, `${sb("λ", "e")} = 5&nbsp;μm`], si: [`${q("W0")} = 15 × 1.6${p10(-19)}&nbsp;J`, `${sb("λ", "e")} = ${s("5", -6, "m")}`], pasi: [`${q("E")} = ${fr(q("W0"), `${q("e")}${sb("λ", "e")}`)} = ${fr("15&nbsp;V", `5${p10(-6)}&nbsp;m`)} = ${s("3", 6, "V/m")}`], r: `${q("E")} = ${s("3", 6, "V/m")}` } },
    { id: "p4", nivel: 2, text: "How many free electrons come from a single electron after 20 successive ionisations by collisions in an avalanche?",
      cer: [{ l: "N", u: U(6, ""), v: 1.049 }], indiciu: "With each ionisation the number of electrons doubles: N = 2²⁰.",
      rez: { seDa: ["n = 20 ionisations"], si: ["a dimensionless quantity"], pasi: [`N = 2<sup>20</sup> = 1&nbsp;048&nbsp;576 ≈ ${s("1.05", 6)}`], r: `N ≈ ${s("1.05", 6)}` } },
    { id: "p5", nivel: 2, text: "In a field of strength 5·10⁶&nbsp;V/m an electron travels 2&nbsp;μm between two collisions. What energy does it gain? Can it ionise a nitrogen molecule with an ionisation energy of 15.6&nbsp;eV?",
      cer: [{ l: "L", u: U(-18, "J"), v: 1.6 }], indiciu: "L = eEλ; compare with W₀ = 15.6 eV ≈ 2.5·10⁻¹⁸ J.",
      rez: { seDa: [`${q("E")} = ${s("5", 6, "V/m")}`, `${q("lmb")} = 2&nbsp;μm`, `${q("W0")} = 15.6&nbsp;eV`], si: [`${q("lmb")} = ${s("2", -6, "m")}`, `${q("W0")} ≈ ${s("2.5", -18, "J")}`], pasi: [`L = ${q("e")}${q("E")}${q("lmb")} = 1.6${p10(-19)} × 5${p10(6)} × 2${p10(-6)}&nbsp;J = ${s("1.6", -18, "J")} = 10&nbsp;eV`, "10 eV < 15.6 eV: the energy is not enough for ionisation"], r: `L = ${s("1.6", -18, "J")}; the electron cannot ionise the molecule` } },
    { id: "p6", nivel: 3, text: "The ionisation energy of a gas is 14&nbsp;eV. The free path of the electrons is 4&nbsp;μm, and of the ions 1&nbsp;μm. At what field strengths does ionisation by electrons and by ions begin? How many times must the field strength be increased for the discharge to become self-sustained?",
      cer: [{ l: sb("E", "e"), u: U(6, "V/m"), v: 3.5 }, { l: sb("E", "i"), u: U(7, "V/m"), v: 1.4 }, { l: "n", u: "", v: 4 }], indiciu: "E = W₀/(eλ) for each kind of carrier.",
      rez: { seDa: [`${q("W0")} = 14&nbsp;eV`, `${sb("λ", "e")} = 4&nbsp;μm`, `${sb("λ", "i")} = 1&nbsp;μm`], si: [`${sb("λ", "e")} = ${s("4", -6, "m")}; ${sb("λ", "i")} = ${s("1", -6, "m")}`], pasi: [`${sb("E", "e")} = ${fr("14&nbsp;V", `4${p10(-6)}&nbsp;m`)} = ${s("3.5", 6, "V/m")}`, `${sb("E", "i")} = ${fr("14&nbsp;V", `1${p10(-6)}&nbsp;m`)} = ${s("1.4", 7, "V/m")}`, `n = ${fr(sb("E", "i"), sb("E", "e"))} = ${fr(sb("λ", "e"), sb("λ", "i"))} = 4`], r: `${sb("E", "e")} = ${s("3.5", 6, "V/m")}; ${sb("E", "i")} = ${s("1.4", 7, "V/m")}; 4 times` } }
  ]
};

/* ===================== Rezumat ===================== */
P["c6-rezumat"] = {
  tip: "rezumat", cap: "c6", titlu: "Summary of chapter VI",
  cartonase: [
    ["Metals", `The carriers are free electrons; the current does not carry matter. ${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")}), ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}); α ≈ 0.004&nbsp;K⁻¹.`],
    ["Superconductivity (real profile)", `Below the critical temperature ${q("Tcr")} the resistance becomes zero and the magnetic field is expelled. Mercury: 4.15&nbsp;K.`],
    ["Semiconductors", "The resistivity lies between that of conductors and insulators and decreases when heated and when lit: the thermistor, the photoresistor."],
    ["Carriers in semiconductors (real profile)", "Conduction electrons and holes. Donors give n-type (majority electrons), acceptors p-type (majority holes). The p–n junction conducts in one direction."],
    ["Electrolytes", "The carriers are ions formed by electrolytic dissociation; the current carries matter. Cations go to the cathode, anions to the anode."],
    ["Uses of electrolysis", "Electrometallurgy, electrolytic refining, electroplating, electroforming."],
    ["Gases", "The carriers are electrons and ions formed by ionisation. A non-self-sustained discharge needs an ionizer, a self-sustained one keeps itself going: glow, spark, corona, arc."],
    ["Vacuum", "The carriers are electrons given off by the heated cathode. The vacuum diode conducts in one direction and has a saturation current; the triode amplifies signals."],
    ["Extension: the electron theory", `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}; ${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}.`],
    ["Extension: Faraday's laws", `${q("mdep")} = ${q("kel")}${q("I")}${q("t")}; ${q("kel")} = ${fr("1", q("Fy"))} · ${fr(q("Mm"), q("val"))}; ${q("Fy")} = 96&nbsp;500&nbsp;C/mol.`]
  ],
  formule: [
    ["Resistivity of a metal", `${q("rho")} = ${q("rho0")}(1 + ${q("alT")}${q("tc")})`, "Ω·m"],
    ["Resistance at temperature t", `${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")})`, "Ω"],
    ["Current (electron theory)", `${q("I")} = ${q("nc")}${q("e")}${q("Sf")}${q("vdr")}`, "A"],
    ["Resistivity (electron theory)", `${q("rho")} = ${fr(`2${q("me")}`, `${q("nc")}${q("e")}<sup>2</sup>${q("tau")}`)}`, "Ω·m"],
    ["Faraday's first law", `${q("mdep")} = ${q("kel")}${q("I")}${q("t")}`, "kg"],
    ["Electrochemical equivalent", `${q("kel")} = ${fr(q("Mm"), `${q("Fy")}${q("val")}`)}`, "kg/C"],
    ["Ionisation by collisions", `${q("W0")} = ${q("e")}${q("E")}${q("lmb")}`, "J"]
  ],
  obiective: [
    "I can name the free charge carriers in metals, semiconductors, electrolytes, gases and vacuum.",
    "I can calculate the resistance of a metal conductor at a given temperature, and the temperature from its resistance.",
    "I can explain how the thermistor and the photoresistor work and give uses for them.",
    "I can explain electrolysis and its uses: obtaining and purifying metals, electroplating.",
    "I can tell a non-self-sustained discharge from a self-sustained one and name the kinds of self-sustained discharge.",
    "I can explain thermionic emission and how the vacuum diode works.",
    "Science profile: I can explain intrinsic and extrinsic conduction, the p–n junction and the cathode-ray tube.",
    "Extension: I can apply Faraday's laws and the formulas of the electron theory of metals."
  ],
  exemple: [
    { niv: "usor", text: "A nickel wire has a resistance of 25&nbsp;Ω at 0&nbsp;°C. What is its resistance at 200&nbsp;°C? For nickel α = 0.006&nbsp;K⁻¹.",
      rez: { seDa: [`${q("R0t")} = 25${O}`, `${q("tc")} = 200&nbsp;°C`, `${q("alT")} = 0.006&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 25 × (1 + 1.2)${O} = 55${O}`], r: `${q("Rr")} = 55${O}` } },
    { niv: "usor", text: "A current of 0.8&nbsp;A passes through the solution in an electrolytic bath for 5&nbsp;min. What charge has passed and how many Ag⁺ ions were neutralised at the cathode?",
      rez: { seDa: [`${q("I")} = 0.8&nbsp;A`, `${q("t")} = 5&nbsp;min`, `${q("val")} = 1`], si: [`${q("t")} = 300&nbsp;s`], pasi: [`${q("q")} = ${q("I")}${q("t")} = 0.8 × 300&nbsp;C = 240&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("240", `1.6${p10(-19)}`)} = ${s("1.5", 21)}`], r: `${q("q")} = 240&nbsp;C; N = ${s("1.5", 21)}` } },
    { niv: "mediu", text: "A platinum resistance thermometer (α = 0.0039&nbsp;K⁻¹) has 100&nbsp;Ω at 0&nbsp;°C. In a furnace its resistance is 256&nbsp;Ω. What is the temperature of the furnace?",
      rez: { seDa: [`${q("R0t")} = 100${O}`, `${q("Rr")} = 256${O}`, `${q("alT")} = 0.0039&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)} = ${fr("256 − 100", "0.0039 × 100")}&nbsp;°C = ${fr("156", "0.39")}&nbsp;°C = 400&nbsp;°C`], r: `${q("tc")} = 400&nbsp;°C` } },
    { niv: "mediu", text: "The saturation current of a vacuum diode is 16&nbsp;mA. How many electrons reach the anode in a minute?",
      rez: { seDa: [`${q("Isat")} = 16&nbsp;mA`, `${q("t")} = 1&nbsp;min`], si: [`${q("Isat")} = 0.016&nbsp;A`, `${q("t")} = 60&nbsp;s`], pasi: [`${q("q")} = ${q("Isat")}${q("t")} = 0.016 × 60&nbsp;C = 0.96&nbsp;C`, `N = ${fr(q("q"), q("e"))} = ${fr("0.96", `1.6${p10(-19)}`)} = ${s("6", 18)}`], r: `N = ${s("6", 18)}` } },
    { niv: "avansat", text: "How many grams of copper are deposited on the cathode in 2&nbsp;h at a current of 3&nbsp;A? For copper M = 0.064&nbsp;kg/mol, n = 2.",
      rez: { seDa: [`${q("t")} = 2&nbsp;h`, `${q("I")} = 3&nbsp;A`, `${q("Mm")} = 0.064&nbsp;kg/mol; ${q("val")} = 2`], si: [`${q("t")} = 7200&nbsp;s`], pasi: [`${q("kel")} = ${fr("0.064", "96&nbsp;500 × 2")}&nbsp;kg/C ≈ ${s("3.32", -7, "kg/C")}`, `${q("mdep")} = ${q("kel")}${q("I")}${q("t")} = 3.32${p10(-7)} × 3 × 7200&nbsp;kg ≈ ${s("7.16", -3, "kg")}`], r: `${q("mdep")} ≈ 7.2&nbsp;g` } },
    { niv: "avansat", text: "An aluminium conductor has a resistance of 4&nbsp;Ω at 0&nbsp;°C and of 13.6&nbsp;Ω in an electric furnace. What is the temperature in the furnace (α = 0.0048&nbsp;K⁻¹), and how many times did the current through the conductor decrease if the voltage stayed the same?",
      rez: { seDa: [`${q("R0t")} = 4${O}`, `${q("Rr")} = 13.6${O}`, `${q("alT")} = 0.0048&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)} = ${fr("9.6", "0.0192")}&nbsp;°C = 500&nbsp;°C`, `At the same voltage ${fr(sb("I", "0"), q("I"))} = ${fr(q("Rr"), q("R0t"))} = ${fr("13.6", "4")} = 3.4`], r: `${q("tc")} = 500&nbsp;°C; the current decreased 3.4 times` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c6-evaluare-r"] = {
  tip: "evaluare", cap: "c6", profil: "real", titlu: "Summative assessment · Chapter VI · Science profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The semiconductor device whose resistance depends on light is called a ___ .", c: ["photoresistor", "a photoresistor", "photoresistors"] },
        { text: "The splitting of the molecules of a dissolved substance into ___ is called electrolytic dissociation.", c: ["ions"] },
        { text: "A discharge in gases that takes place only in the presence of an ___ is called non-self-sustained.", c: ["ionizer", "an ionizer", "the ionizer"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "With no external electric field the free electrons in a metal move randomly.", c: true },
        { text: "The conduction of doped semiconductors is called intrinsic.", c: false },
        { text: "Electrolytic dissociation happens only when current passes through the electrolyte.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The semiconductor diode`, `The superconductor`, `The thermistor`], dr: [`Its resistance drops sharply when heated`, `Lets the current pass in one direction only`, `Loses its resistance at very low temperatures`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `A current of 3.2&nbsp;A flows through a copper wire with a cross-section of 1&nbsp;mm². The concentration of the free electrons is 8·10<sup>28</sup> m⁻³. Find the average speed of their ordered motion and the distance covered in an hour.`, cer: [{ l: "<i>υ</i>", u: `mm/s`, v: 0.25, p: 1.5 }, { l: "<i>s</i>", u: `m`, v: 0.9, p: 1.5 }],
      rez: { seDa: [`<i>S</i> = 1&nbsp;mm²`, `<i>I</i> = 3.2&nbsp;A`, `<i>n</i> = 8·10<sup>28</sup> m⁻³`, `<i>t</i> = 1&nbsp;h`], si: [`<i>S</i> = 10<sup>−6</sup> m²`, `<i>t</i> = 3600&nbsp;s`], pasi: [`<i>υ</i> = ${fr(`<i>I</i>`, `<i>enS</i>`)} = ${fr(`3.2`, `1.6·10<sup>−19</sup> × 8·10<sup>28</sup> × 10<sup>−6</sup>`)} = 2.5·10<sup>−4</sup> m/s = 0.25&nbsp;mm/s`, `<i>s</i> = <i>υt</i> = 2.5·10<sup>−4</sup> × 3600 = 0.9&nbsp;m`], r: `0.25&nbsp;mm/s; 0.9&nbsp;m` } },
    { id: "e5", pct: 3, tip: "prob", text: `The electrons in a vacuum tube start from rest and are accelerated by a voltage of 200&nbsp;V. Find their kinetic energy and final speed. (<i>m</i> = 9.1·10<sup>−31</sup> kg)`, cer: [{ l: "<i>E</i><sub>c</sub>", u: `·10<sup>−17</sup> J`, v: 3.2, p: 1.5 }, { l: "<i>υ</i>", u: `·10<sup>6</sup> m/s`, v: 8.386, p: 1.5 }],
      rez: { seDa: [`<i>U</i> = 200&nbsp;V`, `<i>e</i> = 1.6·10<sup>−19</sup> C`, `<i>m</i> = 9.1·10<sup>−31</sup> kg`], si: [`the quantities are in SI`], pasi: [`<i>E</i><sub>c</sub> = <i>eU</i> = 1.6·10<sup>−19</sup> × 200 = 3.2·10<sup>−17</sup> J`, `<i>υ</i> = √(2<i>E</i><sub>c</sub>/<i>m</i>) = √(6.4·10<sup>−17</sup> : 9.1·10<sup>−31</sup>) ≈ 8.4·10<sup>6</sup> m/s`], r: `3.2·10<sup>−17</sup> J; ≈ 8.4·10<sup>6</sup> m/s` } },
    { id: "e6", pct: 3, tip: "prob", text: "An aluminium conductor has a resistance of 4&nbsp;Ω at 0&nbsp;°C. Placed in an electric furnace, its resistance rose to 13.6&nbsp;Ω. What is the temperature in the furnace? For aluminium α = 0.0048&nbsp;K⁻¹.",
      cer: [{ l: q("tc"), u: "°C", v: 500, p: 3 }],
      rez: { seDa: [`${q("R0t")} = 4${O}`, `${q("Rr")} = 13.6${O}`, `${q("alT")} = 0.0048&nbsp;K⁻¹`], si: ["the data are in SI"], pasi: [`${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) ⇒ ${q("tc")} = ${fr(`${q("Rr")} − ${q("R0t")}`, `${q("alT")}${q("R0t")}`)}`, `${q("tc")} = ${fr("13.6 − 4", "0.0048 × 4")}&nbsp;°C = ${fr("9.6", "0.0192")}&nbsp;°C = 500&nbsp;°C`], r: `${q("tc")} = 500&nbsp;°C` } },
    { id: "e7", pct: 3, tip: "prob", text: "At a current of 2.5&nbsp;A, 4.65&nbsp;g of tin was deposited on the cathode of an electrolytic bath in 50&nbsp;min. Determine: a) the electrochemical equivalent of tin; b) how long it would take to deposit 8.37&nbsp;g of tin at a current of 7.5&nbsp;A.",
      cer: [{ l: q("kel"), u: U(-7, "kg/C"), v: 6.2, p: 1.5 }, { l: q("t"), u: "min", v: 30, p: 1.5 }],
      rez: { seDa: [`${q("I")} = 2.5&nbsp;A; ${q("t")} = 50&nbsp;min; ${q("mdep")} = 4.65&nbsp;g`, `${q("mdep")}′ = 8.37&nbsp;g; ${q("I")}′ = 7.5&nbsp;A`], si: [`${q("t")} = 3000&nbsp;s; ${q("mdep")} = ${s("4.65", -3, "kg")}; ${q("mdep")}′ = ${s("8.37", -3, "kg")}`], pasi: [`a) ${q("kel")} = ${fr(q("mdep"), `${q("I")}${q("t")}`)} = ${fr(`4.65${p10(-3)}`, "2.5 × 3000")}&nbsp;kg/C = ${s("6.2", -7, "kg/C")}`, `b) ${q("t")}′ = ${fr(`${q("mdep")}′`, `${q("kel")}${q("I")}′`)} = ${fr(`8.37${p10(-3)}`, `6.2${p10(-7)} × 7.5`)}&nbsp;s = 1800&nbsp;s = 30&nbsp;min`], r: `${q("kel")} = ${s("6.2", -7, "kg/C")}; ${q("t")}′ = 30&nbsp;min` } },
    { id: "e8", pct: 4, tip: "prob", text: "The electrolysis of water produced 15&nbsp;L of hydrogen at a temperature of 27&nbsp;°C and a pressure of 1.66·10⁶&nbsp;Pa. Determine: a) the mass of hydrogen obtained; b) the electrochemical equivalent of hydrogen; c) the electrical energy used if the electrolysis takes place at 5&nbsp;V. Given R = 8.3&nbsp;J/(mol·K), F = 96&nbsp;500&nbsp;C/mol; the molar mass of hydrogen gas (H₂) is 0.002&nbsp;kg/mol, and of the H⁺ ion, 0.001&nbsp;kg/mol.",
      cer: [{ l: q("mdep"), u: "g", v: 20, p: 1.5 }, { l: q("kel"), u: U(-8, "kg/C"), v: 1.036, p: 1 }, { l: "W", u: "MJ", v: 9.65, p: 1.5 }],
      rez: { seDa: [`V = 15&nbsp;L; t = 27&nbsp;°C; p = ${s("1.66", 6, "Pa")}`, `${sb("M", "H₂")} = 0.002&nbsp;kg/mol; ${sb("M", "H")} = 0.001&nbsp;kg/mol; ${q("val")} = 1`, `${q("U")} = 5&nbsp;V`], si: ["V = 0.015 m³; T = 300 K"], pasi: [`a) pV = ${fr("m", "M")}RT ⇒ ${q("mdep")} = ${fr("pVM", "RT")} = ${fr(`1.66${p10(6)} × 0.015 × 0.002`, "8.3 × 300")}&nbsp;kg = 0.02&nbsp;kg = 20&nbsp;g`, `b) ${q("kel")} = ${fr(sb("M", "H"), `${q("Fy")}${q("val")}`)} = ${fr("0.001", "96&nbsp;500")}&nbsp;kg/C ≈ ${s("1.04", -8, "kg/C")}`, `c) ${q("q")} = ${fr(q("mdep"), q("kel"))} = ${fr("0.02", `1.036${p10(-8)}`)}&nbsp;C ≈ ${s("1.93", 6, "C")}; W = ${q("q")}${q("U")} ≈ ${s("9.65", 6, "J")}`], r: `${q("mdep")} = 20&nbsp;g; ${q("kel")} ≈ ${s("1.04", -8, "kg/C")}; W ≈ 9.65&nbsp;MJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c6-evaluare-u"] = {
  tip: "evaluare", cap: "c6", profil: "uman", titlu: "Summative assessment · Chapter VI · Humanities profile", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The free charge carriers in metals are free ___ .", c: ["electrons"] },
        { text: "When heated, the resistivity of semiconductors ___ .", c: ["decreases", "falls"] },
        { text: "The electrode connected to the negative terminal of the source is called the ___ .", c: ["cathode", "the cathode"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each medium with its free charge carriers.",
      st: ["Metals", "Electrolytes", "Ionised gases", "The vacuum in a vacuum diode"], dr: ["Electrons given off by the heated cathode", "Positive and negative ions", "Free electrons", "Electrons and ions"], c: [2, 1, 3, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "Current through electrolytes is accompanied by the transport of matter.", c: true },
        { text: "A vacuum diode lets current through in both directions.", c: false },
        { text: "Lightning is a spark discharge.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Match each notion with the right description or example.`, st: [`The semiconductor diode`, `Lightning`, `Electroplating`], dr: [`A thin layer of metal is deposited by electrolysis`, `Lets the current pass in one direction only`, `Is an electric discharge in a gas`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `A thermistor has a resistance of 2&nbsp;kΩ at 20&nbsp;°C and 500&nbsp;Ω at 60&nbsp;°C. It is connected to 5&nbsp;V. Find the current through the thermistor at the two temperatures.`, cer: [{ l: "<i>I</i><sub>1</sub>", u: `mA`, v: 2.5, p: 1.5 }, { l: "<i>I</i><sub>2</sub>", u: `mA`, v: 10, p: 1.5 }],
      rez: { seDa: [`<i>R</i><sub>1</sub> = 2&nbsp;kΩ`, `<i>R</i><sub>2</sub> = 500&nbsp;Ω`, `<i>U</i> = 5&nbsp;V`], si: [`<i>R</i><sub>1</sub> = 2000&nbsp;Ω`], pasi: [`<i>I</i><sub>1</sub> = ${fr(`<i>U</i>`, `<i>R</i><sub>1</sub>`)} = ${fr(`5`, `2000`)} = 0.0025&nbsp;A = 2.5&nbsp;mA`, `<i>I</i><sub>2</sub> = ${fr(`<i>U</i>`, `<i>R</i><sub>2</sub>`)} = ${fr(`5`, `500`)} = 0.01&nbsp;A = 10&nbsp;mA`], r: `2.5&nbsp;mA; 10&nbsp;mA` } },
    { id: "e6", pct: 3, tip: "prob", text: "A metal wire has a resistance of 20&nbsp;Ω at 0&nbsp;°C, and α = 0.004&nbsp;K⁻¹. Determine: a) its resistance at 150&nbsp;°C; b) the current through it at this temperature at a voltage of 8&nbsp;V.",
      cer: [{ l: q("Rr"), u: "Ω", v: 32, p: 1.5 }, { l: q("I"), u: "A", v: 0.25, p: 1.5 }],
      rez: { seDa: [`${q("R0t")} = 20${O}`, `${q("alT")} = 0.004&nbsp;K⁻¹`, `${q("tc")} = 150&nbsp;°C`, `${q("U")} = 8&nbsp;V`], si: ["the data are in SI"], pasi: [`a) ${q("Rr")} = ${q("R0t")}(1 + ${q("alT")}${q("tc")}) = 20 × 1.6${O} = 32${O}`, `b) ${q("I")} = ${fr(q("U"), q("Rr"))} = ${fr("8", "32")}&nbsp;A = 0.25&nbsp;A`], r: `${q("Rr")} = 32${O}; ${q("I")} = 0.25&nbsp;A` } },
    { id: "e7", pct: 3, tip: "prob", text: "A current of 0.5&nbsp;A passes through a bath of AgNO₃ solution for 20&nbsp;min. Determine: a) the charge carried; b) the number of Ag⁺ ions (charge e) neutralised at the cathode.",
      cer: [{ l: q("q"), u: "C", v: 600, p: 1.5 }, { l: "N", u: U(21, ""), v: 3.75, p: 1.5 }],
      rez: { seDa: [`${q("I")} = 0.5&nbsp;A`, `${q("t")} = 20&nbsp;min`, `${q("e")} = ${EL}`], si: [`${q("t")} = 1200&nbsp;s`], pasi: [`a) ${q("q")} = ${q("I")}${q("t")} = 0.5 × 1200&nbsp;C = 600&nbsp;C`, `b) N = ${fr(q("q"), q("e"))} = ${fr("600", `1.6${p10(-19)}`)} = ${s("3.75", 21)}`], r: `${q("q")} = 600&nbsp;C; N = ${s("3.75", 21)}` } },
    { id: "e8", pct: 3, tip: "prob", text: "The saturation current of a vacuum diode is 8&nbsp;mA at a voltage of 150&nbsp;V. Determine: a) how many electrons the cathode gives off in a second; b) the power received by the anode.",
      cer: [{ l: "N", u: U(16, ""), v: 5, p: 1.5 }, { l: q("P"), u: "W", v: 1.2, p: 1.5 }],
      rez: { seDa: [`${q("Isat")} = 8&nbsp;mA`, `${q("U")} = 150&nbsp;V`, `${q("t")} = 1&nbsp;s`], si: [`${q("Isat")} = 0.008&nbsp;A`], pasi: [`a) N = ${fr(`${q("Isat")}${q("t")}`, q("e"))} = ${fr("0.008", `1.6${p10(-19)}`)} = ${s("5", 16)}`, `b) ${q("P")} = ${q("U")}${q("Isat")} = 150 × 0.008&nbsp;W = 1.2&nbsp;W`], r: `N = ${s("5", 16)}; ${q("P")} = 1.2&nbsp;W` } }
  ]
};
})();
