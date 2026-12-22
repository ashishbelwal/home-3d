import * as THREE from 'three';
import { PLOT, m } from './planData.js';

export function buildOutdoor(scene, mats, colliders, walkableSurfaces) {
  const outdoorGroup = new THREE.Group();
  scene.add(outdoorGroup);

  function box(parent, x1, y1, z1, x2, y2, z2, mat, opts = {}) {
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);
    const d = Math.abs(z2 - z1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(m(w), m(h), m(d)), mat);
    mesh.position.set(m((x1 + x2) / 2), m((y1 + y2) / 2), m((z1 + z2) / 2));
    mesh.castShadow = opts.castShadow ?? true;
    mesh.receiveShadow = opts.receiveShadow ?? true;
    parent.add(mesh);
    if (opts.collide) {
      colliders.push({
        minX: m(Math.min(x1, x2)),
        maxX: m(Math.max(x1, x2)),
        minZ: m(Math.min(z1, z2)),
        maxZ: m(Math.max(z1, z2)),
        minY: m(Math.min(y1, y2)),
        maxY: m(Math.max(y1, y2)),
      });
    }
    if (opts.walkable) {
      walkableSurfaces.push({
        minX: m(Math.min(x1, x2)),
        maxX: m(Math.max(x1, x2)),
        minZ: m(Math.min(z1, z2)),
        maxZ: m(Math.max(z1, z2)),
        y: m(Math.max(y1, y2)),
      });
    }
    return mesh;
  }

  // =========================================================================
  // 1. GROUND SURFACES: LAWNS, DRIVEWAY, GARDEN STRIPS & MAIN ROAD
  // =========================================================================
  // Extended surrounding ground plane so horizon never looks empty
  const earth = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), mats.grass);
  earth.rotation.x = -Math.PI / 2;
  earth.position.set(m(PLOT.W / 2), -0.06, m(PLOT.L / 2));
  earth.receiveShadow = true;
  outdoorGroup.add(earth);

  // Plot lawns:
  // South Front Lawn (x: 0..252, z: 1104..1596)
  box(outdoorGroup, 0, -2, 1104, 252, 0, 1596, mats.grass, { walkable: true, castShadow: false });
  // East 5'0" Open Garden Strip (x: 444..504, z: 72..1596)
  box(outdoorGroup, 444, -2, 72, 504, 0, 1596, mats.grass, { walkable: true, castShadow: false });
  // North 6'0" Rear Garden (x: 0..504, z: 0..72)
  box(outdoorGroup, 0, -2, 0, 504, 0, 72, mats.grass, { walkable: true, castShadow: false });

  // Paved Driveway & Car Parking Porch (x: 252..444, z: 1020..1596)
  box(outdoorGroup, 252, -2, 1020, 444, 0.5, 1596, mats.paver, { walkable: true, castShadow: false });

  // Curved / Stepped Kota Stone Walkway from Pedestrian Gate (x: 161, z: 1588) to Verandah Steps (x: 180, z: 1146)
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const sz = 1565 - t * 412;
    const sx = 160 + Math.sin(t * Math.PI) * 18 + t * 18;
    box(outdoorGroup, sx - 24, 0, sz - 12, sx + 24, 1.6, sz + 12, mats.kotaStone, { walkable: true, castShadow: false });
  }

  // East Garden Stepping Stones (walking corridor from Driveway to North Rear Garden!)
  for (let z = 95; z <= 1540; z += 44) {
    box(outdoorGroup, 458, 0, z - 12, 490, 1.4, z + 12, mats.kotaStone, { walkable: true, castShadow: false });
  }
  // North Rear Garden Stepping Stones
  for (let x = 34; x <= 460; x += 44) {
    if (x > 160 && x < 285) continue; // Outer Store footprint
    box(outdoorGroup, x - 14, 0, 22, x + 14, 1.4, 52, mats.kotaStone, { walkable: true, castShadow: false });
  }

  // South Main Road (Kasganj-Dhantoria Rd, z > 1596")
  // Paved sidewalk strip outside gate
  box(outdoorGroup, -260, -2, 1596, 780, 1.5, 1660, mats.kotaStone, { walkable: true, castShadow: false });
  // Asphalt main road
  box(outdoorGroup, -400, -3, 1660, 920, 0, 1980, mats.roadAsphalt, { walkable: true, castShadow: false });
  // Dashed center road markings
  for (let rx = -300; rx <= 850; rx += 95) {
    box(outdoorGroup, rx, 0.1, 1816, rx + 48, 0.3, 1824, mats.intWall, { castShadow: false });
  }

  // =========================================================================
  // 2. MODERN INDIAN LANDSCAPING: PALMS, FRANGIPANI TREES & BOUGAINVILLEA
  // =========================================================================
  function addPalmTree(cx, cz, heightIn = 150) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(m(3.2), m(5.5), m(heightIn), 10),
      mats.bark
    );
    trunk.position.set(m(cx), m(heightIn / 2), m(cz));
    trunk.castShadow = true;
    g.add(trunk);

    // Fronds
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const frond = new THREE.Mesh(
        new THREE.ConeGeometry(m(12), m(58), 5),
        i % 2 === 0 ? mats.leafDark : mats.leafBright
      );
      frond.position.set(
        m(cx + Math.cos(ang) * 20),
        m(heightIn + 6),
        m(cz + Math.sin(ang) * 20)
      );
      frond.rotation.z = -Math.cos(ang) * 1.15;
      frond.rotation.x = Math.sin(ang) * 1.15;
      frond.castShadow = true;
      g.add(frond);
    }
    outdoorGroup.add(g);
  }

  function addFloweringTree(cx, cz, heightIn = 115, blossomMat = mats.frangipani) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(m(3), m(4.8), m(heightIn * 0.55), 8),
      mats.bark
    );
    trunk.position.set(m(cx), m(heightIn * 0.275), m(cz));
    trunk.castShadow = true;
    g.add(trunk);

    const crowns = [
      [0, heightIn * 0.72, 0, 28],
      [-16, heightIn * 0.65, 10, 20],
      [16, heightIn * 0.68, -8, 22],
      [4, heightIn * 0.85, 8, 18],
    ];
    for (const [ox, oy, oz, rad] of crowns) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(m(rad), 1), mats.leafBright);
      puff.position.set(m(cx + ox), m(oy), m(cz + oz));
      puff.castShadow = true;
      g.add(puff);
    }
    // Blossoms
    for (let i = 0; i < 10; i++) {
      const a = i * 1.9;
      const bl = new THREE.Mesh(new THREE.SphereGeometry(m(4.5), 8, 6), blossomMat);
      bl.position.set(
        m(cx + Math.cos(a) * 22),
        m(heightIn * 0.74 + (i % 3) * 8),
        m(cz + Math.sin(a) * 22)
      );
      g.add(bl);
    }
    outdoorGroup.add(g);
  }

  function addGardenShrub(cx, cz, radiusIn = 14, withFlowers = false) {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(m(radiusIn), 1), mats.leafDark);
    bush.position.set(m(cx), m(radiusIn * 0.65), m(cz));
    bush.scale.y = 0.72;
    bush.castShadow = true;
    bush.receiveShadow = true;
    outdoorGroup.add(bush);
    if (withFlowers) {
      const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(m(radiusIn * 0.45), 0), mats.bougainvillea);
      fl.position.set(m(cx + 3), m(radiusIn * 0.95), m(cz - 2));
      outdoorGroup.add(fl);
    }
  }

  // Front Lawn Signature Indian Trees & Shrubs
  addFloweringTree(52, 1480, 128, mats.frangipani); // Champa tree near SW corner
  addPalmTree(44, 1210, 165); // Foxtail palm flanking Verandah
  addPalmTree(228, 1510, 152); // Palm near main gate
  addFloweringTree(472, 1515, 112, mats.bougainvillea); // Bougainvillea by East entry

  // Shrub border along West lawn edge & Front compound wall
  for (let z = 1140; z <= 1550; z += 56) {
    addGardenShrub(18, z, 15, z % 112 === 0);
  }
  for (let x = 28; x <= 104; x += 36) {
    addGardenShrub(x, 1568, 14, true);
  }

  // East 5'0" Open Garden Strip — slender bamboo/palms & lush tropical shrubs
  for (let z = 180; z <= 1350; z += 170) {
    addPalmTree(486, z, 115 + (z % 35));
  }
  for (let z = 120; z <= 1440; z += 95) {
    addGardenShrub(490, z, 11, z % 190 === 0);
  }

  // North Rear Garden — cool green backdrop visible from Bed 3, Study, and Bed 4!
  addFloweringTree(64, 34, 118, mats.frangipani);
  addFloweringTree(385, 36, 116, mats.bougainvillea);
  addGardenShrub(140, 26, 13, false);
  addGardenShrub(315, 24, 14, true);

  // =========================================================================
  // 3. SLEEK MODERN SUV PARKED IN CAR PARKING PORCH (x: 252..444, z: 1020..1236)
  // =========================================================================
  const car = new THREE.Group();
  const carBodyMat = new THREE.MeshStandardMaterial({ color: 0xd8dde3, roughness: 0.3, metalness: 0.28 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x181a1d, roughness: 0.85 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2cc, emissiveIntensity: 0.6 });
  const taillightMat = new THREE.MeshStandardMaterial({ color: 0xcc2222, emissive: 0xaa1111, emissiveIntensity: 0.5 });

  // Lower body (SUV ~74" wide x 172" long)
  box(car, -36, 11, -84, 36, 36, 84, carBodyMat);
  // Upper greenhouse cabin
  box(car, -31, 36, -54, 31, 60, 42, carBodyMat);
  // Tinted windshield & side windows
  box(car, -29, 38, -55, 29, 57, 43, mats.screenDark, { castShadow: false });
  box(car, -31.8, 38, -46, 31.8, 56, 34, mats.screenDark, { castShadow: false });
  // Headlights & Taillights
  box(car, -31, 24, 83.5, -18, 30, 84.5, headlightMat);
  box(car, 18, 24, 83.5, 31, 30, 84.5, headlightMat);
  box(car, -31, 24, -84.5, -18, 30, -83.5, taillightMat);
  box(car, 18, 24, -84.5, 31, 30, -83.5, taillightMat);
  // 4 Wheels
  const wheelGeo = new THREE.CylinderGeometry(m(13.5), m(13.5), m(8.5), 18);
  const rimGeo = new THREE.CylinderGeometry(m(8), m(8), m(9), 14);
  for (const wx of [-35, 35]) {
    for (const wz of [-52, 52]) {
      const wh = new THREE.Mesh(wheelGeo, wheelMat);
      wh.rotation.z = Math.PI / 2;
      wh.position.set(m(wx), m(13.5), m(wz));
      wh.castShadow = true;
      car.add(wh);
      const rim = new THREE.Mesh(rimGeo, mats.chrome);
      rim.rotation.z = Math.PI / 2;
      rim.position.set(m(wx), m(13.5), m(wz));
      car.add(rim);
    }
  }
  car.position.set(m(358), m(0.5), m(1132));
  outdoorGroup.add(car);
  // Car collider so player walks neatly around the SUV
  colliders.push({
    minX: m(320), maxX: m(396),
    minZ: m(1046), maxZ: m(1218),
    minY: 0, maxY: m(64),
  });

  // =========================================================================
  // 4. MODERN BOLLARD GARDEN PATH LIGHTS (GLOW WARMLY AT SUNSET/NIGHT)
  // =========================================================================
  for (const [bx, bz] of [[132, 1490], [198, 1380], [142, 1265], [218, 1170], [452, 1320]]) {
    box(outdoorGroup, bx - 2.5, 0, bz - 2.5, bx + 2.5, 22, bz + 2.5, mats.charcoalMetal);
    box(outdoorGroup, bx - 2.2, 22, bz - 2.2, bx + 2.2, 26, bz + 2.2, mats.warmGlow);
  }

  return outdoorGroup;
}
