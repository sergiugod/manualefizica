/* Capitolul IV „Fenomene termice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini;
T["4-1"] = {
 "intro": "Everything around you, from your pencil to the clouds, is made of particles so small that you cannot see them. Today you will discover them by the traces they leave and find out how hot water differs from cold water.",
 "invata": [
  {
   "t": "mister",
   "id": "4-1",
   "q": "A classmate opens a bottle of perfume near the board. After a while you smell it too, at the back desk. How did the perfume get to you?",
   "opt": [
    "The smell flies straight through the air, like light",
    "Very small particles of perfume mix with the air and reach your nose",
    "The air turns into perfume"
   ],
   "c": 1
  },
  {
   "t": "p",
   "h": "<b>What are things made of?</b> A desk, a ball and a glass are <b>bodies</b>. The material a body is made of is called a <b>substance</b>: the glass is made of glass, a nail is made of iron, and ice is made of water."
  },
  {
   "t": "p",
   "h": "Some substances are found in nature: water, oxygen, salt, crude oil. Others are made by people: glass, plastics, petrol. Many things around us are <b>mixtures of substances</b>: air, milk, sweet tea."
  },
  {
   "t": "p",
   "h": "The same substance can be solid, liquid or gaseous. You know water in all three <b>states of matter</b>: ice, liquid water and water vapour."
  },
  {
   "t": "fig",
   "id": "foto-apa41",
   "foto": "img/t41-apa.webp",
   "alt": "A glass teapot with steaming hot water and a glass of water with ice cubes",
   "cap": "Water in three states (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 71.4,
     "y": 55.6,
     "t": "Ice",
     "d": "Water in the solid state: the cube has its own shape and volume.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.7,
     "y": 70.1,
     "t": "Water",
     "d": "Liquid state: it has its own volume but takes the shape of the vessel.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 57.3,
     "y": 33.1,
     "t": "Water vapour",
     "d": "Right at the spout the water is a gas and cannot be seen. The white cloud above it is made of tiny droplets into which the vapour turned as it cooled.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 31.2,
     "y": 48.9,
     "t": "Drops on the glass",
     "d": "The vapour cooled on the glass and became liquid again.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "sig",
   "titlu": "near water, ice and steam",
   "h": "<p>Steam burns just as badly as boiling water: do not put your hand near the spout. Do not walk on the ice of lakes and rivers. In summer, go into the water only with an adult.</p>"
  },
  {
   "t": "exp",
   "titlu": "How finely can you crush sugar?",
   "h": "<p>Put a sugar cube in a bag and crush it with a spoon. You get grains. If you keep grinding them, you get powder.</p><p>Do this experiment at home, in the kitchen, with a clean spoon. Taste each one: they are all sweet. In the physics laboratory we taste nothing!</p><p> You changed the <b>size</b> of the pieces, not the substance.</p>"
  },
  {
   "t": "fig",
   "id": "foto-zahar41",
   "foto": "img/t41-zahar.webp",
   "alt": "Three piles of sugar on a board: cubes, grains and powder",
   "cap": "Sugar: the same substance in smaller and smaller pieces (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 18.6,
     "y": 46.3,
     "t": "The cube",
     "d": "Its side is about 1.5 cm.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.4,
     "y": 52.9,
     "t": "The grain",
     "d": "It is smaller than 1 mm, but you can see it with the naked eye.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 82.6,
     "y": 52.9,
     "t": "The powder speck",
     "d": "It is so small that you need a magnifying glass. And yet it holds billions of billions of molecules.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Divisibility",
   "h": "<p><b>Divisibility</b> is the property of a body that it can be divided into smaller parts.</p>"
  },
  {
   "t": "p",
   "h": "Can you go on dividing forever? No. At some point you reach a particle that cannot be cut without destroying the substance. If you broke it, the pieces would no longer be sugar."
  },
  {
   "t": "def",
   "titlu": "The molecule and the atom",
   "h": "<p>A <b>molecule</b> is the smallest particle of a substance that keeps its properties.</p><p>Molecules are made of even smaller particles called <b>atoms</b>. In Greek “atomos” means “that cannot be cut”.</p>"
  },
  {
   "t": "p",
   "h": "If you know the structure of substances, you can explain the phenomena around you and speed them up or slow them down. That is why we keep milk in the fridge and wash clothes in warm water."
  },
  {
   "t": "fig",
   "id": "foto-plastilina41",
   "foto": "img/t41-plastilina.webp",
   "alt": "Three clay models: two red balls, two white balls, and one red ball with two white ones",
   "cap": "Clay models of molecules (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 21.6,
     "y": 33.1,
     "t": "The oxygen molecule",
     "d": "It has two identical atoms. Oxygen is a <b>simple substance</b>: it is made of atoms of one kind.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 38.4,
     "t": "The hydrogen molecule",
     "d": "Also a simple substance: two hydrogen atoms. The hydrogen atom is the smallest of all.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 78.9,
     "y": 29.1,
     "t": "The water molecule",
     "d": "One oxygen atom and two hydrogen atoms. Water is a <b>compound substance</b>: its molecules have different atoms.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.0,
     "y": 68.8,
     "t": "The colours",
     "d": "We chose them ourselves. Atoms are not red or white, and the sticks only hold the balls.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "If a molecule has atoms of only one kind, it is a <b>simple substance</b>: oxygen, hydrogen. If the atoms are different, it is a <b>compound substance</b>: water, sugar."
  },
  {
   "t": "stiai",
   "titlu": "an apple and the Earth",
   "h": "<p>If an apple grew to the size of the Earth, the atoms in it would be about as big as an ordinary apple. That is how small they are!</p>"
  },
  {
   "t": "stiai",
   "titlu": "one glass and all the oceans",
   "h": "<p>A glass of water holds more molecules than there are glasses of water in all the oceans of the world: about a thousand times more!</p>"
  },
  {
   "t": "stop",
   "q": "A drop of water is halved, then halved again, and so on. What is the smallest part that is still water?",
   "opt": [
    "an oxygen atom",
    "a water molecule",
    "a droplet you see with a magnifying glass"
   ],
   "c": 1,
   "ex": "A water molecule still has the properties of water. Its atoms, taken separately, are no longer water.",
   "indiciu": "Read the definition of the molecule again."
  },
  {
   "t": "p",
   "h": "<b>There is empty space between molecules.</b> Molecules are not stuck tightly together. In gases they are far apart; in liquids and solids they are very close. Check it yourself with a syringe without a needle."
  },
  {
   "t": "sim",
   "nume": "seringa6"
  },
  {
   "t": "exp",
   "titlu": "Where did the millilitres go?",
   "h": "<p>The teacher mixes 50 mL of water with 50 mL of alcohol. You expect 100 mL, but you get only about 96 mL!</p><p>The water molecules went into the empty spaces between the alcohol molecules. The same happens when you pour sand over pebbles.</p>"
  },
  {
   "t": "p",
   "h": "<b>Molecules never stand still.</b> They move randomly in all directions and bump into each other. That is why two substances placed side by side mix by themselves."
  },
  {
   "t": "def",
   "titlu": "Diffusion",
   "h": "<p><b>Diffusion</b> is the passing of the molecules of one substance in between the molecules of another.</p><p>It is fast in gases, slower in liquids, and in solids it can take years.</p>"
  },
  {
   "t": "fig",
   "id": "foto-parfum41",
   "foto": "img/t41-parfum.webp",
   "alt": "A perfume bottle on a desk; above it, pink dots spreading through the classroom",
   "cap": "Perfume diffusing in air; the molecules are drawn highly magnified (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 49.9,
     "y": 74.1,
     "t": "The perfume in the bottle",
     "d": "Some molecules escape from the liquid into the air.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 41.7,
     "y": 39.7,
     "t": "Near the bottle",
     "d": "There are many perfume molecules here, so the smell is strong.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 78.9,
     "y": 43.7,
     "t": "Far away, at the back desk",
     "d": "Fewer molecules get here, so the smell is weaker. Air currents in the classroom help them arrive faster.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "a dog's nose",
   "h": "<p>A dog can smell something even when there are very few molecules in the air, far fewer than our nose needs. That is why rescue dogs can find people under the snow.</p>"
  },
  {
   "t": "sig",
   "titlu": "smells and unknown substances",
   "h": "<p>Do not sniff straight from a bottle: hold it away and waft the smell towards your nose with your hand. Do not taste or mix unknown substances or cleaning products. If you smell gas at home, do not switch anything on, go outside and call an adult, who will ring 112.</p>"
  },
  {
   "t": "p",
   "h": "<b>What changes when you heat water?</b> The molecules stay the same but move faster. First compare the two glasses of tea, then try the simulation."
  },
  {
   "t": "fig",
   "id": "foto-ceai41",
   "foto": "img/t41-ceai.webp",
   "alt": "Two glasses with a tea bag each: the cold water is almost colourless, the hot water is brown",
   "cap": "The same tea in cold and in hot water (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 29.8,
     "y": 76.7,
     "t": "In cold water",
     "d": "The molecules move more slowly, so the tea spreads slowly.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 61.0,
     "y": 55.6,
     "t": "In hot water",
     "d": "The molecules move fast and the tea soon mixes with all the water.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 81.1,
     "y": 15.9,
     "t": "The steam",
     "d": "It shows that the water is hot. Do not hurry to drink, and keep the glass away from the edge of the table.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "picatura6"
  },
  {"t": "val", "titlu": "a day as an apprentice in Clișova Nouă", "h": "<p>In Clișova Nouă, in Orhei district, the folk craftswoman Ecaterina Popescu dyes wool with plants, as in the old days. Imagine that today you are an apprentice there.</p><p>You are given two skeins of white wool, dry onion skins and two pots of water. One skein must come out <b>golden yellow</b>, the other <b>only slightly yellow</b>. The skins are the same, the water is the same, the time is the same. <b>What will you change?</b></p>"},
  {"t": "fig", "id": "foto-lana41", "foto": "img/t41-lana-foto.webp", "alt": "Two pots of dye made from onion skins: pale wool comes out of the cold one, golden wool out of the hot one; a carpet with diamonds hangs on the wall", "cap": "The same onion skins in cold and in hot water (illustrative image). Hover over the numbers or tap them.", "pts": [{"x": 28, "y": 68, "t": "The pot of cold water", "d": "The molecules move slowly. The colour hardly leaves the skins and little of it gets into the wool.", "k": ["p0"]}, {"x": 73, "y": 65, "t": "The pot of hot water", "d": "The molecules move fast. The colour passes from the skins into the water and from the water into the wool by <b>diffusion</b>.", "k": ["p1"]}, {"x": 50.5, "y": 83, "t": "The onion skins", "d": "They give yellow. In our country they are also used to dye Easter eggs.", "k": ["p2"]}, {"x": 65, "y": 83, "t": "The walnuts", "d": "Their green husk was used to make black. It stains your hands for many days!", "k": ["p3"]}, {"x": 53, "y": 9, "t": "The scoarță", "d": "A wall carpet. It was given as part of a dowry, and its pattern could show where the weaver came from.", "k": ["p4"]}]},
  {"t": "sim", "nume": "lana6"},
  {"t": "val", "titlu": "physics in our grandmothers’ hands", "h": "<p>Women in our villages made their own dyes: <b>yellow</b> from onion skins, <b>black</b> from green walnut husks, <b>dark brown</b> from oak bark, <b>yellow-brown</b> from corn silk. They knew from experience that if they heated the pot differently, the same plant gave another shade. Now you can also say <b>why</b>.</p><p>In 2016 UNESCO added the craft of the scoarță from the Republic of Moldova and Romania to the cultural heritage of all humanity.</p><div class='et'><p><b>Write the museum label</b></p><p>The colour and the plant: …</p><p>What the molecules did in the pot: …</p><p>Who I learned this from: …</p></div><p>Ask at home what your family used to dye or weave. Every label is good, whether it comes from a Moldovan, Gagauz, Ukrainian, Bulgarian or Roma home.</p>"},
  {
   "t": "def",
   "titlu": "Thermal state",
   "h": "<p>The <b>thermal state</b> shows how hot a body is. The hotter the body, the faster its molecules move.</p><p>Two bodies are in <b>thermal contact</b> if, when put together, one cools and the other warms up.</p>"
  },
  {
   "t": "p",
   "h": "<b>How do you change the thermal state of a body?</b> You put it in contact with a hotter or a colder body. A pot of water heats up on the flame of a cooker. The same pot cools down if you put ice in it or place it in the fridge."
  },
  {
   "t": "p",
   "h": "The hotter body gives away heat: it is the <b>heat source</b>. The colder one receives it: it is the <b>heat receiver</b>. By itself, heat passes only from the hot body to the cold one. When you hold a mug of tea, the mug is the source and your hands are the receiver."
  },
  {
   "t": "def",
   "titlu": "The thermal process",
   "h": "<p>A <b>thermal process</b> is a phenomenon in which heat passes from a hot body to a cold one.</p>"
  },
  {
   "t": "exp",
   "titlu": "Water that rises by itself",
   "h": "<p>The teacher fills a glass flask with coloured water and closes it with a stopper that has a thin tube through it. When the flask is heated over a spirit lamp, the water rises in the tube.</p><p>The flame is the heat source and the water is the receiver. The water molecules move faster and take up more room. In the next lesson you will find out which instrument works in the same way.</p>"
  },
  {
   "t": "p",
   "uz": 1,
   "h": "<b>From everyday life: molecules at work</b> <table class=\"tab\"><tr><th>What you notice</th><th>What the molecules do</th></tr><tr><td>Cucumbers in a jar become salty</td><td>salt molecules pass into the cucumbers</td></tr><tr><td>Wet laundry dries on the line</td><td>water molecules escape into the air; faster in summer</td></tr><tr><td>Sugar disappears faster in hot tea</td><td>faster molecules break it up sooner; the sugar dissolves, it does not melt</td></tr><tr><td>A tied balloon goes flat after a few days</td><td>air molecules pass through the tiny pores of the rubber</td></tr><tr><td>Your hands warm up on a mug of tea</td><td>the fast molecules of the mug hit those in your skin and make them move faster</td></tr></table>"
  },
  {
   "t": "acasa",
   "titlu": "a rainbow on a plate",
   "h": "<p class='nev'><b>You need:</b> a flat plate, coloured sugar-coated sweets, tap water.</p><ol><li>Arrange the sweets in a circle around the edge of the plate.</li><li>Slowly pour cold water into the middle until it touches the sweets. Do not move the plate.</li><li>Watch for 5 minutes as the colours move towards the middle.</li><li>Repeat with warm tap water, not hot. In which case do the colours move faster?</li></ol><p>Draw what you saw in your notebook and explain it using the words “molecules” and “diffusion”.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: how many molecules fit on one millimetre?",
   "enunt": "A water molecule has a diameter of about 0.000&nbsp;000&nbsp;3&nbsp;mm. How many molecules placed side by side fit on a length of 1&nbsp;mm?",
   "seDa": [
    "<i>d</i> = 0.000&nbsp;000&nbsp;3&nbsp;mm",
    "<i>l</i> = 1&nbsp;mm"
   ],
   "si": [
    "both lengths are in mm, so we can divide them directly"
   ],
   "pasi": [
    "The number of molecules shows how many times the diameter fits into the length.",
    "<i>N</i> = <i>l</i> : <i>d</i> = 1 : 0.000&nbsp;000&nbsp;3 ≈ 3&nbsp;300&nbsp;000"
   ],
   "r": "more than 3 million molecules on a single millimetre"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the air in the syringe",
   "enunt": "A blocked syringe holds 40&nbsp;mL of air. You press the plunger and the air takes up 25&nbsp;mL. By how much did the volume decrease? Did the number of molecules change?",
   "seDa": [
    "<i>V</i><sub>1</sub> = 40&nbsp;mL",
    "<i>V</i><sub>2</sub> = 25&nbsp;mL"
   ],
   "si": [
    "<i>V</i><sub>1</sub> = 0.000&nbsp;040&nbsp;m³",
    "<i>V</i><sub>2</sub> = 0.000&nbsp;025&nbsp;m³"
   ],
   "pasi": [
    "<i>V</i><sub>1</sub> − <i>V</i><sub>2</sub> = 40&nbsp;mL − 25&nbsp;mL = 15&nbsp;mL",
    "The syringe is blocked, so no molecule has left. The molecules only came closer together."
   ],
   "r": "by 15 mL; the number of molecules stayed the same"
  },
  {
   "t": "ist",
   "titlu": "Democritus and the idea of the atom",
   "h": "Almost 2500 years ago the Greek philosopher Democritus wondered what happens if you cut an apple into smaller and smaller pieces. He answered that in the end there remain particles that can no longer be cut, and he called them atoms. He had no microscope, just a good idea. Scientists proved that atoms exist only at the beginning of the 20th century.",
   "img": "img/t41-democrit.webp",
   "sursa": "Illustrative portrait"
  },
  {
   "t": "dezl",
   "id": "4-1",
   "opt": [
    "The smell flies straight through the air, like light",
    "Very small particles of perfume mix with the air and reach your nose",
    "The air turns into perfume"
   ],
   "c": 1,
   "h": "Molecules escape from the perfume. They move randomly, bump into the air molecules and spread among them: this is <b>diffusion</b>. Air currents carry them even faster. In a warm classroom the smell would spread faster than in a cold one."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>A substance is made of <b>molecules</b> and <b>atoms</b>. There are <b>empty spaces</b> between molecules, and the molecules move all the time.</p><p>The mixing of substances by themselves is called <b>diffusion</b>. When heated, molecules move <b>faster</b>.</p><p>Heat passes from the <b>hot</b> body to the <b>cold</b> one.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "dm",
    "V"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "substance",
    "states of matter",
    "divisibility",
    "molecule",
    "atoms",
    "simple substance",
    "compound substance",
    "diffusion",
    "thermal state",
    "thermal contact",
    "mixtures of substances",
    "thermal process"
   ]
  },
  {
   "t": "insg",
   "id": "4-1",
   "nume": "Molecule detective"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "What is the material a body is made of called?",
   "opt": [
    "a molecule",
    "a substance",
    "a volume",
    "a thermal state"
   ],
   "c": 1,
   "ex": "For example, a nail is a body and iron is the substance."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Match the body with its state of matter.",
   "st": [
    "the air in a ball",
    "the milk in a mug",
    "a piece of chalk"
   ],
   "dr": [
    "solid",
    "gaseous",
    "liquid"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "The air fills the whole ball, the milk takes the shape of the mug, the chalk keeps its shape."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "The smallest particle of a substance that keeps its properties is called a ___ .",
   "c": [
    "molecule"
   ],
   "ex": "A water molecule has the properties of water."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Powdered sugar is a different substance from a sugar cube.",
   "c": false,
   "ex": "False. Only the size of the pieces has changed."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Why can you compress the air in a syringe?",
   "opt": [
    "because its molecules shrink",
    "because there are large spaces between its molecules",
    "because air has no molecules"
   ],
   "c": 1,
   "ex": "The molecules stay the same but move closer together."
  },
  {
   "id": "q6",
   "tip": "mult",
   "text": "In which situations does diffusion take place?",
   "opt": [
    "you smell fresh bread",
    "tea colours the water",
    "a ball falls to the floor",
    "pickles become salty"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "The falling ball is a mechanical phenomenon: molecules do not mix."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "In which glass does sugar dissolve fastest?",
   "opt": [
    "water with ice",
    "tap water",
    "hot water"
   ],
   "c": 2,
   "ex": "In hot water the molecules move fastest."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "You put a cold spoon into hot soup. Which is the heat source?",
   "opt": [
    "the spoon",
    "the soup",
    "both"
   ],
   "c": 1,
   "ex": "The soup is hotter, so it gives away heat. The spoon receives it."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "In a cold body the molecules stand still.",
   "c": false,
   "ex": "False. They always move, only more slowly."
  },
  {
   "id": "q10",
   "tip": "mult",
   "text": "Which of these are made by people?",
   "opt": [
    "glass",
    "crude oil",
    "plastic",
    "sea salt"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Crude oil and salt are found in nature."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "How can you cool a pot of hot water?",
   "opt": [
    "cover it with a towel",
    "put it in contact with a colder body",
    "leave it on the flame"
   ],
   "c": 1,
   "ex": "For example, stand it in a bowl of cold water. A towel would keep it warm for longer."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A sugar cube has a side of 15&nbsp;mm. You cut it into pieces with a side of 5&nbsp;mm. How many pieces fit along one side?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 3
    }
   ],
   "indiciu": "Divide the lengths.",
   "rez": {
    "seDa": [
     "<i>a</i> = 15&nbsp;mm; <i>b</i> = 5&nbsp;mm"
    ],
    "si": [
     "<i>a</i> = 0.015&nbsp;m; <i>b</i> = 0.005&nbsp;m"
    ],
    "pasi": [
     "<i>N</i> = 15 : 5 = 3",
     "The whole cube holds 3 · 3 · 3 = 27 pieces."
    ],
    "r": "<i>N</i> = 3"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "A blocked syringe held 30&nbsp;mL of air, and after pressing there were 18&nbsp;mL. By how many millilitres did the volume decrease?",
   "cer": [
    {
     "l": "V₁ − V₂",
     "u": "mL",
     "v": 12
    }
   ],
   "indiciu": "Subtract the final volume from the initial one.",
   "rez": {
    "seDa": [
     "<i>V</i><sub>1</sub> = 30&nbsp;mL; <i>V</i><sub>2</sub> = 18&nbsp;mL"
    ],
    "si": [
     "the volumes can stay in mL"
    ],
    "pasi": [
     "30&nbsp;mL − 18&nbsp;mL = 12&nbsp;mL"
    ],
    "r": "12 mL"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "You mix 50&nbsp;mL of water with 50&nbsp;mL of alcohol and get 96&nbsp;mL. How many millilitres “disappeared”? What percentage of the expected volume is that?",
   "cer": [
    {
     "l": "ΔV",
     "u": "mL",
     "v": 4
    },
    {
     "l": "p",
     "u": "%",
     "v": 4
    }
   ],
   "indiciu": "The expected volume is 50 + 50 = 100 mL.",
   "rez": {
    "seDa": [
     "50&nbsp;mL + 50&nbsp;mL; <i>V</i> = 96&nbsp;mL"
    ],
    "si": [
     "the volumes can stay in mL"
    ],
    "pasi": [
     "100&nbsp;mL − 96&nbsp;mL = 4&nbsp;mL",
     "4 : 100 = 0.04 = 4&nbsp;%",
     "No molecule disappeared: they filled the empty spaces."
    ],
    "r": "4 mL; 4 %"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A tea bag colours cold water in 6 minutes and hot water 4 times faster. In how many seconds does the hot water become coloured?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 90
    }
   ],
   "indiciu": "1 min = 60 s.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 6&nbsp;min; 4 times faster"
    ],
    "si": [
     "<i>t</i><sub>1</sub> = 6 · 60&nbsp;s = 360&nbsp;s"
    ],
    "pasi": [
     "<i>t</i> = 360&nbsp;s : 4 = 90&nbsp;s"
    ],
    "r": "90 s, that is a minute and a half"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A drop of oil spreads on water into a layer one molecule thick. The drop has a volume of 1&nbsp;mm³ and the patch has an area of 500&nbsp;000&nbsp;mm² (0.5&nbsp;m²). How thick is the layer, that is, roughly how many millimetres is an oil molecule?",
   "cer": [
    {
     "l": "d",
     "u": "mm",
     "v": 2e-06
    }
   ],
   "indiciu": "Volume of the layer = area · thickness.",
   "rez": {
    "seDa": [
     "<i>V</i> = 1&nbsp;mm³; <i>S</i> = 500&nbsp;000&nbsp;mm²"
    ],
    "si": [
     "we work in mm, mm² and mm³"
    ],
    "pasi": [
     "<i>d</i> = <i>V</i> : <i>S</i> = 1 : 500&nbsp;000 = 0.000&nbsp;002&nbsp;mm",
     "This is how scientists found out how small molecules are without seeing them."
    ],
    "r": "0.000 002 mm"
   }
  }
 ]
};
T["4-2"] = {
 "intro": "“It is cold today!” “No, it is warm!” Two people can feel the same air differently. To agree, they need a number. Today you will learn to measure it and to read it correctly.",
 "invata": [
  {
   "t": "mister",
   "id": "4-2",
   "q": "In the morning you touch the wooden desk and then its metal leg. The metal feels much colder. What would a thermometer show?",
   "opt": [
    "The metal has a lower temperature",
    "The wood has a lower temperature",
    "The wood and the metal have the same temperature"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>Warm compared with what?</b> Tap water feels warm after you have been making snowballs and cold after a hot shower. The same body can be warm compared with one body and cold compared with another."
  },
  {
   "t": "fig",
   "id": "foto-vase42",
   "foto": "img/t42-vase.webp",
   "alt": "Three glass bowls: water with ice, water at room temperature and warm water",
   "cap": "Three bowls of water for the experiment with your hands (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 19.9,
     "y": 68.8,
     "t": "Left hand",
     "d": "Keep it here for at most 20 seconds. If it hurts, take it out sooner.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 70.1,
     "t": "Then both",
     "d": "The left hand feels the water is warm and the right hand feels it is cold. Yet it is the same water!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 80.1,
     "y": 70.1,
     "t": "Right hand",
     "d": "The water must be warm, as in a bath, never hot. An adult checks it first.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Your hands can be fooled",
   "h": "<p>Put one hand in the cold water and the other in the warm water. Count to 20, then move both into the middle bowl. What does each hand feel?</p><p><b>Conclusion:</b> feelings of hot and cold help us, but they are not a measurement. They differ from person to person and depend on what we touched before.</p>"
  },
  {
   "t": "def",
   "titlu": "Temperature",
   "h": "<p><b>Temperature</b> is the physical quantity that shows how hot a body is. Its symbol is <i>t</i> and it is measured with a <b>thermometer</b>.</p><p>When a body heats up, its temperature rises and its molecules move faster. When it cools down, its temperature falls and its molecules move more slowly.</p>"
  },
  {
   "t": "p",
   "h": "The word <b>thermometer</b> comes from Greek: “thermos” means warm and “metron” means measure. Thermometers are used in medicine, meteorology, farming, industry and laboratories. There is a suitable thermometer for each job."
  },
  {
   "t": "fig",
   "id": "foto-tipuri42",
   "foto": "img/t42-tipuri.webp",
   "alt": "Four thermometers on a table: a glass one, a digital medical one, a kitchen one with a pointer and an infrared one",
   "cap": "Types of thermometers (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 15.5,
     "y": 62.2,
     "t": "The laboratory thermometer",
     "d": "It contains a coloured liquid that rises when it is heated.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 35.4,
     "y": 62.2,
     "t": "The digital medical thermometer",
     "d": "It measures body temperature and shows the number on a screen. A beep tells you that the measurement is finished.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 56.8,
     "y": 33.1,
     "t": "The kitchen thermometer",
     "d": "The metal probe goes into the food and the pointer shows the temperature on the scale.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 82.6,
     "y": 52.9,
     "t": "The infrared thermometer",
     "d": "It measures without touching the body: it receives the radiation that every warm body sends out.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "fig",
   "id": "foto-constr42",
   "foto": "img/t42-constr.webp",
   "alt": "A glass thermometer with red liquid and a scale; next to it, an enlarged part with the liquid level at 23 degrees",
   "cap": "How a liquid thermometer is built. Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 19.5,
     "y": 93.0,
     "t": "The bulb",
     "d": "Most of the liquid is here. The bulb must touch the body being measured.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 19.5,
     "y": 33.1,
     "t": "The thin tube",
     "d": "It is sealed at the top and the air has been removed. The heated liquid needs more room and rises in the tube.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 35.0,
     "y": 43.7,
     "t": "The scale",
     "d": "The lines are the divisions of the scale. Here two neighbouring lines are 5 °C apart.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 37.6,
     "y": 12.7,
     "t": "The unit",
     "d": "Always look for it on the instrument: °C means degrees Celsius.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 45.2,
     "y": 42.3,
     "t": "Your eye level with the liquid",
     "d": "If you look from above or below, you read it wrongly. In the enlarged part one division is 1 °C, so we read 23 °C.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The value of a division",
   "h": "<p>The <b>value of a division</b> shows how many degrees there are between two neighbouring lines of the scale.</p><p>How to find it:</p><ol><li>Choose two neighbouring numbers on the scale.</li><li>Subtract the smaller number from the larger one.</li><li>Divide the result by the number of divisions (spaces) between them.</li></ol><div class='formula'><span><i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span></span></div><p><i>t</i><sub>a</sub> and <i>t</i><sub>b</sub> are two neighbouring numbers on the scale and <i>n</i> is the number of divisions between them. You work in the same way in the FizicaLab worksheets.</p>"
  },
  {
   "t": "fig",
   "id": "foto-div42",
   "foto": "img/t42-div.webp",
   "alt": "Three enlarged scales: medical from 36 to 37 degrees, room from 20 to 30, laboratory from 40 to 60, each with 10 divisions",
   "cap": "Three thermometers with different division values. Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 8.8,
     "y": 33.1,
     "t": "The medical thermometer",
     "d": "(37 − 36) : 10 = 0.1 °C. The liquid is 6 divisions above 36: 36 + 6 · 0.1 = 36.6 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.1,
     "y": 33.1,
     "t": "The room thermometer",
     "d": "(30 − 20) : 10 = 1 °C. The liquid is 4 divisions above 20: 20 + 4 · 1 = 24 °C.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 75.4,
     "y": 33.1,
     "t": "The laboratory thermometer",
     "d": "(60 − 40) : 10 = 2 °C. The liquid is 3 divisions above 40: 40 + 3 · 2 = 46 °C.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Instrument error",
   "h": "<p>No instrument measures perfectly. The <b>instrument error</b> of an instrument with a scale is half the value of its smallest division.</p><div class='formula'><span>Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span></span></div><p>The result is written with its error, for example <i>t</i> = (24.0 ± 0.5) °C. This means that the true temperature is between 23.5 °C and 24.5 °C.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the value of a division",
   "enunt": "On the window thermometer there are 5 equal divisions between 10&nbsp;°C and 20&nbsp;°C. The liquid has stopped 4 divisions above 10. What is the temperature outdoors?",
   "seDa": [
    "<i>t</i><sub>a</sub> = 10&nbsp;°C; <i>t</i><sub>b</sub> = 20&nbsp;°C",
    "<i>n</i> = 5 divisions",
    "liquid: 4 divisions above 10"
   ],
   "si": [
    "we work in °C, as on the scale"
   ],
   "pasi": [
    "Value of a division: <i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span> = <span class=\"fr\"><i>20 − 10</i><i>5</i></span> = 2&nbsp;°C",
    "Temperature: <i>t</i> = 10 + 4 · 2 = 18&nbsp;°C",
    "Instrument error: Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span> = <span class=\"fr\"><i>2</i><i>2</i></span> = 1&nbsp;°C",
    "In SI: <i>T</i> = 18 + 273.15 = 291.15&nbsp;K"
   ],
   "r": "<i>t</i> = (18 ± 1) °C"
  },
  {
   "t": "stiai",
   "titlu": "what liquid is in the thermometer?",
   "h": "<p>Usually it is coloured alcohol. Alcohol freezes only at about −114 °C, so the thermometer works even in the hardest frost. Water would not do: in winter it would freeze and break the tube.</p>"
  },
  {
   "t": "sig",
   "titlu": "when you use thermometers",
   "h": "<ul><li>A glass thermometer is fragile: do not shake it near a table and do not stir with it.</li><li>Some old thermometers contain <b>mercury</b>, which is toxic. If one breaks, do not touch the silvery balls, leave the room and call an adult at once.</li><li>Hot water causes burns. Work with it only together with an adult.</li></ul>"
  },
  {
   "t": "p",
   "h": "<b>Why do you have to wait?</b> Stand a metal cup of hot milk in cold water. The milk gives away heat and the water receives it. After a while both have the same temperature and heat no longer passes from one to the other."
  },
  {
   "t": "fig",
   "id": "foto-lapte42",
   "foto": "img/t42-lapte.webp",
   "alt": "A metal cup of hot milk in a glass bowl of water",
   "cap": "Hot milk cools down in cold water (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 37.7,
     "t": "The milk",
     "d": "It is the heat source. Its temperature falls.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 27.2,
     "y": 66.1,
     "t": "The water",
     "d": "It is the heat receiver. Its temperature rises.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 66.1,
     "t": "The wall of the cup",
     "d": "Heat passes quickly through metal. In a plastic cup the milk would cool more slowly.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "echilibru6"
  },
  {
   "t": "def",
   "titlu": "Thermal equilibrium",
   "h": "<p>Bodies in <b>thermal equilibrium</b> have the same temperature.</p><p>A thermometer shows its own temperature. That is why we read it only after it has reached thermal equilibrium with the body being measured.</p>"
  },
  {"t": "val", "titlu": "the oven without a thermometer", "h": "<p>The museum in Cahul keeps a <b>cociorvă</b> from the village of Zârnești: a wooden shovel with a long handle, used by the Cebotariov family to pull embers out of the oven. Nobody had an oven thermometer. And still, the bread had to turn out well.</p><p>Today you are an apprentice at the oven. The baker throws in a handful of flour and watches it. If the flour catches fire quickly, she waits a little longer. If it changes slowly, she puts the bread in. <b>How reliable is her test? What more would a thermometer tell you?</b></p>"},
  {"t": "fig", "id": "foto-cuptor42", "foto": "img/t42-cuptor.webp", "alt": "A whitewashed village oven with embers and a handful of flour on the hearth; next to it a wooden peel, two loaves and a bowl of flour", "cap": "The flour test in a village oven (illustrative image). Hover over the numbers or tap them.", "pts": [{"x": 38.5, "y": 62, "t": "Flour on the hearth", "d": "If it turns black at once, the oven is too hot. If it browns slowly, the oven is ready.", "k": ["p0"]}, {"x": 42, "y": 51.5, "t": "The embers", "d": "They are raked aside once the fire has died down.", "k": ["p1"]}, {"x": 58, "y": 20, "t": "The bread peel", "d": "It puts the bread into the oven and takes it out. The embers were pulled out with a rake called cociorvă.", "k": ["p2"]}, {"x": 90, "y": 63, "t": "The bowl of flour", "d": "The baker’s “instrument”: a single handful is enough.", "k": ["p3"]}, {"x": 36, "y": 31, "t": "The brick vault", "d": "The fire heats it, and then it gives heat to the bread long after the fire has gone out.", "k": ["p4"]}]},
  {"t": "sim", "nume": "cuptor6"},
  {"t": "val", "titlu": "a thermometer in a handful of flour", "h": "<p>The test does not give a number but an <b>answer by comparison</b>: too hot, just right, too cold. Like the hand in the three-bowl experiment, it does not measure. But it is more reliable than a hand: the flour changes in the same way for anyone who looks at it.</p><p>In our villages the oven was fired with twigs, reeds or vine cuttings. There was another sign too: the hearth was struck with a long stick and, if sparks flew, the oven was hot.</p><div class='et'><p><b>Write the museum label</b></p><p>The test and what it shows: …</p><p>What more a thermometer tells us: …</p><p>Who I learned this from: …</p></div><p>Ask at home how your family tested the heat for bread, plăcinte or Easter bread. Write down the family recipe and add the temperature in degrees. Any recipe is good, whether it comes from a Moldovan, Gagauz, Ukrainian, Bulgarian or Roma home.</p>"},
  {
   "t": "sim",
   "nume": "termo6"
  },
  {
   "t": "stop",
   "q": "Mum keeps the thermometer under the arm for a few minutes. Why does she not read it at once?",
   "opt": [
    "because body temperature keeps rising",
    "because the thermometer has to reach the temperature of the body",
    "because the liquid has to cool down"
   ],
   "c": 1,
   "ex": "That is right: we wait for thermal equilibrium between the thermometer and the body.",
   "indiciu": "Think of the milk and the water in the simulation."
  },
  {
   "t": "def",
   "titlu": "The Celsius scale",
   "h": "<p>The <b>Celsius scale</b> has two reference points: <b>0 °C</b> is the temperature at which ice melts, and <b>100 °C</b> is the temperature at which water boils.</p><p>Between them there are 100 equal parts. One part is one <b>degree Celsius</b> (1 °C). Temperatures below zero are written with a minus sign.</p>"
  },
  {
   "t": "fig",
   "id": "foto-repere42",
   "foto": "img/t42-repere.webp",
   "alt": "A beaker of melting ice and a beaker of boiling water on an electric hot plate",
   "cap": "The reference points of the Celsius scale (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 24.6,
     "y": 62.2,
     "t": "Melting ice",
     "d": "As long as there is ice in the water, the mixture stays at 0 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 75.1,
     "y": 51.6,
     "t": "Boiling water",
     "d": "It stays at 100 °C until it has all boiled away. In the mountains, where the air presses less, water boils below 100 °C.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 74.4,
     "y": 82.0,
     "t": "The hot plate",
     "d": "It stays hot for a long time after you switch it off. Do not touch it!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>From everyday life: temperatures worth knowing</b> <table class=\"tab\"><tr><th>Where</th><th>Temperature</th><th>How it helps you</th></tr><tr><td>in the freezer</td><td>−18 °C</td><td>ice cream stays hard and food keeps for months</td></tr><tr><td>in the fridge</td><td>4 °C</td><td>microbes multiply slowly, so milk does not go off quickly</td></tr><tr><td>in a room</td><td>20–22 °C</td><td>you feel comfortable without thick clothes; you sleep better at 18–20 °C</td></tr><tr><td>the body of a healthy person</td><td>about 36.6 °C</td><td>at 38 °C you have a fever: tell an adult</td></tr><tr><td>tea that is fit to drink</td><td>50–55 °C</td><td>at 70 °C you burn your tongue</td></tr><tr><td>in the oven, for pies</td><td>180–200 °C</td><td>you need thick oven gloves</td></tr></table>"
  },
  {
   "t": "p",
   "h": "<b>The kelvin.</b> In the International System temperature is measured in <b>kelvins</b> (K), a base unit like the metre and the kilogram. One kelvin is just as “big” as one degree Celsius, but the counting starts lower down: 0 K = −273.15 °C. Nothing can be colder than that."
  },
  {
   "t": "fbox",
   "titlu": "for changing °C into K",
   "f": "<i>T</i> = <i>t</i> + 273.15",
   "q": [
    "T",
    "tC"
   ],
   "nota": "Add 273.15 to the temperature in degrees Celsius. We often round it to 273."
  },
  {
   "t": "p",
   "h": "There are other scales too. The United States uses the <b>Fahrenheit scale</b>: ice melts at 32 °F and water boils at 212 °F. If an American film says it is 70 degrees outside, do not worry: that is about 21 °C."
  },
  {
   "t": "p",
   "h": "<b>Temperature on a graph.</b> A pupil heated some water and wrote down the temperature every 2 minutes. <table class=\"tab\"><tr><th>Time, min</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>Temperature, °C</th><td>20</td><td>30</td><td>55</td><td>68</td><td>79</td><td>90</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-grafic42",
   "foto": "img/t42-foaie.webp",
   "alt": "A graph on paper: the water temperature rises from 20 to 90 degrees in 10 minutes",
   "cap": "The graph of the temperature of the heated water. Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 26.0,
     "y": 76.7,
     "t": "The starting point",
     "d": "At 0 minutes the water was at 20 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 33.2,
     "y": 58.2,
     "t": "How to place a point",
     "d": "Go up from 2 min and to the right from 30 °C. Put the point where the lines meet.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 51.3,
     "y": 39.7,
     "t": "The line goes up",
     "d": "The water is heating up. If it were cooling, the line would go down.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the classroom temperature in kelvins",
   "enunt": "The thermometer in the classroom shows 23&nbsp;°C. Express the temperature in SI.",
   "seDa": [
    "<i>t</i> = 23&nbsp;°C"
   ],
   "si": [
    "<i>T</i> = ? K"
   ],
   "pasi": [
    "We add 273.15 to the temperature in degrees Celsius.",
    "<i>T</i> = 23 + 273.15 = 296.15&nbsp;K"
   ],
   "r": "296.15 K"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: indoors and outdoors",
   "enunt": "In winter it is +24&nbsp;°C in the room and −6&nbsp;°C outdoors. What is the difference between the temperatures?",
   "seDa": [
    "<i>t</i><sub>1</sub> = +24&nbsp;°C",
    "<i>t</i><sub>2</sub> = −6&nbsp;°C"
   ],
   "si": [
    "<i>T</i><sub>1</sub> = 297.15&nbsp;K",
    "<i>T</i><sub>2</sub> = 267.15&nbsp;K"
   ],
   "pasi": [
    "From −6 to 0 there are 6 degrees, and from 0 to 24 another 24 degrees: 6 + 24 = 30.",
    "In kelvins: 297.15&nbsp;K − 267.15&nbsp;K = 30&nbsp;K. The difference is the same on both scales."
   ],
   "r": "30 °C, that is 30 K"
  },
  {
   "t": "acasa",
   "titlu": "a temperature diary",
   "h": "<p class='nev'><b>You need:</b> an outdoor thermometer or the forecast on a phone, a notebook, a pencil.</p><ol><li>Write down the outdoor temperature at 8:00, 14:00 and 20:00, three days in a row.</li><li>Make a table, then a graph for each day.</li><li>When was it warmest? By how many degrees did the temperature change in one day?</li></ol><p>Listen to the weather forecast too: did it match what you measured?</p>"
  },
  {
   "t": "stiai",
   "titlu": "Moldova's records",
   "h": "<p>The highest temperature measured in Moldova is <b>42.4 °C</b> (Fălești, 7 August 2012), and the lowest is <b>−35.5 °C</b> (Brătușeni, 20 January 1963).</p>"
  },
  {
   "t": "stiai",
   "titlu": "the coldest place on Earth",
   "h": "<p>At Vostok Station in Antarctica, in July 1983, the thermometer showed −89.2 °C. Some planets are colder still, while the surface of the Sun is at about 5500 °C.</p>"
  },
  {
   "t": "sig",
   "titlu": "in heatwaves and in hard frost",
   "h": "<p>When it is over 30 °C outdoors, drink water often, wear a cap and stay in the shade between 11:00 and 17:00. In hard frost, wear several thin layers and cover your ears and hands. Do not touch frozen metal with a wet hand or your tongue: you will stick to it!</p>"
  },
  {
   "t": "ist",
   "titlu": "Anders Celsius and the upside-down scale",
   "img": "img/t42-celsius.webp",
   "sursa": "Illustrative portrait",
   "h": "In 1742 the Swedish astronomer Anders Celsius divided the interval between the melting of ice and the boiling of water into 100 parts. But his scale was upside down: water boiled at 0 degrees and ice melted at 100! After his death in 1744 the scale was turned round, and that is how we use it today."
  },
  {
   "t": "dezl",
   "id": "4-2",
   "opt": [
    "The metal has a lower temperature",
    "The wood has a lower temperature",
    "The wood and the metal have the same temperature"
   ],
   "c": 2,
   "h": "The desk stood in the same classroom all night, so the wood and the metal reached <b>thermal equilibrium</b> with the air: they have the same temperature. Your hand is warmer than both. Metal takes heat from your hand much faster than wood, so it feels colder. The thermometer is not fooled!"
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Temperature</b> shows how hot a body is. It is measured with a <b>thermometer</b>.</p><p>Read the thermometer after it has reached <b>thermal equilibrium</b> with the body, with your eye level with the liquid.</p><p>On the Celsius scale ice melts at <b>0 °C</b> and water boils at <b>100 °C</b>. The SI unit is the <b>kelvin</b>.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "T",
    "tC",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "temperature",
    "thermometer",
    "value of a division",
    "instrument error",
    "thermal equilibrium",
    "Celsius scale",
    "degree Celsius",
    "kelvins",
    "Fahrenheit scale"
   ]
  },
  {
   "t": "insg",
   "id": "4-2",
   "nume": "Thermometer master"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "The physical quantity that shows how hot a body is is called ___ .",
   "ex": "It is measured with a thermometer.",
   "c": [
    "temperature"
   ]
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Why can we not rely only on our hand to find the temperature?",
   "opt": [
    "because the hand is always at 0 °C",
    "because the feeling depends on the person and on what they touched before",
    "because the hand cannot feel heat"
   ],
   "c": 1,
   "ex": "You saw this in the experiment with the three bowls."
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Match each part of the thermometer with its role.",
   "st": [
    "the bulb",
    "the thin tube",
    "the scale"
   ],
   "dr": [
    "the liquid rises and falls in it",
    "the temperature is read here",
    "it holds the liquid and touches the body"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "The bulb receives heat, the liquid rises in the tube and we read the scale."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "At what temperature does ice melt?",
   "opt": [
    "−18 °C",
    "0 °C",
    "4 °C",
    "100 °C"
   ],
   "c": 1,
   "ex": "0 °C is the first reference point of the Celsius scale."
  },
  {
   "id": "q5",
   "tip": "af",
   "text": "A spoon left on the table all night has the same temperature as the table in the morning.",
   "c": true,
   "ex": "True. The spoon, the table and the air are in thermal equilibrium."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Where should your eye be when you read a liquid thermometer?",
   "opt": [
    "above the liquid",
    "level with the liquid",
    "below the liquid"
   ],
   "c": 1,
   "ex": "Otherwise you read a number larger or smaller than the true one."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Choose the correct rules.",
   "opt": [
    "stir your tea with a glass thermometer",
    "call an adult if a mercury thermometer breaks",
    "wait until the liquid stops",
    "pick up mercury with your hand"
   ],
   "c": [
    1,
    2
   ],
   "ex": "Mercury is toxic, and a glass thermometer is not a stirrer."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "What is the SI unit of temperature?",
   "opt": [
    "the degree Celsius",
    "the kelvin",
    "the degree Fahrenheit",
    "the metre"
   ],
   "c": 1,
   "ex": "In everyday life we use the degree Celsius; in SI, the kelvin."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Put them in order from coldest to hottest. Which row is correct?",
   "opt": [
    "−10 °C; −2 °C; 0 °C; 5 °C",
    "−2 °C; −10 °C; 0 °C; 5 °C",
    "0 °C; −2 °C; 5 °C; −10 °C"
   ],
   "c": 0,
   "ex": "Below zero, a bigger number after the minus means colder."
  },
  {
   "id": "q10",
   "tip": "af",
   "text": "In thermal equilibrium bodies have the same temperature.",
   "c": true,
   "ex": "True. Heat no longer passes from one body to the other."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "There are 4 equal divisions between 0&nbsp;°C and 20&nbsp;°C. What is the value of one division?",
   "opt": [
    "4 °C",
    "5 °C",
    "20 °C",
    "80 °C"
   ],
   "c": 1,
   "ex": "(20 − 0) : 4 = 5 °C."
  },
  {
   "id": "q12",
   "tip": "unic",
   "text": "The value of a division of a thermometer is 2&nbsp;°C. What is its instrument error?",
   "opt": [
    "0.5 °C",
    "1 °C",
    "2 °C",
    "4 °C"
   ],
   "c": 1,
   "ex": "Half the value of a division: 2 : 2 = 1 °C."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "The water in the swimming pool is at 27&nbsp;°C. Express the temperature in kelvins.",
   "cer": [
    {
     "l": "T",
     "u": "K",
     "v": 300.15,
     "tol": 0.0015
    }
   ],
   "indiciu": "Add 273.15.",
   "rez": {
    "seDa": [
     "<i>t</i> = 27&nbsp;°C"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "<i>T</i> = 27 + 273.15 = 300.15&nbsp;K"
    ],
    "r": "300.15&nbsp;K"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "In the evening the outdoor thermometer showed +3&nbsp;°C and in the morning −5&nbsp;°C. By how many degrees did the temperature fall?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 8
    }
   ],
   "indiciu": "Count the degrees down to 0, then below 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = +3&nbsp;°C; <i>t</i><sub>2</sub> = −5&nbsp;°C"
    ],
    "si": [
     "the difference is the same in °C and in K"
    ],
    "pasi": [
     "3 + 5 = 8"
    ],
    "r": "8 °C"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "On a thermometer scale there are 5 equal divisions between 20&nbsp;°C and 30&nbsp;°C. The liquid has stopped 3 divisions above 20. How much is one division worth and what temperature does the thermometer show?",
   "cer": [
    {
     "l": "1 division",
     "u": "°C",
     "v": 2
    },
    {
     "l": "t",
     "u": "°C",
     "v": 26
    }
   ],
   "indiciu": "Divide 10 degrees by the number of divisions.",
   "rez": {
    "seDa": [
     "5 divisions for 10&nbsp;°C",
     "3 divisions above 20&nbsp;°C"
    ],
    "si": [
     "we work in °C, as on the scale"
    ],
    "pasi": [
     "(30 − 20) : 5 = 2&nbsp;°C",
     "20 + 3 · 2 = 26&nbsp;°C"
    ],
    "r": "2 °C; 26 °C"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Moldova's temperature records are 42.4&nbsp;°C and −35.5&nbsp;°C. What is the difference between them?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 77.9,
     "tol": 0.0005
    }
   ],
   "indiciu": "Add the distances to 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 42.4&nbsp;°C; <i>t</i><sub>2</sub> = −35.5&nbsp;°C"
    ],
    "si": [
     "the difference is the same in °C and in K"
    ],
    "pasi": [
     "42.4 + 35.5 = 77.9"
    ],
    "r": "77.9 °C"
   }
  },
  {
   "id": "p5",
   "nivel": 2,
   "text": "Convert to SI: −15&nbsp;°C (a frosty day) and 146&nbsp;°C (an iron).",
   "cer": [
    {
     "l": "T₁",
     "u": "K",
     "v": 258.15,
     "tol": 0.0015
    },
    {
     "l": "T₂",
     "u": "K",
     "v": 419.15,
     "tol": 0.0015
    }
   ],
   "indiciu": "For −15 °C work out 273.15 − 15.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −15&nbsp;°C; <i>t</i><sub>2</sub> = 146&nbsp;°C"
    ],
    "si": [
     "<i>T</i><sub>1</sub> = ? K; <i>T</i><sub>2</sub> = ? K"
    ],
    "pasi": [
     "<i>T</i><sub>1</sub> = −15 + 273.15 = 258.15&nbsp;K",
     "<i>T</i><sub>2</sub> = 146 + 273.15 = 419.15&nbsp;K"
    ],
    "r": "258.15&nbsp;K; 419.15&nbsp;K"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "Ana left a mug of tea to cool and wrote down the temperature (see the table below). Draw the graph, then find by how many degrees the tea cooled in the first 10 minutes and in the last 10 minutes.",
   "cer": [
    {
     "l": "Δt₁",
     "u": "°C",
     "v": 30
    },
    {
     "l": "Δt₂",
     "u": "°C",
     "v": 10
    }
   ],
   "indiciu": "Subtract the temperature at the end of the interval from the one at the beginning.",
   "rez": {
    "seDa": [
     "the table of values"
    ],
    "si": [
     "the difference is the same in °C and in K"
    ],
    "pasi": [
     "90 − 60 = 30&nbsp;°C",
     "50 − 40 = 10&nbsp;°C",
     "Hot tea cools quickly at first. Then, as it gets closer to room temperature, it cools more and more slowly."
    ],
    "r": "30 °C; 10 °C"
   },
   "constr": {
    "xh": "Time, min",
    "yh": "Temperature, °C",
    "puncte": [
     [
      0,
      90
     ],
     [
      5,
      70
     ],
     [
      10,
      60
     ],
     [
      20,
      50
     ],
     [
      30,
      40
     ]
    ],
    "axe": {
     "x0": 0,
     "x1": 30,
     "dx": 5,
     "y0": 0,
     "y1": 100,
     "dy": 10,
     "xu": "min",
     "yu": "°C"
    }
   }
  }
 ]
};
T["4-3"] = {
 "intro": "Today you are a researcher: you measure the temperature of cooling water, fill in a table and draw a graph. First practise in the virtual laboratory, then work with real water.",
 "invata": [
  {
   "t": "mister",
   "id": "4-3",
   "q": "You leave a mug of hot tea on the table. In which 4 minutes does it cool more: the first or the last?",
   "opt": [
    "In the first 4 minutes",
    "In the last 4 minutes",
    "By the same amount"
   ],
   "c": 0
  },
  {
   "t": "exp",
   "titlu": "The laboratory work in FizicaLab",
   "h": "<p>The full laboratory work, with a virtual lab, variants, a worksheet and checking, is on the FizicaLab page. Here you prepare for it: you practise reading the thermometer, the table, the graph and the calculations.</p><p style='margin-top:10px'><a class='btn primary' href='https://sergiugod.github.io/fizicalab/lucrari/cv6-ll4.html?lang=en' target='_blank' rel='noopener'>Open the laboratory work on FizicaLab ↗</a></p>"
  },
  {
   "t": "p",
   "h": "<b>Aim of the work:</b> to measure the temperature of water as it cools and to draw the graph of temperature against time."
  },
  {
   "t": "fig",
   "id": "foto-montaj43",
   "foto": "img/t43-montaj.webp",
   "alt": "A stand with a clamp holds a thermometer in a beaker of hot water; next to it, an empty beaker and a stopwatch",
   "cap": "The set-up for the experiment (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 35.3,
     "y": 58.2,
     "t": "The stand with a clamp",
     "d": "It holds the thermometer upright so that it does not fall or touch the beaker.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 17.2,
     "t": "The laboratory thermometer",
     "d": "Its scale goes up to 100 °C or more. A medical thermometer is no good here: it would break.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 76.2,
     "t": "The bulb",
     "d": "It is in the water, about 1 cm above the bottom of the beaker.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.2,
     "y": 66.8,
     "t": "The empty beaker",
     "d": "It is used for bringing or pouring the hot water. The teacher pours the water.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 77.2,
     "y": 82.3,
     "t": "The stopwatch",
     "d": "Start it when you read the first temperature. This is moment 0.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "sig",
   "titlu": "in the laboratory",
   "h": "<ul><li>Only the teacher brings and pours the hot water.</li><li>Do not stir with the thermometer: it is made of thin glass.</li><li>The bulb of the thermometer must not touch the bottom of the beaker.</li><li>If you scald yourself, hold your hand under cool running water and tell the teacher at once.</li></ul>"
  },
  {
   "t": "def",
   "titlu": "What you need to know",
   "h": "<p><b>Temperature</b> shows how hot a body is. We measure it with a thermometer kept in <b>thermal contact</b> with the water until <b>thermal equilibrium</b> is reached.</p><p>Before measuring, find the <b>value of a division</b> of your thermometer.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Worked calculation: value of a division and instrument error",
   "enunt": "On the laboratory thermometer there are 10 divisions between 60&nbsp;°C and 70&nbsp;°C. The liquid has stopped 8 divisions above 60. Fill in the first part of the worksheet and write the temperature you read.",
   "seDa": [
    "<i>t</i><sub>a</sub> = 60&nbsp;°C; <i>t</i><sub>b</sub> = 70&nbsp;°C",
    "<i>n</i> = 10 divisions",
    "liquid: 8 divisions above 60"
   ],
   "si": [
    "we read in °C; at the end we change into K"
   ],
   "pasi": [
    "Value of a division: <i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span> = <span class=\"fr\"><i>70 − 60</i><i>10</i></span> = 1&nbsp;°C",
    "Instrument error: Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span> = <span class=\"fr\"><i>1</i><i>2</i></span> = 0.5&nbsp;°C",
    "Temperature read: <i>t</i> = 60 + 8 · 1 = 68&nbsp;°C",
    "In SI, rounded as in the worksheet: <i>T</i> = <i>t</i> + 273 = 68 + 273 = 341&nbsp;K"
   ],
   "r": "<i>t</i> = (68.0 ± 0.5) °C"
  },
  {
   "t": "sim",
   "nume": "racire6"
  },
  {
   "t": "exp",
   "titlu": "What to do",
   "h": "<ol><li>Fix the thermometer in the clamp, with the bulb 1 cm above the bottom of the beaker.</li><li>The teacher pours in hot water to 1–2 cm above the bulb.</li><li>Wait until the liquid in the thermometer stops rising. Read the temperature and start the stopwatch: this is moment 0.</li><li>Read the temperature every 2 minutes for 20 minutes. Keep your eye level with the liquid.</li><li>Write the values in the table and draw the graph.</li><li>Find by how many degrees the water cooled in the first 4 minutes and in the last 4 minutes.</li></ol>"
  },
  {
   "t": "sim",
   "nume": "caiet6"
  },
  {
   "t": "stop",
   "q": "When do you start the stopwatch?",
   "opt": [
    "when the teacher puts the water on to boil",
    "when the liquid in the thermometer has stopped and you read the first value",
    "after the water has cooled"
   ],
   "c": 1,
   "ex": "Then the thermometer is in thermal equilibrium with the water and the value is the true one.",
   "indiciu": "Read step 3 again."
  },
  {
   "t": "exemplu",
   "titlu": "Model: how to process the data",
   "enunt": "A team measured: 78&nbsp;°C at 0&nbsp;min, 62&nbsp;°C at 4&nbsp;min, 38&nbsp;°C at 16&nbsp;min, 34&nbsp;°C at 20&nbsp;min. Compare the cooling in the first and in the last 4 minutes.",
   "seDa": [
    "78&nbsp;°C → 62&nbsp;°C",
    "38&nbsp;°C → 34&nbsp;°C",
    "4&nbsp;min each time"
   ],
   "si": [
    "4&nbsp;min = 240&nbsp;s"
   ],
   "pasi": [
    "First 4 minutes: 78 − 62 = 16&nbsp;°C",
    "Last 4 minutes: 38 − 34 = 4&nbsp;°C",
    "16 : 4 = 4"
   ],
   "r": "at the beginning the water cooled 4 times faster"
  },
  {
   "t": "def",
   "titlu": "Conclusion",
   "h": "<p>The water gives away heat to the air and <b>cools down</b> until it reaches the temperature of the classroom.</p><p>The greater the difference between the temperatures of the water and of the air, the <b>faster</b> the cooling. That is why the graph first goes down steeply and then more and more gently.</p>"
  },
  {"t": "val", "titlu": "the pot taken to the field", "h": "<p>In summer, at hoeing time, lunch was carried to the field in clay pots. Potters even made special <b>pots for taking food to the field</b>, with the handle on top. Noon was still a few hours away. A well-wrapped pot stayed warm for longer.</p><p>Today you are an apprentice in a field kitchen. You have two identical mugs with equally warm water. You wrap one of them in a piece of wool. <b>Does the wool heat the water, or does it only keep it warm?</b> Write down your guess before you measure.</p>"},
  {"t": "fig", "id": "foto-oala43", "foto": "img/t43-oala.webp", "alt": "Two clay pots with a handle on top, on a table by a maize field: one bare, the other wrapped in a striped wool blanket", "cap": "Two identical pots, one wrapped in a wool blanket (illustrative image). Hover over the numbers or tap them.", "pts": [{"x": 30.7, "y": 64, "t": "The bare pot", "d": "It gives heat straight to the air and cools faster.", "k": ["p0"]}, {"x": 70, "y": 74, "t": "The wool blanket", "d": "There is air between the wool fibres. Heat passes through it with difficulty.", "k": ["p1"]}, {"x": 70, "y": 34, "t": "The handle on top", "d": "The pot was carried by hand, like a basket.", "k": ["p2"]}, {"x": 50, "y": 69, "t": "The water jug", "d": "If it were wrapped too, the water would stay cold for longer.", "k": ["p3"]}]},
  {"t": "sim", "nume": "oala6"},
  {"t": "val", "titlu": "two mugs, one graph", "h": "<p>Repeat the lab work with two identical mugs, one bare and one wrapped in wool. The teacher pours the warm water. Read both thermometers at the same moment, every 2 minutes, and draw <b>both graphs on the same axes</b>. The graph of the wrapped mug goes down more slowly. The wool does not heat the water: it slows down the passage of heat to the air.</p><div class='et'><p><b>Write the museum label</b></p><p>The object and what it is made of: …</p><p>What the two graphs show: …</p><p>Who I learned this from: …</p></div><p>Ask at home how food was kept warm or water cold on a working day: in a wool blanket, in hay, in a quilt, in the well? Write down the custom just as your family tells it.</p>"},
  {
   "t": "p",
   "h": "<b>From everyday life: how to speed up or slow down cooling</b> <table class=\"tab\"><tr><th>What we do</th><th>What happens</th></tr><tr><td>we put a lid on the pot</td><td>the steam does not escape, so the soup stays hot for longer</td></tr><tr><td>we blow on the soup</td><td>the warm air above it is replaced by cooler air</td></tr><tr><td>we pour tea into a saucer</td><td>the water touches more air and cools quickly</td></tr><tr><td>we take tea to school in a thermos flask</td><td>the double walls let heat out very slowly</td></tr></table>"
  },
  {
   "t": "stiai",
   "titlu": "Newton and tea",
   "h": "<p>Around 1701 Isaac Newton also studied how bodies cool. He noticed the same thing as you: bodies much hotter than the air cool fastest.</p>"
  },
  {
   "t": "stiai",
   "titlu": "who invented the thermos flask?",
   "h": "<p>In 1892 the Scottish physicist James Dewar made a vessel with double walls and removed the air between them. He used it to keep very cold liquids. Today the same kind of vessel keeps our tea hot.</p>"
  },
  {
   "t": "stiai",
   "titlu": "why does a cat curl up?",
   "h": "<p>When a cat is cold, it curls up. That way a smaller part of its body touches the cold air and it cools more slowly. Penguins do the same by huddling together.</p>"
  },
  {
   "t": "sig",
   "titlu": "at home, near the cooker",
   "h": "<p>Turn pan handles towards the wall. Do not leave a mug of hot tea at the edge of the table, especially if you have a little brother or sister. Water can look calm and still be at 90 °C.</p>"
  },
  {
   "t": "acasa",
   "titlu": "mug or thermos?",
   "h": "<p class='nev'><b>You need:</b> an adult, warm water, a mug, a thermos flask, a kitchen thermometer.</p><ol><li>The adult pours the same warm water into the mug and into the flask.</li><li>Measure the temperature at the start and after 30 minutes.</li><li>By how many degrees did the water cool in each?</li></ol><p>Add a mug wrapped in a scarf. Does the scarf heat the water or only stop it from cooling quickly?</p>"
  },
  {
   "t": "dezl",
   "id": "4-3",
   "opt": [
    "In the first 4 minutes",
    "In the last 4 minutes",
    "By the same amount"
   ],
   "c": 0,
   "h": "At first the tea is much hotter than the air, so it gives away heat quickly. After a while the difference gets smaller and the cooling slows down. In the end the tea and the air reach <b>thermal equilibrium</b>."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>A hot body left in the air <b>cools down</b> to the temperature of the air.</p><p>Cooling is <b>fast at first</b> and then slower and slower.</p><p>The temperature graph of a cooling body <b>goes down</b>.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "tC",
    "T",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "temperature",
    "thermal contact",
    "thermal equilibrium",
    "value of a division",
    "cools down"
   ]
  },
  {
   "t": "insg",
   "id": "4-3",
   "nume": "Laboratory researcher"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "Where should the bulb of the thermometer be?",
   "opt": [
    "pressed against the bottom of the beaker",
    "in the water, about 1 cm above the bottom",
    "above the water, in the steam"
   ],
   "c": 1,
   "ex": "If it touches the bottom, the thermometer shows the temperature of the glass and may break."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Match the instrument with its use.",
   "st": [
    "the thermometer",
    "the stopwatch",
    "the stand"
   ],
   "dr": [
    "measures time",
    "holds the thermometer upright",
    "measures temperature"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "Each instrument has its own role in the experiment."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "Water left in the classroom cools down to 0 °C.",
   "c": false,
   "ex": "False. It cools only to the temperature of the air in the classroom."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "What does the temperature graph of cooling water look like?",
   "opt": [
    "it goes up all the time",
    "it is horizontal",
    "it goes down steeply, then more and more gently"
   ],
   "c": 2,
   "ex": "Cooling is fast at first and slow at the end."
  },
  {
   "id": "q5",
   "tip": "mult",
   "text": "What helps soup stay hot for longer?",
   "opt": [
    "a lid",
    "a thick towel around the pot",
    "blowing on it",
    "pouring it into flat plates"
   ],
   "c": [
    0,
    1
   ],
   "ex": "Blowing and flat plates cool it faster."
  },
  {
   "id": "q6",
   "tip": "af",
   "text": "You may stir the water with a glass thermometer.",
   "c": false,
   "ex": "False. The thin glass breaks easily."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "It is 20 °C in the classroom. Which water cools fastest?",
   "opt": [
    "water at 30 °C",
    "water at 50 °C",
    "water at 90 °C"
   ],
   "c": 2,
   "ex": "The difference from the air is the greatest: 90 − 20 = 70 °C."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "At the start the water was at 76&nbsp;°C and at the end at 41&nbsp;°C. By how many degrees did it cool?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 35
    }
   ],
   "indiciu": "Subtract the final temperature from the initial one.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 76&nbsp;°C; <i>t</i><sub>2</sub> = 41&nbsp;°C"
    ],
    "si": [
     "the difference is the same in °C and in K"
    ],
    "pasi": [
     "76 − 41 = 35&nbsp;°C"
    ],
    "r": "35 °C"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "You read the temperature every 2 minutes, from minute 0 to minute 20. How many readings do you make?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 11,
     "tol": 0.001
    }
   ],
   "indiciu": "Do not forget the reading at minute 0.",
   "rez": {
    "seDa": [
     "20&nbsp;min; step 2&nbsp;min"
    ],
    "si": [
     "20&nbsp;min = 1200&nbsp;s; 2&nbsp;min = 120&nbsp;s"
    ],
    "pasi": [
     "20 : 2 = 10 intervals",
     "10 + 1 = 11 readings, with the one at minute 0"
    ],
    "r": "11"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "In the first 4 minutes the water cooled from 80&nbsp;°C to 64&nbsp;°C. By how many degrees did it cool per minute, on average?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 4
    }
   ],
   "indiciu": "Divide the fall by the number of minutes.",
   "rez": {
    "seDa": [
     "80&nbsp;°C → 64&nbsp;°C in 4&nbsp;min"
    ],
    "si": [
     "we work in °C and minutes"
    ],
    "pasi": [
     "(80 − 64) : 4 = 16 : 4 = 4&nbsp;°C"
    ],
    "r": "4 °C per minute"
   }
  },
  {
   "id": "p4",
   "nivel": 3,
   "text": "Draw the cooling graph from the data in the table. Find how many times more the water cooled in the first 5 minutes than in the last 5 minutes.",
   "cer": [
    {
     "l": "k",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Work out both falls, then divide them.",
   "rez": {
    "seDa": [
     "the table of values"
    ],
    "si": [
     "the difference is the same in °C and in K"
    ],
    "pasi": [
     "First 5 min: 90 − 70 = 20&nbsp;°C",
     "Last 5 min: 45 − 40 = 5&nbsp;°C",
     "20 : 5 = 4"
    ],
    "r": "4 times"
   },
   "constr": {
    "xh": "Time, min",
    "yh": "Temperature, °C",
    "puncte": [
     [
      0,
      90
     ],
     [
      5,
      70
     ],
     [
      10,
      55
     ],
     [
      15,
      45
     ],
     [
      20,
      40
     ]
    ],
    "axe": {
     "x0": 0,
     "x1": 20,
     "dx": 5,
     "y0": 0,
     "y1": 100,
     "dy": 5,
     "H": 420,
     "xu": "min",
     "yu": "°C"
    }
   }
  }
 ]
};
T["4-4"] = {
 "intro": "Bridges get longer in summer, power lines sag, and a bottle of water forgotten in the freezer cracks. Today you will find out why all this happens and how water saves fish in winter.",
 "invata": [
  {
   "t": "mister",
   "id": "4-4",
   "q": "The metal lid of a jar will not come off. Grandma holds it under warm water for a moment, and off it comes! Why?",
   "opt": [
    "The warm water greases the lid like oil",
    "The heated lid gets bigger and no longer grips the jar",
    "The jar shrinks when it is heated"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-bila44",
   "foto": "img/t44-bila.webp",
   "alt": "Two identical devices: on the left the cold ball passes through the ring, on the right the heated ball stays on the ring",
   "cap": "The ball and the ring (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 34.5,
     "y": 63.5,
     "t": "The cold ball",
     "d": "It passes easily through the ring because it is slightly smaller.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 72.9,
     "y": 41.0,
     "t": "The heated ball",
     "d": "It was held in the flame of a spirit lamp. It has become bigger and no longer fits.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 59.5,
     "t": "The ring",
     "d": "It has stayed cold, so it is the same size as at the beginning.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "The ball that no longer fits",
   "h": "<p>The teacher passes the metal ball through the ring and then heats it over a spirit lamp. The ball no longer passes! After it cools, it passes again.</p><p>What has changed? Not the number of molecules. The molecules move faster and <b>move apart</b> slightly.</p>"
  },
  {
   "t": "def",
   "titlu": "Expansion and contraction",
   "h": "<p><b>Thermal expansion</b> is the increase in the size of a body when it is heated.</p><p><b>Thermal contraction</b> is the decrease in the size of a body when it is cooled.</p><p>Expansion depends on three things: by how many degrees the <b>temperature</b> changes, what <b>substance</b> the body is made of and what <b>state of matter</b> it is in.</p>"
  },
  {"t": "val", "titlu": "the wheel that tightens itself", "h": "<p>The museum in Hâncești keeps a cart wheel with nine spokes, more than a hundred years old. Two craftsmen made it together: the <b>wheelwright</b> worked the wood, and the <b>blacksmith</b> pulled the iron tyre over it. Among the blacksmiths in the north of the country were the <b>Ciocănari Roma</b> of Soroca, Edineț and Râșcani.</p><p>Today you are a blacksmith’s apprentice. The wheel measures 1000 mm across, and the tyre only 995 mm. The craftsman made it smaller <b>on purpose</b>. <b>How do you put it on the wheel without nails and without glue?</b></p>"},
  {"t": "fig", "id": "foto-sina44", "foto": "img/t44-sina.webp", "alt": "An iron tyre heating on embers in a blacksmith’s yard, a cart wheel, an anvil and a bucket of water", "cap": "The tyre is heated before it is put on the wheel (illustrative image). Hover over the numbers or tap them.", "pts": [{"x": 44.6, "y": 80.5, "t": "The heated tyre", "d": "Made of iron. When hot it <b>expands</b> and fits over the wheel.", "k": ["p0"]}, {"x": 24.5, "y": 32, "t": "The wooden wheel", "d": "It is slightly bigger than the cold tyre. It waits for the iron to heat up.", "k": ["p1"]}, {"x": 85.5, "y": 62, "t": "The bucket of water", "d": "It cools the tyre quickly, so that the wood does not burn.", "k": ["p2"]}, {"x": 74.5, "y": 26, "t": "The anvil", "d": "The blacksmith hammers and welds the tyre on it.", "k": ["p3"]}, {"x": 29, "y": 77, "t": "The embers", "d": "They heat the whole tyre at once, so that it expands the same everywhere.", "k": ["p4"]}]},
  {"t": "sim", "nume": "sina6"},
  {"t": "val", "titlu": "five millimetres that hold a cart together", "h": "<p>When heated, the tyre <b>expands</b> and slides over the wheel. Cooled with water, it <b>contracts</b> and squeezes the wood from all sides. The missing 5 mm do the job of nails and glue. In summer the wood dries out, the tyre gets loose, and the craftsman starts all over again.</p><p>This craft has almost disappeared. But the idea lives on: steel rings are still fitted in the same way on the wheels of some trains.</p><div class='et'><p><b>Write the museum label</b></p><p>The object and the craftsman: …</p><p>What iron does when hot and when cold: …</p><p>Who I learned this from: …</p></div><p>At home, at your grandparents’ or in a museum, look for an object held tight by a metal hoop: a wheel, a barrel, a wooden bucket. Find out who made it.</p><p><b>Careful!</b> Red-hot iron is only for the simulation or the craftsman’s workshop. In class we use the ball and ring, and the teacher handles the flame.</p>"},
  {
   "t": "p",
   "h": "<b>Solids.</b> All the dimensions of a solid body increase: its length, width and height. The change is small, but on a long bridge it adds up. Different metals expand by different amounts. We can see this with a <b>dial pyrometer</b>: the heated bars push the pointers."
  },
  {
   "t": "sim",
   "nume": "pirometru6"
  },
  {
   "t": "exemplu",
   "titlu": "Worked calculation: reading the dial of the pyrometer",
   "enunt": "On the dial of the pyrometer there are 5 divisions between 1&nbsp;mm and 2&nbsp;mm. The pointer of the aluminium bar has stopped 2 divisions after 2&nbsp;mm. By how much did the bar get longer?",
   "seDa": [
    "neighbouring numbers: 1&nbsp;mm and 2&nbsp;mm",
    "<i>n</i> = 5 divisions",
    "pointer: 2 divisions after 2&nbsp;mm"
   ],
   "si": [
    "1&nbsp;mm = 0.001&nbsp;m"
   ],
   "pasi": [
    "Value of a division: <i>l</i><sub>0</sub> = <span class=\"fr\"><i>2 − 1</i><i>5</i></span> = 0.2&nbsp;mm",
    "Elongation: Δ<i>l</i> = 2 + 2 · 0.2 = 2.4&nbsp;mm = 0.0024&nbsp;m",
    "Instrument error: <span class=\"fr\"><i><i>l</i><sub>0</sub></i><i>2</i></span> = 0.1&nbsp;mm"
   ],
   "r": "the bar got (2.4 ± 0.1) mm longer"
  },
  {
   "t": "fig",
   "id": "foto-rosturi44",
   "foto": "img/t44-rosturi.webp",
   "alt": "Two rows of steel teeth that fit into each other, set across the road on a bridge",
   "cap": "The expansion joint of a bridge (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 24.6,
     "y": 55.6,
     "t": "The steel teeth",
     "d": "They move closer in summer and apart in winter. Cars pass over smoothly.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 84.7,
     "t": "The gaps",
     "d": "They leave the bridge room to get longer. Without them it would bend and crack.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 84.1,
     "y": 39.7,
     "t": "The end of the bridge",
     "d": "On many metal bridges one end rests on rollers so that it can slide.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "fig",
   "id": "foto-fire44",
   "foto": "img/t44-fire.webp",
   "alt": "Two pylons over a sunflower field; the lines sag, and a dashed line shows how they are in winter",
   "cap": "Power lines in summer and in winter (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 41.7,
     "y": 54.0,
     "t": "In summer",
     "d": "The wires heat up, get longer and hang lower.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 41.7,
     "y": 31.1,
     "t": "In winter",
     "d": "They cool, get shorter and tighten. If they were fixed tight in summer, they would snap in winter.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 24.0,
     "y": 58.2,
     "t": "The pylon",
     "d": "Never climb pylons and never go near fallen wires!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Liquids</b> increase in volume, and their shape is that of the vessel. Different liquids expand by different amounts, usually more than glass. That is why the liquid in a <b>thermometer</b> rises when it is heated."
  },
  {
   "t": "sim",
   "nume": "balon6"
  },
  {
   "t": "exp",
   "titlu": "Gases expand the most",
   "h": "<p>A glass flask is closed with a stopper that has a bent tube through it. In the tube there is a drop of coloured water. Hold the flask in your palms: the drop runs towards the end of the tube!</p><p>Your hands heated the air, and the air expanded and pushed the drop. Experiments have shown that <b>different gases expand equally</b>.</p>"
  },
  {
   "t": "stop",
   "q": "Why are there gaps between the concrete slabs of a road?",
   "opt": [
    "to save concrete",
    "so that they have room to expand in summer",
    "so that water can drain away"
   ],
   "c": 1,
   "ex": "The gaps are filled with bitumen, which is soft and can be squeezed.",
   "indiciu": "Think of the teeth on the bridge."
  },
  {
   "t": "def",
   "titlu": "The thermal anomaly of water",
   "h": "<p>When cooled from 10 °C to <b>4 °C</b>, water contracts like any other body. Between 4 °C and 0 °C it does the opposite: <b>when cooled, it expands</b>.</p><p>That is why at 4 °C water takes up the least room, that is, it has <b>the greatest density</b>, and it sinks to the bottom.</p>"
  },
  {
   "t": "sim",
   "nume": "anomalie6"
  },
  {
   "t": "fig",
   "id": "foto-lac44",
   "foto": "img/t44-lac.webp",
   "alt": "A section through a frozen lake: snow, ice, then water with fish; the temperature rises from 0 to 4 degrees towards the bottom",
   "cap": "A lake in winter (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 74.4,
     "y": 49.2,
     "t": "The ice",
     "d": "It is lighter than water, so it floats. It shelters the water from the frost like a blanket.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 68.8,
     "t": "The water under the ice",
     "d": "It is at almost 0 °C. It is less dense than the water at the bottom and stays at the top.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 58.0,
     "y": 83.3,
     "t": "The fish",
     "d": "They stay at the bottom, where the water is at about 4 °C even in the hardest frost.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 59.5,
     "y": 25.1,
     "t": "Your safety",
     "d": "The ice looks thick but it can crack. Do not walk on frozen lakes!",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "the hidden part of an iceberg",
   "h": "<p>Ice is only slightly lighter than water. That is why almost nine tenths of an iceberg is under water and we see only the tip.</p>"
  },
  {
   "t": "fig",
   "id": "foto-sticla44",
   "foto": "img/t44-sticla.webp",
   "alt": "A cracked bottle full of ice, which is coming out through the neck, on a freezer shelf",
   "cap": "A bottle of water forgotten in the freezer (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 11.2,
     "t": "The ice comes out of the neck",
     "d": "When it freezes, water takes up almost 10 % more room.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 45.4,
     "y": 58.2,
     "t": "The cracked glass",
     "d": "The ice pushed the walls until they gave way. Water pipes crack in winter in the same way.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 64.0,
     "y": 88.6,
     "t": "The shards",
     "d": "Do not pick them up with your hands. Call an adult.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "water that splits rocks",
   "h": "<p>Water gets into cracks in rocks and in asphalt. In winter it freezes, expands and widens the crack. After many frosty nights the rock splits, and potholes appear in the road.</p>"
  },
  {
   "t": "sig",
   "titlu": "when bodies expand",
   "h": "<p>Do not put full bottles or fizzy drinks in the freezer: they may crack. Do not leave spray cans in the sun or near a fire: the gas in them expands and the can explodes. Do not pour boiling water into a cold jar.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where we meet expansion</b> <table class=\"tab\"><tr><th>Where</th><th>What we do and why</th></tr><tr><td>at the dentist's</td><td>we do not eat ice cream right after hot tea: the enamel expands and contracts suddenly and may crack</td></tr><tr><td>on the railway</td><td>gaps are left between the rails, or they are fixed very firmly, so that they do not buckle in summer</td></tr><tr><td>on hot-water pipes</td><td>loops are made, which bend a little when the pipe gets longer</td></tr><tr><td>in the kitchen</td><td>we do not pour boiling water into a cold thick glass: the inside expands first and the glass cracks</td></tr><tr><td>at the window</td><td>the pane is not fixed too tightly in a metal frame: in winter the frame contracts and would crack it</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: by how much does the bridge get longer?",
   "enunt": "A steel rod 1&nbsp;m long gets 1.2&nbsp;mm longer when heated by 100&nbsp;°C. By how much does a 50&nbsp;m steel bridge get longer if it warms up by 50&nbsp;°C from winter to summer?",
   "seDa": [
    "1&nbsp;m, 100&nbsp;°C → 1.2&nbsp;mm",
    "<i>l</i> = 50&nbsp;m",
    "heating by 50&nbsp;°C"
   ],
   "si": [
    "1.2&nbsp;mm = 0.0012&nbsp;m"
   ],
   "pasi": [
    "50&nbsp;°C is half of 100&nbsp;°C, so 1&nbsp;m gets longer by 0.0012&nbsp;m : 2 = 0.0006&nbsp;m.",
    "The bridge has 50 metres: 50 · 0.0006&nbsp;m = 0.03&nbsp;m = 3&nbsp;cm"
   ],
   "r": "by 3 cm; that is why it needs joints"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the bottle in the freezer",
   "enunt": "When water freezes its volume increases by about 9&nbsp;%. How much water at most can you put in a 1&nbsp;L bottle so that it does not crack in the freezer?",
   "seDa": [
    "<i>V</i> = 1&nbsp;L = 1000&nbsp;mL",
    "increase: 9&nbsp;%"
   ],
   "si": [
    "<i>V</i> = 0.001&nbsp;m³"
   ],
   "pasi": [
    "Let us check 900&nbsp;mL: 9&nbsp;% of 900 is 900 · 9 : 100 = 81&nbsp;mL.",
    "The ice takes up 900 + 81 = 981&nbsp;mL. It fits!",
    "With 950&nbsp;mL: 950 · 9 : 100 = 85.5&nbsp;mL, that is 1035.5&nbsp;mL. It does not fit."
   ],
   "r": "about 900 mL; always leave some empty room"
  },
  {
   "t": "acasa",
   "titlu": "the jumping coin",
   "h": "<p class='nev'><b>You need:</b> an empty glass bottle, a coin, a little water.</p><ol><li>Keep the empty bottle in the fridge for 10 minutes.</li><li>Wet the mouth of the bottle and put the coin on it.</li><li>Hold the bottle in your warm palms and wait a minute.</li></ol><p>The coin hops! Explain it using the words “air”, “heats up” and “expands”.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the tower that grows in summer",
   "h": "<p>The Eiffel Tower is made of iron and is over 300 metres tall. If it warms up by 40 °C, it gets about 14 cm taller, as long as a pencil! You can check it yourself in problem 5.</p>"
  },
  {
   "t": "dezl",
   "id": "4-4",
   "opt": [
    "The warm water greases the lid like oil",
    "The heated lid gets bigger and no longer grips the jar",
    "The jar shrinks when it is heated"
   ],
   "c": 1,
   "h": "The metal lid heats up and <b>expands</b>. Glass expands much less and heats up more slowly. The lid becomes slightly wider and comes off easily. Use warm water, not boiling water, so that the jar does not crack."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>Bodies <b>expand</b> when heated and <b>contract</b> when cooled.</p><p>Solids and liquids made of different substances expand by different amounts, while gases expand equally.</p><p><b>Water</b> is an exception: between 4 °C and 0 °C it expands when cooled. At <b>4 °C</b> it has the greatest density.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "l",
    "V",
    "tC",
    "T"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "thermal expansion",
    "thermal contraction",
    "dial pyrometer",
    "the greatest density"
   ]
  },
  {
   "t": "insg",
   "id": "4-4",
   "nume": "Bridge engineer"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "The increase in the size of a body when heated is called thermal ___ .",
   "ex": "The opposite phenomenon, on cooling, is contraction.",
   "c": [
    "expansion"
   ]
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "The heated ball no longer passes through the ring. What do you do to make it pass again?",
   "opt": [
    "heat it even more",
    "let it cool",
    "cool the ring"
   ],
   "c": 1,
   "ex": "When it cools the ball contracts and returns to its original size."
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Match the situation with the explanation.",
   "st": [
    "power lines hang lower in summer",
    "a bottle of water cracks in the freezer",
    "the liquid in a thermometer falls"
   ],
   "dr": [
    "water expands when it freezes",
    "the liquid contracts when cooled",
    "metal expands when heated"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "The first and third cases are ordinary; the second is due to the strangeness of water."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "Which 1 m bar gets longest when heated by the same amount?",
   "opt": [
    "the aluminium one",
    "the copper one",
    "the steel one"
   ],
   "c": 0,
   "ex": "For 100 °C: aluminium 2.4 mm, copper 1.7 mm, steel 1.2 mm."
  },
  {
   "id": "q5",
   "tip": "af",
   "text": "Different gases expand equally.",
   "c": true,
   "ex": "True. Experiments have shown this."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "At what temperature is water densest?",
   "opt": [
    "0 °C",
    "4 °C",
    "20 °C",
    "100 °C"
   ],
   "c": 1,
   "ex": "At 4 °C one kilogram of water takes up the smallest volume."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Why does a lake not freeze from the bottom up?",
   "opt": [
    "because water at 4 °C is the densest and stays at the bottom",
    "because the fish heat the water",
    "because the sun shines at the bottom"
   ],
   "c": 0,
   "ex": "Water colder than 4 °C is lighter, rises and freezes at the surface."
  },
  {
   "id": "q8",
   "tip": "mult",
   "text": "What does the expansion of a body depend on?",
   "opt": [
    "on the change in temperature",
    "on the substance",
    "on the colour of the body",
    "on the state of matter"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Colour does not change expansion."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "When a body expands, new molecules appear in it.",
   "c": false,
   "ex": "False. The number of molecules stays the same; they only move slightly apart."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "In summer a pane was fixed tightly in a metal frame. In winter it cracked. Why?",
   "opt": [
    "the frame contracted more than the pane",
    "the pane expanded in the cold",
    "the frame expanded"
   ],
   "c": 0,
   "ex": "Metal contracts more than glass and squeezed it too hard."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A 1&nbsp;m aluminium bar gets 2.4&nbsp;mm longer when heated by 100&nbsp;°C. By how much does a 3&nbsp;m bar get longer when heated in the same way?",
   "cer": [
    {
     "l": "Δl",
     "u": "mm",
     "v": 7.2
    }
   ],
   "indiciu": "Each metre gets longer by the same amount.",
   "rez": {
    "seDa": [
     "1&nbsp;m → 2.4&nbsp;mm; <i>l</i> = 3&nbsp;m"
    ],
    "si": [
     "2.4&nbsp;mm = 0.0024&nbsp;m"
    ],
    "pasi": [
     "3 · 0.0024&nbsp;m = 0.0072&nbsp;m = 7.2&nbsp;mm"
    ],
    "r": "7.2 mm"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Rods 1&nbsp;m long were heated by 100&nbsp;°C: the zinc one got 3.0&nbsp;mm longer and the steel one 1.2&nbsp;mm. How many times more did the zinc expand?",
   "cer": [
    {
     "l": "k",
     "u": "",
     "v": 2.5
    }
   ],
   "indiciu": "Divide the elongations.",
   "rez": {
    "seDa": [
     "3.0&nbsp;mm; 1.2&nbsp;mm"
    ],
    "si": [
     "0.003&nbsp;m; 0.0012&nbsp;m"
    ],
    "pasi": [
     "3.0 : 1.2 = 2.5"
    ],
    "r": "2.5 times"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A 25&nbsp;m steel rail warms up by 40&nbsp;°C in summer. One metre of steel gets 1.2&nbsp;mm longer per 100&nbsp;°C. What gap must be left between the rails?",
   "cer": [
    {
     "l": "Δl",
     "u": "mm",
     "v": 12
    }
   ],
   "indiciu": "First find by how much one metre gets longer for 1 °C.",
   "rez": {
    "seDa": [
     "<i>l</i> = 25&nbsp;m; heating by 40&nbsp;°C",
     "1&nbsp;m, 100&nbsp;°C → 1.2&nbsp;mm"
    ],
    "si": [
     "1.2&nbsp;mm = 0.0012&nbsp;m"
    ],
    "pasi": [
     "For 1&nbsp;°C: 0.0012 : 100 = 0.000&nbsp;012&nbsp;m",
     "One metre, for 40&nbsp;°C: 40 · 0.000&nbsp;012 = 0.000&nbsp;48&nbsp;m",
     "The whole rail: 25 · 0.000&nbsp;48 = 0.012&nbsp;m = 12&nbsp;mm"
    ],
    "r": "12 mm"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "You put a bottle with 500&nbsp;mL of water in the freezer. On freezing the volume increases by 9&nbsp;%. What is the volume of the ice?",
   "cer": [
    {
     "l": "V",
     "u": "mL",
     "v": 545,
     "tol": 0.005
    }
   ],
   "indiciu": "Work out 9 % of 500, then add.",
   "rez": {
    "seDa": [
     "<i>V</i><sub>1</sub> = 500&nbsp;mL; 9&nbsp;%"
    ],
    "si": [
     "<i>V</i><sub>1</sub> = 0.0005&nbsp;m³"
    ],
    "pasi": [
     "500 · 9 : 100 = 45&nbsp;mL",
     "500 + 45 = 545&nbsp;mL"
    ],
    "r": "545 mL"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "The Eiffel Tower is about 300&nbsp;m tall and made of iron. One metre of iron gets 1.2&nbsp;mm longer when heated by 100&nbsp;°C. By how many centimetres is it taller on a summer day 40&nbsp;°C warmer than a winter day?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 14.4,
     "tol": 0.03
    }
   ],
   "indiciu": "Work as in the problem with the rail.",
   "rez": {
    "seDa": [
     "<i>l</i> = 300&nbsp;m; heating by 40&nbsp;°C"
    ],
    "si": [
     "1.2&nbsp;mm = 0.0012&nbsp;m"
    ],
    "pasi": [
     "One metre, for 40&nbsp;°C: 0.0012 · 40 : 100 = 0.000&nbsp;48&nbsp;m",
     "The tower: 300 · 0.000&nbsp;48 = 0.144&nbsp;m = 14.4&nbsp;cm"
    ],
    "r": "about 14 cm"
   }
  }
 ]
};
T["4-5"] = {
 "intro": "You have learned what temperature is and how it is measured. Now you work in a team, like engineers and meteorologists: build a thermometer, draw a weather report and make a protection plan for heatwaves and frost.",
 "invata": [
  {
   "t": "mister",
   "id": "4-5",
   "q": "You have a bottle with some coloured water, a straw and modelling clay. The straw reaches into the water and the clay seals the neck. What does the water in the straw do when you hold the bottle in your palms?",
   "opt": [
    "It goes down",
    "It stays where it is",
    "It rises"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>What does STEAM mean?</b> It stands for science, technology, engineering, art and mathematics. The class splits into five teams and each team makes a product. In the end, together you have everything you need for a “Temperature Day” at school."
  },
  {
   "t": "fig",
   "id": "foto-echipe45",
   "foto": "img/t45-echipe.webp",
   "alt": "The hands of several pupils working with cardboard, scissors, glue, markers, a bottle and a thermometer",
   "cap": "Five teams at one table (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 32.7,
     "y": 17.2,
     "t": "S · Science",
     "d": "Team 1 makes the plan for protecting the body in heatwaves and in frost.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 55.1,
     "y": 56.9,
     "t": "T · Technology",
     "d": "Team 2 makes digital passports for thermometers.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 66.2,
     "y": 76.1,
     "t": "E · Engineering",
     "d": "Team 3 builds a thermometer from recyclable materials and invents its scale.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 78.1,
     "y": 27.1,
     "t": "A · Art",
     "d": "Team 4 draws and presents the weather report for the week.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 35.0,
     "y": 74.1,
     "t": "M · Mathematics",
     "d": "Team 5 measures, draws the chart and calculates the mean temperature.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "How do you know the project is a success?",
   "h": "<ol><li>You follow the safety rules.</li><li>You know the steps that lead to the product and can describe them.</li><li>You use the words of physics: temperature, thermometer, expansion, thermal equilibrium.</li><li>You draw a conclusion based on what you measured.</li><li>You help your team and listen to the others.</li></ol>"
  },
  {
   "t": "sig",
   "titlu": "before you start",
   "h": "<p>Hand over scissors with the handles first. Warm water for the experiments is at most 40 °C and an adult pours it. The medical thermometer is disinfected after each pupil. Do not use mercury thermometers: if one breaks, leave the room, open the window and call an adult at once, who will phone 112.</p>"
  },
  {
   "t": "exp",
   "titlu": "S · the protection plan",
   "h": "<p><b>Goal:</b> to show how we protect our body when it is very hot or very cold</p><p><b>Materials:</b> a computer with internet access, paper, markers</p><ol><li>Write down five situations in which we must know the temperature.</li><li>Look for advice on trustworthy websites, such as the weather service or the rescue service.</li><li>Split the plan in two: summer and winter. Write an explanation for each rule.</li><li>Present the plan to the class in 3 minutes.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-protectie45",
   "foto": "img/t45-protectie.webp",
   "alt": "On the left, on sand: a straw hat, sunglasses and a water bottle; on the right, on snow: a woollen hat, scarf and gloves",
   "cap": "What helps us in heat and in frost (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 17.9,
     "y": 39.7,
     "t": "The hat",
     "d": "It keeps your head in the shade. A light colour warms up less in the sun than a dark one.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 40.2,
     "y": 34.7,
     "t": "The sunglasses",
     "d": "They protect your eyes from strong light. They are useful in winter too, on snow.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 36.8,
     "y": 71.4,
     "t": "Water",
     "d": "Sweating cools the body, but the body loses water. Drink often, a little at a time, even if you are not thirsty.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 66.2,
     "y": 30.4,
     "t": "The woolly hat",
     "d": "There is air between the wool fibres, and heat passes through it with difficulty. Ears are among the first to freeze.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 85.6,
     "y": 43.7,
     "t": "The scarf",
     "d": "It covers your neck and slightly warms the air you breathe in.",
     "k": [
      "p4"
     ]
    },
    {
     "x": 64.0,
     "y": 68.8,
     "t": "The gloves",
     "d": "If they get wet, change them: wet things cool you much faster.",
     "k": [
      "p5"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "why several thin layers are better",
   "h": "<p>It is your body that keeps you warm, not the clothes. The clothes and the air between the layers only stop the heat from leaving. That is why two thin jumpers often keep you warmer than a thick one.</p>"
  },
  {
   "t": "sig",
   "titlu": "signs that you need help",
   "h": "<p>In a heatwave: headache, dizziness, feeling sick. Go into the shade, drink water and tell an adult. In frost: fingers that are white and numb. Go somewhere warm, do not rub them with snow, and call an adult. If someone faints, phone 112.</p>"
  },
  {
   "t": "exp",
   "titlu": "T · the thermometer passport",
   "h": "<p><b>Goal:</b> to make a digital passport for at least three thermometers</p><p><b>Materials:</b> several thermometers, a computer</p><ol><li>Take a photo of each thermometer.</li><li>Read the lowest and the highest temperature on the scale. Between them is the measuring range.</li><li>Calculate the value of a division and the instrument error.</li><li>Fill in the passport and present it.</li></ol>"
  },
  {
   "t": "p",
   "h": "<b>A completed passport</b> <table class=\"tab\"><tr><th>Entry</th><th>Room thermometer</th><th>Digital medical thermometer</th></tr><tr><td>What it is for</td><td>the air temperature at home</td><td>body temperature</td></tr><tr><td>How it works</td><td>coloured alcohol expands and rises in the tube</td><td>an electronic sensor; the number appears on the screen</td></tr><tr><td>Measuring range</td><td>from −20 °C to 50 °C</td><td>from 32 °C to 42 °C</td></tr><tr><td>Value of a division</td><td>(30 − 20) : 10 = 1 °C</td><td>the last digit shown: 0.1 °C</td></tr><tr><td>Instrument error</td><td>half a division: 0.5 °C</td><td>0.1 °C</td></tr><tr><td>Safety rule</td><td>do not put it in hot water: the tube will crack</td><td>disinfect it after every use</td></tr></table>"
  },
  {
   "t": "exp",
   "titlu": "E · the bottle thermometer",
   "h": "<p><b>Goal:</b> to build an instrument that shows temperature and to invent its scale</p><p><b>Materials:</b> a small plastic bottle, a clear straw, modelling clay, water coloured with juice or paint, a strip of card, sticky tape</p><ol><li>Draw a sketch and label the materials on it.</li><li>Fill the bottle about three quarters full. The straw must reach into the water but not touch the bottom.</li><li>Seal the neck well with clay so that no air escapes. Blow gently into the straw: the water rises above the clay.</li><li>Stick the card behind the straw. Mark the level in a warm room and in the fridge, next to a real thermometer.</li><li>Divide the distance between the marks into equal parts and give your degree a name.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-sticla45",
   "foto": "img/t45-sticla.webp",
   "alt": "A small plastic bottle with red liquid, a clear straw, modelling clay and a strip of card",
   "cap": "The thermometer made of recyclable materials (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.1,
     "y": 8.2,
     "t": "The straw",
     "d": "It is the tube of the thermometer. The thinner it is, the more clearly the liquid rises.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 47.8,
     "y": 22.2,
     "t": "The card",
     "d": "You draw the scale on it. It is still empty: you invent it!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.3,
     "y": 36.0,
     "t": "The column of liquid",
     "d": "It rises when it is warm and falls when it is cold.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.0,
     "y": 50.5,
     "t": "The modelling clay",
     "d": "It makes the bottle airtight. If air escapes, the thermometer stops working.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 45.2,
     "y": 62.4,
     "t": "The air in the bottle",
     "d": "It does the work! Air expands much more than water and pushes the water up the straw.",
     "k": [
      "p4"
     ]
    },
    {
     "x": 50.0,
     "y": 80.7,
     "t": "The coloured water",
     "d": "The colour makes it visible. Do not drink it, even if it looks like juice.",
     "k": [
      "p5"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "scara6"
  },
  {
   "t": "p",
   "h": "<b>How good is your thermometer?</b> It shows correctly whether it is warmer or colder, but it is not precise. The warmth of your hands, a draught or a change in air pressure also moves the column. That is why real thermometers are sealed at both ends."
  },
  {
   "t": "stiai",
   "titlu": "Galileo's thermometer",
   "h": "<p>More than 400 years ago Galileo Galilei made a device similar to yours: a tube in which air pushed water. It was called a thermoscope and had no scale, so it showed only “warmer” or “colder”.</p>"
  },
  {
   "t": "stop",
   "q": "On your scale ice water is at 0 Moon degrees and boiling water at 50 Moon degrees. How many degrees Celsius is one Moon degree?",
   "opt": [
    "0.5 °C",
    "1 °C",
    "2 °C"
   ],
   "c": 2,
   "ex": "Between the same points there are 100 degrees Celsius and 50 Moon degrees: 100 : 50 = 2.",
   "indiciu": "How many degrees Celsius are there between melting ice and boiling water?"
  },
  {
   "t": "exp",
   "titlu": "A · the weather report",
   "h": "<p><b>Goal:</b> to draw and present the weather for a week</p><p><b>Materials:</b> a large sheet of paper, markers</p><ol><li>Write down the outdoor temperature every day at the same time and in the same place, in the shade.</li><li>Choose a symbol for each kind of weather.</li><li>Use as many words from the chapter as you can: heating, cooling, temperature, freezing.</li><li>Present the report as on television, in 2 minutes.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-meteo45",
   "foto": "img/t45-meteo.webp",
   "alt": "A poster on a cork board with a sun, a cloud, a rain cloud and a snowflake; in the middle are the temperatures for seven days",
   "cap": "A weather report for a week in winter (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 31.2,
     "y": 31.1,
     "t": "Clear sky",
     "d": "In summer the sun warms the air. In winter clear nights are the coldest: the heat of the ground escapes to the sky.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 68.1,
     "y": 29.4,
     "t": "Cloudy",
     "d": "Clouds are tiny drops of water and ice crystals. At night they keep the warmth in, like a blanket.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.6,
     "y": 64.8,
     "t": "Rain",
     "d": "The air is above 0 °C, so the precipitation reaches the ground as water.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.0,
     "y": 68.1,
     "t": "Snow",
     "d": "The air is around 0 °C or colder. Watch out for ice on the ground, especially in the morning!",
     "k": [
      "p3"
     ]
    },
    {
     "x": 61.2,
     "y": 20.9,
     "t": "The temperatures",
     "d": "The warmest day is Thursday and the coldest is Sunday. The difference: 5 − (−4) = 9 °C.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "M · the mean temperature",
   "h": "<p><b>Goal:</b> to measure, draw the chart and calculate the mean</p><p><b>Materials:</b> a digital medical thermometer, disinfectant, a ruler, an A4 sheet, a marker</p><ol><li>Measure the temperature of each team member who agrees. Write “pupil 1”, “pupil 2”, without names.</li><li>Put the values in a table and draw a bar chart.</li><li>Calculate the mean: add up all the temperatures and divide the sum by how many there are.</li><li>Compare the mean with each value and draw a conclusion.</li></ol>"
  },
  {
   "t": "def",
   "titlu": "The mean temperature",
   "h": "<p>The <b>mean temperature</b> is the sum of the temperatures divided by how many there are, <i>n</i>.</p><div class='formula'><span><i>t</i><sub>mean</sub> = <span class=\"fr\"><i><i>t</i><sub>1</sub> + <i>t</i><sub>2</sub> + … + <i>t</i><sub>n</sub></i><i><i>n</i></i></span></span></div><p>Meteorologists calculate the mean temperature of a day or a month in this way.</p>"
  },
  {"t": "val", "titlu": "the house that stays cool", "h": "<p>Our grandparents built with what they had nearby: clay, straw, reeds. From clay mixed with straw they made <b>lampaci</b>, bricks dried in the sun. The walls were raised at a <b>clacă</b>: relatives and neighbours came to help, and then you went to help them. Old people say that such a house is cool in summer.</p><p>Today you are an apprentice at a clacă. <b>Can we check with a thermometer what old people say?</b></p>"},
  {"t": "fig", "id": "foto-casa45", "foto": "img/t45-casa.webp", "alt": "Two model houses on a school desk: one of clay with a straw roof, the other of cardboard, each with a thermometer", "cap": "Two models of the same size, made of different materials (illustrative image). Hover over the numbers or tap them.", "pts": [{"x": 25, "y": 40, "t": "The straw roof", "d": "There is air between the straws, so the Sun’s heat passes with difficulty.", "k": ["p0"]}, {"x": 31.6, "y": 64, "t": "The clay wall", "d": "Thick: it heats up slowly and cools down slowly.", "k": ["p1"]}, {"x": 58, "y": 64.5, "t": "The cardboard wall", "d": "Thin: the air inside heats up quickly.", "k": ["p2"]}, {"x": 70, "y": 24, "t": "The thermometer", "d": "It measures the air inside the model. Read both houses at the same moment.", "k": ["p3"]}, {"x": 38.3, "y": 83.5, "t": "Lampaci", "d": "Bricks of clay and straw, dried in the sun.", "k": ["p4"]}, {"x": 51, "y": 86, "t": "Kneaded clay", "d": "It is mixed at a clacă, together with relatives and neighbours.", "k": ["p5"]}]},
  {"t": "sim", "nume": "casa6"},
  {"t": "exp", "titlu": "Challenge · testing our grandparents’ house", "h": "<p><b>Aim:</b> to check in which model the temperature changes less</p><p><b>Materials:</b> two identical cardboard boxes, clay, finely cut straw, two thermometers, a clock</p><ol><li>Knead the clay with straw and a little water. Cover one box with a layer two fingers thick and let it dry for a few days.</li><li>Put a thermometer in each model and close both in the same way.</li><li>Place the models in the sun. Write down both temperatures every 5 minutes, for 20 minutes.</li><li>Move them into the shade and measure for another 20 minutes.</li><li>For each model, find the highest temperature, the lowest, the difference between them and the mean temperature.</li></ol><p><b>Product:</b> the model, the table and a poster with your conclusion.</p>"},
  {"t": "val", "titlu": "the clacă and the thick wall", "h": "<p>Thick clay heats up slowly and cools down slowly. That is why the midday heat gets inside late and weakened. Notice in the simulation: the mean temperature for the day is the same in both houses, but one is pleasant and the other is not. <b>A mean value does not tell the whole story.</b></p><div class='et'><p><b>Write the museum label</b></p><p>The house and its material: …</p><p>What the two thermometers showed: …</p><p>Who helped to build it: …</p></div><p>Ask at home who built your grandparents’ house and who came to the clacă. Stick the labels from the five lessons on a classroom wall: the carpet, the oven, the pot, the wheel and the house. You have opened the <b>Museum of our grandparents’ physics</b>.</p>"},
  {
   "t": "sim",
   "nume": "medie6"
  },
  {
   "t": "stiai",
   "titlu": "your temperature changes during the day",
   "h": "<p>Early in the morning your body is at its coolest, and by the evening it has warmed up by about half a degree. That is why doctors ask what time you took your temperature.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: who needs the exact temperature</b> <table class=\"tab\"><tr><th>Where</th><th>Which temperature and why</th></tr><tr><td>in the fridge at home</td><td>about 4 °C: food spoils more slowly and water does not freeze</td></tr><tr><td>in the freezer</td><td>−18 °C: food keeps for months</td></tr><tr><td>at the pharmacy</td><td>vaccines are kept between 2 °C and 8 °C; otherwise they stop working</td></tr><tr><td>in an egg incubator</td><td>about 37.5 °C: as under a hen</td></tr><tr><td>in the oven</td><td>about 180 °C for a cake: hotter burns it, colder and it does not rise</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the mean of the week",
   "enunt": "In the weather report the temperatures are −2, 0, 3, 5, 4, 1 and −4&nbsp;°C. Find the mean temperature of the week and express it in kelvins.",
   "seDa": [
    "−2; 0; 3; 5; 4; 1; −4&nbsp;°C",
    "<i>n</i> = 7"
   ],
   "si": [
    "<i>T</i> = ? K"
   ],
   "pasi": [
    "We add the temperatures above 0: 3 + 5 + 4 + 1 = 13. Below 0 there are −2 and −4, that is −6.",
    "The sum is 13 − 6 = 7&nbsp;°C.",
    "The mean: 7 : 7 = 1&nbsp;°C.",
    "<i>T</i> = 1 + 273.15 = 274.15&nbsp;K"
   ],
   "r": "1&nbsp;°C, that is 274.15&nbsp;K"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: invented degrees",
   "enunt": "Your team has decided: at 0&nbsp;°C the scale shows 10 Moon degrees and at 100&nbsp;°C it shows 60 Moon degrees. What does the scale show at 30&nbsp;°C?",
   "seDa": [
    "0&nbsp;°C → 10; 100&nbsp;°C → 60",
    "<i>t</i> = 30&nbsp;°C"
   ],
   "si": [
    "we work in °C"
   ],
   "pasi": [
    "For 100&nbsp;°C there are 60 − 10 = 50 Moon degrees.",
    "One degree Celsius equals 50 : 100 = 0.5 Moon degrees.",
    "At 30&nbsp;°C: 10 + 30 · 0.5 = 25 Moon degrees."
   ],
   "r": "25 Moon degrees"
  },
  {
   "t": "sim",
   "nume": "emotii6"
  },
  {
   "t": "acasa",
   "titlu": "a temperature map of your home",
   "h": "<p class='nev'><b>You need:</b> a room thermometer, a sheet of paper, coloured pencils.</p><ol><li>Draw a plan of your home.</li><li>Leave the thermometer for 10 minutes in each room: near the window, on the floor, on a low cupboard.</li><li>Write the temperatures on the plan and colour it: red where it is warm, blue where it is cold.</li></ol><p>Where is it warmest, and why? How could you lose less heat?</p>"
  },
  {
   "t": "dezl",
   "id": "4-5",
   "opt": [
    "It goes down",
    "It stays where it is",
    "It rises"
   ],
   "c": 2,
   "h": "Your palms heat the air in the bottle. The air <b>expands</b> but cannot get out past the clay, so it pushes on the water, which <b>rises up the straw</b>. When you take your hands away, the air cools and contracts, and the water goes down."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>A thermometer needs two <b>reference points</b> and a scale with equal divisions.</p><p>The <b>mean temperature</b> is the sum of the temperatures divided by how many there are.</p><p>In a heatwave: shade, water, a hat. In frost: thin dry layers, a woolly hat and gloves.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "tC",
    "T",
    "V",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "thermometer",
    "mean temperature",
    "instrument error",
    "reference points"
   ]
  },
  {
   "t": "insg",
   "id": "4-5",
   "nume": "Thermometer inventor"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Match the team with its product.",
   "st": [
    "S · Science",
    "T · Technology",
    "E · Engineering",
    "M · Mathematics"
   ],
   "dr": [
    "the bottle thermometer",
    "the chart and the mean",
    "the protection plan",
    "the thermometer passport"
   ],
   "c": [
    2,
    3,
    0,
    1
   ],
   "ex": "Team A, art, draws the weather report."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "What pushes the water up the straw of the bottle thermometer?",
   "opt": [
    "the modelling clay",
    "the air in the bottle, which expands",
    "the weight of the straw"
   ],
   "c": 1,
   "ex": "With the same heating, air expands much more than water."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "If the clay does not seal the bottle well, the thermometer works just the same.",
   "c": false,
   "ex": "False. The air escapes past the clay and no longer pushes the water."
  },
  {
   "id": "q4",
   "tip": "mult",
   "text": "What do you do in a heatwave?",
   "opt": [
    "drink water often",
    "play football at 2 p.m.",
    "stay in the shade",
    "wear a light-coloured hat"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Between 11 a.m. and 5 p.m. the sun is strongest, so football is for the morning or the evening."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Why do two thin jumpers keep you warm?",
   "opt": [
    "they produce heat",
    "there is air between them, and heat passes through it with difficulty",
    "they are heavier"
   ],
   "c": 1,
   "ex": "The heat comes from your body; the air between the layers keeps it close."
  },
  {
   "id": "q6",
   "tip": "comp",
   "text": "The sum of the temperatures divided by how many there are is the ___ temperature.",
   "ex": "Your average mark is calculated in the same way.",
   "c": [
    "mean",
    "average"
   ]
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Where do you put the thermometer to measure the outdoor air temperature correctly?",
   "opt": [
    "in the sun",
    "against the wall of the house",
    "in the shade, away from the wall"
   ],
   "c": 2,
   "ex": "In the sun the thermometer itself heats up, and the wall is warmer than the air."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "On a thermometer scale there are 10 divisions between 30 and 40. What instrument error do you write in the passport?",
   "opt": [
    "0.5 °C",
    "1 °C",
    "10 °C"
   ],
   "c": 0,
   "ex": "One division is (40 − 30) : 10 = 1 °C, and the error is half of it."
  },
  {
   "id": "q9",
   "tip": "mult",
   "text": "Where is a thermometer a must?",
   "opt": [
    "at the pharmacy, next to the vaccines",
    "in an egg incubator",
    "in a school bag",
    "in a refrigerated wagon"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "There, a mistake of a few degrees spoils everything."
  },
  {
   "id": "q10",
   "tip": "af",
   "text": "In frost, white numb fingers should be rubbed with snow.",
   "c": false,
   "ex": "False. The snow cools them even more. Go somewhere warm and call an adult."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "What was missing from Galileo's thermoscope?",
   "opt": [
    "air",
    "a scale",
    "a tube"
   ],
   "c": 1,
   "ex": "Without a scale you see only “warmer” or “colder”, not by how much."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Four pupils have temperatures of 36.4, 36.6, 36.8 and 36.6&nbsp;°C. Find the mean temperature.",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 36.6,
     "tol": 0.001
    }
   ],
   "indiciu": "Add the four values and divide by 4.",
   "rez": {
    "seDa": [
     "36.4; 36.6; 36.8; 36.6&nbsp;°C",
     "<i>n</i> = 4"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "the sum: 146.4&nbsp;°C",
     "146.4 : 4 = 36.6&nbsp;°C"
    ],
    "r": "36.6&nbsp;°C"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "It is −7&nbsp;°C in Chișinău and 21&nbsp;°C in the classroom. By how many degrees is the classroom warmer?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 28
    }
   ],
   "indiciu": "Count up to 0, then above 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −7&nbsp;°C",
     "<i>t</i><sub>2</sub> = 21&nbsp;°C"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "7 + 21 = 28"
    ],
    "r": "28&nbsp;°C"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "During a week in February these were measured: −3, −1, 0, 2, 4, 3 and 2&nbsp;°C. Find the mean temperature and express it in kelvins.",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 1
    },
    {
     "l": "T",
     "u": "K",
     "v": 274.15,
     "tol": 0.0015
    }
   ],
   "indiciu": "Add the values above 0 and those below 0 separately.",
   "rez": {
    "seDa": [
     "<i>n</i> = 7"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "2 + 4 + 3 + 2 = 11; 3 + 1 = 4",
     "11 − 4 = 7; 7 : 7 = 1&nbsp;°C",
     "<i>T</i> = 1 + 273.15 = 274.15&nbsp;K"
    ],
    "r": "1&nbsp;°C; 274.15&nbsp;K"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "On a scale invented by a team, 0&nbsp;°C is marked 20 and 100&nbsp;°C is marked 220. Which number is next to a temperature of 25&nbsp;°C?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 70
    }
   ],
   "indiciu": "First find how many invented degrees equal 1&nbsp;°C.",
   "rez": {
    "seDa": [
     "0&nbsp;°C → 20",
     "100&nbsp;°C → 220"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "(220 − 20) : 100 = 2",
     "20 + 25 · 2 = 70"
    ],
    "r": "70"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "On another scale, 0&nbsp;°C is marked 10 and 100&nbsp;°C is marked 60. The scale shows 28. How many degrees Celsius is it really?",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 36
    }
   ],
   "indiciu": "How many invented degrees are there above 10? How many degrees Celsius is each one?",
   "rez": {
    "seDa": [
     "0&nbsp;°C → 10; 100&nbsp;°C → 60",
     "28 → ?"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "one invented degree: 100 : (60 − 10) = 2&nbsp;°C",
     "(28 − 10) · 2 = 36&nbsp;°C"
    ],
    "r": "36&nbsp;°C"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "The weather team measured the air temperature five times in one day. Draw the graph, then find the mean temperature and the difference between the highest and the lowest value.",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 14.4,
     "tol": 0.005
    },
    {
     "l": "Δt",
     "u": "°C",
     "v": 12
    }
   ],
   "indiciu": "The mean: the sum of the five values divided by 5.",
   "rez": {
    "seDa": [
     "8; 12; 18; 20; 14&nbsp;°C",
     "<i>n</i> = 5"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "8 + 12 + 18 + 20 + 14 = 72",
     "72 : 5 = 14.4&nbsp;°C",
     "20 − 8 = 12&nbsp;°C"
    ],
    "r": "14.4&nbsp;°C; 12&nbsp;°C"
   },
   "constr": {
    "xh": "Hour",
    "yh": "Temperature, °C",
    "puncte": [
     [
      6,
      8
     ],
     [
      9,
      12
     ],
     [
      12,
      18
     ],
     [
      15,
      20
     ],
     [
      18,
      14
     ]
    ],
    "axe": {
     "x0": 6,
     "x1": 18,
     "dx": 3,
     "y0": 0,
     "y1": 24,
     "dy": 2,
     "H": 420,
     "xu": "h",
     "yu": "°C"
    }
   }
  }
 ]
};
P["c4-rezumat"] = {
 "tip": "rezumat",
 "muzeu": {"intro": "Five lessons, five crafts. Choose an exhibit, name the physical phenomenon hidden in it and fill in its label. At the end add a sixth exhibit: one from your own family.", "fen": ["Diffusion", "Thermal state, judged by a sign", "Cooling in air until thermal equilibrium", "Thermal expansion and contraction", "The change of temperature during a day and its mean"], "exp": [{"n": "The carpet", "loc": "Clișova Nouă, Orhei district", "tema": "4-1", "foto": "img/t41-lana-foto.webp", "bg": "190% 54% 0%", "intr": "The folk craftswoman Ecaterina Popescu dyes wool with plants. The same onion skins give different shades.", "ok": "The dye molecules get in among those of the wool. In hot water they move faster, so the colour is brighter.", "nu": "Think about what the dye molecules do in the pot.", "c": 0, "f": ["The colour and the plant", "What the molecules did in the pot", "Who I learned this from"]}, {"n": "The oven", "loc": "Zârnești, Cahul district", "tema": "4-2", "foto": "img/t42-cuptor.webp", "bg": "190% 21% 62%", "intr": "The Cebotariov family baked bread without a thermometer. A handful of flour told them whether the hearth was ready.", "ok": "The flour shows too hot, just right or too cold. Only a thermometer tells how many degrees there are.", "nu": "The test gives no number. What do we still find out about the hearth?", "c": 1, "f": ["The test and what it shows", "What more a thermometer tells us", "Who I learned this from"]}, {"n": "The field pot", "loc": "Our villages, at hoeing time", "tema": "4-3", "foto": "img/t43-oala.webp", "bg": "205% 85% 62%", "intr": "Food was carried to the field in clay pots. A well-wrapped pot stayed warm for longer.", "ok": "The pot gives heat to the air until the temperatures become equal. Wool does not heat; it slows down the cooling.", "nu": "What happens to the warm food by noon?", "c": 2, "f": ["The object and what it is made of", "What the two graphs show", "Who I learned this from"]}, {"n": "The cart wheel", "loc": "The museum in Hâncești", "tema": "4-4", "foto": "img/t44-sina.webp", "bg": "190% 6% 22%", "intr": "The wheelwright and the blacksmith made it together. The iron tyre was slightly smaller than the wheel.", "ok": "When heated, the tyre expands and fits over the wheel. When cooled, it contracts and squeezes the wood.", "nu": "What changes in the tyre when you heat it?", "c": 3, "f": ["The object and the craftsman", "What iron does when hot and when cold", "Who I learned this from"]}, {"n": "The clay house", "loc": "Built at a clacă, with relatives and neighbours", "tema": "4-5", "foto": "img/t45-casa.webp", "bg": "190% 14% 52%", "intr": "Thick walls of clay and straw, a roof of reeds or straw. Old people say it stays cool in summer.", "ok": "In the clay house the temperature changes little from day to night. The mean can be the same as in the cardboard house, but the differences are much smaller.", "nu": "What did you compare with the thermometer in the two models?", "c": 4, "f": ["The house and its material", "What the two thermometers showed", "Who helped to build it"]}], "fam": {"n": "My family’s exhibit", "intr": "An object, a recipe or a custom from home in which you recognised physics. Any exhibit is good, whether it comes from a Moldovan, Gagauz, Ukrainian, Bulgarian or Roma home.", "f": ["The name of the object or custom", "What it was used for", "What physics explains", "Who I learned this from"]}},
 "cap": "c4",
 "titlu": "Review: Thermal phenomena",
 "sinteza": "<div class='sinteza'><div class='rd'><a class='nd c' href='#tema-4-1'><b>A BODY IS HOT OR COLD</b></a><i class='sg'>shows</i><a class='nd a' href='#tema-4-1'><b>THERMAL STATE</b><span>how fast the molecules move</span></a><i class='sg'>described by</i><a class='nd a' href='#tema-4-2'><b>TEMPERATURE</b><span>measured with a thermometer</span></a></div><div class='rd'><a class='nd b' href='#tema-4-2'><b>THERMAL CONTACT</b><span>heat passes from the hot body to the cold one</span></a><i class='sg'>leads to</i><a class='nd b' href='#tema-4-3'><b>THERMAL EQUILIBRIUM</b><span>the bodies reach the same temperature</span></a></div><div class='rd'><a class='nd d' href='#tema-4-2'><b>CELSIUS</b><span>0 °C: ice melts; 100 °C: water boils</span></a><a class='nd d' href='#tema-4-2'><b>KELVIN (SI)</b><span>T = t + 273.15</span></a><a class='nd d' href='#tema-4-2'><b>FAHRENHEIT</b><span>32 °F and 212 °F, used in the USA</span></a></div><div class='rd'><a class='nd c' href='#tema-4-4'><b>EXPANSION AND CONTRACTION</b></a><i class='sg'></i><a class='nd e' href='#tema-4-4'><b>SOLIDS</b><span>a little, differently</span></a><a class='nd e' href='#tema-4-4'><b>LIQUIDS</b><span>more, differently</span></a><a class='nd e' href='#tema-4-4'><b>GASES</b><span>the most, all alike</span></a></div></div>",
 "reflectie": true,
 "cartonase": [
  [
   "The molecule and the atom",
   "A molecule is the smallest particle of a substance that keeps its properties. It is made of atoms."
  ],
  [
   "Simple and compound substances",
   "Simple: atoms of one kind (oxygen). Compound: different atoms (water)."
  ],
  [
   "Diffusion",
   "The passing of the molecules of one substance in between those of another. It is faster when warm."
  ],
  [
   "Thermal state",
   "It shows how hot a body is, that is, how fast its molecules move."
  ],
  [
   "Temperature",
   "The physical quantity that shows how hot a body is. It is measured with a thermometer."
  ],
  [
   "Thermal contact and equilibrium",
   "Heat passes from the hot body to the cold one until the temperatures are equal."
  ],
  [
   "The Celsius scale",
   "0 °C: ice melts. 100 °C: water boils. There are 100 divisions between them."
  ],
  [
   "The kelvin",
   "0 °C = 273.15 K"
  ],
  [
   "Value of a division",
   "Take two neighbouring numbers on the scale, subtract them and divide by the number of divisions between them."
  ],
  [
   "Thermal expansion",
   "The increase in the size of a body when heated. Gases expand the most, and all alike."
  ],
  [
   "Thermal contraction",
   "The decrease in the size of a body when cooled."
  ],
  [
   "The anomaly of water",
   "Between 4 °C and 0 °C water expands when cooled. At 4 °C it is densest and stays at the bottom of the lake."
  ]
 ],
 "formule": [
  [
   "Absolute temperature",
   "<i>T</i> = <i>t</i> + 273.15",
   "K"
  ],
  [
   "Value of a division",
   "<i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span>",
   "°C"
  ],
  [
   "Instrument error",
   "Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span>",
   "°C"
  ],
  [
   "Mean temperature",
   "<i>t</i><sub>mean</sub> = <span class=\"fr\"><i><i>t</i><sub>1</sub> + … + <i>t</i><sub>n</sub></i><i><i>n</i></i></span>",
   "°C"
  ]
 ],
 "obiective": [
  "I can explain what substances are made of and why they mix by themselves.",
  "I can say which body gives away heat and which receives it.",
  "I can read a thermometer correctly and find the value of a division.",
  "I can convert degrees Celsius into kelvins and back.",
  "I can measure the temperature of a cooling body and draw the graph.",
  "I can explain expansion and contraction and give examples from life.",
  "I can explain why lakes freeze from the top.",
  "I can calculate the mean temperature.",
  "I know how to protect myself in heatwaves and in frost."
 ],
 "exemple": [
  {
   "niv": "usor",
   "text": "Alcohol boils at 78&nbsp;°C. Express the temperature in kelvins.",
   "rez": {
    "seDa": [
     "<i>t</i> = 78&nbsp;°C"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "<i>T</i> = 78 + 273.15 = 351.15&nbsp;K"
    ],
    "r": "351.15&nbsp;K"
   }
  },
  {
   "niv": "usor",
   "text": "It was −6&nbsp;°C in the morning and 5&nbsp;°C at noon. By how many degrees did the air warm up?",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −6&nbsp;°C",
     "<i>t</i><sub>2</sub> = 5&nbsp;°C"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "6 + 5 = 11&nbsp;°C"
    ],
    "r": "11&nbsp;°C"
   }
  },
  {
   "niv": "mediu",
   "text": "On a thermometer there are 10 divisions between 40 and 60. The liquid has stopped 3 divisions above 40. Find the value of a division, the temperature and the instrument error.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>a</sub> = 40&nbsp;°C; <i>t</i><sub>b</sub> = 60&nbsp;°C",
     "<i>n</i> = 10"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "<i>t</i><sub>0</sub> = <span class=\"fr\"><i>60 − 40</i><i>10</i></span> = 2&nbsp;°C",
     "<i>t</i> = 40 + 3 · 2 = 46&nbsp;°C",
     "Δ<i>t</i> = <span class=\"fr\"><i>2</i><i>2</i></span> = 1&nbsp;°C"
    ],
    "r": "<i>t</i> = (46 ± 1)&nbsp;°C"
   }
  },
  {
   "niv": "mediu",
   "text": "The water in a kettle warmed from 20&nbsp;°C to 80&nbsp;°C in 4 minutes. By how many degrees did it warm per minute, on average?",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 20&nbsp;°C; <i>t</i><sub>2</sub> = 80&nbsp;°C",
     "4 min"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "80 − 20 = 60&nbsp;°C",
     "60 : 4 = 15&nbsp;°C"
    ],
    "r": "15&nbsp;°C per minute"
   }
  },
  {
   "niv": "avansat",
   "text": "One metre of steel rail heated by 100&nbsp;°C gets 1.2&nbsp;mm longer. By how much does a 25&nbsp;m rail get longer when heated by 50&nbsp;°C?",
   "rez": {
    "seDa": [
     "1&nbsp;m, 100&nbsp;°C → 1.2&nbsp;mm",
     "<i>l</i> = 25&nbsp;m; 50&nbsp;°C"
    ],
    "si": [
     "1.2&nbsp;mm = 0.0012&nbsp;m"
    ],
    "pasi": [
     "1&nbsp;m heated by 50&nbsp;°C: 0.0012 : 2 = 0.0006&nbsp;m",
     "25 · 0.0006 = 0.015&nbsp;m = 1.5&nbsp;cm"
    ],
    "r": "by 1.5&nbsp;cm"
   }
  },
  {
   "niv": "avansat",
   "text": "The mean of five days is 2&nbsp;°C. On the first four days it was 1, 3, 4 and −1&nbsp;°C. What was the temperature on the fifth day?",
   "rez": {
    "seDa": [
     "1; 3; 4; −1&nbsp;°C",
     "mean: 2&nbsp;°C; <i>n</i> = 5"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "sum of the five days: 2 · 5 = 10",
     "sum of the first four: 1 + 3 + 4 − 1 = 7",
     "10 − 7 = 3&nbsp;°C"
    ],
    "r": "3&nbsp;°C"
   }
  }
 ]
};
P["c4-evaluare"] = {
 "tip": "evaluare",
 "cap": "c4",
 "titlu": "Test: Thermal phenomena",
 "timp": 45,
 "itemi": [
  {
   "id": "e1",
   "pct": 3,
   "tip": "multicomp",
   "text": "Complete the sentences so that they are true.",
   "rand": [
    {
     "text": "The passing of the molecules of one substance in between those of another is called ___ .",
     "c": [
      "diffusion"
     ]
    },
    {
     "text": "Temperature is measured with a ___ .",
     "c": [
      "thermometer"
     ]
    },
    {
     "text": "The decrease in the size of a body when cooled is called thermal ___ .",
     "c": [
      "contraction"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "pct": 4,
   "tip": "pot",
   "text": "Match the temperatures in kelvins with those in degrees Celsius.",
   "st": [
    "273.15 K",
    "373.15 K",
    "293.15 K",
    "310.15 K"
   ],
   "dr": [
    "20 °C",
    "37 °C",
    "−20 °C",
    "100 °C",
    "0 °C"
   ],
   "c": [
    4,
    3,
    0,
    1
   ]
  },
  {
   "id": "e3",
   "pct": 4,
   "tip": "multiaf",
   "text": "Decide whether the statements are true (T) or false (F).",
   "rand": [
    {
     "text": "Water is densest at 4 °C.",
     "c": true
    },
    {
     "text": "Different gases expand differently.",
     "c": false
    },
    {
     "text": "Simple substances are made of atoms of the same kind.",
     "c": true
    },
    {
     "text": "Heat passes by itself from the cold body to the hot one.",
     "c": false
    }
   ]
  },
  {
   "id": "e4",
   "pct": 3,
   "tip": "prob",
   "text": "It is +21&nbsp;°C in the room and the outdoor thermometer shows −6&nbsp;°C. By how much do the two temperatures differ?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 27,
     "p": 3
    }
   ],
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 21&nbsp;°C",
     "<i>t</i><sub>2</sub> = −6&nbsp;°C"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "21 − (−6) = 21 + 6 = 27&nbsp;°C"
    ],
    "r": "27&nbsp;°C"
   }
  },
  {
   "id": "e5",
   "pct": 4,
   "tip": "prob",
   "text": "On a thermometer scale there are 10 divisions between 20 and 40. The liquid has stopped 7 divisions above 20. Find the value of a division, the temperature and the instrument error.",
   "cer": [
    {
     "l": "<i>t</i><sub>0</sub>",
     "u": "°C",
     "v": 2,
     "p": 1
    },
    {
     "l": "<i>t</i>",
     "u": "°C",
     "v": 34,
     "p": 2
    },
    {
     "l": "Δ<i>t</i>",
     "u": "°C",
     "v": 1,
     "p": 1
    }
   ],
   "rez": {
    "seDa": [
     "<i>t</i><sub>a</sub> = 20&nbsp;°C; <i>t</i><sub>b</sub> = 40&nbsp;°C",
     "<i>n</i> = 10"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "<i>t</i><sub>0</sub> = <span class=\"fr\"><i>40 − 20</i><i>10</i></span> = 2&nbsp;°C",
     "<i>t</i> = 20 + 7 · 2 = 34&nbsp;°C",
     "Δ<i>t</i> = <span class=\"fr\"><i>2</i><i>2</i></span> = 1&nbsp;°C"
    ],
    "r": "<i>t</i> = (34 ± 1)&nbsp;°C"
   }
  },
  {
   "id": "e6",
   "pct": 4,
   "tip": "prob",
   "text": "The water in a beaker was heated and then left to cool:<div class=\"scroll\"><table class=\"tab\"><tr><th>Time, min</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td></tr><tr><th>Temperature, °C</th><td>20</td><td>40</td><td>60</td><td>80</td><td>80</td><td>70</td><td>60</td></tr></table></div>By how many degrees did it warm in the first 6 minutes? By how many degrees per minute did it warm? By how many degrees per minute did it cool between minutes 8 and 12?",
   "cer": [
    {
     "l": "warming",
     "u": "°C",
     "v": 60,
     "p": 1
    },
    {
     "l": "warming per minute",
     "u": "°C",
     "v": 10,
     "p": 1.5
    },
    {
     "l": "cooling per minute",
     "u": "°C",
     "v": 5,
     "p": 1.5
    }
   ],
   "rez": {
    "seDa": [
     "the data in the table"
    ],
    "si": [
     "we work in °C"
    ],
    "pasi": [
     "80 − 20 = 60&nbsp;°C",
     "60 : 6 = 10&nbsp;°C",
     "(80 − 60) : (12 − 8) = 20 : 4 = 5&nbsp;°C"
    ],
    "r": "60&nbsp;°C; 10&nbsp;°C; 5&nbsp;°C"
   }
  },
  {
   "id": "e7",
   "pct": 3,
   "tip": "prob",
   "text": "Four weather stations measured −3, 0, 4 and 7&nbsp;°C. Find the mean temperature and express it in kelvins.",
   "cer": [
    {
     "l": "<i>t</i>",
     "u": "°C",
     "v": 2,
     "p": 2
    },
    {
     "l": "<i>T</i>",
     "u": "K",
     "v": 275.15,
     "p": 1,
     "tol": 0.0015
    }
   ],
   "rez": {
    "seDa": [
     "−3; 0; 4; 7&nbsp;°C",
     "<i>n</i> = 4"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "(−3 + 0 + 4 + 7) : 4 = 8 : 4 = 2&nbsp;°C",
     "<i>T</i> = 2 + 273.15 = 275.15&nbsp;K"
    ],
    "r": "2&nbsp;°C; 275.15&nbsp;K"
   }
  }
 ]
};
})();
