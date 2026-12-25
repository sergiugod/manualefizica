/* Capitolul 2. Interacțiuni (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); când forțele nu se echilibrează, corpul își schimbă viteza.
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const F1 = q("F", "<i>F</i><sub>1</sub>"), F2 = q("F", "<i>F</i><sub>2</sub>"), F3 = q("F", "<i>F</i><sub>3</sub>");
const n_ = (x) => x.replace(/ /g, "&nbsp;");

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "You push a door, a magnet attracts a nail, an apple falls from a tree. Each time one body acts on another body. You will find out how bodies can interact, what effects an interaction has and which instrument we use to measure it.",
  invata: [
    { t: "p", h: `When you push a wall with your palm, you feel the wall pressing on your palm too. When two skaters push each other, both move apart. The action of one body on another is always <b>mutual</b>: if one body acts on another, the second one also acts on the first. Such a mutual action is called an <span class="gl" data-d="The mutual action of two bodies: each acts on the other.">interaction</span>.` },
    { t: "fig", id: "interactiuni", foto: "img/t21-interactiuni.webp", h: 500, cap: "Bodies interact by contact or at a distance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 16.4, y: 14, t: "By contact", d: "The hand touches the cart and pushes it. The interaction lasts only while the bodies touch.", k: ["contact"] },
        { x: 50, y: 14, t: "The magnet and the nail", d: "The magnet attracts the steel nail without touching it. The interaction is transmitted through the magnetic field.", k: ["magnet"] },
        { x: 92, y: 14, t: "The Earth and the apple", d: "The apple falls towards the Earth although nothing visible pulls it. The Earth attracts all bodies through the gravitational field.", k: ["grav"] }
      ] },
    { t: "def", titlu: "Types of interactions", h: "<p><b>Contact interaction</b> takes place when bodies touch: we push, pull, hit, press.</p><p><b>Interaction at a distance</b> takes place through a <b>field</b>: the gravitational field (the Earth attracts bodies), the magnetic field (a magnet attracts iron objects), the electric field (a charged comb attracts bits of paper).</p>" },
    { t: "stop", q: "Which example is an interaction <b>at a distance</b>?",
      opt: ["A foot kicks the ball", "The Earth attracts the Moon", "A hand squeezes a sponge", "A brush presses on the canvas"], c: 1,
      ex: "The Earth and the Moon do not touch: they interact through the gravitational field. The other examples are contact interactions.",
      indiciu: "Look for the pair of bodies that do not touch." },
    { t: "fig", id: "efecte", foto: "img/t21-efecte.webp", h: 668, cap: "An interaction can change the speed of a body or deform it. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25, y: 12, t: "The dynamic effect", d: "The kicked ball changes its speed: both in value and in direction. A body at rest can be set in motion, and a moving body can be stopped or deflected.", k: ["dinamic"] },
        { x: 75, y: 12, t: "The static effect", d: "The body placed on the ruler does not move, but the ruler bends. The effect of the interaction is deformation.", k: ["static"] }
      ] },
    { t: "def", titlu: "Effects of an interaction", h: "<p><b>Dynamic effect</b>: the body changes its speed (starts, stops, goes faster or slower, changes direction).</p><p><b>Static effect</b>: the body is <b>deformed</b>, that is, it changes its shape or size.</p><p>Often both effects appear together: a ball hit by a racket is flattened for an instant and changes direction.</p>" },
    { t: "fig", id: "deformari", cap: "Elastic and plastic deformation, step by step. Use the arrows.", pasi: [
        { t: "The spring and the plasticine ball are not deformed.", on: ["el1", "pl1"], ascunde: ["el2", "el3", "pl2", "pl3"] },
        { t: "We act with a force: the spring stretches and the ball is flattened.", on: ["el2", "pl2"], ascunde: ["el3", "pl3"] },
        { t: "We stop acting. The spring returns to its initial shape: <b>elastic deformation</b>. The plasticine stays flattened: <b>plastic deformation</b>.", on: ["el3", "pl3"] }
      ] },
    { t: "def", titlu: "Deformation", h: "<p><b>Elastic deformation</b> disappears once the action stops: the body returns to its initial shape (a spring, a rubber ball, a steel ruler).</p><p><b>Plastic deformation</b> remains after the action stops (plasticine, clay, bent copper wire).</p>" },
    { t: "sim", nume: "deformare" },
    { t: "exp", titlu: "Try it at home", h: "Take a plastic ruler, a piece of plasticine and an office rubber band. Bend the ruler, press the plasticine and stretch the rubber band, then let go. Which body returns to its initial shape? What happens to the rubber band if you stretch it very hard for a long time?" },
    { t: "fig", id: "foto-acasa", foto: "img/t21-acasa.webp", alt: "The experiment at home: check your answers after you have tried it.", cap: "The experiment at home: check your answers after you have tried it. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27, y: 38, t: "The plastic ruler", d: "Bend it gently, then let go: it returns to its original shape. The deformation is elastic. If you bend it too much, it may break.", k: ["rigla"] },
        { x: 60, y: 20, t: "The modelling clay", d: "It stays the way you pressed it: the deformation is plastic.", k: ["plast"] },
        { x: 68, y: 68, t: "The rubber band", d: "Stretched a little, it returns to its original shape: the deformation is elastic. Stretched very hard and for a long time, it may stay longer or snap.", k: ["elastic"] }
      ] },
    { t: "p", h: `To compare interactions, we need a physical quantity that shows how intense the action of one body on another is. This quantity is <span class="gl" data-d="The vector physical quantity that describes the action of one body on another.">force</span>.` },
    { t: "def", titlu: "Force", h: `<p><b>Force</b> ${q("F")} is the physical quantity that describes the action of one body on another body. It shows how intense this action is.</p><p>The SI unit of force is the <b>newton</b> (N). Multiples and submultiples are also used: 1&nbsp;kN = 1000&nbsp;N, 1&nbsp;mN = 0.001&nbsp;N.</p>` },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Godfrey Kneller, 1689", titlu: "Isaac Newton (1642–1727)", h: "English physicist and mathematician. He formulated the laws of motion and the law of universal gravitation, which explains why the apple falls to the Earth and why the Moon goes around the Earth. The unit of force is named after him." },
    { t: "p", h: "Force is measured with a <b>dynamometer</b> (spring balance). Its main part is a spring. The greater the force, the more the spring stretches. If we hang a 1&nbsp;kg body from a spring, it stretches, for example, by 2&nbsp;cm, and a 2&nbsp;kg body stretches it by 4&nbsp;cm: <b>the extension increases as many times as the force increases</b>. The scale is graduated on the basis of this property." },
    { t: "fig", id: "dinamometru", foto: "img/t21-dinamometru.webp", h: 756, cap: "The spring dynamometer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 26, y: 13, t: "The ring", d: "The dynamometer is held by the ring or hung from a stand.", k: ["inel"] },
        { x: 17, y: 38, t: "The spring", d: "It stretches under the action of the force. Its extension grows in proportion to the force.", k: ["resort"] },
        { x: 67, y: 38, t: "The pointer", d: "It is attached to the end of the spring and shows the value of the force on the scale.", k: ["ac"] },
        { x: 80, y: 22, t: "The scale", d: "It is graduated in newtons. Before measuring, check the value of one division and whether the pointer is at zero.", k: ["scala"] },
        { x: 17, y: 80, t: "The hook", d: "The body is hung from it, or it is pulled. Here the pointer shows 2&nbsp;N.", k: ["carlig", "corpc"] }
      ] },
    { t: "stop", q: "There are 5 divisions between the marks 0 and 1&nbsp;N on a scale. What is the value of one division?",
      opt: ["0.5&nbsp;N", "0.2&nbsp;N", "5&nbsp;N", "1&nbsp;N"], c: 1,
      ex: "Value of a division = (1&nbsp;N − 0&nbsp;N) : 5 = 0.2&nbsp;N.",
      indiciu: "Divide the difference between two numbered marks by the number of divisions between them." },
    { t: "p", uz: 1, h: `<b>From everyday life: what kind of interaction is it?</b> <table class="tab"><tr><th>Situation</th><th>Interaction</th><th>Effect</th></tr><tr><td>The goalkeeper catches the ball</td><td>by contact</td><td>dynamic: the ball stops</td></tr><tr><td>A magnet attracts paper clips</td><td>at a distance</td><td>dynamic: the clips start moving towards the magnet</td></tr><tr><td>You sit down on the sofa</td><td>by contact</td><td>static: the cushion is squashed</td></tr><tr><td>The Earth attracts an apple</td><td>at a distance</td><td>dynamic: the apple falls</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the luggage scale", enunt: `A hand-held scale has a spring that stretches by 3&nbsp;cm when pulled with 60&nbsp;N. With the suitcase hung on it, the spring stretched by 8&nbsp;cm. With what force does the suitcase pull?`,
      seDa: [`60&nbsp;N → 3&nbsp;cm`, `${q("F")} → 8&nbsp;cm`], si: [`3&nbsp;cm = 0.03&nbsp;m`, `8&nbsp;cm = 0.08&nbsp;m`],
      pasi: [`The force grows as many times as the stretch does.`, `For 1&nbsp;cm: 60&nbsp;N ÷ 3 = 20&nbsp;N`, `For 8&nbsp;cm: ${q("F")} = 8 × 20&nbsp;N = 160&nbsp;N`], r: `${q("F")} = 160&nbsp;N` },
    { t: "exemplu", titlu: "Solved problem: will the lift cable hold?", enunt: `The cable of a small lift withstands at most 12&nbsp;kN. The empty cabin pulls it with 4500&nbsp;N, and the passengers add another 5600&nbsp;N. Does the cable hold when the lift is at rest? What reserve does it have?`,
      seDa: [`<i>F</i><sub>max</sub> = 12&nbsp;kN`, `<i>F</i><sub>1</sub> = 4500&nbsp;N`, `<i>F</i><sub>2</sub> = 5600&nbsp;N`], si: [`<i>F</i><sub>max</sub> = 12&nbsp;000&nbsp;N`],
      pasi: [`${q("F")} = <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> = 4500&nbsp;N + 5600&nbsp;N = 10&nbsp;100&nbsp;N`, `10&nbsp;100&nbsp;N is less than 12&nbsp;000&nbsp;N, so the cable holds.`, `The reserve: 12&nbsp;000&nbsp;N − 10&nbsp;100&nbsp;N = 1900&nbsp;N`], r: `yes, it holds; the reserve is 1900&nbsp;N` },
    { t: "ret", titlu: "Remember", h: `<p>Bodies interact by contact or at a distance, through a field. The effects of an interaction are a change of speed (dynamic effect) and deformation (static effect).</p><p>Force ${q("F")} describes the action of one body on another, is measured with a dynamometer and is expressed in newtons: [${q("F")}] = N.</p>` },
    { t: "marimi", lista: ["F"] },
    { t: "concepte", lista: ["interaction", "contact interaction", "interaction at a distance", "dynamic effect", "static effect", "elastic deformation", "plastic deformation", "force", "newton", "dynamometer"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What does it mean that the action of bodies is mutual?",
      opt: ["Only the bigger body acts on the smaller one", "Each body acts on the other", "The bodies always touch", "The bodies move together"], c: 1,
      ex: "An interaction is a mutual action: when you push the wall, the wall pushes you." },
    { id: "q2", tip: "mult", text: "Tick the interactions <b>at a distance</b>.",
      opt: ["A magnet attracts a paper clip", "A hammer hits a nail", "A charged comb attracts bits of paper", "The Earth attracts a raindrop", "The wind bends a tree"], c: [0, 2, 3],
      ex: "The magnet, the charged comb and the Earth act through a field, without contact. The hammer and the wind (air) act by contact." },
    { id: "q3", tip: "af", text: "When I pull a rubber band and, after I let go, it returns to its initial shape, the deformation was elastic.", c: true, ex: "True: elastic deformation disappears once the action stops." },
    { id: "q4", tip: "af", text: "A body can be deformed only by an interaction at a distance.", c: false, ex: "False. Most often bodies are deformed by contact: we press, stretch, bend." },
    { id: "q5", tip: "pot", text: "Match each situation with the main effect of the interaction.",
      st: ["The goalkeeper catches the ball", "The mats sink under the athlete", "The wind fills the sail", "The billiard ball changes direction"], dr: ["dynamic effect", "static effect"], c: [0, 1, 1, 0] },
    { id: "q6", tip: "comp", text: "The SI unit of force is called the ___ .", c: ["newton", "newtons", "n"], ex: "[F] = N (newton)." },
    { id: "q7", tip: "comp", text: "0.6&nbsp;kN = ___ N", num: true, c: [600], ex: "1&nbsp;kN = 1000&nbsp;N, so 0.6&nbsp;kN = 600&nbsp;N." },
    { id: "q8", tip: "unic", text: "A spring stretches by 3&nbsp;cm under a force of 6&nbsp;N. How much will it stretch under a force of 2&nbsp;N?",
      opt: ["0.5&nbsp;cm", "1&nbsp;cm", "3&nbsp;cm", "9&nbsp;cm"], c: 1,
      ex: "The force has decreased 3 times (6&nbsp;N : 2&nbsp;N), so the extension also decreases 3 times: 3&nbsp;cm : 3 = 1&nbsp;cm." },
    { id: "q9", tip: "mult", text: "Tick the bodies that return to their initial shape after an ordinary deformation.",
      opt: ["a tennis ball", "a lump of clay", "a steel ruler", "a bent aluminium wire", "a kitchen sponge"], c: [0, 2, 4],
      ex: "The clay and the aluminium wire keep their new shape: their deformation is plastic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "On the scale of a dynamometer there are 5 divisions between the marks 0 and 1&nbsp;N. The pointer stopped at the 7th division from zero. Find the value of one division and the measured force.",
      cer: [{ l: "value of a division", u: "N", v: 0.2 }, { l: q("F"), u: "N", v: 1.4 }],
      indiciu: "Value of a division = difference between two marks : number of divisions between them.",
      rez: { seDa: ["between 0 and 1&nbsp;N: 5 divisions", "pointer: at the 7th division"], si: ["the data are in SI units"], pasi: ["Value of a division = (1&nbsp;N − 0&nbsp;N) : 5 = 0.2&nbsp;N", `${q("F")} = 7 × 0.2&nbsp;N = 1.4&nbsp;N`], r: `value of a division 0.2&nbsp;N; ${q("F")} = 1.4&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Express the forces in newtons: 2.5&nbsp;kN and 350&nbsp;mN.",
      cer: [{ l: `${F1} = 2.5&nbsp;kN =`, u: "N", v: 2500 }, { l: `${F2} = 350&nbsp;mN =`, u: "N", v: 0.35 }],
      indiciu: "1&nbsp;kN = 1000&nbsp;N; 1&nbsp;mN = 0.001&nbsp;N.",
      rez: { seDa: [`${F1} = 2.5&nbsp;kN`, `${F2} = 350&nbsp;mN`], si: [`${F1} = 2.5 × 1000&nbsp;N = 2500&nbsp;N`, `${F2} = 350 × 0.001&nbsp;N = 0.35&nbsp;N`], pasi: ["Converting to SI is the solution itself."], r: `${F1} = 2500&nbsp;N; ${F2} = 0.35&nbsp;N` } },
    { id: "p3", nivel: 1, text: "A spring stretches by 2&nbsp;cm when a 1&nbsp;kg body is hung from it. How much will it stretch if a 3&nbsp;kg body is hung from it? What mass must be hung so that the extension is 5&nbsp;cm?",
      cer: [{ l: "extension", u: "cm", v: 6 }, { l: q("m"), u: "kg", v: 2.5 }],
      indiciu: "The extension increases as many times as the mass of the hanging body increases.",
      rez: { seDa: ["1&nbsp;kg → 2&nbsp;cm", "3&nbsp;kg → ?", "? → 5&nbsp;cm"], si: ["the extensions can be compared directly, in centimetres"], pasi: ["The mass increases 3 times, so the extension increases 3 times: 3 × 2&nbsp;cm = 6&nbsp;cm", "5&nbsp;cm is 2.5 times more than 2&nbsp;cm, so the mass is 2.5 × 1&nbsp;kg = 2.5&nbsp;kg"], r: `6&nbsp;cm; ${q("m")} = 2.5&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "The spring of a dynamometer stretches by 4&nbsp;cm under a force of 2&nbsp;N. What force stretches it by 10&nbsp;cm? The scale is 12&nbsp;cm long. What is the largest force the dynamometer can measure?",
      cer: [{ l: q("F"), u: "N", v: 5 }, { l: `${q("F")}<sub>max</sub>`, u: "N", v: 6 }],
      indiciu: "Find what force corresponds to one centimetre of extension.",
      rez: { seDa: ["2&nbsp;N → 4&nbsp;cm", "? → 10&nbsp;cm", "scale length 12&nbsp;cm"], si: ["the extensions can be compared directly, in centimetres"], pasi: ["One centimetre corresponds to 2&nbsp;N : 4 = 0.5&nbsp;N", `${q("F")} = 10 × 0.5&nbsp;N = 5&nbsp;N`, `${q("F")}<sub>max</sub> = 12 × 0.5&nbsp;N = 6&nbsp;N`], r: `${q("F")} = 5&nbsp;N; ${q("F")}<sub>max</sub> = 6&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Ana and Ion hold two dynamometers hooked to each other. Ion holds his dynamometer still while Ana pulls, and hers reads 8&nbsp;N. What does Ion's dynamometer read?",
      cer: [{ l: q("F"), u: "N", v: 8 }],
      indiciu: "The interaction is mutual: the first dynamometer pulls the second one exactly as hard as the second pulls the first.",
      rez: { seDa: [`${F1} = 8&nbsp;N (Ana's dynamometer)`], si: ["the data are in SI units"], pasi: ["The dynamometers act on each other: the action is mutual.", "While they are still, the two forces are equal in size and opposite in sense."], r: `Ion's dynamometer also reads 8&nbsp;N` } },
    { id: "p6", nivel: 3, text: "A student graduates a dynamometer. The 0 mark and the 4&nbsp;N mark are 6&nbsp;cm apart. He wants 20 equal divisions between them. What will the value of a division be, and how far apart must neighbouring marks be drawn?",
      cer: [{ l: "value of a division", u: "N", v: 0.2 }, { l: "distance between marks", u: "mm", v: 3 }],
      indiciu: "Divide both the force and the distance by the number of divisions.",
      rez: { seDa: ["0 → 4&nbsp;N over 6&nbsp;cm", "20 divisions"], si: ["6&nbsp;cm = 60&nbsp;mm"], pasi: ["Value of a division = 4&nbsp;N : 20 = 0.2&nbsp;N", "Distance between marks = 60&nbsp;mm : 20 = 3&nbsp;mm"], r: "0.2&nbsp;N; 3&nbsp;mm" } }
  ]
};

/* ===================== 2.2 ===================== */
T["2-2"] = {
  intro: "The same force can open a door or leave it still: it matters where you push and in which direction. That is why a force is drawn as an arrow. You will learn how to draw a force and how to add forces acting along the same line.",
  invata: [
    { t: "p", h: "Some physical quantities are fully described by a number and a unit: a mass of 3&nbsp;kg, a time of 20&nbsp;s, a volume of 2&nbsp;L. They are called <span class=\"gl\" data-d=\"A physical quantity fully described by its numerical value and unit.\">scalar quantities</span>. For other quantities we must also know where they point. If you only say \"I push with 50&nbsp;N\", we do not know where the body will move. Such quantities are called <span class=\"gl\" data-d=\"A physical quantity that has a value, a direction and a sense; it is drawn as an arrow.\">vector quantities</span>." },
    { t: "fig", id: "punct", foto: "img/t22-punct.webp", h: 668, cap: "The same force applied at different places has different effects. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 9, y: 92, t: "Force applied low", d: "The cabinet slides along the floor without tilting.", k: ["jos"] },
        { x: 57, y: 8, t: "Force applied high", d: "The same force, applied high, tips the cabinet over. The effect of a force depends on the point where it is applied.", k: ["sus"] }
      ] },
    { t: "stop", q: "Where should you push a door to open it with the least effort?",
      opt: ["Near the hinges", "At the handle, far from the hinges", "Anywhere, the effect is the same"], c: 1,
      ex: "The effect of a force depends on its point of application. The handle is placed far from the hinges precisely so that the door opens easily.",
      indiciu: "Try it at home: push the door near the hinges, then at the handle." },
    { t: "fig", id: "foto-usa", foto: "img/t22-usa.webp", alt: "The door opens most easily when you push at the handle, far from the hinges.", cap: "The door opens most easily when you push at the handle, far from the hinges. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 31.5, y: 53, t: "The hinges", d: "The door turns around them.", k: ["bal"] },
        { x: 42.5, y: 88, t: "Near the hinges", d: "The point of application is near the hinges: you must push with a large force.", k: ["apr"] },
        { x: 69, y: 80, t: "At the handle", d: "The point of application is far from the hinges: a much smaller force is enough.", k: ["man"] }
      ] },
    { t: "def", titlu: "Characteristics of a force", h: "<p>Force is a <b>vector quantity</b>. It has:</p><p>• a <b>point of application</b>: the point of the body that is acted on;<br>• a <b>direction</b>: the line along which the force acts (line of action);<br>• a <b>sense</b>: which way the force points along that line;<br>• a <b>magnitude</b>: the numerical value of the force, with its unit.</p>" },
    { t: "fig", id: "vector", foto: "img/s-depozit.webp", h: 756, cap: "A 40&nbsp;N force drawn to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 33.8, y: 66, t: "Point of application", d: "The arrow starts here. It is the point of the body where the force acts.", k: ["punct"] },
        { x: 96, y: 65, t: "Direction", d: "The line of action on which the arrow lies. Here the direction is horizontal.", k: ["suport"] },
        { x: 78.6, y: 63, t: "Sense", d: "The arrowhead shows the sense of the force: to the right.", k: ["sens"] },
        { x: 51, y: 84, t: "Magnitude", d: "The length of the arrow at the chosen scale: 4 divisions × 10&nbsp;N = 40&nbsp;N.", k: ["modul"] },
        { x: 8, y: 27, t: "Scale", d: "It shows how many newtons one division stands for. Without a scale, the length of the arrow says nothing.", k: ["scara"] }
      ] },
    { t: "p", h: "To draw a force, we first choose the <b>scale</b>, for example 1&nbsp;cm for 10&nbsp;N. From the point of application we draw an arrow pointing in the sense of the force, whose length equals the magnitude divided by the scale. A 40&nbsp;N force is drawn as a 4&nbsp;cm arrow. Next to the arrow we write the symbol of the force." },
    { t: "stop", q: "The chosen scale is one division for 5&nbsp;N. The arrow of a force is 6 divisions long. What is the magnitude of the force?",
      opt: ["11&nbsp;N", "30&nbsp;N", "6&nbsp;N", "1.2&nbsp;N"], c: 1,
      ex: "6 divisions × 5&nbsp;N = 30&nbsp;N.", indiciu: "Multiply the number of divisions by the value of one division." },
    { t: "p", h: "Usually several forces act on a body at the same time. We want to know what effect they have together. Forces acting along the same line are called <span class=\"gl\" data-d=\"Forces acting along the same line: in the same sense or in opposite senses.\">collinear forces</span>." },
    { t: "def", titlu: "The resultant force", h: `<p>The <b>resultant</b> ${q("R")} is the force that has the same effect on the body as all the forces acting on it at the same time.</p><p>Finding the resultant is called <b>adding forces</b>.</p>` },
    { t: "fig", id: "colineare", cap: "Adding two collinear forces, step by step. Use the arrows.", pasi: [
        { t: `Acting on the body in the same sense are ${F1} = 50&nbsp;N and ${F2} = 20&nbsp;N.`, on: ["a1", "a2"], ascunde: ["aR", "b1", "b2", "bR"] },
        { t: `Forces in the same sense are added: ${q("R")} = ${F1} + ${F2} = 70&nbsp;N, in the same sense.`, on: ["aR"], ascunde: ["a1", "a2", "b1", "b2", "bR"] },
        { t: `Now the forces have opposite senses: ${F1} = 50&nbsp;N to the right, ${F2} = 20&nbsp;N to the left.`, on: ["b1", "b2"], ascunde: ["a1", "a2", "aR", "bR"] },
        { t: `The smaller force is subtracted from the larger one: ${q("R")} = ${F1} − ${F2} = 30&nbsp;N. The resultant has the sense of the larger force.`, on: ["bR"], ascunde: ["a1", "a2", "aR", "b1", "b2"] }
      ] },
    { t: "fbox", titlu: "resultant of forces in the same sense", f: `${q("R")} = ${F1} + ${F2}`, q: ["R", "F"],
      forme: { F: `${F1} = ${q("R")} − ${F2}` }, nota: "The resultant has the same sense as the component forces." },
    { t: "fbox", titlu: "resultant of forces in opposite senses", f: `${q("R")} = ${F1} − ${F2}`, q: ["R", "F"],
      forme: { F: `${F1} = ${q("R")} + ${F2}` }, nota: `Here ${F1} is the larger force. The resultant has the sense of the larger force.` },
    { t: "sim", nume: "forte" },
    { t: "exemplu", enunt: "Two horses pull a sledge in the same sense with forces of 400&nbsp;N and 350&nbsp;N. The snow opposes the motion with a force of 150&nbsp;N. Find the resultant force.",
      seDa: [`${F1} = 400&nbsp;N`, `${F2} = 350&nbsp;N`, `${F3} = 150&nbsp;N (opposite sense)`], si: ["the data are in SI units"],
      pasi: ["The horses' forces are added: 400&nbsp;N + 350&nbsp;N = 750&nbsp;N", `The snow's force has the opposite sense, so it is subtracted: ${q("R")} = 750&nbsp;N − 150&nbsp;N = 600&nbsp;N`], r: `${q("R")} = 600&nbsp;N, in the sense in which the horses pull` },
    { t: "fig", id: "foto-sanie", foto: "img/t22-sanie.webp", alt: "The forces in the example, drawn to scale.", cap: "The forces in the example, drawn to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43, y: 33, t: "The first horse", d: "It pulls with the force F<sub>1</sub> = 400&nbsp;N, to the right.", k: ["f1"] },
        { x: 75, y: 34, t: "The second horse", d: "It pulls with the force F<sub>2</sub> = 350&nbsp;N in the same direction. The horses' forces add up: 750&nbsp;N.", k: ["f2"] },
        { x: 12, y: 68, t: "The snow", d: "It opposes the motion with the force F<sub>3</sub> = 150&nbsp;N, to the left.", k: ["f3"] },
        { x: 58.5, y: 94, t: "The resultant", d: "R = 750&nbsp;N − 150&nbsp;N = 600&nbsp;N, in the direction in which the horses pull.", k: ["r"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>Force is a vector quantity: it has a point of application, a direction, a sense and a magnitude. It is drawn as an arrow, to scale.</p><p>Resultant of collinear forces: ${q("R")} = ${F1} + ${F2} (same sense) and ${q("R")} = ${F1} − ${F2} (opposite senses, ${F1} > ${F2}).</p>` },
    { t: "marimi", lista: ["F", "R"] },
    { t: "concepte", lista: ["scalar quantities", "vector quantities", "point of application", "direction", "sense", "magnitude", "scale", "collinear forces", "resultant"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Tick the <b>vector</b> quantities.",
      opt: ["force", "mass", "velocity", "time", "volume"], c: [0, 2],
      ex: "Force and velocity have a direction and a sense. Mass, time and volume are fully described by a value and a unit." },
    { id: "q2", tip: "unic", text: "Which characteristic of a force does the arrowhead show?",
      opt: ["the magnitude", "the sense", "the point of application", "the unit"], c: 1,
      ex: "The arrowhead shows which way the force points along the line of action, that is, its sense." },
    { id: "q3", tip: "af", text: "Two 30&nbsp;N forces, one to the right and one to the left, have a resultant of 60&nbsp;N.", c: false,
      ex: `False. Forces in opposite senses are subtracted: ${q("R")} = 30&nbsp;N − 30&nbsp;N = 0.` },
    { id: "q4", tip: "af", text: "The resultant of two collinear forces in the same sense is larger than each of the forces.", c: true, ex: "True: forces in the same sense are added." },
    { id: "q5", tip: "comp", text: `${F1} = 12&nbsp;N and ${F2} = 8&nbsp;N act in the same sense. ${q("R")} = ___ N`, num: true, c: [20], ex: "12&nbsp;N + 8&nbsp;N = 20&nbsp;N." },
    { id: "q6", tip: "comp", text: `${F1} = 12&nbsp;N and ${F2} = 8&nbsp;N act in opposite senses. ${q("R")} = ___ N`, num: true, c: [4], ex: "12&nbsp;N − 8&nbsp;N = 4&nbsp;N, in the sense of the 12&nbsp;N force." },
    { id: "q7", tip: "unic", text: "At a scale of 1&nbsp;cm for 25&nbsp;N, how long is the arrow of a 100&nbsp;N force?",
      opt: ["25&nbsp;cm", "4&nbsp;cm", "2.5&nbsp;cm", "100&nbsp;cm"], c: 1, ex: "100&nbsp;N : 25&nbsp;N = 4, so the arrow is 4&nbsp;cm long." },
    { id: "q8", tip: "pot", text: "Match each characteristic of a force with what shows it in the drawing.",
      st: ["the point of application", "the direction", "the sense", "the magnitude"], dr: ["the arrowhead", "the length of the arrow", "the start of the arrow", "the line on which the arrow lies"], c: [2, 3, 0, 1] },
    { id: "q9", tip: "unic", text: "The engine of a boat pushes it forward with 600&nbsp;N and the water resists with 450&nbsp;N backwards. The resultant is:",
      opt: ["1050&nbsp;N forward", "150&nbsp;N backward", "150&nbsp;N forward", "0"], c: 2, ex: "The forces have opposite senses: 600&nbsp;N − 450&nbsp;N = 150&nbsp;N, in the sense of the larger force, that is, forward." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Two collinear forces act on a body: 50&nbsp;N and 20&nbsp;N. Find their resultant when the forces have the same sense and when they have opposite senses.",
      cer: [{ l: `${q("R")}<sub>1</sub> (same sense)`, u: "N", v: 70 }, { l: `${q("R")}<sub>2</sub> (opposite senses)`, u: "N", v: 30 }],
      indiciu: "Same sense: they are added. Opposite senses: the smaller force is subtracted from the larger one.",
      rez: { seDa: [`${F1} = 50&nbsp;N`, `${F2} = 20&nbsp;N`], si: ["the data are in SI units"], pasi: [`${q("R")}<sub>1</sub> = ${F1} + ${F2}; &nbsp; ${q("R")}<sub>1</sub> = 50&nbsp;N + 20&nbsp;N = 70&nbsp;N`, `${q("R")}<sub>2</sub> = ${F1} − ${F2}; &nbsp; ${q("R")}<sub>2</sub> = 50&nbsp;N − 20&nbsp;N = 30&nbsp;N`], r: `${q("R")}<sub>1</sub> = 70&nbsp;N; ${q("R")}<sub>2</sub> = 30&nbsp;N, in the sense of the 50&nbsp;N force` } },
    { id: "p2", nivel: 1, text: "The chosen scale is 1&nbsp;cm for 20&nbsp;N. How long is the arrow of a 60&nbsp;N force? What force does a 5&nbsp;cm arrow represent?",
      cer: [{ l: "the length of the arrow", u: "cm", v: 3 }, { l: q("F"), u: "N", v: 100 }],
      indiciu: "Length = magnitude : scale; magnitude = length × scale.",
      rez: { seDa: ["scale: 1&nbsp;cm → 20&nbsp;N", `${F1} = 60&nbsp;N`, "the 5&nbsp;cm arrow"], si: ["in the drawing we work in centimetres"], pasi: ["Length = 60&nbsp;N : 20&nbsp;N × 1&nbsp;cm = 3&nbsp;cm", `${q("F")} = 5 × 20&nbsp;N = 100&nbsp;N`], r: `3&nbsp;cm; ${q("F")} = 100&nbsp;N` } },
    { id: "p3", nivel: 1, text: "Two students push a wardrobe in the same sense with forces of 150&nbsp;N and 120&nbsp;N. What is the resultant of their forces?",
      cer: [{ l: q("R"), u: "N", v: 270 }],
      rez: { seDa: [`${F1} = 150&nbsp;N`, `${F2} = 120&nbsp;N`], si: ["the data are in SI units"], pasi: [`${q("R")} = ${F1} + ${F2}; &nbsp; ${q("R")} = 150&nbsp;N + 120&nbsp;N = 270&nbsp;N`], r: `${q("R")} = 270&nbsp;N` } },
    { id: "p4", nivel: 2, text: "The resultant of two collinear forces in opposite senses is 30&nbsp;N and points to the right. The force pointing to the right is 80&nbsp;N. What is the force pointing to the left?",
      cer: [{ l: F2, u: "N", v: 50 }],
      indiciu: `From ${q("R")} = ${F1} − ${F2} we get ${F2} = ${F1} − ${q("R")}.`,
      rez: { seDa: [`${q("R")} = 30&nbsp;N (to the right)`, `${F1} = 80&nbsp;N (to the right)`], si: ["the data are in SI units"], pasi: [`${q("R")} = ${F1} − ${F2}, so ${F2} = ${F1} − ${q("R")}`, `${F2} = 80&nbsp;N − 30&nbsp;N = 50&nbsp;N`], r: `${F2} = 50&nbsp;N` } },
    { id: "p5", nivel: 2, text: "The resultant of two forces in the same sense is 120&nbsp;N. One of the forces is 75&nbsp;N. What is the other one? What would the resultant be if the second force reversed its sense?",
      cer: [{ l: F2, u: "N", v: 45 }, { l: `${q("R")}′`, u: "N", v: 30 }],
      rez: { seDa: [`${q("R")} = 120&nbsp;N`, `${F1} = 75&nbsp;N`], si: ["the data are in SI units"], pasi: [`${F2} = ${q("R")} − ${F1}; &nbsp; ${F2} = 120&nbsp;N − 75&nbsp;N = 45&nbsp;N`, `With opposite senses: ${q("R")}′ = ${F1} − ${F2} = 75&nbsp;N − 45&nbsp;N = 30&nbsp;N`], r: `${F2} = 45&nbsp;N; ${q("R")}′ = 30&nbsp;N` } },
    { id: "p6", nivel: 3, text: "Three collinear forces act on a body: 30&nbsp;N and 45&nbsp;N to the right, 25&nbsp;N to the left. Find the resultant. What force, and in which sense, must be added so that the resultant is zero?",
      cer: [{ l: q("R"), u: "N", v: 50 }, { l: q("F"), u: "N", v: 50 }],
      indiciu: "Add the forces of each sense separately, then subtract.",
      rez: { seDa: [`${F1} = 30&nbsp;N, ${F2} = 45&nbsp;N (to the right)`, `${F3} = 25&nbsp;N (to the left)`], si: ["the data are in SI units"], pasi: ["To the right: 30&nbsp;N + 45&nbsp;N = 75&nbsp;N", `${q("R")} = 75&nbsp;N − 25&nbsp;N = 50&nbsp;N, to the right`, `For the resultant to be zero, a 50&nbsp;N force to the left is needed.`], r: `${q("R")} = 50&nbsp;N to the right; ${q("F")} = 50&nbsp;N to the left` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "A book lies on a table, a lamp hangs from the ceiling, a car drives along a motorway at constant speed. Forces act on each of them, and yet their state does not change. You will find out when we say that forces balance.",
  invata: [
    { t: "p", h: `In a tug of war the teams pull in opposite senses. If they pull equally hard, the rope stays in place although large forces act on it. The forces have <b>cancelled out</b>: their resultant is zero.` },
    { t: "def", titlu: "Balanced forces", h: `<p>The forces acting on a body <b>balance</b> (cancel out) when their resultant is zero: ${q("R")} = 0.</p><p>In this case the body keeps its state: it stays at <b>rest</b> or moves in a <b>straight line at constant speed</b> (its velocity changes neither in value nor in direction).</p>` },
    { t: "fig", id: "echilibru", foto: "img/t23-repaus.webp", h: 668, cap: "Bodies at rest: the forces acting on them balance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 21, y: 40, t: `The tension force ${q("T")}`, d: "The stretched cord pulls the lamp up.", k: ["T", "lampa"] },
        { x: 21, y: 77, t: `The force of gravity ${q("G")}`, d: "The Earth pulls the lamp down. The lamp is at rest, so T = G.", k: ["G1", "lampa"] },
        { x: 71.5, y: 41, t: `The normal reaction ${q("N")}`, d: "The table pushes the book up, perpendicular to the contact surface.", k: ["N", "carte"] },
        { x: 71.5, y: 76, t: `The force of gravity ${q("G")}`, d: "The Earth pulls the book down. The book is at rest, so N = G.", k: ["G2", "carte"] }
      ] },
    { t: "fbox", titlu: "condition of balance (collinear forces)", f: `${q("R")} = 0`, q: ["R"],
      nota: "The sum of the forces in one sense equals the sum of the forces in the opposite sense." },
    { t: "stop", q: "In a tug of war, one team pulls with 80&nbsp;N. In the other team, two children pull with 50&nbsp;N and 30&nbsp;N. What happens to the rope, which was at rest?",
      opt: ["It moves towards the first team", "It stays at rest", "It moves towards the second team"], c: 1,
      ex: "50&nbsp;N + 30&nbsp;N = 80&nbsp;N. The forces balance (R = 0), so the rope stays at rest.",
      indiciu: "Add the forces of the second team and compare them with the force of the first team." },
    { t: "fig", id: "foto-franghie", foto: "img/t23-franghie.webp", alt: "The rope stays at rest because the forces balance.", cap: "The rope stays at rest because the forces balance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 15.3, y: 42, t: "The first team", d: "It pulls to the left with 80&nbsp;N.", k: ["f1"] },
        { x: 76.8, y: 50, t: "The first child", d: "Pulls to the right with 50&nbsp;N.", k: ["f2"] },
        { x: 91.3, y: 47, t: "The second child", d: "Also pulls to the right, with 30&nbsp;N. Together the children pull with 80&nbsp;N.", k: ["f3"] },
        { x: 50, y: 73, t: "The ribbon", d: "It marks the middle of the rope. It stays in place: R = 80&nbsp;N − 80&nbsp;N = 0.", k: ["r"] }
      ] },
    { t: "sim", nume: "forte" },
    { t: "p", h: "Balanced forces do not necessarily mean rest. A car driving along a straight road at constant speed is also in balance: the driving force of the engine is cancelled out by the resistive forces (friction and air resistance). If the driving force becomes larger than the resistance, the car goes faster and faster; if it becomes smaller, the car slows down." },
    { t: "fig", id: "foto-auto", foto: "img/t23-auto.webp", alt: "The car moves at constant speed: the driving force and the resistive forces balance.", cap: "The car moves at constant speed: the driving force and the resistive forces balance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 83, y: 74, t: "The driving force", d: "It points in the direction of motion.", k: ["ft"] },
        { x: 17, y: 74, t: "The resistive forces", d: "Friction and air resistance point opposite to the motion. Together they are equal to the driving force.", k: ["fr"] },
        { x: 50, y: 14, t: "The speed", d: "The resultant is zero, so the speed <span class='mi'>𝓋</span> does not change.", k: ["v"] }
      ] },
    { t: "stop", q: "A parachutist descends vertically at constant speed. What can be said about the forces acting on him?",
      opt: ["The weight is larger than the air resistance", "The forces balance", "No force acts on him"], c: 1,
      ex: "Constant speed in a straight line means balance: the weight is cancelled out by the air resistance.",
      indiciu: "The speed does not change. What does the definition of balance say?" },
    { t: "fig", id: "foto-parasuta", foto: "img/t23-parasuta.webp", alt: "The parachutist comes down at constant speed, so the forces balance.", cap: "The parachutist comes down at constant speed, so the forces balance. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41, y: 86, t: "The force of gravity", d: "The Earth pulls the parachutist and the parachute down.", k: ["g"] },
        { x: 41, y: 8, t: "The air resistance force", d: "It points up, opposite to the motion. It has the same magnitude as the force of gravity.", k: ["fr"] },
        { x: 36, y: 58, t: "The speed", d: "The parachutist is moving down, but the speed <span class='mi'>𝓋</span> stays the same: the body is in balance although it moves.", k: ["v"] }
      ] },
    { t: "exp", titlu: "Experiment", h: "Hook two dynamometers together and pull them in opposite senses, holding them still. What does each one read? Then try with three dynamometers: two pulled in one sense and one in the opposite sense. Check whether the sum of the readings in one sense equals the reading in the opposite sense." },
    { t: "fig", id: "foto-dinamometre", foto: "img/t23-dinamometre.webp", alt: "Two dynamometers hooked together and held still.", cap: "Two dynamometers hooked together and held still. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 24.5, y: 35, t: "The first dynamometer", d: "It is pulled to the left. Read what its pointer shows.", k: ["s"] },
        { x: 75.5, y: 35, t: "The second dynamometer", d: "It is pulled to the right. Compare its reading with the first one.", k: ["d"] },
        { x: 50, y: 62, t: "The hooks", d: "They stay at rest, so the forces balance: both dynamometers show the same force.", k: ["c"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "A body can also be in balance under forces that are not collinear: a chandelier hanging from three chains, a bridge hanging from cables. Then too the resultant of all the forces is zero, but how to add them is learnt later." },
    { t: "p", uz: 1, h: `<b>From everyday life: which forces balance?</b> <table class="tab"><tr><th>Body</th><th>In one direction</th><th>In the opposite direction</th></tr><tr><td>A hanging lamp</td><td>the force of gravity, down</td><td>the force with which the cord holds it, up</td></tr><tr><td>A laptop on a table</td><td>the force of gravity, down</td><td>the force with which the table supports it, up</td></tr><tr><td>A boat on a lake</td><td>the force of gravity, down</td><td>the force with which the water pushes it, up</td></tr><tr><td>A cyclist at constant speed on a straight road</td><td>the driving force, forward</td><td>friction and air resistance, backward</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the chandelier", enunt: `A chandelier with a weight of 45&nbsp;N hangs from the ceiling on 3 identical vertical chains that support it equally. With what force does each chain pull?`,
      seDa: [`${q("G")} = 45&nbsp;N`, `3 chains`], si: [`the data are in SI units`],
      pasi: [`The chandelier is at rest, so ${q("R")} = 0: together the chains pull up with 45&nbsp;N.`, `3 · ${q("F")} = ${q("G")}; ${q("F")} = ${fr(`45&nbsp;N`, `3`)} = 15&nbsp;N`], r: `${q("F")} = 15&nbsp;N` },
    { t: "exemplu", titlu: "Solved problem: the lift cable", enunt: `A lift cabin weighs 5000&nbsp;N and the passengers 2400&nbsp;N. The lift goes up at constant speed. With what force does the cable pull it? Does this force change when the lift is standing at a floor?`,
      seDa: [`<i>G</i><sub>1</sub> = 5000&nbsp;N`, `<i>G</i><sub>2</sub> = 2400&nbsp;N`, `constant speed`], si: [`the data are in SI units`],
      pasi: [`The speed is constant, so the forces balance: ${q("F")} = <i>G</i><sub>1</sub> + <i>G</i><sub>2</sub>`, `${q("F")} = 5000&nbsp;N + 2400&nbsp;N = 7400&nbsp;N`, `At rest the forces balance in the same way, so the force does not change.`], r: `${q("F")} = 7400&nbsp;N in both cases` },
    { t: "ret", titlu: "Remember", h: `<p>Forces balance when their resultant is zero: ${q("R")} = 0. Then the body stays at rest or moves in a straight line at constant speed.</p><p>If the resultant is not zero, the velocity of the body changes.</p>` },
    { t: "marimi", lista: ["R", "G", "T", "N"] },
    { t: "concepte", lista: ["balanced forces", "resultant equal to zero", "rest", "straight line at constant speed"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "The forces acting on a body balance. What can be said about the body?",
      opt: ["It is certainly at rest", "It is certainly moving", "It is at rest or moves in a straight line at constant speed", "It changes its velocity"], c: 2,
      ex: "When the resultant is zero, the body keeps its state: rest or uniform motion in a straight line." },
    { id: "q2", tip: "af", text: "A train moving along a straight track at constant speed is in balance.", c: true, ex: "True: the velocity changes neither in value nor in direction, so the forces cancel out." },
    { id: "q3", tip: "af", text: "If a body is at rest, no force acts on it.", c: false, ex: "False. The book on the table is at rest, but its weight and the reaction of the table act on it and balance each other." },
    { id: "q4", tip: "comp", text: "A lamp hangs still from a cord. Its weight is 25&nbsp;N. The tension in the cord is ___ N.", num: true, c: [25], ex: "The lamp is at rest, so T = G = 25&nbsp;N." },
    { id: "q5", tip: "comp", text: "A body at rest is pulled to the right with 40&nbsp;N and 25&nbsp;N. It is pulled to the left with a force of ___ N.", num: true, c: [65], ex: "Balance: sum to the left = sum to the right = 40&nbsp;N + 25&nbsp;N = 65&nbsp;N." },
    { id: "q6", tip: "mult", text: "Tick the situations in which the forces balance.",
      opt: ["A picture hangs still on the wall", "A bus pulls away from the stop", "A lift goes up at constant speed", "A ball thrown upwards slows down", "A boat floats at rest"], c: [0, 2, 4],
      ex: "The bus pulling away and the ball slowing down change their velocity: the forces do not balance." },
    { id: "q7", tip: "unic", text: "A car drives at constant speed on a straight road. The driving force is 2000&nbsp;N. What is the sum of the resistive forces?",
      opt: ["0", "1000&nbsp;N", "2000&nbsp;N", "4000&nbsp;N"], c: 2, ex: "Uniform motion: the forces balance, so the total resistance is 2000&nbsp;N." },
    { id: "q8", tip: "unic", text: "What happens to the speed of a sledge if the force pulling it becomes smaller than the friction force?",
      opt: ["It stays the same", "It increases", "It decreases"], c: 2, ex: "The resultant points against the motion, so the sledge slows down." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A 200&nbsp;N force acts to the right on a body at rest. The body stays at rest. What force acts on it to the left?",
      cer: [{ l: F2, u: "N", v: 200 }],
      rez: { seDa: [`${F1} = 200&nbsp;N (to the right)`, "the body is at rest"], si: ["the data are in SI units"], pasi: [`The body is in balance: ${q("R")} = ${F1} − ${F2} = 0`, `${F2} = ${F1} = 200&nbsp;N`], r: `${F2} = 200&nbsp;N, to the left` } },
    { id: "p2", nivel: 1, text: "In a tug of war, team A pulls with 800&nbsp;N. Three children pull for team B: two with 300&nbsp;N each and the third with an unknown force. The rope stays at rest. With what force does the third child pull?",
      cer: [{ l: F3, u: "N", v: 200 }],
      indiciu: "In balance, the sum of team B's forces equals team A's force.",
      rez: { seDa: [`${q("F")}<sub>A</sub> = 800&nbsp;N`, `${F1} = ${F2} = 300&nbsp;N`], si: ["the data are in SI units"], pasi: [`${F1} + ${F2} + ${F3} = ${q("F")}<sub>A</sub>`, `${F3} = 800&nbsp;N − 300&nbsp;N − 300&nbsp;N = 200&nbsp;N`], r: `${F3} = 200&nbsp;N` } },
    { id: "p3", nivel: 2, text: "A car tows an aeroplane at constant speed along a straight runway. The tow cable is stretched with a force of 5000&nbsp;N. What resistive force acts on the aeroplane?",
      cer: [{ l: q("Ff"), u: "N", v: 5000 }],
      rez: { seDa: [`${q("Ft")} = 5000&nbsp;N`, "uniform motion in a straight line"], si: ["the data are in SI units"], pasi: [`The motion is uniform, so the forces balance: ${q("Ff")} = ${q("Ft")}`, `${q("Ff")} = 5000&nbsp;N`], r: `${q("Ff")} = 5000&nbsp;N` } },
    { id: "p4", nivel: 2, text: "A swing hangs from two ropes. A child weighing 220&nbsp;N sits on it (the weight of the swing is neglected). Each rope can hold at most 180&nbsp;N. What force stretches each rope? What is the greatest weight of a child who can sit on the swing?",
      cer: [{ l: q("T"), u: "N", v: 110 }, { l: `${q("G")}<sub>max</sub>`, u: "N", v: 360 }],
      indiciu: "The weight of the child is balanced by the two ropes together, half each.",
      rez: { seDa: [`${q("G")} = 220&nbsp;N`, `${q("T")}<sub>max</sub> = 180&nbsp;N`, "2 ropes"], si: ["the data are in SI units"], pasi: [`Balance: 2${q("T")} = ${q("G")}, so ${q("T")} = 220&nbsp;N : 2 = 110&nbsp;N`, `${q("G")}<sub>max</sub> = 2 × 180&nbsp;N = 360&nbsp;N`], r: `${q("T")} = 110&nbsp;N; ${q("G")}<sub>max</sub> = 360&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Two students push a crate across the floor at constant speed, in the same sense, with forces of 120&nbsp;N and 90&nbsp;N. What is the friction force? One of the students stops. How hard must the other push so that the crate still moves at constant speed?",
      cer: [{ l: q("Ff"), u: "N", v: 210 }, { l: q("F"), u: "N", v: 210 }],
      rez: { seDa: [`${F1} = 120&nbsp;N`, `${F2} = 90&nbsp;N`, "uniform motion"], si: ["the data are in SI units"], pasi: [`Balance: ${q("Ff")} = ${F1} + ${F2} = 120&nbsp;N + 90&nbsp;N = 210&nbsp;N`, `Friction stays the same, so a single student must push with ${q("F")} = 210&nbsp;N`], r: `${q("Ff")} = 210&nbsp;N; ${q("F")} = 210&nbsp;N` } },
    { id: "p6", nivel: 3, text: "A body is pulled to the right with forces of 35&nbsp;N and 15&nbsp;N, and to the left with a force of 60&nbsp;N. Is the body in balance? Find the resultant and say what force must be added to the right for balance.",
      cer: [{ l: q("R"), u: "N", v: 10 }, { l: q("F"), u: "N", v: 10 }],
      rez: { seDa: [`to the right: 35&nbsp;N and 15&nbsp;N`, "to the left: 60&nbsp;N"], si: ["the data are in SI units"], pasi: ["To the right: 35&nbsp;N + 15&nbsp;N = 50&nbsp;N", `${q("R")} = 60&nbsp;N − 50&nbsp;N = 10&nbsp;N, to the left: the body is not in balance`, `For balance, add to the right ${q("F")} = 10&nbsp;N`], r: `${q("R")} = 10&nbsp;N to the left;${q("F")} = 10&nbsp;N` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "Any body left free falls towards the Earth. The Earth attracts all the bodies near it. You will find out what this force is called, what it depends on and how it differs from the weight of a body on its support.",
  invata: [
    { t: "p", h: `All bodies attract one another. The force of attraction between ordinary bodies is very small, but it becomes large when one of the bodies has a huge mass, like the Earth. That is why raindrops fall, rivers flow downhill and we stand on the ground. The attraction exerted by planets is called <span class="gl" data-d="The attraction of bodies by a planet, through the gravitational field.">gravitational attraction</span>.` },
    { t: "fig", id: "greutate", foto: "img/t24-pamant.webp", h: 756, cap: "The force of gravity points towards the centre of the Earth, wherever the body is. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43, y: 8, t: "Bodies on the Earth", d: "Wherever they are on the globe, bodies are attracted towards the centre of the planet. \"Down\" means towards the centre of the Earth.", k: ["corpuri", "sageti"] },
        { x: 54.5, y: 57, t: "The centre of the Earth", d: "All the arrows of the force of gravity point towards it.", k: ["centru"] }
      ] },
    { t: "def", titlu: "The force of gravity", h: `<p>The <b>force of gravity</b> ${q("G")} is the force with which the Earth attracts a body.</p><p>It points vertically downwards, towards the centre of the Earth, and is applied at the <b>centre of gravity</b> of the body.</p>` },
    { t: "fbox", titlu: "force of gravity", f: `${q("G")} = ${q("m")} · ${q("g")}`, q: ["G", "m", "g"],
      forme: { m: `${q("m")} = ${fr(q("G"), q("g"))}`, g: `${q("g")} = ${fr(q("G"), q("m"))}` },
      nota: "On the Earth g ≈ 9.8&nbsp;N/kg. In problems we take g = 10&nbsp;N/kg unless told otherwise." },
    { t: "def", titlu: "Gravitational field strength", h: `<p>The quantity ${q("g")} is called the <b>gravitational field strength</b>. It shows with what force the planet attracts a body with a mass of 1&nbsp;kg. It is measured in <b>newtons per kilogram</b>: [${q("g")}] = N/kg.</p><p>On the Earth, a 1&nbsp;kg body is attracted with about 9.8&nbsp;N.</p>` },
    { t: "p", h: "The value of g differs from planet to planet: <b>Earth</b> ≈ 9.8&nbsp;N/kg; <b>Moon</b> ≈ 1.6&nbsp;N/kg; <b>Mars</b> ≈ 3.7&nbsp;N/kg; <b>Jupiter</b> ≈ 24.8&nbsp;N/kg. An astronaut's mass is the same everywhere, but the force of gravity on him on the Moon is about 6 times smaller than on the Earth." },
    { t: "sim", nume: "dinamometru" },
    { t: "stop", q: "An astronaut with a mass of 80&nbsp;kg flies from the Earth to the Moon. What changes?",
      opt: ["Only the mass", "Only the force of gravity", "Both the mass and the force of gravity", "Nothing"], c: 1,
      ex: "Mass does not depend on place. The force of gravity depends on g, which is smaller on the Moon.",
      indiciu: "Which of the quantities depends on the planet?" },
    { t: "fig", id: "foto-luna", foto: "img/t24-luna.webp", alt: "The force of gravity on an 80&nbsp;kg astronaut on the Moon, compared with that on the Earth.", cap: "The force of gravity on an 80&nbsp;kg astronaut on the Moon, compared with that on the Earth. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27, y: 52, t: "The mass", d: "m = 80&nbsp;kg both on the Earth and on the Moon. Mass does not depend on the place.", k: ["m"] },
        { x: 60, y: 48, t: "On the Moon", d: "G = 80&nbsp;kg × 1.6&nbsp;N/kg = 128&nbsp;N.", k: ["l"] },
        { x: 80, y: 58, t: "On the Earth", d: "G = 80&nbsp;kg × 9.8&nbsp;N/kg = 784&nbsp;N, about 6 times more than on the Moon.", k: ["p"] }
      ] },
    { t: "p", h: "The book on the table is attracted by the Earth and, in turn, presses on the table. A body hanging from a thread stretches it. The force with which the body acts on the support or the thread has a name of its own." },
    { t: "fig", id: "greutatePondere", foto: "img/t24-carte.webp", h: 756, cap: "The force of gravity and the weight have the same value, but they are applied to different bodies. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 41, y: 54, t: `The force of gravity ${q("G")}`, d: "It acts on the body and is applied at its centre of gravity.", k: ["G"] },
        { x: 60, y: 82, t: `The weight ${q("P")}`, d: "It acts on the table and is applied at the point of contact. For a body at rest on a horizontal support, P = G.", k: ["P", "masa"] },
        { x: 45, y: 25, t: `The normal reaction ${q("N")}`, d: "The table acts on the body, upwards. It balances the force of gravity: N = G.", k: ["N"] }
      ] },
    { t: "def", titlu: "Weight", h: `<p>The <b>weight</b> ${q("P")} is the force with which a body presses on its support or stretches the thread it hangs from. It is applied to the <b>support</b> or the <b>thread</b>, not to the body.</p><p>For a body at rest on a horizontal support or hanging from a thread: ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")}.</p>` },
    { t: "stop", q: "Which force is applied to the <b>table</b> on which a book lies?",
      opt: ["The force of gravity on the book", "The weight of the book", "The normal reaction"], c: 1,
      ex: "The weight is the force with which the book presses on the table. The force of gravity and the normal reaction are applied to the book.",
      indiciu: "Think about which body each force acts on." },
    { t: "exemplu", enunt: "The force of gravity on a stork is 90&nbsp;N. What is its mass? (g = 10&nbsp;N/kg)",
      seDa: [`${q("G")} = 90&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"],
      pasi: [`${q("G")} = ${q("m")} · ${q("g")}, so ${q("m")} = ${fr(q("G"), q("g"))}`, `${q("m")} = ${fr("90&nbsp;N", "10&nbsp;N/kg")} = 9&nbsp;kg`], r: `${q("m")} = 9&nbsp;kg` },
    { t: "fig", id: "foto-barza", foto: "img/t24-barza.webp", alt: "The force of gravity on the stork in the example.", cap: "The force of gravity on the stork in the example. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 63, y: 44, t: "The centre of gravity", d: "The force of gravity is applied here.", k: ["c"] },
        { x: 47, y: 80, t: "The force of gravity", d: "The Earth pulls the stork vertically down with G = 90&nbsp;N, so m = 9&nbsp;kg.", k: ["g"] }
      ] },
    { t: "ext", titlu: "For the curious", h: "Astronauts on a space station \"float\" in the cabin. The Earth attracts them there too, so the force of gravity on them is not zero. But the station and the astronauts move around the Earth together, and the astronauts do not press on the floor: their weight is zero. This state is called <b>weightlessness</b>." },
    { t: "ret", titlu: "Remember", h: `<p>The force of gravity ${q("G")} = ${q("m")} · ${q("g")} is applied to the body and points towards the centre of the planet. ${q("g")} is the gravitational field strength, in N/kg.</p><p>The weight ${q("P")} is applied to the support or the thread. For a body at rest on a horizontal support, ${q("P")} = ${q("G")}.</p>` },
    { t: "marimi", lista: ["G", "m", "g", "P", "N"] },
    { t: "concepte", lista: ["gravitational attraction", "force of gravity", "centre of gravity", "gravitational field strength", "weight", "weightlessness"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which way does the force of gravity point?",
      opt: ["Always downwards, towards the centre of the Earth", "In the direction of the body's motion", "Perpendicular to the supporting surface", "Upwards"], c: 0,
      ex: "The Earth attracts bodies towards its centre: vertically downwards." },
    { id: "q2", tip: "af", text: "The mass of a body is smaller on the Moon than on the Earth.", c: false, ex: "False. Mass does not depend on place; only the force of gravity changes." },
    { id: "q3", tip: "af", text: "The weight of a book lying on a table is applied to the table.", c: true, ex: "True: the weight is the force with which the book presses on the table." },
    { id: "q4", tip: "comp", text: "The SI unit of gravitational field strength is ___ .", c: ["n/kg", "newton per kilogram", "newtons per kilogram", "n:kg"], ex: "[g] = N/kg." },
    { id: "q5", tip: "comp", text: `A school bag has a mass of 4&nbsp;kg. The force of gravity on it (g = 10&nbsp;N/kg) is ${q("G")} = ___ N.`, num: true, c: [40], ex: "G = 4&nbsp;kg × 10&nbsp;N/kg = 40&nbsp;N." },
    { id: "q6", tip: "comp", text: `The force of gravity on a body is 3&nbsp;N (g = 10&nbsp;N/kg). Its mass is ${q("m")} = ___ kg.`, num: true, c: [0.3], ex: "m = 3&nbsp;N : 10&nbsp;N/kg = 0.3&nbsp;kg." },
    { id: "q7", tip: "pot", text: "Match each force with the body it acts on (the book lies on the table).",
      st: [`force of gravity ${q("G")}`, `weight ${q("P")}`, `normal reaction ${q("N")}`], dr: ["on the book", "on the table"], c: [0, 1, 0] },
    { id: "q8", tip: "unic", text: "On which celestial body is the force of gravity on the same body the greatest?",
      opt: ["the Moon (1.6&nbsp;N/kg)", "Mars (3.7&nbsp;N/kg)", "the Earth (9.8&nbsp;N/kg)", "Jupiter (24.8&nbsp;N/kg)"], c: 3, ex: "For the same mass, G is greater where g is greater." },
    { id: "q9", tip: "unic", text: "A dynamometer with a body hanging still from it reads 5&nbsp;N. What does it actually show?",
      opt: ["The mass of the body", "The weight of the body, here equal to the force of gravity", "The density of the body"], c: 1, ex: "The body stretches the spring with the force called weight. At rest, it equals the force of gravity." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Find the force of gravity on a bag with a mass of 2.5&nbsp;kg. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("G"), u: "N", v: 25 }],
      rez: { seDa: [`${q("m")} = 2.5&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("G")} = ${q("m")} · ${q("g")}; &nbsp; ${q("G")} = 2.5&nbsp;kg × 10&nbsp;N/kg = 25&nbsp;N`], r: `${q("G")} = 25&nbsp;N` } },
    { id: "p2", nivel: 1, text: "The force of gravity on a church bell is 4900&nbsp;N. What is its mass? (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 490 }],
      rez: { seDa: [`${q("G")} = 4900&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("m")} = ${fr(q("G"), q("g"))}; &nbsp; ${q("m")} = ${fr("4900&nbsp;N", "10&nbsp;N/kg")} = 490&nbsp;kg`], r: `${q("m")} = 490&nbsp;kg` } },
    { id: "p3", nivel: 1, text: "A body with a mass of 300&nbsp;g hangs still from a dynamometer. What does the dynamometer read? (g = 10&nbsp;N/kg)",
      cer: [{ l: q("P"), u: "N", v: 3 }],
      rez: { seDa: [`${q("m")} = 300&nbsp;g`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("m")} = 0.3&nbsp;kg`], pasi: [`The body is at rest, so ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")}`, `${q("P")} = 0.3&nbsp;kg × 10&nbsp;N/kg = 3&nbsp;N`], r: "the dynamometer reads 3&nbsp;N" } },
    { id: "p4", nivel: 2, text: "The force of gravity on a body on the Earth is 16&nbsp;N (g = 10&nbsp;N/kg). Find its mass and the force of gravity on it on the Moon, where g = 1.6&nbsp;N/kg.",
      cer: [{ l: q("m"), u: "kg", v: 1.6 }, { l: `${q("G")}<sub>L</sub>`, u: "N", v: 2.56 }],
      indiciu: "The mass is found on the Earth and stays the same on the Moon.",
      rez: { seDa: [`${q("G")} = 16&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`, `${q("g")}<sub>L</sub> = 1.6&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("m")} = ${fr(q("G"), q("g"))}; &nbsp; ${q("m")} = ${fr("16&nbsp;N", "10&nbsp;N/kg")} = 1.6&nbsp;kg`, `${q("G")}<sub>L</sub> = ${q("m")} · ${q("g")}<sub>L</sub>; &nbsp; ${q("G")}<sub>L</sub> = 1.6&nbsp;kg × 1.6&nbsp;N/kg = 2.56&nbsp;N`], r: `${q("m")} = 1.6&nbsp;kg; ${q("G")}<sub>L</sub> = 2.56&nbsp;N` } },
    { id: "p5", nivel: 2, text: "The landing module of a spacecraft has a mass of 14&nbsp;700&nbsp;kg. Find the force of gravity on it on the Moon (g = 1.6&nbsp;N/kg) and on the Earth (g = 10&nbsp;N/kg). How many times smaller is it on the Moon?",
      cer: [{ l: `${q("G")}<sub>L</sub>`, u: "N", v: 23520 }, { l: `${q("G")}<sub>P</sub>`, u: "N", v: 147000 }, { l: "how many times", u: "", v: 6.25 }],
      rez: { seDa: [`${q("m")} = 14&nbsp;700&nbsp;kg`, `${q("g")}<sub>L</sub> = 1.6&nbsp;N/kg`, `${q("g")}<sub>P</sub> = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("G")}<sub>L</sub> = 14&nbsp;700&nbsp;kg × 1.6&nbsp;N/kg = 23&nbsp;520&nbsp;N`, `${q("G")}<sub>P</sub> = 14&nbsp;700&nbsp;kg × 10&nbsp;N/kg = 147&nbsp;000&nbsp;N`, "147&nbsp;000&nbsp;N : 23&nbsp;520&nbsp;N = 6.25"], r: `${q("G")}<sub>L</sub> = 23&nbsp;520&nbsp;N; ${q("G")}<sub>P</sub> = 147&nbsp;000&nbsp;N; 6.25 times` } },
    { id: "p6", nivel: 3, text: "A stack of 9 bricks measuring 20&nbsp;cm × 10&nbsp;cm × 6&nbsp;cm stands on the floor. The density of brick is 2200&nbsp;kg/m³. Find the mass of the stack and its weight (g = 10&nbsp;N/kg).",
      cer: [{ l: q("m"), u: "kg", v: 23.76 }, { l: q("P"), u: "N", v: 237.6 }],
      indiciu: "Find the volume of one brick, then its mass: m = ρ · V.",
      rez: { seDa: ["9 bricks", "20&nbsp;cm × 10&nbsp;cm × 6&nbsp;cm", `${q("rho")} = 2200&nbsp;kg/m³`, `${q("g")} = 10&nbsp;N/kg`], si: ["0.2&nbsp;m × 0.1&nbsp;m × 0.06&nbsp;m"], pasi: [`${q("V")}<sub>1</sub> = 0.2&nbsp;m × 0.1&nbsp;m × 0.06&nbsp;m = 0.0012&nbsp;m³`, `${q("m")}<sub>1</sub> = ${q("rho")} · ${q("V")}<sub>1</sub> = 2200&nbsp;kg/m³ × 0.0012&nbsp;m³ = 2.64&nbsp;kg`, `${q("m")} = 9 × 2.64&nbsp;kg = 23.76&nbsp;kg`, `The stack is at rest on the floor: ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")} = 23.76&nbsp;kg × 10&nbsp;N/kg = 237.6&nbsp;N`], r: `${q("m")} = 23.76&nbsp;kg; ${q("P")} = 237.6&nbsp;N` } }
  ]
};

