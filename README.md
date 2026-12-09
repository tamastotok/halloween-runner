# Halloween Runner

Böngészőben futó 2.5D „végtelen futós” játék Three.js-sel. Egy lebegő boszorkányt irányítasz, aki 3 sáv között vált: cukorkákat gyűjt, és kerüli a szörnyeket. A pálya idővel egyre gyorsabb.

## Irányítás

| Billentyű | Funkció            |
| --------- | ------------------ |
| W / ↑     | sáv hátrafelé      |
| S / ↓     | sáv előre          |
| Space     | szünet / folytatás |

## Szabályok

- 🍬 Cukorka: +1 pont
- 💀 Ellenség (múmia, csontváz, zombi): −1 élet
- 🐱 Varázsmacska: pajzs, amely a következő ütközést elnyeli
- 0 életnél vége a játéknak

## Futtatás

Szükséges: [Node.js](https://nodejs.org/)

```bash
npm install
npm run dev
```

Ezután nyisd meg a terminálban kiírt címet (alapból http://localhost:5173).

Éles build: `npm run build`, kipróbálás: `npm run preview`.

## Felépítés

```
index.html            vászon, HUD és menük
public/assets/models  3D-modellek (.glb)
src/
  main.js             belépési pont, játékállapot, játékciklus
  config.js           minden beállítás (sebesség, életek, sávok, színek)
  loader.js           modellek betöltése
  player.js           a boszorkány
  environment.js      fények, talaj, kerítés
  sky.js              csillagok és hold
  mist.js             talajköd
  shield.js           varázsmacska és pajzs
  hud.js / menu.js    kijelző és menük
  spawners/           ellenségek és cukorkák
```

A játék beállításai (pl. életek száma, sebesség) a `src/config.js` fájlban módosíthatók.

## Technológia

- [Three.js](https://threejs.org/) 0.187
- [Vite](https://vite.dev/) 8

## Linkek

Hostolt verzió:  
[Halloween-Runner](https://halloween-runner-f0c9c.web.app)

Modellek:  
[Stylized Halloween Asset Pack](https://www.cgtrader.com/free-3d-models/various/various-models/free-stylized-halloween-asset-pack)

Saját talaj és kerítés modellek udemy kurzus alapján elkészítve:  
[Complete Blender Creator: 3D Modelling](https://www.udemy.com/share/101Wbc/)
