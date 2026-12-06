// src/sky.js
import * as THREE from 'three';
import { CONFIG } from './config.js';

export function createSky(scene) {
  const { moon: moonCfg, stars: starCfg } = CONFIG.sky;

  // Csillagok
  const starGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(starCfg.count * 3);
  const colors = new Float32Array(starCfg.count * 3);

  // Csillag színek
  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xd8b4fe),
    new THREE.Color(0xfef08a),
  ];

  for (let i = 0; i < starCfg.count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * starCfg.spreadX;
    positions[i3 + 1] =
      starCfg.minY + Math.random() * (starCfg.maxY - starCfg.minY);
    positions[i3 + 2] =
      starCfg.minZ + Math.random() * (starCfg.maxZ - starCfg.minZ);

    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const starMat = new THREE.PointsMaterial({
    size: starCfg.size,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    fog: false,
  });

  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  // Hold
  const moonGroup = new THREE.Group();
  const r = moonCfg.radius;

  // Fények fény (sötét, közép, világos)
  const tones = new Uint8Array([110, 180, 255]);
  const gradientMap = new THREE.DataTexture(
    tones,
    tones.length,
    1,
    THREE.RedFormat,
  );
  gradientMap.minFilter = THREE.NearestFilter;
  gradientMap.magFilter = THREE.NearestFilter;
  gradientMap.needsUpdate = true;

  // Anyagok: test, kráter belseje, kráter pereme
  function toonMat() {
    return new THREE.MeshToonMaterial({
      gradientMap,
      emissiveIntensity: moonCfg.emissiveIntensity,
      fog: false,
    });
  }
  const bodyMat = toonMat();
  const craterMat = toonMat();
  const rimMat = toonMat();

  // Hold teste
  const moonBody = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), bodyMat);
  moonGroup.add(moonBody);

  // Kráterek
  // lat: szélesség fokban (fel/le), lon: hosszúság fokban (jobbra/balra),
  // size: méret fokban. A lon = 0 néz a kamera felé.
  const craters = [
    { lat: 25, lon: -20, size: 14 },
    { lat: -15, lon: 25, size: 18 },
    { lat: 40, lon: 35, size: 9 },
    { lat: -35, lon: -30, size: 11 },
    { lat: 5, lon: 55, size: 8 },
    { lat: 10, lon: -50, size: 7 },
    { lat: -50, lon: 10, size: 7 },
    { lat: 55, lon: -45, size: 6 },
    { lat: -10, lon: -5, size: 5 },
    { lat: 20, lon: 15, size: 4 },
  ];

  const deg = Math.PI / 180;
  const up = new THREE.Vector3(0, 1, 0);

  // Gömbsüveg: a SphereGeometry-ből csak a tetejét kérjük le (0-tól 'angle'-ig)
  function makeCap(radius, angle, material) {
    return new THREE.Mesh(
      new THREE.SphereGeometry(radius, 24, 6, 0, Math.PI * 2, 0, angle),
      material,
    );
  }

  craters.forEach((c) => {
    // Irány a hold közepétől a kráter felé
    const dir = new THREE.Vector3(
      Math.cos(c.lat * deg) * Math.sin(c.lon * deg),
      Math.sin(c.lat * deg),
      Math.cos(c.lat * deg) * Math.cos(c.lon * deg),
    );

    // Világos perem, rajta a sötét kráter
    const rim = makeCap(r * 1.002, c.size * 1.25 * deg * 0.5, rimMat);
    const crater = makeCap(r * 1.004, c.size * deg * 0.5, craterMat);

    // A süveg alapból felfelé (+Y) néz, ezt forgatjuk a kráter irányába
    rim.quaternion.setFromUnitVectors(up, dir);
    crater.quaternion.setFromUnitVectors(up, dir);

    moonGroup.add(rim, crater);
  });

  // Ragyogás effect
  const glowMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.18, 32, 32),
    glowMat,
  );
  moonGroup.add(glow);

  // Színek
  const calmColor = new THREE.Color(moonCfg.color);
  const calmEmissive = new THREE.Color(moonCfg.emissive);
  const angryColor = new THREE.Color(moonCfg.angryColor);
  const angryEmissive = new THREE.Color(moonCfg.angryEmissive);
  const currentColor = new THREE.Color();
  const currentEmissive = new THREE.Color();

  function applyColors(s) {
    currentColor.lerpColors(calmColor, angryColor, s);
    currentEmissive.lerpColors(calmEmissive, angryEmissive, s);

    bodyMat.color.copy(currentColor);
    craterMat.color.copy(currentColor).multiplyScalar(0.72); // sötétebb
    rimMat.color.copy(currentColor).multiplyScalar(1.12); // világosabb

    bodyMat.emissive.copy(currentEmissive);
    craterMat.emissive.copy(currentEmissive).multiplyScalar(0.72);
    rimMat.emissive.copy(currentEmissive).multiplyScalar(1.12);

    const intensity = moonCfg.emissiveIntensity + s * 0.35;
    bodyMat.emissiveIntensity = intensity;
    craterMat.emissiveIntensity = intensity;
    rimMat.emissiveIntensity = intensity;

    glowMat.color.copy(currentEmissive);
    glowMat.opacity = 0.18 + s * 0.12;
  }
  applyColors(0);

  // Elhelyezés
  moonGroup.position.set(
    moonCfg.position.x,
    moonCfg.position.y,
    moonCfg.position.z,
  );
  scene.add(moonGroup);

  // UPDATE – minden képkockán
  // speedRatio: 0 = kezdősebesség, 1 = maximális sebesség
  const halfSpread = starCfg.spreadX / 2;

  function update(delta, elapsedTime, speedRatio = 0) {
    const s = THREE.MathUtils.clamp(speedRatio, 0, 1);

    // Lebegés és forgás
    moonGroup.position.y =
      moonCfg.position.y +
      Math.sin(elapsedTime * moonCfg.floatSpeed) * moonCfg.floatAmplitude;
    moonGroup.rotation.y = Math.sin(elapsedTime * 0.15) * 0.25;

    // Szín a sebesség szerint
    applyColors(s);

    // Csillagok lassú lebegése jobbról balra
    const posAttr = starField.geometry.attributes.position;
    const arr = posAttr.array;

    for (let i = 0; i < starCfg.count; i++) {
      const idx = i * 3;
      arr[idx] -= starCfg.parallaxSpeed * delta;
      if (arr[idx] < -halfSpread) {
        arr[idx] = halfSpread;
      }
    }
    posAttr.needsUpdate = true;
  }

  return {
    moonGroup,
    starField,
    update,
  };
}
