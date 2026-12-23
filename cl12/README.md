# Fizică · clasa a XII-a · Manual interactiv

Site static (HTML, CSS, JavaScript), fără server și fără conturi. Progresul elevului se păstrează în browser (localStorage, cheia `fiz12-progres-v1`). Se publică în depozitul `manualefizica`, în folderul `cl12/`.

## Structura
- `index.html` – pagina site-ului
- `assets/style.css` – aspectul (temă luminoasă și întunecată)
- `assets/app.js` – navigarea, verificarea răspunsurilor, testul, exersarea, progresul, regimul profesor
- `assets/interactiv.js` – casetele cu formule, mărimile fizice și figurile
- `assets/sims.js` – simulările
- `assets/i18n.js`, `assets/i18n-ru.js`, `assets/i18n-en.js` – limbile (română de bază, rusă, engleză)
- `continut/cuprins.js` – cuprinsul (capitole și teme)
- `continut/cap1.js` – Capitolul 1 „Electromagnetismul” (teme, întrebări, probleme, rezumat, evaluări pe profiluri, lucrarea pe FizicaLab)
- `continut/resurse.js` – lecții video, PhET și jocuri
- `continut/ru/`, `continut/en/` – același conținut, tradus

Capitolele următoare se adaugă ca fișiere noi `continut/capN.js` (și în `ru/`, `en/`) și se trec în `index.html`.

## Regim profesor
Butonul „Regim profesor” arată răspunsurile și rezolvările, fără să înregistreze progres. PIN-ul se stabilește în `continut/cuprins.js` (câmpul `pin`).
