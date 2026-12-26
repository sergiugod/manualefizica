/* Capitolul IV „Fenomene termice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme;
T["4-1"] = {
 "intro": "Totul în jurul tău, de la creion la nori, este alcătuit din particule atât de mici, încât nu le vezi. Astăzi le descoperi prin urmele pe care le lasă și afli prin ce se deosebește apa caldă de apa rece.",
 "invata": [
  {
   "t": "mister",
   "id": "4-1",
   "q": "Colegul tău deschide un flacon cu parfum lângă tablă. După puțin timp simți mirosul și tu, în ultima bancă. Cum a ajuns parfumul la tine?",
   "opt": [
    "Mirosul zboară prin aer în linie dreaptă, ca lumina",
    "Particule foarte mici de parfum se amestecă cu aerul și ajung la nas",
    "Aerul se transformă în parfum"
   ],
   "c": 1
  },
  {
   "t": "p",
   "h": "<b>Din ce sunt făcute lucrurile?</b> Banca, mingea și paharul sunt <b>corpuri</b>. Materialul din care este făcut un corp se numește <b>substanță</b>: paharul este din sticlă, cuiul este din fier, iar gheața este din apă."
  },
  {
   "t": "p",
   "h": "Aceeași substanță poate fi solidă, lichidă sau gazoasă. Apa o cunoști în toate cele trei <b>stări de agregare</b>: gheață, apă și vapori."
  },
  {
   "t": "fig",
   "id": "foto-apa41",
   "foto": "img/t41-apa.webp",
   "alt": "Un ceainic de sticlă cu apă fierbinte, din care ies aburi, și un pahar cu apă și cuburi de gheață",
   "cap": "Apa în trei stări (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 71.4,
     "y": 55.6,
     "t": "Gheața",
     "d": "Apă în stare solidă: cubul are formă și volum propriu.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.7,
     "y": 70.1,
     "t": "Apa",
     "d": "Stare lichidă: are volum propriu, dar ia forma vasului.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 57.3,
     "y": 33.1,
     "t": "Vaporii de apă",
     "d": "Chiar la gura ceainicului apa este în stare gazoasă și nu se vede. Norișorul alb de mai sus este din picături mici de apă, în care vaporii s-au transformat la rece.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 31.2,
     "y": 48.9,
     "t": "Picăturile de pe sticlă",
     "d": "Vaporii s-au răcit pe sticlă și au devenit din nou lichid.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Cât de mult poți mărunți zahărul?",
   "h": "<p>Pune un cub de zahăr într-o pungă și sfărâmă-l cu o lingură. Obții granule. Dacă le freci mai departe, obții praf.</p><p>Fă experimentul acasă, în bucătărie, cu o lingură curată. Gustă din fiecare: toate sunt dulci. În laboratorul de fizică nu gustăm nimic!</p><p> Ai schimbat <b>mărimea</b> bucăților, nu și substanța.</p>"
  },
  {
   "t": "fig",
   "id": "foto-zahar41",
   "foto": "img/t41-zahar.webp",
   "alt": "Trei grămezi de zahăr pe o scândură: cuburi, granule și praf",
   "cap": "Zahărul: aceeași substanță, bucăți tot mai mici (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 18.6,
     "y": 46.3,
     "t": "Cubul",
     "d": "Latura lui este de circa 1,5 cm.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.4,
     "y": 52.9,
     "t": "Granula",
     "d": "Este mai mică de 1 mm, dar o vezi cu ochiul liber.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 82.6,
     "y": 52.9,
     "t": "Firicelul de praf",
     "d": "Este atât de mic, încât ai nevoie de lupă. Și totuși, în el sunt miliarde de miliarde de molecule.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Divizibilitatea",
   "h": "<p><b>Divizibilitatea</b> este proprietatea unui corp de a putea fi împărțit în părți mai mici.</p>"
  },
  {
   "t": "p",
   "h": "Se poate împărți la nesfârșit? Nu. La un moment dat ajungi la o particulă pe care n-o mai poți tăia fără să strici substanța. Dacă ai rupe-o, bucățile n-ar mai fi zahăr."
  },
  {
   "t": "def",
   "titlu": "Molecula și atomul",
   "h": "<p><b>Molecula</b> este cea mai mică particulă a unei substanțe, care îi păstrează proprietățile.</p><p>Moleculele sunt formate din particule și mai mici, numite <b>atomi</b>. În limba greacă „atomos” înseamnă „care nu se poate tăia”.</p>"
  },
  {
   "t": "fig",
   "id": "foto-plastilina41",
   "foto": "img/t41-plastilina.webp",
   "alt": "Trei modele din plastilină: două bile roșii, două bile albe și o bilă roșie cu două albe",
   "cap": "Modele de molecule din plastilină (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 21.6,
     "y": 33.1,
     "t": "Molecula de oxigen",
     "d": "Are doi atomi la fel. Oxigenul este o <b>substanță simplă</b>: este format din atomi de un singur fel.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 38.4,
     "t": "Molecula de hidrogen",
     "d": "Tot o substanță simplă: doi atomi de hidrogen. Atomul de hidrogen este cel mai mic dintre toți.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 78.9,
     "y": 29.1,
     "t": "Molecula de apă",
     "d": "Un atom de oxigen și doi de hidrogen. Apa este o <b>substanță compusă</b>: moleculele ei au atomi diferiți.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.0,
     "y": 68.8,
     "t": "Culorile",
     "d": "Le-am ales noi. Atomii nu sunt roșii sau albi, iar bețișoarele doar țin bilele.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "Dacă molecula are atomi de un singur fel, substanța este o <b>substanță simplă</b>: oxigenul, hidrogenul. Dacă are atomi diferiți, este o <b>substanță compusă</b>: apa, zahărul."
  },
  {
   "t": "stiai",
   "titlu": "mărul și Pământul",
   "h": "<p>Dacă un măr ar crește cât Pământul, atomii din el ar ajunge cam cât un măr obișnuit. Atât de mici sunt!</p>"
  },
  {
   "t": "stop",
   "q": "O picătură de apă se împarte în jumătate, apoi iar în jumătate și tot așa. Care este cea mai mică parte care mai este apă?",
   "opt": [
    "atomul de oxigen",
    "molecula de apă",
    "un strop pe care îl vezi cu lupa"
   ],
   "c": 1,
   "ex": "Molecula de apă mai are proprietățile apei. Atomii din ea, luați separat, nu mai sunt apă.",
   "indiciu": "Recitește definiția moleculei."
  },
  {
   "t": "p",
   "h": "<b>Între molecule este loc liber.</b> Moleculele nu stau lipite unele de altele. În gaze ele sunt departe, în lichide și în solide sunt foarte aproape. Verifică singur cu o seringă fără ac."
  },
  {
   "t": "sim",
   "nume": "seringa6"
  },
  {
   "t": "exp",
   "titlu": "Unde au dispărut mililitrii?",
   "h": "<p>Profesorul amestecă 50 mL de apă cu 50 mL de alcool. Te aștepți la 100 mL, dar obții numai circa 96 mL!</p><p>Moleculele de apă au intrat în spațiile libere dintre moleculele de alcool. La fel se întâmplă când torni nisip peste pietricele.</p>"
  },
  {
   "t": "p",
   "h": "<b>Moleculele nu stau niciodată pe loc.</b> Ele se mișcă dezordonat, în toate direcțiile, și se ciocnesc între ele. De aceea două substanțe puse una lângă alta se amestecă singure."
  },
  {
   "t": "def",
   "titlu": "Difuziunea",
   "h": "<p><b>Difuziunea</b> este pătrunderea moleculelor unei substanțe printre moleculele altei substanțe.</p><p>În gaze ea este rapidă, în lichide este mai lentă, iar în solide poate dura ani.</p>"
  },
  {
   "t": "fig",
   "id": "foto-parfum41",
   "foto": "img/t41-parfum.webp",
   "alt": "O sticluță de parfum pe o bancă; deasupra ei, puncte roz care se răspândesc în clasă",
   "cap": "Difuziunea parfumului în aer; moleculele sunt desenate mult mărit (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 49.9,
     "y": 74.1,
     "t": "Parfumul din sticluță",
     "d": "Unele molecule scapă din lichid în aer.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 41.7,
     "y": 39.7,
     "t": "Lângă sticluță",
     "d": "Aici sunt multe molecule de parfum, deci mirosul este puternic.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 78.9,
     "y": 43.7,
     "t": "Departe, în ultima bancă",
     "d": "Ajung mai puține molecule, deci mirosul este mai slab. Curenții de aer din clasă le ajută să ajungă mai repede.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Ce se schimbă când încălzești apa?</b> Moleculele rămân aceleași, dar se mișcă mai repede. Compară mai întâi cele două pahare cu ceai, apoi încearcă în simulare."
  },
  {
   "t": "fig",
   "id": "foto-ceai41",
   "foto": "img/t41-ceai.webp",
   "alt": "Două pahare cu câte un pliculeț de ceai: apa rece este aproape incoloră, iar cea fierbinte este brună",
   "cap": "Același ceai în apă rece și în apă fierbinte (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 29.8,
     "y": 76.7,
     "t": "În apa rece",
     "d": "Moleculele se mișcă mai încet, deci ceaiul se răspândește încet.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 61.0,
     "y": 55.6,
     "t": "În apa fierbinte",
     "d": "Moleculele se mișcă repede și ceaiul se amestecă în scurt timp cu toată apa.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 81.1,
     "y": 15.9,
     "t": "Aburii",
     "d": "Arată că apa este fierbinte. Nu te grăbi să bei și ține paharul departe de marginea mesei.",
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
   "titlu": "Starea termică",
   "h": "<p><b>Starea termică</b> arată cât de încălzit este un corp. Cu cât corpul este mai cald, cu atât moleculele lui se mișcă mai repede.</p><p>Când două corpuri puse împreună schimbă căldură, unul se răcește și celălalt se încălzește. Spunem că ele sunt în <b>contact termic</b>.</p>"
  },
  {
   "t": "p",
   "h": "Corpul mai cald cedează căldură: el este <b>sursa de căldură</b>. Corpul mai rece o primește: el este <b>receptorul de căldură</b>. Căldura trece de la sine numai de la corpul cald la cel rece. Când strângi în mâini o cană cu ceai, cana este sursa, iar mâinile sunt receptorul."
  },
  {
   "t": "p",
   "uz": 1,
   "h": "<b>Din viața de zi cu zi: moleculele la treabă</b> <table class=\"tab\"><tr><th>Ce observi</th><th>Ce fac moleculele</th></tr><tr><td>Murăturile din borcan devin sărate</td><td>moleculele de sare pătrund în castraveți</td></tr><tr><td>Rufele ude se usucă pe frânghie</td><td>moleculele de apă scapă în aer; vara, mai repede</td></tr><tr><td>Zahărul dispare mai repede în ceai fierbinte</td><td>moleculele mai rapide îl desfac mai repede; zahărul se dizolvă, nu se topește</td></tr><tr><td>Balonul legat se dezumflă după câteva zile</td><td>moleculele de aer trec prin porii foarte mici ai cauciucului</td></tr><tr><td>Mâinile se încălzesc pe cana cu ceai</td><td>moleculele rapide ale cănii le lovesc pe cele din piele și le fac să se miște mai repede</td></tr></table>"
  },
  {
   "t": "acasa",
   "titlu": "curcubeul din farfurie",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o farfurie întinsă, bomboane colorate (drajeuri), apă de la robinet.</p><ol><li>Așază bomboanele în cerc, pe marginea farfuriei.</li><li>Toarnă încet apă rece în mijloc, până atinge bomboanele. Nu mișca farfuria.</li><li>Privește 5 minute cum culorile înaintează spre mijloc.</li><li>Repetă cu apă caldă de la robinet, nu fierbinte. În ce caz merg culorile mai repede?</li></ol><p>Desenează în caiet ce ai văzut și explică folosind cuvintele „molecule” și „difuziune”.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: câte molecule încap pe un milimetru?",
   "enunt": "O moleculă de apă are diametrul de circa 0,000&nbsp;000&nbsp;3&nbsp;mm. Câte molecule așezate una lângă alta încap pe o lungime de 1&nbsp;mm?",
   "seDa": [
    "<i>d</i> = 0,000&nbsp;000&nbsp;3&nbsp;mm",
    "<i>l</i> = 1&nbsp;mm"
   ],
   "si": [
    "ambele lungimi sunt în mm, deci le putem împărți direct"
   ],
   "pasi": [
    "Numărul de molecule arată de câte ori se cuprinde diametrul în lungime.",
    "<i>N</i> = <i>l</i> : <i>d</i> = 1 : 0,000&nbsp;000&nbsp;3 ≈ 3&nbsp;300&nbsp;000"
   ],
   "r": "peste 3 milioane de molecule pe un singur milimetru"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: aerul din seringă",
   "enunt": "Într-o seringă astupată sunt 40&nbsp;mL de aer. Apeși pistonul și aerul ocupă 25&nbsp;mL. Cu cât s-a micșorat volumul? S-a schimbat numărul de molecule?",
   "seDa": [
    "<i>V</i><sub>1</sub> = 40&nbsp;mL",
    "<i>V</i><sub>2</sub> = 25&nbsp;mL"
   ],
   "si": [
    "<i>V</i><sub>1</sub> = 0,000&nbsp;040&nbsp;m³",
    "<i>V</i><sub>2</sub> = 0,000&nbsp;025&nbsp;m³"
   ],
   "pasi": [
    "<i>V</i><sub>1</sub> − <i>V</i><sub>2</sub> = 40&nbsp;mL − 25&nbsp;mL = 15&nbsp;mL",
    "Seringa este astupată, deci nicio moleculă n-a ieșit. Moleculele doar s-au apropiat."
   ],
   "r": "cu 15 mL; numărul de molecule a rămas același"
  },
  {
   "t": "ist",
   "titlu": "Democrit și ideea de atom",
   "h": "Acum aproape 2500 de ani, filozoful grec Democrit s-a întrebat ce se întâmplă dacă tai un măr din ce în ce mai mărunt. A răspuns că la sfârșit rămân particule care nu se mai pot tăia și le-a numit atomi. Nu avea microscop, doar o idee bună. Savanții au dovedit că atomii există abia la începutul secolului al XX-lea."
  },
  {
   "t": "dezl",
   "id": "4-1",
   "opt": [
    "Mirosul zboară prin aer în linie dreaptă, ca lumina",
    "Particule foarte mici de parfum se amestecă cu aerul și ajung la nas",
    "Aerul se transformă în parfum"
   ],
   "c": 1,
   "h": "Din parfum scapă molecule. Ele se mișcă dezordonat, se ciocnesc de moleculele aerului și se răspândesc printre ele: este <b>difuziunea</b>. Curenții de aer le duc și mai repede. Într-o clasă caldă mirosul s-ar răspândi mai repede decât într-una rece."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Substanța este alcătuită din <b>molecule</b> și <b>atomi</b>. Între molecule există <b>spații libere</b>, iar moleculele se mișcă necontenit.</p><p>Amestecarea de la sine a substanțelor se numește <b>difuziune</b>. La încălzire moleculele se mișcă <b>mai repede</b>.</p><p>Căldura trece de la corpul <b>cald</b> la corpul <b>rece</b>.</p>"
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
    "substanță",
    "stări de agregare",
    "divizibilitatea",
    "molecula",
    "atomi",
    "substanță simplă",
    "substanță compusă",
    "difuziunea",
    "starea termică",
    "contact termic"
   ]
  },
  {
   "t": "insg",
   "id": "4-1",
   "nume": "Detectiv de molecule"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "Cum se numește materialul din care este făcut un corp?",
   "opt": [
    "moleculă",
    "substanță",
    "volum",
    "stare termică"
   ],
   "c": 1,
   "ex": "De exemplu, cuiul este un corp, iar fierul este substanța."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Potrivește corpul cu starea lui de agregare.",
   "st": [
    "aerul din minge",
    "laptele din cană",
    "creta"
   ],
   "dr": [
    "solidă",
    "gazoasă",
    "lichidă"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Aerul umple toată mingea, laptele ia forma cănii, creta își păstrează forma."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "Cea mai mică particulă a unei substanțe, care îi păstrează proprietățile, se numește ___ .",
   "c": [
    "moleculă",
    "molecula"
   ],
   "ex": "Molecula de apă are proprietățile apei."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Praful de zahăr este altă substanță decât cubul de zahăr.",
   "c": false,
   "ex": "Fals. S-a schimbat doar mărimea bucăților."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "De ce poți comprima aerul din seringă?",
   "opt": [
    "pentru că moleculele lui se micșorează",
    "pentru că între moleculele lui sunt spații mari",
    "pentru că aerul nu are molecule"
   ],
   "c": 1,
   "ex": "Moleculele rămân la fel, dar se apropie unele de altele."
  },
  {
   "id": "q6",
   "tip": "mult",
   "text": "În care situații se produce difuziunea?",
   "opt": [
    "se simte mirosul de pâine proaspătă",
    "ceaiul colorează apa",
    "mingea cade pe podea",
    "murăturile se sărează"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Căderea mingii este un fenomen mecanic: moleculele nu se amestecă."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "În care pahar se dizolvă zahărul cel mai repede?",
   "opt": [
    "apă cu gheață",
    "apă de la robinet",
    "apă fierbinte"
   ],
   "c": 2,
   "ex": "În apa fierbinte moleculele se mișcă cel mai repede."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Pui o lingură rece într-o supă fierbinte. Cine este sursa de căldură?",
   "opt": [
    "lingura",
    "supa",
    "amândouă"
   ],
   "c": 1,
   "ex": "Supa este mai caldă, deci cedează căldură. Lingura o primește."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "Într-un corp rece moleculele stau pe loc.",
   "c": false,
   "ex": "Fals. Ele se mișcă mereu, doar că mai încet."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Un cub de zahăr are latura de 15&nbsp;mm. Îl tai în bucăți cu latura de 5&nbsp;mm. Câte bucăți încap de-a lungul unei laturi?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 3
    }
   ],
   "indiciu": "Împarte lungimile.",
   "rez": {
    "seDa": [
     "<i>a</i> = 15&nbsp;mm; <i>b</i> = 5&nbsp;mm"
    ],
    "si": [
     "<i>a</i> = 0,015&nbsp;m; <i>b</i> = 0,005&nbsp;m"
    ],
    "pasi": [
     "<i>N</i> = 15 : 5 = 3",
     "În tot cubul sunt 3 · 3 · 3 = 27 de bucăți."
    ],
    "r": "<i>N</i> = 3"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Într-o seringă astupată erau 30&nbsp;mL de aer, iar după apăsare au rămas 18&nbsp;mL. Cu câți mililitri s-a micșorat volumul?",
   "cer": [
    {
     "l": "V₁ − V₂",
     "u": "mL",
     "v": 12
    }
   ],
   "indiciu": "Scade volumul final din cel inițial.",
   "rez": {
    "seDa": [
     "<i>V</i><sub>1</sub> = 30&nbsp;mL; <i>V</i><sub>2</sub> = 18&nbsp;mL"
    ],
    "si": [
     "volumele pot rămâne în mL"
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
   "text": "Amesteci 50&nbsp;mL de apă cu 50&nbsp;mL de alcool și obții 96&nbsp;mL. Câți mililitri „au dispărut”? Cât la sută din volumul așteptat?",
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
   "indiciu": "Volumul așteptat este 50 + 50 = 100 mL.",
   "rez": {
    "seDa": [
     "50&nbsp;mL + 50&nbsp;mL; <i>V</i> = 96&nbsp;mL"
    ],
    "si": [
     "volumele pot rămâne în mL"
    ],
    "pasi": [
     "100&nbsp;mL − 96&nbsp;mL = 4&nbsp;mL",
     "4 : 100 = 0,04 = 4&nbsp;%",
     "Nicio moleculă n-a dispărut: ele au umplut spațiile libere."
    ],
    "r": "4 mL; 4 %"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Un pliculeț de ceai colorează apa rece în 6 minute, iar apa fierbinte, de 4 ori mai repede. În câte secunde se colorează apa fierbinte?",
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
     "<i>t</i><sub>1</sub> = 6&nbsp;min; de 4 ori mai repede"
    ],
    "si": [
     "<i>t</i><sub>1</sub> = 6 · 60&nbsp;s = 360&nbsp;s"
    ],
    "pasi": [
     "<i>t</i> = 360&nbsp;s : 4 = 90&nbsp;s"
    ],
    "r": "90 s, adică un minut și jumătate"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "O picătură de ulei se întinde pe apă într-un strat gros de o singură moleculă. Picătura are volumul de 1&nbsp;mm³, iar pata are aria de 500&nbsp;000&nbsp;mm² (0,5&nbsp;m²). Ce grosime are stratul, adică aproximativ câți milimetri are o moleculă de ulei?",
   "cer": [
    {
     "l": "d",
     "u": "mm",
     "v": 2e-06
    }
   ],
   "indiciu": "Volumul stratului = aria · grosimea.",
   "rez": {
    "seDa": [
     "<i>V</i> = 1&nbsp;mm³; <i>S</i> = 500&nbsp;000&nbsp;mm²"
    ],
    "si": [
     "lucrăm în mm, mm² și mm³"
    ],
    "pasi": [
     "<i>d</i> = <i>V</i> : <i>S</i> = 1 : 500&nbsp;000 = 0,000&nbsp;002&nbsp;mm",
     "Așa au aflat savanții cât de mici sunt moleculele, fără să le vadă."
    ],
    "r": "0,000 002 mm"
   }
  }
 ]
};
})();
