import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PLOT, m } from './planData.js';

export function createGameControls(camera, domElement, colliders, walkableSurfaces, doors) {
  const EYE_HEIGHT = 1.64; // ~5'4" natural architectural walkthrough eye level
  const PLAYER_RADIUS = 0.26;
  const WALK_SPEED = 3.4; // m/s
  const SPRINT_SPEED = 6.2; // m/s
  const GRAVITY = 18.0;
  const JUMP_VEL = 5.6;

  let mode = 'walk'; // 'walk' | 'orbit' | 'cutaway'
  let isPointerLocked = false;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  // Player state (start on South Front Lawn looking at the grand modern Indian elevation!)
  const playerPos = new THREE.Vector3(m(155), 0, m(1390));
  let velY = 0;
  let grounded = true;
  let yaw = 0.14; // Facing North-East toward Verandah & Big Drawing Room
  let pitch = 0.04;
  let headBobPhase = 0;

  const keys = {};
  const orbit = new OrbitControls(camera, domElement);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.08;
  orbit.maxPolarAngle = Math.PI * 0.485;
  orbit.minDistance = 4;
  orbit.maxDistance = 68;
  orbit.target.set(m(PLOT.W * 0.48), m(45), m(PLOT.L * 0.45));
  orbit.enabled = false;

  const euler = new THREE.Euler(0, 0, 0, 'YXZ');

  function syncWalkCamera() {
    const bob = grounded ? Math.sin(headBobPhase) * 0.025 : 0;
    camera.position.set(playerPos.x, playerPos.y + EYE_HEIGHT + bob, playerPos.z);
    euler.set(pitch, yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
  }

  function requestLock() {
    if (mode !== 'walk') return;
    if (document.pointerLockElement !== domElement && domElement.requestPointerLock) {
      domElement.requestPointerLock();
    }
  }

  document.addEventListener('pointerlockchange', () => {
    isPointerLocked = document.pointerLockElement === domElement;
    const ch = document.getElementById('crosshair');
    if (ch) ch.classList.toggle('hidden', !isPointerLocked || mode !== 'walk');
  });

  // Mouse look (both Pointer Lock AND smooth click-drag fallback so you can use UI sliders easily!)
  domElement.addEventListener('mousedown', (e) => {
    if (mode !== 'walk') return;
    if (e.button === 0) {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (mode !== 'walk') return;
    if (isPointerLocked) {
      yaw -= e.movementX * 0.0021;
      pitch = THREE.MathUtils.clamp(pitch - e.movementY * 0.0021, -Math.PI * 0.46, Math.PI * 0.46);
    } else if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      yaw -= dx * 0.0042;
      pitch = THREE.MathUtils.clamp(pitch - dy * 0.0042, -Math.PI * 0.46, Math.PI * 0.46);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    keys[e.code] = true;
    if (e.code === 'Space' && mode === 'walk' && grounded) {
      velY = JUMP_VEL;
      grounded = false;
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  // Compute walkable floor elevation beneath (x, z) reachable from current y
  function getFloorHeightAt(x, z, currentY) {
    let bestY = 0;
    const maxStepUp = 0.56; // Allows effortless stepping up plinth steps & staircase risers!
    for (const s of walkableSurfaces) {
      if (x >= s.minX - 0.12 && x <= s.maxX + 0.12 && z >= s.minZ - 0.12 && z <= s.maxZ + 0.12) {
        if (s.y <= currentY + maxStepUp && s.y > bestY) {
          bestY = s.y;
        }
      }
    }
    return bestY;
  }

  // Circle-vs-AABB horizontal collision resolution (sliding smoothly along walls!)
  function resolveCollisions(pos) {
    const footY = pos.y + 0.35; // Ignore small steps/thresholds
    const headY = pos.y + EYE_HEIGHT;

    for (const c of colliders) {
      if (c.active === false) continue;
      if (headY <= c.minY || footY >= c.maxY) continue;

      const closestX = THREE.MathUtils.clamp(pos.x, c.minX, c.maxX);
      const closestZ = THREE.MathUtils.clamp(pos.z, c.minZ, c.maxZ);
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = PLAYER_RADIUS - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          // Inside box: push out along shallowest axis
          const ox = Math.min(Math.abs(pos.x - c.minX), Math.abs(c.maxX - pos.x));
          const oz = Math.min(Math.abs(pos.z - c.minZ), Math.abs(c.maxZ - pos.z));
          if (ox < oz) pos.x = (pos.x - c.minX < c.maxX - pos.x) ? c.minX - PLAYER_RADIUS : c.maxX + PLAYER_RADIUS;
          else pos.z = (pos.z - c.minZ < c.maxZ - pos.z) ? c.minZ - PLAYER_RADIUS : c.maxZ + PLAYER_RADIUS;
        }
      }
    }

    // Keep within extended neighborhood bounds
    pos.x = THREE.MathUtils.clamp(pos.x, -4, m(PLOT.W) + 5);
    pos.z = THREE.MathUtils.clamp(pos.z, -2, m(PLOT.L) + 12);
  }

  // Find nearest interactable door within 2.5m
  function getNearestDoor() {
    let best = null;
    let bestDist = 2.6;
    const eye = new THREE.Vector3(playerPos.x, playerPos.y + 1.2, playerPos.z);
    for (const d of doors) {
      const dist = eye.distanceTo(d.center);
      if (dist < bestDist) {
        bestDist = dist;
        best = d;
      }
    }
    return best;
  }

  function setMode(newMode, roofGroup) {
    mode = newMode;
    if (mode !== 'walk' && document.pointerLockElement === domElement) {
      document.exitPointerLock();
    }
    if (mode === 'walk') {
      orbit.enabled = false;
      roofGroup.visible = true;
      syncWalkCamera();
    } else if (mode === 'orbit') {
      roofGroup.visible = true;
      orbit.enabled = true;
      camera.position.set(m(PLOT.W * 1.15), m(340), m(PLOT.L * 1.06));
      orbit.target.set(m(PLOT.W * 0.45), m(60), m(PLOT.L * 0.52));
      orbit.update();
    } else if (mode === 'cutaway') {
      roofGroup.visible = false;
      orbit.enabled = true;
      camera.position.set(m(PLOT.W * 0.5), m(1380), m(PLOT.L * 1.18));
      orbit.target.set(m(PLOT.W * 0.48), m(20), m(PLOT.L * 0.50));
      orbit.update();
    }
  }

  function teleportTo(xInches, zInches, floorYInches, targetYaw, roofGroup) {
    playerPos.set(m(xInches), m(floorYInches), m(zInches));
    velY = 0;
    grounded = true;
    yaw = targetYaw ?? 0;
    pitch = 0.0;
    if (mode !== 'walk') {
      setMode('walk', roofGroup);
    }
    syncWalkCamera();
  }

  function update(dt) {
    // Animate doors smoothly every frame
    for (const d of doors) {
      const target = d.isOpen ? 1 : 0;
      d.progress += (target - d.progress) * Math.min(1, dt * 8);
      d.collider.active = d.progress < 0.45;
      if (d.type === 'single') {
        d.pivot.rotation.y = d.progress * (Math.PI * 0.48) * d.swingDir;
      } else if (d.type === 'double') {
        d.leftPivot.rotation.y = d.progress * (Math.PI * 0.48) * d.swingDir;
        d.rightPivot.rotation.y = -d.progress * (Math.PI * 0.48) * d.swingDir;
      } else if (d.type === 'sliding') {
        d.slideGroup.position[d.axis] = d.basePos + d.progress * d.slideDist;
      }
    }

    if (mode !== 'walk') {
      orbit.update();
      return { nearestDoor: null };
    }

    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const move = new THREE.Vector3();

    if (keys['KeyW'] || keys['ArrowUp']) move.add(forward);
    if (keys['KeyS'] || keys['ArrowDown']) move.sub(forward);
    if (keys['KeyD'] || keys['ArrowRight']) move.add(right);
    if (keys['KeyA'] || keys['ArrowLeft']) move.sub(right);

    const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? SPRINT_SPEED : WALK_SPEED;
    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed * dt);
      playerPos.x += move.x;
      playerPos.z += move.z;
      resolveCollisions(playerPos);
      headBobPhase += dt * (speed > 4.5 ? 12 : 8.5);
    }

    // Vertical floor snapping & gravity
    const floorY = getFloorHeightAt(playerPos.x, playerPos.z, playerPos.y);
    if (!grounded || playerPos.y > floorY + 0.05) {
      velY -= GRAVITY * dt;
      playerPos.y += velY * dt;
      if (playerPos.y <= floorY) {
        playerPos.y = floorY;
        velY = 0;
        grounded = true;
      }
    } else {
      // Smooth step-up onto plinth / staircase steps
      playerPos.y += (floorY - playerPos.y) * Math.min(1, dt * 16);
      grounded = true;
    }

    syncWalkCamera();
    return { nearestDoor: getNearestDoor() };
  }

  return {
    update,
    setMode,
    teleportTo,
    requestLock,
    getPlayerPos: () => playerPos,
    getYaw: () => yaw,
    getMode: () => mode,
    getNearestDoor,
  };
}
