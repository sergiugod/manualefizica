/* Capitolul IV „Fenomene termice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini;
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
   "t": "stiai",
   "titlu": "un pahar și toate oceanele",
   "h": "<p>Într-un pahar cu apă sunt mai multe molecule decât pahare cu apă în toate oceanele lumii, de circa o mie de ori mai multe!</p>"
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
   "t": "stiai",
   "titlu": "nasul câinelui",
   "h": "<p>Câinele simte mirosul chiar dacă în aer sunt foarte puține molecule, mult mai puține decât îi trebuie nasului nostru. De aceea câinii salvatori găsesc oameni sub zăpadă.</p>"
  },
  {
   "t": "sig",
   "titlu": "mirosuri și substanțe necunoscute",
   "h": "<p>Nu mirosi direct din sticluță: ține-o departe și adu mirosul spre nas cu mâna. Nu gusta și nu amesteca substanțe necunoscute sau soluții de curățat. Dacă simți în casă miros de gaz, nu aprinde nimic, ieși afară și cheamă un adult, care sună la 112.</p>"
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
  {"t": "val", "titlu": "o zi de ucenic la Clișova Nouă", "h": "<p>La Clișova Nouă, în raionul Orhei, meșterul popular Ecaterina Popescu vopsește lâna cu plante, ca pe vremuri. Imaginează-ți că astăzi ești ucenic acolo.</p><p>Primești două sculuri de lână albă, coji uscate de ceapă și două oale cu apă. Un scul trebuie să iasă <b>galben-auriu</b>, celălalt <b>abia gălbui</b>. Cojile sunt aceleași, apa este aceeași, timpul este același. <b>Ce vei schimba?</b></p>"},
  {"t": "fig", "id": "foto-lana41", "foto": "img/t41-lana-foto.webp", "alt": "Două oale cu vopsea din coji de ceapă: din cea rece iese lână palidă, din cea fierbinte lână galben-aurie; pe perete atârnă un covor cu romburi", "cap": "Aceleași coji de ceapă, apă rece și apă fierbinte (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 28, "y": 68, "t": "Oala cu apă rece", "d": "Moleculele se mișcă încet. Culoarea iese greu din coji și pătrunde puțin în lână.", "k": ["p0"]}, {"x": 73, "y": 65, "t": "Oala cu apă fierbinte", "d": "Moleculele se mișcă repede. Culoarea trece din coji în apă și din apă în lână prin <b>difuziune</b>.", "k": ["p1"]}, {"x": 50.5, "y": 83, "t": "Cojile de ceapă", "d": "Dau culoarea galbenă. La noi în țară, din ele se vopsesc și ouăle de Paști.", "k": ["p2"]}, {"x": 65, "y": 83, "t": "Nucile", "d": "Din coaja lor verde se obținea negrul. Pătează mâinile multe zile!", "k": ["p3"]}, {"x": 53, "y": 9, "t": "Scoarța", "d": "Covorul de perete. Se dădea ca zestre, iar după model se putea recunoaște de unde vine țesătoarea.", "k": ["p4"]}]},
  {"t": "sim", "nume": "lana6"},
  {"t": "val", "titlu": "fizica din mâinile bunicilor", "h": "<p>Femeile din satele noastre își pregăteau singure vopselele: <b>galben</b> din coji de ceapă, <b>negru</b> din coajă verde de nucă, <b>cafeniu închis</b> din scoarță de stejar, <b>galben-cafeniu</b> din mătase de păpușoi. Știau din experiență că, dacă încălzesc altfel oala, aceeași plantă dă altă nuanță. Tu poți spune acum și <b>de ce</b>.</p><p>În 2016 UNESCO a înscris meșteșugul scoarței din Republica Moldova și din România în patrimoniul cultural al întregii omeniri.</p><div class='et'><p><b>Scrie eticheta pentru muzeu</b></p><p>Culoarea și planta: …</p><p>Ce au făcut moleculele în oală: …</p><p>De la cine am aflat: …</p></div><p>Întreabă-i pe cei de acasă ce se vopsea sau se țesea în familia voastră. Fiecare etichetă este bună, fie că vine dintr-o casă moldovenească, găgăuză, ucraineană, bulgară sau romă.</p>"},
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
   "h": "<p><b>Valoarea diviziunii</b> arată câte grade sunt între două linii vecine de pe scară.</p><p>Cum o aflăm:</p><ol><li>Alegem două numere vecine scrise pe scară.</li><li>Scădem numărul mai mic din cel mai mare.</li><li>Împărțim rezultatul la numărul de diviziuni (spații) dintre ele.</li></ol><div class='formula'><span><i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span></span></div><p><i>t</i><sub>a</sub> și <i>t</i><sub>b</sub> sunt două numere vecine scrise pe scară, iar <i>n</i> este numărul de diviziuni dintre ele. La fel lucrezi și în fișele de laborator din FizicaLab.</p>"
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
   "t": "def",
   "titlu": "Eroarea instrumentală",
   "h": "<p>Niciun instrument nu măsoară perfect. <b>Eroarea instrumentală</b> a unui instrument cu scară este jumătate din valoarea celei mai mici diviziuni.</p><div class='formula'><span>Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span></span></div><p>Rezultatul se scrie cu eroarea lui, de exemplu <i>t</i> = (24,0 ± 0,5) °C. Asta înseamnă că temperatura adevărată este între 23,5 °C și 24,5 °C.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: valoarea diviziunii",
   "enunt": "Pe termometrul de la fereastră, între 10&nbsp;°C și 20&nbsp;°C sunt 5 diviziuni egale. Lichidul s-a oprit la 4 diviziuni deasupra lui 10. Ce temperatură este afară?",
   "seDa": [
    "<i>t</i><sub>a</sub> = 10&nbsp;°C; <i>t</i><sub>b</sub> = 20&nbsp;°C",
    "<i>n</i> = 5 diviziuni",
    "lichidul: 4 diviziuni peste 10"
   ],
   "si": [
    "lucrăm în °C, ca pe scară"
   ],
   "pasi": [
    "Valoarea diviziunii: <i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span> = <span class=\"fr\"><i>20 − 10</i><i>5</i></span> = 2&nbsp;°C",
    "Temperatura: <i>t</i> = 10 + 4 · 2 = 18&nbsp;°C",
    "Eroarea instrumentală: Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span> = <span class=\"fr\"><i>2</i><i>2</i></span> = 1&nbsp;°C",
    "În SI: <i>T</i> = 18 + 273,15 = 291,15&nbsp;K"
   ],
   "r": "<i>t</i> = (18 ± 1) °C"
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
  {"t": "val", "titlu": "cuptorul fără termometru", "h": "<p>La Muzeul din Cahul se păstrează o <b>cociorvă</b> din satul Zârnești: o lopată de lemn cu coada lungă, cu care familia Cebotariov trăgea jarul din cuptor. Termometru pentru cuptor nu avea nimeni. Și totuși, pâinea trebuia să iasă bună.</p><p>Astăzi ești ucenic la cuptor. Gospodina aruncă un pumn de făină înăuntru și se uită la ea. Dacă făina se aprinde repede, mai așteaptă. Dacă se schimbă încet, pune pâinea. <b>Cât de sigură este proba ei? Ce ți-ar spune termometrul în plus?</b></p>"},
  {"t": "fig", "id": "foto-cuptor42", "foto": "img/t42-cuptor.webp", "alt": "Un cuptor țărănesc văruit, cu jar și cu un pumn de făină pe vatră; alături o lopată de lemn, două pâini și o strachină cu făină", "cap": "Proba cu făină într-un cuptor țărănesc (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 38.5, "y": 62, "t": "Făina pe vatră", "d": "Dacă se înnegrește imediat, este prea fierbinte. Dacă se rumenește încet, cuptorul este potrivit.", "k": ["p0"]}, {"x": 42, "y": 51.5, "t": "Jarul", "d": "Se trage deoparte când focul s-a potolit.", "k": ["p1"]}, {"x": 58, "y": 20, "t": "Lopata de pâine", "d": "Cu ea se pune pâinea pe vatră și se scoate. Jarul se trăgea cu cociorva.", "k": ["p2"]}, {"x": 90, "y": 63, "t": "Strachina cu făină", "d": "„Instrumentul” gospodinei: un singur pumn ajunge.", "k": ["p3"]}, {"x": 36, "y": 31, "t": "Bolta de cărămidă", "d": "Se încinge de la foc și apoi cedează căldură pâinii, mult timp după ce focul s-a stins.", "k": ["p4"]}]},
  {"t": "sim", "nume": "cuptor6"},
  {"t": "val", "titlu": "termometrul din pumnul de făină", "h": "<p>Proba nu dă un număr, ci un <b>răspuns de comparație</b>: prea fierbinte, potrivit, prea rece. La fel ca mâna din experimentul cu trei vase, ea nu măsoară. Dar este mai sigură decât mâna: făina se schimbă la fel pentru oricine o privește.</p><p>În satele noastre se făcea focul cu crengi, stuf sau viță de vie. Mai era un semn: se lovea vatra cu un băț lung și, dacă săreau scântei, cuptorul era încins.</p><div class='et'><p><b>Scrie eticheta pentru muzeu</b></p><p>Proba și ce arată ea: …</p><p>Ce spune termometrul în plus: …</p><p>De la cine am aflat: …</p></div><p>Întreabă acasă cum se încerca focul la pâine, la plăcinte sau la cozonaci. Scrie rețeta familiei și pune lângă ea temperatura în grade. Este bună orice rețetă, fie că vine dintr-o casă moldovenească, găgăuză, ucraineană, bulgară sau romă.</p>"},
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
   "t": "stiai",
   "titlu": "cel mai rece loc de pe Pământ",
   "h": "<p>La stația Vostok din Antarctica, în iulie 1983, termometrul a arătat −89,2 °C. Și mai rece este pe unele planete, iar la suprafața Soarelui sunt circa 5500 °C.</p>"
  },
  {
   "t": "sig",
   "titlu": "pe caniculă și pe ger",
   "h": "<p>Când afară sunt peste 30 °C, bea apă des, poartă șapcă și stai la umbră între orele 11 și 17. Pe ger, îmbracă mai multe haine subțiri, una peste alta, și acoperă-ți urechile și mâinile. Nu atinge metalul înghețat cu mâna udă sau cu limba: se lipește!</p>"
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
    "eroarea instrumentală",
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
  },
  {
   "id": "q12",
   "tip": "unic",
   "text": "Valoarea diviziunii unui termometru este 2&nbsp;°C. Care este eroarea lui instrumentală?",
   "opt": [
    "0,5 °C",
    "1 °C",
    "2 °C",
    "4 °C"
   ],
   "c": 1,
   "ex": "Jumătate din valoarea diviziunii: 2 : 2 = 1 °C."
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
T["4-3"] = {
 "intro": "Astăzi ești cercetător: măsori temperatura apei care se răcește, completezi un tabel și construiești un grafic. Mai întâi exersezi în laboratorul virtual, apoi lucrezi cu apa adevărată.",
 "invata": [
  {
   "t": "mister",
   "id": "4-3",
   "q": "Uiți pe masă o cană cu ceai fierbinte. În care 4 minute se răcește mai mult: în primele sau în ultimele?",
   "opt": [
    "În primele 4 minute",
    "În ultimele 4 minute",
    "La fel de mult"
   ],
   "c": 0
  },
  {
   "t": "exp",
   "titlu": "Lucrarea de laborator în FizicaLab",
   "h": "<p>Lucrarea completă, cu laborator virtual, variante, fișa elevului și verificare, este pe pagina FizicaLab. Aici te pregătești pentru ea: exersezi citirea termometrului, tabelul, graficul și calculele.</p><p style='margin-top:10px'><a class='btn primary' href='https://sergiugod.github.io/fizicalab/lucrari/cv6-ll4.html?lang=ro' target='_blank' rel='noopener'>Deschide lucrarea pe FizicaLab ↗</a></p>"
  },
  {
   "t": "p",
   "h": "<b>Scopul lucrării:</b> măsurăm temperatura apei în timp ce se răcește și construim graficul temperaturii în funcție de timp."
  },
  {
   "t": "fig",
   "id": "foto-montaj43",
   "foto": "img/t43-montaj.webp",
   "alt": "Un stativ cu clește ține un termometru într-un vas cu apă fierbinte; alături, un vas gol și un cronometru",
   "cap": "Instalația pentru lucrare (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 35.3,
     "y": 58.2,
     "t": "Stativul cu clește",
     "d": "Ține termometrul drept, ca să nu se răstoarne și să nu atingă vasul.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 17.2,
     "t": "Termometrul de laborator",
     "d": "Are scara până la 100 °C sau mai mult. Termometrul medical nu este bun aici: s-ar sparge.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 76.2,
     "t": "Rezervorul",
     "d": "Este în apă, la circa 1 cm de fundul vasului.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.2,
     "y": 66.8,
     "t": "Vasul gol",
     "d": "În el aducem sau turnăm apa fierbinte. Apa o toarnă profesorul.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 77.2,
     "y": 82.3,
     "t": "Cronometrul",
     "d": "Pornește când citești prima temperatură. Acesta este momentul 0.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "sig",
   "titlu": "în laborator",
   "h": "<ul><li>Apa fierbinte o aduce și o toarnă numai profesorul.</li><li>Nu amesteca cu termometrul: este din sticlă subțire.</li><li>Rezervorul termometrului nu trebuie să atingă fundul vasului.</li><li>Dacă te-ai opărit, ține mâna sub apă rece curgătoare și spune-i imediat profesorului.</li></ul>"
  },
  {
   "t": "def",
   "titlu": "Ce trebuie să știi",
   "h": "<p><b>Temperatura</b> arată gradul de încălzire al corpului. O măsurăm cu termometrul, ținut în <b>contact termic</b> cu apa până la <b>echilibru termic</b>.</p><p>Înainte de măsurare află <b>valoarea diviziunii</b> termometrului tău.</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Exemplu de calcul: valoarea diviziunii și eroarea instrumentală",
   "enunt": "Pe termometrul de laborator, între 60&nbsp;°C și 70&nbsp;°C sunt 10 diviziuni. Lichidul s-a oprit la 8 diviziuni deasupra lui 60. Completează prima parte a fișei și scrie temperatura citită.",
   "seDa": [
    "<i>t</i><sub>a</sub> = 60&nbsp;°C; <i>t</i><sub>b</sub> = 70&nbsp;°C",
    "<i>n</i> = 10 diviziuni",
    "lichidul: 8 diviziuni peste 60"
   ],
   "si": [
    "citim în °C; la sfârșit trecem în K"
   ],
   "pasi": [
    "Valoarea diviziunii: <i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span> = <span class=\"fr\"><i>70 − 60</i><i>10</i></span> = 1&nbsp;°C",
    "Eroarea instrumentală: Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span> = <span class=\"fr\"><i>1</i><i>2</i></span> = 0,5&nbsp;°C",
    "Temperatura citită: <i>t</i> = 60 + 8 · 1 = 68&nbsp;°C",
    "În SI, rotunjit ca în fișă: <i>T</i> = <i>t</i> + 273 = 68 + 273 = 341&nbsp;K"
   ],
   "r": "<i>t</i> = (68,0 ± 0,5) °C"
  },
  {
   "t": "sim",
   "nume": "racire6"
  },
  {
   "t": "exp",
   "titlu": "Modul de lucru",
   "h": "<ol><li>Fixează termometrul în clește, cu rezervorul la 1 cm de fundul vasului.</li><li>Profesorul toarnă apă fierbinte până la 1–2 cm deasupra rezervorului.</li><li>Așteaptă ca lichidul din termometru să nu mai urce. Citește temperatura și pornește cronometrul: este momentul 0.</li><li>Citește temperatura la fiecare 2 minute, timp de 20 de minute. Ține ochiul la nivelul lichidului.</li><li>Scrie valorile în tabel și construiește graficul.</li><li>Află cu câte grade s-a răcit apa în primele 4 minute și în ultimele 4 minute.</li></ol>"
  },
  {
   "t": "sim",
   "nume": "caiet6"
  },
  {
   "t": "stop",
   "q": "Când pornești cronometrul?",
   "opt": [
    "când profesorul pune apa la fiert",
    "când lichidul din termometru s-a oprit și citești prima valoare",
    "după ce apa s-a răcit"
   ],
   "c": 1,
   "ex": "Atunci termometrul este în echilibru termic cu apa, iar valoarea este cea adevărată.",
   "indiciu": "Recitește pasul 3."
  },
  {
   "t": "exemplu",
   "titlu": "Model: cum prelucrăm datele",
   "enunt": "O echipă a măsurat: la 0&nbsp;min 78&nbsp;°C, la 4&nbsp;min 62&nbsp;°C, la 16&nbsp;min 38&nbsp;°C, la 20&nbsp;min 34&nbsp;°C. Compară răcirea din primele și din ultimele 4 minute.",
   "seDa": [
    "78&nbsp;°C → 62&nbsp;°C",
    "38&nbsp;°C → 34&nbsp;°C",
    "de fiecare dată 4&nbsp;min"
   ],
   "si": [
    "4&nbsp;min = 240&nbsp;s"
   ],
   "pasi": [
    "Primele 4 minute: 78 − 62 = 16&nbsp;°C",
    "Ultimele 4 minute: 38 − 34 = 4&nbsp;°C",
    "16 : 4 = 4"
   ],
   "r": "la început apa s-a răcit de 4 ori mai repede"
  },
  {
   "t": "def",
   "titlu": "Concluzia",
   "h": "<p>Apa cedează căldură aerului și <b>se răcește</b> până ajunge la temperatura clasei.</p><p>Cu cât diferența dintre temperatura apei și a aerului este mai mare, cu atât răcirea este <b>mai rapidă</b>. De aceea graficul coboară întâi abrupt, apoi tot mai lin.</p>"
  },
  {"t": "val", "titlu": "oala dusă la câmp", "h": "<p>Vara, la prășit, prânzul se ducea la câmp în oale de lut. Olarii făceau chiar <b>oale de dus mâncarea la câmp</b>, cu toarta deasupra. Până la amiază mai erau câteva ore. O oală învelită bine rămânea caldă mai mult timp.</p><p>Astăzi ești ucenic la o bucătărie de câmp. Ai două căni la fel, cu apă la fel de caldă. Pe una o înfășori într-o bucată de lână. <b>Lâna încălzește apa sau doar o ține caldă?</b> Scrie presupunerea înainte de a măsura.</p>"},
  {"t": "fig", "id": "foto-oala43", "foto": "img/t43-oala.webp", "alt": "Două oale de lut cu toartă deasupra pe o masă de lângă lanul de porumb: una neînvelită, alta învelită într-un țol vărgat de lână", "cap": "Două oale la fel, una învelită în țol de lână (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 30.7, "y": 64, "t": "Oala neînvelită", "d": "Cedează căldură direct aerului și se răcește mai repede.", "k": ["p0"]}, {"x": 70, "y": 74, "t": "Țolul de lână", "d": "Între firele de lână stă aer. Căldura trece greu prin el.", "k": ["p1"]}, {"x": 70, "y": 34, "t": "Toarta de deasupra", "d": "Oala se ducea în mână, ca un coș.", "k": ["p2"]}, {"x": 50, "y": 69, "t": "Ulciorul cu apă", "d": "Învelit și el, ar păstra apa rece mai mult timp.", "k": ["p3"]}]},
  {"t": "sim", "nume": "oala6"},
  {"t": "val", "titlu": "două căni, un singur grafic", "h": "<p>Repetați lucrarea cu două căni la fel, una neînvelită și una învelită în lână. Apa caldă o toarnă profesorul. Citiți ambele termometre în același moment, la fiecare 2 minute, și desenați <b>ambele grafice pe aceleași axe</b>. Graficul cănii învelite coboară mai lent. Lâna nu încălzește apa: ea încetinește trecerea căldurii spre aer.</p><div class='et'><p><b>Scrie eticheta pentru muzeu</b></p><p>Obiectul și din ce este făcut: …</p><p>Ce arată cele două grafice: …</p><p>De la cine am aflat: …</p></div><p>Întreabă acasă cum se ținea mâncarea caldă sau apa rece în ziua de lucru: în țol, în fân, în pătură, în fântână? Notează obiceiul așa cum ți-l povestesc ai tăi.</p>"},
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: cum grăbim sau încetinim răcirea</b> <table class=\"tab\"><tr><th>Ce facem</th><th>Ce se întâmplă</th></tr><tr><td>punem capac pe cratiță</td><td>aburul nu mai pleacă, deci supa rămâne caldă mai mult timp</td></tr><tr><td>suflăm peste supă</td><td>aerul cald de deasupra este înlocuit cu aer mai rece</td></tr><tr><td>turnăm ceaiul în farfurie</td><td>apa atinge mai mult aer și se răcește repede</td></tr><tr><td>ducem ceaiul la școală în termos</td><td>pereții dubli lasă căldura să iasă foarte încet</td></tr></table>"
  },
  {
   "t": "stiai",
   "titlu": "Newton și ceaiul",
   "h": "<p>Prin 1701, Isaac Newton a studiat și el cum se răcesc corpurile. A observat același lucru ca tine: corpurile mult mai calde decât aerul se răcesc cel mai repede.</p>"
  },
  {
   "t": "stiai",
   "titlu": "cine a inventat termosul?",
   "h": "<p>Fizicianul scoțian James Dewar a făcut în 1892 un vas cu pereți dubli, din care a scos aerul dintre pereți. Îl folosea ca să păstreze lichide foarte reci. Astăzi, același vas ne ține ceaiul cald.</p>"
  },
  {
   "t": "stiai",
   "titlu": "de ce se face pisica ghem?",
   "h": "<p>Când îi este frig, pisica se strânge ghem. Așa, o parte mai mică din corpul ei atinge aerul rece și se răcește mai încet. La fel fac și pinguinii, care stau lipiți unii de alții.</p>"
  },
  {
   "t": "sig",
   "titlu": "acasă, lângă aragaz",
   "h": "<p>Întoarce mânerele cratițelor spre perete. Nu lăsa cana cu ceai fierbinte la marginea mesei, mai ales dacă ai un frate mai mic. Apa poate părea liniștită și totuși să aibă 90 °C.</p>"
  },
  {
   "t": "acasa",
   "titlu": "cana sau termosul?",
   "h": "<p class='nev'><b>Ai nevoie de:</b> un adult, apă caldă, o cană, un termos, un termometru de bucătărie.</p><ol><li>Adultul toarnă aceeași apă caldă în cană și în termos.</li><li>Măsoară temperatura la început și după 30 de minute.</li><li>Cu câte grade s-a răcit apa în fiecare?</li></ol><p>Pune alături și o cană învelită într-un fular. Fularul încălzește apa sau doar o ajută să nu se răcească repede?</p>"
  },
  {
   "t": "dezl",
   "id": "4-3",
   "opt": [
    "În primele 4 minute",
    "În ultimele 4 minute",
    "La fel de mult"
   ],
   "c": 0,
   "h": "La început ceaiul este mult mai cald decât aerul, deci cedează repede căldură. După un timp diferența se micșorează și răcirea devine tot mai lentă. La sfârșit ceaiul și aerul ajung la <b>echilibru termic</b>."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Un corp cald lăsat în aer <b>se răcește</b> până la temperatura aerului.</p><p>Răcirea este <b>rapidă la început</b> și tot mai lentă apoi.</p><p>Graficul temperaturii unui corp care se răcește <b>coboară</b>.</p>"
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
    "temperatura",
    "contact termic",
    "echilibru termic",
    "valoarea diviziunii",
    "se răcește"
   ]
  },
  {
   "t": "insg",
   "id": "4-3",
   "nume": "Cercetător de laborator"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "Unde trebuie să fie rezervorul termometrului?",
   "opt": [
    "lipit de fundul vasului",
    "în apă, la circa 1 cm de fund",
    "deasupra apei, în abur"
   ],
   "c": 1,
   "ex": "Dacă atinge fundul, termometrul arată temperatura vasului și se poate sparge."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Potrivește instrumentul cu ce faci cu el.",
   "st": [
    "termometrul",
    "cronometrul",
    "stativul"
   ],
   "dr": [
    "măsoară timpul",
    "ține termometrul drept",
    "măsoară temperatura"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "Fiecare instrument are rolul lui în lucrare."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "Apa lăsată în clasă se răcește până la 0 °C.",
   "c": false,
   "ex": "Fals. Se răcește numai până la temperatura aerului din clasă."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "Cum arată graficul temperaturii apei care se răcește?",
   "opt": [
    "urcă tot timpul",
    "este orizontal",
    "coboară abrupt, apoi tot mai lin"
   ],
   "c": 2,
   "ex": "Răcirea este rapidă la început și lentă la sfârșit."
  },
  {
   "id": "q5",
   "tip": "mult",
   "text": "Ce ajută supa să rămână caldă mai mult timp?",
   "opt": [
    "capacul",
    "un prosop gros în jurul cratiței",
    "suflatul",
    "turnarea în farfurii întinse"
   ],
   "c": [
    0,
    1
   ],
   "ex": "Suflatul și farfuria întinsă o răcesc mai repede."
  },
  {
   "id": "q6",
   "tip": "af",
   "text": "Poți amesteca apa cu termometrul de sticlă.",
   "c": false,
   "ex": "Fals. Sticla subțire se sparge ușor."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "În clasă sunt 20 °C. Care apă se răcește cel mai repede?",
   "opt": [
    "cea de 30 °C",
    "cea de 50 °C",
    "cea de 90 °C"
   ],
   "c": 2,
   "ex": "Diferența față de aer este cea mai mare: 90 − 20 = 70 °C."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "La începutul măsurării apa avea 76&nbsp;°C, iar la sfârșit 41&nbsp;°C. Cu câte grade s-a răcit?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 35
    }
   ],
   "indiciu": "Scade temperatura finală din cea inițială.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 76&nbsp;°C; <i>t</i><sub>2</sub> = 41&nbsp;°C"
    ],
    "si": [
     "diferența este aceeași în °C și în K"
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
   "text": "Citești temperatura la fiecare 2 minute, de la minutul 0 până la minutul 20. Câte citiri faci?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 11,
     "tol": 0.001
    }
   ],
   "indiciu": "Nu uita citirea de la minutul 0.",
   "rez": {
    "seDa": [
     "20&nbsp;min; pasul 2&nbsp;min"
    ],
    "si": [
     "20&nbsp;min = 1200&nbsp;s; 2&nbsp;min = 120&nbsp;s"
    ],
    "pasi": [
     "20 : 2 = 10 intervale",
     "10 + 1 = 11 citiri, cu cea de la minutul 0"
    ],
    "r": "11"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "În primele 4 minute apa s-a răcit de la 80&nbsp;°C la 64&nbsp;°C. Cu câte grade s-a răcit, în medie, într-un minut?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 4
    }
   ],
   "indiciu": "Împarte scăderea la numărul de minute.",
   "rez": {
    "seDa": [
     "80&nbsp;°C → 64&nbsp;°C în 4&nbsp;min"
    ],
    "si": [
     "lucrăm în °C și minute"
    ],
    "pasi": [
     "(80 − 64) : 4 = 16 : 4 = 4&nbsp;°C"
    ],
    "r": "4 °C pe minut"
   }
  },
  {
   "id": "p4",
   "nivel": 3,
   "text": "Construiește graficul răcirii după datele din tabel. Află de câte ori s-a răcit apa mai mult în primele 5 minute decât în ultimele 5 minute.",
   "cer": [
    {
     "l": "k",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Calculează cele două scăderi, apoi împarte-le.",
   "rez": {
    "seDa": [
     "tabelul de valori"
    ],
    "si": [
     "diferența este aceeași în °C și în K"
    ],
    "pasi": [
     "Primele 5 min: 90 − 70 = 20&nbsp;°C",
     "Ultimele 5 min: 45 − 40 = 5&nbsp;°C",
     "20 : 5 = 4"
    ],
    "r": "de 4 ori"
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
 "intro": "Vara podurile se lungesc și firele electrice atârnă mai jos, iar o sticlă cu apă uitată în congelator crapă. Astăzi afli de ce se întâmplă toate acestea și cum îi salvează apa pe pești iarna.",
 "invata": [
  {
   "t": "mister",
   "id": "4-4",
   "q": "Capacul de metal al unui borcan nu se mai desface. Bunica îl ține puțin sub apă caldă și gata! De ce?",
   "opt": [
    "Apa caldă unge capacul ca un ulei",
    "Capacul încălzit se mărește și nu mai strânge borcanul",
    "Borcanul se micșorează când se încălzește"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-bila44",
   "foto": "img/t44-bila.webp",
   "alt": "Două dispozitive identice: în stânga bila rece trece prin inel, în dreapta bila încălzită rămâne pe inel",
   "cap": "Bila și inelul (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 34.5,
     "y": 63.5,
     "t": "Bila rece",
     "d": "Trece ușor prin inel, fiindcă este puțin mai mică decât el.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 72.9,
     "y": 41.0,
     "t": "Bila încălzită",
     "d": "A fost ținută în flacăra spirtierei. S-a mărit și nu mai încape.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 59.5,
     "t": "Inelul",
     "d": "A rămas rece, deci are aceeași mărime ca la început.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Bila care nu mai încape",
   "h": "<p>Profesorul trece bila de metal prin inel, apoi o încălzește la spirtieră. Bila nu mai trece! După ce se răcește, trece din nou.</p><p>Ce s-a schimbat? Nu numărul de molecule. Moleculele se mișcă mai repede și <b>se depărtează</b> puțin unele de altele.</p>"
  },
  {
   "t": "def",
   "titlu": "Dilatarea și contracția",
   "h": "<p><b>Dilatarea termică</b> este mărirea dimensiunilor unui corp la încălzire.</p><p><b>Contracția termică</b> este micșorarea dimensiunilor unui corp la răcire.</p><p>Dilatarea depinde de trei lucruri: cu câte grade se schimbă <b>temperatura</b>, din ce <b>substanță</b> este corpul și în ce <b>stare de agregare</b> se află.</p>"
  },
  {"t": "val", "titlu": "roata care se strânge singură", "h": "<p>La muzeul din Hâncești se păstrează o roată de car cu nouă spițe, veche de peste o sută de ani. O făceau doi meșteri împreună: <b>rotarul</b> lucra lemnul, iar <b>fierarul</b> trăgea peste el șina de fier. Printre meșterii fierari din nordul țării au fost și <b>romii ciocănari</b>, de la Soroca, Edineț și Râșcani.</p><p>Astăzi ești ucenic la fierar. Roata are 1000 mm, iar șina numai 995 mm. Meșterul a făcut-o mai mică <b>dinadins</b>. <b>Cum o pui pe roată fără cuie și fără lipici?</b></p>"},
  {"t": "fig", "id": "foto-sina44", "foto": "img/t44-sina.webp", "alt": "O șină de fier încălzită pe jar în curtea unui fierar, o roată de car, o nicovală și o găleată cu apă", "cap": "Șina se încălzește înainte de a fi pusă pe roată (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 44.6, "y": 80.5, "t": "Șina încălzită", "d": "Din fier. La cald se <b>dilată</b> și încape pe roată.", "k": ["p0"]}, {"x": 24.5, "y": 32, "t": "Roata de lemn", "d": "Este puțin mai mare decât șina rece. Așteaptă ca fierul să se încălzească.", "k": ["p1"]}, {"x": 85.5, "y": 62, "t": "Găleata cu apă", "d": "Răcește repede șina, ca lemnul să nu ardă.", "k": ["p2"]}, {"x": 74.5, "y": 26, "t": "Nicovala", "d": "Pe ea fierarul bate și sudează șina.", "k": ["p3"]}, {"x": 29, "y": 77, "t": "Jarul", "d": "Încălzește șina deodată pe toată lungimea, ca să se dilate la fel peste tot.", "k": ["p4"]}]},
  {"t": "sim", "nume": "sina6"},
  {"t": "val", "titlu": "cinci milimetri care țin un car", "h": "<p>Încălzită, șina se <b>dilată</b> și alunecă pe roată. Răcită cu apă, se <b>contractă</b> și strânge lemnul din toate părțile. Cei 5 mm lipsă fac treaba cuielor și a lipiciului. Vara lemnul se usucă, șina slăbește, iar meșterul o ia de la capăt.</p><p>Meșteșugul acesta aproape a dispărut. Dar ideea trăiește: la fel se montează și astăzi inele de oțel pe roțile unor trenuri.</p><div class='et'><p><b>Scrie eticheta pentru muzeu</b></p><p>Obiectul și meșterul: …</p><p>Ce face fierul la cald și ce face la rece: …</p><p>De la cine am aflat: …</p></div><p>Caută acasă, la bunici sau într-un muzeu un obiect strâns cu cerc de metal: o roată, un butoi, o găleată de lemn. Află cine l-a făcut.</p><p><b>Atenție!</b> Fierul înroșit se vede numai în simulare sau la meșter. În clasă folosim bila și inelul, iar flacăra o ține profesorul.</p>"},
  {
   "t": "p",
   "h": "<b>Solidele.</b> Un corp solid își mărește toate dimensiunile: lungimea, lățimea și înălțimea. Schimbarea este mică, dar la un pod lung se adună. Metale diferite se dilată diferit. Putem vedea asta cu <b>pirometrul cu cadran</b>: barele încălzite împing câte un ac."
  },
  {
   "t": "sim",
   "nume": "pirometru6"
  },
  {
   "t": "exemplu",
   "titlu": "Exemplu de calcul: citim cadranul pirometrului",
   "enunt": "Pe cadranul pirometrului, între 1&nbsp;mm și 2&nbsp;mm sunt 5 diviziuni. Acul barei de aluminiu s-a oprit la 2 diviziuni după 2&nbsp;mm. Cu cât s-a alungit bara?",
   "seDa": [
    "numere vecine: 1&nbsp;mm și 2&nbsp;mm",
    "<i>n</i> = 5 diviziuni",
    "acul: 2 diviziuni după 2&nbsp;mm"
   ],
   "si": [
    "1&nbsp;mm = 0,001&nbsp;m"
   ],
   "pasi": [
    "Valoarea diviziunii: <i>l</i><sub>0</sub> = <span class=\"fr\"><i>2 − 1</i><i>5</i></span> = 0,2&nbsp;mm",
    "Alungirea: Δ<i>l</i> = 2 + 2 · 0,2 = 2,4&nbsp;mm = 0,0024&nbsp;m",
    "Eroarea instrumentală: <span class=\"fr\"><i><i>l</i><sub>0</sub></i><i>2</i></span> = 0,1&nbsp;mm"
   ],
   "r": "bara s-a alungit cu (2,4 ± 0,1) mm"
  },
  {
   "t": "fig",
   "id": "foto-rosturi44",
   "foto": "img/t44-rosturi.webp",
   "alt": "Două rânduri de dinți de oțel care se îmbucă, montate de-a curmezișul drumului pe un pod",
   "cap": "Rostul de dilatare al unui pod (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 24.6,
     "y": 55.6,
     "t": "Dinții de oțel",
     "d": "Se apropie vara și se depărtează iarna. Mașinile trec fără hop.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 84.7,
     "t": "Spațiile libere",
     "d": "Aici are loc podul să se lungească. Fără ele, s-ar îndoi și ar crăpa.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 84.1,
     "y": 39.7,
     "t": "Capătul podului",
     "d": "La multe poduri metalice, un capăt stă pe role, ca să poată aluneca.",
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
   "alt": "Doi stâlpi de înaltă tensiune peste un câmp de floarea-soarelui; firele atârnă, iar o linie întreruptă arată cum sunt iarna",
   "cap": "Firele electrice, vara și iarna (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 41.7,
     "y": 54.0,
     "t": "Vara",
     "d": "Firele se încălzesc, se lungesc și atârnă mai jos.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 41.7,
     "y": 31.1,
     "t": "Iarna",
     "d": "Se răcesc, se scurtează și se întind. Dacă ar fi montate întinse vara, iarna s-ar rupe.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 24.0,
     "y": 58.2,
     "t": "Stâlpul",
     "d": "Niciodată nu te urca pe stâlpi și nu te apropia de fire căzute!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Lichidele</b> își măresc volumul, iar forma lor este cea a vasului. Lichide diferite se dilată diferit și, de obicei, mai mult decât sticla. De aceea lichidul din <b>termometru</b> urcă atunci când se încălzește."
  },
  {
   "t": "sim",
   "nume": "balon6"
  },
  {
   "t": "exp",
   "titlu": "Gazele se dilată cel mai mult",
   "h": "<p>Un balon de sticlă este închis cu un dop prin care trece un tub îndoit. În tub este o picătură de apă colorată. Cuprinde balonul cu palmele: picătura fuge spre capătul tubului!</p><p>Mâinile au încălzit aerul, iar aerul s-a dilatat și a împins picătura. Experimentele au arătat că <b>gaze diferite se dilată la fel</b>.</p>"
  },
  {
   "t": "stop",
   "q": "De ce sunt spații între plăcile de beton ale unui drum?",
   "opt": [
    "ca să se economisească beton",
    "ca să aibă loc să se dilate vara",
    "ca să se scurgă apa"
   ],
   "c": 1,
   "ex": "Spațiile se umplu cu bitum, care este moale și se lasă strâns.",
   "indiciu": "Gândește-te la dinții podului."
  },
  {
   "t": "def",
   "titlu": "Anomalia termică a apei",
   "h": "<p>Răcită de la 10 °C la <b>4 °C</b>, apa se contractă, ca orice corp. Între 4 °C și 0 °C face pe dos: <b>răcită, se dilată</b>.</p><p>De aceea la 4 °C apa ocupă cel mai puțin loc, adică are <b>densitatea cea mai mare</b>, și coboară la fund.</p>"
  },
  {
   "t": "sim",
   "nume": "anomalie6"
  },
  {
   "t": "fig",
   "id": "foto-lac44",
   "foto": "img/t44-lac.webp",
   "alt": "Secțiune printr-un lac înghețat: zăpadă, gheață, apoi apă cu pești; temperatura crește de la 0 la 4 grade spre fund",
   "cap": "Un lac iarna (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 74.4,
     "y": 49.2,
     "t": "Gheața",
     "d": "Este mai ușoară decât apa, deci plutește. Ține apa la adăpost de ger, ca o plapumă.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 68.8,
     "t": "Apa de sub gheață",
     "d": "Are aproape 0 °C. Este mai puțin densă decât cea de la fund și rămâne sus.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 58.0,
     "y": 83.3,
     "t": "Peștii",
     "d": "Stau la fund, unde apa are circa 4 °C chiar și în cel mai aspru ger.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 59.5,
     "y": 25.1,
     "t": "Siguranța ta",
     "d": "Gheața pare groasă, dar poate crăpa. Nu merge pe lacuri înghețate!",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "partea ascunsă a aisbergului",
   "h": "<p>Gheața este doar puțin mai ușoară decât apa. De aceea aproape nouă zecimi dintr-un aisberg stau sub apă, iar noi vedem numai vârful.</p>"
  },
  {
   "t": "fig",
   "id": "foto-sticla44",
   "foto": "img/t44-sticla.webp",
   "alt": "O sticlă crăpată, plină cu gheață care iese prin gât, pe un raft de congelator",
   "cap": "O sticlă cu apă uitată în congelator (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 11.2,
     "t": "Gheața iese pe gât",
     "d": "Când îngheață, apa ocupă cu aproape 10 % mai mult loc.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 45.4,
     "y": 58.2,
     "t": "Sticla crăpată",
     "d": "Gheața a împins pereții până au cedat. La fel crapă iarna țevile cu apă.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 64.0,
     "y": 88.6,
     "t": "Cioburile",
     "d": "Nu le aduna cu mâna. Cheamă un adult.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "apa care sparge stânci",
   "h": "<p>Apa intră în crăpăturile stâncilor și ale asfaltului. Iarna îngheață, se dilată și lărgește crăpătura. După multe nopți cu îngheț, stânca se rupe, iar pe drum apar gropi.</p>"
  },
  {
   "t": "sig",
   "titlu": "când corpurile se dilată",
   "h": "<p>Nu pune în congelator sticle pline sau băuturi gazoase: pot crăpa. Nu lăsa tuburi de spray la soare sau lângă foc: gazul din ele se dilată și tubul explodează. Nu turna apă clocotită într-un borcan rece.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: unde ne întâlnim cu dilatarea</b> <table class=\"tab\"><tr><th>Unde</th><th>Ce facem și de ce</th></tr><tr><td>la dentist</td><td>nu mâncăm înghețată imediat după ceai fierbinte: smalțul se dilată și se contractă brusc și poate crăpa</td></tr><tr><td>la calea ferată</td><td>între șine se lasă spații sau șinele se fixează foarte strâns, ca să nu se îndoaie vara</td></tr><tr><td>la conductele cu apă caldă</td><td>se fac bucle, care se strâng puțin când conducta se lungește</td></tr><tr><td>în bucătărie</td><td>nu turnăm apă clocotită într-un pahar rece și gros: partea dinăuntru se dilată prima și paharul crapă</td></tr><tr><td>la fereastră</td><td>geamul nu se strânge tare în rama de metal: iarna rama se contractă și l-ar crăpa</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: cât se lungește podul?",
   "enunt": "O tijă de oțel de 1&nbsp;m, încălzită cu 100&nbsp;°C, se lungește cu 1,2&nbsp;mm. Cu cât se lungește un pod de oțel de 50&nbsp;m, dacă din iarnă până în vară se încălzește cu 50&nbsp;°C?",
   "seDa": [
    "1&nbsp;m, 100&nbsp;°C → 1,2&nbsp;mm",
    "<i>l</i> = 50&nbsp;m",
    "încălzire cu 50&nbsp;°C"
   ],
   "si": [
    "1,2&nbsp;mm = 0,0012&nbsp;m"
   ],
   "pasi": [
    "50&nbsp;°C este jumătate din 100&nbsp;°C, deci 1&nbsp;m se lungește cu 0,0012&nbsp;m : 2 = 0,0006&nbsp;m.",
    "Podul are 50 de metri: 50 · 0,0006&nbsp;m = 0,03&nbsp;m = 3&nbsp;cm"
   ],
   "r": "cu 3 cm; de aceea are nevoie de rosturi"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: sticla din congelator",
   "enunt": "Apa care îngheață își mărește volumul cu circa 9&nbsp;%. Câtă apă poți pune cel mult într-o sticlă de 1&nbsp;L ca să nu crape în congelator?",
   "seDa": [
    "<i>V</i> = 1&nbsp;L = 1000&nbsp;mL",
    "creștere: 9&nbsp;%"
   ],
   "si": [
    "<i>V</i> = 0,001&nbsp;m³"
   ],
   "pasi": [
    "Verificăm cu 900&nbsp;mL: 9&nbsp;% din 900 înseamnă 900 · 9 : 100 = 81&nbsp;mL.",
    "Gheața ocupă 900 + 81 = 981&nbsp;mL. Încape!",
    "Cu 950&nbsp;mL: 950 · 9 : 100 = 85,5&nbsp;mL, deci 1035,5&nbsp;mL. Nu mai încape."
   ],
   "r": "cam 900 mL; lăsăm mereu loc gol"
  },
  {
   "t": "acasa",
   "titlu": "moneda care sare",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o sticlă goală de sticlă, o monedă, puțină apă.</p><ol><li>Ține sticla goală 10 minute în frigider.</li><li>Udă gura sticlei și așază moneda pe ea.</li><li>Cuprinde sticla cu palmele calde și așteaptă un minut.</li></ol><p>Moneda țopăie! Explică folosind cuvintele „aer”, „se încălzește” și „se dilată”.</p>"
  },
  {
   "t": "stiai",
   "titlu": "turnul care crește vara",
   "h": "<p>Turnul Eiffel este din fier și are peste 300 de metri. Dacă se încălzește cu 40 °C, se înalță cu circa 14 cm, cât un creion! Poți verifica singur la problema 5.</p>"
  },
  {
   "t": "dezl",
   "id": "4-4",
   "opt": [
    "Apa caldă unge capacul ca un ulei",
    "Capacul încălzit se mărește și nu mai strânge borcanul",
    "Borcanul se micșorează când se încălzește"
   ],
   "c": 1,
   "h": "Capacul de metal se încălzește și <b>se dilată</b>. Sticla se dilată mult mai puțin și se încălzește mai încet. Capacul devine puțin mai larg și se desface ușor. Folosește apă caldă, nu clocotită, ca să nu crape borcanul."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>La încălzire corpurile <b>se dilată</b>, iar la răcire <b>se contractă</b>.</p><p>Solidele și lichidele din substanțe diferite se dilată diferit, iar gazele se dilată la fel.</p><p><b>Apa</b> este o excepție: între 4 °C și 0 °C se dilată când se răcește. La <b>4 °C</b> are cea mai mare densitate.</p>"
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
    "dilatarea termică",
    "contracția termică",
    "pirometrul cu cadran",
    "densitatea cea mai mare"
   ]
  },
  {
   "t": "insg",
   "id": "4-4",
   "nume": "Inginer de poduri"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "Mărirea dimensiunilor unui corp la încălzire se numește ___ termică.",
   "ex": "Fenomenul opus, la răcire, este contracția.",
   "c": [
    "dilatare",
    "dilatarea"
   ]
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Bila încălzită nu mai trece prin inel. Ce faci ca să treacă din nou?",
   "opt": [
    "o încălzești și mai tare",
    "o lași să se răcească",
    "răcești inelul"
   ],
   "c": 1,
   "ex": "La răcire bila se contractă și revine la mărimea de la început."
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Potrivește situația cu explicația.",
   "st": [
    "firele atârnă mai jos vara",
    "sticla cu apă crapă în congelator",
    "lichidul din termometru coboară"
   ],
   "dr": [
    "apa se dilată când îngheață",
    "lichidul se contractă la răcire",
    "metalul se dilată la încălzire"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "Primul și al treilea caz sunt obișnuite, iar al doilea ține de ciudățenia apei."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "Care bară de 1 m se lungește cel mai mult la aceeași încălzire?",
   "opt": [
    "cea de aluminiu",
    "cea de cupru",
    "cea de oțel"
   ],
   "c": 0,
   "ex": "La 100 °C: aluminiul 2,4 mm, cuprul 1,7 mm, oțelul 1,2 mm."
  },
  {
   "id": "q5",
   "tip": "af",
   "text": "Gaze diferite se dilată la fel.",
   "c": true,
   "ex": "Adevărat. Așa au arătat experimentele."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "La ce temperatură are apa cea mai mare densitate?",
   "opt": [
    "0 °C",
    "4 °C",
    "20 °C",
    "100 °C"
   ],
   "c": 1,
   "ex": "La 4 °C un kilogram de apă ocupă cel mai mic volum."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "De ce nu îngheață lacul de la fund în sus?",
   "opt": [
    "pentru că apa de 4 °C este cea mai densă și stă la fund",
    "pentru că peștii încălzesc apa",
    "pentru că la fund este soare"
   ],
   "c": 0,
   "ex": "Apa mai rece de 4 °C este mai ușoară, urcă și îngheață la suprafață."
  },
  {
   "id": "q8",
   "tip": "mult",
   "text": "De ce depinde dilatarea unui corp?",
   "opt": [
    "de schimbarea temperaturii",
    "de substanță",
    "de culoarea corpului",
    "de starea de agregare"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Culoarea nu schimbă dilatarea."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "La dilatare apar molecule noi în corp.",
   "c": false,
   "ex": "Fals. Numărul de molecule rămâne același, dar ele se depărtează puțin."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Vara, un geam a fost fixat strâns într-o ramă de metal. Iarna a crăpat. De ce?",
   "opt": [
    "rama s-a contractat mai mult decât geamul",
    "geamul s-a dilatat de la frig",
    "rama s-a dilatat"
   ],
   "c": 0,
   "ex": "Metalul se contractă mai mult decât sticla și a strâns-o prea tare."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "O bară de aluminiu de 1&nbsp;m se lungește cu 2,4&nbsp;mm la încălzirea cu 100&nbsp;°C. Cu cât se lungește o bară de 3&nbsp;m, încălzită la fel?",
   "cer": [
    {
     "l": "Δl",
     "u": "mm",
     "v": 7.2
    }
   ],
   "indiciu": "Fiecare metru se lungește la fel.",
   "rez": {
    "seDa": [
     "1&nbsp;m → 2,4&nbsp;mm; <i>l</i> = 3&nbsp;m"
    ],
    "si": [
     "2,4&nbsp;mm = 0,0024&nbsp;m"
    ],
    "pasi": [
     "3 · 0,0024&nbsp;m = 0,0072&nbsp;m = 7,2&nbsp;mm"
    ],
    "r": "7,2 mm"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Două tije de 1&nbsp;m au fost încălzite cu 100&nbsp;°C: zincul s-a lungit cu 3,0&nbsp;mm, iar oțelul cu 1,2&nbsp;mm. De câte ori s-a lungit mai mult zincul?",
   "cer": [
    {
     "l": "k",
     "u": "",
     "v": 2.5
    }
   ],
   "indiciu": "Împarte alungirile.",
   "rez": {
    "seDa": [
     "3,0&nbsp;mm; 1,2&nbsp;mm"
    ],
    "si": [
     "0,003&nbsp;m; 0,0012&nbsp;m"
    ],
    "pasi": [
     "3,0 : 1,2 = 2,5"
    ],
    "r": "de 2,5 ori"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "O șină de oțel de 25&nbsp;m se încălzește vara cu 40&nbsp;°C. Un metru de oțel se lungește cu 1,2&nbsp;mm la 100&nbsp;°C. Ce spațiu trebuie lăsat între șine?",
   "cer": [
    {
     "l": "Δl",
     "u": "mm",
     "v": 12
    }
   ],
   "indiciu": "Află întâi cu cât se lungește un metru la 1 °C.",
   "rez": {
    "seDa": [
     "<i>l</i> = 25&nbsp;m; încălzire cu 40&nbsp;°C",
     "1&nbsp;m, 100&nbsp;°C → 1,2&nbsp;mm"
    ],
    "si": [
     "1,2&nbsp;mm = 0,0012&nbsp;m"
    ],
    "pasi": [
     "La 1&nbsp;°C: 0,0012 : 100 = 0,000&nbsp;012&nbsp;m",
     "Un metru, la 40&nbsp;°C: 40 · 0,000&nbsp;012 = 0,000&nbsp;48&nbsp;m",
     "Toată șina: 25 · 0,000&nbsp;48 = 0,012&nbsp;m = 12&nbsp;mm"
    ],
    "r": "12 mm"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Ai pus în congelator o sticlă cu 500&nbsp;mL de apă. La înghețare volumul crește cu 9&nbsp;%. Ce volum are gheața?",
   "cer": [
    {
     "l": "V",
     "u": "mL",
     "v": 545,
     "tol": 0.005
    }
   ],
   "indiciu": "Calculează 9 % din 500, apoi adună.",
   "rez": {
    "seDa": [
     "<i>V</i><sub>1</sub> = 500&nbsp;mL; 9&nbsp;%"
    ],
    "si": [
     "<i>V</i><sub>1</sub> = 0,0005&nbsp;m³"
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
   "text": "Turnul Eiffel are circa 300&nbsp;m și este din fier. Un metru de fier se lungește cu 1,2&nbsp;mm la încălzirea cu 100&nbsp;°C. Cu câți centimetri este mai înalt într-o zi de vară cu 40&nbsp;°C mai caldă decât una de iarnă?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 14.4,
     "tol": 0.03
    }
   ],
   "indiciu": "Lucrează ca la problema cu șina.",
   "rez": {
    "seDa": [
     "<i>l</i> = 300&nbsp;m; încălzire cu 40&nbsp;°C"
    ],
    "si": [
     "1,2&nbsp;mm = 0,0012&nbsp;m"
    ],
    "pasi": [
     "Un metru, la 40&nbsp;°C: 0,0012 · 40 : 100 = 0,000&nbsp;48&nbsp;m",
     "Turnul: 300 · 0,000&nbsp;48 = 0,144&nbsp;m = 14,4&nbsp;cm"
    ],
    "r": "circa 14 cm"
   }
  }
 ]
};
T["4-5"] = {
 "intro": "Ai învățat ce este temperatura și cum se măsoară. Acum lucrezi în echipă, ca inginerii și meteorologii: construiți un termometru, desenați un buletin meteo și alcătuiți un plan de protecție pentru caniculă și ger.",
 "invata": [
  {
   "t": "mister",
   "id": "4-5",
   "q": "Ai o sticlă cu puțină apă colorată, un pai și plastilină. Paiul ajunge în apă, iar plastilina astupă bine gâtul sticlei. Ce face apa din pai când cuprinzi sticla cu palmele?",
   "opt": [
    "Coboară",
    "Rămâne pe loc",
    "Urcă"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>Ce înseamnă STEAM?</b> Sunt inițialele englezești pentru știință, tehnologie, inginerie, artă și matematică. Clasa se împarte în cinci echipe, iar fiecare echipă realizează un produs. La sfârșit, împreună, aveți tot ce trebuie pentru „Ziua temperaturii” la școală."
  },
  {
   "t": "fig",
   "id": "foto-echipe45",
   "foto": "img/t45-echipe.webp",
   "alt": "Mâinile mai multor elevi care lucrează cu carton, foarfece, lipici, carioci, o sticlă și un termometru",
   "cap": "Cinci echipe la aceeași masă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 32.7,
     "y": 17.2,
     "t": "S · Știința",
     "d": "Echipa 1 alcătuiește planul de protecție a corpului pe caniculă și pe ger.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 55.1,
     "y": 56.9,
     "t": "T · Tehnologia",
     "d": "Echipa 2 face pașapoartele digitale ale termometrelor.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 66.2,
     "y": 76.1,
     "t": "E · Ingineria",
     "d": "Echipa 3 construiește un termometru din materiale reciclabile și îi inventează scara.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 78.1,
     "y": 27.1,
     "t": "A · Arta",
     "d": "Echipa 4 desenează și prezintă buletinul meteo al săptămânii.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 35.0,
     "y": 74.1,
     "t": "M · Matematica",
     "d": "Echipa 5 măsoară, desenează diagrama și calculează temperatura medie.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Cum știi că proiectul a reușit?",
   "h": "<ol><li>Respecți regulile de siguranță.</li><li>Știi pașii prin care ajungi la produs și îi poți descrie.</li><li>Folosești cuvintele fizicii: temperatură, termometru, dilatare, echilibru termic.</li><li>Formulezi o concluzie, sprijinită pe ce ai măsurat.</li><li>Îți ajuți echipa și îi asculți pe ceilalți.</li></ol>"
  },
  {
   "t": "sig",
   "titlu": "înainte să începeți",
   "h": "<p>Foarfecele se dau cu mânerul înainte. Apa caldă de la experimente are cel mult 40 °C și o toarnă un adult. Termometrul medical se dezinfectează după fiecare coleg. Nu folosiți termometre cu mercur: dacă se sparge unul, ieșiți din încăpere, deschideți geamul și chemați imediat un adult, care sună la 112.</p>"
  },
  {
   "t": "exp",
   "titlu": "S · planul de protecție",
   "h": "<p><b>Scop:</b> să arătați cum ne protejăm corpul când este foarte cald sau foarte frig</p><p><b>Materiale:</b> calculator cu internet, foi, carioci</p><ol><li>Scrieți cinci situații în care trebuie neapărat să cunoaștem temperatura.</li><li>Căutați sfaturi pe pagini sigure, cum este cea a serviciului meteorologic sau a celui de salvatori.</li><li>Împărțiți planul în două: vara și iarna. La fiecare regulă scrieți și explicația.</li><li>Prezentați planul clasei în 3 minute.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-protectie45",
   "foto": "img/t45-protectie.webp",
   "alt": "În stânga, pe nisip: pălărie de paie, ochelari de soare și o sticlă cu apă; în dreapta, pe zăpadă: căciulă, fular și mănuși de lână",
   "cap": "Ce ne ajută pe caniculă și pe ger (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 17.9,
     "y": 39.7,
     "t": "Pălăria",
     "d": "Ține capul la umbră. Culoarea deschisă se încălzește mai puțin la soare decât cea închisă.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 40.2,
     "y": 34.7,
     "t": "Ochelarii de soare",
     "d": "Feresc ochii de lumina puternică. Sunt utili și iarna, pe zăpadă.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 36.8,
     "y": 71.4,
     "t": "Apa",
     "d": "Prin transpirație corpul se răcește, dar pierde apă. Bea des, câte puțin, chiar dacă nu îți este sete.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 66.2,
     "y": 30.4,
     "t": "Căciula",
     "d": "Printre firele de lână este aer, care lasă căldura să treacă greu. Urechile îngheață printre primele.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 85.6,
     "y": 43.7,
     "t": "Fularul",
     "d": "Acoperă gâtul și încălzește puțin aerul pe care îl inspiri.",
     "k": [
      "p4"
     ]
    },
    {
     "x": 64.0,
     "y": 68.8,
     "t": "Mănușile",
     "d": "Dacă s-au udat, schimbă-le: ce este ud te răcește mult mai repede.",
     "k": [
      "p5"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "de ce porți mai multe haine subțiri",
   "h": "<p>Nu haina te încălzește, ci corpul tău. Haina și aerul prins între straturi doar opresc căldura să plece. De aceea două bluze subțiri țin adesea mai cald decât una groasă.</p>"
  },
  {
   "t": "sig",
   "titlu": "semne la care ceri ajutor",
   "h": "<p>Pe caniculă: durere de cap, amețeală, greață. Mergi la umbră, bea apă și spune-i unui adult. Pe ger: degete albe, care nu mai simt. Intră într-un loc cald, nu le freca cu zăpadă și cheamă un adult. Dacă cineva leșină, sună la 112.</p>"
  },
  {
   "t": "exp",
   "titlu": "T · pașaportul termometrului",
   "h": "<p><b>Scop:</b> să faceți câte un pașaport digital pentru cel puțin trei termometre</p><p><b>Materiale:</b> mai multe termometre, calculator</p><ol><li>Fotografiați fiecare termometru.</li><li>Citiți de pe scară cea mai mică și cea mai mare temperatură. Între ele este domeniul de măsurare.</li><li>Calculați valoarea unei diviziuni și eroarea instrumentală.</li><li>Completați pașaportul și prezentați-l.</li></ol>"
  },
  {
   "t": "p",
   "h": "<b>Model de pașaport completat</b> <table class=\"tab\"><tr><th>Rubrica</th><th>Termometrul de cameră</th><th>Termometrul medical digital</th></tr><tr><td>La ce folosește</td><td>temperatura aerului din casă</td><td>temperatura corpului</td></tr><tr><td>Cum funcționează</td><td>alcoolul colorat se dilată și urcă în tub</td><td>un senzor electronic, iar numărul apare pe ecran</td></tr><tr><td>Domeniul de măsurare</td><td>de la −20 °C la 50 °C</td><td>de la 32 °C la 42 °C</td></tr><tr><td>Valoarea diviziunii</td><td>(30 − 20) : 10 = 1 °C</td><td>ultima cifră afișată: 0,1 °C</td></tr><tr><td>Eroarea instrumentală</td><td>jumătate de diviziune: 0,5 °C</td><td>0,1 °C</td></tr><tr><td>Regula de siguranță</td><td>nu îl pune în apă fierbinte: tubul crapă</td><td>se dezinfectează după fiecare folosire</td></tr></table>"
  },
  {
   "t": "exp",
   "titlu": "E · termometrul din sticlă",
   "h": "<p><b>Scop:</b> să construiți un instrument care arată temperatura și să îi inventați scara</p><p><b>Materiale:</b> sticluță de plastic, pai transparent, plastilină, apă colorată cu suc sau acuarelă, bandă de carton, scotch</p><ol><li>Desenați schița și scrieți pe ea materialele.</li><li>Umpleți sticluța cam trei sferturi. Puneți paiul să ajungă în apă, dar să nu atingă fundul.</li><li>Astupați bine gâtul cu plastilină, ca aerul să nu scape. Suflați ușor în pai: apa urcă deasupra plastilinei.</li><li>Lipiți cartonul în spatele paiului. Însemnați nivelul în camera caldă și în frigider, lângă un termometru adevărat.</li><li>Împărțiți distanța dintre semne în părți egale și dați un nume gradului vostru.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-sticla45",
   "foto": "img/t45-sticla.webp",
   "alt": "O sticluță de plastic cu lichid roșu, pai transparent, plastilină și o bandă de carton",
   "cap": "Termometrul construit din materiale reciclabile (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.1,
     "y": 8.2,
     "t": "Paiul",
     "d": "Este tubul termometrului. Cu cât este mai subțire, cu atât lichidul urcă mai vizibil.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 47.8,
     "y": 22.2,
     "t": "Cartonul",
     "d": "Pe el desenezi scara. Încă este gol: o inventezi tu!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.3,
     "y": 36.0,
     "t": "Coloana de lichid",
     "d": "Urcă la cald și coboară la rece.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.0,
     "y": 50.5,
     "t": "Plastilina",
     "d": "Închide etanș sticla. Dacă aerul scapă, termometrul nu mai lucrează.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 45.2,
     "y": 62.4,
     "t": "Aerul din sticlă",
     "d": "El face treaba! Aerul se dilată mult mai mult decât apa și împinge apa în pai.",
     "k": [
      "p4"
     ]
    },
    {
     "x": 50.0,
     "y": 80.7,
     "t": "Apa colorată",
     "d": "Culoarea o face vizibilă. Nu o bea, chiar dacă seamănă cu un suc.",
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
   "h": "<b>Cât de bun este termometrul vostru?</b> Arată corect dacă e cald sau rece, dar nu este precis. Căldura mâinilor, un curent de aer sau schimbarea presiunii aerului mută și ele coloana. De aceea termometrele adevărate sunt închise la ambele capete."
  },
  {
   "t": "stiai",
   "titlu": "termometrul lui Galilei",
   "h": "<p>Acum mai bine de 400 de ani, Galileo Galilei a făcut un aparat asemănător cu al vostru: un tub în care aerul împingea apa. Se numea termoscop și nu avea scară, deci arăta doar „mai cald” sau „mai rece”.</p>"
  },
  {
   "t": "stop",
   "q": "Pe scara voastră apa cu gheață are 0 grade Luna, iar apa care fierbe are 50 de grade Luna. Câte grade Celsius înseamnă un grad Luna?",
   "opt": [
    "0,5 °C",
    "1 °C",
    "2 °C"
   ],
   "c": 2,
   "ex": "Între aceleași repere sunt 100 de grade Celsius și 50 de grade Luna: 100 : 50 = 2.",
   "indiciu": "Câte grade Celsius sunt între gheața care se topește și apa care fierbe?"
  },
  {
   "t": "exp",
   "titlu": "A · buletinul meteo",
   "h": "<p><b>Scop:</b> să desenați și să prezentați vremea pentru o săptămână</p><p><b>Materiale:</b> foaie mare de hârtie, carioci</p><ol><li>Notați temperatura de afară în fiecare zi, la aceeași oră și în același loc, la umbră.</li><li>Alegeți câte un semn pentru fiecare fel de vreme.</li><li>Folosiți cât mai multe cuvinte din capitol: încălzire, răcire, temperatură, îngheț.</li><li>Prezentați buletinul ca la televizor, în 2 minute.</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-meteo45",
   "foto": "img/t45-meteo.webp",
   "alt": "O planșă pe un panou de plută, cu soare, nor, nor cu ploaie și fulg de zăpadă; în mijloc sunt temperaturile din cele șapte zile",
   "cap": "Un buletin meteo pentru o săptămână de iarnă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 31.2,
     "y": 31.1,
     "t": "Cer senin",
     "d": "Vara, soarele încălzește aerul. Iarna, nopțile senine sunt cele mai reci: căldura pământului pleacă spre cer.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 68.1,
     "y": 29.4,
     "t": "Înnorat",
     "d": "Norii sunt picături foarte mici de apă și cristale de gheață. Noaptea țin de cald, ca o pătură.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.6,
     "y": 64.8,
     "t": "Ploaie",
     "d": "Aerul este peste 0 °C, deci precipitațiile ajung jos ca apă.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.0,
     "y": 68.1,
     "t": "Ninsoare",
     "d": "Aerul este în jur de 0 °C sau mai rece. Atenție la polei, mai ales dimineața!",
     "k": [
      "p3"
     ]
    },
    {
     "x": 61.2,
     "y": 20.9,
     "t": "Temperaturile",
     "d": "Cea mai caldă zi este joi, iar cea mai rece este duminică. Diferența: 5 − (−4) = 9 °C.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "M · temperatura medie",
   "h": "<p><b>Scop:</b> să măsurați, să desenați diagrama și să calculați media</p><p><b>Materiale:</b> termometru medical digital, dezinfectant, riglă, foaie A4, cariocă</p><ol><li>Măsurați temperatura fiecărui membru al echipei care este de acord. Notați „elevul 1”, „elevul 2”, fără nume.</li><li>Treceți valorile în tabel și desenați o diagramă cu coloane.</li><li>Calculați media: adunați toate temperaturile și împărțiți suma la numărul lor.</li><li>Comparați media cu fiecare valoare și formulați o concluzie.</li></ol>"
  },
  {
   "t": "def",
   "titlu": "Temperatura medie",
   "h": "<p><b>Temperatura medie</b> este suma temperaturilor împărțită la numărul lor <i>n</i>.</p><div class='formula'><span><i>t</i><sub>med</sub> = <span class=\"fr\"><i><i>t</i><sub>1</sub> + <i>t</i><sub>2</sub> + … + <i>t</i><sub>n</sub></i><i><i>n</i></i></span></span></div><p>Meteorologii calculează așa temperatura medie a unei zile sau a unei luni.</p>"
  },
  {"t": "val", "titlu": "casa care ține răcoarea", "h": "<p>Bunicii construiau din ce aveau lângă casă: lut, paie, stuf. Din lut amestecat cu paie făceau <b>lampaci</b>, niște cărămizi uscate la soare. Pereții se ridicau la <b>clacă</b>: veneau rudele și vecinii, apoi mergeai și tu la ei. Bătrânii spun că într-o asemenea casă vara este răcoare.</p><p>Astăzi ești ucenic la o clacă. <b>Putem verifica cu termometrul ce spun bătrânii?</b></p>"},
  {"t": "fig", "id": "foto-casa45", "foto": "img/t45-casa.webp", "alt": "Două machete de case pe o bancă din clasă: una din lut cu acoperiș de paie, alta din carton, fiecare cu un termometru", "cap": "Două machete la fel de mari, din materiale diferite (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 25, "y": 40, "t": "Acoperișul de paie", "d": "Între paie stă aer, iar căldura soarelui trece greu.", "k": ["p0"]}, {"x": 31.6, "y": 64, "t": "Peretele de lut", "d": "Gros: se încălzește încet și se răcește încet.", "k": ["p1"]}, {"x": 58, "y": 64.5, "t": "Peretele de carton", "d": "Subțire: aerul dinăuntru se încălzește repede.", "k": ["p2"]}, {"x": 70, "y": 24, "t": "Termometrul", "d": "Măsoară aerul din machetă. Se citește la același moment în ambele case.", "k": ["p3"]}, {"x": 38.3, "y": 83.5, "t": "Lampaci", "d": "Cărămizi din lut și paie, uscate la soare.", "k": ["p4"]}, {"x": 51, "y": 86, "t": "Lutul frământat", "d": "Se amestecă la clacă, împreună cu rudele și cu vecinii.", "k": ["p5"]}]},
  {"t": "sim", "nume": "casa6"},
  {"t": "exp", "titlu": "Provocare · casa bunicilor pusă la probă", "h": "<p><b>Scop:</b> să verificați în care machetă temperatura se schimbă mai puțin</p><p><b>Materiale:</b> două cutii de carton la fel, lut, paie tăiate mărunt, două termometre, ceas</p><ol><li>Frământați lutul cu paie și puțină apă. Îmbrăcați o cutie cu un strat gros cât două degete și lăsați-l să se usuce câteva zile.</li><li>Puneți câte un termometru în fiecare machetă și închideți-le la fel.</li><li>Așezați machetele la soare. Notați ambele temperaturi la fiecare 5 minute, timp de 20 de minute.</li><li>Mutați-le la umbră și mai măsurați 20 de minute.</li><li>Pentru fiecare machetă aflați cea mai mare temperatură, cea mai mică, diferența dintre ele și temperatura medie.</li></ol><p><b>Produsul:</b> macheta, tabelul și un afiș cu concluzia voastră.</p>"},
  {"t": "val", "titlu": "claca și peretele gros", "h": "<p>Lutul gros se încălzește greu și se răcește greu. De aceea căldura amiezii ajunge înăuntru târziu și slăbită. Observă în simulare: media zilei este aceeași în ambele case, dar una este plăcută, iar cealaltă nu. <b>O medie nu povestește tot.</b></p><div class='et'><p><b>Scrie eticheta pentru muzeu</b></p><p>Casa și materialul ei: …</p><p>Ce au arătat cele două termometre: …</p><p>Cine a ajutat la construit: …</p></div><p>Întreabă acasă cine a construit casa bunicilor și cine a venit la clacă. Lipiți etichetele celor cinci ore pe un perete al clasei: covorul, cuptorul, oala, roata și casa. Ați deschis <b>Muzeul fizicii bunicilor</b>.</p>"},
  {
   "t": "sim",
   "nume": "medie6"
  },
  {
   "t": "stiai",
   "titlu": "temperatura ta se schimbă în timpul zilei",
   "h": "<p>Dimineața devreme corpul este cel mai rece, iar spre seară se încălzește cu aproximativ o jumătate de grad. De aceea medicii întreabă și la ce oră ai măsurat temperatura.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: cine are nevoie de temperatura exactă</b> <table class=\"tab\"><tr><th>Unde</th><th>Ce temperatură și de ce</th></tr><tr><td>în frigiderul de acasă</td><td>circa 4 °C: mâncarea se strică mai încet, iar apa nu îngheață</td></tr><tr><td>în congelator</td><td>−18 °C: produsele rezistă luni întregi</td></tr><tr><td>la farmacie</td><td>vaccinurile stau între 2 °C și 8 °C, altfel nu mai au efect</td></tr><tr><td>în incubatorul de ouă</td><td>circa 37,5 °C: ca sub cloșcă</td></tr><tr><td>în cuptor</td><td>circa 180 °C pentru o prăjitură: mai cald o arde, mai rece nu crește</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: media săptămânii",
   "enunt": "În buletinul meteo temperaturile sunt: −2, 0, 3, 5, 4, 1 și −4&nbsp;°C. Află temperatura medie a săptămânii și exprim-o în kelvini.",
   "seDa": [
    "−2; 0; 3; 5; 4; 1; −4&nbsp;°C",
    "<i>n</i> = 7"
   ],
   "si": [
    "<i>T</i> = ? K"
   ],
   "pasi": [
    "Adunăm temperaturile de peste 0: 3 + 5 + 4 + 1 = 13. Sub 0 sunt −2 și −4, adică −6.",
    "Suma este 13 − 6 = 7&nbsp;°C.",
    "Media: 7 : 7 = 1&nbsp;°C.",
    "<i>T</i> = 1 + 273,15 = 274,15&nbsp;K"
   ],
   "r": "1&nbsp;°C, adică 274,15&nbsp;K"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: gradele inventate",
   "enunt": "Echipa voastră a hotărât: la 0&nbsp;°C scara arată 10 grade Luna, iar la 100&nbsp;°C arată 60 de grade Luna. Ce arată scara la 30&nbsp;°C?",
   "seDa": [
    "0&nbsp;°C → 10; 100&nbsp;°C → 60",
    "<i>t</i> = 30&nbsp;°C"
   ],
   "si": [
    "lucrăm în °C"
   ],
   "pasi": [
    "Pentru 100&nbsp;°C sunt 60 − 10 = 50 de grade Luna.",
    "La un grad Celsius revine 50 : 100 = 0,5 grade Luna.",
    "La 30&nbsp;°C: 10 + 30 · 0,5 = 25 de grade Luna."
   ],
   "r": "25 de grade Luna"
  },
  {
   "t": "sim",
   "nume": "emotii6"
  },
  {
   "t": "acasa",
   "titlu": "harta temperaturilor din casă",
   "h": "<p class='nev'><b>Ai nevoie de:</b> un termometru de cameră, o foaie, creioane colorate.</p><ol><li>Desenează planul locuinței.</li><li>Lasă termometrul câte 10 minute în fiecare încăpere: lângă fereastră, pe podea, pe un dulap jos.</li><li>Scrie temperaturile pe plan și colorează-l: roșu la cald, albastru la rece.</li></ol><p>Unde este cel mai cald și de ce? Cum ați putea pierde mai puțină căldură?</p>"
  },
  {
   "t": "dezl",
   "id": "4-5",
   "opt": [
    "Coboară",
    "Rămâne pe loc",
    "Urcă"
   ],
   "c": 2,
   "h": "Palmele încălzesc aerul din sticlă. Aerul <b>se dilată</b>, dar nu poate ieși pe lângă plastilină, așa că împinge apa în jos și ea <b>urcă prin pai</b>. Când iei mâinile, aerul se răcește, se contractă și apa coboară."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Un termometru are nevoie de două <b>puncte de reper</b> și de o scară cu diviziuni egale.</p><p><b>Temperatura medie</b> este suma temperaturilor împărțită la numărul lor.</p><p>Pe caniculă: umbră, apă, pălărie. Pe ger: straturi subțiri, uscate, căciulă și mănuși.</p>"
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
    "termometrul",
    "temperatura medie",
    "eroarea instrumentală",
    "puncte de reper"
   ]
  },
  {
   "t": "insg",
   "id": "4-5",
   "nume": "Inventator de termometre"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Potrivește echipa cu produsul ei.",
   "st": [
    "S · Știința",
    "T · Tehnologia",
    "E · Ingineria",
    "M · Matematica"
   ],
   "dr": [
    "termometrul din sticlă",
    "diagrama și media",
    "planul de protecție",
    "pașaportul termometrului"
   ],
   "c": [
    2,
    3,
    0,
    1
   ],
   "ex": "Echipa A, a artei, desenează buletinul meteo."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Ce împinge apa în paiul termometrului din sticlă?",
   "opt": [
    "plastilina",
    "aerul din sticlă, care se dilată",
    "greutatea paiului"
   ],
   "c": 1,
   "ex": "La aceeași încălzire, aerul se dilată mult mai mult decât apa."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "Dacă plastilina nu închide bine sticla, termometrul lucrează la fel.",
   "c": false,
   "ex": "Fals. Aerul scapă pe lângă plastilină și nu mai împinge apa."
  },
  {
   "id": "q4",
   "tip": "mult",
   "text": "Ce faci pe caniculă?",
   "opt": [
    "bei apă des",
    "joci fotbal la ora 14",
    "stai la umbră",
    "porți pălărie deschisă la culoare"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Între orele 11 și 17 soarele este cel mai puternic, deci fotbalul se joacă dimineața sau seara."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "De ce țin de cald două bluze subțiri?",
   "opt": [
    "produc căldură",
    "între ele este aer, prin care căldura trece greu",
    "sunt mai grele"
   ],
   "c": 1,
   "ex": "Căldura vine de la corpul tău; aerul dintre straturi o ține aproape."
  },
  {
   "id": "q6",
   "tip": "comp",
   "text": "Suma temperaturilor împărțită la numărul lor este temperatura ___ .",
   "ex": "Așa se calculează și media notelor tale.",
   "c": [
    "medie",
    "media"
   ]
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Unde pui termometrul ca să măsori corect temperatura aerului de afară?",
   "opt": [
    "la soare",
    "lipit de peretele casei",
    "la umbră, departe de perete"
   ],
   "c": 2,
   "ex": "La soare se încălzește termometrul însuși, iar peretele este mai cald decât aerul."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Pe scara unui termometru, între 30 și 40 sunt 10 diviziuni. Cât scrii în pașaport la eroarea instrumentală?",
   "opt": [
    "0,5 °C",
    "1 °C",
    "10 °C"
   ],
   "c": 0,
   "ex": "O diviziune este (40 − 30) : 10 = 1 °C, iar eroarea este jumătate din ea."
  },
  {
   "id": "q9",
   "tip": "mult",
   "text": "Unde este neapărat nevoie de un termometru?",
   "opt": [
    "la farmacie, lângă vaccinuri",
    "în incubatorul de ouă",
    "în ghiozdan",
    "în vagonul frigorific"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Acolo o greșeală de câteva grade strică totul."
  },
  {
   "id": "q10",
   "tip": "af",
   "text": "Pe ger, degetele albe și amorțite se freacă cu zăpadă.",
   "c": false,
   "ex": "Fals. Zăpada le răcește și mai mult. Intră la căldură și cheamă un adult."
  },
  {
   "id": "q11",
   "tip": "unic",
   "text": "Ce îi lipsea termoscopului lui Galilei?",
   "opt": [
    "aerul",
    "scara",
    "tubul"
   ],
   "c": 1,
   "ex": "Fără scară vezi doar „mai cald” sau „mai rece”, nu și cu cât."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Patru elevi au temperatura de 36,4; 36,6; 36,8 și 36,6&nbsp;°C. Află temperatura medie.",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 36.6,
     "tol": 0.001
    }
   ],
   "indiciu": "Adună cele patru valori și împarte la 4.",
   "rez": {
    "seDa": [
     "36,4; 36,6; 36,8; 36,6&nbsp;°C",
     "<i>n</i> = 4"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "suma: 146,4&nbsp;°C",
     "146,4 : 4 = 36,6&nbsp;°C"
    ],
    "r": "36,6&nbsp;°C"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "În Chișinău sunt −7&nbsp;°C, iar în clasă 21&nbsp;°C. Cu câte grade este mai cald în clasă?",
   "cer": [
    {
     "l": "Δt",
     "u": "°C",
     "v": 28
    }
   ],
   "indiciu": "Numără până la 0, apoi peste 0.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −7&nbsp;°C",
     "<i>t</i><sub>2</sub> = 21&nbsp;°C"
    ],
    "si": [
     "lucrăm în °C"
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
   "text": "Într-o săptămână de februarie s-au măsurat: −3, −1, 0, 2, 4, 3 și 2&nbsp;°C. Află temperatura medie și exprim-o în kelvini.",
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
   "indiciu": "Adună separat valorile de peste 0 și pe cele de sub 0.",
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
     "<i>T</i> = 1 + 273,15 = 274,15&nbsp;K"
    ],
    "r": "1&nbsp;°C; 274,15&nbsp;K"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Pe scara inventată de o echipă, la 0&nbsp;°C scrie 20, iar la 100&nbsp;°C scrie 220. Ce număr este în dreptul temperaturii de 25&nbsp;°C?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 70
    }
   ],
   "indiciu": "Află mai întâi câte grade inventate revin la 1&nbsp;°C.",
   "rez": {
    "seDa": [
     "0&nbsp;°C → 20",
     "100&nbsp;°C → 220"
    ],
    "si": [
     "lucrăm în °C"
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
   "text": "Pe altă scară, la 0&nbsp;°C scrie 10, iar la 100&nbsp;°C scrie 60. Scara arată 28. Câte grade Celsius sunt de fapt?",
   "cer": [
    {
     "l": "t",
     "u": "°C",
     "v": 36
    }
   ],
   "indiciu": "Câte grade inventate sunt peste 10? Câte grade Celsius înseamnă fiecare?",
   "rez": {
    "seDa": [
     "0&nbsp;°C → 10; 100&nbsp;°C → 60",
     "28 → ?"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "un grad inventat: 100 : (60 − 10) = 2&nbsp;°C",
     "(28 − 10) · 2 = 36&nbsp;°C"
    ],
    "r": "36&nbsp;°C"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "Echipa meteo a măsurat temperatura aerului de cinci ori într-o zi. Construiește graficul, apoi află temperatura medie și diferența dintre cea mai mare și cea mai mică valoare.",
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
   "indiciu": "Media: suma celor cinci valori, împărțită la 5.",
   "rez": {
    "seDa": [
     "8; 12; 18; 20; 14&nbsp;°C",
     "<i>n</i> = 5"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "8 + 12 + 18 + 20 + 14 = 72",
     "72 : 5 = 14,4&nbsp;°C",
     "20 − 8 = 12&nbsp;°C"
    ],
    "r": "14,4&nbsp;°C; 12&nbsp;°C"
   },
   "constr": {
    "xh": "Ora",
    "yh": "Temperatura, °C",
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
 "muzeu": {"intro": "Cinci ore, cinci meșteșuguri. Alege un exponat, spune ce fenomen fizic ascunde și completează-i eticheta. La sfârșit adaugă al șaselea exponat: unul din familia ta.", "fen": ["Difuziunea", "Starea termică, judecată după un semn", "Răcirea în aer, până la echilibrul termic", "Dilatarea și contracția termică", "Variația temperaturii într-o zi și media ei"], "exp": [{"n": "Covorul", "loc": "Clișova Nouă, raionul Orhei", "tema": "4-1", "foto": "img/t41-lana-foto.webp", "bg": "190% 54% 0%", "intr": "Meșterul popular Ecaterina Popescu vopsește lâna cu plante. Din aceleași coji de ceapă ies nuanțe diferite.", "ok": "Moleculele de culoare pătrund printre cele ale lânii. În apa fierbinte se mișcă mai repede, deci culoarea iese mai vie.", "nu": "Gândește-te ce fac moleculele de culoare în oală.", "c": 0, "f": ["Culoarea și planta", "Ce au făcut moleculele în oală", "De la cine am aflat"]}, {"n": "Cuptorul", "loc": "Zârnești, raionul Cahul", "tema": "4-2", "foto": "img/t42-cuptor.webp", "bg": "190% 21% 62%", "intr": "Familia Cebotariov cocea pâine fără termometru. Un pumn de făină spunea dacă vatra este potrivită.", "ok": "Făina arată prea fierbinte, potrivit sau prea rece. Numai termometrul spune câte grade sunt.", "nu": "Proba nu dă un număr. Ce aflăm totuși despre vatră?", "c": 1, "f": ["Proba și ce arată ea", "Ce spune termometrul în plus", "De la cine am aflat"]}, {"n": "Oala de câmp", "loc": "Satele noastre, pe timpul prășitului", "tema": "4-3", "foto": "img/t43-oala.webp", "bg": "205% 85% 62%", "intr": "Mâncarea se ducea la câmp în oale de lut. Învelită bine, rămânea caldă mai mult timp.", "ok": "Oala cedează căldură aerului până când temperaturile devin egale. Lâna nu încălzește, ci încetinește răcirea.", "nu": "Ce se întâmplă cu mâncarea caldă până la amiază?", "c": 2, "f": ["Obiectul și din ce este făcut", "Ce arată cele două grafice", "De la cine am aflat"]}, {"n": "Roata de car", "loc": "Muzeul din Hâncești", "tema": "4-4", "foto": "img/t44-sina.webp", "bg": "190% 6% 22%", "intr": "Rotarul și fierarul o făceau împreună. Șina de fier era puțin mai mică decât roata.", "ok": "Încălzită, șina se dilată și încape pe roată. Răcită, se contractă și strânge lemnul.", "nu": "Ce se schimbă la șină când o încălzești?", "c": 3, "f": ["Obiectul și meșterul", "Ce face fierul la cald și ce face la rece", "De la cine am aflat"]}, {"n": "Casa de lut", "loc": "Ridicată la clacă, cu rudele și vecinii", "tema": "4-5", "foto": "img/t45-casa.webp", "bg": "190% 14% 52%", "intr": "Pereți groși din lut și paie, acoperiș de stuf sau de paie. Bătrânii spun că vara ține răcoarea.", "ok": "În casa de lut temperatura se schimbă puțin de la zi la noapte. Media poate fi aceeași ca în casa de carton, dar diferențele sunt mult mai mici.", "nu": "Ce ai comparat cu termometrul în cele două machete?", "c": 4, "f": ["Casa și materialul ei", "Ce au arătat cele două termometre", "Cine a ajutat la construit"]}], "fam": {"n": "Exponatul familiei mele", "intr": "Un obiect, o rețetă sau un obicei de acasă în care ai recunoscut fizica. Este bun orice exponat, fie că vine dintr-o casă moldovenească, găgăuză, ucraineană, bulgară sau romă.", "f": ["Numele obiectului sau al obiceiului", "La ce folosea", "Ce explică fizica", "De la cine am aflat"]}},
 "cap": "c4",
 "titlu": "Recapitulare: Fenomene termice",
 "sinteza": "<div class='sinteza'><div class='rd'><a class='nd c' href='#tema-4-1'><b>CORPUL ESTE CALD SAU RECE</b></a><i class='sg'>arată</i><a class='nd a' href='#tema-4-1'><b>STAREA TERMICĂ</b><span>cât de repede se mișcă moleculele</span></a><i class='sg'>descrisă de</i><a class='nd a' href='#tema-4-2'><b>TEMPERATURA</b><span>se măsoară cu termometrul</span></a></div><div class='rd'><a class='nd b' href='#tema-4-2'><b>CONTACT TERMIC</b><span>căldura trece de la corpul cald la cel rece</span></a><i class='sg'>duce la</i><a class='nd b' href='#tema-4-3'><b>ECHILIBRU TERMIC</b><span>corpurile ajung la aceeași temperatură</span></a></div><div class='rd'><a class='nd d' href='#tema-4-2'><b>CELSIUS</b><span>0 °C: gheața se topește; 100 °C: apa fierbe</span></a><a class='nd d' href='#tema-4-2'><b>KELVIN (SI)</b><span>T = t + 273,15</span></a><a class='nd d' href='#tema-4-2'><b>FAHRENHEIT</b><span>32 °F și 212 °F, folosită în SUA</span></a></div><div class='rd'><a class='nd c' href='#tema-4-4'><b>DILATARE ȘI CONTRACȚIE</b></a><i class='sg'></i><a class='nd e' href='#tema-4-4'><b>SOLIDE</b><span>puțin, diferit</span></a><a class='nd e' href='#tema-4-4'><b>LICHIDE</b><span>mai mult, diferit</span></a><a class='nd e' href='#tema-4-4'><b>GAZE</b><span>cel mai mult, la fel</span></a></div></div>",
 "reflectie": true,
 "cartonase": [
  [
   "Molecula și atomul",
   "Molecula este cea mai mică particulă a unei substanțe care îi păstrează proprietățile. Ea este formată din atomi."
  ],
  [
   "Substanță simplă, substanță compusă",
   "Simplă: atomi de un singur fel (oxigenul). Compusă: atomi diferiți (apa)."
  ],
  [
   "Difuziunea",
   "Pătrunderea moleculelor unei substanțe printre moleculele altei substanțe. La cald este mai rapidă."
  ],
  [
   "Starea termică",
   "Arată cât de încălzit este corpul, adică cât de repede i se mișcă moleculele."
  ],
  [
   "Temperatura",
   "Mărimea fizică ce arată gradul de încălzire al corpului. Se măsoară cu termometrul."
  ],
  [
   "Contactul termic și echilibrul termic",
   "Căldura trece de la corpul cald la cel rece până când temperaturile devin egale."
  ],
  [
   "Scara Celsius",
   "0 °C: gheața se topește. 100 °C: apa fierbe. Între ele sunt 100 de diviziuni."
  ],
  [
   "Kelvinul",
   "0 °C = 273,15 K"
  ],
  [
   "Valoarea diviziunii",
   "Iei două numere vecine de pe scară, le scazi și împarți la numărul de diviziuni dintre ele."
  ],
  [
   "Dilatarea termică",
   "Mărirea dimensiunilor unui corp la încălzire. Gazele se dilată cel mai mult și toate la fel."
  ],
  [
   "Contracția termică",
   "Micșorarea dimensiunilor unui corp la răcire."
  ],
  [
   "Anomalia apei",
   "Între 4 °C și 0 °C apa răcită se dilată. La 4 °C are cea mai mare densitate și stă la fundul lacului."
  ]
 ],
 "formule": [
  [
   "Temperatura absolută",
   "<i>T</i> = <i>t</i> + 273,15",
   "K"
  ],
  [
   "Valoarea diviziunii",
   "<i>t</i><sub>0</sub> = <span class=\"fr\"><i><i>t</i><sub>b</sub> − <i>t</i><sub>a</sub></i><i><i>n</i></i></span>",
   "°C"
  ],
  [
   "Eroarea instrumentală",
   "Δ<i>t</i> = <span class=\"fr\"><i><i>t</i><sub>0</sub></i><i>2</i></span>",
   "°C"
  ],
  [
   "Temperatura medie",
   "<i>t</i><sub>med</sub> = <span class=\"fr\"><i><i>t</i><sub>1</sub> + … + <i>t</i><sub>n</sub></i><i><i>n</i></i></span>",
   "°C"
  ]
 ],
 "obiective": [
  "Pot explica din ce sunt alcătuite substanțele și de ce se amestecă singure.",
  "Pot spune care corp cedează căldură și care o primește.",
  "Pot citi corect un termometru și pot afla valoarea unei diviziuni.",
  "Pot transforma gradele Celsius în kelvini și invers.",
  "Pot măsura temperatura unui corp care se răcește și pot construi graficul.",
  "Pot explica dilatarea și contracția și pot da exemple din viață.",
  "Pot explica de ce lacurile îngheață de la suprafață.",
  "Pot calcula temperatura medie.",
  "Știu cum mă protejez pe caniculă și pe ger."
 ],
 "exemple": [
  {
   "niv": "usor",
   "text": "Alcoolul fierbe la 78&nbsp;°C. Exprimă temperatura în kelvini.",
   "rez": {
    "seDa": [
     "<i>t</i> = 78&nbsp;°C"
    ],
    "si": [
     "<i>T</i> = ? K"
    ],
    "pasi": [
     "<i>T</i> = 78 + 273,15 = 351,15&nbsp;K"
    ],
    "r": "351,15&nbsp;K"
   }
  },
  {
   "niv": "usor",
   "text": "Dimineața erau −6&nbsp;°C, iar la prânz 5&nbsp;°C. Cu câte grade s-a încălzit aerul?",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = −6&nbsp;°C",
     "<i>t</i><sub>2</sub> = 5&nbsp;°C"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "6 + 5 = 11&nbsp;°C"
    ],
    "r": "11&nbsp;°C"
   }
  },
  {
   "niv": "mediu",
   "text": "Pe un termometru, între 40 și 60 sunt 10 diviziuni. Lichidul s-a oprit la 3 diviziuni peste 40. Află valoarea diviziunii, temperatura și eroarea instrumentală.",
   "rez": {
    "seDa": [
     "<i>t</i><sub>a</sub> = 40&nbsp;°C; <i>t</i><sub>b</sub> = 60&nbsp;°C",
     "<i>n</i> = 10"
    ],
    "si": [
     "lucrăm în °C"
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
   "text": "Apa dintr-un ceainic s-a încălzit de la 20&nbsp;°C la 80&nbsp;°C în 4 minute. Cu câte grade s-a încălzit, în medie, într-un minut?",
   "rez": {
    "seDa": [
     "<i>t</i><sub>1</sub> = 20&nbsp;°C; <i>t</i><sub>2</sub> = 80&nbsp;°C",
     "4 min"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "80 − 20 = 60&nbsp;°C",
     "60 : 4 = 15&nbsp;°C"
    ],
    "r": "15&nbsp;°C pe minut"
   }
  },
  {
   "niv": "avansat",
   "text": "Un metru de șină de oțel, încălzit cu 100&nbsp;°C, se lungește cu 1,2&nbsp;mm. Cu cât se lungește o șină de 25&nbsp;m încălzită cu 50&nbsp;°C?",
   "rez": {
    "seDa": [
     "1&nbsp;m, 100&nbsp;°C → 1,2&nbsp;mm",
     "<i>l</i> = 25&nbsp;m; 50&nbsp;°C"
    ],
    "si": [
     "1,2&nbsp;mm = 0,0012&nbsp;m"
    ],
    "pasi": [
     "1&nbsp;m, încălzit cu 50&nbsp;°C: 0,0012 : 2 = 0,0006&nbsp;m",
     "25 · 0,0006 = 0,015&nbsp;m = 1,5&nbsp;cm"
    ],
    "r": "cu 1,5&nbsp;cm"
   }
  },
  {
   "niv": "avansat",
   "text": "Media a cinci zile este 2&nbsp;°C. În primele patru zile au fost 1, 3, 4 și −1&nbsp;°C. Ce temperatură a fost în a cincea zi?",
   "rez": {
    "seDa": [
     "1; 3; 4; −1&nbsp;°C",
     "media: 2&nbsp;°C; <i>n</i> = 5"
    ],
    "si": [
     "lucrăm în °C"
    ],
    "pasi": [
     "suma celor cinci zile: 2 · 5 = 10",
     "suma primelor patru: 1 + 3 + 4 − 1 = 7",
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
 "titlu": "Evaluare: Fenomene termice",
 "timp": 45,
 "itemi": [
  {
   "id": "e1",
   "pct": 3,
   "tip": "multicomp",
   "text": "Completează propozițiile, astfel încât să fie adevărate.",
   "rand": [
    {
     "text": "Pătrunderea moleculelor unei substanțe printre moleculele alteia se numește ___ .",
     "c": [
      "difuziune",
      "difuziunea"
     ]
    },
    {
     "text": "Temperatura se măsoară cu ___ .",
     "c": [
      "termometrul",
      "termometru"
     ]
    },
    {
     "text": "Micșorarea dimensiunilor unui corp la răcire se numește ___ termică.",
     "c": [
      "contracție",
      "contracția"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "pct": 4,
   "tip": "pot",
   "text": "Potrivește temperaturile măsurate în kelvini cu cele în grade Celsius.",
   "st": [
    "273,15 K",
    "373,15 K",
    "293,15 K",
    "310,15 K"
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
   "text": "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
   "rand": [
    {
     "text": "La 4 °C apa are cea mai mare densitate.",
     "c": true
    },
    {
     "text": "Gaze diferite se dilată diferit.",
     "c": false
    },
    {
     "text": "Substanțele simple sunt formate din atomi de același fel.",
     "c": true
    },
    {
     "text": "Căldura trece de la sine de la corpul rece la cel cald.",
     "c": false
    }
   ]
  },
  {
   "id": "e4",
   "pct": 3,
   "tip": "prob",
   "text": "În cameră sunt +21&nbsp;°C, iar afară termometrul arată −6&nbsp;°C. Cu cât diferă cele două temperaturi?",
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
     "lucrăm în °C"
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
   "text": "Pe scara unui termometru, între 20 și 40 sunt 10 diviziuni. Lichidul s-a oprit la 7 diviziuni peste 20. Află valoarea diviziunii, temperatura și eroarea instrumentală.",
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
     "lucrăm în °C"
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
   "text": "Apa dintr-un vas a fost încălzită, apoi lăsată să se răcească:<div class=\"scroll\"><table class=\"tab\"><tr><th>Timpul, min</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td></tr><tr><th>Temperatura, °C</th><td>20</td><td>40</td><td>60</td><td>80</td><td>80</td><td>70</td><td>60</td></tr></table></div>Cu câte grade s-a încălzit în primele 6 minute? Cu câte grade se încălzea pe minut? Cu câte grade pe minut s-a răcit între minutele 8 și 12?",
   "cer": [
    {
     "l": "încălzirea",
     "u": "°C",
     "v": 60,
     "p": 1
    },
    {
     "l": "încălzirea pe minut",
     "u": "°C",
     "v": 10,
     "p": 1.5
    },
    {
     "l": "răcirea pe minut",
     "u": "°C",
     "v": 5,
     "p": 1.5
    }
   ],
   "rez": {
    "seDa": [
     "datele din tabel"
    ],
    "si": [
     "lucrăm în °C"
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
   "text": "Patru stații meteo au măsurat −3, 0, 4 și 7&nbsp;°C. Află temperatura medie și exprim-o în kelvini.",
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
     "<i>T</i> = 2 + 273,15 = 275,15&nbsp;K"
    ],
    "r": "2&nbsp;°C; 275,15&nbsp;K"
   }
  }
 ]
};
})();
