/* Capitolul 1. Mișcarea și repausul (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: mișcarea neuniformă se descrie doar prin viteza medie. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const [d, t, v, vm] = ["dp", "t", "v", "vm"].map((k) => q(k));
const d1 = q("dp", "<i>d</i><sub>1</sub>"), d2 = q("dp", "<i>d</i><sub>2</sub>"), t1 = q("t", "<i>t</i><sub>1</sub>"), t2 = q("t", "<i>t</i><sub>2</sub>");
const v1 = q("v", "<span class='mi'>𝓋</span><sub>1</sub>"), v2 = q("v", "<span class='mi'>𝓋</span><sub>2</sub>"), dtot = q("dp", "<i>d</i><sub>tot</sub>"), ttot = q("t", "<i>t</i><sub>tot</sub>");

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Your coach ticket says “seat 21”. To find it, you count from the door or from the steering wheel. You will learn why the position of a body is always given relative to another body and what you need to know to describe it exactly.",
  invata: [
    { t: "p", h: "From earlier grades you know many bodies: stars and planets, mountains and oceans, trees, people, buildings and cars. In physics they are all called <b>physical bodies</b>. Every body takes up a certain place in space." },
    { t: "def", titlu: "The position of a body", h: "<p>The place where a body is in space is the <b>position of the body</b>.</p><p>The position of a body can be given only relative to another body.</p>" },
    { t: "def", titlu: "The reference body", h: "<p>The body relative to which the positions of other bodies are given is called the <b>reference body</b>.</p><p>In a coach the reference body can be the front door or the steering wheel; on a road it can be a town, a crossroads or a kilometre post.</p>" },
    { t: "fig", id: "foto-autocar", foto: "img/t11-autocar.webp", alt: "A seat in the coach is found relative to a reference body: the steering wheel or the door.", cap: "A seat in the coach is found relative to a reference body: the steering wheel or the door. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 39.4, y: 24, t: "The steering wheel", d: "It can be chosen as the reference body. Relative to the wheel, all the passenger seats are behind.", k: ["volan"] },
        { x: 66, y: 27, t: "The front door", d: "The door can also be the reference body. From it you count the rows to your seat.", k: ["usa"] },
        { x: 31, y: 56, t: "The seat you are looking for", d: "It is in the second row from the front, next to the aisle, on the steering-wheel side. Without a reference body (“from the front”, “on the wheel side”) you could not describe it.", k: ["loc"] }
      ] },
    { t: "p", h: "The radio announces: “There has been an accident on the Chișinău–Orhei road.” The rescuers do not yet know where to go. They need to find out the <b>distance</b> from the reference body, for example “at kilometre 14 from Chișinău”. We read this information on kilometre posts." },
    { t: "fig", id: "foto-sosea", foto: "img/t11-sosea.webp", alt: "The position of the car on the road: the distance to the city of Chișinău, read on the kilometre post.", cap: "The position of the car on the road: the distance to the city of Chișinău, read on the kilometre post. The picture is not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 14, y: 40, t: "The reference body", d: "The city of Chișinău is the reference body. The distance to the car is measured from it.", k: ["ref"] },
        { x: 47, y: 28, t: "The distance", d: "The car is 14&nbsp;km from Chișinău. Without the distance, the rescuers do not know where to go.", k: ["dist"] },
        { x: 85, y: 62, t: "The kilometre post", d: "The posts along the road show the distance to the city. Here the post shows 14&nbsp;km.", k: ["borna"] },
        { x: 65.5, y: 45, t: "The car", d: "It is the body whose position we are finding. It has stopped near the 14&nbsp;km post.", k: ["masina"] }
      ] },
    { t: "p", h: "A car has broken down “10&nbsp;km from the crossroads”. The driver coming to help does not know which of the three roads to take. Besides the distance, he must also know the <b>direction</b> of the car from the crossroads: towards Drochia, Edineț or Râșcani." },
    { t: "fig", id: "foto-intersectie", foto: "img/t11-intersectie.webp", alt: "Three roads leave the same crossroads. To find the car, both the distance and the direction must be known.", cap: "Three roads leave the same crossroads. To find the car, both the distance and the direction must be known. The picture is not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 51, y: 54, t: "The crossroads", d: "It is the reference body. The driver coming to help starts from here.", k: ["ref"] },
        { x: 62, y: 37, t: "The distance", d: "The car is 10&nbsp;km from the crossroads. But you can travel 10&nbsp;km along any of the three roads.", k: ["dist"] },
        { x: 74, y: 27, t: "The broken-down car", d: "It is on the road to Edineț. Now its position is fully described: 10&nbsp;km from the crossroads, towards Edineț.", k: ["masina"] },
        { x: 33, y: 37, t: "The direction", d: "The arrows show the three possible directions: to Drochia, to Edineț and to Râșcani.", k: ["dir"] }
      ] },
    { t: "ret", titlu: "Remember", h: "<p>To find the position of a body, we need to know its <b>distance</b> from the reference body and its <b>direction</b> relative to the reference body.</p>" },
    { t: "stop", q: "A hiker says: “I am 3&nbsp;km from the hut.” What other information do the rescuers need to find him quickly?",
      opt: ["the hiker's mass", "his direction from the hut", "the time he set off", "no other information"], c: 1,
      ex: "The distance only shows how far away the hiker is. On a circle of radius 3&nbsp;km around the hut there are countless places. The direction must be known too.",
      indiciu: "Think how many places are 3&nbsp;km from the hut." },
    { t: "fig", id: "foto-cabana", foto: "img/t11-cabana.webp", alt: "The position of the hiker relative to the hut: the distance and the direction.", cap: "The position of the hiker relative to the hut: the distance and the direction. The picture is not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 23.7, y: 38, t: "The hut", d: "It is the reference body. The rescuers start from it.", k: ["ref"] },
        { x: 55, y: 53, t: "The distance and the direction", d: "The length of the arrow stands for the distance of 3&nbsp;km, and the arrow shows which way the rescuers must go.", k: ["dist"] },
        { x: 85.3, y: 41, t: "The hiker", d: "He is the body whose position we are looking for. It is known only when we know both the distance and the direction.", k: ["turist"] }
      ] },
    { t: "p", h: "In places without markings (forest, mountains, sea) the direction is found with a <b>compass</b>. The compass is placed where the reference body is, and the angle between north and the direction of the chosen body is measured. This angle is called the <b>bearing</b> (azimuth) and is measured in degrees from north, from 0° to 360°, clockwise: east is 90°, south 180° and west 270°." },
    { t: "fig", id: "foto-azimut", foto: "img/t11-azimut.webp", alt: "The bearing of the tree, seen from above: the angle between north and the direction of the tree.", cap: "The bearing of the tree, seen from above: the angle between north and the direction of the tree. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 46.5, y: 54, t: "The observer with the compass", d: "He stands where the reference body is. The direction is measured from here.", k: ["obs"] },
        { x: 54.5, y: 13, t: "The direction north", d: "The coloured end of the compass needle points north. The angle is measured starting from north.", k: ["nord"] },
        { x: 76.6, y: 32.5, t: "The tree", d: "It is the body whose direction we are finding.", k: ["copac"] },
        { x: 59.5, y: 25, t: "The bearing (azimuth)", d: "It is the angle measured clockwise from north to the direction of the tree. Here the bearing is 70°.", k: ["unghi"] }
      ] },
    { t: "sim", nume: "azimut" },
    { t: "ext", titlu: "Find out more", h: "In astronomy the position of a star in the sky is given by two angles: the azimuth and the height above the horizon (altitude). The position of an aircraft is found the same way. The distance to the aircraft is measured by radar." },
    { t: "exp", titlu: "Try it at home", h: "Put a bottle of water and an eraser on the table. Choose a corner of the table as the reference body. Measure the distance to each object with a ruler, and their direction with a compass (or the compass app on a phone). Repeat, taking the centre of the table as the reference body. What has changed?" },
    { t: "fig", id: "foto-masa", foto: "img/t11-masa.webp", alt: "The experiment at home: the position of the bottle and of the eraser relative to the corner of the table.", cap: "The experiment at home: the position of the bottle and of the eraser relative to the corner of the table. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 5.5, y: 53, t: "The corner of the table", d: "It is the reference body. You measure both distances from it.", k: ["ref"] },
        { x: 38.2, y: 31, t: "The bottle of water", d: "Measure the distance <i>d</i><sub>1</sub> from the corner of the table to the bottle, and its direction.", k: ["d1"] },
        { x: 53, y: 41, t: "The eraser", d: "Measure the distance <i>d</i><sub>2</sub> from the same corner to the eraser, and its direction.", k: ["d2"] },
        { x: 58, y: 61, t: "The ruler", d: "You measure the distances with it.", k: ["rigla"] },
        { x: 76.5, y: 69, t: "The compass", d: "Place it at the corner of the table: with it you find the direction of each object relative to north.", k: ["busola"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: how we say where a body is</b> <table class="tab"><tr><th>Situation</th><th>Reference body</th><th>What we say</th></tr><tr><td>A seat at the cinema</td><td>the screen</td><td>“row 7, seat 12”</td></tr><tr><td>A 112 call from the road</td><td>the city from which the kilometres are counted</td><td>“kilometre 14 from Chișinău, towards Orhei”</td></tr><tr><td>The location on a phone</td><td>the Earth: the equator and the prime meridian</td><td>latitude and longitude</td></tr><tr><td>A piece on a chessboard</td><td>the edges of the board</td><td>“e4”: column e, row 4</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the broken-down bus", enunt: `A bus travels from Chișinău to Bălți along a 130&nbsp;km road. It passed the post “Chișinău 35&nbsp;km”, went another 12&nbsp;km and broke down. How far is it from each city?`,
      seDa: [`<i>d</i> = 130&nbsp;km`, `post: 35&nbsp;km`, `then: 12&nbsp;km`], si: [`<i>d</i> = 130&nbsp;000&nbsp;m`],
      pasi: [`From Chișinău the distances add up: 35&nbsp;km + 12&nbsp;km = 47&nbsp;km = 47&nbsp;000&nbsp;m`, `The rest of the way to Bălți: 130&nbsp;km − 47&nbsp;km = 83&nbsp;km = 83&nbsp;000&nbsp;m`], r: `47&nbsp;km from Chișinău and 83&nbsp;km from Bălți` },
    { t: "exemplu", titlu: "Solved problem: two boats seen from a lighthouse", enunt: `Two boats are seen from a lighthouse: the first 2&nbsp;km away at azimuth 90°, the second 1.5&nbsp;km away at azimuth 270°. What is the distance between the boats?`,
      seDa: [`<i>d</i><sub>1</sub> = 2&nbsp;km; 90°`, `<i>d</i><sub>2</sub> = 1.5&nbsp;km; 270°`], si: [`<i>d</i><sub>1</sub> = 2000&nbsp;m`, `<i>d</i><sub>2</sub> = 1500&nbsp;m`],
      pasi: [`Azimuth 90° means east and 270° means west: the boats are on opposite sides of the lighthouse.`, `<i>d</i> = <i>d</i><sub>1</sub> + <i>d</i><sub>2</sub> = 2000&nbsp;m + 1500&nbsp;m = 3500&nbsp;m`], r: `<i>d</i> = 3500&nbsp;m = 3.5&nbsp;km` },
    { t: "ret", titlu: "Remember", h: "<p>The position of a body is always given relative to a <b>reference body</b>.</p><p>To describe it fully, you say at what <b>distance</b> and in what <b>direction</b> the body is.</p>" },
    { t: "concepte", lista: ["physical body", "position of a body", "reference body", "distance", "direction", "bearing (azimuth)", "compass"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is the reference body?",
      opt: ["the largest body around", "the body relative to which the positions of other bodies are given", "the body that moves fastest", "any body in absolute rest"], c: 1,
      ex: "The reference body is the body relative to which we describe the positions of the other bodies. We choose it as is convenient for us." },
    { id: "q2", tip: "af", text: "The position of a body can be given without choosing a reference body.", c: false, ex: "False. “Near”, “on the left”, “5&nbsp;m away” make sense only relative to another body." },
    { id: "q3", tip: "af", text: "The same body can have different positions relative to different reference bodies.", c: true, ex: "True. Your seat in the coach is close to the door but far from the steering wheel." },
    { id: "q4", tip: "mult", text: "Tick what you need to know to give the position of a body on the ground.",
      opt: ["reference body", "the distance to the reference body", "the direction relative to the reference body", "the mass of the body", "the colour of the body"], c: [0, 1, 2],
      ex: "The position is given relative to a reference body, by distance and direction. Mass and colour do not tell where the body is." },
    { id: "q5", tip: "comp", text: "The angle measured clockwise from north to the direction of the body is called the ___ .", c: ["bearing", "azimuth"], ex: "The bearing is measured in degrees, from 0° to 360°." },
    { id: "q6", tip: "pot", text: "Match each direction with its bearing.",
      st: ["north", "east", "south", "west"], dr: ["0°", "90°", "180°", "270°"], c: [0, 1, 2, 3] },
    { id: "q7", tip: "unic", text: "Which instrument is used to find the direction of a body in a forest?",
      opt: ["a ruler", "a stopwatch", "a compass", "a spring balance"], c: 2,
      ex: "The coloured end of the compass needle points north. The bearing is measured from north." },
    { id: "q8", tip: "comp", text: "A house is exactly south of the well. The bearing of the house from the well is ___ degrees.", num: true, c: [180], ex: "South has a bearing of 180°." },
    { id: "q9", tip: "unic", text: "A kilometre post on the Chișinău–Orhei road says “Chișinău 14&nbsp;km” on one side and “Orhei 34&nbsp;km” on the other. How long is the road?",
      opt: ["20&nbsp;km", "34&nbsp;km", "48&nbsp;km", "14&nbsp;km"], c: 2,
      ex: "The post is between the two towns: 14&nbsp;km + 34&nbsp;km = 48&nbsp;km." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "On the Chișinău–Hâncești road one post shows “Chișinău 8&nbsp;km” and another, further on, “Chișinău 30&nbsp;km”. What is the distance between the two posts?",
      cer: [{ l: d, u: "km", v: 22 }],
      indiciu: "Both posts show the distance from the same reference body.",
      rez: { seDa: [`${d1} = 8&nbsp;km`, `${d2} = 30&nbsp;km`], si: ["the answer is asked in km"], pasi: [`${d} = ${d2} − ${d1} = 30&nbsp;km − 8&nbsp;km = 22&nbsp;km`], r: `${d} = 22&nbsp;km` } },
    { id: "p2", nivel: 1, text: "A road 48&nbsp;km long joins towns A and B. A car is 14&nbsp;km from town A. How far is it from town B?",
      cer: [{ l: d, u: "km", v: 34 }],
      indiciu: "The car is on the road, between the two towns.",
      rez: { seDa: ["l = 48&nbsp;km", `${d1} = 14&nbsp;km`], si: ["the answer is asked in km"], pasi: [`${d} = l − ${d1} = 48&nbsp;km − 14&nbsp;km = 34&nbsp;km`], r: `${d} = 34&nbsp;km` } },
    { id: "p3", nivel: 2, text: "The tree has a bearing of 70° from the school. What is the bearing of the school from the tree?",
      cer: [{ l: "A", u: "°", v: 250 }],
      indiciu: "The opposite direction makes an angle of 180° with the given one.",
      rez: { seDa: ["A<sub>1</sub> = 70°"], si: ["the angle is given in degrees"], pasi: ["The direction from the tree to the school is opposite to the direction from the school to the tree, so it differs by 180°.", "A<sub>2</sub> = 70° + 180° = 250°"], r: "A<sub>2</sub> = 250°" } },
    { id: "p4", nivel: 2, text: "A hiker leaves the camp and walks 600&nbsp;m north, then 800&nbsp;m east. How far has he walked? How far is he from the camp in a straight line?",
      cer: [{ l: d, u: "m", v: 1400 }, { l: "s", u: "m", v: 1000 }],
      indiciu: "The two parts are perpendicular. For the straight-line distance use Pythagoras' theorem.",
      rez: { seDa: [`${d1} = 600&nbsp;m (north)`, `${d2} = 800&nbsp;m (east)`], si: ["the data are in SI units"], pasi: [`${d} = ${d1} + ${d2} = 600&nbsp;m + 800&nbsp;m = 1400&nbsp;m`, "s = √(600² + 800²)&nbsp;m = √1&nbsp;000&nbsp;000&nbsp;m = 1000&nbsp;m"], r: `${d} = 1400&nbsp;m; s = 1000&nbsp;m` } },
    { id: "p5", nivel: 2, text: "On a map with a scale of 1&nbsp;:&nbsp;50&nbsp;000 (1&nbsp;cm on the map stands for 50&nbsp;000&nbsp;cm on the ground) the well is 6&nbsp;cm from the school. What is the real distance in metres and in kilometres?",
      cer: [{ l: d, u: "m", v: 3000 }],
      indiciu: "50&nbsp;000&nbsp;cm = 500&nbsp;m.",
      rez: { seDa: ["scale 1&nbsp;:&nbsp;50&nbsp;000", "l<sub>h</sub> = 6&nbsp;cm"], si: ["1&nbsp;cm on the map → 500&nbsp;m on the ground"], pasi: [`${d} = 6 × 500&nbsp;m = 3000&nbsp;m = 3&nbsp;km`], r: `${d} = 3000&nbsp;m = 3&nbsp;km` } },
    { id: "p6", nivel: 3, text: "A hiker walked 4&nbsp;km south, then 3&nbsp;km west and another 2&nbsp;km north. How far has he walked? How far is he from the starting point in a straight line?",
      cer: [{ l: d, u: "km", v: 9 }, { l: "s", u: "km", v: 3.61, tol: 0.02 }],
      indiciu: "South and north partly cancel out: the hiker ends up 2&nbsp;km further south and 3&nbsp;km further west.",
      rez: { seDa: ["4&nbsp;km (south)", "3&nbsp;km (west)", "2&nbsp;km (north)"], si: ["the answer is asked in km"], pasi: [`${d} = 4&nbsp;km + 3&nbsp;km + 2&nbsp;km = 9&nbsp;km`, "Southwards 4&nbsp;km − 2&nbsp;km = 2&nbsp;km remain, westwards 3&nbsp;km.", "s = √(2² + 3²)&nbsp;km = √13&nbsp;km ≈ 3.61&nbsp;km"], r: `${d} = 9&nbsp;km; s ≈ 3.6&nbsp;km` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "The Earth goes round the Sun, cars drive along the roads, water flows in the river. And you, sitting at your desk, are you moving or not? You will learn what mechanical motion is and why the answer depends on the reference body you choose.",
  invata: [
    { t: "p", h: "In nature we see many moving bodies: the Earth and the other planets go round the Sun, the Moon goes round the Earth, aircraft and birds fly, trains and cars travel, water flows. What they have in common is <b>motion</b>." },
    { t: "fig", id: "foto-vale", foto: "img/t12-vale.webp", alt: "Bodies in motion and at rest relative to the river bank.", cap: "Bodies in motion and at rest relative to the river bank. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 64, y: 47, t: "The train", d: "It changes its position relative to the bridge and the bank: it is in motion.", k: ["tren"] },
        { x: 67, y: 24, t: "The stork", d: "It is flying: its position relative to the trees on the bank changes in time.", k: ["barza"] },
        { x: 47, y: 76, t: "The river water", d: "It flows: it changes its position relative to the banks.", k: ["rau"] },
        { x: 36.5, y: 57.5, t: "The bridge", d: "It does not change its position relative to the bank: it is at rest relative to the bank. Relative to the train, however, the bridge is moving.", k: ["pod"] }
      ] },
    { t: "def", titlu: "Mechanical motion", h: "<p>The change over time of the position of a body relative to other bodies is called <b>mechanical motion</b>.</p><p>Mechanical motion is the simplest kind of motion in the world around us.</p>" },
    { t: "def", titlu: "Motion and rest", h: "<p>While a body changes its position relative to the chosen reference body, we say it is in a <b>state of motion</b>. A moving body whose other properties we ignore is also called a <b>moving object</b>.</p><p>When the position of a body does not change relative to the chosen reference body, we say it is in a <b>state of rest</b>.</p>" },
    { t: "fig", id: "relativ", cap: "The passenger is at rest relative to the bus but moves relative to the tree. Use the arrows.", pasi: [
        { t: "At 9:00 the bus passes the tree. The passenger is sitting in his seat.", on: ["copac", "t1", "m1"], ascunde: ["t2", "m2", "fata", "bus"] },
        { t: "At 9:01 the bus has driven on. The passenger is still in his seat.", on: ["copac", "t1", "t2", "m1", "m2"], ascunde: ["fata", "bus"] },
        { t: "Relative to the <b>bus</b> the passenger's position has not changed: he is at <b>rest</b>. Relative to the <b>tree</b> the distance has grown: the passenger is in <b>motion</b>.", on: ["copac", "t1", "t2", "m1", "m2", "fata", "bus"], ascunde: [] }
      ] },
    { t: "ret", titlu: "Conclusion", h: "<p>One and the same body can, at the same time, be moving relative to one reference body and at rest relative to another. <b>Motion and rest are relative.</b> This is the <b>relativity of motion</b>.</p>" },
    { t: "sim", nume: "relativ" },
    { t: "stop", q: "You are sitting on a chair in the classroom. Relative to which body are you moving?",
      opt: ["relative to the desk", "relative to the board", "relative to the Sun", "relative to your desk mate"], c: 2,
      ex: "Together with the classroom and the whole Earth, you go round the Sun. Relative to the desk, the board and your desk mate you are at rest.",
      indiciu: "Think which bodies move together with you." },
    { t: "fig", id: "foto-clasa", foto: "img/t12-clasa.webp", alt: "The same student, seen relative to the desk, the board and the Sun.", cap: "The same student, seen relative to the desk, the board and the Sun. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 75, y: 59, t: "The student", d: "He is the body whose state we are describing. The answer depends on the chosen reference body.", k: ["elev"] },
        { x: 53, y: 61, t: "Relative to the desk: at rest", d: "The distance between the student and the desk does not change.", k: ["banca"] },
        { x: 56, y: 36, t: "Relative to the board: at rest", d: "The student's position relative to the board does not change either, while he is sitting on the chair.", k: ["tabla"] },
        { x: 15, y: 27, t: "Relative to the Sun: in motion", d: "The student, the desk and the board move together with the Earth around the Sun.", k: ["soare"] }
      ] },
    { t: "p", h: "The change of position takes place over a certain <b>time interval</b>. For example, a car leaving Chișinău for Hâncești reaches kilometre 8 after 10&nbsp;min. Time intervals are measured with a <b>stopwatch</b>, which measures them very precisely." },
    { t: "def", titlu: "The frame of reference", h: "<p>The reference body together with the instruments for measuring distances, angles and time intervals is called a <b>frame of reference</b>.</p><p>Frame of reference = reference body + instruments for distances and angles (ruler, tape measure, compass) + instrument for time (clock, stopwatch).</p>" },
    { t: "fig", id: "foto-sistem", foto: "img/t12-sistem.webp", alt: "A reference system: the reference body and the measuring instruments.", cap: "A reference system: the reference body and the measuring instruments. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 17.5, y: 56, t: "The reference body", d: "The wooden cube. We give the position of the toy car relative to it.", k: ["ref"] },
        { x: 49, y: 40, t: "The tape measure", d: "It measures the distance from the cube to the toy car.", k: ["ruleta"] },
        { x: 50.5, y: 75, t: "The compass", d: "It shows the direction: the angle between north and the direction of the toy car.", k: ["busola"] },
        { x: 76, y: 63, t: "The stopwatch", d: "It measures the time interval in which the toy car changes its position.", k: ["crono"] },
        { x: 84, y: 18.5, t: "The moving body", d: "The toy car is the body whose motion we study. It is not part of the reference system.", k: ["mobil"] }
      ] },
    { t: "exp", titlu: "Try it at home", h: "Put an eraser on a book and slowly pull the book across the table. Is the eraser moving or at rest? Answer twice: once relative to the book, once relative to the table." },
    { t: "fig", id: "foto-carte", foto: "img/t12-carte.webp", alt: "The eraser on the book: check your answer after doing the experiment.", cap: "The eraser on the book: check your answer after doing the experiment. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 36.7, y: 48, t: "The eraser", d: "It is the body we study. Its state depends on the chosen reference body.", k: ["radiera"] },
        { x: 20, y: 40, t: "Relative to the book: at rest", d: "The eraser stays in the same place on the book, even while you pull the book.", k: ["cartea"] },
        { x: 80, y: 22, t: "Relative to the table: in motion", d: "The distance between the eraser and the edge of the table changes in time.", k: ["masa"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: motion or rest?</b> <table class="tab"><tr><th>Body</th><th>It moves relative to</th><th>It is at rest relative to</th></tr><tr><td>A passenger sitting in a train</td><td>the platform, the trees</td><td>the seat, the carriage</td></tr><tr><td>A glass on the tray table of a plane</td><td>the Earth</td><td>the tray table</td></tr><tr><td>A person standing on an escalator</td><td>the walls of the shop</td><td>the step they stand on</td></tr><tr><td>A television satellite</td><td>the Sun</td><td>the dish on the house</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the way to school", enunt: `The bus leaves the stop at 7:35 and reaches the school at 7:52. The first lesson starts at 8:00. How long is the journey and how much time is left before the lesson?`,
      seDa: [`departure: 7:35`, `arrival: 7:52`, `lesson: 8:00`], si: [`1&nbsp;min = 60&nbsp;s`],
      pasi: [`<i>t</i><sub>1</sub> = 7:52 − 7:35 = 17&nbsp;min = 17 × 60&nbsp;s = 1020&nbsp;s`, `<i>t</i><sub>2</sub> = 8:00 − 7:52 = 8&nbsp;min = 8 × 60&nbsp;s = 480&nbsp;s`], r: `journey: 1020&nbsp;s (17&nbsp;min); 480&nbsp;s (8&nbsp;min) are left` },
    { t: "exemplu", titlu: "Solved problem: on the escalator", enunt: `While the escalator moves forward by 12&nbsp;m, Ana stands on a step and Ion walks up the steps, in the direction of motion, another 3&nbsp;m. How far has each moved relative to the escalator and relative to the walls of the shop?`,
      seDa: [`escalator: 12&nbsp;m`, `Ion on the escalator: 3&nbsp;m`], si: [`the data are in SI units`],
      pasi: [`Ana: 0&nbsp;m relative to the escalator (at rest) and 12&nbsp;m relative to the walls`, `Ion: 3&nbsp;m relative to the escalator and 12&nbsp;m + 3&nbsp;m = 15&nbsp;m relative to the walls`], r: `Ana: 0 and 12&nbsp;m; Ion: 3&nbsp;m and 15&nbsp;m` },
    { t: "ret", titlu: "Remember", h: "<p><b>Mechanical motion</b> is the change over time of the position of a body relative to other bodies.</p><p>Whether a body is in motion or at rest depends on the reference body chosen.</p><p>A frame of reference includes the reference body and the instruments for measuring distances, angles and time intervals.</p>" },
    { t: "marimi", lista: ["t"] },
    { t: "concepte", lista: ["mechanical motion", "state of motion", "state of rest", "moving object", "relativity of motion", "time interval", "stopwatch", "frame of reference"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is mechanical motion?",
      opt: ["the change of the shape of a body", "the change over time of the position of a body relative to other bodies", "the change of the temperature of a body", "any movement of molecules"], c: 1,
      ex: "Mechanical motion means that the position of a body relative to other bodies changes over time." },
    { id: "q2", tip: "af", text: "A body can, at the same time, be moving relative to one body and at rest relative to another.", c: true, ex: "True. The passenger is at rest relative to the bus and moves relative to the road." },
    { id: "q3", tip: "af", text: "There are bodies that are at rest relative to every reference body.", c: false, ex: "False. For any body we can find a reference body relative to which it moves: for example, the Sun." },
    { id: "q4", tip: "mult", text: "Tick what is part of a frame of reference.",
      opt: ["reference body", "an instrument for measuring distances", "an instrument for measuring time", "scales", "a thermometer"], c: [0, 1, 2],
      ex: "A frame of reference includes the reference body and the instruments for distances, angles and time." },
    { id: "q5", tip: "comp", text: "A moving body whose other properties we ignore is called a ___ object.", c: ["moving"], ex: "In physics any moving body can be called a moving object: a car, a ball, a person." },
    { id: "q6", tip: "pot", text: "A car drives past a petrol station. Match each body with its state relative to the car.",
      st: ["the driver", "the petrol station", "the seat in the car", "the tree by the road"], dr: ["rest", "motion"], c: [0, 1, 0, 1] },
    { id: "q7", tip: "unic", text: "Which instrument measures most precisely the time it takes a ball to roll down a chute?",
      opt: ["a tape measure", "a stopwatch", "a compass", "a calendar"], c: 1, ex: "A stopwatch measures time intervals to hundredths of a second." },
    { id: "q8", tip: "unic", text: "Two pupils are arguing. One says some bodies are at rest, the other says every body in the Universe is moving. Who is right?",
      opt: ["the first", "the second", "both, if they say relative to which body", "neither"], c: 2,
      ex: "Motion or rest only makes sense relative to a reference body. The desk is at rest relative to the classroom but moves relative to the Sun." },
    { id: "q9", tip: "comp", text: "A car leaves Chișinău at 9:00 and reaches kilometre 30 at 9:35. The time interval is ___ min.", num: true, c: [35], ex: "9:35 − 9:00 = 35&nbsp;min." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A car passed the sign at the edge of town at 9:00 and reached kilometre 8 at 9:10. How long did the motion last? Give the result in minutes and in seconds.",
      cer: [{ l: t, u: "s", v: 600 }],
      indiciu: "1&nbsp;min = 60&nbsp;s.",
      rez: { seDa: ["time 9:00", "time 9:10"], si: ["1&nbsp;min = 60&nbsp;s"], pasi: [`${t} = 9:10 − 9:00 = 10&nbsp;min`, `${t} = 10 × 60&nbsp;s = 600&nbsp;s`], r: `${t} = 10&nbsp;min = 600&nbsp;s` } },
    { id: "p2", nivel: 1, text: "A train leaves the station at 7:45 and arrives at 10:15. How long is the journey in hours and minutes? How many seconds is that?",
      cer: [{ l: t, u: "s", v: 9000 }],
      indiciu: "From 7:45 to 10:15 is 2&nbsp;h and 30&nbsp;min.",
      rez: { seDa: ["departure 7:45", "arrival 10:15"], si: ["1&nbsp;h = 3600&nbsp;s; 1&nbsp;min = 60&nbsp;s"], pasi: [`${t} = 10:15 − 7:45 = 2&nbsp;h 30&nbsp;min`, `${t} = 2 × 3600&nbsp;s + 30 × 60&nbsp;s = 7200&nbsp;s + 1800&nbsp;s = 9000&nbsp;s`], r: `${t} = 2&nbsp;h 30&nbsp;min = 9000&nbsp;s` } },
    { id: "p3", nivel: 2, text: "A pupil walks towards the door of a carriage of a train standing at the station. In 10&nbsp;s he walks 8&nbsp;m. How far has the pupil moved relative to the platform? And relative to the carriage? What changes if the train is moving?",
      cer: [{ l: d1, u: "m", v: 8 }, { l: d2, u: "m", v: 8 }],
      indiciu: "When the train is standing, the carriage is at rest relative to the platform.",
      rez: { seDa: [`${d} = 8&nbsp;m (through the carriage)`, `${t} = 10&nbsp;s`], si: ["the data are in SI units"], pasi: ["The carriage is at rest relative to the platform, so the movement relative to the platform and relative to the carriage is the same.", `${d1} = ${d2} = 8&nbsp;m`, "If the train were moving, relative to the platform the pupil would move more or less, depending on which way he walks, but relative to the carriage still 8&nbsp;m."], r: `${d1} = 8&nbsp;m; ${d2} = 8&nbsp;m` } },
    { id: "p4", nivel: 2, text: "The Moon makes one full turn around the Earth in about 27 days. How many hours and seconds is that?",
      cer: [{ l: t, u: "h", v: 648 }, { l: t2, u: "s", v: 2332800 }],
      indiciu: "A day has 24&nbsp;h, and an hour has 3600&nbsp;s.",
      rez: { seDa: [`${t} = 27 days`], si: ["1 day = 24&nbsp;h; 1&nbsp;h = 3600&nbsp;s"], pasi: [`${t} = 27 × 24&nbsp;h = 648&nbsp;h`, `${t} = 648 × 3600&nbsp;s = 2&nbsp;332&nbsp;800&nbsp;s`], r: `${t} = 648&nbsp;h ≈ 2.33 · 10<sup>6</sup>&nbsp;s` } },
    { id: "p5", nivel: 2, text: "One cyclist sets off at 8:20 and arrives at 9:05. Another sets off at 8:40 on the same road and arrives at 9:15. Who travelled longer, and by how many minutes?",
      cer: [{ l: t1, u: "min", v: 45 }, { l: t2, u: "min", v: 35 }],
      indiciu: "Work out the duration of each motion separately.",
      rez: { seDa: ["8:20 → 9:05", "8:40 → 9:15"], si: ["the answer is asked in minutes"], pasi: [`${t1} = 9:05 − 8:20 = 45&nbsp;min`, `${t2} = 9:15 − 8:40 = 35&nbsp;min`, `${t1} − ${t2} = 10&nbsp;min`], r: `the first, 10&nbsp;min longer (${t1} = 45&nbsp;min, ${t2} = 35&nbsp;min)` } },
    { id: "p6", nivel: 3, text: "Two cars drive side by side on the motorway at the same speed for 25&nbsp;s. The distance between them stays 3&nbsp;m. How far does the second car move relative to the first in this time? And relative to the road, if each car travels 700&nbsp;m?",
      cer: [{ l: d1, u: "m", v: 0 }, { l: d2, u: "m", v: 700 }],
      indiciu: "If the distance between the cars does not change, one is at rest relative to the other.",
      rez: { seDa: [`${t} = 25&nbsp;s`, "the distance between the cars is 3&nbsp;m all the time", "each travels 700&nbsp;m"], si: ["the data are in SI units"], pasi: ["The position of the second car relative to the first does not change, so it is at rest relative to the first.", `${d1} = 0&nbsp;m`, `Relative to the road each car moves: ${d2} = 700&nbsp;m`], r: `${d1} = 0; ${d2} = 700&nbsp;m` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "When you watch an aircraft high in the sky, you see it as a dot. When it lands, you see the wings, the wheels and the doors. You will learn when a body can be treated as a point, what a path (trajectory) is and what we mean by the distance travelled.",
  invata: [
    { t: "p", h: "The motion of a body can be complicated: wheels turn, doors open, people walk along the carriage. To describe it simply, we make some simplifications. A car 4&nbsp;m long travels 100&nbsp;km: the distance is 25&nbsp;000 times its length. The distance from the Earth to the Sun is about 25&nbsp;000 times the radius of the Earth. In such cases the size of the body can be ignored." },
    { t: "def", titlu: "The point object", h: "<p>A body whose size can be ignored in the given conditions is called a <b>point object</b>.</p><p>The same body can be a point object in one situation and not in another. A ship at sea is a dot on the map, but when it passes under a bridge its height matters.</p>" },
    { t: "fig", id: "foto-nava", foto: "img/t13-nava.webp", alt: "The same ship can be a point mass in one situation but not in another.", cap: "The same ship can be a point mass in one situation but not in another. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 19, y: 46, t: "A point mass", d: "At sea the ship travels hundreds of kilometres. Compared with this distance, its dimensions can be neglected.", k: ["punct"] },
        { x: 89, y: 56, t: "The height matters", d: "The ship fits under the bridge only if it is lower than the free space below it. Its height can no longer be neglected.", k: ["inalt"] },
        { x: 59.5, y: 56, t: "Not a point mass", d: "When the ship passes under the bridge, its dimensions matter, so we cannot replace it with a point.", k: ["corp"] }
      ] },
    { t: "stop", q: "In which situation can the Earth be treated as a point object?",
      opt: ["when we work out its path around the Sun", "when we measure the height of a mountain", "when we choose the route from school to home", "when we study the flow of water in a river"], c: 0,
      ex: "Compared with the distance to the Sun, about 150 million km, the size of the Earth can be ignored. In the other situations it is exactly the places on its surface that interest us.",
      indiciu: "Compare the size of the Earth with the distances in each situation." },
    { t: "p", h: "Every body moves through space along a line. The tip of a pen leaves on the paper a trace of the line it moved along. A jet aircraft leaves a white trail in the sky." },
    { t: "fig", id: "foto-avion", foto: "img/t13-avion.webp", alt: "The white trail shows the trajectory of the plane.", cap: "The white trail shows the trajectory of the plane. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 58.7, y: 28, t: "The plane", d: "It is the moving body. Seen from far away, it looks like a point.", k: ["corp"] },
        { x: 16, y: 50.5, t: "A straight trajectory", d: "The white trail shows the line along which the plane moved. Here it is a straight line, so the motion is rectilinear.", k: ["dara"] }
      ] },
    { t: "def", titlu: "The path (trajectory)", h: "<p>The line that a body traces out as it moves is called its <b>path</b> (trajectory).</p><p>If the path is a straight line, the motion is called <b>rectilinear</b> (straight-line). If the path is a curved line, the motion is called <b>curvilinear</b>.</p><p>The simplest case of curvilinear motion is <b>circular motion</b>: the path is a circle, like that of the tip of a clock hand.</p>" },
    { t: "fig", id: "foto-ceas", foto: "img/t13-ceas.webp", alt: "The tip of the second hand moves along a circle.", cap: "The tip of the second hand moves along a circle. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 42, y: 77, t: "The tip of the second hand", d: "It is the point whose motion we follow.", k: ["varf"] },
        { x: 53.5, y: 46, t: "The centre of the circle", d: "The distance from the centre to the tip of the hand stays the same. It is the radius of the circle.", k: ["centru"] },
        { x: 66.5, y: 37, t: "The trajectory: a circle", d: "The tip describes a circle, in the direction of the arrow. It is the simplest curvilinear motion: circular motion.", k: ["cerc"] }
      ] },
    { t: "fig", id: "traiectorii", foto: "img/s-camp.webp", cap: "You can get from A to B along different paths. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 27, y: 10, t: "A curved path", d: "The car drives along a winding road. Its distance travelled is the length of this curved line.", k: ["curba"] },
        { x: 37, y: 65, t: "A straight path", d: "The cyclist rides along a straight track. His distance travelled is the length of the segment AB, less than the car's.", k: ["dreapta"] }
      ] },
    { t: "def", titlu: "The distance travelled", h: `<p>The length of the path is called the <b>distance travelled</b> and is written ${d}.</p><p>The SI unit of distance is the <b>metre</b> (m). The kilometre (1&nbsp;km = 1000&nbsp;m) and the centimetre (1&nbsp;cm = 0.01&nbsp;m) are also used.</p>` },
    { t: "p", h: "To get from A to B, bodies can move along different paths and travel different distances. The shortest way is a straight line." },
    { t: "sim", nume: "traiectorie" },
    { t: "stop", q: "A pupil runs 3 laps of a 400&nbsp;m track and stops at the start. What distance has he run?",
      opt: ["0&nbsp;m", "400&nbsp;m", "1200&nbsp;m", "3&nbsp;m"], c: 2,
      ex: "The distance travelled is the length of the path: 3 × 400&nbsp;m = 1200&nbsp;m, even though the pupil came back to where he started.",
      indiciu: "The distance travelled does not depend on where the pupil stopped." },
    { t: "fig", id: "foto-stadion", foto: "img/t13-stadion.webp", alt: "One lap of the stadium in the inside lane: 400 m.", cap: "One lap of the stadium in the inside lane: 400&nbsp;m. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 66.8, y: 84, t: "The start and the finish", d: "The student starts here and also stops here.", k: ["start"] },
        { x: 50, y: 17, t: "One lap", d: "One lap in the inside lane is 400&nbsp;m long. The arrows show the direction of running.", k: ["tur"] },
        { x: 50, y: 47, t: "Three laps", d: "The distance travelled is 3 × 400&nbsp;m = 1200&nbsp;m. The straight-line distance between the start and the stopping place, however, is 0&nbsp;m.", k: ["trei"] }
      ] },
    { t: "exp", titlu: "Try it at home", h: "On a map (or in a map app) choose two towns. Measure the length of the road between them with a thread, then the length of the straight segment between them. Convert both lengths into kilometres using the map scale and compare them." },
    { t: "fig", id: "foto-harta", foto: "img/t13-harta.webp", alt: "The path measured with the string is longer than the straight segment.", cap: "The path measured with the string is longer than the straight segment. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 15.5, y: 39.5, t: "Town A", d: "The car starts from here.", k: ["a"] },
        { x: 84.5, y: 53, t: "Town B", d: "The car arrives here.", k: ["b"] },
        { x: 40, y: 41, t: "The distance travelled", d: "The string follows all the bends of the road. Stretch the string along the ruler: its length is the path on the map.", k: ["drum"] },
        { x: 60, y: 47, t: "The straight segment", d: "It is the shortest line between A and B, shorter than the path along the road.", k: ["segment"] },
        { x: 55, y: 76, t: "The ruler", d: "With it you measure the stretched string and the segment, in centimetres. Using the scale of the map, you turn the results into kilometres.", k: ["rigla"] }
      ] },
    { t: "p", uz: 1, h: `<b>From everyday life: what trajectories do bodies describe?</b> <table class="tab"><tr><th>Body</th><th>Trajectory</th><th>Motion</th></tr><tr><td>A lift cabin</td><td>a vertical segment</td><td>rectilinear</td></tr><tr><td>A cabin of a Ferris wheel</td><td>a circle</td><td>circular</td></tr><tr><td>A ball thrown at the basket</td><td>an arc</td><td>curvilinear</td></tr><tr><td>A car going round a bend</td><td>a curve, like the road</td><td>curvilinear</td></tr></table>` },
    { t: "exemplu", titlu: "Solved problem: the bicycle wheel", enunt: `A bicycle computer counts the turns of the wheel. The wheel has a diameter of 70&nbsp;cm and has made 500 turns. What distance has the bicycle travelled? (π ≈ 3.14)`,
      seDa: [`<i>D</i> = 70&nbsp;cm`, `<i>n</i> = 500`], si: [`<i>D</i> = 0.7&nbsp;m`],
      pasi: [`In one turn the bicycle advances by the circumference of the wheel: π · <i>D</i> = 3.14 × 0.7&nbsp;m = 2.198&nbsp;m`, `${q("dp")} = 500 × 2.198&nbsp;m = 1099&nbsp;m`], r: `${q("dp")} = 1099&nbsp;m ≈ 1.1&nbsp;km` },
    { t: "exemplu", titlu: "Solved problem: the path of the lift", enunt: `The distance between two neighbouring floors is 3&nbsp;m. The lift goes up from floor 1 to floor 8, then down to floor 5. What distance has it travelled and how far is it from where it started?`,
      seDa: [`one floor: 3&nbsp;m`, `1 → 8 → 5`], si: [`the data are in SI units`],
      pasi: [`It goes up 7 floors: 7 × 3&nbsp;m = 21&nbsp;m. It goes down 3 floors: 3 × 3&nbsp;m = 9&nbsp;m`, `${q("dp")} = 21&nbsp;m + 9&nbsp;m = 30&nbsp;m`, `From floor 1 to floor 5 there are 4 floors: 4 × 3&nbsp;m = 12&nbsp;m`], r: `distance travelled: 30&nbsp;m; distance from the start: 12&nbsp;m` },
    { t: "ret", titlu: "Remember", h: "<p>A <b>point object</b> is a body whose size can be ignored in the given conditions.</p><p>The <b>path</b> is the line traced out by the body; depending on its shape, the motion is straight-line or curvilinear.</p><p>The <b>distance travelled</b> is the length of the path. It is measured in metres.</p>" },
    { t: "marimi", lista: ["dp"] },
    { t: "concepte", lista: ["point object", "path (trajectory)", "straight-line motion", "curvilinear motion", "circular motion", "distance travelled"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What is a path (trajectory)?",
      opt: ["the distance between the starting point and the finishing point", "the line traced out by the body as it moves", "the time of the motion", "the speed of the body"], c: 1,
      ex: "The path is the line along which the body moves." },
    { id: "q2", tip: "comp", text: "The length of the path is called the ___ travelled.", c: ["distance"], ex: "The distance travelled is the length of the path." },
    { id: "q3", tip: "af", text: "A lorry can be treated as a point object when we work out how long the Chișinău–Bălți journey takes.", c: true, ex: "True. The length of the lorry is very small compared with a distance of over 100&nbsp;km." },
    { id: "q4", tip: "af", text: "A lorry can be treated as a point object when we park it in a garage.", c: false, ex: "False. When parking, its length and width are exactly what matter." },
    { id: "q5", tip: "pot", text: "Match each motion with its type according to its path.",
      st: ["an apple falling from a tree", "the tip of a clock hand", "a ball thrown at an angle", "a lift going up"], dr: ["straight-line", "circular", "curvilinear"], c: [0, 1, 2, 0] },
    { id: "q6", tip: "comp", text: "The SI unit of distance is ___ (write the short symbol).", c: ["m", "metre", "meter"], ex: "Distance is measured in metres." },
    { id: "q7", tip: "mult", text: "Tick the examples of curvilinear motion.",
      opt: ["the Earth around the Sun", "a train on a straight track", "a ball thrown at the basket", "the wheel of a windmill", "a pebble that is dropped"], c: [0, 2, 3],
      ex: "The Earth, the ball thrown at the basket and the points on the windmill's sails move along curved lines. The train on a straight track and the falling pebble move in straight lines." },
    { id: "q8", tip: "comp", text: "2.5&nbsp;km = ___ m.", num: true, c: [2500], ex: "1&nbsp;km = 1000&nbsp;m, so 2.5&nbsp;km = 2500&nbsp;m." },
    { id: "q9", tip: "unic", text: "A hiker walks 4&nbsp;km south, then 3&nbsp;km west. What distance has he travelled?",
      opt: ["1&nbsp;km", "5&nbsp;km", "7&nbsp;km", "12&nbsp;km"], c: 2,
      ex: "The distance travelled is the sum of the lengths of the parts: 4&nbsp;km + 3&nbsp;km = 7&nbsp;km. The straight-line distance back to the start would be 5&nbsp;km." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Express in metres: 3.2&nbsp;km and 45&nbsp;cm.",
      cer: [{ l: d1, u: "m", v: 3200 }, { l: d2, u: "m", v: 0.45 }],
      indiciu: "1&nbsp;km = 1000&nbsp;m; 1&nbsp;cm = 0.01&nbsp;m.",
      rez: { seDa: [`${d1} = 3.2&nbsp;km`, `${d2} = 45&nbsp;cm`], si: ["1&nbsp;km = 1000&nbsp;m; 1&nbsp;cm = 0.01&nbsp;m"], pasi: [`${d1} = 3.2 × 1000&nbsp;m = 3200&nbsp;m`, `${d2} = 45 × 0.01&nbsp;m = 0.45&nbsp;m`], r: `${d1} = 3200&nbsp;m; ${d2} = 0.45&nbsp;m` } },
    { id: "p2", nivel: 1, text: "A pupil runs round the sports ground 5 times; one lap is 250&nbsp;m. What distance has he run, in metres and in kilometres?",
      cer: [{ l: d, u: "m", v: 1250 }],
      indiciu: "Each lap covers the same length.",
      rez: { seDa: ["n = 5 laps", "l = 250&nbsp;m"], si: ["the data are in SI units"], pasi: [`${d} = n · l = 5 × 250&nbsp;m = 1250&nbsp;m = 1.25&nbsp;km`], r: `${d} = 1250&nbsp;m = 1.25&nbsp;km` } },
    { id: "p3", nivel: 2, text: "The tip of the minute hand of a clock is 10&nbsp;cm from the axle. What distance does the tip travel in an hour? And in 15&nbsp;min? (π ≈ 3.14)",
      cer: [{ l: d1, u: "m", v: 0.628, tol: 0.01 }, { l: d2, u: "m", v: 0.157, tol: 0.01 }],
      indiciu: "In an hour the tip of the minute hand traces a whole circle: L = 2πr.",
      rez: { seDa: ["r = 10&nbsp;cm", `${t1} = 1&nbsp;h`, `${t2} = 15&nbsp;min`], si: ["r = 0.1&nbsp;m"], pasi: [`${d1} = 2 · π · r = 2 × 3.14 × 0.1&nbsp;m = 0.628&nbsp;m`, `15&nbsp;min is a quarter of an hour: ${d2} = ${fr(d1, "4")} = ${fr("0.628&nbsp;m", "4")} = 0.157&nbsp;m`], r: `${d1} ≈ 62.8&nbsp;cm; ${d2} ≈ 15.7&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "From home to school a pupil walks 300&nbsp;m east and then 400&nbsp;m north. What distance does he walk every day, there and back? How long would a straight path from home to school be?",
      cer: [{ l: d, u: "m", v: 1400 }, { l: "s", u: "m", v: 500 }],
      indiciu: "There and back means twice the distance. For the path use Pythagoras' theorem.",
      rez: { seDa: [`${d1} = 300&nbsp;m (east)`, `${d2} = 400&nbsp;m (north)`], si: ["the data are in SI units"], pasi: [`${d} = 2 · (${d1} + ${d2}) = 2 × 700&nbsp;m = 1400&nbsp;m`, "s = √(300² + 400²)&nbsp;m = √250&nbsp;000&nbsp;m = 500&nbsp;m"], r: `${d} = 1400&nbsp;m; s = 500&nbsp;m` } },
    { id: "p5", nivel: 2, text: "A motor ship 120&nbsp;m long travels 60&nbsp;km at sea. How many times greater is the distance than the length of the ship? Can the ship be treated as a point object?",
      cer: [{ l: "n", u: "", v: 500 }],
      indiciu: "Express both lengths in the same unit.",
      rez: { seDa: ["l = 120&nbsp;m", `${d} = 60&nbsp;km`], si: [`${d} = 60&nbsp;000&nbsp;m`], pasi: [`n = ${fr(d, "l")} = ${fr("60&nbsp;000&nbsp;m", "120&nbsp;m")} = 500`, "The length of the ship is very small compared with the distance, so for this calculation the ship can be treated as a point object."], r: "n = 500; yes, the ship is a point object in this situation" } },
    { id: "p6", nivel: 3, text: "An object leaves point A and travels 6&nbsp;km north, 8&nbsp;km east and 6&nbsp;km south. What distance has it travelled? How far from A is it, and in which direction?",
      cer: [{ l: d, u: "km", v: 20 }, { l: "s", u: "km", v: 8 }],
      indiciu: "The movements north and south cancel out.",
      rez: { seDa: ["6&nbsp;km (north)", "8&nbsp;km (east)", "6&nbsp;km (south)"], si: ["the answer is asked in km"], pasi: [`${d} = 6&nbsp;km + 8&nbsp;km + 6&nbsp;km = 20&nbsp;km`, "It went 6&nbsp;km north and came back 6&nbsp;km south, so only the movement of 8&nbsp;km east remains.", "s = 8&nbsp;km, to the east (bearing 90°)"], r: `${d} = 20&nbsp;km; s = 8&nbsp;km to the east` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "A pedestrian and a cyclist set off together along a straight street. After a minute the cyclist is much further ahead. You will learn what uniform motion is, how speed is worked out and what average speed is.",
  invata: [
    { t: "p", h: "Motions differ in the shape of their path: straight-line and curvilinear. But they also differ in the way the body covers distance over time. A trolley pushed by hand slows down and stops. The same trolley pulled by a small electric motor keeps its motion unchanged." },
    { t: "p", h: "<b>Experiment.</b> The trolley pulled by the motor carries a container of ink that lets fall one drop at equal time intervals. On the paper strip the drops are left at equal distances from each other." },
    { t: "fig", id: "picaturi", foto: "img/t14-benzi.webp", cap: "Marks of drops that fell at equal time intervals. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 3, y: 17, t: "Uniform motion", d: "The drops fell at equal time intervals and are equal distances apart. In equal time intervals the object covered equal distances.", k: ["uni"] },
        { x: 43.2, y: 43, t: "Equal distances", d: "The distance d between two neighbouring drops is the same everywhere.", k: ["egal"] },
        { x: 3, y: 55, t: "Non-uniform motion", d: "The drops again fell at equal time intervals, but the distances between them grow: the object moves faster and faster, like a train leaving the station.", k: ["var"] },
        { x: 33, y: 85, t: "Different distances", d: "The distance d<sub>2</sub> is much greater than d<sub>1</sub>, although the time is the same.", k: ["cresc"] }
      ] },
    { t: "def", titlu: "Uniform and non-uniform motion", h: "<p>Motion in which an object covers equal distances in any equal time intervals is called <b>uniform motion</b>.</p><p>Motion in which an object covers different distances in equal time intervals is called <b>non-uniform motion</b>.</p>" },
    { t: "p", h: "Perfectly uniform motion is rare: the tip of a clock hand, a molecule between two collisions. Roughly uniform is the motion of a train on a straight stretch, a car on a motorway or an aircraft flying at its set height. When vehicles start and stop, their motion is non-uniform." },
    { t: "fig", id: "foto-trenuri", foto: "img/t14-trenuri.webp", alt: "The same train in two situations: on a straight stretch and when leaving the station.", cap: "The same train in two situations: on a straight stretch and when leaving the station. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 25, y: 87, t: "Almost uniform motion", d: "On a straight stretch the train covers almost equal distances in equal time intervals. Its speed stays almost the same.", k: ["uni"] },
        { x: 75, y: 87, t: "Non-uniform motion", d: "When leaving the station, the train covers a greater and greater distance each second. When stopping, the distances become smaller and smaller.", k: ["var"] }
      ] },
    { t: "p", h: "Two uniform motions can differ in how fast they are. In a minute a pedestrian covers about 90&nbsp;m and a cyclist 300&nbsp;m: the cyclist moves faster." },
    { t: "fig", id: "foto-minut", foto: "img/t14-strada.webp", alt: "The pedestrian and the cyclist after one minute of motion. The distances are to scale, the bodies are enlarged.", cap: "The pedestrian and the cyclist after one minute of motion. The distances are to scale, the bodies are enlarged. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 8, y: 60, t: "The starting place", d: "The pedestrian and the cyclist started together from here.", k: ["start"] },
        { x: 24, y: 69, t: "The pedestrian: 90&nbsp;m", d: "In one minute he covered about 90&nbsp;m.", k: ["pieton"] },
        { x: 82, y: 60, t: "The cyclist: 300&nbsp;m", d: "In the same minute she covered 300&nbsp;m. She covered a longer distance in the same time, so she moves faster.", k: ["bici"] }
      ] },
    { t: "def", titlu: "Speed", h: `<p>The physical quantity that describes how fast an object moves is called <b>speed</b> and is written ${v}.</p><p>In uniform motion the speed equals the distance travelled divided by the time interval in which it was travelled. In uniform motion the speed is constant.</p>` },
    { t: "fbox", titlu: "speed in uniform motion", f: `${v} = ${fr(d, t)}`, q: ["v", "dp", "t"],
      forme: { dp: `${d} = ${v} · ${t}`, t: `${t} = ${fr(d, v)}` },
      nota: "Speed shows what distance the object covers in a unit of time. The relation d = 𝓋 · t shows how the distance travelled depends on time." },
    { t: "def", titlu: "The unit of speed", h: `<p>The SI unit of speed is the <b>metre per second</b>: [${v}]<sub>SI</sub> = ${fr("m", "s")}.</p><p>1&nbsp;m/s is the speed of an object that covers 1&nbsp;m in 1&nbsp;s. The kilometre per hour is also used: 1&nbsp;km/h = ${fr("1000&nbsp;m", "3600&nbsp;s")} = ${fr("1", "3.6")}&nbsp;m/s, and 1&nbsp;m/s = 3.6&nbsp;km/h.</p>` },
    { t: "stop", q: "A car travels at 72&nbsp;km/h. What is its speed in m/s?",
      opt: ["7.2&nbsp;m/s", "20&nbsp;m/s", "36&nbsp;m/s", "259.2&nbsp;m/s"], c: 1,
      ex: "Divide by 3.6: 72&nbsp;km/h : 3.6 = 20&nbsp;m/s.",
      indiciu: "To change km/h into m/s, divide by 3.6." },
    { t: "sim", nume: "uniform" },
    { t: "exemplu", enunt: "A cyclist in uniform straight-line motion covers 200&nbsp;m in 40&nbsp;s. Find: a) the speed of the cyclist; b) the distance covered in the same time by a motorcyclist whose speed is twice as great.",
      seDa: [`${d1} = 200&nbsp;m`, `${t} = 40&nbsp;s`, `${v2} = 2 · ${v1}`], si: ["the data are in SI units"],
      pasi: [`a) ${v1} = ${fr(d1, t)} = ${fr("200&nbsp;m", "40&nbsp;s")} = 5&nbsp;m/s`, `b) ${v2} = 2 × 5&nbsp;m/s = 10&nbsp;m/s; ${d2} = ${v2} · ${t} = 10&nbsp;m/s × 40&nbsp;s = 400&nbsp;m`],
      r: `a) ${v1} = 5&nbsp;m/s; b) ${d2} = 400&nbsp;m` },
    { t: "p", h: "When an object moves non-uniformly, its speed differs on different parts of the way. A car going from Chișinău to Orhei reaches 80&nbsp;km/h on some stretches and goes slower on others. If it gets to Orhei in an hour, after 48&nbsp;km, we say it moved at an <b>average speed</b> of 48&nbsp;km/h." },
    { t: "def", titlu: "Average speed", h: `<p>The physical quantity equal to the total distance travelled by a body divided by the corresponding time interval is called the <b>average speed</b> ${vm}.</p>` },
    { t: "fbox", titlu: "average speed", f: `${vm} = ${fr(dtot, ttot)}`, q: ["vm", "dp", "t"],
      forme: { dp: `${dtot} = ${vm} · ${ttot}`, t: `${ttot} = ${fr(dtot, vm)}` },
      nota: "The total distance is the sum of all the parts, and the total time includes the stops too." },
    { t: "fig", id: "foto-drum", foto: "img/t14-drum.webp", alt: "A 48 km journey covered in one hour, with different speeds on its sections.", cap: "A 48&nbsp;km journey covered in one hour, with different speeds on its sections. The picture is not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 15, y: 58, t: "Through the town", d: "10&nbsp;km in 20&nbsp;min: the average speed on this section is 30&nbsp;km/h.", k: ["a"] },
        { x: 46, y: 44, t: "On the open road", d: "32&nbsp;km in 24&nbsp;min: the average speed on this section is 80&nbsp;km/h.", k: ["b"] },
        { x: 76, y: 57, t: "Through the village, with a stop", d: "6&nbsp;km in 16&nbsp;min, including the stop: the average speed on this section is 22.5&nbsp;km/h.", k: ["c"] },
        { x: 46, y: 83, t: "The average speed for the whole journey", d: "Total distance: 10 + 32 + 6 = 48&nbsp;km. Total time: 20 + 24 + 16 = 60&nbsp;min = 1&nbsp;h. The average speed is 48&nbsp;km : 1&nbsp;h = 48&nbsp;km/h. It is not the arithmetic mean of the three speeds, which would be about 44&nbsp;km/h.", k: ["med"] }
      ] },
    { t: "exemplu", enunt: "A cyclist covered 63&nbsp;km between two villages in 1&nbsp;h 15&nbsp;min. Find his average speed in km/h and in m/s.",
      seDa: [`${dtot} = 63&nbsp;km`, `${ttot} = 1&nbsp;h 15&nbsp;min`], si: [`${ttot} = 1.25&nbsp;h = 4500&nbsp;s`, `${dtot} = 63&nbsp;000&nbsp;m`],
      pasi: [`${vm} = ${fr(dtot, ttot)} = ${fr("63&nbsp;km", "1.25&nbsp;h")} = 50.4&nbsp;km/h`, `${vm} = ${fr("63&nbsp;000&nbsp;m", "4500&nbsp;s")} = 14&nbsp;m/s`],
      r: `${vm} = 50.4&nbsp;km/h = 14&nbsp;m/s` },
    { t: "ext", titlu: "Find out more: stopping distance", h: "Speed is measured with a <b>speedometer</b>. The distance a car needs to stop grows a lot with speed: on dry asphalt it is about 44&nbsp;m at 60&nbsp;km/h and about 86&nbsp;m at 90&nbsp;km/h. It grows even more in rain, fog or ice and when the driver is tired or not paying attention. That is why the speed limit in towns is 50&nbsp;km/h. Before you cross the street, even at a pedestrian crossing, make sure the cars are far enough away. A train needs about 1&nbsp;km to stop." },
    { t: "fig", id: "foto-vitezometru", foto: "img/t14-vitezometru.webp", alt: "The speedometer shows the speed of the car at a given moment.", cap: "The speedometer shows the speed of the car at a given moment. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 28, y: 40, t: "The needle shows 50&nbsp;km/h", d: "It is the maximum speed allowed in towns and villages. In SI: 50 : 3.6 ≈ 13.9&nbsp;m/s.", k: ["ac"] },
        { x: 50, y: 77, t: "The unit: km/h", d: "The speedometer is graduated in kilometres per hour. To get the speed in m/s, divide by 3.6.", k: ["unit"] },
        { x: 66, y: 83, t: "The scale of the instrument", d: "Between two neighbouring numbers there are 20&nbsp;km/h and 4 divisions, so one division is 5&nbsp;km/h.", k: ["scara"] }
      ] },
    { t: "fig", id: "foto-oprire", foto: "img/t14-strada.webp", alt: "The stopping distance on dry asphalt at 60 km/h and at 90 km/h. The distances are to scale, the cars are enlarged.", cap: "The stopping distance on dry asphalt at 60&nbsp;km/h and at 90&nbsp;km/h. The distances are to scale, the cars are enlarged. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 6, y: 55, t: "The start of the stopping", d: "The stopping distance of both cars is measured from this line.", k: ["start"] },
        { x: 41, y: 60, t: "At 60&nbsp;km/h: 44&nbsp;m", d: "The car stops after about 44&nbsp;m.", k: ["v60"] },
        { x: 73, y: 63, t: "At 90&nbsp;km/h: 86&nbsp;m", d: "The speed is 1.5 times greater, but the stopping distance is almost twice as great.", k: ["v90"] }
      ] },
    { t: "exp", titlu: "Try it at home", h: "Measure out a 20&nbsp;m course in the yard with a tape measure. Time how long it takes you walking, running and on a bicycle. Work out the speed each time and convert it into km/h." },
    { t: "fig", id: "foto-curte", foto: "img/t14-curte.webp", alt: "Measuring speed in the school yard: the distance, the time and the calculation.", cap: "Measuring speed in the school yard: the distance, the time and the calculation. The picture is not to scale. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 50, y: 48, t: "The course", d: "Lay out the tape measure and mark the start and the finish, 20&nbsp;m apart.", k: ["traseu"] },
        { x: 57.5, y: 63, t: "The stopwatch", d: "Start it at the start and stop it at the finish. For example, when walking: t = 16&nbsp;s, so 𝓋 = 20&nbsp;m : 16&nbsp;s = 1.25&nbsp;m/s = 4.5&nbsp;km/h.", k: ["crono"] },
        { x: 25, y: 20, t: "The bicycle", d: "Repeat the measurement running and on the bicycle. On the same course, a shorter time means a greater speed.", k: ["bici"] }
      ] },
    { t: "ret", titlu: "Remember", h: `<p>In <b>uniform motion</b> the object covers equal distances in equal time intervals, and the speed is constant: ${v} = ${fr(d, t)}, so ${d} = ${v} · ${t}.</p><p>The SI unit of speed is m/s; 1&nbsp;m/s = 3.6&nbsp;km/h.</p><p>For non-uniform motion we use the <b>average speed</b>: ${vm} = ${fr(dtot, ttot)}.</p>` },
    { t: "marimi", lista: ["v", "vm", "dp", "t"] },
    { t: "concepte", lista: ["uniform motion", "non-uniform motion", "speed", "metre per second", "kilometre per hour", "average speed", "speedometer"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What kind of motion is called uniform?",
      opt: ["motion along a straight line", "motion in which the object covers equal distances in any equal time intervals", "motion that lasts a long time", "motion in which the speed increases"], c: 1,
      ex: "Uniform means that every second (minute, hour) the object covers the same distance." },
    { id: "q2", tip: "comp", text: "The SI unit of speed is ___ (write the short symbol).", c: ["m/s"], ex: "Metre per second: m/s." },
    { id: "q3", tip: "af", text: "In uniform motion the speed of the object does not change.", c: true, ex: "True. The speed in uniform motion is constant." },
    { id: "q4", tip: "af", text: "A train leaving the station moves uniformly.", c: false, ex: "False. When starting, the train covers greater and greater distances in equal time intervals." },
    { id: "q5", tip: "comp", text: "10&nbsp;m/s = ___ km/h.", num: true, c: [36], ex: "Multiply by 3.6: 10 × 3.6 = 36&nbsp;km/h." },
    { id: "q6", tip: "pot", text: "Match each moving object with its approximate speed.",
      st: ["the pedestrian", "the cyclist", "the car on the motorway", "the passenger aircraft"], dr: ["1.5&nbsp;m/s", "5&nbsp;m/s", "30&nbsp;m/s", "250&nbsp;m/s"], c: [0, 1, 2, 3] },
    { id: "q7", tip: "comp", text: "A pedestrian walks uniformly at 1.5&nbsp;m/s. In 2&nbsp;min he covers ___ m.", num: true, c: [180], ex: "d = 𝓋 · t = 1.5&nbsp;m/s × 120&nbsp;s = 180&nbsp;m." },
    { id: "q8", tip: "unic", text: "A car drove for 1&nbsp;h at 60&nbsp;km/h and then for 1&nbsp;h at 80&nbsp;km/h. What is its average speed?",
      opt: ["60&nbsp;km/h", "70&nbsp;km/h", "80&nbsp;km/h", "140&nbsp;km/h"], c: 1,
      ex: "d<sub>tot</sub> = 60&nbsp;km + 80&nbsp;km = 140&nbsp;km; t<sub>tot</sub> = 2&nbsp;h; 𝓋<sub>med</sub> = 140&nbsp;km : 2&nbsp;h = 70&nbsp;km/h." },
    { id: "q9", tip: "mult", text: "Tick the motions that can be treated as roughly uniform.",
      opt: ["an aircraft flying at its set height", "a ball coming to a stop on the grass", "a train on a straight stretch between stations", "a car braking at the traffic lights", "the tip of a clock hand"], c: [0, 2, 4],
      ex: "The ball that stops and the braking car change their speed, so they move non-uniformly." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A cyclist uniformly covers 1.2&nbsp;km in 4&nbsp;min. Find his speed in m/s.",
      cer: [{ l: v, u: "m/s", v: 5 }],
      indiciu: "Convert the distance into metres and the time into seconds.",
      rez: { seDa: [`${d} = 1.2&nbsp;km`, `${t} = 4&nbsp;min`], si: [`${d} = 1200&nbsp;m`, `${t} = 240&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("1200&nbsp;m", "240&nbsp;s")} = 5&nbsp;m/s`], r: `${v} = 5&nbsp;m/s` } },
    { id: "p2", nivel: 1, text: "Knowing that the speed of a car is 25&nbsp;m/s, find the time it takes to cover 60&nbsp;km. Give the result in seconds and in minutes.",
      cer: [{ l: t, u: "s", v: 2400 }],
      indiciu: "From d = 𝓋 · t it follows that t = d : 𝓋.",
      rez: { seDa: [`${v} = 25&nbsp;m/s`, `${d} = 60&nbsp;km`], si: [`${d} = 60&nbsp;000&nbsp;m`], pasi: [`${t} = ${fr(d, v)} = ${fr("60&nbsp;000&nbsp;m", "25&nbsp;m/s")} = 2400&nbsp;s = 40&nbsp;min`], r: `${t} = 2400&nbsp;s = 40&nbsp;min` } },
    { id: "p3", nivel: 2, text: "A train moves uniformly at 54&nbsp;km/h. What distance does it cover in 10&nbsp;min?",
      cer: [{ l: d, u: "m", v: 9000 }],
      indiciu: "54&nbsp;km/h = 15&nbsp;m/s.",
      rez: { seDa: [`${v} = 54&nbsp;km/h`, `${t} = 10&nbsp;min`], si: [`${v} = ${fr("54", "3.6")}&nbsp;m/s = 15&nbsp;m/s`, `${t} = 600&nbsp;s`], pasi: [`${d} = ${v} · ${t} = 15&nbsp;m/s × 600&nbsp;s = 9000&nbsp;m = 9&nbsp;km`], r: `${d} = 9000&nbsp;m = 9&nbsp;km` } },
    { id: "p4", nivel: 2, text: "A cyclist covered 63&nbsp;km in 1&nbsp;h 15&nbsp;min. Find his average speed in km/h and in m/s.",
      cer: [{ l: vm, u: "km/h", v: 50.4 }, { l: vm, u: "m/s", v: 14 }],
      indiciu: "1&nbsp;h 15&nbsp;min = 1.25&nbsp;h = 4500&nbsp;s.",
      rez: { seDa: [`${dtot} = 63&nbsp;km`, `${ttot} = 1&nbsp;h 15&nbsp;min`], si: [`${ttot} = 1.25&nbsp;h = 4500&nbsp;s`, `${dtot} = 63&nbsp;000&nbsp;m`], pasi: [`${vm} = ${fr(dtot, ttot)} = ${fr("63&nbsp;km", "1.25&nbsp;h")} = 50.4&nbsp;km/h`, `${vm} = ${fr("63&nbsp;000&nbsp;m", "4500&nbsp;s")} = 14&nbsp;m/s`], r: `${vm} = 50.4&nbsp;km/h = 14&nbsp;m/s` } },
    { id: "p5", nivel: 2, text: "A pedestrian walks for 20&nbsp;min at 6&nbsp;km/h, then rests for 10&nbsp;min and walks another 30&nbsp;min at 4&nbsp;km/h. Find the total distance and the average speed for the whole way.",
      cer: [{ l: dtot, u: "km", v: 4 }, { l: vm, u: "km/h", v: 4 }],
      indiciu: "The total time includes the rest too.",
      rez: { seDa: [`${v1} = 6&nbsp;km/h, ${t1} = 20&nbsp;min`, "rest 10&nbsp;min", `${v2} = 4&nbsp;km/h, ${t2} = 30&nbsp;min`], si: [`${t1} = ${fr("1", "3")}&nbsp;h; ${t2} = 0.5&nbsp;h; ${ttot} = 1&nbsp;h`], pasi: [`${d1} = ${v1} · ${t1} = 6&nbsp;km/h × ${fr("1", "3")}&nbsp;h = 2&nbsp;km; ${d2} = ${v2} · ${t2} = 4&nbsp;km/h × 0.5&nbsp;h = 2&nbsp;km`, `${dtot} = 2&nbsp;km + 2&nbsp;km = 4&nbsp;km`, `${vm} = ${fr(dtot, ttot)} = ${fr("4&nbsp;km", "1&nbsp;h")} = 4&nbsp;km/h`], r: `${dtot} = 4&nbsp;km; ${vm} = 4&nbsp;km/h` } },
    { id: "p6", nivel: 3, text: "A car covered the first half of the way at 60&nbsp;km/h and the second half at 40&nbsp;km/h. The whole way is 120&nbsp;km. Find the average speed. Why is it not 50&nbsp;km/h?",
      cer: [{ l: vm, u: "km/h", v: 48 }],
      indiciu: "Work out the time for each half of the way.",
      rez: { seDa: [`${dtot} = 120&nbsp;km`, `${v1} = 60&nbsp;km/h`, `${v2} = 40&nbsp;km/h`], si: ["the answer is asked in km/h"], pasi: [`${t1} = ${fr("60&nbsp;km", "60&nbsp;km/h")} = 1&nbsp;h; ${t2} = ${fr("60&nbsp;km", "40&nbsp;km/h")} = 1.5&nbsp;h`, `${ttot} = 1&nbsp;h + 1.5&nbsp;h = 2.5&nbsp;h`, `${vm} = ${fr(dtot, ttot)} = ${fr("120&nbsp;km", "2.5&nbsp;h")} = 48&nbsp;km/h`, "The car drove for longer at the lower speed, so the average speed is closer to 40&nbsp;km/h."], r: `${vm} = 48&nbsp;km/h` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "A table of times and distances is hard to read. A drawing where each moment of time has a point shows at a glance how a body moves. You will learn how to draw a distance–time graph and how to read the distance, the time and the speed from it.",
  invata: [
    { t: "p", h: "A cyclist moves uniformly at 5&nbsp;m/s. At the start he is next to the reference body. The distance travelled is worked out with d = 𝓋 · t: after 1&nbsp;s it is 5&nbsp;m, after 2&nbsp;s it is 10&nbsp;m and so on, up to 30&nbsp;m after 6&nbsp;s." },
    { t: "p", h: "<b>How we draw the graph.</b> We draw two perpendicular axes, like two rulers with a common zero. Time goes on the horizontal axis and distance on the vertical axis. For each axis we choose a suitable scale from the largest value in the table: here 1&nbsp;cm for 1&nbsp;s and 1&nbsp;cm for 5&nbsp;m. For each pair of values in the table we draw a point where the two dashed lines cross." },
    { t: "fig", id: "foto-rigle", foto: "img/t16-rigle.webp", alt: "The axes of the graph are like two perpendicular rulers with a common zero.", cap: "The axes of the graph are like two perpendicular rulers with a common zero. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 13.5, y: 90, t: "The origin: the common zero", d: "Here t = 0 and d = 0. Both axes start from this point.", k: ["zero"] },
        { x: 47.7, y: 97, t: "The time axis", d: "It is horizontal. The chosen scale: 1&nbsp;cm on paper for 1&nbsp;s.", k: ["timp"] },
        { x: 13.5, y: 42, t: "The distance axis", d: "It is vertical. The chosen scale: 1&nbsp;cm on paper for 5&nbsp;m.", k: ["dist"] },
        { x: 57, y: 36, t: "A point of the graph", d: "From the table: at t = 4&nbsp;s, d = 20&nbsp;m. We draw a line up from 4&nbsp;s and a line across from 20&nbsp;m. The point is where they meet.", k: ["punct"] }
      ] },
    { t: "fig", id: "graficD", cap: "Distance–time graph of the cyclist (𝓋 = 5 m/s). Use the arrows.", pasi: [
        { t: "Each pair in the table (time, distance) gives a point: (0; 0), (1&nbsp;s; 5&nbsp;m), …, (6&nbsp;s; 30&nbsp;m).", on: ["pct"], ascunde: ["dr", "A", "B"] },
        { t: "All the points lie on a straight line. <b>The distance–time graph of uniform motion is a straight line.</b>", on: ["pct", "dr"], ascunde: ["A", "B"] },
        { t: "The distance at a given moment: from t = 4.5&nbsp;s we go up to the graph (point A) and read d = 22.5&nbsp;m on the distance axis.", on: ["pct", "dr", "A"], ascunde: ["B"] },
        { t: "The time for a given distance: from d = 17.5&nbsp;m we go across to the graph (point B) and read t = 3.5&nbsp;s on the time axis.", on: ["pct", "dr", "A", "B"], ascunde: [] }
      ] },
    { t: "ret", titlu: "Remember", h: "<p>The distance–time graph of uniform motion is a <b>straight line</b> that starts at the origin (if the object starts next to the reference body).</p><p>From the graph we can easily find the distance travelled in any time interval and the time in which a certain distance was travelled.</p>" },
    { t: "stop", q: "Two objects start at the same time from the same place. The distance–time graph of the first is steeper than that of the second. What does this mean?",
      opt: ["the first has the greater speed", "the first has the smaller speed", "they have the same speed", "the first is standing still"], c: 0,
      ex: "In the same time the first object covers a greater distance, so its speed is greater. The steeper the distance–time graph, the greater the speed.",
      indiciu: "Choose a moment of time and compare the distances of the two objects." },
    { t: "sim", nume: "grafic" },
    { t: "p", h: "<b>The speed–time graph.</b> In uniform motion the speed does not change. If time goes on the horizontal axis and speed on the vertical axis, the graph is a straight line parallel to the time axis." },
    { t: "fig", id: "graficV", foto: "img/t16-foaie.webp", cap: "Speed–time graph of uniform motion (𝓋 = 4 m/s). Move the mouse over the numbers or tap them.",
      pts: [
        { x: 80, y: 27, t: "The speed–time graph", d: "The line is parallel to the time axis: at any moment the speed is the same, 4&nbsp;m/s.", k: ["v"] },
        { x: 43, y: 66, t: "The distance travelled", d: "The area of the rectangle under the graph is the product 𝓋 · t = 4&nbsp;m/s × 5&nbsp;s = 20&nbsp;m, that is, the distance travelled in 5&nbsp;s.", k: ["arie"] }
      ] },
    { t: "exemplu", enunt: "The distance–time graph of an object passes through the point (12&nbsp;s; 60&nbsp;m). A second object starts from the same place 8&nbsp;s later, at the same speed. Find the speed of the first object and the distance covered by the second by the moment t = 12&nbsp;s.",
      seDa: [`${t1} = 12&nbsp;s`, `${d1} = 60&nbsp;m`, "Δt = 8&nbsp;s"], si: ["the data are in SI units"],
      pasi: [`${v1} = ${fr(d1, t1)} = ${fr("60&nbsp;m", "12&nbsp;s")} = 5&nbsp;m/s`, `The second object moves for only 12&nbsp;s − 8&nbsp;s = 4&nbsp;s: ${d2} = ${v1} · 4&nbsp;s = 5&nbsp;m/s × 4&nbsp;s = 20&nbsp;m`, "Its graph starts at the point (8&nbsp;s; 0) and is parallel to the graph of the first object."],
      r: `${v1} = 5&nbsp;m/s; ${d2} = 20&nbsp;m` },
    { t: "exp", titlu: "Try it at home", h: "Ask someone to time you as you walk along a fence with posts at equal distances. Note the moment you pass each post. Make a table and draw the distance–time graph on squared paper. Is the graph a straight line?" },
    { t: "fig", id: "foto-gard", foto: "img/t16-gard.webp", alt: "Walking along a fence with equally spaced posts: an example of measurement.", cap: "Walking along a fence with equally spaced posts: an example of measurement. Move the mouse over the numbers or tap them.",
      pts: [
        { x: 6.7, y: 24, t: "The first post", d: "It is the reference body. Start the stopwatch when you pass it.", k: ["start"] },
        { x: 28.5, y: 19, t: "Equal distances", d: "The posts are the same distance apart, here 1&nbsp;m. Measure the distance at your own fence with a tape measure.", k: ["dist"] },
        { x: 60, y: 43, t: "The moment of passing", d: "Write down the time at each post. Here the student passes one post every second, so the motion is uniform and the graph is a straight line. Your points may lie slightly off the line: nobody walks perfectly uniformly.", k: ["elev"] }
      ] },
    { t: "ret", titlu: "Remember", h: "<p>To draw the graph, we choose the axes and the scales and plot the points from the table.</p><p>The distance–time graph of uniform motion is a <b>straight line</b>, and the <b>steepness</b> of the graph shows the <b>speed</b>: the steeper it is, the greater the speed.</p><p>The speed–time graph of uniform motion is a straight line <b>parallel to the time axis</b>.</p>" },
    { t: "marimi", lista: ["dp", "t", "v"] },
    { t: "concepte", lista: ["distance–time graph", "speed–time graph", "time axis", "scale of an axis", "steepness of the graph"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "What shape is the distance–time graph of uniform motion?",
      opt: ["a straight line", "a circle", "a broken line", "a curve that bends upwards"], c: 0,
      ex: "The distance grows by the same amount every second, so the points lie on a straight line." },
    { id: "q2", tip: "af", text: "The speed–time graph of uniform motion is a straight line parallel to the time axis.", c: true, ex: "True. The speed has the same value at every moment." },
    { id: "q3", tip: "af", text: "The scales on the two axes must always be the same.", c: false, ex: "False. The scales are chosen separately for each axis, from the largest values in the table." },
    { id: "q4", tip: "comp", text: "The distance–time graph of an object passes through the point (4&nbsp;s; 20&nbsp;m). The speed of the object is ___ m/s.", num: true, c: [5], ex: "𝓋 = d : t = 20&nbsp;m : 4&nbsp;s = 5&nbsp;m/s." },
    { id: "q5", tip: "comp", text: "The speed–time graph of an object is a straight line parallel to the time axis at 8&nbsp;m/s. In 5&nbsp;s it covers ___ m.", num: true, c: [40], ex: "d = 𝓋 · t = 8&nbsp;m/s × 5&nbsp;s = 40&nbsp;m." },
    { id: "q6", tip: "unic", text: "What does the crossing point of the distance–time graphs of two objects mean, if they start from the same place and move in the same direction?",
      opt: ["the objects have the same speed", "the objects meet: at that moment they are in the same place", "the objects stop", "one of the objects turns back"], c: 1,
      ex: "At the crossing point both objects have covered the same distance at the same moment, so they are in the same place." },
    { id: "q7", tip: "pot", text: "The cyclist has 𝓋 = 5&nbsp;m/s. Match each moment with the distance read from the graph.",
      st: ["t = 1.5&nbsp;s", "t = 3&nbsp;s", "t = 4.5&nbsp;s", "t = 5.5&nbsp;s"], dr: ["7.5&nbsp;m", "15&nbsp;m", "22.5&nbsp;m", "27.5&nbsp;m"], c: [0, 1, 2, 3] },
    { id: "q8", tip: "mult", text: "Tick the steps needed to draw the distance–time graph.",
      opt: ["we draw two perpendicular axes", "we choose a scale for each axis", "we plot the points from the table", "we join the points", "we measure the mass of the object"], c: [0, 1, 2, 3],
      ex: "The mass of the object does not appear on the distance–time graph." },
    { id: "q9", tip: "unic", text: "A second cyclist has a speed of 10&nbsp;m/s. What does his graph look like compared with that of the cyclist at 5&nbsp;m/s?",
      opt: ["steeper", "less steep", "the same", "parallel to the time axis"], c: 0,
      ex: "In the same time he covers twice the distance, so his graph rises more steeply." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "A pedestrian walks uniformly at 2&nbsp;m/s. Fill in the table of distances for t = 0, 1, 2, 3 and 4&nbsp;s. What distance has he covered after 4&nbsp;s?",
      cer: [{ l: d, u: "m", v: 8 }],
      indiciu: "d = 𝓋 · t for each moment.",
      rez: { seDa: [`${v} = 2&nbsp;m/s`], si: ["the data are in SI units"], pasi: ["t = 0; 1; 2; 3; 4&nbsp;s → d = 0; 2; 4; 6; 8&nbsp;m", `${d} = ${v} · ${t} = 2&nbsp;m/s × 4&nbsp;s = 8&nbsp;m`], r: `${d} = 8&nbsp;m` } },
    { id: "p2", nivel: 1, text: "The distance–time graph of a pedestrian passes through the point (3&nbsp;s; 6&nbsp;m). Find the speed of the pedestrian.",
      cer: [{ l: v, u: "m/s", v: 2 }],
      indiciu: "Speed is distance divided by time.",
      rez: { seDa: [`${t} = 3&nbsp;s`, `${d} = 6&nbsp;m`], si: ["the data are in SI units"], pasi: [`${v} = ${fr(d, t)} = ${fr("6&nbsp;m", "3&nbsp;s")} = 2&nbsp;m/s`], r: `${v} = 2&nbsp;m/s` } },
    { id: "p3", nivel: 2, text: "The speed–time graph of an object is a straight line parallel to the time axis at 8&nbsp;m/s. How did the object move, and what distance did it cover in 5&nbsp;s?",
      cer: [{ l: d, u: "m", v: 40 }],
      indiciu: "Constant speed means uniform motion.",
      rez: { seDa: [`${v} = 8&nbsp;m/s`, `${t} = 5&nbsp;s`], si: ["the data are in SI units"], pasi: ["The speed does not change, so the motion is uniform.", `${d} = ${v} · ${t} = 8&nbsp;m/s × 5&nbsp;s = 40&nbsp;m`], r: `${d} = 40&nbsp;m` } },
    { id: "p4", nivel: 2, text: "For two objects the values are given: at t = 0, 2, 4, 6&nbsp;s the first is 0, 8, 16, 24&nbsp;m and the second 4, 10, 16, 22&nbsp;m from the reference body. Find the speeds of the objects and the moment they meet.",
      cer: [{ l: v1, u: "m/s", v: 4 }, { l: v2, u: "m/s", v: 3 }, { l: t, u: "s", v: 4 }],
      indiciu: "They meet when they are the same distance from the reference body.",
      rez: { seDa: ["the table of values"], si: ["the data are in SI units"], pasi: [`${v1} = ${fr("8&nbsp;m", "2&nbsp;s")} = 4&nbsp;m/s`, `${v2} = ${fr("10&nbsp;m − 4&nbsp;m", "2&nbsp;s")} = 3&nbsp;m/s`, "At t = 4&nbsp;s both are at 16&nbsp;m: they meet. Their graphs cross at the point (4&nbsp;s; 16&nbsp;m)."], r: `${v1} = 4&nbsp;m/s; ${v2} = 3&nbsp;m/s; ${t} = 4&nbsp;s` } },
    { id: "p5", nivel: 2, text: "On a graph, 1&nbsp;cm on the time axis stands for 2&nbsp;s and 1&nbsp;cm on the distance axis for 10&nbsp;m. A point of the graph is at 3&nbsp;cm on the time axis and 4.5&nbsp;cm on the distance axis. What moment and what distance does the point show? What is the speed of the object?",
      cer: [{ l: t, u: "s", v: 6 }, { l: d, u: "m", v: 45 }, { l: v, u: "m/s", v: 7.5 }],
      indiciu: "Multiply the centimetres by the value of the scale.",
      rez: { seDa: ["1&nbsp;cm → 2&nbsp;s", "1&nbsp;cm → 10&nbsp;m", "3&nbsp;cm; 4.5&nbsp;cm"], si: ["the data are in SI units"], pasi: [`${t} = 3 × 2&nbsp;s = 6&nbsp;s`, `${d} = 4.5 × 10&nbsp;m = 45&nbsp;m`, `${v} = ${fr(d, t)} = ${fr("45&nbsp;m", "6&nbsp;s")} = 7.5&nbsp;m/s`], r: `${t} = 6&nbsp;s; ${d} = 45&nbsp;m; ${v} = 7.5&nbsp;m/s` } },
    { id: "p6", nivel: 3, text: "A cyclist leaves the village at 5&nbsp;m/s. 20&nbsp;s later a motorcyclist leaves the same place in the same direction at 10&nbsp;m/s. How long after the motorcyclist sets off, and how far from the village, does he catch up with the cyclist?",
      cer: [{ l: t, u: "s", v: 20 }, { l: d, u: "m", v: 200 }],
      indiciu: "When the motorcyclist sets off, the cyclist is already 100&nbsp;m away. Every second the motorcyclist closes the gap by 5&nbsp;m.",
      rez: { seDa: [`${v1} = 5&nbsp;m/s`, `${v2} = 10&nbsp;m/s`, "Δt = 20&nbsp;s"], si: ["the data are in SI units"], pasi: [`In 20&nbsp;s the cyclist covers 5&nbsp;m/s × 20&nbsp;s = 100&nbsp;m.`, `The motorcyclist gets closer by 10&nbsp;m/s − 5&nbsp;m/s = 5&nbsp;m every second: ${t} = ${fr("100&nbsp;m", "5&nbsp;m/s")} = 20&nbsp;s.`, `${d} = ${v2} · ${t} = 10&nbsp;m/s × 20&nbsp;s = 200&nbsp;m. The graphs cross at the point (40&nbsp;s; 200&nbsp;m), counted from when the cyclist set off.`], r: `${t} = 20&nbsp;s; ${d} = 200&nbsp;m` } }
  ]
};

/* ===================== 1.5 Lucrarea de laborator (pe FizicaLab) ===================== */
P["c1-lab15"] = {
  tip: "lab", cap: "c1", titlu: "Laboratory work “Finding the average speed of a moving body”", lab: "l15", fl: true,
  desc: "You measure the distance and the time it takes a ball to roll down a chute and work out the average speed, on FizicaLab.",
  scop: "Finding the average speed of a ball rolling down a sloping chute.",
  teorie: `<p>The average speed is the total distance travelled divided by the corresponding time interval: ${vm} = ${fr(dtot, ttot)}.</p><p>The chute is tilted only very slightly (1–2&nbsp;cm per 1&nbsp;m of length). The distance the ball travels is measured with a tape measure, taking its diameter into account. The stopwatch is started when the ball is released and stopped when you hear it hit the cylinder at the end of the chute. The measurement is repeated three times from the same starting position. Revise topic 1.4.</p>`,
  materiale: "a chute 1–1.5&nbsp;m long, a stand with a clamp, a ball, a cylinder or a block, a tape measure, a stopwatch.",
  legatura: `The results are written in a table with the columns ${d}, ${t} and ${vm}, the mean value of the average speed is worked out and the conclusions are written.`,
  inapoi: ["#tema-1-4", "Topic 1.4"], inainte: ["#tema-1-6", "Topic 1.6"]
};

