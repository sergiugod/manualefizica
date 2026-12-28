/* Capitolul IV. Fenomene electromagnetice. Efectul magnetic al curentului electric (clasa a VIII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Accelerația gravitațională: g = 10 N/kg (în problemele cu greutăți). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, Fa, G, n, I, l, m, g, U, Pw, eta, Pu, t, L] =
  ["Bm", "Fe", "Fa", "Gw", "ns", "Ie", "lc", "mc", "g", "Ue", "Pe", "etm", "Pu", "te", "Le"].map((k) => q(k));
const sub = (k, s, i) => q(k, `<i>${s}</i><sub>${i}</sub>`);
const g10 = "g = 10&nbsp;N/kg";

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "A magnet attracts nails, and a compass needle always turns towards the north. In 1820 it was discovered that a wire carrying an electric current also turns a magnetic needle. You will learn what a magnetic field is, how it is shown with field lines and how to find the direction of these lines around a conductor and a coil.",
  invata: [
    { t: "p", h: "Every magnet has two <b>poles</b>: the <b>north</b> pole (N) and the <b>south</b> pole (S). Like poles repel, and unlike poles attract. A compass needle is a small, light magnet that can turn freely: its north end points to the Earth's geographic north." },
    { t: "def", titlu: "Oersted's experiment", h: "<p>In 1820 the Danish physicist <b>Hans Christian Oersted</b> placed a wire above a magnetic needle, parallel to it. When a current flowed through the wire, the needle turned and settled almost perpendicular to the wire. When the direction of the current was reversed, the needle turned the opposite way. When the current was switched off, the needle returned to its original position.</p><p>Conclusion: <b>an electric current acts on a magnetic needle</b>, just like a magnet. This is the <b>magnetic effect of the electric current</b>.</p>" },
    { t: "fig", id: "oersted", cap: "Oersted's experiment seen from above: the wire is stretched above the magnetic needle. Tap the numbers.",
      pts: [
        { x: 6, y: 8, t: "No current", d: "The magnetic needle lies along the wire and points north, like any compass.", k: ["a1"] },
        { x: 40, y: 8, t: "Current in one direction", d: "The needle turns and settles almost perpendicular to the wire.", k: ["a2"] },
        { x: 73, y: 8, t: "Current in the opposite direction", d: "The needle turns the other way. The direction of the deflection depends on the direction of the current.", k: ["a3"] }
      ] },
    { t: "def", titlu: "The magnetic field", h: "<p>Around every magnet and every conductor carrying an electric current there is a <b>magnetic field</b>. It is a form of matter through which the magnetic action is passed on: the field acts on a magnetic needle, on iron objects and on other conductors carrying a current.</p><p>The magnetic field cannot be seen, but we can detect it by its action on a magnetic needle.</p>" },
    { t: "p", h: "If we sprinkle iron filings on a sheet of cardboard placed on a magnet and tap the cardboard gently with a finger, the filings become magnetised and line up in curved chains. The picture we get is called the <b>pattern</b> of the magnetic field. The lines along which the filings settle are the <b>magnetic field lines</b>." },
    { t: "def", titlu: "Magnetic field lines", h: "<p><b>Magnetic field lines</b> are imaginary lines to which a magnetic needle placed at any point is tangent. The direction of a line is the direction in which the north pole of the needle points.</p><p>Outside the magnet, the lines come out of the <b>N</b> pole and go into the <b>S</b> pole. Field lines are <b>closed</b> and never cross. Where the lines are closer together, the field is stronger.</p>" },
    { t: "fig", id: "spectru", cap: "The magnetic field lines of a bar magnet. Tap the numbers.",
      pts: [
        { x: 39, y: 50, t: "The north pole (N)", d: "The field lines come out of the north pole of the magnet.", k: ["pn"] },
        { x: 61, y: 50, t: "The south pole (S)", d: "The field lines go into the south pole of the magnet.", k: ["ps"] },
        { x: 46, y: 8, t: "A field line", d: "A closed line: it leaves N, goes round the magnet and enters S. The arrow shows its direction.", k: ["lin"] },
        { x: 42, y: 80, t: "The magnetic needle", d: "At any point the needle is tangent to the field line, and its north pole shows the direction of the line.", k: ["ac"] }
      ] },
    { t: "p", h: "The magnetic field at a point is described by a vector quantity called <b>magnetic induction</b> and written B. The magnetic induction vector is <b>tangent to the field line</b> at that point and has the direction of the field line. You will learn the unit of magnetic induction in topic 4.3." },
    { t: "def", titlu: "The magnetic field of a straight conductor", h: "<p>The magnetic field lines of a straight conductor carrying a current are <b>concentric circles</b> lying in planes perpendicular to the conductor, with their centre on the conductor. The farther from the conductor, the weaker the field.</p><p><b>The right-hand rule</b>: grip the conductor with your right hand so that the thumb points in the direction of the current. The other four curled fingers show the direction of the magnetic field lines.</p><p>The same rule can also be stated as the <b>corkscrew rule</b>: if a corkscrew moves forward in the direction of the current, its handle turns in the direction of the field lines.</p>" },
    { t: "fig", id: "firlinii", cap: "The field lines around a straight conductor. The sign ⊙ means a current towards us, ⊗ a current away from us. Tap the numbers.",
      pts: [
        { x: 10, y: 8, t: "Current towards us (⊙)", d: "Seen from our side, the field lines go anticlockwise.", k: ["c1"] },
        { x: 60, y: 8, t: "Current away from us (⊗)", d: "The field lines go clockwise.", k: ["c2"] },
        { x: 30, y: 86, t: "The magnetic needles", d: "Each needle is tangent to the circle it sits on, and its north pole (red) shows the direction of the line.", k: ["ace"] }
      ] },
    { t: "sim", nume: "oersted" },
    { t: "stop", q: "A current flows up a vertical conductor from bottom to top. Seen from above, which way do the magnetic field lines go?",
      opt: ["clockwise", "anticlockwise", "the lines are straight, parallel to the wire", "there is no magnetic field"], c: 1,
      ex: "The current comes towards the eye looking from above. With the thumb pointing up, the fingers of the right hand curl anticlockwise.",
      indiciu: "Use the right-hand rule: the thumb in the direction of the current." },
    { t: "p", h: "If we wind an insulated wire on a tube, we get a <b>coil</b>. Each loop of wire is called a <b>turn</b>. A long coil with closely packed turns is called a <b>solenoid</b>. The magnetic fields of the turns add up, so the field of the coil is much stronger than that of a single wire." },
    { t: "def", titlu: "The magnetic field of a coil", h: "<p>Inside the solenoid the field lines are almost <b>parallel</b> and equally spaced: the field is uniform. Outside, the field of the solenoid looks like that of a <b>bar magnet</b>: one end is the north pole, the other the south pole.</p><p>The poles of the coil are also found with the <b>right-hand rule</b>: grip the coil so that the four fingers show the direction of the current in the turns. The thumb then points to the <b>north</b> pole of the coil. If we reverse the current, the poles of the coil swap places.</p>" },
    { t: "fig", id: "solenoid", cap: "The magnetic field lines of a solenoid carrying a current. Tap the numbers.",
      pts: [
        { x: 44, y: 46, t: "Inside the solenoid", d: "The lines are parallel and equally spaced: the field is uniform and strongest.", k: ["int"] },
        { x: 78, y: 40, t: "The north pole of the coil", d: "The field lines come out of this end, as from the north pole of a magnet.", k: ["bn"] },
        { x: 22, y: 40, t: "The south pole of the coil", d: "The field lines enter the coil through this end.", k: ["bs"] },
        { x: 44, y: 86, t: "The direction of the current in the turns", d: "The arrows show the direction of the current. With the fingers of the right hand along it, the thumb points to the north pole.", k: ["cur"] }
      ] },
    { t: "sim", nume: "solenoid" },
    { t: "exemplu", enunt: "A solenoid lies horizontally. Seen from its right end, the current in the turns flows anticlockwise. Which end of the solenoid is the north pole? Which way does the needle of a compass placed to the right of the solenoid, on its axis, point?",
      seDa: ["the current, seen from the right: anticlockwise"], si: ["there are no quantities to convert"],
      pasi: ["The right-hand rule: the four fingers follow the current, which, seen from the right, goes anticlockwise. The thumb points towards us, that is, to the right.", "So the right end is the north pole: the lines come out of it to the right.", "The compass on the right sits on a line coming out of N, so its north pole points to the right, away from the solenoid. Its south pole is attracted by the north pole of the solenoid."],
      r: "The right end is the N pole; the north pole of the compass needle points to the right, away from the solenoid." },
    { t: "ist", imgs: [["img/savant-gilbert.webp", "William Gilbert"], ["img/savant-oersted.webp", "Hans Christian Oersted"]], titlu: "From history", h: "The English physician <b>William Gilbert</b> (1544 – 1603) was the first to study magnets scientifically. He showed that the Earth itself behaves like a huge magnet, which is why a compass needle lines up north–south. The link between electricity and magnetism was discovered only in 1820 by <b>Hans Christian Oersted</b> (1777 – 1851). A few months later the Frenchman <b>André-Marie Ampère</b> showed that a coil carrying a current behaves like a magnet." },
    { t: "ext", titlu: "For the curious", h: "The north end of a compass needle points to the geographic north. Since unlike poles attract, this means that the Earth's <b>magnetic south pole</b> lies near the geographic north pole. The magnetic poles do not match the geographic ones exactly and slowly move, by a few tens of kilometres a year." },
    { t: "exp", titlu: "Experiment at home", h: "You need a 4.5&nbsp;V battery, about 1&nbsp;m of insulated copper wire and a compass (or the compass on a phone). Stretch a straight part of the wire above the compass, along the needle. For one second touch the ends of the wire to the battery terminals and watch the needle. Then swap the ends. Do not keep the wire connected for long: the battery runs down quickly and the wire gets hot." },
    { t: "ret", titlu: "Remember", h: `<p>An electric current creates a magnetic field around it (Oersted's experiment). The magnetic field is shown with closed field lines; outside the magnet they come out of N and go into S.</p><p>The magnetic induction vector ${B} is tangent to the field line. Around a straight conductor the lines are circles; their direction is found with the right-hand rule.</p><p>A coil carrying a current has poles, like a magnet; the thumb of the right hand points to the north pole.</p>` },
    { t: "marimi", lista: ["Bm", "Ie"] },
    { t: "concepte", lista: ["magnetic effect of the electric current", "magnetic field", "magnetic field lines", "pattern of the magnetic field", "magnetic induction", "right-hand rule", "coil", "solenoid"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What did Oersted observe in his experiment of 1820?",
      opt: ["a magnet heats the wire", "a magnetic needle turns near a wire carrying a current", "a wire carrying a current attracts paper", "the current also passes through air"], c: 1,
      ex: "The magnetic needle is deflected when a current flows through the wire next to it: the current creates a magnetic field." },
    { id: "q2", tip: "af", text: "Outside a magnet, the magnetic field lines come out of the south pole and go into the north pole.", c: false,
      ex: "False. Outside the magnet the lines come out of the north pole (N) and go into the south pole (S)." },
    { id: "q3", tip: "comp", text: "A long coil with closely packed turns is called a ___.", c: ["solenoid", "a solenoid"], ex: "A long coil with closely packed turns is a solenoid." },
    { id: "q4", tip: "unic", text: "What shape are the magnetic field lines of a straight conductor carrying a current?",
      opt: ["straight lines parallel to the wire", "concentric circles around the wire", "spirals coming out of the wire", "they have no particular shape"], c: 1,
      ex: "The lines are concentric circles centred on the wire, in planes perpendicular to the wire." },
    { id: "q5", tip: "pot", text: "Match each term with its description.",
      st: ["magnetic field line", "pattern of the magnetic field", "magnetic induction"], dr: ["the picture formed by iron filings", "a vector quantity tangent to the field line", "a line to which the magnetic needle is tangent"], c: [2, 0, 1] },
    { id: "q6", tip: "af", text: "If we reverse the current in a coil, its poles swap places.", c: true,
      ex: "True: by the right-hand rule, the thumb now points to the other end of the coil." },
    { id: "q7", tip: "mult", text: "Tick the true statements about magnetic field lines.",
      opt: ["they are closed lines", "they do not cross", "where they are closer together, the field is stronger", "they can be seen with the naked eye around any wire"], c: [0, 1, 2],
      ex: "Field lines are imaginary: we see them only indirectly, with iron filings or magnetic needles." },
    { id: "q8", tip: "unic", text: "Two solenoids stand on the same axis, facing each other. In both, seen from the right, the current flows anticlockwise. What happens to them?",
      opt: ["they attract", "they repel", "they do not interact", "they turn relative to each other"], c: 0,
      ex: "Both have their north pole on the right. Facing each other are the N pole of the first and the S pole of the second: unlike poles, so the solenoids attract." },
    { id: "q9", tip: "unic", text: "How can you find out whether a direct current flows through a wire hidden in a wall?",
      opt: ["we look to see whether the wire glows", "we bring a compass close and watch whether the needle is deflected", "we touch the wall with a hand", "we bring a piece of paper close"], c: 1,
      ex: "The current creates a magnetic field around it, which turns the compass needle." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A coil has 200 turns, and the diameter of a turn is 2&nbsp;cm. How long is the wire of the coil? (The length of one turn is π·d, with π ≈ 3.14.)",
      cer: [{ l: l, u: "m", v: 12.56 }],
      indiciu: "Find the length of one turn, then multiply by the number of turns.",
      rez: { seDa: [`${n} = 200`, "d = 2&nbsp;cm"], si: ["d = 0.02&nbsp;m"], pasi: ["The length of one turn: l<sub>1</sub> = π · d = 3.14 × 0.02&nbsp;m = 0.0628&nbsp;m", `${l} = ${n} · l<sub>1</sub> = 200 × 0.0628&nbsp;m = 12.56&nbsp;m`], r: `${l} ≈ 12.6&nbsp;m` } },
    { id: "p2", nivel: 1, text: "A solenoid 12&nbsp;cm long is wound in a single layer, turn against turn, with insulated wire 0.4&nbsp;mm in diameter. How many turns does the solenoid have?",
      cer: [{ l: n, u: "turns", v: 300 }],
      indiciu: "Each turn takes up as much of the tube's length as the diameter of the wire.",
      rez: { seDa: ["length of the solenoid: 12&nbsp;cm", "diameter of the wire: 0.4&nbsp;mm"], si: ["12&nbsp;cm = 120&nbsp;mm (it is enough for both lengths to be in the same unit)"], pasi: [`${n} = ${fr("120&nbsp;mm", "0.4&nbsp;mm")} = 300`], r: `${n} = 300 turns` } },
    { id: "p3", nivel: 1, text: "A coil with a resistance of 15&nbsp;Ω is connected to a 4.5&nbsp;V battery. What is the current that creates the magnetic field of the coil?",
      cer: [{ l: I, u: "A", v: 0.3 }],
      indiciu: "Use Ohm's law: I = U : R.",
      rez: { seDa: [`${U} = 4.5&nbsp;V`, `${q("Re")} = 15&nbsp;Ω`], si: ["the data are in SI units"], pasi: [`${I} = ${fr(U, q("Re"))} = ${fr("4.5&nbsp;V", "15&nbsp;Ω")} = 0.3&nbsp;A`], r: `${I} = 0.3&nbsp;A` } },
    { id: "p4", nivel: 2, text: "The coil of a school electromagnet is made of 8&nbsp;m of constantan wire with a cross-sectional area of 0.2&nbsp;mm². The coil is connected to a voltage of 6&nbsp;V. Find the resistance of the coil and the current. (ρ = 5·10<sup>−7</sup>&nbsp;Ω·m)",
      cer: [{ l: q("Re"), u: "Ω", v: 20 }, { l: I, u: "A", v: 0.3 }],
      indiciu: "First work out R = ρ · l : S, then I = U : R.",
      rez: { seDa: [`${l} = 8&nbsp;m`, `${q("Sa")} = 0.2&nbsp;mm²`, `${q("rr")} = 5·10<sup>−7</sup>&nbsp;Ω·m`, `${U} = 6&nbsp;V`], si: [`${q("Sa")} = 0.2·10<sup>−6</sup>&nbsp;m² = 2·10<sup>−7</sup>&nbsp;m²`], pasi: [`${q("Re")} = ${q("rr")} · ${fr(l, q("Sa"))} = 5·10<sup>−7</sup>&nbsp;Ω·m × ${fr("8&nbsp;m", "2·10<sup>−7</sup>&nbsp;m²")} = 20&nbsp;Ω`, `${I} = ${fr(U, q("Re"))} = ${fr("6&nbsp;V", "20&nbsp;Ω")} = 0.3&nbsp;A`], r: `${q("Re")} = 20&nbsp;Ω; ${I} = 0.3&nbsp;A` } },
    { id: "p5", nivel: 2, text: "A coil with a turn diameter of 4&nbsp;cm is wound from 31.4&nbsp;m of wire. How many turns does the coil have? (π ≈ 3.14)",
      cer: [{ l: n, u: "turns", v: 250 }],
      indiciu: "The length of one turn is π · d. Divide the length of the wire by the length of one turn.",
      rez: { seDa: [`${l} = 31.4&nbsp;m`, "d = 4&nbsp;cm"], si: ["d = 0.04&nbsp;m"], pasi: ["l<sub>1</sub> = π · d = 3.14 × 0.04&nbsp;m = 0.1256&nbsp;m", `${n} = ${fr(l, "l<sub>1</sub>")} = ${fr("31.4&nbsp;m", "0.1256&nbsp;m")} = 250`], r: `${n} = 250 turns` } },
    { id: "p6", nivel: 3, text: "A coil has 500 turns 2&nbsp;cm in diameter, made of copper wire with a cross-sectional area of 0.2&nbsp;mm². The coil is connected to a voltage of 4&nbsp;V. Find the resistance of the coil and the current. (ρ<sub>copper</sub> = 1.7·10<sup>−8</sup>&nbsp;Ω·m, π ≈ 3.14)",
      cer: [{ l: q("Re"), u: "Ω", v: 2.669 }, { l: I, u: "A", v: 1.499 }],
      indiciu: "Find the length of the wire (500 turns), then the resistance R = ρ · l : S and, finally, the current.",
      rez: { seDa: [`${n} = 500`, "d = 2&nbsp;cm", `${q("Sa")} = 0.2&nbsp;mm²`, `${q("rr")} = 1.7·10<sup>−8</sup>&nbsp;Ω·m`, `${U} = 4&nbsp;V`], si: ["d = 0.02&nbsp;m", `${q("Sa")} = 2·10<sup>−7</sup>&nbsp;m²`], pasi: [`${l} = ${n} · π · d = 500 × 3.14 × 0.02&nbsp;m = 31.4&nbsp;m`, `${q("Re")} = ${q("rr")} · ${fr(l, q("Sa"))} = 1.7·10<sup>−8</sup>&nbsp;Ω·m × ${fr("31.4&nbsp;m", "2·10<sup>−7</sup>&nbsp;m²")} ≈ 2.67&nbsp;Ω`, `${I} = ${fr(U, q("Re"))} = ${fr("4&nbsp;V", "2.67&nbsp;Ω")} ≈ 1.5&nbsp;A`], r: `${q("Re")} ≈ 2.67&nbsp;Ω; ${I} ≈ 1.5&nbsp;A` } }
  ]
};
})();

/* ===================== 4.2 ===================== */
(() => {
const T = window.MANUAL.teme, IX = window.IX, q = IX.q, fr = IX.fr;
const [Fa, G, n, I, m, g, U, R, V, rho] = ["Fa", "Gw", "ns", "Ie", "mc", "g", "Ue", "Re", "V", "rho"].map((k) => q(k));
const g10 = "g = 10&nbsp;N/kg";
T["4-2"] = {
  intro: "At a scrapyard, a crane lifts a whole heap of metal pieces at once without any hooks, then lets them down at the press of a button. The secret is a magnet that can be switched on and off. You will learn what an electromagnet is, what its force depends on and where it is used.",
  invata: [
    { t: "p", h: "In the previous topic you learned that a coil carrying a current behaves like a magnet. Its magnetic field, however, is rather weak. It can be made many times stronger if an iron bar, called a <b>core</b>, is put inside the coil. In the field of the coil the core becomes magnetised, and its field adds to the field of the coil." },
    { t: "def", titlu: "The electromagnet", h: "<p>An <b>electromagnet</b> is a coil with an iron core through which an electric current flows.</p><p>When the current is on, the electromagnet attracts iron and steel objects. When the current is off, the soft iron core loses almost all its magnetism and the electromagnet stops attracting. The poles of the electromagnet are found, as for a coil, with the right-hand rule.</p>" },
    { t: "fig", id: "electromagnet", cap: "A horseshoe electromagnet. Tap the numbers.",
      pts: [
        { x: 44, y: 25, t: "The iron core", d: "A U-shaped bar of soft iron. In the field of the coils it becomes magnetised and makes the field much stronger.", k: ["miez"] },
        { x: 40, y: 50, t: "The coils", d: "Insulated wire wound on the arms of the core. The current flows through it.", k: ["bob"] },
        { x: 46, y: 79, t: "The armature", d: "The iron plate attracted by the electromagnet. It closes the path of the field lines between the two poles.", k: ["arm"] },
        { x: 90, y: 45, t: "The source and the switch", d: "They switch the current on and off, and so the action of the electromagnet.", k: ["src"] }
      ] },
    { t: "p", h: "Experiments show what the <b>pulling force</b> of an electromagnet depends on. With a rheostat we change the current, and with a tapped coil we choose how many turns are working. We count how many paper clips or nails the electromagnet can hold." },
    { t: "sim", nume: "electromagnet" },
    { t: "def", titlu: "What the pulling force depends on", h: "<p>The pulling force of an electromagnet is greater when:</p><p>1) the <b>current</b> in the coil is greater;</p><p>2) the <b>number of turns</b> of the coil is greater;</p><p>3) the core has a suitable shape: a <b>horseshoe</b> electromagnet, whose armature touches both poles, pulls much more strongly than a straight coil with a core.</p><p>Without an iron core, the same coil pulls tens or hundreds of times more weakly.</p>" },
    { t: "stop", q: "How can the pulling force of an electromagnet be increased without changing the core?",
      opt: ["reduce the current", "increase the current or the number of turns", "take out the iron core", "reverse the direction of the current"], c: 1,
      ex: "The force grows with the current and with the number of turns. Reversing the current only changes the poles, not the force.",
      indiciu: "Think about what adds up the magnetic fields of the turns." },
    { t: "p", h: "For an electromagnet to hold up a hanging object, the pulling force must be at least equal to the <b>weight</b> of the object, which is worked out with the formula below." },
    { t: "fbox", titlu: "weight", f: `${G} = ${m} · ${g}`, q: ["Gw", "mc", "g"],
      forme: { mc: `${m} = ${fr(G, g)}` },
      nota: "In problems take g = 10 N/kg. The electromagnet holds the object if F<sub>pull</sub> ≥ G." },
    { t: "exemplu", enunt: "The electromagnet of a crane lifts a steel block with a mass of 1.2&nbsp;t. What is the least pulling force the electromagnet must produce? (g = 10&nbsp;N/kg)",
      seDa: [`${m} = 1.2&nbsp;t`, g10], si: [`${m} = 1200&nbsp;kg`],
      pasi: [`The electromagnet holds the block if ${Fa} ≥ ${G}.`, `${G} = ${m} · ${g} = 1200&nbsp;kg × 10&nbsp;N/kg = 12&nbsp;000&nbsp;N`],
      r: `${Fa} ≥ 12&nbsp;000&nbsp;N = 12&nbsp;kN` },
    { t: "def", titlu: "Uses of electromagnets", h: "<p>An <b>electromagnetic crane</b> lifts scrap iron, metal sheets and steel bars without hooks or ropes.</p><p>An <b>electromagnetic relay</b> lets a small current switch a circuit with a large current on and off: the electromagnet pulls an armature that closes the contacts of the powerful circuit. This is how large motors are started from a distance.</p><p>Electromagnets are also found in the <b>electric bell</b>, in <b>loudspeakers</b> and headphones, in the <b>electromagnetic locks</b> of door intercoms and in separators that remove pieces of iron from ores and waste.</p>" },
    { t: "fig", id: "releu", cap: "The electromagnetic relay: a circuit with a small current controls a circuit with a large current. Tap the numbers.",
      pts: [
        { x: 4, y: 60, t: "The control circuit", d: "A small battery and a push button. The small current flows through the coil of the electromagnet.", k: ["cmd"] },
        { x: 40, y: 72, t: "The electromagnet", d: "When a current flows, it pulls the iron armature.", k: ["em"] },
        { x: 38, y: 28, t: "The armature with a spring", d: "Pulled by the electromagnet, it turns and presses the contacts. When the current stops, the spring pulls it back.", k: ["ar"] },
        { x: 80, y: 62, t: "The controlled circuit", d: "The powerful source and the motor. The large current flows only when the contacts are closed.", k: ["mot"] }
      ] },
    { t: "exemplu", enunt: "An electromagnet can produce a pulling force of at most 2.5&nbsp;kN. Can it lift a steel plate with a volume of 0.03&nbsp;m³? (ρ<sub>steel</sub> = 7800&nbsp;kg/m³, g = 10&nbsp;N/kg)",
      seDa: [`${Fa} = 2.5&nbsp;kN`, `${V} = 0.03&nbsp;m³`, `${rho} = 7800&nbsp;kg/m³`, g10], si: [`${Fa} = 2500&nbsp;N`],
      pasi: [`${m} = ${rho} · ${V} = 7800&nbsp;kg/m³ × 0.03&nbsp;m³ = 234&nbsp;kg`, `${G} = ${m} · ${g} = 234&nbsp;kg × 10&nbsp;N/kg = 2340&nbsp;N`, `${Fa} = 2500&nbsp;N > ${G} = 2340&nbsp;N`],
      r: "Yes, the electromagnet can lift the plate (2500 N > 2340 N)." },
    { t: "ist", imgs: [["img/savant-arago.webp", "François Arago"], ["img/savant-sturgeon.webp", "William Sturgeon"]], titlu: "From history", h: "In 1820 the Frenchman <b>François Arago</b> noticed that a coil carrying a current magnetises a steel needle placed inside it. The first electromagnet was built in 1825 by the Englishman <b>William Sturgeon</b>: an iron bar bent like a horseshoe, with a mass of about 200&nbsp;g, with 18 turns of copper wire wound on it. The electromagnet lifted a load almost 18 times its own mass. In 1831 the American <b>Joseph Henry</b>, who insulated the wire with silk and wound many layers of turns, built an electromagnet that lifted almost a tonne." },
    { t: "ext", titlu: "For the curious", h: "<b>Maglev</b> trains float about 1&nbsp;cm above the track, held up by powerful electromagnets, and reach over 400&nbsp;km/h because there is no friction with the rails. The magnetic <b>resonance</b> scanner in hospitals uses coils carrying very large currents: its field is tens of thousands of times stronger than the Earth's magnetic field." },
    { t: "exp", titlu: "Experiment at home", h: "Wind 30–40 turns of insulated wire on a large iron nail, leaving the ends free. For a few seconds connect the ends to a 4.5&nbsp;V battery and bring the nail near some paper clips. How many clips does it lift? Repeat with twice as many turns. Then unwind the wire and check whether a nail without a coil lifts any clips. Do not keep the battery connected for long." },
    { t: "ret", titlu: "Remember", h: `<p>An electromagnet is a coil with an iron core through which a current flows. It attracts iron objects only while the current flows.</p><p>The pulling force grows with the current and with the number of turns; a horseshoe electromagnet with an armature pulls most strongly.</p><p>An object is held if ${Fa} ≥ ${G}, where ${G} = ${m} · ${g}. Uses: the electromagnetic crane, the relay, the bell, the loudspeaker.</p>` },
    { t: "marimi", lista: ["Fa", "Gw", "ns", "Ie"] },
    { t: "concepte", lista: ["electromagnet", "iron core", "pulling force of the electromagnet", "electromagnetic crane", "electromagnetic relay"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is an electromagnet?",
      opt: ["a permanent steel magnet", "a coil with an iron core carrying a current", "a straight wire carrying a current", "a battery with two poles"], c: 1,
      ex: "An electromagnet is a coil with an iron core through which an electric current flows." },
    { id: "q2", tip: "af", text: "After the current is switched off, an electromagnet with a soft iron core keeps strongly attracting nails.", c: false,
      ex: "False. A soft iron core loses almost all its magnetism when the current is switched off." },
    { id: "q3", tip: "comp", text: "The iron plate attracted by the electromagnet is called the ___.", c: ["armature", "the armature"], ex: "The plate that is pulled is called the armature." },
    { id: "q4", tip: "mult", text: "Tick the ways that increase the pulling force of an electromagnet.",
      opt: ["increasing the current", "increasing the number of turns", "removing the iron core", "a horseshoe core with an armature on both poles"], c: [0, 1, 3],
      ex: "Without a core the force drops a lot. A larger current, more turns and a horseshoe core increase the force." },
    { id: "q5", tip: "pot", text: "Match each device with the role of the electromagnet in it.",
      st: ["the electromagnetic crane", "the relay", "the intercom lock"], dr: ["keeps the door shut while a current flows", "lifts scrap iron", "closes the contacts of a powerful circuit"], c: [1, 2, 0] },
    { id: "q6", tip: "af", text: "If we reverse the current in an electromagnet, it keeps attracting nails.", c: true,
      ex: "True. Only the poles of the electromagnet change; an iron nail is attracted by either pole." },
    { id: "q7", tip: "unic", text: "What is an electromagnetic relay used for?",
      opt: ["it increases the voltage of the source", "it lets a small current switch on a circuit with a large current", "it turns the current into light", "it measures the current"], c: 1,
      ex: "The small current in the relay coil pulls the armature, which closes the contacts of the circuit with the large current." },
    { id: "q8", tip: "comp", text: "An electromagnet holds a load of 50&nbsp;kg. The pulling force is at least ___ N. (g = 10&nbsp;N/kg)", num: true, c: [500],
      ex: "G = m·g = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N." },
    { id: "q9", tip: "unic", text: "Why is the core of an electromagnet made of soft iron and not of hardened steel?",
      opt: ["soft iron is cheaper", "soft iron loses its magnetism when the current is switched off", "steel does not become magnetised", "soft iron conducts the current better"], c: 1,
      ex: "Hardened steel stays magnetised, and the electromagnet would not let go of the load. Soft iron loses its magnetism when the current is switched off." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `An electromagnet holds up a hanging load with a mass of 25&nbsp;kg. What is the least pulling force the electromagnet produces? (${g10})`,
      cer: [{ l: Fa, u: "N", v: 250 }],
      indiciu: "The pulling force must be at least equal to the weight: G = m · g.",
      rez: { seDa: [`${m} = 25&nbsp;kg`, g10], si: ["the data are in SI units"], pasi: [`${Fa} = ${G} = ${m} · ${g} = 25&nbsp;kg × 10&nbsp;N/kg = 250&nbsp;N`], r: `${Fa} ≥ 250&nbsp;N` } },
    { id: "p2", nivel: 1, text: `The electromagnet of a crane can produce a pulling force of at most 15&nbsp;kN. What is the greatest mass of scrap iron it can lift? (${g10})`,
      cer: [{ l: m, u: "kg", v: 1500 }],
      indiciu: "Convert the force into newtons and use m = G : g.",
      rez: { seDa: [`${Fa} = 15&nbsp;kN`, g10], si: [`${Fa} = 15&nbsp;000&nbsp;N`], pasi: [`${m} = ${fr(G, g)} = ${fr("15&nbsp;000&nbsp;N", "10&nbsp;N/kg")} = 1500&nbsp;kg`], r: `${m} = 1500&nbsp;kg = 1.5&nbsp;t` } },
    { id: "p3", nivel: 1, text: "The coil of an electromagnet has a resistance of 12&nbsp;Ω and is connected to a voltage of 24&nbsp;V. What is the current in the coil?",
      cer: [{ l: I, u: "A", v: 2 }],
      indiciu: "Use Ohm's law.",
      rez: { seDa: [`${U} = 24&nbsp;V`, `${R} = 12&nbsp;Ω`], si: ["the data are in SI units"], pasi: [`${I} = ${fr(U, R)} = ${fr("24&nbsp;V", "12&nbsp;Ω")} = 2&nbsp;A`], r: `${I} = 2&nbsp;A` } },
    { id: "p4", nivel: 2, text: `The electromagnet of a crane can produce a pulling force of 25&nbsp;kN. How many steel plates of 120&nbsp;kg each can it lift at once? (${g10})`,
      cer: [{ l: "<i>N</i>", u: "plates", v: 20 }],
      indiciu: "Find the weight of one plate, then how many such weights fit into the force of the electromagnet. Round down.",
      rez: { seDa: [`${Fa} = 25&nbsp;kN`, "mass of one plate: 120&nbsp;kg", g10], si: [`${Fa} = 25&nbsp;000&nbsp;N`], pasi: [`Weight of one plate: ${G} = 120&nbsp;kg × 10&nbsp;N/kg = 1200&nbsp;N`, `${fr("25&nbsp;000&nbsp;N", "1200&nbsp;N")} ≈ 20.8, so at most 20 plates (the 21st can no longer be lifted)`], r: "20 plates" } },
    { id: "p5", nivel: 2, text: `An electromagnet must lift an iron block with a volume of 0.02&nbsp;m³. What is the least pulling force it must produce? (ρ<sub>iron</sub> = 7800&nbsp;kg/m³, ${g10})`,
      cer: [{ l: m, u: "kg", v: 156 }, { l: Fa, u: "N", v: 1560 }],
      indiciu: "The mass is found from the density: m = ρ · V. Then G = m · g.",
      rez: { seDa: [`${V} = 0.02&nbsp;m³`, `${rho} = 7800&nbsp;kg/m³`, g10], si: ["the data are in SI units"], pasi: [`${m} = ${rho} · ${V} = 7800&nbsp;kg/m³ × 0.02&nbsp;m³ = 156&nbsp;kg`, `${Fa} = ${G} = ${m} · ${g} = 156&nbsp;kg × 10&nbsp;N/kg = 1560&nbsp;N`], r: `${m} = 156&nbsp;kg; ${Fa} ≥ 1560&nbsp;N` } },
    { id: "p6", nivel: 3, text: `An electromagnet holds up a steel plate with a mass of 40&nbsp;kg. What greatest mass can still be hung from the plate if the greatest pulling force is 1.2&nbsp;kN? What charge passes through its coil in 5&nbsp;min if the current is 3&nbsp;A? (${g10})`,
      cer: [{ l: m, u: "kg", v: 80 }, { l: q("qe"), u: "C", v: 900 }],
      indiciu: "The total mass held is F : g; subtract the mass of the plate from it. Charge: q = I · t.",
      rez: { seDa: [`${Fa} = 1.2&nbsp;kN`, "mass of the plate: 40&nbsp;kg", `${I} = 3&nbsp;A`, `${q("te")} = 5&nbsp;min`, g10], si: [`${Fa} = 1200&nbsp;N`, `${q("te")} = 300&nbsp;s`], pasi: [`Total mass: ${fr("1200&nbsp;N", "10&nbsp;N/kg")} = 120&nbsp;kg`, `Mass that can still be hung: ${m} = 120&nbsp;kg − 40&nbsp;kg = 80&nbsp;kg`, `${q("qe")} = ${I} · ${q("te")} = 3&nbsp;A × 300&nbsp;s = 900&nbsp;C`], r: `${m} = 80&nbsp;kg; ${q("qe")} = 900&nbsp;C` } }
  ]
};
})();

/* ===================== 4.3 și 4.4 ===================== */
(() => {
const T = window.MANUAL.teme, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, I, l, U, Pw, Pu, eta, t, L, G, m, g, h] = ["Bm", "Fe", "Ie", "lc", "Ue", "Pe", "Pu", "etm", "te", "Le", "Gw", "mc", "g", "h"].map((k) => q(k));
const g10 = "g = 10&nbsp;N/kg";
const BIl = `${B} · ${I} · ${l}`;

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "A magnetic field acts on a magnetic needle. Does it also act on a wire carrying a current? If so, the wire should move, and that would be the way to the electric motor. You will learn what the electromagnetic force is, how to find its direction and how to work it out.",
  invata: [
    { t: "p", h: "Let us hang a piece of conductor on two thin threads, like a swing, between the poles of a horseshoe magnet. While no current flows through the conductor, it stays still. When we close the circuit, the conductor is <b>pushed</b> to one side, out from between the poles or deeper in. If we reverse the current or turn the magnet over, the conductor is pushed the opposite way." },
    { t: "def", titlu: "The electromagnetic force", h: "<p>The force with which a magnetic field acts on a conductor carrying an electric current is called the <b>electromagnetic force</b> (or the Ampère force).</p><p>The electromagnetic force is perpendicular both to the conductor and to the magnetic field lines. Its direction depends on the <b>direction of the current</b> and on the <b>direction of the field lines</b>. If the conductor lies along the field lines, the force is zero.</p>" },
    { t: "def", titlu: "The left-hand rule", h: "<p>Hold your left hand so that the magnetic field lines go into the palm and the four outstretched fingers point in the direction of the current. The thumb, held out at 90°, then shows the direction of the <b>electromagnetic force</b>.</p>" },
    { t: "fig", id: "manastanga", cap: "The conductor between the poles of a magnet, seen from the front. Tap the numbers.",
      pts: [
        { x: 15, y: 16, t: "The poles of the magnet", d: "The north pole is at the top, the south pole at the bottom. Between them the field lines go from top to bottom.", k: ["poli"] },
        { x: 44.5, y: 44, t: "The conductor", d: "The sign ⊙ shows that the wire is perpendicular to the page and the current comes towards us.", k: ["cond"] },
        { x: 74, y: 50, t: "The electromagnetic force", d: "The field pushes the conductor to the right: the force is perpendicular both to the wire and to the field lines.", k: ["forta"] }
      ] },
    { t: "sim", nume: "forta" },
    { t: "stop", q: "A magnetic field pushes a conductor carrying a current to the left. Which way will it be pushed if we reverse both the current and the poles of the magnet?",
      opt: ["to the left", "to the right", "upwards", "it is no longer pushed"], c: 0,
      ex: "Each change reverses the force. Two changes bring it back: the conductor is still pushed to the left.",
      indiciu: "Think about what one change does, then the second." },
    { t: "p", h: "Experiments show that, for a conductor perpendicular to the field lines, the electromagnetic force is directly proportional to the <b>current</b> and to the <b>length of the part of the conductor</b> in the field. The ratio F : (I · l) does not depend on the conductor, only on the magnetic field: it is the <b>magnitude of the magnetic induction</b>." },
    { t: "fbox", titlu: "the electromagnetic force", f: `${F} = ${BIl}`, q: ["Fe", "Bm", "Ie", "lc"],
      forme: { Bm: `${B} = ${fr(F, `${I} · ${l}`)}`, Ie: `${I} = ${fr(F, `${B} · ${l}`)}`, lc: `${l} = ${fr(F, `${B} · ${I}`)}` },
      nota: "The formula holds when the conductor is perpendicular to the field lines; l is the length of the conductor in the field." },
    { t: "def", titlu: "The unit of magnetic induction", h: `<p>From ${B} = ${fr(F, `${I} · ${l}`)} we get the SI unit of magnetic induction, the <b>tesla</b> (T):</p><p style="text-align:center">1&nbsp;T = ${fr("1&nbsp;N", "1&nbsp;A · 1&nbsp;m")}</p><p>The magnetic induction is 1&nbsp;T if a force of 1&nbsp;N acts on a conductor 1&nbsp;m long, perpendicular to the field lines and carrying a current of 1&nbsp;A. Submultiples are also used: 1&nbsp;mT = 0.001&nbsp;T and 1&nbsp;μT = 0.000&nbsp;001&nbsp;T.</p>` },
    { t: "exemplu", enunt: "A conductor 40&nbsp;cm long lies perpendicular to the lines of a magnetic field with an induction of 0.2&nbsp;T. A current of 5&nbsp;A flows through the conductor. With what force does the field act on the conductor?",
      seDa: [`${l} = 40&nbsp;cm`, `${B} = 0.2&nbsp;T`, `${I} = 5&nbsp;A`], si: [`${l} = 0.4&nbsp;m`],
      pasi: [`${F} = ${BIl} = 0.2&nbsp;T × 5&nbsp;A × 0.4&nbsp;m = 0.4&nbsp;N`], r: `${F} = 0.4&nbsp;N` },
    { t: "exemplu", enunt: "An electromagnetic force of 0.6&nbsp;N acts on a conductor in a magnetic field. What force will act if the induction of the field is halved and the current is tripled?",
      seDa: [`${F}<sub>1</sub> = 0.6&nbsp;N`, `${B}<sub>2</sub> = ${B}<sub>1</sub> : 2`, `${I}<sub>2</sub> = 3 · ${I}<sub>1</sub>`], si: ["there are no quantities to convert"],
      pasi: [`${F}<sub>2</sub> = ${B}<sub>2</sub> · ${I}<sub>2</sub> · ${l} = ${fr(`${B}<sub>1</sub>`, "2")} · 3${I}<sub>1</sub> · ${l} = ${fr("3", "2")} · ${F}<sub>1</sub>`, `${F}<sub>2</sub> = 1.5 × 0.6&nbsp;N = 0.9&nbsp;N`], r: `${F}<sub>2</sub> = 0.9&nbsp;N (1.5 times greater)` },
    { t: "ist", imgs: [["img/savant-ampere.webp", "André-Marie Ampère"], ["img/savant-tesla.webp", "Nikola Tesla"]], titlu: "From history", h: "After Oersted's discovery, the Frenchman <b>André-Marie Ampère</b> (1775 – 1836) studied how currents act on each other: two parallel wires with currents in the same direction attract, and with currents in opposite directions they repel. The unit of current is named after him. The unit of magnetic induction is named after the inventor <b>Nikola Tesla</b> (1856 – 1943), who created the alternating-current motor." },
    { t: "ext", titlu: "For the curious", h: "The Earth's magnetic field has an induction of about 50&nbsp;μT. A fridge magnet gives a few thousandths of a tesla, a strong neodymium magnet about 1&nbsp;T, and a hospital scanner 1.5 – 3&nbsp;T. The superconducting electromagnets of particle accelerators reach 8 – 10&nbsp;T." },
    { t: "exp", titlu: "Experiment at home", h: "You need a 1.5&nbsp;V battery, a flat neodymium magnet and bare copper wire. Stand the battery with its minus end on the magnet, then bend the wire into a frame that touches the plus end of the battery with one end and lightly touches the magnet with the other. The frame starts to turn: the electromagnetic force acts on the wire carrying the current. Do this experiment only with an adult, because the wire gets hot." },
    { t: "ret", titlu: "Remember", h: `<p>An electromagnetic force acts on a conductor carrying a current in a magnetic field. Its direction is found with the left-hand rule.</p><p>For a conductor perpendicular to the field lines: ${F} = ${BIl}.</p><p>Unit of magnetic induction: [B] = T (tesla); 1&nbsp;T = 1&nbsp;N : (A·m).</p>` },
    { t: "marimi", lista: ["Fe", "Bm", "Ie", "lc"] },
    { t: "concepte", lista: ["electromagnetic force", "left-hand rule", "magnetic induction", "tesla"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What happens to a conductor carrying a current placed between the poles of a magnet, perpendicular to the field lines?",
      opt: ["nothing happens", "the electromagnetic force pushes it", "it becomes magnetised and attracts the magnet", "the current in it stops"], c: 1,
      ex: "The electromagnetic force acts on the conductor, perpendicular to the wire and to the field lines." },
    { id: "q2", tip: "comp", text: "The SI unit of magnetic induction is called the ___.", c: ["tesla", "the tesla", "T"], ex: "[B] = T (tesla)." },
    { id: "q3", tip: "af", text: "If the conductor is parallel to the magnetic field lines, the electromagnetic force is zero.", c: true,
      ex: "True. The force appears only when the current crosses the field lines; it is greatest when the conductor is perpendicular to them." },
    { id: "q4", tip: "unic", text: "Which rule gives the direction of the electromagnetic force?",
      opt: ["right-hand rule", "left-hand rule", "the corkscrew rule", "the parallelogram rule"], c: 1,
      ex: "The direction of the electromagnetic force is found with the left-hand rule." },
    { id: "q5", tip: "pot", text: "Match each quantity with its SI unit.",
      st: ["electromagnetic force", "magnetic induction", "current", "length of the conductor"], dr: ["T", "m", "N", "A"], c: [2, 0, 3, 1] },
    { id: "q6", tip: "unic", text: "How does the electromagnetic force change if the current is doubled?",
      opt: ["it halves", "it does not change", "it doubles", "it becomes 4 times greater"], c: 2,
      ex: "F = B·I·l: the force is directly proportional to the current." },
    { id: "q7", tip: "comp", text: "1&nbsp;mT = ___ T.", num: true, c: [0.001], ex: "1&nbsp;mT = 0.001&nbsp;T." },
    { id: "q8", tip: "mult", text: "Tick the changes that reverse the direction of the electromagnetic force.",
      opt: ["reversing the current", "turning the magnet over (swapping the poles)", "increasing the current", "reversing the current and the poles at the same time"], c: [0, 1],
      ex: "A single reversal (of the current or the field) reverses the force. Both at once leave the force as it was." },
    { id: "q9", tip: "unic", text: "The north pole of the magnet is at the top, and the current in the conductor comes towards us (⊙). Which way is the conductor pushed?",
      opt: ["to the right", "to the left", "upwards", "downwards"], c: 0,
      ex: "The lines go from top to bottom and enter the left palm turned upwards; the fingers point towards us, and the thumb points to the right." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A conductor 10&nbsp;cm long carrying a current of 2&nbsp;A lies perpendicular to the lines of a magnetic field with an induction of 0.4&nbsp;T. What force acts on it?",
      cer: [{ l: F, u: "N", v: 0.08 }],
      indiciu: "Convert the length into metres and use F = B · I · l.",
      rez: { seDa: [`${l} = 10&nbsp;cm`, `${I} = 2&nbsp;A`, `${B} = 0.4&nbsp;T`], si: [`${l} = 0.1&nbsp;m`], pasi: [`${F} = ${BIl} = 0.4&nbsp;T × 2&nbsp;A × 0.1&nbsp;m = 0.08&nbsp;N`], r: `${F} = 0.08&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A conductor 20&nbsp;cm long, perpendicular to the lines and carrying a current of 4&nbsp;A, is in a magnetic field with an induction of 50&nbsp;mT. Find the electromagnetic force.",
      cer: [{ l: F, u: "N", v: 0.04 }],
      indiciu: "Convert mT into T and cm into m.",
      rez: { seDa: [`${B} = 50&nbsp;mT`, `${l} = 20&nbsp;cm`, `${I} = 4&nbsp;A`], si: [`${B} = 0.05&nbsp;T`, `${l} = 0.2&nbsp;m`], pasi: [`${F} = ${BIl} = 0.05&nbsp;T × 4&nbsp;A × 0.2&nbsp;m = 0.04&nbsp;N`], r: `${F} = 0.04&nbsp;N = 40&nbsp;mN` } },
    { id: "p3", nivel: 1, text: "A force of 0.15&nbsp;N acts on a conductor 25&nbsp;cm long, carrying a current of 3&nbsp;A and perpendicular to the field lines. Find the induction of the magnetic field.",
      cer: [{ l: B, u: "T", v: 0.2 }],
      indiciu: "B = F : (I · l).",
      rez: { seDa: [`${l} = 25&nbsp;cm`, `${I} = 3&nbsp;A`, `${F} = 0.15&nbsp;N`], si: [`${l} = 0.25&nbsp;m`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0.15&nbsp;N", "3&nbsp;A × 0.25&nbsp;m")} = 0.2&nbsp;T`], r: `${B} = 0.2&nbsp;T` } },
    { id: "p4", nivel: 2, text: "A conductor 8&nbsp;cm long lies perpendicular to the lines of a magnetic field with an induction of 0.25&nbsp;T. What current is needed for the electromagnetic force to be 40&nbsp;mN?",
      cer: [{ l: I, u: "A", v: 2 }],
      indiciu: "Convert mN into N and cm into m, then I = F : (B · l).",
      rez: { seDa: [`${l} = 8&nbsp;cm`, `${B} = 0.25&nbsp;T`, `${F} = 40&nbsp;mN`], si: [`${l} = 0.08&nbsp;m`, `${F} = 0.04&nbsp;N`], pasi: [`${I} = ${fr(F, `${B} · ${l}`)} = ${fr("0.04&nbsp;N", "0.25&nbsp;T × 0.08&nbsp;m")} = 2&nbsp;A`], r: `${I} = 2&nbsp;A` } },
    { id: "p5", nivel: 2, text: "A current of 6&nbsp;A flows through the conductor of a loudspeaker in a field with an induction of 0.5&nbsp;T. A force of 0.18&nbsp;N acts on the conductor. How long is the part of the conductor in the field?",
      cer: [{ l: l, u: "m", v: 0.06 }],
      indiciu: "l = F : (B · I).",
      rez: { seDa: [`${I} = 6&nbsp;A`, `${B} = 0.5&nbsp;T`, `${F} = 0.18&nbsp;N`], si: ["the data are in SI units"], pasi: [`${l} = ${fr(F, `${B} · ${I}`)} = ${fr("0.18&nbsp;N", "0.5&nbsp;T × 6&nbsp;A")} = 0.06&nbsp;m`], r: `${l} = 0.06&nbsp;m = 6&nbsp;cm` } },
    { id: "p6", nivel: 3, text: `A horizontal conductor with a mass of 5&nbsp;g and a length of 10&nbsp;cm hangs on two thin threads in a horizontal magnetic field with an induction of 0.25&nbsp;T, perpendicular to the conductor. What current is needed for the electromagnetic force, pointing upwards, to balance the weight of the conductor? (${g10})`,
      cer: [{ l: G, u: "N", v: 0.05 }, { l: I, u: "A", v: 2 }],
      indiciu: "Work out the weight of the conductor, then write the condition F = G.",
      rez: { seDa: [`${m} = 5&nbsp;g`, `${l} = 10&nbsp;cm`, `${B} = 0.25&nbsp;T`, g10], si: [`${m} = 0.005&nbsp;kg`, `${l} = 0.1&nbsp;m`], pasi: [`${G} = ${m} · ${g} = 0.005&nbsp;kg × 10&nbsp;N/kg = 0.05&nbsp;N`, `${F} = ${G}, so ${BIl} = ${G}`, `${I} = ${fr(G, `${B} · ${l}`)} = ${fr("0.05&nbsp;N", "0.25&nbsp;T × 0.1&nbsp;m")} = 2&nbsp;A`], r: `${G} = 0.05&nbsp;N; ${I} = 2&nbsp;A` } }
  ]
};

/* ===================== 4.4 ===================== */
T["4-4"] = {
  intro: "A fan, a washing machine, an electric scooter and a trolleybus have something in common: an electric motor turns inside them. You will learn how the electromagnetic force sets a frame carrying a current in motion, what the commutator is for and why electric motors are used so widely.",
  invata: [
    { t: "p", h: "Let us place a rectangular wire <b>frame</b> that can turn about an axis between the poles of a magnet. When a current flows through the frame, electromagnetic forces act on its two sides that are perpendicular to the field lines. The current flows through these sides in <b>opposite directions</b>, so the forces are also opposite: one pushes one side up, the other pushes the other side down. The frame starts to turn." },
    { t: "def", titlu: "How a frame carrying a current turns", h: "<p>The forces acting on the sides of the frame turn it until its plane is perpendicular to the field lines. In this position the forces only stretch the frame and no longer turn it: this is the <b>equilibrium position</b>.</p><p>The frame turns most strongly when its plane is parallel to the field lines, that is, when the magnetic field of the frame is perpendicular to the field of the magnet.</p>" },
    { t: "p", h: "For the turning to continue, the current in the frame must change direction after every half turn. Then the forces change direction too and push the frame further, in the same direction of rotation. This is the job of the <b>commutator</b>." },
    { t: "def", titlu: "The direct-current electric motor", h: "<p>An <b>electric motor</b> is a device that turns electrical energy into mechanical energy, using the action of a magnetic field on conductors carrying a current.</p><p>Its main parts are: the <b>stator</b>, the fixed part, which creates the magnetic field (a magnet or an electromagnet); the <b>rotor</b>, the part that turns, with the wire frames; the <b>commutator</b>, made of two insulated half-rings fixed on the rotor shaft; the <b>brushes</b>, two fixed contacts that slide on the commutator and bring the current from the source. The commutator reverses the current in the frame at every half turn.</p>" },
    { t: "fig", id: "motorElectric", cap: "A model of the direct-current electric motor. Tap the numbers.",
      pts: [
        { x: 4, y: 40, t: "The stator (the magnet)", d: "The fixed part: it creates the magnetic field, whose lines go from the N pole to the S pole.", k: ["stat"] },
        { x: 44, y: 8, t: "The rotor (the frame)", d: "The wire frame that turns in the field. Real motors have many frames wound on an iron core.", k: ["rot"] },
        { x: 32, y: 60, t: "The electromagnetic forces", d: "Forces in opposite directions act on the sides of the frame and turn it.", k: ["for"] },
        { x: 44, y: 64, t: "The commutator", d: "Two half-rings on the shaft. At every half turn it reverses the current in the frame.", k: ["col"] },
        { x: 66, y: 78, t: "The brushes", d: "Fixed contacts that press on the commutator and bring the current from the source.", k: ["per"] }
      ] },
    { t: "sim", nume: "motorElectric" },
    { t: "stop", q: "What would happen if a direct-current motor had no commutator and the ends of the frame were connected straight to the source?",
      opt: ["it would turn faster", "the frame would stop in the equilibrium position after a few swings", "it would turn the other way", "it would work the same"], c: 1,
      ex: "Without a commutator, after half a turn the forces would start turning the frame back. The frame would swing a little and stop in the equilibrium position.",
      indiciu: "Think about what the forces do after the frame passes the equilibrium position." },
    { t: "p", h: "The speed of the motor can be controlled: it increases when the <b>current</b> is increased (for example, with a rheostat) and when the magnetic field of the stator is stronger. The direction of rotation changes if the current or the poles of the magnet are reversed." },
    { t: "def", titlu: "Advantages of electric motors", h: "<p>Electric motors do not burn fuel and do not pollute the air where they work. They start at once, are quiet, are built in any power, from fractions of a watt (clocks, phones) to thousands of kilowatts (locomotives), and have a high <b>efficiency</b>, 80 – 95&nbsp;%, much higher than heat engines.</p>" },
    { t: "fbox", titlu: "the efficiency of the motor", f: `${eta} = ${fr(Pu, Pw)}`, q: ["etm", "Pu", "Pe"],
      forme: { Pu: `${Pu} = ${eta} · ${Pw}`, Pe: `${Pw} = ${fr(Pu, eta)}` },
      nota: `The power taken in by the motor is ${Pw} = ${U} · ${I}. Efficiency is often written as a percentage: η = 0.9 means 90&nbsp;%.` },
    { t: "exemplu", enunt: "The motor of a washing machine is connected to a voltage of 220&nbsp;V, and the current is 2&nbsp;A. The useful power of the motor is 374&nbsp;W. Find the power taken in and the efficiency of the motor.",
      seDa: [`${U} = 220&nbsp;V`, `${I} = 2&nbsp;A`, `${Pu} = 374&nbsp;W`], si: ["the data are in SI units"],
      pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 2&nbsp;A = 440&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("374&nbsp;W", "440&nbsp;W")} = 0.85`], r: `${Pw} = 440&nbsp;W; ${eta} = 0.85 = 85&nbsp;%` },
    { t: "ist", imgs: [["img/savant-faraday.webp", "Michael Faraday"], ["img/savant-jacobi.webp", "Boris Jacobi"]], titlu: "From history", h: "In 1821 <b>Michael Faraday</b> showed that a conductor carrying a current can turn around a magnet. The first practical electric motor was built in 1834 by <b>Boris Jacobi</b>; in 1838 one of his motors drove a boat with 12 passengers on the river Neva. In 1837 the American <b>Thomas Davenport</b> received the first patent for an electric motor. In 1886 <b>Frank Sprague</b> built a direct-current motor that kept its speed under any load and laid the foundations of the electric tram." },
    { t: "ext", titlu: "For the curious", h: "The rotor of a real motor has many frames laid in slots of an iron core, and the commutator has as many pairs of segments. So at any moment there is a frame that the forces turn strongly, and the motor turns smoothly. In modern “brushless” motors the commutator is replaced by an electronic circuit that reverses the current by itself." },
    { t: "exp", titlu: "Experiment at home", h: "Look around your home for appliances with an electric motor: the fan, the hair dryer, the mixer, the vacuum cleaner, the washing machine, toys. For each, write down the power on the label and what mechanical work the motor does. Which appliance has the most powerful motor?" },
    { t: "ret", titlu: "Remember", h: `<p>A frame carrying a current in a magnetic field turns under the electromagnetic forces. The commutator reverses the current at every half turn.</p><p>The electric motor turns electrical energy into mechanical energy. Parts: the stator, the rotor, the commutator, the brushes.</p><p>${Pw} = ${U} · ${I}; ${eta} = ${fr(Pu, Pw)}. Electric motors have a high efficiency, 80 – 95&nbsp;%.</p>` },
    { t: "marimi", lista: ["Fe", "Pe", "Pu", "etm"] },
    { t: "concepte", lista: ["electric motor", "stator", "rotor", "commutator", "brushes", "efficiency of the motor"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What energy change takes place in an electric motor?",
      opt: ["mechanical energy into electrical energy", "electrical energy into mechanical energy", "thermal energy into electrical energy", "light energy into mechanical energy"], c: 1,
      ex: "The electric motor turns electrical energy into mechanical energy." },
    { id: "q2", tip: "comp", text: "The fixed part of an electric motor, which creates the magnetic field, is called the ___.", c: ["stator", "the stator"], ex: "The fixed part is the stator, the part that turns is the rotor." },
    { id: "q3", tip: "unic", text: "What does the commutator do?",
      opt: ["it increases the voltage", "it reverses the current in the frame at every half turn", "it cools the motor", "it creates the magnetic field"], c: 1,
      ex: "The commutator reverses the current in the frame so that the forces always turn the frame the same way." },
    { id: "q4", tip: "af", text: "Forces in the same direction act on the two sides of the frame that are perpendicular to the field lines.", c: false,
      ex: "False. The current flows through the sides in opposite directions, so the forces are opposite too and turn the frame." },
    { id: "q5", tip: "pot", text: "Match each part of the motor with its role.",
      st: ["rotor", "brushes", "stator"], dr: ["it creates the magnetic field", "turns in the field", "bring the current to the commutator"], c: [1, 2, 0] },
    { id: "q6", tip: "mult", text: "Tick the ways to reverse the direction of rotation of a direct-current motor.",
      opt: ["reversing the current", "swapping the poles of the magnet", "increasing the voltage", "reversing the current and the poles at the same time"], c: [0, 1],
      ex: "A single reversal changes the direction of the forces. Two reversals at once leave the rotation in the same direction." },
    { id: "q7", tip: "af", text: "Electric motors usually have a higher efficiency than heat engines.", c: true,
      ex: "True: 80 – 95&nbsp;% for electric motors compared with 25 – 40&nbsp;% for heat engines." },
    { id: "q8", tip: "comp", text: "A motor takes in 500&nbsp;W and gives a useful power of 450&nbsp;W. Its efficiency is ___ %.", num: true, c: [90], ex: "η = 450&nbsp;W : 500&nbsp;W = 0.9 = 90&nbsp;%." },
    { id: "q9", tip: "unic", text: "How can the speed of a toy motor be increased?",
      opt: ["reduce the current", "increase the current", "remove the commutator", "turn the battery round"], c: 1,
      ex: "The electromagnetic forces grow with the current, and the motor turns faster. Turning the battery round only changes the direction of rotation." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A side of a frame, 5&nbsp;cm long, lies perpendicular to the lines of a magnetic field with an induction of 0.2&nbsp;T. A current of 3&nbsp;A flows through the frame. What force acts on that side?",
      cer: [{ l: F, u: "N", v: 0.03 }],
      indiciu: "F = B · I · l, with l in metres.",
      rez: { seDa: [`${l} = 5&nbsp;cm`, `${B} = 0.2&nbsp;T`, `${I} = 3&nbsp;A`], si: [`${l} = 0.05&nbsp;m`], pasi: [`${F} = ${BIl} = 0.2&nbsp;T × 3&nbsp;A × 0.05&nbsp;m = 0.03&nbsp;N`], r: `${F} = 0.03&nbsp;N` } },
    { id: "p2", nivel: 1, text: "The motor of a cordless drill works at a voltage of 12&nbsp;V, and the current through it is 2&nbsp;A. What power does the motor take in?",
      cer: [{ l: Pw, u: "W", v: 24 }],
      indiciu: "P = U · I.",
      rez: { seDa: [`${U} = 12&nbsp;V`, `${I} = 2&nbsp;A`], si: ["the data are in SI units"], pasi: [`${Pw} = ${U} · ${I} = 12&nbsp;V × 2&nbsp;A = 24&nbsp;W`], r: `${Pw} = 24&nbsp;W` } },
    { id: "p3", nivel: 1, text: "An electric motor with a power of 1.2&nbsp;kW runs for 10&nbsp;min. How much work does the electric current do in the motor?",
      cer: [{ l: L, u: "J", v: 720000 }],
      indiciu: "Convert the power into watts and the time into seconds, then L = P · t.",
      rez: { seDa: [`${Pw} = 1.2&nbsp;kW`, `${t} = 10&nbsp;min`], si: [`${Pw} = 1200&nbsp;W`, `${t} = 600&nbsp;s`], pasi: [`${L} = ${Pw} · ${t} = 1200&nbsp;W × 600&nbsp;s = 720&nbsp;000&nbsp;J`], r: `${L} = 720&nbsp;000&nbsp;J = 720&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "The motor of a vacuum cleaner is connected to a voltage of 220&nbsp;V, and the current through it is 5&nbsp;A. The useful power of the motor is 990&nbsp;W. Find the efficiency of the motor as a percentage.",
      cer: [{ l: eta, u: "%", v: 90 }],
      indiciu: "First work out the power taken in, P = U · I, then η = Pu : P.",
      rez: { seDa: [`${U} = 220&nbsp;V`, `${I} = 5&nbsp;A`, `${Pu} = 990&nbsp;W`], si: ["the data are in SI units"], pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 5&nbsp;A = 1100&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("990&nbsp;W", "1100&nbsp;W")} = 0.9 = 90&nbsp;%`], r: `${eta} = 90&nbsp;%` } },
    { id: "p5", nivel: 2, text: "The motor of a toy car works at 4.5&nbsp;V and takes a current of 0.4&nbsp;A. Its efficiency is 75&nbsp;%. Find the power taken in and the useful power.",
      cer: [{ l: Pw, u: "W", v: 1.8 }, { l: Pu, u: "W", v: 1.35 }],
      indiciu: "P = U · I, then Pu = η · P, with η = 0.75.",
      rez: { seDa: [`${U} = 4.5&nbsp;V`, `${I} = 0.4&nbsp;A`, `${eta} = 75&nbsp;%`], si: [`${eta} = 0.75`], pasi: [`${Pw} = ${U} · ${I} = 4.5&nbsp;V × 0.4&nbsp;A = 1.8&nbsp;W`, `${Pu} = ${eta} · ${Pw} = 0.75 × 1.8&nbsp;W = 1.35&nbsp;W`], r: `${Pw} = 1.8&nbsp;W; ${Pu} = 1.35&nbsp;W` } },
    { id: "p6", nivel: 3, text: `An electric winch lifts a load with a mass of 100&nbsp;kg steadily to a height of 12&nbsp;m in 30&nbsp;s. The winch motor is connected to 220&nbsp;V, and the current through it is 2.5&nbsp;A. Find the useful power and the efficiency of the motor. (${g10})`,
      cer: [{ l: Pu, u: "W", v: 400 }, { l: eta, u: "%", v: 72.73 }],
      indiciu: "The useful work is the work of lifting: L = m · g · h. Useful power: Pu = L : t. Power taken in: P = U · I.",
      rez: { seDa: [`${m} = 100&nbsp;kg`, `${h} = 12&nbsp;m`, `${t} = 30&nbsp;s`, `${U} = 220&nbsp;V`, `${I} = 2.5&nbsp;A`, g10], si: ["the data are in SI units"], pasi: [`Useful work: L<sub>u</sub> = ${m} · ${g} · ${h} = 100&nbsp;kg × 10&nbsp;N/kg × 12&nbsp;m = 12&nbsp;000&nbsp;J`, `${Pu} = ${fr("L<sub>u</sub>", t)} = ${fr("12&nbsp;000&nbsp;J", "30&nbsp;s")} = 400&nbsp;W`, `${Pw} = ${U} · ${I} = 220&nbsp;V × 2.5&nbsp;A = 550&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("400&nbsp;W", "550&nbsp;W")} ≈ 0.727 ≈ 72.7&nbsp;%`], r: `${Pu} = 400&nbsp;W; ${eta} ≈ 72.7&nbsp;%` } }
  ]
};
})();

/* ===================== Rezumatul și evaluarea capitolului IV ===================== */
(() => {
const P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [B, F, Fa, G, I, l, m, g, U, Pw, Pu, eta, t, L] = ["Bm", "Fe", "Fa", "Gw", "Ie", "lc", "mc", "g", "Ue", "Pe", "Pu", "etm", "te", "Le"].map((k) => q(k));
const BIl = `${B} · ${I} · ${l}`;

P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Summary of Chapter IV",
  cartonase: [
    ["The magnetic effect of the current", "A conductor carrying a current turns a nearby magnetic needle (Oersted, 1820): there is a magnetic field around the current."],
    ["The magnetic field", "A form of matter around magnets and currents through which the magnetic action is passed on. It is detected with a magnetic needle or with iron filings."],
    ["Field lines", "Closed lines to which a magnetic needle is tangent. Outside the magnet they come out of the N pole and go into the S pole. Where they are closer together, the field is stronger."],
    ["Magnetic induction B", "A vector quantity that describes the field; the vector is tangent to the field line. Unit: the tesla, 1&nbsp;T = 1&nbsp;N : (A·m)."],
    ["The straight conductor", "The field lines are concentric circles around the wire. Their direction: the right-hand rule (the thumb along the current)."],
    ["The coil and the solenoid", "The field of a coil looks like that of a bar magnet. With the fingers of the right hand along the current in the turns, the thumb points to the north pole."],
    ["The electromagnet", "A coil with an iron core carrying a current. The pulling force grows with the current and with the number of turns."],
    ["Uses of electromagnets", "The electromagnetic crane, the relay (a small current controls a large one), the bell, the loudspeaker, electromagnetic locks."],
    ["The electromagnetic force", "It acts on a conductor carrying a current in a magnetic field. Direction: the left-hand rule. For a conductor perpendicular to the lines: F = B · I · l."],
    ["The electric motor", "It turns electrical energy into mechanical energy. Parts: the stator, the rotor, the commutator and the brushes. The commutator reverses the current at every half turn."]
  ],
  formule: [
    ["The electromagnetic force", `${F} = ${BIl}`, "N"],
    ["Magnetic induction", `${B} = ${fr(F, `${I} · ${l}`)}`, "T"],
    ["Weight of the object held by the electromagnet", `${G} = ${m} · ${g}`, "N"],
    ["Power taken in by the motor", `${Pw} = ${U} · ${I}`, "W"],
    ["Efficiency of the motor", `${eta} = ${fr(Pu, Pw)}`, "–"]
  ],
  obiective: [
    "I can describe Oersted's experiment and explain what a magnetic field is.",
    "I can draw the magnetic field lines of a bar magnet, a straight conductor and a coil.",
    "I can find the direction of the field lines and the poles of a coil with the right-hand rule.",
    "I can explain what the pulling force of an electromagnet depends on and give examples of its uses.",
    "I can find the direction of the electromagnetic force with the left-hand rule.",
    "I can work out the electromagnetic force, the magnetic induction, the current and the length of the conductor with F = B · I · l.",
    "I can explain how an electric motor works and what the commutator does.",
    "I can work out the power taken in and the efficiency of an electric motor."
  ],
  exemple: [
    { niv: "usor", text: "A conductor 30&nbsp;cm long, perpendicular to the lines of a field with an induction of 0.1&nbsp;T, carries a current of 5&nbsp;A. What force acts on it?",
      rez: { seDa: [`${l} = 30&nbsp;cm`, `${B} = 0.1&nbsp;T`, `${I} = 5&nbsp;A`], si: [`${l} = 0.3&nbsp;m`], pasi: [`${F} = ${BIl} = 0.1&nbsp;T × 5&nbsp;A × 0.3&nbsp;m = 0.15&nbsp;N`], r: `${F} = 0.15&nbsp;N` } },
    { niv: "usor", text: "An electromagnet holds up a hanging iron part with a mass of 8&nbsp;kg. What is the least pulling force it produces? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 8&nbsp;kg`, "g = 10&nbsp;N/kg"], si: ["the data are in SI units"], pasi: [`${Fa} = ${G} = ${m} · ${g} = 8&nbsp;kg × 10&nbsp;N/kg = 80&nbsp;N`], r: `${Fa} ≥ 80&nbsp;N` } },
    { niv: "mediu", text: "A force of 48&nbsp;mN acts on a conductor 15&nbsp;cm long, carrying a current of 4&nbsp;A and perpendicular to the field lines. Find the induction of the magnetic field.",
      rez: { seDa: [`${l} = 15&nbsp;cm`, `${I} = 4&nbsp;A`, `${F} = 48&nbsp;mN`], si: [`${l} = 0.15&nbsp;m`, `${F} = 0.048&nbsp;N`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0.048&nbsp;N", "4&nbsp;A × 0.15&nbsp;m")} = 0.08&nbsp;T`], r: `${B} = 0.08&nbsp;T = 80&nbsp;mT` } },
    { niv: "mediu", text: "An electric motor connected to 24&nbsp;V takes a current of 5&nbsp;A and has an efficiency of 80&nbsp;%. What useful power does it produce?",
      rez: { seDa: [`${U} = 24&nbsp;V`, `${I} = 5&nbsp;A`, `${eta} = 80&nbsp;%`], si: [`${eta} = 0.8`], pasi: [`${Pw} = ${U} · ${I} = 24&nbsp;V × 5&nbsp;A = 120&nbsp;W`, `${Pu} = ${eta} · ${Pw} = 0.8 × 120&nbsp;W = 96&nbsp;W`], r: `${Pu} = 96&nbsp;W` } },
    { niv: "avansat", text: "A conductor with a mass of 10&nbsp;g and a length of 20&nbsp;cm hangs horizontally on two threads in a horizontal magnetic field of 0.5&nbsp;T, perpendicular to it. What current must flow through the conductor for the threads to go slack? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 10&nbsp;g`, `${l} = 20&nbsp;cm`, `${B} = 0.5&nbsp;T`, "g = 10&nbsp;N/kg"], si: [`${m} = 0.01&nbsp;kg`, `${l} = 0.2&nbsp;m`], pasi: [`The threads are slack if the electromagnetic force, pointing upwards, equals the weight: ${F} = ${G}.`, `${G} = ${m} · ${g} = 0.01&nbsp;kg × 10&nbsp;N/kg = 0.1&nbsp;N`, `${I} = ${fr(G, `${B} · ${l}`)} = ${fr("0.1&nbsp;N", "0.5&nbsp;T × 0.2&nbsp;m")} = 1&nbsp;A`], r: `${I} = 1&nbsp;A` } },
    { niv: "avansat", text: "A lift with a mass of 500&nbsp;kg rises steadily by 15&nbsp;m in 25&nbsp;s. The lift motor works at 380&nbsp;V, and the current through it is 10&nbsp;A. Find the efficiency of the motor. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${m} = 500&nbsp;kg`, "h = 15&nbsp;m", `${t} = 25&nbsp;s`, `${U} = 380&nbsp;V`, `${I} = 10&nbsp;A`], si: ["the data are in SI units"], pasi: ["Useful work: L<sub>u</sub> = m · g · h = 500 × 10 × 15 = 75&nbsp;000&nbsp;J", `${Pu} = ${fr("L<sub>u</sub>", t)} = ${fr("75&nbsp;000&nbsp;J", "25&nbsp;s")} = 3000&nbsp;W`, `${Pw} = ${U} · ${I} = 380&nbsp;V × 10&nbsp;A = 3800&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("3000&nbsp;W", "3800&nbsp;W")} ≈ 0.79`], r: `${eta} ≈ 79&nbsp;%` } }
  ]
};

P["c4-evaluare"] = {
  tip: "evaluare", cap: "c4", titlu: "Summative assessment · Chapter IV", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The magnetic induction vector is ___ to the field line.", c: ["tangent"] },
        { text: "A coil with an iron core carrying a current is called an ___ .", c: ["electromagnet", "an electromagnet"] },
        { text: "The part of an electric motor that reverses the current in the frame at every half turn is called the ___ .", c: ["commutator", "the commutator"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with a unit in which it can be expressed.",
      st: [`Magnetic induction ${B}`, `Electromagnetic force ${F}`, `Length of the conductor ${l}`, `Current ${I}`], dr: ["mA", "cm", "mT", "mN"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "Outside the magnet, the magnetic field lines come out of the north pole and go into the south pole.", c: true },
        { text: "The direction of the electromagnetic force is found with the right-hand rule.", c: false },
        { text: "The pulling force of an electromagnet grows with the number of turns of the coil.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "An electromagnet holds a load with a pulling force of 900&nbsp;N. What is the mass of the load? (g = 10&nbsp;N/kg)",
      cer: [{ l: m, u: "kg", v: 90, p: 3 }],
      rez: { seDa: [`${Fa} = 900&nbsp;N`, "g = 10&nbsp;N/kg"], si: ["the data are in SI units"], pasi: [`${G} = ${Fa} = 900&nbsp;N`, `${m} = ${fr(G, g)} = ${fr("900&nbsp;N", "10&nbsp;N/kg")} = 90&nbsp;kg`], r: `${m} = 90&nbsp;kg` } },
    { id: "e5", pct: 4, tip: "prob", text: "A current of 3&nbsp;A flows through a conductor 12&nbsp;cm long, perpendicular to the lines of a magnetic field with an induction of 0.5&nbsp;T. Find the electromagnetic force. What force will act if the current is halved and the induction is made 4 times greater?",
      cer: [{ l: F, u: "N", v: 0.18, p: 2 }, { l: `${F}<sub>2</sub>`, u: "N", v: 0.36, p: 2 }],
      rez: { seDa: [`${l} = 12&nbsp;cm`, `${B} = 0.5&nbsp;T`, `${I} = 3&nbsp;A`], si: [`${l} = 0.12&nbsp;m`], pasi: [`${F} = ${BIl} = 0.5&nbsp;T × 3&nbsp;A × 0.12&nbsp;m = 0.18&nbsp;N`, `${F}<sub>2</sub> = 4${B} · ${fr(I, "2")} · ${l} = 2 · ${F} = 2 × 0.18&nbsp;N = 0.36&nbsp;N`], r: `${F} = 0.18&nbsp;N; ${F}<sub>2</sub> = 0.36&nbsp;N` } },
    { id: "e6", pct: 4, tip: "prob", text: "A force of 60&nbsp;mN acts on a conductor 20&nbsp;cm long, perpendicular to the field lines, when the current is 1.5&nbsp;A. Find the induction of the magnetic field and the force that would act at a current of 4&nbsp;A.",
      cer: [{ l: B, u: "T", v: 0.2, p: 2 }, { l: `${F}<sub>2</sub>`, u: "N", v: 0.16, p: 2 }],
      rez: { seDa: [`${l} = 20&nbsp;cm`, `${F} = 60&nbsp;mN`, `${I} = 1.5&nbsp;A`, `${I}<sub>2</sub> = 4&nbsp;A`], si: [`${l} = 0.2&nbsp;m`, `${F} = 0.06&nbsp;N`], pasi: [`${B} = ${fr(F, `${I} · ${l}`)} = ${fr("0.06&nbsp;N", "1.5&nbsp;A × 0.2&nbsp;m")} = 0.2&nbsp;T`, `${F}<sub>2</sub> = ${B} · ${I}<sub>2</sub> · ${l} = 0.2&nbsp;T × 4&nbsp;A × 0.2&nbsp;m = 0.16&nbsp;N`], r: `${B} = 0.2&nbsp;T; ${F}<sub>2</sub> = 0.16&nbsp;N` } },
    { id: "e7", pct: 4, tip: "prob", text: "The motor of a fan is connected to a voltage of 220&nbsp;V, and the current through it is 0.25&nbsp;A. The useful power of the motor is 44&nbsp;W. Find the power taken in and the efficiency of the motor as a percentage.",
      cer: [{ l: Pw, u: "W", v: 55, p: 2 }, { l: eta, u: "%", v: 80, p: 2 }],
      rez: { seDa: [`${U} = 220&nbsp;V`, `${I} = 0.25&nbsp;A`, `${Pu} = 44&nbsp;W`], si: ["the data are in SI units"], pasi: [`${Pw} = ${U} · ${I} = 220&nbsp;V × 0.25&nbsp;A = 55&nbsp;W`, `${eta} = ${fr(Pu, Pw)} = ${fr("44&nbsp;W", "55&nbsp;W")} = 0.8 = 80&nbsp;%`], r: `${Pw} = 55&nbsp;W; ${eta} = 80&nbsp;%` } }
  ]
};
})();
