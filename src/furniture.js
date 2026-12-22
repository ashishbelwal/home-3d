import * as THREE from 'three';
import { PLOT, m } from './planData.js';

export function buildFurniture(scene, mats, colliders) {
  const group = new THREE.Group();
  scene.add(group);
  const P = PLOT.PLINTH;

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
    return mesh;
  }

  function cyl(parent, cx, cy, cz, rTop, rBot, h, mat, segs = 16) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(m(rTop), m(rBot), m(h), segs), mat);
    mesh.position.set(m(cx), m(cy), m(cz));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addPottedPlant(cx, baseY, cz, scale = 1, potMat = mats.terracotta) {
    const g = new THREE.Group();
    cyl(g, cx, baseY + 7 * scale, cz, 7 * scale, 5.2 * scale, 14 * scale, potMat, 14);
    cyl(g, cx, baseY + 14 * scale, cz, 6.4 * scale, 6.4 * scale, 1.5 * scale, mats.bark, 12);
    // Lush layered foliage stems
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + scale;
      const rad = (5 + (i % 2) * 3) * scale;
      const lh = (20 + (i % 3) * 8) * scale;
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(m(5.5 * scale), m(14 * scale), 6),
        i % 2 === 0 ? mats.leafDark : mats.leafBright
      );
      leaf.position.set(
        m(cx + Math.cos(ang) * rad),
        m(baseY + lh),
        m(cz + Math.sin(ang) * rad)
      );
      leaf.rotation.z = Math.cos(ang) * 0.45;
      leaf.rotation.x = Math.sin(ang) * 0.45;
      leaf.castShadow = true;
      g.add(leaf);
    }
    group.add(g);
  }

  // Reusable Modern Indian King/Queen Bed Builder
  function addBed(cx, cz, orientation, throwMat, accentMat) {
    // orientation: 'E' (head against East wall), 'W' (head against West wall), 'S' (head South), 'N' (head North)
    const bed = new THREE.Group();
    const bw = 72; // 6'0" wide
    const bl = 82; // 6'10" long
    // Build in local coords centered at (0,0) with headboard at -Z, then rotate
    // Teak platform base
    box(bed, -bw / 2, 0, -bl / 2, bw / 2, 12, bl / 2, mats.darkTeak);
    // Fluted teak & upholstered headboard
    box(bed, -bw / 2 - 6, 0, -bl / 2 - 4, bw / 2 + 6, 48, -bl / 2, mats.teakWood);
    box(bed, -bw / 2, 16, -bl / 2 - 0.5, bw / 2, 44, -bl / 2 + 2.5, accentMat);
    // Plush mattress
    box(bed, -bw / 2 + 2, 12, -bl / 2 + 2, bw / 2 - 2, 21, bl / 2 - 2, mats.bedLinen);
    // Folded Indian textile bed throw across foot
    box(bed, -bw / 2 + 1.5, 19, 8, bw / 2 - 1.5, 22, bl / 2 - 4, throwMat);
    // Pillows
    box(bed, -bw / 2 + 6, 21, -bl / 2 + 5, -3, 28, -bl / 2 + 20, mats.bedLinen);
    box(bed, 3, 21, -bl / 2 + 5, bw / 2 - 6, 28, -bl / 2 + 20, mats.bedLinen);
    box(bed, -14, 21, -bl / 2 + 18, 14, 27, -bl / 2 + 26, throwMat);
    // Floating teak nightstands + warm brass bedside lamps
    for (const sx of [-1, 1]) {
      const nx = sx * (bw / 2 + 14);
      box(bed, nx - 9, 10, -bl / 2, nx + 9, 19, -bl / 2 + 16, mats.teakWood);
      cyl(bed, nx, 22, -bl / 2 + 8, 2.2, 2.8, 6, mats.brass, 10);
      cyl(bed, nx, 28, -bl / 2 + 8, 4.5, 5.5, 7, mats.warmGlow, 12);
    }

    bed.position.set(m(cx), m(P), m(cz));
    if (orientation === 'W') bed.rotation.y = Math.PI / 2;
    else if (orientation === 'E') bed.rotation.y = -Math.PI / 2;
    else if (orientation === 'S') bed.rotation.y = Math.PI;
    group.add(bed);

    // Add approximate collider so you walk around beds cleanly
    const rx = (orientation === 'W' || orientation === 'E') ? bl / 2 : bw / 2;
    const rz = (orientation === 'W' || orientation === 'E') ? bw / 2 : bl / 2;
    colliders.push({
      minX: m(cx - rx), maxX: m(cx + rx),
      minZ: m(cz - rz), maxZ: m(cz + rz),
      minY: m(P), maxY: m(P + 36),
    });
  }

  // Reusable Walk-in Wardrobe Builder
  function addWardrobe(x1, z1, x2, z2) {
    box(group, x1, P, z1, x2, P + 92, z2, mats.teakWood, { collide: true });
    // Brass vertical handle accents
    const w = Math.abs(x2 - x1);
    const d = Math.abs(z2 - z1);
    if (w > d) {
      for (let x = x1 + 18; x < x2 - 8; x += 22) {
        box(group, x, P + 34, z2, x + 1, P + 56, z2 + 1.2, mats.brass);
      }
    } else {
      for (let z = z1 + 18; z < z2 - 8; z += 22) {
        box(group, x2, P + 34, z, x2 + 1.2, P + 56, z + 1, mats.brass);
      }
    }
  }

  // Reusable Modern Indian Luxury Bathroom Suite Builder
  function addBathroomFixtures(x1, z1, x2, z2, mirrorSide = 'N') {
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    // Floating vanity counter + vessel basin + round backlit mirror
    if (mirrorSide === 'N') {
      box(group, cx - 22, P + 26, z1 + 2, cx + 18, P + 33, z1 + 20, mats.quartzCounter, { collide: true });
      box(group, cx - 20, P + 16, z1 + 3, cx + 16, P + 26, z1 + 19, mats.teakWood);
      cyl(group, cx - 2, P + 35.5, z1 + 11, 7.5, 6, 5, mats.ceramicWhite, 16);
      cyl(group, cx - 2, P + 36, z1 + 5, 0.7, 0.7, 7, mats.brass, 8);
      // Circular LED mirror
      const mir = new THREE.Mesh(new THREE.CylinderGeometry(m(13), m(13), m(1), 24), mats.mirror);
      mir.rotation.x = Math.PI / 2;
      mir.position.set(m(cx - 2), m(P + 58), m(z1 + 1.2));
      group.add(mir);
    } else {
      box(group, cx - 22, P + 26, z2 - 20, cx + 18, P + 33, z2 - 2, mats.quartzCounter, { collide: true });
      box(group, cx - 20, P + 16, z2 - 19, cx + 16, P + 26, z2 - 3, mats.teakWood);
      cyl(group, cx - 2, P + 35.5, z2 - 11, 7.5, 6, 5, mats.ceramicWhite, 16);
      const mir = new THREE.Mesh(new THREE.CylinderGeometry(m(13), m(13), m(1), 24), mats.mirror);
      mir.rotation.x = Math.PI / 2;
      mir.position.set(m(cx - 2), m(P + 58), m(z2 - 1.2));
      group.add(mir);
    }
    // Modern wall-hung WC
    const wcX = x1 + 18;
    const wcZ = mirrorSide === 'N' ? z2 - 16 : z1 + 16;
    box(group, wcX - 8, P + 8, wcZ - 9, wcX + 8, P + 17, wcZ + 9, mats.ceramicWhite);
    box(group, wcX - 7, P + 17, wcZ - 8, wcX + 7, P + 18.5, wcZ + 8, mats.ceramicWhite);

    // Frameless glass shower screen + brass rain shower head
    const shX = x2 - 34;
    box(group, shX, P, z1 + 2, shX + 1, P + 82, z1 + 42, mats.glass, { castShadow: false });
    cyl(group, x2 - 14, P + 50, cz, 0.7, 0.7, 56, mats.brass, 8);
    cyl(group, x2 - 18, P + 78, cz, 5, 5, 1.2, mats.brass, 14);
  }

  // =========================================================================
  // 1. BIG DRAWING ROOM (x: 181..435, z: 795..1011) — 381 sq.ft.
  // =========================================================================
  // Woven Indian Dhurrie Carpet
  box(group, 240, P + 0.2, 855, 405, P + 0.8, 975, mats.rug, { castShadow: false });

  // Grand L-Shaped Modern Indian Sectional Sofa (facing TV wall & East garden)
  // Main run along South-East / South side (x: 270..405, z: 938..972)
  box(group, 270, P, 938, 405, P + 7, 972, mats.darkTeak, { collide: true });
  box(group, 272, P + 7, 939, 403, P + 18, 971, mats.sofaFabric);
  box(group, 270, P + 18, 962, 405, P + 34, 973, mats.sofaFabric);
  // Chaise / L-return along East side (x: 372..405, z: 870..938)
  box(group, 372, P, 870, 405, P + 7, 938, mats.darkTeak, { collide: true });
  box(group, 373, P + 7, 872, 403, P + 18, 938, mats.sofaFabric);
  box(group, 395, P + 18, 870, 405, P + 34, 938, mats.sofaFabric);
  // Decorative colorful Indian cushions
  const cushions = [
    [286, 956, mats.accentCushion],
    [318, 956, mats.mustardCushion],
    [352, 956, mats.tealCushion],
    [388, 952, mats.accentCushion],
    [390, 902, mats.mustardCushion],
  ];
  for (const [cx, cz, cm] of cushions) {
    box(group, cx - 7, P + 18, cz - 4, cx + 7, P + 30, cz + 4, cm);
  }

  // Pair of Modern Indian Teak & Cane Accent Armchairs (West side of rug)
  for (const cz of [880, 926]) {
    box(group, 248, P, cz - 14, 276, P + 6, cz + 14, mats.teakWood, { collide: true });
    box(group, 250, P + 6, cz - 12, 275, P + 16, cz + 12, mats.sofaFabric);
    box(group, 248, P + 16, cz - 13, 255, P + 32, cz + 13, mats.teakWood);
    box(group, 255, P + 16, cz - 7, 260, P + 27, cz + 7, mats.tealCushion);
  }

  // Marble & Brass Fluted Center Coffee Table + Brass Urli Bowl
  box(group, 298, P + 11, 886, 354, P + 14, 922, mats.marbleFloor, { collide: true });
  box(group, 304, P, 891, 348, P + 11, 917, mats.darkTeak);
  cyl(group, 326, P + 16, 904, 7.5, 4.5, 4, mats.brass, 18); // Brass urli bowl!
  cyl(group, 326, P + 17.5, 904, 6.5, 6.5, 0.6, mats.water, 16);

  // Dramatic Fluted Burma Teak TV Feature Wall (North wall of Drawing Room, z = 795..806)
  box(group, 286, P, 795, 420, P + 116, 799, mats.accentWall);
  for (let fx = 288; fx <= 418; fx += 5.5) {
    box(group, fx, P + 18, 799, fx + 2.2, P + 112, 801.2, mats.teakWood);
  }
  // Floating Marble TV Console
  box(group, 292, P + 8, 799, 412, P + 21, 816, mats.quartzCounter, { collide: true });
  box(group, 294, P + 10, 815, 410, P + 19, 816.5, mats.brass);
  // 75" Ultra-Thin 4K TV
  box(group, 316, P + 34, 801, 388, P + 75, 803.5, mats.screenDark);

  // Sculptural Modern Brass Ring Chandelier in Drawing Room
  const chand = new THREE.Mesh(new THREE.TorusGeometry(m(24), m(1.2), 12, 42), mats.brass);
  chand.rotation.x = Math.PI / 2;
  chand.position.set(m(326), m(P + PLOT.WALL_H - 22), m(905));
  group.add(chand);
  cyl(group, 326, P + PLOT.WALL_H - 11, 905, 0.6, 0.6, 22, mats.brass, 8);

  // Framed Modern Indian Wall Artwork on West Drawing Room Wall (x = 181")
  box(group, 181.2, P + 48, 868, 183, P + 96, 932, mats.darkTeak);
  box(group, 183, P + 51, 871, 183.6, P + 93, 929, mats.art1, { castShadow: false });

  // Tall indoor brass planters in corners of Drawing Room
  addPottedPlant(420, P, 994, 1.35, mats.brass);
  addPottedPlant(198, P, 994, 1.15, mats.terracotta);

  // =========================================================================
  // 2. DINING & FAMILY HALL (x: 87..275, z: 497..795) — 324 sq.ft.
  // =========================================================================
  // 8-Seater Burma Teak & Marble Dining Table right under Dining Skylight!
  const dtX = 182;
  const dtZ = 602;
  box(group, dtX - 24, P + 28, dtZ - 46, dtX + 24, P + 31, dtZ + 46, mats.marbleFloor, { collide: true });
  box(group, dtX - 18, P, dtZ - 38, dtX - 14, P + 28, dtZ - 34, mats.darkTeak);
  box(group, dtX + 14, P, dtZ - 38, dtX + 18, P + 28, dtZ - 34, mats.darkTeak);
  box(group, dtX - 18, P, dtZ + 34, dtX - 14, P + 28, dtZ + 38, mats.darkTeak);
  box(group, dtX + 14, P, dtZ + 34, dtX + 18, P + 28, dtZ + 38, mats.darkTeak);
  // Center brass centerpiece on dining table
  cyl(group, dtX, P + 33, dtZ, 6, 4, 4, mats.brass, 14);
  // 6 Dining Chairs on East/West sides + 2 Head Chairs
  for (const dz of [dtZ - 30, dtZ, dtZ + 30]) {
    for (const side of [-1, 1]) {
      const cx = dtX + side * 32;
      box(group, cx - 8, P, dz - 8, cx + 8, P + 17, dz + 8, mats.teakWood);
      box(group, cx - 7, P + 17, dz - 7, cx + 7, P + 19, dz + 7, mats.sofaFabric);
      box(group, cx + side * 6, P + 17, dz - 8, cx + side * 8.5, P + 35, dz + 8, mats.darkTeak);
    }
  }
  for (const side of [-1, 1]) {
    const cz = dtZ + side * 54;
    box(group, dtX - 8, P, cz - 8, dtX + 8, P + 17, cz + 8, mats.teakWood);
    box(group, dtX - 7, P + 17, cz - 7, dtX + 7, P + 19, cz + 7, mats.sofaFabric);
    box(group, dtX - 8, P + 17, cz + side * 6, dtX + 8, P + 35, cz + side * 8.5, mats.darkTeak);
  }

  // Outside Basin Vanity (Exact 3'8" = 44": x = 175..219, z = 429..493)
  box(group, 177, P + 28, 431, 217, P + 34, 450, mats.quartzCounter, { collide: true });
  box(group, 179, P + 18, 433, 215, P + 28, 449, mats.teakWood);
  cyl(group, 197, P + 36.5, 441, 8, 6.5, 5, mats.ceramicWhite, 16);
  cyl(group, 197, P + 37, 435, 0.7, 0.7, 7, mats.brass, 8);
  const basinMir = new THREE.Mesh(new THREE.CylinderGeometry(m(13), m(13), m(1), 24), mats.mirror);
  basinMir.rotation.x = Math.PI / 2;
  basinMir.position.set(m(197), m(P + 58), m(430.5));
  group.add(basinMir);

  // Decorative Teak Screen & Credenza in Dining-Drawing Breezeway
  box(group, 95, P, 694, 170, P + 32, 704, mats.teakWood, { collide: true });
  box(group, 94, P + 32, 693, 171, P + 34, 704, mats.marbleFloor);
  box(group, 114, P + 46, 702.5, 152, P + 86, 703.8, mats.darkTeak);
  box(group, 116, P + 48, 701.8, 150, P + 84, 702.6, mats.art2, { castShadow: false });
  addPottedPlant(100, P, 512, 1.1, mats.terracotta);

  // =========================================================================
  // 3. EAST PUJA MANDIR (x: 279..365, z: 577..643) — 0 WC WALL, FACING EAST!
  // =========================================================================
  // Raised pure white Makrana marble shrine platform along East wall (x: 332..365)
  box(group, 330, P, 581, 364, P + 18, 639, mats.mandirMarble, { collide: true });
  box(group, 322, P, 585, 330, P + 8, 635, mats.mandirMarble);
  // Carved backlit Brass & Teak Jaali Backdrop Panel!
  box(group, 361.5, P + 18, 584, 364.5, P + 94, 636, mats.jaali);
  // Carved teak temple canopy & pillars
  for (const pz of [586, 634]) {
    cyl(group, 334, P + 54, pz, 2.2, 2.6, 72, mats.teakWood, 12);
    cyl(group, 334, P + 20, pz, 3.2, 3.2, 4, mats.brass, 12);
  }
  box(group, 330, P + 90, 582, 364, P + 96, 638, mats.darkTeak);
  // Sacred brass mandap/deity sculpture + glowing Diya oil lamp
  cyl(group, 348, P + 27, 610, 5.5, 7, 18, mats.brass, 14);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(m(9), m(1), 10, 28), mats.brass);
  halo.rotation.y = Math.PI / 2;
  halo.position.set(m(353), m(P + 36), m(610));
  group.add(halo);
  // Glowing brass Diya on front step
  cyl(group, 336, P + 20, 610, 3.5, 2, 3, mats.brass, 12);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(m(1.3), m(3.8), 8), mats.diyaFlame);
  flame.position.set(m(336), m(P + 23.5), m(610));
  group.add(flame);
  // Hanging Brass Temple Bells at entrance archway
  for (const bz of [596, 610, 624]) {
    cyl(group, 282, P + 84, bz, 0.3, 0.3, 14, mats.brass, 6);
    cyl(group, 282, P + 76, bz, 1.1, 2.8, 4.5, mats.brass, 12);
  }

  // =========================================================================
  // 4. MODERN MODULAR KITCHEN (x: 279..435, z: 647..791) + STORE
  // =========================================================================
  // East Counter Run (under sunny East window, x: 408..435, z: 650..789)
  box(group, 408, P, 650, 434, P + 34, 789, mats.oliveCabinet, { collide: true });
  box(group, 407, P + 34, 650, 435, P + 36, 789, mats.quartzCounter);
  // Stainless Sink & Gooseneck Tap under East window
  box(group, 412, P + 35.8, 704, 430, P + 36.4, 738, mats.chrome);
  cyl(group, 431, P + 42, 721, 0.7, 0.7, 12, mats.chrome, 8);
  // South Counter Run (x: 306..408, z: 764..790)
  box(group, 306, P, 764, 408, P + 34, 790, mats.oliveCabinet, { collide: true });
  box(group, 305, P + 34, 763, 408, P + 36, 791, mats.quartzCounter);
  // 4-Burner Black Glass Hob + Modern Chimney Hood
  box(group, 342, P + 36, 768, 376, P + 37.2, 787, mats.screenDark);
  box(group, 340, P + 66, 768, 378, P + 73, 790, mats.charcoalMetal);
  box(group, 353, P + 73, 779, 365, P + 130, 790, mats.charcoalMetal);
  // Upper Cream Fluted Wall Cabinets on South Wall
  box(group, 306, P + 62, 775, 338, P + 96, 790, mats.creamCabinet);
  box(group, 380, P + 62, 775, 434, P + 96, 790, mats.creamCabinet);
  // Double-Door Stainless Refrigerator (North-West Kitchen corner, x: 290..324, z: 648..678)
  box(group, 290, P, 648, 326, P + 74, 678, mats.chrome, { collide: true });
  box(group, 307.5, P + 20, 678, 308.5, P + 56, 679.5, mats.charcoalMetal);
  // Sleek Breakfast Counter Peninsula facing Dining Hall (x: 277..298, z: 716..776)
  box(group, 277, P, 716, 298, P + 36, 776, mats.darkTeak, { collide: true });
  box(group, 273, P + 36, 714, 300, P + 38.5, 778, mats.quartzCounter);
  // 2 Breakfast Bar Stools on Dining side
  for (const sz of [732, 760]) {
    cyl(group, 264, P + 13, sz, 1.2, 1.2, 26, mats.charcoalMetal, 8);
    cyl(group, 264, P + 26.5, sz, 7.5, 7.5, 2.5, mats.teakWood, 16);
  }
  // Kitchen Store Shelving (x: 369..435, z: 577..643)
  for (let sy = 16; sy <= 76; sy += 20) {
    box(group, 371, P + sy, 579, 433, P + sy + 1.8, 594, mats.teakWood);
  }

  // =========================================================================
  // 5. ALL 4 LUXURY BEDROOMS, OPEN WALK-IN DRESSES & 5 BATHROOMS
  // =========================================================================
  // --- Parents' Master Suite (x: 9..177, z: 795..987) ---
  addBed(68, 886, 'W', mats.bedThrow1, mats.accentWall);
  box(group, 34, P + 0.2, 836, 134, P + 0.7, 944, mats.rug, { castShadow: false });
  // TV & Floating Console on East wall of Parents' Master
  box(group, 162, P + 10, 854, 176, P + 22, 932, mats.teakWood, { collide: true });
  box(group, 174.5, P + 34, 868, 176.8, P + 66, 918, mats.screenDark);
  // Cozy Armchair near South Verandah Window
  box(group, 24, P, 948, 52, P + 15, 976, mats.sofaFabric, { collide: true });
  box(group, 24, P + 15, 948, 30, P + 31, 976, mats.teakWood);
  addPottedPlant(22, P, 812, 1.0, mats.terracotta);
  // Open Master Dress (x: 109..177, z: 713..791) + Master Bath (x: 9..105, z: 713..791)
  addWardrobe(154, 715, 176, 788);
  addBathroomFixtures(9, 713, 105, 791, 'N');

  // --- Bedroom 2 (Mid-East, x: 279..435, z: 405..573) ---
  addBed(366, 514, 'S', mats.bedThrow2, mats.sageWall);
  box(group, 314, P + 0.2, 444, 418, P + 0.7, 540, mats.rug, { castShadow: false });
  // Study / Dressing Desk on West wall of Bed 2
  box(group, 281, P + 27, 480, 303, P + 29, 536, mats.teakWood, { collide: true });
  box(group, 282, P, 481, 285, P + 27, 535, mats.charcoalMetal);
  addPottedPlant(418, P, 422, 1.0, mats.brass);
  // Suite 2 Open Dress (x: 279..341, z: 329..401) + Bath 2 (x: 345..435, z: 329..401)
  addWardrobe(280, 331, 302, 398);
  addBathroomFixtures(345, 329, 435, 401, 'N');

  // --- Bedroom 3 (North-West, x: 9..165, z: 81..249) ---
  addBed(68, 165, 'W', mats.bedThrow3, mats.sageWall);
  box(group, 34, P + 0.2, 118, 134, P + 0.7, 214, mats.rug, { castShadow: false });
  // Wardrobe & Desk along East wall
  box(group, 142, P + 27, 106, 164, P + 29, 162, mats.teakWood, { collide: true });
  addPottedPlant(148, P, 94, 0.95, mats.terracotta);
  // Suite 3 Open Dress (x: 103..165, z: 253..325) + Bath 3 (x: 9..99, z: 253..325)
  addWardrobe(142, 255, 164, 322);
  addBathroomFixtures(9, 253, 99, 325, 'S');

  // --- Bedroom 4 (North-East, x: 279..435, z: 81..249) ---
  addBed(372, 165, 'E', mats.bedThrow4, mats.accentWall);
  box(group, 306, P + 0.2, 118, 406, P + 0.7, 214, mats.rug, { castShadow: false });
  box(group, 281, P + 27, 106, 303, P + 29, 162, mats.teakWood, { collide: true });
  addPottedPlant(294, P, 94, 0.95, mats.brass);
  // Suite 4 Open Dress (x: 279..341, z: 253..325) + Bath 4 (x: 345..435, z: 253..325)
  addWardrobe(280, 255, 302, 322);
  addBathroomFixtures(345, 253, 435, 325, 'S');

  // --- Common Bath (x: 87..171, z: 429..493) ---
  addBathroomFixtures(87, 429, 171, 493, 'N');

  // =========================================================================
  // 6. SKYLIT FAMILY STUDY LOBBY (x: 169..275, z: 81..329)
  // =========================================================================
  // Custom Double Teak Study Desk under North window & Skylight #1
  box(group, 182, P + 28, 84, 262, P + 30.5, 110, mats.teakWood, { collide: true });
  box(group, 184, P, 86, 188, P + 28, 108, mats.charcoalMetal);
  box(group, 256, P, 86, 260, P + 28, 108, mats.charcoalMetal);
  // 2 Modern Study Chairs
  for (const cx of [204, 240]) {
    box(group, cx - 8, P + 16, 114, cx + 8, P + 18.5, 130, mats.tealCushion);
    cyl(group, cx, P + 8, 122, 1.1, 1.1, 16, mats.charcoalMetal, 8);
    box(group, cx - 8, P + 18, 128, cx + 8, P + 34, 130.5, mats.darkTeak);
  }
  // Laptop & Warm Brass Study Lamp on Desk
  box(group, 198, P + 30.5, 92, 212, P + 31.2, 102, mats.charcoalMetal);
  box(group, 198, P + 31.2, 91.5, 212, P + 40, 92.2, mats.screenDark);
  cyl(group, 248, P + 38, 94, 1.5, 3.5, 14, mats.brass, 10);
  // Floor-to-ceiling Library Bookshelf on West Study Lobby Wall (x: 169..182, z: 120..192)
  box(group, 169, P, 120, 182, P + 92, 192, mats.darkTeak, { collide: true });
  const bookColors = [mats.accentCushion, mats.tealCushion, mats.mustardCushion, mats.bedLinen, mats.oliveCabinet];
  for (let sy = 14; sy <= 76; sy += 16) {
    box(group, 170, P + sy, 122, 182, P + sy + 1.5, 190, mats.teakWood);
    for (let bz = 126; bz <= 184; bz += 8) {
      box(group, 173, P + sy + 1.5, bz, 181, P + sy + 11 + (bz % 4), bz + 4.5, bookColors[(bz + sy) % bookColors.length]);
    }
  }

  // =========================================================================
  // 7. COVERED FRONT VERANDAH (x: 0..252, z: 996..1104) — INDIAN JHOOLA SWING!
  // =========================================================================
  // Signature Carved Burma Teak & Brass Hanging Jhoola (Swing) on West side of Verandah!
  const jx = 64;
  const jz = 1044;
  box(group, jx - 28, P + 17, jz - 12, jx + 28, P + 21, jz + 12, mats.darkTeak, { collide: true });
  box(group, jx - 26, P + 21, jz - 10, jx + 26, P + 25, jz + 10, mats.sofaFabric);
  box(group, jx - 28, P + 21, jz - 13, jx + 28, P + 38, jz - 10, mats.teakWood);
  box(group, jx - 22, P + 25, jz - 10, jx - 10, P + 35, jz - 4, mats.accentCushion);
  box(group, jx + 10, P + 25, jz - 10, jx + 22, P + 35, jz - 4, mats.mustardCushion);
  // Brass suspension chains up to the wooden verandah soffit
  for (const cx of [jx - 26, jx + 26]) {
    cyl(group, cx, P + 72, jz - 9, 0.6, 0.6, 102, mats.brass, 8);
    cyl(group, cx, P + 72, jz + 9, 0.6, 0.6, 102, mats.brass, 8);
  }
  // Verandah Chai Table & Cane Lounge Chairs near Verandah East Edge
  cyl(group, 168, P + 19, 1068, 12, 12, 1.5, mats.brass, 18);
  cyl(group, 168, P + 9.5, 1068, 2, 3, 19, mats.darkTeak, 10);
  addPottedPlant(22, P, 1076, 1.2, mats.terracotta);
  addPottedPlant(228, P, 1076, 1.15, mats.terracotta);

  // =========================================================================
  // 8. WEST OPEN-TO-SKY LIGHT COURTYARD (x: 0..78, z: 334..704)
  // =========================================================================
  // Serene Shallow Water Reflection Trough along West Blind Wall (x: 4..26, z: 480..650)
  box(group, 4, P - 4, 480, 28, P + 6, 650, mats.kotaStone, { collide: true });
  box(group, 7, P + 4.5, 483, 25, P + 5.5, 647, mats.water, { castShadow: false });
  // Floating lotus pads in reflection pool
  for (const lz of [515, 555, 595, 625]) {
    cyl(group, 16, P + 5.8, lz, 4.5, 4.5, 0.4, mats.leafBright, 12);
  }
  // Teak Courtyard Bench facing Dining Hall sliding glass
  box(group, 10, P - 4, 388, 32, P + 14, 444, mats.teakWood, { collide: true });
  // Tropical Bamboo & Palms along West Courtyard
  for (const pz of [356, 462, 668, 690]) {
    addPottedPlant(18, P - 4, pz, 1.55, mats.terracotta);
  }

  return group;
}
