/* Capitolul V „Fenomene electrice. Fenomene magnetice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme;
T["5-1"] = {
 "intro": "Hair that rises after the comb, clothes that cling to your body, a spark from the door handle: they all have the same cause. Today you discover it with a balloon, a pen and some bits of paper.",
 "invata": [
  {
   "t": "mister",
   "id": "5-1",
   "q": "You rub a balloon on your jumper, hold it against the wall and let go. The balloon stays there without any glue! What holds it?",
   "opt": [
    "The heat from rubbing melts it a little",
    "The air inside pushes it towards the wall",
    "The balloon has become charged and is attracted to the wall"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>Electricity is everywhere.</b> It lights the bulb, cools the fridge, moves the trolleybus and charges your phone. To understand it, we start with the simplest <b>electric phenomena</b>, which you can produce at your own table."
  },
  {
   "t": "fig",
   "id": "foto-par51",
   "foto": "img/t51-par.webp",
   "alt": "A girl seen from behind; a hand holds a yellow balloon near her hair and the strands rise towards it",
   "cap": "The rubbed balloon attracts hair (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 67.0,
     "y": 25.1,
     "t": "The balloon",
     "d": "It was rubbed on the hair. Now it is charged.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 57.7,
     "y": 38.4,
     "t": "The attracted strands",
     "d": "They stretch towards the balloon and stick to it.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 37.6,
     "y": 9.9,
     "t": "The raised strands",
     "d": "They move away from each other: they are all charged in the same way and repel.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 41.7,
     "y": 62.2,
     "t": "Dry hair",
     "d": "The experiment works only with clean, dry hair, best in winter when the air indoors is dry.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "The pen and the bits of paper",
   "h": "<ol><li>Tear a sheet of paper into very small bits.</li><li>Take out the refill and keep only the plastic tube of the pen. Bring it near the bits: nothing happens.</li><li>Rub the tube 10–15 times with a dry woollen cloth and bring it near again. The bits jump onto the tube!</li><li>Rub it for longer and count the bits that stick. Are there more?</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-tub51",
   "foto": "img/t51-tub.webp",
   "alt": "A hand holds a clear pen tube above bits of paper; some have stuck to it, others are jumping; next to it lies a grey woollen cloth",
   "cap": "A plastic tube rubbed with wool attracts bits of paper (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 38.7,
     "y": 37.3,
     "t": "The plastic tube",
     "d": "It is charged only where it was rubbed.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 52.1,
     "y": 48.3,
     "t": "The bits that stuck",
     "d": "The tube attracts light bodies: paper, dust, fluff, hair.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 54.9,
     "y": 63.5,
     "t": "The bits that jump",
     "d": "They start moving before the tube touches them.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 43.9,
     "y": 23.8,
     "t": "The wool",
     "d": "It must be dry. When rubbed, it becomes charged too.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Neutral body and charged body",
   "h": "<p>A pen that does not attract bits of paper is in a <b>neutral state</b>.</p><p>After rubbing it becomes <b>electrically charged</b>. We say that it is a <b>charged body</b> or that it carries an electric charge.</p>"
  },
  {
   "t": "def",
   "titlu": "Charging by rubbing",
   "h": "<p><b>Charging by rubbing</b> is the change of a body from the neutral state to a charged state when it is rubbed against another body.</p><p><b>Both</b> bodies become charged: the pen and the wool.</p>"
  },
  {
   "t": "sim",
   "nume": "freaca6"
  },
  {
   "t": "def",
   "titlu": "Electric charge",
   "h": "<p><b>Electric charge</b> is the physical quantity that shows how strongly a body is charged. Its symbol is <i>q</i>.</p><p>Its SI unit is the <b>coulomb</b>, symbol C. A neutral body has <i>q</i> = 0.</p><p>One coulomb is a lot. A rubbed pen has only a few hundredths of a <b>microcoulomb</b>: 1 μC = 0.000 001 C.</p>"
  },
  {
   "t": "ist",
   "titlu": "Thales and amber",
   "h": "About 2600 years ago the Greek scholar Thales of Miletus noticed that a piece of amber rubbed with wool attracts feathers and straw. In Greek, amber is called “elektron”. This is where the words electric, electricity and electron come from."
  },
  {
   "t": "fig",
   "id": "foto-ambra51",
   "foto": "img/t51-ambra.webp",
   "alt": "A large piece of amber on a woollen cloth; feathers and bits of straw have stuck to it",
   "cap": "Charged amber (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 59.5,
     "y": 60.8,
     "t": "The amber",
     "d": "It is the resin of trees that grew millions of years ago. It has hardened like a stone.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 40.9,
     "y": 56.2,
     "t": "The feather",
     "d": "It is light, so a weak attraction is enough to hold it.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 53.2,
     "y": 29.4,
     "t": "The straw",
     "d": "It is attracted too, although it was not rubbed. Charged bodies attract light neutral bodies.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 80.4,
     "y": 55.6,
     "t": "The wool",
     "d": "The amber was rubbed with it.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Do charged bodies always attract each other?</b> No! If you bring together two plastic tubes rubbed with wool, they <b>repel</b>. So do two glass rods rubbed with silk. But plastic and glass <b>attract</b>. This means there are two kinds of electric charge."
  },
  {
   "t": "def",
   "titlu": "Positive and negative charges",
   "h": "<p>The charge on <b>glass rubbed with silk</b> is called <b>positive (+)</b>.</p><p>The charge on <b>plastic rubbed with wool</b> is called <b>negative (−)</b>.</p><p>Charges of the same sign <b>repel</b>, and charges of different signs <b>attract</b>.</p>"
  },
  {
   "t": "fig",
   "id": "foto-sfere51",
   "foto": "img/t51-sfere.webp",
   "alt": "Three stands, each with two foil-covered balls: the first two pairs move apart, the third pair comes together",
   "cap": "Three pairs of charged balls (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 19.7,
     "y": 52.9,
     "t": "Plus and plus",
     "d": "Same sign: the balls repel.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 52.9,
     "t": "Minus and minus",
     "d": "Again the same sign: the balls repel.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 79.3,
     "y": 52.9,
     "t": "Plus and minus",
     "d": "Different signs: the balls attract.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "sarcini6"
  },
  {
   "t": "stop",
   "q": "You bring a rubbed pen near a light ball and the ball moves away. What can you say for certain?",
   "opt": [
    "the ball was neutral",
    "the ball had a charge of the same sign as the pen",
    "the ball had a charge of the opposite sign"
   ],
   "c": 1,
   "ex": "A neutral body would be attracted. Only repulsion proves that both bodies are charged.",
   "indiciu": "What do charges of the same sign do?"
  },
  {
   "t": "stiai",
   "titlu": "the bee and the magic dust",
   "h": "<p>In flight the bee rubs against the air and becomes positively charged. When it gets near a flower, the grains of pollen jump onto it by themselves, like the bits of paper onto your pen.</p>"
  },
  {
   "t": "stiai",
   "titlu": "how a laser printer writes",
   "h": "<p>The printer charges a drum exactly in the shape of the letters. The black powder sticks only there, then it is pressed onto the paper and melted. That is why the page comes out warm!</p>"
  },
  {
   "t": "sig",
   "titlu": "electricity in experiments and in the socket",
   "h": "<p>The spark from your jumper stings but is not dangerous. Electricity from the socket can kill! Never put anything into a socket and do not repair appliances. At a petrol station sparks can set fire to the vapour: do not get in or out of the car while it is being refuelled. Do not leave burst balloons near small children: they may choke.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where we meet static electricity</b> <table class=\"tab\"><tr><th>Where</th><th>What happens and what we do</th></tr><tr><td>when combing</td><td>a plastic comb pulls the hair after it; a wooden comb or slightly damp hair helps</td></tr><tr><td>on the TV screen</td><td>the charged screen gathers dust; we wipe it with a slightly damp cloth</td></tr><tr><td>in the tumble dryer</td><td>socks rub, become charged and stick to jumpers; fabric softener helps</td></tr><tr><td>when painting cars</td><td>charged drops of paint cover the metal evenly and are not lost in the air</td></tr><tr><td>in a factory chimney</td><td>filters charge the smoke and hold back the soot</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: four balls",
   "enunt": "Ball A is positively charged. Balls A and B repel, B and C attract, C and D repel. What sign does ball D have? How do A and D interact?",
   "seDa": [
    "A: +",
    "A–B: repulsion",
    "B–C: attraction",
    "C–D: repulsion"
   ],
   "si": [
    "nothing to convert"
   ],
   "pasi": [
    "A and B repel, so they have the same sign: B is +.",
    "B and C attract, so they have different signs: C is −.",
    "C and D repel, so D is −.",
    "A is +, D is −: they attract."
   ],
   "r": "D is negative; A and D attract"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the balloon loses its charge",
   "enunt": "A rubbed balloon has a charge of −0.08&nbsp;μC. In damp air it loses 0.02&nbsp;μC every minute. After how many minutes does it become neutral? Express the initial charge in coulombs.",
   "seDa": [
    "<i>q</i> = −0.08&nbsp;μC",
    "loses 0.02&nbsp;μC per minute"
   ],
   "si": [
    "<i>q</i> = −0.000&nbsp;000&nbsp;08&nbsp;C"
   ],
   "pasi": [
    "A microcoulomb is one millionth of a coulomb: 0.08 : 1&nbsp;000&nbsp;000 = 0.000&nbsp;000&nbsp;08.",
    "The time: 0.08 : 0.02 = 4 minutes."
   ],
   "r": "after 4 minutes; −0.000&nbsp;000&nbsp;08&nbsp;C"
  },
  {
   "t": "acasa",
   "titlu": "separate pepper from salt",
   "h": "<p class='nev'><b>You need:</b> a plate, coarse salt, ground pepper, a plastic spoon, a woollen scarf.</p><ol><li>Mix a teaspoon of salt with a little pepper on the plate.</li><li>Rub the spoon well with the wool.</li><li>Lower the spoon slowly from 10 cm. At what height does the pepper jump?</li></ol><p>Why does the pepper jump first and the salt only later? Think about which grains are lighter. Do not eat the mixture after the experiment.</p>"
  },
  {
   "t": "dezl",
   "id": "5-1",
   "opt": [
    "The heat from rubbing melts it a little",
    "The air inside pushes it towards the wall",
    "The balloon has become charged and is attracted to the wall"
   ],
   "c": 2,
   "h": "Rubbing has <b>charged</b> the balloon. A charged body attracts neutral bodies nearby, and the wall is too heavy to move. So the balloon sticks to the wall. After a while it loses its charge and falls."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Rubbing</b> charges both bodies.</p><p><b>Electric charge</b> <i>q</i> is measured in coulombs (C).</p><p>Same signs: <b>repulsion</b>. Different signs: <b>attraction</b>. A charged body also attracts neutral bodies.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "q"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "neutral state",
    "charged body",
    "charging by rubbing",
    "electric charge"
   ]
  },
  {
   "t": "insg",
   "id": "5-1",
   "nume": "Friend of sparks"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "What does a charged body do to neutral bits of paper?",
   "opt": [
    "repels them",
    "attracts them",
    "does not move them"
   ],
   "c": 1,
   "ex": "This is how you recognise a charged body."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "The physical quantity that shows how strongly a body is charged is electric ___ .",
   "ex": "Its symbol is q and it is measured in coulombs.",
   "c": [
    "charge"
   ]
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Match the pair with what happens.",
   "st": [
    "+ and +",
    "− and −",
    "+ and −"
   ],
   "dr": [
    "they attract, the signs differ",
    "they repel, both positive",
    "they repel, both negative"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Same: repulsion. Different: attraction."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "When you rub a pen with wool, only the pen becomes charged.",
   "c": false,
   "ex": "False. Both become charged: the pen negative, the wool positive."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "What charge does plastic rubbed with wool have?",
   "opt": [
    "positive",
    "negative",
    "zero"
   ],
   "c": 1,
   "ex": "The charge of glass rubbed with silk is called positive."
  },
  {
   "id": "q6",
   "tip": "mult",
   "text": "What helps the balloon experiment to work?",
   "opt": [
    "dry air",
    "damp wool",
    "rubbing for longer",
    "small, light bits of paper"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Moisture carries the charge away, so the wool must be dry."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "How do you find out whether a pen is charged?",
   "opt": [
    "you weigh it",
    "you bring it near bits of paper",
    "you measure its temperature"
   ],
   "c": 1,
   "ex": "If it attracts them, it is charged."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "A neutral body has an electric charge equal to zero.",
   "c": true,
   "ex": "True: q = 0."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Why do your hairs stand apart after you take off your woolly hat?",
   "opt": [
    "they have charges of the same sign and repel",
    "they have warmed up",
    "they have different charges"
   ],
   "c": 0,
   "ex": "The hat rubbed all the hairs in the same way."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Which substance gave electricity its name?",
   "opt": [
    "glass",
    "amber",
    "iron"
   ],
   "c": 1,
   "ex": "In Greek amber is “elektron”."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A ball has a charge of 0.000&nbsp;005&nbsp;C. Express it in microcoulombs.",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 5
    }
   ],
   "indiciu": "1 μC is one millionth of a coulomb.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0.000&nbsp;005&nbsp;C"
    ],
    "si": [
     "the data are in SI; we change into μC"
    ],
    "pasi": [
     "0.000&nbsp;005 · 1&nbsp;000&nbsp;000 = 5&nbsp;μC"
    ],
    "r": "5&nbsp;μC"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "After 10 rubs the pen picked up 4 bits of paper, and after 30 rubs it picked up 12. How many times more?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 3
    }
   ],
   "indiciu": "Divide the larger number by the smaller one.",
   "rez": {
    "seDa": [
     "4; 12"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "12 : 4 = 3"
    ],
    "r": "3"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "Balls A, B, C and D are in a row. A is positive. A and B repel, B and C attract, C and D repel. How many balls are positive and how many are negative?",
   "cer": [
    {
     "l": "+",
     "u": "",
     "v": 2
    },
    {
     "l": "−",
     "u": "",
     "v": 2
    }
   ],
   "indiciu": "Go step by step and write the sign of each ball.",
   "rez": {
    "seDa": [
     "A: +"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "B: + (repulsion)",
     "C: − (attraction)",
     "D: − (repulsion)"
    ],
    "r": "2 positive and 2 negative"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A balloon has a charge of 0.09&nbsp;μC. Every minute it loses 0.015&nbsp;μC. After how many minutes does it become neutral?",
   "cer": [
    {
     "l": "t",
     "u": "min",
     "v": 6
    }
   ],
   "indiciu": "Neutral means q = 0.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0.09&nbsp;μC",
     "0.015&nbsp;μC per minute"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "0.09 : 0.015 = 6"
    ],
    "r": "6 minutes"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "On the table there are 5 charged balls: 2 positive and 3 negative. How many pairs attract and how many repel?",
   "cer": [
    {
     "l": "attractions",
     "u": "",
     "v": 6
    },
    {
     "l": "repulsions",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Draw the balls and join them two by two.",
   "rez": {
    "seDa": [
     "2 balls +",
     "3 balls −"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "The + and − pairs attract: 2 · 3 = 6",
     "Repelling: one ++ pair and three −− pairs, that is 1 + 3 = 4"
    ],
    "r": "6; 4"
   }
  }
 ]
};
T["5-2"] = {
 "intro": "Why does a pen become charged? The answer lies inside the atom. Today you enter the world of the smallest particles and build atoms yourself.",
 "invata": [
  {
   "t": "mister",
   "id": "5-2",
   "q": "Imagine that an atom grows to the size of a stadium. How big would the nucleus in the middle be then?",
   "opt": [
    "As big as the football pitch",
    "As big as a football",
    "As big as a pea"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "You already know that substances are made of molecules and molecules of atoms. The <b>atom</b> is the smallest part of a chemical element that keeps its properties. How small is it? Compare."
  },
  {
   "t": "fig",
   "id": "foto-scara52",
   "foto": "img/t52-scara.webp",
   "alt": "Five panels: a galaxy, the Solar System, the Earth, a pupil seen from behind and an atom",
   "cap": "From the galaxy to the atom (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 9.8,
     "y": 51.6,
     "t": "The galaxy",
     "d": "Our galaxy, the Milky Way, has a diameter of about 1 followed by 21 zeros, in metres. The picture shows a similar galaxy: we cannot photograph ours from outside.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 30.0,
     "y": 46.3,
     "t": "The Solar System",
     "d": "About 10 000 000 000 000 m, that is 1 followed by 13 zeros.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 51.3,
     "y": 52.9,
     "t": "The Earth",
     "d": "Its diameter is almost 13 000 000 m.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.9,
     "y": 55.6,
     "t": "A person",
     "d": "Height: between 1 and 2 m.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 90.2,
     "y": 50.3,
     "t": "The atom",
     "d": "About 0.000 000 000 1 m. Ten million atoms in a row take up one millimetre.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "ist",
   "titlu": "Ernest Rutherford",
   "img": "img/t52-rutherford.webp",
   "sursa": "Illustrative portrait",
   "h": "For over 2000 years people believed that the atom could not be divided. The physicist Ernest Rutherford was born in New Zealand and worked in England. He and his students fired very small particles at a gold foil. Almost all of them went through, but a few bounced back! In 1911 Rutherford understood that the atom is almost empty and has something very small and heavy in the middle: the nucleus."
  },
  {
   "t": "def",
   "titlu": "The planetary model of the atom",
   "h": "<p>In the centre of the atom is the <b>nucleus</b>, which is <b>positively</b> charged. Almost all the mass of the atom is in it.</p><p>Around the nucleus, at distances that are large compared with its size, move the <b>electrons</b>, which are <b>negatively</b> charged.</p><p>It resembles the Solar System: the nucleus is like the Sun and the electrons are like the planets. This is where the name comes from.</p>"
  },
  {
   "t": "fig",
   "id": "foto-model52",
   "foto": "img/t52-model.webp",
   "alt": "A wooden model: red and grey balls packed in the middle, and around them six blue balls on two rings",
   "cap": "A model of an atom made of balls (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 52.4,
     "y": 37.3,
     "t": "The proton",
     "d": "The red balls: particles with a positive charge.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 57.1,
     "t": "The neutron",
     "d": "The grey balls: particles with no electric charge.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 36.5,
     "y": 20.5,
     "t": "The electron",
     "d": "The blue balls: particles with a negative charge, much lighter than the proton.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 58.8,
     "y": 63.5,
     "t": "Empty space",
     "d": "In a real atom there is only empty space between the nucleus and the electrons.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 69.2,
     "y": 43.7,
     "t": "Where the model is wrong",
     "d": "The nucleus is drawn far too large and has more balls than it should. With 6 electrons, a neutral atom has exactly 6 protons. The rings do not exist either: electrons do not run on rails.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>The particles in the atom</b> <table class=\"tab\"><tr><th>Particle</th><th>Where it is</th><th>Charge</th></tr><tr><td>proton</td><td>in the nucleus</td><td>positive, +<i>e</i></td></tr><tr><td>neutron</td><td>in the nucleus</td><td>zero, 0</td></tr><tr><td>electron</td><td>around the nucleus</td><td>negative, −<i>e</i></td></tr></table>"
  },
  {
   "t": "def",
   "titlu": "Neutral atom",
   "h": "<p>An atom is <b>neutral</b> when the number of electrons equals the number of protons: their charges balance each other.</p><p>The number of <b>protons</b> tells you which element it is: 1 proton means hydrogen, 6 means carbon, 8 means oxygen.</p>"
  },
  {
   "t": "sim",
   "nume": "atom6"
  },
  {
   "t": "def",
   "titlu": "The elementary electric charge",
   "h": "<p>The charge of the electron is the smallest free charge in nature. Its size is called the <b>elementary electric charge</b> and its symbol is <i>e</i>.</p><p><i>e</i> = 0.000 000 000 000 000 000 16 C</p><p>To collect one coulomb you need about 6 240 000 000 000 000 000 electrons!</p>"
  },
  {
   "t": "p",
   "h": "<b>What happens when you rub a pen?</b> The nuclei are firmly fixed and go nowhere. Only the electrons far from the nucleus, which it attracts weakly, pass from one body to the other."
  },
  {
   "t": "def",
   "titlu": "The explanation of charging",
   "h": "<p>A body that <b>gains electrons</b> has too many and becomes <b>negatively</b> charged.</p><p>A body that <b>loses electrons</b> has too few and becomes <b>positively</b> charged.</p><p>The two charges are <b>equal in size and opposite in sign</b>: what one body loses, the other gains.</p>"
  },
  {
   "t": "sim",
   "nume": "frecare6"
  },
  {
   "t": "stop",
   "q": "The wool lost 5 electrons when you rubbed the pen. What charge does each have now?",
   "opt": [
    "wool −5e, pen +5e",
    "wool +5e, pen −5e",
    "both −5e"
   ],
   "c": 1,
   "ex": "Whoever loses electrons is left with extra protons, so it is positive.",
   "indiciu": "What sign does the electron have?"
  },
  {
   "t": "def",
   "titlu": "Two identical balls touch",
   "h": "<p>When two <b>identical</b> metal balls touch, electrons pass from one to the other until the total charge is shared <b>equally</b>.</p><div class='formula'><span><i>q</i> = <span class=\"fr\"><i><i>q</i><sub>1</sub> + <i>q</i><sub>2</sub></i><i>2</i></span></span></div><p>If the charges have different signs, part of them first cancels out. For three identical balls we divide the sum by 3.</p>"
  },
  {
   "t": "fig",
   "id": "foto-atomium52",
   "foto": "img/t52-atomium.webp",
   "alt": "A structure of nine large shiny steel spheres joined by tubes, in a park",
   "cap": "The Atomium, Brussels (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 54.2,
     "t": "A sphere",
     "d": "Each of the nine spheres stands for an atom of iron and is 18 m in diameter.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.1,
     "y": 43.0,
     "t": "The tubes",
     "d": "They show the bonds between atoms. In some of them you can ride an escalator!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 17.2,
     "t": "The top",
     "d": "The structure is 102 m high. It is a tiny piece of iron magnified 165 billion times.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.4,
     "y": 84.7,
     "t": "The park",
     "d": "The Atomium was built for the 1958 World's Fair.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "you are almost empty inside",
   "h": "<p>If we removed the empty space between nuclei and electrons from all the people on Earth, what is left would fit into a sugar cube. But the cube would weigh as much as the whole of humanity!</p>"
  },
  {
   "t": "stiai",
   "titlu": "an electron needs 1836 friends",
   "h": "<p>A proton is about 1836 times heavier than an electron. That is why almost all your mass is in the nuclei, and all your electrons together weigh only a few grams.</p>"
  },
  {
   "t": "sig",
   "titlu": "symbols you must know",
   "h": "<p>A black lightning bolt in a yellow triangle means danger of electric shock. Three black petals on a yellow background mean radiation, that is, atomic nuclei breaking up. When you see one of these signs, touch nothing, move away and tell an adult.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where electrons are at work</b> <table class=\"tab\"><tr><th>Where</th><th>What the electrons do</th></tr><tr><td>in the wires in the wall</td><td>they move through the metal and light the bulb</td></tr><tr><td>in a phone battery</td><td>when charging they are gathered at one end, and in use they leave for the other</td></tr><tr><td>on a touch screen</td><td>they gather under your finger, so the phone knows where you touched; it does not work with thick gloves</td></tr><tr><td>in an electron microscope</td><td>they replace light and show us viruses and even atoms</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: two balls touch",
   "enunt": "Two identical metal balls have charges of −4&nbsp;μC and +10&nbsp;μC. We bring them into contact and separate them. What charge does each have now? Express it in SI as well.",
   "seDa": [
    "<i>q</i><sub>1</sub> = −4&nbsp;μC",
    "<i>q</i><sub>2</sub> = +10&nbsp;μC"
   ],
   "si": [
    "−0.000&nbsp;004&nbsp;C",
    "+0.000&nbsp;010&nbsp;C"
   ],
   "pasi": [
    "Total charge: −4 + 10 = +6&nbsp;μC. Four negative units have cancelled four positive ones.",
    "<i>q</i> = <span class=\"fr\"><i>−4 + 10</i><i>2</i></span> = +3&nbsp;μC",
    "3&nbsp;μC = 0.000&nbsp;003&nbsp;C"
   ],
   "r": "+3&nbsp;μC. +0.000&nbsp;003&nbsp;C"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the sodium atom in salt",
   "enunt": "A sodium atom has 11 protons. In table salt it has lost one electron. How many electrons does it have left and what is its charge?",
   "seDa": [
    "11 protons",
    "lost 1 electron"
   ],
   "si": [
    "we count particles"
   ],
   "pasi": [
    "A neutral atom has as many electrons as protons: 11.",
    "There are 11 − 1 = 10 electrons left.",
    "The charge: +11<i>e</i> − 10<i>e</i> = +1<i>e</i>, that is, positive."
   ],
   "r": "10 electrons; charge +1<i>e</i>"
  },
  {
   "t": "acasa",
   "titlu": "build an atom",
   "h": "<p class='nev'><b>You need:</b> modelling clay in three colours, soft wire or toothpicks, a piece of card.</p><ol><li>Choose an element: helium (2 protons, 2 neutrons), carbon (6 and 6) or oxygen (8 and 8).</li><li>Make the protons and neutrons and stick them together: you have the nucleus.</li><li>Place around it as many electrons as there are protons: at most 2 near the nucleus, the rest further out.</li></ol><p>Take away one electron. What charge does your atom have now? Check in the simulation.</p>"
  },
  {
   "t": "dezl",
   "id": "5-2",
   "opt": [
    "As big as the football pitch",
    "As big as a football",
    "As big as a pea"
   ],
   "c": 2,
   "h": "The nucleus is tens of thousands of times smaller than the atom. If the atom were as big as a stadium, the nucleus would be <b>a pea</b> in the centre of the pitch and the electrons would move around the stands. The rest is empty space."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>An atom has a positive <b>nucleus</b> (protons and neutrons) and negative <b>electrons</b>.</p><p>As many protons as electrons: a <b>neutral</b> atom.</p><p>When rubbing, only <b>electrons</b> move. Whoever gains them becomes negative, whoever loses them becomes positive.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "q",
    "e",
    "l"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "nucleus",
    "electrons",
    "proton",
    "neutron",
    "elementary electric charge"
   ]
  },
  {
   "t": "insg",
   "id": "5-2",
   "nume": "Atom builder"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Match the particle with its charge.",
   "st": [
    "the proton",
    "the neutron",
    "the electron"
   ],
   "dr": [
    "negative",
    "positive",
    "zero"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "The neutron is named after “neutral”."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Where is almost all the mass of the atom?",
   "opt": [
    "in the electrons",
    "in the nucleus",
    "in the empty space"
   ],
   "c": 1,
   "ex": "A proton is about 1836 times heavier than an electron."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "The negative particles that move around the nucleus are called ___ .",
   "ex": "The electrons of all atoms are identical.",
   "c": [
    "electrons"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "When charging by rubbing, protons pass from one body to the other.",
   "c": false,
   "ex": "False. Protons are held firmly in the nucleus; only electrons move."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "An atom has 7 protons and 7 electrons. What is it like?",
   "opt": [
    "neutral",
    "positively charged",
    "negatively charged"
   ],
   "c": 0,
   "ex": "+7e and −7e add up to 0."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Why does the wool you rub the pen with become positively charged?",
   "opt": [
    "it gains protons",
    "it loses electrons",
    "it loses neutrons"
   ],
   "c": 1,
   "ex": "Its electrons have passed to the pen, which becomes negative."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Which particles are in the nucleus?",
   "opt": [
    "protons",
    "electrons",
    "neutrons"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Electrons move around the nucleus."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Why is Rutherford's model called planetary?",
   "opt": [
    "atoms come from planets",
    "electrons move around the nucleus like planets around the Sun",
    "the atom is shaped like a planet"
   ],
   "c": 1,
   "ex": "The likeness helps but is not perfect: electrons have no fixed tracks."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "Iron atoms and gold atoms have the same electrons but different nuclei.",
   "c": true,
   "ex": "True. Iron has 26 protons and gold has 79."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "What does a sphere of the Atomium in Brussels stand for?",
   "opt": [
    "an electron",
    "an atom of iron",
    "a planet"
   ],
   "c": 1,
   "ex": "The nine spheres show how atoms are arranged in iron."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "An oxygen atom has 8 protons. How many electrons does the neutral atom have?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 8
    }
   ],
   "indiciu": "Neutral means as many electrons as protons.",
   "rez": {
    "seDa": [
     "8 protons"
    ],
    "si": [
     "we count particles"
    ],
    "pasi": [
     "+8<i>e</i> − 8<i>e</i> = 0"
    ],
    "r": "8"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "A chlorine atom has 17 protons and 18 electrons. How many extra electrons does it have?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 1,
     "tol": 0.001
    }
   ],
   "indiciu": "Compare it with the neutral atom.",
   "rez": {
    "seDa": [
     "17 protons; 18 electrons"
    ],
    "si": [
     "we count particles"
    ],
    "pasi": [
     "18 − 17 = 1",
     "charge: −1<i>e</i>, negative"
    ],
    "r": "1 extra electron"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "Two identical balls have charges of +8&nbsp;μC and −2&nbsp;μC. What charge does each have after they touch?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 3
    }
   ],
   "indiciu": "Add the charges, minding the signs, then divide by 2.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = +8&nbsp;μC",
     "<i>q</i><sub>2</sub> = −2&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "8 − 2 = 6&nbsp;μC",
     "6 : 2 = 3&nbsp;μC"
    ],
    "r": "+3&nbsp;μC"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Three identical balls have charges of +5, +9 and −2&nbsp;μC. We bring them all into contact at once. What charge does each have in the end?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 4
    }
   ],
   "indiciu": "The sum is shared by three balls.",
   "rez": {
    "seDa": [
     "+5; +9; −2&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "5 + 9 − 2 = 12&nbsp;μC",
     "12 : 3 = 4&nbsp;μC"
    ],
    "r": "+4&nbsp;μC"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A ball with a charge of −6&nbsp;μC touches an identical ball. Afterwards each has +1&nbsp;μC. What charge did the second ball have at first?",
   "cer": [
    {
     "l": "q₂",
     "u": "μC",
     "v": 8
    }
   ],
   "indiciu": "First find the total charge, which does not change.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = −6&nbsp;μC",
     "<i>q</i> = +1&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "Total charge: 2 · 1 = 2&nbsp;μC",
     "<i>q</i><sub>2</sub> = 2 − (−6) = 8&nbsp;μC"
    ],
    "r": "+8&nbsp;μC"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "One microcoulomb is about 6.24 trillion electrons. How many trillion electrons has a tube with a charge of −2.5&nbsp;μC gained?",
   "cer": [
    {
     "l": "N",
     "u": "trillion",
     "v": 15.6
    }
   ],
   "indiciu": "How many times does 1 μC fit into 2.5 μC?",
   "rez": {
    "seDa": [
     "<i>q</i> = −2.5&nbsp;μC",
     "1&nbsp;μC: 6.24 trillion"
    ],
    "si": [
     "−0.000&nbsp;002&nbsp;5&nbsp;C"
    ],
    "pasi": [
     "2.5 · 6.24 = 15.6"
    ],
    "r": "15.6 trillion electrons"
   }
  }
 ]
};
T["5-3"] = {
 "intro": "A phone cable has copper inside and plastic outside. An electrician holds pliers by their rubber handles. Today you find out why some materials let charges pass and others stop them.",
 "invata": [
  {
   "t": "mister",
   "id": "5-3",
   "q": "You rub a plastic pen with wool: it becomes charged. You rub a metal spoon held in your hand in the same way: it does not attract a single bit of paper. Why?",
   "opt": [
    "The spoon is too heavy",
    "The charge escapes through the spoon and your hand",
    "Metal has no electrons"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-unelte53",
   "foto": "img/t53-unelte.webp",
   "alt": "On a wooden table: pliers and screwdrivers with red and yellow handles, a coil of copper wire, insulating tape and rubber gloves",
   "cap": "An electrician's tools (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 46.5,
     "y": 48.9,
     "t": "The metal tip",
     "d": "Metal lets electric charges pass. Never touch this part!",
     "k": [
      "p0"
     ]
    },
    {
     "x": 58.8,
     "y": 74.1,
     "t": "The handle",
     "d": "It is covered in thick plastic, which charges cannot pass through. It protects you.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 67.0,
     "y": 39.7,
     "t": "The copper wire",
     "d": "Almost all the wires in your home are made of copper.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 83.9,
     "y": 64.8,
     "t": "The insulating tape",
     "d": "It covers the ends of wires so that nobody touches them.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 86.3,
     "y": 30.4,
     "t": "The rubber gloves",
     "d": "They are made specially for electricians. Kitchen gloves do not protect you!",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Conductors and insulators",
   "h": "<p>Substances that contain <b>free electric charges</b> are called <b>conductors</b>. Charges move through them easily.</p><p>Substances that contain <b>no</b> free electric charges are called <b>insulators</b> or <b>dielectrics</b>. On them the charge stays where it appeared.</p>"
  },
  {
   "t": "fig",
   "id": "foto-corpuri53",
   "foto": "img/t53-corpuri.webp",
   "alt": "On the left: copper wire, a nail, a spoon, aluminium foil, a glass of salt water; on the right: an eraser, a glass rod, a dry stick, a plastic ruler, a porcelain cup",
   "cap": "Conductors on the left, insulators on the right (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 15.3,
     "y": 52.2,
     "t": "The metals",
     "d": "Copper, iron, steel, aluminium: in metals the outer electrons of the atoms wander freely.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 35.3,
     "y": 50.0,
     "t": "Salt water",
     "d": "Dissolved salt splits into charged particles that move through the water. So never touch appliances with wet hands!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 73.3,
     "y": 50.9,
     "t": "Dry wood",
     "d": "It is an insulator only while dry. Wet wood lets charges pass.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 89.3,
     "y": 49.6,
     "t": "Porcelain",
     "d": "The discs on high-voltage pylons are made of porcelain and glass.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Conductors and insulators around you</b> <table class=\"tab\"><tr><th>Conductors</th><th>Insulators</th></tr><tr><td>all metals</td><td>rubber, plastics</td></tr><tr><td>solutions of salts in water</td><td>glass, porcelain</td></tr><tr><td>damp soil</td><td>dry wood, dry paper</td></tr><tr><td>the bodies of people and animals</td><td>amber, dry air</td></tr></table>"
  },
  {
   "t": "sim",
   "nume": "bec6"
  },
  {
   "t": "p",
   "h": "<b>How do we see charge?</b> It has no colour and makes no noise. Physicists use a simple device based on something you already know: charges of the same sign repel."
  },
  {
   "t": "fig",
   "id": "foto-electroscop53",
   "foto": "img/t53-electroscop.webp",
   "alt": "A glass flask with a rubber stopper; through it passes a metal rod with a ball on top and two golden leaves spread apart at the bottom",
   "cap": "The leaf electroscope (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 14.3,
     "t": "The ball",
     "d": "We touch it with a charged body.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 30.7,
     "t": "The stopper",
     "d": "It is made of rubber, an insulator. It does not let the charge escape to the glass.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 47.0,
     "t": "The rod",
     "d": "It is made of metal: it carries the charge from the ball to the leaves.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 46.5,
     "y": 70.1,
     "t": "The leaves",
     "d": "They receive charges of the same sign and repel. The further apart they are, the larger the charge.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 58.8,
     "y": 84.7,
     "t": "The glass flask",
     "d": "It protects the thin leaves from draughts.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The electroscope and the electrometer",
   "h": "<p>The <b>electroscope</b> is a device that shows whether a body is charged. The name comes from Greek: “skopos” means “to examine”.</p><p>The <b>electrometer</b> has a pointer and a graduated dial. It also shows <b>how large</b> the charge is.</p>"
  },
  {
   "t": "fig",
   "id": "foto-electrometre53",
   "foto": "img/t53-electrometre.webp",
   "alt": "Two round devices with a glass front, a vertical rod and a metal ball on top; the pointer of the left one is tilted",
   "cap": "Two identical electrometers (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 26.0,
     "y": 17.7,
     "t": "The ball",
     "d": "The charge arrives here.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 31.2,
     "y": 48.3,
     "t": "The pointer",
     "d": "It is charged like the rod, so it is repelled by it and tilts.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 74.0,
     "y": 29.6,
     "t": "The insulating ring",
     "d": "It separates the rod from the metal case.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 73.8,
     "y": 66.1,
     "t": "The vertical pointer",
     "d": "The electrometer on the right is neutral.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "electrometre6"
  },
  {
   "t": "def",
   "titlu": "What the electrometers showed",
   "h": "<p>Joined by a <b>conductor</b>, the two identical electrometers share the charge <b>equally</b>.</p><p>Joined by an <b>insulator</b>, nothing changes.</p>"
  },
  {
   "t": "stop",
   "q": "You join a charged electrometer to a neutral one with a plastic ruler. What happens?",
   "opt": [
    "the charge is halved",
    "all the charge passes to the other",
    "the pointers do not move"
   ],
   "c": 2,
   "ex": "Plastic is an insulator: charges cannot pass through it.",
   "indiciu": "Is plastic a conductor or an insulator?"
  },
  {
   "t": "sig",
   "titlu": "beware of electric shock",
   "h": "<ol><li>Your body is a <b>conductor</b>: current from the socket can pass through it and injure or kill you.</li><li>Put nothing into a socket except the plug of an appliance.</li><li>Do not touch the metal parts of sockets and do not use appliances with broken or worn wires.</li><li>Do not touch appliances with wet hands and do not use them in the bathroom near water.</li><li>Keep away from places with the “Danger of electric shock” sign.</li><li>If someone is being electrocuted, <b>do not touch them</b>! Call an adult to switch off the current and phone 112.</li></ol>"
  },
  {
   "t": "stiai",
   "titlu": "the bird on the wire",
   "h": "<p>A sparrow sits calmly on a single wire. It touches neither another wire nor the ground, so the charges have no reason to pass through it. A large bird that touches the wire and the pylon at the same time is electrocuted. That is why pylons are fitted with guards for storks.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the best conductor",
   "h": "<p>Among metals silver conducts best, followed by copper and gold. Wires are made of copper because it is much cheaper. Gold does not rust, so it covers the contacts in your phone.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: why things are made this way</b> <table class=\"tab\"><tr><th>The object</th><th>Where the conductor is and where the insulator is</th></tr><tr><td>a charging cable</td><td>copper inside, plastic outside</td></tr><tr><td>a plug</td><td>metal pins, plastic body; hold it by the body, do not pull the cord</td></tr><tr><td>a high-voltage pylon</td><td>the wires hang from glass or porcelain discs so that the charge does not reach the pylon</td></tr><tr><td>a petrol tanker</td><td>a metal cable takes the charge to the ground so that no sparks fly</td></tr><tr><td>an electrician's helmet and boots</td><td>plastic and thick rubber</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-borcan53",
   "foto": "img/t53-borcan.webp",
   "alt": "A jar with a lid through which passes a copper wire with a foil ball on top and two foil strips at the bottom; next to it, a comb",
   "cap": "A homemade electroscope (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 49.9,
     "y": 14.8,
     "t": "The foil ball",
     "d": "Press the foil tightly around the end of the wire.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 44.6,
     "y": 30.7,
     "t": "The plastic lid",
     "d": "It must be plastic. Through a metal lid the charge would escape.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 49.3,
     "y": 46.3,
     "t": "The wire",
     "d": "Strip the plastic off both ends.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.2,
     "y": 66.1,
     "t": "The strips",
     "d": "The thinner and lighter they are, the further apart they move.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 69.6,
     "y": 83.3,
     "t": "The comb",
     "d": "Rub it on dry hair and touch the ball.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "acasa",
   "titlu": "build an electroscope",
   "h": "<p class='nev'><b>You need:</b> a clear 0.7 L jar with a plastic lid, 10–15 cm of copper wire, aluminium foil, a plastic comb. Work with an adult.</p><ol><li>The adult makes a small hole in the lid and passes the wire through it.</li><li>Bend the lower end into a hook and hang two thin strips of foil on it.</li><li>Put a foil ball on top and close the jar.</li><li>Charge the comb and touch the ball.</li></ol><p>What do the strips do? Then touch the ball with your finger. What has changed and why? Never connect the electroscope to a socket!</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the electrometers",
   "enunt": "An electrometer has a charge of −0.06&nbsp;μC. We join it with a copper wire to an identical neutral one. What charge does each have? What if we use a plastic ruler?",
   "seDa": [
    "<i>q</i><sub>1</sub> = −0.06&nbsp;μC",
    "<i>q</i><sub>2</sub> = 0"
   ],
   "si": [
    "−0.000&nbsp;000&nbsp;06&nbsp;C"
   ],
   "pasi": [
    "<i>q</i> = <span class=\"fr\"><i>−0.06 + 0</i><i>2</i></span> = −0.03&nbsp;μC",
    "Copper is a conductor, so the charge is shared equally.",
    "Plastic is an insulator: the first keeps −0.06&nbsp;μC and the second stays neutral."
   ],
   "r": "−0.03&nbsp;μC each; with the ruler nothing changes"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: sharing three times",
   "enunt": "A metal ball with a charge of 0.08&nbsp;μC touches three identical neutral balls one after another. What charge does it have left?",
   "seDa": [
    "<i>q</i> = 0.08&nbsp;μC",
    "3 touches, one after another"
   ],
   "si": [
    "0.000&nbsp;000&nbsp;08&nbsp;C"
   ],
   "pasi": [
    "At each touch the charge is divided by 2.",
    "After the first: 0.08 : 2 = 0.04&nbsp;μC",
    "After the second: 0.04 : 2 = 0.02&nbsp;μC",
    "After the third: 0.02 : 2 = 0.01&nbsp;μC"
   ],
   "r": "0.01&nbsp;μC"
  },
  {
   "t": "dezl",
   "id": "5-3",
   "opt": [
    "The spoon is too heavy",
    "The charge escapes through the spoon and your hand",
    "Metal has no electrons"
   ],
   "c": 1,
   "h": "The spoon becomes charged by rubbing too! But metal is a <b>conductor</b>, and so is your body. The charge passes at once through the spoon and your hand into the ground. If you hold the spoon by a plastic handle, the charge stays on it and the bits of paper jump."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Conductors</b> have free charges: metals, salt water, soil, the human body.</p><p><b>Insulators</b> have none: plastic, rubber, glass, dry wood.</p><p>The <b>electroscope</b> shows whether a body is charged, and the <b>electrometer</b> also shows how much.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "q"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "conductors",
    "insulators",
    "electroscope",
    "electrometer"
   ]
  },
  {
   "t": "insg",
   "id": "5-3",
   "nume": "Careful electrician"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "mult",
   "text": "Which of these are conductors?",
   "opt": [
    "a steel spoon",
    "a plastic ruler",
    "your body",
    "salt water"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Plastic has no free charges."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "Substances that contain no free electric charges are called ___ .",
   "ex": "They are also called dielectrics.",
   "c": [
    "insulators",
    "dielectrics"
   ]
  },
  {
   "id": "q3",
   "tip": "unic",
   "text": "Why do the leaves of the electroscope move apart?",
   "opt": [
    "the air pushes them",
    "they receive charges of the same sign",
    "they heat up"
   ],
   "c": 1,
   "ex": "Charges of the same sign repel."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Wet wood is as good an insulator as dry wood.",
   "c": false,
   "ex": "False. The water in the wood lets charges pass."
  },
  {
   "id": "q5",
   "tip": "pot",
   "text": "Match the part of the electroscope with its material.",
   "st": [
    "the rod",
    "the stopper",
    "the flask"
   ],
   "dr": [
    "glass, you can see through it",
    "metal, it conducts the charge",
    "rubber, it insulates"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "If the stopper were made of metal, the charge would escape."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "How do you quickly make a charged metal ball neutral?",
   "opt": [
    "you touch it with your hand",
    "you touch it with a plastic cup",
    "you blow on it"
   ],
   "c": 0,
   "ex": "Your body is a conductor and takes the charge to the ground."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "What does the electrometer show that the electroscope does not?",
   "opt": [
    "the colour of the charge",
    "how large the charge is",
    "the temperature"
   ],
   "c": 1,
   "ex": "It has a pointer and a graduated dial."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Someone is being electrocuted. What do you do first?",
   "opt": [
    "you pull them by the hand",
    "you call an adult to switch off the current",
    "you give them water"
   ],
   "c": 1,
   "ex": "If you touch them, the current passes through you too. Then phone 112."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "In metals there are electrons that move freely.",
   "c": true,
   "ex": "True. That is why metals are conductors."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Why is a petrol tanker connected to the ground by a cable?",
   "opt": [
    "so that it does not roll away",
    "so that the charge drains away and no sparks fly",
    "so that the petrol heats up"
   ],
   "c": 1,
   "ex": "The petrol rubs against the walls and becomes charged."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "An electrometer with a charge of 0.08&nbsp;μC is joined by a wire to an identical neutral one. What charge does each have?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.04
    }
   ],
   "indiciu": "The charge is shared equally.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 0.08&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "(0.08 + 0) : 2 = 0.04&nbsp;μC"
    ],
    "r": "0.04&nbsp;μC"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "You have sorted 10 objects in the classroom: 6 are insulators. What percentage of the objects are conductors?",
   "cer": [
    {
     "l": "p",
     "u": "%",
     "v": 40
    }
   ],
   "indiciu": "First find how many conductors there are.",
   "rez": {
    "seDa": [
     "10 objects; 6 insulators"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "10 − 6 = 4",
     "4 : 10 · 100 = 40"
    ],
    "r": "40&nbsp;%"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "After being joined by a wire, two identical electrometers have 0.015&nbsp;μC each. At first the second was neutral. What charge did the first have?",
   "cer": [
    {
     "l": "q₁",
     "u": "μC",
     "v": 0.03
    }
   ],
   "indiciu": "The total charge does not change.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0.015&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "2 · 0.015 = 0.03&nbsp;μC"
    ],
    "r": "0.03&nbsp;μC"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A ball with a charge of 0.12&nbsp;μC touches two other identical neutral balls at the same time. What charge does each of the three balls have?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.04
    }
   ],
   "indiciu": "How many balls share the charge?",
   "rez": {
    "seDa": [
     "<i>q</i> = 0.12&nbsp;μC",
     "3 balls"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "0.12 : 3 = 0.04&nbsp;μC"
    ],
    "r": "0.04&nbsp;μC"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A ball has 0.16&nbsp;μC. How many identical neutral balls must it touch, one after another, to be left with 0.01&nbsp;μC?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Keep dividing by 2 and count the steps.",
   "rez": {
    "seDa": [
     "0.16&nbsp;μC → 0.01&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "0.16 → 0.08 → 0.04 → 0.02 → 0.01",
     "4 divisions by 2"
    ],
    "r": "4"
   }
  }
 ]
};
T["5-4"] = {
 "intro": "So far you have charged bodies by rubbing. Today you learn two more methods: by a simple touch and even from a distance, without touching anything!",
 "invata": [
  {
   "t": "mister",
   "id": "5-4",
   "q": "You bring a charged comb near a thin stream of water without touching it. What does the stream do?",
   "opt": [
    "It flows straight, as before",
    "It bends towards the comb",
    "It bends away from the comb"
   ],
   "c": 1
  },
  {
   "t": "p",
   "h": "<b>A museum trick.</b> The pages of an old manuscript stick together and may tear at the slightest touch. Restorers charge the manuscript: all the pages receive charges of the same sign, repel and separate easily."
  },
  {
   "t": "fig",
   "id": "foto-manuscris54",
   "foto": "img/t54-manuscris.webp",
   "alt": "Hands in white gloves hold a yellowed page of an old book lying on a cushion",
   "cap": "An old manuscript handled with care (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 54.3,
     "y": 43.7,
     "t": "The page",
     "d": "Charged like its neighbour, it separates by itself.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 67.7,
     "y": 25.1,
     "t": "The gloves",
     "d": "They protect the paper from the grease on fingers.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.2,
     "y": 58.2,
     "t": "Pages stuck together",
     "d": "Hundreds of years of damp have stuck them together. Force would tear them.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Three ways of charging",
   "h": "<p>A body can be charged by <b>rubbing</b>, by <b>contact</b> and by <b>induction</b>.</p><p>Each time only the <b>electrons</b> move.</p>"
  },
  {
   "t": "fig",
   "id": "foto-pendul54",
   "foto": "img/t54-pendul.webp",
   "alt": "A foil ball hanging on a thread from a wooden stand; on the table, a plastic ruler and a woollen cloth",
   "cap": "The electrostatic pendulum (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.7,
     "y": 66.8,
     "t": "The ball",
     "d": "It is light and wrapped in foil, a conductor.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.7,
     "y": 39.7,
     "t": "The thread",
     "d": "It is an insulator: the charge does not escape into the stand.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 30.9,
     "y": 88.4,
     "t": "The plastic ruler",
     "d": "You charge it by rubbing it with wool.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.8,
     "y": 85.3,
     "t": "The wool",
     "d": "It must be dry.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Attract, touch, repel!",
   "h": "<ol><li>Tie a thread with a small foil ball to a pencil and fix the pencil at the edge of the table.</li><li>Rub the plastic ruler with wool and slowly bring it near the ball.</li><li>Watch closely: the ball jumps to the ruler, touches it and immediately moves away.</li><li>Try to catch it with the ruler. Can you?</li></ol>"
  },
  {
   "t": "sim",
   "nume": "pendul6"
  },
  {
   "t": "def",
   "titlu": "Charging by contact",
   "h": "<p><b>Charging by contact</b> is the charging of a body by touching it with another charged body, from which it gains or to which it gives electrons.</p><p>After contact both bodies have charges of the <b>same sign</b>, so they repel.</p>"
  },
  {
   "t": "def",
   "titlu": "Discharging",
   "h": "<p>If you touch the ball of a charged electroscope with your hand, the leaves fall. The electroscope has <b>discharged</b>, that is, it has become neutral again: the charge has passed through your body, which is a conductor.</p>"
  },
  {
   "t": "p",
   "h": "<b>Without touching?</b> Bring a charged rod near the ball of a neutral electroscope, but do not touch it. The leaves move apart! Take the rod away and they fall back. Try it in the simulation and watch the signs."
  },
  {
   "t": "sim",
   "nume": "electroscop6"
  },
  {
   "t": "def",
   "titlu": "Charging by induction",
   "h": "<p><b>Charging by induction</b> is the charging of a body from a distance when a charged body is brought near.</p><p>The free electrons in the metal are attracted or repelled and gather at one end. One end becomes negative and the other positive, while the <b>total charge stays the same</b>.</p>"
  },
  {
   "t": "stop",
   "q": "You bring a positive rod near the ball of a neutral electroscope without touching it. What charge appears on the leaves?",
   "opt": [
    "negative",
    "positive",
    "none"
   ],
   "c": 1,
   "ex": "The rod attracts electrons to the ball. The leaves are left with too few electrons, so they become positive.",
   "indiciu": "Which way do the electrons go?"
  },
  {
   "t": "p",
   "h": "<b>The three methods side by side</b> <table class=\"tab\"><tr><th>Method</th><th>What we do</th><th>What happens to the electrons</th></tr><tr><td>by rubbing</td><td>we rub two neutral bodies</td><td>pass from one to the other; the signs are opposite</td></tr><tr><td>by contact</td><td>we touch a neutral body with a charged one</td><td>are shared between them; the signs are the same</td></tr><tr><td>by induction</td><td>we bring a charged body near, without touching</td><td>move from one end of the body to the other</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-jet54",
   "foto": "img/t54-jet.webp",
   "alt": "A thin stream from a tap bends towards a blue comb held close to it",
   "cap": "The stream of water attracted by the comb (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 32.0,
     "y": 43.7,
     "t": "The stream",
     "d": "It must be thin but not dripping.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 57.3,
     "y": 43.7,
     "t": "The comb",
     "d": "It has been drawn through dry hair a few times. It has a negative charge.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 42.8,
     "y": 79.4,
     "t": "It bends here",
     "d": "In the water the side facing the comb becomes positive and is attracted. The same happens with a positive comb!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "the dust that would not come off",
   "h": "<p>Astronauts on the Moon came back to their craft black with dust. Sunlight charges the lunar dust, which sticks to the suits like bits of paper to a pen. Engineers are still looking for a way to remove it.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the cat and the spark",
   "h": "<p>When you stroke a cat in dry weather, its fur becomes charged. If you then touch its damp nose, the charge passes all at once and you both feel a sting. Dampen your hands a little and the sparks disappear.</p>"
  },
  {
   "t": "sig",
   "titlu": "unwanted sparks and fallen wires",
   "h": "<p>Before touching the parts of an open computer, touch a large metal object to discharge yourself: a small spark can ruin an expensive part. If you see a fallen power line, do not go near it! The ground around it may be live too. Stay at least 10 metres away, keep others away and phone 112.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: how we get rid of unwanted charge</b> <table class=\"tab\"><tr><th>Where</th><th>What we do and why</th></tr><tr><td>at the hairdresser's</td><td>a metal comb is used or the hair is dampened: the charge drains away and the hair stops flying</td></tr><tr><td>when repairing phones</td><td>the technician wears a wristband connected to the ground</td></tr><tr><td>when getting out of a car</td><td>you rub against the seat and become charged; keep a hand on the metal body as you get out and it will not sting</td></tr><tr><td>when washing clothes</td><td>softener keeps the fabric slightly moist, so the charge does not build up</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: touching a neutral ball",
   "enunt": "A ball with a charge of −6&nbsp;μC touches an identical neutral ball. What charge does each have after contact? How do they interact before and after?",
   "seDa": [
    "<i>q</i><sub>1</sub> = −6&nbsp;μC",
    "<i>q</i><sub>2</sub> = 0"
   ],
   "si": [
    "−0.000&nbsp;006&nbsp;C"
   ],
   "pasi": [
    "Before: the charged ball attracts the neutral one.",
    "<i>q</i> = <span class=\"fr\"><i>−6 + 0</i><i>2</i></span> = −3&nbsp;μC",
    "After: both are negative, so they repel."
   ],
   "r": "−3&nbsp;μC each; first they attract, then they repel"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the electroscope under influence",
   "enunt": "We bring a negative ruler near the ball of a neutral electroscope. A charge of −0.02&nbsp;μC appears on the leaves. What charge does the ball have? What is the total charge?",
   "seDa": [
    "neutral electroscope: <i>q</i> = 0",
    "leaves: −0.02&nbsp;μC"
   ],
   "si": [
    "−0.000&nbsp;000&nbsp;02&nbsp;C"
   ],
   "pasi": [
    "The negative ruler repels electrons downwards, to the leaves.",
    "The ruler has not touched the electroscope, so the total charge stays 0.",
    "The ball: 0 − (−0.02) = +0.02&nbsp;μC"
   ],
   "r": "ball: +0.02&nbsp;μC; 0 in total"
  },
  {
   "t": "acasa",
   "titlu": "the obedient can",
   "h": "<p class='nev'><b>You need:</b> an empty aluminium can, a balloon, a woollen jumper, a smooth table.</p><ol><li>Lay the can on its side on the table.</li><li>Rub the balloon on the jumper.</li><li>Bring the balloon near the can without touching it and slowly draw it back.</li></ol><p>The can rolls after the balloon! Which method of charging did you use for the can? Hold a race with a friend.</p>"
  },
  {
   "t": "dezl",
   "id": "5-4",
   "opt": [
    "It flows straight, as before",
    "It bends towards the comb",
    "It bends away from the comb"
   ],
   "c": 1,
   "h": "The charged comb influences the water: the side of the stream facing the comb gets the opposite sign and is attracted. The stream <b>bends towards the comb</b>. This is charging <b>by induction</b>. If the comb touches the water, the charge drains away and the stream flows straight again."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>By contact</b>: touching, the same sign.</p><p><b>By induction</b>: no touching, one end positive and one negative, the total charge does not change.</p><p>A charged body <b>discharges</b> when you connect it to the ground through a conductor.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "q"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "Charging by contact",
    "Charging by induction",
    "discharged",
    "total charge stays the same"
   ]
  },
  {
   "t": "insg",
   "id": "5-4",
   "nume": "Wizard of charges"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Match the method with the example.",
   "st": [
    "by rubbing",
    "by contact",
    "by induction"
   ],
   "dr": [
    "the ball touches the charged ruler",
    "the stream bends towards the comb",
    "you pull a jumper over your head"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "In induction the bodies do not touch."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "The neutral ball touches the negative ruler. What charge does it get?",
   "opt": [
    "positive",
    "negative",
    "none"
   ],
   "c": 1,
   "ex": "By contact the sign is the same."
  },
  {
   "id": "q3",
   "tip": "unic",
   "text": "Why does the ball move away from the ruler after touching it?",
   "opt": [
    "it was hit",
    "they have charges of the same sign",
    "it has become neutral"
   ],
   "c": 1,
   "ex": "The same sign means repulsion."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "In charging by induction the bodies must touch.",
   "c": false,
   "ex": "False. It is enough for them to be close to each other."
  },
  {
   "id": "q5",
   "tip": "comp",
   "text": "In induction the ___ charge of the body does not change.",
   "ex": "The electrons only move from one end to the other.",
   "c": [
    "total"
   ]
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "What happens when you touch the ball of a charged electroscope with your finger?",
   "opt": [
    "the leaves move further apart",
    "the leaves fall",
    "the ball heats up"
   ],
   "c": 1,
   "ex": "The charge drains through your body: the electroscope discharges."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Why does the hairdresser use a metal comb?",
   "opt": [
    "the charge drains through the metal and the hand",
    "it is lighter",
    "metal attracts hair"
   ],
   "c": 0,
   "ex": "Metal and the human body are conductors."
  },
  {
   "id": "q8",
   "tip": "mult",
   "text": "What do the three ways of charging have in common?",
   "opt": [
    "electrons move",
    "protons stay in place",
    "the bodies always touch",
    "charges do not appear out of nothing"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "In induction the bodies do not touch."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "A sheet of paper rubbed with a brush can stick to the wall by itself.",
   "c": true,
   "ex": "True. The sheet has become charged and influences the wall, which attracts it."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "How close may you go to a fallen power line?",
   "opt": [
    "up to 1 metre",
    "as close as you like in rubber shoes",
    "not at all: stay at least 10 metres away and phone 112"
   ],
   "c": 2,
   "ex": "The ground around the wire can be dangerous too."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A ball with a charge of 8&nbsp;μC touches an identical neutral ball. What charge does each have?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 4
    }
   ],
   "indiciu": "Share the charge between two balls.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 8&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "8 : 2 = 4&nbsp;μC"
    ],
    "r": "4&nbsp;μC"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "A negative ruler is brought near a neutral electroscope. A charge of −0.03&nbsp;μC appears on the leaves. How many positive microcoulombs does the ball have?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.03
    }
   ],
   "indiciu": "The sum of the two charges is 0.",
   "rez": {
    "seDa": [
     "leaves: −0.03&nbsp;μC",
     "total: 0"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "0 − (−0.03) = +0.03&nbsp;μC"
    ],
    "r": "+0.03&nbsp;μC"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A ball with 12&nbsp;μC touches a second, neutral ball; then the second touches a third, neutral ball. All are identical. What charge do the first and the third have in the end?",
   "cer": [
    {
     "l": "q₁",
     "u": "μC",
     "v": 6
    },
    {
     "l": "q₃",
     "u": "μC",
     "v": 3
    }
   ],
   "indiciu": "Do the calculations in turn for each touch.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 12&nbsp;μC",
     "<i>q</i><sub>2</sub> = <i>q</i><sub>3</sub> = 0"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "First touch: 12 : 2 = 6&nbsp;μC",
     "Second touch: 6 : 2 = 3&nbsp;μC"
    ],
    "r": "6&nbsp;μC; 3&nbsp;μC"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Four identical balls have charges of +7, −2, +3 and 0&nbsp;μC. We bring them all into contact at once. What charge does each have?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 2
    }
   ],
   "indiciu": "The neutral ball gets its share too.",
   "rez": {
    "seDa": [
     "+7; −2; +3; 0&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "7 − 2 + 3 + 0 = 8",
     "8 : 4 = 2&nbsp;μC"
    ],
    "r": "+2&nbsp;μC"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Ball A has +10&nbsp;μC and ball B has −4&nbsp;μC. They are identical. How many microcoulombs of electrons pass from B to A when they touch?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 7
    }
   ],
   "indiciu": "Compare the charge of ball A before and after contact.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>A</sub> = +10&nbsp;μC",
     "<i>q</i><sub>B</sub> = −4&nbsp;μC"
    ],
    "si": [
     "we work in μC"
    ],
    "pasi": [
     "After contact: (10 − 4) : 2 = 3&nbsp;μC",
     "Ball A went from +10 to +3, so it gained electrons with a charge of 10 − 3 = 7&nbsp;μC."
    ],
    "r": "7&nbsp;μC"
   }
  }
 ]
};
})();
