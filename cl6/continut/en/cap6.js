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
T["6-3"] = {
 "intro": "Your shadow follows you everywhere, but it is not a body: it is the place light does not reach. Today you find out why some shadows have sharp edges and others do not, and how to tell the time with them.",
 "invata": [
  {
   "t": "mister",
   "id": "6-3",
   "q": "At noon on a summer day your shadow is short. What is it like at noon in winter?",
   "opt": [
    "Just as short",
    "Much longer",
    "Even shorter"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-teatru63",
   "foto": "img/t63-teatru.webp",
   "alt": "Children watch a cloth screen lit from behind, with the shadows of a deer and a tree on it",
   "cap": "The shadow theatre (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 51.0,
     "y": 15.2,
     "t": "The light source",
     "d": "The lamp is behind the cloth.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.4,
     "y": 45.0,
     "t": "The deer's shadow",
     "d": "The cardboard figure is opaque, so it stops the light.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.2,
     "y": 29.1,
     "t": "The cloth",
     "d": "It is translucent: light passes and is scattered towards the audience.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 67.0,
     "y": 33.1,
     "t": "The tree's shadow",
     "d": "If the artist moves the figure nearer the lamp, the shadow grows.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The shadow",
   "h": "<p>A <b>shadow</b> is the region behind an opaque body that the direct light of the source does not reach.</p><p>Three things are needed for it to appear: a <b>light source</b>, an <b>opaque body</b> and a <b>surface</b> on which it can be seen.</p>"
  },
  {
   "t": "fig",
   "id": "foto-mar63",
   "foto": "img/t63-mar.webp",
   "alt": "In the dark a flashlight lights an apple hanging on a thread; on the wall there is its shadow, larger than the apple",
   "cap": "The apple and its shadow (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 11.9,
     "y": 52.9,
     "t": "The flashlight",
     "d": "A small source: the shadow has sharp edges.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.3,
     "y": 56.9,
     "t": "The apple",
     "d": "The opaque body. The side facing the flashlight is lit.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 80.7,
     "y": 52.9,
     "t": "The shadow",
     "d": "It has the shape of the apple and is larger, because the rays move apart.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 93.8,
     "y": 43.7,
     "t": "The lit wall",
     "d": "The rays that pass by the apple arrive here.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "The growing shadow",
   "h": "<ol><li>In a dark room hold your hand between a flashlight and a wall.</li><li>Move your hand nearer the flashlight, then nearer the wall. When is the shadow larger?</li><li>Now put a white sheet in front of the flashlight. What has happened to the edges of the shadow?</li></ol>"
  },
  {
   "t": "sim",
   "nume": "umbra6"
  },
  {
   "t": "fig",
   "id": "foto-penumbra63",
   "foto": "img/t63-penumbra.webp",
   "alt": "On a wall there is a very dark circle surrounded by a grey ring; in front of it a ball on a stand",
   "cap": "Umbra and penumbra (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 49.6,
     "t": "The umbra",
     "d": "No ray from the lamp arrives here.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 65.8,
     "y": 49.6,
     "t": "The penumbra",
     "d": "Rays from only a part of the lamp arrive here.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 86.3,
     "y": 49.6,
     "t": "The lit region",
     "d": "From here the whole lamp could be seen.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 36.5,
     "y": 79.4,
     "t": "The ball",
     "d": "The opaque body.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The penumbra",
   "h": "<p>The <b>penumbra</b> is the region lit by only a part of the source. It appears around the umbra when the light source is <b>large</b>.</p><p>A small source gives a shadow with sharp edges. A large source gives an umbra and a penumbra.</p><p>The umbra and the penumbra prove that light travels in a straight line.</p>"
  },
  {
   "t": "def",
   "titlu": "What the shadow depends on",
   "h": "<ul><li>on the position of the source: the shadow always falls on the opposite side;</li><li>on the distance between body and source: nearer the source, a larger shadow;</li><li>on the distance between body and screen: further from the screen, a larger shadow;</li><li>on the size of the source: a large source gives blurred edges.</li></ul>"
  },
  {
   "t": "stop",
   "q": "In an operating theatre the lamps are very large and have many bulbs. Why?",
   "opt": [
    "to warm the room",
    "so that the doctor's hands cast no shadow",
    "to look nice"
   ],
   "c": 1,
   "ex": "Light comes from many directions: if one bulb is covered, the others light the spot.",
   "indiciu": "What does a large source do to a shadow?"
  },
  {
   "t": "fig",
   "id": "foto-ceas63",
   "foto": "img/t63-ceas.webp",
   "alt": "A stone sundial in a garden; a triangular bronze rod casts its shadow on the engraved lines",
   "cap": "The sundial (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 53.2,
     "y": 33.1,
     "t": "The gnomon",
     "d": "The rod that casts the shadow. It points north.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 67.0,
     "y": 56.6,
     "t": "The shadow",
     "d": "Its edge shows the hour.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 47.6,
     "y": 62.2,
     "t": "The hour lines",
     "d": "The shadow passes over each in turn, from morning to evening.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>The oldest clock.</b> In the morning the Sun is low in the east and shadows are long and point west. At noon it is highest and shadows are shortest. In the evening they are long again, pointing east. The Egyptians used this “clock” more than 3000 years ago."
  },
  {
   "t": "sim",
   "nume": "ceas6"
  },
  {
   "t": "sig",
   "titlu": "shade protects you, but not always",
   "h": "<p>In summer, between 11 and 16 o'clock, stay in the shade: the Sun is high and can burn your skin. The shadow rule: if your shadow is shorter than you, you need a hat and sun cream. Do not sit in the shade of a parked car or a machine: the driver cannot see you!</p>"
  },
  {
   "t": "stiai",
   "titlu": "Eratosthenes measured the Earth with a shadow",
   "h": "<p>About 2200 years ago the Greek scholar Eratosthenes compared the noon shadows in two Egyptian cities. From their difference he worked out the distance around the Earth, and he was only slightly wrong!</p>"
  },
  {
   "t": "stiai",
   "titlu": "night is a shadow",
   "h": "<p>When evening falls, you are actually entering the shadow of the Earth! The half facing the Sun is lit and the other is in shadow. The Earth turns and carries you from day into night.</p>"
  },
  {
   "t": "stiai",
   "titlu": "coloured shadows",
   "h": "<p>If you light a body with two flashlights, one red and one green, two shadows appear: one green and one red! Each shadow is lit by the other flashlight.</p>"
  },
  {
   "t": "p",
   "h": "<b>From everyday life: where shadows help us</b> <table class=\"tab\"><tr><th>Where</th><th>What the shadow is for</th></tr><tr><td>trees in the school yard</td><td>in the shade the asphalt may be more than 10 °C cooler</td></tr><tr><td>an X-ray</td><td>the picture is a shadow: bones stop the rays more than flesh does</td></tr><tr><td>at the desk</td><td>put the lamp on the side opposite your writing hand, so that you cast no shadow</td></tr><tr><td>in the garden</td><td>shade-loving plants are put on the north side of the house</td></tr><tr><td>on the Moon</td><td>from the length of shadows astronomers find the height of mountains</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: how tall is the tree?",
   "enunt": "A vertical stick 1&nbsp;m long has a 0.5&nbsp;m shadow. At the same moment the tree's shadow is 4&nbsp;m long. How tall is the tree?",
   "seDa": [
    "the stick: 1&nbsp;m, shadow 0.5&nbsp;m",
    "the tree's shadow: 4&nbsp;m"
   ],
   "si": [
    "the data are in SI"
   ],
   "pasi": [
    "The stick is 1 : 0.5 = 2 times as long as its shadow.",
    "So is the tree: 2 · 4 = 8&nbsp;m."
   ],
   "r": "8&nbsp;m"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: the shadow in the theatre",
   "enunt": "A figure 20&nbsp;cm tall stands 1&nbsp;m from the lamp, and the screen is 3&nbsp;m from the lamp. How tall is the shadow?",
   "seDa": [
    "20&nbsp;cm",
    "1&nbsp;m; 3&nbsp;m"
   ],
   "si": [
    "20&nbsp;cm = 0.2&nbsp;m"
   ],
   "pasi": [
    "The screen is 3 : 1 = 3 times as far as the figure.",
    "The shadow is 3 times as large: 3 · 20 = 60&nbsp;cm."
   ],
   "r": "60&nbsp;cm = 0.6&nbsp;m"
  },
  {
   "t": "acasa",
   "titlu": "a sundial in the yard",
   "h": "<p class='nev'><b>You need:</b> a straight stick, a pot of soil, a large sheet of cardboard, a pencil, a sunny day.</p><ol><li>Push the stick into the pot and stand it on the cardboard in a place that is sunny all day.</li><li>Every hour mark the tip of the shadow and write down the time.</li><li>The next day read the time from the cardboard, without a watch.</li></ol><p>When was the shadow shortest? It is not exactly at 12 o'clock! Try again in a month: are the marks still right?</p>"
  },
  {
   "t": "dezl",
   "id": "6-3",
   "opt": [
    "Just as short",
    "Much longer",
    "Even shorter"
   ],
   "c": 1,
   "h": "In winter the shadow is <b>much longer</b>. The Sun rises only a little above the horizon and its rays come in almost flat. In Chișinău a child 1.5 m tall has a noon shadow of about 0.7 m in June and over 4 m in December."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Umbra</b>: no direct light arrives here. <b>Penumbra</b>: only part of it arrives.</p><p>Small source: sharp edges. Large source: umbra and penumbra.</p><p>The shadow of bodies changes during the day: this is how a <b>sundial</b> works.</p>"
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
    "shadow",
    "penumbra",
    "sundial"
   ]
  },
  {
   "t": "insg",
   "id": "6-3",
   "nume": "Master of shadows"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "The region lit by only a part of the source is called the ___ .",
   "ex": "It appears around the umbra when the source is large.",
   "c": [
    "penumbra"
   ]
  },
  {
   "id": "q2",
   "tip": "mult",
   "text": "What is needed for a shadow to appear on a wall?",
   "opt": [
    "a light source",
    "an opaque body",
    "a mirror",
    "the wall, as a screen"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "A mirror is not needed."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "A shadow confirms that light travels in a straight line.",
   "c": true,
   "ex": "True. If light went round the body, there would be no shadow."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "You move your hand nearer the flashlight. What does the shadow on the wall do?",
   "opt": [
    "it grows",
    "it shrinks",
    "it disappears"
   ],
   "c": 0,
   "ex": "The hand stops a larger part of the beam."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "When is a tree's shadow shortest?",
   "opt": [
    "in the morning",
    "at noon",
    "in the evening"
   ],
   "c": 1,
   "ex": "That is when the Sun is highest."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "In the morning the Sun is in the east. Which way does your shadow point?",
   "opt": [
    "to the east",
    "to the west",
    "to the south"
   ],
   "c": 1,
   "ex": "The shadow falls on the side opposite the source."
  },
  {
   "id": "q7",
   "tip": "pot",
   "text": "Match the source with the shadow it gives.",
   "st": [
    "a small flashlight",
    "a large frosted lamp",
    "a completely cloudy sky"
   ],
   "dr": [
    "almost no shadow",
    "a shadow with sharp edges",
    "an umbra and a penumbra"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "A cloudy sky gives light from all sides."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "A clean pane of glass casts a shadow as dark as a board does.",
   "c": false,
   "ex": "False. Glass is transparent: light passes through it."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "What is night?",
   "opt": [
    "the shadow of the Moon",
    "the shadow of the Earth",
    "the Sun switched off"
   ],
   "c": 1,
   "ex": "The side opposite the Sun is in the Earth's own shadow."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Why can a sundial not be used all the time?",
   "opt": [
    "without the Sun there is no shadow",
    "the rod wears out",
    "the shadow stops at noon"
   ],
   "c": 0,
   "ex": "At night and under a cloudy sky a sundial does not work."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A pole is 3 times as tall as its shadow. The shadow is 2&nbsp;m long. How tall is the pole?",
   "cer": [
    {
     "l": "h",
     "u": "m",
     "v": 6
    }
   ],
   "indiciu": "Multiply the shadow by 3.",
   "rez": {
    "seDa": [
     "shadow: 2&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "3 · 2 = 6&nbsp;m"
    ],
    "r": "6&nbsp;m"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "At 9 o'clock a stick's shadow was 180&nbsp;cm long and at 12 o'clock it was 70&nbsp;cm. By how many centimetres did it get shorter?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 110
    }
   ],
   "indiciu": "Subtract the lengths.",
   "rez": {
    "seDa": [
     "180&nbsp;cm; 70&nbsp;cm"
    ],
    "si": [
     "1.8&nbsp;m; 0.7&nbsp;m"
    ],
    "pasi": [
     "180 − 70 = 110&nbsp;cm"
    ],
    "r": "110&nbsp;cm"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A pupil 1.5&nbsp;m tall has a 1&nbsp;m shadow. At the same moment the school's shadow is 8&nbsp;m long. How tall is the school?",
   "cer": [
    {
     "l": "h",
     "u": "m",
     "v": 12
    }
   ],
   "indiciu": "How many times taller is the pupil than his shadow?",
   "rez": {
    "seDa": [
     "1.5&nbsp;m; 1&nbsp;m; 8&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "1.5 : 1 = 1.5",
     "1.5 · 8 = 12&nbsp;m"
    ],
    "r": "12&nbsp;m"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "A figure 15&nbsp;cm tall is 50&nbsp;cm from the lamp and the screen is 200&nbsp;cm from the lamp. How tall is the shadow?",
   "cer": [
    {
     "l": "h",
     "u": "cm",
     "v": 60
    }
   ],
   "indiciu": "How many times further is the screen than the figure?",
   "rez": {
    "seDa": [
     "15&nbsp;cm; 50&nbsp;cm; 200&nbsp;cm"
    ],
    "si": [
     "0.15&nbsp;m; 0.5&nbsp;m; 2&nbsp;m"
    ],
    "pasi": [
     "200 : 50 = 4",
     "4 · 15 = 60&nbsp;cm"
    ],
    "r": "60&nbsp;cm"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "A figure 10&nbsp;cm tall must cast a 50&nbsp;cm shadow on a screen 3&nbsp;m from the lamp. How far from the lamp, in metres, do you place it?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 0.6
    }
   ],
   "indiciu": "The shadow is 5 times as large, so the screen is 5 times as far.",
   "rez": {
    "seDa": [
     "10&nbsp;cm; 50&nbsp;cm; 3&nbsp;m"
    ],
    "si": [
     "0.1&nbsp;m; 0.5&nbsp;m; 3&nbsp;m"
    ],
    "pasi": [
     "50 : 10 = 5",
     "3 : 5 = 0.6&nbsp;m"
    ],
    "r": "0.6&nbsp;m"
   }
  }
 ]
};
T["6-4"] = {
 "intro": "Day turns dark, birds fall silent and stars appear in the sky. People used to fear eclipses, but they are only gigantic shadows. Today you find out who shades whom and how to watch safely.",
 "invata": [
  {
   "t": "mister",
   "id": "6-4",
   "q": "The Sun is 400 times as large as the Moon. How can the Moon cover it completely?",
   "opt": [
    "The Moon grows during the eclipse",
    "The Sun is also about 400 times as far away",
    "The Sun goes out for a few minutes"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-soare64",
   "foto": "img/t64-soare.webp",
   "alt": "A black disc surrounded by white light in an almost dark sky; there is an orange band on the horizon and people watching on a hill",
   "cap": "A total solar eclipse (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 50.0,
     "y": 33.1,
     "t": "The Moon",
     "d": "We see its unlit side. It covers the Sun completely.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 61.8,
     "y": 27.1,
     "t": "The solar corona",
     "d": "The hot thin gas around the Sun. It can be seen only during total eclipses.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 77.0,
     "y": 29.5,
     "t": "A planet",
     "d": "The sky darkens so much that planets and bright stars appear.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.4,
     "y": 66.8,
     "t": "The horizon",
     "d": "It stays bright: the Moon's shadow ends there.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "The eclipse",
   "h": "<p>An <b>eclipse</b> is the total or partial disappearance, for a short time, of the image of a celestial body.</p><p>It takes place when <b>the Sun, the Moon and the Earth are on the same straight line</b> and one of them enters another's shadow or covers it.</p>"
  },
  {
   "t": "def",
   "titlu": "Solar and lunar eclipses",
   "h": "<ul><li><b>Solar eclipse</b>: the Moon is <b>between the Sun and the Earth</b>, at new Moon. The Moon's shadow falls on a small area of the Earth.</li><li><b>Lunar eclipse</b>: the Earth is <b>between the Sun and the Moon</b>, at full Moon. The Moon enters the Earth's shadow and this can be seen from the whole night side.</li></ul>"
  },
  {
   "t": "sim",
   "nume": "eclipsa6"
  },
  {
   "t": "p",
   "h": "<b>Why is there no eclipse every month?</b> The Moon's path is slightly tilted relative to the Earth's path. Usually the Moon passes above or below the shadow. Only a few times a year do the three bodies really lie on a straight line."
  },
  {
   "t": "def",
   "titlu": "Total, partial, annular",
   "h": "<ul><li><b>Total</b>: you are in the Moon's <b>umbra</b> and the Sun's disc is completely covered. It lasts at most 7.5 minutes.</li><li><b>Partial</b>: you are in the Moon's <b>penumbra</b> and see part of the Sun.</li><li><b>Annular</b>: the Moon is further from the Earth and looks too small; a bright ring is left around it.</li></ul>"
  },
  {
   "t": "sim",
   "nume": "discuri6"
  },
  {
   "t": "sig",
   "titlu": "how to watch a solar eclipse",
   "h": "<p>Never look at the Sun with the naked eye, not even when it is almost completely covered: the strip that is left can burn your retina without any pain. Use only <b>special eclipse glasses</b>, unscratched and marked ISO 12312-2, together with an adult. Smoked glass, sunglasses, X-ray films and CDs <b>do not protect you</b>. Do not look through binoculars or a telescope, not even with the glasses on. You can safely watch a lunar eclipse with the naked eye.</p>"
  },
  {
   "t": "fig",
   "id": "foto-ochelari64",
   "foto": "img/t64-ochelari.webp",
   "alt": "A teacher and several pupils in the school yard look at the sky through cardboard glasses with silver film",
   "cap": "Eclipse glasses (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 36.6,
     "y": 19.8,
     "t": "The special film",
     "d": "It lets through less than one ten-thousandth of the light. Through it you see nothing but the Sun.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 47.6,
     "y": 58.2,
     "t": "Check the film",
     "d": "If it is scratched or has a hole, throw the glasses away.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 67.3,
     "y": 25.1,
     "t": "The two-step rule",
     "d": "First put the glasses on, then raise your head. At the end look down, then take them off.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "fig",
   "id": "foto-luna64",
   "foto": "img/t64-luna.webp",
   "alt": "A reddish full Moon in a starry sky above the roofs of a village",
   "cap": "A total lunar eclipse (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 57.4,
     "y": 34.7,
     "t": "The red Moon",
     "d": "It is in the Earth's shadow. A little red light that has passed through the air around the Earth still reaches it.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 37.1,
     "y": 42.7,
     "t": "The stars",
     "d": "They are seen better than at an ordinary full Moon because the sky is darker.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 47.6,
     "y": 84.7,
     "t": "The village",
     "d": "You need no special glasses for this show.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stop",
   "q": "An astronaut is on the Moon during a total lunar eclipse. What does he see?",
   "opt": [
    "the Earth covers the Sun",
    "the Moon covers the Earth",
    "nothing unusual"
   ],
   "c": 0,
   "ex": "For him it is a solar eclipse: a black Earth surrounded by a red ring of lit air.",
   "indiciu": "Which body is in the middle?"
  },
  {
   "t": "fig",
   "id": "foto-telescop64",
   "foto": "img/t64-telescop.webp",
   "alt": "An open white dome on a mountain at night; a large telescope is seen inside, with the Milky Way above",
   "cap": "The astronomical observatory (illustrative image). Move the mouse over the numbers or tap them.",
   "pts": [
    {
     "x": 52.1,
     "y": 52.9,
     "t": "The telescope",
     "d": "It gathers the faint light of the stars with a large mirror.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.0,
     "y": 52.9,
     "t": "The dome",
     "d": "It turns so that the telescope can look in any direction.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 33.1,
     "t": "The Milky Way",
     "d": "Billions of stars, too far away to be seen one by one.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Eclipses at home.</b> In Chișinău there is an observatory at the Technical University. On 25 October 2022 a partial solar eclipse was seen from the Republic of Moldova. The next partial eclipse that will be easy to see is on <b>2 August 2027</b>, around 12:30, when the Moon will cover almost 40 % of the Sun's disc. A total lunar eclipse will be visible on the evening of <b>31 December 2028</b>."
  },
  {
   "t": "stiai",
   "titlu": "an eclipse stopped a war",
   "h": "<p>It is said that in 585 BC, during a battle between the Lydians and the Medes, day turned into night. The soldiers were frightened, laid down their arms and made peace.</p>"
  },
  {
   "t": "stiai",
   "titlu": "the shadow runs faster than a plane",
   "h": "<p>The Moon's shadow crosses the Earth at more than 1700 km/h. In 1973 scientists chased it in the supersonic Concorde and stayed in the dark for 74 minutes!</p>"
  },
  {
   "t": "stiai",
   "titlu": "eclipses repeat",
   "h": "<p>The astronomers of antiquity noticed that eclipses come back in the same order after 18 years, 11 days and 8 hours. This interval is called a <b>saros</b> and allowed them to predict eclipses.</p>"
  },
  {
   "t": "p",
   "h": "<b>Compare the two eclipses</b> <table class=\"tab\"><tr><th>What we compare</th><th>Solar eclipse</th><th>Lunar eclipse</th></tr><tr><td>in the middle is</td><td>the Moon</td><td>the Earth</td></tr><tr><td>phase of the Moon</td><td>new Moon</td><td>full Moon</td></tr><tr><td>when we see it</td><td>in the daytime</td><td>at night</td></tr><tr><td>where it is seen from</td><td>from a narrow area</td><td>from the whole night side</td></tr><tr><td>how long totality lasts</td><td>7.5 minutes at most</td><td>up to about 100 minutes</td></tr><tr><td>do you need special glasses?</td><td>yes, always</td><td>no</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: why do they look the same size?",
   "enunt": "The Sun is 1&nbsp;400&nbsp;000&nbsp;km wide and the Moon 3500&nbsp;km. The Sun is 150&nbsp;000&nbsp;000&nbsp;km away and the Moon 384&nbsp;000&nbsp;km. How many times larger and how many times further is the Sun?",
   "seDa": [
    "diameters: 1&nbsp;400&nbsp;000&nbsp;km; 3500&nbsp;km",
    "distances: 150&nbsp;000&nbsp;000&nbsp;km; 384&nbsp;000&nbsp;km"
   ],
   "si": [
    "we compare in km"
   ],
   "pasi": [
    "1&nbsp;400&nbsp;000 : 3500 = 400",
    "150&nbsp;000&nbsp;000 : 384&nbsp;000 ≈ 390",
    "The numbers are almost equal, so the discs look the same size."
   ],
   "r": "400 times larger and about 390 times further"
  },
  {
   "t": "exemplu",
   "titlu": "Solved problem: how long does the eclipse last?",
   "enunt": "On 25 October 2022 the partial eclipse began in Chișinău at 12:26 and ended at 14:51. How long did it last? Express it in seconds.",
   "seDa": [
    "12:26; 14:51"
   ],
   "si": [
    "<i>t</i> = ? s"
   ],
   "pasi": [
    "from 12:26 to 14:26 there are 2 h; another 25 min",
    "2 h 25 min = 120 + 25 = 145 min",
    "145 · 60 = 8700 s"
   ],
   "r": "145 min = 8700 s"
  },
  {
   "t": "acasa",
   "titlu": "an eclipse in your room",
   "h": "<p class='nev'><b>You need:</b> a lamp without a shade (the Sun), a globe or a large ball (the Earth), a ping-pong ball on a stick (the Moon).</p><ol><li>In a dark room put the lamp and the globe 2 m apart.</li><li>Move the “Moon” around the globe. Stop when its shadow falls on the globe.</li><li>Take it to the opposite side, into the shadow of the globe.</li></ol><p>Which eclipse is it in each case? Raise the ball a little: why is there no eclipse any more? Do not look straight at the bulb.</p>"
  },
  {
   "t": "dezl",
   "id": "6-4",
   "opt": [
    "The Moon grows during the eclipse",
    "The Sun is also about 400 times as far away",
    "The Sun goes out for a few minutes"
   ],
   "c": 1,
   "h": "The Sun is 400 times larger but also about <b>400 times further away</b>. That is why the two discs look the same size in the sky! It is a lucky coincidence: nowhere else in the Solar System do eclipses fit so well."
  },
  {
   "t": "ret",
   "titlu": "Remember",
   "h": "<p><b>Solar</b> eclipse: Sun – <b>Moon</b> – Earth. In the daytime, at new Moon.</p><p><b>Lunar</b> eclipse: Sun – <b>Earth</b> – Moon. At night, at full Moon.</p><p>Eclipses are explained by the straight-line propagation of light. Look at the Sun <b>only</b> through special glasses.</p>"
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
    "Solar eclipse",
    "Lunar eclipse",
    "Total",
    "Partial",
    "Annular"
   ]
  },
  {
   "t": "insg",
   "id": "6-4",
   "nume": "Young astronomer"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "In what order are the bodies during a solar eclipse?",
   "opt": [
    "Sun – Earth – Moon",
    "Sun – Moon – Earth",
    "Moon – Sun – Earth"
   ],
   "c": 1,
   "ex": "The Moon covers the Sun, so it is in the middle."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "A lunar eclipse takes place at ___ Moon.",
   "ex": "That is when the Earth is between the Sun and the Moon.",
   "c": [
    "full"
   ]
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Match the solar eclipse with what is seen.",
   "st": [
    "total",
    "partial",
    "annular"
   ],
   "dr": [
    "a bright ring",
    "the solar corona",
    "a “bitten” Sun"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "The ring appears when the Moon is further from the Earth."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Smoked glass is good protection for watching a solar eclipse.",
   "c": false,
   "ex": "False. It does not stop all the dangerous rays. Use only special glasses marked ISO 12312-2."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Why is there no eclipse every month?",
   "opt": [
    "the Moon sometimes stops",
    "the Moon's path is tilted",
    "clouds hide it"
   ],
   "c": 1,
   "ex": "Usually the Moon passes above or below the shadow."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Why is the Moon reddish in a total lunar eclipse?",
   "opt": [
    "it heats up",
    "red light that has passed through the Earth's air reaches it",
    "it emits red light"
   ],
   "c": 1,
   "ex": "It is the light of all the sunrises and sunsets on the Earth."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "What is true about a lunar eclipse?",
   "opt": [
    "it is seen at night",
    "it can be watched with the naked eye",
    "it is seen only from a very narrow area",
    "the Moon enters the Earth's shadow"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "It is seen from the whole night side of the Earth."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "A person in the Moon's penumbra sees a partial solar eclipse.",
   "c": true,
   "ex": "True. He sees part of the Sun's disc."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "What do eclipses prove about light?",
   "opt": [
    "that it travels in a straight line",
    "that it goes round large bodies",
    "that it is produced by the Moon"
   ],
   "c": 0,
   "ex": "That is why celestial bodies have shadows."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "What do you do if the film of your eclipse glasses is scratched?",
   "opt": [
    "use them for a short time",
    "throw them away and do not look without protection",
    "put sunglasses over them"
   ],
   "c": 1,
   "ex": "Enough light can pass through the scratch to injure the retina."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "A total lunar eclipse lasted 100 minutes and a total solar eclipse 5 minutes. How many times longer did the lunar one last?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 20
    }
   ],
   "indiciu": "Divide.",
   "rez": {
    "seDa": [
     "100&nbsp;min; 5&nbsp;min"
    ],
    "si": [
     "6000&nbsp;s; 300&nbsp;s"
    ],
    "pasi": [
     "100 : 5 = 20"
    ],
    "r": "20"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "The longest total solar eclipse of the 21st century, on 22 July 2009, lasted 6&nbsp;min 39&nbsp;s. How many seconds is that?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 399
    }
   ],
   "indiciu": "There are 60 s in a minute.",
   "rez": {
    "seDa": [
     "<i>t</i> = 6&nbsp;min 39&nbsp;s"
    ],
    "si": [
     "<i>t</i> = ? s"
    ],
    "pasi": [
     "6 · 60 = 360",
     "360 + 39 = 399&nbsp;s"
    ],
    "r": "399&nbsp;s"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "A saros is 18 years (and 11 days) long. In which year does the eclipse of August 2027 repeat?",
   "cer": [
    {
     "l": "year",
     "u": "",
     "v": 2045
    }
   ],
   "indiciu": "Add 18 years.",
   "rez": {
    "seDa": [
     "August 2027; 18 years"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "2027 + 18 = 2045"
    ],
    "r": "2045"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "In a model the Earth is a ball 12&nbsp;cm wide. The real Moon is 4 times smaller and its distance is 30 Earth diameters. How many metres from the “Earth” do you place the “Moon”?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 3.6
    }
   ],
   "indiciu": "Calculate in centimetres, then convert.",
   "rez": {
    "seDa": [
     "12&nbsp;cm; 30"
    ],
    "si": [
     "12&nbsp;cm = 0.12&nbsp;m"
    ],
    "pasi": [
     "30 · 0.12 = 3.6&nbsp;m"
    ],
    "r": "3.6&nbsp;m"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "The Moon's shadow crosses a country at 0.7&nbsp;km in each second and is 140&nbsp;km wide. How many seconds does the darkness last in a town crossed by the middle of the shadow?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 200
    }
   ],
   "indiciu": "The whole shadow must pass over the town.",
   "rez": {
    "seDa": [
     "<i>l</i> = 140&nbsp;km",
     "0.7&nbsp;km in each second"
    ],
    "si": [
     "140&nbsp;000&nbsp;m; 700&nbsp;m"
    ],
    "pasi": [
     "<i>t</i> = 140&nbsp;000 : 700 = 200&nbsp;s"
    ],
    "r": "200&nbsp;s = 3&nbsp;min 20&nbsp;s"
   }
  }
 ]
};
P["c6-rezumat"] = {
 "tip": "rezumat",
 "cap": "c6",
 "titlu": "Review: Optical phenomena",
 "sinteza": "<div class='sinteza'><div class='rd'><a class='nd c' href='#tema-6-1'><b>LIGHT</b><span>a form of energy the eye senses</span></a><i class='sg'>comes from</i><a class='nd b' href='#tema-6-1'><b>NATURAL SOURCES</b><span>the Sun, stars, lightning, fireflies</span></a><a class='nd b' href='#tema-6-1'><b>ARTIFICIAL SOURCES</b><span>bulb, flashlight, candle</span></a></div><div class='rd'><a class='nd a' href='#tema-6-1'><b>ILLUMINATED BODIES</b><span>scatter the light received</span></a><i class='sg'>may be</i><a class='nd d' href='#tema-6-1'><b>TRANSPARENT</b><span>you see clearly through them</span></a><a class='nd d' href='#tema-6-1'><b>TRANSLUCENT</b><span>light passes but you see unclearly</span></a><a class='nd d' href='#tema-6-1'><b>OPAQUE</b><span>light does not pass</span></a></div><div class='rd'><a class='nd e' href='#tema-6-2'><b>IN A STRAIGHT LINE</b><span>in a transparent homogeneous medium</span></a><i class='sg'>in beams</i><a class='nd e' href='#tema-6-2'><b>PARALLEL</b><span>laser, starlight</span></a><a class='nd e' href='#tema-6-2'><b>DIVERGENT</b><span>flashlight</span></a><a class='nd e' href='#tema-6-2'><b>CONVERGENT</b><span>light after a magnifying glass</span></a></div><div class='rd'><a class='nd a' href='#tema-6-3'><b>UMBRA AND PENUMBRA</b><span>behind an opaque body</span></a><i class='sg'>explain</i><a class='nd c' href='#tema-6-4'><b>SOLAR ECLIPSE</b><span>Sun – Moon – Earth</span></a><a class='nd c' href='#tema-6-4'><b>LUNAR ECLIPSE</b><span>Sun – Earth – Moon</span></a></div></div>",
 "reflectie": true,
 "cartonase": [
  [
   "Light source",
   "A body that produces and emits light. It can be natural or artificial."
  ],
  [
   "Illuminated body",
   "It scatters the light received from a source: a book, the Moon."
  ],
  [
   "Transparent body",
   "Light passes and you see clearly through it: air, glass."
  ],
  [
   "Translucent body",
   "Light passes but you cannot make out what is behind: frosted glass, fog."
  ],
  [
   "Opaque body",
   "Light does not pass: wood, metal."
  ],
  [
   "Straight-line propagation",
   "In a transparent, homogeneous medium light travels in a straight line."
  ],
  [
   "Ray of light",
   "A very narrow beam of light. It is drawn as a straight line with an arrow."
  ],
  [
   "Beams of light",
   "Parallel, divergent and convergent."
  ],
  [
   "The umbra",
   "The region that the direct light of the source does not reach."
  ],
  [
   "The penumbra",
   "The region lit by only a part of the source. It appears with large sources."
  ],
  [
   "Solar eclipse",
   "The Moon is between the Sun and the Earth, at new Moon."
  ],
  [
   "Lunar eclipse",
   "The Earth is between the Sun and the Moon, at full Moon."
  ]
 ],
 "formule": [
  [
   "Size of the shadow for a small source",
   "shadow = body · <span class=\"fr\"><i>source–screen distance</i><i>source–body distance</i></span>",
   "m"
  ],
  [
   "Height of a body from its shadow",
   "<i>h</i> = body's shadow · <span class=\"fr\"><i>stick</i><i>stick's shadow</i></span>",
   "m"
  ],
  [
   "Distance covered by light in one second",
   "300&nbsp;000&nbsp;km",
   ""
  ]
 ],
 "obiective": [
  "I can tell light sources from illuminated bodies.",
  "I can give examples of transparent, translucent and opaque bodies.",
  "I can show by an experiment that light goes straight.",
  "I can recognise parallel, divergent and convergent beams.",
  "I can draw the shadow of a body using rays.",
  "I can explain the umbra and the penumbra.",
  "I can find the height of a tree from its shadow.",
  "I can describe a solar and a lunar eclipse.",
  "I know how to protect my eyes and how to be seen on the road at night."
 ],
 "exemple": [
  {
   "niv": "usor",
   "text": "Choose the light sources: the Sun, a mirror, a firefly, the Moon, a lit bulb.",
   "rez": {
    "seDa": [
     "5 bodies"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "The mirror and the Moon send on the light they receive."
    ],
    "r": "the Sun, the firefly, the lit bulb"
   }
  },
  {
   "niv": "usor",
   "text": "A film stops 1/4 of the light. How many units out of 200 pass?",
   "rez": {
    "seDa": [
     "200 units"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "200 : 4 = 50",
     "200 − 50 = 150"
    ],
    "r": "150 units"
   }
  },
  {
   "niv": "mediu",
   "text": "A 1&nbsp;m stick has a 0.8&nbsp;m shadow. The shadow of a block of flats is 16&nbsp;m long. How tall is the block?",
   "rez": {
    "seDa": [
     "1&nbsp;m; 0.8&nbsp;m; 16&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "1 : 0.8 = 1.25",
     "1.25 · 16 = 20&nbsp;m"
    ],
    "r": "20&nbsp;m"
   }
  },
  {
   "niv": "mediu",
   "text": "A ball 10&nbsp;cm wide is 40&nbsp;cm from a small bulb, and the wall is 160&nbsp;cm from the bulb. How wide is the shadow?",
   "rez": {
    "seDa": [
     "10&nbsp;cm; 40&nbsp;cm; 160&nbsp;cm"
    ],
    "si": [
     "0.1&nbsp;m; 0.4&nbsp;m; 1.6&nbsp;m"
    ],
    "pasi": [
     "160 : 40 = 4",
     "4 · 10 = 40&nbsp;cm"
    ],
    "r": "40&nbsp;cm = 0.4&nbsp;m"
   }
  },
  {
   "niv": "avansat",
   "text": "Light covers 300&nbsp;000&nbsp;km per second. A light signal sent to the Moon returns after 2.56&nbsp;s. How far away is the Moon?",
   "rez": {
    "seDa": [
     "<i>t</i> = 2.56&nbsp;s",
     "300&nbsp;000&nbsp;km per second"
    ],
    "si": [
     "300&nbsp;000&nbsp;000&nbsp;m"
    ],
    "pasi": [
     "one way only: 2.56 : 2 = 1.28&nbsp;s",
     "300&nbsp;000 · 1.28 = 384&nbsp;000&nbsp;km"
    ],
    "r": "384&nbsp;000&nbsp;km"
   }
  }
 ]
};
P["c6-evaluare"] = {
 "tip": "evaluare",
 "cap": "c6",
 "titlu": "Test: Optical phenomena",
 "timp": 45,
 "itemi": [
  {
   "id": "e1",
   "pct": 3,
   "tip": "multicomp",
   "text": "Complete the sentences so that they are true.",
   "rand": [
    {
     "text": "A very narrow beam of light is called a ___ of light.",
     "c": [
      "ray"
     ]
    },
    {
     "text": "The region that the direct light of the source does not reach is the ___ .",
     "c": [
      "umbra",
      "shadow"
     ]
    },
    {
     "text": "During a solar eclipse, between the Sun and the Earth is the ___ .",
     "c": [
      "Moon",
      "moon"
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
    "a star",
    "the flame of a gas cooker",
    "the Moon",
    "fog"
   ],
   "dr": [
    "an illuminated body",
    "a translucent medium",
    "a natural light source",
    "an artificial light source",
    "a perfectly transparent body"
   ],
   "c": [
    2,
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
     "text": "All bodies that produce light are natural light sources.",
     "c": false
    },
    {
     "text": "Bodies that do not let light pass are called transparent.",
     "c": false
    },
    {
     "text": "A penumbra appears when the light source is large.",
     "c": true
    },
    {
     "text": "A lunar eclipse takes place at full Moon.",
     "c": true
    }
   ]
  },
  {
   "id": "e4",
   "pct": 3,
   "tip": "prob",
   "text": "A translucent sheet lets half of the light through. How many units out of 160 pass through 3 sheets on top of one another?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 20,
     "p": 3
    }
   ],
   "rez": {
    "seDa": [
     "160 units; 3 sheets"
    ],
    "si": [
     "nothing to convert"
    ],
    "pasi": [
     "160 : 2 = 80",
     "80 : 2 = 40",
     "40 : 2 = 20"
    ],
    "r": "20"
   }
  },
  {
   "id": "e5",
   "pct": 4,
   "tip": "prob",
   "text": "A figure 12&nbsp;cm tall stands 60&nbsp;cm from a small lamp and the screen is 180&nbsp;cm from the lamp. How many times larger is the shadow than the figure, and how tall is it?",
   "cer": [
    {
     "l": "how many times",
     "u": "",
     "v": 3,
     "p": 2
    },
    {
     "l": "<i>h</i>",
     "u": "cm",
     "v": 36,
     "p": 2
    }
   ],
   "rez": {
    "seDa": [
     "12&nbsp;cm; 60&nbsp;cm; 180&nbsp;cm"
    ],
    "si": [
     "0.12&nbsp;m; 0.6&nbsp;m; 1.8&nbsp;m"
    ],
    "pasi": [
     "180 : 60 = 3",
     "3 · 12 = 36&nbsp;cm"
    ],
    "r": "3 times; 36&nbsp;cm"
   }
  },
  {
   "id": "e6",
   "pct": 4,
   "tip": "prob",
   "text": "A vertical 1&nbsp;m stick has a 0.4&nbsp;m shadow. At the same moment a tree's shadow is 3&nbsp;m long. How tall is the tree?",
   "cer": [
    {
     "l": "<i>h</i>",
     "u": "m",
     "v": 7.5,
     "p": 4
    }
   ],
   "rez": {
    "seDa": [
     "1&nbsp;m; 0.4&nbsp;m; 3&nbsp;m"
    ],
    "si": [
     "the data are in SI"
    ],
    "pasi": [
     "1 : 0.4 = 2.5",
     "2.5 · 3 = 7.5&nbsp;m"
    ],
    "r": "7.5&nbsp;m"
   }
  },
  {
   "id": "e7",
   "pct": 3,
   "tip": "prob",
   "text": "A partial eclipse began at 11:32 and ended at 13:37. How many minutes did it last? How many seconds?",
   "cer": [
    {
     "l": "<i>t</i>",
     "u": "min",
     "v": 125,
     "p": 2
    },
    {
     "l": "<i>t</i>",
     "u": "s",
     "v": 7500,
     "p": 1
    }
   ],
   "rez": {
    "seDa": [
     "11:32; 13:37"
    ],
    "si": [
     "<i>t</i> = ? s"
    ],
    "pasi": [
     "2 h 5 min = 125 min",
     "125 · 60 = 7500 s"
    ],
    "r": "125 min; 7500 s"
   }
  }
 ]
};
})();
