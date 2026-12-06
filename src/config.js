export const CONFIG = {
  // Scene, Kamera, GameState - main.js
  mainScene: {
    bgColor: 0x130924,
    fogColor: 0x130924,
    fogDensity: 0.04,
  },
  cam: {
    perspective: {
      fov: 60,
      aspectRatio: window.innerWidth / window.innerHeight,
      nearPlane: 0.1,
      farPlane: 1000,
    },
    position: { x: 0, y: 3, z: 12 },
    lookAt: { x: 0, y: 1, z: 4 },
  },
  defaultGameSettings: {
    startLives: 3,
    startSpeed: 5.0,
    maxSpeed: 20.0,
    acceleration: 0.2,
  },

  // A 3 sáv pontos mélységi (Z) koordinátája: [hátsó, középső, első]
  lanes: [3, 5, 7],

  // Alap játékos beállítások
  player: {
    startX: 0, // pozíció az x tengelyen (0 = képernyő közepe)
    startY: 0, // alap magasság (lebegés)
    defaultLaneIndex: 1, // sáv indexe, 1 = középső sáv, (index 0, 1, 2)
    rotationY: Math.PI / 3, // merre nézzen a modell
    scale: 1.0,
  },

  // Környezeti beállítások (fények, talaj/csempe, kerítés)
  environment: {
    lights: {
      ambient: { color: 0x5a3d7a, intensity: 1.8 },
      directional: {
        color: 0xffa233,
        intensity: 2.5,
        pos: { x: 5, y: 8, z: 4 },
      },
    },
    tile: {
      width: 12.0,
      count: 8,
      spawnOffset: { x: -30, y: -1, z: -4 },
      hideOffsetMult: 4,
    },
    fence: {
      rawWidth: 4.0,
      overlap: 0.9,
      spawnOffset: { x: -32, y: -1, z: 10 },
    },
    mist: {
      minCount: 16, // min ködfoltok száma
      maxCount: 55, // max ködfoltok száma
      minX: -24, // kiúszási pozíció a bal oldalon
      maxX: 28, // beúszási pozíció a jobb oldalon
      minZ: 0.5, // sáv eleje
      maxZ: 9.5, // sáv vége
      baseY: -0.8, // talaj feletti pozíció
      minSize: 5.5, // legkisebb ködfolt átmérője
      maxSize: 10.5, // legnagyobb ködfolt átmérője
      scaleGrowth: 0.35, // max sebességnél 35%-kal nagyobb foltok
      calmColor: 0x8e7cc3, // alapszín
      angryColor: 0xa63a50, // szín max sebességnél
      minOpacity: 0.12, // alap sűrűség
      maxOpacity: 0.28, // max sűrűség
      speedFactor: 0.8, // sebesség
    },
  },

  // Ellenség beállítások
  enemies: {
    spawnX: 25, // beúszás a jobb oldalon
    despawnX: -15, // kiúszás bal oldalon
    startY: -0.35, // alap magasság (a csempéhez igazítva)
    interval: {
      min: 1.5, // min idő másodpercben két akadály között
      max: 3.0, // max idő
    },
    models: {
      mummy: { rotationY: -Math.PI / 2, scale: 1.0 },
      skeleton: { rotationY: -Math.PI / 2, scale: 1.0 },
      zombie: { rotationY: -Math.PI / 2, scale: 1.0 },
    },
  },

  // Cukorka beállítások
  treats: {
    spawnX: 25,
    despawnX: -15,
    startY: 0.25,
    interval: {
      min: 0.8,
      max: 1.5,
    },
    models: {
      treat1: { rotationY: 0, scale: 1.0 },
      treat2: { rotationY: 0, scale: 1.0 },
      treat3: { rotationY: 0, scale: 1.0 },
    },
  },

  // Pajzs beállítások - shield.js
  shield: {
    spawnX: 25,
    despawnX: -15,
    startY: -0.35,
    interval: {
      min: 20,
      max: 30,
    },
    color: 0xaa44ff,
  },

  // Háttér
  sky: {
    moon: {
      radius: 4.5, // sugár
      position: { x: 18, y: 8, z: -28 }, // pozíció
      color: 0xf4e8c1, // szín
      emissive: 0xd9c282, // világítási szín
      emissiveIntensity: 0.35, // világítás erőssége
      floatSpeed: 0.8, // lebegés sebessége
      floatAmplitude: 0.35, // lebegés kilengése
      angryColor: 0xb3121b, // szín max sebességnél
      angryEmissive: 0x6e0a10, // világítás max sebességnél
    },
    stars: {
      count: 600, // csillagok darabszáma
      size: 0.35, // egy csillag mérete
      spreadX: 120, // szórás az x tengelyen
      minY: -2, // alsó magasság
      maxY: 40, // felső magasság
      minZ: -55, // min mélység
      maxZ: -32, // max mélység
      parallaxSpeed: 0.4, // sodródás sebessége
    },
  },
};
