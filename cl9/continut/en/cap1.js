/* Capitolul I. Optica geometrică (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Unghiurile se măsoară de la perpendiculara (normala) ridicată în punctul de incidență.
   În formula lentilei (și a oglinzii) distanța până la imaginea virtuală și distanța focală a sistemului divergent se iau cu semnul minus.
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${String(m).replace(",", ".")}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 3·10⁸ m/s
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const C = s("3", 8, "m/s");
const n1 = q("nn", "<i>n</i><sub>1</sub>"), n2 = q("nn", "<i>n</i><sub>2</sub>"), v1 = q("vm", "<span class='mi'>𝓋</span><sub>1</sub>"), v2 = q("vm", "<span class='mi'>𝓋</span><sub>2</sub>");
const sin = (x) => `sin&nbsp;${x}`, d0 = "<i>d</i><sub>0</sub>";

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Around you there are thousands of objects that do not emit light: a book, a wall, your own face in a mirror. You see them because light comes back from their surface. You will learn the rules of light reflection and why the image in a plane mirror seems to be behind it.",
  invata: [
    { t: "p", h: "In a uniform transparent medium light travels in a straight line. We show its direction with a line with an arrow, called a <b>light ray</b>. When light reaches the boundary between two media, part of it goes back into the medium it came from." },
    { t: "def", titlu: "Reflection of light", h: "<p><b>Reflection of light</b> is the return of light into the medium it came from when it meets the boundary between two media.</p>" },
    { t: "fig", id: "foto-lac", foto: "img/t110-lac.webp", alt: "Snowy mountains and fir trees reflected in a calm lake", cap: "A calm lake reflects the mountains like a mirror (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.2, y: 26.5, t: "The mountain", d: "Sunlight is reflected from it in all directions. Part of it comes straight to us, part falls on the water.", k: ["mun"] },
        { x: 44.6, y: 63.5, t: "The image in the water", d: "It is upside down and slightly darker: water reflects only part of the light.", k: ["img"] },
        { x: 67.0, y: 91.3, t: "The water near the shore", d: "Here we look almost straight down, and the water reflects little light. That is why the bottom of the lake is visible.", k: ["apa"] }
      ] },
    { t: "fig", id: "foto-reflexie", foto: "img/t110-masa.webp", alt: "A laser ray falls on a mirror lying on a table and is reflected; the angles with the perpendicular are equal", cap: "The incident ray AO, the reflected ray OB and the perpendicular OC drawn at the point of incidence O. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 67.0, y: 62.2, t: "The reflecting surface", d: "A plane mirror: a smooth surface that reflects almost all the light.", k: ["ogl"] },
        { x: 37.2, y: 27.2, t: "The incident ray AO", d: "The ray that falls on the surface. Point O is called the point of incidence.", k: ["inc"] },
        { x: 62.9, y: 27.2, t: "The reflected ray OB", d: "The ray that comes back from the surface into the same medium.", k: ["refl"] },
        { x: 50.0, y: 14.6, t: "The perpendicular OC", d: "The line perpendicular to the surface at the point of incidence. The angles are measured from it.", k: ["norm"] },
        { x: 44.3, y: 33.1, t: `Angle of incidence ${q("alf")}`, d: "The angle between the incident ray and the perpendicular, not between the ray and the surface.", k: ["alfa"] },
        { x: 56.0, y: 31.7, t: `Angle of reflection ${q("bet")}`, d: "The angle between the reflected ray and the perpendicular. It equals the angle of incidence.", k: ["beta"] }
      ] },
    { t: "ret", titlu: "The laws of reflection of light", h: "<p>1. The incident ray, the reflected ray and the perpendicular to the surface at the point of incidence lie in the same plane.</p><p>2. The angle of reflection equals the angle of incidence: β = α.</p>" },
    { t: "sim", nume: "reflexie" },
    { t: "fbox", titlu: "of the law of reflection", f: `${q("bet")} = ${q("alf")}`, q: ["bet", "alf"],
      forme: { alf: `${q("alf")} = ${q("bet")}` },
      nota: `The angle between the incident ray and the mirror surface is 90° − ${q("alf")}, and the angle between the incident and the reflected rays is ${q("alf")} + ${q("bet")} = 2${q("alf")}.` },
    { t: "stop", q: "A ray falls on a plane mirror and makes an angle of 30° with its surface. What is the angle of reflection?",
      opt: ["30°", "60°", "90°", "120°"], c: 1,
      ex: "The angle of incidence is measured from the perpendicular: α = 90° − 30° = 60°. Then β = α = 60°.",
      indiciu: "The angles are measured from the perpendicular, not from the surface." },
    { t: "p", h: "The path of light rays is reversible: if a ray falls on the mirror along BO, it is reflected along OA. A smooth surface reflects a parallel beam as a parallel beam; this is <b>regular reflection</b>. Rough surfaces (paper, a wall, cloth) have tiny bumps facing different ways and scatter light in all directions; this is <b>diffuse reflection</b>. Thanks to diffuse reflection we see objects that do not emit light from any place in the room." },
    { t: "fig", id: "foto-difuza", foto: "img/t110-difuza.webp", alt: "An open book with white pages and a round mirror under the light of a lamp", cap: "Diffuse reflection from paper and regular reflection from a mirror (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 53.6, y: 47.6, t: "The paper", d: "Its tiny fibres point in different directions and scatter light everywhere. That is why the page is seen equally well from any place.", k: ["foi"] },
        { x: 84.1, y: 39.7, t: "The mirror", d: "It reflects light in a single direction. The image of the lamp is seen in it.", k: ["ogl"] },
        { x: 64.0, y: 6.6, t: "The lamp", d: "It is the light source. The paper and the mirror do not give off light, they only reflect it.", k: ["lam"] }
      ] },
    { t: "fig", id: "foto-oglindaPlana", foto: "img/t29-fond.webp", alt: "Rays from source S are reflected by the plane mirror towards the eye; their extensions meet at S1 behind the mirror", cap: "The rays reflected by the plane mirror seem to come from point S₁, behind the mirror. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.6, y: 39.7, t: "The light source S", d: "A bright point in front of the mirror.", k: ["sursa"] },
        { x: 41.7, y: 31.7, t: "The incident rays", d: "They leave the source in different directions and fall on the mirror.", k: ["raze"] },
        { x: 30.5, y: 52.9, t: "The reflected rays", d: "They are reflected by the law β = α and reach the observer's eye.", k: ["refl"] },
        { x: 70.8, y: 43.7, t: "The image S₁", d: "The reflected rays do not meet; only their <b>extensions</b> meet. That is why the image is <b>virtual</b>: it cannot be obtained on a screen.", k: ["prel"] },
        { x: 66.6, y: 14.3, t: "Distances to the mirror", d: "The source and the image are at the same distance from the mirror, on the same perpendicular.", k: ["dist"] }
      ] },
    { t: "ret", titlu: "The image in a plane mirror", h: "<p>The image of an object in a plane mirror is <b>virtual</b>, <b>upright</b>, <b>the same size</b> as the object and <b>symmetric</b> to the object with respect to the mirror: it is at the same distance behind the mirror. Left and right swap places in the image.</p>" },
    { t: "fig", id: "foto-lumanare", foto: "img/t110-lumanare.webp", alt: "A lit candle in front of a vertical mirror in which its image is seen", cap: "A candle and its image in a plane mirror (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 37.7, y: 74.1, t: "The candle", d: "It is the object. Its rays leave in all directions, and some of them fall on the mirror.", k: ["lum"] },
        { x: 63.2, y: 59.5, t: "The image", d: "It has the same size as the candle. It looks smaller only because it is farther from us. If you put a screen behind the mirror, nothing appears on it: the image is virtual.", k: ["img"] },
        { x: 69.9, y: 17.2, t: "The mirror", d: "It is a sheet of glass with a thin layer of silver or aluminium on the back, which reflects the light.", k: ["ogl"] }
      ] },
    { t: "exemplu", enunt: "The angle between the incident and the reflected rays is 80°. Find the angle of incidence and the angle between the reflected ray and the mirror surface.",
      seDa: [`${q("alf")} + ${q("bet")} = 80°`], si: ["the angles are given in degrees"],
      pasi: [`From the law of reflection ${q("bet")} = ${q("alf")}, so 2${q("alf")} = 80°, ${q("alf")} = 40°`, `Angle with the surface: 90° − ${q("bet")} = 90° − 40° = 50°`], r: `${q("alf")} = 40°; the angle with the surface is 50°` },
    { t: "ist", titlu: "Heron of Alexandria (1st century)", h: "Greek mathematician and engineer. He showed that light reflected by a plane mirror follows the shortest path between the source and the eye, and the equality of the angles of incidence and reflection follows from this idea." },
    { t: "ext", titlu: "For the curious", h: "The reflectors on a bicycle and on clothes with reflective strips are made of many tiny mirrors set at right angles. The light of car headlights goes back exactly towards the driver, so the cyclist can be seen from far away at night. A periscope uses two plane mirrors tilted at 45°." },
    { t: "fig", id: "foto-bicicleta", foto: "img/t110-bicicleta.webp", alt: "A bicycle at the roadside at night; its reflectors and a vest shine in the headlights", cap: "Reflective elements are seen from far away at night (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 79.0, y: 51.6, t: "The reflectors", d: "They contain many small mirrors set at right angles. Light is reflected several times and goes back exactly where it came from.", k: ["cat"] },
        { x: 60.6, y: 38.4, t: "The reflective vest", d: "Its strips contain very small beads or prisms that send the light back to the car.", k: ["ves"] },
        { x: 43.9, y: 28.4, t: "The headlights", d: "The driver sees the reflectors shining brightly because they send the light of the headlights back to the car. A bicycle needs both a front light and a rear light.", k: ["far"] }
      ] },
    { t: "marimi", lista: ["alf", "bet"] },
    { t: "concepte", lista: ["reflection of light", "incident ray", "reflected ray", "angle of incidence", "angle of reflection", "diffuse reflection", "virtual image"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the angle of incidence?", opt: ["The angle between the incident ray and the mirror surface", "The angle between the incident ray and the perpendicular at the point of incidence", "The angle between the incident and the reflected rays", "The angle between the perpendicular and the surface"], c: 1, ex: "The angles of incidence and reflection are measured from the perpendicular." },
    { id: "q2", tip: "af", text: "The angle of reflection equals the angle of incidence.", c: true, ex: "True: this is the second law of reflection, β = α." },
    { id: "q3", tip: "comp", text: "The angle of incidence is 35°. The angle of reflection is ___°.", num: true, c: [35], ex: "β = α = 35°." },
    { id: "q4", tip: "unic", text: "A ray falls on a mirror perpendicularly. What is the angle of incidence?", opt: ["0°", "45°", "90°", "180°"], c: 0, ex: "The ray coincides with the perpendicular, so α = 0°. It is reflected back along the same path." },
    { id: "q5", tip: "af", text: "The image of an object in a plane mirror is real.", c: false, ex: "False. Only the extensions of the reflected rays meet, so the image is virtual." },
    { id: "q6", tip: "mult", text: "Tick the properties of the image formed by a plane mirror.", opt: ["virtual", "upright", "the same size as the object", "inverted", "magnified"], c: [0, 1, 2], ex: "The image in a plane mirror is virtual, upright, the same size as the object and symmetric to it." },
    { id: "q7", tip: "comp", text: "The angle between the incident and the reflected rays is 100°. The angle of incidence is ___°.", num: true, c: [50], ex: "α + β = 2α = 100°, so α = 50°." },
    { id: "q8", tip: "unic", text: "Which phenomenon lets us see objects that do not emit light?", opt: ["Diffuse reflection", "Refraction", "Dispersion", "Absorption"], c: 0, ex: "Rough surfaces scatter light in all directions, and part of it reaches our eyes." },
    { id: "q9", tip: "pot", text: "Match each element with its description.", st: ["The incident ray", "The reflected ray", "The perpendicular"], dr: ["comes back from the surface into the same medium", "falls on the boundary between the media", "makes an angle of 90° with the surface"], c: [1, 0, 2], ex: "The angles are measured from the perpendicular." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The angle between the incident ray and the surface of a plane mirror is 25°. Find the angle of reflection.",
      cer: [{ l: q("bet"), u: "°", v: 65 }], indiciu: "First calculate the angle of incidence, measured from the perpendicular.",
      rez: { seDa: ["angle with the surface: 25°"], si: ["the angles are given in degrees"], pasi: [`${q("alf")} = 90° − 25° = 65°`, `${q("bet")} = ${q("alf")} = 65°`], r: `${q("bet")} = 65°` } },
    { id: "p2", nivel: 1, text: "A student stands 2&nbsp;m in front of a plane mirror. How far from the mirror is the image? What is the distance between the student and the image?",
      cer: [{ l: "image–mirror distance", u: "m", v: 2 }, { l: "student–image distance", u: "m", v: 4 }], indiciu: "The image is symmetric to the object with respect to the mirror.",
      rez: { seDa: ["<i>d</i> = 2&nbsp;m"], si: ["the data are in SI units"], pasi: ["The image is at the same distance behind the mirror: 2&nbsp;m", "Student–image distance: 2&nbsp;m + 2&nbsp;m = 4&nbsp;m"], r: "2&nbsp;m; 4&nbsp;m" } },
    { id: "p3", nivel: 2, text: "The angle between the incident and the reflected rays is 70°. Find the angle of incidence and the angle between the reflected ray and the mirror surface.",
      cer: [{ l: q("alf"), u: "°", v: 35 }, { l: "angle with the surface", u: "°", v: 55 }], indiciu: "α + β = 70°, and β = α.",
      rez: { seDa: [`${q("alf")} + ${q("bet")} = 70°`], si: ["the angles are given in degrees"], pasi: [`2${q("alf")} = 70°, ${q("alf")} = 35°`, `angle with the surface: 90° − 35° = 55°`], r: `${q("alf")} = 35°; 55°` } },
    { id: "p4", nivel: 2, text: "A student walks towards a plane mirror at 0.5&nbsp;m/s. At what speed does the student approach the image? By how much does the distance between the student and the image decrease in 4&nbsp;s?",
      cer: [{ l: "approach speed", u: "m/s", v: 1 }, { l: "decrease in distance", u: "m", v: 4 }], indiciu: "The image approaches the mirror as fast as the student.",
      rez: { seDa: [`<span class='mi'>𝓋</span> = 0.5&nbsp;m/s`, `${q("t")} = 4&nbsp;s`], si: ["the data are in SI units"], pasi: ["The student and the image each approach the mirror at 0.5&nbsp;m/s, so they approach each other at 0.5&nbsp;m/s + 0.5&nbsp;m/s = 1&nbsp;m/s", "In 4&nbsp;s: 1&nbsp;m/s × 4&nbsp;s = 4&nbsp;m"], r: "1&nbsp;m/s; 4&nbsp;m" } },
    { id: "p5", nivel: 2, text: "The angle of incidence grew from 20° to 35°. By how many degrees did the angle between the incident and the reflected rays grow?",
      cer: [{ l: "increase of the angle between the rays", u: "°", v: 30 }], indiciu: "The angle between the rays is 2α.",
      rez: { seDa: [`${q("alf")}<sub>1</sub> = 20°`, `${q("alf")}<sub>2</sub> = 35°`], si: ["the angles are given in degrees"], pasi: ["At first: 2 × 20° = 40°", "At the end: 2 × 35° = 70°", "Increase: 70° − 40° = 30°"], r: "30°" } },
    { id: "p6", nivel: 3, text: "The Sun is 30° above the horizon. A student wants the rays reflected by a plane mirror to go straight down to the bottom of a well. Find the angle of incidence and the angle the mirror must make with the horizon.",
      cer: [{ l: q("alf"), u: "°", v: 60 }, { l: "angle of the mirror with the horizon", u: "°", v: 60 }], indiciu: "The ray towards the Sun and the reflected ray form an angle of 30° + 90°; the perpendicular to the mirror is its bisector.",
      rez: { seDa: ["height of the Sun: 30°", "reflected ray: straight down"], si: ["the angles are given in degrees"], pasi: ["Angle between the incident ray (seen towards the Sun) and the reflected ray: 30° + 90° = 120°", `${q("alf")} = ${q("bet")} = 120° : 2 = 60°`, "The perpendicular to the mirror makes 60° with the vertical, so 30° with the horizon", "The mirror is perpendicular to it: 90° − 30° = 60° with the horizon"], r: `${q("alf")} = 60°; the mirror makes 60° with the horizon` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "A spoon in a glass of tea looks broken, and the bottom of a river seems closer than it is. Light changes direction when it passes from one medium into another. You will learn the laws of refraction, what the refractive index shows and when light can no longer leave a medium.",
  invata: [
    { t: "p", h: "At the boundary between two transparent media part of the light is reflected and the rest passes into the second medium, changing direction. The cause is that light travels at different speeds in different media." },
    { t: "fig", id: "foto-lingurita12", foto: "img/t12-lingurita.webp", alt: "A glass of water in which a teaspoon looks broken at the surface", cap: "The teaspoon looks broken at the water surface (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 62.9, y: 14.6, t: "The part in air", d: "Rays from it reach the eye directly, so we see it where it is.", k: ["a"] },
        { x: 47.6, y: 70.8, t: "The part in water", d: "Rays from it change direction as they leave the water and the glass. The brain extends them in a straight line and sees the spoon somewhere else.", k: ["b"] },
        { x: 62.5, y: 46.3, t: "The water surface", d: "Here light passes from one medium into another and is refracted.", k: ["s"] },
        { x: 55.4, y: 42.3, t: "The “break”", d: "The spoon is whole. Take it out of the water and check.", k: ["r"] }
      ] },
    { t: "def", titlu: "Refraction of light", h: "<p><b>Refraction of light</b> is the change in the direction of light when it passes from one transparent medium into another.</p><p>The <b>angle of refraction</b> γ is the angle between the refracted ray and the perpendicular at the point of incidence.</p>" },
    { t: "fig", id: "foto-sticla12", foto: "img/t12-sticla.webp", alt: "A glass semicylinder seen from above; the laser ray bends towards the perpendicular as it enters the glass", cap: "When light passes from air into glass the refracted ray moves closer to the perpendicular: γ < α. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 71.4, y: 34.7, t: "The boundary", d: "The boundary between air and glass. Glass is the optically denser medium.", k: ["medii"] },
        { x: 50.0, y: 74.1, t: "The perpendicular HO", d: "It is drawn at the point of incidence O. All angles are measured from it.", k: ["norm"] },
        { x: 31.6, y: 12.2, t: "The incident ray AO", d: "It falls from air onto the glass surface.", k: ["inc"] },
        { x: 65.8, y: 73.5, t: "The refracted ray OC", d: "It passes into the glass and moves closer to the perpendicular.", k: ["refr"] },
        { x: 64.7, y: 15.9, t: "The reflected ray", d: "A small part of the light is reflected by the law of reflection.", k: ["refl"] },
        { x: 43.5, y: 22.8, t: `Angle of incidence ${q("alf")}`, d: "The angle between the incident ray and the perpendicular.", k: ["alfa"] },
        { x: 58.9, y: 49.2, t: `Angle of refraction ${q("gr")}`, d: "The angle between the refracted ray and the perpendicular. Here γ < α.", k: ["gama"] }
      ] },
    { t: "ret", titlu: "The laws of refraction of light", h: "<p>1. The incident ray, the refracted ray and the perpendicular at the point of incidence lie in the same plane.</p><p>2. The ratio of the sine of the angle of incidence to the sine of the angle of refraction is constant for two given media: sin α / sin γ = <i>n</i><sub>21</sub>.</p>" },
    { t: "ist", img: "img/savant-snell.webp", sursa: "Illustrative portrait", titlu: "Willebrord Snell (1580–1626)", h: "Dutch mathematician and astronomer. In 1621 he found the law of refraction by measurement but did not publish it. René Descartes published it in 1637. More than six centuries earlier the scholar Ibn Sahl of Baghdad had used it to calculate the shape of lenses." },
    { t: "fbox", titlu: "of the law of refraction", f: `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)} = ${fr(v1, v2)}`, q: ["n21", "alf", "gr"],
      forme: { alf: `${sin(q("alf"))} = ${q("n21")} · ${sin(q("gr"))}`, gr: `${sin(q("gr"))} = ${fr(sin(q("alf")), q("n21"))}` },
      nota: `The absolute refractive index of a medium shows how many times the speed of light in vacuum is greater than in the medium: ${q("nn")} = ${fr(q("c"), q("vm"))}. For air ${q("nn")} ≈ 1.` },
    { t: "p", h: `The medium with the greater refractive index is called the <b>optically denser medium</b>; light travels more slowly in it. On passing into an optically denser medium the ray moves closer to the perpendicular (${q("gr")} < ${q("alf")}), and on passing into an optically less dense medium it moves away from it (${q("gr")} > ${q("alf")}). <table class="tab" style="max-width:520px"><thead><tr><th>Substance</th><th>Index <i>n</i></th></tr></thead><tbody><tr><td>air</td><td>1.00</td></tr><tr><td>ice</td><td>1.31</td></tr><tr><td>water</td><td>1.33</td></tr><tr><td>quartz</td><td>1.54</td></tr><tr><td>sugar</td><td>1.56</td></tr><tr><td>glass</td><td>1.60</td></tr><tr><td>diamond</td><td>2.42</td></tr></tbody></table>` },
    { t: "fig", id: "foto-rau12", foto: "img/t12-rau.webp", alt: "A mountain river with clear water and round stones on the bottom", cap: "The river seems shallower than it is (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 75.1, y: 74.1, t: "The stones on the bottom", d: "Seen from above, they seem to lie at about three quarters of the real depth.", k: ["f"] },
        { x: 41.7, y: 39.7, t: "Farther from the bank", d: "When you look at an angle, the water seems even shallower, and more and more of the light is reflected, so you see the sky.", k: ["o"] },
        { x: 17.1, y: 74.1, t: "The bank", d: "Before stepping into the water, measure the depth with a stick. Do not rely on what you see.", k: ["m"] }
      ] },
    { t: "sim", nume: "refractie" },
    { t: "stop", q: "A ray passes from air into water. How does the angle of refraction compare with the angle of incidence?",
      opt: ["Smaller", "Equal", "Greater", "Always 90°"], c: 0,
      ex: "Water is optically denser than air, so the ray moves closer to the perpendicular: γ < α.",
      indiciu: "Compare the refractive indices of air and water." },
    { t: "exemplu", titlu: "Solved problem: a ray passes from air into glass", enunt: "A ray passes from air into glass (n = 1.6). The angle of refraction is 30°. Find the angle of incidence and the speed of light in the glass.",
      seDa: [`${q("nn")} = 1.6`, `${q("gr")} = 30°`, `${q("c")} = ${C}`], si: ["the data are in SI units"],
      pasi: [`${sin(q("alf"))} = ${q("nn")} · ${sin(q("gr"))} = 1.6 × 0.5 = 0.8, so ${q("alf")} ≈ 53°`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.6")} ≈ ${s("1.9", 8, "m/s")}`], r: `${q("alf")} ≈ 53°; ${q("vm")} ≈ ${s("1.9", 8, "m/s")}` },
    { t: "p", h: "When light passes from an optically denser medium into a less dense one (for example, from water into air), the angle of refraction is greater than the angle of incidence. As the angle of incidence grows we reach an angle at which the refracted ray slides along the surface (γ = 90°). This angle is called the <b>critical angle</b>. At larger angles of incidence light no longer leaves the first medium. The optical fibre is based on this phenomenon." },
    { t: "def", titlu: "Total internal reflection", h: "<p><b>Total internal reflection</b> is the phenomenon in which all the light is reflected from the boundary and does not pass into the second medium. It happens when light passes into an optically less dense medium and the angle of incidence is greater than the critical angle.</p>" },
    { t: "fig", id: "foto-acvariu12", foto: "img/t12-acvariu.webp", alt: "An aquarium with water; three rays go from a source in the water to the surface", cap: "Rays going from water towards air: at the critical angle α₀ the refracted ray runs along the surface, and at larger angles the light is totally reflected. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 91.5, y: 50.9, t: "Water and air", d: "Light passes from water (the optically denser medium) towards air.", k: ["medii"] },
        { x: 24.6, y: 74.1, t: "The light source S", d: "It is in the water and sends rays at different angles.", k: ["sursa"] },
        { x: 44.6, y: 31.7, t: "Ray 1: α < α₀", d: "The ray leaves into the air and moves away from the perpendicular.", k: ["r1"] },
        { x: 67.0, y: 45.0, t: "Ray 2: α = α₀", d: "The refracted ray slides along the surface: γ = 90°.", k: ["r2"] },
        { x: 71.4, y: 62.2, t: "Ray 3: α > α₀", d: "The light no longer leaves into the air: it is totally reflected back into the water.", k: ["r3"] }
      ] },
    { t: "fig", id: "foto-miraj12", foto: "img/t12-miraj.webp", alt: "A straight road with what looks like a puddle in the distance", cap: "A mirage on the road (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.6, y: 49.2, t: "The “puddle”", d: "It is not water but the image of the sky.", k: ["m"] },
        { x: 52.1, y: 74.1, t: "The air near the asphalt", d: "It is hot and its refractive index is slightly smaller than that of the air above. Rays coming at a slant from the sky curve gradually and reach the eye from below.", k: ["a"] },
        { x: 31.2, y: 15.9, t: "The sky", d: "This is where the light we see on the road comes from. As you get closer, the angle grows and the mirage disappears.", k: ["c"] }
      ] },
    { t: "fbox", titlu: "of the critical angle", f: `${sin(q("a0"))} = ${fr("1", q("nn"))}`, q: ["a0", "nn"],
      forme: { nn: `${q("nn")} = ${fr("1", sin(q("a0")))}` },
      nota: "The formula is for light passing from a medium into air (or vacuum). For water α₀ ≈ 49°, for glass (n = 1.6) α₀ ≈ 39°, and for diamond α₀ ≈ 24°." },
    { t: "stop", q: "In which case can total internal reflection happen?",
      opt: ["Light passes from air into water", "Light passes from water into air", "Light passes from air into glass", "In any case"], c: 1,
      ex: "Total internal reflection happens only when light passes into an optically less dense medium, for example from water into air." },
    { t: "fig", id: "foto-fibra12", foto: "img/t12-fibra.webp", alt: "A bundle of thin glass fibres with glowing ends on a black background", cap: "Optical fibres (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 29.8, y: 74.1, t: "The fibre", d: "It is a thin glass thread coated with glass of a slightly smaller refractive index. At the boundary between them light is totally reflected.", k: ["f"] },
        { x: 46.3, y: 13.5, t: "The glowing end", d: "Light that entered at the other end comes out here almost undiminished.", k: ["c"] },
        { x: 22.3, y: 58.2, t: "The bent part", d: "Light follows the curves too, if the fibre is not bent too sharply.", k: ["i"] }
      ] },
    { t: "fig", id: "foto-diamant12", foto: "img/t12-diamant.webp", alt: "A round cut diamond on a black surface", cap: "A diamond sparkles because of total reflection (illustrative image). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50.0, y: 25.1, t: "The facets", d: "They are cut at calculated angles so that light entering from above is totally reflected inside and comes out upwards again.", k: ["s"] },
        { x: 43.2, y: 45.0, t: "The coloured flashes", d: "Each colour is refracted slightly differently, so white light splits into colours.", k: ["c"] },
        { x: 63.2, y: 63.5, t: "The critical angle of 24°", d: "It is very small, so almost all rays inside are totally reflected. For glass it is about 39°, so glass sparkles less.", k: ["t"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "An optical fibre is a thin thread of very pure glass. Light enters at one end and, being totally reflected thousands of times by the walls of the thread, reaches the other end even if the thread is bent. The internet travels through optical fibres, and doctors use them to look inside the body. A diamond sparkles because its critical angle is small and light is totally reflected many times inside it." },
    { t: "p", uz: 1, h: `<b>From everyday life: where we meet refraction and total reflection</b> <table class="tab"><tr><th>The situation</th><th>What the light does</th><th>What we notice</th></tr><tr><td>A fish seen from the bank</td><td>rays bend away from the perpendicular as they leave the water</td><td>the fish seems closer to the surface than it is</td></tr><tr><td>Open eyes under water</td><td>light is refracted much less from water into the eye than from air</td><td>we see blurred; swimming goggles keep air in front of the eyes</td></tr><tr><td>A bicycle reflector</td><td>the headlight beam is totally reflected in its plastic prisms</td><td>it returns to the driver, and the cyclist is seen at night</td></tr><tr><td>A car's rain sensor</td><td>on a dry windscreen the light is totally reflected; through the drops part of it escapes</td><td>the wipers start by themselves</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: how deep the water seems", enunt: `A pool is 2&nbsp;m deep. Seen from straight above, the bottom looks closer: the apparent depth is <i>n</i> times smaller than the real one. How deep does the water seem (<i>n</i> = 1.33)? Why is this dangerous?`,
      seDa: [`<i>h</i> = 2&nbsp;m`, `<i>n</i> = 1.33`], si: [`the data are in SI units`],
      pasi: [`<i>h</i><sub>1</sub> = ${fr(`<i>h</i>`, `<i>n</i>`)} = ${fr(`2&nbsp;m`, `1.33`)} ≈ 1.5&nbsp;m`, `The water seems half a metre shallower. Someone who cannot swim may step into a place that is too deep.`], r: `<i>h</i><sub>1</sub> ≈ 1.5&nbsp;m` },
    { t: "exemplu", titlu: "Solved problem: how fast a message travels through a fibre", enunt: `A message travels 450&nbsp;km through an optical fibre made of glass with refractive index 1.5. At what speed does light travel in the fibre and how long does the message take?`,
      seDa: [`<i>l</i> = 450&nbsp;km`, `<i>n</i> = 1.5`, `<i>c</i> = 3·10<sup>8</sup>&nbsp;m/s`], si: [`<i>l</i> = 4.5·10<sup>5</sup>&nbsp;m`],
      pasi: [`${q("vm")} = ${fr(`<i>c</i>`, `<i>n</i>`)} = ${fr(`3·10<sup>8</sup>&nbsp;m/s`, `1.5`)} = 2·10<sup>8</sup>&nbsp;m/s`, `<i>t</i> = ${fr(`<i>l</i>`, `${q("vm")}`)} = ${fr(`4.5·10<sup>5</sup>`, `2·10<sup>8</sup>`)}&nbsp;s = 2.25·10<sup>−3</sup>&nbsp;s`, `The message arrives in about two thousandths of a second. In reality the light zigzags, so it takes slightly longer.`], r: `${q("vm")} = 2·10<sup>8</sup>&nbsp;m/s; <i>t</i> = 2.25·10<sup>−3</sup>&nbsp;s` },
    { t: "exemplu", titlu: "Solved problem: the diver's window", enunt: `A diver is 3&nbsp;m under water and looks up. Light from the air reaches him only through a bright circle on the surface. What is the radius of the circle? For water <i>α</i><sub>0</sub> ≈ 48.8°, tan&nbsp;<i>α</i><sub>0</sub> ≈ 1.14.`,
      seDa: [`<i>h</i> = 3&nbsp;m`, `tan&nbsp;<i>α</i><sub>0</sub> = 1.14`], si: [`the data are in SI units`],
      pasi: [`The ray coming from the horizon (<i>α</i> = 90°) enters the water at the angle <i>α</i><sub>0</sub>. It passes through the edge of the circle.`, `<i>r</i> = <i>h</i>&nbsp;tan&nbsp;<i>α</i><sub>0</sub> = 3&nbsp;m × 1.14 ≈ 3.4&nbsp;m`, `Outside the circle the surface looks like a mirror: the bottom is seen there by total reflection.`], r: `<i>r</i> ≈ 3.4&nbsp;m` },
    { t: "marimi", lista: ["alf", "gr", "n21", "nn", "vm", "c", "a0"] },
    { t: "concepte", lista: ["refraction of light", "angle of refraction", "absolute refractive index", "optically denser medium", "total internal reflection", "critical angle", "optical fibre"] }
  ],
  lab: { nume: "refractieLab", titlu: "Determining the refractive index of a transparent substance",
    scop: "Determining the refractive index of glass by measuring several pairs of angles of incidence and refraction." },
  intrebari: [
    { id: "q1", tip: "unic", text: "What do we call refraction of light?", opt: ["The return of light into the first medium", "The change in the direction of light on passing into another transparent medium", "The splitting of white light into colours", "The absorption of light by a body"], c: 1, ex: "Refraction is the change in the direction of travel on passing from one medium into another." },
    { id: "q2", tip: "af", text: "On passing from air into glass the angle of refraction is smaller than the angle of incidence.", c: true, ex: "True: glass is optically denser, the ray moves closer to the perpendicular." },
    { id: "q3", tip: "unic", text: "What does the absolute refractive index of a medium show?", opt: ["How many times the speed of light in vacuum is greater than in the medium", "How heavy the medium is", "The angle of refraction", "How much light is reflected"], c: 0, ex: "n = c/v." },
    { id: "q4", tip: "comp", text: "A ray falls perpendicularly on the surface of water. The angle of refraction is ___°.", num: true, c: [0], ex: "At α = 0° the ray passes without changing direction, so γ = 0°." },
    { id: "q5", tip: "unic", text: "In which medium does light travel most slowly?", opt: ["air", "water", "glass", "diamond"], c: 3, ex: "Diamond has the greatest refractive index, 2.42, so 𝓋 = c/n is the smallest." },
    { id: "q6", tip: "af", text: "Total internal reflection can happen when light passes from air into water.", c: false, ex: "False. It happens only on passing into an optically less dense medium, for example from water into air." },
    { id: "q7", tip: "mult", text: "Tick the examples in which total internal reflection is used or observed.", opt: ["optical fibre", "the sparkle of a diamond", "the prisms in binoculars", "a magnifying glass"], c: [0, 1, 2], ex: "A magnifying glass uses refraction in a lens, not total internal reflection." },
    { id: "q8", tip: "unic", text: "The refractive index of water is 1.33. The critical angle for light going from water into air is approximately:", opt: ["30°", "42°", "49°", "60°"], c: 2, ex: "sin α₀ = 1/1.33 ≈ 0.75, so α₀ ≈ 49°." },
    { id: "q9", tip: "pot", text: "Match the substance with its refractive index.", st: ["water", "glass", "diamond"], dr: ["2.42", "1.33", "1.60"], c: [1, 2, 0], ex: "Diamond has the greatest refractive index of these substances." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The refractive index of diamond is 2.42. Find the speed of light in diamond.",
      cer: [{ l: q("vm"), u: U(8, "m/s"), v: 1.24, tol: 0.02 }], indiciu: "v = c/n.",
      rez: { seDa: [`${q("nn")} = 2.42`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "2.42")} ≈ ${s("1.24", 8, "m/s")}`], r: `${q("vm")} ≈ ${s("1.24", 8, "m/s")}` } },
    { id: "p2", nivel: 1, text: `The speed of light in a liquid is ${s("2.25", 8, "m/s")}. Find the refractive index of the liquid.`,
      cer: [{ l: q("nn"), u: "", v: 1.33, tol: 0.02 }], indiciu: "n = c/v.",
      rez: { seDa: [`${q("vm")} = ${s("2.25", 8, "m/s")}`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nn")} = ${fr(q("c"), q("vm"))} = ${fr(`3${p10(8)}`, `2.25${p10(8)}`)} ≈ 1.33`], r: `${q("nn")} ≈ 1.33 (it is water)` } },
    { id: "p3", nivel: 2, text: "A light ray passes from air into water (n = 1.33). The angle of incidence is 30°. Find the angle of refraction.",
      cer: [{ l: q("gr"), u: "°", v: 22, tol: 0.03 }], indiciu: "sin γ = sin α / n; sin 30° = 0.5.",
      rez: { seDa: [`${q("alf")} = 30°`, `${q("nn")} = 1.33`], si: ["the angles are given in degrees"], pasi: [`${sin(q("gr"))} = ${fr(sin(q("alf")), q("nn"))} = ${fr("0.5", "1.33")} ≈ 0.376`, `${q("gr")} ≈ 22°`], r: `${q("gr")} ≈ 22°` } },
    { id: "p4", nivel: 2, text: "A ray passes from air into a glass plate. The angle of incidence is 50° and the angle of refraction is 30°. Find the refractive index of the glass and the speed of light in it. (sin 50° ≈ 0.766)",
      cer: [{ l: q("nn"), u: "", v: 1.53, tol: 0.02 }, { l: q("vm"), u: U(8, "m/s"), v: 1.96, tol: 0.02 }], indiciu: "n = sin α / sin γ, then 𝓋 = c/n.",
      rez: { seDa: [`${q("alf")} = 50°`, `${q("gr")} = 30°`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nn")} = ${fr(sin(q("alf")), sin(q("gr")))} = ${fr("0.766", "0.5")} ≈ 1.53`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.53")} ≈ ${s("1.96", 8, "m/s")}`], r: `${q("nn")} ≈ 1.53; ${q("vm")} ≈ ${s("1.96", 8, "m/s")}` } },
    { id: "p5", nivel: 2, text: "Find the critical angle of total internal reflection for glass (n = 1.6) and for diamond (n = 2.42), for light passing into air.",
      cer: [{ l: `${q("a0")} (glass)`, u: "°", v: 38.7, tol: 0.02 }, { l: `${q("a0")} (diamond)`, u: "°", v: 24.4, tol: 0.02 }], indiciu: "sin α₀ = 1/n.",
      rez: { seDa: [`${q("nn")}<sub>g</sub> = 1.6`, `${q("nn")}<sub>d</sub> = 2.42`], si: ["dimensionless quantities"], pasi: [`glass: ${sin(q("a0"))} = ${fr("1", "1.6")} = 0.625, ${q("a0")} ≈ 38.7°`, `diamond: ${sin(q("a0"))} = ${fr("1", "2.42")} ≈ 0.413, ${q("a0")} ≈ 24.4°`], r: "≈ 38.7° and ≈ 24.4°" } },
    { id: "p6", nivel: 3, text: "A ray passes from water (n₁ = 1.33) into glass (n₂ = 1.6) at an angle of incidence of 40°. Find the relative refractive index of glass with respect to water and the angle of refraction. (sin 40° ≈ 0.643)",
      cer: [{ l: q("n21"), u: "", v: 1.2, tol: 0.02 }, { l: q("gr"), u: "°", v: 32.3, tol: 0.02 }], indiciu: "n₂₁ = n₂/n₁, then sin γ = sin α / n₂₁.",
      rez: { seDa: [`${n1} = 1.33`, `${n2} = 1.6`, `${q("alf")} = 40°`], si: ["the angles are given in degrees"], pasi: [`${q("n21")} = ${fr(n2, n1)} = ${fr("1.6", "1.33")} ≈ 1.2`, `${sin(q("gr"))} = ${fr(sin(q("alf")), q("n21"))} = ${fr("0.643", "1.203")} ≈ 0.534`, `${q("gr")} ≈ 32.3°`], r: `${q("n21")} ≈ 1.2; ${q("gr")} ≈ 32.3°` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "Glasses, a magnifying glass, a camera and a microscope share one part: the lens. A well-polished piece of glass can gather the Sun's rays into a point or spread them out. You will learn what kinds of lenses there are, what the focus and the optical power are and how to construct the image formed by a lens.",
  invata: [
    { t: "def", titlu: "The lens", h: "<p>A <b>lens</b> is a transparent body bounded by two spherical surfaces (or by a spherical and a flat surface).</p><p>In air, a lens that is thicker in the middle than at the edges is a <b>converging lens</b>: it gathers parallel rays. A lens that is thinner in the middle than at the edges is a <b>diverging lens</b>: it spreads the rays out.</p>" },
    { t: "p", h: "The line through the centres of the lens surfaces is called the <b>principal optical axis</b>. Point O in the middle of a thin lens is the <b>optical centre</b>: a ray passing through it does not change direction. Rays parallel to the principal optical axis meet, after a converging lens, at a point F called the <b>principal focus</b>. The distance from the optical centre to the focus is the <b>focal length</b>. Every lens has two foci, placed symmetrically on either side of it." },
    { t: "fig", id: "lentile", cap: "A converging lens gathers parallel rays at its focus; after a diverging lens the rays spread out, and their extensions pass through the virtual focus.",
      pts: [
        { x: 28.5, y: 82.9, t: "The converging lens", d: "It is thicker in the middle. Rays parallel to the axis meet at one point after it.", k: ["conv"] },
        { x: 35.4, y: 39.3, t: "The principal focus F", d: "The point where the rays parallel to the principal optical axis meet. The focus of a converging lens is <b>real</b>: a piece of paper can be set alight there with the Sun's rays.", k: ["fc"] },
        { x: 75.7, y: 82.9, t: "The diverging lens", d: "It is thinner in the middle. Parallel rays spread out after it.", k: ["div"] },
        { x: 61.8, y: 60.7, t: "The virtual focus", d: "The spreading rays do not meet; only their extensions pass through one point. The focus of a diverging lens is <b>virtual</b>.", k: ["fd"] }
      ] },
    {"t": "fig", "id": "foto-lentile13", "foto": "img/t13-lentile.webp", "alt": "Two glass lenses seen from the side on black stands", "cap": "A converging and a diverging lens seen from the side (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 32.7, "y": 37.0, "t": "The converging lens", "d": "It is thicker in the middle than at the edges. Magnifying glasses and glasses for long-sighted people are like this.", "k": ["c"]}, {"x": 67.0, "y": 37.0, "t": "The diverging lens", "d": "It is thinner in the middle than at the edges. Glasses for short-sighted people are like this.", "k": ["d"]}, {"x": 50.0, "y": 45.0, "t": "The principal optical axis", "d": "It passes through the centres of the spherical surfaces of the lens. Here the lenses share the same axis.", "k": ["ax"]}, {"x": 35.4, "y": 45.0, "t": "The optical centre O", "d": "The point in the middle of the lens. A ray passing through it does not change direction.", "k": ["o"]}]},
    { t: "fbox", titlu: "of optical power", f: `${q("Dop")} = ${fr("1", q("Fo"))}`, q: ["Dop", "Fo"],
      forme: { Fo: `${q("Fo")} = ${fr("1", q("Dop"))}` },
      nota: "The focal length is expressed in metres and the optical power in dioptres: 1 dioptre = 1 m⁻¹. Converging lenses have D > 0, diverging lenses D < 0. For two thin lenses put together the optical powers add up: D = D₁ + D₂." },
    { t: "ret", titlu: "The principal rays", h: "<p>To construct the image of a point we use two of these three rays:</p><p>1. A ray parallel to the principal optical axis passes, after a converging lens, through the focus. For a diverging lens its <b>extension</b> passes through the focus.</p><p>2. A ray through the optical centre does not change direction.</p><p>3. A ray through the focus leaves the lens parallel to the principal optical axis.</p>" },
    { t: "sim", nume: "lentila" },
    { t: "ret", titlu: "The image formed by a converging lens", h: `<table class="tab"><thead><tr><th>Object position</th><th>Image</th><th>Where it is used</th></tr></thead><tbody><tr><td>d > 2F</td><td>real, inverted, diminished</td><td>camera, the eye</td></tr><tr><td>d = 2F</td><td>real, inverted, same size</td><td>copying drawings</td></tr><tr><td>F < d < 2F</td><td>real, inverted, magnified</td><td>projector</td></tr><tr><td>d = F</td><td>no image: the rays leave parallel</td><td>headlight, searchlight</td></tr><tr><td>d < F</td><td>virtual, upright, magnified</td><td>magnifying glass</td></tr></tbody></table><p>A diverging lens always gives a virtual, upright and diminished image. A real image can be obtained on a screen, while a virtual image is seen only by the eye looking through the lens.</p>` },
    { t: "stop", q: "The object is between F and 2F of a converging lens. What image is formed?",
      opt: ["Real, inverted, magnified", "Real, inverted, diminished", "Virtual, upright, magnified", "No image is formed"], c: 0,
      ex: "For F < d < 2F the image is real, inverted and magnified, as in a projector.",
      indiciu: "Move the object into this zone in the simulation." },
    { t: "exemplu", enunt: "The focal length of a converging lens is 25&nbsp;cm. Find its optical power.",
      seDa: [`${q("Fo")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0.25&nbsp;m`],
      pasi: [`${q("Dop")} = ${fr("1", q("Fo"))} = ${fr("1", "0.25&nbsp;m")} = 4&nbsp;dioptres`], r: `${q("Dop")} = 4&nbsp;dioptres` },
    { t: "ist", titlu: "The first glasses", h: "Spectacle lenses appeared in Italy at the end of the 13th century. At first there were only converging lenses, for people who could no longer see well up close. Diverging lenses for short-sighted people appeared only in the 15th century." },
    { t: "marimi", lista: ["Fo", "Dop", "dob", "fim"] },
    { t: "concepte", lista: ["converging lens", "diverging lens", "principal optical axis", "optical centre", "principal focus", "focal length", "optical power", "real image"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which lens is converging in air?", opt: ["A lens thicker in the middle than at the edges", "A lens thinner in the middle than at the edges", "A glass plate with parallel faces", "Any lens"], c: 0, ex: "A converging lens is thicker in the middle." },
    { id: "q2", tip: "af", text: "A ray passing through the optical centre of a lens does not change direction.", c: true, ex: "True: this is one of the principal rays." },
    { id: "q3", tip: "unic", text: "What happens to rays parallel to the principal optical axis after a converging lens?", opt: ["They meet at the focus", "They spread out", "They stay parallel", "They turn back"], c: 0, ex: "They pass through the principal focus, which is real." },
    { id: "q4", tip: "af", text: "A diverging lens always gives a virtual, upright and diminished image.", c: true, ex: "True, wherever the object is." },
    { id: "q5", tip: "comp", text: "The focal length of a lens is 0.5&nbsp;m. Its optical power is ___ dioptres.", num: true, c: [2], ex: "D = 1/F = 1/0.5&nbsp;m = 2 dioptres." },
    { id: "q6", tip: "unic", text: "Where must the object be placed for a converging lens to give a virtual magnified image?", opt: ["d > 2F", "d = 2F", "F < d < 2F", "d < F"], c: 3, ex: "Between the lens and the focus: this is how a magnifying glass works." },
    { id: "q7", tip: "mult", text: "Tick the images that can be obtained on a screen.", opt: ["the image from a projector", "the image in a magnifying glass", "the image in a camera", "the image formed by a diverging lens"], c: [0, 2], ex: "Only real images can be obtained on a screen." },
    { id: "q8", tip: "unic", text: "The optical power of a lens is −4 dioptres. What kind of lens is it?", opt: ["Diverging, with F = 25&nbsp;cm", "Converging, with F = 25&nbsp;cm", "Diverging, with F = 4&nbsp;m", "Converging, with F = 4&nbsp;cm"], c: 0, ex: "D < 0 shows a diverging lens; |F| = 1/4&nbsp;m = 0.25&nbsp;m." },
    { id: "q9", tip: "pot", text: "Match the position of the object with the image formed by a converging lens.", st: ["d > 2F", "F < d < 2F", "d < F"], dr: ["virtual, upright, magnified", "real, inverted, diminished", "real, inverted, magnified"], c: [1, 2, 0], ex: "Check each case in the simulation." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The focal length of a converging lens is 20&nbsp;cm. Find its optical power.",
      cer: [{ l: q("Dop"), u: "dioptres", v: 5 }], indiciu: "Express the focal length in metres.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`], si: [`${q("Fo")} = 0.2&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("Fo"))} = ${fr("1", "0.2&nbsp;m")} = 5&nbsp;dioptres`], r: `${q("Dop")} = 5&nbsp;dioptres` } },
    { id: "p2", nivel: 1, text: "The optical power of a lens is −2 dioptres. What kind of lens is it? Find the magnitude of its focal length.",
      cer: [{ l: `|${q("Fo")}|`, u: "m", v: 0.5 }], indiciu: "The sign of the optical power shows the type of lens.",
      rez: { seDa: [`${q("Dop")} = −2&nbsp;dioptres`], si: ["the data are in SI units"], pasi: [`${q("Dop")} < 0, so the lens is diverging`, `|${q("Fo")}| = ${fr("1", `|${q("Dop")}|`)} = ${fr("1", "2")}&nbsp;m = 0.5&nbsp;m`], r: "diverging lens; |F| = 0.5&nbsp;m" } },
    { id: "p3", nivel: 2, text: "An object is 30&nbsp;cm from a converging lens with a focal length of 15&nbsp;cm. How far from the lens is the image formed, and what is its magnification?",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 1 }], indiciu: "Notice that d = 2F.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("dob")} = 2${q("Fo")}, so the image is also formed at 2F on the other side: ${q("fim")} = 30&nbsp;cm`, "The image is real, inverted and the same size as the object: β = 1"], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 1` } },
    { id: "p4", nivel: 2, text: "Two thin lenses with optical powers of +5 dioptres and +3 dioptres are put together. Find the optical power and the focal length of the system.",
      cer: [{ l: q("Dop"), u: "dioptres", v: 8 }, { l: q("Fo"), u: "cm", v: 12.5 }], indiciu: "The optical powers of lenses put together add up.",
      rez: { seDa: [`${q("Dop")}<sub>1</sub> = 5&nbsp;dioptres`, `${q("Dop")}<sub>2</sub> = 3&nbsp;dioptres`], si: ["the data are in SI units"], pasi: [`${q("Dop")} = ${q("Dop")}<sub>1</sub> + ${q("Dop")}<sub>2</sub> = 5 + 3 = 8&nbsp;dioptres`, `${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "8")}&nbsp;m = 0.125&nbsp;m = 12.5&nbsp;cm`], r: `${q("Dop")} = 8&nbsp;dioptres; ${q("Fo")} = 12.5&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "A camera lens has a focal length of 50&nbsp;mm. Find its optical power.",
      cer: [{ l: q("Dop"), u: "dioptres", v: 20 }], indiciu: "50&nbsp;mm = 0.05&nbsp;m.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;mm`], si: [`${q("Fo")} = 0.05&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0.05&nbsp;m")} = 20&nbsp;dioptres`], r: `${q("Dop")} = 20&nbsp;dioptres` } },
    { id: "p6", nivel: 3, text: "An object and its real image of the same size are 80&nbsp;cm apart. Find the focal length and the optical power of the lens.",
      cer: [{ l: q("Fo"), u: "cm", v: 20 }, { l: q("Dop"), u: "dioptres", v: 5 }], indiciu: "The image is the same size as the object only when d = f = 2F.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 80&nbsp;cm`, "the image is the same size as the object"], si: ["80&nbsp;cm = 0.8&nbsp;m"], pasi: [`${q("dob")} = ${q("fim")} = 2${q("Fo")}, so ${q("dob")} + ${q("fim")} = 4${q("Fo")} = 80&nbsp;cm`, `${q("Fo")} = 20&nbsp;cm = 0.2&nbsp;m`, `${q("Dop")} = ${fr("1", "0.2&nbsp;m")} = 5&nbsp;dioptres`], r: `${q("Fo")} = 20&nbsp;cm; ${q("Dop")} = 5&nbsp;dioptres` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "Drawing rays shows where the image appears, but a photographer or an eye doctor needs exact numbers. One formula links the distance to the object, the distance to the image and the focal length. You will learn how to use it and how to work out how many times the image is magnified.",
  invata: [
    { t: "fig", id: "imagineLentila", cap: "The object AB, between F and 2F, gives a real, inverted and magnified image A₁B₁; d and f are the distances of the object and the image from the lens.",
      pts: [
        { x: 15.3, y: 51.7, t: "The object AB", d: `It has height ${q("hob")} and is at distance ${q("dob")} from the lens.`, k: ["obj"] },
        { x: 33.3, y: 20.7, t: "Ray 1", d: "Parallel to the principal optical axis; after the lens it passes through the focus.", k: ["r1"] },
        { x: 34.7, y: 34.5, t: "Ray 2", d: "It passes through the optical centre and does not change direction.", k: ["r2"] },
        { x: 29.9, y: 63.8, t: "Ray 3", d: "It passes through the focus in front of the lens; after the lens it runs parallel to the axis.", k: ["r3"] },
        { x: 88.9, y: 69, t: "The image A₁B₁", d: `It forms where the rays meet. It has height ${q("Him")}.`, k: ["img"] },
        { x: 31.3, y: 80, t: `Distance of the object ${q("dob")}`, d: "From the object to the lens.", k: ["cd"] },
        { x: 62.5, y: 17.9, t: `Distance of the image ${q("fim")}`, d: "From the lens to the image.", k: ["cf"] }
      ] },
    {"t": "fig", "id": "foto-banc14", "foto": "img/t14-banc.webp", "alt": "A lit candle, a lens and a screen on an optical bench; the inverted flame is seen on the screen", "cap": "The image of the flame on an optical bench (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 23.7, "y": 58.2, "t": "The object", "d": "The candle flame. It is at the distance <i>d</i> from the lens.", "k": ["ob"]}, {"x": 47.6, "y": 39.7, "t": "The converging lens", "d": "It gathers the rays from each point of the flame at one point on the screen.", "k": ["le"]}, {"x": 81.2, "y": 31.7, "t": "The image", "d": "It is real, because it can be seen on a screen, and inverted. It is sharp only at the distance <i>f</i> given by the lens formula.", "k": ["im"]}, {"x": 35.7, "y": 78.0, "t": "The optical bench", "d": "The candle, the lens and the screen slide along its rail, and the distances <i>d</i> and <i>f</i> are measured with a ruler. They give the focal length.", "k": ["ra"]}]},
    { t: "fbox", titlu: "of the thin lens", f: `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}`, q: ["Fo", "dob", "fim"],
      forme: { dob: `${fr("1", q("dob"))} = ${fr("1", q("Fo"))} − ${fr("1", q("fim"))}`, fim: `${q("fim")} = ${fr(`${q("dob")} · ${q("Fo")}`, `${q("dob")} − ${q("Fo")}`)}` },
      nota: `The distance ${q("fim")} is taken with a minus sign when the image is virtual, and ${q("Fo")} is taken with a minus sign for a diverging lens. The distances are expressed in the same units.` },
    { t: "p", h: `How large the image is compared with the object is shown by the <b>linear magnification</b>. From the similar triangles formed by ray 2 and the optical axis, the ratio of the heights equals the ratio of the distances. When we know the optical power of the lens, we use 1/F = D in the formula.` },
    { t: "fbox", titlu: "of linear magnification", f: `${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}`, q: ["bmr", "Him", "hob", "fim", "dob"],
      forme: { Him: `${q("Him")} = ${q("bmr")} · ${q("hob")}`, fim: `${q("fim")} = ${q("bmr")} · ${q("dob")}` },
      nota: "In this formula the distances are taken as magnitudes. If β > 1 the image is magnified; if β < 1 it is diminished." },
    { t: "exemplu", enunt: "The focal length of a converging lens is 10&nbsp;cm, and the object is 15&nbsp;cm from it. Find the distance from the lens to the image and the linear magnification.",
      seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 15&nbsp;cm`], si: [`${q("Fo")} = 0.1&nbsp;m; ${q("dob")} = 0.15&nbsp;m`],
      pasi: [`${fr("1", q("fim"))} = ${fr("1", q("Fo"))} − ${fr("1", q("dob"))} = ${fr("1", "0.1")} − ${fr("1", "0.15")} ≈ 10 − 6.67 = 3.33&nbsp;m⁻¹`, `${q("fim")} = 0.3&nbsp;m = 30&nbsp;cm`, `${q("bmr")} = ${fr(q("fim"), q("dob"))} = ${fr("0.3", "0.15")} = 2`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 2 (the image is real, inverted, magnified)` },
    { t: "stop", q: "The object moves towards a converging lens from 2F to F. What happens to the real image?",
      opt: ["It moves away from the lens and grows", "It moves towards the lens and shrinks", "It stays in place", "It becomes virtual"], c: 0,
      ex: "As d decreases towards F, 1/f = 1/F − 1/d goes towards zero, so f grows and β = f/d grows.",
      indiciu: "Use the lens formula or the simulation from topic 1.3." },
    { t: "exemplu", enunt: "A diverging lens has a focal length of 20&nbsp;cm. The object is 30&nbsp;cm from it. Find the distance from the lens to the image and the linear magnification.",
      seDa: [`${q("Fo")} = −20&nbsp;cm (diverging lens)`, `${q("dob")} = 30&nbsp;cm`], si: [`${q("Fo")} = −0.2&nbsp;m; ${q("dob")} = 0.3&nbsp;m`],
      pasi: [`${fr("1", q("fim"))} = ${fr("1", q("Fo"))} − ${fr("1", q("dob"))} = −5 − 3.33 = −8.33&nbsp;m⁻¹`, `${q("fim")} = −0.12&nbsp;m: the image is virtual, 12&nbsp;cm in front of the lens`, `${q("bmr")} = ${fr("0.12", "0.3")} = 0.4`], r: `${q("fim")} = −12&nbsp;cm; ${q("bmr")} = 0.4 (the image is virtual, upright, diminished)` },
    { t: "ext", titlu: "For the curious", h: "When you photograph something up close, the camera lens moves slightly forward. The distance to the object has decreased, so, by the lens formula, the sharp image forms farther from the lens. The camera itself searches for the position where the image on the sensor becomes sharp: this is autofocus." },
    { t: "marimi", lista: ["Fo", "dob", "fim", "Dop", "bmr", "hob", "Him"] },
    { t: "concepte", lista: ["thin lens formula", "distance to the object", "distance to the image", "linear magnification", "virtual image", "optical power"] }
  ],
  lab: { nume: "lentilaLab", titlu: "Determining the focal length of a converging lens",
    scop: "Determining the focal length and optical power of a converging lens by measuring the distances from the lens to the object and to the sharp image on the screen." },
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the thin lens formula?", opt: ["1/F = 1/d + 1/f", "F = d + f", "1/F = d + f", "F = d · f"], c: 0, ex: "1/F = 1/d + 1/f." },
    { id: "q2", tip: "af", text: "For a virtual image the distance f is taken with a minus sign in the lens formula.", c: true, ex: "True." },
    { id: "q3", tip: "comp", text: "An object is 30&nbsp;cm from a converging lens with F = 15&nbsp;cm. The image forms ___ cm from the lens.", num: true, c: [30], ex: "1/f = 1/15 − 1/30 = 1/30, so f = 30&nbsp;cm." },
    { id: "q4", tip: "unic", text: "What does a linear magnification β = 3 mean?", opt: ["The image is 3 times larger than the object", "The image is 3 times smaller than the object", "The image is 3&nbsp;m from the lens", "The lens has an optical power of 3 dioptres"], c: 0, ex: "β = H/h = 3." },
    { id: "q5", tip: "comp", text: "The object is 2&nbsp;cm tall and its image is 6&nbsp;cm tall. The linear magnification is ___ .", num: true, c: [3], ex: "β = H/h = 6&nbsp;cm : 2&nbsp;cm = 3." },
    { id: "q6", tip: "af", text: "If the object is at the focus of a converging lens, no image is formed.", c: true, ex: "True: 1/f = 1/F − 1/F = 0, the rays leave parallel." },
    { id: "q7", tip: "unic", text: "How is the focal length of a diverging lens taken in the lens formula?", opt: ["With a minus sign", "With a plus sign", "Equal to zero", "Doubled"], c: 0, ex: "The focus of a diverging lens is virtual, so F < 0." },
    { id: "q8", tip: "comp", text: "The object and its real image are each 40&nbsp;cm from the lens. The focal length of the lens is ___ cm.", num: true, c: [20], ex: "1/F = 1/40 + 1/40 = 1/20, so F = 20&nbsp;cm." },
    { id: "q9", tip: "mult", text: "Tick the correct formulas for linear magnification.", opt: ["β = H/h", "β = f/d", "β = d/f", "β = h/H"], c: [0, 1], ex: "β = H/h = f/d." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "An object is 25&nbsp;cm from a converging lens with a focal length of 20&nbsp;cm. Find the distance from the lens to the image and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: 100 }, { l: q("bmr"), u: "", v: 4 }], indiciu: "1/f = 1/F − 1/d.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`, `${q("dob")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0.2&nbsp;m; ${q("dob")} = 0.25&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0.2")} − ${fr("1", "0.25")} = 5 − 4 = 1&nbsp;m⁻¹`, `${q("fim")} = 1&nbsp;m = 100&nbsp;cm`, `${q("bmr")} = ${fr("1", "0.25")} = 4`], r: `${q("fim")} = 100&nbsp;cm; ${q("bmr")} = 4` } },
    { id: "p2", nivel: 1, text: "An object 4&nbsp;cm tall is 12&nbsp;cm from a lens, and its real image forms 36&nbsp;cm from the lens. Find the linear magnification and the height of the image.",
      cer: [{ l: q("bmr"), u: "", v: 3 }, { l: q("Him"), u: "cm", v: 12 }], indiciu: "β = f/d, and H = βh.",
      rez: { seDa: [`${q("hob")} = 4&nbsp;cm`, `${q("dob")} = 12&nbsp;cm`, `${q("fim")} = 36&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("bmr")} = ${fr(q("fim"), q("dob"))} = ${fr("36", "12")} = 3`, `${q("Him")} = ${q("bmr")} · ${q("hob")} = 3 × 4&nbsp;cm = 12&nbsp;cm`], r: `${q("bmr")} = 3; ${q("Him")} = 12&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "A converging lens has a focal length of 1&nbsp;m. An object 0.2&nbsp;m tall is 0.5&nbsp;m from it. Find the distance from the lens to the image (with its sign) and the height of the image.",
      cer: [{ l: q("fim"), u: "m", v: -1 }, { l: q("Him"), u: "m", v: 0.4 }], indiciu: "The object is between the lens and the focus, so the image is virtual.",
      rez: { seDa: [`${q("Fo")} = 1&nbsp;m`, `${q("hob")} = 0.2&nbsp;m`, `${q("dob")} = 0.5&nbsp;m`], si: ["the data are in SI units"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "1")} − ${fr("1", "0.5")} = 1 − 2 = −1&nbsp;m⁻¹`, `${q("fim")} = −1&nbsp;m: the image is virtual`, `${q("bmr")} = ${fr("1", "0.5")} = 2; ${q("Him")} = 2 × 0.2&nbsp;m = 0.4&nbsp;m`], r: `${q("fim")} = −1&nbsp;m; ${q("Him")} = 0.4&nbsp;m` } },
    { id: "p4", nivel: 2, text: "The optical power of a lens is 5 dioptres. An object is 60&nbsp;cm from it. Find the distance from the lens to the image and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 0.5 }], indiciu: "1/f = D − 1/d.",
      rez: { seDa: [`${q("Dop")} = 5&nbsp;dioptres`, `${q("dob")} = 60&nbsp;cm`], si: [`${q("dob")} = 0.6&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${q("Dop")} − ${fr("1", q("dob"))} = 5 − ${fr("1", "0.6")} ≈ 5 − 1.67 = 3.33&nbsp;m⁻¹`, `${q("fim")} = 0.3&nbsp;m = 30&nbsp;cm`, `${q("bmr")} = ${fr("0.3", "0.6")} = 0.5`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 0.5` } },
    { id: "p5", nivel: 2, text: "The real image of an object is 3 times larger than the object and is 60&nbsp;cm from the lens. Find the distance from the object to the lens and the focal length.",
      cer: [{ l: q("dob"), u: "cm", v: 20 }, { l: q("Fo"), u: "cm", v: 15 }], indiciu: "d = f/β.",
      rez: { seDa: [`${q("bmr")} = 3`, `${q("fim")} = 60&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("dob")} = ${fr(q("fim"), q("bmr"))} = ${fr("60", "3")}&nbsp;cm = 20&nbsp;cm`, `${fr("1", q("Fo"))} = ${fr("1", "20")} + ${fr("1", "60")} = ${fr("4", "60")}&nbsp;cm⁻¹`, `${q("Fo")} = 15&nbsp;cm`], r: `${q("dob")} = 20&nbsp;cm; ${q("Fo")} = 15&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "The distance between an object and a screen is 90&nbsp;cm. A lens placed between them gives an image on the screen 2 times larger than the object. Find the focal length and the optical power of the lens.",
      cer: [{ l: q("Fo"), u: "cm", v: 20 }, { l: q("Dop"), u: "dioptres", v: 5 }], indiciu: "f = 2d and d + f = 90&nbsp;cm.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 90&nbsp;cm`, `${q("bmr")} = 2`], si: ["90&nbsp;cm = 0.9&nbsp;m"], pasi: [`${q("fim")} = 2${q("dob")}, so 3${q("dob")} = 90&nbsp;cm, ${q("dob")} = 30&nbsp;cm, ${q("fim")} = 60&nbsp;cm`, `${q("Fo")} = ${fr(`${q("dob")} · ${q("fim")}`, `${q("dob")} + ${q("fim")}`)} = ${fr("30 × 60", "90")}&nbsp;cm = 20&nbsp;cm = 0.2&nbsp;m`, `${q("Dop")} = ${fr("1", "0.2&nbsp;m")} = 5&nbsp;dioptres`], r: `${q("Fo")} = 20&nbsp;cm; ${q("Dop")} = 5&nbsp;dioptres` } }
  ]
};

/* ===================== 1.5 ===================== */
T["1-5"] = {
  intro: "A car headlight sends light far away in a narrow beam, and the bulging mirror at a crossroads shows you the whole street. Both are spherical mirrors. You will learn what parts a spherical mirror has and what images concave and convex mirrors give.",
  invata: [
    { t: "def", titlu: "The spherical mirror", h: "<p>A <b>spherical mirror</b> is a reflecting surface that is part of a sphere.</p><p>If light is reflected from the inner side of the sphere, the mirror is <b>concave</b>; if from the outer side, the mirror is <b>convex</b>.</p>" },
    { t: "p", h: `The centre of the sphere the mirror is part of is called the <b>centre of curvature</b> O, and its radius is the <b>radius of curvature</b> ${q("Rc")}. The middle of the mirror is the <b>vertex of the mirror</b> V. The line through O and V is the principal optical axis. Rays parallel to the axis are reflected by a concave mirror and meet at the <b>focus of the mirror</b> F, halfway between O and V.` },
    { t: "fig", id: "oglinziSferice", cap: "A concave mirror gathers parallel rays at the real focus F; after a convex mirror the rays spread out, and their extensions pass through the virtual focus.",
      pts: [
        { x: 40.3, y: 16.1, t: "The concave mirror", d: "Light is reflected from the inner side of the sphere. Parallel rays meet after reflection.", k: ["conc"] },
        { x: 29.2, y: 40, t: "The focus F, the centre O and the vertex V", d: "The focus of a concave mirror is real and lies at half the radius of curvature: F = R/2.", k: ["fconc"] },
        { x: 62.8, y: 14.3, t: "The convex mirror", d: "Light is reflected from the outer side of the sphere. Parallel rays spread out after reflection.", k: ["conv"] },
        { x: 73.6, y: 60, t: "The virtual focus", d: "Only the extensions of the reflected rays pass through it. It lies behind the mirror.", k: ["fconv"] }
      ] },
    {"t": "fig", "id": "foto-oglinzi15", "foto": "img/t15-oglinzi.webp", "alt": "Two spherical mirrors on metal stands: one concave and one convex", "cap": "The concave and the convex mirror; the light comes from the left (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 34.4, "y": 52.9, "t": "The concave mirror", "d": "Light falls on the hollow side, like the inside of a spoon. Parallel rays meet after reflection.", "k": ["cc"]}, {"x": 16.5, "y": 45.0, "t": "The focus F", "d": "The point where the rays parallel to the axis meet. It is at half the radius of curvature.", "k": ["fo"]}, {"x": 66.2, "y": 52.9, "t": "The convex mirror", "d": "Light falls on the bulging side, like the back of a spoon. Parallel rays spread out after reflection.", "k": ["cx"]}]},
    { t: "fbox", titlu: "of the focal length of a spherical mirror", f: `${q("Fo")} = ${fr(q("Rc"), "2")}`, q: ["Fo", "Rc"],
      forme: { Rc: `${q("Rc")} = 2${q("Fo")}` },
      nota: `For spherical mirrors the same formula as for lenses is used: ${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}, with magnification ${q("bmr")} = ${fr(q("fim"), q("dob"))}. For a convex mirror ${q("Fo")} < 0.` },
    { t: "ret", titlu: "The principal rays for spherical mirrors", h: "<p>1. A ray parallel to the principal optical axis is reflected through the focus (for a convex mirror its extension passes through the focus).</p><p>2. A ray through the focus is reflected parallel to the axis.</p><p>3. A ray through the centre of curvature goes back along the same path.</p><p>4. A ray falling on the vertex of the mirror is reflected symmetrically about the axis.</p>" },
    { t: "sim", nume: "oglinda" },
    { t: "ret", titlu: "Images formed by spherical mirrors", h: "<p>A <b>concave mirror</b> gives images like a converging lens: for d > 2F the image is real, inverted, diminished; for F < d < 2F, real, inverted, magnified; for d < F, virtual, upright, magnified (a make-up mirror).</p><p>A <b>convex mirror</b> always gives a virtual, upright and diminished image, but it covers a wide field of view. That is why it is used at crossroads, in shops and as a rear-view mirror.</p>" },
    {"t": "fig", "id": "foto-intersectie15", "foto": "img/t15-intersectie.webp", "alt": "A round convex mirror at the corner of a narrow street; a car and a cyclist can be seen in it", "cap": "A convex mirror at a blind corner (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 75.9, "y": 33.1, "t": "The convex mirror", "d": "It shows a much larger part of the street than a plane mirror of the same size.", "k": ["og"]}, {"x": 64.6, "y": 58.2, "t": "The image of the car", "d": "It is virtual, upright and reduced. Because it is small, the car seems farther away than it really is: be careful when crossing!", "k": ["im"]}, {"x": 42.4, "y": 52.9, "t": "The corner of the building", "d": "It blocks the view: without the mirror the driver would not see what is coming from around the corner.", "k": ["co"]}]},
    { t: "stop", q: "Where must the bulb be placed in a car headlight so that the light leaves in a parallel beam?",
      opt: ["At the focus of the concave mirror", "At the centre of curvature", "At the vertex of the mirror", "Anywhere in front of the mirror"], c: 0,
      ex: "The path of rays is reversible: rays leaving the focus are reflected parallel to the axis." },
    { t: "exemplu", enunt: "The radius of curvature of a concave mirror is 40&nbsp;cm. An object is 30&nbsp;cm from the mirror. Find the distance from the mirror to the image and the linear magnification.",
      seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: [`${q("Rc")} = 0.4&nbsp;m; ${q("dob")} = 0.3&nbsp;m`],
      pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 0.2&nbsp;m`, `${fr("1", q("fim"))} = ${fr("1", "0.2")} − ${fr("1", "0.3")} = 5 − 3.33 = 1.67&nbsp;m⁻¹, ${q("fim")} = 0.6&nbsp;m`, `${q("bmr")} = ${fr("0.6", "0.3")} = 2`], r: `${q("fim")} = 60&nbsp;cm; ${q("bmr")} = 2 (the image is real, inverted, magnified)` },
    { t: "ext", titlu: "For the curious", h: "The largest telescopes in the world use concave mirrors rather than lenses. Isaac Newton built the first reflecting telescope in 1668. The primary mirror of the James Webb Space Telescope is 6.5&nbsp;m across and is made of 18 gold-coated segments." },
    { t: "marimi", lista: ["Fo", "Rc", "dob", "fim", "bmr"] },
    { t: "concepte", lista: ["spherical mirror", "concave", "convex", "centre of curvature", "radius of curvature", "vertex of the mirror", "focus of the mirror"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The radius of curvature of a concave mirror is 30&nbsp;cm. What is its focal length?", opt: ["15&nbsp;cm", "30&nbsp;cm", "60&nbsp;cm", "7.5&nbsp;cm"], c: 0, ex: "F = R/2 = 15&nbsp;cm." },
    { id: "q2", tip: "af", text: "A convex mirror always gives a virtual, upright and diminished image.", c: true, ex: "True, wherever the object is." },
    { id: "q3", tip: "unic", text: "Where is the light source placed in a car headlight?", opt: ["At the focus of the concave mirror", "At the centre of curvature", "At the vertex of the mirror", "Behind the mirror"], c: 0, ex: "Rays leaving the focus are reflected parallel to the axis." },
    { id: "q4", tip: "af", text: "The focus of a convex mirror is real.", c: false, ex: "False. Only the extensions of the reflected rays pass through it, so it is virtual." },
    { id: "q5", tip: "unic", text: "Why are convex mirrors installed at crossroads with poor visibility?", opt: ["They have a wide field of view", "They magnify objects", "They give real images", "They gather light into a point"], c: 0, ex: "The image is diminished, but a large part of the street fits in the mirror." },
    { id: "q6", tip: "comp", text: "The focus of a concave mirror is 12&nbsp;cm from its vertex. The radius of curvature is ___ cm.", num: true, c: [24], ex: "R = 2F = 24&nbsp;cm." },
    { id: "q7", tip: "unic", text: "How is a ray through the centre of curvature of a concave mirror reflected?", opt: ["It goes back along the same path", "It passes through the focus", "It runs parallel to the axis", "It is reflected symmetrically about the axis"], c: 0, ex: "It falls on the mirror perpendicularly, so α = 0°." },
    { id: "q8", tip: "mult", text: "Where are concave mirrors used?", opt: ["in a car headlight", "in a reflecting telescope", "as a make-up mirror", "as a mirror at crossroads"], c: [0, 1, 2], ex: "Convex mirrors are used at crossroads." },
    { id: "q9", tip: "pot", text: "Match the incident ray with the reflected ray (concave mirror).", st: ["The ray parallel to the axis", "The ray through the focus", "The ray falling on the vertex of the mirror"], dr: ["is reflected parallel to the axis", "is reflected symmetrically about the axis", "is reflected through the focus"], c: [2, 0, 1], ex: "The path of rays is reversible." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The radius of curvature of a concave mirror is 50&nbsp;cm. Find the focal length. How far from the mirror must the object be placed for the image to be the same size as the object?",
      cer: [{ l: q("Fo"), u: "cm", v: 25 }, { l: q("dob"), u: "cm", v: 50 }], indiciu: "The image equals the object when d = 2F = R.",
      rez: { seDa: [`${q("Rc")} = 50&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 25&nbsp;cm`, `${q("dob")} = 2${q("Fo")} = ${q("Rc")} = 50&nbsp;cm`], r: `${q("Fo")} = 25&nbsp;cm; ${q("dob")} = 50&nbsp;cm` } },
    { id: "p2", nivel: 1, text: "An object is 30&nbsp;cm from a concave mirror with a focal length of 15&nbsp;cm. Find the distance from the mirror to the image and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 1 }], indiciu: "1/f = 1/F − 1/d.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "15")} − ${fr("1", "30")} = ${fr("1", "30")}&nbsp;cm⁻¹, ${q("fim")} = 30&nbsp;cm`, `${q("bmr")} = ${fr("30", "30")} = 1`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 1` } },
    { id: "p3", nivel: 2, text: "An object is 15&nbsp;cm from a concave mirror with a focal length of 10&nbsp;cm. Find the distance from the mirror to the image and the linear magnification. What kind of image is obtained?",
      cer: [{ l: q("fim"), u: "cm", v: 30 }, { l: q("bmr"), u: "", v: 2 }], indiciu: "The object is between F and 2F.",
      rez: { seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 15&nbsp;cm`], si: [`${q("Fo")} = 0.1&nbsp;m; ${q("dob")} = 0.15&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0.1")} − ${fr("1", "0.15")} = 10 − 6.67 = 3.33&nbsp;m⁻¹, ${q("fim")} = 0.3&nbsp;m`, `${q("bmr")} = ${fr("0.3", "0.15")} = 2`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 2; the image is real, inverted, magnified` } },
    { id: "p4", nivel: 2, text: "An object is 10&nbsp;cm from a concave mirror with a focal length of 20&nbsp;cm. Find the distance from the mirror to the image (with its sign) and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: -20 }, { l: q("bmr"), u: "", v: 2 }], indiciu: "The object is between the mirror and the focus.",
      rez: { seDa: [`${q("Fo")} = 20&nbsp;cm`, `${q("dob")} = 10&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "20")} − ${fr("1", "10")} = −${fr("1", "20")}&nbsp;cm⁻¹, ${q("fim")} = −20&nbsp;cm: the image is virtual, behind the mirror`, `${q("bmr")} = ${fr("20", "10")} = 2`], r: `${q("fim")} = −20&nbsp;cm; ${q("bmr")} = 2 (virtual, upright, magnified image)` } },
    { id: "p5", nivel: 2, text: "A convex mirror has a radius of curvature of 40&nbsp;cm. An object is 20&nbsp;cm from it. Find the distance from the mirror to the image (with its sign) and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: -10 }, { l: q("bmr"), u: "", v: 0.5 }], indiciu: "For a convex mirror F = −R/2.",
      rez: { seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 20&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("Fo")} = −${fr("40", "2")}&nbsp;cm = −20&nbsp;cm`, `${fr("1", q("fim"))} = −${fr("1", "20")} − ${fr("1", "20")} = −${fr("1", "10")}&nbsp;cm⁻¹, ${q("fim")} = −10&nbsp;cm`, `${q("bmr")} = ${fr("10", "20")} = 0.5`], r: `${q("fim")} = −10&nbsp;cm; ${q("bmr")} = 0.5 (virtual, upright, diminished image)` } },
    { id: "p6", nivel: 3, text: "A concave mirror forms, on a screen 2&nbsp;m away, an image of a bulb 4 times larger than the bulb. Find the distance from the bulb to the mirror, the focal length and the radius of curvature of the mirror.",
      cer: [{ l: q("dob"), u: "m", v: 0.5 }, { l: q("Fo"), u: "m", v: 0.4 }, { l: q("Rc"), u: "m", v: 0.8 }], indiciu: "d = f/β.",
      rez: { seDa: [`${q("fim")} = 2&nbsp;m`, `${q("bmr")} = 4`], si: ["the data are in SI units"], pasi: [`${q("dob")} = ${fr(q("fim"), q("bmr"))} = ${fr("2", "4")}&nbsp;m = 0.5&nbsp;m`, `${q("Fo")} = ${fr(`${q("dob")} · ${q("fim")}`, `${q("dob")} + ${q("fim")}`)} = ${fr("0.5 × 2", "2.5")}&nbsp;m = 0.4&nbsp;m`, `${q("Rc")} = 2${q("Fo")} = 0.8&nbsp;m`], r: `${q("dob")} = 0.5&nbsp;m; ${q("Fo")} = 0.4&nbsp;m; ${q("Rc")} = 0.8&nbsp;m` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "With the naked eye you can see neither the cells of a leaf nor the craters of the Moon. Optical instruments widen your sight: some magnify small objects, others bring distant objects closer, others keep the image. You will learn how the magnifying glass, the camera, the projector, the microscope and the telescope work.",
  invata: [
    { t: "def", titlu: "The magnifying glass", h: "<p>A <b>magnifying glass</b> is a converging lens with a short focal length, 1–10&nbsp;cm. The object is placed between the lens and its focus, and the eye sees through the lens a virtual, upright and magnified image.</p>" },
    { t: "fig", id: "lupa", cap: "The object AB is between the lens and its focus; the eye sees the virtual, upright and magnified image A₁B₁.",
      pts: [
        { x: 38.2, y: 48.3, t: "The object AB", d: "It is placed between the lens and its focus.", k: ["obj"] },
        { x: 65.3, y: 48.3, t: "The rays leaving the lens", d: "They spread apart and enter the eye.", k: ["r1", "r2"] },
        { x: 39.6, y: 24.8, t: "The extensions of the rays", d: "The eye follows the rays back in a straight line and sees the image where their extensions meet.", k: ["r1", "r2"] },
        { x: 25.7, y: 31, t: "The image A₁B₁", d: "It is virtual, upright and magnified. It is on the same side of the lens as the object.", k: ["img"] },
        { x: 87.5, y: 56.9, t: "The eye", d: "It looks through the lens from close up.", k: ["ochi"] }
      ] },
    {"t": "fig", "id": "foto-lupa16", "foto": "img/t16-lupa.webp", "alt": "A hand holds a magnifying glass over a leaf with a ladybird", "cap": "A ladybird seen through a magnifying glass (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 53.6, "y": 58.2, "t": "The image of the ladybird", "d": "It is virtual, upright and magnified. In reality the ladybird is only 5–8&nbsp;mm long.", "k": ["im"]}, {"x": 41.7, "y": 31.7, "t": "The lens", "d": "It is a converging lens. The leaf is closer to the lens than its focus.", "k": ["le"]}, {"x": 29.0, "y": 68.8, "t": "The leaf seen directly", "d": "Here the veins are seen at their usual size. Compare them with those seen through the lens.", "k": ["fr"]}]},
    { t: "sim", nume: "lentila" },
    { t: "fbox", titlu: "of the magnification of a magnifying glass", f: `${q("bmr")} = ${fr(d0, q("Fo"))}`, q: ["bmr", "Fo"],
      forme: { Fo: `${q("Fo")} = ${fr(d0, q("bmr"))}` },
      nota: `${d0} = 25&nbsp;cm is the distance of most distinct vision, the distance at which a normal eye sees details well without tiring. A magnifying glass with ${q("Fo")} = 5&nbsp;cm magnifies 25 : 5 = 5 times.` },
    { t: "p", h: "A <b>camera</b> has as its objective a converging lens (in fact a system of lenses) with a focal length of 30–60&nbsp;mm. Objects are much farther than 2F, so a real, inverted and diminished image forms on the sensor (or film). For the image to be sharp, the lens moves slightly relative to the sensor: this is focusing." },
    { t: "p", h: "A <b>projector</b> gives a real, inverted and greatly magnified image on the screen. The slide (or the small screen inside the projector) is placed between F and 2F of the objective upside down, so that the image on the screen is upright." },
    { t: "p", h: "A <b>microscope</b> has two systems of converging lenses. The <b>objective</b>, with a very short focal length, gives a real and magnified image of the small object. The <b>eyepiece</b> works like a magnifying glass and magnifies this image again. The magnification of the microscope equals the product of the magnifications of the objective and the eyepiece: β = β₁ · β₂. The <b>refracting telescope</b> has an objective with a long focal length, which gives a real image of very distant objects, and the eyepiece looks at it like a magnifying glass." },
    { t: "ret", titlu: "Optical instruments in brief", h: `<table class="tab"><thead><tr><th>Instrument</th><th>Position of the object</th><th>Image</th></tr></thead><tbody><tr><td>magnifying glass</td><td>d < F</td><td>virtual, upright, magnified</td></tr><tr><td>camera</td><td>d > 2F</td><td>real, inverted, diminished</td></tr><tr><td>projector</td><td>F < d < 2F</td><td>real, inverted, magnified</td></tr><tr><td>microscope</td><td>slightly beyond F of the objective</td><td>virtual, inverted, greatly magnified</td></tr></tbody></table>` },
    { t: "stop", q: "Why are slides put into a projector upside down?",
      opt: ["Because the objective gives an inverted image", "Because the image is virtual", "So that more light gets in", "Because the screen is concave"], c: 0,
      ex: "The real image given by a converging lens is inverted; by turning the slide upside down, the image on the screen appears upright." },
    { t: "exemplu", enunt: "The objective of a microscope magnifies 20 times, and the eyepiece has a focal length of 2.5&nbsp;cm. Find the magnification of the eyepiece and the magnification of the microscope.",
      seDa: [`${q("bmr")}<sub>1</sub> = 20`, `${q("Fo")}<sub>2</sub> = 2.5&nbsp;cm`, `${d0} = 25&nbsp;cm`], si: ["the result is a quantity without a unit"],
      pasi: [`${q("bmr")}<sub>2</sub> = ${fr(d0, `${q("Fo")}<sub>2</sub>`)} = ${fr("25&nbsp;cm", "2.5&nbsp;cm")} = 10`, `${q("bmr")} = ${q("bmr")}<sub>1</sub> · ${q("bmr")}<sub>2</sub> = 20 × 10 = 200`], r: "the eyepiece magnifies 10 times, the microscope 200 times" },
    { t: "ext", titlu: "For the curious", h: "The first microscopes with a single very small lens were made by the Dutchman Antonie van Leeuwenhoek in the 17th century. With them he saw bacteria and cells for the first time. In 1609 Galileo Galilei built a telescope and used it to discover four moons of Jupiter and the mountains on the Moon." },
    { t: "marimi", lista: ["Fo", "bmr", "Dop", "dob", "fim"] },
    { t: "concepte", lista: ["a magnifying glass", "camera", "projector", "microscope", "telescope", "objective", "eyepiece", "distance of most distinct vision"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What image does a magnifying glass give?", opt: ["Virtual, upright, magnified", "Real, inverted, magnified", "Real, inverted, diminished", "Virtual, upright, diminished"], c: 0, ex: "The object is between the lens and the focus." },
    { id: "q2", tip: "af", text: "In a camera the image on the sensor is real, inverted and diminished.", c: true, ex: "True: the objects are farther than 2F." },
    { id: "q3", tip: "unic", text: "Where is the slide placed in a projector?", opt: ["Between F and 2F", "Farther than 2F", "Between the lens and F", "At the focus"], c: 0, ex: "This gives a real and magnified image on the screen." },
    { id: "q4", tip: "comp", text: "A magnifying glass has a focal length of 5&nbsp;cm. It magnifies ___ times.", num: true, c: [5], ex: "β = 25&nbsp;cm : 5&nbsp;cm = 5." },
    { id: "q5", tip: "unic", text: "The eyepiece of a microscope works like:", opt: ["a magnifying glass", "a projector", "a plane mirror", "a prism"], c: 0, ex: "It magnifies the image given by the objective." },
    { id: "q6", tip: "af", text: "The objective of a telescope has a short focal length.", c: false, ex: "False. The objective of a telescope has a long focal length; the objective of a microscope has a short one." },
    { id: "q7", tip: "mult", text: "Tick the instruments that give a real image on a screen or a sensor.", opt: ["camera", "projector", "a magnifying glass", "plane mirror"], c: [0, 1], ex: "The magnifying glass and the plane mirror give virtual images." },
    { id: "q8", tip: "comp", text: "The objective of a microscope magnifies 40 times and the eyepiece 10 times. The microscope magnifies ___ times.", num: true, c: [400], ex: "β = 40 × 10 = 400." },
    { id: "q9", tip: "pot", text: "Match the instrument with the position of the object relative to the lens.", st: ["a magnifying glass", "camera", "projector"], dr: ["d > 2F", "d < F", "F < d < 2F"], c: [1, 0, 2], ex: "Compare with the table in topic 1.3." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The optical power of a magnifying glass is 10 dioptres. Find its focal length and magnification.",
      cer: [{ l: q("Fo"), u: "cm", v: 10 }, { l: q("bmr"), u: "", v: 2.5 }], indiciu: "F = 1/D, and β = 25&nbsp;cm / F.",
      rez: { seDa: [`${q("Dop")} = 10&nbsp;dioptres`, `${d0} = 25&nbsp;cm`], si: [`${d0} = 0.25&nbsp;m`], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "10")}&nbsp;m = 0.1&nbsp;m = 10&nbsp;cm`, `${q("bmr")} = ${fr(d0, q("Fo"))} = ${fr("25&nbsp;cm", "10&nbsp;cm")} = 2.5`], r: `${q("Fo")} = 10&nbsp;cm; ${q("bmr")} = 2.5` } },
    { id: "p2", nivel: 1, text: "The objective of a microscope magnifies 25 times and the eyepiece 16 times. How many times does the microscope magnify?",
      cer: [{ l: q("bmr"), u: "", v: 400 }], indiciu: "The magnifications are multiplied.",
      rez: { seDa: [`${q("bmr")}<sub>1</sub> = 25`, `${q("bmr")}<sub>2</sub> = 16`], si: ["dimensionless quantities"], pasi: [`${q("bmr")} = ${q("bmr")}<sub>1</sub> · ${q("bmr")}<sub>2</sub> = 25 × 16 = 400`], r: `${q("bmr")} = 400` } },
    { id: "p3", nivel: 2, text: "A camera with a 50&nbsp;mm lens photographs a person 1.8&nbsp;m tall standing 5&nbsp;m away. Find the distance from the lens to the sensor and the height of the person's image on the sensor.",
      cer: [{ l: q("fim"), u: "mm", v: 50.5, tol: 0.01 }, { l: q("Him"), u: "mm", v: 18.2, tol: 0.02 }], indiciu: "f = dF/(d − F), then H = h·f/d.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;mm`, `${q("dob")} = 5&nbsp;m`, `${q("hob")} = 1.8&nbsp;m`], si: [`${q("Fo")} = 0.05&nbsp;m`], pasi: [`${q("fim")} = ${fr(`${q("dob")} · ${q("Fo")}`, `${q("dob")} − ${q("Fo")}`)} = ${fr("5 × 0.05", "4.95")}&nbsp;m ≈ 0.0505&nbsp;m = 50.5&nbsp;mm`, `${q("bmr")} = ${fr("0.0505", "5")} ≈ 0.0101`, `${q("Him")} = ${q("bmr")} · ${q("hob")} ≈ 0.0101 × 1.8&nbsp;m ≈ 0.0182&nbsp;m = 18.2&nbsp;mm`], r: `${q("fim")} ≈ 50.5&nbsp;mm; ${q("Him")} ≈ 18.2&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "The objective of a projector has a focal length of 10&nbsp;cm. The slide is 10.5&nbsp;cm from the objective. How far away must the screen be placed and how many times is the image magnified?",
      cer: [{ l: q("fim"), u: "m", v: 2.1 }, { l: q("bmr"), u: "", v: 20 }], indiciu: "f = dF/(d − F).",
      rez: { seDa: [`${q("Fo")} = 10&nbsp;cm`, `${q("dob")} = 10.5&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("fim")} = ${fr("10.5 × 10", "10.5 − 10")}&nbsp;cm = ${fr("105", "0.5")}&nbsp;cm = 210&nbsp;cm = 2.1&nbsp;m`, `${q("bmr")} = ${fr("210", "10.5")} = 20`], r: `${q("fim")} = 2.1&nbsp;m; ${q("bmr")} = 20` } },
    { id: "p5", nivel: 2, text: "A magnifying glass has a focal length of 4&nbsp;cm. A stamp is 3&nbsp;cm from it. Find the distance from the lens to the image (with its sign) and the magnification.",
      cer: [{ l: q("fim"), u: "cm", v: -12 }, { l: q("bmr"), u: "", v: 4 }], indiciu: "The image is virtual, so f < 0.",
      rez: { seDa: [`${q("Fo")} = 4&nbsp;cm`, `${q("dob")} = 3&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "4")} − ${fr("1", "3")} = −${fr("1", "12")}&nbsp;cm⁻¹, ${q("fim")} = −12&nbsp;cm`, `${q("bmr")} = ${fr("12", "3")} = 4`], r: `${q("fim")} = −12&nbsp;cm; ${q("bmr")} = 4` } },
    { id: "p6", nivel: 3, text: "The objective of a microscope has a focal length of 4&nbsp;mm, and the specimen is 4.2&nbsp;mm from it. The eyepiece has a focal length of 2.5&nbsp;cm. Find the distance from the objective to the first image and the magnification of the microscope.",
      cer: [{ l: `${q("fim")}<sub>1</sub>`, u: "mm", v: 84 }, { l: q("bmr"), u: "", v: 200 }], indiciu: "Calculate β₁ = f₁/d₁ and β₂ = 25&nbsp;cm / F₂.",
      rez: { seDa: [`${q("Fo")}<sub>1</sub> = 4&nbsp;mm`, `${q("dob")}<sub>1</sub> = 4.2&nbsp;mm`, `${q("Fo")}<sub>2</sub> = 2.5&nbsp;cm`], si: ["the result can be given in mm and cm"], pasi: [`${q("fim")}<sub>1</sub> = ${fr("4.2 × 4", "4.2 − 4")}&nbsp;mm = ${fr("16.8", "0.2")}&nbsp;mm = 84&nbsp;mm`, `${q("bmr")}<sub>1</sub> = ${fr("84", "4.2")} = 20; ${q("bmr")}<sub>2</sub> = ${fr("25", "2.5")} = 10`, `${q("bmr")} = 20 × 10 = 200`], r: `${q("fim")}<sub>1</sub> = 84&nbsp;mm; ${q("bmr")} = 200` } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "Your eye is the most refined optical instrument, and you use it every moment. It changes its own optical power so that you see clearly both the book in your hand and the tree on the horizon. You will learn what parts the eye is made of, how the image forms on the retina and how glasses correct defects of vision.",
  invata: [
    { t: "p", h: "The eye is almost spherical, about 2.4&nbsp;cm across. Light passes through the cornea, the pupil and the lens and reaches the retina. The cornea and the lens refract light like a strong converging lens." },
    { t: "fig", id: "ochi", cap: "Cross-section of the eye: light rays are refracted in the cornea and the lens and form the image on the retina.",
      pts: [
        { x: 50, y: 13.3, t: "The sclera", d: "The tough white outer layer that protects the eye.", k: ["scl"] },
        { x: 31.3, y: 31.7, t: "The cornea", d: "The clear, bulging front part. It refracts light the most.", k: ["cornee"] },
        { x: 37.8, y: 25, t: "The iris and the pupil", d: "The iris is the coloured part of the eye. In its middle is the pupil, an opening that narrows in bright light and widens in the dark.", k: ["iris"] },
        { x: 40.6, y: 50, t: "The lens", d: "An elastic converging lens. It changes its curvature, and so its optical power.", k: ["cristalin"] },
        { x: 43.3, y: 18.3, t: "The ciliary muscles", d: "They squeeze or relax the lens and change its shape.", k: ["muschi"] },
        { x: 55.6, y: 66.7, t: "The vitreous body", d: "The clear, gel-like substance that fills the eye.", k: ["umoare"] },
        { x: 66.7, y: 30, t: "The retina", d: "The layer of light-sensitive cells. On it the real, inverted and diminished image of objects forms.", k: ["retina"] },
        { x: 75, y: 50, t: "The optic nerve", d: "It carries signals from the retina to the brain. The brain “turns” the image, so we see objects upright.", k: ["nerv"] }
      ] },
    {"t": "fig", "id": "foto-ochi17", "foto": "img/t17-ochi.webp", "alt": "A model of an eye cut in half on a metal stand", "cap": "A model of the eye, cut in half (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 47.6, "y": 81.0, "t": "The sclera", "d": "The tough white outer layer that protects the eye.", "k": ["scl"]}, {"x": 29.8, "y": 51.6, "t": "The cornea", "d": "The clear, bulging front part. It refracts light the most.", "k": ["cornee"]}, {"x": 34.4, "y": 39.7, "t": "The iris and the pupil", "d": "The iris is the coloured part of the eye. In its middle is the pupil, an opening that narrows in bright light and widens in the dark.", "k": ["iris"]}, {"x": 39.9, "y": 49.7, "t": "The lens", "d": "An elastic converging lens. It changes its curvature, and so its optical power.", "k": ["cristalin"]}, {"x": 38.4, "y": 28.3, "t": "The ciliary muscles", "d": "They squeeze or relax the lens and change its shape.", "k": ["muschi"]}, {"x": 55.1, "y": 39.7, "t": "The vitreous body", "d": "The clear, gel-like substance that fills the eye.", "k": ["umoare"]}, {"x": 65.8, "y": 34.7, "t": "The retina", "d": "The layer of light-sensitive cells. On it the real, inverted and diminished image of objects forms.", "k": ["retina"]}, {"x": 70.7, "y": 58.2, "t": "The optic nerve", "d": "It carries signals from the retina to the brain. The brain “turns” the image, so we see objects upright.", "k": ["nerv"]}]},
    { t: "def", titlu: "Accommodation", h: "<p><b>Accommodation</b> is the ability of the eye to see clearly objects at different distances by changing the curvature of the lens.</p><p>When we look far away, the ciliary muscles are relaxed and the lens is flatter. When we look close up, the lens becomes more bulging and its optical power increases.</p>" },
    { t: "p", h: "A normal eye sees very distant objects clearly without effort. The distance at which a normal eye reads and looks at details without tiring is the <b>distance of most distinct vision</b>, 25&nbsp;cm. The image on the retina is real, inverted and diminished." },
    { t: "sim", nume: "ochi" },
    { t: "fig", id: "defecte", cap: "Short-sightedness and long-sightedness and their correction with lenses, step by step. Use the arrows.", pasi: [
        { t: "A short-sighted eye: rays from a distant object meet <b>in front of the retina</b>, and a blurred spot forms on the retina.", on: ["ochiM", "razeM"], ascunde: ["corM", "ochiH", "razeH", "corH"] },
        { t: "Short-sightedness is corrected with a <b>diverging lens</b>: it spreads the rays a little, and the image forms on the retina.", on: ["corM"], ascunde: ["razeM", "ochiH", "razeH", "corH"] },
        { t: "A long-sighted eye: the rays meet <b>behind the retina</b>, so near objects look blurred.", on: ["ochiH", "razeH"], ascunde: ["corH", "ochiM", "razeM", "corM"] },
        { t: "Long-sightedness is corrected with a <b>converging lens</b>: it brings the rays together a little before the eye, and the image forms on the retina.", on: ["corH"], ascunde: ["razeH", "ochiM", "razeM", "corM"] }
      ] },
    {"t": "fig", "id": "foto-ochelari17", "foto": "img/t17-ochelari.webp", "alt": "Two pairs of glasses on an open book; the text is sharp only through the lenses", "cap": "Glasses with diverging lenses and glasses with converging lenses (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 15.8, "y": 42.3, "t": "Diverging lenses", "d": "They have a negative optical power and correct short-sightedness. Letters look slightly smaller through them.", "k": ["dv"]}, {"x": 62.1, "y": 42.3, "t": "Converging lenses", "d": "They have a positive optical power and correct long-sightedness. Letters look slightly larger through them.", "k": ["cv"]}, {"x": 26.8, "y": 23.8, "t": "The blurred text", "d": "This is what a person who needs glasses sees: the image is not formed exactly on the retina.", "k": ["ne"]}]},
    { t: "ret", titlu: "Defects of vision", h: "<p><b>Short-sightedness (myopia)</b>: a person sees well up close but blurred far away; the image of distant objects forms in front of the retina. It is corrected with diverging lenses (D < 0).</p><p><b>Long-sightedness (hyperopia)</b>: a person sees near objects blurred; their image forms behind the retina. It is corrected with converging lenses (D > 0). With age the lens becomes less elastic and a similar problem appears, called presbyopia.</p>" },
    { t: "stop", q: "A person's glasses have −3 dioptre lenses. What defect of vision does the person have?",
      opt: ["Short-sightedness", "Long-sightedness", "No defect at all", "It cannot be said"], c: 0,
      ex: "A negative optical power shows diverging lenses, which correct short-sightedness." },
    { t: "exemplu", enunt: "Grandad wears +2.5 dioptre glasses. What lenses are these and what is their focal length?",
      seDa: [`${q("Dop")} = +2.5&nbsp;dioptres`], si: ["the data are in SI units"],
      pasi: [`${q("Dop")} > 0, so the lenses are converging (they correct long-sightedness or presbyopia)`, `${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "2.5")}&nbsp;m = 0.4&nbsp;m`], r: `converging lenses; ${q("Fo")} = 0.4&nbsp;m` },
    { t: "ext", titlu: "For the curious", h: "When you work at a computer or read for a long time, the eye muscles stay tense. Doctors recommend the 20-20-20 rule: every 20 minutes, look for 20 seconds at an object about 6&nbsp;m away. Good lighting and short breaks keep your eyesight healthy." },
    { t: "marimi", lista: ["Dop", "Fo"] },
    { t: "concepte", lista: ["cornea", "pupil", "lens", "retina", "accommodation", "distance of most distinct vision", "short-sightedness", "long-sightedness"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Where does the image form in a healthy eye?", opt: ["On the retina", "On the cornea", "In the lens", "On the iris"], c: 0, ex: "The light-sensitive cells are on the retina." },
    { id: "q2", tip: "af", text: "The image on the retina is real, inverted and diminished.", c: true, ex: "True; the brain interprets it as upright." },
    { id: "q3", tip: "unic", text: "How does the eye accommodate?", opt: ["By changing the curvature of the lens", "By moving the retina", "By changing the colour of the iris", "By closing the eyelids"], c: 0, ex: "The ciliary muscles change the shape of the lens, and so its optical power." },
    { id: "q4", tip: "comp", text: "The distance of most distinct vision for a normal eye is ___ cm.", num: true, c: [25], ex: "25&nbsp;cm." },
    { id: "q5", tip: "unic", text: "Which lenses correct short-sightedness?", opt: ["Diverging", "Converging", "Flat", "Prismatic"], c: 0, ex: "A diverging lens moves the image from in front of the retina onto the retina." },
    { id: "q6", tip: "af", text: "With long-sightedness the image of near objects forms behind the retina.", c: true, ex: "True; that is why converging lenses are used." },
    { id: "q7", tip: "unic", text: "Which part of the eye controls the amount of light entering the eye?", opt: ["The iris, through the size of the pupil", "The lens", "The retina", "The optic nerve"], c: 0, ex: "In bright light the pupil narrows." },
    { id: "q8", tip: "mult", text: "Tick the parts of the eye that light passes through and is refracted in before reaching the retina.", opt: ["cornea", "lens", "vitreous body", "optic nerve"], c: [0, 1, 2], ex: "The optic nerve carries signals to the brain; light does not pass through it." },
    { id: "q9", tip: "pot", text: "Match the spectacle lenses with the right situation.", st: ["D = −2 dioptres", "D = +3 dioptres", "D = 0"], dr: ["glasses for long-sightedness", "sunglasses without dioptres", "glasses for short-sightedness"], c: [2, 0, 1], ex: "The sign of the optical power shows the type of lens." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The lenses of a student's glasses have an optical power of −2.5 dioptres. Find the focal length of the lenses (with its sign). What defect of vision does the student have?",
      cer: [{ l: q("Fo"), u: "m", v: -0.4 }], indiciu: "F = 1/D.",
      rez: { seDa: [`${q("Dop")} = −2.5&nbsp;dioptres`], si: ["the data are in SI units"], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "−2.5")}&nbsp;m = −0.4&nbsp;m`, "The lenses are diverging, so the student is short-sighted"], r: `${q("Fo")} = −0.4&nbsp;m; short-sightedness` } },
    { id: "p2", nivel: 1, text: "The focal length of the lenses of some glasses is 50&nbsp;cm, and the lenses are converging. Find the optical power.",
      cer: [{ l: q("Dop"), u: "dioptres", v: 2 }], indiciu: "Express the focal length in metres.",
      rez: { seDa: [`${q("Fo")} = 50&nbsp;cm`], si: [`${q("Fo")} = 0.5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0.5&nbsp;m")} = 2&nbsp;dioptres`], r: `${q("Dop")} = +2&nbsp;dioptres` } },
    { id: "p3", nivel: 2, text: "Take the eye to be a lens 2.4&nbsp;cm from the retina. Find the optical power of the eye when it looks at a very distant object and when it looks at an object 25&nbsp;cm away.",
      cer: [{ l: `${q("Dop")}<sub>1</sub>`, u: "dioptres", v: 41.7, tol: 0.01 }, { l: `${q("Dop")}<sub>2</sub>`, u: "dioptres", v: 45.7, tol: 0.01 }], indiciu: "The image always forms on the retina, so f = 2.4&nbsp;cm.",
      rez: { seDa: [`${q("fim")} = 2.4&nbsp;cm`, `${q("dob")}<sub>2</sub> = 25&nbsp;cm`], si: [`${q("fim")} = 0.024&nbsp;m; ${q("dob")}<sub>2</sub> = 0.25&nbsp;m`], pasi: [`A very distant object: ${fr("1", q("dob"))} ≈ 0, so ${q("Dop")}<sub>1</sub> = ${fr("1", q("fim"))} = ${fr("1", "0.024")} ≈ 41.7&nbsp;dioptres`, `${q("Dop")}<sub>2</sub> = ${fr("1", "0.25")} + ${fr("1", "0.024")} ≈ 4 + 41.7 = 45.7&nbsp;dioptres`], r: `${q("Dop")}<sub>1</sub> ≈ 41.7&nbsp;dioptres; ${q("Dop")}<sub>2</sub> ≈ 45.7&nbsp;dioptres` } },
    { id: "p4", nivel: 2, text: "A tree 6&nbsp;m tall is 30&nbsp;m from a person. Its image forms on the retina, 2.4&nbsp;cm from the lens. Find the height of the tree's image on the retina.",
      cer: [{ l: q("Him"), u: "mm", v: 4.8 }], indiciu: "β = f/d, and H = βh.",
      rez: { seDa: [`${q("hob")} = 6&nbsp;m`, `${q("dob")} = 30&nbsp;m`, `${q("fim")} = 2.4&nbsp;cm`], si: [`${q("fim")} = 0.024&nbsp;m`], pasi: [`${q("bmr")} = ${fr("0.024", "30")} = 0.0008`, `${q("Him")} = 0.0008 × 6&nbsp;m = 0.0048&nbsp;m = 4.8&nbsp;mm`], r: `${q("Him")} = 4.8&nbsp;mm` } },
    { id: "p5", nivel: 2, text: "A short-sighted person sees clearly only objects no farther than 50&nbsp;cm from the eye. What optical power must the lenses of their glasses have for them to see very distant objects clearly?",
      cer: [{ l: q("Dop"), u: "dioptres", v: -2 }], indiciu: "For a very distant object the lens must give a virtual image at 50&nbsp;cm: f = −0.5&nbsp;m.",
      rez: { seDa: [`${q("dob")} → very large`, `${q("fim")} = −50&nbsp;cm`], si: [`${q("fim")} = −0.5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))} ≈ 0 + ${fr("1", "−0.5")} = −2&nbsp;dioptres`], r: `${q("Dop")} = −2&nbsp;dioptres (diverging lenses)` } },
    { id: "p6", nivel: 3, text: "A long-sighted person sees clearly objects at least 50&nbsp;cm from the eye. What optical power must their glasses have for them to read a book held 25&nbsp;cm away?",
      cer: [{ l: q("Dop"), u: "dioptres", v: 2 }], indiciu: "The lens must give a virtual image of the book at 50&nbsp;cm: d = 0.25&nbsp;m, f = −0.5&nbsp;m.",
      rez: { seDa: [`${q("dob")} = 25&nbsp;cm`, `${q("fim")} = −50&nbsp;cm`], si: [`${q("dob")} = 0.25&nbsp;m; ${q("fim")} = −0.5&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))} = ${fr("1", "0.25")} + ${fr("1", "−0.5")} = 4 − 2 = 2&nbsp;dioptres`], r: `${q("Dop")} = +2&nbsp;dioptres (converging lenses)` } }
  ]
};

