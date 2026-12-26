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
})();
