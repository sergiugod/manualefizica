/* Capitolul IV „Fenomene termice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme;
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
   "h": "<p>The <b>value of a division</b> shows how many degrees there are between two neighbouring lines of the scale.</p><p>How to find it:</p><ol><li>Choose two neighbouring numbers on the scale.</li><li>Subtract the smaller number from the larger one.</li><li>Divide the result by the number of divisions (spaces) between them.</li></ol>"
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
   "t": "exemplu",
   "titlu": "Solved problem: the value of a division",
   "enunt": "On the window thermometer there are 5 equal divisions between 10&nbsp;°C and 20&nbsp;°C. The liquid has stopped 4 divisions above 10. What is the temperature outdoors?",
   "seDa": [
    "neighbouring numbers: 10&nbsp;°C and 20&nbsp;°C",
    "5 divisions",
    "liquid: 4 divisions above 10"
   ],
   "si": [
    "we work in °C, as on the scale"
   ],
   "pasi": [
    "Value of a division: (20 − 10) : 5 = 2&nbsp;°C",
    "Temperature: <i>t</i> = 10 + 4 · 2 = 18&nbsp;°C",
    "In SI: <i>T</i> = 18 + 273.15 = 291.15&nbsp;K"
   ],
   "r": "one division is worth 2 °C; it is 18 °C outdoors"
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
})();
