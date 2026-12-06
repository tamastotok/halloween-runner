import * as THREE from 'three';
import { CONFIG } from './config.js';

// Köd textúra generálása
function createMistTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Eltolt sugárirányú gradiens, felhőforma miatt
  const puffs = [
    { x: 128, y: 128, r: 120, a: 0.55 },
    { x: 95, y: 115, r: 85, a: 0.4 },
    { x: 160, y: 135, r: 80, a: 0.4 },
    { x: 125, y: 95, r: 75, a: 0.35 },
  ];

  puffs.forEach(({ x, y, r, a }) => {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
    grad.addColorStop(0.5, `rgba(255, 255, 255, ${a * 0.45})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  });

  return new THREE.CanvasTexture(canvas);
}

// Köd létrehozása
export function createGroundMist(scene) {
  const cfg = CONFIG.environment.mist;
  const mistGroup = new THREE.Group();
  const puffs = [];

  const texture = createMistTexture();
  const sharedGeo = new THREE.PlaneGeometry(1, 1);

  const calmColor = new THREE.Color(cfg.calmColor);
  const angryColor = new THREE.Color(cfg.angryColor);

  const mistMat = new THREE.MeshBasicMaterial({
    map: texture,
    color: calmColor.clone(),
    transparent: true,
    opacity: cfg.minOpacity,
    depthWrite: false,
    fog: false,
  });

  const spanX = cfg.maxX - cfg.minX;

  for (let i = 0; i < cfg.maxCount; i++) {
    const mesh = new THREE.Mesh(sharedGeo, mistMat);

    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = Math.random() * Math.PI * 2;

    const baseScale = cfg.minSize + Math.random() * (cfg.maxSize - cfg.minSize);
    mesh.scale.set(baseScale, baseScale, 1);

    // Egyenletes eloszlás induláskor
    const x =
      i < cfg.minCount
        ? cfg.minX + (i / cfg.minCount) * spanX + (Math.random() - 0.5) * 3
        : cfg.minX + Math.random() * spanX;
    const y = cfg.baseY + i * 0.003;
    const z = cfg.minZ + Math.random() * (cfg.maxZ - cfg.minZ);
    mesh.position.set(x, y, z);

    mesh.visible = i < cfg.minCount;

    mesh.userData = {
      baseScale,
      rotSpeed: (Math.random() - 0.5) * 0.35,
      drift: 0.4 + Math.random() * 0.8,
    };

    mistGroup.add(mesh);
    puffs.push(mesh);
  }

  scene.add(mistGroup);

  function update(delta, speed, speedRatio = 0) {
    const s = THREE.MathUtils.clamp(speedRatio, 0, 1);

    // Dinamikus szín, sűrűség, foltszám és méret a sebességtől függően
    mistMat.color.lerpColors(calmColor, angryColor, s);
    mistMat.opacity = THREE.MathUtils.lerp(cfg.minOpacity, cfg.maxOpacity, s);

    const activeCount = Math.round(
      THREE.MathUtils.lerp(cfg.minCount, cfg.maxCount, s),
    );
    const scaleMult = 1 + s * cfg.scaleGrowth;

    for (let i = 0; i < puffs.length; i++) {
      const puff = puffs[i];

      puff.position.x -=
        (speed * cfg.speedFactor + puff.userData.drift) * delta;

      // Ha kiúszott bal oldalt, akkor megjelenik jobb oldalon
      if (puff.position.x < cfg.minX) {
        puff.position.x += spanX;
        puff.position.z = cfg.minZ + Math.random() * (cfg.maxZ - cfg.minZ);
        puff.visible = i < activeCount;
      }

      if (puff.visible) {
        puff.rotation.z += puff.userData.rotSpeed * delta;
        const currentScale = puff.userData.baseScale * scaleMult;
        puff.scale.set(currentScale, currentScale, 1);
      }
    }
  }

  return {
    mistGroup,
    update,
  };
}
