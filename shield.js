import * as THREE from 'three';
import { CONFIG } from './config.js';

export function createShield(scene, models) {
    const { shield, lanes } = CONFIG;
    const catHitbox = new THREE.Box3();

    let cat = null;
    let bubble = null;
    let animationTime = 0;
    let spawnTimer = 0;
    let spawnInterval = shield.interval.min;
    let isShieldActive = false;

   const geometry = new THREE.SphereGeometry(0.7, 32, 32);

    const material = new THREE.MeshBasicMaterial({
        color: shield.color,
        transparent: true,
        opacity: 0.15
    }); 

    const playerBubble = new THREE.Mesh(geometry, material);

    playerBubble.scale.setScalar(1.8);
    playerBubble.visible = false;

    scene.add(playerBubble);

    function spawn() {
        cat = models.cat.clone();

        const randomLaneIndex = Math.floor(Math.random() * lanes.length);

        cat.position.set(
            shield.spawnX,
            shield.startY,
            lanes[randomLaneIndex]
        );

        bubble = new THREE.Mesh(geometry, material);
        bubble.position.y = 0.15
        cat.add(bubble);

        scene.add(cat);
    }
    function update(delta, speed, player) {
        if (isShieldActive) {
        playerBubble.position.copy(player.mesh.position);
        playerBubble.position.y += 0.4;
        }

        spawnTimer += delta;

        if (spawnTimer >= spawnInterval && cat === null) {
            spawn();
            spawnTimer = 0;

            const { min, max } = shield.interval;
            spawnInterval = min + Math.random() * (max - min);
        }

        if (cat !== null) {
            cat.position.x -= speed * delta;

            animationTime += delta;

            const pulse = 1 + Math.sin(animationTime * 5) * 0.3;
            bubble.scale.setScalar(pulse);

            catHitbox.setFromObject(cat);

            if (player.hitbox.intersectsBox(catHitbox)) {
                scene.remove(cat);
                cat = null;
                bubble = null;
                isShieldActive = true;
                playerBubble.position.copy(player.mesh.position);
                playerBubble.position.y += 0.4;
                playerBubble.visible = true;
                return;
}

            if (cat.position.x < shield.despawnX) {
                scene.remove(cat);
                cat = null;
                bubble = null;
            }
        }
    }
    function useShield() {
        if (isShieldActive) {
            isShieldActive = false;
            playerBubble.visible = false;
            return true;
        }

        return false;
    }

    return { update, useShield };
}