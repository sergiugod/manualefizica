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
   "h": "The hotter body gives away heat: it is the <b>heat source</b>. The colder one receives it: it is the <b>heat receiver</b>. By itself, heat passes only from the hot body to the cold one. When you hold a mug of tea, the mug is the source and your hands are the receiver."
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
   "h": "Almost 2500 years ago the Greek philosopher Democritus wondered what happens if you cut an apple into smaller and smaller pieces. He answered that in the end there remain particles that can no longer be cut, and he called them atoms. He had no microscope, just a good idea. Scientists proved that atoms exist only at the beginning of the 20th century."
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
    "thermal contact"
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
})();
