/* Capitolul VI „Fenomene optice” (clasa a VI-a), după manualul din 2023. Text, întrebări și probleme originale. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini;
T["6-1"] = {
 "intro": "Lumina este felul în care aflăm cele mai multe lucruri despre lume. Astăzi afli de unde vine ea, de ce vedem corpurile care nu luminează și prin ce poate trece lumina.",
 "invata": [
  {
   "t": "mister",
   "id": "6-1",
   "q": "Intri noaptea într-o cameră fără nicio rază de lumină. Pe masă este un măr roșu. Ce vezi după ce ochii se obișnuiesc cu întunericul?",
   "opt": [
    "Mărul, dar gri",
    "Numai conturul mărului",
    "Nimic"
   ],
   "c": 2
  },
  {
   "t": "fig",
   "id": "foto-cinema61",
   "foto": "img/t61-cinema.webp",
   "alt": "Seara, oameni privesc un ecran mare alb în fața unui muzeu cu coloane; deasupra lor sunt ghirlande de becuri aprinse",
   "cap": "Cinematograf în aer liber (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 43.5,
     "y": 45.0,
     "t": "Ecranul",
     "d": "Este luminat de proiector. El doar împrăștie lumina primită, deci este un corp luminat.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.9,
     "y": 63.2,
     "t": "Cabina proiectorului",
     "d": "Aici se află sursa de lumină.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 28.3,
     "y": 23.1,
     "t": "Ghirlanda de becuri",
     "d": "Fiecare bec aprins este o sursă artificială de lumină.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 65.5,
     "y": 35.7,
     "t": "Muzeul",
     "d": "Se vede fiindcă pereții lui împrăștie lumina becurilor.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Lumina",
   "h": "<p><b>Lumina</b> este o formă de energie care acționează asupra ochiului și ne permite să vedem.</p><p><b>Văzul</b> este simțul prin care aflăm forma, culoarea, mărimea și mișcarea corpurilor. Partea fizicii care studiază lumina se numește <b>optică</b>, de la cuvântul grecesc pentru vedere.</p>"
  },
  {
   "t": "exp",
   "titlu": "Fără lumină nu vedem",
   "h": "<ol><li>Închide ochii și acoperă-i cu palmele. Ce vezi?</li><li>Deschide-i și privește o carte. Lumina de la lampă cade pe pagină, pagina o împrăștie, iar o parte ajunge în ochii tăi.</li><li>Stinge lampa seara. Cartea este tot acolo, dar n-o mai vezi.</li></ol>"
  },
  {
   "t": "def",
   "titlu": "Corpuri luminoase și corpuri luminate",
   "h": "<p><b>Corpurile luminoase</b> sau <b>sursele de lumină</b> produc și emit lumină: Soarele, un bec aprins, o flacără.</p><p><b>Corpurile luminate</b> împrăștie lumina primită de la surse: o carte, un copac, Luna, planetele.</p>"
  },
  {
   "t": "sim",
   "nume": "surse6"
  },
  {
   "t": "fig",
   "id": "foto-naturale61",
   "foto": "img/t61-naturale.webp",
   "alt": "Licurici care strălucesc deasupra ierbii, la marginea unei păduri, după apus; pe cer sunt stele",
   "cap": "Surse naturale de lumină (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 66.2,
     "y": 66.1,
     "t": "Licuriciul",
     "d": "Produce lumină rece: corpul lui aproape că nu se încălzește.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 68.5,
     "y": 18.3,
     "t": "Steaua",
     "d": "O sferă uriașă de gaz fierbinte, ca Soarele, dar foarte departe.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 48.9,
     "t": "Cerul după apus",
     "d": "Soarele nu se mai vede, dar luminează încă aerul de sus, iar aerul împrăștie lumina spre noi. De aceea întunericul vine treptat.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 17.9,
     "y": 42.3,
     "t": "Pădurea",
     "d": "Este un corp luminat. Primește puțină lumină, deci abia se vede.",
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
   "alt": "Pe o masă de lemn, în întuneric: o lumânare aprinsă, un bec LED, o lanternă și o lampă cu gaz",
   "cap": "Surse artificiale de lumină (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 17.6,
     "y": 43.7,
     "t": "Lumânarea",
     "d": "Flacăra dă lumină, dar mai ales căldură.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 38.5,
     "y": 51.6,
     "t": "Becul LED",
     "d": "Dă multă lumină și se încălzește puțin, deci consumă puțin.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 63.2,
     "y": 66.8,
     "t": "Lanterna",
     "d": "O oglindă din spatele becului îndreaptă lumina înainte.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 83.1,
     "y": 63.5,
     "t": "Lampa cu gaz",
     "d": "Așa își luminau casa străbunicii tăi.",
     "k": [
      "p3"
     ]
    },
    {
     "x": 47.6,
     "y": 88.0,
     "t": "Masa",
     "d": "Este un corp luminat.",
     "k": [
      "p4"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Surse naturale și surse artificiale",
   "h": "<ul><li><b>Naturale</b>: Soarele, stelele, fulgerul, aurora polară, lava, licuricii, unii pești de mare adâncime.</li><li><b>Artificiale</b>, create de om: becul, lanterna, lumânarea, ecranul telefonului, artificiile.</li></ul>"
  },
  {
   "t": "stop",
   "q": "Luna plină luminează drumul noaptea. Ce este ea?",
   "opt": [
    "o sursă naturală de lumină",
    "un corp luminat de Soare",
    "o sursă artificială"
   ],
   "c": 1,
   "ex": "Luna nu produce lumină. Ea împrăștie spre noi o parte din lumina Soarelui.",
   "indiciu": "De ce nu vedem mereu toată Luna?"
  },
  {
   "t": "fig",
   "id": "foto-corpuri61",
   "foto": "img/t61-corpuri.webp",
   "alt": "Trei plăci pătrate: sticlă clară, sticlă mată și lemn; mărul din spate se vede clar, încețoșat și deloc",
   "cap": "Același măr, trei materiale (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 9.7,
     "y": 33.1,
     "t": "Sticla clară",
     "d": "Corp transparent: mărul se vede clar.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.9,
     "y": 31.7,
     "t": "Sticla mată",
     "d": "Corp translucid: lumina trece, dar se împrăștie. Vezi culoarea, nu și detaliile.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 81.5,
     "y": 50.3,
     "t": "Lemnul",
     "d": "Corp opac: lumina nu trece. Mărul este în spate, dar nu-l vezi.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Transparent, translucid, opac",
   "h": "<ul><li><b>Corpuri transparente</b>: lumina trece și vezi clar prin ele (aerul, sticla, un strat subțire de apă).</li><li><b>Corpuri translucide</b>: lumina trece, dar nu deslușești ce este în spate (sticla mată, ceața, hârtia de calc).</li><li><b>Corpuri opace</b>: lumina nu trece (lemnul, metalul, betonul, cartonul).</li></ul>"
  },
  {
   "t": "sim",
   "nume": "straturi6"
  },
  {
   "t": "p",
   "h": "<b>Contează și grosimea.</b> O folie de plastic este aproape perfect transparentă. Douăzeci de folii suprapuse opresc însă multă lumină. Apa dintr-un pahar este transparentă, dar pe fundul oceanului este întuneric. Nicio substanță nu este perfect transparentă."
  },
  {
   "t": "sig",
   "titlu": "ai grijă de ochii tăi",
   "h": "<p>Nu privi niciodată direct spre Soare, nici prin ochelari de soare, nici prin binoclu: în câteva secunde îți poate arde retina, iar tu nu simți durere. Nu îndrepta laserul sau lanterna puternică spre ochii cuiva. Citește la lumină bună, care vine din partea opusă mâinii cu care scrii.</p>"
  },
  {
   "t": "stiai",
   "titlu": "vezi trecutul",
   "h": "<p>Lumina străbate circa 300 000 km într-o secundă, dar stelele sunt atât de departe, încât lumina lor călătorește ani sau chiar mii de ani. Când privești o stea, o vezi așa cum era demult.</p>"
  },
  {
   "t": "stiai",
   "titlu": "peștele cu lanternă",
   "h": "<p>În adâncul oceanului, unde lumina Soarelui nu ajunge, peștele-pescar are pe cap un fel de undiță cu vârful luminos. Peștii mici vin spre lumină și îi ajung drept în gură.</p>"
  },
  {
   "t": "stiai",
   "titlu": "Luna este mai închisă decât pare",
   "h": "<p>Luna împrăștie numai circa 12 din fiecare 100 de părți ale luminii primite, cam ca asfaltul uzat. Pare strălucitoare fiindcă o vedem pe cerul negru.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: ce material alegem</b> <table class=\"tab\"><tr><th>Unde</th><th>Materialul</th><th>De ce</th></tr><tr><td>fereastra clasei</td><td>transparent</td><td>intră lumina și vedem afară</td></tr><tr><td>fereastra de la baie</td><td>translucid</td><td>intră lumina, dar nu te vede nimeni</td></tr><tr><td>jaluzelele din dormitor</td><td>opac</td><td>dormi pe întuneric</td></tr><tr><td>abajurul lămpii</td><td>translucid</td><td>lumina este blândă și nu te orbește</td></tr><tr><td>ochelarii de soare</td><td>transparent, dar închis la culoare</td><td>lasă să treacă numai o parte din lumină</td></tr><tr><td>flaconul de medicamente</td><td>sticlă brună</td><td>oprește lumina care strică medicamentul</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: foi de hârtie de calc",
   "enunt": "O foaie de hârtie de calc lasă să treacă jumătate din lumină. Lampa trimite spre ea 80 de unități de lumină. Câte unități trec prin 3 foi suprapuse?",
   "seDa": [
    "80 de unități",
    "3 foi"
   ],
   "si": [
    "nu avem ce transforma"
   ],
   "pasi": [
    "după prima foaie: 80 : 2 = 40",
    "după a doua: 40 : 2 = 20",
    "după a treia: 20 : 2 = 10"
   ],
   "r": "10 unități"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: cât călătorește lumina Soarelui?",
   "enunt": "Soarele se află la 150&nbsp;000&nbsp;000&nbsp;km de Pământ. Lumina parcurge 300&nbsp;000&nbsp;km în fiecare secundă. În cât timp ajunge la noi?",
   "seDa": [
    "<i>l</i> = 150&nbsp;000&nbsp;000&nbsp;km",
    "300&nbsp;000&nbsp;km în fiecare secundă"
   ],
   "si": [
    "150&nbsp;000&nbsp;000&nbsp;000&nbsp;m",
    "300&nbsp;000&nbsp;000&nbsp;m"
   ],
   "pasi": [
    "<i>t</i> = 150&nbsp;000&nbsp;000 : 300&nbsp;000 = 500&nbsp;s",
    "500&nbsp;s = 8&nbsp;min 20&nbsp;s"
   ],
   "r": "500&nbsp;s, adică 8&nbsp;min 20&nbsp;s"
  },
  {
   "t": "acasa",
   "titlu": "detectivul de materiale",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o lanternă, o cameră întunecată, zece obiecte: folie, pahar, șervețel, carte, hârtie de copt, frunză…</p><ol><li>Pune obiectul între lanternă și perete.</li><li>Privește peretele: este luminat, slab luminat sau întunecat?</li><li>Trece obiectul într-un tabel cu trei coloane.</li></ol><p>Picură ulei pe o foaie de hârtie. Ce s-a schimbat? Câte șervețele trebuie să suprapui ca să nu mai treacă lumina?</p>"
  },
  {
   "t": "dezl",
   "id": "6-1",
   "opt": [
    "Mărul, dar gri",
    "Numai conturul mărului",
    "Nimic"
   ],
   "c": 2,
   "h": "Nu vezi <b>nimic</b>. Mărul nu produce lumină, iar fără o sursă nu are ce să împrăștie spre ochii tăi. Acasă vezi totuși ceva noaptea, fiindcă rămâne puțină lumină: de la stradă, de la Lună, de la un led."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p><b>Sursele</b> emit lumină, <b>corpurile luminate</b> o împrăștie.</p><p>Surse: <b>naturale</b> și <b>artificiale</b>.</p><p>Corpuri: <b>transparente</b>, <b>translucide</b>, <b>opace</b>. Contează și grosimea.</p>"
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
    "sursele de lumină",
    "Corpurile luminate",
    "Corpuri transparente",
    "Corpuri translucide",
    "Corpuri opace"
   ]
  },
  {
   "t": "insg",
   "id": "6-1",
   "nume": "Prietenul luminii"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "mult",
   "text": "Care dintre acestea sunt surse de lumină?",
   "opt": [
    "Soarele",
    "Luna",
    "licuriciul",
    "oglinda"
   ],
   "c": [
    0,
    2
   ],
   "ex": "Luna și oglinda trimit mai departe lumina primită."
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Potrivește materialul cu felul lui.",
   "st": [
    "sticla ferestrei",
    "ceața",
    "peretele de beton"
   ],
   "dr": [
    "opac",
    "transparent",
    "translucid"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Prin ceață trece lumina, dar nu vezi clar."
  },
  {
   "id": "q3",
   "tip": "comp",
   "text": "Corpurile care produc și emit lumină se numesc ___ de lumină.",
   "ex": "Li se mai spune corpuri luminoase.",
   "c": [
    "surse",
    "sursele"
   ]
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "În întuneric deplin putem vedea un perete alb.",
   "c": false,
   "ex": "Fals. Peretele nu emite lumină."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Când este ecranul televizorului o sursă de lumină?",
   "opt": [
    "întotdeauna",
    "când este pornit",
    "niciodată"
   ],
   "c": 1,
   "ex": "Oprit, el doar împrăștie lumina din cameră, deci este corp luminat."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "De ce este întuneric pe fundul oceanului, deși apa este transparentă?",
   "opt": [
    "stratul gros de apă oprește lumina",
    "acolo apa devine opacă de la sare",
    "lumina nu poate intra în apă"
   ],
   "c": 0,
   "ex": "Transparența depinde de grosimea stratului."
  },
  {
   "id": "q7",
   "tip": "unic",
   "text": "Ce material alegi pentru fereastra de la baie?",
   "opt": [
    "transparent",
    "translucid",
    "opac"
   ],
   "c": 1,
   "ex": "Lasă să intre lumina, dar nu se vede înăuntru."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Fulgerul este o sursă naturală de lumină.",
   "c": true,
   "ex": "Adevărat. Aerul foarte fierbinte strălucește."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "De ce nu este întuneric imediat după apus?",
   "opt": [
    "Pământul emite lumină",
    "Luna răsare imediat",
    "aerul de sus este încă luminat de Soare"
   ],
   "c": 2,
   "ex": "Aerul împrăștie lumina spre noi. Acesta este amurgul."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Cum poți privi Soarele fără pericol?",
   "opt": [
    "prin ochelari de soare",
    "nu îl privești direct",
    "prin binoclu"
   ],
   "c": 1,
   "ex": "Lumina lui poate arde retina, fără să simți durere."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "O folie lasă să treacă jumătate din lumină. Câte unități din 60 trec prin 2 folii suprapuse?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 15
    }
   ],
   "indiciu": "Împarte de două ori la 2.",
   "rez": {
    "seDa": [
     "60 de unități; 2 folii"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "Luna împrăștie 12 din fiecare 100 de unități de lumină. Câte unități împrăștie din 500?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 60
    }
   ],
   "indiciu": "De câte ori se cuprinde 100 în 500?",
   "rez": {
    "seDa": [
     "12 din 100"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "Lumina parcurge 300&nbsp;000&nbsp;km în fiecare secundă. Luna este la 384&nbsp;000&nbsp;km. În câte secunde ajunge lumina de la Lună la noi?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 1.28
    }
   ],
   "indiciu": "Împarte distanța la 300 000.",
   "rez": {
    "seDa": [
     "<i>l</i> = 384&nbsp;000&nbsp;km"
    ],
    "si": [
     "<i>l</i> = 384&nbsp;000&nbsp;000&nbsp;m"
    ],
    "pasi": [
     "<i>t</i> = 384&nbsp;000 : 300&nbsp;000 = 1,28&nbsp;s"
    ],
    "r": "1,28&nbsp;s"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Lumina ajunge de la Soare la Marte în 760&nbsp;s. Câte milioane de kilometri sunt de la Soare la Marte?",
   "cer": [
    {
     "l": "l",
     "u": "mil. km",
     "v": 228
    }
   ],
   "indiciu": "300 000 km = 0,3 milioane km.",
   "rez": {
    "seDa": [
     "<i>t</i> = 760&nbsp;s",
     "0,3&nbsp;mil.&nbsp;km în fiecare secundă"
    ],
    "si": [
     "datele de timp sunt în SI"
    ],
    "pasi": [
     "760 · 0,3 = 228"
    ],
    "r": "228 de milioane de kilometri"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Un geam de 4&nbsp;mm oprește 10 din fiecare 100 de unități de lumină. O fereastră are două astfel de geamuri. Câte unități din 100 trec prin ea?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 81
    }
   ],
   "indiciu": "Al doilea geam oprește 10 din 100 din lumina rămasă.",
   "rez": {
    "seDa": [
     "4&nbsp;mm; 2 geamuri"
    ],
    "si": [
     "4&nbsp;mm = 0,004&nbsp;m"
    ],
    "pasi": [
     "după primul geam: 100 − 10 = 90",
     "al doilea oprește 90 : 10 = 9",
     "90 − 9 = 81"
    ],
    "r": "81"
   }
  }
 ]
};
T["6-2"] = {
 "intro": "De ce nu poți vedea după colț? De ce umbra are forma corpului? Cum aliniezi un gard fără sfoară? La toate răspunde o singură regulă: lumina merge în linie dreaptă.",
 "invata": [
  {
   "t": "mister",
   "id": "6-2",
   "q": "Un elev merge noaptea pe marginea drumului, în haine albastre închise. Farurile luminează la 60 m. De la ce distanță îl observă șoferul?",
   "opt": [
    "De la circa 60 m",
    "De la circa 40 m",
    "De la mai puțin de 20 m"
   ],
   "c": 2
  },
  {
   "t": "fig",
   "id": "foto-raze62",
   "foto": "img/t62-raze.webp",
   "alt": "O pădure dimineața; printre coroane trec fâșii drepte de lumină care ajung pe o potecă",
   "cap": "Razele Soarelui în ceață (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 43.9,
     "y": 43.7,
     "t": "Fasciculul de lumină",
     "d": "Marginile lui sunt drepte: lumina merge în linie dreaptă.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 32.0,
     "y": 17.2,
     "t": "Golul dintre crengi",
     "d": "Pe aici trece lumina. Frunzele opresc restul.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 18.6,
     "y": 43.7,
     "t": "Ceața",
     "d": "Picăturile mici împrăștie lumina spre noi. Fără ele n-am vedea razele din lateral.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 46.1,
     "y": 74.1,
     "t": "Poteca luminată",
     "d": "Aici ajung razele. Restul rămâne în umbră.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Cum se răspândește lumina?</b> De la Soare, de la un bec sau de la o lumânare lumina pleacă în toate direcțiile. De la un proiector, un far sau o lanternă pleacă sub forma unei fâșii."
  },
  {
   "t": "exp",
   "titlu": "Cele trei cartoane",
   "h": "<ol><li>Fă câte o gaură mică în mijlocul a trei cartoane egale.</li><li>Așază-le în picioare, unul după altul, și pune o lanternă în spatele primului.</li><li>Privește prin ultimul: vezi lumina numai când găurile sunt pe aceeași dreaptă. Mută puțin cartonul din mijloc și lumina dispare.</li></ol>"
  },
  {
   "t": "sim",
   "nume": "cartoane6"
  },
  {
   "t": "def",
   "titlu": "Propagarea luminii",
   "h": "<p><b>Propagarea luminii</b> este trecerea ei prin toate punctele dintre sursă și receptor (ochi, ecran).</p><p>Într-un mediu <b>transparent și omogen</b> lumina se propagă <b>rectiliniu</b>, adică în linie dreaptă.</p><p><b>Omogen</b> înseamnă la fel în toate punctele, ca apa curată dintr-un pahar.</p>"
  },
  {
   "t": "fig",
   "id": "foto-laser62",
   "foto": "img/t62-laser.webp",
   "alt": "Într-un laborator întunecat, cu puțin fum: o rază verde subțire și, mai jos, fâșia largă a unei lanterne; pe perete sunt două pete",
   "cap": "Laserul și lanterna (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 41.7,
     "y": 33.1,
     "t": "Fasciculul laserului",
     "d": "Foarte îngust. Seamănă cel mai mult cu o rază de lumină.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 88.5,
     "y": 33.1,
     "t": "Pata mică",
     "d": "După câțiva metri este aproape la fel de mică.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 46.1,
     "y": 63.5,
     "t": "Fasciculul lanternei",
     "d": "Se lărgește: este un fascicul divergent.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 88.9,
     "y": 68.8,
     "t": "Pata mare",
     "d": "Cu cât peretele este mai departe, cu atât pata este mai mare și mai slabă.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Fasciculul și raza de lumină",
   "h": "<p><b>Fasciculul de lumină</b> este regiunea limitată a spațiului prin care se propagă lumina.</p><p><b>Raza de lumină</b> este un fascicul foarte îngust. O desenăm ca o dreaptă cu săgeată.</p><ul><li><b>paralel</b>: razele rămân la aceeași distanță (laserul, lumina stelelor);</li><li><b>divergent</b>: razele pleacă dintr-un punct și se depărtează (lanterna);</li><li><b>convergent</b>: razele se întâlnesc într-un punct (lumina după o lupă).</li></ul>"
  },
  {
   "t": "sim",
   "nume": "fascicule6"
  },
  {
   "t": "fig",
   "id": "foto-gard62",
   "foto": "img/t62-gard.webp",
   "alt": "Un fermier lângă primul stâlp al unui gard lung de lemn; stâlpii se văd unul în spatele celuilalt până în zare",
   "cap": "Un gard drept, fără sfoară (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 24.6,
     "y": 45.0,
     "t": "Primul stâlp",
     "d": "Pune ochiul lângă el și privește de-a lungul gardului.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 43.9,
     "y": 43.7,
     "t": "Al doilea stâlp",
     "d": "Dacă gardul este drept, îi acoperă pe toți ceilalți.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 64.4,
     "y": 29.8,
     "t": "Stâlpii îndepărtați",
     "d": "Un stâlp strâmb se vede imediat: iese din linie.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stop",
   "q": "De ce nu poți vedea un coleg aflat după colțul școlii?",
   "opt": [
    "lumina de la el merge drept și nu ocolește colțul",
    "lumina obosește pe drum",
    "peretele emite lumină"
   ],
   "c": 0,
   "ex": "Îl poți auzi, dar nu-l vezi. Ca să-l vezi, ai nevoie de o oglindă.",
   "indiciu": "Desenează drumul luminii de la coleg spre ochiul tău."
  },
  {
   "t": "fig",
   "id": "foto-drum62",
   "foto": "img/t62-drum.webp",
   "alt": "Un drum de țară noaptea, văzut din mașină; pe margine merg două persoane, una în haine închise și una cu vestă reflectorizantă",
   "cap": "Fii văzut noaptea! (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 63.1,
     "y": 45.0,
     "t": "Haine închise la culoare",
     "d": "Împrăștie puțină lumină. Șoferul le observă abia de la circa 18 m.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 70.7,
     "y": 56.9,
     "t": "Vesta reflectorizantă",
     "d": "Trimite lumina farurilor înapoi spre mașină. Se vede de la circa 200 m.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 41.7,
     "y": 58.2,
     "t": "Fasciculul farurilor",
     "d": "Faza scurtă luminează în jos, aproape. Faza lungă luminează departe, dar îi orbește pe cei din față.",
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
   "titlu": "pe drum, noaptea",
   "h": "<p>Poartă brățară, insignă sau vestă reflectorizantă, mai ales iarna, când se întunecă devreme. Dacă nu este trotuar, mergi pe partea stângă, cu fața spre mașini. La bicicletă aprinde farul alb în față și lumina roșie în spate. Că tu vezi mașina nu înseamnă că șoferul te vede pe tine!</p>"
  },
  {
   "t": "sig",
   "titlu": "laserul nu este jucărie",
   "h": "<p>Fasciculul lui rămâne îngust și puternic la zeci de metri. Nu-l îndrepta spre ochi, animale, mașini sau avioane: poate răni retina sau orbi un pilot.</p>"
  },
  {
   "t": "stiai",
   "titlu": "imagini printr-o gaură mică",
   "h": "<p>Dacă într-o cameră întunecată intră lumină printr-o gaură mică, pe peretele opus apare imaginea străzii, răsturnată! Razele merg drept: cele de sus ajung jos, iar cele de jos ajung sus. Așa a apărut ideea aparatului foto.</p>"
  },
  {
   "t": "stiai",
   "titlu": "razele care par să se deschidă",
   "h": "<p>Razele Soarelui dintre nori par un evantai. De fapt sunt aproape paralele! Par că se depărtează din același motiv pentru care șinele de tren par că se unesc în zare.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: unde folosim linia dreaptă a luminii</b> <table class=\"tab\"><tr><th>Cine</th><th>Cum o folosește</th></tr><tr><td>constructorul</td><td>nivela cu laser desenează pe perete o linie perfect dreaptă</td></tr><tr><td>tâmplarul</td><td>privește de-a lungul scândurii ca să vadă dacă este strâmbă</td></tr><tr><td>elevul</td><td>verifică rigla: privește de-a lungul marginii ei</td></tr><tr><td>inginerul de drumuri</td><td>aliniază jaloanele când proiectează o șosea</td></tr><tr><td>magazinul</td><td>ușa se deschide când întrerupi un fascicul de lumină</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: pata lanternei",
   "enunt": "Fasciculul unei lanterne are la ieșire diametrul de 4&nbsp;cm. La 1&nbsp;m, pata de pe perete are 14&nbsp;cm. Ce diametru are pata la 3&nbsp;m?",
   "seDa": [
    "la ieșire 4&nbsp;cm",
    "la 1&nbsp;m: 14&nbsp;cm"
   ],
   "si": [
    "4&nbsp;cm = 0,04&nbsp;m",
    "14&nbsp;cm = 0,14&nbsp;m"
   ],
   "pasi": [
    "Pe fiecare metru se lărgește cu 14 − 4 = 10&nbsp;cm.",
    "La 3&nbsp;m: 4 + 3 · 10 = 34&nbsp;cm."
   ],
   "r": "34&nbsp;cm = 0,34&nbsp;m"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: are timp să frâneze?",
   "enunt": "La 50&nbsp;km/h o mașină are nevoie de circa 28&nbsp;m ca să se oprească. Hainele albastre se văd de la 18&nbsp;m, cele galbene de la 37&nbsp;m. În care caz se oprește la timp și cu ce rezervă?",
   "seDa": [
    "oprirea: 28&nbsp;m",
    "18&nbsp;m; 37&nbsp;m"
   ],
   "si": [
    "datele sunt în SI"
   ],
   "pasi": [
    "albastru: 18 &lt; 28, îi lipsesc 28 − 18 = 10&nbsp;m",
    "galben: 37 &gt; 28, rezerva este 37 − 28 = 9&nbsp;m"
   ],
   "r": "numai în cazul hainelor galbene, cu 9&nbsp;m rezervă"
  },
  {
   "t": "acasa",
   "titlu": "camera obscură dintr-o cutie",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o cutie de pantofi, hârtie de calc, un ac, bandă adezivă. Decuparea o face un adult.</p><ol><li>Decupați o fereastră într-un capăt al cutiei și lipiți peste ea hârtia de calc.</li><li>Faceți cu acul o gaură mică în capătul opus.</li><li>Îndreaptă gaura spre o fereastră luminată, dar niciodată spre Soare. Acoperă-ți capul cu o haină și privește hârtia.</li></ol><p>Imaginea este răsturnată! Desenează două raze care explică de ce.</p>"
  },
  {
   "t": "dezl",
   "id": "6-2",
   "opt": [
    "De la circa 60 m",
    "De la circa 40 m",
    "De la mai puțin de 20 m"
   ],
   "c": 2,
   "h": "De la <b>mai puțin de 20 m</b>! Farurile ajung mai departe, dar hainele închise trimit înapoi foarte puțină lumină. La 50 km/h mașina are nevoie de circa 28 m ca să se oprească. Un element reflectorizant se vede de la circa 200 m și îți poate salva viața."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Într-un mediu transparent și omogen lumina se propagă <b>în linie dreaptă</b>.</p><p>Raza este un fascicul foarte îngust.</p><p>Fascicule: <b>paralele</b>, <b>divergente</b>, <b>convergente</b>.</p>"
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
    "Propagarea luminii",
    "Omogen",
    "Fasciculul de lumină",
    "Raza de lumină"
   ]
  },
  {
   "t": "insg",
   "id": "6-2",
   "nume": "Stăpânul razelor"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "Într-un mediu transparent și omogen lumina se propagă în linie ___ .",
   "ex": "Spunem că propagarea este rectilinie.",
   "c": [
    "dreaptă",
    "dreapta"
   ]
  },
  {
   "id": "q2",
   "tip": "pot",
   "text": "Potrivește fasciculul cu descrierea lui.",
   "st": [
    "paralel",
    "divergent",
    "convergent"
   ],
   "dr": [
    "razele se întâlnesc într-un punct",
    "razele rămân la aceeași distanță",
    "razele se depărtează"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Lanterna dă un fascicul divergent, laserul unul aproape paralel."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "Raza de lumină este un fascicul foarte larg.",
   "c": false,
   "ex": "Fals. Este un fascicul foarte îngust."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "Ce fel de fascicule ajung la noi de la stelele îndepărtate?",
   "opt": [
    "convergente",
    "paralele",
    "foarte divergente"
   ],
   "c": 1,
   "ex": "Steaua este atât de departe, încât razele ajung aproape paralele."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Cum verifici rapid dacă o riglă este dreaptă?",
   "opt": [
    "o cântărești",
    "privești de-a lungul marginii ei",
    "o pui în apă"
   ],
   "c": 1,
   "ex": "Lumina merge drept, deci orice curbură se vede."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "De ce se văd razele Soarelui în ceață?",
   "opt": [
    "picăturile împrăștie lumina spre ochii noștri",
    "ceața produce lumină",
    "în ceață lumina se oprește"
   ],
   "c": 0,
   "ex": "O rază care nu ajunge în ochi nu se vede."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Ce te ajută să fii văzut noaptea de șofer?",
   "opt": [
    "vesta reflectorizantă",
    "hainele negre",
    "brățara reflectorizantă",
    "lanterna aprinsă"
   ],
   "c": [
    0,
    2,
    3
   ],
   "ex": "Hainele negre aproape că nu împrăștie lumină."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Apa curată dintr-un pahar este un mediu omogen.",
   "c": true,
   "ex": "Adevărat. Este la fel în toate punctele."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Depărtezi lanterna de perete. Ce se întâmplă cu pata?",
   "opt": [
    "crește și devine mai slabă",
    "scade și devine mai puternică",
    "nu se schimbă"
   ],
   "c": 0,
   "ex": "Aceeași lumină se împarte pe o suprafață mai mare."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Privești printr-un inel ținut la 1 cm și apoi la 20 cm de ochi. Când vezi mai mult?",
   "opt": [
    "când este aproape",
    "când este departe",
    "la fel"
   ],
   "c": 0,
   "ex": "Razele care trec pe lângă marginile inelului se deschid mai larg când inelul este aproape."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Fasciculul unei lanterne se lărgește cu 12&nbsp;cm pe fiecare metru. Cu câți centimetri se lărgește pe 4&nbsp;m?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 48
    }
   ],
   "indiciu": "Înmulțește.",
   "rez": {
    "seDa": [
     "12&nbsp;cm; 4&nbsp;m"
    ],
    "si": [
     "12&nbsp;cm = 0,12&nbsp;m"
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
   "text": "Hainele roșii se văd noaptea de la 24&nbsp;m, iar vesta reflectorizantă de la 200&nbsp;m. Cu câți metri mai departe se vede vesta?",
   "cer": [
    {
     "l": "Δl",
     "u": "m",
     "v": 176
    }
   ],
   "indiciu": "Scade distanțele.",
   "rez": {
    "seDa": [
     "24&nbsp;m; 200&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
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
   "text": "O mașină parcurge 14,5&nbsp;m în fiecare secundă. Șoferul observă vesta de la 200&nbsp;m, iar hainele albe de la 55&nbsp;m. Cu câte secunde mai devreme observă vesta?",
   "cer": [
    {
     "l": "Δt",
     "u": "s",
     "v": 10
    }
   ],
   "indiciu": "Câți metri sunt între cele două locuri?",
   "rez": {
    "seDa": [
     "200&nbsp;m; 55&nbsp;m",
     "14,5&nbsp;m în fiecare secundă"
    ],
    "si": [
     "datele sunt în SI"
    ],
    "pasi": [
     "200 − 55 = 145&nbsp;m",
     "145 : 14,5 = 10&nbsp;s"
    ],
    "r": "10&nbsp;s"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "Un gard drept are 6 stâlpi, așezați la 2,5&nbsp;m unul de altul. Ce distanță este între primul și ultimul stâlp?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 12.5
    }
   ],
   "indiciu": "Câte intervale sunt între 6 stâlpi?",
   "rez": {
    "seDa": [
     "6 stâlpi; 2,5&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
    ],
    "pasi": [
     "6 − 1 = 5 intervale",
     "5 · 2,5 = 12,5&nbsp;m"
    ],
    "r": "12,5&nbsp;m"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Fasciculul unei lanterne are la ieșire diametrul de 5&nbsp;cm. La 2&nbsp;m, pata are 35&nbsp;cm. La ce distanță, în metri, pata are 80&nbsp;cm?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 5
    }
   ],
   "indiciu": "Află întâi cu cât se lărgește pe un metru.",
   "rez": {
    "seDa": [
     "5&nbsp;cm; 35&nbsp;cm; 80&nbsp;cm",
     "<i>l</i><sub>1</sub> = 2&nbsp;m"
    ],
    "si": [
     "0,05&nbsp;m; 0,35&nbsp;m; 0,8&nbsp;m"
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
 "intro": "Umbra te urmează peste tot, dar nu este un corp: este locul în care lumina nu ajunge. Astăzi afli de ce unele umbre au margini clare, iar altele nu, și cum poți citi ora cu ajutorul lor.",
 "invata": [
  {
   "t": "mister",
   "id": "6-3",
   "q": "La amiază, într-o zi de vară, umbra ta este scurtă. Cum este umbra la amiază, iarna?",
   "opt": [
    "La fel de scurtă",
    "Mult mai lungă",
    "Și mai scurtă"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-teatru63",
   "foto": "img/t63-teatru.webp",
   "alt": "Copii privesc un ecran de pânză luminat din spate, pe care se văd umbrele unui cerb și ale unui copac",
   "cap": "Teatrul de umbre (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 51.0,
     "y": 15.2,
     "t": "Sursa de lumină",
     "d": "Lampa se află în spatele pânzei.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.4,
     "y": 45.0,
     "t": "Umbra cerbului",
     "d": "Figurina de carton este opacă, deci oprește lumina.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 31.2,
     "y": 29.1,
     "t": "Pânza",
     "d": "Este translucidă: lumina trece și se împrăștie spre spectatori.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 67.0,
     "y": 33.1,
     "t": "Umbra copacului",
     "d": "Dacă artistul apropie figurina de lampă, umbra crește.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Umbra",
   "h": "<p><b>Umbra</b> este zona din spatele unui corp opac în care nu ajunge lumina directă a sursei.</p><p>Ca să apară, e nevoie de trei lucruri: o <b>sursă de lumină</b>, un <b>corp opac</b> și o <b>suprafață</b> pe care să se vadă.</p>"
  },
  {
   "t": "fig",
   "id": "foto-mar63",
   "foto": "img/t63-mar.webp",
   "alt": "În întuneric, o lanternă luminează un măr atârnat de fir; pe perete apare umbra lui, mai mare decât mărul",
   "cap": "Mărul și umbra lui (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 11.9,
     "y": 52.9,
     "t": "Lanterna",
     "d": "O sursă mică: umbra are margini clare.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 49.3,
     "y": 56.9,
     "t": "Mărul",
     "d": "Corpul opac. Partea dinspre lanternă este luminată.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 80.7,
     "y": 52.9,
     "t": "Umbra",
     "d": "Are forma mărului și este mai mare decât el, fiindcă razele se depărtează.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 93.8,
     "y": 43.7,
     "t": "Peretele luminat",
     "d": "Aici ajung razele care trec pe lângă măr.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "exp",
   "titlu": "Umbra care crește",
   "h": "<ol><li>Într-o cameră întunecată, ține mâna între lanternă și perete.</li><li>Apropie mâna de lanternă, apoi de perete. Când este umbra mai mare?</li><li>Pune acum o foaie albă în fața lanternei. Ce s-a întâmplat cu marginile umbrei?</li></ol>"
  },
  {
   "t": "sim",
   "nume": "umbra6"
  },
  {
   "t": "fig",
   "id": "foto-penumbra63",
   "foto": "img/t63-penumbra.webp",
   "alt": "Pe un perete se vede un cerc foarte întunecat, înconjurat de un inel gri; în față este o bilă pe un suport",
   "cap": "Umbră și penumbră (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 49.6,
     "t": "Umbra",
     "d": "Aici nu ajunge nicio rază de la lampă.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 65.8,
     "y": 49.6,
     "t": "Penumbra",
     "d": "Aici ajung raze numai de la o parte a lămpii.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 86.3,
     "y": 49.6,
     "t": "Zona luminată",
     "d": "De aici s-ar vedea toată lampa.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 36.5,
     "y": 79.4,
     "t": "Bila",
     "d": "Corpul opac.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Penumbra",
   "h": "<p><b>Penumbra</b> este zona luminată numai de o parte a sursei. Ea apare în jurul umbrei când sursa de lumină este <b>mare</b>.</p><p>Sursa mică dă o umbră cu margini clare. Sursa mare dă umbră și penumbră.</p><p>Umbra și penumbra dovedesc că lumina se propagă în linie dreaptă.</p>"
  },
  {
   "t": "def",
   "titlu": "De ce depinde umbra",
   "h": "<ul><li>de poziția sursei: umbra cade mereu în partea opusă ei;</li><li>de distanța dintre corp și sursă: mai aproape de sursă, umbră mai mare;</li><li>de distanța dintre corp și ecran: mai departe de ecran, umbră mai mare;</li><li>de mărimea sursei: sursa mare dă margini neclare.</li></ul>"
  },
  {
   "t": "stop",
   "q": "În sala de operație lămpile sunt foarte mari și au multe becuri. De ce?",
   "opt": [
    "ca să încălzească sala",
    "ca mâinile medicului să nu facă umbră",
    "ca să fie frumoase"
   ],
   "c": 1,
   "ex": "Lumina vine din multe direcții: dacă un bec este acoperit, celelalte luminează locul.",
   "indiciu": "Ce face o sursă mare cu umbra?"
  },
  {
   "t": "fig",
   "id": "foto-ceas63",
   "foto": "img/t63-ceas.webp",
   "alt": "Un cadran solar de piatră într-o grădină; o tijă de bronz în formă de triunghi își lasă umbra pe liniile gravate",
   "cap": "Ceasul solar (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 53.2,
     "y": 33.1,
     "t": "Gnomonul",
     "d": "Tija care face umbră. Este îndreptată spre nord.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 67.0,
     "y": 56.6,
     "t": "Umbra",
     "d": "Marginea ei arată ora.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 47.6,
     "y": 62.2,
     "t": "Liniile orelor",
     "d": "Umbra trece pe la fiecare, pe rând, de dimineața până seara.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Cel mai vechi ceas.</b> Dimineața Soarele este jos, la est, iar umbrele sunt lungi și îndreptate spre vest. La amiază este cel mai sus și umbrele sunt cele mai scurte. Seara sunt din nou lungi, spre est. Egiptenii foloseau acest „ceas” acum mai bine de 3000 de ani."
  },
  {
   "t": "sim",
   "nume": "ceas6"
  },
  {
   "t": "sig",
   "titlu": "umbra te apără, dar nu întotdeauna",
   "h": "<p>Vara, între orele 11 și 16, stai la umbră: Soarele este sus și poate arde pielea. Regula umbrei: dacă umbra ta este mai scurtă decât tine, ai nevoie de pălărie și de cremă de protecție. Nu te așeza în umbra unei mașini parcate sau a unui utilaj: șoferul nu te vede!</p>"
  },
  {
   "t": "stiai",
   "titlu": "Eratostene a măsurat Pământul cu o umbră",
   "h": "<p>Acum circa 2200 de ani, învățatul grec Eratostene a comparat umbrele de la amiază din două orașe egiptene. Din diferența lor a calculat cât este ocolul Pământului și a greșit foarte puțin!</p>"
  },
  {
   "t": "stiai",
   "titlu": "noaptea este o umbră",
   "h": "<p>Când se lasă seara, intri de fapt în umbra Pământului! Jumătatea dinspre Soare este luminată, iar cealaltă este în umbră. Pământul se rotește și te duce din zi în noapte.</p>"
  },
  {
   "t": "stiai",
   "titlu": "umbre colorate",
   "h": "<p>Dacă luminezi un corp cu două lanterne, una roșie și una verde, apar două umbre: una verde și una roșie! Fiecare umbră este luminată de cealaltă lanternă.</p>"
  },
  {
   "t": "p",
   "h": "<b>Din viața de zi cu zi: unde ne ajută umbrele</b> <table class=\"tab\"><tr><th>Unde</th><th>La ce folosește umbra</th></tr><tr><td>copacii din curtea școlii</td><td>la umbră asfaltul poate fi cu peste 10 °C mai rece</td></tr><tr><td>la radiografie</td><td>imaginea este o umbră: oasele opresc razele mai mult decât carnea</td></tr><tr><td>la birou</td><td>pune lampa în partea opusă mâinii cu care scrii, ca să nu-ți faci umbră</td></tr><tr><td>în grădină</td><td>plantele care iubesc umbra se pun la nord de casă</td></tr><tr><td>pe Lună</td><td>din lungimea umbrelor astronomii află înălțimea munților</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: cât de înalt este copacul?",
   "enunt": "Un băț de 1&nbsp;m, înfipt vertical, are umbra de 0,5&nbsp;m. În același moment umbra copacului este de 4&nbsp;m. Ce înălțime are copacul?",
   "seDa": [
    "bățul: 1&nbsp;m, umbra 0,5&nbsp;m",
    "umbra copacului: 4&nbsp;m"
   ],
   "si": [
    "datele sunt în SI"
   ],
   "pasi": [
    "Bățul este de 1 : 0,5 = 2 ori mai lung decât umbra lui.",
    "La fel și copacul: 2 · 4 = 8&nbsp;m."
   ],
   "r": "8&nbsp;m"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: umbra din teatru",
   "enunt": "O figurină de 20&nbsp;cm stă la 1&nbsp;m de lampă, iar ecranul la 3&nbsp;m de lampă. Ce înălțime are umbra?",
   "seDa": [
    "20&nbsp;cm",
    "1&nbsp;m; 3&nbsp;m"
   ],
   "si": [
    "20&nbsp;cm = 0,2&nbsp;m"
   ],
   "pasi": [
    "Ecranul este de 3 : 1 = 3 ori mai departe decât figurina.",
    "Umbra este de 3 ori mai mare: 3 · 20 = 60&nbsp;cm."
   ],
   "r": "60&nbsp;cm = 0,6&nbsp;m"
  },
  {
   "t": "acasa",
   "titlu": "ceasul solar din curte",
   "h": "<p class='nev'><b>Ai nevoie de:</b> un băț drept, un ghiveci cu pământ, o foaie mare de carton, creion, o zi senină.</p><ol><li>Înfige bățul în ghiveci și așază-l pe carton, într-un loc cu soare toată ziua.</li><li>La fiecare oră însemnează vârful umbrei și scrie ora.</li><li>A doua zi citește ora de pe carton, fără ceas.</li></ol><p>Când a fost umbra cea mai scurtă? Nu este exact la ora 12! Încearcă din nou peste o lună: semnele mai sunt bune?</p>"
  },
  {
   "t": "dezl",
   "id": "6-3",
   "opt": [
    "La fel de scurtă",
    "Mult mai lungă",
    "Și mai scurtă"
   ],
   "c": 1,
   "h": "Iarna umbra este <b>mult mai lungă</b>. Soarele urcă puțin deasupra orizontului, iar razele vin aproape culcate. La Chișinău, un copil de 1,5 m are la amiază o umbră de circa 0,7 m în iunie și de peste 4 m în decembrie."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p><b>Umbra</b>: aici nu ajunge lumina directă. <b>Penumbra</b>: aici ajunge numai o parte.</p><p>Sursă mică: margini clare. Sursă mare: umbră și penumbră.</p><p>Umbra corpurilor se schimbă în timpul zilei: așa merge <b>ceasul solar</b>.</p>"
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
    "Umbra",
    "Penumbra",
    "ceasul solar"
   ]
  },
  {
   "t": "insg",
   "id": "6-3",
   "nume": "Maestrul umbrelor"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "comp",
   "text": "Zona luminată numai de o parte a sursei se numește ___ .",
   "ex": "Apare în jurul umbrei când sursa este mare.",
   "c": [
    "penumbră",
    "penumbra"
   ]
  },
  {
   "id": "q2",
   "tip": "mult",
   "text": "Ce este necesar ca să apară o umbră pe perete?",
   "opt": [
    "o sursă de lumină",
    "un corp opac",
    "o oglindă",
    "peretele, ca ecran"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Oglinda nu este necesară."
  },
  {
   "id": "q3",
   "tip": "af",
   "text": "Umbra confirmă că lumina se propagă în linie dreaptă.",
   "c": true,
   "ex": "Adevărat. Dacă lumina ar ocoli corpul, n-ar exista umbră."
  },
  {
   "id": "q4",
   "tip": "unic",
   "text": "Apropii mâna de lanternă. Ce face umbra de pe perete?",
   "opt": [
    "crește",
    "scade",
    "dispare"
   ],
   "c": 0,
   "ex": "Mâna oprește o parte mai mare din fascicul."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "Când este umbra unui copac cea mai scurtă?",
   "opt": [
    "dimineața",
    "la amiază",
    "seara"
   ],
   "c": 1,
   "ex": "Atunci Soarele este cel mai sus."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "Dimineața Soarele este la est. Încotro este îndreptată umbra ta?",
   "opt": [
    "spre est",
    "spre vest",
    "spre sud"
   ],
   "c": 1,
   "ex": "Umbra cade în partea opusă sursei."
  },
  {
   "id": "q7",
   "tip": "pot",
   "text": "Potrivește sursa cu umbra pe care o dă.",
   "st": [
    "lanternă mică",
    "lampă mare și mată",
    "cer complet înnorat"
   ],
   "dr": [
    "aproape nicio umbră",
    "umbră cu margini clare",
    "umbră și penumbră"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Cerul înnorat luminează din toate părțile."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Un geam curat face o umbră la fel de întunecată ca o scândură.",
   "c": false,
   "ex": "Fals. Geamul este transparent: lumina trece prin el."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Ce este noaptea?",
   "opt": [
    "umbra Lunii",
    "umbra Pământului",
    "Soarele stins"
   ],
   "c": 1,
   "ex": "Partea opusă Soarelui se află în umbra Pământului."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "De ce nu poate fi folosit ceasul solar tot timpul?",
   "opt": [
    "fără Soare nu există umbră",
    "tija se tocește",
    "umbra se oprește la amiază"
   ],
   "c": 0,
   "ex": "Noaptea și pe cer înnorat ceasul solar nu merge."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "Un stâlp este de 3 ori mai înalt decât umbra lui. Umbra are 2&nbsp;m. Ce înălțime are stâlpul?",
   "cer": [
    {
     "l": "h",
     "u": "m",
     "v": 6
    }
   ],
   "indiciu": "Înmulțește umbra cu 3.",
   "rez": {
    "seDa": [
     "umbra: 2&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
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
   "text": "La ora 9 umbra unui băț avea 180&nbsp;cm, iar la ora 12 avea 70&nbsp;cm. Cu câți centimetri s-a scurtat?",
   "cer": [
    {
     "l": "Δl",
     "u": "cm",
     "v": 110
    }
   ],
   "indiciu": "Scade lungimile.",
   "rez": {
    "seDa": [
     "180&nbsp;cm; 70&nbsp;cm"
    ],
    "si": [
     "1,8&nbsp;m; 0,7&nbsp;m"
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
   "text": "Un elev de 1,5&nbsp;m are umbra de 1&nbsp;m. În același moment, umbra școlii este de 8&nbsp;m. Ce înălțime are școala?",
   "cer": [
    {
     "l": "h",
     "u": "m",
     "v": 12
    }
   ],
   "indiciu": "De câte ori este elevul mai înalt decât umbra lui?",
   "rez": {
    "seDa": [
     "1,5&nbsp;m; 1&nbsp;m; 8&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
    ],
    "pasi": [
     "1,5 : 1 = 1,5",
     "1,5 · 8 = 12&nbsp;m"
    ],
    "r": "12&nbsp;m"
   }
  },
  {
   "id": "p4",
   "nivel": 2,
   "text": "O figurină de 15&nbsp;cm este la 50&nbsp;cm de lampă, iar ecranul la 200&nbsp;cm de lampă. Ce înălțime are umbra?",
   "cer": [
    {
     "l": "h",
     "u": "cm",
     "v": 60
    }
   ],
   "indiciu": "De câte ori este ecranul mai departe decât figurina?",
   "rez": {
    "seDa": [
     "15&nbsp;cm; 50&nbsp;cm; 200&nbsp;cm"
    ],
    "si": [
     "0,15&nbsp;m; 0,5&nbsp;m; 2&nbsp;m"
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
   "text": "O figurină de 10&nbsp;cm trebuie să aibă o umbră de 50&nbsp;cm pe un ecran aflat la 3&nbsp;m de lampă. La ce distanță de lampă, în metri, o așezi?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 0.6
    }
   ],
   "indiciu": "Umbra este de 5 ori mai mare, deci ecranul este de 5 ori mai departe.",
   "rez": {
    "seDa": [
     "10&nbsp;cm; 50&nbsp;cm; 3&nbsp;m"
    ],
    "si": [
     "0,1&nbsp;m; 0,5&nbsp;m; 3&nbsp;m"
    ],
    "pasi": [
     "50 : 10 = 5",
     "3 : 5 = 0,6&nbsp;m"
    ],
    "r": "0,6&nbsp;m"
   }
  }
 ]
};
T["6-4"] = {
 "intro": "Ziua se întunecă, păsările tac, iar pe cer apar stelele. Oamenii se temeau de eclipse, dar ele sunt doar umbre uriașe. Astăzi afli cine pe cine umbrește și cum privești în siguranță.",
 "invata": [
  {
   "t": "mister",
   "id": "6-4",
   "q": "Soarele este de 400 de ori mai mare decât Luna. Cum poate Luna să-l acopere complet?",
   "opt": [
    "Luna crește în timpul eclipsei",
    "Soarele este și de circa 400 de ori mai departe",
    "Soarele se stinge pentru câteva minute"
   ],
   "c": 1
  },
  {
   "t": "fig",
   "id": "foto-soare64",
   "foto": "img/t64-soare.webp",
   "alt": "Un disc negru înconjurat de o lumină albă, pe un cer aproape întunecat; la orizont este o dungă portocalie, iar pe deal privesc oameni",
   "cap": "Eclipsă totală de Soare (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 50.0,
     "y": 33.1,
     "t": "Luna",
     "d": "Vedem partea ei neluminată. Ea acoperă complet Soarele.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 61.8,
     "y": 27.1,
     "t": "Coroana solară",
     "d": "Aerul fierbinte și rar din jurul Soarelui. Se vede numai în eclipsele totale.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 77.0,
     "y": 29.5,
     "t": "O planetă",
     "d": "Cerul se întunecă atât de mult, încât apar planetele și stelele strălucitoare.",
     "k": [
      "p2"
     ]
    },
    {
     "x": 74.4,
     "y": 66.8,
     "t": "Orizontul",
     "d": "Rămâne luminos: acolo se termină umbra Lunii.",
     "k": [
      "p3"
     ]
    }
   ]
  },
  {
   "t": "def",
   "titlu": "Eclipsa",
   "h": "<p><b>Eclipsa</b> este dispariția totală sau parțială, pentru scurt timp, a imaginii unui astru.</p><p>Ea are loc când <b>Soarele, Luna și Pământul se află pe aceeași dreaptă</b>, iar unul dintre ele intră în umbra altuia sau îl acoperă.</p>"
  },
  {
   "t": "def",
   "titlu": "Eclipsa de Soare și eclipsa de Lună",
   "h": "<ul><li><b>Eclipsa de Soare</b>: Luna este <b>între Soare și Pământ</b>, la Lună nouă. Umbra Lunii cade pe o zonă mică a Pământului.</li><li><b>Eclipsa de Lună</b>: Pământul este <b>între Soare și Lună</b>, la Lună plină. Luna intră în umbra Pământului și se vede din toată jumătatea în care este noapte.</li></ul>"
  },
  {
   "t": "sim",
   "nume": "eclipsa6"
  },
  {
   "t": "p",
   "h": "<b>De ce nu este eclipsă în fiecare lună?</b> Drumul Lunii este puțin înclinat față de drumul Pământului. De obicei Luna trece pe deasupra sau pe dedesubtul umbrei. Numai de câteva ori pe an cele trei corpuri ajung cu adevărat pe o dreaptă."
  },
  {
   "t": "def",
   "titlu": "Totală, parțială, inelară",
   "h": "<ul><li><b>Totală</b>: ești în <b>umbra</b> Lunii, iar discul Soarelui este complet acoperit. Durează cel mult 7,5 minute.</li><li><b>Parțială</b>: ești în <b>penumbra</b> Lunii și vezi o parte din Soare.</li><li><b>Inelară</b>: Luna este mai departe de Pământ și pare prea mică; în jurul ei rămâne un inel luminos.</li></ul>"
  },
  {
   "t": "sim",
   "nume": "discuri6"
  },
  {
   "t": "sig",
   "titlu": "cum privești eclipsa de Soare",
   "h": "<p>Nu privi niciodată Soarele cu ochiul liber, nici când este acoperit aproape complet: fâșia rămasă îți poate arde retina fără să simți durere. Folosește numai <b>ochelari speciali pentru eclipsă</b>, nezgâriați, cu marcajul ISO 12312-2, împreună cu un adult. Sticla afumată, ochelarii de soare, radiografiile și CD-urile <b>nu protejează</b>. Nu privi prin binoclu sau telescop, nici cu ochelarii pe ochi. Eclipsa de Lună o poți privi liniștit, cu ochiul liber.</p>"
  },
  {
   "t": "fig",
   "id": "foto-ochelari64",
   "foto": "img/t64-ochelari.webp",
   "alt": "O profesoară și mai mulți elevi, în curtea școlii, privesc cerul prin ochelari de carton cu folie argintie",
   "cap": "Ochelarii pentru eclipsă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 36.6,
     "y": 19.8,
     "t": "Folia specială",
     "d": "Lasă să treacă mai puțin de o zecime de miime din lumină. Prin ea nu vezi nimic altceva decât Soarele.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 47.6,
     "y": 58.2,
     "t": "Verifică folia",
     "d": "Dacă este zgâriată sau găurită, ochelarii se aruncă.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 67.3,
     "y": 25.1,
     "t": "Regula celor doi pași",
     "d": "Întâi pui ochelarii, apoi ridici capul. La sfârșit cobori privirea, apoi îi scoți.",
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
   "alt": "O Lună plină roșiatică pe cerul înstelat, deasupra acoperișurilor unui sat",
   "cap": "Eclipsă totală de Lună (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 57.4,
     "y": 34.7,
     "t": "Luna roșie",
     "d": "Este în umbra Pământului. Puțină lumină roșie, trecută prin aerul din jurul Pământului, ajunge totuși la ea.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 37.1,
     "y": 42.7,
     "t": "Stelele",
     "d": "Se văd mai bine decât la o Lună plină obișnuită, fiindcă cerul este mai întunecat.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 47.6,
     "y": 84.7,
     "t": "Satul",
     "d": "Pentru acest spectacol nu ai nevoie de ochelari speciali.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "stop",
   "q": "Un astronaut se află pe Lună în timpul unei eclipse totale de Lună. Ce vede?",
   "opt": [
    "Pământul acoperă Soarele",
    "Luna acoperă Pământul",
    "nimic neobișnuit"
   ],
   "c": 0,
   "ex": "Pentru el este eclipsă de Soare: Pământul negru, înconjurat de un inel roșu de aer luminat.",
   "indiciu": "Ce corp este la mijloc?"
  },
  {
   "t": "fig",
   "id": "foto-telescop64",
   "foto": "img/t64-telescop.webp",
   "alt": "O cupolă albă deschisă, pe un munte, noaptea; înăuntru se vede un telescop mare, iar deasupra Calea Lactee",
   "cap": "Observatorul astronomic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
   "pts": [
    {
     "x": 52.1,
     "y": 52.9,
     "t": "Telescopul",
     "d": "Adună lumina slabă a stelelor cu o oglindă mare.",
     "k": [
      "p0"
     ]
    },
    {
     "x": 42.0,
     "y": 52.9,
     "t": "Cupola",
     "d": "Se rotește, ca telescopul să poată privi în orice direcție.",
     "k": [
      "p1"
     ]
    },
    {
     "x": 65.5,
     "y": 33.1,
     "t": "Calea Lactee",
     "d": "Miliarde de stele, prea îndepărtate ca să le vedem una câte una.",
     "k": [
      "p2"
     ]
    }
   ]
  },
  {
   "t": "p",
   "h": "<b>Eclipse la noi acasă.</b> La Chișinău există un observator la Universitatea Tehnică. Pe 25 octombrie 2022, din Republica Moldova s-a văzut o eclipsă parțială de Soare. Următoarea eclipsă parțială bine vizibilă va fi pe <b>2 august 2027</b>, în jurul orei 12:30, când Luna va acoperi aproape 40 % din discul Soarelui. O eclipsă totală de Lună se va vedea în seara de <b>31 decembrie 2028</b>."
  },
  {
   "t": "stiai",
   "titlu": "o eclipsă a oprit un război",
   "h": "<p>Se povestește că în anul 585 î.Hr., în timpul unei bătălii dintre lidieni și mezi, ziua s-a făcut noapte. Soldații s-au speriat, au lăsat armele și au încheiat pace.</p>"
  },
  {
   "t": "stiai",
   "titlu": "umbra aleargă mai repede decât un avion",
   "h": "<p>Umbra Lunii trece pe Pământ cu peste 1700 km/h. În 1973, oamenii de știință au urmărit-o cu avionul supersonic Concorde și au stat în întuneric 74 de minute!</p>"
  },
  {
   "t": "stiai",
   "titlu": "eclipsele se repetă",
   "h": "<p>Astronomii din Antichitate au observat că eclipsele revin în aceeași ordine după 18 ani, 11 zile și 8 ore. Acest interval se numește <b>saros</b> și le permitea să le prevadă.</p>"
  },
  {
   "t": "p",
   "h": "<b>Compară cele două eclipse</b> <table class=\"tab\"><tr><th>Ce comparăm</th><th>Eclipsa de Soare</th><th>Eclipsa de Lună</th></tr><tr><td>la mijloc se află</td><td>Luna</td><td>Pământul</td></tr><tr><td>faza Lunii</td><td>Lună nouă</td><td>Lună plină</td></tr><tr><td>când o vedem</td><td>ziua</td><td>noaptea</td></tr><tr><td>de unde se vede</td><td>dintr-o zonă îngustă</td><td>din toată jumătatea în care este noapte</td></tr><tr><td>cât durează faza totală</td><td>cel mult 7,5 minute</td><td>până la circa 100 de minute</td></tr><tr><td>ai nevoie de ochelari speciali?</td><td>da, obligatoriu</td><td>nu</td></tr></table>"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: de ce par la fel de mari?",
   "enunt": "Diametrul Soarelui este de 1&nbsp;400&nbsp;000&nbsp;km, iar al Lunii de 3500&nbsp;km. Soarele este la 150&nbsp;000&nbsp;000&nbsp;km, iar Luna la 384&nbsp;000&nbsp;km. De câte ori este Soarele mai mare și de câte ori este mai departe?",
   "seDa": [
    "diametre: 1&nbsp;400&nbsp;000&nbsp;km; 3500&nbsp;km",
    "distanțe: 150&nbsp;000&nbsp;000&nbsp;km; 384&nbsp;000&nbsp;km"
   ],
   "si": [
    "comparăm în km"
   ],
   "pasi": [
    "1&nbsp;400&nbsp;000 : 3500 = 400",
    "150&nbsp;000&nbsp;000 : 384&nbsp;000 ≈ 390",
    "Numerele sunt aproape egale, deci discurile par la fel de mari."
   ],
   "r": "de 400 de ori mai mare și de circa 390 de ori mai departe"
  },
  {
   "t": "exemplu",
   "titlu": "Problemă rezolvată: cât ține eclipsa?",
   "enunt": "Pe 25 octombrie 2022, eclipsa parțială a început la Chișinău la ora 12:26 și s-a terminat la 14:51. Cât a durat? Exprimă în secunde.",
   "seDa": [
    "12:26; 14:51"
   ],
   "si": [
    "<i>t</i> = ? s"
   ],
   "pasi": [
    "de la 12:26 la 14:26 sunt 2 h; încă 25 min",
    "2 h 25 min = 120 + 25 = 145 min",
    "145 · 60 = 8700 s"
   ],
   "r": "145 min = 8700 s"
  },
  {
   "t": "acasa",
   "titlu": "eclipsa din camera ta",
   "h": "<p class='nev'><b>Ai nevoie de:</b> o lampă fără abajur (Soarele), un glob sau o minge mare (Pământul), o minge de ping-pong pe un băț (Luna).</p><ol><li>Într-o cameră întunecată, așază lampa și globul la 2 m unul de altul.</li><li>Plimbă „Luna” în jurul globului. Oprește-te când umbra ei cade pe glob.</li><li>Du-o în partea opusă, în umbra globului.</li></ol><p>Ce fel de eclipsă este în fiecare caz? Ridică puțin mingea: de ce nu mai este eclipsă? Nu privi direct în bec.</p>"
  },
  {
   "t": "dezl",
   "id": "6-4",
   "opt": [
    "Luna crește în timpul eclipsei",
    "Soarele este și de circa 400 de ori mai departe",
    "Soarele se stinge pentru câteva minute"
   ],
   "c": 1,
   "h": "Soarele este de 400 de ori mai mare, dar și de circa <b>400 de ori mai departe</b>. De aceea, pe cer, cele două discuri par la fel de mari! Este o coincidență norocoasă: niciun alt loc din Sistemul Solar nu are eclipse atât de potrivite."
  },
  {
   "t": "ret",
   "titlu": "Reține",
   "h": "<p>Eclipsa de <b>Soare</b>: Soare – <b>Lună</b> – Pământ. Ziua, la Lună nouă.</p><p>Eclipsa de <b>Lună</b>: Soare – <b>Pământ</b> – Lună. Noaptea, la Lună plină.</p><p>Eclipsele se explică prin propagarea rectilinie a luminii. Soarele se privește <b>numai</b> prin ochelari speciali.</p>"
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
    "Eclipsa de Soare",
    "Eclipsa de Lună",
    "Totală",
    "Parțială",
    "Inelară"
   ]
  },
  {
   "t": "insg",
   "id": "6-4",
   "nume": "Astronom începător"
  }
 ],
 "intrebari": [
  {
   "id": "q1",
   "tip": "unic",
   "text": "În ce ordine stau corpurile la eclipsa de Soare?",
   "opt": [
    "Soare – Pământ – Lună",
    "Soare – Lună – Pământ",
    "Lună – Soare – Pământ"
   ],
   "c": 1,
   "ex": "Luna acoperă Soarele, deci este la mijloc."
  },
  {
   "id": "q2",
   "tip": "comp",
   "text": "Eclipsa de Lună are loc la Lună ___ .",
   "ex": "Atunci Pământul este între Soare și Lună.",
   "c": [
    "plină",
    "plina"
   ]
  },
  {
   "id": "q3",
   "tip": "pot",
   "text": "Potrivește eclipsa de Soare cu ce se vede.",
   "st": [
    "totală",
    "parțială",
    "inelară"
   ],
   "dr": [
    "un inel luminos",
    "coroana solară",
    "un Soare „mușcat”"
   ],
   "c": [
    1,
    2,
    0
   ],
   "ex": "Inelul apare când Luna este mai departe de Pământ."
  },
  {
   "id": "q4",
   "tip": "af",
   "text": "O sticlă afumată este o protecție bună pentru privit eclipsa de Soare.",
   "c": false,
   "ex": "Fals. Nu oprește toate razele periculoase. Folosește numai ochelari speciali, cu marcajul ISO 12312-2."
  },
  {
   "id": "q5",
   "tip": "unic",
   "text": "De ce nu are loc o eclipsă în fiecare lună?",
   "opt": [
    "Luna se oprește uneori",
    "drumul Lunii este înclinat",
    "norii o ascund"
   ],
   "c": 1,
   "ex": "De obicei Luna trece pe deasupra sau pe dedesubtul umbrei."
  },
  {
   "id": "q6",
   "tip": "unic",
   "text": "De ce este Luna roșiatică în eclipsa totală de Lună?",
   "opt": [
    "se încălzește",
    "ajunge la ea lumina roșie trecută prin aerul Pământului",
    "emite lumină roșie"
   ],
   "c": 1,
   "ex": "Este lumina tuturor răsăriturilor și apusurilor de pe Pământ."
  },
  {
   "id": "q7",
   "tip": "mult",
   "text": "Ce este adevărat despre eclipsa de Lună?",
   "opt": [
    "se vede noaptea",
    "se poate privi cu ochiul liber",
    "se vede numai dintr-o zonă foarte îngustă",
    "Luna intră în umbra Pământului"
   ],
   "c": [
    0,
    1,
    3
   ],
   "ex": "Se vede din toată jumătatea Pământului în care este noapte."
  },
  {
   "id": "q8",
   "tip": "af",
   "text": "Un om aflat în penumbra Lunii vede o eclipsă parțială de Soare.",
   "c": true,
   "ex": "Adevărat. El vede o parte din discul Soarelui."
  },
  {
   "id": "q9",
   "tip": "unic",
   "text": "Ce dovedesc eclipsele despre lumină?",
   "opt": [
    "că se propagă în linie dreaptă",
    "că ocolește corpurile mari",
    "că este produsă de Lună"
   ],
   "c": 0,
   "ex": "De aceea corpurile cerești au umbre."
  },
  {
   "id": "q10",
   "tip": "unic",
   "text": "Ce faci dacă folia ochelarilor pentru eclipsă este zgâriată?",
   "opt": [
    "îi folosesc puțin timp",
    "îi arunc și nu privesc fără protecție",
    "pun peste ei ochelari de soare"
   ],
   "c": 1,
   "ex": "Prin zgârietură poate trece destulă lumină ca să rănească retina."
  }
 ],
 "probleme": [
  {
   "id": "p1",
   "nivel": 1,
   "text": "O eclipsă totală de Lună a durat 100 de minute, iar una totală de Soare 5 minute. De câte ori a durat mai mult cea de Lună?",
   "cer": [
    {
     "l": "N",
     "u": "",
     "v": 20
    }
   ],
   "indiciu": "Împarte.",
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
   "text": "Cea mai lungă eclipsă totală de Soare din secolul XXI, pe 22 iulie 2009, a durat 6&nbsp;min 39&nbsp;s. Câte secunde înseamnă?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 399
    }
   ],
   "indiciu": "Un minut are 60 s.",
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
   "text": "Un saros are 18 ani (și 11 zile). În ce an se repetă eclipsa din august 2027?",
   "cer": [
    {
     "l": "anul",
     "u": "",
     "v": 2045
    }
   ],
   "indiciu": "Adună 18 ani.",
   "rez": {
    "seDa": [
     "august 2027; 18 ani"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "Într-un model, Pământul este o bilă cu diametrul de 12&nbsp;cm. Luna adevărată este de 4 ori mai mică, iar distanța până la ea este cât 30 de diametre ale Pământului. La câți metri de „Pământ” așezi „Luna”?",
   "cer": [
    {
     "l": "l",
     "u": "m",
     "v": 3.6
    }
   ],
   "indiciu": "Calculează în centimetri, apoi transformă.",
   "rez": {
    "seDa": [
     "12&nbsp;cm; 30"
    ],
    "si": [
     "12&nbsp;cm = 0,12&nbsp;m"
    ],
    "pasi": [
     "30 · 0,12 = 3,6&nbsp;m"
    ],
    "r": "3,6&nbsp;m"
   }
  },
  {
   "id": "p5",
   "nivel": 3,
   "text": "Umbra Lunii trece peste o țară cu 0,7&nbsp;km în fiecare secundă și are lățimea de 140&nbsp;km. Câte secunde durează întunericul într-un oraș peste care trece mijlocul umbrei?",
   "cer": [
    {
     "l": "t",
     "u": "s",
     "v": 200
    }
   ],
   "indiciu": "Umbra trebuie să treacă toată peste oraș.",
   "rez": {
    "seDa": [
     "<i>l</i> = 140&nbsp;km",
     "0,7&nbsp;km în fiecare secundă"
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
 "titlu": "Recapitulare: Fenomene optice",
 "sinteza": "<div class='sinteza'><div class='rd'><a class='nd c' href='#tema-6-1'><b>LUMINA</b><span>formă de energie pe care o simte ochiul</span></a><i class='sg'>vine de la</i><a class='nd b' href='#tema-6-1'><b>SURSE NATURALE</b><span>Soarele, stelele, fulgerul, licuricii</span></a><a class='nd b' href='#tema-6-1'><b>SURSE ARTIFICIALE</b><span>becul, lanterna, lumânarea</span></a></div><div class='rd'><a class='nd a' href='#tema-6-1'><b>CORPURI LUMINATE</b><span>împrăștie lumina primită</span></a><i class='sg'>pot fi</i><a class='nd d' href='#tema-6-1'><b>TRANSPARENTE</b><span>vezi clar prin ele</span></a><a class='nd d' href='#tema-6-1'><b>TRANSLUCIDE</b><span>trece lumina, dar vezi neclar</span></a><a class='nd d' href='#tema-6-1'><b>OPACE</b><span>lumina nu trece</span></a></div><div class='rd'><a class='nd e' href='#tema-6-2'><b>ÎN LINIE DREAPTĂ</b><span>într-un mediu transparent și omogen</span></a><i class='sg'>în fascicule</i><a class='nd e' href='#tema-6-2'><b>PARALELE</b><span>laserul, lumina stelelor</span></a><a class='nd e' href='#tema-6-2'><b>DIVERGENTE</b><span>lanterna</span></a><a class='nd e' href='#tema-6-2'><b>CONVERGENTE</b><span>lumina după o lupă</span></a></div><div class='rd'><a class='nd a' href='#tema-6-3'><b>UMBRA ȘI PENUMBRA</b><span>în spatele corpului opac</span></a><i class='sg'>explică</i><a class='nd c' href='#tema-6-4'><b>ECLIPSA DE SOARE</b><span>Soare – Lună – Pământ</span></a><a class='nd c' href='#tema-6-4'><b>ECLIPSA DE LUNĂ</b><span>Soare – Pământ – Lună</span></a></div></div>",
 "reflectie": true,
 "cartonase": [
  [
   "Sursă de lumină",
   "Corp care produce și emite lumină. Poate fi naturală sau artificială."
  ],
  [
   "Corp luminat",
   "Împrăștie lumina primită de la o sursă: cartea, Luna."
  ],
  [
   "Corp transparent",
   "Lumina trece și vezi clar prin el: aerul, sticla."
  ],
  [
   "Corp translucid",
   "Lumina trece, dar nu deslușești ce este în spate: sticla mată, ceața."
  ],
  [
   "Corp opac",
   "Lumina nu trece: lemnul, metalul."
  ],
  [
   "Propagarea rectilinie",
   "Într-un mediu transparent și omogen lumina merge în linie dreaptă."
  ],
  [
   "Raza de lumină",
   "Un fascicul de lumină foarte îngust. Se desenează ca o dreaptă cu săgeată."
  ],
  [
   "Fascicule de lumină",
   "Paralele, divergente și convergente."
  ],
  [
   "Umbra",
   "Zona în care nu ajunge lumina directă a sursei."
  ],
  [
   "Penumbra",
   "Zona luminată numai de o parte a sursei. Apare la surse mari."
  ],
  [
   "Eclipsa de Soare",
   "Luna este între Soare și Pământ, la Lună nouă."
  ],
  [
   "Eclipsa de Lună",
   "Pământul este între Soare și Lună, la Lună plină."
  ]
 ],
 "formule": [
  [
   "Mărimea umbrei unui corp luminat de o sursă mică",
   "umbra = corpul · <span class=\"fr\"><i>distanța sursă–ecran</i><i>distanța sursă–corp</i></span>",
   "m"
  ],
  [
   "Înălțimea unui corp aflat cu ajutorul umbrei",
   "<i>h</i> = umbra corpului · <span class=\"fr\"><i>bățul</i><i>umbra bățului</i></span>",
   "m"
  ],
  [
   "Distanța parcursă de lumină într-o secundă",
   "300&nbsp;000&nbsp;km",
   ""
  ]
 ],
 "obiective": [
  "Pot deosebi sursele de lumină de corpurile luminate.",
  "Pot da exemple de corpuri transparente, translucide și opace.",
  "Pot arăta printr-un experiment că lumina merge drept.",
  "Pot recunoaște fasciculele paralele, divergente și convergente.",
  "Pot desena umbra unui corp cu ajutorul razelor.",
  "Pot explica umbra și penumbra.",
  "Pot afla înălțimea unui copac după umbra lui.",
  "Pot descrie eclipsa de Soare și eclipsa de Lună.",
  "Știu cum îmi protejez ochii și cum mă fac văzut noaptea pe drum."
 ],
 "exemple": [
  {
   "niv": "usor",
   "text": "Printre acestea alege sursele de lumină: Soarele, oglinda, licuriciul, Luna, becul aprins.",
   "rez": {
    "seDa": [
     "5 corpuri"
    ],
    "si": [
     "nu avem ce transforma"
    ],
    "pasi": [
     "Oglinda și Luna trimit mai departe lumina primită."
    ],
    "r": "Soarele, licuriciul, becul aprins"
   }
  },
  {
   "niv": "usor",
   "text": "O folie oprește 1/4 din lumină. Câte unități din 200 trec?",
   "rez": {
    "seDa": [
     "200 de unități"
    ],
    "si": [
     "nu avem ce transforma"
    ],
    "pasi": [
     "200 : 4 = 50",
     "200 − 50 = 150"
    ],
    "r": "150 de unități"
   }
  },
  {
   "niv": "mediu",
   "text": "Un băț de 1&nbsp;m are umbra de 0,8&nbsp;m. Umbra unui bloc este de 16&nbsp;m. Ce înălțime are blocul?",
   "rez": {
    "seDa": [
     "1&nbsp;m; 0,8&nbsp;m; 16&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
    ],
    "pasi": [
     "1 : 0,8 = 1,25",
     "1,25 · 16 = 20&nbsp;m"
    ],
    "r": "20&nbsp;m"
   }
  },
  {
   "niv": "mediu",
   "text": "O minge de 10&nbsp;cm se află la 40&nbsp;cm de un bec mic, iar peretele la 160&nbsp;cm de bec. Ce diametru are umbra?",
   "rez": {
    "seDa": [
     "10&nbsp;cm; 40&nbsp;cm; 160&nbsp;cm"
    ],
    "si": [
     "0,1&nbsp;m; 0,4&nbsp;m; 1,6&nbsp;m"
    ],
    "pasi": [
     "160 : 40 = 4",
     "4 · 10 = 40&nbsp;cm"
    ],
    "r": "40&nbsp;cm = 0,4&nbsp;m"
   }
  },
  {
   "niv": "avansat",
   "text": "Lumina parcurge 300&nbsp;000&nbsp;km pe secundă. Un semnal luminos trimis spre Lună se întoarce după 2,56&nbsp;s. La ce distanță este Luna?",
   "rez": {
    "seDa": [
     "<i>t</i> = 2,56&nbsp;s",
     "300&nbsp;000&nbsp;km pe secundă"
    ],
    "si": [
     "300&nbsp;000&nbsp;000&nbsp;m"
    ],
    "pasi": [
     "numai dus: 2,56 : 2 = 1,28&nbsp;s",
     "300&nbsp;000 · 1,28 = 384&nbsp;000&nbsp;km"
    ],
    "r": "384&nbsp;000&nbsp;km"
   }
  }
 ]
};
P["c6-evaluare"] = {
 "tip": "evaluare",
 "cap": "c6",
 "titlu": "Evaluare: Fenomene optice",
 "timp": 45,
 "itemi": [
  {
   "id": "e1",
   "pct": 3,
   "tip": "multicomp",
   "text": "Completează propozițiile, astfel încât să fie adevărate.",
   "rand": [
    {
     "text": "Un fascicul de lumină foarte îngust se numește ___ de lumină.",
     "c": [
      "rază",
      "raza"
     ]
    },
    {
     "text": "Zona în care nu ajunge lumina directă a sursei se numește ___ .",
     "c": [
      "umbră",
      "umbra"
     ]
    },
    {
     "text": "La eclipsa de Soare, între Soare și Pământ se află ___ .",
     "c": [
      "Luna",
      "luna"
     ]
    }
   ]
  },
  {
   "id": "e2",
   "pct": 4,
   "tip": "pot",
   "text": "Potrivește fiecare corp cu descrierea lui.",
   "st": [
    "steaua",
    "flacăra de la aragaz",
    "Luna",
    "ceața"
   ],
   "dr": [
    "corp luminat",
    "mediu translucid",
    "sursă naturală de lumină",
    "sursă artificială de lumină",
    "corp perfect transparent"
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
   "text": "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
   "rand": [
    {
     "text": "Toate corpurile care produc lumină sunt surse naturale de lumină.",
     "c": false
    },
    {
     "text": "Corpurile care nu lasă să treacă lumina se numesc transparente.",
     "c": false
    },
    {
     "text": "Penumbra apare când sursa de lumină este mare.",
     "c": true
    },
    {
     "text": "Eclipsa de Lună are loc la Lună plină.",
     "c": true
    }
   ]
  },
  {
   "id": "e4",
   "pct": 3,
   "tip": "prob",
   "text": "O foaie translucidă lasă să treacă jumătate din lumină. Câte unități din 160 trec prin 3 foi suprapuse?",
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
     "160 de unități; 3 foi"
    ],
    "si": [
     "nu avem ce transforma"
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
   "text": "O figurină de 12&nbsp;cm stă la 60&nbsp;cm de o lampă mică, iar ecranul la 180&nbsp;cm de lampă. De câte ori este umbra mai mare decât figurina și ce înălțime are?",
   "cer": [
    {
     "l": "de câte ori",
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
     "0,12&nbsp;m; 0,6&nbsp;m; 1,8&nbsp;m"
    ],
    "pasi": [
     "180 : 60 = 3",
     "3 · 12 = 36&nbsp;cm"
    ],
    "r": "de 3 ori; 36&nbsp;cm"
   }
  },
  {
   "id": "e6",
   "pct": 4,
   "tip": "prob",
   "text": "Un băț vertical de 1&nbsp;m are umbra de 0,4&nbsp;m. În același moment umbra unui copac este de 3&nbsp;m. Ce înălțime are copacul?",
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
     "1&nbsp;m; 0,4&nbsp;m; 3&nbsp;m"
    ],
    "si": [
     "datele sunt în SI"
    ],
    "pasi": [
     "1 : 0,4 = 2,5",
     "2,5 · 3 = 7,5&nbsp;m"
    ],
    "r": "7,5&nbsp;m"
   }
  },
  {
   "id": "e7",
   "pct": 3,
   "tip": "prob",
   "text": "O eclipsă parțială a început la ora 11:32 și s-a terminat la 13:37. Câte minute a durat? Câte secunde?",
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
