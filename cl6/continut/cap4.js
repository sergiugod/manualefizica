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
   "h": "Unele substanțe se găsesc în natură: apa, oxigenul, sarea, petrolul. Altele sunt produse de om: sticla, masele plastice, benzina. Multe lucruri din jur sunt <b>amestecuri de substanțe</b>: aerul, laptele, ceaiul cu zahăr."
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
   "t": "sig",
   "titlu": "lângă apă, gheață și abur",
   "h": "<p>Aburul frige la fel de tare ca apa clocotită: nu apropia mâna de gura ceainicului. Nu merge pe gheața lacurilor și a râurilor. Vara, intră în apă numai când este un adult cu tine.</p>"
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
   "t": "p",
   "h": "Cine cunoaște structura substanței poate explica fenomenele din jur și le poate grăbi sau încetini. De aceea păstrăm laptele la frigider și spălăm rufele în apă caldă."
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
   "h": "<b>Cum schimbi starea termică a unui corp?</b> Pui în contact cu el un corp mai cald sau mai rece. O cratiță cu apă se încălzește pe flacăra aragazului. Aceeași cratiță se răcește dacă pui în ea bucăți de gheață sau dacă o așezi în frigider."
  },
  {
   "t": "p",
   "h": "Corpul mai cald cedează căldură: el este <b>sursa de căldură</b>. Corpul mai rece o primește: el este <b>receptorul de căldură</b>. Căldura trece de la sine numai de la corpul cald la cel rece. Când strângi în mâini o cană cu ceai, cana este sursa, iar mâinile sunt receptorul."
  },
  {
   "t": "def",
   "titlu": "Procesul termic",
   "h": "<p><b>Procesul termic</b> este fenomenul în care căldura trece de la un corp cald la unul rece.</p>"
  },
  {
   "t": "exp",
   "titlu": "Apa care urcă singură",
   "h": "<p>Profesorul umple un balon de sticlă cu apă colorată și îl astupă cu un dop prin care trece un tub subțire. Încălzește balonul la spirtieră, iar apa urcă în tub.</p><p>Flacăra este sursa de căldură, iar apa este receptorul. Moleculele apei se mișcă mai repede și ocupă mai mult loc. În tema următoare vei afla ce instrument funcționează la fel.</p>"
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
   "h": "Acum aproape 2500 de ani, filozoful grec Democrit s-a întrebat ce se întâmplă dacă tai un măr din ce în ce mai mărunt. A răspuns că la sfârșit rămân particule care nu se mai pot tăia și le-a numit atomi. Nu avea microscop, doar o idee bună. Savanții au dovedit că atomii există abia la începutul secolului al XX-lea.",
   "img": "img/t41-democrit.webp",
   "sursa": "Portret ilustrativ"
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
    "contact termic",
    "amestecuri de substanțe",
    "procesul termic"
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
  },
  {
   "id": "q10",
   "tip": "mult",
   "text": "Care dintre acestea sunt produse de om?",
   "opt": [
    "sticla",
    "petrolul",
    "masa plastică",
    "sarea din mare"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Petrolul și sarea se găsesc în natură."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "Cum poți răci o cratiță cu apă fierbinte?",
   "opt": [
    "o acoperi cu un prosop",
    "o pui în contact cu un corp mai rece",
    "o lași pe flacără"
   ],
   "c": 1,
   "ex": "De exemplu, o așezi într-un vas cu apă rece. Prosopul o ține caldă mai mult timp."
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
T["4-2"] = {
 "intro": "„Azi e frig!” „Ba e cald!” Doi oameni pot simți diferit același aer. Ca să se înțeleagă, au nevoie de un număr. Astăzi înveți să-l măsori și să-l citești corect.",
 "invata": [
  {
   "t": "mister",
   "id": "4-2",
   "q": "Dimineața atingi banca de lemn și apoi piciorul ei de metal. Metalul pare mult mai rece. Ce ar arăta un termometru?",
   "opt": [
    "Metalul are o temperatură mai mică",
    "Lemnul are o temperatură mai mică",
    "Lemnul și metalul au aceeași temperatură"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>Cald față de ce?</b> Apa din robinet pare caldă după ce ai făcut bulgări de zăpadă și rece după un duș fierbinte. Același corp poate fi cald față de un corp și rece față de altul."
  },
  {
   "t": "fig",
   "id": "foto-vase42",
   "foto": "img/t42-vase.webp",
   "alt": "Trei vase de sticlă: cu apă și gheață, cu apă la temperatura camerei și cu apă caldă",
   "cap": "Trei vase cu apă pentru experimentul cu mâinile (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 19.9,
     "y": 68.8,
     "t": "Mâna stângă",
     "d": "Ține-o aici cel mult 20 de secunde. Dacă te doare, scoate-o mai devreme.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 70.1,
     "t": "Apoi amândouă",
     "d": "Mâna stângă simte apa caldă, iar cea dreaptă o simte rece. Apa este aceeași!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 80.1,
     "y": 70.1,
     "t": "Mâna dreaptă",
     "d": "Apa trebuie să fie călduță, ca la baie, niciodată fierbinte. Un adult o verifică înainte.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Mâinile se înșală",
   "h": "<p>Pune o mână în apa rece și pe cealaltă în apa călduță. Numără până la 20, apoi mută-le pe amândouă în vasul din mijloc. Ce simte fiecare mână?</p><p><b>Concluzie:</b> senzațiile de cald și de rece ne ajută, dar nu sunt o măsurare. Ele diferă de la om la om și depind de ce am atins înainte.</p>"
  },
  {
   "t": "def",
   "titlu": "Temperatura",
   "h": "<p><b>Temperatura</b> este mărimea fizică ce arată gradul de încălzire al unui corp. Se notează cu <i>t</i> și se măsoară cu <b>termometrul</b>.</p><p>Când un corp se încălzește, temperatura lui crește și moleculele se mișcă mai repede. Când se răcește, temperatura scade și moleculele se mișcă mai încet.</p>"
  },
  {
   "t": "p",
   "h": "Cuvântul <b>termometru</b> vine din limba greacă: „thermos” înseamnă cald, iar „metron” înseamnă măsură. Termometrele se folosesc în medicină, meteorologie, agricultură, industrie și în laboratoare. Pentru fiecare lucru există un termometru potrivit."
  },
  {
   "t": "fig",
   "id": "foto-tipuri42",
   "foto": "img/t42-tipuri.webp",
   "alt": "Patru termometre pe o masă: unul de sticlă, unul medical digital, unul de bucătărie cu ac și unul cu infraroșu",
   "cap": "Tipuri de termometre (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 15.5,
     "y": 62.2,
     "t": "Termometrul de laborator",
     "d": "Are în el un lichid colorat care urcă atunci când se încălzește.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 35.4,
     "y": 62.2,
     "t": "Termometrul medical digital",
     "d": "Măsoară temperatura corpului și arată numărul pe ecran. Un semnal sonor anunță că măsurarea s-a terminat.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 56.8,
     "y": 33.1,
     "t": "Termometrul de bucătărie",
     "d": "Vârful de metal intră în mâncare, iar acul arată temperatura pe scară.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 82.6,
     "y": 52.9,
     "t": "Termometrul cu infraroșu",
     "d": "Măsoară fără să atingă corpul: primește radiația pe care o trimite orice corp cald.",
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
   "alt": "Un termometru de sticlă cu lichid roșu și scară; alături, o porțiune mărită, cu nivelul lichidului la 23 de grade",
   "cap": "Cum este construit termometrul cu lichid. Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 19.5,
     "y": 93.0,
     "t": "Rezervorul",
     "d": "Aici este cea mai mare parte a lichidului. Rezervorul trebuie să atingă corpul măsurat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 19.5,
     "y": 33.1,
     "t": "Tubul subțire",
     "d": "Este închis sus, iar aerul din el a fost scos. Lichidul încălzit are nevoie de mai mult loc și urcă prin tub.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 35.0,
     "y": 43.7,
     "t": "Scara",
     "d": "Liniile se numesc diviziuni. Aici, între două linii vecine sunt 5 °C.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 37.6,
     "y": 12.7,
     "t": "Unitatea",
     "d": "Caut-o mereu pe instrument: °C înseamnă grade Celsius.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 45.2,
     "y": 42.3,
     "t": "Ochiul la nivelul lichidului",
     "d": "Dacă privești de sus sau de jos, citești greșit. În porțiunea mărită o diviziune este de 1 °C, deci citim 23 °C.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Valoarea diviziunii",
   "h": "<p><b>Valoarea diviziunii</b> arată câte grade sunt între două linii vecine de pe scară.</p><p>Cum o aflăm:</p><ol><li>Alegem două numere vecine scrise pe scară.</li><li>Scădem numărul mai mic din cel mai mare.</li><li>Împărțim rezultatul la numărul de diviziuni (spații) dintre ele.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-div42",
   "foto": "img/t42-div.webp",
   "alt": "Trei scări mărite: medicală între 36 și 37 de grade, de cameră între 20 și 30, de laborator între 40 și 60, fiecare cu 10 diviziuni",
   "cap": "Trei termometre cu diviziuni de valori diferite. Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 8.8,
     "y": 33.1,
     "t": "Termometrul medical",
     "d": "(37 − 36) : 10 = 0,1 °C. Lichidul este la 6 diviziuni peste 36: 36 + 6 · 0,1 = 36,6 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.1,
     "y": 33.1,
     "t": "Termometrul de cameră",
     "d": "(30 − 20) : 10 = 1 °C. Lichidul este la 4 diviziuni peste 20: 20 + 4 · 1 = 24 °C.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 75.4,
     "y": 33.1,
     "t": "Termometrul de laborator",
     "d": "(60 − 40) : 10 = 2 °C. Lichidul este la 3 diviziuni peste 40: 40 + 3 · 2 = 46 °C.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: valoarea diviziunii",
   "enunt": "Pe termometrul de la fereastră, între 10&nbsp;°C și 20&nbsp;°C sunt 5 diviziuni egale. Lichidul s-a oprit la 4 diviziuni deasupra lui 10. Ce temperatură este afară?",
   "seDa": [
    "numere vecine: 10&nbsp;°C și 20&nbsp;°C",
    "5 diviziuni",
    "lichidul: 4 diviziuni peste 10"
   ],
   "si": [
    "lucrăm în °C, ca pe scară"
   ],
   "pasi": [
    "Valoarea diviziunii: (20 − 10) : 5 = 2&nbsp;°C",
    "Temperatura: <i>t</i> = 10 + 4 · 2 = 18&nbsp;°C",
    "În SI: <i>T</i> = 18 + 273,15 = 291,15&nbsp;K"
   ],
   "r": "o diviziune valorează 2 °C; afară sunt 18 °C"
  },
  {
   "t": "stiai",
   "titlu": "ce lichid este în termometru?",
   "h": "<p>De obicei este alcool colorat. Alcoolul îngheață abia pe la −114 °C, deci termometrul merge și în cel mai aspru ger. Apa n-ar fi bună: iarna ar îngheța și ar sparge tubul.</p>"
  },
  {
   "t": "sig",
   "titlu": "când folosești termometre",
   "h": "<ul><li>Termometrul de sticlă este fragil: nu-l scutura lângă masă și nu amesteca cu el.</li><li>Unele termometre vechi au <b>mercur</b>, care este toxic. Dacă se sparge unul, nu atinge bilele argintii, ieși din cameră și cheamă imediat un adult.</li><li>Apa fierbinte provoacă arsuri. Lucrează cu ea numai împreună cu un adult.</li></ul>"
  },
  {
   "t": "p",
   "h": "<b>De ce trebuie să aștepți?</b> Pune o cană de metal cu lapte fierbinte în apă rece. Laptele cedează căldură, iar apa o primește. După un timp, ambele au aceeași temperatură și căldura nu mai trece de la una la alta."
  },
  {
   "t": "fig",
   "id": "foto-lapte42",
   "foto": "img/t42-lapte.webp",
   "alt": "O cană de metal cu lapte fierbinte într-un vas de sticlă cu apă",
   "cap": "Laptele fierbinte se răcește în apă rece (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 37.7,
     "t": "Laptele",
     "d": "Este sursa de căldură. Temperatura lui scade.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 27.2,
     "y": 66.1,
     "t": "Apa",
     "d": "Este receptorul de căldură. Temperatura ei crește.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 66.1,
     "t": "Peretele cănii",
     "d": "Prin metal căldura trece repede. Într-o cană de plastic, laptele s-ar răci mai încet.",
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
   "titlu": "Echilibrul termic",
   "h": "<p>Corpurile aflate în <b>echilibru termic</b> au aceeași temperatură.</p><p>Termometrul își arată propria temperatură. De aceea citim indicația lui numai după ce a ajuns la echilibru termic cu corpul măsurat.</p>"
  },
  {
   "t": "sim",
   "nume": "termo6"
  },
  {
   "t": "stop",
   "q": "Mama ține termometrul la subraț câteva minute. De ce nu-l citește imediat?",
   "opt": [
    "pentru că temperatura corpului crește mereu",
    "pentru că termometrul trebuie să ajungă la temperatura corpului",
    "pentru că lichidul trebuie să se răcească"
   ],
   "c": 1,
   "ex": "Așa este: așteptăm echilibrul termic dintre termometru și corp.",
   "indiciu": "Gândește-te la laptele și apa din simulare."
  },
  {
   "t": "def",
   "titlu": "Scara Celsius",
   "h": "<p><b>Scara Celsius</b> are două puncte de reper: <b>0 °C</b> este temperatura la care se topește gheața, iar <b>100 °C</b> este temperatura la care fierbe apa.</p><p>Între ele sunt 100 de părți egale. O parte este un <b>grad Celsius</b> (1 °C). Temperaturile sub zero se scriu cu minus.</p>"
  },
  {
   "t": "fig",
   "id": "foto-repere42",
   "foto": "img/t42-repere.webp",
   "alt": "Un pahar cu gheață care se topește și un pahar cu apă care fierbe pe o plită electrică",
   "cap": "Punctele de reper ale scării Celsius (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 24.6,
     "y": 62.2,
     "t": "Gheața care se topește",
     "d": "Cât timp mai este gheață în apă, amestecul rămâne la 0 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 75.1,
     "y": 51.6,
     "t": "Apa care fierbe",
     "d": "Rămâne la 100 °C până se evaporă toată. La munte, unde aerul apasă mai slab, apa fierbe la mai puțin de 100 °C.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 74.4,
     "y": 82.0,
     "t": "Plita",
     "d": "Rămâne fierbinte mult timp după ce o oprești. Nu o atinge!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: temperaturi pe care merită să le știi</b> <table class=\"tab\"><tr><th>Unde</th><th>Temperatura</th><th>La ce te ajută</th></tr><tr><td>în congelator</td><td>−18 °C</td><td>înghețata rămâne tare, iar alimentele se păstrează luni întregi</td></tr><tr><td>în frigider</td><td>4 °C</td><td>microbii se înmulțesc încet, deci laptele nu se strică repede</td></tr><tr><td>în cameră</td><td>20–22 °C</td><td>te simți bine fără haine groase; dormi mai bine la 18–20 °C</td></tr><tr><td>corpul unui om sănătos</td><td>circa 36,6 °C</td><td>la 38 °C ai febră: spune-i unui adult</td></tr><tr><td>ceaiul bun de băut</td><td>50–55 °C</td><td>la 70 °C te arzi la limbă</td></tr><tr><td>în cuptor, la plăcinte</td><td>180–200 °C</td><td>folosești mănuși groase de bucătărie</td></tr></table>"
  },
  {
   "t": "p",
   "h": "<b>Kelvinul.</b> În Sistemul Internațional temperatura se măsoară în <b>kelvini</b> (K), o unitate fundamentală, la fel ca metrul și kilogramul. Un kelvin este la fel de „mare” ca un grad Celsius, doar că numărătoarea începe mai de jos: 0 K = −273,15 °C. Mai rece de atât nu poate fi nimic."
  },
  {
   "t": "fbox",
   "titlu": "trecerii de la °C la K",
   "f": "<i>T</i> = <i>t</i> + 273,15",
   "q": [
    "T",
    "tC"
   ],
   "nota": "La temperatura în grade Celsius se adună 273,15. De multe ori rotunjim la 273."
  },
  {
   "t": "p",
   "h": "Există și alte scări. În Statele Unite se folosește <b>scara Fahrenheit</b>: gheața se topește la 32 °F, iar apa fierbe la 212 °F. Dacă vezi într-un film american că afară sunt 70 de grade, nu te speria: înseamnă circa 21 °C."
  },
  {
   "t": "p",
   "h": "<b>Temperatura pe un grafic.</b> Un elev a încălzit apă și a notat temperatura la fiecare 2 minute. <table class=\"tab\"><tr><th>Timpul, min</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>Temperatura, °C</th><td>20</td><td>30</td><td>55</td><td>68</td><td>79</td><td>90</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-grafic42",
   "foto": "img/t42-foaie.webp",
   "alt": "Un grafic pe foaie: temperatura apei crește de la 20 la 90 de grade în 10 minute",
   "cap": "Graficul temperaturii apei încălzite. Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 26.0,
     "y": 76.7,
     "t": "Punctul de pornire",
     "d": "La 0 minute apa avea 20 °C.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 33.2,
     "y": 58.2,
     "t": "Cum așezăm un punct",
     "d": "Pornim de la 2 min în sus și de la 30 °C spre dreapta. Unde se întâlnesc liniile, punem punctul.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 51.3,
     "y": 39.7,
     "t": "Linia urcă",
     "d": "Apa se încălzește. Dacă apa s-ar răci, linia ar coborî.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: temperatura clasei în kelvini",
   "enunt": "Termometrul din clasă arată 23&nbsp;°C. Exprimă temperatura în SI.",
   "seDa": [
    "<i>t</i> = 23&nbsp;°C"
   ],
   "si": [
    "<i>T</i> = ? K"
   ],
   "pasi": [
    "Adunăm 273,15 la temperatura în grade Celsius.",
    "<i>T</i> = 23 + 273,15 = 296,15&nbsp;K"
   ],
   "r": "296,15 K"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: în casă și afară",
   "enunt": "Iarna, în cameră sunt +24&nbsp;°C, iar afară −6&nbsp;°C. Care este diferența dintre temperaturi?",
   "seDa": [
    "<i>t</i><sub>1</sub> = +24&nbsp;°C",
    "<i>t</i><sub>2</sub> = −6&nbsp;°C"
   ],
   "si": [
    "<i>T</i><sub>1</sub> = 297,15&nbsp;K",
    "<i>T</i><sub>2</sub> = 267,15&nbsp;K"
   ],
   "pasi": [
    "De la −6 la 0 sunt 6 grade, iar de la 0 la 24 sunt încă 24 de grade: 6 + 24 = 30.",
    "În kelvini: 297,15&nbsp;K − 267,15&nbsp;K = 30&nbsp;K. Diferența este aceeași pe ambele scări."
   ],
   "r": "30 °C, adică 30 K"
  },
  {
   "t": "acasa",
   "titlu": "jurnalul temperaturii",
   "h": "<p class='nev'><b>Ai nevoie de:</b> un termometru de exterior sau prognoza de pe telefon, caiet, creion.</p><ol><li>Notează temperatura de afară la ora 8, la ora 14 și la ora 20, trei zile la rând.</li><li>Fă un tabel, apoi un grafic pentru fiecare zi.</li><li>Când a fost cel mai cald? Cu câte grade s-a schimbat temperatura într-o zi?</li></ol><p>Ascultă și buletinul meteo: s-a potrivit prognoza cu ce ai măsurat tu?</p>"
  },
  {
   "t": "stiai",
   "titlu": "recordurile Moldovei",
   "h": "<p>Cea mai mare temperatură măsurată la noi este de <b>42,4 °C</b> (Fălești, 7 august 2012), iar cea mai mică este de <b>−35,5 °C</b> (Brătușeni, 20 ianuarie 1963).</p>"
  },
  {
   "t": "ist",
   "titlu": "Anders Celsius și scara răsturnată",
   "img": "img/t42-celsius.webp",
   "sursa": "Portret ilustrativ",
   "h": "În 1742, astronomul suedez Anders Celsius a împărțit în 100 de părți intervalul dintre topirea gheții și fierberea apei. Numai că scara lui era pe dos: apa fierbea la 0 de grade, iar gheața se topea la 100! După moartea lui, în 1744, scara a fost întoarsă, așa cum o folosim astăzi."
  },
  {
   "t": "dezl",
   "id": "4-2",
   "opt": [
    "Metalul are o temperatură mai mică",
    "Lemnul are o temperatură mai mică",
    "Lemnul și metalul au aceeași temperatură"
   ],
   "c": 2,
   "h": "Banca a stat toată noaptea în aceeași clasă, deci lemnul și metalul au ajuns la <b>echilibru termic</b> cu aerul: au aceeași temperatură. Mâna ta este mai caldă decât ele. Metalul ia căldura de la mână mult mai repede decât lemnul, de aceea pare mai rece. Termometrul nu se lasă păcălit!"
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p><b>Temperatura</b> arată gradul de încălzire al corpului. Se măsoară cu <b>termometrul</b>.</p><p>Termometrul se citește după ce ajunge la <b>echilibru termic</b> cu corpul, cu ochiul la nivelul lichidului.</p><p>Pe scara Celsius gheața se topește la <b>0 °C</b>, iar apa fierbe la <b>100 °C</b>. Unitatea din SI este <b>kelvinul</b>.</p>"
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
    "temperatura",
    "termometrul",
    "valoarea diviziunii",
    "echilibru termic",
    "scara Celsius",
    "grad Celsius",
    "kelvini",
    "scara Fahrenheit"
   ]
  },
  {
   "t": "insg",
   "id": "4-2",
   "nume": "Maestrul termometrului"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "Mărimea fizică ce arată gradul de încălzire al unui corp se numește ___ .",
   "ex": "Se măsoară cu termometrul.",
   "c": [
    "temperatură",
    "temperatura"
   ]
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "De ce nu ne putem baza numai pe mână ca să aflăm temperatura?",
   "opt": [
    "pentru că mâna are mereu 0 °C",
    "pentru că senzația depinde de om și de ce a atins înainte",
    "pentru că mâna nu simte căldura"
   ],
   "c": 1,
   "ex": "Ai văzut la experimentul cu cele trei vase."
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Potrivește partea termometrului cu rolul ei.",
   "st": [
    "rezervorul",
    "tubul subțire",
    "scara"
   ],
   "dr": [
    "prin el urcă și coboară lichidul",
    "aici se citește temperatura",
    "conține lichidul și atinge corpul"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "Rezervorul primește căldura, lichidul urcă în tub, iar noi citim pe scară."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "La ce temperatură se topește gheața?",
   "opt": [
    "−18 °C",
    "0 °C",
    "4 °C",
    "100 °C"
   ],
   "c": 1,
   "ex": "0 °C este primul punct de reper al scării Celsius."
  },
  {
   "id": "q5",
   "tip": "af",
   "text": "O lingură lăsată toată noaptea pe masă are dimineața aceeași temperatură ca masa.",
   "c": true,
   "ex": "Adevărat. Lingura, masa și aerul sunt în echilibru termic."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Unde trebuie să fie ochiul când citești termometrul cu lichid?",
   "opt": [
    "deasupra lichidului",
    "la nivelul lichidului",
    "sub nivelul lichidului"
   ],
   "c": 1,
   "ex": "Altfel citești un număr mai mare sau mai mic decât cel adevărat."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Alege regulile corecte.",
   "opt": [
    "amesteci ceaiul cu termometrul de sticlă",
    "chemi un adult dacă s-a spart un termometru cu mercur",
    "aștepți până când lichidul se oprește",
    "aduni mercurul cu mâna"
   ],
   "c": [
    1,
    2
   ],
   "ex": "Mercurul este toxic, iar termometrul de sticlă nu este agitator."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Care este unitatea de temperatură în SI?",
   "opt": [
    "gradul Celsius",
    "kelvinul",
    "gradul Fahrenheit",
    "metrul"
   ],
   "c": 1,
   "ex": "În viața de zi cu zi folosim gradul Celsius, iar în SI, kelvinul."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Ordonează de la cel mai rece la cel mai cald. Care șir este corect?",
   "opt": [
    "−10 °C; −2 °C; 0 °C; 5 °C",
    "−2 °C; −10 °C; 0 °C; 5 °C",
    "0 °C; −2 °C; 5 °C; −10 °C"
   ],
   "c": 0,
   "ex": "Sub zero, numărul mai mare după minus înseamnă mai frig."
  },
  {
   "id": "q10",
   "tip": "af",
   "text": "La echilibru termic corpurile au aceeași temperatură.",
   "c": true,
   "ex": "Adevărat. Căldura nu mai trece de la un corp la altul."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "Între 0&nbsp;°C și 20&nbsp;°C sunt 4 diviziuni egale. Care este valoarea unei diviziuni?",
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
   "text": "Apa din piscină are 27&nbsp;°C. Exprimă temperatura în kelvini.",
   "cer": [
    {
     "l": "T",
     "u": "K",
     "v": 300.15,
     "tol": 0.0015
    }
   ],
   "indiciu": "Adună 273,15.",
   "rez": {
    "seDa": [
     "<i>t</i> = 27&nbsp;°C"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "<i>T</i> = 27 + 273,15 = 300,15&nbsp;K"
    ],
    "r": "300,15&nbsp;K"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Seara termometrul de afară arăta +3&nbsp;°C, iar dimineața −5&nbsp;°C. Cu câte grade a scăzut temperatura?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 8
    }
   ],
   "indiciu": "Numără gradele până la 0, apoi sub 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = +3&nbsp;°C; <i>t</i><sub>2</sub> = −5&nbsp;°C"
    ],
    "si": [
     "diferența este aceeași în °C și în K"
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
   "text": "Pe scara unui termometru, între 20&nbsp;°C și 30&nbsp;°C sunt 5 diviziuni egale. Lichidul s-a oprit la 3 diviziuni deasupra lui 20. Cât valorează o diviziune și ce temperatură arată termometrul?",
   "cer": [
    {
     "l": "1 diviziune",
     "u": "°C",
     "v": 2
    },
    {
     "l": "t",
     "u": "°C",
     "v": 26
    }
   ],
   "indiciu": "Împarte 10 grade la numărul de diviziuni.",
   "rez": {
    "seDa": [
     "5 diviziuni pentru 10&nbsp;°C",
     "3 diviziuni peste 20&nbsp;°C"
    ],
    "si": [
     "lucrăm în °C, ca pe scară"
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
   "text": "Recordurile de temperatură din Moldova sunt 42,4&nbsp;°C și −35,5&nbsp;°C. Care este diferența dintre ele?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 77.9,
     "tol": 0.0005
    }
   ],
   "indiciu": "Adună distanțele până la 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 42,4&nbsp;°C; <i>t</i><sub>2</sub> = −35,5&nbsp;°C"
    ],
    "si": [
     "diferența este aceeași în °C și în K"
    ],
    "pasi": [
     "42,4 + 35,5 = 77,9"
    ],
    "r": "77,9 °C"
   }
  },
  {
   "id": "p5",
   "nivel": 2,
   "text": "Transformă în SI: −15&nbsp;°C (o zi geroasă) și 146&nbsp;°C (un fier de călcat).",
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
   "indiciu": "Pentru −15 °C calculează 273,15 − 15.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −15&nbsp;°C; <i>t</i><sub>2</sub> = 146&nbsp;°C"
    ],
    "si": [
     "<i>T</i><sub>1</sub> = ? K; <i>T</i><sub>2</sub> = ? K"
    ],
    "pasi": [
     "<i>T</i><sub>1</sub> = −15 + 273,15 = 258,15&nbsp;K",
     "<i>T</i><sub>2</sub> = 146 + 273,15 = 419,15&nbsp;K"
    ],
    "r": "258,15&nbsp;K; 419,15&nbsp;K"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "Ana a lăsat o cană cu ceai la răcit și a notat temperatura (tabelul de mai jos). Construiește graficul, apoi află cu câte grade s-a răcit ceaiul în primele 10 minute și în ultimele 10 minute.",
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
   "indiciu": "Scade temperatura de la sfârșitul intervalului din cea de la început.",
   "rez": {
    "seDa": [
     "tabelul de valori"
    ],
    "si": [
     "diferența este aceeași în °C și în K"
    ],
    "pasi": [
     "90 − 60 = 30&nbsp;°C",
     "50 − 40 = 10&nbsp;°C",
     "Ceaiul fierbinte se răcește repede la început. Apoi, când se apropie de temperatura camerei, se răcește tot mai încet."
    ],
    "r": "30 °C; 10 °C"
   },
   "constr": {
    "xh": "Timpul, min",
    "yh": "Temperatura, °C",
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
