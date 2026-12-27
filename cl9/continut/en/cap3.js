/* Capitolul III. Unde electromagnetice. Interacțiuni nucleare (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Numerele foarte mari și foarte mici se scriu cu puteri ale lui 10. În probleme, unitatea „·10<sup>n</sup> m” cere mantisa.
   Nucleele se scriu cu numărul de masă sus și numărul de ordine jos, în stânga simbolului: nu(235, 92, "U").
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 3·10⁸ m/s
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const nu = (A, Z, X) => `<span class="nuc"><span><sup>${A}</sup><sub>${Z}</sub></span>${X}</span>`;   // nucleul ᴬ_Z X
const C = s("3", 8, "m/s"), EL = s("1.6", -19, "C");
const ALFA = nu(4, 2, "He"), NEU = nu(1, 0, "n");

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "Radio, television, mobile phones and sunlight have something in common: they all carry energy and information by means of electromagnetic waves. You will learn how an electromagnetic wave arises, what characterises it and how Hertz proved that it exists.",
  invata: [
    { t: "p", h: `From Maxwell's theory you know that a changing electric field creates a changing magnetic field, which in turn creates a changing electric field. If electric charges oscillate somewhere in space, the field around them keeps changing, and these changes are passed on from point to point. The electromagnetic field “breaks away” from its source and travels out into space.` },
    { t: "def", titlu: "The electromagnetic wave", h: "<p>An <b>electromagnetic wave</b> is an electromagnetic field that travels through space.</p><p>Electromagnetic waves arise when electric charges move with <b>acceleration</b>, for example when they oscillate in a conductor. They also travel through a vacuum, without needing any medium.</p>" },
    { t: "fig", id: "foto-unda", foto: "img/t29-fond.webp", alt: "The electromagnetic wave: the vectors E and B are perpendicular to each other and to the direction of travel", cap: "In an electromagnetic wave the vectors E and B are perpendicular to each other and to the direction of propagation. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.3, y: 11.9, t: `Electric field strength ${q("E")}`, d: "It oscillates in one plane, perpendicular to the direction of propagation.", k: ["E"] },
        { x: 8.2, y: 71.4, t: `Magnetic flux density ${q("B")}`, d: "It oscillates in a plane perpendicular to that of the electric field. The two fields reach their maximum at the same points.", k: ["B"] },
        { x: 91.5, y: 59.5, t: "Direction of propagation", d: "The vectors E and B are perpendicular to it. That is why the electromagnetic wave is a <b>transverse</b> wave.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Properties of the electromagnetic wave", h: "<p>1. The vectors E and B are perpendicular to each other and to the direction of propagation: the wave is <b>transverse</b>.</p><p>2. In a vacuum all electromagnetic waves travel at the same speed, c = 3·10<sup>8</sup>&nbsp;m/s.</p><p>3. An electromagnetic wave carries energy.</p>" },
    { t: "sim", nume: "undaEM" },
    { t: "p", h: `Like any wave, an electromagnetic wave is described by its <b>period</b> ${q("Tu")}, <b>frequency</b> ${q("nu")} and <b>wavelength</b> ${q("lam")}. The wavelength is the distance the wave travels in one period, that is, the distance between two neighbouring maxima. Frequency is measured in hertz: 1&nbsp;kHz = 10<sup>3</sup>&nbsp;Hz, 1&nbsp;MHz = 10<sup>6</sup>&nbsp;Hz, 1&nbsp;GHz = 10<sup>9</sup>&nbsp;Hz.` },
    { t: "fbox", titlu: "for the speed of a wave", f: `${q("ups")} = ${fr(q("lam"), q("Tu"))} = ${q("lam")} · ${q("nu")}`, q: ["ups", "lam", "Tu", "nu"],
      forme: { lam: `${q("lam")} = ${fr(q("ups"), q("nu"))} = ${q("ups")} · ${q("Tu")}`, nu: `${q("nu")} = ${fr(q("ups"), q("lam"))} = ${fr("1", q("Tu"))}`, Tu: `${q("Tu")} = ${fr("1", q("nu"))} = ${fr(q("lam"), q("ups"))}` },
      nota: `For electromagnetic waves in a vacuum (and practically in air) ${q("ups")} = ${q("c")} = ${C}, so ${q("lam")} = ${fr(q("c"), q("nu"))}.` },
    { t: "sim", nume: "undaLambda" },
    { t: "stop", q: "The frequency of an electromagnetic wave has doubled. What has happened to its wavelength?",
      opt: ["It has doubled", "It has halved", "It has not changed", "It has become 4 times smaller"], c: 1,
      ex: "λ = c/ν, and the speed c is the same for all electromagnetic waves. If ν doubles, λ halves.",
      indiciu: "The speed in a vacuum does not change." },
    { t: "fig", id: "foto-vibrator", foto: "img/t31-vibrator.webp", alt: "Two brass rods with balls on glass supports; a spark jumps between the middle balls", cap: "Hertz's oscillator: the first “antenna” to emit electromagnetic waves. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 21.6, y: 22.5, t: "The large spheres", d: "Electric charges of opposite signs collect on them.", k: ["sfere"] },
        { x: 49.3, y: 30.7, t: "The air gap", d: "When the voltage is high enough, the air starts to conduct and a spark jumps. Through it the charges oscillate millions of times per second and the oscillator emits waves.", k: ["gol"] },
        { x: 37.2, y: 62.2, t: "The glass supports", d: "Glass is an insulator: the charges do not leak into the table.", k: ["sticla"] },
        { x: 85.6, y: 74.1, t: "The wires", d: "They connect the rods to the induction coil, which supplies the very high voltage.", k: ["fire"] }
      ] },
    { t: "fig", id: "foto-rezonator", foto: "img/t31-rezonator.webp", alt: "A copper ring with two brass balls and a tiny spark jumping between them", cap: "Hertz's resonator: the “antenna” that received the wave. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 76.6, y: 39.7, t: "The copper ring", d: "When the wave reaches the ring, its changing fields set the electrons in the metal in motion.", k: ["inel"] },
        { x: 58.8, y: 7.9, t: "The gap with the spark", d: "It is very small, less than a millimetre. The spark appears without any battery: the wave brought the energy.", k: ["gol"] },
        { x: 71.4, y: 91.3, t: "The stand", d: "Hertz moved and turned the ring around the room. That is how he found where the wave is stronger and how its electric field is directed.", k: ["sup"] }
      ] },
    { t: "fig", id: "foto-hertz", foto: "img/t29-fond.webp", alt: "A coil connected to a vertical oscillator, waves going to the right and a copper ring with a tiny spark", cap: "Diagram of Hertz's experiment: the oscillator emits the wave and the resonator receives it. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14.1, y: 66.1, t: "Induction coil", d: "It produces a very high voltage between the two balls of the oscillator.", k: ["bob"] },
        { x: 38.7, y: 18.5, t: "The oscillator", d: "Two rods with balls, separated by a small air gap. When the voltage becomes high enough, a spark jumps between the balls and the charges begin to oscillate very fast.", k: ["vib"] },
        { x: 56.5, y: 26.5, t: "The electromagnetic wave", d: "It starts at the oscillator and travels in all directions perpendicular to the rods.", k: ["unda"] },
        { x: 93.0, y: 39.7, t: "The resonator", d: "A wire ring with a very small gap. When the wave reaches it, a spark jumps across the gap: the wave has been received.", k: ["rez"] }
      ] },
    { t: "ist", img: "img/savant-hertz.webp", sursa: "Photo: Robert Krewaldt", titlu: "Heinrich Hertz (1857–1894)", h: "German physicist. In 1886–1888 he produced experimentally the electromagnetic waves predicted by Maxwell. He showed that they are reflected and refracted, travel at the speed of light and are transverse. The unit of frequency, the hertz, is named after him." },
    { t: "exemplu", enunt: "A radio station broadcasts waves 300&nbsp;m long. Find the frequency and the period of the oscillations in the wave.",
      seDa: [`${q("lam")} = 300&nbsp;m`, `${q("c")} = ${C}`], si: ["the data are in SI units"],
      pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "300&nbsp;m")} = ${s("1", 6, "Hz")} = 1&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `10<sup>6</sup>&nbsp;Hz`)} = ${s("1", -6, "s")} = 1&nbsp;μs`], r: `${q("nu")} = 1&nbsp;MHz; ${q("Tu")} = 1&nbsp;μs` },
    { t: "fig", id: "foto-aparat", foto: "img/t31-aparat.webp", alt: "A wooden radio with an antenna on a table by the window", cap: "An old radio set: radio waves become sound. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 81.8, y: 25.1, t: "The antenna", d: "Radio waves set the electrons in the metal in motion: a very weak current of the same frequency appears.", k: ["ant"] },
        { x: 95.2, y: 7.9, t: "Radio waves", d: "They are sent by radio stations. They are invisible; here they are drawn schematically.", k: ["unde"] },
        { x: 52.1, y: 84.7, t: "The tuning knob and dial", d: "Out of all the waves received, the radio selects a single frequency, that of the station you want.", k: ["acord"] },
        { x: 52.1, y: 30.4, t: "The loudspeaker", d: "It turns the amplified electric current into sound.", k: ["dif"] }
      ] },
    { t: "fig", id: "foto-radio", foto: "img/t31-radio.webp", alt: "A row of large white dishes pointing at the sky at dusk", cap: "Radio telescopes receive radio waves from the Universe. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 92.3, y: 17.2, t: "Radio waves", d: "They come from stars and galaxies at the speed of light. They are invisible; here their direction is drawn schematically.", k: ["unde"] },
        { x: 92.3, y: 58.2, t: "The dish antenna", d: "Its surface reflects the waves, like a concave mirror.", k: ["ant"] },
        { x: 74.4, y: 41.0, t: "The focus", d: "The reflected waves gather here and a sensitive receiver records them.", k: ["focar"] },
        { x: 35.7, y: 56.9, t: "The row of dishes", d: "The signals of all the dishes are combined. Together they work as one much larger telescope.", k: ["sir"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "The first wireless radio signal across the Atlantic Ocean was sent in 1901 by Guglielmo Marconi. Today the same kind of waves, at much higher frequencies, carry phone calls, images from satellites and the Wi-Fi signal in your home." },
    { t: "marimi", lista: ["lam", "nu", "Tu", "ups", "c", "E", "B"] },
    { t: "concepte", lista: ["electromagnetic wave", "transverse wave", "wavelength", "frequency", "period", "Hertz oscillator", "resonator"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is an electromagnetic wave?", opt: ["The motion of electrons along a conductor", "An electromagnetic field that travels through space", "The oscillation of air particles", "An alternating electric current"], c: 1, ex: "An electromagnetic wave is an electromagnetic field that travels through space." },
    { id: "q2", tip: "af", text: "Electromagnetic waves cannot travel through a vacuum.", c: false, ex: "False. Unlike sound, they do not need a medium: sunlight reaches us through outer space." },
    { id: "q3", tip: "unic", text: "What angle do the vectors E and B of an electromagnetic wave make?", opt: ["0°", "45°", "90°", "180°"], c: 2, ex: "The vectors E and B are perpendicular to each other and to the direction of propagation." },
    { id: "q4", tip: "af", text: "An electromagnetic wave is a transverse wave.", c: true, ex: "True: the vectors E and B oscillate perpendicular to the direction of propagation." },
    { id: "q5", tip: "unic", text: "When do electromagnetic waves arise?", opt: ["When electric charges are at rest", "When electric charges move with acceleration", "Only when a direct current flows", "Only when air is present"], c: 1, ex: "For example, when charges oscillate in an aerial." },
    { id: "q6", tip: "comp", text: "1&nbsp;MHz = 10<sup>___</sup>&nbsp;Hz.", num: true, c: [6], ex: "The prefix mega means one million: 1&nbsp;MHz = 10<sup>6</sup>&nbsp;Hz." },
    { id: "q7", tip: "unic", text: "Who was the first to produce electromagnetic waves experimentally?", opt: ["Maxwell", "Hertz", "Faraday", "Newton"], c: 1, ex: "Heinrich Hertz, in 1886–1888. Maxwell predicted them in theory." },
    { id: "q8", tip: "mult", text: "Tick the correct relations for an electromagnetic wave in a vacuum.", opt: ["λ = c/ν", "ν = 1/T", "λ = c · ν", "c = λ/T"], c: [0, 1, 3], ex: "The speed is c = λν = λ/T, so λ = c/ν." },
    { id: "q9", tip: "unic", text: "The wavelength has become 3 times greater. How has the frequency changed?", opt: ["It has become 3 times greater", "It has become 3 times smaller", "It has become 9 times smaller", "It has not changed"], c: 1, ex: "ν = c/λ: the frequency is inversely proportional to the wavelength." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A radio station broadcasts at a frequency of 100&nbsp;MHz. Find the wavelength it emits.",
      cer: [{ l: q("lam"), u: "m", v: 3 }], indiciu: "λ = c/ν; convert megahertz to hertz.",
      rez: { seDa: [`${q("nu")} = 100&nbsp;MHz`, `${q("c")} = ${C}`], si: [`${q("nu")} = ${s("1", 8, "Hz")}`], pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}&nbsp;m/s`, `10<sup>8</sup>&nbsp;Hz`)} = 3&nbsp;m`], r: `${q("lam")} = 3&nbsp;m` } },
    { id: "p2", nivel: 1, text: "An electromagnetic wave and a sound wave have the same wavelength, 5&nbsp;m. Find the frequency of each. (The speed of sound in air is 340&nbsp;m/s.)",
      cer: [{ l: `${q("nu")}<sub>el</sub>`, u: "MHz", v: 60 }, { l: `${q("nu")}<sub>sound</sub>`, u: "Hz", v: 68 }], indiciu: "The same formula ν = υ/λ, but the speeds are very different.",
      rez: { seDa: [`${q("lam")} = 5&nbsp;m`, `${q("c")} = ${C}`, `${q("ups")}<sub>sound</sub> = 340&nbsp;m/s`], si: ["the data are in SI units"], pasi: [`${q("nu")}<sub>el</sub> = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "5&nbsp;m")} = ${s("6", 7, "Hz")} = 60&nbsp;MHz`, `${q("nu")}<sub>sound</sub> = ${fr(`${q("ups")}<sub>sound</sub>`, q("lam"))} = ${fr("340&nbsp;m/s", "5&nbsp;m")} = 68&nbsp;Hz`], r: "60&nbsp;MHz; 68&nbsp;Hz" } },
    { id: "p3", nivel: 2, text: "The frequency of the oscillations in an electromagnetic wave is 20&nbsp;MHz. Find the period of the oscillations and the wavelength.",
      cer: [{ l: q("Tu"), u: "μs", v: 0.05 }, { l: q("lam"), u: "m", v: 15 }], indiciu: "T = 1/ν, then λ = cT.",
      rez: { seDa: [`${q("nu")} = 20&nbsp;MHz`, `${q("c")} = ${C}`], si: [`${q("nu")} = ${s("2", 7, "Hz")}`], pasi: [`${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `2${p10(7)}&nbsp;Hz`)} = ${s("5", -8, "s")} = 0.05&nbsp;μs`, `${q("lam")} = ${q("c")} · ${q("Tu")} = 3${p10(8)}&nbsp;m/s × 5${p10(-8)}&nbsp;s = 15&nbsp;m`], r: `${q("Tu")} = 0.05&nbsp;μs; ${q("lam")} = 15&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Short waves have wavelengths between 10&nbsp;m and 100&nbsp;m. Find their frequency range.",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: "MHz", v: 3 }, { l: `${q("nu")}<sub>max</sub>`, u: "MHz", v: 30 }], indiciu: "A longer wavelength corresponds to a lower frequency.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 10&nbsp;m`, `${q("lam")}<sub>2</sub> = 100&nbsp;m`], si: ["the data are in SI units"], pasi: [`${q("nu")}<sub>max</sub> = ${fr(q("c"), `${q("lam")}<sub>1</sub>`)} = ${fr(`3${p10(8)}`, "10")}&nbsp;Hz = ${s("3", 7, "Hz")} = 30&nbsp;MHz`, `${q("nu")}<sub>min</sub> = ${fr(q("c"), `${q("lam")}<sub>2</sub>`)} = ${fr(`3${p10(8)}`, "100")}&nbsp;Hz = ${s("3", 6, "Hz")} = 3&nbsp;MHz`], r: "from 3&nbsp;MHz to 30&nbsp;MHz" } },
    { id: "p5", nivel: 2, text: "A mobile phone works at a frequency of 900&nbsp;MHz and a microwave oven at 2.45&nbsp;GHz. Find the wavelength in each case.",
      cer: [{ l: `${q("lam")}<sub>1</sub>`, u: "m", v: 0.333, tol: 0.02 }, { l: `${q("lam")}<sub>2</sub>`, u: "m", v: 0.122, tol: 0.02 }], indiciu: "1&nbsp;GHz = 10<sup>9</sup>&nbsp;Hz.",
      rez: { seDa: [`${q("nu")}<sub>1</sub> = 900&nbsp;MHz`, `${q("nu")}<sub>2</sub> = 2.45&nbsp;GHz`], si: [`${q("nu")}<sub>1</sub> = ${s("9", 8, "Hz")}; ${q("nu")}<sub>2</sub> = ${s("2.45", 9, "Hz")}`], pasi: [`${q("lam")}<sub>1</sub> = ${fr(`3${p10(8)}`, `9${p10(8)}`)}&nbsp;m ≈ 0.333&nbsp;m`, `${q("lam")}<sub>2</sub> = ${fr(`3${p10(8)}`, `2.45${p10(9)}`)}&nbsp;m ≈ 0.122&nbsp;m`], r: "≈ 33&nbsp;cm; ≈ 12&nbsp;cm" } },
    { id: "p6", nivel: 3, text: "An electromagnetic wave of frequency 1&nbsp;MHz travels 300&nbsp;km. How long does it take and how many complete oscillations take place in that time?",
      cer: [{ l: q("t"), u: "ms", v: 1 }, { l: "number of oscillations", u: "", v: 1000 }], indiciu: "t = r/c, and the number of oscillations is t/T = tν.",
      rez: { seDa: [`${q("nu")} = 1&nbsp;MHz`, `${q("r")} = 300&nbsp;km`], si: [`${q("nu")} = 10<sup>6</sup>&nbsp;Hz; ${q("r")} = ${s("3", 5, "m")}`], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`3${p10(5)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = ${s("1", -3, "s")} = 1&nbsp;ms`, `number of oscillations = ${q("t")} · ${q("nu")} = 10<sup>−3</sup>&nbsp;s × 10<sup>6</sup>&nbsp;Hz = 1000`, `Another way: λ = c/ν = 300&nbsp;m, and 300&nbsp;km contain 1000 wavelengths.`], r: "1&nbsp;ms; 1000 oscillations" } }
  ]
};

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "Light seems to arrive instantly: you switch on the lamp and the room lights up at once. Yet light has a finite speed. You will learn how physicists managed to measure such a huge speed and why the speed of light is one of the most important constants of nature.",
  invata: [
    { t: "p", h: "Galileo Galilei was the first to try to measure the speed of light. Two observers with lanterns stood on two hills: the first uncovered his lantern, and the second uncovered his as soon as he saw the light of the first. The time measured was in fact the people's reaction time. Galileo concluded that light travels very fast, but he could not measure its speed." },
    { t: "fig", id: "foto-felinar", foto: "img/t32-felinar.webp", alt: "A lit lantern on a stone wall and another tiny one on a distant hill at night", cap: "Galileo's attempt: two lanterns on two hills. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 55.6, t: "The first lantern", d: "The first observer uncovers the lantern and starts timing.", k: ["a"] },
        { x: 86.3, y: 42.3, t: "The second lantern", d: "The second observer uncovers his lantern when he sees the light of the first.", k: ["b"] },
        { x: 59.5, y: 58.2, t: "The path of the light", d: "If the hills are 1.5 km apart, light goes there and back in 0.00001 s. A person reacts tens of thousands of times more slowly.", k: ["drum"] }
      ] },
    { t: "fig", id: "foto-jupiter", foto: "img/t32-jupiter.webp", alt: "The planet Jupiter and the small yellowish moon Io, lit from the left", cap: "Jupiter and its moon Io: the “clock” used by Rømer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 16.3, y: 60.8, t: "The moon Io", d: "It goes once round Jupiter in about 42.5 hours, always the same.", k: ["io"] },
        { x: 66.9, y: 15.9, t: "Jupiter", d: "The largest planet of the Solar System. It is about 5 times farther from the Sun than the Earth.", k: ["jup"] },
        { x: 94.5, y: 50.4, t: "Jupiter's shadow", d: "When Io enters the shadow, the Sun no longer lights it and it disappears: this is an eclipse.", k: ["umbra"] },
        { x: 8.9, y: 18.5, t: "Sunlight", d: "It comes from the left, so the shadow is on the right of the planet.", k: ["soare"] }
      ] },
    { t: "fig", id: "foto-roemer", foto: "img/t28-cer.webp", alt: "The Sun, the Earth's orbit with two positions of the Earth, and Jupiter with its moon Io; light from Io reaches both positions", cap: "Rømer's method: when the Earth is farther from Jupiter, the eclipse of the moon Io is seen later (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 68.8, t: "The Sun", d: "The Earth goes round it on an orbit about 300 million kilometres across.", k: ["soare"] },
        { x: 52.1, y: 33.1, t: "The Earth close to Jupiter", d: "The eclipses of Io are seen at the calculated time.", k: ["p1"] },
        { x: 11.2, y: 82.0, t: "The Earth far from Jupiter", d: "The light has to travel an extra distance equal to the diameter of the Earth's orbit, and the eclipse is seen about 22 minutes later.", k: ["p2"] },
        { x: 78.9, y: 23.8, t: "Jupiter and its moon Io", d: "Io regularly passes into Jupiter's shadow. These eclipses are a very precise cosmic clock.", k: ["jup"] }
      ] },
    { t: "ist", img: "img/savant-roemer.webp", sursa: "After a portrait by Jacob Coning, about 1700", titlu: "Ole Rømer (1644–1710)", h: "Danish astronomer. In 1676 he noticed that the eclipses of Jupiter's moon Io are delayed when the Earth is farther from Jupiter. He explained the delay by the time light takes to travel and obtained the first value of its speed, about 220&nbsp;000&nbsp;km/s." },
    { t: "p", h: "Rømer's method is an <b>astronomical</b> one: it uses very large distances, which light covers in a few minutes. On Earth distances are small, so <b>laboratory methods</b> measure very short time intervals using toothed wheels or mirrors that spin fast." },
    { t: "p", h: "In 1849 Armand Fizeau sent a beam of light between the teeth of a spinning wheel towards a mirror more than 8&nbsp;km away. The reflected light came back, again between the teeth. At a certain speed of rotation the wheel turned just enough while the light went there and back, and the light hit a tooth. Fizeau obtained 313&nbsp;000&nbsp;km/s." },
    { t: "fig", id: "foto-roata", foto: "img/t32-roata.webp", alt: "A brass wheel with many teeth on a horizontal axle", cap: "Fizeau's toothed wheel. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 18.5, t: "Teeth and gaps", d: "Fizeau's wheel had 720 teeth. The beam of light passed through a gap between two teeth.", k: ["dinti"] },
        { x: 12.6, y: 14.8, t: "The outgoing light", d: "It goes to the mirror more than 8 km away.", k: ["raza"] },
        { x: 91.5, y: 17.2, t: "The returning light", d: "If a tooth has meanwhile taken the place of the gap, the light is stopped and the observer no longer sees it.", k: ["int"] },
        { x: 50.0, y: 86.0, t: "The rotation", d: "The speed of rotation gives the time in which the wheel turned by half a step, that is, the time in which the light went there and back.", k: ["rot"] }
      ] },
    { t: "ist", img: "img/savant-fizeau.webp", sursa: "Photo: Eugène Pirou, 1883", titlu: "Armand Hippolyte Fizeau (1819–1896)", h: "French physicist. In 1849 he measured the speed of light on Earth by a laboratory method, using a toothed wheel. In 1845, together with Léon Foucault, he photographed the Sun." },
    { t: "fig", id: "foto-michelson", foto: "img/t29-fond.webp", alt: "A prism with eight mirror faces; light comes from above, goes to the distant mirror and returns to another face, then into the telescope", cap: "Michelson's method: the octagonal prism turns through 1/8 of a revolution while the light travels the distance 2l. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.9, y: 10.6, t: "Light source", d: "The beam falls on one face of the mirror prism.", k: ["sursa"] },
        { x: 13.4, y: 29.1, t: "Octagonal prism", d: "It has 8 mirror faces and spins very fast. The light is seen in the telescope only when, during the trip there and back, the prism has turned by exactly one face (1/8 of a revolution).", k: ["prisma"] },
        { x: 96.0, y: 39.7, t: "Distant mirror", d: "In Michelson's experiment it stood on a mountain, at a distance l = 35&nbsp;km.", k: ["oglinda"] },
        { x: 37.9, y: 89.9, t: "Telescope", d: "The observer sees the returning light after it is reflected by another face of the prism.", k: ["luneta"] }
      ] },
    { t: "fig", id: "foto-munte", foto: "img/t32-munte.webp", alt: "A round mirror on a tripod next to a stone hut on a mountain summit", cap: "The mirror station on the mountain (illustration). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 34.5, y: 58.2, t: "The mirror", d: "It sends the light back exactly to where it came from.", k: ["ogl"] },
        { x: 14.9, y: 29.1, t: "The station", d: "On a mountain the air is cleaner and the light travels farther.", k: ["stat"] },
        { x: 78.1, y: 33.1, t: "The distance", d: "For an accurate speed, the distance l must also be known very precisely. It was measured with an error of a few centimetres.", k: ["dist"] }
      ] },
    { t: "fbox", titlu: "for the speed of light (Michelson's method)", f: `${q("c")} = ${fr(`2${q("l", "<i>l</i>")}`, q("t"))} = 16 · ${q("l", "<i>l</i>")} · ${q("nrot")}`, q: ["c", "t", "nrot"],
      forme: { nrot: `${q("nrot")} = ${fr(q("c"), `16 ${q("l", "<i>l</i>")}`)}` },
      nota: `The prism turns through 1/8 of a revolution in the time ${q("t")} = ${fr("1", `8${q("nrot")}`)}, and in that time the light travels the distance 2<i>l</i>.` },
    { t: "exemplu", enunt: "Michelson placed the mirror 35&nbsp;km away, and the light was seen in the telescope when the prism made 32&nbsp;138 revolutions per minute. What value of the speed of light did he obtain?",
      seDa: ["<i>l</i> = 35&nbsp;km", `${q("nrot")} = 32&nbsp;138&nbsp;rev/min`], si: [`<i>l</i> = ${s("3.5", 4, "m")}`, `${q("nrot")} = ${fr("32 138", "60")}&nbsp;rev/s ≈ 535.6&nbsp;rev/s`],
      pasi: [`${q("t")} = ${fr("1", `8${q("nrot")}`)} = ${fr("1", "8 × 535.6")}&nbsp;s ≈ ${s("2.334", -4, "s")}`, `${q("c")} = ${fr("2<i>l</i>", q("t"))} = ${fr(`7${p10(4)}&nbsp;m`, `2.334${p10(-4)}&nbsp;s`)} ≈ ${s("3.0", 8, "m/s")}`], r: `${q("c")} ≈ 300&nbsp;000&nbsp;km/s` },
    { t: "ist", img: "img/savant-michelson.webp", sursa: "Colour photo: Auguste Léon, 1921", titlu: "Albert Abraham Michelson (1852–1931)", h: "American physicist, Nobel Prize winner (1907). He measured the speed of light with ever greater precision, using mirrors that rotated very fast." },
    { t: "def", titlu: "The speed of light", h: `<p>Today's precise measurements give the speed of light in a vacuum as <b>c = 299&nbsp;792.458&nbsp;km/s</b>. In problems the rounded value is used:</p><p style="text-align:center"><b>c ≈ 300&nbsp;000&nbsp;km/s = ${C}</b>.</p><p><b>All</b> electromagnetic waves travel through a vacuum at this same speed. This confirmed Maxwell's idea that light is an electromagnetic wave.</p>` },
    { t: "stop", q: "Why could Galileo not measure the speed of light with lanterns?",
      opt: ["The lanterns were too weak", "The light covered the distance in a time much shorter than the people's reaction time", "Light does not travel through air", "The hills were too close to be seen"], c: 1,
      ex: "Light travels a few kilometres in a few millionths of a second, while a person reacts in tenths of a second.",
      indiciu: "Compare the time light takes to cover a few kilometres with a person's reaction time." },
    { t: "fig", id: "foto-laser", foto: "img/t32-laser.webp", alt: "An astronomical observatory at night sending a green laser beam into the sky", cap: "Today light is used as a “tape measure”: a laser measures the distance to the Moon. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.7, y: 39.7, t: "The laser beam", d: "The observatory sends very short pulses of light.", k: ["raza"] },
        { x: 62.5, y: 13.2, t: "The Moon", d: "Special mirrors that return the light were left there. The pulse comes back after about 2.6 s.", k: ["luna"] },
        { x: 47.6, y: 62.2, t: "The telescope", d: "It catches the little light that returns. The measured time and the speed of light give the distance to within centimetres.", k: ["cup"] }
      ] },
    { t: "sim", nume: "vitezaLumina" },
    { t: "ext", titlu: "For the curious", h: "Distances between stars are measured in <b>light-years</b>. A light-year is the distance light travels in one year, almost 9.5 thousand billion kilometres. Light from the nearest star after the Sun, Proxima Centauri, takes about 4.2 years to reach us." },
    { t: "marimi", lista: ["c", "t", "r", "nrot"] },
    { t: "concepte", lista: ["speed of light", "astronomical method", "laboratory method", "Rømer's method", "Fizeau's method", "Michelson's method", "light-year"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Who obtained the first value of the speed of light?", opt: ["Galileo", "Rømer", "Michelson", "Maxwell"], c: 1, ex: "Ole Rømer, in 1676, by observing the eclipses of the moon Io." },
    { id: "q2", tip: "unic", text: "What did Rømer observe?", opt: ["Eclipses of the Moon", "The delay of the eclipses of Jupiter's moon Io", "The reflection of light from a mountain", "The rotation of a toothed wheel"], c: 1, ex: "When the Earth was farther from Jupiter, the eclipses of Io were seen later." },
    { id: "q3", tip: "comp", text: "The speed of light in a vacuum is about ___ km/s.", num: true, c: [300000], ex: "c ≈ 300&nbsp;000&nbsp;km/s = 3·10<sup>8</sup>&nbsp;m/s." },
    { id: "q4", tip: "af", text: "Fizeau's method is a laboratory method.", c: true, ex: "True: the distance and the time were measured on Earth using a spinning toothed wheel." },
    { id: "q5", tip: "unic", text: "What shape was the mirror prism used by Michelson?", opt: ["Triangular", "Square", "Octagonal", "Round"], c: 2, ex: "The prism had 8 mirror faces." },
    { id: "q6", tip: "af", text: "Radio waves and light travel through a vacuum at different speeds.", c: false, ex: "False. All electromagnetic waves travel through a vacuum at the same speed c." },
    { id: "q7", tip: "unic", text: "What is a light-year?", opt: ["A unit of time", "The distance light travels in one year", "The time light takes to arrive from the Sun", "The age of a star"], c: 1, ex: "It is a unit of length used in astronomy." },
    { id: "q8", tip: "pot", text: "Match each scientist with the method used.", st: ["Rømer", "Fizeau", "Michelson"], dr: ["toothed wheel", "octagonal mirror prism", "eclipses of the moon Io"], c: [2, 0, 1], ex: "Rømer: astronomical method; Fizeau and Michelson: laboratory methods." },
    { id: "q9", tip: "unic", text: "Why do laboratory methods use bodies that spin very fast?", opt: ["So that they shine more brightly", "So that very short time intervals can be measured", "To heat the air", "To increase the speed of light"], c: 1, ex: "Over distances of a few kilometres light needs tens of microseconds." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The distance from the Earth to the Sun is 150 million kilometres. How long does sunlight take to reach us?",
      cer: [{ l: q("t"), u: "s", v: 500 }], indiciu: "t = r/c. You can also give the answer in minutes.",
      rez: { seDa: [`${q("r")} = 150&nbsp;000&nbsp;000&nbsp;km`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["kilometres can be used"], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("150 000 000&nbsp;km", "300 000&nbsp;km/s")} = 500&nbsp;s = 8&nbsp;min 20&nbsp;s`], r: `${q("t")} = 500&nbsp;s` } },
    { id: "p2", nivel: 1, text: "A laser signal sent to the Moon returned after 2.56&nbsp;s. Find the distance from the Earth to the Moon.",
      cer: [{ l: q("r"), u: "km", v: 384000 }], indiciu: "The light covered the distance twice.",
      rez: { seDa: [`${q("t")} = 2.56&nbsp;s`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["kilometres can be used"], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`${q("c")}${q("t")}`, "2")} = ${fr("300 000 × 2.56", "2")}&nbsp;km = 384&nbsp;000&nbsp;km`], r: `${q("r")} = 384&nbsp;000&nbsp;km` } },
    { id: "p3", nivel: 2, text: "A radio signal from a probe near Mars reached the Earth in 12&nbsp;min 40&nbsp;s. How far away was Mars?",
      cer: [{ l: q("r"), u: U(11, "m"), v: 2.28 }], indiciu: "Convert the time into seconds.",
      rez: { seDa: [`${q("t")} = 12&nbsp;min 40&nbsp;s`], si: [`${q("t")} = 760&nbsp;s`], pasi: [`${q("r")} = ${q("c")}${q("t")} = 3${p10(8)}&nbsp;m/s × 760&nbsp;s = ${s("2.28", 11, "m")} = 228 million kilometres`], r: `${q("r")} = ${s("2.28", 11, "m")}` } },
    { id: "p4", nivel: 2, text: "Express a light-year in metres. Take a year to have 365 days.",
      cer: [{ l: q("r"), u: U(15, "m"), v: 9.46, tol: 0.01 }], indiciu: "Find the number of seconds in a year.",
      rez: { seDa: [`${q("t")} = 365&nbsp;days`, `${q("c")} = ${C}`], si: [`${q("t")} = 365 × 24 × 3600&nbsp;s = ${s("3.1536", 7, "s")}`], pasi: [`${q("r")} = ${q("c")}${q("t")} = 3${p10(8)} × 3.1536${p10(7)}&nbsp;m ≈ ${s("9.46", 15, "m")}`], r: `1 light-year ≈ ${s("9.46", 15, "m")} ≈ 9461 billion kilometres` } },
    { id: "p5", nivel: 2, text: "The average distance from the Sun to Jupiter is 778 million kilometres. How many minutes does sunlight take to reach Jupiter?",
      cer: [{ l: q("t"), u: "min", v: 43.2, tol: 0.01 }], indiciu: "Work out the time in seconds, then divide by 60.",
      rez: { seDa: [`${q("r")} = 778&nbsp;000&nbsp;000&nbsp;km`], si: ["kilometres can be used"], pasi: [`${q("t")} = ${fr("778 000 000&nbsp;km", "300 000&nbsp;km/s")} ≈ 2593&nbsp;s`, `${q("t")} = ${fr("2593", "60")}&nbsp;min ≈ 43.2&nbsp;min`], r: `${q("t")} ≈ 43.2&nbsp;min` } },
    { id: "p6", nivel: 3, text: "In a Michelson apparatus the distant mirror is 35&nbsp;km away. How fast must the octagonal prism turn for the light to be seen in the telescope? Give the result in revolutions per second and in revolutions per minute. (c = 3·10<sup>8</sup>&nbsp;m/s)",
      cer: [{ l: q("nrot"), u: "rev/s", v: 535.7, tol: 0.01 }, { l: q("nrot"), u: "rev/min", v: 32143, tol: 0.01 }], indiciu: "The prism must turn through 1/8 of a revolution in the time t = 2l/c.",
      rez: { seDa: ["<i>l</i> = 35&nbsp;km", `${q("c")} = ${C}`], si: [`<i>l</i> = ${s("3.5", 4, "m")}`], pasi: [`${q("t")} = ${fr("2<i>l</i>", q("c"))} = ${fr(`7${p10(4)}`, `3${p10(8)}`)}&nbsp;s ≈ ${s("2.333", -4, "s")}`, `In this time the prism makes 1/8 of a revolution: ${q("nrot")} = ${fr("1", `8${q("t")}`)} = ${fr(q("c"), "16<i>l</i>")} = ${fr(`3${p10(8)}`, `16 × 3.5${p10(4)}`)}&nbsp;rev/s ≈ 535.7&nbsp;rev/s`, `${q("nrot")} ≈ 535.7 × 60&nbsp;rev/min ≈ 32&nbsp;143&nbsp;rev/min`], r: "≈ 535.7&nbsp;rev/s ≈ 32&nbsp;143&nbsp;rev/min" } }
  ]
};

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "Radio waves, light, X-rays and gamma rays are of the same nature: they are all electromagnetic waves. They differ only in wavelength, but this difference changes their properties completely. You will learn how the electromagnetic spectrum is arranged and where each range is used.",
  invata: [
    { t: "p", h: "All electromagnetic waves travel through a vacuum at the same speed and carry energy. They differ in <b>wavelength</b> (and therefore in frequency). Known wavelengths range from about 10<sup>−14</sup>&nbsp;m to hundreds of kilometres. Arranged by wavelength, the waves form the <b>electromagnetic spectrum</b>." },
    { t: "fig", id: "foto-spectru", foto: "img/t33-spectru.webp", alt: "Seven photographs for the seven ranges of the electromagnetic spectrum, below a wave that gets denser", cap: "The electromagnetic spectrum: from left to right the wavelength decreases and the frequency increases (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.7, y: 27.8, t: "Radio waves", d: "Wavelengths from about 1&nbsp;mm up to hundreds of kilometres. They are produced with oscillating circuits and aerials.", k: ["radio"] },
        { x: 22.5, y: 27.8, t: "Microwaves", d: "Wavelengths from about 1&nbsp;mm to 30&nbsp;cm. They are used by radars, mobile phones, Wi-Fi networks and microwave ovens.", k: ["micro"] },
        { x: 36.2, y: 27.8, t: "Infrared radiation", d: "From 1&nbsp;mm to 0.76&nbsp;μm. All warm bodies emit it; we feel it as heat.", k: ["ir"] },
        { x: 50.0, y: 27.8, t: "Visible light", d: "From 0.76&nbsp;μm (red) to 0.38&nbsp;μm (violet). It is the only range the eye can detect.", k: ["viz"] },
        { x: 63.8, y: 27.8, t: "Ultraviolet radiation", d: "From 0.38&nbsp;μm to about 10<sup>−9</sup>&nbsp;m. The Sun emits it; in small doses it causes a tan, in large doses it burns the skin.", k: ["uv"] },
        { x: 77.5, y: 27.8, t: "X-rays (Röntgen rays)", d: "From about 10<sup>−8</sup>&nbsp;m to 10<sup>−11</sup>&nbsp;m. They pass through soft tissue and are stopped by bones and metals.", k: ["x"] },
        { x: 91.3, y: 27.8, t: "Gamma radiation", d: "Below 10<sup>−11</sup>&nbsp;m. It is emitted by atomic nuclei; it is the most penetrating and only a thick layer of lead or concrete stops it.", k: ["g"] }
      ] },
    { t: "sim", nume: "spectru" },
    { t: "def", titlu: "The electromagnetic spectrum", h: "<p>The <b>shorter the wavelength</b> (the higher the frequency), the more the wave:</p><p>• carries energy;</p><p>• penetrates matter easily;</p><p>• affects living organisms.</p><p>Long-wavelength waves travel more easily over large distances, bend round obstacles and are suitable for communication.</p>" },
    { t: "p", h: "The ranges of the spectrum have no strict boundaries: neighbouring ranges partly overlap. They differ mainly in <b>how they are produced</b>: radio waves are emitted by electrons oscillating in aerials, infrared radiation, light and ultraviolet radiation are emitted by atoms and molecules, X-rays appear when fast electrons are slowed down, and gamma rays are emitted by atomic nuclei." },
    { t: "stop", q: "Which radiation has the shortest wavelength?",
      opt: ["Radio waves", "Red light", "Ultraviolet rays", "Gamma rays"], c: 3,
      ex: "Gamma rays have wavelengths below 10<sup>−11</sup>&nbsp;m, the shortest on the spectrum.",
      indiciu: "Think about which radiation is the most penetrating." },
    { t: "fig", id: "foto-cuptor", foto: "img/t33-cuptor.webp", alt: "A microwave oven with the door closed and a bowl of soup inside", cap: "Microwaves heat food. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.3, y: 38.4, t: "The metal mesh in the door", d: "The holes are about 1&nbsp;mm wide, while the microwaves have a wavelength of about 12&nbsp;cm: they cannot get through. Light has a much shorter wavelength and passes, so we can see the food.", k: ["sita"] },
        { x: 43.9, y: 58.2, t: "The food", d: "The changing electric field keeps turning the water molecules, and the food heats up.", k: ["supa"] },
        { x: 72.9, y: 7.9, t: "The metal case", d: "The metal walls reflect the microwaves and keep them inside. Never use an oven with a damaged door.", k: ["cutie"] }
      ] },
    { t: "fig", id: "foto-termoviziune", foto: "img/t33-termoviziune.webp", alt: "A house at night in false colours: yellow windows, blue and violet walls and roof", cap: "A house seen by a thermal camera (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 37.7, t: "Warm areas", d: "The windows emit more infrared radiation: this is where the house loses heat.", k: ["cald"] },
        { x: 40.6, y: 51.6, t: "Cold walls", d: "They emit less infrared radiation, so the heat stays in the house.", k: ["rece"] },
        { x: 56.5, y: 25.1, t: "The roof", d: "It is cold on the outside: the loft is well insulated.", k: ["acop"] },
        { x: 13.4, y: 14.6, t: "The colours", d: "These are not real colours. The eye cannot see infrared radiation, so the camera assigns colours to it: yellow for warm, blue for cold.", k: ["cul"] }
      ] },
    { t: "fig", id: "foto-telecomanda", foto: "img/t33-telecomanda.webp", alt: "A black remote control on a table; a small diode glows faintly at its front end", cap: "A remote control sends commands by infrared radiation. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 58.8, y: 74.1, t: "The diode", d: "It emits pulses of infrared radiation. The eye cannot see them, but many phone cameras show them as violet light.", k: ["dioda"] },
        { x: 92.3, y: 74.1, t: "Infrared radiation", d: "It carries the command to the TV set. Here it is drawn schematically.", k: ["raza"] },
        { x: 33.5, y: 30.4, t: "The buttons", d: "Each button sends a different series of pulses. <b>Experiment:</b> look at the diode through a phone camera and press a button.", k: ["but"] }
      ] },
    { t: "fig", id: "foto-curcubeu", foto: "img/t33-curcubeu.webp", alt: "A complete rainbow over a green valley with a village, against dark clouds", cap: "A rainbow: raindrops separate white sunlight into colours. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 13.2, t: "Red, 0.76&nbsp;μm", d: "It is on the outer edge. It has the longest wavelength in visible light.", k: ["ros"] },
        { x: 37.2, y: 34.7, t: "Violet, 0.38&nbsp;μm", d: "It is on the inner edge. It has the shortest wavelength.", k: ["vio"] },
        { x: 50.0, y: 43.7, t: "Raindrops", d: "Each drop refracts the light and splits it into colours, like a prism. The Sun is behind the observer.", k: ["nori"] },
        { x: 91.1, y: 17.2, t: "The second rainbow", d: "It is fainter and its colours are in reverse order, because the light was reflected twice inside the drops.", k: ["doi"] }
      ] },
    { t: "ret", titlu: "Visible light", h: "<p>The eye detects waves with wavelengths from <b>0.38&nbsp;μm</b> (violet) to <b>0.76&nbsp;μm</b> (red). Between them lie the colours of the rainbow: red, orange, yellow, green, blue, indigo, violet.</p><p>White sunlight is a mixture of all these colours.</p>" },
    { t: "fig", id: "foto-minerale", foto: "img/t33-minerale.webp", alt: "A lamp with violet light and several stones glowing green, orange, pink and yellow", cap: "Ultraviolet radiation makes some minerals glow. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 15.6, y: 23.8, t: "The ultraviolet lamp", d: "It emits invisible ultraviolet radiation and a little violet light, which we can see.", k: ["lampa"] },
        { x: 24.6, y: 56.9, t: "Ultraviolet radiation", d: "It falls on the minerals and gives them energy.", k: ["raze"] },
        { x: 55.1, y: 58.2, t: "The minerals", d: "They absorb ultraviolet radiation and emit visible light. This is called fluorescence and it helps to check banknotes.", k: ["min"] },
        { x: 89.3, y: 26.5, t: "Protection", d: "Do not look straight at the lamp: ultraviolet can harm the eyes and skin.", k: ["pro"] }
      ] },
    { t: "fig", id: "foto-radiografie", foto: "img/t33-radiografie.webp", alt: "X-ray image of a hand: white bones, grey soft tissue, black background", cap: "An X-ray image of a hand. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 62.2, t: "Bones", d: "They contain calcium and absorb X-rays strongly. They stay white in the image.", k: ["os"] },
        { x: 40.2, y: 52.9, t: "Soft tissue", d: "Skin and muscles absorb few X-rays, so they look grey.", k: ["tes"] },
        { x: 82.6, y: 45.0, t: "Background", d: "Here the X-rays arrived without being stopped, and the image is black.", k: ["fon"] },
        { x: 39.4, y: 41.0, t: "Joints", d: "Between the bones there is cartilage, which lets the rays through. This is how a doctor can see whether a bone is broken or displaced.", k: ["art"] }
      ] },
    { t: "ist", img: "img/savant-rontgen.webp", sursa: "Photograph: Erwin Hanfstaengl, Frankfurt am Main", titlu: "Wilhelm Conrad Röntgen (1845–1923)", h: "German physicist. In 1895 he discovered an unknown radiation that passed through paper, wood and a person's hand, leaving the shadow of the bones on a photographic plate. He called it X-rays. In 1901 he received the first Nobel Prize in Physics." },
    { t: "exemplu", enunt: "Find the frequency of green light with a wavelength of 0.5&nbsp;μm.",
      seDa: [`${q("lam")} = 0.5&nbsp;μm`, `${q("c")} = ${C}`], si: [`${q("lam")} = ${s("5", -7, "m")}`],
      pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}&nbsp;m/s`, `5${p10(-7)}&nbsp;m`)} = ${s("6", 14, "Hz")}`], r: `${q("nu")} = ${s("6", 14, "Hz")}` },
    { t: "fig", id: "foto-radioterapie", foto: "img/t33-radioterapie.webp", alt: "A hospital room with a white radiotherapy machine and a patient table", cap: "A radiotherapy machine: radiation destroys tumour cells. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59.5, y: 33.1, t: "The machine head", d: "The beam comes out here. This machine, an accelerator, produces X-rays of very high energy. Other machines use gamma rays emitted by cobalt nuclei.", k: ["cap"] },
        { x: 58.0, y: 50.9, t: "The beam", d: "It is invisible; here it is drawn schematically. It goes deep into the body.", k: ["fas"] },
        { x: 18.6, y: 33.1, t: "The rotating arm", d: "It turns around the patient. The beams from all directions meet in the tumour, while healthy tissue receives less radiation.", k: ["brat"] },
        { x: 71.4, y: 68.8, t: "The table", d: "The patient lies still, positioned to within millimetres.", k: ["masa"] },
        { x: 84.1, y: 41.0, t: "The walls", d: "They are made of thick concrete to stop the radiation. During treatment the staff stay in another room.", k: ["perete"] }
      ] },
    { t: "ext", titlu: "Uses and protection", h: "Infrared radiation is used in thermal imaging cameras and remote controls. Ultraviolet disinfects water and air, but it can burn the skin and eyes: that is why in summer we use sun cream and sunglasses. X-rays are used in radiography, and gamma rays in treating tumours and sterilising medical instruments. Work with X-rays and gamma rays needs protective lead screens." },
    { t: "marimi", lista: ["lam", "nu", "c"] },
    { t: "concepte", lista: ["electromagnetic spectrum", "radio waves", "microwaves", "infrared radiation", "visible light", "ultraviolet radiation", "X-rays", "gamma radiation"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "How do electromagnetic waves of different ranges differ from each other?", opt: ["Their speed in a vacuum", "Their wavelength (frequency)", "Some of them are longitudinal", "Their electric charge"], c: 1, ex: "In a vacuum they all have the same speed; the wavelength, and so the frequency, differs." },
    { id: "q2", tip: "pot", text: "Match each radiation with one of its uses.", st: ["Infrared radiation", "X-rays", "Microwaves", "Gamma rays"], dr: ["X-ray images of bones", "treating tumours", "TV remote control", "mobile phones"], c: [2, 0, 3, 1], ex: "Each range has its own uses, depending on how it passes through matter and how strongly it acts." },
    { id: "q3", tip: "af", text: "Visible light takes up a very small part of the electromagnetic spectrum.", c: true, ex: "True: only from 0.38&nbsp;μm to 0.76&nbsp;μm." },
    { id: "q4", tip: "unic", text: "Which colour has the longest wavelength?", opt: ["Violet", "Green", "Blue", "Red"], c: 3, ex: "Red light has about 0.76&nbsp;μm, and violet light 0.38&nbsp;μm." },
    { id: "q5", tip: "mult", text: "Tick the radiations whose wavelength is shorter than that of visible light.", opt: ["Ultraviolet", "X-rays", "Radio waves", "Gamma rays", "Infrared radiation"], c: [0, 1, 3], ex: "Towards short wavelengths come ultraviolet, X-rays and gamma rays." },
    { id: "q6", tip: "unic", text: "Who discovered X-rays?", opt: ["Hertz", "Röntgen", "Becquerel", "Rutherford"], c: 1, ex: "Wilhelm Conrad Röntgen, in 1895." },
    { id: "q7", tip: "af", text: "Waves of higher frequency pass through matter more easily.", c: true, ex: "True: that is why X-rays and gamma rays pass through the human body, and light does not." },
    { id: "q8", tip: "unic", text: "Which radiation burns the skin in summer if you stay in the sun for a long time?", opt: ["Infrared", "Ultraviolet", "Radio waves", "Microwaves"], c: 1, ex: "Ultraviolet causes a tan, and in large doses burns." },
    { id: "q9", tip: "comp", text: "The eye detects light with wavelengths from 0.38&nbsp;μm to ___ μm.", num: true, c: [0.76], ex: "Red light has a wavelength of about 0.76&nbsp;μm." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Find the frequency of red light with a wavelength of 0.75&nbsp;μm.",
      cer: [{ l: q("nu"), u: U(14, "Hz"), v: 4 }], indiciu: "1&nbsp;μm = 10<sup>−6</sup>&nbsp;m.",
      rez: { seDa: [`${q("lam")} = 0.75&nbsp;μm`], si: [`${q("lam")} = ${s("7.5", -7, "m")}`], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, `7.5${p10(-7)}`)}&nbsp;Hz = ${s("4", 14, "Hz")}`], r: `${q("nu")} = ${s("4", 14, "Hz")}` } },
    { id: "p2", nivel: 1, text: `The X-rays used in radiography have a wavelength of ${s("1", -10, "m")}. Find their frequency.`,
      cer: [{ l: q("nu"), u: U(18, "Hz"), v: 3 }], indiciu: "ν = c/λ.",
      rez: { seDa: [`${q("lam")} = ${s("1", -10, "m")}`], si: ["the data are in SI units"], pasi: [`${q("nu")} = ${fr(`3${p10(8)}`, `10<sup>−10</sup>`)}&nbsp;Hz = ${s("3", 18, "Hz")}`], r: `${q("nu")} = ${s("3", 18, "Hz")}` } },
    { id: "p3", nivel: 2, text: `A radiation has a frequency of ${s("1", 15, "Hz")}. Find its wavelength and say which range of the spectrum it belongs to.`,
      cer: [{ l: q("lam"), u: U(-7, "m"), v: 3 }], indiciu: "Compare the result with the limits of visible light (0.38–0.76&nbsp;μm).",
      rez: { seDa: [`${q("nu")} = ${s("1", 15, "Hz")}`], si: ["the data are in SI units"], pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}`, `10<sup>15</sup>`)}&nbsp;m = ${s("3", -7, "m")} = 0.3&nbsp;μm`, "0.3&nbsp;μm < 0.38&nbsp;μm, so the radiation is ultraviolet."], r: `${q("lam")} = 0.3&nbsp;μm; ultraviolet radiation` } },
    { id: "p4", nivel: 2, text: "Find the frequency range of visible light (0.38&nbsp;μm – 0.76&nbsp;μm).",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: U(14, "Hz"), v: 3.95, tol: 0.01 }, { l: `${q("nu")}<sub>max</sub>`, u: U(14, "Hz"), v: 7.89, tol: 0.01 }], indiciu: "The lowest frequency belongs to red light.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 0.38&nbsp;μm`, `${q("lam")}<sub>2</sub> = 0.76&nbsp;μm`], si: [`${q("lam")}<sub>1</sub> = ${s("3.8", -7, "m")}; ${q("lam")}<sub>2</sub> = ${s("7.6", -7, "m")}`], pasi: [`${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, `7.6${p10(-7)}`)}&nbsp;Hz ≈ ${s("3.95", 14, "Hz")}`, `${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, `3.8${p10(-7)}`)}&nbsp;Hz ≈ ${s("7.89", 14, "Hz")}`], r: `from ${s("3.95", 14, "Hz")} to ${s("7.89", 14, "Hz")}` } },
    { id: "p5", nivel: 2, text: "A TV remote control emits infrared radiation with a wavelength of 940&nbsp;nm. Find its frequency. (1&nbsp;nm = 10<sup>−9</sup>&nbsp;m)",
      cer: [{ l: q("nu"), u: U(14, "Hz"), v: 3.19, tol: 0.01 }], indiciu: "Convert the nanometres into metres.",
      rez: { seDa: [`${q("lam")} = 940&nbsp;nm`], si: [`${q("lam")} = ${s("9.4", -7, "m")}`], pasi: [`${q("nu")} = ${fr(`3${p10(8)}`, `9.4${p10(-7)}`)}&nbsp;Hz ≈ ${s("3.19", 14, "Hz")}`], r: `${q("nu")} ≈ ${s("3.19", 14, "Hz")}` } },
    { id: "p6", nivel: 3, text: "A radar sends a microwave pulse towards an aeroplane. The reflected pulse returns after 200&nbsp;μs. How far away is the aeroplane?",
      cer: [{ l: q("r"), u: "km", v: 30 }], indiciu: "The wave covers the distance to the aeroplane twice.",
      rez: { seDa: [`${q("t")} = 200&nbsp;μs`, `${q("c")} = ${C}`], si: [`${q("t")} = ${s("2", -4, "s")}`], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`${q("c")}${q("t")}`, "2")} = ${fr(`3${p10(8)} × 2${p10(-4)}`, "2")}&nbsp;m = ${s("3", 4, "m")} = 30&nbsp;km`], r: `${q("r")} = 30&nbsp;km` } }
  ]
};

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "We listen to the radio in the car, talk on the phone with friends in another city and watch live broadcasts from another continent. All this is possible thanks to radio waves. You will learn how radio waves are divided by wavelength and why some go round the Earth while others go off into space.",
  invata: [
    { t: "p", h: "<b>Radio waves</b> are electromagnetic waves with wavelengths longer than about 1&nbsp;mm. They are emitted by aerials in which high-frequency currents oscillate, and picked up by other aerials, in which they produce very weak currents that the receiver then amplifies." },
    { t: "fig", id: "foto-turn34", foto: "img/t34-turn.webp", alt: "A tall metal tower with round dishes and panel aerials on a hill at sunset", cap: "A telecommunications tower with several kinds of aerials. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 46.3, t: "Dish aerials", d: "They send microwaves in a narrow beam to another tower. This is how towns are linked without cables.", k: ["par"] },
        { x: 58.0, y: 15.2, t: "Panel aerials", d: "These are mobile phone aerials: each one covers part of the surrounding area.", k: ["pan"] },
        { x: 67.0, y: 47.6, t: "The height", d: "Ultrashort waves do not go round the Earth. The higher the aerial, the farther it can “see”.", k: ["inalt"] }
      ] },
    { t: "def", titlu: "Classification of radio waves", h: "<p><b>Very long waves</b>: tens of kilometres.</p><p><b>Long waves</b>: from 10<sup>4</sup>&nbsp;m to 10<sup>3</sup>&nbsp;m.</p><p><b>Medium waves</b>: from 10<sup>3</sup>&nbsp;m to 10<sup>2</sup>&nbsp;m.</p><p><b>Short waves</b>: from 100&nbsp;m to 10&nbsp;m.</p><p><b>Ultrashort waves</b>: metre waves (10&nbsp;m – 1&nbsp;m), decimetre and centimetre waves.</p>" },
    { t: "fig", id: "foto-ionosfera", foto: "img/t34-unde.webp", alt: "The Earth from space; three kinds of waves leave an aerial: along the surface, reflected by the ionosphere and towards a satellite", cap: "How radio waves travel: long waves go round the Earth, short waves are reflected by the ionosphere, ultrashort waves pass through it (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 31.2, t: "The ionosphere", d: "The upper layer of the atmosphere, 100–300&nbsp;km high, where the air is ionised by the Sun's radiation. It reflects radio waves longer than 10&nbsp;m.", k: ["iono"] },
        { x: 18.2, y: 72.1, t: "Long and medium waves", d: "Wavelength above 100&nbsp;m: they go round the Earth's surface (they travel along it).", k: ["lungi"] },
        { x: 73.3, y: 53.6, t: "Short waves", d: "Between 10&nbsp;m and 100&nbsp;m: they are reflected many times by the ionosphere and by the Earth's surface, and can reach the opposite side of the planet.", k: ["scurte"] },
        { x: 41.7, y: 15.9, t: "Ultrashort waves", d: "Below 10&nbsp;m: they pass through the ionosphere into space. They are used to communicate with satellites and spacecraft, and on Earth only within the line of sight.", k: ["us"] }
      ] },
    { t: "sim", nume: "radioUnde" },
    { t: "ret", titlu: "How radio waves travel", h: "<p>1. Waves with λ &gt; 100&nbsp;m <b>go round</b> the Earth.</p><p>2. Waves with 10&nbsp;m &lt; λ &lt; 100&nbsp;m are <b>reflected by the ionosphere</b>: with them you can communicate over any distance on Earth.</p><p>3. Waves with λ &lt; 10&nbsp;m <b>pass through the ionosphere</b>: they are used for television, mobile phones, radar and space communication.</p>" },
    { t: "stop", q: "Which waves should a station use to communicate with a space probe?",
      opt: ["Long waves", "Medium waves", "Short waves", "Ultrashort waves"], c: 3,
      ex: "Only waves shorter than 10&nbsp;m pass through the ionosphere into space.",
      indiciu: "Which waves are not reflected by the ionosphere?" },
    { t: "ist", img: "img/savant-popov.webp", sursa: "Photograph from the period", titlu: "Alexander Popov (1859–1906)", h: "Russian physicist. In 1895 he built a device that received electromagnetic waves and used it to record lightning discharges." },
    { t: "ist", img: "img/savant-marconi.webp", sursa: "Photograph: Pach Brothers, 1908", titlu: "Guglielmo Marconi (1874–1937)", h: "Italian inventor. He made wireless transmissions over ever greater distances: in 1899 across the English Channel, between England and France, and in 1901 across the Atlantic Ocean. In 1909 he received the Nobel Prize in Physics together with Karl Ferdinand Braun." },
    { t: "p", h: "<b>Radar</b> uses microwaves: the aerial sends short pulses, which are reflected by aeroplanes, ships or clouds. From the time the pulse takes to come back, the distance to the object is calculated. Radars guide air traffic, show storms and measure the speed of cars." },
    { t: "fig", id: "foto-radar", foto: "img/t34-radar.webp", alt: "The curved aerial of a radar on a metal tower and a white aeroplane in a clear sky", cap: "Airport radar finds the distance to an aeroplane. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 9.7, y: 26.5, t: "The radar aerial", d: "It turns and scans the sky in all directions. It sends short pulses and receives their echo.", k: ["ant"] },
        { x: 46.1, y: 19.8, t: "The pulse sent out", d: "It travels at the speed of light, <span class='mi'>c</span> = 3·10<sup>8</sup>&nbsp;m/s.", k: ["trimis"] },
        { x: 48.4, y: 36.4, t: "The reflected pulse", d: "It is much weaker. The distance is <span class='mi'>c</span> · <span class='mi'>t</span> : 2, because the pulse travels there and back. Example: <span class='mi'>t</span> = 0.0002&nbsp;s means 30&nbsp;km.", k: ["intors"] },
        { x: 91.5, y: 26.5, t: "The aeroplane", d: "Its metal surface reflects radio waves. Each turn of the aerial shows its new position.", k: ["avion"] }
      ] },
    { t: "exemplu", enunt: "A radio station broadcasts at a frequency of 101.5&nbsp;MHz. Find the wavelength and the range it belongs to.",
      seDa: [`${q("nu")} = 101.5&nbsp;MHz`], si: [`${q("nu")} = ${s("1.015", 8, "Hz")}`],
      pasi: [`${q("lam")} = ${fr(q("c"), q("nu"))} = ${fr(`3${p10(8)}`, `1.015${p10(8)}`)}&nbsp;m ≈ 2.96&nbsp;m`, "1&nbsp;m < λ < 10&nbsp;m: ultrashort metre waves."], r: `${q("lam")} ≈ 2.96&nbsp;m; ultrashort waves` },
    { t: "fig", id: "foto-masina", foto: "img/t34-masina.webp", alt: "A car dashboard with a radio; a country road is seen through the windscreen", cap: "A car radio receives ultrashort waves. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40.9, y: 70.1, t: "The radio", d: "It turns the waves caught by the aerial into sound. For the station in the example the wavelength is almost 3&nbsp;m.", k: ["aparat"] },
        { x: 55.1, y: 78.0, t: "The knob", d: "You use it to choose the frequency of the station you want.", k: ["buton"] },
        { x: 51.3, y: 42.3, t: "On a long journey", d: "After a few tens of kilometres the station gets weaker: ultrashort waves reach only a little beyond the horizon. Then you look for the same station on another frequency.", k: ["drum"] }
      ] },
    { t: "fig", id: "foto-gps34", foto: "img/t34-satelit.webp", alt: "A satellite with long solar panels and two aerials, with the Earth in the lower left corner", cap: "A communications satellite receives the signal and sends it on (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.7, y: 68.8, t: "The signal going up", d: "A station on Earth sends the programme to the satellite by ultrashort waves, which pass through the ionosphere.", k: ["urca"] },
        { x: 49.1, y: 82.7, t: "The signal coming down", d: "The satellite amplifies the signal and sends it to Earth at a different frequency.", k: ["coboara"] },
        { x: 75.1, y: 68.8, t: "The aerials", d: "They always point towards the Earth.", k: ["ant"] },
        { x: 28.3, y: 25.1, t: "The solar panels", d: "They turn sunlight into electrical energy for the satellite's equipment.", k: ["pan"] },
        { x: 87.8, y: 80.7, t: "The distance", d: "A geostationary satellite is about 36&nbsp;000&nbsp;km above the equator. The signal covers this distance in 0.12&nbsp;s.", k: ["dist"] }
      ] },
    { t: "fig", id: "foto-antena", foto: "img/t34-antena.webp", alt: "A white satellite dish on a house wall; the waves are reflected by the dish to the receiver head", cap: "A satellite dish collects the waves coming from the satellite. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.7, y: 31.7, t: "The dish", d: "It reflects the waves like a concave mirror and collects them in one place. A larger dish catches more energy.", k: ["disc"] },
        { x: 75.1, y: 14.6, t: "Waves from the satellite", d: "They come from very far away, so they are practically parallel. Here they are drawn schematically.", k: ["raze"] },
        { x: 74.4, y: 52.9, t: "The receiver head", d: "It is at the focus, where the waves meet. It turns the very weak signal into an electric signal.", k: ["cap"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "Geostationary satellites are about 36&nbsp;000&nbsp;km above the equator and turn together with the Earth, so they seem to stand still in the sky. A satellite TV dish always points at the same spot in the sky." },
    { t: "marimi", lista: ["lam", "nu", "c", "t"] },
    { t: "concepte", lista: ["radio waves", "long waves", "medium waves", "short waves", "ultrashort waves", "ionosphere", "radar", "aerial"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which radio waves are reflected by the ionosphere?", opt: ["Waves with λ < 10&nbsp;m", "Waves with 10&nbsp;m < λ < 100&nbsp;m", "Only very long waves", "None"], c: 1, ex: "Short waves are reflected by the ionosphere and by the Earth's surface." },
    { id: "q2", tip: "comp", text: "The ionosphere lies at a height of 100 – ___ km.", num: true, c: [300], ex: "The ionosphere is the ionised layer of the atmosphere, at 100–300&nbsp;km." },
    { id: "q3", tip: "af", text: "Ultrashort waves pass through the ionosphere into space.", c: true, ex: "True: that is why they are used for space communication." },
    { id: "q4", tip: "unic", text: "Between which values does the wavelength of medium waves lie?", opt: ["10–100&nbsp;m", "100–1000&nbsp;m", "1–10&nbsp;km", "1–10&nbsp;m"], c: 1, ex: "Medium waves: from 10<sup>2</sup>&nbsp;m to 10<sup>3</sup>&nbsp;m." },
    { id: "q5", tip: "unic", text: "Which waves does a radar use?", opt: ["Long waves", "Medium waves", "Microwaves", "X-rays"], c: 2, ex: "A radar sends microwave pulses (centimetre waves)." },
    { id: "q6", tip: "mult", text: "Tick the correct statements about Marconi.", opt: ["He sent radio signals across the Atlantic in 1901", "He received the Nobel Prize in 1909", "He discovered X-rays", "He sent signals between England and France in 1899"], c: [0, 1, 3], ex: "X-rays were discovered by Röntgen." },
    { id: "q7", tip: "af", text: "Long waves go round the Earth's surface.", c: true, ex: "True: waves with λ > 100&nbsp;m travel along the Earth's surface." },
    { id: "q8", tip: "unic", text: "Why can television on ultrashort waves be received only within the line of sight of the aerial?", opt: ["Because these waves are very weak", "Because they do not go round the Earth and are not reflected by the ionosphere", "Because they travel more slowly", "Because they are absorbed by water"], c: 1, ex: "They travel in straight lines and go off into space." },
    { id: "q9", tip: "unic", text: "What is the wavelength of a radio station on a frequency of 1&nbsp;MHz?", opt: ["3&nbsp;m", "30&nbsp;m", "300&nbsp;m", "3&nbsp;km"], c: 2, ex: "λ = c/ν = 3·10<sup>8</sup>/10<sup>6</sup>&nbsp;m = 300&nbsp;m: medium waves." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A medium-wave radio station emits waves 250&nbsp;m long. What frequency does it use?",
      cer: [{ l: q("nu"), u: "MHz", v: 1.2 }], indiciu: "ν = c/λ.",
      rez: { seDa: [`${q("lam")} = 250&nbsp;m`], si: ["the data are in SI units"], pasi: [`${q("nu")} = ${fr(`3${p10(8)}&nbsp;m/s`, "250&nbsp;m")} = ${s("1.2", 6, "Hz")} = 1.2&nbsp;MHz`], r: `${q("nu")} = 1.2&nbsp;MHz` } },
    { id: "p2", nivel: 1, text: "A geostationary satellite is 36&nbsp;000&nbsp;km above the Earth. How long does the signal take to go from the transmitting station to the satellite and back to Earth?",
      cer: [{ l: q("t"), u: "s", v: 0.24 }], indiciu: "The signal covers the distance to the satellite twice.",
      rez: { seDa: [`${q("r")} = 36&nbsp;000&nbsp;km`, `${q("c")} = 300&nbsp;000&nbsp;km/s`], si: ["kilometres can be used"], pasi: [`${q("t")} = ${fr(`2${q("r")}`, q("c"))} = ${fr("72 000&nbsp;km", "300 000&nbsp;km/s")} = 0.24&nbsp;s`], r: `${q("t")} = 0.24&nbsp;s` } },
    { id: "p3", nivel: 2, text: "Long waves have wavelengths from 1&nbsp;km to 10&nbsp;km. Find their frequency range in kilohertz.",
      cer: [{ l: `${q("nu")}<sub>min</sub>`, u: "kHz", v: 30 }, { l: `${q("nu")}<sub>max</sub>`, u: "kHz", v: 300 }], indiciu: "1&nbsp;kHz = 10<sup>3</sup>&nbsp;Hz.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 1&nbsp;km`, `${q("lam")}<sub>2</sub> = 10&nbsp;km`], si: [`${q("lam")}<sub>1</sub> = 10<sup>3</sup>&nbsp;m; ${q("lam")}<sub>2</sub> = 10<sup>4</sup>&nbsp;m`], pasi: [`${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, "10<sup>3</sup>")}&nbsp;Hz = ${s("3", 5, "Hz")} = 300&nbsp;kHz`, `${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, "10<sup>4</sup>")}&nbsp;Hz = ${s("3", 4, "Hz")} = 30&nbsp;kHz`], r: "from 30&nbsp;kHz to 300&nbsp;kHz" } },
    { id: "p4", nivel: 2, text: "A short wave goes straight up, is reflected by the ionosphere at a height of 300&nbsp;km and returns to where it started. How long does its trip last?",
      cer: [{ l: q("t"), u: "ms", v: 2 }], indiciu: "The distance travelled is 600&nbsp;km.",
      rez: { seDa: [`${q("h")} = 300&nbsp;km`], si: [`${q("h")} = ${s("3", 5, "m")}`], pasi: [`${q("t")} = ${fr(`2${q("h")}`, q("c"))} = ${fr(`6${p10(5)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = ${s("2", -3, "s")} = 2&nbsp;ms`], r: `${q("t")} = 2&nbsp;ms` } },
    { id: "p5", nivel: 2, text: "How long would a radio signal need to go round the Earth along the equator, which is 40&nbsp;000&nbsp;km long?",
      cer: [{ l: q("t"), u: "s", v: 0.133, tol: 0.01 }], indiciu: "t = l/c.",
      rez: { seDa: ["<i>l</i> = 40&nbsp;000&nbsp;km"], si: ["kilometres can be used"], pasi: [`${q("t")} = ${fr("40 000&nbsp;km", "300 000&nbsp;km/s")} ≈ 0.133&nbsp;s`], r: `${q("t")} ≈ 0.13&nbsp;s` } },
    { id: "p6", nivel: 3, text: "An airport radar sends 1000 pulses per second. What is the greatest distance an aeroplane can be at, so that the reflected pulse returns before the next pulse leaves?",
      cer: [{ l: q("r"), u: "km", v: 150 }], indiciu: "1/1000&nbsp;s passes between two pulses; in that time the wave goes to the aeroplane and back.",
      rez: { seDa: ["1000 pulses per second"], si: [`${q("t")} = ${fr("1", "1000")}&nbsp;s = ${s("1", -3, "s")}`], pasi: [`2${q("r")} = ${q("c")}${q("t")} &nbsp;⇒&nbsp; ${q("r")} = ${fr(`3${p10(8)} × 10<sup>−3</sup>`, "2")}&nbsp;m = ${s("1.5", 5, "m")} = 150&nbsp;km`], r: `${q("r")} = 150&nbsp;km` } }
  ]
};

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "The word \"atom\" means \"indivisible\" in Greek. For more than two thousand years people believed that the atom was the smallest particle, with no parts. You will learn how experiments showed that the atom has a structure, and how the planetary model of the atom came about.",
  invata: [
    { t: "p", h: "The idea that matter is made of tiny particles arose in ancient Greece: Democritus (5th century BC) called them <b>atoms</b>. In the 19th century John Dalton and Amedeo Avogadro showed that atoms and molecules really exist and used them to explain chemical reactions. Yet the atom was still thought of as an indivisible ball." },
    { t: "p", h: "In 1897 Joseph John Thomson discovered the <b>electron</b>, a negatively charged particle almost 2000 times lighter than the lightest atom. Electrons could be taken out of any substance, so they are part of all atoms. The atom is neutral, so it must also contain a positive charge equal to that of the electrons." },
    { t: "fig", id: "foto-catod", foto: "img/t35-catod.webp", alt: "A glass tube with a narrow neck and a round bulb on a wooden stand; a thin beam reaches a green spot", cap: "The kind of tube in which Thomson studied cathode rays (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14.7, y: 41.0, t: "The cathode", d: "It is connected to the negative terminal of the supply. Cathode rays, which are a stream of electrons, come out of it. The air in the tube is very thin.", k: ["catod"] },
        { x: 35.7, y: 43.7, t: "The beam", d: "With no voltage on the plates the beam goes straight. The blue line shows its path when the plates are charged.", k: ["raza"] },
        { x: 58.8, y: 56.9, t: "The charged plates", d: "The beam bends towards the positive plate. Thomson concluded that cathode rays are made of negatively charged particles.", k: ["placi"] },
        { x: 87.8, y: 30.4, t: "The green spot", d: "The glass glows where the electrons hit it. The shift of the spot shows how much the beam is deflected.", k: ["pata"] }
      ] },
    { t: "ist", img: "img/savant-thomson.webp", sursa: "Photograph: Bain News Service", titlu: "Joseph John Thomson (1856–1940)", h: "British physicist, head of the Cavendish Laboratory in Cambridge. In 1897, while studying cathode rays, he discovered the electron. In 1906 he received the Nobel Prize in Physics. Ernest Rutherford was his student." },
    { t: "fig", id: "foto-cozonac", foto: "img/t35-cozonac.webp", alt: "A sliced cake with raisins spread through it; minus signs are drawn on the raisins and plus signs in the dough", cap: "Thomson's model is like a cake with raisins. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25.3, y: 62.2, t: "The crumb", d: "It stands for the positive charge, spread evenly through the whole atom.", k: ["poz"] },
        { x: 74.4, y: 39.7, t: "The raisins", d: "They stand for the electrons, with negative charge. Their total charge is equal in size to the positive charge.", k: ["neg"] },
        { x: 87.8, y: 21.2, t: "What the model cannot explain", d: "If the positive charge were spread out, α particles could not be turned back. Rutherford's experiment showed that some do come back.", k: ["lim"] }
      ] },
    { t: "fig", id: "foto-modele", foto: "img/t29-fond.webp", alt: "On the left a red sphere with electrons in it; on the right a small nucleus and three electrons on orbits", cap: "Thomson's model (left) and Rutherford's planetary model (right), diagram. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 9.7, y: 17.2, t: "Thomson's model (1903)", d: "The atom is a sphere with the positive charge spread evenly through it, with electrons \"stuck\" in it like raisins in a cake.", k: ["thomson"] },
        { x: 77.4, y: 39.7, t: "The nucleus", d: "All the positive charge and almost all the mass of the atom are concentrated in the nucleus, about 10<sup>−14</sup>&nbsp;m across.", k: ["nucleu"] },
        { x: 92.3, y: 33.1, t: "The electrons", d: "They orbit the nucleus at distances of about 10<sup>−10</sup>&nbsp;m, like planets around the Sun.", k: ["el"] }
      ] },
    { t: "fig", id: "foto-foita", foto: "img/t35-foita.webp", alt: "A thin, slightly wrinkled gold foil held in a brass frame", cap: "The gold foil from the experiment (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49.9, y: 43.7, t: "The gold foil", d: "It is much thinner than a hair: only a few hundred layers of atoms.", k: ["aur"] },
        { x: 71.4, y: 26.5, t: "The frame", d: "It holds the foil flat and vertical in the path of the beam.", k: ["rama"] },
        { x: 18.6, y: 33.1, t: "Why gold?", d: "Gold can be beaten into extremely thin sheets. Its nucleus also has a large charge (Z = 79) and strongly repels α particles.", k: ["dece"] }
      ] },
    { t: "fig", id: "foto-rutherford", foto: "img/t29-fond.webp", alt: "A source in a lead block sends α particles to a gold foil; around it is a circular screen on which flashes appear", cap: "Rutherford's experiment seen from above (diagram): α particles pass through a thin gold foil. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 6.7, y: 35.7, t: "Source of α particles", d: "A sample of polonium in a lead cylinder with a narrow opening. A thin beam of positively charged α particles comes out of it.", k: ["sursa"] },
        { x: 48.4, y: 33.1, t: "Gold foil", d: "It is only a few hundred layers of atoms thick.", k: ["folie"] },
        { x: 71.8, y: 68.8, t: "The screen", d: "It is coated with zinc sulfide: where an α particle hits it, a faint flash appears, which can be seen through a microscope.", k: ["ecran"] },
        { x: 63.2, y: 7.9, t: "Strongly deflected particles", d: "Very few particles are deflected through large angles, and some even bounce back.", k: ["dev"] }
      ] },
    { t: "fig", id: "foto-lab", foto: "img/t35-lab.webp", alt: "An old laboratory table with a round brass chamber with a glass lid, a microscope and an air pump", cap: "The apparatus of Rutherford, Geiger and Marsden (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.7, y: 37.0, t: "The vacuum chamber", d: "The air is pumped out, because just a few centimetres of air stop α particles.", k: ["cam"] },
        { x: 29.8, y: 82.0, t: "The microscope", d: "Through it Geiger and Marsden counted the faint flashes on the screen in the dark. The microscope was turned around the foil.", k: ["mic"] },
        { x: 54.3, y: 45.0, t: "The gold foil", d: "It is at the centre of the chamber, in the path of the particles.", k: ["foita"] },
        { x: 41.7, y: 42.3, t: "The source", d: "A narrow beam of α particles comes out of its tube.", k: ["sursa"] },
        { x: 81.1, y: 26.5, t: "The pump", d: "It removes the air from the chamber.", k: ["pompa"] }
      ] },
    { t: "sim", nume: "rutherford" },
    { t: "def", titlu: "Rutherford's conclusions (1911)", h: "<p>1. Most α particles pass through the foil almost without changing direction: <b>the atom is mostly empty</b>.</p><p>2. A few particles are strongly deflected: they pass very close to a large positive charge concentrated in a very small volume, called the <b>nucleus</b>.</p><p>3. The nucleus holds almost all the mass of the atom; its radius is about 10<sup>−14</sup>&nbsp;m, 10&nbsp;000 times smaller than the radius of the atom (10<sup>−10</sup>&nbsp;m).</p>" },
    { t: "stop", q: "Why do most α particles pass through the gold foil without being deflected?",
      opt: ["Because they move very slowly", "Because the atom is mostly empty and the nucleus is very small", "Because gold has no electric charge", "Because the electrons pull them forward"], c: 1,
      ex: "The nucleus takes up a very small part of the atom's volume, so few particles pass close to it.",
      indiciu: "Compare the radius of the nucleus with the radius of the atom." },
    { t: "def", titlu: "The planetary model of the atom", h: "<p>At the centre of the atom is the positively charged <b>nucleus</b>, and the <b>electrons</b> orbit around it. The charge of the nucleus is equal in size to the charge of all the electrons, so the atom is neutral.</p><p>The electrons are held near the nucleus by the force of electrostatic attraction (Coulomb's law).</p>" },
    { t: "fig", id: "foto-atom", foto: "img/t35-atom.webp", alt: "A brass model under a glass dome: red and blue balls in the centre and rings with small balls around them", cap: "A model of the atom: useful, but not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 30.4, t: "The nucleus", d: "The balls in the centre show the nucleus. You will learn what it is made of in the next topic.", k: ["n"] },
        { x: 35.0, y: 43.7, t: "The rings", d: "They show the orbits of the electrons as Rutherford imagined them.", k: ["o"] },
        { x: 61.8, y: 26.5, t: "The small balls", d: "They stand for the electrons. In a neutral atom their total charge is equal in size to the charge of the nucleus.", k: ["b"] },
        { x: 81.8, y: 39.7, t: "What the model does not show", d: "If the nucleus were as big as in this model, the electrons would be hundreds of metres away.", k: ["l"] }
      ] },
    { t: "ist", img: "img/savant-rutherford.webp", sursa: "Photograph: Bain News Service", titlu: "Ernest Rutherford (1871–1937)", h: "British physicist born in New Zealand. In 1911 he proposed the planetary model of the atom, based on the experiments of his co-workers Hans Geiger and Ernest Marsden. He had received the Nobel Prize in Chemistry in 1908." },
    { t: "ist", img: "img/savant-bohr.webp", sursa: "Photograph: AB Lagrelius &amp; Westphal, circa 1922", titlu: "Niels Bohr (1885–1962)", h: "Danish physicist. In 1913 he completed the planetary model with <b>Bohr's postulates</b>: electrons can move only on certain allowed orbits, on which they emit no energy; the atom emits or absorbs light only when the electron passes from one orbit to another. In 1915 Arnold Sommerfeld added elliptical orbits. Bohr received the Nobel Prize in Physics in 1922." },
    { t: "exemplu", enunt: `In the hydrogen atom the electron orbits the proton at a distance of ${s("5.3", -11, "m")}. With what force do the electron and the nucleus attract each other?`,
      seDa: [`${q("r")} = ${s("5.3", -11, "m")}`, `${q("e")} = ${EL}`, `${q("kc")} = ${s("9", 9, "N·m²/C²")}`], si: ["the data are in SI units"],
      pasi: [`${q("F")} = ${q("kc")}${fr(`${q("e")}<sup>2</sup>`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`(1.6${p10(-19)})<sup>2</sup>`, `(5.3${p10(-11)})<sup>2</sup>`)}&nbsp;N ≈ ${s("8.2", -8, "N")}`], r: `${q("F")} ≈ ${s("8.2", -8, "N")}` },
    { t: "fig", id: "foto-stadion", foto: "img/t35-stadion.webp", alt: "A stadium seen from above; a small dot is marked at the centre of the pitch and three electrons in the stands", cap: "An atom enlarged to the size of a stadium. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.6, y: 45.0, t: "The nucleus", d: "It would be the size of a pea at the centre of the pitch. Yet almost all the mass of the atom is in it.", k: ["nucleu"] },
        { x: 81.8, y: 17.2, t: "The electrons", d: "They would move around the stands, about 100&nbsp;m from the nucleus.", k: ["el"] },
        { x: 31.2, y: 43.7, t: "Empty space", d: "There is nothing between the nucleus and the electrons. This is why most α particles pass through the atom without being deflected.", k: ["gol"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "If an atom were enlarged to the size of a football stadium, the nucleus would be the size of a pea in the middle of the pitch, and the electrons would move somewhere in the stands. All the rest of the space is empty." },
    { t: "marimi", lista: ["F", "e", "r", "kc", "Z"] },
    { t: "concepte", lista: ["atom", "electron", "Thomson's model", "Rutherford's experiment", "α particles", "atomic nucleus", "planetary model of the atom", "Bohr's postulates"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Who discovered the electron?", opt: ["Rutherford", "Thomson", "Bohr", "Dalton"], c: 1, ex: "Joseph John Thomson, in 1897." },
    { id: "q2", tip: "unic", text: "Which particles did Rutherford use to \"probe\" the atom?", opt: ["Electrons", "Neutrons", "α particles", "X-rays"], c: 2, ex: "Positively charged α particles emitted by polonium." },
    { id: "q3", tip: "af", text: "Most α particles were strongly deflected by the gold foil.", c: false, ex: "False. Most passed almost without deflection; only very few were strongly deflected." },
    { id: "q4", tip: "unic", text: "How many times larger is the radius of the atom than the radius of the nucleus?", opt: ["10 times", "100 times", "10&nbsp;000 times", "1&nbsp;000&nbsp;000 times"], c: 2, ex: "10<sup>−10</sup>&nbsp;m : 10<sup>−14</sup>&nbsp;m = 10<sup>4</sup> = 10&nbsp;000." },
    { id: "q5", tip: "mult", text: "Tick the correct statements about the planetary model of the atom.", opt: ["The nucleus is positively charged", "Almost all the mass of the atom is in the nucleus", "The electrons sit motionless in the nucleus", "The atom is neutral"], c: [0, 1, 3], ex: "The electrons orbit the nucleus." },
    { id: "q6", tip: "comp", text: "Thomson's model of the atom was compared to a ___ with raisins.", c: ["cake", "pudding", "plum pudding", "bun"], ex: "The positive charge was the \"dough\", and the electrons were the \"raisins\"." },
    { id: "q7", tip: "unic", text: "What force holds the electrons near the nucleus?", opt: ["Gravitational attraction", "Electrostatic attraction", "Friction", "The nuclear force"], c: 1, ex: "The negative electrons are attracted to the positive nucleus, according to Coulomb's law." },
    { id: "q8", tip: "af", text: "According to Bohr, an electron moving on an allowed orbit emits no energy.", c: true, ex: "True: the atom emits energy only when the electron moves to an orbit closer to the nucleus." },
    { id: "q9", tip: "unic", text: "What was used on the screen in Rutherford's experiment to see the α particles?", opt: ["Photographic paper", "Zinc sulfide, which gives off flashes", "A mirror", "A magnet"], c: 1, ex: "Each α particle that hits the screen produces a faint flash." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `The radius of the atom is about ${s("1", -10, "m")}, and the radius of the nucleus about ${s("1", -14, "m")}. How many times larger is the atom than the nucleus?`,
      cer: [{ l: "how many times", u: "", v: 10000 }], indiciu: "Divide one radius by the other.",
      rez: { seDa: [`${q("R")}<sub>at</sub> = ${s("1", -10, "m")}`, `${q("R")}<sub>n</sub> = ${s("1", -14, "m")}`], si: ["the data are in SI units"], pasi: [`${fr(`${q("R")}<sub>at</sub>`, `${q("R")}<sub>n</sub>`)} = ${fr("10<sup>−10</sup>", "10<sup>−14</sup>")} = 10<sup>4</sup> = 10&nbsp;000`], r: "10&nbsp;000 times" } },
    { id: "p2", nivel: 1, text: "In a scale model the nucleus of the atom is a ball 1&nbsp;mm across. What diameter should the atom have in this model?",
      cer: [{ l: "diameter of the atom", u: "m", v: 10 }], indiciu: "The atom is 10&nbsp;000 times larger than the nucleus.",
      rez: { seDa: ["<i>d</i><sub>n</sub> = 1&nbsp;mm"], si: ["<i>d</i><sub>n</sub> = 0.001&nbsp;m"], pasi: ["<i>d</i><sub>at</sub> = 10&nbsp;000 × 0.001&nbsp;m = 10&nbsp;m"], r: "<i>d</i><sub>at</sub> = 10&nbsp;m" } },
    { id: "p3", nivel: 2, text: "The nucleus of a sodium atom has 11 protons. Find the charge of the nucleus and the number of electrons in a neutral sodium atom.",
      cer: [{ l: q("Q"), u: U(-18, "C"), v: 1.76 }, { l: "number of electrons", u: "", v: 11 }], indiciu: "The charge of the nucleus is Q = Ze.",
      rez: { seDa: [`${q("Z")} = 11`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 11 × 1.6${p10(-19)}&nbsp;C = ${s("1.76", -18, "C")}`, "The atom is neutral, so it has as many electrons as the nucleus has protons: 11."], r: `${q("Q")} = ${s("1.76", -18, "C")}; 11 electrons` } },
    { id: "p4", nivel: 2, text: "A gold atom has 79 electrons. What is the charge of the nucleus of a gold atom?",
      cer: [{ l: q("Q"), u: U(-17, "C"), v: 1.264, tol: 0.01 }], indiciu: "The charge of the nucleus is equal in size to the charge of all the electrons.",
      rez: { seDa: [`${q("Z")} = 79`], si: ["the data are in SI units"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 79 × 1.6${p10(-19)}&nbsp;C ≈ ${s("1.26", -17, "C")}`], r: `${q("Q")} ≈ ${s("1.26", -17, "C")}` } },
    { id: "p5", nivel: 2, text: `The charge of an α particle is 2e. Find the force with which a gold nucleus (charge 79e) repels an α particle at a distance of ${s("1", -12, "m")}.`,
      cer: [{ l: q("F"), u: U(-2, "N"), v: 3.64, tol: 0.01 }], indiciu: "Coulomb's law, with q₁ = 2e and q₂ = 79e.",
      rez: { seDa: [`${q("q1")} = 2${q("e")}`, `${q("q2")} = 79${q("e")}`, `${q("r")} = ${s("1", -12, "m")}`], si: [`${q("q1")} = ${s("3.2", -19, "C")}; ${q("q2")} = ${s("1.264", -17, "C")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`3.2${p10(-19)} × 1.264${p10(-17)}`, "(10<sup>−12</sup>)<sup>2</sup>")}&nbsp;N ≈ ${s("3.64", -2, "N")}`], r: `${q("F")} ≈ ${s("3.64", -2, "N")}` } },
    { id: "p6", nivel: 3, text: "How does the repulsive force in the previous problem change if the α particle comes 100 times closer to the nucleus (to 10<sup>−14</sup>&nbsp;m)? Calculate the force and explain why such a particle is strongly deflected.",
      cer: [{ l: q("F"), u: "N", v: 364, tol: 0.01 }], indiciu: "The force is inversely proportional to the square of the distance.",
      rez: { seDa: [`${q("r")}′ = ${fr(q("r"), "100")}`], si: ["the data are in SI units"], pasi: [`The distance decreases 100 times, so the force increases 100<sup>2</sup> = 10&nbsp;000 times.`, `${q("F")}′ = 10<sup>4</sup> × 3.64${p10(-2)}&nbsp;N = 364&nbsp;N`, "Such a large force on a very light particle changes its direction of motion strongly."], r: `${q("F")}′ ≈ 364&nbsp;N` } }
  ]
};

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "Rutherford showed that at the centre of the atom there is a very small, positively charged nucleus. What is this nucleus made of? You will learn what protons and neutrons are, how nuclei are written, what isotopes are and what forces hold the nucleus together.",
  invata: [
    { t: "p", h: `The charge of the nucleus is a multiple of the elementary charge: ${q("Q")} = ${q("Z")}${q("e")}. The number ${q("Z")} is called the <b>atomic number</b> or <b>charge number</b> and is the same as the element's number in the periodic table. A neutral atom also has ${q("Z")} electrons around the nucleus.` },
    { t: "def", titlu: "What the atomic nucleus is made of", h: `<p>The nucleus is made of two kinds of particles, called <b>nucleons</b>:</p><p>• the <b>proton</b> (p) has a positive charge +e and a mass about 1836 times that of the electron;</p><p>• the <b>neutron</b> (n) has no electric charge, and its mass is almost equal to that of the proton.</p><p>The number of protons in the nucleus is ${q("Z")}, and the total number of nucleons is the <b>mass number</b> ${q("A")}.</p>` },
    { t: "fig", id: "foto-nuclee", foto: "img/t36-nuclee.webp", alt: "A cluster of red and blue balls of the same size", cap: "The atomic nucleus, made of protons and neutrons (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 43.7, t: "The proton", d: "The red balls stand for protons, with charge +e.", k: ["p"] },
        { x: 61.0, y: 37.0, t: "The neutron", d: "The blue balls stand for neutrons, which have no charge. Their mass is almost equal to that of protons.", k: ["n"] },
        { x: 74.4, y: 74.1, t: "The size", d: "The diameter of the nucleus is of the order of 10<sup>−15</sup>–10<sup>−14</sup>&nbsp;m, tens of thousands of times smaller than that of the atom.", k: ["r"] },
        { x: 14.9, y: 26.5, t: "The mass number", d: "<span class='mi'>A</span> is the number of all the balls, and <span class='mi'>Z</span> is the number of red ones.", k: ["tot"] }
      ] },
    { t: "fbox", titlu: "of the number of neutrons", f: `${q("Nn")} = ${q("A")} − ${q("Z")}`, q: ["Nn", "A", "Z"],
      forme: { A: `${q("A")} = ${q("Z")} + ${q("Nn")}`, Z: `${q("Z")} = ${q("A")} − ${q("Nn")}` },
      nota: `The nucleus of element X is written ${nu("A", "Z", "X")}: the mass number at the top, the atomic number at the bottom. For example, ${nu(16, 8, "O")} has 8 protons and 16 − 8 = 8 neutrons.` },
    { t: "fig", id: "foto-litiu", foto: "img/t29-fond.webp", alt: "A nucleus of 3 red and 4 blue balls with three electrons on orbits; the symbol of lithium next to it", cap: "The lithium atom: the nucleus has 3 protons and 4 neutrons, and 3 electrons move around it (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59.5, y: 31.7, t: "The nucleus", d: "It contains 3 protons and 4 neutrons: Z = 3, A = 7. It is written ⁷₃Li.", k: ["nucleu"] },
        { x: 8.9, y: 83.3, t: "The proton", d: "A particle with a charge +e = +1.6·10<sup>−19</sup>&nbsp;C.", k: ["p"] },
        { x: 31.2, y: 83.3, t: "The neutron", d: "A particle with no electric charge and a mass almost equal to that of the proton.", k: ["n"] },
        { x: 80.4, y: 22.5, t: "The electrons", d: "A neutral atom has as many electrons as the nucleus has protons.", k: ["el"] }
      ] },
    { t: "sim", nume: "nucleu" },
    { t: "def", titlu: "Isotopes", h: `<p><b>Isotopes</b> are atoms of the same chemical element whose nuclei have the same number of protons but a different number of neutrons.</p><p>Hydrogen has three isotopes: <b>protium</b> ${nu(1, 1, "H")} (no neutrons), <b>deuterium</b> ${nu(2, 1, "H")} (one neutron) and <b>tritium</b> ${nu(3, 1, "H")} (two neutrons). Uranium has, for example, the isotopes ${nu(235, 92, "U")} and ${nu(238, 92, "U")}.</p><p>Isotopes have the same chemical properties but different masses.</p>` },
    { t: "fig", id: "foto-izotopi", foto: "img/t29-fond.webp", alt: "Three hydrogen atoms: the first nucleus has one proton, the second a proton and a neutron, the third a proton and two neutrons", cap: "The isotopes of hydrogen (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8.9, y: 15.9, t: "Protium", d: "Its nucleus is a single proton. Almost all the hydrogen in nature is protium.", k: ["h1"] },
        { x: 41.1, y: 15.9, t: "Deuterium", d: "It has one proton and one neutron. Its mass is twice as large. Water made with deuterium is called heavy water.", k: ["h2"] },
        { x: 73.2, y: 15.9, t: "Tritium", d: "It has one proton and two neutrons. It is radioactive and is found in nature only in very small amounts.", k: ["h3"] }
      ] },
    { t: "fig", id: "foto-apa", foto: "img/t36-apa.webp", alt: "Two glasses of water: in the first the ice cube floats, in the second it lies on the bottom", cap: "A cube of ordinary ice and a cube of heavy-water ice in glasses of ordinary water. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 22.3, y: 39.7, t: "Ordinary ice", d: "It floats: its density is 0.92&nbsp;g/cm³, less than that of water.", k: ["us"] },
        { x: 77.4, y: 71.4, t: "Heavy-water ice", d: "It sinks: its density is about 1.02&nbsp;g/cm³, more than that of the water in the glass.", k: ["greu"] },
        { x: 50.0, y: 55.6, t: "The water in the glasses", d: "It is ordinary water with a density of 1&nbsp;g/cm³.", k: ["apa"] },
        { x: 87.8, y: 26.5, t: "Why are they different?", d: "In heavy water, hydrogen is replaced by deuterium. The molecule has 20 nucleons instead of 18, so it is heavier, but its chemical properties are almost the same.", k: ["cum"] }
      ] },
    { t: "ist", img: "img/savant-rutherford.webp", sursa: "Photograph: Bain News Service", titlu: "The discovery of the proton", h: "In 1919 Ernest Rutherford bombarded nitrogen with α particles and saw hydrogen nuclei flying out of the nuclei. He called them <b>protons</b>." },
    { t: "fig", id: "foto-chadwick", foto: "img/t36-chadwick.webp", alt: "On a laboratory table: a brass cylinder, a white block of paraffin wax and a metal chamber; arrows show the path of the particles", cap: "Chadwick's experiment of 1932 (illustrative image; the particles are drawn schematically). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 31.7, t: "The cylinder", d: "It contains a source of α particles (polonium) and a beryllium plate. The α particles hit the beryllium nuclei.", k: ["cil"] },
        { x: 44.6, y: 39.7, t: "The neutrons", d: "They come out of the beryllium. They have no charge, so fields do not deflect them and they cannot be observed directly.", k: ["neu"] },
        { x: 55.1, y: 46.3, t: "The paraffin wax", d: "It contains a lot of hydrogen. The neutrons collide with protons, which have almost the same mass, and knock them out of the wax.", k: ["par"] },
        { x: 64.0, y: 74.1, t: "The protons", d: "They have a positive charge, so they can be detected.", k: ["pro"] },
        { x: 78.9, y: 48.9, t: "The ionisation chamber", d: "It detects the protons. From their energy Chadwick found that the neutron has almost the same mass as the proton.", k: ["cam"] }
      ] },
    { t: "ist", img: "img/savant-chadwick.webp", sursa: "Photograph: Los Alamos National Laboratory, circa 1945", titlu: "James Chadwick (1891–1974)", h: "British physicist, a student of Rutherford. In 1932 he studied the radiation that appears when beryllium is bombarded with α particles: fields did not deflect it, but it knocked protons out of paraffin wax. It was made of neutral particles, the <b>neutrons</b>. In 1935 he received the Nobel Prize in Physics." },
    { t: "ist", img: "img/savant-heisenberg.webp", sursa: "Photograph: Bundesarchiv, Bild 183-R57262, CC BY-SA 3.0", titlu: "Werner Heisenberg (1901–1976)", h: "German physicist. In 1932, after the discovery of the neutron, Heisenberg and, independently, Dmitri Ivanenko proposed the <b>proton–neutron model</b> of the nucleus. Heisenberg is one of the creators of quantum mechanics, for which he received the 1932 Nobel Prize in Physics." },
    { t: "stop", q: `How many neutrons are in the nucleus ${nu(27, 13, "Al")}?`,
      opt: ["13", "14", "27", "40"], c: 1,
      ex: "N = A − Z = 27 − 13 = 14.",
      indiciu: "The mass number is the number of all the nucleons." },
    { t: "def", titlu: "Nuclear forces", h: "<p>The protons in the nucleus repel each other electrostatically, and yet the nucleus does not fall apart. <b>Nuclear forces</b> act between the nucleons:</p><p>• they are forces of attraction, about 100 times stronger than electrostatic forces;</p><p>• they act only over very small distances, of the order of the size of the nucleus (about 10<sup>−15</sup>&nbsp;m), so they have a <b>short range</b>;</p><p>• they act in the same way between a proton and a proton, between a neutron and a neutron and between a proton and a neutron.</p>" },
    { t: "fig", id: "foto-forte", foto: "img/t29-fond.webp", alt: "At the top two touching protons with large arrows inwards and small ones outwards; at the bottom two separated protons with arrows outwards only", cap: "Forces between two protons: in the nucleus and farther apart (diagram). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 34.6, y: 17.2, t: "The nuclear force", d: "It pulls the protons towards each other. It is about 100 times larger than the electric repulsion (the arrows are not to scale).", k: ["fn"] },
        { x: 37.2, y: 39.7, t: "Electric repulsion", d: "It appears because both protons have a positive charge.", k: ["fe"] },
        { x: 50.0, y: 7.9, t: "In the nucleus", d: "At distances of about 10<sup>−15</sup>&nbsp;m the nuclear attraction wins, so the nucleus does not break up.", k: ["aproape"] },
        { x: 50.0, y: 62.8, t: "Farther apart", d: "The nuclear force disappears and the protons only repel each other.", k: ["departe"] }
      ] },
    { t: "fig", id: "foto-bile", foto: "img/t36-bile.webp", alt: "A cluster of red and blue magnetic balls on a table and two separate balls", cap: "Magnetic balls help to understand a short range of action. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 22.5, t: "The balls in the cluster", d: "They hold tightly to each other, like nucleons in a nucleus.", k: ["ghem"] },
        { x: 68.5, y: 56.9, t: "The separate balls", d: "A few centimetres away the attraction is too weak to move them. In the same way, the nuclear force acts only between neighbouring nucleons.", k: ["sing"] },
        { x: 87.8, y: 23.8, t: "What is different?", d: "Nuclear forces are not magnetic. They are much larger and act in the same way between any nucleons.", k: ["dif"] }
      ] },
    { t: "exemplu", enunt: `Find the number of protons, neutrons and electrons in the atom ${nu(56, 26, "Fe")}.`,
      seDa: [`${q("A")} = 56`, `${q("Z")} = 26`], si: ["quantities without units"],
      pasi: [`protons: ${q("Z")} = 26`, `neutrons: ${q("Nn")} = ${q("A")} − ${q("Z")} = 56 − 26 = 30`, "electrons (neutral atom): 26"], r: "26 protons, 30 neutrons, 26 electrons" },
    { t: "fig", id: "foto-stea", foto: "img/t36-stea.webp", alt: "A small blue-white star, two opposite beams of light and a coloured nebula around it", cap: "A neutron star (artist's impression). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 52.9, t: "The neutron star", d: "It is made mostly of neutrons. Its mass is larger than the Sun's, but it is only about 20&nbsp;km across.", k: ["st"] },
        { x: 64.0, y: 17.2, t: "The beams", d: "The star spins very fast and the beams sweep through space like the light of a lighthouse. When they reach us we see pulses: the star is called a pulsar.", k: ["fas"] },
        { x: 24.6, y: 68.8, t: "The nebula", d: "It is the gas thrown into space when the original star exploded.", k: ["neb"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "The density of nuclear matter is huge: a needle tip filled with nuclear matter would weigh as much as a large ship. Such densities exist in neutron stars, the remains of stars that exploded." },
    { t: "marimi", lista: ["Z", "A", "Nn", "Q", "e"] },
    { t: "concepte", lista: ["atomic nucleus", "proton", "neutron", "nucleons", "atomic number", "mass number", "isotopes", "nuclear forces"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What particles is the atomic nucleus made of?", opt: ["Protons and electrons", "Protons and neutrons", "Neutrons and electrons", "Protons only"], c: 1, ex: "The nucleus is made of protons and neutrons, called nucleons." },
    { id: "q2", tip: "unic", text: "What does the mass number A show?", opt: ["The number of protons", "The number of neutrons", "The number of all the nucleons", "The number of electrons"], c: 2, ex: "A = Z + N." },
    { id: "q3", tip: "af", text: "The neutron has a negative electric charge.", c: false, ex: "False. The neutron has no electric charge." },
    { id: "q4", tip: "comp", text: `The nucleus ${nu(9, 4, "Be")} has 4 protons and ___ neutrons.`, num: true, c: [5], ex: "N = 9 − 4 = 5." },
    { id: "q5", tip: "unic", text: "What is the same for isotopes of one element?", opt: ["The number of neutrons", "The number of protons", "The mass number", "The mass of the nucleus"], c: 1, ex: "Isotopes have the same Z and a different number of neutrons." },
    { id: "q6", tip: "pot", text: "Match each isotope of hydrogen with the number of neutrons in its nucleus.", st: ["Protium", "Deuterium", "Tritium"], dr: ["2", "0", "1"], c: [1, 2, 0], ex: "Protium has no neutrons, deuterium has one, tritium has two." },
    { id: "q7", tip: "mult", text: "Tick the properties of nuclear forces.", opt: ["They are forces of attraction", "They act over very small distances", "They act only between protons", "They are much stronger than electrostatic forces"], c: [0, 1, 3], ex: "They act between any nucleons: p–p, n–n, p–n." },
    { id: "q8", tip: "unic", text: "Who discovered the neutron?", opt: ["Rutherford", "Chadwick", "Thomson", "Becquerel"], c: 1, ex: "James Chadwick, in 1932." },
    { id: "q9", tip: "unic", text: `How many neutrons are in the nucleus ${nu(235, 92, "U")}?`, opt: ["92", "143", "235", "327"], c: 1, ex: "N = 235 − 92 = 143." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Find the number of protons and the number of neutrons in the nucleus ${nu(9, 4, "Be")}.`,
      cer: [{ l: q("Z"), u: "", v: 4 }, { l: q("Nn"), u: "", v: 5 }], indiciu: "N = A − Z.",
      rez: { seDa: [`${q("A")} = 9`, `${q("Z")} = 4`], si: ["quantities without units"], pasi: [`protons: ${q("Z")} = 4`, `${q("Nn")} = ${q("A")} − ${q("Z")} = 9 − 4 = 5`], r: "4 protons and 5 neutrons" } },
    { id: "p2", nivel: 1, text: `How many protons and how many neutrons are in the nucleus ${nu(234, 90, "Th")}?`,
      cer: [{ l: q("Z"), u: "", v: 90 }, { l: q("Nn"), u: "", v: 144 }], indiciu: "Read A and Z from the way the nucleus is written.",
      rez: { seDa: [`${q("A")} = 234`, `${q("Z")} = 90`], si: ["quantities without units"], pasi: [`${q("Nn")} = 234 − 90 = 144`], r: "90 protons and 144 neutrons" } },
    { id: "p3", nivel: 2, text: "Natural chlorine is a mixture of two isotopes, with mass numbers 35 and 37. The atomic number of chlorine is 17. How many neutrons does the nucleus of each isotope have?",
      cer: [{ l: `${q("Nn")}<sub>1</sub>`, u: "", v: 18 }, { l: `${q("Nn")}<sub>2</sub>`, u: "", v: 20 }], indiciu: "Both isotopes have 17 protons.",
      rez: { seDa: [`${q("Z")} = 17`, `${q("A")}<sub>1</sub> = 35`, `${q("A")}<sub>2</sub> = 37`], si: ["quantities without units"], pasi: [`${q("Nn")}<sub>1</sub> = 35 − 17 = 18`, `${q("Nn")}<sub>2</sub> = 37 − 17 = 20`], r: "18 and 20 neutrons" } },
    { id: "p4", nivel: 2, text: `Find the charge of the nucleus ${nu(16, 8, "O")} and the number of nucleons in it.`,
      cer: [{ l: q("Q"), u: U(-18, "C"), v: 1.28 }, { l: q("A"), u: "", v: 16 }], indiciu: "Q = Ze.",
      rez: { seDa: [`${q("Z")} = 8`, `${q("A")} = 16`], si: ["the data are in SI units"], pasi: [`${q("Q")} = ${q("Z")}${q("e")} = 8 × 1.6${p10(-19)}&nbsp;C = ${s("1.28", -18, "C")}`, `number of nucleons: ${q("A")} = 16`], r: `${q("Q")} = ${s("1.28", -18, "C")}; 16 nucleons` } },
    { id: "p5", nivel: 2, text: "A nucleus has 92 protons and 146 neutrons. Find the mass number and write the symbol of the nucleus (the element with Z = 92 is uranium).",
      cer: [{ l: q("A"), u: "", v: 238 }], indiciu: "A = Z + N.",
      rez: { seDa: [`${q("Z")} = 92`, `${q("Nn")} = 146`], si: ["quantities without units"], pasi: [`${q("A")} = ${q("Z")} + ${q("Nn")} = 92 + 146 = 238`, `The nucleus is ${nu(238, 92, "U")}.`], r: `${q("A")} = 238; ${nu(238, 92, "U")}` } },
    { id: "p6", nivel: 3, text: `Two protons in a nucleus are a distance ${s("2", -15, "m")}. With what force do they repel each other electrostatically? What can you say about the nuclear force that holds them together?`,
      cer: [{ l: q("F"), u: "N", v: 57.6 }], indiciu: "Coulomb's law for two charges each equal to e.",
      rez: { seDa: [`${q("r")} = ${s("2", -15, "m")}`, `${q("e")} = ${EL}`], si: ["the data are in SI units"], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("e")}<sup>2</sup>`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`(1.6${p10(-19)})<sup>2</sup>`, `(2${p10(-15)})<sup>2</sup>`)}&nbsp;N = 57.6&nbsp;N`, "The attractive nuclear force is larger than this repulsion (about 100 times), so the nucleus stays whole."], r: `${q("F")} = 57.6&nbsp;N` } }
  ]
};

/* ===================== 3.7 ===================== */
T["3-7"] = {
  intro: "Some nuclei change by themselves into other nuclei and give off invisible radiation as they do so. The effect was discovered by chance, with a photographic plate left in a drawer. You will learn what α, β and γ radiation are and by what rules the nucleus that emits them changes.",
  invata: [
    { t: "fig", id: "foto-placa", foto: "img/t37-placa.webp", alt: "An open drawer with a plate wrapped in black paper with crystals on it, and a glass plate with two dark spots", cap: "Becquerel's discovery (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 33.1, t: "The wrapped plate", d: "The black paper does not let light reach the photographic plate.", k: ["inv"] },
        { x: 45.4, y: 52.9, t: "The uranium salt", d: "The crystals lay on the paper. They give off radiation without being lit.", k: ["sare"] },
        { x: 74.4, y: 68.8, t: "The developed plate", d: "The spots appeared where the crystals had been: the radiation passed through the paper.", k: ["dev"] },
        { x: 87.8, y: 23.8, t: "The drawer", d: "The weather was cloudy, so Becquerel put off his experiment with sunlight and placed the plate in a drawer. He developed it anyway and noticed the spots.", k: ["sert"] }
      ] },
    { t: "ist", img: "img/savant-becquerel.webp", sursa: "Photograph: Paul Nadar", titlu: "Henri Becquerel (1852–1908)", h: "French physicist. In 1896 he placed a uranium salt on a photographic plate wrapped in black paper. When it was developed, the plate had gone dark: uranium gave off an invisible radiation by itself, which passed through the paper. The unit of radioactivity, the <b>becquerel</b> (Bq), is named after him." },
    { t: "def", titlu: "Radioactivity", h: "<p><b>Radioactivity</b> is the spontaneous change of some atomic nuclei into other nuclei, along with the emission of radiation.</p><p>Radioactivity does not depend on temperature, pressure or the chemical compound the element is in: it is a property of the <b>nucleus</b>.</p>" },
    { t: "fig", id: "foto-minereu", foto: "img/t37-minereu.webp", alt: "A black stone with yellow patches and an old brass instrument with a needle and a probe", cap: "Uranium ore and a Geiger counter (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 21.2, t: "The uranium ore", d: "The uranium nuclei in it decay by themselves, without any outside action.", k: ["min"] },
        { x: 63.2, y: 80.7, t: "The probe", d: "It contains a tube with gas. A particle that enters it ionises the gas and produces a pulse of current.", k: ["sonda"] },
        { x: 82.6, y: 43.7, t: "The indicator", d: "It shows how many pulses are recorded per unit of time. The more there are, the stronger the radiation.", k: ["cad"] }
      ] },
    { t: "fig", id: "foto-sopron", foto: "img/t37-sopron.webp", alt: "A wooden shed with long tables, porcelain bowls and glass flasks; a substance glows faintly in a small dish", cap: "A laboratory like the one where the Curies worked (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.6, y: 71.4, t: "The vessels", d: "The Curies processed several tonnes of ore to obtain one tenth of a gram of radium salt.", k: ["vase"] },
        { x: 43.1, y: 82.7, t: "The radium salt", d: "It glows faintly in the dark, because the radiation excites the substance.", k: ["rad"] },
        { x: 71.4, y: 14.6, t: "The shed", d: "The roof leaked and it was very cold in winter. Good ventilation was useful, though, because toxic gases were given off.", k: ["acop"] },
        { x: 88.5, y: 82.0, t: "The danger", d: "At that time nobody knew how harmful radiation is. Marie Curie died of a blood disease, most probably caused by radiation.", k: ["per"] }
      ] },
    { t: "ist", img: "img/savant-marie-curie.webp", sursa: "Photograph, circa 1900", titlu: "Marie Skłodowska-Curie (1867–1934)", h: "Physicist and chemist, born in Warsaw, who worked in France. She introduced the word <b>radioactivity</b>. In 1898, together with Pierre Curie, she discovered two elements far more active than uranium: polonium, named after Poland, and radium." },
    { t: "ist", img: "img/savant-pierre-curie.webp", sursa: "Photograph: Dujardin, circa 1906", titlu: "Pierre Curie (1859–1906)", h: "French physicist, husband of Marie Skłodowska-Curie. He built the sensitive instruments with which they measured the radiation. He received the 1903 Nobel Prize in Physics together with his wife and Henri Becquerel." },
    { t: "fig", id: "foto-camp", foto: "img/t29-fond.webp", alt: "A lead block with a narrow channel; three beams come out upwards: α bent slightly to the left, γ straight, β bent strongly to the right", cap: "In a magnetic field the beam of radioactive radiation splits into three parts (diagram). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.2, y: 79.4, t: "Radioactive sample", d: "It sits at the bottom of a narrow channel in a lead block, so the radiation comes out as a narrow beam, upwards.", k: ["sursa"] },
        { x: 14.9, y: 46.3, t: "Magnetic field", d: "Its field lines are perpendicular to the plane of the drawing, pointing away from us into the page (×). The S pole is behind the beam; the N pole, in front of us, is not shown.", k: ["B"] },
        { x: 43.2, y: 33.1, t: "α radiation", d: "It is deflected slightly, to the left: the particles are positively charged and heavy. The direction is given by the left-hand rule.", k: ["a"] },
        { x: 53.6, y: 22.5, t: "γ radiation", d: "It is not deflected: it has no electric charge.", k: ["g"] },
        { x: 67.0, y: 25.1, t: "β radiation", d: "It is strongly deflected, in the opposite direction to α radiation: the particles are negatively charged and very light.", k: ["b"] }
      ] },
    { t: "def", titlu: "α, β and γ radiation", h: `<p><b>α radiation</b> is a stream of helium nuclei ${ALFA}: 2 protons and 2 neutrons, charge +2e. A sheet of paper stops it.</p><p><b>β radiation</b> is a stream of fast electrons emitted by the nucleus. An aluminium plate a few millimetres thick stops it.</p><p><b>γ radiation</b> is electromagnetic radiation with a very short wavelength. It has no charge and is the most penetrating: only thick layers of lead or concrete weaken it.</p>` },
    { t: "fig", id: "foto-ecrane", foto: "img/t37-ecrane.webp", alt: "Three screens on a table: paper, aluminium, lead; the α ray stops at the paper, β at the aluminium, γ passes even through lead but weakened", cap: "What stops α, β and γ radiation (the rays are drawn schematically). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.1, y: 29.8, t: "α radiation", d: "It is stopped by a sheet of paper or by the outer layer of the skin. It becomes dangerous when the radioactive substance gets inside the body.", k: ["a"] },
        { x: 17.1, y: 44.3, t: "β radiation", d: "It passes through paper but is stopped by an aluminium plate a few millimetres thick.", k: ["b"] },
        { x: 17.1, y: 58.9, t: "γ radiation", d: "It passes through paper and aluminium. A thick layer of lead weakens it without stopping it completely.", k: ["g"] },
        { x: 94.5, y: 33.1, t: "Protection", d: "Three rules: large distance, short time and a suitable screen.", k: ["pro"] }
      ] },
    { t: "stop", q: "Why is γ radiation not deflected by the magnetic field?",
      opt: ["Because it moves too fast", "Because it has no electric charge", "Because its mass is too large", "Because it is absorbed by the air"], c: 1,
      ex: "A magnetic field acts only on moving charged particles. γ radiation is an electromagnetic wave.",
      indiciu: "Remember what the Lorentz force acts on." },
    { t: "def", titlu: "The displacement rules (Soddy)", h: `<p>In <b>α decay</b> the nucleus loses 2 protons and 2 neutrons: the atomic number decreases by 2 and the mass number by 4. The element moves <b>two places towards the start</b> of the periodic table:</p><p style="text-align:center">${nu("A", "Z", "X")} → ${nu("A−4", "Z−2", "Y")} + ${ALFA}</p><p>In <b>β decay</b> a neutron in the nucleus turns into a proton and emits an electron: the atomic number increases by 1 and the mass number does not change. The element moves <b>one place towards the end</b> of the table:</p><p style="text-align:center">${nu("A", "Z", "X")} → ${nu("A", "Z+1", "Y")} + ${nu(0, "−1", "e")}</p>` },
    { t: "fig", id: "foto-dezintegrari", foto: "img/t29-fond.webp", alt: "At the top a large nucleus emits a group of 2 protons and 2 neutrons; at the bottom a small nucleus emits an electron", cap: "The α decay of radium and the β decay of carbon-14 (diagram, not to scale). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 28.3, y: 14.6, t: "α decay", d: "The radium nucleus emits a helium nucleus, made of 2 protons and 2 neutrons.", k: ["alfa"] },
        { x: 35.7, y: 44.3, t: "The numbers in α decay", d: "Top: 226 = 222 + 4. Bottom: 88 = 86 + 2.", k: ["na"] },
        { x: 28.3, y: 62.2, t: "β decay", d: "A neutron in the carbon nucleus turns into a proton, and the electron that forms is emitted.", k: ["beta"] },
        { x: 35.7, y: 91.9, t: "The numbers in β decay", d: "Top: 14 = 14 + 0. Bottom: 6 = 7 + (−1). Nitrogen is obtained.", k: ["nb"] }
      ] },
    { t: "ist", img: "img/savant-soddy.webp", sursa: "Photograph: Bain News Service", titlu: "Frederick Soddy (1877–1956)", h: "British chemist. He worked with Ernest Rutherford and showed that in decay one element turns into another. In 1913 he stated the displacement rules and introduced the term <b>isotope</b>. He received the 1921 Nobel Prize in Chemistry." },
    { t: "ret", titlu: "Conservation of charge and of the number of nucleons", h: "<p>In any nuclear change the <b>sum of the mass numbers</b> (top) and the <b>sum of the atomic numbers</b> (bottom) are the same before and after the change.</p><p>With this rule you can find the nucleus that is produced.</p>" },
    { t: "sim", nume: "dezintegrare" },
    { t: "exemplu", enunt: `The radium nucleus ${nu(226, 88, "Ra")} undergoes α decay. What nucleus is produced? (The element with Z = 86 is radon, Rn.)`,
      seDa: [`${q("A")} = 226`, `${q("Z")} = 88`, "α decay"], si: ["quantities without units"],
      pasi: [`${q("Z")}′ = 88 − 2 = 86; &nbsp; ${q("A")}′ = 226 − 4 = 222`, `${nu(226, 88, "Ra")} → ${nu(222, 86, "Rn")} + ${ALFA}`, "Check: 226 = 222 + 4; 88 = 86 + 2."], r: `radon is produced: ${nu(222, 86, "Rn")}` },
    { t: "fig", id: "foto-caiet", foto: "img/t37-caiet.webp", alt: "An old notebook in an open lead box", cap: "A laboratory notebook kept in a lead box (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51.3, y: 62.2, t: "The notebook", d: "The pages were contaminated with traces of radium from hands and tables in the laboratory.", k: ["c"] },
        { x: 77.4, y: 33.1, t: "The lead box", d: "It weakens the radiation. Anyone who wants to study Marie Curie's notebooks signs that they accept the risk.", k: ["cut"] },
        { x: 18.6, y: 74.1, t: "How long will it last?", d: "Half of the radium-226 nuclei decay in about 1600 years, so the notebooks will stay radioactive for many centuries.", k: ["timp"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "Marie Skłodowska-Curie is the only person to have received the Nobel Prize in two different sciences: physics (1903, together with Pierre Curie and Henri Becquerel) and chemistry (1911). Her laboratory notebooks are still radioactive today and are kept in lead boxes." },
    { t: "marimi", lista: ["Z", "A", "Nn", "B"] },
    { t: "concepte", lista: ["radioactivity", "α radiation", "β radiation", "γ radiation", "α decay", "β decay", "displacement rules", "conservation of charge"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Who discovered radioactivity?", opt: ["Röntgen", "Becquerel", "Rutherford", "Chadwick"], c: 1, ex: "Henri Becquerel, in 1896, while studying uranium salts." },
    { id: "q2", tip: "unic", text: "What is α radiation?", opt: ["A stream of electrons", "A stream of helium nuclei", "An electromagnetic wave", "A stream of neutrons"], c: 1, ex: "The α particle has 2 protons and 2 neutrons." },
    { id: "q3", tip: "af", text: "In β decay the mass number of the nucleus does not change.", c: true, ex: "True: a neutron becomes a proton, and the total number of nucleons stays the same." },
    { id: "q4", tip: "pot", text: "Match each radiation with the barrier that stops it.", st: ["α radiation", "β radiation", "γ radiation"], dr: ["a thick layer of lead", "a sheet of paper", "an aluminium plate"], c: [1, 2, 0], ex: "The penetrating power increases from α to γ." },
    { id: "q5", tip: "unic", text: "How does the atomic number change in α decay?", opt: ["It increases by 1", "It decreases by 2", "It decreases by 4", "It does not change"], c: 1, ex: "The nucleus loses 2 protons." },
    { id: "q6", tip: "af", text: "The radioactivity of a substance can be stopped by strong cooling.", c: false, ex: "False. It does not depend on temperature, pressure or the chemical compound." },
    { id: "q7", tip: "mult", text: "Tick the radiations that are deflected by the magnetic field.", opt: ["α", "β", "γ"], c: [0, 1], ex: "Only the radiations made of charged particles." },
    { id: "q8", tip: "comp", text: `${nu(24, 11, "Na")} undergoes β decay. The atomic number of the nucleus produced is ___ .`, num: true, c: [12], ex: "Z increases by 1: magnesium ²⁴₁₂Mg is produced." },
    { id: "q9", tip: "unic", text: "Which radiation is the most penetrating?", opt: ["α", "β", "γ", "All the same"], c: 2, ex: "γ radiation passes through the human body, and only thick lead weakens it." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `The nucleus ${nu(24, 11, "Na")} undergoes β decay. Find the atomic number and the mass number of the nucleus produced. (The element with Z = 12 is magnesium.)`,
      cer: [{ l: q("Z"), u: "", v: 12 }, { l: q("A"), u: "", v: 24 }], indiciu: "In β decay Z increases by 1 and A stays the same.",
      rez: { seDa: [`${nu(24, 11, "Na")}`, "β decay"], si: ["quantities without units"], pasi: [`${q("Z")}′ = 11 + 1 = 12; ${q("A")}′ = 24`, `${nu(24, 11, "Na")} → ${nu(24, 12, "Mg")} + ${nu(0, "−1", "e")}`], r: `magnesium ${nu(24, 12, "Mg")}` } },
    { id: "p2", nivel: 1, text: `The nucleus ${nu(238, 92, "U")} undergoes α decay. What nucleus is produced? (Z = 90 is thorium.)`,
      cer: [{ l: q("Z"), u: "", v: 90 }, { l: q("A"), u: "", v: 234 }], indiciu: "In α decay Z decreases by 2 and A decreases by 4.",
      rez: { seDa: [`${nu(238, 92, "U")}`, "α decay"], si: ["quantities without units"], pasi: [`${q("Z")}′ = 92 − 2 = 90; ${q("A")}′ = 238 − 4 = 234`, `${nu(238, 92, "U")} → ${nu(234, 90, "Th")} + ${ALFA}`], r: `thorium ${nu(234, 90, "Th")}` } },
    { id: "p3", nivel: 2, text: `The nucleus ${nu(210, 83, "Bi")} undergoes β decay. What nucleus is produced? (Z = 84 is polonium.)`,
      cer: [{ l: q("Z"), u: "", v: 84 }, { l: q("A"), u: "", v: 210 }], indiciu: "Apply the displacement rule for β decay.",
      rez: { seDa: [`${nu(210, 83, "Bi")}`, "β decay"], si: ["quantities without units"], pasi: [`${nu(210, 83, "Bi")} → ${nu(210, 84, "Po")} + ${nu(0, "−1", "e")}`], r: `polonium ${nu(210, 84, "Po")}` } },
    { id: "p4", nivel: 2, text: `The nucleus ${nu(230, 90, "Th")} undergoes three α decays in a row. What nucleus is produced? (Z = 84 is polonium.)`,
      cer: [{ l: q("Z"), u: "", v: 84 }, { l: q("A"), u: "", v: 218 }], indiciu: "Each α decay reduces Z by 2 and A by 4.",
      rez: { seDa: [`${nu(230, 90, "Th")}`, "3 α decays"], si: ["quantities without units"], pasi: [`${q("Z")}′ = 90 − 3 × 2 = 84`, `${q("A")}′ = 230 − 3 × 4 = 218`], r: `polonium ${nu(218, 84, "Po")}` } },
    { id: "p5", nivel: 2, text: `The nucleus ${nu(238, 92, "U")} undergoes one α decay and two β decays. What nucleus is produced?`,
      cer: [{ l: q("Z"), u: "", v: 92 }, { l: q("A"), u: "", v: 234 }], indiciu: "Apply the rules one at a time and compare the result with the starting nucleus.",
      rez: { seDa: [`${nu(238, 92, "U")}`, "1 α decay, 2 β decays"], si: ["quantities without units"], pasi: [`after α: ${q("Z")} = 90, ${q("A")} = 234`, `after two β: ${q("Z")} = 90 + 2 = 92, ${q("A")} = 234`, "Z = 92: still uranium, but another isotope."], r: `the uranium isotope ${nu(234, 92, "U")}` } },
    { id: "p6", nivel: 3, text: `Radon ${nu(222, 86, "Rn")} changes, through several decays, into stable lead ${nu(206, 82, "Pb")}. How many α decays and how many β decays took place?`,
      cer: [{ l: "α decays", u: "", v: 4 }, { l: "β decays", u: "", v: 4 }], indiciu: "The mass number changes only in α decays.",
      rez: { seDa: [`${nu(222, 86, "Rn")} → ${nu(206, 82, "Pb")}`], si: ["quantities without units"], pasi: ["A decreased by 222 − 206 = 16, so there were 16 : 4 = 4 α decays.", "After 4 α decays: Z = 86 − 8 = 78.", "To reach Z = 82, Z must increase by 4: 4 β decays."], r: "4 α decays and 4 β decays" } }
  ]
};

/* ===================== 3.8 ===================== */
T["3-8"] = {
  intro: "A single neutron can split a heavy nucleus in two, and the splitting releases millions of times more energy than burning one molecule of fuel. You will learn how uranium nuclei split, what a chain reaction is and how a nuclear power station works.",
  invata: [
    { t: "fig", id: "foto-masa", foto: "img/t38-masa.webp", alt: "An old laboratory table with a round block of paraffin wax, glassware, batteries, a valve amplifier and a notebook", cap: "A work table like that of Hahn, Meitner and Strassmann (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40.9, y: 71.4, t: "The paraffin block", d: "The neutron source and the uranium were placed in its hole. Paraffin slows down neutrons.", k: ["par"] },
        { x: 44.6, y: 25.1, t: "The glassware", d: "The chemists used it to separate the substances obtained. This is how they found barium.", k: ["sti"] },
        { x: 84.1, y: 31.7, t: "The amplifier", d: "It strengthened the signal of the counter that measured the radiation of the products.", k: ["amp"] },
        { x: 64.0, y: 80.7, t: "The notebook", d: "Hahn could not explain the result and wrote to Lise Meitner. She understood that the nucleus splits in two.", k: ["car"] }
      ] },
    { t: "ist", img: "img/savant-hahn.webp", sursa: "Photograph: Nobel Foundation, 1944", titlu: "Otto Hahn (1879–1968)", h: "German chemist. In 1938, together with Fritz Strassmann, he bombarded uranium with neutrons and found barium among the products, an element whose nucleus is almost half as heavy. For the discovery of fission he received the 1944 Nobel Prize in Chemistry." },
    { t: "ist", img: "img/savant-meitner.webp", sursa: "Photograph: Library of Congress", titlu: "Lise Meitner (1878–1968)", h: "Physicist born in Vienna. She worked with Otto Hahn in Berlin for 30 years, and in 1938 she fled from Nazi Germany to Sweden. Together with her nephew, Otto Frisch, she explained Hahn's experiment: the uranium nucleus splits into two parts. They called the effect <b>fission</b>. She did not receive the Nobel Prize, but element 109, meitnerium, is named after her." },
    { t: "def", titlu: "Nuclear fission", h: `<p><b>Fission</b> is the splitting of a heavy nucleus into two lighter nuclei (fragments), along with the emission of 2–3 neutrons and the release of a large amount of energy.</p><p>The nucleus ${nu(235, 92, "U")} splits most readily when struck by <b>slow neutrons</b>, with speeds of about 1000&nbsp;m/s.</p>` },
    { t: "fig", id: "foto-fisiune", foto: "img/t29-fond.webp", alt: "A slow neutron enters a uranium nucleus, the nucleus stretches and splits into barium, krypton and three neutrons", cap: "The fission of a uranium-235 nucleus caused by a slow neutron (diagram). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 5.2, y: 36.4, t: "Slow neutron", d: "The neutron has no charge, so the nucleus does not repel it and it gets in easily.", k: ["n"] },
        { x: 21.6, y: 27.1, t: "Uranium-235 nucleus", d: "It absorbs the neutron, changes shape and stretches out.", k: ["u"] },
        { x: 44.7, y: 33.1, t: "Deformed nucleus", d: "The electrostatic forces of repulsion between its two parts become larger than the nuclear forces.", k: ["def"] },
        { x: 74.4, y: 7.3, t: "The fragments", d: "Two lighter nuclei, for example barium and krypton, which fly apart in opposite directions at very high speeds.", k: ["frag"] },
        { x: 93.0, y: 33.1, t: "New neutrons", d: "Each fission releases 2–3 neutrons, which can cause further fissions.", k: ["nn"] }
      ] },
    { t: "p", h: `An example of a fission reaction: ${NEU} + ${nu(235, 92, "U")} → ${nu(141, 56, "Ba")} + ${nu(92, 36, "Kr")} + 3${NEU}. Check: top 1 + 235 = 141 + 92 + 3 = 236, bottom 0 + 92 = 56 + 36 = 92. In fission, as in any nuclear change, the <b>mass number</b> and the <b>charge number</b> are conserved.` },
    { t: "def", titlu: "The chain reaction", h: "<p>The neutrons released in one fission can cause other nuclei to split, which release new neutrons, and so on. This is the <b>nuclear chain reaction</b>.</p><p>If the number of neutrons grows from one generation to the next, the reaction goes out of control and the energy is released almost at once. If the number of neutrons stays constant, the reaction is <b>controlled</b> and the energy is released steadily, as in a nuclear reactor.</p>" },
    { t: "fig", id: "foto-domino", foto: "img/t38-domino.webp", alt: "White dominoes arranged in a fan: one in front, then two, four, eight and more and more", cap: "Dominoes show how a chain reaction grows. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 57.3, y: 84.7, t: "The first domino", d: "It is like the neutron that causes the first fission.", k: ["p1"] },
        { x: 35.7, y: 62.2, t: "The second generation", d: "One domino knocks over two, these knock over four, then eight. The number of neutrons grows in the same way.", k: ["p2"] },
        { x: 50.0, y: 10.6, t: "The last row", d: "If each fission causes two others, after 10 generations there are already 1024 fissions.", k: ["toate"] },
        { x: 87.8, y: 68.8, t: "A controlled reaction", d: "If we take out every second domino, the number of falling ones stays constant. Control rods have the same role.", k: ["ctl"] }
      ] },
    { t: "sim", nume: "lant" },
    { t: "stop", q: "What must be done to keep the chain reaction controlled?",
      opt: ["Increase the mass of uranium", "Absorb some of the neutrons so that their number stays constant", "Heat the uranium", "Remove the moderator"], c: 1,
      ex: "Control rods of boron or cadmium absorb the extra neutrons.",
      indiciu: "The reaction stops or grows depending on the number of neutrons in each generation." },
    { t: "ist", img: "img/savant-fermi.webp", sursa: "Photograph: US Department of Energy, 1943–1949", titlu: "Enrico Fermi (1901–1954)", h: "Italian physicist who settled in the USA. He discovered that slow neutrons cause nuclear reactions more easily and received the Nobel Prize in Physics in 1938. On 2 December 1942, in Chicago, his team started the first nuclear reactor, in which the chain reaction was controlled with cadmium rods." },
    { t: "fig", id: "foto-pastile", foto: "img/t38-pastile.webp", alt: "Black cylindrical pellets on a white tray next to a bundle of metal tubes", cap: "Reactor fuel: uranium oxide pellets and metal tubes (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.6, y: 43.7, t: "The pellets", d: "They are about 1&nbsp;cm long. Only a few per cent of the uranium in them is uranium-235; the rest is uranium-238.", k: ["pas"] },
        { x: 64.0, y: 26.5, t: "The tubes", d: "The pellets are stacked in zirconium alloy tubes, which are gathered in bundles and lowered into the reactor.", k: ["tub"] },
        { x: 74.4, y: 84.7, t: "The energy", d: "A single pellet gives about as much energy as a tonne of coal.", k: ["en"] }
      ] },
    { t: "fig", id: "foto-bazin", foto: "img/t38-bazin.webp", alt: "A deep pool of water; at the bottom, a square grid glowing blue", cap: "A research reactor seen from above (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 71.4, t: "The core", d: "The fuel is here, and this is where the chain reaction takes place.", k: ["zona"] },
        { x: 32.7, y: 43.7, t: "The rods", d: "The number of neutrons is adjusted by lowering and raising the control rods.", k: ["bare"] },
        { x: 35.7, y: 86.0, t: "The blue light", d: "It is called Cherenkov radiation. It is produced by electrons moving through water faster than light does in water.", k: ["lum"] },
        { x: 67.0, y: 33.1, t: "The water", d: "It cools the fuel, slows down the neutrons and stops the radiation.", k: ["apa"] }
      ] },
    { t: "p", h: "In the reactor the chain reaction is controlled: the <b>moderator</b> slows the fast neutrons down, and the <b>control rods</b> absorb the extra neutrons. Follow on the diagram how the energy travels from the reactor to the electricity grid." },
    { t: "fig", id: "foto-reactor", foto: "img/t29-fond.webp", alt: "The reactor in the concrete building heats the water in circuit I; this makes steam in circuit II, which turns the turbine and the generator", cap: "Diagram of a nuclear power station with a reactor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19.0, y: 81.3, t: "Uranium rods", d: "The nuclear fuel. Fission takes place in them and heat is given off.", k: ["comb"] },
        { x: 19.0, y: 28.4, t: "Control rods", d: "They are made of boron or cadmium, which absorb neutrons well. Lowered deeper, they reduce the number of neutrons and slow the reaction down.", k: ["ctrl"] },
        { x: 11.2, y: 80.7, t: "The moderator", d: "Graphite, water or heavy water: it slows fast neutrons down to speeds at which they split uranium-235 readily.", k: ["mod"] },
        { x: 33.5, y: 33.1, t: "Primary circuit", d: "The liquid that cools the reactor takes the heat and carries it to the steam generator. This circuit is closed, so that radioactive substances do not get out.", k: ["c1"] },
        { x: 54.3, y: 43.7, t: "Steam generator", d: "The water of the secondary circuit turns into steam.", k: ["gab"] },
        { x: 65.5, y: 5.3, t: "Turbine and electric generator", d: "The steam turns the turbine, and the turbine turns the generator, which produces electric current.", k: ["turb"] },
        { x: 84.1, y: 71.4, t: "Condenser", d: "The steam cools and becomes water again, which returns to the steam generator.", k: ["cond"] },
        { x: 6.7, y: 86.0, t: "Protective shell", d: "A thick layer of concrete that stops the radiation.", k: ["prot"] }
      ] },
    { t: "fig", id: "foto-turbine", foto: "img/t38-turbine.webp", alt: "A large hall with a long turbine and a generator, and thick steam pipes", cap: "The turbine hall: here the energy of steam becomes electrical energy (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 47.6, y: 45.0, t: "The turbine", d: "Hot steam pushes the blades and turns it, usually at 1500 or 3000 revolutions per minute.", k: ["tur"] },
        { x: 64.0, y: 60.8, t: "The generator", d: "It is turned by the turbine. Electric current is produced in it by electromagnetic induction.", k: ["gen"] },
        { x: 32.7, y: 39.7, t: "The steam pipes", d: "They bring steam from the steam generator. This steam does not pass through the reactor.", k: ["abur"] }
      ] },
    { t: "fig", id: "foto-centrala", foto: "img/t38-centrala.webp", alt: "Aerial view of a nuclear power station: two domed buildings, two cooling towers with steam, a river", cap: "A nuclear power station on a river bank (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 38.7, y: 42.3, t: "The reactor buildings", d: "They have thick reinforced concrete walls that stop the radiation.", k: ["rea"] },
        { x: 81.8, y: 26.5, t: "The cooling towers", d: "Water vapour comes out of them, not smoke. The water that has passed through the condenser is cooled here.", k: ["turn"] },
        { x: 55.1, y: 43.7, t: "The turbine hall", d: "The turbines and electric generators are here.", k: ["sala"] },
        { x: 16.4, y: 56.9, t: "The river", d: "It gives water for cooling. This is why power stations are built near rivers, lakes or seas.", k: ["rau"] },
        { x: 22.3, y: 46.3, t: "The substation", d: "From here the energy goes into the grid through high-voltage lines.", k: ["ret"] }
      ] },
    { t: "ret", titlu: "The nuclear power station", h: "<p><b>Advantages</b>: one gram of uranium gives as much energy as about 3 tonnes of coal; the station does not release carbon dioxide into the atmosphere.</p><p><b>Dangers</b>: radioactive waste must be stored for hundreds and thousands of years; an accident can contaminate large areas, as happened at Chernobyl (1986) and Fukushima (2011).</p>" },
    { t: "exemplu", enunt: `Find how many neutrons are released in the reaction: ${NEU} + ${nu(235, 92, "U")} → ${nu(140, 54, "Xe")} + ${nu(94, 38, "Sr")} + <i>k</i>${NEU}.`,
      seDa: ["fission reaction"], si: ["quantities without units"],
      pasi: ["Mass numbers: 1 + 235 = 140 + 94 + <i>k</i> · 1", "236 = 234 + <i>k</i> &nbsp;⇒&nbsp; <i>k</i> = 2", "Charge check: 0 + 92 = 54 + 38 = 92."], r: "2 neutrons are released" },
    { t: "ext", titlu: "Nuclear power today", h: "More than 400 nuclear reactors run in the world, producing about one tenth of humanity's electricity. The nuclear power station nearest to the Republic of Moldova is at Cernavodă, in Romania. Sadly, nuclear energy has also been used as a weapon: in 1945 atomic bombs destroyed the Japanese cities of Hiroshima and Nagasaki." },
    { t: "marimi", lista: ["A", "Z", "Nn"] },
    { t: "concepte", lista: ["fission", "slow neutrons", "fission fragments", "chain reaction", "nuclear reactor", "moderator", "control rods", "nuclear power station"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is nuclear fission?", opt: ["The joining of two light nuclei", "The splitting of a heavy nucleus into two lighter nuclei", "The emission of an α particle", "A neutron turning into a proton"], c: 1, ex: "The heavy nucleus splits into two fragments and emits 2–3 neutrons." },
    { id: "q2", tip: "unic", text: "Which neutrons cause uranium-235 to split most readily?", opt: ["Very fast neutrons", "Slow neutrons", "Neutrons from the air", "Any of them, equally"], c: 1, ex: "Slow neutrons, with speeds of about 1000&nbsp;m/s." },
    { id: "q3", tip: "comp", text: "Each fission of a uranium nucleus releases 2–___ neutrons.", num: true, c: [3], ex: "Usually 2 or 3 neutrons." },
    { id: "q4", tip: "af", text: "Control rods of boron or cadmium absorb neutrons.", c: true, ex: "True: this is how the rate of the reaction in the reactor is regulated." },
    { id: "q5", tip: "unic", text: "What is the job of the moderator in the reactor?", opt: ["It absorbs all the neutrons", "It slows the neutrons down", "It cools the turbine", "It stops the radiation"], c: 1, ex: "The moderator (graphite, water) slows fast neutrons down." },
    { id: "q6", tip: "mult", text: "Tick the advantages of nuclear power stations.", opt: ["They use very little fuel", "They do not release carbon dioxide", "The waste is not dangerous", "They produce a lot of energy"], c: [0, 1, 3], ex: "Radioactive waste is dangerous and must be stored for a very long time." },
    { id: "q7", tip: "unic", text: "Why does a neutron get into the nucleus easily, while a proton does not?", opt: ["The neutron is smaller", "The neutron has no charge and is not repelled", "The neutron is heavier", "The proton is attracted by the electrons"], c: 1, ex: "The positive proton is repelled by the positive nucleus." },
    { id: "q8", tip: "af", text: "In a fission reaction the sum of the mass numbers is conserved.", c: true, ex: "True: both the mass number and the charge number are conserved." },
    { id: "q9", tip: "unic", text: "What energy change takes place in a nuclear power station?", opt: ["Light energy → electrical energy", "Nuclear energy → internal energy of the steam → mechanical energy → electrical energy", "Wind energy → electrical energy", "Chemical energy → electrical energy"], c: 1, ex: "Heat from the reactor makes steam, the steam turns the turbine, the turbine turns the generator." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `How many neutrons are released in the reaction ${NEU} + ${nu(235, 92, "U")} → ${nu(139, 54, "Xe")} + ${nu(95, 38, "Sr")} + <i>k</i>${NEU}?`,
      cer: [{ l: "<i>k</i>", u: "", v: 2 }], indiciu: "Make the sums of the mass numbers equal.",
      rez: { seDa: ["fission reaction"], si: ["quantities without units"], pasi: ["1 + 235 = 139 + 95 + <i>k</i>", "236 = 234 + <i>k</i> &nbsp;⇒&nbsp; <i>k</i> = 2"], r: "2 neutrons" } },
    { id: "p2", nivel: 1, text: `For the reaction ${NEU} + ${nu(235, 92, "U")} → ${nu(144, 56, "Ba")} + <sup>A</sup><sub>Z</sub>X + 3${NEU} find the atomic number and the mass number of the nucleus X. (Z = 36 is krypton.)`,
      cer: [{ l: q("Z"), u: "", v: 36 }, { l: q("A"), u: "", v: 89 }], indiciu: "Conservation of the charge number and the mass number.",
      rez: { seDa: ["fission reaction"], si: ["quantities without units"], pasi: ["charge: 0 + 92 = 56 + Z &nbsp;⇒&nbsp; Z = 36", "mass: 1 + 235 = 144 + A + 3 &nbsp;⇒&nbsp; A = 89"], r: `krypton ${nu(89, 36, "Kr")}` } },
    { id: "p3", nivel: 2, text: "In a piece of uranium each fission causes on average 2 more fissions. How many fissions take place in the 10th generation, if the first generation had a single fission?",
      cer: [{ l: "number of fissions", u: "", v: 512 }], indiciu: "Generation 1: 1 fission; generation 2: 2; generation 3: 4; ...",
      rez: { seDa: ["multiplication factor 2", "10th generation"], si: ["quantities without units"], pasi: ["In generation <i>n</i> the number of fissions is 2<sup><i>n</i> − 1</sup>.", "2<sup>9</sup> = 512"], r: "512 fissions" } },
    { id: "p4", nivel: 2, text: "One gram of uranium-235 gives as much energy in fission as about 3 tonnes of coal. How many tonnes of coal would the 2&nbsp;kg of uranium-235 used by a nuclear power station in one day replace?",
      cer: [{ l: "<i>m</i><sub>coal</sub>", u: "t", v: 6000 }], indiciu: "2&nbsp;kg = 2000&nbsp;g.",
      rez: { seDa: ["<i>m</i><sub>U</sub> = 2&nbsp;kg", "1&nbsp;g U ↔ 3&nbsp;t coal"], si: ["<i>m</i><sub>U</sub> = 2000&nbsp;g"], pasi: ["<i>m</i><sub>coal</sub> = 2000 × 3&nbsp;t = 6000&nbsp;t"], r: "6000&nbsp;t (about 100 railway wagons)" } },
    { id: "p5", nivel: 2, text: "In a reactor 1000 neutrons cause fissions. The control rods absorb 60 out of every 100 neutrons released, and one fission releases 2.5 neutrons on average. How many neutrons will cause fissions in the next generation? Is the reaction controlled?",
      cer: [{ l: "number of neutrons", u: "", v: 1000 }], indiciu: "Work out how many neutrons are released and how many are left after absorption.",
      rez: { seDa: ["1000 neutrons", "2.5 neutrons per fission", "60% are absorbed"], si: ["quantities without units"], pasi: ["neutrons released: 1000 × 2.5 = 2500", "40% remain: 2500 × 0.4 = 1000", "The number of neutrons stays constant: the reaction is controlled."], r: "1000 neutrons; the reaction is controlled" } },
    { id: "p6", nivel: 3, text: `The fission of one uranium-235 nucleus releases about ${s("3.2", -11, "J")}. One gram of uranium-235 contains about ${s("2.56", 21, "")} nuclei. What energy is released when all the nuclei in one gram split? How many kilograms of coal must be burned for the same energy, if 1&nbsp;kg of coal gives ${s("2.9", 7, "J")}?`,
      cer: [{ l: "<i>E</i>", u: U(10, "J"), v: 8.19, tol: 0.01 }, { l: "<i>m</i><sub>coal</sub>", u: "kg", v: 2824, tol: 0.02 }], indiciu: "Multiply the energy of one fission by the number of nuclei.",
      rez: { seDa: [`<i>E</i><sub>1</sub> = ${s("3.2", -11, "J")}`, `<i>N</i> = ${s("2.56", 21, "")}`, `<i>q</i> = ${s("2.9", 7, "J/kg")}`], si: ["the data are in SI units"], pasi: [`<i>E</i> = <i>N</i> · <i>E</i><sub>1</sub> = 2.56${p10(21)} × 3.2${p10(-11)}&nbsp;J ≈ ${s("8.19", 10, "J")}`, `<i>m</i> = ${fr("<i>E</i>", "<i>q</i>")} = ${fr(`8.19${p10(10)}`, `2.9${p10(7)}`)}&nbsp;kg ≈ 2824&nbsp;kg ≈ 3&nbsp;t`], r: `<i>E</i> ≈ ${s("8.2", 10, "J")}; about 3&nbsp;t of coal` } }
  ]
};

