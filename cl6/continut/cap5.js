/* Capitolul V „Fenomene electrice. Fenomene magnetice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme;
T["5-1"] = {
 "intro": "Părul care se ridică după pieptene, hainele care se lipesc de corp, scânteia de la clanță: toate au aceeași cauză. Astăzi o descoperi cu un balon, un pix și câteva hârtiuțe.",
 "invata": [
  {
   "t": "mister",
   "id": "5-1",
   "q": "Freci un balon de pulover, îl lipești de perete și îl lași. Balonul rămâne acolo, fără lipici! Ce îl ține?",
   "opt": [
    "Căldura de la frecare îl topește puțin",
    "Aerul din balon îl împinge spre perete",
    "Balonul s-a electrizat și atrage peretele"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "<b>Electricitatea e peste tot.</b> Ea aprinde becul, răcește frigiderul, mișcă troleibuzul și îți încarcă telefonul. Ca s-o înțelegem, pornim de la cele mai simple <b>fenomene electrice</b>, pe care le poți face singur la masă."
  },
  {
   "t": "fig",
   "id": "foto-par51",
   "foto": "img/t51-par.webp",
   "alt": "O fetiță văzută din spate; o mână apropie un balon galben de părul ei, iar firele se ridică spre balon",
   "cap": "Balonul frecat atrage părul (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 67.0,
     "y": 25.1,
     "t": "Balonul",
     "d": "A fost frecat de păr. Acum este electrizat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 57.7,
     "y": 38.4,
     "t": "Firele atrase",
     "d": "Se întind spre balon și se lipesc de el.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 37.6,
     "y": 9.9,
     "t": "Firele ridicate",
     "d": "Se depărtează unele de altele: toate au primit același fel de electrizare și se resping.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 41.7,
     "y": 62.2,
     "t": "Părul uscat",
     "d": "Experimentul reușește numai cu păr curat și uscat, cel mai bine iarna, când aerul din casă este uscat.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Pixul și hârtiuțele",
   "h": "<ol><li>Rupe o foaie în bucățele cât mai mici.</li><li>Scoate mina și păstrează numai tubul de plastic al pixului. Apropie-l de hârtiuțe: nu se întâmplă nimic.</li><li>Freacă tubul de 10–15 ori cu o țesătură de lână uscată și apropie-l din nou. Hârtiuțele sar pe tub!</li><li>Freacă-l mai mult timp și numără hârtiuțele prinse. Sunt mai multe?</li></ol>"
  },
  {
   "t": "fig",
   "id": "foto-tub51",
   "foto": "img/t51-tub.webp",
   "alt": "O mână ține un tub transparent de pix deasupra unor hârtiuțe; câteva s-au lipit de el, altele sar; alături, o țesătură gri de lână",
   "cap": "Tubul de plastic frecat cu lână atrage hârtiuțele (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 38.7,
     "y": 37.3,
     "t": "Tubul de plastic",
     "d": "Este electrizat numai în locul unde a fost frecat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 52.1,
     "y": 48.3,
     "t": "Hârtiuțele prinse",
     "d": "Tubul atrage corpurile ușoare: hârtie, praf, scame, fire de păr.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 54.9,
     "y": 63.5,
     "t": "Hârtiuțele care sar",
     "d": "Încep să se miște înainte ca tubul să le atingă.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 43.9,
     "y": 23.8,
     "t": "Lâna",
     "d": "Trebuie să fie uscată. Prin frecare se electrizează și ea.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Corp neutru și corp electrizat",
   "h": "<p>Pixul care nu atrage hârtiuțele este în <b>stare neutră</b>.</p><p>După frecare el trece în <b>stare de electrizare</b>. Spunem că este un <b>corp electrizat</b> sau că este încărcat cu sarcină electrică.</p>"
  },
  {
   "t": "def",
   "titlu": "Electrizarea prin frecare",
   "h": "<p><b>Electrizarea prin frecare</b> este trecerea unui corp din stare neutră în stare de electrizare prin frecarea lui cu alt corp.</p><p>Se electrizează <b>amândouă</b> corpurile, și pixul, și lâna.</p>"
  },
  {
   "t": "sim",
   "nume": "freaca6"
  },
  {
   "t": "def",
   "titlu": "Sarcina electrică",
   "h": "<p><b>Sarcina electrică</b> este mărimea fizică ce arată cât de puternic este electrizat un corp. Se notează cu <i>q</i>.</p><p>Unitatea ei în SI este <b>coulombul</b> (citește „culon”), cu simbolul C. Un corp neutru are <i>q</i> = 0.</p><p>Un coulomb este foarte mult. Pixul frecat are doar câteva sutimi de <b>microcoulomb</b>: 1 μC = 0,000 001 C.</p>"
  },
  {
   "t": "ist",
   "titlu": "Thales și chihlimbarul",
   "h": "Acum circa 2600 de ani, învățatul grec Thales din Milet a observat că o bucată de chihlimbar frecată cu lână atrage pene și paie. În limba greacă chihlimbarul se numește „elektron”. De aici vin cuvintele electric, electricitate și electron."
  },
  {
   "t": "fig",
   "id": "foto-ambra51",
   "foto": "img/t51-ambra.webp",
   "alt": "O bucată mare de chihlimbar pe o pânză de lână; de ea s-au lipit pene și fire de paie",
   "cap": "Chihlimbarul electrizat (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 59.5,
     "y": 60.8,
     "t": "Chihlimbarul",
     "d": "Este rășina unor copaci care au crescut acum milioane de ani. S-a întărit ca o piatră.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 40.9,
     "y": 56.2,
     "t": "Pana",
     "d": "Este ușoară, deci atracția slabă ajunge ca s-o țină.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 53.2,
     "y": 29.4,
     "t": "Paiul",
     "d": "Și el este atras, deși nu a fost frecat. Corpurile electrizate atrag corpurile neutre ușoare.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 80.4,
     "y": 55.6,
     "t": "Lâna",
     "d": "Cu ea a fost frecat chihlimbarul.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Corpurile electrizate se atrag mereu?</b> Nu! Dacă apropii două tuburi de plastic frecate cu lână, ele se <b>resping</b>. La fel fac două baghete de sticlă frecate cu mătase. Dar plasticul și sticla se <b>atrag</b>. Înseamnă că există două feluri de sarcină electrică."
  },
  {
   "t": "def",
   "titlu": "Sarcini pozitive și sarcini negative",
   "h": "<p>Sarcina de pe <b>sticla frecată cu mătase</b> se numește <b>pozitivă (+)</b>.</p><p>Sarcina de pe <b>plasticul frecat cu lână</b> se numește <b>negativă (−)</b>.</p><p>Sarcinile de același semn <b>se resping</b>, iar cele de semne diferite <b>se atrag</b>.</p>"
  },
  {
   "t": "fig",
   "id": "foto-sfere51",
   "foto": "img/t51-sfere.webp",
   "alt": "Trei stative cu câte două bile învelite în staniol: primele două perechi se depărtează, a treia se apropie",
   "cap": "Trei perechi de bile electrizate (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 19.7,
     "y": 52.9,
     "t": "Plus și plus",
     "d": "Același semn: bilele se resping.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 52.9,
     "t": "Minus și minus",
     "d": "Tot același semn: bilele se resping.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 79.3,
     "y": 52.9,
     "t": "Plus și minus",
     "d": "Semne diferite: bilele se atrag.",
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
   "q": "Ai apropiat pixul frecat de o bilă ușoară, iar bila a fugit de el. Ce poți spune sigur?",
   "opt": [
    "bila era neutră",
    "bila avea sarcină de același semn cu pixul",
    "bila avea sarcină de semn opus"
   ],
   "c": 1,
   "ex": "Un corp neutru ar fi atras. Numai respingerea dovedește că ambele corpuri sunt electrizate.",
   "indiciu": "Ce fac sarcinile de același semn?"
  },
  {
   "t": "stiai",
   "titlu": "albina și praful magic",
   "h": "<p>În zbor albina se freacă de aer și se electrizează pozitiv. Când se apropie de floare, firicelele de polen sar singure pe ea, ca hârtiuțele pe pixul tău.</p>"
  },
  {
   "t": "stiai",
   "titlu": "cum scrie imprimanta laser",
   "h": "<p>Imprimanta electrizează un cilindru exact în forma literelor. Praful negru se lipește numai acolo, apoi este presat pe hârtie și topit. Pagina iese caldă!</p>"
  },
  {
   "t": "sig",
   "titlu": "electricitatea din experimente și cea din priză",
   "h": "<p>Scânteia de la pulover te înțeapă, dar nu este periculoasă. Electricitatea din priză poate ucide! Nu băga nimic în priză și nu repara aparate. La benzinărie, scânteile pot aprinde vaporii: nu te freca de scaun și nu urca în mașină în timpul alimentării. Nu lăsa baloane sparte lângă frați mai mici: se pot îneca.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: unde întâlnim electrizarea</b> <table class=\"tab\"><tr><th>Unde</th><th>Ce se întâmplă și ce facem</th></tr><tr><td>la pieptănat</td><td>pieptenele de plastic trage părul după el; ajută un pieptene de lemn sau părul puțin umed</td></tr><tr><td>pe ecranul televizorului</td><td>ecranul electrizat adună praf; îl ștergem cu o cârpă puțin umedă</td></tr><tr><td>la uscătorul de rufe</td><td>șosetele se freacă, se electrizează și se lipesc de bluze; balsamul de rufe ajută</td></tr><tr><td>la vopsitul mașinilor</td><td>picăturile de vopsea electrizate se lipesc uniform de metal și nu se pierd în aer</td></tr><tr><td>la coșul fabricii</td><td>filtrele electrizează fumul și rețin funinginea</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: patru bile",
   "enunt": "Bila A este electrizată pozitiv. Bilele A și B se resping, B și C se atrag, C și D se resping. Ce semn are bila D? Cum interacționează A și D?",
   "seDa": [
    "A: +",
    "A–B: respingere",
    "B–C: atracție",
    "C–D: respingere"
   ],
   "si": [
    "nu avem ce transforma"
   ],
   "pasi": [
    "A și B se resping, deci au același semn: B este +.",
    "B și C se atrag, deci au semne diferite: C este −.",
    "C și D se resping, deci D este −.",
    "A este +, D este −: se atrag."
   ],
   "r": "D este negativă; A și D se atrag"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: balonul se descarcă",
   "enunt": "Un balon frecat are sarcina de −0,08&nbsp;μC. În aerul umed el pierde în fiecare minut 0,02&nbsp;μC. După câte minute devine neutru? Exprimă sarcina inițială în coulombi.",
   "seDa": [
    "<i>q</i> = −0,08&nbsp;μC",
    "pierde 0,02&nbsp;μC pe minut"
   ],
   "si": [
    "<i>q</i> = −0,000&nbsp;000&nbsp;08&nbsp;C"
   ],
   "pasi": [
    "Un microcoulomb este a milioana parte dintr-un coulomb: 0,08 : 1&nbsp;000&nbsp;000 = 0,000&nbsp;000&nbsp;08.",
    "Timpul: 0,08 : 0,02 = 4 minute."
   ],
   "r": "după 4 minute; −0,000&nbsp;000&nbsp;08&nbsp;C"
  },
  {
   "t": "acasa",
   "titlu": "separă piperul de sare",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o farfurie, sare grunjoasă, piper măcinat, o lingură de plastic, un fular de lână.</p><ol><li>Amestecă pe farfurie o linguriță de sare cu puțin piper.</li><li>Freacă bine lingura cu lâna.</li><li>Coboară lingura încet, de la 10 cm. La ce înălțime sare piperul?</li></ol><p>De ce sare întâi piperul și abia apoi sarea? Gândește-te care firicele sunt mai ușoare. După experiment nu mai mânca amestecul.</p>"
  },
  {
   "t": "dezl",
   "id": "5-1",
   "opt": [
    "Căldura de la frecare îl topește puțin",
    "Aerul din balon îl împinge spre perete",
    "Balonul s-a electrizat și atrage peretele"
   ],
   "c": 2,
   "h": "Prin frecare balonul s-a <b>electrizat</b>. Un corp electrizat atrage corpurile neutre din apropiere, iar peretele este prea greu ca să se miște. De aceea vine balonul la perete. După un timp își pierde sarcina și cade."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Prin <b>frecare</b> se electrizează ambele corpuri.</p><p><b>Sarcina electrică</b> <i>q</i> se măsoară în coulombi (C).</p><p>Semne la fel: <b>respingere</b>. Semne diferite: <b>atracție</b>. Un corp electrizat atrage și corpurile neutre.</p>"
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
    "stare neutră",
    "corp electrizat",
    "electrizarea prin frecare",
    "sarcina electrică"
   ]
  },
  {
   "t": "insg",
   "id": "5-1",
   "nume": "Prietenul scânteilor"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "Ce face un corp electrizat cu niște hârtiuțe neutre?",
   "opt": [
    "le respinge",
    "le atrage",
    "nu le mișcă"
   ],
   "c": 1,
   "ex": "Așa recunoști un corp electrizat."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "Mărimea fizică ce arată cât de puternic este electrizat un corp este sarcina ___ .",
   "ex": "Se notează cu q și se măsoară în coulombi.",
   "c": [
    "electrică"
   ]
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Potrivește perechea cu ce se întâmplă.",
   "st": [
    "+ și +",
    "− și −",
    "+ și −"
   ],
   "dr": [
    "se atrag, au semne diferite",
    "se resping, ambele pozitive",
    "se resping, ambele negative"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "La fel: respingere. Diferit: atracție."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Când freci pixul cu lână, se electrizează numai pixul.",
   "c": false,
   "ex": "Fals. Se electrizează ambele: pixul negativ, lâna pozitiv."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Ce sarcină are plasticul frecat cu lână?",
   "opt": [
    "pozitivă",
    "negativă",
    "nulă"
   ],
   "c": 1,
   "ex": "Pozitivă se numește sarcina sticlei frecate cu mătase."
  },
  {
   "id": "q6",
   "tip": "mult",
   "text": "Ce te ajută să reușească experimentul cu balonul?",
   "opt": [
    "aerul uscat",
    "o lână umedă",
    "o frecare mai lungă",
    "hârtiuțe mici și ușoare"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Umezeala duce sarcina de pe corp, deci lâna trebuie să fie uscată."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Cum afli dacă un pix este electrizat?",
   "opt": [
    "îl cântărești",
    "îl apropii de hârtiuțe",
    "îi măsori temperatura"
   ],
   "c": 1,
   "ex": "Dacă le atrage, este electrizat."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Un corp neutru are sarcina electrică egală cu zero.",
   "c": true,
   "ex": "Adevărat: q = 0."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "De ce se ridică firele de păr separat, după ce scoți căciula?",
   "opt": [
    "au sarcini de același semn și se resping",
    "s-au încălzit",
    "au sarcini diferite"
   ],
   "c": 0,
   "ex": "Căciula a frecat toate firele la fel."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Care substanță a dat numele electricității?",
   "opt": [
    "sticla",
    "chihlimbarul",
    "fierul"
   ],
   "c": 1,
   "ex": "În greacă chihlimbarul este „elektron”."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "O bilă are sarcina de 0,000&nbsp;005&nbsp;C. Exprim-o în microcoulombi.",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 5
    }
   ],
   "indiciu": "1 μC este a milioana parte dintr-un coulomb.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0,000&nbsp;005&nbsp;C"
    ],
    "si": [
     "datele sunt în SI; trecem în μC"
    ],
    "pasi": [
     "0,000&nbsp;005 · 1&nbsp;000&nbsp;000 = 5&nbsp;μC"
    ],
    "r": "5&nbsp;μC"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "După 10 frecări pixul a prins 4 hârtiuțe, iar după 30 de frecări a prins 12. De câte ori mai multe?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 3
    }
   ],
   "indiciu": "Împarte numărul mai mare la cel mai mic.",
   "rez": {
    "seDa": [
     "4; 12"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "Bilele A, B, C și D stau în șir. A este pozitivă. A și B se resping, B și C se atrag, C și D se resping. Câte bile sunt pozitive și câte negative?",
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
   "indiciu": "Mergi din aproape în aproape și scrie semnul fiecărei bile.",
   "rez": {
    "seDa": [
     "A: +"
    ],
    "si": [
     "nu avem ce transforma"
    ],
    "pasi": [
     "B: + (respingere)",
     "C: − (atracție)",
     "D: − (respingere)"
    ],
    "r": "2 pozitive și 2 negative"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Un balon are sarcina de 0,09&nbsp;μC. În fiecare minut pierde 0,015&nbsp;μC. După câte minute devine neutru?",
   "cer": [
    {
     "l": "t",
     "u": "min",
     "v": 6
    }
   ],
   "indiciu": "Neutru înseamnă q = 0.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0,09&nbsp;μC",
     "0,015&nbsp;μC pe minut"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "0,09 : 0,015 = 6"
    ],
    "r": "6 minute"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Pe masă sunt 5 bile electrizate: 2 pozitive și 3 negative. Câte perechi de bile se atrag și câte se resping?",
   "cer": [
    {
     "l": "atracții",
     "u": "",
     "v": 6
    },
    {
     "l": "respingeri",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Desenează bilele și unește-le două câte două.",
   "rez": {
    "seDa": [
     "2 bile +",
     "3 bile −"
    ],
    "si": [
     "nu avem ce transforma"
    ],
    "pasi": [
     "Se atrag perechile + cu −: 2 · 3 = 6",
     "Se resping: o pereche ++ și trei perechi −−, adică 1 + 3 = 4"
    ],
    "r": "6; 4"
   }
  }
 ]
};
T["5-2"] = {
 "intro": "De ce se electrizează pixul? Răspunsul stă în interiorul atomului. Astăzi intri în lumea celor mai mici particule și construiești singur atomi.",
 "invata": [
  {
   "t": "mister",
   "id": "5-2",
   "q": "Imaginează-ți că un atom crește cât un stadion. Cât de mare ar fi atunci nucleul din mijlocul lui?",
   "opt": [
    "Cât terenul de fotbal",
    "Cât o minge de fotbal",
    "Cât o boabă de mazăre"
   ],
   "c": 2
  },
  {
   "t": "p",
   "h": "Știi deja că substanțele sunt formate din molecule, iar moleculele din atomi. <b>Atomul</b> este cea mai mică parte a unui element chimic care îi păstrează însușirile. Cât de mic este? Compară."
  },
  {
   "t": "fig",
   "id": "foto-scara52",
   "foto": "img/t52-scara.webp",
   "alt": "Cinci fâșii: o galaxie, Sistemul Solar, Pământul, un elev văzut din spate și un atom",
   "cap": "De la galaxie la atom (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 9.8,
     "y": 51.6,
     "t": "Galaxia",
     "d": "Galaxia noastră, Calea Lactee, are diametrul de circa un 1 urmat de 21 de zerouri, în metri. În imagine este o galaxie asemănătoare: pe a noastră nu o putem fotografia din afară.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 30.0,
     "y": 46.3,
     "t": "Sistemul Solar",
     "d": "Circa 10 000 000 000 000 m, adică un 1 urmat de 13 zerouri.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 51.3,
     "y": 52.9,
     "t": "Pământul",
     "d": "Diametrul este de aproape 13 000 000 m.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 69.9,
     "y": 55.6,
     "t": "Omul",
     "d": "Înălțimea: între 1 și 2 m.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 90.2,
     "y": 50.3,
     "t": "Atomul",
     "d": "Circa 0,000 000 000 1 m. Zece milioane de atomi puși în șir ocupă un milimetru.",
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
   "sursa": "Portret ilustrativ",
   "h": "Peste 2000 de ani oamenii au crezut că atomul nu se poate împărți. Fizicianul Ernest Rutherford, născut în Noua Zeelandă, lucra în Anglia. El și elevii lui au bombardat o foiță de aur cu particule foarte mici. Aproape toate au trecut prin ea, dar câteva s-au întors înapoi! În 1911 Rutherford a înțeles că atomul este aproape gol, iar în mijloc are ceva foarte mic și greu: nucleul."
  },
  {
   "t": "def",
   "titlu": "Modelul planetar al atomului",
   "h": "<p>În centrul atomului este <b>nucleul</b>, încărcat <b>pozitiv</b>. În el se află aproape toată masa atomului.</p><p>În jurul nucleului, la distanțe mari față de mărimea lui, se mișcă <b>electronii</b>, încărcați <b>negativ</b>.</p><p>Seamănă cu Sistemul Solar: nucleul este ca Soarele, iar electronii sunt ca planetele. De aici vine numele.</p>"
  },
  {
   "t": "fig",
   "id": "foto-model52",
   "foto": "img/t52-model.webp",
   "alt": "Un model de lemn: bile roșii și gri strânse la mijloc, iar în jur, pe două inele, șase bile albastre",
   "cap": "Un model de atom din bile (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 52.4,
     "y": 37.3,
     "t": "Protonul",
     "d": "Bilele roșii: particule cu sarcină pozitivă.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 57.1,
     "t": "Neutronul",
     "d": "Bilele gri: particule fără sarcină electrică.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 36.5,
     "y": 20.5,
     "t": "Electronul",
     "d": "Bilele albastre: particule cu sarcină negativă, mult mai ușoare decât protonul.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 58.8,
     "y": 63.5,
     "t": "Loc gol",
     "d": "Într-un atom adevărat, între nucleu și electroni este doar spațiu gol.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 69.2,
     "y": 43.7,
     "t": "Unde greșește modelul",
     "d": "Nucleul este desenat mult prea mare și are mai multe bile decât trebuie. Cu 6 electroni, un atom neutru are exact 6 protoni. Nici inelele nu există: electronii nu merg pe șine.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Particulele din atom</b> <table class=\"tab\"><tr><th>Particula</th><th>Unde se află</th><th>Sarcina</th></tr><tr><td>protonul</td><td>în nucleu</td><td>pozitivă, +<i>e</i></td></tr><tr><td>neutronul</td><td>în nucleu</td><td>nulă, 0</td></tr><tr><td>electronul</td><td>în jurul nucleului</td><td>negativă, −<i>e</i></td></tr></table>"
  },
  {
   "t": "def",
   "titlu": "Atom neutru",
   "h": "<p>Atomul este <b>neutru</b> când numărul de electroni este egal cu numărul de protoni: sarcinile lor se compensează.</p><p>Numărul de <b>protoni</b> spune ce element este: 1 proton înseamnă hidrogen, 6 înseamnă carbon, 8 înseamnă oxigen.</p>"
  },
  {
   "t": "sim",
   "nume": "atom6"
  },
  {
   "t": "def",
   "titlu": "Sarcina electrică elementară",
   "h": "<p>Sarcina electronului este cea mai mică sarcină liberă din natură. Mărimea ei se numește <b>sarcină electrică elementară</b> și se notează cu <i>e</i>.</p><p><i>e</i> = 0,000 000 000 000 000 000 16 C</p><p>Ca să aduni un coulomb, îți trebuie circa 6 240 000 000 000 000 000 de electroni!</p>"
  },
  {
   "t": "p",
   "h": "<b>Ce se întâmplă când freci pixul?</b> Nucleele sunt bine fixate și nu pleacă nicăieri. Trec de pe un corp pe altul numai electronii aflați departe de nucleu, pe care el îi atrage slab."
  },
  {
   "t": "def",
   "titlu": "Explicația electrizării",
   "h": "<p>Corpul care <b>primește electroni</b> are prea mulți și se încarcă <b>negativ</b>.</p><p>Corpul care <b>pierde electroni</b> are prea puțini și se încarcă <b>pozitiv</b>.</p><p>Cele două sarcini sunt <b>egale ca mărime și au semne opuse</b>: ce pierde unul primește celălalt.</p>"
  },
  {
   "t": "sim",
   "nume": "frecare6"
  },
  {
   "t": "stop",
   "q": "Lâna a pierdut 5 electroni când ai frecat pixul. Ce sarcină are acum fiecare?",
   "opt": [
    "lâna −5e, pixul +5e",
    "lâna +5e, pixul −5e",
    "amândouă −5e"
   ],
   "c": 1,
   "ex": "Cine pierde electroni rămâne cu protoni în plus, deci este pozitiv.",
   "indiciu": "Ce semn are electronul?"
  },
  {
   "t": "def",
   "titlu": "Două bile identice se ating",
   "h": "<p>Când două bile metalice <b>identice</b> se ating, electronii trec dintr-una în alta până când sarcina totală se împarte <b>în mod egal</b>.</p><div class='formula'><span><i>q</i> = <span class=\"fr\"><i><i>q</i><sub>1</sub> + <i>q</i><sub>2</sub></i><i>2</i></span></span></div><p>Dacă sarcinile au semne diferite, întâi se compensează o parte din ele. Pentru trei bile identice împărțim suma la 3.</p>"
  },
  {
   "t": "fig",
   "id": "foto-atomium52",
   "foto": "img/t52-atomium.webp",
   "alt": "O construcție din nouă sfere mari de oțel lucios, unite prin tuburi, într-un parc",
   "cap": "Atomium, Bruxelles (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 54.2,
     "t": "O sferă",
     "d": "Fiecare din cele nouă sfere înfățișează un atom de fier și are diametrul de 18 m.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.1,
     "y": 43.0,
     "t": "Tuburile",
     "d": "Arată legăturile dintre atomi. Prin unele urci cu scara rulantă!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 17.2,
     "t": "Vârful",
     "d": "Construcția are 102 m. Este o bucățică de fier mărită de 165 de miliarde de ori.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.4,
     "y": 84.7,
     "t": "Parcul",
     "d": "Atomium a fost ridicat pentru Expoziția Mondială din 1958.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "ești aproape gol pe dinăuntru",
   "h": "<p>Dacă din toți oamenii de pe Pământ am scoate spațiul gol dintre nuclee și electroni, ce rămâne ar încăpea într-un cub de zahăr. Cubul ar cântări însă cât toată omenirea!</p>"
  },
  {
   "t": "stiai",
   "titlu": "un electron are nevoie de 1836 de prieteni",
   "h": "<p>Protonul este de circa 1836 de ori mai greu decât electronul. De aceea aproape toată masa ta stă în nuclee, iar electronii cântăresc împreună doar câteva grame.</p>"
  },
  {
   "t": "sig",
   "titlu": "simboluri pe care trebuie să le știi",
   "h": "<p>Un fulger negru într-un triunghi galben înseamnă pericol de electrocutare. Trei petale negre pe fond galben înseamnă radiații, adică nuclee de atomi care se rup. Când vezi unul din aceste semne, nu atinge nimic, îndepărtează-te și spune-i unui adult.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: cine lucrează cu electroni</b> <table class=\"tab\"><tr><th>Unde</th><th>Ce fac electronii</th></tr><tr><td>în firele din perete</td><td>se mișcă prin metal și aprind becul</td></tr><tr><td>în bateria telefonului</td><td>la încărcare sunt adunați la un capăt, iar la folosire pleacă spre celălalt</td></tr><tr><td>la ecranul tactil</td><td>se adună sub deget, iar telefonul află unde ai atins; cu mănuși groase nu merge</td></tr><tr><td>la microscopul electronic</td><td>înlocuiesc lumina și ne arată viruși și chiar atomi</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: două bile se ating",
   "enunt": "Două bile metalice identice au sarcinile de −4&nbsp;μC și +10&nbsp;μC. Le atingem și le depărtăm. Ce sarcină are acum fiecare? Exprim-o și în SI.",
   "seDa": [
    "<i>q</i><sub>1</sub> = −4&nbsp;μC",
    "<i>q</i><sub>2</sub> = +10&nbsp;μC"
   ],
   "si": [
    "−0,000&nbsp;004&nbsp;C",
    "+0,000&nbsp;010&nbsp;C"
   ],
   "pasi": [
    "Sarcina totală: −4 + 10 = +6&nbsp;μC. Patru unități negative au compensat patru pozitive.",
    "<i>q</i> = <span class=\"fr\"><i>−4 + 10</i><i>2</i></span> = +3&nbsp;μC",
    "3&nbsp;μC = 0,000&nbsp;003&nbsp;C"
   ],
   "r": "+3&nbsp;μC, +0,000&nbsp;003&nbsp;C"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: atomul de sodiu din sare",
   "enunt": "Atomul de sodiu are 11 protoni. În sarea de bucătărie el a pierdut un electron. Câți electroni i-au rămas și ce sarcină are?",
   "seDa": [
    "11 protoni",
    "a pierdut 1 electron"
   ],
   "si": [
    "numărăm particule"
   ],
   "pasi": [
    "Atomul neutru are tot atâția electroni câți protoni: 11.",
    "Rămân 11 − 1 = 10 electroni.",
    "Sarcina: +11<i>e</i> − 10<i>e</i> = +1<i>e</i>, adică pozitivă."
   ],
   "r": "10 electroni; sarcina +1<i>e</i>"
  },
  {
   "t": "acasa",
   "titlu": "construiește un atom",
   "h": "<p class='nev'><b>Ai nevoie de:</b> plastilină de trei culori, sârmă moale sau scobitori, un carton.</p><ol><li>Alege un element: heliu (2 protoni, 2 neutroni), carbon (6 și 6) sau oxigen (8 și 8).</li><li>Modelează protonii și neutronii și lipește-i împreună: ai obținut nucleul.</li><li>Pune în jur tot atâția electroni câți protoni ai: cel mult 2 aproape de nucleu, restul mai departe.</li></ol><p>Scoate un electron. Ce sarcină are acum atomul tău? Verifică în simulare.</p>"
  },
  {
   "t": "dezl",
   "id": "5-2",
   "opt": [
    "Cât terenul de fotbal",
    "Cât o minge de fotbal",
    "Cât o boabă de mazăre"
   ],
   "c": 2,
   "h": "Nucleul este de zeci de mii de ori mai mic decât atomul. Dacă atomul ar fi cât un stadion, nucleul ar fi cât <b>o boabă de mazăre</b> în centrul terenului, iar electronii s-ar mișca pe la tribune. Restul este spațiu gol."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Atomul are un <b>nucleu</b> pozitiv (protoni și neutroni) și <b>electroni</b> negativi.</p><p>Protoni câți electroni: atom <b>neutru</b>.</p><p>La frecare trec numai <b>electronii</b>. Cine îi primește devine negativ, cine îi pierde devine pozitiv.</p>"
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
    "nucleul",
    "electronii",
    "protonul",
    "neutronul",
    "sarcină electrică elementară"
   ]
  },
  {
   "t": "insg",
   "id": "5-2",
   "nume": "Constructor de atomi"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Potrivește particula cu sarcina ei.",
   "st": [
    "protonul",
    "neutronul",
    "electronul"
   ],
   "dr": [
    "negativă",
    "pozitivă",
    "nulă"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Neutronul își are numele de la „neutru”."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Unde se află aproape toată masa atomului?",
   "opt": [
    "în electroni",
    "în nucleu",
    "în spațiul gol"
   ],
   "c": 1,
   "ex": "Protonul este de circa 1836 de ori mai greu decât electronul."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "Particulele negative care se mișcă în jurul nucleului se numesc ___ .",
   "ex": "Electronii tuturor atomilor sunt la fel.",
   "c": [
    "electroni",
    "electronii"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "La electrizarea prin frecare trec protoni de pe un corp pe altul.",
   "c": false,
   "ex": "Fals. Protonii sunt bine fixați în nucleu; trec numai electroni."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Un atom are 7 protoni și 7 electroni. Cum este el?",
   "opt": [
    "neutru",
    "electrizat pozitiv",
    "electrizat negativ"
   ],
   "c": 0,
   "ex": "+7e și −7e dau împreună 0."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "De ce se încarcă pozitiv lâna cu care freci pixul?",
   "opt": [
    "primește protoni",
    "pierde electroni",
    "pierde neutroni"
   ],
   "c": 1,
   "ex": "Electronii ei au trecut pe pix, care devine negativ."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Ce particule se află în nucleu?",
   "opt": [
    "protonii",
    "electronii",
    "neutronii"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Electronii se mișcă în jurul nucleului."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "De ce modelul lui Rutherford se numește planetar?",
   "opt": [
    "atomii vin de pe planete",
    "electronii se mișcă în jurul nucleului ca planetele în jurul Soarelui",
    "atomul are formă de planetă"
   ],
   "c": 1,
   "ex": "Asemănarea ajută, dar nu este perfectă: electronii nu au drumuri desenate."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "Atomii de fier și cei de aur au electroni la fel, dar nuclee diferite.",
   "c": true,
   "ex": "Adevărat. Fierul are 26 de protoni, iar aurul 79."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Ce înfățișează o sferă a Atomiumului din Bruxelles?",
   "opt": [
    "un electron",
    "un atom de fier",
    "o planetă"
   ],
   "c": 1,
   "ex": "Cele nouă sfere arată cum sunt așezați atomii în fier."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Atomul de oxigen are 8 protoni. Câți electroni are atomul neutru?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 8
    }
   ],
   "indiciu": "Neutru înseamnă tot atâția electroni câți protoni.",
   "rez": {
    "seDa": [
     "8 protoni"
    ],
    "si": [
     "numărăm particule"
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
   "text": "Un atom de clor are 17 protoni și 18 electroni. Câți electroni are în plus?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 1,
     "tol": 0.001
    }
   ],
   "indiciu": "Compară cu atomul neutru.",
   "rez": {
    "seDa": [
     "17 protoni; 18 electroni"
    ],
    "si": [
     "numărăm particule"
    ],
    "pasi": [
     "18 − 17 = 1",
     "sarcina: −1<i>e</i>, negativă"
    ],
    "r": "1 electron în plus"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "Două bile identice au sarcinile de +8&nbsp;μC și −2&nbsp;μC. Ce sarcină are fiecare după ce se ating?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 3
    }
   ],
   "indiciu": "Adună sarcinile, ținând cont de semn, apoi împarte la 2.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = +8&nbsp;μC",
     "<i>q</i><sub>2</sub> = −2&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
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
   "text": "Trei bile identice au sarcinile de +5, +9 și −2&nbsp;μC. Le atingem pe toate odată. Ce sarcină are fiecare la sfârșit?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 4
    }
   ],
   "indiciu": "Suma se împarte la trei bile.",
   "rez": {
    "seDa": [
     "+5; +9; −2&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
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
   "text": "O bilă cu sarcina de −6&nbsp;μC atinge o bilă identică. După atingere fiecare are +1&nbsp;μC. Ce sarcină avea a doua bilă la început?",
   "cer": [
    {
     "l": "q₂",
     "u": "μC",
     "v": 8
    }
   ],
   "indiciu": "Află întâi sarcina totală, care nu se schimbă.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = −6&nbsp;μC",
     "<i>q</i> = +1&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "Sarcina totală: 2 · 1 = 2&nbsp;μC",
     "<i>q</i><sub>2</sub> = 2 − (−6) = 8&nbsp;μC"
    ],
    "r": "+8&nbsp;μC"
   }
  },
  {
   "id": "p6",
   "nivel": 3,
   "text": "Un microcoulomb înseamnă circa 6,24 mii de miliarde de electroni. Câte mii de miliarde de electroni a primit un tub cu sarcina de −2,5&nbsp;μC?",
   "cer": [
    {
     "l": "N",
     "u": "mii de miliarde",
     "v": 15.6
    }
   ],
   "indiciu": "De câte ori se cuprinde 1 μC în 2,5 μC?",
   "rez": {
    "seDa": [
     "<i>q</i> = −2,5&nbsp;μC",
     "1&nbsp;μC: 6,24 mii de miliarde"
    ],
    "si": [
     "−0,000&nbsp;002&nbsp;5&nbsp;C"
    ],
    "pasi": [
     "2,5 · 6,24 = 15,6"
    ],
    "r": "15,6 mii de miliarde de electroni"
   }
  }
 ]
};
T["5-3"] = {
 "intro": "Cablul de la telefon are cupru înăuntru și plastic pe dinafară. Electricianul ține cleștii de mânerele de cauciuc. Astăzi afli de ce unele materiale lasă sarcinile să treacă, iar altele le opresc.",
 "invata": [
  {
   "t": "mister",
   "id": "5-3",
   "q": "Freci cu lână un pix de plastic: se electrizează. Freci la fel o lingură de metal pe care o ții în mână: nu atrage nicio hârtiuță. De ce?",
   "opt": [
    "Lingura este prea grea",
    "Sarcina fuge prin lingură și prin mâna ta",
    "Metalul nu are electroni"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-unelte53",
   "foto": "img/t53-unelte.webp",
   "alt": "Pe o masă de lemn: clești și șurubelnițe cu mânere roșii-galbene, un colac de sârmă de cupru, bandă izolatoare și mănuși de cauciuc",
   "cap": "Uneltele unui electrician (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 46.5,
     "y": 48.9,
     "t": "Vârful de metal",
     "d": "Metalul lasă sarcinile electrice să treacă. Pe acesta nu îl atingi!",
     "k": [
      "p0"
     ]
    },
    {
     "x": 58.8,
     "y": 74.1,
     "t": "Mânerul",
     "d": "Este îmbrăcat în plastic gros, prin care sarcinile nu trec. El te apără.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 67.0,
     "y": 39.7,
     "t": "Sârma de cupru",
     "d": "Din cupru sunt făcute aproape toate firele din casă.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 83.9,
     "y": 64.8,
     "t": "Banda izolatoare",
     "d": "Cu ea se acoperă capetele firelor, ca nimeni să nu le atingă.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 86.3,
     "y": 30.4,
     "t": "Mănușile de cauciuc",
     "d": "Sunt făcute special pentru electricieni. Mănușile de bucătărie nu te protejează!",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Conductoare și izolatoare",
   "h": "<p>Substanțele care conțin <b>sarcini electrice libere</b> se numesc <b>conductoare</b>. Prin ele sarcinile se mișcă ușor.</p><p>Substanțele care <b>nu conțin</b> sarcini electrice libere se numesc <b>izolatoare</b> sau <b>dielectrici</b>. Pe ele sarcina rămâne în locul unde a apărut.</p>"
  },
  {
   "t": "fig",
   "id": "foto-corpuri53",
   "foto": "img/t53-corpuri.webp",
   "alt": "În stânga: sârmă de cupru, cui, lingură, folie de aluminiu, pahar cu apă sărată; în dreapta: gumă, baghetă de sticlă, băț uscat, riglă de plastic, cană de porțelan",
   "cap": "Conductoare în stânga, izolatoare în dreapta (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 15.3,
     "y": 52.2,
     "t": "Metalele",
     "d": "Cuprul, fierul, oțelul, aluminiul: în metale electronii de la marginea atomilor se plimbă liber.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 35.3,
     "y": 50.0,
     "t": "Apa sărată",
     "d": "Sarea dizolvată se desface în particule încărcate, care se mișcă prin apă. De aceea nu atinge aparate cu mâna udă!",
     "k": [
      "p1"
     ]
    },
    {
     "x": 73.3,
     "y": 50.9,
     "t": "Lemnul uscat",
     "d": "Este izolator numai cât timp e uscat. Lemnul ud lasă sarcinile să treacă.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 89.3,
     "y": 49.6,
     "t": "Porțelanul",
     "d": "Din porțelan și sticlă sunt discurile de pe stâlpii de înaltă tensiune.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Conductoare și izolatoare din jurul tău</b> <table class=\"tab\"><tr><th>Conductoare</th><th>Izolatoare</th></tr><tr><td>toate metalele</td><td>cauciucul, masele plastice</td></tr><tr><td>soluțiile de săruri în apă</td><td>sticla, porțelanul</td></tr><tr><td>solul umed</td><td>lemnul uscat, hârtia uscată</td></tr><tr><td>corpul omului și al animalelor</td><td>chihlimbarul, aerul uscat</td></tr></table>"
  },
  {
   "t": "sim",
   "nume": "bec6"
  },
  {
   "t": "p",
   "h": "<b>Cum vedem sarcina?</b> Ea nu are culoare și nu face zgomot. Fizicienii folosesc un aparat simplu, bazat pe ceea ce știi deja: sarcinile de același semn se resping."
  },
  {
   "t": "fig",
   "id": "foto-electroscop53",
   "foto": "img/t53-electroscop.webp",
   "alt": "Un vas de sticlă cu dop de cauciuc; prin dop trece o vergea de metal cu o bilă sus și două foițe aurii depărtate jos",
   "cap": "Electroscopul cu foițe (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 14.3,
     "t": "Bila",
     "d": "Pe ea o atingem cu un corp electrizat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.0,
     "y": 30.7,
     "t": "Dopul",
     "d": "Este din cauciuc, un izolator. Nu lasă sarcina să fugă pe sticlă.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 50.0,
     "y": 47.0,
     "t": "Vergeaua",
     "d": "Este din metal: duce sarcina de la bilă la foițe.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 46.5,
     "y": 70.1,
     "t": "Foițele",
     "d": "Primesc sarcini de același semn și se resping. Cu cât se depărtează mai mult, cu atât sarcina este mai mare.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 58.8,
     "y": 84.7,
     "t": "Vasul de sticlă",
     "d": "Ferește foițele subțiri de curenții de aer.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Electroscopul și electrometrul",
   "h": "<p><b>Electroscopul</b> este aparatul care arată dacă un corp este electrizat. Numele vine din greacă: „skopos” înseamnă „a examina”.</p><p><b>Electrometrul</b> are un ac și un cadran gradat. El arată și <b>cât de mare</b> este sarcina.</p>"
  },
  {
   "t": "fig",
   "id": "foto-electrometre53",
   "foto": "img/t53-electrometre.webp",
   "alt": "Două aparate rotunde cu geam, vergea verticală și bilă de metal deasupra; acul celui din stânga este înclinat",
   "cap": "Două electrometre identice (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 26.0,
     "y": 17.7,
     "t": "Bila",
     "d": "Aici ajunge sarcina.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 31.2,
     "y": 48.3,
     "t": "Acul",
     "d": "Este electrizat la fel ca vergeaua, deci este respins de ea și se înclină.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 74.0,
     "y": 29.6,
     "t": "Inelul izolator",
     "d": "Separă vergeaua de cutia de metal.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 73.8,
     "y": 66.1,
     "t": "Acul vertical",
     "d": "Electrometrul din dreapta este neutru.",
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
   "titlu": "Ce ai văzut la electrometre",
   "h": "<p>Legate printr-un <b>conductor</b>, cele două electrometre identice își împart sarcina <b>în mod egal</b>.</p><p>Legate printr-un <b>izolator</b>, nu se schimbă nimic.</p>"
  },
  {
   "t": "stop",
   "q": "Unești un electrometru electrizat cu unul neutru printr-o riglă de plastic. Ce se întâmplă?",
   "opt": [
    "sarcina se împarte în două",
    "toată sarcina trece la celălalt",
    "acele nu se mișcă"
   ],
   "c": 2,
   "ex": "Plasticul este izolator: sarcinile nu pot trece prin el.",
   "indiciu": "Plasticul este conductor sau izolator?"
  },
  {
   "t": "sig",
   "titlu": "ferește-te de electrocutare",
   "h": "<ol><li>Corpul tău este un <b>conductor</b>: curentul din priză poate trece prin el și te poate răni sau ucide.</li><li>Nu introduce în priză nimic în afară de ștecărul unui aparat.</li><li>Nu atinge părțile metalice ale prizelor și nu folosi aparate cu fire rupte sau roase.</li><li>Nu atinge aparatele cu mâinile ude și nu le folosi în baie, lângă apă.</li><li>Ocolește locurile cu semnul „Pericol de electrocutare”.</li><li>Dacă cineva este electrocutat, <b>nu îl atinge</b>! Cheamă un adult să oprească curentul și sună la 112.</li></ol>"
  },
  {
   "t": "stiai",
   "titlu": "pasărea de pe fir",
   "h": "<p>O vrabie stă liniștită pe un singur fir. Ea nu atinge nici alt fir, nici pământul, așa că sarcinile nu au motiv să treacă prin ea. O pasăre mare, care atinge deodată firul și stâlpul, este electrocutată. De aceea pe stâlpi se pun apărători pentru berze.</p>"
  },
  {
   "t": "stiai",
   "titlu": "cel mai bun conductor",
   "h": "<p>Dintre metale, cel mai bine conduce argintul, apoi cuprul și aurul. Firele se fac din cupru, fiindcă este mult mai ieftin. Aurul nu ruginește, așa că acoperă contactele din telefonul tău.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: de ce sunt făcute așa</b> <table class=\"tab\"><tr><th>Obiectul</th><th>Unde este conductorul și unde izolatorul</th></tr><tr><td>cablul de încărcare</td><td>cupru înăuntru, plastic pe dinafară</td></tr><tr><td>ștecărul</td><td>picioruși de metal, corp de plastic; ține-l de corp, nu trage de fir</td></tr><tr><td>stâlpul de înaltă tensiune</td><td>firele stau pe discuri de sticlă sau porțelan, ca sarcina să nu ajungă în stâlp</td></tr><tr><td>cisterna cu benzină</td><td>un cablu de metal duce sarcina în pământ, ca să nu sară scântei</td></tr><tr><td>casca și ghetele electricianului</td><td>plastic și cauciuc gros</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-borcan53",
   "foto": "img/t53-borcan.webp",
   "alt": "Un borcan cu capac prin care trece o sârmă de cupru cu o bilă de staniol sus și două fâșii de staniol jos; alături, un pieptene",
   "cap": "Electroscopul făcut acasă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 49.9,
     "y": 14.8,
     "t": "Bila de staniol",
     "d": "Strânge staniolul bine pe capătul sârmei.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 44.6,
     "y": 30.7,
     "t": "Capacul de plastic",
     "d": "Trebuie să fie din plastic. Printr-un capac de metal sarcina ar fugi pe borcan.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 49.3,
     "y": 46.3,
     "t": "Sârma",
     "d": "Curăță plasticul de pe ea la ambele capete.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 50.2,
     "y": 66.1,
     "t": "Fâșiile",
     "d": "Cu cât sunt mai subțiri și mai ușoare, cu atât se depărtează mai mult.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 69.6,
     "y": 83.3,
     "t": "Pieptenele",
     "d": "Freacă-l de păr uscat și atinge bila.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "acasa",
   "titlu": "construiește un electroscop",
   "h": "<p class='nev'><b>Ai nevoie de:</b> un borcan transparent de 0,7 L cu capac de plastic, un fir de cupru de 10–15 cm, staniol, un pieptene de plastic. Lucrează cu un adult.</p><ol><li>Adultul face o gaură mică în capac și trece firul prin ea.</li><li>Îndoaie capătul de jos ca un cârlig și agață două fâșii subțiri de staniol.</li><li>Pune sus o bilă de staniol și închide borcanul.</li><li>Electrizează pieptenele și atinge bila.</li></ol><p>Ce fac fâșiile? Atinge apoi bila cu degetul. Ce s-a schimbat și de ce? Nu lega niciodată electroscopul la priză!</p>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: electrometrele",
   "enunt": "Un electrometru are sarcina de −0,06&nbsp;μC. Îl legăm printr-o sârmă de cupru cu altul identic, neutru. Ce sarcină are fiecare? Dar dacă folosim o riglă de plastic?",
   "seDa": [
    "<i>q</i><sub>1</sub> = −0,06&nbsp;μC",
    "<i>q</i><sub>2</sub> = 0"
   ],
   "si": [
    "−0,000&nbsp;000&nbsp;06&nbsp;C"
   ],
   "pasi": [
    "<i>q</i> = <span class=\"fr\"><i>−0,06 + 0</i><i>2</i></span> = −0,03&nbsp;μC",
    "Cuprul este conductor, deci sarcina se împarte egal.",
    "Plasticul este izolator: primul rămâne cu −0,06&nbsp;μC, al doilea rămâne neutru."
   ],
   "r": "câte −0,03&nbsp;μC; cu rigla nu se schimbă nimic"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: împărțim de trei ori",
   "enunt": "O bilă metalică cu sarcina de 0,08&nbsp;μC atinge pe rând trei bile identice, neutre. Ce sarcină îi rămâne?",
   "seDa": [
    "<i>q</i> = 0,08&nbsp;μC",
    "3 atingeri pe rând"
   ],
   "si": [
    "0,000&nbsp;000&nbsp;08&nbsp;C"
   ],
   "pasi": [
    "La fiecare atingere sarcina se împarte la 2.",
    "După prima: 0,08 : 2 = 0,04&nbsp;μC",
    "După a doua: 0,04 : 2 = 0,02&nbsp;μC",
    "După a treia: 0,02 : 2 = 0,01&nbsp;μC"
   ],
   "r": "0,01&nbsp;μC"
  },
  {
   "t": "dezl",
   "id": "5-3",
   "opt": [
    "Lingura este prea grea",
    "Sarcina fuge prin lingură și prin mâna ta",
    "Metalul nu are electroni"
   ],
   "c": 1,
   "h": "Și lingura se electrizează prin frecare! Dar metalul este <b>conductor</b>, iar corpul tău la fel. Sarcina trece imediat prin lingură și prin mână în pământ. Dacă ții lingura cu un mâner de plastic, sarcina rămâne pe ea și hârtiuțele sar."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p><b>Conductoarele</b> au sarcini libere: metalele, apa sărată, solul, corpul omului.</p><p><b>Izolatoarele</b> nu au: plasticul, cauciucul, sticla, lemnul uscat.</p><p><b>Electroscopul</b> arată dacă un corp este electrizat, iar <b>electrometrul</b> arată și cât de mult.</p>"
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
    "conductoare",
    "izolatoare",
    "Electroscopul",
    "Electrometrul"
   ]
  },
  {
   "t": "insg",
   "id": "5-3",
   "nume": "Electrician prudent"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "mult",
   "text": "Care dintre acestea sunt conductoare?",
   "opt": [
    "lingura de oțel",
    "rigla de plastic",
    "corpul tău",
    "apa sărată"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Plasticul nu are sarcini libere."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "Substanțele care nu conțin sarcini electrice libere se numesc ___ .",
   "ex": "Li se mai spune dielectrici.",
   "c": [
    "izolatoare",
    "dielectrici",
    "izolatori"
   ]
  },
  {
   "id": "q3",
   "tip": "unic",
   "text": "De ce se depărtează foițele electroscopului?",
   "opt": [
    "aerul le împinge",
    "primesc sarcini de același semn",
    "se încălzesc"
   ],
   "c": 1,
   "ex": "Sarcinile de același semn se resping."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "Lemnul ud este la fel de bun izolator ca lemnul uscat.",
   "c": false,
   "ex": "Fals. Apa din lemn lasă sarcinile să treacă."
  },
  {
   "id": "q5",
   "tip": "pot",
   "text": "Potrivește partea electroscopului cu materialul ei.",
   "st": [
    "vergeaua",
    "dopul",
    "vasul"
   ],
   "dr": [
    "sticlă, se vede prin ea",
    "metal, conduce sarcina",
    "cauciuc, izolează"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Dacă dopul ar fi din metal, sarcina ar fugi pe vas."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Cum aduci rapid în stare neutră o bilă de metal electrizată?",
   "opt": [
    "o atingi cu mâna",
    "o atingi cu un pahar de plastic",
    "sufli asupra ei"
   ],
   "c": 0,
   "ex": "Corpul tău este conductor și duce sarcina în pământ."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Ce arată electrometrul în plus față de electroscop?",
   "opt": [
    "culoarea sarcinii",
    "cât de mare este sarcina",
    "temperatura"
   ],
   "c": 1,
   "ex": "Are ac și cadran gradat."
  },
  {
   "id": "q8",
   "tip": "unic",
   "text": "Cineva este electrocutat. Ce faci întâi?",
   "opt": [
    "îl tragi de mână",
    "chemi un adult să oprească curentul",
    "îi dai apă"
   ],
   "c": 1,
   "ex": "Dacă îl atingi, curentul trece și prin tine. După aceea se sună la 112."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "În metale există electroni care se mișcă liber.",
   "c": true,
   "ex": "Adevărat. De aceea metalele sunt conductoare."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "De ce cisterna cu benzină este legată de pământ printr-un cablu?",
   "opt": [
    "ca să nu plece singură",
    "ca sarcina să se scurgă și să nu sară scântei",
    "ca să se încălzească benzina"
   ],
   "c": 1,
   "ex": "Benzina se freacă de pereți și se electrizează."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Un electrometru cu sarcina de 0,08&nbsp;μC este legat printr-o sârmă cu altul identic, neutru. Ce sarcină are fiecare?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.04
    }
   ],
   "indiciu": "Sarcina se împarte egal.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 0,08&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "(0,08 + 0) : 2 = 0,04&nbsp;μC"
    ],
    "r": "0,04&nbsp;μC"
   }
  },
  {
   "id": "p2",
   "nivel": 1,
   "text": "Ai grupat 10 corpuri din clasă: 6 sunt izolatoare. Câte la sută dintre corpuri sunt conductoare?",
   "cer": [
    {
     "l": "p",
     "u": "%",
     "v": 40
    }
   ],
   "indiciu": "Află întâi câte conductoare sunt.",
   "rez": {
    "seDa": [
     "10 corpuri; 6 izolatoare"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "După ce au fost legate printr-o sârmă, două electrometre identice au câte 0,015&nbsp;μC. La început al doilea era neutru. Ce sarcină avea primul?",
   "cer": [
    {
     "l": "q₁",
     "u": "μC",
     "v": 0.03
    }
   ],
   "indiciu": "Sarcina totală nu se schimbă.",
   "rez": {
    "seDa": [
     "<i>q</i> = 0,015&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "2 · 0,015 = 0,03&nbsp;μC"
    ],
    "r": "0,03&nbsp;μC"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "O bilă cu sarcina de 0,12&nbsp;μC atinge deodată alte două bile identice, neutre. Ce sarcină are fiecare din cele trei bile?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.04
    }
   ],
   "indiciu": "Câte bile își împart sarcina?",
   "rez": {
    "seDa": [
     "<i>q</i> = 0,12&nbsp;μC",
     "3 bile"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "0,12 : 3 = 0,04&nbsp;μC"
    ],
    "r": "0,04&nbsp;μC"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "O bilă are 0,16&nbsp;μC. Câte bile identice neutre trebuie să atingă, pe rând, ca să rămână cu 0,01&nbsp;μC?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 4
    }
   ],
   "indiciu": "Împarte mereu la 2 și numără pașii.",
   "rez": {
    "seDa": [
     "0,16&nbsp;μC → 0,01&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "0,16 → 0,08 → 0,04 → 0,02 → 0,01",
     "4 împărțiri la 2"
    ],
    "r": "4"
   }
  }
 ]
};
T["5-4"] = {
 "intro": "Până acum ai electrizat corpuri prin frecare. Astăzi afli încă două metode: printr-o simplă atingere și chiar de la distanță, fără să atingi nimic!",
 "invata": [
  {
   "t": "mister",
   "id": "5-4",
   "q": "Apropii un pieptene electrizat de un jet subțire de apă, fără să-l atingi. Ce face jetul?",
   "opt": [
    "Curge drept, ca înainte",
    "Se îndoaie spre pieptene",
    "Se depărtează de pieptene"
   ],
   "c": 1
  },
  {
   "t": "p",
   "h": "<b>Un truc de la muzeu.</b> Filele unui manuscris vechi se lipesc între ele și se pot rupe la cea mai mică atingere. Restauratorii electrizează manuscrisul: toate filele primesc sarcini de același semn, se resping și se desprind ușor."
  },
  {
   "t": "fig",
   "id": "foto-manuscris54",
   "foto": "img/t54-manuscris.webp",
   "alt": "Mâini cu mănuși albe țin o filă îngălbenită dintr-o carte veche așezată pe o pernă",
   "cap": "Un manuscris vechi, răsfoit cu grijă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 54.3,
     "y": 43.7,
     "t": "Fila",
     "d": "Electrizată la fel ca vecina ei, se desprinde singură.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 67.7,
     "y": 25.1,
     "t": "Mănușile",
     "d": "Feresc hârtia de grăsimea de pe degete.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.2,
     "y": 58.2,
     "t": "Filele lipite",
     "d": "Umezeala din sute de ani le-a lipit. Forța le-ar rupe.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Trei metode de electrizare",
   "h": "<p>Un corp se poate electriza prin <b>frecare</b>, prin <b>contact</b> și prin <b>influență</b>.</p><p>De fiecare dată se mișcă numai <b>electronii</b>.</p>"
  },
  {
   "t": "fig",
   "id": "foto-pendul54",
   "foto": "img/t54-pendul.webp",
   "alt": "O bilă de staniol atârnată de un fir pe un stativ de lemn; pe masă, o riglă de plastic și o țesătură de lână",
   "cap": "Pendulul electrostatic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.7,
     "y": 66.8,
     "t": "Biluța",
     "d": "Este ușoară și învelită în staniol, un conductor.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 50.7,
     "y": 39.7,
     "t": "Firul de ață",
     "d": "Este izolator: sarcina nu fuge în stativ.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 30.9,
     "y": 88.4,
     "t": "Rigla de plastic",
     "d": "O electrizezi frecând-o cu lână.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.8,
     "y": 85.3,
     "t": "Lâna",
     "d": "Trebuie să fie uscată.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Atrage, atinge, respinge!",
   "h": "<ol><li>Leagă de un creion un fir de ață cu o biluță de staniol și fixează creionul pe marginea mesei.</li><li>Freacă rigla de plastic cu lână și apropie-o încet de biluță.</li><li>Privește atent: biluța sare spre riglă, o atinge și fuge imediat de ea.</li><li>Încearcă s-o prinzi din urmă cu rigla. Reușești?</li></ol>"
  },
  {
   "t": "sim",
   "nume": "pendul6"
  },
  {
   "t": "def",
   "titlu": "Electrizarea prin contact",
   "h": "<p><b>Electrizarea prin contact</b> este electrizarea unui corp prin atingerea lui cu alt corp electrizat, de la care primește sau căruia îi cedează electroni.</p><p>După contact ambele corpuri au sarcini de <b>același semn</b>, de aceea se resping.</p>"
  },
  {
   "t": "def",
   "titlu": "Descărcarea",
   "h": "<p>Dacă atingi cu mâna bila unui electroscop electrizat, foițele cad. Electroscopul s-a <b>descărcat</b>, adică a revenit la starea neutră: sarcina a trecut prin corpul tău, care este conductor.</p>"
  },
  {
   "t": "p",
   "h": "<b>Fără atingere?</b> Apropie o baghetă electrizată de bila unui electroscop neutru, dar nu o atinge. Foițele se depărtează! Îndepărtează bagheta și foițele cad la loc. Încearcă în simulare și urmărește semnele."
  },
  {
   "t": "sim",
   "nume": "electroscop6"
  },
  {
   "t": "def",
   "titlu": "Electrizarea prin influență",
   "h": "<p><b>Electrizarea prin influență</b> este electrizarea unui corp la distanță, prin apropierea unui corp electrizat.</p><p>Electronii liberi din metal sunt atrași sau respinși și se adună la un capăt. Un capăt devine negativ, celălalt pozitiv, iar <b>sarcina totală rămâne aceeași</b>.</p>"
  },
  {
   "t": "stop",
   "q": "Apropii o baghetă pozitivă de bila unui electroscop neutru, fără s-o atingi. Ce sarcină apare pe foițe?",
   "opt": [
    "negativă",
    "pozitivă",
    "niciuna"
   ],
   "c": 1,
   "ex": "Bagheta atrage electronii în bilă. Foițele rămân cu prea puțini electroni, deci devin pozitive.",
   "indiciu": "Încotro pleacă electronii?"
  },
  {
   "t": "p",
   "h": "<b>Cele trei metode, față în față</b> <table class=\"tab\"><tr><th>Metoda</th><th>Ce facem</th><th>Ce se întâmplă cu electronii</th></tr><tr><td>prin frecare</td><td>frecăm două corpuri neutre</td><td>trec de pe unul pe altul; semnele sunt opuse</td></tr><tr><td>prin contact</td><td>atingem un corp neutru cu unul electrizat</td><td>se împart între ele; semnele sunt la fel</td></tr><tr><td>prin influență</td><td>apropiem un corp electrizat, fără atingere</td><td>se mută dintr-un capăt al corpului în celălalt</td></tr></table>"
  },
  {
   "t": "fig",
   "id": "foto-jet54",
   "foto": "img/t54-jet.webp",
   "alt": "Un jet subțire de apă de la robinet se îndoaie spre un pieptene albastru ținut aproape",
   "cap": "Jetul de apă atras de pieptene (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 32.0,
     "y": 43.7,
     "t": "Jetul",
     "d": "Trebuie să fie subțire, dar să nu picure.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 57.3,
     "y": 43.7,
     "t": "Pieptenele",
     "d": "A fost trecut de câteva ori prin păr uscat. Are sarcină negativă.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 42.8,
     "y": 79.4,
     "t": "Aici se îndoaie",
     "d": "În apă, partea dinspre pieptene devine pozitivă și este atrasă. Se întâmplă la fel cu un pieptene pozitiv!",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stiai",
   "titlu": "praful care nu se lăsa scuturat",
   "h": "<p>Astronauții de pe Lună se întorceau în navă negri de praf. Lumina Soarelui electrizează praful lunar, care se lipește de costume ca hârtiuțele de pix. Inginerii caută și azi un mod de a-l îndepărta.</p>"
  },
  {
   "t": "stiai",
   "titlu": "pisica și scânteia",
   "h": "<p>Când mângâi pisica pe timp uscat, blana ei se electrizează. Dacă apoi îi atingi nasul umed, sarcina trece dintr-odată și amândoi simțiți o înțepătură. Umezește-ți puțin mâinile și scânteile dispar.</p>"
  },
  {
   "t": "sig",
   "titlu": "scântei nedorite și fire căzute",
   "h": "<p>Înainte să atingi piesele unui calculator deschis, atinge un corp mare de metal, ca să te descarci: o scânteie mică poate strica o piesă scumpă. Dacă vezi un fir electric căzut, nu te apropia! Pământul din jur poate fi și el electrizat. Stai la cel puțin 10 metri, nu lăsa pe nimeni lângă el și sună la 112.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: cum scăpăm de sarcina nedorită</b> <table class=\"tab\"><tr><th>Unde</th><th>Ce facem și de ce</th></tr><tr><td>la frizerie</td><td>se folosește pieptene de metal sau se umezește părul: sarcina se scurge și firele nu mai zboară</td></tr><tr><td>la reparat telefoane</td><td>meșterul poartă o brățară legată la pământ</td></tr><tr><td>la coborârea din mașină</td><td>te freci de scaun și te electrizezi; ține mâna pe caroseria de metal cât cobori și nu te mai înțeapă</td></tr><tr><td>la spălatul hainelor</td><td>balsamul face țesătura puțin umedă la suprafață, așa că sarcina nu se mai adună</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: contactul cu o bilă neutră",
   "enunt": "O bilă cu sarcina de −6&nbsp;μC atinge o bilă identică, neutră. Ce sarcină are fiecare după contact? Cum interacționează înainte și după?",
   "seDa": [
    "<i>q</i><sub>1</sub> = −6&nbsp;μC",
    "<i>q</i><sub>2</sub> = 0"
   ],
   "si": [
    "−0,000&nbsp;006&nbsp;C"
   ],
   "pasi": [
    "Înainte: bila electrizată o atrage pe cea neutră.",
    "<i>q</i> = <span class=\"fr\"><i>−6 + 0</i><i>2</i></span> = −3&nbsp;μC",
    "După: ambele sunt negative, deci se resping."
   ],
   "r": "câte −3&nbsp;μC; întâi se atrag, apoi se resping"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: electroscopul influențat",
   "enunt": "Lângă bila unui electroscop neutru aducem o riglă negativă. Pe foițe apare sarcina de −0,02&nbsp;μC. Ce sarcină are bila? Care este sarcina totală?",
   "seDa": [
    "electroscop neutru: <i>q</i> = 0",
    "foițele: −0,02&nbsp;μC"
   ],
   "si": [
    "−0,000&nbsp;000&nbsp;02&nbsp;C"
   ],
   "pasi": [
    "Rigla negativă respinge electronii în jos, spre foițe.",
    "Rigla nu a atins electroscopul, deci sarcina totală rămâne 0.",
    "Bila: 0 − (−0,02) = +0,02&nbsp;μC"
   ],
   "r": "bila: +0,02&nbsp;μC; în total 0"
  },
  {
   "t": "acasa",
   "titlu": "doza ascultătoare",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o doză goală de aluminiu, un balon, un pulover de lână, o masă netedă.</p><ol><li>Culcă doza pe masă.</li><li>Freacă balonul de pulover.</li><li>Apropie balonul de doză, fără s-o atingi, și trage-l încet înapoi.</li></ol><p>Doza se rostogolește după balon! Ce metodă de electrizare ai folosit pentru doză? Organizează o cursă cu un prieten.</p>"
  },
  {
   "t": "dezl",
   "id": "5-4",
   "opt": [
    "Curge drept, ca înainte",
    "Se îndoaie spre pieptene",
    "Se depărtează de pieptene"
   ],
   "c": 1,
   "h": "Pieptenele electrizat influențează apa: partea jetului dinspre pieptene se încarcă cu semn opus și este atrasă. Jetul <b>se îndoaie spre pieptene</b>. Este electrizare <b>prin influență</b>. Dacă pieptenele atinge apa, sarcina se scurge și jetul curge iar drept."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p><b>Prin contact</b>: atingere, același semn.</p><p><b>Prin influență</b>: fără atingere, un capăt pozitiv și unul negativ, sarcina totală nu se schimbă.</p><p>Un corp electrizat <b>se descarcă</b> când îl legi de pământ printr-un conductor.</p>"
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
    "Electrizarea prin contact",
    "Electrizarea prin influență",
    "descărcat",
    "sarcina totală rămâne aceeași"
   ]
  },
  {
   "t": "insg",
   "id": "5-4",
   "nume": "Magicianul sarcinilor"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "pot",
   "text": "Potrivește metoda cu exemplul.",
   "st": [
    "prin frecare",
    "prin contact",
    "prin influență"
   ],
   "dr": [
    "bila atinge rigla electrizată",
    "jetul de apă se îndoaie spre pieptene",
    "tragi un pulover peste cap"
   ],
   "c": [
    2,
    0,
    1
   ],
   "ex": "La influență corpurile nu se ating."
  },
  {
   "id": "q2",
   "tip": "unic",
   "text": "Biluța neutră atinge rigla negativă. Ce sarcină primește?",
   "opt": [
    "pozitivă",
    "negativă",
    "niciuna"
   ],
   "c": 1,
   "ex": "Prin contact semnul este același."
  },
  {
   "id": "q3",
   "tip": "unic",
   "text": "De ce fuge biluța de riglă după ce a atins-o?",
   "opt": [
    "s-a lovit",
    "au sarcini de același semn",
    "a devenit neutră"
   ],
   "c": 1,
   "ex": "Același semn înseamnă respingere."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "La electrizarea prin influență corpurile trebuie să se atingă.",
   "c": false,
   "ex": "Fals. Ajunge să fie aproape unul de altul."
  },
  {
   "id": "q5",
   "tip": "comp",
   "text": "La influență sarcina ___ a corpului nu se schimbă.",
   "ex": "Electronii doar se mută dintr-un capăt în altul.",
   "c": [
    "totală"
   ]
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Ce se întâmplă când atingi cu degetul bila unui electroscop electrizat?",
   "opt": [
    "foițele se depărtează mai mult",
    "foițele cad",
    "bila se încălzește"
   ],
   "c": 1,
   "ex": "Sarcina se scurge prin corpul tău: electroscopul se descarcă."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "De ce frizerul folosește un pieptene de metal?",
   "opt": [
    "sarcina se scurge prin metal și prin mână",
    "este mai ușor",
    "metalul atrage părul"
   ],
   "c": 0,
   "ex": "Metalul și corpul omului sunt conductoare."
  },
  {
   "id": "q8",
   "tip": "mult",
   "text": "Ce au în comun cele trei metode de electrizare?",
   "opt": [
    "se mișcă electronii",
    "protonii rămân pe loc",
    "corpurile se ating mereu",
    "nu apar sarcini din nimic"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "La influență corpurile nu se ating."
  },
  {
   "id": "q9",
   "tip": "af",
   "text": "O foaie frecată cu o perie se poate lipi singură de perete.",
   "c": true,
   "ex": "Adevărat. Foaia s-a electrizat și influențează peretele, care o atrage."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Cât de aproape poți merge de un fir electric căzut?",
   "opt": [
    "până la 1 metru",
    "cât vrei, dacă ai pantofi de cauciuc",
    "deloc: stai la cel puțin 10 metri și suni la 112"
   ],
   "c": 2,
   "ex": "Și pământul din jurul firului poate fi periculos."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "O bilă cu sarcina de 8&nbsp;μC atinge o bilă identică, neutră. Ce sarcină are fiecare?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 4
    }
   ],
   "indiciu": "Împarte sarcina la două bile.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 8&nbsp;μC",
     "<i>q</i><sub>2</sub> = 0"
    ],
    "si": [
     "lucrăm în μC"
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
   "text": "Lângă un electroscop neutru se aduce o riglă negativă. Pe foițe apare sarcina de −0,03&nbsp;μC. Câți microcoulombi pozitivi are bila?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 0.03
    }
   ],
   "indiciu": "Suma celor două sarcini este 0.",
   "rez": {
    "seDa": [
     "foițele: −0,03&nbsp;μC",
     "total: 0"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "0 − (−0,03) = +0,03&nbsp;μC"
    ],
    "r": "+0,03&nbsp;μC"
   }
  },
  {
   "id": "p3",
   "nivel": 2,
   "text": "O bilă cu 12&nbsp;μC atinge bila a doua, neutră, apoi a doua atinge bila a treia, neutră. Toate sunt identice. Ce sarcină au la sfârșit prima și a treia?",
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
   "indiciu": "Fă calculele pe rând, pentru fiecare atingere.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>1</sub> = 12&nbsp;μC",
     "<i>q</i><sub>2</sub> = <i>q</i><sub>3</sub> = 0"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "Prima atingere: 12 : 2 = 6&nbsp;μC",
     "A doua atingere: 6 : 2 = 3&nbsp;μC"
    ],
    "r": "6&nbsp;μC; 3&nbsp;μC"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Patru bile identice au sarcinile de +7, −2, +3 și 0&nbsp;μC. Le atingem pe toate odată. Ce sarcină are fiecare?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 2
    }
   ],
   "indiciu": "Și bila neutră primește partea ei.",
   "rez": {
    "seDa": [
     "+7; −2; +3; 0&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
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
   "text": "Bila A are +10&nbsp;μC, iar bila B are −4&nbsp;μC. Sunt identice. Câți microcoulombi de electroni trec de pe B pe A când se ating?",
   "cer": [
    {
     "l": "q",
     "u": "μC",
     "v": 7
    }
   ],
   "indiciu": "Compară sarcina bilei A înainte și după contact.",
   "rez": {
    "seDa": [
     "<i>q</i><sub>A</sub> = +10&nbsp;μC",
     "<i>q</i><sub>B</sub> = −4&nbsp;μC"
    ],
    "si": [
     "lucrăm în μC"
    ],
    "pasi": [
     "După contact: (10 − 4) : 2 = 3&nbsp;μC",
     "Bila A a trecut de la +10 la +3, deci a primit electroni cu sarcina de 10 − 3 = 7&nbsp;μC."
    ],
    "r": "7&nbsp;μC"
   }
  }
 ]
};
})();
