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
})();
