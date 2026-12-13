# Fizică · clasa a VIII-a · Manual interactiv

Site static (HTML, CSS, JavaScript), fără server și fără conturi. Progresul elevului se păstrează în browser (localStorage).

## Structura
- `index.html` – pagina site-ului
- `assets/style.css` – aspectul
- `assets/app.js` – navigarea, verificarea răspunsurilor, progresul, regimul profesor
- `assets/sims.js` – simulările și laboratoarele virtuale
- `continut/cuprins.js` – cuprinsul (capitole și teme)
- `continut/cap1.js` – conținutul Capitolului I (teme, întrebări, probleme, evaluare)

Capitolele următoare se adaugă ca fișiere noi `continut/cap2.js` etc. și se trec în `index.html`.

## Adresa site-ului
https://sergiugod.github.io/manualefizica/

Publicarea: Settings → Pages → Source: „Deploy from a branch”, Branch: `main`, folderul `/ (root)` → Save.

## Inserare în Google Sites
Insert → Embed → By URL → lipește adresa de pe GitHub Pages.

## Regim profesor
Butonul „Regim profesor” (cu PIN) arată răspunsurile și rezolvările, fără să înregistreze progres. PIN-ul se schimbă în `continut/cuprins.js` (câmpul `pin`).
