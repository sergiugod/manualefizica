/* Capitolul VI „Fenomene optice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini;
T["6-1"] = {
 "intro": "Light is how we find out most things about the world. Today you find out where it comes from, why we see bodies that do not glow and what light can pass through.",
 "invata": [
  {
   "t": "mister",
   "id": "6-1",
   "q": "At night you enter a room with no light at all. There is a red apple on the table. What do you see after your eyes get used to the dark?",
   "opt": [
    "The apple, but grey",
    "Only the outline of the apple",
    "Nothing"
   ],
   "c": 2
  },
  {
   "t": "fig",
   "id": "foto-cinema61",
   "foto": "img/t61-cinema.webp",
   "alt": "In the evening people watch a large white screen in front of a museum with columns; strings of lit bulbs hang above them",
   "cap": "An open-air cinema (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 43.5,
     "y": 45.0,
     "t": "The screen",
     "d": "It is lit by the projector. It only scatters the light it receives, so it is an illuminated body.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.9,
     "y": 63.2,
     "t": "The projector box",
     "d": "The light source is here.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 28.3,
     "y": 23.1,
     "t": "The string of bulbs",
     "d": "Every lit bulb is an artificial light source.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 65.5,
     "y": 35.7,
     "t": "The museum",
     "d": "We see it because its walls scatter the light of the bulbs.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Light",
   "h": "<p><b>Light</b> is a form of energy that acts on the eye and lets us see.</p><p><b>Sight</b> is the sense by which we find out the shape, colour, size and motion of bodies. The part of physics that studies light is called <b>optics</b>, from the Greek word for sight.</p>"
  },
  {
   "t": "exp",
   "titlu": "Without light we cannot see",
   "h": "<ol><li>Close your eyes and cover them with your palms. What do you see?</li><li>Open them and look at a book. The light of the lamp falls on the page, the page scatters it and part of it reaches your eyes.</li><li>Switch off the lamp in the evening. The book is still there, but you no longer see it.</li></ol>"
  },
  {
   "t": "def",
   "titlu": "Luminous and illuminated bodies",
   "h": "<p><b>Luminous bodies</b>, or <b>light sources</b>, produce and emit light: the Sun, a lit bulb, a flame.</p><p><b>Illuminated bodies</b> scatter the light received from sources: a book, a tree, the Moon, the planets.</p>"
  },
  {
   "t": "sim",
   "nume": "surse6"
  },
  {
   "t": "fig",
   "id": "foto-naturale61",
   "foto": "img/t61-naturale.webp",
   "alt": "Fireflies glowing above the grass at the edge of a forest after sunset; there are stars in the sky",
   "cap": "Natural light sources (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 66.2,
     "y": 66.1,
     "t": "The firefly",
     "d": "It makes cold light: its body hardly warms up at all.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 68.5,
     "y": 18.3,
     "t": "The star",
     "d": "A gigantic ball of hot gas like the Sun, but very far away.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 48.9,
     "t": "The sky after sunset",
     "d": "The Sun can no longer be seen but it still lights the upper air, and the air scatters the light towards us. That is why it gets dark gradually.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 17.9,
     "y": 42.3,
     "t": "The forest",
     "d": "It is an illuminated body. It receives little light, so it can hardly be seen.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "fig",
   "id": "foto-artificiale61",
   "foto": "img/t61-artificiale.webp",
   "alt": "On a wooden table in the dark: a lit candle, an LED bulb, a flashlight and an oil lamp",
   "cap": "Artificial light sources (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 17.6,
     "y": 43.7,
     "t": "The candle",
     "d": "The flame gives light but even more heat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 38.5,
     "y": 51.6,
     "t": "The LED bulb",
     "d": "It gives a lot of light and warms up little, so it uses little energy.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 63.2,
     "y": 66.8,
     "t": "The flashlight",
     "d": "A mirror behind the bulb sends the light forward.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 83.1,
     "y": 63.5,
     "t": "The oil lamp",
     "d": "This is how your great-grandparents lit their homes.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 47.6,
     "y": 88.0,
     "t": "The table",
     "d": "It is an illuminated body.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Natural and artificial sources",
   "h": "<ul><li><b>Natural</b>: the Sun, the stars, lightning, the polar aurora, lava, fireflies, some deep-sea fish.</li><li><b>Artificial</b>, made by people: bulbs, flashlights, candles, phone screens, fireworks.</li></ul>"
  },
  {
   "t": "stop",
   "q": "The full Moon lights the road at night. What is it?",
   "opt": [
    "a natural light source",
    "a body lit by the Sun",
    "an artificial source"
   ],
   "c": 1,
   "ex": "The Moon does not produce light. It scatters part of the Sun's light towards us.",
   "indiciu": "Why do we not always see the whole Moon?"
  },
  {
   "t": "fig",
   "id": "foto-corpuri61",
   "foto": "img/t61-corpuri.webp",
   "alt": "Three square panels: clear glass, frosted glass and wood; the apple behind them is seen clearly, blurred and not at all",
   "cap": "The same apple, three materials (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 9.7,
     "y": 33.1,
     "t": "Clear glass",
     "d": "A transparent body: the apple is seen clearly.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.9,
     "y": 31.7,
     "t": "Frosted glass",
     "d": "A translucent body: light passes through but is scattered. You see the colour but not the details.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 81.5,
     "y": 50.3,
     "t": "Wood",
     "d": "An opaque body: light does not pass. The apple is behind it but you cannot see it.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Transparent, translucent, opaque",
   "h": "<ul><li><b>Transparent bodies</b>: light passes and you see clearly through them (air, glass, a thin layer of water).</li><li><b>Translucent bodies</b>: light passes but you cannot make out what is behind (frosted glass, fog, tracing paper).</li><li><b>Opaque bodies</b>: light does not pass (wood, metal, concrete, cardboard).</li></ul>"
  },
  {
   "t": "sim",
   "nume": "straturi6"
  },
  {
   "t": "p",
   "h": "<b>Thickness matters too.</b> One plastic sheet is almost perfectly transparent. Twenty sheets on top of one another, however, stop a lot of light. The water in a glass is transparent, but at the bottom of the ocean it is dark. No substance is perfectly transparent."
  },
  {
   "t": "sig",
   "titlu": "take care of your eyes",
   "h": "<p>Never look straight at the Sun, not even through sunglasses or binoculars: in a few seconds it can burn your retina, and you feel no pain. Do not point a laser or a strong flashlight at anyone's eyes. Read in good light that comes from the side opposite your writing hand.</p>"
  },
  {
   "t": "stiai",
   "titlu": "you see the past",
   "h": "<p>Light covers about 300 000 km in one second, but the stars are so far away that their light travels for years or even thousands of years. When you look at a star you see it as it was long ago.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the fish with a flashlight",
   "h": "<p>Deep in the ocean, where sunlight does not reach, the anglerfish has a kind of fishing rod on its head with a glowing tip. Small fish swim towards the light, straight into its mouth.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the Moon is darker than it looks",
   "h": "<p>The Moon scatters only about 12 out of every 100 parts of the light it receives, much like worn asphalt. It looks bright because we see it against a black sky.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: which material we choose</b> <table class=\"tab\"><tr><th>Where</th><th>Material</th><th>Why</th></tr><tr><td>the classroom window</td><td>transparent</td><td>light comes in and we can see outside</td></tr><tr><td>the bathroom window</td><td>translucent</td><td>light comes in but nobody sees you</td></tr><tr><td>bedroom blinds</td><td>opaque</td><td>you sleep in the dark</td></tr><tr><td>the lampshade</td><td>translucent</td><td>the light is soft and does not dazzle you</td></tr><tr><td>sunglasses</td><td>transparent but dark</td><td>they let through only part of the light</td></tr><tr><td>the medicine bottle</td><td>brown glass</td><td>it stops the light that spoils the medicine</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: sheets of tracing paper",
   "enunt": "A sheet of tracing paper lets half of the light through. The lamp sends 80 units of light towards it. How many units pass through 3 sheets on top of one another?",
   "seDa": [
    "80 units",
    "3 sheets"
   ],
   "si": [
    "nothing to convert"
   ],
   "pasi": [
    "after the first sheet: 80 : 2 = 40",
    "after the second: 40 : 2 = 20",
    "after the third: 20 : 2 = 10"
   ],
   "r": "10 units"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: how long does sunlight travel?",
   "enunt": "The Sun is 150&nbsp;000&nbsp;000&nbsp;km from the Earth. Light covers 300&nbsp;000&nbsp;km in each second. How long does it take to reach us?",
   "seDa": [
    "<i>l</i> = 150&nbsp;000&nbsp;000&nbsp;km",
    "300&nbsp;000&nbsp;km in each second"
   ],
   "si": [
    "150&nbsp;000&nbsp;000&nbsp;000&nbsp;m",
    "300&nbsp;000&nbsp;000&nbsp;m"
   ],
   "pasi": [
    "<i>t</i> = 150&nbsp;000&nbsp;000 : 300&nbsp;000 = 500&nbsp;s",
    "500&nbsp;s = 8&nbsp;min 20&nbsp;s"
   ],
   "r": "500&nbsp;s, that is 8&nbsp;min 20&nbsp;s"
  },
  {
   "t": "acasa",
   "titlu": "the materials detective",
   "h": "<p class='nev'><b>You need:</b> a flashlight, a dark room, ten objects: plastic film, a glass, a paper napkin, a book, baking paper, a leaf…</p><ol><li>Put the object between the flashlight and the wall.</li><li>Look at the wall: is it lit, dimly lit or dark?</li><li>Write the object in a table with three columns.</li></ol><p>Put a drop of oil on a sheet of paper. What has changed? How many napkins do you have to stack so that no light passes?</p>"
  },
  {
   "t": "dezl",
   "id": "6-1",
   "opt": [
    "The apple, but grey",
    "Only the outline of the apple",
    "Nothing"
   ],
   "c": 2,
   "h": "You see <b>nothing</b>. The apple does not produce light, and without a source it has nothing to scatter towards your eyes. At home you still see something at night because a little light remains: from the street, the Moon, an LED."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Sources</b> emit light, <b>illuminated bodies</b> scatter it.</p><p>Sources: <b>natural</b> and <b>artificial</b>.</p><p>Bodies: <b>transparent</b>, <b>translucent</b>, <b>opaque</b>. Thickness matters too.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "l",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "light sources",
    "Illuminated bodies",
    "Transparent bodies",
    "Translucent bodies",
    "Opaque bodies"
   ]
  },
  {
   "t": "insg",
   "id": "6-1",
   "nume": "Friend of light"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "mult",
   "text": "Which of these are light sources?",
   "opt": [
    "the Sun",
    "the Moon",
    "a firefly",
    "a mirror"
   ],
   "c": [
    0,
    2
   ],
   "ex": "The Moon and the mirror only send on the light they receive."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Match the material with its kind.",
   "st": [
    "window glass",
    "fog",
    "a concrete wall"
   ],
   "dr": [
    "opaque",
    "transparent",
    "translucent"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Light passes through fog but you do not see clearly."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "Bodies that produce and emit light are called light ___ .",
   "ex": "They are also called luminous bodies.",
   "c": [
    "sources"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "In complete darkness we can see a white wall.",
   "c": false,
   "ex": "False. The wall does not emit light."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "When is a TV screen a light source?",
   "opt": [
    "always",
    "when it is switched on",
    "never"
   ],
   "c": 1,
   "ex": "Switched off, it only scatters the light of the room, so it is an illuminated body."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Why is it dark at the bottom of the ocean although water is transparent?",
   "opt": [
    "the thick layer of water stops the light",
    "the water there is opaque because of the salt",
    "light cannot enter water"
   ],
   "c": 0,
   "ex": "Transparency depends on the thickness of the layer."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Which material do you choose for a bathroom window?",
   "opt": [
    "transparent",
    "translucent",
    "opaque"
   ],
   "c": 1,
   "ex": "It lets light in but nobody can see inside."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Lightning is a natural light source.",
   "c": true,
   "ex": "True. The very hot air glows."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Why is it not dark immediately after sunset?",
   "opt": [
    "the Earth emits light",
    "the Moon rises at once",
    "the upper air is still lit by the Sun"
   ],
   "c": 2,
   "ex": "The air scatters light towards us. This is twilight."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "How can you look at the Sun safely?",
   "opt": [
    "through sunglasses",
    "you do not look straight at it",
    "through binoculars"
   ],
   "c": 1,
   "ex": "Its light can burn the retina without any pain."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A film lets half of the light through. How many units out of 60 do 2 films on top of each other let through?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 15
    }
   ],
   "indiciu": "Divide by 2 twice.",
   "rez": {
    "seDa": [
     "60 units; 2 films"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "60 : 2 = 30",
     "30 : 2 = 15"
    ],
    "r": "15"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "The Moon scatters 12 out of every 100 units of light. How many units does it scatter out of 500?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 60
    }
   ],
   "indiciu": "How many times does 100 fit into 500?",
   "rez": {
    "seDa": [
     "12 out of 100"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "500 : 100 = 5",
     "5 · 12 = 60"
    ],
    "r": "60"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "Light covers 300&nbsp;000&nbsp;km in each second. The Moon is 384&nbsp;000&nbsp;km away. In how many seconds does light reach us from the Moon?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 1.28
    }
   ],
   "indiciu": "Divide the distance by 300 000.",
   "rez": {
    "seDa": [
     "<i>l</i> = 384&nbsp;000&nbsp;km"
    ],
    "si": [
     "<i>l</i> = 384&nbsp;000&nbsp;000&nbsp;m"
    ],
    "pasi": [
     "<i>t</i> = 384&nbsp;000 : 300&nbsp;000 = 1.28&nbsp;s"
    ],
    "r": "1.28&nbsp;s"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Light travels from the Sun to Mars in 760&nbsp;s. How many million kilometres is it from the Sun to Mars?",
   "cer": [
    {
     "l": "l",
     "u": "million km",
     "v": 228
    }
   ],
   "indiciu": "300 000 km = 0.3 million km.",
   "rez": {
    "seDa": [
     "<i>t</i> = 760&nbsp;s",
     "0.3&nbsp;million&nbsp;km in each second"
    ],
    "si": [
     "the time is in SI"
    ],
    "pasi": [
     "760 · 0.3 = 228"
    ],
    "r": "228 million kilometres"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A 4&nbsp;mm pane stops 10 out of every 100 units of light. A window has two such panes. How many units out of 100 pass through it?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 81
    }
   ],
   "indiciu": "The second pane stops 10 out of 100 of the remaining light.",
   "rez": {
    "seDa": [
     "4&nbsp;mm; 2 panes"
    ],
    "si": [
     "4&nbsp;mm = 0.004&nbsp;m"
    ],
    "pasi": [
     "after the first pane: 100 − 10 = 90",
     "the second stops 90 : 10 = 9",
     "90 − 9 = 81"
    ],
    "r": "81"
   }
  }
 ]
};
T["6-2"] = {
 "intro": "Why can you not see round a corner? Why does a shadow have the shape of the body? How do you line up a fence without a string? One rule answers all of these: light travels in a straight line.",
 "invata": [
  {
   "t": "mister",
   "id": "6-2",
   "q": "At night a pupil walks along the roadside in dark blue clothes. The headlights reach 60 m. From what distance does the driver notice him?",
   "opt": [
    "From about 60 m",
    "From about 40 m",
    "From less than 20 m"
   ],
   "c": 2
  },
  {
   "t": "fig",
   "id": "foto-raze62",
   "foto": "img/t62-raze.webp",
   "alt": "A forest in the morning; straight bands of light pass between the tree tops and reach a path",
   "cap": "Sunbeams in the mist (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 43.9,
     "y": 43.7,
     "t": "The beam of light",
     "d": "Its edges are straight: light travels in a straight line.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 17.2,
     "t": "The gap in the branches",
     "d": "The light passes here. The leaves stop the rest.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 18.6,
     "y": 43.7,
     "t": "The mist",
     "d": "Tiny drops scatter light towards us. Without them we would not see the rays from the side.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 46.1,
     "y": 74.1,
     "t": "The lit path",
     "d": "The rays reach here. The rest stays in shadow.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>How does light spread?</b> From the Sun, a bulb or a candle light leaves in all directions. From a spotlight, a headlight or a flashlight it leaves in the form of a band."
  },
  {
   "t": "exp",
   "titlu": "The three cards",
   "h": "<ol><li>Make a small hole in the middle of three equal cards.</li><li>Stand them up one behind another and put a flashlight behind the first one.</li><li>Look through the last one: you see the light only when the holes are on the same straight line. Move the middle card a little and the light disappears.</li></ol>"
  },
  {
   "t": "sim",
   "nume": "cartoane6"
  },
  {
   "t": "def",
   "titlu": "The propagation of light",
   "h": "<p>The <b>propagation of light</b> is its passing through all the points between the source and the receiver (eye, screen).</p><p>In a <b>transparent and homogeneous</b> medium light travels <b>in a straight line</b>.</p><p><b>Homogeneous</b> means the same at all points, like clean water in a glass.</p>"
  },
  {
   "t": "fig",
   "id": "foto-laser62",
   "foto": "img/t62-laser.webp",
   "alt": "In a dark laboratory with a little smoke: a thin green ray and, below it, the wide band of a flashlight; there are two spots on the wall",
   "cap": "The laser and the flashlight (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 41.7,
     "y": 33.1,
     "t": "The laser beam",
     "d": "Very narrow. It is the closest thing to a ray of light.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 88.5,
     "y": 33.1,
     "t": "The small spot",
     "d": "After a few metres it is almost as small as at the start.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 46.1,
     "y": 63.5,
     "t": "The flashlight beam",
     "d": "It widens: it is a divergent beam.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 88.9,
     "y": 68.8,
     "t": "The large spot",
     "d": "The further the wall, the larger and dimmer the spot.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The beam and the ray of light",
   "h": "<p>A <b>beam of light</b> is the limited region of space through which light travels.</p><p>A <b>ray of light</b> is a very narrow beam. We draw it as a straight line with an arrow.</p><ul><li><b>parallel</b>: the rays stay at the same distance (laser, starlight);</li><li><b>divergent</b>: the rays leave from one point and move apart (flashlight);</li><li><b>convergent</b>: the rays meet at one point (light after a magnifying glass).</li></ul>"
  },
  {
   "t": "sim",
   "nume": "fascicule6"
  },
  {
   "t": "fig",
   "id": "foto-gard62",
   "foto": "img/t62-gard.webp",
   "alt": "A farmer by the first post of a long wooden fence; the posts stand one behind another as far as the eye can see",
   "cap": "A straight fence without a string (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 24.6,
     "y": 45.0,
     "t": "The first post",
     "d": "Put your eye next to it and look along the fence.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 43.9,
     "y": 43.7,
     "t": "The second post",
     "d": "If the fence is straight, it hides all the others.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 64.4,
     "y": 29.8,
     "t": "The far posts",
     "d": "A crooked post is seen at once: it sticks out of the line.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stop",
   "q": "Why can you not see a classmate who is round the corner of the school?",
   "opt": [
    "the light from him goes straight and does not bend round the corner",
    "the light gets tired on the way",
    "the wall emits light"
   ],
   "c": 0,
   "ex": "You can hear him but not see him. To see him you need a mirror.",
   "indiciu": "Draw the path of the light from your classmate to your eye."
  },
  {
   "t": "fig",
   "id": "foto-drum62",
   "foto": "img/t62-drum.webp",
   "alt": "A country road at night seen from a car; two people walk along the roadside, one in dark clothes and one in a reflective vest",
   "cap": "Be seen at night! (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 63.1,
     "y": 45.0,
     "t": "Dark clothes",
     "d": "They scatter little light. The driver notices them only from about 18 m.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 70.7,
     "y": 56.9,
     "t": "The reflective vest",
     "d": "It sends the light of the headlights back towards the car. It is seen from about 200 m.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 41.7,
     "y": 58.2,
     "t": "The headlight beam",
     "d": "Dipped headlights shine down and near. Main beam shines far but dazzles those ahead.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "sim",
   "nume": "drum6"
  },
  {
   "t": "sig",
   "titlu": "on the road at night",
   "h": "<p>Wear a reflective band, badge or vest, especially in winter when it gets dark early. If there is no pavement, walk on the left side, facing the cars. On a bicycle switch on the white light in front and the red one at the back. The fact that you see the car does not mean the driver sees you!</p>"
  },
  {
   "t": "sig",
   "titlu": "a laser is not a toy",
   "h": "<p>Its beam stays narrow and strong over tens of metres. Do not point it at eyes, animals, cars or aeroplanes: it can injure the retina or blind a pilot.</p>"
  },
  {
   "t": "stiai",
   "titlu": "pictures through a hole",
   "h": "<p>If light enters a dark room through a small hole, an upside-down picture of the street appears on the opposite wall! The rays go straight: those from above arrive below and those from below arrive above. This is how the idea of the camera was born.</p>"
  },
  {
   "t": "stiai",
   "titlu": "rays that seem to spread out",
   "h": "<p>Sunbeams between clouds look like a fan. In fact they are almost parallel! They seem to spread out for the same reason that railway tracks seem to meet in the distance.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where we use the straight path of light</b> <table class=\"tab\"><tr><th>Who</th><th>How they use it</th></tr><tr><td>a builder</td><td>a laser level draws a perfectly straight line on the wall</td></tr><tr><td>a carpenter</td><td>looks along a plank to see whether it is warped</td></tr><tr><td>a pupil</td><td>checks a ruler by looking along its edge</td></tr><tr><td>a road engineer</td><td>lines up poles when designing a road</td></tr><tr><td>a shop</td><td>the door opens when you break a beam of light</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the flashlight spot",
   "enunt": "A flashlight beam is 4&nbsp;cm wide where it leaves. At 1&nbsp;m the spot on the wall is 14&nbsp;cm wide. How wide is the spot at 3&nbsp;m?",
   "seDa": [
    "at the exit 4&nbsp;cm",
    "at 1&nbsp;m: 14&nbsp;cm"
   ],
   "si": [
    "4&nbsp;cm = 0.04&nbsp;m",
    "14&nbsp;cm = 0.14&nbsp;m"
   ],
   "pasi": [
    "On each metre it widens by 14 − 4 = 10&nbsp;cm.",
    "At 3&nbsp;m: 4 + 3 · 10 = 34&nbsp;cm."
   ],
   "r": "34&nbsp;cm = 0.34&nbsp;m"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: is there time to brake?",
   "enunt": "At 50&nbsp;km/h a car needs about 28&nbsp;m to stop. Blue clothes are seen from 18&nbsp;m and yellow ones from 37&nbsp;m. In which case does it stop in time, and with how much to spare?",
   "seDa": [
    "stopping: 28&nbsp;m",
    "18&nbsp;m; 37&nbsp;m"
   ],
   "si": [
    "the data are in SI"
   ],
   "pasi": [
    "blue: 18 &lt; 28, it is 28 − 18 = 10&nbsp;m short",
    "yellow: 37 &gt; 28, there are 37 − 28 = 9&nbsp;m to spare"
   ],
   "r": "only with yellow clothes, with 9&nbsp;m to spare"
  },
  {
   "t": "acasa",
   "titlu": "a pinhole box",
   "h": "<p class='nev'><b>You need:</b> a shoe box, tracing paper, a needle, sticky tape. An adult does the cutting.</p><ol><li>Cut a window in one end of the box and tape the tracing paper over it.</li><li>Make a small hole with the needle in the opposite end.</li><li>Point the hole at a bright window, but never at the Sun. Cover your head with a coat and look at the paper.</li></ol><p>The picture is upside down! Draw two rays that explain why.</p>"
  },
  {
   "t": "dezl",
   "id": "6-2",
   "opt": [
    "From about 60 m",
    "From about 40 m",
    "From less than 20 m"
   ],
   "c": 2,
   "h": "From <b>less than 20 m</b>! The headlights reach further, but dark clothes send back very little light. At 50 km/h the car needs about 28 m to stop. A reflective item is seen from about 200 m and can save your life."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p>In a transparent, homogeneous medium light travels <b>in a straight line</b>.</p><p>A ray is a very narrow beam.</p><p>Beams: <b>parallel</b>, <b>divergent</b>, <b>convergent</b>.</p>"
  },
  {
   "t": "marimi",
   "lista": [
    "l",
    "t"
   ]
  },
  {
   "t": "concepte",
   "lista": [
    "propagation of light",
    "Homogeneous",
    "beam of light",
    "ray of light"
   ]
  },
  {
   "t": "insg",
   "id": "6-2",
   "nume": "Master of rays"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "In a transparent, homogeneous medium light travels in a ___ line.",
   "ex": "We say that the propagation is rectilinear.",
   "c": [
    "straight"
   ]
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Match the beam with its description.",
   "st": [
    "parallel",
    "divergent",
    "convergent"
   ],
   "dr": [
    "the rays meet at one point",
    "the rays stay at the same distance",
    "the rays move apart"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "A flashlight gives a divergent beam and a laser an almost parallel one."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "A ray of light is a very wide beam.",
   "c": false,
   "ex": "False. It is a very narrow beam."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "What kind of beams reach us from distant stars?",
   "opt": [
    "convergent",
    "parallel",
    "very divergent"
   ],
   "c": 1,
   "ex": "The star is so far away that the rays arrive almost parallel."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "How do you quickly check whether a ruler is straight?",
   "opt": [
    "you weigh it",
    "you look along its edge",
    "you put it in water"
   ],
   "c": 1,
   "ex": "Light goes straight, so any bend can be seen."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Why can sunbeams be seen in mist?",
   "opt": [
    "the drops scatter light towards our eyes",
    "the mist produces light",
    "light stops in mist"
   ],
   "c": 0,
   "ex": "A ray that does not reach the eye cannot be seen."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "What helps a driver see you at night?",
   "opt": [
    "a reflective vest",
    "black clothes",
    "a reflective band",
    "a flashlight that is on"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Black clothes hardly scatter any light."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "The clean water in a glass is a homogeneous medium.",
   "c": true,
   "ex": "True. It is the same at all points."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "You move the flashlight away from the wall. What happens to the spot?",
   "opt": [
    "it grows and becomes dimmer",
    "it shrinks and becomes brighter",
    "it does not change"
   ],
   "c": 0,
   "ex": "The same light is spread over a larger area."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "You look through a ring held 1 cm and then 20 cm from your eye. When do you see more?",
   "opt": [
    "when it is near",
    "when it is far",
    "the same"
   ],
   "c": 0,
   "ex": "The rays passing the edges of the ring open wider when the ring is near."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A flashlight beam widens by 12&nbsp;cm on each metre. By how many centimetres does it widen over 4&nbsp;m?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 48
    }
   ],
   "indiciu": "Multiply.",
   "rez": {
    "seDa": [
     "12&nbsp;cm; 4&nbsp;m"
    ],
    "si": [
     "12&nbsp;cm = 0.12&nbsp;m"
    ],
    "pasi": [
     "12 · 4 = 48&nbsp;cm"
    ],
    "r": "48&nbsp;cm"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Red clothes are seen at night from 24&nbsp;m and a reflective vest from 200&nbsp;m. By how many metres further is the vest seen?",
   "cer": [
    {
     "l": "Δl",
     "u": "m",
     "v": 176
    }
   ],
   "indiciu": "Subtract the distances.",
   "rez": {
    "seDa": [
     "24&nbsp;m; 200&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "200 − 24 = 176&nbsp;m"
    ],
    "r": "176&nbsp;m"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A car covers 14.5&nbsp;m in each second. The driver notices the vest from 200&nbsp;m and white clothes from 55&nbsp;m. How many seconds earlier does he notice the vest?",
   "cer": [
    {
     "l": "Δt",
     "u": "s",
     "v": 10
    }
   ],
   "indiciu": "How many metres are there between the two places?",
   "rez": {
    "seDa": [
     "200&nbsp;m; 55&nbsp;m",
     "14.5&nbsp;m in each second"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "200 − 55 = 145&nbsp;m",
     "145 : 14.5 = 10&nbsp;s"
    ],
    "r": "10&nbsp;s"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A straight fence has 6 posts, 2.5&nbsp;m apart. What is the distance between the first post and the last one?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 12.5
    }
   ],
   "indiciu": "How many gaps are there between 6 posts?",
   "rez": {
    "seDa": [
     "6 posts; 2.5&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "6 − 1 = 5 gaps",
     "5 · 2.5 = 12.5&nbsp;m"
    ],
    "r": "12.5&nbsp;m"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A flashlight beam is 5&nbsp;cm wide at the exit. At 2&nbsp;m the spot is 35&nbsp;cm wide. At what distance, in metres, is the spot 80&nbsp;cm wide?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 5
    }
   ],
   "indiciu": "First find by how much it widens on one metre.",
   "rez": {
    "seDa": [
     "5&nbsp;cm; 35&nbsp;cm; 80&nbsp;cm",
     "<i>l</i><sub>1</sub> = 2&nbsp;m"
    ],
    "si": [
     "0.05&nbsp;m; 0.35&nbsp;m; 0.8&nbsp;m"
    ],
    "pasi": [
     "(35 − 5) : 2 = 15&nbsp;cm",
     "80 − 5 = 75&nbsp;cm",
     "75 : 15 = 5&nbsp;m"
    ],
    "r": "5&nbsp;m"
   }
  }
 ]
};
})();
