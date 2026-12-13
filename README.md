# Manuale interactive de fizică

Site static (HTML, CSS, JavaScript), fără server și fără conturi. Progresul elevului se păstrează în browser (localStorage).

## Structura
- `index.html` – pagina de start: alegerea manualului (clasele VI–XII)
- `img/` – faviconul
- `cl8/` – manualul clasei a VIII-a
  - `cl8/assets/style.css` – aspectul (folosit și de pagina de start)
  - `cl8/assets/app.js` – navigarea, verificarea răspunsurilor, progresul, regimul profesor
  - `cl8/assets/interactiv.js` – formulele, figurile și întrebările din text
  - `cl8/assets/sims.js` – simulările și laboratoarele virtuale
  - `cl8/continut/cuprins.js` – cuprinsul (capitole și teme)
  - `cl8/continut/cap1.js` – conținutul Capitolului I

Capitolele următoare se adaugă ca fișiere noi `cl8/continut/cap2.js` etc. Un manual nou pentru altă clasă se pune în folderul `clN/` și se activează în lista `MANUALE` din `index.html`.

## Adresa site-ului
https://sergiugod.github.io/manualefizica/ (pagina de start)
https://sergiugod.github.io/manualefizica/cl8/ (clasa a VIII-a)

Publicarea: Settings → Pages → Source: „Deploy from a branch”, Branch: `main`, folderul `/ (root)` → Save.

## Inserare în Google Sites
Insert → Embed → By URL → lipește adresa de pe GitHub Pages.

## Regim profesor
Butonul „Regim profesor” (cu PIN) arată răspunsurile și rezolvările, fără să înregistreze progres. PIN-ul se schimbă în `cl8/continut/cuprins.js` (câmpul `pin`).