/* ===================== 1.8 ===================== */
T["1-8"] = {
  intro: "After rain a rainbow appears in the sky, and a diamond throws out coloured sparks. The white light of the Sun hides all the colours within it. You will learn how Newton separated them with a glass prism and why the colours are refracted differently.",
  invata: [
    { t: "p", h: "In 1666 Isaac Newton let a narrow beam of sunlight in through a hole in the shutter of a dark room and passed it through a glass prism. A coloured band appeared on the opposite wall: red, orange, yellow, green, blue, indigo and violet. This band is called the <b>spectrum</b> of white light." },
    { t: "def", titlu: "Dispersion of light", h: "<p><b>Dispersion of light</b> is the splitting of white light into colours as it passes through a transparent medium.</p><p>It happens because the refractive index of the substance is different for different colours: smallest for red light, largest for violet light.</p>" },
    { t: "fig", id: "prisma", cap: "The prism splits white light into a spectrum: red light is deviated the least and violet light the most.",
      pts: [
        { x: 20.8, y: 51.8, t: "White light", d: "A narrow beam of light from the Sun or a lamp.", k: ["alb"] },
        { x: 45.8, y: 71.4, t: "The glass prism", d: "Light is refracted at each face. Each colour is refracted at its own angle.", k: ["prisma"] },
        { x: 97.2, y: 57.1, t: "The spectrum on the screen", d: "The colours appear in the same order: red, orange, yellow, green, blue, indigo, violet.", k: ["spectru"] },
        { x: 86.1, y: 28.6, t: "Red light", d: "It has the smallest refractive index, so it is deviated the least and travels fastest in glass.", k: ["rosu"] },
        { x: 86.1, y: 87.5, t: "Violet light", d: "It has the largest refractive index, so it is deviated the most.", k: ["violet"] }
      ] },
    {"t": "fig", "id": "foto-prisma18", "foto": "img/t18-prisma.webp", "alt": "A glass prism splits a white beam into a fan of colours that falls on a screen", "cap": "A prism splits white light (illustrative image). Move the mouse over the numbers or tap them.", "pts": [{"x": 27.5, "y": 57.1, "t": "White light", "d": "A narrow beam falls on the first face of the prism.", "k": ["a"]}, {"x": 50.0, "y": 62.2, "t": "The prism", "d": "The light is refracted on entering and again on leaving. Each time it is bent towards the base of the prism.", "k": ["p"]}, {"x": 71.4, "y": 45.6, "t": "Red", "d": "It is bent the least: it has the smallest refractive index.", "k": ["r"]}, {"x": 71.4, "y": 67.5, "t": "Violet", "d": "It is bent the most: it has the largest refractive index.", "k": ["v"]}, {"x": 92.0, "y": 62.2, "t": "The screen", "d": "It shows the spectrum: red, orange, yellow, green, blue, indigo, violet. The angles in the photo are enlarged so that they can be seen better.", "k": ["e"]}]},
    { t: "sim", nume: "prisma" },
    { t: "ret", titlu: "What to remember", h: "<p>1. White light is made of light of different colours.</p><p>2. The refractive index of a substance increases from red light to violet light, so the speed of light in the substance decreases from red to violet.</p><p>3. Light of a single colour, called <b>monochromatic light</b>, is not split any further by a prism.</p><p>4. The colours of the spectrum, brought together by a second prism or a lens, give white light again.</p>" },
    { t: "stop", q: "Which colour of the spectrum is deviated least in a prism?",
      opt: ["Red", "Violet", "Green", "They are all deviated equally"], c: 0,
      ex: "Red light has the smallest refractive index in glass, so it is deviated the least." },
    { t: "p", h: `Colours differ in the frequency of oscillation in the wave, and so in wavelength ${q("lam")}: red light has λ ≈ 0.76&nbsp;μm, and violet light λ ≈ 0.38&nbsp;μm. A <b>rainbow</b> appears when sunlight is refracted, reflected inside raindrops and split into colours. You see it only when the Sun is behind you. An object has the colour of the light it reflects: a green leaf mostly reflects green light and absorbs the rest.` },
    {"t": "fig", "id": "foto-curcubeu", "foto": "img/t33-curcubeu.webp", "alt": "A complete rainbow over a green valley with a village, against dark clouds", "cap": "A rainbow: raindrops separate white sunlight into colours. Move the mouse over the numbers or tap them.", "pts": [{"x": 29.8, "y": 13.2, "t": "Red, 0.76&nbsp;μm", "d": "It is on the outer edge. It has the longest wavelength in visible light.", "k": ["ros"]}, {"x": 37.2, "y": 34.7, "t": "Violet, 0.38&nbsp;μm", "d": "It is on the inner edge. It has the shortest wavelength.", "k": ["vio"]}, {"x": 50, "y": 43.7, "t": "Raindrops", "d": "Each drop refracts the light and splits it into colours, like a prism. The Sun is behind the observer.", "k": ["nori"]}, {"x": 91.1, "y": 17.2, "t": "The second rainbow", "d": "It is fainter and its colours are in reverse order, because the light was reflected twice inside the drops.", "k": ["doi"]}]},
    { t: "exemplu", enunt: "The refractive index of a glass is 1.51 for red light and 1.55 for violet light. Find the speed of each light in this glass.",
      seDa: [`${q("nn")}<sub>r</sub> = 1.51`, `${q("nn")}<sub>v</sub> = 1.55`, `${q("c")} = ${C}`], si: ["the data are in SI units"],
      pasi: [`${q("vm")}<sub>r</sub> = ${fr(q("c"), `${q("nn")}<sub>r</sub>`)} = ${fr(`3${p10(8)}`, "1.51")}&nbsp;m/s ≈ ${s("1.99", 8, "m/s")}`, `${q("vm")}<sub>v</sub> = ${fr(`3${p10(8)}`, "1.55")}&nbsp;m/s ≈ ${s("1.94", 8, "m/s")}`], r: "red light travels faster in glass than violet light" },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Isaac Newton · Godfrey Kneller, 1689", titlu: "Isaac Newton (1643–1727)", h: "English physicist and mathematician. He showed that white light is made of colours and that a second prism can bring them back together. He explained the colours of bodies, built the first reflecting telescope and discovered the law of universal gravitation." },
    { t: "marimi", lista: ["nn", "vm", "c", "lam"] },
    { t: "concepte", lista: ["dispersion of light", "spectrum", "white light", "monochromatic light", "prism", "rainbow"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is dispersion of light?", opt: ["The splitting of white light into colours", "Reflection of light from a mirror", "Absorption of light", "Rectilinear propagation of light"], c: 0, ex: "Dispersion is the splitting of white light into a spectrum." },
    { id: "q2", tip: "af", text: "The refractive index of glass is the same for all colours.", c: false, ex: "False. It increases from red to violet; that is why dispersion occurs." },
    { id: "q3", tip: "unic", text: "Which colour is deviated most in a prism?", opt: ["Violet", "Red", "Green", "Yellow"], c: 0, ex: "Violet light has the largest refractive index." },
    { id: "q4", tip: "comp", text: "The spectrum of white light has ___ main colours.", num: true, c: [7], ex: "Red, orange, yellow, green, blue, indigo, violet." },
    { id: "q5", tip: "af", text: "Monochromatic light is not split by a prism.", c: true, ex: "True: it has only one colour." },
    { id: "q6", tip: "unic", text: "Who first split white light with a prism and explained the phenomenon?", opt: ["Isaac Newton", "Heinrich Hertz", "James Maxwell", "Galileo Galilei"], c: 0, ex: "Newton, in 1666." },
    { id: "q7", tip: "mult", text: "Tick the phenomena in which dispersion of light is observed.", opt: ["rainbow", "the play of colours of a diamond", "an echo", "the shadow of a tree"], c: [0, 1], ex: "An echo is about sound, and a shadow is about the rectilinear propagation of light." },
    { id: "q8", tip: "unic", text: "Which light travels fastest in glass?", opt: ["Red light", "Violet light", "Green light", "All at the same speed"], c: 0, ex: "Red light has the smallest refractive index, and 𝓋 = c/n." },
    { id: "q9", tip: "pot", text: "Match the light with how it behaves in a prism.", st: ["red light", "violet light", "white light"], dr: ["is split into a spectrum", "is deviated the least", "is deviated the most"], c: [1, 2, 0], ex: "The refractive index increases from red to violet." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The refractive index of a glass for red light is 1.51. Find the speed of red light in this glass.",
      cer: [{ l: q("vm"), u: U(8, "m/s"), v: 1.99, tol: 0.02 }], indiciu: "v = c/n.",
      rez: { seDa: [`${q("nn")} = 1.51`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.51")} ≈ ${s("1.99", 8, "m/s")}`], r: `${q("vm")} ≈ ${s("1.99", 8, "m/s")}` } },
    { id: "p2", nivel: 1, text: `The speed of violet light in water is ${s("2.24", 8, "m/s")}. Find the refractive index of water for violet light.`,
      cer: [{ l: q("nn"), u: "", v: 1.34, tol: 0.02 }], indiciu: "n = c/v.",
      rez: { seDa: [`${q("vm")} = ${s("2.24", 8, "m/s")}`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nn")} = ${fr(`3${p10(8)}`, `2.24${p10(8)}`)} ≈ 1.34`], r: `${q("nn")} ≈ 1.34` } },
    { id: "p3", nivel: 2, text: "The wavelength of red light in vacuum is 0.76&nbsp;μm, and that of violet light 0.38&nbsp;μm. Find their frequencies.",
      cer: [{ l: `${q("nu")}<sub>r</sub>`, u: U(14, "Hz"), v: 3.95, tol: 0.02 }, { l: `${q("nu")}<sub>v</sub>`, u: U(14, "Hz"), v: 7.89, tol: 0.02 }], indiciu: "ν = c/λ; 1&nbsp;μm = 10⁻⁶&nbsp;m.",
      rez: { seDa: [`${q("lam")}<sub>r</sub> = 0.76&nbsp;μm`, `${q("lam")}<sub>v</sub> = 0.38&nbsp;μm`], si: [`${q("lam")}<sub>r</sub> = ${s("7.6", -7, "m")}; ${q("lam")}<sub>v</sub> = ${s("3.8", -7, "m")}`], pasi: [`${q("nu")}<sub>r</sub> = ${fr(`3${p10(8)}`, `7.6${p10(-7)}`)}&nbsp;Hz ≈ ${s("3.95", 14, "Hz")}`, `${q("nu")}<sub>v</sub> = ${fr(`3${p10(8)}`, `3.8${p10(-7)}`)}&nbsp;Hz ≈ ${s("7.89", 14, "Hz")}`], r: `${s("3.95", 14, "Hz")} and ${s("7.89", 14, "Hz")}` } },
    { id: "p4", nivel: 2, text: "A narrow beam of white light falls from air onto a glass plate at an angle of 60°. The refractive index of the glass is 1.51 for red light and 1.55 for violet light. Find the angles of refraction. (sin 60° ≈ 0.866)",
      cer: [{ l: `${q("gr")}<sub>r</sub>`, u: "°", v: 35, tol: 0.01 }, { l: `${q("gr")}<sub>v</sub>`, u: "°", v: 34, tol: 0.01 }], indiciu: "sin γ = sin α / n for each colour.",
      rez: { seDa: [`${q("alf")} = 60°`, `${q("nn")}<sub>r</sub> = 1.51`, `${q("nn")}<sub>v</sub> = 1.55`], si: ["the angles are given in degrees"], pasi: [`${sin(q("gr"))}<sub>r</sub> = ${fr("0.866", "1.51")} ≈ 0.574, ${q("gr")}<sub>r</sub> ≈ 35.0°`, `${sin(q("gr"))}<sub>v</sub> = ${fr("0.866", "1.55")} ≈ 0.559, ${q("gr")}<sub>v</sub> ≈ 34.0°`], r: "≈ 35° for red and ≈ 34° for violet" } },
    { id: "p5", nivel: 2, text: "Find the critical angle of total internal reflection for red light (n = 1.51) and for violet light (n = 1.55) when going from glass into air.",
      cer: [{ l: `${q("a0")}<sub>r</sub>`, u: "°", v: 41.5, tol: 0.01 }, { l: `${q("a0")}<sub>v</sub>`, u: "°", v: 40.2, tol: 0.01 }], indiciu: "sin α₀ = 1/n.",
      rez: { seDa: [`${q("nn")}<sub>r</sub> = 1.51`, `${q("nn")}<sub>v</sub> = 1.55`], si: ["dimensionless quantities"], pasi: [`${sin(q("a0"))}<sub>r</sub> = ${fr("1", "1.51")} ≈ 0.662, ${q("a0")}<sub>r</sub> ≈ 41.5°`, `${sin(q("a0"))}<sub>v</sub> = ${fr("1", "1.55")} ≈ 0.645, ${q("a0")}<sub>v</sub> ≈ 40.2°`], r: "≈ 41.5° and ≈ 40.2°" } },
    { id: "p6", nivel: 3, text: "A pulse of white light travels 1&nbsp;m in a fibre made of the glass above (n = 1.51 for red, 1.55 for violet). How long does the red light take, and by how much does the violet light lag behind it?",
      cer: [{ l: `${q("t")}<sub>r</sub>`, u: U(-9, "s"), v: 5.03, tol: 0.02 }, { l: "Δ<i>t</i>", u: U(-10, "s"), v: 1.33, tol: 0.02 }], indiciu: "t = L/v = Ln/c.",
      rez: { seDa: [`<i>L</i> = 1&nbsp;m`, `${q("nn")}<sub>r</sub> = 1.51`, `${q("nn")}<sub>v</sub> = 1.55`], si: ["the data are in SI units"], pasi: [`${q("t")}<sub>r</sub> = ${fr(`<i>L</i> · ${q("nn")}<sub>r</sub>`, q("c"))} = ${fr("1 × 1.51", `3${p10(8)}`)}&nbsp;s ≈ ${s("5.03", -9, "s")}`, `Δ<i>t</i> = ${fr(`<i>L</i> (${q("nn")}<sub>v</sub> − ${q("nn")}<sub>r</sub>)`, q("c"))} = ${fr("1 × 0.04", `3${p10(8)}`)}&nbsp;s ≈ ${s("1.33", -10, "s")}`], r: `${q("t")}<sub>r</sub> ≈ ${s("5.03", -9, "s")}; Δ<i>t</i> ≈ ${s("1.33", -10, "s")}` } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Summary of chapter I",
  cartonase: [
    ["The laws of reflection", "The incident ray, the reflected ray and the normal lie in the same plane; β = α. Angles are measured from the normal."],
    ["The plane mirror", "The image is virtual, upright, the same size and symmetrical to the object with respect to the mirror."],
    ["The laws of refraction", `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)} = ${fr(v1, v2)}. Absolute index: ${q("nn")} = ${fr(q("c"), q("vm"))}.`],
    ["Total internal reflection", `It happens on going into an optically less dense medium, when α > α₀; ${sin(q("a0"))} = ${fr("1", q("nn"))}. Applications: optical fibre, the prisms in binoculars.`],
    ["Lenses", "Converging (thicker in the middle, real focus) and diverging (thinner in the middle, virtual focus). A ray through the optical centre does not change direction."],
    ["Optical power", `${q("Dop")} = ${fr("1", q("Fo"))}, in dioptres (m⁻¹). For diverging lenses D < 0. Lenses in contact: D = D₁ + D₂.`],
    ["The lens formula", `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}; ${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}. For a virtual image f < 0.`],
    ["Images of a converging lens", "d > 2F: real, inverted, diminished; F < d < 2F: real, inverted, magnified; d < F: virtual, upright, magnified."],
    ["Spherical mirrors", `${q("Fo")} = ${fr(q("Rc"), "2")}. A concave mirror gives images like a converging lens; a convex mirror always gives virtual, upright, diminished images.`],
    ["Optical instruments", `The magnifying glass (${q("bmr")} = 25&nbsp;cm / F), the camera, the projector, the microscope (β = β₁β₂) and the telescope.`],
    ["The eye", "The cornea and the lens form a real, inverted, diminished image on the retina. Accommodation: changing the curvature of the lens. Distance of most distinct vision: 25&nbsp;cm."],
    ["Defects of vision", "Short-sightedness: the image is in front of the retina, diverging lenses. Long-sightedness: the image is behind the retina, converging lenses."],
    ["Dispersion", "Splitting of white light into a spectrum: red, orange, yellow, green, blue, indigo, violet. The refractive index increases from red to violet."]
  ],
  formule: [
    ["The law of reflection", `${q("bet")} = ${q("alf")}`, "°"],
    ["The law of refraction", `${fr(sin(q("alf")), sin(q("gr")))} = ${q("n21")} = ${fr(n2, n1)}`, "–"],
    ["Absolute refractive index", `${q("nn")} = ${fr(q("c"), q("vm"))}`, "–"],
    ["Critical angle", `${sin(q("a0"))} = ${fr("1", q("nn"))}`, "°"],
    ["Optical power", `${q("Dop")} = ${fr("1", q("Fo"))}`, "dioptre (m⁻¹)"],
    ["Thin lens formula", `${fr("1", q("Fo"))} = ${fr("1", q("dob"))} + ${fr("1", q("fim"))}`, "m⁻¹"],
    ["Linear magnification", `${q("bmr")} = ${fr(q("Him"), q("hob"))} = ${fr(q("fim"), q("dob"))}`, "–"],
    ["Focal length of a mirror", `${q("Fo")} = ${fr(q("Rc"), "2")}`, "m"],
    ["Magnification of a magnifying glass", `${q("bmr")} = ${fr(d0, q("Fo"))}`, "–"]
  ],
  obiective: [
    "I can state the laws of reflection and construct the image of an object in a plane mirror.",
    "I can state the laws of refraction and calculate the angle of refraction, the refractive index and the speed of light in a medium.",
    "I can explain total internal reflection and calculate the critical angle.",
    "I can construct the image given by lenses and spherical mirrors using the principal rays.",
    "I can apply the thin lens formula and the linear magnification formula.",
    "I can calculate the optical power and recognise the type of lens by its sign.",
    "I can explain how the magnifying glass, the camera, the projector and the microscope work.",
    "I can describe the structure of the eye, accommodation and the correction of short-sightedness and long-sightedness.",
    "I can explain dispersion of light and how a rainbow forms."
  ],
  exemple: [
    { niv: "usor", text: "The angle of incidence of a ray on a plane mirror is 25°. Find the angle of reflection and the angle between the incident and reflected rays.",
      rez: { seDa: [`${q("alf")} = 25°`], si: ["the angles are given in degrees"], pasi: [`${q("bet")} = ${q("alf")} = 25°`, `angle between the rays: ${q("alf")} + ${q("bet")} = 50°`], r: `${q("bet")} = 25°; 50°` } },
    { niv: "usor", text: "The focal length of a converging lens is 25&nbsp;cm. Find its optical power.",
      rez: { seDa: [`${q("Fo")} = 25&nbsp;cm`], si: [`${q("Fo")} = 0.25&nbsp;m`], pasi: [`${q("Dop")} = ${fr("1", "0.25&nbsp;m")} = 4&nbsp;dioptres`], r: `${q("Dop")} = 4&nbsp;dioptres` } },
    { niv: "mediu", text: "A ray goes from air into glass (n = 1.5) at an angle of incidence of 30°. Find the angle of refraction and the speed of light in the glass.",
      rez: { seDa: [`${q("alf")} = 30°`, `${q("nn")} = 1.5`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${sin(q("gr"))} = ${fr("0.5", "1.5")} ≈ 0.333, ${q("gr")} ≈ 19.5°`, `${q("vm")} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.5")} = ${s("2", 8, "m/s")}`], r: `${q("gr")} ≈ 19.5°; ${q("vm")} = ${s("2", 8, "m/s")}` } },
    { niv: "mediu", text: "An object is 20&nbsp;cm from a converging lens with a focal length of 15&nbsp;cm. Find the distance from the lens to the image and the linear magnification. Describe the image.",
      rez: { seDa: [`${q("Fo")} = 15&nbsp;cm`, `${q("dob")} = 20&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${fr("1", q("fim"))} = ${fr("1", "15")} − ${fr("1", "20")} = ${fr("1", "60")}&nbsp;cm⁻¹, ${q("fim")} = 60&nbsp;cm`, `${q("bmr")} = ${fr("60", "20")} = 3`], r: `${q("fim")} = 60&nbsp;cm; ${q("bmr")} = 3; the image is real, inverted, magnified` } },
    { niv: "avansat", text: "The critical angle of total internal reflection for a transparent substance is 45°. Find its refractive index and the speed of light in it. (sin 45° ≈ 0.707)",
      rez: { seDa: [`${q("a0")} = 45°`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${q("nn")} = ${fr("1", sin(q("a0")))} = ${fr("1", "0.707")} ≈ 1.41`, `${q("vm")} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.41")} ≈ ${s("2.12", 8, "m/s")}`], r: `${q("nn")} ≈ 1.41; ${q("vm")} ≈ ${s("2.12", 8, "m/s")}` } },
    { niv: "avansat", text: "A lens gives on a screen an image of an object 5 times larger than the object. The distance between the object and the screen is 1.8&nbsp;m. Find the focal length and the optical power of the lens.",
      rez: { seDa: [`${q("dob")} + ${q("fim")} = 1.8&nbsp;m`, `${q("bmr")} = 5`], si: ["the data are in SI units"], pasi: [`${q("fim")} = 5${q("dob")}, so 6${q("dob")} = 1.8&nbsp;m, ${q("dob")} = 0.3&nbsp;m, ${q("fim")} = 1.5&nbsp;m`, `${q("Fo")} = ${fr("0.3 × 1.5", "1.8")}&nbsp;m = 0.25&nbsp;m`, `${q("Dop")} = ${fr("1", "0.25&nbsp;m")} = 4&nbsp;dioptres`], r: `${q("Fo")} = 0.25&nbsp;m; ${q("Dop")} = 4&nbsp;dioptres` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c1-evaluare"] = {
  tip: "evaluare", cap: "c1", titlu: "Summative assessment · Chapter I", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The angle of reflection equals the angle of ___ .", c: ["incidence"] },
        { text: "A lens that is thicker in the middle than at the edges is called a ___ lens.", c: ["converging", "convex", "convergent"] },
        { text: "The splitting of white light into colours is called ___ of light.", c: ["dispersion"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its unit of measurement.",
      st: [`Optical power ${q("Dop")}`, `Focal length ${q("Fo")}`, `Refractive index ${q("nn")}`, `Angle of incidence ${q("alf")}`], dr: ["m", "°", "dioptre", "dimensionless quantity"], c: [2, 0, 3, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The image of an object in a plane mirror is virtual.", c: true },
        { text: "Total internal reflection happens when light goes from air into water.", c: false },
        { text: "Short-sightedness is corrected with diverging lenses.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A ray goes from air into glass (n = 1.6) at an angle of incidence of 53°. Find the angle of refraction and the speed of light in the glass. (sin 53° ≈ 0.8)",
      cer: [{ l: q("gr"), u: "°", v: 30, p: 2 }, { l: q("vm"), u: U(8, "m/s"), v: 1.875, p: 1, tol: 0.02 }],
      rez: { seDa: [`${q("alf")} = 53°`, `${q("nn")} = 1.6`, `${q("c")} = ${C}`], si: ["the data are in SI units"], pasi: [`${sin(q("gr"))} = ${fr(sin(q("alf")), q("nn"))} = ${fr("0.8", "1.6")} = 0.5, ${q("gr")} = 30°`, `${q("vm")} = ${fr(q("c"), q("nn"))} = ${fr(`3${p10(8)}&nbsp;m/s`, "1.6")} ≈ ${s("1.88", 8, "m/s")}`], r: `${q("gr")} = 30°; ${q("vm")} ≈ ${s("1.88", 8, "m/s")}` } },
    { id: "e5", pct: 4, tip: "prob", text: "An object 2&nbsp;cm tall is 30&nbsp;cm from a converging lens with a focal length of 20&nbsp;cm. Find the distance from the lens to the image and the height of the image.",
      cer: [{ l: q("fim"), u: "cm", v: 60, p: 2 }, { l: q("Him"), u: "cm", v: 4, p: 2 }],
      rez: { seDa: [`${q("hob")} = 2&nbsp;cm`, `${q("dob")} = 30&nbsp;cm`, `${q("Fo")} = 20&nbsp;cm`], si: [`${q("dob")} = 0.3&nbsp;m; ${q("Fo")} = 0.2&nbsp;m`], pasi: [`${fr("1", q("fim"))} = ${fr("1", "0.2")} − ${fr("1", "0.3")} = 5 − 3.33 = 1.67&nbsp;m⁻¹, ${q("fim")} = 0.6&nbsp;m = 60&nbsp;cm`, `${q("bmr")} = ${fr("60", "30")} = 2; ${q("Him")} = 2 × 2&nbsp;cm = 4&nbsp;cm`], r: `${q("fim")} = 60&nbsp;cm; ${q("Him")} = 4&nbsp;cm` } },
    { id: "e6", pct: 4, tip: "prob", text: "The optical power of a magnifying glass is 20 dioptres. Find the focal length of the magnifying glass and the magnification it gives.",
      cer: [{ l: q("Fo"), u: "cm", v: 5, p: 2 }, { l: q("bmr"), u: "", v: 5, p: 2 }],
      rez: { seDa: [`${q("Dop")} = 20&nbsp;dioptres`, `${d0} = 25&nbsp;cm`], si: ["the data are in SI units"], pasi: [`${q("Fo")} = ${fr("1", q("Dop"))} = ${fr("1", "20")}&nbsp;m = 0.05&nbsp;m = 5&nbsp;cm`, `${q("bmr")} = ${fr(d0, q("Fo"))} = ${fr("25&nbsp;cm", "5&nbsp;cm")} = 5`], r: `${q("Fo")} = 5&nbsp;cm; ${q("bmr")} = 5` } },
    { id: "e7", pct: 4, tip: "prob", text: "The radius of curvature of a concave mirror is 40&nbsp;cm. An object is 60&nbsp;cm from the mirror. Find the distance from the mirror to the image and the linear magnification.",
      cer: [{ l: q("fim"), u: "cm", v: 30, p: 2 }, { l: q("bmr"), u: "", v: 0.5, p: 2 }],
      rez: { seDa: [`${q("Rc")} = 40&nbsp;cm`, `${q("dob")} = 60&nbsp;cm`], si: ["the answer may be given in cm"], pasi: [`${q("Fo")} = ${fr(q("Rc"), "2")} = 20&nbsp;cm`, `${fr("1", q("fim"))} = ${fr("1", "20")} − ${fr("1", "60")} = ${fr("2", "60")}&nbsp;cm⁻¹, ${q("fim")} = 30&nbsp;cm`, `${q("bmr")} = ${fr("30", "60")} = 0.5`], r: `${q("fim")} = 30&nbsp;cm; ${q("bmr")} = 0.5` } }
  ]
};
})();