/* ===================== 2.5 ===================== */
const dl = q("dl"), l0 = q("l0"), Fel = q("Fel"), k = q("k");
T["2-5"] = {
  intro: "A stretched spring pulls back, a squashed ball springs back into shape, a trampoline throws you up. Elastically deformed bodies act with a force that brings them back to their initial shape. You will find out what this force depends on and how to calculate it.",
  invata: [
    { t: "p", h: `When you stretch a spring, you feel it pulling your hand back. The more you stretch it, the harder it pulls. The force that appears when a body is elastically deformed and tends to bring it back to its initial shape is called the <span class="gl" data-d="The force that appears when a body is elastically deformed and points opposite to the deformation.">elastic force</span>.` },
    { t: "fig", id: "foto-trambulina", foto: "img/t25-trambulina.webp", alt: "The deformed trampoline pushes the child up.", cap: "The deformed trampoline pushes the child up. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 49, y: 70, t: "The deformation", d: "The child presses on the mat and it bends down.", k: ["d"] },
        { x: 72, y: 50, t: "The elastic force F<sub>el</sub>", d: "The mat acts on the child upwards, opposite to the deformation.", k: ["f"] },
        { x: 18, y: 92, t: "The springs", d: "They stretch when the mat goes down and pull it back to its initial shape.", k: ["r"] }
      ] },
    { t: "fig", id: "resort", foto: "img/t25-resort.webp", h: 657, cap: "The undeformed spring and the spring stretched by a hanging body. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 9.5, y: 39, t: `Initial length ${l0}`, d: "The length of the undeformed spring.", k: ["l0"] },
        { x: 91, y: 39, t: `Length ${q("l")}`, d: "The length of the stretched spring.", k: ["l"] },
        { x: 54.5, y: 60, t: `Extension ${dl}`, d: `How much the spring has lengthened: ${dl} = ${q("l")} − ${l0}.`, k: ["dl"] },
        { x: 62, y: 77, t: `Elastic force ${Fel}`, d: "The spring acts on the body upwards, opposite to the deformation.", k: ["Fel"] },
        { x: 90, y: 80, t: `Deforming force ${q("Fdef")}`, d: "The body pulls the spring down and deforms it. In balance, the elastic force and the deforming force are equal.", k: ["Fdef"] }
      ] },
    { t: "def", titlu: "The elastic force", h: `<p>The <b>elastic force</b> ${Fel} appears when a body is elastically deformed and points <b>opposite to the deformation</b>.</p><p>When the deformation has stopped (the body is in balance), the elastic force equals the <b>deforming force</b>: ${Fel} = ${q("Fdef")}.</p>` },
    { t: "def", titlu: "Absolute extension", h: `<p>The <b>absolute extension</b> (deformation) ${dl} shows how much the length of the body has changed: ${dl} = |${q("l")} − ${l0}|.</p><p>When stretched, the spring gets longer; when compressed, it gets shorter; the extension is always taken as positive.</p>` },
    { t: "exp", titlu: "Experiment", h: "Hang a spring from a stand and measure its length. Hang 1, 2, 3, 4 bodies of 100&nbsp;g from it in turn and measure the extension each time. Record the data in a table. Do you notice that when the force is twice as large, the extension is twice as large?" },
    { t: "ist", titlu: "Robert Hooke (1635–1703)", h: "English scientist. He studied the deformation of springs and found that, for elastic deformations, the force is proportional to the extension. He built microscopes and was the first to use the word \"cell\" in biology." },
    { t: "fbox", titlu: "Hooke's law", f: `${Fel} = ${k} · ${dl}`, q: ["Fel", "k", "dl"],
      forme: { k: `${k} = ${fr(Fel, dl)}`, dl: `${dl} = ${fr(Fel, k)}` },
      nota: "The law holds only for elastic deformations, that is, ones that are not too large." },
    { t: "def", titlu: "Spring constant", h: `<p>The <b>spring constant</b> (stiffness) ${k} shows what force is needed to deform the spring by one metre. It is measured in <b>newtons per metre</b>: [${k}] = N/m.</p><p>It depends on the material of the spring, the thickness of the wire, the diameter and the number of coils. A "stiff" spring has a large k.</p>` },
    { t: "fig", id: "graficFel", foto: "img/t16-foaie.webp", h: 756, cap: "The elastic force as a function of extension, for two springs. The graph is a straight line through the origin. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 43, y: 26, t: "Spring 1", d: "At 2&nbsp;cm the force is 4&nbsp;N: k = 4&nbsp;N : 0.02&nbsp;m = 200&nbsp;N/m. A steeper line means a stiffer spring.", k: ["A"] },
        { x: 76, y: 63, t: "Spring 2", d: "At 2&nbsp;cm the force is 2&nbsp;N: k = 2&nbsp;N : 0.02&nbsp;m = 100&nbsp;N/m.", k: ["B"] }
      ] },
    { t: "sim", nume: "resort" },
    { t: "stop", q: `A spring has ${k} = 50&nbsp;N/m and is stretched by 10&nbsp;cm. What elastic force appears?`,
      opt: ["500&nbsp;N", "5&nbsp;N", "0.5&nbsp;N", "60&nbsp;N"], c: 1,
      ex: "Δl = 10&nbsp;cm = 0.1&nbsp;m; F<sub>el</sub> = 50&nbsp;N/m × 0.1&nbsp;m = 5&nbsp;N.",
      indiciu: "First convert the extension to metres." },
    { t: "p", h: `The tension in a thread ${q("T")} and the normal reaction of a support ${q("N")} are also elastic forces: the thread stretches very little and the table bends very little under the body. The deformations are so small that we do not notice them, but the forces appear.` },
    { t: "fig", id: "foto-minge", foto: "img/t25-minge.webp", alt: "The ball flattened on contact with the floor.", cap: "The ball flattened on contact with the floor. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27, y: 86, t: "The deformation", d: "The ball is flattened a lot, while the floor deforms so little that we do not notice.", k: ["d"] },
        { x: 61, y: 41, t: "The normal reaction N", d: "It is an elastic force: the floor pushes the ball up, perpendicular to the surface.", k: ["n"] }
      ] },
    { t: "exemplu", enunt: "A body with a mass of 2&nbsp;kg is hung from a spring with a spring constant of 400&nbsp;N/m. How much does the spring stretch? (g = 10&nbsp;N/kg)",
      seDa: [`${k} = 400&nbsp;N/m`, `${q("m")} = 2&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"],
      pasi: [`In balance ${Fel} = ${q("G")} = ${q("m")} · ${q("g")} = 2&nbsp;kg × 10&nbsp;N/kg = 20&nbsp;N`, `${dl} = ${fr(Fel, k)}; &nbsp; ${dl} = ${fr("20&nbsp;N", "400&nbsp;N/m")} = 0.05&nbsp;m = 5&nbsp;cm`], r: `${dl} = 5&nbsp;cm` },
    { t: "ret", titlu: "Remember", h: `<p>The elastic force points opposite to the deformation. Hooke's law: ${Fel} = ${k} · ${dl}, where ${dl} = |${q("l")} − ${l0}|.</p><p>The spring constant ${k} is measured in N/m and shows how stiff the spring is.</p>` },
    { t: "marimi", lista: ["Fel", "Fdef", "k", "dl", "l0", "l"] },
    { t: "concepte", lista: ["elastic force", "deforming force", "absolute extension", "Hooke's law", "spring constant", "tension force", "normal reaction"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which way does the elastic force of a stretched spring point?",
      opt: ["In the sense of the extension", "Opposite to the deformation", "Always downwards", "Always upwards"], c: 1, ex: "The elastic force tends to bring the spring back to its initial shape, so it points opposite to the deformation." },
    { id: "q2", tip: "af", text: "If the extension of a spring increases 3 times, the elastic force increases 3 times.", c: true, ex: `True: ${Fel} = ${k} · ${dl}, the force is proportional to the extension.` },
    { id: "q3", tip: "af", text: "The spring constant depends on the force with which we stretch the spring.", c: false, ex: "False. k depends on the spring: material, wire thickness, coils. A larger force gives a larger extension, while k stays the same." },
    { id: "q4", tip: "comp", text: "The SI unit of the spring constant is ___ .", c: ["n/m", "newton per metre", "newton per meter", "newtons per metre", "n:m"], ex: "[k] = N/m." },
    { id: "q5", tip: "comp", text: `The initial length of a spring is 12&nbsp;cm and after stretching it is 15&nbsp;cm. The extension is ${dl} = ___ cm.`, num: true, c: [3], ex: "Δl = 15&nbsp;cm − 12&nbsp;cm = 3&nbsp;cm." },
    { id: "q6", tip: "comp", text: `A spring with ${k} = 200&nbsp;N/m is stretched by 0.03&nbsp;m. ${Fel} = ___ N`, num: true, c: [6], ex: "200&nbsp;N/m × 0.03&nbsp;m = 6&nbsp;N." },
    { id: "q7", tip: "unic", text: "Two springs are stretched by the same force. The first stretches by 2&nbsp;cm, the second by 5&nbsp;cm. Which spring has the larger spring constant?",
      opt: ["The first", "The second", "They have the same constant"], c: 0, ex: "For the same force, the stiffer spring stretches less." },
    { id: "q8", tip: "mult", text: "Tick the forces that are, by their nature, elastic forces.",
      opt: ["the tension in a thread", "force of gravity", "the normal reaction of the table", "the force with which a drawn bow shoots the arrow"], c: [0, 2, 3],
      ex: "The force of gravity is due to gravitational attraction, not to deformation." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A spring with a spring constant of 200&nbsp;N/m is stretched by 3&nbsp;cm. Find the elastic force.",
      cer: [{ l: Fel, u: "N", v: 6 }],
      rez: { seDa: [`${k} = 200&nbsp;N/m`, `${dl} = 3&nbsp;cm`], si: [`${dl} = 0.03&nbsp;m`], pasi: [`${Fel} = ${k} · ${dl}; &nbsp; ${Fel} = 200&nbsp;N/m × 0.03&nbsp;m = 6&nbsp;N`], r: `${Fel} = 6&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A 20&nbsp;N force stretches a spring by 4&nbsp;cm. Find the spring constant.",
      cer: [{ l: k, u: "N/m", v: 500 }],
      rez: { seDa: [`${Fel} = 20&nbsp;N`, `${dl} = 4&nbsp;cm`], si: [`${dl} = 0.04&nbsp;m`], pasi: [`${k} = ${fr(Fel, dl)}; &nbsp; ${k} = ${fr("20&nbsp;N", "0.04&nbsp;m")} = 500&nbsp;N/m`], r: `${k} = 500&nbsp;N/m` } },
    { id: "p3", nivel: 1, text: "How much does a spring with a spring constant of 40&nbsp;N/m stretch under a 4&nbsp;N force?",
      cer: [{ l: dl, u: "m", v: 0.1 }],
      rez: { seDa: [`${k} = 40&nbsp;N/m`, `${Fel} = 4&nbsp;N`], si: ["the data are in SI units"], pasi: [`${dl} = ${fr(Fel, k)}; &nbsp; ${dl} = ${fr("4&nbsp;N", "40&nbsp;N/m")} = 0.1&nbsp;m = 10&nbsp;cm`], r: `${dl} = 0.1&nbsp;m` } },
    { id: "p4", nivel: 2, text: "A spring stretches by 3&nbsp;cm under a 15&nbsp;N force. How much will it stretch under a 25&nbsp;N force?",
      cer: [{ l: k, u: "N/m", v: 500 }, { l: dl, u: "cm", v: 5 }],
      indiciu: "First find the spring constant.",
      rez: { seDa: [`${q("F")}<sub>1</sub> = 15&nbsp;N`, `${dl}<sub>1</sub> = 3&nbsp;cm`, `${q("F")}<sub>2</sub> = 25&nbsp;N`], si: [`${dl}<sub>1</sub> = 0.03&nbsp;m`], pasi: [`${k} = ${fr(`${q("F")}<sub>1</sub>`, `${dl}<sub>1</sub>`)} = ${fr("15&nbsp;N", "0.03&nbsp;m")} = 500&nbsp;N/m`, `${dl}<sub>2</sub> = ${fr(`${q("F")}<sub>2</sub>`, k)} = ${fr("25&nbsp;N", "500&nbsp;N/m")} = 0.05&nbsp;m = 5&nbsp;cm`], r: `${k} = 500&nbsp;N/m; ${dl}<sub>2</sub> = 5&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "A person with a mass of 60&nbsp;kg stands on spring scales. The spring constant is 15&nbsp;000&nbsp;N/m. How much is the spring compressed? (g = 10&nbsp;N/kg)",
      cer: [{ l: dl, u: "cm", v: 4 }],
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `${k} = 15&nbsp;000&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`In balance ${Fel} = ${q("G")} = ${q("m")} · ${q("g")} = 60&nbsp;kg × 10&nbsp;N/kg = 600&nbsp;N`, `${dl} = ${fr(Fel, k)} = ${fr("600&nbsp;N", "15&nbsp;000&nbsp;N/m")} = 0.04&nbsp;m = 4&nbsp;cm`], r: `${dl} = 4&nbsp;cm` } },
    { id: "p6", nivel: 2, text: "A spring has an initial length of 10&nbsp;cm and a spring constant of 50&nbsp;N/m. After a body was hung from it, its length became 15&nbsp;cm. Find the mass of the body. (g = 10&nbsp;N/kg)",
      cer: [{ l: Fel, u: "N", v: 2.5 }, { l: q("m"), u: "kg", v: 0.25 }],
      rez: { seDa: [`${l0} = 10&nbsp;cm`, `${q("l")} = 15&nbsp;cm`, `${k} = 50&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: [`${l0} = 0.1&nbsp;m; ${q("l")} = 0.15&nbsp;m`], pasi: [`${dl} = ${q("l")} − ${l0} = 0.15&nbsp;m − 0.1&nbsp;m = 0.05&nbsp;m`, `${Fel} = ${k} · ${dl} = 50&nbsp;N/m × 0.05&nbsp;m = 2.5&nbsp;N`, `${Fel} = ${q("G")} = ${q("m")} · ${q("g")}, so ${q("m")} = ${fr("2.5&nbsp;N", "10&nbsp;N/kg")} = 0.25&nbsp;kg`], r: `${Fel} = 2.5&nbsp;N; ${q("m")} = 0.25&nbsp;kg` } },
    { id: "p7", nivel: 3, text: "A student measured the extension of a spring for several forces. Plot the graph F<sub>el</sub>(Δl) and find the spring constant.",
      cer: [{ l: k, u: "N/m", v: 50 }],
      indiciu: "Choose a point on the line and divide the force by the extension, expressed in metres.",
      constr: { xh: `${dl}, cm`, yh: `${Fel}, N`, puncte: [[0, 0], [1, 0.5], [2, 1], [3, 1.5], [4, 2]],
        axe: { x0: 0, x1: 4, dx: 1, y0: 0, y1: 2.5, dy: 0.5, xu: "Δ<tspan font-style=\"italic\">l</tspan>, cm", yu: "<tspan font-style=\"italic\">F</tspan><tspan dy=\"4\" font-size=\"11\">el</tspan><tspan dy=\"-4\">, N</tspan>" } },
      rez: { seDa: ["table of measurements"], si: ["2&nbsp;cm = 0.02&nbsp;m"], pasi: ["The graph is a straight line through the origin: the force is proportional to the extension.", `For ${dl} = 2&nbsp;cm: ${Fel} = 1&nbsp;N`, `${k} = ${fr(Fel, dl)} = ${fr("1&nbsp;N", "0.02&nbsp;m")} = 50&nbsp;N/m`], r: `${k} = 50&nbsp;N/m` } }
  ]
};

/* ===================== 2.6 ===================== */
const Ff = q("Ff"), Ft = q("Ft"), mu = q("mu");
T["2-6"] = {
  intro: "A book pushed along a table stops by itself, a sledge moves with difficulty on asphalt, and on ice we slide easily. Everywhere a force appears that opposes motion. You will find out where the friction force comes from, how it is measured and how we can reduce or increase it.",
  invata: [
    { t: "p", h: `If you push a book along the table and let it go, it slows down and stops. Something acts on it opposite to the motion. This force appears where two bodies touch and is called the <span class="gl" data-d="The force that appears where two bodies touch and opposes their motion relative to each other.">friction force</span>.` },
    { t: "fig", id: "frecare", foto: "img/t26-corp.webp", h: 756, cap: "The body is pulled at constant speed with the dynamometer. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 60, y: 40, t: `Pulling force ${Ft}`, d: "The force with which the dynamometer pulls the body. Its value is read on the scale.", k: ["Ft"] },
        { x: 8, y: 59, t: `Friction force ${Ff}`, d: "It acts along the contact surface, opposite to the motion.", k: ["Ff"] },
        { x: 33, y: 17, t: "Constant speed", d: "The body moves at constant speed, so the forces balance: the friction force equals the reading of the dynamometer.", k: ["v"] },
        { x: 37, y: 78, t: "Rough spots", d: "Seen under a microscope, \"smooth\" surfaces have tiny bumps that catch on one another.", k: ["asp"] }
      ] },
    { t: "def", titlu: "The friction force", h: `<p>The <b>friction force</b> ${Ff} appears where two bodies touch, points along the contact surface and opposes the motion (or the tendency to move) of the body.</p><p>Causes of friction: the <b>rough spots</b> of the surfaces, which catch on one another, and the <b>attraction of molecules</b>, which matters for very smooth surfaces.</p>` },
    { t: "fig", id: "foto-asperitati", foto: "img/t26-asperitati.webp", alt: "Two surfaces in contact, highly magnified.", cap: "Two surfaces in contact, highly magnified. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51, y: 41, t: "The asperities", d: "The peaks of one surface fit between the peaks of the other and catch when the bodies slide.", k: ["a"] },
        { x: 13.5, y: 66, t: "The contact", d: "The bodies touch only in a few places. Elsewhere, gaps remain between them.", k: ["g"] }
      ] },
    { t: "p", h: `To measure the friction force, we pull the body with the dynamometer so that it moves at <b>constant speed</b>. Then the pulling force and the friction force balance: ${Ff} = ${Ft}, and the dynamometer shows the friction force itself.` },
    { t: "sim", nume: "frecare" },
    { t: "stop", q: "A crate is pulled across the floor at constant speed with a dynamometer that reads 12&nbsp;N. What is the friction force?",
      opt: ["0", "6&nbsp;N", "12&nbsp;N", "24&nbsp;N"], c: 2, ex: "Uniform motion: the forces balance, so F<sub>f</sub> = 12&nbsp;N.",
      indiciu: "What does it mean that the crate moves at constant speed?" },
    { t: "p", h: "Experiments show that the sliding friction force depends on the <b>kind and condition of the surfaces</b> (wood on wood, steel on ice, wet or dry surfaces) and on the <b>force with which the body presses on the surface</b>: a body twice as heavy has twice the friction. It <b>does not depend on the area of contact</b>: a brick pulled on its large face or on its edge has the same friction." },
    { t: "fbox", titlu: "sliding friction force", f: `${Ff} = ${mu} · ${q("N")}`, q: ["Ff", "mu", "N"],
      forme: { mu: `${mu} = ${fr(Ff, q("N"))}`, N: `${q("N")} = ${fr(Ff, mu)}` },
      nota: `On a horizontal surface ${q("N")} = ${q("G")}. Friction is often given as a percentage of the weight: "friction is 40&nbsp;%" means ${mu} = 0.4.` },
    { t: "fig", id: "rostogolire", foto: "img/s-depozit.webp", h: 756, cap: "The same body, pulled sliding and on rollers. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.5, y: 38, t: "Sliding friction", d: "The body slides on the surface; the rough spots catch along the whole path.", k: ["alun"] },
        { x: 73.5, y: 32, t: "Rolling friction", d: "The body is placed on rollers. Rolling friction is tens of times smaller than sliding friction.", k: ["rost"] }
      ] },
    { t: "def", titlu: "Kinds of friction", h: "<p><b>Static friction</b> stops a body from starting to move: the wardrobe does not move if you push it gently.</p><p><b>Sliding friction</b> appears when one body slides on another.</p><p><b>Rolling friction</b> appears when one body rolls on another; it is much smaller than sliding friction.</p>" },
    { t: "p", h: "Friction can be <b>useful</b>: thanks to it we walk without slipping, car wheels do not spin, a nail stays in the wall, a knot does not come undone. It can also be <b>harmful</b>: machine parts wear out and heat up. Friction is <b>reduced</b> with lubricants (oil, grease), ball bearings and wheels. It is <b>increased</b> by sprinkling sand on ice, with chains on wheels, and with the tread of tyres and soles." },
    { t: "stop", q: "Which measure <b>increases</b> friction?",
      opt: ["Oiling the hinges", "Fitting ball bearings", "Sprinkling sand on ice", "Polishing the surface"], c: 2,
      ex: "Sand makes the surface rougher and stops slipping. The other measures reduce friction." },
    { t: "fig", id: "foto-utila", foto: "img/t26-utila.webp", h: 668, alt: "Friction increased on purpose and friction reduced on purpose.", cap: "Friction increased on purpose and friction reduced on purpose. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 40, y: 86, t: "Sand on ice", d: "It makes the surface rougher, so it <b>increases</b> friction and we do not slip.", k: ["n"] },
        { x: 6, y: 86, t: "The grooved sole", d: "The rubber tread grips the surface and <b>increases</b> friction.", k: ["t"] },
        { x: 75, y: 50, t: "The oiled ball bearing", d: "The balls replace sliding with rolling, and the oil <b>reduces</b> friction even more.", k: ["b"] }
      ] },
    { t: "ist", img: "img/savant-leonardo.webp", sursa: "Francesco Melzi, c. 1515", titlu: "Leonardo da Vinci (1452–1519)", h: "Italian painter, engineer and scientist. He studied friction with wooden blocks pulled by weights and noticed that it does not depend on the area of contact but on the force with which the body presses on the surface." },
    { t: "p", uz: 1, h: `<b>From everyday life: friction, friend or foe?</b> <table class="tab"><tr><th>Situation</th><th>Friction is</th><th>What we do</th></tr><tr><td>Bicycle brakes</td><td>useful</td><td>we use rubber brake pads</td></tr><tr><td>An icy pavement</td><td>useful</td><td>we spread sand</td></tr><tr><td>A squeaking hinge</td><td>harmful</td><td>we oil it</td></tr><tr><td>A heavy suitcase</td><td>harmful</td><td>we fit wheels</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: moving the wardrobe", enunt: `A 60&nbsp;kg wardrobe has to be moved uniformly across the floor. The coefficient of friction is 0.4. With felt stuck on its feet it falls to 0.2. What force is needed in each case? (${q("g")} = 10&nbsp;N/kg)`,
      seDa: [`${q("m")} = 60&nbsp;kg`, `<i>μ</i><sub>1</sub> = 0.4; <i>μ</i><sub>2</sub> = 0.2`, `${q("g")} = 10&nbsp;N/kg`], si: [`the data are in SI units`],
      pasi: [`${q("N")} = ${q("G")} = ${q("m")} · ${q("g")} = 60 × 10&nbsp;N = 600&nbsp;N`, `<i>F</i><sub>1</sub> = <i>μ</i><sub>1</sub> · ${q("N")} = 0.4 × 600&nbsp;N = 240&nbsp;N`, `<i>F</i><sub>2</sub> = <i>μ</i><sub>2</sub> · ${q("N")} = 0.2 × 600&nbsp;N = 120&nbsp;N`], r: `240&nbsp;N; with felt 120&nbsp;N, half as much` },
    { t: "exemplu", titlu: "Solved problem: the sledge on snow", enunt: `A sledge with a child has a total mass of 50&nbsp;kg. To pull it uniformly over snow, a horizontal force of 25&nbsp;N is needed. Find the coefficient of friction. (${q("g")} = 10&nbsp;N/kg)`,
      seDa: [`${q("m")} = 50&nbsp;kg`, `${q("Ft")} = 25&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: [`the data are in SI units`],
      pasi: [`Uniform motion: ${q("Ff")} = ${q("Ft")} = 25&nbsp;N`, `${q("N")} = ${q("m")} · ${q("g")} = 50 × 10&nbsp;N = 500&nbsp;N`, `${q("mu")} = ${fr(`${q("Ff")}`, `${q("N")}`)} = ${fr(`25&nbsp;N`, `500&nbsp;N`)} = 0.05`], r: `${q("mu")} = 0.05` },
    { t: "ret", titlu: "Remember", h: `<p>The friction force ${Ff} opposes motion. It is measured with a dynamometer by pulling the body at constant speed: then ${Ff} = ${Ft}.</p><p>${Ff} = ${mu} · ${q("N")}; it depends on the kind of surfaces and the pressing force, not on the area of contact. Rolling friction is much smaller than sliding friction.</p>` },
    { t: "marimi", lista: ["Ff", "Ft", "N", "mu"] },
    { t: "concepte", lista: ["friction force", "rough spots", "static friction", "sliding friction", "rolling friction", "lubricants", "ball bearings"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Which way does the sliding friction force point?",
      opt: ["In the sense of the motion", "Opposite to the motion, along the surface", "Vertically upwards", "Towards the centre of the Earth"], c: 1, ex: "Friction acts along the contact surface and opposes the motion." },
    { id: "q2", tip: "af", text: "The sliding friction force depends on the area of contact.", c: false, ex: "False. It depends on the kind of surfaces and on the pressing force." },
    { id: "q3", tip: "af", text: "Rolling friction is much smaller than sliding friction.", c: true, ex: "True: that is why we carry loads on wheels and use ball bearings." },
    { id: "q4", tip: "mult", text: "Tick the situations in which friction is <b>useful</b>.",
      opt: ["Walking", "Wear of engine parts", "Braking a bicycle", "A wheel axle heating up", "Holding a pencil in your hand"], c: [0, 2, 4],
      ex: "Wear of parts and heating of axles are harmful effects of friction." },
    { id: "q5", tip: "comp", text: "A body is pulled at constant speed with a dynamometer that reads 3.5&nbsp;N. The friction force is ___ N.", num: true, c: [3.5], ex: "Uniform motion: F<sub>f</sub> = F<sub>t</sub> = 3.5&nbsp;N." },
    { id: "q6", tip: "comp", text: "A body weighing 50&nbsp;N is pulled along a horizontal surface. Friction is 20&nbsp;% of the weight. F<sub>f</sub> = ___ N", num: true, c: [10], ex: "0.2 × 50&nbsp;N = 10&nbsp;N." },
    { id: "q7", tip: "pot", text: "Match each measure with its effect on friction.",
      st: ["tyres with deep tread", "oil in the hinges", "ball bearings in wheels", "chains on wheels in winter"], dr: ["increases friction", "reduces friction"], c: [0, 1, 1, 0] },
    { id: "q8", tip: "unic", text: "Why must the dynamometer pull the body at <b>constant speed</b> when we measure friction?",
      opt: ["So that the spring does not break", "Because only then does the pulling force equal the friction force", "So that the motion is faster"], c: 1, ex: "Uniform motion means balance: F<sub>t</sub> = F<sub>f</sub>." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A crate is pulled across the floor at constant speed with a dynamometer that reads 5&nbsp;N. Find the friction force.",
      cer: [{ l: Ff, u: "N", v: 5 }],
      rez: { seDa: [`${Ft} = 5&nbsp;N`, "uniform motion"], si: ["the data are in SI units"], pasi: [`The crate moves at constant speed, so the forces balance: ${Ff} = ${Ft} = 5&nbsp;N`], r: `${Ff} = 5&nbsp;N` } },
    { id: "p2", nivel: 1, text: "A log with a mass of 100&nbsp;kg is dragged along the ground. The friction force is 40&nbsp;% of its weight. Find the friction force. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("G"), u: "N", v: 1000 }, { l: Ff, u: "N", v: 400 }],
      rez: { seDa: [`${q("m")} = 100&nbsp;kg`, `${mu} = 40&nbsp;% = 0.4`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("G")} = ${q("m")} · ${q("g")} = 100&nbsp;kg × 10&nbsp;N/kg = 1000&nbsp;N`, `${Ff} = ${mu} · ${q("G")} = 0.4 × 1000&nbsp;N = 400&nbsp;N`], r: `${Ff} = 400&nbsp;N` } },
    { id: "p3", nivel: 2, text: "A sledge weighing 250&nbsp;N is pulled at constant speed over snow. The pulling force is 20&nbsp;N. What fraction of the weight (as a percentage) is the friction force?",
      cer: [{ l: mu, u: "", v: 0.08 }, { l: "as a percentage", u: "%", v: 8 }],
      rez: { seDa: [`${q("G")} = 250&nbsp;N`, `${Ft} = 20&nbsp;N`], si: ["the data are in SI units"], pasi: [`Uniform motion: ${Ff} = ${Ft} = 20&nbsp;N`, `${mu} = ${fr(Ff, q("G"))} = ${fr("20&nbsp;N", "250&nbsp;N")} = 0.08, that is, 8&nbsp;%`], r: `${mu} = 0.08 (8&nbsp;%)` } },
    { id: "p4", nivel: 2, text: "A body is pulled at constant speed across a horizontal table by a spring with a spring constant of 40&nbsp;N/m, which stretches by 3&nbsp;cm. Friction is 30&nbsp;% of the weight. Find the mass of the body. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 1.2 }, { l: q("m"), u: "kg", v: 0.4 }],
      indiciu: "The elastic force of the spring is the pulling force; uniform motion means that it equals the friction.",
      rez: { seDa: [`${q("k")} = 40&nbsp;N/m`, `${q("dl")} = 3&nbsp;cm`, `${mu} = 0.3`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("dl")} = 0.03&nbsp;m`], pasi: [`${Ff} = ${q("Fel")} = ${q("k")} · ${q("dl")} = 40&nbsp;N/m × 0.03&nbsp;m = 1.2&nbsp;N`, `${q("G")} = ${fr(Ff, mu)} = ${fr("1.2&nbsp;N", "0.3")} = 4&nbsp;N`, `${q("m")} = ${fr(q("G"), q("g"))} = ${fr("4&nbsp;N", "10&nbsp;N/kg")} = 0.4&nbsp;kg`], r: `${Ff} = 1.2&nbsp;N; ${q("m")} = 0.4&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "A spring with a spring constant of 50&nbsp;N/m pulls a body at constant speed along a horizontal surface and stretches by 2.5&nbsp;cm. Friction is 20&nbsp;% of the weight. Find the mass of the body. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 0.625 }],
      rez: { seDa: [`${q("k")} = 50&nbsp;N/m`, `${q("dl")} = 2.5&nbsp;cm`, `${mu} = 0.2`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("dl")} = 0.025&nbsp;m`], pasi: [`${Ff} = ${q("k")} · ${q("dl")} = 50&nbsp;N/m × 0.025&nbsp;m = 1.25&nbsp;N`, `${q("G")} = ${fr("1.25&nbsp;N", "0.2")} = 6.25&nbsp;N`, `${q("m")} = ${fr("6.25&nbsp;N", "10&nbsp;N/kg")} = 0.625&nbsp;kg`], r: `${q("m")} = 0.625&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "A crate with a mass of 50&nbsp;kg must be moved across the floor. Dragged sliding, friction is 30&nbsp;% of the weight; placed on rollers, friction is only 2&nbsp;% of the weight. Find both friction forces and how many times smaller friction is on rollers. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${Ff}<sub>al</sub>`, u: "N", v: 150 }, { l: `${Ff}<sub>rost</sub>`, u: "N", v: 10 }, { l: "how many times", u: "", v: 15 }],
      rez: { seDa: [`${q("m")} = 50&nbsp;kg`, `${mu}<sub>al</sub> = 0.3`, `${mu}<sub>rost</sub> = 0.02`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("G")} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${Ff}<sub>al</sub> = 0.3 × 500&nbsp;N = 150&nbsp;N`, `${Ff}<sub>rost</sub> = 0.02 × 500&nbsp;N = 10&nbsp;N`, "150&nbsp;N : 10&nbsp;N = 15"], r: `150&nbsp;N; 10&nbsp;N; 15 times` } }
  ]
};

/* ===================== 2.8 ===================== */
const X = q("X"), Xm = q("Xm"), dX = q("dX"), dXm = q("dXm"), nn = q("n");
const Xi = (i) => q("X", `<i>X</i><sub>${i}</sub>`), dXi = (i) => q("dX", `Δ<i>X</i><sub>${i}</sub>`);
T["2-8"] = {
  intro: "Two classmates measure the same desk and get slightly different results. Who is right? No measurement is perfectly exact. You will find out how to calculate the mean value of several measurements and how far we can rely on it.",
  invata: [
    { t: "p", h: "Every measurement has some <b>error</b>: the instrument's division has a certain size, the eye does not read perfectly, the body is not perfectly regular, conditions change. That is why a quantity is measured several times and the results are processed." },
    { t: "fig", id: "foto-banca", foto: "img/t28-banca.webp", alt: "Two classmates measure the length of the same desk.", cap: "Two classmates measure the length of the same desk. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 10, y: 62, t: "The end of the tape", d: "If zero is not exactly at the edge of the desk, the whole measurement is wrong.", k: ["z"] },
        { x: 67, y: 95, t: "The tape", d: "It must be stretched and parallel to the edge. If it lies at an angle, it shows a greater length.", k: ["p"] },
        { x: 85, y: 93, t: "The reading", d: "We look perpendicular to the scale. The smallest interval the instrument shows is the value of a division.", k: ["c"] }
      ] },
    { t: "def", titlu: "The mean value", h: `<p>The <b>mean value</b> ${Xm} is the arithmetic mean of the values obtained in ${nn} repeated measurements. It is the closest to the true value of the quantity.</p>` },
    { t: "fbox", titlu: "mean value", f: `${Xm} = ${fr(`${Xi(1)} + ${Xi(2)} + … + ${Xi("n")}`, nn)}`, q: ["Xm", "X", "n"] },
    { t: "def", titlu: "Absolute error", h: `<p>The <b>absolute error</b> of a measurement ${dX} shows how far the measured value is from the mean value. It is always taken as positive.</p><p>The <b>mean absolute error</b> ${dXm} is the arithmetic mean of the absolute errors.</p>` },
    { t: "fbox", titlu: "absolute error", f: `${dXi("i")} = |${Xm} − ${Xi("i")}|`, q: ["dX", "Xm", "X"] },
    { t: "fbox", titlu: "mean absolute error", f: `${dXm} = ${fr(`${dXi(1)} + ${dXi(2)} + … + ${dXi("n")}`, nn)}`, q: ["dXm", "dX", "n"] },
    { t: "def", titlu: "The result of a measurement", h: `<p>The result is written: <b>${X} = (${Xm} ± ${dXm})</b>, with the unit.</p><p>This means that the true value most likely lies between ${Xm} − ${dXm} and ${Xm} + ${dXm}.</p>` },
    { t: "fig", id: "eroare", foto: "img/t16-foaie.webp", h: 756, cap: "Three measurements of the density of a body and the interval of the result. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 33, y: 31, t: "The measured values", d: "2670, 2720 and 2740&nbsp;kg/m³: three measurements of the same quantity.", k: ["mas"] },
        { x: 64.5, y: 27, t: "The mean value", d: "(2670 + 2720 + 2740) : 3 = 2710&nbsp;kg/m³.", k: ["med"] },
        { x: 70, y: 74, t: "The interval", d: "Absolute errors: 40, 10 and 30. Mean error: 80 : 3 ≈ 27. The true value most likely lies between 2683 and 2737&nbsp;kg/m³.", k: ["int"] }
      ] },
    { t: "sim", nume: "eroare" },
    { t: "stop", q: "Three measurements of the length of a book gave 24.2&nbsp;cm, 24.4&nbsp;cm and 24.3&nbsp;cm. What is the mean value?",
      opt: ["24.2&nbsp;cm", "24.3&nbsp;cm", "24.4&nbsp;cm", "72.9&nbsp;cm"], c: 1, ex: "(24.2 + 24.4 + 24.3) : 3 = 72.9 : 3 = 24.3&nbsp;cm." },
    { t: "exemplu", enunt: "The density of an alloy was measured three times: 2670&nbsp;kg/m³, 2720&nbsp;kg/m³ and 2740&nbsp;kg/m³. Write the result of the measurement.",
      seDa: [`${Xi(1)} = 2670&nbsp;kg/m³`, `${Xi(2)} = 2720&nbsp;kg/m³`, `${Xi(3)} = 2740&nbsp;kg/m³`, `${nn} = 3`], si: ["the data are in SI units"],
      pasi: [`${Xm} = ${fr("2670 + 2720 + 2740", "3")} = 2710&nbsp;kg/m³`, `${dXi(1)} = |2710 − 2670| = 40; &nbsp; ${dXi(2)} = |2710 − 2720| = 10; &nbsp; ${dXi(3)} = |2710 − 2740| = 30`, `${dXm} = ${fr("40 + 10 + 30", "3")} ≈ 27&nbsp;kg/m³`], r: `${q("rho")} = (2710 ± 27)&nbsp;kg/m³` },
    { t: "exp", titlu: "Experiment", h: "Using a stopwatch, measure 5 times how long a ball takes to fall from the height of the table. Calculate the mean value and the mean absolute error. Compare your result with your deskmate's: who measured more precisely?" },
    { t: "fig", id: "foto-cadere", foto: "img/t28-minge.webp", alt: "The ball falls from table height and the time is measured with a stopwatch.", cap: "The ball falls from table height and the time is measured with a stopwatch. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 59, y: 20, t: "Starting", d: "We start the stopwatch exactly when we let go of the ball.", k: ["s"] },
        { x: 50, y: 96, t: "Stopping", d: "We stop it when the ball touches the floor.", k: ["j"] },
        { x: 92, y: 40, t: "The stopwatch", d: "The finger presses a little too early or too late, so every attempt gives a different result. We repeat 5 times and calculate the mean.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>${Xm} is the mean of the measured values, ${dX} = |${Xm} − ${X}| is the absolute error, and ${dXm} is the mean of the absolute errors.</p><p>The result: ${X} = (${Xm} ± ${dXm}). The smaller ${dXm} is, the more precise the measurement.</p>` },
    { t: "marimi", lista: ["n", "X", "Xm", "dX", "dXm"] },
    { t: "concepte", lista: ["error", "mean value", "absolute error", "mean absolute error", "result of a measurement"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Why is a physical quantity measured several times?",
      opt: ["To get a value closer to the true one", "To change the unit", "Because the instrument breaks"], c: 0, ex: "The mean of several measurements is closer to the true value than a single measurement." },
    { id: "q2", tip: "af", text: "The absolute error can be negative.", c: false, ex: "False. It is taken as an absolute value: ΔX = |X<sub>med</sub> − X|." },
    { id: "q3", tip: "af", text: "The smaller the mean absolute error, the more precise the measurement.", c: true, ex: "True: the values are closer to one another and to the mean value." },
    { id: "q4", tip: "comp", text: "Measured values: 8&nbsp;s, 10&nbsp;s, 9&nbsp;s. The mean value is ___ s.", num: true, c: [9], ex: "(8 + 10 + 9) : 3 = 9&nbsp;s." },
    { id: "q5", tip: "comp", text: "The mean value is 9&nbsp;s and one measurement gave 10&nbsp;s. The absolute error of this measurement is ___ s.", num: true, c: [1], ex: "|9 − 10| = 1&nbsp;s." },
    { id: "q6", tip: "unic", text: "The result (50 ± 2)&nbsp;N/m means that the true value most likely lies between:",
      opt: ["50 and 52&nbsp;N/m", "48 and 52&nbsp;N/m", "2 and 50&nbsp;N/m", "46 and 54&nbsp;N/m"], c: 1, ex: "50 − 2 = 48 and 50 + 2 = 52." },
    { id: "q7", tip: "mult", text: "Tick the causes of measurement errors.",
      opt: ["inexact reading of the scale", "the instrument's division", "repeating the measurement", "the irregular shape of the body"], c: [0, 1, 3], ex: "Repeating the measurement does not cause errors; on the contrary, it helps reduce them." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "The length of a pencil was measured three times: 12.4&nbsp;cm; 12.6&nbsp;cm; 12.5&nbsp;cm. Find the mean value and the mean absolute error.",
      cer: [{ l: Xm, u: "cm", v: 12.5 }, { l: dXm, u: "cm", v: 0.0667, tol: 0.1 }],
      rez: { seDa: ["12.4&nbsp;cm; 12.6&nbsp;cm; 12.5&nbsp;cm", `${nn} = 3`], si: ["we work in centimetres"], pasi: [`${Xm} = ${fr("12.4 + 12.6 + 12.5", "3")} = 12.5&nbsp;cm`, "Absolute errors: 0.1; 0.1; 0", `${dXm} = ${fr("0.1 + 0.1 + 0", "3")} ≈ 0.07&nbsp;cm`], r: `${q("l")} = (12.5 ± 0.07)&nbsp;cm` } },
    { id: "p2", nivel: 1, text: "The time a ball takes to roll down a chute was measured four times: 2.1&nbsp;s; 2.3&nbsp;s; 2.2&nbsp;s; 2.2&nbsp;s. Find the mean value and the mean absolute error.",
      cer: [{ l: Xm, u: "s", v: 2.2 }, { l: dXm, u: "s", v: 0.05 }],
      rez: { seDa: ["2.1&nbsp;s; 2.3&nbsp;s; 2.2&nbsp;s; 2.2&nbsp;s", `${nn} = 4`], si: ["the data are in SI units"], pasi: [`${Xm} = ${fr("2.1 + 2.3 + 2.2 + 2.2", "4")} = ${fr("8.8", "4")} = 2.2&nbsp;s`, "Absolute errors: 0.1; 0.1; 0; 0", `${dXm} = ${fr("0.2", "4")} = 0.05&nbsp;s`], r: "t = (2.2 ± 0.05)&nbsp;s" } },
    { id: "p3", nivel: 2, text: "The spring constant of a spring was found five times: 48; 52; 50; 54; 46&nbsp;N/m. Write the result of the measurement.",
      cer: [{ l: Xm, u: "N/m", v: 50 }, { l: dXm, u: "N/m", v: 2.4 }],
      rez: { seDa: ["48; 52; 50; 54; 46&nbsp;N/m", `${nn} = 5`], si: ["the data are in SI units"], pasi: [`${Xm} = ${fr("48 + 52 + 50 + 54 + 46", "5")} = ${fr("250", "5")} = 50&nbsp;N/m`, "Absolute errors: 2; 2; 0; 4; 4", `${dXm} = ${fr("12", "5")} = 2.4&nbsp;N/m`], r: `${q("k")} = (50 ± 2.4)&nbsp;N/m` } },
    { id: "p4", nivel: 2, text: "The mass of a body was measured four times: 152&nbsp;g; 148&nbsp;g; 151&nbsp;g; 149&nbsp;g. Write the result of the measurement.",
      cer: [{ l: Xm, u: "g", v: 150 }, { l: dXm, u: "g", v: 1.5 }],
      rez: { seDa: ["152&nbsp;g; 148&nbsp;g; 151&nbsp;g; 149&nbsp;g", `${nn} = 4`], si: ["we work in grams"], pasi: [`${Xm} = ${fr("600", "4")} = 150&nbsp;g`, "Absolute errors: 2; 2; 1; 1", `${dXm} = ${fr("6", "4")} = 1.5&nbsp;g`], r: `${q("m")} = (150 ± 1.5)&nbsp;g` } },
    { id: "p5", nivel: 3, text: "Ana and Ion measured the same length. Ana got 20.4; 20.6 and 20.5&nbsp;cm, and Ion got 20.1; 20.9 and 20.5&nbsp;cm. Calculate the mean absolute error for each of them and say who measured more precisely.",
      cer: [{ l: `${dXm} (Ana)`, u: "cm", v: 0.0667, tol: 0.1 }, { l: `${dXm} (Ion)`, u: "cm", v: 0.2667, tol: 0.05 }],
      indiciu: "Both mean values are 20.5&nbsp;cm. Compare the errors.",
      rez: { seDa: ["Ana: 20.4; 20.6; 20.5&nbsp;cm", "Ion: 20.1; 20.9; 20.5&nbsp;cm"], si: ["we work in centimetres"], pasi: [`Both means: ${Xm} = 61.5 : 3 = 20.5&nbsp;cm`, `Ana: errors 0.1; 0.1; 0 → ${dXm} ≈ 0.07&nbsp;cm`, `Ion: errors 0.4; 0.4; 0 → ${dXm} ≈ 0.27&nbsp;cm`, "Ana's error is smaller, so Ana measured more precisely."], r: "Ana: ≈ 0.07&nbsp;cm; Ion: ≈ 0.27&nbsp;cm; Ana measured more precisely" } }
  ]
};