/* ===================== 3.9 ===================== */
T["3-9"] = {
  intro: "The Sun has been shining for billions of years. Where does it get so much energy? The answer lies in the lightest nuclei: when they join, a huge amount of energy is released. You will learn what thermonuclear reactions are, why they need temperatures of millions of degrees and what hopes people place in them.",
  invata: [
    { t: "def", titlu: "The thermonuclear reaction (fusion)", h: `<p>A <b>thermonuclear reaction</b> (fusion) is the joining of light nuclei into a heavier nucleus, along with the release of a large amount of energy.</p><p>Example: deuterium and tritium form helium and a neutron:</p><p style="text-align:center">${nu(2, 1, "H")} + ${nu(3, 1, "H")} → ${ALFA} + ${NEU}</p>` },
    { t: "fig", id: "foto-fuziune", foto: "img/t29-fond.webp", alt: "A deuterium nucleus and a tritium nucleus collide; a helium nucleus and a neutron leave the place of the collision", cap: "Fusion of deuterium and tritium (diagram): a helium nucleus and a neutron are formed. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 12.4, y: 17.2, t: "Deuterium", d: "One proton and one neutron.", k: ["d"] },
        { x: 12.4, y: 55.6, t: "Tritium", d: "One proton and two neutrons.", k: ["t"] },
        { x: 44.6, y: 31.7, t: "The nuclei come together", d: "The nuclei repel each other electrostatically. To come close enough for the nuclear forces to act, they must have very high speeds, which means the temperature must be tens of millions of degrees.", k: ["ap"] },
        { x: 77.1, y: 15.3, t: "Helium nucleus", d: "2 protons and 2 neutrons, very stable.", k: ["he"] },
        { x: 81.1, y: 64.8, t: "The neutron", d: "It flies off with high energy and carries away most of the energy released.", k: ["n"] }
      ] },
    { t: "sim", nume: "fuziune" },
    { t: "p", h: "The nuclei repel each other electrostatically. To join, they must come very close, and for that they must collide at huge speeds. Nuclei have such speeds at temperatures of <b>tens of millions of degrees</b>, which is why the reactions are called thermonuclear. At such temperatures atoms lose all their electrons, and matter becomes <b>plasma</b>: a mixture of nuclei and free electrons." },
    { t: "fig", id: "foto-glob", foto: "img/t39-glob.webp", alt: "A glass globe with violet glowing threads starting from the ball in the centre", cap: "The plasma globe: the glowing threads are plasma. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 43.4, t: "The central electrode", d: "A high voltage is applied to it, which pulls electrons out of the gas atoms.", k: ["el"] },
        { x: 61.0, y: 28.4, t: "The plasma threads", d: "Here the gas is ionised: it contains ions and free electrons, so it conducts current and glows.", k: ["fil"] },
        { x: 74.4, y: 19.8, t: "The glass globe", d: "It contains noble gases at low pressure. Around the threads the gas stays cool. There is no fusion here: the temperature of the nuclei is far too low.", k: ["st"] }
      ] },
    { t: "fig", id: "foto-aurora39", foto: "img/t39-aurora.webp", alt: "Green and violet bands of light in a starry sky above snowy mountains and a lake", cap: "The northern lights: plasma in the Earth's atmosphere (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 18.6, y: 23.8, t: "The green light", d: "It is given off by oxygen atoms hit by fast electrons, at a height of about 100–200&nbsp;km.", k: ["ver"] },
        { x: 34.2, y: 17.2, t: "The violet light", d: "It is given off by nitrogen. Fast particles pull electrons out of the air molecules and partly turn the air into plasma.", k: ["vio"] },
        { x: 64.0, y: 7.9, t: "The stars", d: "They are huge balls of plasma. Most of the visible matter in the Universe is plasma.", k: ["ste"] }
      ] },
    { t: "ret", titlu: "Fusion and fission", h: "<p>In fusion the energy released per nucleon is about <b>4 times larger</b> than in the fission of uranium.</p><p>The fuel for fusion, deuterium, is plentiful in ocean water, and the product of the reaction, helium, is not radioactive.</p>" },
    { t: "fig", id: "foto-ocean", foto: "img/t39-ocean.webp", alt: "A laboratory beaker of sea water on a rock at sunrise", cap: "Sea water contains deuterium, a fuel for fusion (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 56.9, t: "The water in the beaker", d: "About one in 6500 hydrogen atoms is deuterium. One litre of water contains about 0.03&nbsp;g of deuterium.", k: ["apa"] },
        { x: 14.9, y: 35.7, t: "The sea", d: "The deuterium in ocean water would be enough for millions of years.", k: ["mar"] },
        { x: 14.9, y: 80.7, t: "The rock", d: "Rocks contain lithium. Neutrons turn it into tritium, which is almost absent in nature.", k: ["sta"] }
      ] },
    { t: "stop", q: "Why does fusion need such high temperatures?",
      opt: ["So that the nuclei melt", "So that the nuclei are fast enough to overcome the electrostatic repulsion", "So that electrons are formed", "To slow the neutrons down"], c: 1,
      ex: "Only very fast nuclei come close enough for the nuclear forces to act.",
      indiciu: "The nuclei have charges of the same sign." },
    { t: "def", titlu: "The energy of the Sun and the stars", h: "<p>The Sun is made mostly of hydrogen (about 70%). Its surface temperature is about 6000&nbsp;°C, and at the centre it is about 15 million degrees. There, in thermonuclear reactions, hydrogen turns into helium.</p><p>The energy released at the centre of the Sun reaches the surface and is given off as light and heat. Almost all the energy on Earth comes from it.</p>" },
    { t: "fig", id: "foto-soare39", foto: "img/t39-soare.webp", alt: "The orange disc of the Sun with bright regions and a large arc of plasma at its edge", cap: "The Sun as seen through special instruments (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41.7, y: 74.1, t: "The surface", d: "It is at about 6000&nbsp;°C. Light leaves from here and reaches the Earth in 8 minutes and 20 seconds.", k: ["sup"] },
        { x: 51.3, y: 31.1, t: "The active regions", d: "Places with a very strong magnetic field. Sunspots and solar flares appear here.", k: ["act"] },
        { x: 77.4, y: 14.6, t: "The prominence", d: "An arc of plasma held by the magnetic field. It can be several times larger than the Earth.", k: ["pro"] },
        { x: 24.6, y: 28.4, t: "The corona", d: "The outer, very thin layer. It is visible to the naked eye only during a total eclipse. Never look directly at the Sun!", k: ["cor"] }
      ] },
    { t: "fig", id: "foto-interior", foto: "img/t39-soare.webp", alt: "The Sun with a part cut out: a bright white core in the centre, around it the yellow radiative zone and the reddish convective zone", cap: "A section through the Sun: where the energy is produced. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 50.0, t: "The core", d: "Only here, at about 15 million degrees and a huge pressure, does hydrogen turn into helium.", k: ["nuc"] },
        { x: 58.8, y: 66.1, t: "The radiative zone", d: "Energy passes through it as radiation, absorbed and emitted countless times. The way out takes tens of thousands of years.", k: ["rad"] },
        { x: 69.6, y: 55.6, t: "The convective zone", d: "Hot plasma rises, cools and sinks, like water boiling in a pot.", k: ["conv"] },
        { x: 38.7, y: 30.4, t: "The surface", d: "From here the energy leaves for space as light and heat.", k: ["sup"] }
      ] },
    { t: "ist", img: "img/savant-eddington.webp", sursa: "Photograph: Library of Congress", titlu: "Arthur Eddington (1882–1944)", h: "English astronomer and physicist. In 1920 he suggested that the Sun gets its energy from hydrogen nuclei joining into helium, long before people obtained such a reaction in the laboratory. He studied the inner structure of stars." },
    { t: "ist", img: "img/savant-bethe.webp", sursa: "Photograph: Los Alamos National Laboratory", titlu: "Hans Bethe (1906–2005)", h: "German physicist who settled in the USA. In 1938–1939 he explained which nuclear reactions turn hydrogen into helium inside stars. He received the Nobel Prize in Physics for this in 1967." },
    { t: "fig", id: "foto-nebuloasa", foto: "img/t39-nebuloasa.webp", alt: "Pink and blue gas clouds among stars, with a few very bright blue stars", cap: "A nebula where stars are born (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14.9, y: 43.7, t: "The pink cloud", d: "It is ionised hydrogen, which glows because of the hot stars nearby.", k: ["hid"] },
        { x: 64.7, y: 34.4, t: "The young stars", d: "A gas cloud is pulled together by gravity and heats up. When its centre reaches about 10 million degrees, fusion begins and the star lights up.", k: ["st"] },
        { x: 54.3, y: 68.8, t: "The dark cloud", d: "It is made of cold gas and dust. New stars are born in such places.", k: ["pr"] },
        { x: 74.4, y: 25.1, t: "The blue cloud", d: "Dust scatters the light of the stars. Blue light is scattered best.", k: ["alb"] }
      ] },
    { t: "p", h: "On Earth people have been trying for decades to achieve <b>controlled fusion</b>. The hot plasma cannot touch the walls of any container, so it is held inside strong magnetic fields, in machines called tokamaks. Experimental machines have already produced fusion reactions, but a fusion power station that feeds current into the grid does not exist yet." },
    { t: "fig", id: "foto-tokamak", foto: "img/t39-tokamak.webp", alt: "A ring-shaped chamber lined with metal tiles; pink plasma glows around the central column", cap: "Inside a tokamak (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 26.4, y: 43.7, t: "The plasma", d: "Only its cooler edge can be seen. The middle, at over 100 million degrees, gives off X-rays, which the eye cannot see.", k: ["pl"] },
        { x: 50.0, y: 48.9, t: "The central column", d: "It hides a coil. Its changing magnetic field creates an electric current in the plasma and heats it.", k: ["col"] },
        { x: 88.5, y: 47.6, t: "The walls", d: "The coils behind them create the magnetic field that keeps the plasma away from the tiles.", k: ["per"] },
        { x: 50.0, y: 86.0, t: "The lower part", d: "The helium formed and the impurities are removed from the chamber here.", k: ["div"] }
      ] },
    { t: "exemplu", enunt: `Identify the particle X in the reaction ${nu(2, 1, "H")} + ${nu(2, 1, "H")} → ${nu(3, 2, "He")} + X.`,
      seDa: ["fusion reaction"], si: ["quantities without units"],
      pasi: ["mass number: 2 + 2 = 3 + A &nbsp;⇒&nbsp; A = 1", "charge number: 1 + 1 = 2 + Z &nbsp;⇒&nbsp; Z = 0", "The particle with A = 1 and Z = 0 is the neutron."], r: `X is the neutron ${NEU}` },
    { t: "ext", titlu: "For the curious", h: "The largest experimental fusion machine, ITER, is being built in France by 33 countries. Its aim is to show that fusion can produce ten times more energy than it uses to heat the plasma." },
    { t: "marimi", lista: ["A", "Z"] },
    { t: "concepte", lista: ["thermonuclear reaction", "fusion", "deuterium", "tritium", "plasma", "controlled fusion", "energy of the Sun"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is fusion?", opt: ["The splitting of a heavy nucleus", "The joining of light nuclei into a heavier nucleus", "The emission of γ radiation", "Hydrogen burning in oxygen"], c: 1, ex: "For example, deuterium and tritium form helium." },
    { id: "q2", tip: "af", text: "The energy per nucleon in fusion is larger than in the fission of uranium.", c: true, ex: "True: about 4 times larger." },
    { id: "q3", tip: "unic", text: "What is plasma?", opt: ["A cold gas", "A mixture of nuclei and free electrons", "A radioactive liquid", "A molten metal"], c: 1, ex: "At huge temperatures atoms lose their electrons." },
    { id: "q4", tip: "comp", text: "The temperature at the centre of the Sun is about ___ million degrees.", num: true, c: [15], ex: "About 15 million degrees." },
    { id: "q5", tip: "unic", text: "Which element is the Sun mostly made of?", opt: ["Helium", "Hydrogen", "Oxygen", "Iron"], c: 1, ex: "About 70% of the Sun's mass is hydrogen." },
    { id: "q6", tip: "mult", text: "Tick the advantages of fusion power.", opt: ["The fuel (deuterium) is found in ocean water", "The helium produced is not radioactive", "The reaction takes place at room temperature", "It releases a great deal of energy"], c: [0, 1, 3], ex: "The reaction needs tens of millions of degrees." },
    { id: "q7", tip: "af", text: "Fusion power stations that feed current into the grid already run on Earth.", c: false, ex: "False. Controlled fusion is still being studied in experimental machines." },
    { id: "q8", tip: "unic", text: "How is the hot plasma held in tokamak machines?", opt: ["In lead containers", "With magnetic fields", "In heavy water", "With the moderator"], c: 1, ex: "Plasma is made of charged particles, on which the magnetic field acts." },
    { id: "q9", tip: "pot", text: "Match each reaction with its type.", st: ["Uranium splitting into barium and krypton", "Deuterium joining with tritium", "Radium emitting a helium nucleus"], dr: ["fusion", "α decay", "fission"], c: [2, 0, 1], ex: "Fission splits heavy nuclei, fusion joins light nuclei." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Identify the particle X in the reaction ${nu(2, 1, "H")} + ${nu(3, 1, "H")} → ${ALFA} + X: write its charge number and its mass number.`,
      cer: [{ l: q("Z"), u: "", v: 0 }, { l: q("A"), u: "", v: 1 }], indiciu: "Make the sums at the top and at the bottom equal.",
      rez: { seDa: ["fusion reaction"], si: ["quantities without units"], pasi: ["2 + 3 = 4 + A &nbsp;⇒&nbsp; A = 1", "1 + 1 = 2 + Z &nbsp;⇒&nbsp; Z = 0"], r: "X is the neutron" } },
    { id: "p2", nivel: 1, text: "The temperature at the centre of the Sun is about 15 million degrees, and at the surface about 6000&nbsp;°C. How many times hotter is it at the centre?",
      cer: [{ l: "how many times", u: "", v: 2500 }], indiciu: "15&nbsp;000&nbsp;000 : 6000.",
      rez: { seDa: ["<i>t</i><sub>c</sub> = 15&nbsp;000&nbsp;000&nbsp;°C", "<i>t</i><sub>s</sub> = 6000&nbsp;°C"], si: ["degrees Celsius can be used"], pasi: [`${fr("15 000 000", "6000")} = 2500`], r: "2500 times" } },
    { id: "p3", nivel: 2, text: `The mass of the Sun is ${s("2", 30, "kg")}, and hydrogen makes up about 70% of it. What mass of hydrogen does the Sun contain?`,
      cer: [{ l: "<i>m</i><sub>H</sub>", u: U(30, "kg"), v: 1.4 }], indiciu: "70% = 0.7.",
      rez: { seDa: [`${q("M")} = ${s("2", 30, "kg")}`, "70%"], si: ["the data are in SI units"], pasi: [`<i>m</i><sub>H</sub> = 0.7 × 2${p10(30)}&nbsp;kg = ${s("1.4", 30, "kg")}`], r: `${s("1.4", 30, "kg")}` } },
    { id: "p4", nivel: 2, text: "One deuterium–tritium reaction releases 17.6&nbsp;MeV, and the fission of one uranium-235 nucleus about 200&nbsp;MeV. Find the energy per nucleon in each case and how many times larger it is in fusion.",
      cer: [{ l: "fusion", u: "MeV", v: 3.52, tol: 0.01 }, { l: "fission", u: "MeV", v: 0.85, tol: 0.02 }, { l: "how many times", u: "", v: 4.1, tol: 0.03 }], indiciu: "Fusion involves 2 + 3 = 5 nucleons, fission 235 + 1 = 236.",
      rez: { seDa: ["<i>E</i><sub>1</sub> = 17.6&nbsp;MeV, 5 nucleons", "<i>E</i><sub>2</sub> = 200&nbsp;MeV, 236 nucleons"], si: ["megaelectronvolts (MeV), a unit of energy in nuclear physics, can be used"], pasi: [`fusion: ${fr("17.6", "5")}&nbsp;MeV ≈ 3.52&nbsp;MeV`, `fission: ${fr("200", "236")}&nbsp;MeV ≈ 0.85&nbsp;MeV`, `${fr("3.52", "0.85")} ≈ 4.1`], r: "≈ 3.5&nbsp;MeV; ≈ 0.85&nbsp;MeV; about 4 times" } },
    { id: "p5", nivel: 2, text: `One deuterium–tritium reaction releases ${s("2.8", -12, "J")}. How many reactions must take place to release 1&nbsp;J?`,
      cer: [{ l: "<i>N</i>", u: p10(11), v: 3.57, tol: 0.01 }], indiciu: "Divide the total energy by the energy of one reaction.",
      rez: { seDa: [`<i>E</i><sub>1</sub> = ${s("2.8", -12, "J")}`, "<i>E</i> = 1&nbsp;J"], si: ["the data are in SI units"], pasi: [`<i>N</i> = ${fr("<i>E</i>", "<i>E</i><sub>1</sub>")} = ${fr("1", `2.8${p10(-12)}`)} ≈ ${s("3.57", 11, "")}`], r: `≈ ${s("3.6", 11, "")} reactions` } },
    { id: "p6", nivel: 3, text: `In a fusion reactor neutrons are used to make tritium from lithium: ${nu(6, 3, "Li")} + ${NEU} → ${ALFA} + X. Identify X: its charge number, mass number and number of neutrons.`,
      cer: [{ l: q("Z"), u: "", v: 1 }, { l: q("A"), u: "", v: 3 }, { l: q("Nn"), u: "", v: 2 }], indiciu: "Apply the conservation laws, then N = A − Z.",
      rez: { seDa: ["reaction with lithium"], si: ["quantities without units"], pasi: ["6 + 1 = 4 + A &nbsp;⇒&nbsp; A = 3", "3 + 0 = 2 + Z &nbsp;⇒&nbsp; Z = 1", `${q("Nn")} = 3 − 1 = 2`], r: `X is tritium ${nu(3, 1, "H")}` } }
  ]
};

/* ===================== 3.10 ===================== */
T["3-10"] = {
  intro: "Nuclear radiation cannot be seen, heard or felt, but it can harm the body. Yet it is used to treat diseases and to breed new varieties of plants. You will learn how radiation affects living things, how the radiation dose is measured and what you need to do to protect yourself.",
  invata: [
    { t: "p", h: "There is always a <b>natural background radiation</b> on Earth: cosmic radiation and radioactive substances in the soil, in building materials, in the air and even in our own bodies. Living things have adapted to this background. Danger arises when the radiation is much stronger than the natural background." },
    { t: "fig", id: "foto-fond", foto: "img/t310-fond.webp", alt: "A stone house in a valley with granite mountains under a starry sky", cap: "The sources of the natural radioactive background (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.1, y: 17.2, t: "Cosmic radiation", d: "It comes from space and from the Sun. The atmosphere protects us, so in the mountains and on a plane the dose is higher than at sea level.", k: ["cer"] },
        { x: 64.0, y: 50.3, t: "The rocks", d: "Granite contains traces of uranium, thorium and potassium-40, which are radioactive.", k: ["mun"] },
        { x: 24.6, y: 70.1, t: "The house", d: "Stone, brick and concrete also contain small amounts of radioactive substances.", k: ["casa"] },
        { x: 53.6, y: 83.3, t: "The soil", d: "Radon, a radioactive gas without smell, comes out of it. It gathers in basements and closed rooms, so airing them is important.", k: ["sol"] }
      ] },
    { t: "def", titlu: "How radiation affects the body", h: "<p>Nuclear radiation is <b>ionising</b>: it knocks electrons out of atoms and breaks up molecules in living cells. Damaged cells may die or divide wrongly.</p><p>The most sensitive cells are those that divide often: bone marrow, blood, skin, mucous membranes. Large doses cause <b>radiation sickness</b>, and smaller doses received over a long time can cause serious illnesses many years later.</p>" },
    { t: "fbox", titlu: "of the absorbed radiation dose", f: `${q("D")} = ${fr(q("Eab"), q("m"))}`, q: ["D", "Eab", "m"],
      forme: { Eab: `${q("Eab")} = ${q("D")} · ${q("m")}`, m: `${q("m")} = ${fr(q("Eab"), q("D"))}` },
      nota: `The SI unit is the gray: 1&nbsp;Gy = 1&nbsp;J/kg. The old unit, the roentgen, is also used: 1&nbsp;R ≈ 0.01&nbsp;Gy.` },
    { t: "ist", img: "img/savant-gray.webp", sursa: "Photograph", titlu: "Louis Harold Gray (1905–1965)", h: "English physicist. He studied how radiation acts on living cells and linked its effect to the energy absorbed by each kilogram of tissue. The unit of absorbed dose, the <b>gray</b>, is named after him." },
    { t: "fbox", titlu: "of the effective biological dose", f: `${q("Ab")} = ${q("kf")} · ${q("D")}`, q: ["Ab", "kf", "D"],
      forme: { D: `${q("D")} = ${fr(q("Ab"), q("kf"))}` },
      nota: `The SI unit is the sievert (Sv). The quality factor ${q("kf")} is 1 for γ rays and X-rays and reaches 20 for α particles.` },
    { t: "ist", img: "img/savant-sievert.webp", sursa: "Photograph", titlu: "Rolf Sievert (1896–1966)", h: "Swedish physicist. He built devices that could accurately measure the dose received by patients and doctors, and contributed to the first rules of radiation protection. The unit of the effective biological dose, the <b>sievert</b>, is named after him." },
    { t: "ret", titlu: "Doses for comparison", h: "<p>Natural background radiation: about <b>0.002&nbsp;Gy per year</b>; together with man-made sources, up to 0.0035&nbsp;Gy per year.</p><p>Permitted yearly dose for people who work with radiation sources: <b>0.05&nbsp;Gy</b>.</p><p>Permitted effective biological dose for the public: <b>5&nbsp;mSv per year</b>.</p><p>A dose of a few grays received in a short time is fatal.</p>" },
    { t: "p", h: "The effective biological dose is measured in <b>sieverts</b> (Sv). Ordinary doses are small, so the millisievert is used: 1&nbsp;mSv = 0.001&nbsp;Sv." },
    { t: "fig", id: "foto-dozimetru", foto: "img/t310-dozimetru.webp", alt: "A gloved hand holds a yellow dosimeter near an abandoned building", cap: "A dosimeter: the device that measures radiation (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43.5, y: 19.8, t: "The detector", d: "In it the radiation ionises atoms, and the device counts the electric pulses that appear.", k: ["det"] },
        { x: 49.3, y: 42.1, t: "The screen", d: "It shows the dose rate, that is, the dose received in one hour, usually in microsieverts per hour.", k: ["ecr"] },
        { x: 65.5, y: 68.8, t: "The glove", d: "It stops α particles and keeps radioactive dust off the skin. γ rays pass through it.", k: ["man"] },
        { x: 75.1, y: 22.5, t: "The contaminated area", d: "After an accident radioactive substances stay in the soil for a long time. The half-life of caesium-137 is 30 years.", k: ["zona"] }
      ] },
    { t: "fig", id: "foto-protectie", foto: "img/t29-fond.webp", alt: "A source gives off α, β and γ radiation: paper stops α, aluminium stops β, lead weakens γ", cap: "The penetrating power of α, β and γ radiation (diagram). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 5.6, y: 19.8, t: "Radioactive source", d: "It emits α, β and γ radiation.", k: ["sursa"] },
        { x: 35.0, y: 6.6, t: "Sheet of paper", d: "It stops α particles. Human skin stops them too, but substances that emit α particles are very dangerous if they get inside the body with the air or with food.", k: ["hartie"] },
        { x: 54.3, y: 6.6, t: "Aluminium plate", d: "A few millimetres of aluminium stop β radiation.", k: ["al"] },
        { x: 77.4, y: 6.6, t: "Layer of lead", d: "Only a thick layer of lead or concrete weakens γ radiation strongly.", k: ["pb"] }
      ] },
    { t: "fig", id: "foto-celula", foto: "img/t310-celula.webp", alt: "Through a thick window two mechanical arms are seen holding a metal container; their handles are outside the chamber", cap: "A chamber for work with highly radioactive substances (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43.9, y: 33.1, t: "The window", d: "It is tens of centimetres thick and contains lead, which weakens γ rays.", k: ["geam"] },
        { x: 51.3, y: 70.8, t: "The container", d: "The radioactive substance is kept here. Its thick walls stop most of the radiation.", k: ["cont"] },
        { x: 13.1, y: 51.6, t: "The handles", d: "The worker stands outside, behind the wall, and moves the mechanical arms from here.", k: ["man"] },
        { x: 54.3, y: 33.1, t: "The mechanical arms", d: "They repeat the movements of the hands. The worker is thus far from the source and behind a shield.", k: ["brat"] }
      ] },
    { t: "sim", nume: "doza" },
    { t: "def", titlu: "Rules for protection", h: "<p>1. The best protection is to <b>leave the contaminated area quickly</b> or move as far from the source as you can: radiation weakens with distance.</p><p>2. If you cannot leave, take shelter in a building with thick walls, preferably in the basement, and close the doors and windows. A wooden house reduces the dose 4–10 times, a stone house 10–50 times, and a basement 5–100 times.</p><p>3. On the way, use any cover and protect your airways with a handkerchief or a damp cloth.</p><p>4. Follow the instructions of the authorities and use only water and food that have been checked.</p><p>The dose is measured with special instruments called <b>dosimeters</b>.</p>" },
    { t: "fig", id: "foto-adapost", foto: "img/t310-adapost.webp", alt: "A two-storey brick house cut open; below it, a basement with thick concrete walls, a metal door and shelves", cap: "Where to take shelter: a section through a house (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 55.1, y: 17.2, t: "The upper floor and the attic", d: "They are the least safe places: radioactive dust settles on the roof.", k: ["et"] },
        { x: 14.9, y: 33.1, t: "The brick walls", d: "They reduce the dose tens of times. Stay as far as possible from windows and outer walls.", k: ["zid"] },
        { x: 34.8, y: 74.1, t: "The basement", d: "It is the safest place: the concrete and the soil around protect it. The door closes tightly.", k: ["sub"] },
        { x: 43.9, y: 66.1, t: "The supplies", d: "Water and food must be in closed containers, so that no radioactive dust gets on them.", k: ["apa"] },
        { x: 72.5, y: 66.1, t: "The ventilation", d: "Air from outside must be filtered. Without a filter, the ventilation is switched off.", k: ["aer"] }
      ] },
    { t: "stop", q: "You are in the street and an accident with a release of radioactive substances is announced. What is the best thing to do?",
      opt: ["Watch what is happening from an open spot", "Leave the area quickly, or go into a building with thick walls and close the windows", "Drink water from the nearby well", "Stay where I am, because the radiation cannot be felt"], c: 1,
      ex: "Distance and thick walls reduce the dose. Water and food that have not been checked can contain radioactive substances.",
      indiciu: "Think about what reduces the dose: distance and shielding." },
    { t: "exemplu", enunt: "A person with a mass of 60&nbsp;kg absorbed 0.6&nbsp;J of γ radiation energy. Find the absorbed dose and the effective biological dose.",
      seDa: [`${q("m")} = 60&nbsp;kg`, `${q("Eab")} = 0.6&nbsp;J`, `${q("kf")} = 1 (γ radiation)`], si: ["the data are in SI units"],
      pasi: [`${q("D")} = ${fr(q("Eab"), q("m"))} = ${fr("0.6&nbsp;J", "60&nbsp;kg")} = 0.01&nbsp;Gy`, `${q("Ab")} = ${q("kf")}${q("D")} = 1 × 0.01 = 0.01&nbsp;Sv = 10&nbsp;mSv`], r: `${q("D")} = 0.01&nbsp;Gy; ${q("Ab")} = 10&nbsp;mSv` },
    { t: "ext", titlu: "Radiation serving people", h: "Irradiating seeds with small doses has produced new plant varieties. In medicine the isotope cobalt-60 is used to treat tumours, iodine-131 to treat the thyroid gland, and phosphorus-32 for diagnosis. Radiation sterilises medical instruments and some foods." },
    { t: "fig", id: "foto-seminte", foto: "img/t310-seminte.webp", alt: "Two glass trays of green wheat: tall plants on the left, shorter plants on the right; seeds beside them", cap: "An ordinary variety and a new one obtained by irradiation (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 32.7, y: 41.0, t: "The ordinary variety", d: "It has a tall stem, which wind and rain easily flatten to the ground.", k: ["v"] },
        { x: 70.7, y: 48.9, t: "The new variety", d: "It has a short stem and resists wind better. There are over 3300 plant varieties in the world obtained through mutations, most of them by irradiation.", k: ["n"] },
        { x: 81.5, y: 83.3, t: "The seeds", d: "Radiation causes changes in their heredity. For several years scientists select the plants with useful features. The plants do not become radioactive.", k: ["s"] }
      ] },
    { t: "fig", id: "foto-medicina", foto: "img/t310-medicina.webp", alt: "A patient table and a large round machine with two detectors, screens and a window to the control room", cap: "A nuclear medicine room with a gamma camera (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 35.0, y: 66.1, t: "The table", d: "The patient receives a very small amount of a radioactive substance, usually technetium-99m, with a half-life of 6 hours.", k: ["masa"] },
        { x: 55.8, y: 38.4, t: "The detectors", d: "They do not give off radiation. They record the γ rays coming out of the patient's body.", k: ["det"] },
        { x: 23.4, y: 43.7, t: "The screen", d: "It shows where the substance has gathered. This is how a diseased thyroid gland, heart or bones are seen.", k: ["ecr"] },
        { x: 7.4, y: 42.3, t: "The control room", d: "The staff stay here, far from the source and behind a shield, because they carry out many examinations a day.", k: ["cam"] }
      ] },
    { t: "marimi", lista: ["D", "Eab", "m", "Ab", "kf"] },
    { t: "concepte", lista: ["natural background radiation", "ionising radiation", "absorbed radiation dose", "gray", "effective biological dose", "sievert", "dosimeter", "rules for protection"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does the absorbed radiation dose show?", opt: ["The radiation energy absorbed by 1&nbsp;kg of the body", "The speed of the radiation", "The number of radioactive nuclei", "The distance to the source"], c: 0, ex: "D = E/m." },
    { id: "q2", tip: "unic", text: "In what SI unit is the absorbed dose measured?", opt: ["Sievert", "Gray", "Röntgen", "Becquerel"], c: 1, ex: "1&nbsp;Gy = 1&nbsp;J/kg." },
    { id: "q3", tip: "comp", text: "The permitted effective biological dose for the public is ___ mSv per year.", num: true, c: [5], ex: "5&nbsp;mSv per year." },
    { id: "q4", tip: "af", text: "α particles have a larger quality factor than γ rays.", c: true, ex: "True: k = 20 for α and k = 1 for γ." },
    { id: "q5", tip: "mult", text: "Tick the correct actions in case of radioactive contamination.", opt: ["Leave the area quickly", "Take shelter in a basement", "Protect my airways with a damp cloth", "Eat fruit from the nearby orchard"], c: [0, 1, 2], ex: "Food that has not been checked can contain radioactive substances." },
    { id: "q6", tip: "unic", text: "Which instrument measures the radiation dose?", opt: ["Thermometer", "Dosimeter", "Ammeter", "Barometer"], c: 1, ex: "The dosimeter." },
    { id: "q7", tip: "af", text: "There is no natural background radiation: all radiation is man-made.", c: false, ex: "False. Cosmic radiation and radioactive substances in the soil make up the natural background." },
    { id: "q8", tip: "unic", text: "Which cells are most sensitive to radiation?", opt: ["Cells that divide often, for example bone marrow cells", "Bone cells", "Nail cells", "All the same"], c: 0, ex: "Cells that divide often are the easiest to damage." },
    { id: "q9", tip: "unic", text: "Which shelter reduces the radiation dose the most?", opt: ["A tent", "A wooden house", "A basement with thick walls", "A car"], c: 2, ex: "A basement can reduce the dose by up to 100 times." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A person with a mass of 70&nbsp;kg absorbed 0.14&nbsp;J of radiation energy in one year. Find the absorbed dose.",
      cer: [{ l: q("D"), u: "Gy", v: 0.002 }], indiciu: "D = E/m.",
      rez: { seDa: [`${q("m")} = 70&nbsp;kg`, `${q("Eab")} = 0.14&nbsp;J`], si: ["the data are in SI units"], pasi: [`${q("D")} = ${fr("0.14&nbsp;J", "70&nbsp;kg")} = 0.002&nbsp;Gy`, "This is exactly the yearly dose of the natural background."], r: `${q("D")} = 0.002&nbsp;Gy` } },
    { id: "p2", nivel: 1, text: "What energy does a body of mass 50&nbsp;kg absorb if it receives a dose of 0.05&nbsp;Gy?",
      cer: [{ l: q("Eab"), u: "J", v: 2.5 }], indiciu: "E = D · m.",
      rez: { seDa: [`${q("m")} = 50&nbsp;kg`, `${q("D")} = 0.05&nbsp;Gy`], si: ["the data are in SI units"], pasi: [`${q("Eab")} = ${q("D")}${q("m")} = 0.05&nbsp;Gy × 50&nbsp;kg = 2.5&nbsp;J`], r: `${q("Eab")} = 2.5&nbsp;J` } },
    { id: "p3", nivel: 2, text: "A person received an absorbed dose of 0.0005&nbsp;Gy of α radiation (k = 20). Find the effective biological dose in millisieverts and compare it with the permitted yearly dose of 5&nbsp;mSv.",
      cer: [{ l: q("Ab"), u: "mSv", v: 10 }], indiciu: "A = kD; 1&nbsp;Sv = 1000&nbsp;mSv.",
      rez: { seDa: [`${q("D")} = 0.0005&nbsp;Gy`, `${q("kf")} = 20`], si: ["the data are in SI units"], pasi: [`${q("Ab")} = ${q("kf")}${q("D")} = 20 × 0.0005&nbsp;Sv = 0.01&nbsp;Sv = 10&nbsp;mSv`, "10&nbsp;mSv is twice the permitted yearly dose."], r: `${q("Ab")} = 10&nbsp;mSv, twice the limit` } },
    { id: "p4", nivel: 2, text: "Outside, the dosimeter shows 0.5&nbsp;mGy per hour. What dose would a person sheltering in a stone house, which reduces the dose 20 times, receive in one hour? And in 10 hours?",
      cer: [{ l: "in one hour", u: "mGy", v: 0.025 }, { l: "in 10 hours", u: "mGy", v: 0.25 }], indiciu: "Divide the dose by the protection factor.",
      rez: { seDa: ["0.5&nbsp;mGy per hour outside", "protection factor 20"], si: ["milligrays (mGy) can be used"], pasi: [`in one hour: ${fr("0.5", "20")}&nbsp;mGy = 0.025&nbsp;mGy`, "in 10 hours: 10 × 0.025&nbsp;mGy = 0.25&nbsp;mGy"], r: "0.025&nbsp;mGy; 0.25&nbsp;mGy" } },
    { id: "p5", nivel: 2, text: "How many X-ray images, each with a dose of 0.1&nbsp;mSv, could be taken in one year without going over the permitted dose of 5&nbsp;mSv?",
      cer: [{ l: "number of X-ray images", u: "", v: 50 }], indiciu: "Divide the permitted dose by the dose of one image.",
      rez: { seDa: ["0.1&nbsp;mSv per image", "5&nbsp;mSv per year"], si: ["millisieverts can be used"], pasi: [`${fr("5", "0.1")} = 50`], r: "50 images (in practice only the necessary ones are taken)" } },
    { id: "p6", nivel: 3, text: "At 2&nbsp;m from a small source of γ radiation the dosimeter shows 8&nbsp;mGy per hour. The dose decreases inversely with the square of the distance. What does the dosimeter show at 10&nbsp;m? At what distance would the dose be 100 times smaller than at 2&nbsp;m?",
      cer: [{ l: "at 10&nbsp;m", u: "mGy", v: 0.32 }, { l: q("r"), u: "m", v: 20 }], indiciu: "The distance increases 5 times: the dose decreases 25 times.",
      rez: { seDa: [`${q("r")}<sub>1</sub> = 2&nbsp;m`, "8&nbsp;mGy per hour", `${q("r")}<sub>2</sub> = 10&nbsp;m`], si: ["milligrays (mGy) can be used"], pasi: [`${fr(`${q("r")}<sub>2</sub>`, `${q("r")}<sub>1</sub>`)} = 5, the dose decreases 5<sup>2</sup> = 25 times: ${fr("8", "25")}&nbsp;mGy = 0.32&nbsp;mGy per hour`, "A dose 100 times smaller needs a distance √100 = 10 times larger: 2&nbsp;m × 10 = 20&nbsp;m."], r: "0.32&nbsp;mGy per hour; at 20&nbsp;m" } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Summary of chapter III",
  cartonase: [
    ["The electromagnetic wave", "An electromagnetic field travelling through space. The vectors E and B are perpendicular to each other and to the direction of travel: the wave is transverse."],
    ["Wave quantities", `${q("lam")} = ${q("ups")}${q("Tu")} = ${fr(q("ups"), q("nu"))}; ${q("nu")} = ${fr("1", q("Tu"))}. In a vacuum ${q("ups")} = ${q("c")} = ${C}.`],
    ["Hertz's experiment", "The oscillator emits electromagnetic waves, the resonator picks them up (1886–1888)."],
    ["The speed of light", "Rømer (1676, astronomical method), Fizeau and Michelson (laboratory methods). c ≈ 300&nbsp;000&nbsp;km/s."],
    ["The spectrum", "Radio waves, microwaves, infrared, visible light (0.38–0.76&nbsp;μm), ultraviolet, X-rays, γ rays: the wavelength decreases, the frequency and penetrating power increase."],
    ["Radio waves", "λ > 100&nbsp;m go round the Earth; 10–100&nbsp;m are reflected by the ionosphere; λ < 10&nbsp;m pass into space."],
    ["The planetary model", "Rutherford (1911): a small, heavy, positive nucleus at the centre of the atom, with the electrons around it. Radius of the nucleus ≈ 10<sup>−14</sup>&nbsp;m, of the atom ≈ 10<sup>−10</sup>&nbsp;m."],
    ["The nucleus", `Protons (Z) and neutrons (N): ${q("A")} = ${q("Z")} + ${q("Nn")}. Notation: ${nu("A", "Z", "X")}. Isotopes have the same Z and a different N.`],
    ["Nuclear forces", "Attractive forces between nucleons, about 100 times stronger than electrostatic ones, with a short range."],
    ["Radioactivity", "The spontaneous change of nuclei, with the emission of α radiation (helium nuclei), β radiation (electrons) and γ radiation (an electromagnetic wave)."],
    ["The displacement rules", "α: Z decreases by 2, A decreases by 4. β: Z increases by 1, A does not change. The sums of the mass and charge numbers are conserved."],
    ["Fission", `The nucleus ${nu(235, 92, "U")} splits, when struck by slow neutrons, into two fragments and 2–3 neutrons. The controlled chain reaction takes place in a reactor.`],
    ["Fusion", "The joining of light nuclei at tens of millions of degrees. The energy per nucleon is about 4 times larger than in fission. The Sun's energy comes from it."],
    ["Radiation dose", `${q("D")} = ${fr(q("Eab"), q("m"))} (Gy); ${q("Ab")} = ${q("kf")}${q("D")} (Sv). Permitted dose for the public: 5&nbsp;mSv per year. Protection: distance, thick walls, short time.`]
  ],
  formule: [
    ["Wave speed", `${q("ups")} = ${q("lam")}${q("nu")} = ${fr(q("lam"), q("Tu"))}`, "m/s"],
    ["Wavelength of an electromagnetic wave", `${q("lam")} = ${fr(q("c"), q("nu"))}`, "m"],
    ["Frequency and period", `${q("nu")} = ${fr("1", q("Tu"))}`, "Hz"],
    ["Travel time", `${q("t")} = ${fr(q("r"), q("c"))}`, "s"],
    ["Charge of the nucleus", `${q("Q")} = ${q("Z")}${q("e")}`, "C"],
    ["The number of neutrons", `${q("Nn")} = ${q("A")} − ${q("Z")}`, "–"],
    ["Absorbed dose", `${q("D")} = ${fr(q("Eab"), q("m"))}`, "Gy"],
    ["Effective biological dose", `${q("Ab")} = ${q("kf")}${q("D")}`, "Sv"]
  ],
  obiective: [
    "I can explain how an electromagnetic wave arises and travels.",
    "I can calculate the wavelength, frequency and period of an electromagnetic wave.",
    "I can describe the methods for measuring the speed of light and calculate the travel time of signals.",
    "I can put the ranges of the electromagnetic spectrum in order and give examples of their uses.",
    "I can explain why radio waves of different lengths travel differently around the Earth.",
    "I can describe Rutherford's experiment and the planetary model of the atom.",
    "I can find the number of protons, neutrons and electrons from the symbol of the nucleus.",
    "I can apply the displacement rules for α and β decay.",
    "I can explain fission, the chain reaction and how a nuclear power station works.",
    "I can explain thermonuclear reactions and the source of the Sun's energy.",
    "I can calculate the absorbed dose and the effective biological dose, and I know the rules for protection."
  ],
  exemple: [
    { niv: "usor", text: "A radio station broadcasts on a wavelength of 200&nbsp;m. Find the frequency and the period of the oscillations in the wave.",
      rez: { seDa: [`${q("lam")} = 200&nbsp;m`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, "200")}&nbsp;Hz = ${s("1.5", 6, "Hz")} = 1.5&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `1.5${p10(6)}`)}&nbsp;s ≈ ${s("6.67", -7, "s")}`], r: `${q("nu")} = 1.5&nbsp;MHz; ${q("Tu")} ≈ ${s("6.67", -7, "s")}` } },
    { niv: "usor", text: `How many protons, neutrons and nucleons are in the nucleus ${nu(210, 84, "Po")}?`,
      rez: { seDa: [`${q("A")} = 210`, `${q("Z")} = 84`], si: ["quantities without units"], pasi: ["nucleons: A = 210", "protons: Z = 84", `neutrons: ${q("Nn")} = 210 − 84 = 126`], r: "210 nucleons, 84 protons, 126 neutrons" } },
    { niv: "mediu", text: `The nucleus ${nu(210, 81, "Tl")} undergoes three β decays and one α decay. What nucleus is produced? (Z = 82 is lead.)`,
      rez: { seDa: [`${nu(210, 81, "Tl")}`, "3 β decays, 1 α decay"], si: ["quantities without units"], pasi: ["after three β: Z = 81 + 3 = 84, A = 210", "after α: Z = 84 − 2 = 82, A = 210 − 4 = 206"], r: `lead ${nu(206, 82, "Pb")}` } },
    { niv: "mediu", text: "A person with a mass of 80&nbsp;kg absorbed 0.16&nbsp;J of β radiation energy (k = 1). Find the absorbed dose and the effective biological dose in millisieverts.",
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("Eab")} = 0.16&nbsp;J`, `${q("kf")} = 1`], si: ["the data are in SI units"], pasi: [`${q("D")} = ${fr("0.16", "80")}&nbsp;Gy = 0.002&nbsp;Gy`, `${q("Ab")} = 1 × 0.002&nbsp;Sv = 2&nbsp;mSv`], r: `${q("D")} = 0.002&nbsp;Gy; ${q("Ab")} = 2&nbsp;mSv` } },
    { niv: "avansat", text: "The radio waves used for space communication have wavelengths from 1&nbsp;cm to 10&nbsp;m. Find their range of frequencies and periods.",
      rez: { seDa: [`${q("lam")}<sub>1</sub> = 1&nbsp;cm`, `${q("lam")}<sub>2</sub> = 10&nbsp;m`], si: [`${q("lam")}<sub>1</sub> = 0.01&nbsp;m`], pasi: [`${q("nu")}<sub>max</sub> = ${fr(`3${p10(8)}`, "0.01")}&nbsp;Hz = ${s("3", 10, "Hz")}; ${q("nu")}<sub>min</sub> = ${fr(`3${p10(8)}`, "10")}&nbsp;Hz = ${s("3", 7, "Hz")}`, `${q("Tu")}<sub>min</sub> = ${fr("1", `3${p10(10)}`)}&nbsp;s ≈ ${s("3.3", -11, "s")}; ${q("Tu")}<sub>max</sub> = ${fr("1", `3${p10(7)}`)}&nbsp;s ≈ ${s("3.3", -8, "s")}`], r: `from 30&nbsp;MHz to 30&nbsp;GHz; periods from ${s("3.3", -11, "s")} to ${s("3.3", -8, "s")}` } },
    { niv: "avansat", text: `Uranium ${nu(238, 92, "U")} changes, through a series of decays, into lead ${nu(206, 82, "Pb")}. How many α decays and how many β decays took place?`,
      rez: { seDa: [`${nu(238, 92, "U")} → ${nu(206, 82, "Pb")}`], si: ["quantities without units"], pasi: ["A decreases by 238 − 206 = 32: 32 : 4 = 8 α decays", "After 8 α: Z = 92 − 16 = 76", "To reach Z = 82: 82 − 76 = 6 β decays"], r: "8 α decays and 6 β decays" } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c3-evaluare"] = {
  tip: "evaluare", cap: "c3", titlu: "Summative assessment · Chapter III", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "An electromagnetic field travelling through space is called an electromagnetic ___ .", c: ["wave"] },
        { text: "Radiation with a wavelength shorter than that of violet light is called ___ radiation.", c: ["ultraviolet", "UV"] },
        { text: "The uranium-235 nucleus splits readily when struck by ___ neutrons.", c: ["slow"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Wavelength ${q("lam")}`, `Absorbed radiation dose ${q("D")}`, `Frequency ${q("nu")}`, `Effective biological dose ${q("Ab")}`], dr: ["Hz", "Sv", "m", "Gy"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "Electromagnetic waves are transverse waves.", c: true },
        { text: "In β decay the mass number of the nucleus increases by two.", c: false },
        { text: "The energy released per nucleon is larger in fusion than in the fission of uranium.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: `Find the number of nucleons, the number of protons and the number of neutrons in the nucleus ${nu(210, 84, "Po")}.`,
      cer: [{ l: q("A"), u: "", v: 210, p: 1 }, { l: q("Z"), u: "", v: 84, p: 1 }, { l: q("Nn"), u: "", v: 126, p: 1 }],
      rez: { seDa: [`${nu(210, 84, "Po")}`], si: ["quantities without units"], pasi: ["nucleons: A = 210; protons: Z = 84", `${q("Nn")} = ${q("A")} − ${q("Z")} = 210 − 84 = 126`], r: "210 nucleons, 84 protons, 126 neutrons" } },
    { id: "e5", pct: 4, tip: "prob", text: `The thallium nucleus ${nu(210, 81, "Tl")} undergoes three β decays in a row and one α decay. Find the atomic number and the mass number of the nucleus produced.`,
      cer: [{ l: q("Z"), u: "", v: 82, p: 2 }, { l: q("A"), u: "", v: 206, p: 2 }],
      rez: { seDa: [`${nu(210, 81, "Tl")}`, "3 β decays, 1 α decay"], si: ["quantities without units"], pasi: ["after three β: Z = 81 + 3 = 84, A = 210", "after α: Z = 84 − 2 = 82, A = 210 − 4 = 206"], r: `lead ${nu(206, 82, "Pb")}` } },
    { id: "e6", pct: 4, tip: "prob", text: "A transmitting station works on a wavelength of 200&nbsp;m. Find the frequency and the period of the oscillations in the wave.",
      cer: [{ l: q("nu"), u: "MHz", v: 1.5, p: 2 }, { l: q("Tu"), u: U(-7, "s"), v: 6.67, p: 2, tol: 0.01 }],
      rez: { seDa: [`${q("lam")} = 200&nbsp;m`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nu")} = ${fr(q("c"), q("lam"))} = ${fr(`3${p10(8)}`, "200")}&nbsp;Hz = ${s("1.5", 6, "Hz")} = 1.5&nbsp;MHz`, `${q("Tu")} = ${fr("1", q("nu"))} = ${fr("1", `1.5${p10(6)}`)}&nbsp;s ≈ ${s("6.67", -7, "s")}`], r: `${q("nu")} = 1.5&nbsp;MHz; ${q("Tu")} ≈ ${s("6.67", -7, "s")}` } },
    { id: "e7", pct: 4, tip: "prob", text: "A person with a mass of 60&nbsp;kg absorbed 0.03&nbsp;J of α radiation energy (k = 20). Find the absorbed dose and the effective biological dose in millisieverts.",
      cer: [{ l: q("D"), u: U(-4, "Gy"), v: 5, p: 2 }, { l: q("Ab"), u: "mSv", v: 10, p: 2 }],
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `${q("Eab")} = 0.03&nbsp;J`, `${q("kf")} = 20`], si: ["the data are in SI units"], pasi: [`${q("D")} = ${fr(q("Eab"), q("m"))} = ${fr("0.03&nbsp;J", "60&nbsp;kg")} = ${s("5", -4, "Gy")}`, `${q("Ab")} = ${q("kf")}${q("D")} = 20 × 5${p10(-4)}&nbsp;Sv = 0.01&nbsp;Sv = 10&nbsp;mSv`], r: `${q("D")} = ${s("5", -4, "Gy")}; ${q("Ab")} = 10&nbsp;mSv` } }
  ]
};

/* Numerele de protoni, neutroni, nucleoni, oscilații și dezintegrări se cer exact (fără toleranța de 2%) */
const exact = (c) => { if (c.u === "" && Number.isInteger(c.v) && c.tol == null) c.tol = 1e-6; };
Object.keys(T).filter((k) => k.startsWith("3-")).forEach((k) => (T[k].probleme || []).forEach((p) => p.cer.forEach(exact)));
P["c3-evaluare"].itemi.forEach((it) => (it.cer || []).forEach(exact));
})();
