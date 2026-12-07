import { CONFIG } from './config.js'; // Vagy az elérés, ahová tetted
import * as THREE from 'three';

export function createPlayer(scene, witchModel) {
  const { player, lanes } = CONFIG;
  // Modell klónozása és beállítása
  const mesh = witchModel.clone();

  // Egyedi árnyék beállítás
  mesh.traverse((child) => {
    if (child.isMesh) {
      child.receiveShadow = false;
    }
  });

  
  let currentLaneIndex = CONFIG.player.defaultLaneIndex;
  let baseY = CONFIG.player.startY;
  let canMove = false;

  // Sidescroller kezdő pozíció beállítása a CONFIG alapján
  mesh.position.set(
    player.startX,
    baseY,
    lanes[currentLaneIndex], // Itt olvassa ki a pontos sáv Z koordinátáját!
  );

  // Boszi elforgatása jobbra
  mesh.rotation.y = player.rotationY;

  scene.add(mesh);

  const hitbox = new THREE.Box3().setFromObject(mesh);

  window.addEventListener('keydown', (event) => {
    if (!canMove) {
      return;
    }

    const key = event.key;

    if (
      (key === 'ArrowUp' || key === 'w' || key === 'W') &&
      currentLaneIndex > 0
    ) {
      currentLaneIndex--;
    }

    if (
      (key === 'ArrowDown' || key === 's' || key === 'S') &&
      currentLaneIndex < lanes.length - 1
    ) {
      currentLaneIndex++;
    }

    mesh.position.z = lanes[currentLaneIndex];
  });

  // Update
  function update(delta, elapsedTime) {
    // Egy alap lebegés animáció
    mesh.position.y = baseY + Math.sin(elapsedTime * 2.5) * 0.2;

    // Hitbox frissítés (THREE.Box3) és oldalirányú mozgás
    hitbox.setFromObject(mesh);
  }

  function disableMovement() {
    canMove = false;
  }

  function enableMovement() {
    canMove = true;
}

  return {
    mesh,
    update,
    hitbox,
    disableMovement,
    enableMovement,
  };
}