/* ===================== Rezumatul capitolului 1 ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Summary of chapter 1",
  cartonase: [
    ["The reference body", "The body relative to which the positions of other bodies are given."],
    ["The position of a body", "Given by the distance to the reference body and the direction relative to it (for example, the bearing)."],
    ["Mechanical motion", "The change over time of the position of a body relative to other bodies."],
    ["Motion and rest", "They are relative: the same body can be moving relative to one reference body and at rest relative to another."],
    ["The frame of reference", "The reference body together with the instruments for measuring distances, angles and time intervals."],
    ["The point object", "A body whose size can be ignored in the given conditions."],
    ["The path (trajectory)", "The line traced out by the body as it moves. The motion can be straight-line or curvilinear (for example, circular)."],
    [`Distance travelled ${d}`, "The length of the path. It is measured in metres."],
    ["Uniform motion", "The object covers equal distances in any equal time intervals. The speed is constant."],
    [`Speed ${v}`, "The quantity that describes how fast an object moves: 𝓋 = d : t. The SI unit is m/s; 1&nbsp;m/s = 3.6&nbsp;km/h."],
    [`Average speed ${vm}`, "The total distance travelled divided by the total time."],
    ["Distance–time graph", "In uniform motion it is a straight line; the steeper it is, the greater the speed. The speed–time graph is a straight line parallel to the time axis."]
  ],
  formule: [
    ["Speed in uniform motion", `${v} = ${fr(d, t)}`, "m/s"],
    ["The distance travelled", `${d} = ${v} · ${t}`, "m"],
    ["Time of motion", `${t} = ${fr(d, v)}`, "s"],
    ["Average speed", `${vm} = ${fr(dtot, ttot)}`, "m/s"],
    ["Converting units of speed", "1&nbsp;m/s = 3.6&nbsp;km/h", "–"]
  ],
  obiective: [
    "I can give the position of a body by distance and direction relative to a reference body.",
    "I can explain with examples why motion and rest are relative.",
    "I can recognise when a body can be treated as a point object.",
    "I can tell straight-line motion from curvilinear motion, and uniform motion from non-uniform motion.",
    "I can work out speed, distance and time in uniform motion and convert km/h into m/s.",
    "I can work out the average speed of a moving object.",
    "I can draw and read the distance–time and speed–time graphs of uniform motion."
  ],
  exemple: [
    { niv: "usor", text: "A car uniformly covers 900&nbsp;m in 1&nbsp;min. Find its speed in m/s and in km/h.",
      rez: { seDa: [`${d} = 900&nbsp;m`, `${t} = 1&nbsp;min`], si: [`${t} = 60&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("900&nbsp;m", "60&nbsp;s")} = 15&nbsp;m/s`, `${v} = 15 × 3.6&nbsp;km/h = 54&nbsp;km/h`], r: `${v} = 15&nbsp;m/s = 54&nbsp;km/h` } },
    { niv: "usor", text: "A pedestrian walks uniformly at 1.2&nbsp;m/s. What distance does he cover in 5&nbsp;min?",
      rez: { seDa: [`${v} = 1.2&nbsp;m/s`, `${t} = 5&nbsp;min`], si: [`${t} = 300&nbsp;s`], pasi: [`${d} = ${v} · ${t} = 1.2&nbsp;m/s × 300&nbsp;s = 360&nbsp;m`], r: `${d} = 360&nbsp;m` } },
    { niv: "mediu", text: "A train travels at 72&nbsp;km/h. How long does it take to cross a bridge 600&nbsp;m long (treat the train as a point object)?",
      rez: { seDa: [`${v} = 72&nbsp;km/h`, `${d} = 600&nbsp;m`], si: [`${v} = ${fr("72", "3.6")}&nbsp;m/s = 20&nbsp;m/s`], pasi: [`${t} = ${fr(d, v)} = ${fr("600&nbsp;m", "20&nbsp;m/s")} = 30&nbsp;s`], r: `${t} = 30&nbsp;s` } },
    { niv: "mediu", text: "A pupil walks for 10&nbsp;min to the stop at 1.5&nbsp;m/s, waits 5&nbsp;min for the bus and rides on it for 15&nbsp;min at 10&nbsp;m/s. Find the total distance and the average speed.",
      rez: { seDa: [`${v1} = 1.5&nbsp;m/s, ${t1} = 10&nbsp;min`, "waiting 5&nbsp;min", `${v2} = 10&nbsp;m/s, ${t2} = 15&nbsp;min`], si: [`${t1} = 600&nbsp;s; ${t2} = 900&nbsp;s; ${ttot} = 1800&nbsp;s`], pasi: [`${d1} = 1.5&nbsp;m/s × 600&nbsp;s = 900&nbsp;m; ${d2} = 10&nbsp;m/s × 900&nbsp;s = 9000&nbsp;m`, `${dtot} = 900&nbsp;m + 9000&nbsp;m = 9900&nbsp;m`, `${vm} = ${fr(dtot, ttot)} = ${fr("9900&nbsp;m", "1800&nbsp;s")} = 5.5&nbsp;m/s`], r: `${dtot} = 9.9&nbsp;km; ${vm} = 5.5&nbsp;m/s` } },
    { niv: "avansat", text: "A car drove for the first third of the time at 90&nbsp;km/h and for the rest of the time at 60&nbsp;km/h. Find the average speed.",
      rez: { seDa: [`${v1} = 90&nbsp;km/h for ${fr("1", "3")} of the time`, `${v2} = 60&nbsp;km/h for ${fr("2", "3")} of the time`], si: ["the answer is asked in km/h"], pasi: [`Let the total time be 3&nbsp;h: ${d1} = 90&nbsp;km/h × 1&nbsp;h = 90&nbsp;km; ${d2} = 60&nbsp;km/h × 2&nbsp;h = 120&nbsp;km`, `${vm} = ${fr("90&nbsp;km + 120&nbsp;km", "3&nbsp;h")} = ${fr("210&nbsp;km", "3&nbsp;h")} = 70&nbsp;km/h`, "The result does not depend on the total time chosen."], r: `${vm} = 70&nbsp;km/h` } },
    { niv: "avansat", text: "From two villages 12&nbsp;km apart, a pedestrian at 4&nbsp;km/h and a cyclist at 20&nbsp;km/h set off at the same time towards each other. After what time, and how far from the pedestrian's village, do they meet?",
      rez: { seDa: ["l = 12&nbsp;km", `${v1} = 4&nbsp;km/h`, `${v2} = 20&nbsp;km/h`], si: ["the answer is asked in hours and kilometres"], pasi: ["In an hour they get closer by 4&nbsp;km + 20&nbsp;km = 24&nbsp;km.", `${t} = ${fr("12&nbsp;km", "24&nbsp;km/h")} = 0.5&nbsp;h = 30&nbsp;min`, `${d1} = ${v1} · ${t} = 4&nbsp;km/h × 0.5&nbsp;h = 2&nbsp;km`], r: `${t} = 30&nbsp;min; 2&nbsp;km from the pedestrian's village` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c1-evaluare"] = {
  tip: "evaluare", cap: "c1", titlu: "Summative assessment · Chapter 1", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Complete the statements so that they are correct.",
      rand: [
        { text: "The body relative to which the positions of other bodies are given is called the ___ body.", c: ["reference"] },
        { text: "The line traced out by a body as it moves is called its ___ .", c: ["path", "trajectory"] },
        { text: "Motion in which an object covers equal distances in equal time intervals is called ___ motion.", c: ["uniform"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Match each physical quantity with its SI unit.",
      st: [`Distance travelled ${d}`, `Time ${t}`, `Speed ${v}`, `Mass ${q("m")}`], dr: ["m/s", "m", "s", "kg"], c: [1, 2, 0, 3] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Decide whether the statements are true (T) or false (F).",
      rand: [
        { text: "A passenger sitting in a moving bus is at rest relative to the bus.", c: true },
        { text: "The distance–time graph of uniform motion is a straight line parallel to the time axis.", c: false },
        { text: "The Earth can be treated as a point object when we study its motion around the Sun.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "A cyclist uniformly covers 3&nbsp;km in 10&nbsp;min. Find the speed of the cyclist in m/s and in km/h.",
      cer: [{ l: v, u: "m/s", v: 5, p: 1.5 }, { l: v, u: "km/h", v: 18, p: 1.5 }],
      rez: { seDa: [`${d} = 3&nbsp;km`, `${t} = 10&nbsp;min`], si: [`${d} = 3000&nbsp;m`, `${t} = 600&nbsp;s`], pasi: [`${v} = ${fr(d, t)} = ${fr("3000&nbsp;m", "600&nbsp;s")} = 5&nbsp;m/s`, `${v} = 5 × 3.6&nbsp;km/h = 18&nbsp;km/h`], r: `${v} = 5&nbsp;m/s = 18&nbsp;km/h` } },
    { id: "e5", pct: 4, tip: "prob", text: "A car travels uniformly at 90&nbsp;km/h. What distance does it cover in 20&nbsp;min? How long does it take to cover 45&nbsp;km?",
      cer: [{ l: d, u: "km", v: 30, p: 2 }, { l: t, u: "min", v: 30, p: 2 }],
      rez: { seDa: [`${v} = 90&nbsp;km/h`, `${t1} = 20&nbsp;min`, `${d2} = 45&nbsp;km`], si: [`${t1} = ${fr("1", "3")}&nbsp;h`], pasi: [`${d} = ${v} · ${t1} = 90&nbsp;km/h × ${fr("1", "3")}&nbsp;h = 30&nbsp;km`, `${t} = ${fr(d2, v)} = ${fr("45&nbsp;km", "90&nbsp;km/h")} = 0.5&nbsp;h = 30&nbsp;min`], r: `${d} = 30&nbsp;km; ${t} = 30&nbsp;min` } },
    { id: "e6", pct: 4, tip: "prob", text: "A hiker walked for 2&nbsp;h at 5&nbsp;km/h, rested for 1&nbsp;h and walked another 1&nbsp;h at 4&nbsp;km/h. Find the total distance and the hiker's average speed.",
      cer: [{ l: dtot, u: "km", v: 14, p: 2 }, { l: vm, u: "km/h", v: 3.5, p: 2 }],
      rez: { seDa: [`${v1} = 5&nbsp;km/h, ${t1} = 2&nbsp;h`, "rest 1&nbsp;h", `${v2} = 4&nbsp;km/h, ${t2} = 1&nbsp;h`], si: ["the answer is asked in km and km/h"], pasi: [`${d1} = 5&nbsp;km/h × 2&nbsp;h = 10&nbsp;km; ${d2} = 4&nbsp;km/h × 1&nbsp;h = 4&nbsp;km`, `${dtot} = 14&nbsp;km; ${ttot} = 2&nbsp;h + 1&nbsp;h + 1&nbsp;h = 4&nbsp;h`, `${vm} = ${fr(dtot, ttot)} = ${fr("14&nbsp;km", "4&nbsp;h")} = 3.5&nbsp;km/h`], r: `${dtot} = 14&nbsp;km; ${vm} = 3.5&nbsp;km/h` } },
    { id: "e7", pct: 4, tip: "prob", text: "The distance–time graph of an object passes through the points (0; 0) and (8&nbsp;s; 40&nbsp;m). Find the speed of the object, the distance covered in 12&nbsp;s and the time it takes to cover 75&nbsp;m.",
      cer: [{ l: v, u: "m/s", v: 5, p: 1 }, { l: d, u: "m", v: 60, p: 1.5 }, { l: t, u: "s", v: 15, p: 1.5 }],
      rez: { seDa: ["(8&nbsp;s; 40&nbsp;m)", `${t1} = 12&nbsp;s`, `${d2} = 75&nbsp;m`], si: ["the data are in SI units"], pasi: [`${v} = ${fr("40&nbsp;m", "8&nbsp;s")} = 5&nbsp;m/s`, `${d} = ${v} · ${t1} = 5&nbsp;m/s × 12&nbsp;s = 60&nbsp;m`, `${t} = ${fr(d2, v)} = ${fr("75&nbsp;m", "5&nbsp;m/s")} = 15&nbsp;s`], r: `${v} = 5&nbsp;m/s; ${d} = 60&nbsp;m; ${t} = 15&nbsp;s` } }
  ]
};
})();
