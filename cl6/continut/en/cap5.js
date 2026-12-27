/* Capitolul V „Fenomene electrice. Fenomene magnetice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini;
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
T["5-5"] = {
 "intro": "The spark from your jumper and the lightning in the sky are the same phenomenon, only of different sizes. Today you find out how clouds become charged, how to measure the distance to a storm and, above all, how to protect yourself.",
 "invata": [
  {
   "t": "mister",
   "id": "5-5",
   "q": "During a storm you see the flash but hear the rumble only a few seconds later. Why?",
   "opt": [
    "Thunder is produced later than lightning",
    "Sound travels much more slowly than light",
    "The clouds hold the sound back for a while"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-furtuna55",
   "foto": "img/t55-furtuna.webp",
   "alt": "Dark clouds over a village with low houses and fields; a branched lightning bolt strikes the field and another flash is seen inside the cloud",
   "cap": "A storm over a village (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 64.7,
     "y": 19.8,
     "t": "Lightning in the cloud",
     "d": "An electric discharge inside a cloud or between two clouds.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 62.6,
     "y": 52.9,
     "t": "A lightning strike",
     "d": "An electric discharge between a cloud and the Earth. This is the dangerous one.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 41.7,
     "y": 37.0,
     "t": "The storm cloud",
     "d": "It is several kilometres high. At the top it is freezing even in summer.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 73.3,
     "y": 78.0,
     "t": "The houses",
     "d": "A closed house is the best shelter.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>How does a cloud become charged?</b> Strong air currents carry ice crystals and hailstones up and down. They collide, rub and become charged, just like a balloon on a jumper. Usually the top of the cloud becomes positive and the bottom negative."
  },
  {
   "t": "def",
   "titlu": "Lightning, lightning strike and thunder",
   "h": "<p><b>Lightning</b> is an electric discharge between two clouds or between parts of the same cloud.</p><p>A <b>lightning strike</b> is an electric discharge between a charged cloud and the Earth.</p><p><b>Thunder</b> is the noise that goes with them: air heated suddenly expands with a bang.</p>"
  },
  {
   "t": "ist",
   "img": "img/savant-franklin.webp",
   "sursa": "Painting by Joseph-Siffred Duplessis, about 1785",
   "titlu": "Franklin and lightning",
   "h": "In the middle of the 18th century the American scholar Benjamin Franklin suspected that lightning was a giant spark. In 1752, with a kite flown towards the clouds, he showed that they are charged, and then he invented the lightning rod. He was very lucky: another physicist, Georg Richmann, died a year later in a similar experiment. Never repeat anything like this!"
  },
  {
   "t": "fig",
   "id": "foto-masina55",
   "foto": "img/t55-masina.webp",
   "alt": "A device with two glass discs with metal strips, two silvery jars, a crank and two metal balls facing each other",
   "cap": "The electrostatic machine (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 17.2,
     "t": "Where the spark jumps",
     "d": "There is air between the two balls. The spark jumps here.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 63.2,
     "y": 31.7,
     "t": "The discs",
     "d": "They turn in opposite directions and separate the charges.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 35.7,
     "y": 74.1,
     "t": "The jars",
     "d": "They store charge so that the spark is stronger.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 55.2,
     "y": 84.7,
     "t": "The crank",
     "d": "Only the teacher turns it.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "A small lightning in the laboratory",
   "h": "<p>The teacher sets the balls about 1.5 cm apart and turns the crank. Charges of opposite signs gather on the balls, larger and larger. Suddenly the air between them gives way: a <b>spark</b> jumps and a crack is heard.</p><p>Checked with the electrostatic pendulum, the balls are now neutral. A <b>spark discharge</b> has taken place.</p>"
  },
  {
   "t": "sim",
   "nume": "scanteie6"
  },
  {
   "t": "p",
   "h": "<b>How far away is the storm?</b> Light reaches you almost at once. Sound covers only about <b>340 m in one second</b>. Count the seconds between the flash and the thunder and you can find the distance."
  },
  {
   "t": "def",
   "titlu": "The distance to the storm",
   "h": "<div class='formula'><span><i>l</i> = 340 · <i>t</i></span></div><p><i>t</i> is the time between the flash and the thunder, in seconds, and <i>l</i> is the distance, in metres.</p><p>In short: every 3 seconds mean about 1 km more.</p>"
  },
  {
   "t": "sim",
   "nume": "tunet6"
  },
  {
   "t": "fig",
   "id": "foto-casa55",
   "foto": "img/t55-casa.webp",
   "alt": "A brick house under storm clouds; on the roof there is a tall metal rod connected to the ground by a cable",
   "cap": "A house with a lightning rod (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 59.3,
     "y": 17.2,
     "t": "The rod",
     "d": "It is made of metal and is taller than everything around. Lightning strikes it, not the house.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 48.2,
     "y": 63.5,
     "t": "The cable",
     "d": "It is thick and unbroken. The charges go down it into the ground without passing through the house.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 51.3,
     "y": 94.6,
     "t": "The connection to the ground",
     "d": "The end of the cable is buried deep in damp soil.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 32.0,
     "y": 46.3,
     "t": "The aerial and the chimney",
     "d": "Without a lightning rod, lightning would usually strike the highest thing on the roof.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The lightning rod",
   "h": "<p>A <b>lightning rod</b> is a metal rod fixed on a building and connected to the ground by a thick cable.</p><p>It offers the charges an easy path to the ground through a <b>conductor</b> and protects the building from fire.</p>"
  },
  {
   "t": "fig",
   "id": "foto-copac55",
   "foto": "img/t55-copac.webp",
   "alt": "A lonely tree in a field, its trunk split and burnt by lightning, with broken branches on the grass",
   "cap": "Why you should not shelter under a tree (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 49.5,
     "y": 50.3,
     "t": "The split trunk",
     "d": "The sap suddenly turned into vapour, and the vapour burst the wood from inside.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 37.2,
     "y": 19.8,
     "t": "The top",
     "d": "It is the highest point in the field, which is why it was struck.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 59.5,
     "y": 87.3,
     "t": "The ground around",
     "d": "The charges spread through the roots and the wet grass. You are in danger here too!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stop",
   "q": "You are in a field and a storm begins. Nearby there are a tall tree and a closed car. Where do you take shelter?",
   "opt": [
    "under the tree, so that the rain does not wet me",
    "in the car, with the windows closed",
    "under an umbrella in the middle of the field"
   ],
   "c": 1,
   "ex": "The metal body carries the charges along the outside to the ground. Inside, do not touch the metal parts.",
   "indiciu": "Lightning usually strikes the highest thing."
  },
  {
   "t": "sig",
   "titlu": "what to do in a storm",
   "h": "<ul><li><b>Go into a building</b> or a closed car. Stay away from windows, pipes and appliances plugged into a socket.</li><li><b>Do not shelter under tall trees</b> and do not lean on metal fences or poles.</li><li><b>Get out of the water at once</b> and move away from the shore.</li><li>Put down umbrellas, fishing rods, bicycles and any long metal object.</li><li>If you are in a field with no shelter, crouch with your feet together and your hands on your knees. <b>Do not lie down</b>.</li><li>If you count fewer than 30 seconds until the thunder, the storm is dangerously close. Go outside only 30 minutes after the last thunder.</li></ul>"
  },
  {
   "t": "sig",
   "titlu": "if someone has been struck by lightning",
   "h": "<p>A person struck by lightning does not stay charged, so they can be touched. Phone 112 at once, call an adult and move to a sheltered place. The first minutes matter most.</p>"
  },
  {
   "t": "stiai",
   "titlu": "hotter than the Sun",
   "h": "<p>The air in a lightning channel heats up to about 30 000 °C, five times hotter than the surface of the Sun! That is why it expands so suddenly and we hear thunder.</p>"
  },
  {
   "t": "stiai",
   "titlu": "lightning from volcanoes",
   "h": "<p>When a volcano erupts, the bits of ash rub against each other and become charged. Lightning flashes in the column of smoke even if there is no rain cloud in the sky.</p>"
  },
  {
   "t": "stiai",
   "titlu": "lightning does strike twice",
   "h": "<p>People say lightning never strikes the same place twice. That is not true! The Empire State Building in New York is struck about 20 times a year, and the lightning rod protects it every time.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where we meet electric discharges</b> <table class=\"tab\"><tr><th>Where</th><th>What happens</th></tr><tr><td>in a gas-cooker lighter</td><td>a small spark lights the gas</td></tr><tr><td>in a petrol engine</td><td>the spark plugs make thousands of sparks a minute</td></tr><tr><td>in welding</td><td>an electric arc melts the metal; do not look at it, it burns your eyes</td></tr><tr><td>at school and on blocks of flats</td><td>look for the lightning rod on the roof and the cable that runs down the wall</td></tr><tr><td>on an aeroplane</td><td>lightning passes through the metal skin and the passengers are safe</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: how far away did it strike?",
   "enunt": "Between the flash and the thunder 5&nbsp;s passed. How far away was the discharge? Are you in danger?",
   "seDa": [
    "<i>t</i> = 5&nbsp;s",
    "340&nbsp;m in each second"
   ],
   "si": [
    "the data are in SI"
   ],
   "pasi": [
    "<i>l</i> = 340 · 5 = 1700&nbsp;m",
    "1700&nbsp;m = 1.7&nbsp;km. It is less than 30 seconds, so you take shelter at once."
   ],
   "r": "1700&nbsp;m; yes, you are in danger"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: is the storm coming or going?",
   "enunt": "At 16:00 the thunder came 12&nbsp;s after the flash and at 16:10 it came after 6&nbsp;s. By how many metres has the storm come closer?",
   "seDa": [
    "<i>t</i><sub>1</sub> = 12&nbsp;s",
    "<i>t</i><sub>2</sub> = 6&nbsp;s"
   ],
   "si": [
    "the data are in SI"
   ],
   "pasi": [
    "<i>l</i><sub>1</sub> = 340 · 12 = 4080&nbsp;m",
    "<i>l</i><sub>2</sub> = 340 · 6 = 2040&nbsp;m",
    "4080 − 2040 = 2040&nbsp;m"
   ],
   "r": "by 2040&nbsp;m; the storm is coming towards you"
  },
  {
   "t": "acasa",
   "titlu": "a storm diary",
   "h": "<p class='nev'><b>You need:</b> a watch with a second hand or a phone that is not plugged in, a notebook. Work only indoors, away from the window!</p><ol><li>When you see a flash, start the stopwatch.</li><li>Stop it at the thunder and write down the time.</li><li>Calculate the distance and repeat 5 times.</li></ol><p>Draw a graph. Is the storm coming or going? If there is no storm, count in the simulation.</p>"
  },
  {
   "t": "dezl",
   "id": "5-5",
   "opt": [
    "Thunder is produced later than lightning",
    "Sound travels much more slowly than light",
    "The clouds hold the sound back for a while"
   ],
   "c": 1,
   "h": "Lightning and thunder happen <b>at the same time</b>. Light covers a kilometre almost instantly, while sound needs about 3 seconds. So first you see and then you hear."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Lightning</b>: between clouds or inside a cloud. A <b>lightning strike</b>: between a cloud and the Earth.</p><p>A <b>lightning rod</b> leads the charges into the ground.</p><p>In a storm: indoors or in a car, not under a tree, not in the water.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "q",
    "l",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "Lightning",
    "lightning strike",
    "Thunder",
    "lightning rod"
   ]
  },
  {
   "t": "insg",
   "id": "5-5",
   "nume": "Lightning hunter"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Match the phenomenon with its description.",
   "st": [
    "lightning",
    "a lightning strike",
    "thunder"
   ],
   "dr": [
    "the noise of air expanding suddenly",
    "a discharge between two clouds",
    "a discharge between a cloud and the Earth"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "All three are linked to an electric discharge."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "How does a storm cloud become charged?",
   "opt": [
    "from the heat of the Sun",
    "by the rubbing and collision of ice crystals",
    "from the aerials on houses"
   ],
   "c": 1,
   "ex": "It is charging by rubbing on a gigantic scale."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "Buildings are protected from lightning by a lightning ___ .",
   "ex": "The metal rod is connected to the ground by a thick cable.",
   "c": [
    "rod",
    "conductor"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Thunder is produced a few seconds after lightning.",
   "c": false,
   "ex": "False. They are produced at the same time, but the sound arrives later."
  },
  {
   "id": "q5",
   "tip": "mult",
   "text": "What is right to do in a storm?",
   "opt": [
    "get out of the water",
    "shelter under a tall tree",
    "stay in a closed car",
    "move away from the window"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "A lonely tree is the highest point and gets struck."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Why is a lightning rod made of metal?",
   "opt": [
    "so that it does not rust",
    "metal is a conductor and takes the charges to the ground",
    "so that it is heavy"
   ],
   "c": 1,
   "ex": "A wooden rod could not conduct the charges and would catch fire."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "What are the balls of the electrostatic machine like after the spark?",
   "opt": [
    "neutral",
    "more strongly charged",
    "magnetised"
   ],
   "c": 0,
   "ex": "The electrons have passed through the air from the negative ball to the positive one."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Lightning can also appear in the smoke of a volcano.",
   "c": true,
   "ex": "True. The bits of ash become charged by rubbing."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Who showed that storm clouds are charged and invented the lightning rod?",
   "opt": [
    "Isaac Newton",
    "Benjamin Franklin",
    "Ernest Rutherford"
   ],
   "c": 1,
   "ex": "The kite experiment took place in 1752."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "When may you go outside again after a storm?",
   "opt": [
    "as soon as the rain stops",
    "30 minutes after the last thunder",
    "1 minute after the last thunder"
   ],
   "c": 1,
   "ex": "Lightning can strike several kilometres away from the rain."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "You hear the thunder 6&nbsp;s after the flash. How far away was the discharge?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 2040
    }
   ],
   "indiciu": "Sound covers 340 m in each second.",
   "rez": {
    "seDa": [
     "<i>t</i> = 6&nbsp;s"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "<i>l</i> = 340 · 6 = 2040&nbsp;m"
    ],
    "r": "2040&nbsp;m"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Lightning has struck 1700&nbsp;m from you. After how many seconds do you hear the thunder?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 5
    }
   ],
   "indiciu": "Divide the distance by 340.",
   "rez": {
    "seDa": [
     "<i>l</i> = 1700&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "<i>t</i> = 1700 : 340 = 5&nbsp;s"
    ],
    "r": "5&nbsp;s"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "At the first flash you counted 9&nbsp;s and at the second 4&nbsp;s. By how many metres has the storm come closer?",
   "cer": [
    {
     "l": "Δl",
     "u": "m",
     "v": 1700
    }
   ],
   "indiciu": "Find the difference in time, then multiply.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 9&nbsp;s",
     "<i>t</i><sub>2</sub> = 4&nbsp;s"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "9 − 4 = 5&nbsp;s",
     "340 · 5 = 1700&nbsp;m"
    ],
    "r": "1700&nbsp;m"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A storm is dangerous if less than 30&nbsp;s pass between the flash and the thunder. How many kilometres does this mean?",
   "cer": [
    {
     "l": "l",
     "u": "km",
     "v": 10.2
    }
   ],
   "indiciu": "Calculate in metres, then divide by 1000.",
   "rez": {
    "seDa": [
     "<i>t</i> = 30&nbsp;s"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "340 · 30 = 10&nbsp;200&nbsp;m",
     "10&nbsp;200 : 1000 = 10.2&nbsp;km"
    ],
    "r": "10.2&nbsp;km"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A lightning strike carries a charge of −15&nbsp;C to the ground. One coulomb is about 6.24 billion billion electrons. How many billion billion electrons have passed?",
   "cer": [
    {
     "l": "N",
     "u": "billion billion",
     "v": 93.6
    }
   ],
   "indiciu": "How many times does 1 C fit into 15 C?",
   "rez": {
    "seDa": [
     "<i>q</i> = −15&nbsp;C"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "15 · 6.24 = 93.6"
    ],
    "r": "93.6 billion billion electrons"
   }
  }
 ]
};
T["5-6"] = {
 "intro": "A magnet holds a note on the fridge, closes the cupboard door and shows the way through the forest. Today you find out what a magnet attracts, what its poles are and why a compass always points north.",
 "invata": [
  {
   "t": "mister",
   "id": "5-6",
   "q": "You cut a bar magnet exactly in the middle, between the red part and the blue part. What do you get?",
   "opt": [
    "One piece with only a north pole and one with only a south pole",
    "Two whole magnets, each with two poles",
    "Two pieces of iron with no magnetism"
   ],
   "c": 1
  },
  {
   "t": "p",
   "h": "<b>A stone with powers.</b> The ancient Greeks found near Magnesia a black rock that attracted iron. They called it <b>magnetite</b>, and the words “magnet” and “magnetism” come from the name of the place. Chinese navigators hung a small piece on a thread and made the first compass."
  },
  {
   "t": "fig",
   "id": "foto-forme56",
   "foto": "img/t56-forme.webp",
   "alt": "On a grey table: a bar magnet and a horseshoe magnet, red and blue, a cylindrical magnet, a magnetic needle on a stand and a black rock",
   "cap": "Magnets of different shapes (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 33.5,
     "y": 39.7,
     "t": "The bar magnet",
     "d": "In our textbook blue shows the north pole (N) and red the south pole (S). In other countries it may be the other way round, so check the letters.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 74.4,
     "y": 38.4,
     "t": "The horseshoe magnet",
     "d": "Its poles are close together, so it holds very well.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 24.3,
     "y": 70.8,
     "t": "The cylindrical magnet",
     "d": "Magnets like this are in loudspeakers and headphones.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 55.1,
     "y": 68.8,
     "t": "The magnetic needle",
     "d": "A small light magnet that can turn.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 74.4,
     "y": 72.8,
     "t": "Magnetite",
     "d": "A natural magnet found in the ground.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The magnet",
   "h": "<p>A <b>magnet</b> is a body that attracts objects made of iron, steel and some alloys of iron.</p><ul><li>By origin: <b>natural</b> (magnetite) and <b>artificial</b> (made in a factory).</li><li>By shape: bar, horseshoe, cylinder, magnetic needle.</li><li>By how long they last: <b>permanent</b> and <b>temporary</b>.</li></ul>"
  },
  {
   "t": "sim",
   "nume": "testmag6"
  },
  {
   "t": "exp",
   "titlu": "The nail that becomes a magnet",
   "h": "<ol><li>Touch a paper clip with an iron nail. Nothing happens.</li><li>Hold the end of the nail against a magnet and bring the other end near the clip. Now the nail attracts it!</li><li>Take the magnet away. The clip stays for a moment, then falls.</li></ol>"
  },
  {
   "t": "def",
   "titlu": "Magnetisation",
   "h": "<p><b>Magnetisation</b> is the phenomenon by which a body containing iron gains magnetic properties near a magnet.</p><p>A <b>permanent magnet</b> keeps its properties for a long time. A <b>temporary magnet</b>, such as the nail, loses them when you take the magnet away.</p>"
  },
  {
   "t": "fig",
   "id": "foto-clame56",
   "foto": "img/t56-clame.webp",
   "alt": "A red and blue bar magnet; many clips and nails cling to its ends and almost none to the middle",
   "cap": "Where does the magnet hold best? (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 21.6,
     "y": 48.9,
     "t": "The south pole",
     "d": "At the ends the attraction is strongest.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 77.8,
     "y": 48.9,
     "t": "The north pole",
     "d": "It attracts as many clips as the south pole.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 52.9,
     "t": "The neutral region",
     "d": "In the middle the magnet hardly attracts at all.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 34.2,
     "y": 75.4,
     "t": "The chain of clips",
     "d": "Each clip becomes a temporary magnet and holds the next one.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Magnetic poles",
   "h": "<p>The ends of a magnet, where the attraction is strongest, are called <b>magnetic poles</b>: the <b>north (N)</b> pole and the <b>south (S)</b> pole.</p><p>The middle of the magnet, where the attraction is weak, is called the <b>neutral region</b>.</p><p>The poles cannot be separated: every piece of a magnet has both N and S.</p>"
  },
  {
   "t": "def",
   "titlu": "How poles interact",
   "h": "<p><b>Like poles repel</b>: N with N, S with S.</p><p><b>Unlike poles attract</b>: N with S.</p><p>It resembles electric charges but is something different: a magnet does not attract bits of paper, and a rubbed pen has no magnetic poles.</p>"
  },
  {
   "t": "sim",
   "nume": "magneti6"
  },
  {
   "t": "stop",
   "q": "Two bars look the same. One end of the first attracts either end of the second. What can you say?",
   "opt": [
    "both are magnets",
    "only one of them is a magnet",
    "neither is a magnet"
   ],
   "c": 1,
   "ex": "Two magnets would repel in one of the attempts. Only repulsion proves that both bars are magnets.",
   "indiciu": "What would two like poles do?"
  },
  {
   "t": "fig",
   "id": "foto-pilitura56",
   "foto": "img/t56-pilitura.webp",
   "alt": "A bar magnet under a sheet of glass; iron filings have settled in curved lines running from one end to the other",
   "cap": "Iron filings draw the magnetic field (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 29.4,
     "y": 50.0,
     "t": "At the pole",
     "d": "The filings are densest: here the field is strongest.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 31.1,
     "t": "The curved lines",
     "d": "Each grain of iron becomes a tiny magnet and lines up along the field.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 17.1,
     "y": 82.0,
     "t": "Further away",
     "d": "The field weakens and the filings stay scattered.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The magnetic field",
   "h": "<p>Around any magnet there is a <b>magnetic field</b>. Through it the magnet acts at a distance, without touching.</p><p>The field is stronger near the poles and weakens with distance. It passes through paper, glass, wood and even your hand.</p>"
  },
  {
   "t": "sim",
   "nume": "camp6"
  },
  {
   "t": "fig",
   "id": "foto-busola56",
   "foto": "img/t56-busola.webp",
   "alt": "A hand holds a round brass compass on a forest path; the needle has a red half and a blue half",
   "cap": "A compass on a hike (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 56.9,
     "y": 57.1,
     "t": "The blue end",
     "d": "This is the north pole of the needle and it points north. On many hiking compasses, however, the red end shows north: read the instructions!",
     "k": [
      "p0"
     ]
    },
    {
     "x": 43.9,
     "y": 43.7,
     "t": "The red end",
     "d": "It points south.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 49.7,
     "t": "The axle",
     "d": "The needle turns freely on it. Hold the compass level.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 29.8,
     "y": 79.4,
     "t": "Be careful",
     "d": "Keep the compass away from phones, knives and cars: the iron and magnets in them fool it.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The magnetic needle, the compass and the Earth",
   "h": "<p>A <b>magnetic needle</b> is a small magnet that turns freely and shows the north–south direction. A <b>compass</b> is a magnetic needle placed above a dial with the directions.</p><p><b>The Earth is a gigantic magnet</b> surrounded by the Earth's magnetic field. Near the geographic North Pole lies the magnetic <b>south</b> pole: it attracts the north pole of the needle.</p><p>The magnetic poles do not coincide exactly with the geographic ones.</p>"
  },
  {
   "t": "sig",
   "titlu": "small magnets, big danger",
   "h": "<p>Never put magnets in your mouth! Two swallowed magnets attract each other through the walls of the intestine and injure it badly. If someone has swallowed magnets, tell an adult at once and phone 112. Strong magnets can crush your fingers. Keep them away from bank cards and from people with a pacemaker.</p>"
  },
  {
   "t": "stiai",
   "titlu": "a compass in a bird's head",
   "h": "<p>Pigeons, storks and even turtles sense the Earth's magnetic field. With its help they find their way over thousands of kilometres, even at night and under a cloudy sky.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the Earth has a shield",
   "h": "<p>The Earth's magnetic field protects us from the charged particles that come from the Sun. Some still reach the air near the poles and make it glow green and red: this is the polar aurora.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the train that does not touch the rails",
   "h": "<p>In China and Japan there are trains held in the air by magnets. With no friction against the rails, one of them exceeded 600 km/h in tests.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where magnets hide</b> <table class=\"tab\"><tr><th>Where</th><th>What the magnet is for</th></tr><tr><td>the fridge door</td><td>the magnetic seal closes the door tightly</td></tr><tr><td>headphones and the phone speaker</td><td>the magnet moves a membrane, which makes the sound</td></tr><tr><td>a screwdriver with a magnetised tip</td><td>it holds the screw so that it does not fall</td></tr><tr><td>a recycling centre</td><td>a large magnet separates iron cans from aluminium ones</td></tr><tr><td>a hospital</td><td>an MRI scanner uses a very strong magnet; nothing metallic may be taken in</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: cutting the magnet",
   "enunt": "A bar magnet is cut into 2 pieces, then each piece is cut into 2 again. How many magnets do you get and how many poles do they have together?",
   "seDa": [
    "2 cuts, each time in two"
   ],
   "si": [
    "nothing to convert"
   ],
   "pasi": [
    "The number of magnets: 2 · 2 = 4.",
    "Each has an N pole and an S pole, that is 2 poles.",
    "4 · 2 = 8 poles"
   ],
   "r": "4 magnets, 8 poles"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: two magnets or none?",
   "enunt": "A boy lifts 50&nbsp;g of nails with one magnet. He puts two such magnets side by side and cannot lift a single nail. Is this possible?",
   "seDa": [
    "<i>m</i> = 50&nbsp;g",
    "2 identical magnets"
   ],
   "si": [
    "<i>m</i> = 0.05&nbsp;kg"
   ],
   "pasi": [
    "If he puts them with the same pole down, the actions add up: 0.05 · 2 = 0.1&nbsp;kg.",
    "If he puts N next to S, one magnet cancels the action of the other."
   ],
   "r": "yes, if the poles are placed the opposite way"
  },
  {
   "t": "acasa",
   "titlu": "a compass on a plate",
   "h": "<p class='nev'><b>You need:</b> a sewing needle, a magnet, a small piece of cork or sponge, a plate of water. Work with an adult and take care of the needle.</p><ol><li>Stroke the needle with one end of the magnet 30 times, always in the same direction.</li><li>Put the needle on the cork in the middle of the plate of water.</li><li>Wait for it to settle. Turn the plate.</li></ol><p>The needle always returns to the same direction! Compare it with the compass on a phone. What kind of magnet has the needle become?</p>"
  },
  {
   "t": "dezl",
   "id": "5-6",
   "opt": [
    "One piece with only a north pole and one with only a south pole",
    "Two whole magnets, each with two poles",
    "Two pieces of iron with no magnetism"
   ],
   "c": 1,
   "h": "You get <b>two whole magnets</b>! New poles appear at the cut. A magnet is made of a great many tiny parts, each a small magnet with N and S. However much you cut, the poles cannot be separated."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>A magnet attracts <b>iron and steel</b>, not every metal.</p><p>Like poles: <b>repulsion</b>. Unlike poles: <b>attraction</b>. The poles cannot be separated.</p><p>Around a magnet there is a <b>magnetic field</b>. The Earth is a magnet too, which is why the <b>compass</b> works.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "m",
    "l"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "Magnetisation",
    "magnetic poles",
    "neutral region",
    "magnetic field",
    "compass"
   ]
  },
  {
   "t": "insg",
   "id": "5-6",
   "nume": "Captain with a compass"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "mult",
   "text": "What does a magnet attract?",
   "opt": [
    "an iron nail",
    "a copper wire",
    "a steel needle",
    "aluminium foil"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Copper and aluminium are metals, but a magnet does not attract them."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Match the pair of poles with what happens.",
   "st": [
    "N and N",
    "S and S",
    "N and S"
   ],
   "dr": [
    "they attract",
    "they repel, both north",
    "they repel, both south"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Like: repulsion. Unlike: attraction."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "The ends of a magnet, where the attraction is strongest, are the magnetic ___ .",
   "ex": "Every magnet has a north pole and a south pole.",
   "c": [
    "poles"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "If you cut a magnet you can get a piece with only a north pole.",
   "c": false,
   "ex": "False. Every piece has both poles."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Where does a bar magnet attract least?",
   "opt": [
    "at the north pole",
    "at the south pole",
    "in the middle"
   ],
   "c": 2,
   "ex": "The middle is the neutral region."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "What does an iron nail become while it is stuck to a magnet?",
   "opt": [
    "a temporary magnet",
    "a permanent magnet",
    "a charged body"
   ],
   "c": 0,
   "ex": "When you take the magnet away, the nail loses its magnetic properties."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Why does a compass point north?",
   "opt": [
    "one end of the needle is heavier",
    "the Earth is a gigantic magnet",
    "the wind turns it"
   ],
   "c": 1,
   "ex": "The needle lines up with the Earth's magnetic field."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "A magnetic field passes through paper and glass.",
   "c": true,
   "ex": "True. That is why a magnet can hold a sheet of paper on the fridge."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "You already have a magnet. How do you find out for certain that an iron bar is a magnet?",
   "opt": [
    "it is attracted by the magnet",
    "one of its ends is repelled by the magnet",
    "it feels cold"
   ],
   "c": 1,
   "ex": "Ordinary iron is attracted too. Only a magnet can be repelled."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "A child has swallowed two small magnets. What do you do?",
   "opt": [
    "you wait until tomorrow",
    "you tell an adult at once and phone 112",
    "you give them bread to eat"
   ],
   "c": 1,
   "ex": "The magnets attract each other inside the body and can injure the intestine. Every hour counts."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A magnet breaks into 3 pieces. How many poles do all the pieces have together?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 6
    }
   ],
   "indiciu": "Each piece has two poles.",
   "rez": {
    "seDa": [
     "3 pieces"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "3 · 2 = 6"
    ],
    "r": "6"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "A magnet lifts at most 50&nbsp;g of nails. One nail has a mass of 2&nbsp;g. How many nails does the magnet lift?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 25
    }
   ],
   "indiciu": "How many times does 2 g fit into 50 g?",
   "rez": {
    "seDa": [
     "<i>m</i> = 50&nbsp;g; one nail: 2&nbsp;g"
    ],
    "si": [
     "0.05&nbsp;kg; 0.002&nbsp;kg"
    ],
    "pasi": [
     "50 : 2 = 25"
    ],
    "r": "25"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A magnet touching paper clips lifts 24 of them. Each millimetre of card placed between them halves this number. How many clips does it lift through 3&nbsp;mm of card?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 3
    }
   ],
   "indiciu": "Divide by 2 three times.",
   "rez": {
    "seDa": [
     "24 clips",
     "3&nbsp;mm of card"
    ],
    "si": [
     "3&nbsp;mm = 0.003&nbsp;m"
    ],
    "pasi": [
     "24 : 2 = 12",
     "12 : 2 = 6",
     "6 : 2 = 3"
    ],
    "r": "3"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A magnet lifts 40&nbsp;g of nails. Three such magnets, placed with the same pole down, add up their actions. What mass do they lift together? Answer in kilograms.",
   "cer": [
    {
     "l": "m",
     "u": "kg",
     "v": 0.12
    }
   ],
   "indiciu": "First convert grams into kilograms.",
   "rez": {
    "seDa": [
     "<i>m</i><sub>1</sub> = 40&nbsp;g; 3 magnets"
    ],
    "si": [
     "<i>m</i><sub>1</sub> = 0.04&nbsp;kg"
    ],
    "pasi": [
     "3 · 0.04 = 0.12&nbsp;kg"
    ],
    "r": "0.12&nbsp;kg"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Four bar magnets lie in a row, end to end, and each repels its neighbour. The left end of the first magnet is N. How many N poles point to the right?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 2
    }
   ],
   "indiciu": "Draw the row: like poles face each other at every joint.",
   "rez": {
    "seDa": [
     "4 magnets; the first: N on the left"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "N–S | S–N | N–S | S–N",
     "The N pole is on the right of the second and fourth magnets."
    ],
    "r": "2"
   }
  }
 ]
};
P["c5-rezumat"] = {
 "tip": "rezumat",
 "cap": "c5",
 "titlu": "Review: Electric and magnetic phenomena",
 "sinteza": "<div class='sinteza'><div class='rd'><a class='nd a' href='#tema-5-1'><b>CHARGING</b><span>the body gains electric charge</span></a><i class='sg'>by</i><a class='nd b' href='#tema-5-1'><b>RUBBING</b><span>electrons pass from one body to another</span></a><a class='nd b' href='#tema-5-4'><b>CONTACT</b><span>charge of the same sign</span></a><a class='nd b' href='#tema-5-4'><b>INFLUENCE</b><span>without touching, opposite signs</span></a></div><div class='rd'><a class='nd c' href='#tema-5-1'><b>ELECTRIC CHARGE q</b><span>measured in coulombs (C)</span></a><i class='sg'>may be</i><a class='nd c' href='#tema-5-2'><b>POSITIVE (+)</b><span>electrons are missing</span></a><a class='nd a' href='#tema-5-2'><b>NEGATIVE (−)</b><span>extra electrons</span></a></div><div class='rd'><a class='nd d' href='#tema-5-3'><b>CONDUCTORS</b><span>metals, salt water, the human body</span></a><a class='nd d' href='#tema-5-3'><b>INSULATORS</b><span>plastic, glass, rubber, dry wood</span></a><i class='sg'>in nature</i><a class='nd e' href='#tema-5-5'><b>LIGHTNING</b><span>the lightning rod protects us</span></a></div><div class='rd'><a class='nd c' href='#tema-5-6'><b>MAGNETS</b><span>attract iron and steel</span></a><i class='sg'>have</i><a class='nd e' href='#tema-5-6'><b>TWO POLES: N AND S</b><span>like repel, unlike attract</span></a><a class='nd e' href='#tema-5-6'><b>MAGNETIC FIELD</b><span>the Earth is a magnet: the compass</span></a></div></div>",
 "reflectie": true,
 "cartonase": [
  [
   "Charging",
   "The phenomenon by which a body gains electric charge: by rubbing, contact or influence."
  ],
  [
   "Electric charge",
   "The physical quantity that shows how strongly a body is charged. SI unit: the coulomb (C)."
  ],
  [
   "How charges interact",
   "Same signs: they repel. Different signs: they attract."
  ],
  [
   "The atom",
   "A nucleus (protons + and neutrons) with electrons (−) around it. A neutral atom has as many electrons as protons."
  ],
  [
   "Positive and negative bodies",
   "Positive: it has lost electrons. Negative: it has gained electrons. Protons do not pass."
  ],
  [
   "Conductors and insulators",
   "Charges move easily through conductors (metals), but not through insulators (plastic, glass)."
  ],
  [
   "Contact of two identical balls",
   "The charges add up and are then shared equally between the balls."
  ],
  [
   "The electroscope",
   "The device that shows whether a body is charged: its leaves move apart."
  ],
  [
   "Lightning, lightning strike, thunder",
   "Lightning: between clouds. A strike: between a cloud and the Earth. Thunder: their sound."
  ],
  [
   "The poles of a magnet",
   "N and S, at the ends. They cannot be separated. In the middle is the neutral region."
  ],
  [
   "The magnetic field",
   "It exists around any magnet. Iron filings show its shape."
  ],
  [
   "The compass",
   "A free magnetic needle. It points north–south because the Earth is a magnet."
  ]
 ],
 "formule": [
  [
   "Charge after the contact of two identical balls",
   "<i>q</i> = <span class=\"fr\"><i><i>q</i><sub>1</sub> + <i>q</i><sub>2</sub></i><i>2</i></span>",
   "C"
  ],
  [
   "Distance to the storm",
   "<i>l</i> = 340 · <i>t</i>",
   "m"
  ],
  [
   "The neutral atom",
   "no. of electrons = no. of protons",
   ""
  ]
 ],
 "obiective": [
  "I can explain charging by rubbing with the help of electrons.",
  "I can say when two charged bodies attract and when they repel.",
  "I can describe the atom and say when it is neutral.",
  "I can give examples of conductors and insulators.",
  "I can find the charge of identical balls after contact.",
  "I can explain how an electroscope works.",
  "I can calculate the distance to a storm.",
  "I know how to protect myself from lightning and electric current.",
  "I can recognise the poles of a magnet and use a compass."
 ],
 "exemple": [
  {
   "niv": "usor",
   "text": "An atom has 11 protons and 10 electrons. Is it neutral? What is its charge?",
   "rez": {
    "seDa": [
     "11 protons; 10 electrons"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "11 − 10 = 1: one electron is missing"
    ],
    "r": "no; the charge is positive, +1<i>e</i>"
   }
  },
  {
   "niv": "usor",
   "text": "You saw the lightning and heard the thunder after 7&nbsp;s. How far away is the storm?",
   "rez": {
    "seDa": [
     "<i>t</i> = 7&nbsp;s"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "<i>l</i> = 340 · 7 = 2380&nbsp;m"
    ],
    "r": "2380&nbsp;m"
   }
  },
  {
   "niv": "mediu",
   "text": "Two identical metal balls have charges of +8&nbsp;μC and −2&nbsp;μC. What is the charge of each after contact?",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = +8&nbsp;μC",
     "<i>q</i><sub>2</sub> = −2&nbsp;μC"
    ],
    "si": [
     "+0.000 008&nbsp;C",
     "−0.000 002&nbsp;C"
    ],
    "pasi": [
     "the sum: 8 − 2 = +6&nbsp;μC",
     "6 : 2 = +3&nbsp;μC"
    ],
    "r": "+3&nbsp;μC"
   }
  },
  {
   "niv": "mediu",
   "text": "A magnet breaks into 5 pieces. How many north poles and how many south poles do the pieces have?",
   "rez": {
    "seDa": [
     "5 pieces"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "Each piece has one N pole and one S pole."
    ],
    "r": "5 N poles and 5 S poles"
   }
  },
  {
   "niv": "avansat",
   "text": "A ball has a charge of +7&nbsp;μC. After contact with an identical ball its charge is −3&nbsp;μC. What was the charge of the second ball?",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = +7&nbsp;μC",
     "<i>q</i> = −3&nbsp;μC"
    ],
    "si": [
     "+0.000 007&nbsp;C",
     "−0.000 003&nbsp;C"
    ],
    "pasi": [
     "sum of the charges: 2 · (−3) = −6&nbsp;μC",
     "<i>q</i><sub>2</sub> = −6 − 7 = −13&nbsp;μC"
    ],
    "r": "−13&nbsp;μC; after contact the balls repel"
   }
  }
 ]
};
P["c5-evaluare"] = {
 "tip": "evaluare",
 "cap": "c5",
 "titlu": "Test: Electric and magnetic phenomena",
 "timp": 45,
 "itemi": [
  {
   "id": "e1",
   "pct": 3,
   "tip": "multicomp",
   "text": "Complete the sentences so that they are true.",
   "rand": [
    {
     "text": "A body with as many positive charges as negative ones is ___ .",
     "c": [
      "neutral"
     ]
    },
    {
     "text": "The physical quantity that shows how strongly a body is charged is the electric ___ .",
     "c": [
      "charge"
     ]
    },
    {
     "text": "Buildings are protected from lightning by a lightning ___ .",
     "c": [
      "rod",
      "conductor"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "pct": 4,
   "tip": "pot",
   "text": "Match each body with its description.",
   "st": [
    "a gold ring",
    "a dry sheet of paper",
    "salt water",
    "a compass needle"
   ],
   "dr": [
    "an insulator",
    "a liquid conductor",
    "a metal conductor that a magnet does not attract",
    "a small magnet that turns freely",
    "a light source"
   ],
   "c": [
    2,
    0,
    1,
    3
   ]
  },
  {
   "id": "e3",
   "pct": 4,
   "tip": "multiaf",
   "text": "Decide whether the statements are true (T) or false (F).",
   "rand": [
    {
     "text": "Like magnetic poles attract.",
     "c": false
    },
    {
     "text": "The poles of a magnet cannot be separated from each other.",
     "c": true
    },
    {
     "text": "A neutral body becomes negative when it gains electrons.",
     "c": true
    },
    {
     "text": "When bodies are rubbed, protons pass from one to the other.",
     "c": false
    }
   ]
  },
  {
   "id": "e4",
   "pct": 3,
   "tip": "prob",
   "text": "The nucleus of an atom has 13 protons and 14 neutrons. The atom has lost 3 electrons. How many electrons are left, and how many particles are there in the nucleus?",
   "cer": [
    {
     "l": "electrons",
     "u": "",
     "v": 10,
     "p": 2
    },
    {
     "l": "in the nucleus",
     "u": "",
     "v": 27,
     "p": 1
    }
   ],
   "rez": {
    "seDa": [
     "13 protons; 14 neutrons",
     "lost 3 electrons"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "neutral: 13 electrons; 13 − 3 = 10",
     "13 + 14 = 27"
    ],
    "r": "10 electrons; 27 particles"
   }
  },
  {
   "id": "e5",
   "pct": 4,
   "tip": "prob",
   "text": "A metal ball has a charge of +9&nbsp;μC. It touches an identical ball with a charge of −5&nbsp;μC. Find the sum of the charges and the charge of each ball after contact.",
   "cer": [
    {
     "l": "the sum",
     "u": "μC",
     "v": 4,
     "p": 2
    },
    {
     "l": "<i>q</i>",
     "u": "μC",
     "v": 2,
     "p": 2
    }
   ],
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = +9&nbsp;μC",
     "<i>q</i><sub>2</sub> = −5&nbsp;μC"
    ],
    "si": [
     "+0.000 009&nbsp;C",
     "−0.000 005&nbsp;C"
    ],
    "pasi": [
     "9 − 5 = +4&nbsp;μC",
     "4 : 2 = +2&nbsp;μC",
     "They have the same sign, so they repel."
    ],
    "r": "+4&nbsp;μC; +2&nbsp;μC"
   }
  },
  {
   "id": "e6",
   "pct": 4,
   "tip": "prob",
   "text": "At the first flash you counted 15&nbsp;s until the thunder and at the second 10&nbsp;s. Find the distance to the second flash and by how much the storm has come closer (sound covers 340&nbsp;m per second).",
   "cer": [
    {
     "l": "<i>l</i><sub>2</sub>",
     "u": "m",
     "v": 3400,
     "p": 2
    },
    {
     "l": "Δ<i>l</i>",
     "u": "m",
     "v": 1700,
     "p": 2
    }
   ],
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 15&nbsp;s; <i>t</i><sub>2</sub> = 10&nbsp;s"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "<i>l</i><sub>2</sub> = 340 · 10 = 3400&nbsp;m",
     "Δ<i>l</i> = 340 · (15 − 10) = 1700&nbsp;m"
    ],
    "r": "3400&nbsp;m; 1700&nbsp;m"
   }
  },
  {
   "id": "e7",
   "pct": 3,
   "tip": "prob",
   "text": "A magnet lifts 60&nbsp;g of nails, each with a mass of 4&nbsp;g. The magnet then breaks into 3 pieces. How many nails did it lift, and how many poles do the pieces have together?",
   "cer": [
    {
     "l": "nails",
     "u": "",
     "v": 15,
     "p": 2
    },
    {
     "l": "poles",
     "u": "",
     "v": 6,
     "p": 1
    }
   ],
   "rez": {
    "seDa": [
     "60&nbsp;g; 4&nbsp;g; 3 pieces"
    ],
    "si": [
     "0.06&nbsp;kg; 0.004&nbsp;kg"
    ],
    "pasi": [
     "60 : 4 = 15",
     "3 · 2 = 6"
    ],
    "r": "15 nails; 6 poles"
   }
  }
 ]
};
})();