/* ===================== Rezumat ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Chapter 2 summary",
  cartonase: [
    ["Interaction", "The mutual action of bodies: by contact or at a distance, through a field."],
    ["Effects of an interaction", "Dynamic effect: the speed of the body changes. Static effect: the body is deformed."],
    ["Deformation", "Elastic: disappears once the action stops. Plastic: remains."],
    [`Force ${q("F")}`, "A vector quantity that describes the action of one body on another. It is measured with a dynamometer, in newtons."],
    ["Characteristics of a force", "Point of application, direction, sense and magnitude."],
    [`Resultant ${q("R")}`, "The force that has the same effect as all the forces together. Same sense: they are added; opposite senses: they are subtracted."],
    ["Balanced forces", `${q("R")} = 0: the body stays at rest or moves in a straight line at constant speed.`],
    [`The force of gravity ${q("G")}`, `The force with which the Earth attracts a body, towards its centre: ${q("G")} = ${q("m")} · ${q("g")}.`],
    [`Strength ${q("g")}`, "Gravitational field strength, in N/kg. On the Earth g ≈ 9.8&nbsp;N/kg, on the Moon ≈ 1.6&nbsp;N/kg."],
    [`The weight ${q("P")}`, "The force with which a body presses on its support or stretches the thread. It is applied to the support; at rest P = G."],
    [`Elastic force ${Fel}`, `It appears in elastic deformation, opposite to the deformation: ${Fel} = ${k} · ${dl} (Hooke's law).`],
    [`Spring constant ${k}`, "It shows how stiff the spring is; it is measured in N/m."],
    [`Friction force ${Ff}`, `It opposes motion: ${Ff} = ${mu} · ${q("N")}. It does not depend on the area of contact. Rolling has little friction.`],
    ["Measurement error", `The result: ${X} = (${Xm} ± ${dXm}), where ${dXm} is the mean of the absolute errors.`]
  ],
  formule: [
    ["Resultant, same sense", `${q("R")} = ${F1} + ${F2}`, "N"],
    ["Resultant, opposite senses", `${q("R")} = ${F1} − ${F2}`, "N"],
    ["Condition of balance", `${q("R")} = 0`, "N"],
    ["The force of gravity", `${q("G")} = ${q("m")} · ${q("g")}`, "N"],
    ["Weight (body at rest)", `${q("P")} = ${q("G")}`, "N"],
    ["Extension", `${dl} = |${q("l")} − ${l0}|`, "m"],
    ["Hooke's law", `${Fel} = ${k} · ${dl}`, "N"],
    ["Spring constant", `${k} = ${fr(Fel, dl)}`, "N/m"],
    ["The friction force", `${Ff} = ${mu} · ${q("N")}`, "N"],
    ["The mean value", `${Xm} = ${fr(`${Xi(1)} + … + ${Xi("n")}`, nn)}`, "–"],
    ["Mean absolute error", `${dXm} = ${fr(`${dXi(1)} + … + ${dXi("n")}`, nn)}`, "–"]
  ],
  obiective: [
    "I can give examples of contact interactions and interactions at a distance.",
    "I can tell the dynamic effect from the static effect, and elastic deformation from plastic deformation.",
    "I can read a dynamometer correctly.",
    "I can draw a force to scale and find the resultant of collinear forces.",
    "I can explain when forces balance.",
    "I can calculate the force of gravity on a body and its mass.",
    "I can tell the force of gravity from the weight.",
    "I can apply Hooke's law and find the spring constant.",
    "I can measure the friction force and suggest ways to reduce or increase it.",
    "I can calculate the mean value and the mean absolute error of a series of measurements."
  ],
  exemple: [
    { niv: "usor", text: "A school bag has a mass of 3.5&nbsp;kg. Find the force of gravity on it. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("m")} = 3.5&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`${q("G")} = ${q("m")} · ${q("g")}; &nbsp; ${q("G")} = 3.5&nbsp;kg × 10&nbsp;N/kg = 35&nbsp;N`], r: `${q("G")} = 35&nbsp;N` } },
    { niv: "usor", text: "A 45&nbsp;N force acts on a trolley to the right and a 15&nbsp;N force to the left. Find the resultant.",
      rez: { seDa: [`${F1} = 45&nbsp;N (right)`, `${F2} = 15&nbsp;N (left)`], si: ["the data are in SI units"], pasi: [`Opposite senses: ${q("R")} = ${F1} − ${F2} = 45&nbsp;N − 15&nbsp;N = 30&nbsp;N`], r: `${q("R")} = 30&nbsp;N, to the right` } },
    { niv: "mediu", text: "A spring stretches by 2&nbsp;cm under a 6&nbsp;N force. What mass must be hung from it for it to stretch by 5&nbsp;cm? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("F")}<sub>1</sub> = 6&nbsp;N`, `${dl}<sub>1</sub> = 2&nbsp;cm`, `${dl}<sub>2</sub> = 5&nbsp;cm`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl}<sub>1</sub> = 0.02&nbsp;m; ${dl}<sub>2</sub> = 0.05&nbsp;m`],
        pasi: [`${k} = ${fr("6&nbsp;N", "0.02&nbsp;m")} = 300&nbsp;N/m`, `${Fel} = ${k} · ${dl}<sub>2</sub> = 300&nbsp;N/m × 0.05&nbsp;m = 15&nbsp;N`, `In balance ${Fel} = ${q("G")}, so ${q("m")} = ${fr("15&nbsp;N", "10&nbsp;N/kg")} = 1.5&nbsp;kg`], r: `${q("m")} = 1.5&nbsp;kg` } },
    { niv: "mediu", text: "A box with a mass of 8&nbsp;kg is pulled across the floor at constant speed. Friction is 25&nbsp;% of the weight. What does the dynamometer read? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("m")} = 8&nbsp;kg`, `${mu} = 0.25`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"],
        pasi: [`${q("G")} = 8&nbsp;kg × 10&nbsp;N/kg = 80&nbsp;N`, `${Ff} = ${mu} · ${q("G")} = 0.25 × 80&nbsp;N = 20&nbsp;N`, `Uniform motion: ${Ft} = ${Ff} = 20&nbsp;N`], r: "the dynamometer reads 20&nbsp;N" } },
    { niv: "avansat", text: "A body hanging from a spring with k = 250&nbsp;N/m stretches it by 4&nbsp;cm. The same body is pulled at constant speed across the table with the same spring, which now stretches by 1&nbsp;cm. Find the mass of the body and what fraction of the weight the friction is. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${k} = 250&nbsp;N/m`, `${dl}<sub>1</sub> = 4&nbsp;cm`, `${dl}<sub>2</sub> = 1&nbsp;cm`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl}<sub>1</sub> = 0.04&nbsp;m; ${dl}<sub>2</sub> = 0.01&nbsp;m`],
        pasi: [`Hanging: ${q("G")} = ${k} · ${dl}<sub>1</sub> = 250&nbsp;N/m × 0.04&nbsp;m = 10&nbsp;N, so ${q("m")} = 1&nbsp;kg`, `Pulled at constant speed: ${Ff} = ${k} · ${dl}<sub>2</sub> = 250&nbsp;N/m × 0.01&nbsp;m = 2.5&nbsp;N`, `${mu} = ${fr(Ff, q("G"))} = ${fr("2.5&nbsp;N", "10&nbsp;N")} = 0.25, that is, 25&nbsp;%`], r: `${q("m")} = 1&nbsp;kg; friction is 25&nbsp;% of the weight` } },
    { niv: "avansat", text: "An aluminium cube with a side of 5&nbsp;cm stands on a table. The density of aluminium is 2700&nbsp;kg/m³. Find the weight of the cube and the extension of a spring with k = 135&nbsp;N/m from which the cube is then hung. (g = 10&nbsp;N/kg)",
      rez: { seDa: ["a = 5&nbsp;cm", `${q("rho")} = 2700&nbsp;kg/m³`, `${k} = 135&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: ["a = 0.05&nbsp;m"],
        pasi: [`${q("V")} = a³ = (0.05&nbsp;m)³ = 0.000125&nbsp;m³`, `${q("m")} = ${q("rho")} · ${q("V")} = 2700&nbsp;kg/m³ × 0.000125&nbsp;m³ = 0.3375&nbsp;kg`, `${q("P")} = ${q("G")} = 0.3375&nbsp;kg × 10&nbsp;N/kg = 3.375&nbsp;N`, `${dl} = ${fr(q("G"), k)} = ${fr("3.375&nbsp;N", "135&nbsp;N/m")} = 0.025&nbsp;m = 2.5&nbsp;cm`], r: `${q("P")} ≈ 3.4&nbsp;N; ${dl} = 2.5&nbsp;cm` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c2-evaluare"] = {
  tip: "evaluare", cap: "c2", titlu: "Summative assessment · Chapter 2", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The instrument used to measure force is called a ___ .", c: ["dynamometer", "a dynamometer", "spring balance", "newton meter", "forcemeter"] },
        { text: "A deformation that disappears once the action stops is called a(n) ___ deformation.", c: ["elastic", "an elastic"] },
        { text: "The force with which a body presses on its support is called ___ .", c: ["weight", "the weight"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Spring constant ${k}`, `Force ${q("F")}`, `Gravitational field strength ${q("g")}`, `Mass ${q("m")}`], dr: ["kg", "N/kg", "N", "N/m"], c: [3, 2, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "The force of gravity on a body is the same on the Earth and on the Moon.", c: false },
        { text: "The sliding friction force does not depend on the area of contact.", c: true },
        { text: "If the resultant force is zero, the body can move in a straight line at constant speed.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A crate with a mass of 2&nbsp;kg is pulled across the floor at constant speed with a dynamometer that reads 5&nbsp;N. Find the friction force and what fraction of the weight (as a percentage) it is. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 5, p: 1.5 }, { l: "as a percentage", u: "%", v: 25, p: 1.5 }],
      rez: { seDa: [`${q("m")} = 2&nbsp;kg`, `${Ft} = 5&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["the data are in SI units"], pasi: [`Uniform motion: ${Ff} = ${Ft} = 5&nbsp;N`, `${q("G")} = 2&nbsp;kg × 10&nbsp;N/kg = 20&nbsp;N`, `${fr("5&nbsp;N", "20&nbsp;N")} = 0.25, that is, 25&nbsp;%`], r: `${Ff} = 5&nbsp;N; 25&nbsp;%` } },
    { id: "e5", pct: 4, tip: "prob", text: "Under a 20&nbsp;N force, the length of a spring increased from 10&nbsp;cm to 14&nbsp;cm. Find the extension and the spring constant.",
      cer: [{ l: dl, u: "m", v: 0.04, p: 2 }, { l: k, u: "N/m", v: 500, p: 2 }],
      rez: { seDa: [`${Fel} = 20&nbsp;N`, `${l0} = 10&nbsp;cm`, `${q("l")} = 14&nbsp;cm`], si: [`${l0} = 0.1&nbsp;m; ${q("l")} = 0.14&nbsp;m`], pasi: [`${dl} = ${q("l")} − ${l0} = 0.14&nbsp;m − 0.1&nbsp;m = 0.04&nbsp;m`, `${k} = ${fr(Fel, dl)} = ${fr("20&nbsp;N", "0.04&nbsp;m")} = 500&nbsp;N/m`], r: `${dl} = 0.04&nbsp;m; ${k} = 500&nbsp;N/m` } },
    { id: "e6", pct: 4, tip: "prob", text: "A body is pulled at constant speed across a horizontal table with a dynamometer with k = 40&nbsp;N/m, which stretches by 2&nbsp;cm. Friction is 10&nbsp;% of the weight. Find the friction force and the mass of the body. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 0.8, p: 2 }, { l: q("m"), u: "kg", v: 0.8, p: 2 }],
      rez: { seDa: [`${k} = 40&nbsp;N/m`, `${dl} = 2&nbsp;cm`, `${mu} = 0.1`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl} = 0.02&nbsp;m`], pasi: [`${Ff} = ${k} · ${dl} = 40&nbsp;N/m × 0.02&nbsp;m = 0.8&nbsp;N`, `${q("G")} = ${fr(Ff, mu)} = ${fr("0.8&nbsp;N", "0.1")} = 8&nbsp;N`, `${q("m")} = ${fr("8&nbsp;N", "10&nbsp;N/kg")} = 0.8&nbsp;kg`], r: `${Ff} = 0.8&nbsp;N; ${q("m")} = 0.8&nbsp;kg` } },
    { id: "e7", pct: 4, tip: "prob", text: "A body hanging still from a dynamometer makes it read 5.4&nbsp;N. The volume of the body is 200&nbsp;cm³. Find the mass of the body and the density of the substance it is made of. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 0.54, p: 2 }, { l: q("rho"), u: "kg/m³", v: 2700, p: 2 }],
      rez: { seDa: [`${q("P")} = 5.4&nbsp;N`, `${q("V")} = 200&nbsp;cm³`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("V")} = 0.0002&nbsp;m³`], pasi: [`At rest ${q("G")} = ${q("P")} = 5.4&nbsp;N, so ${q("m")} = ${fr("5.4&nbsp;N", "10&nbsp;N/kg")} = 0.54&nbsp;kg`, `${q("rho")} = ${fr(q("m"), q("V"))} = ${fr("0.54&nbsp;kg", "0.0002&nbsp;m³")} = 2700&nbsp;kg/m³`], r: `${q("m")} = 0.54&nbsp;kg; ${q("rho")} = 2700&nbsp;kg/m³ (aluminium)` } }
  ]
};

/* ===================== Lucrările de laborator: pe FizicaLab ===================== */
P["c2-lab27"] = {
  tip: "lab", cap: "c2", titlu: "Laboratory work \"Graduating a dynamometer\"", lab: "l27", fl: true,
  desc: "You graduate the scale of a dynamometer yourself, on FizicaLab.",
  scop: "Graduating the scale of a dynamometer with bodies of known mass and measuring forces with the dynamometer obtained.",
  teorie: "<p>A 102&nbsp;g body hanging still stretches the spring with a force of about 1&nbsp;N. Hanging 1, 2, 3, 4 such bodies in turn, we mark 1&nbsp;N, 2&nbsp;N, 3&nbsp;N, 4&nbsp;N on the scale. The distances between the marks are equal, because the extension of the spring grows in proportion to the force.</p><p>Reread topics 2.1 and 2.4: the dynamometer, the value of a division and the force of gravity.</p>",
  materiale: "a dynamometer with its scale covered by a paper strip, a set of 102&nbsp;g bodies, a ruler, a pencil, a stand.",
  legatura: "The value of a division is found by dividing the difference between two marks by the number of divisions between them.",
  inapoi: ["#tema-2-6", "Topic 2.6"], inainte: ["#tema-2-8", "Topic 2.8"]
};
P["c2-lab29"] = {
  tip: "lab", cap: "c2", titlu: "Laboratory work \"Finding the spring constant\"", lab: "l29", fl: true,
  desc: "You measure the extension of the spring and calculate k, with errors, on FizicaLab.",
  scop: "Finding the spring constant of a spring and checking Hooke's law.",
  teorie: `<p>Bodies of known mass are hung from the spring in turn and the extension is measured. For each measurement ${k} = ${fr(Fel, dl)}, where ${Fel} = ${q("m")} · ${q("g")} is calculated. Then the mean value and the mean absolute error are found.</p><p>Reread topics 2.5 and 2.8: Hooke's law and calculating errors.</p>`,
  materiale: "a spring, a stand, a set of bodies of known mass, a ruler.",
  legatura: `The result is written ${k} = (${q("k", "<i>k</i><sub>med</sub>")} ± Δ${q("k", "<i>k</i><sub>med</sub>")})&nbsp;N/m.`,
  inapoi: ["#tema-2-8", "Topic 2.8"], inainte: ["#c2-rezumat", "Chapter summary"]
};
})();
