import * as THREE from 'three';
import { PLOT, m, SKYLIGHTS } from './planData.js';

export function buildArchitecture(scene, mats) {
  const houseGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const neighborGroup = new THREE.Group();
  scene.add(houseGroup);
  scene.add(roofGroup);
  scene.add(neighborGroup);

  const colliders = []; // { minX, maxX, minZ, maxZ, minY, maxY, doorRef? }
  const walkableSurfaces = []; // { minX, maxX, minZ, maxZ, y }
  const doors = []; // interactive doors
  const interiorLights = []; // warm fixtures controlled by time-of-day

  const P = PLOT.PLINTH; // 20"
  const H = PLOT.WALL_H; // 132"
  const TOP = P + H; // 152"
  const ROOF_Y = TOP + PLOT.SLAB_T; // 158"

  function addBox(parent, x1, y1, z1, x2, y2, z2, mat, opts = {}) {
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);
    const d = Math.abs(z2 - z1);
    if (w < 0.01 || h < 0.01 || d < 0.01) return null;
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
  // 1. FLOOR SLABS & PLINTH (EXACT FOOTPRINT)
  // =========================================================================
  // Plinth solid foundation base under main house (excluding West Light Court)
  addBox(houseGroup, 0, 0, 72, 444, P - 1, 334, mats.travertine, { collide: false });
  addBox(houseGroup, 78, 0, 334, 444, P - 1, 704, mats.travertine, { collide: false });
  addBox(houseGroup, 0, 0, 704, 444, P - 1, 996, mats.travertine, { collide: false });
  addBox(houseGroup, 181, 0, 996, 444, P - 1, 1020, mats.travertine, { collide: false });

  // Covered Front Verandah Plinth (Exact 21'0" x 9'0"/7'0": x = 0..252, z = 996..1104)
  addBox(houseGroup, 0, 0, 996, 252, P, 1104, mats.kotaStone, { walkable: true });
  // Compact front entrance steps from South Front Lawn up to Verandah (24" run)
  const stepWidths = [
    { z1: 1104, z2: 1112, y: 14 },
    { z1: 1112, z2: 1120, y: 8 },
    { z1: 1120, z2: 1128, y: 3 },
  ];
  for (const st of stepWidths) {
    addBox(houseGroup, 126, 0, st.z1, 246, st.y, st.z2, mats.kotaStone, { walkable: true });
  }
  // Side steps from Car Porch up to Verandah
  addBox(houseGroup, 252, 0, 1024, 262, 13, 1094, mats.kotaStone, { walkable: true });
  addBox(houseGroup, 262, 0, 1024, 272, 6.5, 1094, mats.kotaStone, { walkable: true });

  // Room-specific floor finishes (top at y = P)
  // Big Drawing Room + Dining & Family Hall + Study Lobby + Stair Hall -> Italian White Marble
  addBox(houseGroup, 179, P - 1, 793, 437, P, 1013, mats.marbleFloor, { walkable: true, castShadow: false });
  addBox(houseGroup, 85, P - 1, 327, 277, P, 795, mats.marbleFloor, { walkable: true, castShadow: false });
  addBox(houseGroup, 167, P - 1, 79, 277, P, 329, mats.marbleFloor, { walkable: true, castShadow: false });

  // 4 Bedrooms + Walk-in Open Dresses -> Warm Burma Teak Wood Planks
  addBox(houseGroup, 7, P - 1, 793, 179, P, 989, mats.teakFloor, { walkable: true, castShadow: false }); // Parents Master
  addBox(houseGroup, 107, P - 1, 711, 179, P, 795, mats.teakFloor, { walkable: true, castShadow: false }); // Parents Dress
  addBox(houseGroup, 277, P - 1, 403, 437, P, 575, mats.teakFloor, { walkable: true, castShadow: false }); // Bed 2
  addBox(houseGroup, 277, P - 1, 327, 343, P, 405, mats.teakFloor, { walkable: true, castShadow: false }); // Dress 2
  addBox(houseGroup, 7, P - 1, 79, 167, P, 251, mats.teakFloor, { walkable: true, castShadow: false }); // Bed 3
  addBox(houseGroup, 101, P - 1, 251, 167, P, 327, mats.teakFloor, { walkable: true, castShadow: false }); // Dress 3
  addBox(houseGroup, 277, P - 1, 79, 437, P, 251, mats.teakFloor, { walkable: true, castShadow: false }); // Bed 4
  addBox(houseGroup, 277, P - 1, 251, 343, P, 327, mats.teakFloor, { walkable: true, castShadow: false }); // Dress 4

  // Modern Modular Kitchen + Kitchen Store -> Warm Matte Porcelain
  addBox(houseGroup, 277, P - 1, 645, 437, P, 793, mats.kitchenTile, { walkable: true, castShadow: false });
  addBox(houseGroup, 367, P - 1, 575, 437, P, 645, mats.kitchenTile, { walkable: true, castShadow: false });

  // East Puja Mandir -> Pure Makrana White Marble
  addBox(houseGroup, 277, P - 1, 575, 367, P + 0.5, 645, mats.mandirMarble, { walkable: true, castShadow: false });

  // All 5 Bathrooms -> Warm Travertine / Terrazzo Tile
  addBox(houseGroup, 7, P - 1, 711, 107, P, 793, mats.bathTile, { walkable: true, castShadow: false }); // Master Bath
  addBox(houseGroup, 85, P - 1, 427, 173, P, 495, mats.bathTile, { walkable: true, castShadow: false }); // Common Bath
  addBox(houseGroup, 343, P - 1, 327, 437, P, 403, mats.bathTile, { walkable: true, castShadow: false }); // Bath 2
  addBox(houseGroup, 7, P - 1, 251, 101, P, 327, mats.bathTile, { walkable: true, castShadow: false }); // Bath 3
  addBox(houseGroup, 343, P - 1, 251, 437, P, 327, mats.bathTile, { walkable: true, castShadow: false }); // Bath 4

  // West Open-to-Sky Light Court Floor (slightly recessed stone & pebble garden court)
  addBox(houseGroup, 0, 0, 334, 78, P - 4, 704, mats.pebble, { walkable: true, castShadow: false });
  // Stepping stone path along West Light Court
  for (let z = 365; z <= 675; z += 36) {
    addBox(houseGroup, 22, P - 4, z - 12, 64, P - 2.5, z + 12, mats.kotaStone, { walkable: true, castShadow: false });
  }

  // Outer Garden Utility Store floor (Exact 8'10" x 6'0": x = 169..275, z = 0..72)
  addBox(houseGroup, 169, 0, 0, 275, 4, 72, mats.kotaStone, { walkable: true, castShadow: false });

  // =========================================================================
  // 2. SMART WALL BUILDER WITH WINDOWS, DOORS, SLIDING GLASS & OPEN PORTALS
  // =========================================================================
  function createInteractiveDoor(axis, fixedCenter, thickness, from, to, sillY, headY, spec) {
    const width = to - from;
    const height = headY - sillY;
    const isZWall = axis === 'z'; // Wall runs along X (fixed Z)
    const pivotGroup = new THREE.Group();

    const frameT = 2.2;
    const leafT = 2.0;

    // Jamb frame
    if (isZWall) {
      addBox(houseGroup, from, sillY, fixedCenter - thickness / 2 - 0.5, from + frameT, headY, fixedCenter + thickness / 2 + 0.5, mats.darkTeak);
      addBox(houseGroup, to - frameT, sillY, fixedCenter - thickness / 2 - 0.5, to, headY, fixedCenter + thickness / 2 + 0.5, mats.darkTeak);
      addBox(houseGroup, from, headY - frameT, fixedCenter - thickness / 2 - 0.5, to, headY, fixedCenter + thickness / 2 + 0.5, mats.darkTeak);
    } else {
      addBox(houseGroup, fixedCenter - thickness / 2 - 0.5, sillY, from, fixedCenter + thickness / 2 + 0.5, headY, from + frameT, mats.darkTeak);
      addBox(houseGroup, fixedCenter - thickness / 2 - 0.5, sillY, to - frameT, fixedCenter + thickness / 2 + 0.5, headY, to, mats.darkTeak);
      addBox(houseGroup, fixedCenter - thickness / 2 - 0.5, headY - frameT, from, fixedCenter + thickness / 2 + 0.5, headY, to, mats.darkTeak);
    }

    if (spec.type === 'open') return; // 0-door walk-in portal

    const clearW = width - frameT * 2;
    const clearH = height - frameT;

    // Dynamic collider box (disabled when open)
    const doorCollider = isZWall
      ? {
          minX: m(from), maxX: m(to),
          minZ: m(fixedCenter - thickness / 2), maxZ: m(fixedCenter + thickness / 2),
          minY: m(sillY), maxY: m(headY),
          active: true,
        }
      : {
          minX: m(fixedCenter - thickness / 2), maxX: m(fixedCenter + thickness / 2),
          minZ: m(from), maxZ: m(to),
          minY: m(sillY), maxY: m(headY),
          active: true,
        };
    colliders.push(doorCollider);

    const doorCenter = isZWall
      ? new THREE.Vector3(m((from + to) / 2), m(sillY + clearH / 2), m(fixedCenter))
      : new THREE.Vector3(m(fixedCenter), m(sillY + clearH / 2), m((from + to) / 2));

    if (spec.type === 'double-door') {
      const halfW = clearW / 2 - 0.3;
      const leftPivot = new THREE.Group();
      const rightPivot = new THREE.Group();
      if (isZWall) {
        leftPivot.position.set(m(from + frameT), m(sillY), m(fixedCenter));
        rightPivot.position.set(m(to - frameT), m(sillY), m(fixedCenter));
      } else {
        leftPivot.position.set(m(fixedCenter), m(sillY), m(from + frameT));
        rightPivot.position.set(m(fixedCenter), m(sillY), m(to - frameT));
      }

      const buildLeaf = (pivot, dirSign) => {
        const leafGeo = isZWall
          ? new THREE.BoxGeometry(m(halfW), m(clearH), m(leafT))
          : new THREE.BoxGeometry(m(leafT), m(clearH), m(halfW));
        const leaf = new THREE.Mesh(leafGeo, mats.darkTeak);
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        if (isZWall) leaf.position.set(m((halfW / 2) * dirSign), m(clearH / 2), 0);
        else leaf.position.set(0, m(clearH / 2), m((halfW / 2) * dirSign));
        pivot.add(leaf);

        // Modern Indian vertical fluted brass accent strip & long pull handle
        const handleGeo = new THREE.CylinderGeometry(m(0.55), m(0.55), m(32), 10);
        for (const side of [-1, 1]) {
          const handle = new THREE.Mesh(handleGeo, mats.brass);
          if (isZWall) handle.position.set(m((halfW - 4) * dirSign), m(40), m(side * 2.2));
          else handle.position.set(m(side * 2.2), m(40), m((halfW - 4) * dirSign));
          pivot.add(handle);
        }
        // Decorative brass horizontal grooves
        for (let gy = 18; gy <= clearH - 16; gy += 16) {
          const stripGeo = isZWall
            ? new THREE.BoxGeometry(m(halfW - 6), m(0.5), m(leafT + 0.3))
            : new THREE.BoxGeometry(m(leafT + 0.3), m(0.5), m(halfW - 6));
          const strip = new THREE.Mesh(stripGeo, mats.brass);
          if (isZWall) strip.position.set(m((halfW / 2) * dirSign), m(gy), 0);
          else strip.position.set(0, m(gy), m((halfW / 2) * dirSign));
          pivot.add(strip);
        }
      };

      buildLeaf(leftPivot, 1);
      buildLeaf(rightPivot, -1);
      houseGroup.add(leftPivot);
      houseGroup.add(rightPivot);

      doors.push({
        label: spec.label || 'Main Entrance Double Door',
        type: 'double',
        leftPivot,
        rightPivot,
        swingDir: spec.swingDir ?? -1,
        center: doorCenter,
        collider: doorCollider,
        isOpen: false,
        progress: 0,
      });
      return;
    }

    if (spec.type === 'sliding-glass') {
      // Fixed pane + Sliding pane
      const panelW = clearW / 2 + 1;
      const fixedMesh = new THREE.Group();
      const slideGroup = new THREE.Group();

      const buildGlassPanel = (grp, offset) => {
        const frameM = mats.charcoalMetal;
        const bW = 2.2;
        if (isZWall) {
          addBox(grp, offset, 0, -1.5, offset + panelW, bW, 1.5, frameM);
          addBox(grp, offset, clearH - bW, -1.5, offset + panelW, clearH, 1.5, frameM);
          addBox(grp, offset, 0, -1.5, offset + bW, clearH, 1.5, frameM);
          addBox(grp, offset + panelW - bW, 0, -1.5, offset + panelW, clearH, 1.5, frameM);
          addBox(grp, offset + bW, bW, -0.3, offset + panelW - bW, clearH - bW, 0.3, mats.glass, { castShadow: false });
        } else {
          addBox(grp, -1.5, 0, offset, 1.5, bW, offset + panelW, frameM);
          addBox(grp, -1.5, clearH - bW, offset, 1.5, clearH, offset + panelW, frameM);
          addBox(grp, -1.5, 0, offset, 1.5, clearH, offset + bW, frameM);
          addBox(grp, -1.5, 0, offset + panelW - bW, 1.5, clearH, offset + panelW, frameM);
          addBox(grp, -0.3, bW, offset + bW, 0.3, clearH - bW, offset + panelW - bW, mats.glass, { castShadow: false });
        }
      };

      if (isZWall) {
        fixedMesh.position.set(m(from + frameT), m(sillY), m(fixedCenter - 1.5));
        slideGroup.position.set(m(from + frameT + clearW / 2 - 1), m(sillY), m(fixedCenter + 1.5));
      } else {
        fixedMesh.position.set(m(fixedCenter - 1.5), m(sillY), m(from + frameT));
        slideGroup.position.set(m(fixedCenter + 1.5), m(sillY), m(from + frameT + clearW / 2 - 1));
      }

      buildGlassPanel(fixedMesh, 0);
      buildGlassPanel(slideGroup, 0);
      houseGroup.add(fixedMesh);
      houseGroup.add(slideGroup);

      doors.push({
        label: spec.label || 'Courtyard Sliding Glass Door',
        type: 'sliding',
        slideGroup,
        axis: isZWall ? 'x' : 'z',
        basePos: isZWall ? slideGroup.position.x : slideGroup.position.z,
        slideDist: -m(clearW * 0.46),
        center: doorCenter,
        collider: doorCollider,
        isOpen: false,
        progress: 0,
      });
      return;
    }

    // Standard single hinged teak door
    if (isZWall) {
      pivotGroup.position.set(m(from + frameT), m(sillY), m(fixedCenter));
    } else {
      pivotGroup.position.set(m(fixedCenter), m(sillY), m(from + frameT));
    }

    const leafGeo = isZWall
      ? new THREE.BoxGeometry(m(clearW), m(clearH), m(leafT))
      : new THREE.BoxGeometry(m(leafT), m(clearH), m(clearW));
    const leaf = new THREE.Mesh(leafGeo, spec.glassDoor ? mats.darkTeak : mats.teakWood);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    if (isZWall) leaf.position.set(m(clearW / 2), m(clearH / 2), 0);
    else leaf.position.set(0, m(clearH / 2), m(clearW / 2));
    pivotGroup.add(leaf);

    // Brass lever handle
    const knobGeo = new THREE.BoxGeometry(m(4.5), m(1.1), m(3.2));
    const knob = new THREE.Mesh(knobGeo, mats.brass);
    if (isZWall) knob.position.set(m(clearW - 5), m(38), 0);
    else knob.position.set(0, m(38), m(clearW - 5));
    pivotGroup.add(knob);

    houseGroup.add(pivotGroup);

    doors.push({
      label: spec.label || 'Room Door',
      type: 'single',
      pivot: pivotGroup,
      swingDir: spec.swingDir ?? 1,
      center: doorCenter,
      collider: doorCollider,
      isOpen: false,
      progress: 0,
    });
  }

  function buildWindow(axis, fixedCenter, thickness, from, to, sillY, headY, frosted = false) {
    const isZWall = axis === 'z';
    const fT = 2.0;
    const matFrame = mats.charcoalMetal;
    const matGlass = frosted ? mats.frostedGlass : mats.glass;
    const w = to - from;
    const mullions = w > 72 ? 2 : w > 42 ? 1 : 0;

    if (isZWall) {
      // Perimeter charcoal aluminum frame
      addBox(houseGroup, from, sillY, fixedCenter - 2.5, to, sillY + fT, fixedCenter + 2.5, matFrame);
      addBox(houseGroup, from, headY - fT, fixedCenter - 2.5, to, headY, fixedCenter + 2.5, matFrame);
      addBox(houseGroup, from, sillY, fixedCenter - 2.5, from + fT, headY, fixedCenter + 2.5, matFrame);
      addBox(houseGroup, to - fT, sillY, fixedCenter - 2.5, to, headY, fixedCenter + 2.5, matFrame);
      // Stone window sill ledge
      addBox(houseGroup, from - 1, sillY - 1.2, fixedCenter - thickness / 2 - 1.5, to + 1, sillY + 0.5, fixedCenter + thickness / 2 + 1.5, mats.travertine);
      // Mullions
      for (let i = 1; i <= mullions; i++) {
        const mx = from + (w * i) / (mullions + 1);
        addBox(houseGroup, mx - 0.9, sillY + fT, fixedCenter - 1.6, mx + 0.9, headY - fT, fixedCenter + 1.6, matFrame);
      }
      // Glass pane (does NOT cast shadow so real sunlight streams inside!)
      addBox(houseGroup, from + fT, sillY + fT, fixedCenter - 0.3, to - fT, headY - fT, fixedCenter + 0.3, matGlass, { castShadow: false });
    } else {
      addBox(houseGroup, fixedCenter - 2.5, sillY, from, fixedCenter + 2.5, sillY + fT, to, matFrame);
      addBox(houseGroup, fixedCenter - 2.5, headY - fT, from, fixedCenter + 2.5, headY, to, matFrame);
      addBox(houseGroup, fixedCenter - 2.5, sillY, from, fixedCenter + 2.5, headY, from + fT, matFrame);
      addBox(houseGroup, fixedCenter - 2.5, sillY, to - fT, fixedCenter + 2.5, headY, to, matFrame);
      addBox(houseGroup, fixedCenter - thickness / 2 - 1.5, sillY - 1.2, from - 1, fixedCenter + thickness / 2 + 1.5, sillY + 0.5, to + 1, mats.travertine);
      for (let i = 1; i <= mullions; i++) {
        const mz = from + (w * i) / (mullions + 1);
        addBox(houseGroup, fixedCenter - 1.6, sillY + fT, mz - 0.9, fixedCenter + 1.6, headY - fT, mz + 0.9, matFrame);
      }
      addBox(houseGroup, fixedCenter - 0.3, sillY + fT, from + fT, fixedCenter + 0.3, headY - fT, to - fT, matGlass, { castShadow: false });
    }
  }

  function addWallWithOpenings(axis, fixedMin, fixedMax, start, end, yBot, yTop, mat, openings = []) {
    const isZWall = axis === 'z';
    const fixedCenter = (fixedMin + fixedMax) / 2;
    const thickness = fixedMax - fixedMin;
    const sorted = [...openings].sort((a, b) => a.from - b.from);
    let cursor = start;

    for (const op of sorted) {
      if (op.from > cursor) {
        if (isZWall) addBox(houseGroup, cursor, yBot, fixedMin, op.from, yTop, fixedMax, mat, { collide: true });
        else addBox(houseGroup, fixedMin, yBot, cursor, fixedMax, yTop, op.from, mat, { collide: true });
      }
      const sillY = op.sillY ?? yBot;
      const headY = op.headY ?? (yBot + 86);
      // Spandrel below opening
      if (sillY > yBot + 0.5) {
        if (isZWall) addBox(houseGroup, op.from, yBot, fixedMin, op.to, sillY, fixedMax, mat, { collide: true });
        else addBox(houseGroup, fixedMin, yBot, op.from, fixedMax, sillY, op.to, mat, { collide: true });
      }
      // Header above opening
      if (headY < yTop - 0.5) {
        if (isZWall) addBox(houseGroup, op.from, headY, fixedMin, op.to, yTop, fixedMax, mat, { collide: false });
        else addBox(houseGroup, fixedMin, headY, op.from, fixedMax, yTop, op.to, mat, { collide: false });
      }

      if (op.type === 'window' || op.type === 'ventilator') {
        buildWindow(axis, fixedCenter, thickness, op.from, op.to, sillY, headY, op.type === 'ventilator');
        // Block player from walking through windows
        if (isZWall) {
          colliders.push({ minX: m(op.from), maxX: m(op.to), minZ: m(fixedMin), maxZ: m(fixedMax), minY: m(yBot), maxY: m(yTop) });
        } else {
          colliders.push({ minX: m(fixedMin), maxX: m(fixedMax), minZ: m(op.from), maxZ: m(op.to), minY: m(yBot), maxY: m(yTop) });
        }
      } else {
        createInteractiveDoor(axis, fixedCenter, thickness, op.from, op.to, sillY, headY, op);
      }

      cursor = op.to;
    }

    if (cursor < end) {
      if (isZWall) addBox(houseGroup, cursor, yBot, fixedMin, end, yTop, fixedMax, mat, { collide: true });
      else addBox(houseGroup, fixedMin, yBot, cursor, fixedMax, yTop, end, mat, { collide: true });
    }
  }

  // =========================================================================
  // 3. EXACT OUTER SHELL WALLS (9" THICK)
  // =========================================================================
  // North Outer Wall (z = 72..81, x = 0..444)
  addWallWithOpenings('z', 72, 81, 0, 444, P, TOP, mats.extWall, [
    { from: 45, to: 129, sillY: P + 28, headY: P + 92, type: 'window' }, // Bed 3 North Window
    { from: 192, to: 252, sillY: P + 28, headY: P + 96, type: 'window' }, // Study Lobby North Window
    { from: 315, to: 399, sillY: P + 28, headY: P + 92, type: 'window' }, // Bed 4 North Window
  ]);

  // West Outer Wall — North Section (Bed 3 & Bath 3, x = 0..9, z = 81..334)
  addWallWithOpenings('x', 0, 9, 81, 334, P, TOP, mats.extWall, []);
  // West Outer Wall — South Section (Master Bath & Parents Master, x = 0..9, z = 704..996)
  addWallWithOpenings('x', 0, 9, 704, 996, P, TOP, mats.extWall, []);

  // West Light Court Enclosure Walls (North, East, South of the 6'6" x 30'10" Courtyard)
  // Bath 3 South Outer Wall (z = 325..334, x = 9..87)
  addWallWithOpenings('z', 325, 334, 9, 87, P, TOP, mats.extWall, [
    { from: 28, to: 68, sillY: P + 66, headY: P + 98, type: 'ventilator' },
  ]);
  // Master Bath North Outer Wall (z = 704..713, x = 9..87)
  addWallWithOpenings('z', 704, 713, 9, 87, P, TOP, mats.extWall, [
    { from: 28, to: 68, sillY: P + 66, headY: P + 98, type: 'ventilator' },
  ]);
  // Courtyard East Outer Wall (x = 78..87, z = 334..704) — Huge Courtyard Glazing!
  addWallWithOpenings('x', 78, 87, 334, 704, P, TOP, mats.extWall, [
    { from: 344, to: 410, sillY: P + 22, headY: P + 112, type: 'window' }, // Tall Staircase Daylight Window
    { from: 446, to: 478, sillY: P + 66, headY: P + 98, type: 'ventilator' }, // Common Bath Ventilator
    { from: 522, to: 678, sillY: P, headY: P + 102, type: 'sliding-glass', label: 'West Light Courtyard Sliding Door' }, // 13' Wide Courtyard Slider!
  ]);

  // East Outer Wall (x = 435..444, z = 81..1020) — Unobstructed Morning Sun Windows!
  addWallWithOpenings('x', 435, 444, 81, 1020, P, TOP, mats.extWall, [
    { from: 117, to: 213, sillY: P + 28, headY: P + 94, type: 'window' }, // Bed 4 East Window
    { from: 273, to: 305, sillY: P + 66, headY: P + 98, type: 'ventilator' }, // Bath 4 Vent
    { from: 349, to: 381, sillY: P + 66, headY: P + 98, type: 'ventilator' }, // Bath 2 Vent
    { from: 441, to: 537, sillY: P + 28, headY: P + 94, type: 'window' }, // Bed 2 East Window
    { from: 595, to: 625, sillY: P + 66, headY: P + 96, type: 'ventilator' }, // Kitchen Store Vent
    { from: 675, to: 763, sillY: P + 44, headY: P + 96, type: 'window' }, // Modular Kitchen East Window
    { from: 830, to: 976, sillY: P + 16, headY: P + 102, type: 'window' }, // Big Drawing Room East Panoramic Glass
  ]);

  // South Outer Wall — Parents' Master (z = 987..996, x = 9..181)
  addWallWithOpenings('z', 987, 996, 9, 181, P, TOP, mats.extWall, [
    { from: 24, to: 108, sillY: P + 22, headY: P + 96, type: 'window' }, // Parents Master South Window
    { from: 122, to: 162, sillY: P, headY: P + 88, type: 'door', swingDir: -1, label: `Parents' Master Private Verandah Door` }, // 3'4" Private Door!
  ]);

  // Stepped (+2'0") Connector Wall between Parents' Master & Big Drawing Room
  // Placed at x = 172..181 so Big Drawing Room keeps full 254" (21'2") clear width (x = 181..435)!
  addBox(houseGroup, 172, P, 996, 181, TOP, 1020, mats.travertine, { collide: true });

  // South Outer Wall — Big Drawing Room Stepped Pavilion (z = 1011..1020, x = 181..435)
  addWallWithOpenings('z', 1011, 1020, 181, 435, P, TOP, mats.travertine, [
    { from: 192, to: 248, sillY: P, headY: P + 96, type: 'double-door', swingDir: -1, label: 'Main Entrance Double Teak Door' },
    { from: 268, to: 412, sillY: P + 16, headY: P + 102, type: 'window' }, // Panoramic South Pavilion Window
  ]);

  // =========================================================================
  // 4. EXACT INTERNAL PARTITION WALLS (4" THICK)
  // =========================================================================
  // --- North Bedrooms & Skylit Study Lobby ---
  // Wall between Bed 3 / Dress 3 and Study Lobby (x = 165..169, z = 81..329)
  addWallWithOpenings('x', 165, 169, 81, 329, P, TOP, mats.intWall, [
    { from: 205, to: 243, sillY: P, headY: P + 86, type: 'door', swingDir: -1, label: 'Bedroom 3 Door' },
  ]);
  // Wall between Study Lobby and Bed 4 / Dress 4 (x = 275..279, z = 81..329)
  addWallWithOpenings('x', 275, 279, 81, 329, P, TOP, mats.intWall, [
    { from: 205, to: 243, sillY: P, headY: P + 86, type: 'door', swingDir: 1, label: 'Bedroom 4 Door' },
  ]);
  // Wall south of Bed 3 (z = 249..253, x = 9..165) -> 0-Door Open Walk-in Dress 3!
  addWallWithOpenings('z', 249, 253, 9, 165, P, TOP, mats.intWall, [
    { from: 112, to: 156, sillY: P, headY: P + 90, type: 'open' },
  ]);
  // Wall between Bath 3 and Open Dress 3 (x = 99..103, z = 253..325) -> 1-Door Bath 3
  addWallWithOpenings('x', 99, 103, 253, 325, P, TOP, mats.intWall, [
    { from: 271, to: 305, sillY: P, headY: P + 84, type: 'door', swingDir: -1, label: 'Bath 3 Door' },
  ]);
  // Wall south of Bed 4 (z = 249..253, x = 279..435) -> 0-Door Open Walk-in Dress 4!
  addWallWithOpenings('z', 249, 253, 279, 435, P, TOP, mats.intWall, [
    { from: 288, to: 332, sillY: P, headY: P + 90, type: 'open' },
  ]);
  // Wall between Open Dress 4 and Bath 4 (x = 341..345, z = 253..325) -> 1-Door Bath 4
  addWallWithOpenings('x', 341, 345, 253, 325, P, TOP, mats.intWall, [
    { from: 271, to: 305, sillY: P, headY: P + 84, type: 'door', swingDir: 1, label: 'Bath 4 Door' },
  ]);

  // Wall separating North Baths & Suite 2 / Stairs (z = 325..329)
  addBox(houseGroup, 87, P, 325, 169, TOP, 329, mats.intWall, { collide: true }); // Behind Dress 3 / Stairs north wall
  addBox(houseGroup, 275, P, 325, 435, TOP, 329, mats.intWall, { collide: true }); // Between Dress4/Bath4 and Dress2/Bath2

  // --- Mid-East Suite 2 (Open Dress 2 + Bath 2 + Bedroom 2) ---
  // West wall of Suite 2 & Bed 2 (x = 275..279, z = 329..577)
  addWallWithOpenings('x', 275, 279, 329, 577, P, TOP, mats.intWall, [
    { from: 416, to: 454, sillY: P, headY: P + 86, type: 'door', swingDir: 1, label: 'Bedroom 2 Door' },
  ]);
  // Wall between Dress 2/Bath 2 and Bed 2 (z = 401..405, x = 279..435) -> 0-Door Open Walk-in Dress 2!
  addWallWithOpenings('z', 401, 405, 279, 435, P, TOP, mats.intWall, [
    { from: 288, to: 332, sillY: P, headY: P + 90, type: 'open' },
  ]);
  // Wall between Open Dress 2 and Bath 2 (x = 341..345, z = 329..401) -> 1-Door Bath 2
  addWallWithOpenings('x', 341, 345, 329, 401, P, TOP, mats.intWall, [
    { from: 349, to: 383, sillY: P, headY: P + 84, type: 'door', swingDir: 1, label: 'Bath 2 Door' },
  ]);
  // Wall south of Bed 2 (z = 573..577, x = 279..435)
  addBox(houseGroup, 279, P, 573, 435, TOP, 577, mats.intWall, { collide: true });

  // --- East Puja Mandir & Attached Kitchen Store ---
  // West wall of Puja Mandir (x = 275..279, z = 577..647) -> Wide carved open portal!
  addWallWithOpenings('x', 275, 279, 577, 647, P, TOP, mats.intWall, [
    { from: 586, to: 634, sillY: P, headY: P + 92, type: 'open' },
  ]);
  // Divider between Puja Mandir & Kitchen Store (x = 365..369, z = 577..643)
  addBox(houseGroup, 365, P, 577, 369, TOP, 643, mats.intWall, { collide: true });
  // Wall south of Mandir & Kitchen Store (z = 643..647, x = 279..435) -> Kitchen Store door
  addWallWithOpenings('z', 643, 647, 279, 435, P, TOP, mats.intWall, [
    { from: 384, to: 418, sillY: P, headY: P + 84, type: 'door', swingDir: -1, label: 'Kitchen Store Door' },
  ]);

  // --- Modern Modular Kitchen ---
  // West wall of Kitchen (x = 275..279, z = 647..795) -> Open 9' wide modern Indian kitchen portal!
  addWallWithOpenings('x', 275, 279, 647, 795, P, TOP, mats.intWall, [
    { from: 662, to: 778, sillY: P, headY: P + 96, type: 'open' },
  ]);
  // South wall of Kitchen separating Kitchen from Big Drawing Room (z = 791..795, x = 275..435)
  addBox(houseGroup, 275, P, 791, 435, TOP, 795, mats.intWall, { collide: true });

  // --- Common Bath (7'0" = 84": 87..171) + Outside Basin (3'8" = 44": 175..219) ---
  // Wall between Staircase & Common Bath/Basin (z = 425..429, x = 87..223)
  addBox(houseGroup, 87, P, 425, 223, TOP, 429, mats.intWall, { collide: true });
  // East wall of Outside Basin (x = 219..223 so Outside Basin is exact 44" = 3'8" wide!)
  addBox(houseGroup, 219, P, 429, 223, TOP, 497, mats.intWall, { collide: true });
  // Wall between Common Bath & Outside Basin (x = 171..175, z = 429..493) -> 1-Door Common Bath
  addWallWithOpenings('x', 171, 175, 429, 493, P, TOP, mats.intWall, [
    { from: 445, to: 479, sillY: P, headY: P + 84, type: 'door', swingDir: -1, label: 'Common Bath Door' },
  ]);
  // South wall of Common Bath (z = 493..497, x = 87..175) — Outside Basin remains completely open to Dining!
  addBox(houseGroup, 87, P, 493, 175, TOP, 497, mats.intWall, { collide: true });

  // --- Parents' Master Suite (SW) ---
  // East wall of Parents' Master & Open M. Dress (x = 177..181, z = 704..996)
  addWallWithOpenings('x', 177, 181, 704, 996, P, TOP, mats.intWall, [
    { from: 804, to: 842, sillY: P, headY: P + 86, type: 'door', swingDir: -1, label: `Parents' Master Door` },
  ]);
  // North wall of Parents' Master Bed (z = 791..795, x = 9..177) -> 0-Door Open Walk-in Dress!
  addWallWithOpenings('z', 791, 795, 9, 177, P, TOP, mats.intWall, [
    { from: 118, to: 166, sillY: P, headY: P + 90, type: 'open' },
  ]);
  // Wall between Master Bath & Open M. Dress (x = 105..109, z = 713..791) -> 1-Door Master Bath
  addWallWithOpenings('x', 105, 109, 713, 791, P, TOP, mats.intWall, [
    { from: 735, to: 769, sillY: P, headY: P + 84, type: 'door', swingDir: -1, label: 'Master Bath Door' },
  ]);
  // North outer wall continuation above Open M. Dress facing Dining (z = 704..713, x = 87..181)
  addBox(houseGroup, 87, P, 704, 181, TOP, 713, mats.intWall, { collide: true });

  // --- Outer Garden Utility Store (Exact 8'10" x 6'0" clear: x = 169..275, z = 0..72) ---
  // North Rear Boundary Wall at z = -8..0 serves as back wall; side walls align with Study Lobby (165..169 & 275..279)
  addBox(houseGroup, 165, 0, 0, 169, 102, 72, mats.extWall, { collide: true }); // West wall
  addWallWithOpenings('x', 275, 279, 0, 72, 0, 102, mats.extWall, [
    { from: 18, to: 54, sillY: 4, headY: 86, type: 'door', swingDir: 1, label: 'Outer Utility Store Door' },
  ]);
  addBox(roofGroup, 163, 102, -4, 281, 108, 72, mats.roofTerrace);

  // =========================================================================
  // 5. WALKABLE INTERNAL U-TURN STAIRCASE TO ROOF TERRACE
  //    Exact 11'0" (132": x = 87..219) x 8'0" (96": z = 329..425)
  // =========================================================================
  // Flight 1 (South half, z = 379..425): climbs West from x = 219 to x = 129 (10 steps x 9.0" tread, y = 20..89)
  const f1Steps = 10;
  const f1StartX = 219;
  const f1Tread = 9.0;
  const rise1 = (89 - P) / f1Steps;
  for (let i = 0; i < f1Steps; i++) {
    const sx2 = f1StartX - i * f1Tread;
    const sx1 = sx2 - f1Tread;
    const syTop = P + (i + 1) * rise1;
    addBox(houseGroup, sx1, P, 379, sx2, syTop, 425, mats.marbleFloor, { walkable: true });
    // Teak nosing trim
    addBox(houseGroup, sx2 - 1.2, syTop - 1.2, 379, sx2 + 0.2, syTop + 0.1, 425, mats.darkTeak);
  }
  // Mid-landing (West half, x = 87..129 = 42" = 3'6", z = 329..425, y = 89")
  addBox(houseGroup, 87, 82, 329, 129, 89, 425, mats.marbleFloor, { walkable: true });

  // Flight 2 (North half, z = 329..375): climbs East from x = 129 to x = 219 (10 steps x 9.0" tread, y = 89..158)
  const f2Steps = 10;
  const rise2 = (ROOF_Y - 89) / f2Steps;
  for (let i = 0; i < f2Steps; i++) {
    const sx1 = 129 + i * f1Tread;
    const sx2 = sx1 + f1Tread;
    const syTop = 89 + (i + 1) * rise2;
    addBox(houseGroup, sx1, syTop - 8, 329, sx2, syTop, 375, mats.marbleFloor, { walkable: true });
    addBox(houseGroup, sx1 - 0.2, syTop - 1.2, 329, sx1 + 1.2, syTop + 0.1, 375, mats.darkTeak);
  }
  // Central teak & glass balustrade spine between Flight 1 and Flight 2
  addBox(houseGroup, 129, P, 375.5, 219, 108, 378.5, mats.glass, { castShadow: false });
  addBox(houseGroup, 129, 107, 375, 219, 110, 379, mats.darkTeak);

  // =========================================================================
  // 6. ROOF SLAB WITH EXACT SKYLIGHTS, WEST COURT VOID & STAIR MUMTY
  //    (All inside roofGroup so Cutaway Mode hides it cleanly!)
  // =========================================================================
  // Helper to add a roof slab section
  const addRoofPanel = (x1, z1, x2, z2) => {
    addBox(roofGroup, x1, TOP, z1, x2, ROOF_Y, z2, mats.roofTerrace, { walkable: true });
    // White ceiling underside
    addBox(roofGroup, x1, TOP - 0.4, z1, x2, TOP, z2, mats.intWall, { castShadow: false });
  };

  // Band 1: North edge (z = 72..118, x = 0..444)
  addRoofPanel(0, 72, 444, 118);
  // Band 2: Study Skylight row (z = 118..214) -> cut out x = 185..259!
  addRoofPanel(0, 118, 185, 214);
  addRoofPanel(259, 118, 444, 214);
  // Band 3: Between Study Skylight and Stairwell/West Court (z = 214..329, x = 0..444)
  addRoofPanel(0, 214, 444, 329);
  // Band 4: Stairwell & West Court row (z = 329..425) -> cut out West Court (0..78) & Stairwell (87..219)!
  addRoofPanel(78, 329, 87, 425);
  addRoofPanel(219, 329, 444, 425);
  // Band 5: Common Bath & Bed 2 row (z = 425..540) -> cut out West Court (0..78)!
  addRoofPanel(78, 425, 444, 540);
  // Band 6: Dining Skylight row (z = 540..660) -> cut out West Court (0..78) & Dining Skylight (140..242)!
  addRoofPanel(78, 540, 140, 660);
  addRoofPanel(242, 540, 444, 660);
  // Band 7: Between Dining Skylight & Master Bath (z = 660..704) -> cut out West Court (0..78)!
  addRoofPanel(78, 660, 444, 704);
  // Band 8: Parents' Master + Big Drawing Room (z = 704..996, x = 0..444)
  addRoofPanel(0, 704, 444, 996);
  // Band 9: Stepped (+2'0") Big Drawing Room Pavilion roof (z = 996..1028, x = 177..450)
  addRoofPanel(177, 996, 448, 1028);

  // --- Architectural Glass Roof Skylights + Teak Shading Louvers ---
  for (const sk of SKYLIGHTS) {
    const curbH = 12;
    const curbT = 4;
    // Raised white skylight curb
    addBox(roofGroup, sk.x1 - curbT, ROOF_Y, sk.z1 - curbT, sk.x2 + curbT, ROOF_Y + curbH, sk.z1, mats.extWall);
    addBox(roofGroup, sk.x1 - curbT, ROOF_Y, sk.z2, sk.x2 + curbT, ROOF_Y + curbH, sk.z2 + curbT, mats.extWall);
    addBox(roofGroup, sk.x1 - curbT, ROOF_Y, sk.z1, sk.x1, ROOF_Y + curbH, sk.z2, mats.extWall);
    addBox(roofGroup, sk.x2, ROOF_Y, sk.z1, sk.x2 + curbT, ROOF_Y + curbH, sk.z2, mats.extWall);
    // Skylight glass lid (castShadow = false so sunlight pours right through!)
    addBox(roofGroup, sk.x1, ROOF_Y + curbH - 1, sk.z1, sk.x2, ROOF_Y + curbH, sk.z2, mats.skylightGlass, { castShadow: false });
    // Slender Burma teak architectural ceiling louvers across the skylight (casts gorgeous light stripes!)
    for (let lz = sk.z1 + 12; lz < sk.z2 - 6; lz += 16) {
      addBox(roofGroup, sk.x1, TOP + 1, lz - 1, sk.x2, TOP + 5, lz + 1, mats.teakWood);
    }
  }

  // --- Roof Terrace Parapet Walls ---
  const PY = ROOF_Y + PLOT.PARAPET_H;
  addBox(roofGroup, 0, ROOF_Y, 72, 444, PY, 78, mats.extWall, { collide: true }); // North parapet
  addBox(roofGroup, 438, ROOF_Y, 78, 444, PY, 1024, mats.extWall, { collide: true }); // East parapet
  addBox(roofGroup, 0, ROOF_Y, 78, 6, PY, 334, mats.extWall, { collide: true }); // West North parapet
  addBox(roofGroup, 0, ROOF_Y, 704, 6, PY, 996, mats.extWall, { collide: true }); // West South parapet
  // Safety glass & wall around West Open-to-Sky Light Court on roof terrace
  addBox(roofGroup, 78, ROOF_Y, 329, 84, ROOF_Y + 38, 708, mats.extWall, { collide: true });
  addBox(roofGroup, 6, ROOF_Y, 329, 78, ROOF_Y + 38, 335, mats.extWall, { collide: true });
  addBox(roofGroup, 6, ROOF_Y, 702, 78, ROOF_Y + 38, 708, mats.extWall, { collide: true });
  // South Terrace Parapet with sleek modern teak/glass railing accent
  addBox(roofGroup, 6, ROOF_Y, 990, 181, ROOF_Y + 24, 996, mats.extWall, { collide: true });
  addBox(roofGroup, 181, ROOF_Y, 1018, 438, ROOF_Y + 24, 1024, mats.extWall, { collide: true });
  addBox(roofGroup, 181, ROOF_Y + 24, 1020, 438, ROOF_Y + 42, 1022, mats.glass, { castShadow: false });
  addBox(roofGroup, 181, ROOF_Y + 41, 1019, 438, ROOF_Y + 43, 1023, mats.charcoalMetal);

  // --- Staircase Headroom (Mumty) on Roof Terrace ---
  const MUMTY_H = ROOF_Y + 96;
  addBox(roofGroup, 84, ROOF_Y, 325, 222, MUMTY_H, 331, mats.extWall, { collide: true }); // North
  addBox(roofGroup, 84, ROOF_Y, 423, 222, MUMTY_H, 429, mats.extWall, { collide: true }); // South
  addBox(roofGroup, 84, ROOF_Y, 331, 90, MUMTY_H, 423, mats.extWall, { collide: true }); // West
  // Open archway on East of Mumty out onto the roof terrace
  addBox(roofGroup, 216, ROOF_Y + 84, 331, 222, MUMTY_H, 423, mats.extWall);
  addBox(roofGroup, 82, MUMTY_H, 323, 226, MUMTY_H + 6, 431, mats.roofTerrace);

  // =========================================================================
  // 7. MODERN INDIAN EXTERIOR FACADE, VERANDAH CANOPY & CAR PARKING PORCH
  // =========================================================================
  // Covered Front Verandah Roof Canopy (x = 0..252, z = 996..1110) with warm Burma Teak wood soffit!
  addBox(roofGroup, 0, TOP - 10, 996, 254, TOP - 2, 1110, mats.extWall);
  addBox(roofGroup, 2, TOP - 11.5, 998, 252, TOP - 10, 1106, mats.teakWood); // Warm wood ceiling soffit
  // Verandah Architectural Columns (Travertine stone clad + charcoal base)
  addBox(houseGroup, 6, P, 1090, 20, TOP - 10, 1104, mats.travertine, { collide: true });
  addBox(houseGroup, 112, P, 1090, 126, TOP - 10, 1104, mats.travertine, { collide: true });
  addBox(houseGroup, 236, P, 1090, 250, TOP - 10, 1104, mats.travertine, { collide: true });
  // Decorative Verandah Low Planter Wall along West front edge
  addBox(houseGroup, 6, P, 1094, 112, P + 22, 1104, mats.travertine, { collide: true });

  // Stepped (+2'0") Big Drawing Room Modern Indian Floating Pavilion Frame
  // Dramatic white concrete architectural hood framing the South facade
  addBox(roofGroup, 174, TOP + 2, 1020, 452, TOP + 12, 1044, mats.extWall); // Top cantilevered cornice
  addBox(roofGroup, 174, TOP + 0.5, 1020, 450, TOP + 2, 1042, mats.teakWood); // Warm wood under-soffit
  addBox(houseGroup, 435, P, 1020, 450, TOP + 12, 1040, mats.travertine); // Right vertical architectural fin
  // Vertical Burma Teak Privacy/Sun Louvers flanking the Drawing Room Pavilion
  for (let lx = 250; lx <= 264; lx += 4.5) {
    addBox(houseGroup, lx, P + 14, 1020, lx + 1.8, TOP, 1028, mats.teakWood);
  }
  for (let lx = 415; lx <= 432; lx += 4.5) {
    addBox(houseGroup, lx, P + 14, 1020, lx + 1.8, TOP, 1028, mats.teakWood);
  }
  // Carved Indian Jaali Screen accent on Verandah West Wing
  addBox(houseGroup, 2, P + 22, 1040, 6, TOP - 12, 1090, mats.jaali);

  // Car Parking Porch (16'0" x 18'0": x = 252..444, z = 1020..1236)
  // Modern cantilevered flat roof slab with skylight/wooden pergola slats over front edge
  addBox(roofGroup, 250, TOP - 16, 1020, 448, TOP - 8, 1210, mats.extWall);
  addBox(roofGroup, 252, TOP - 17.5, 1020, 446, TOP - 16, 1208, mats.teakWood);
  // Front pergola louver section of Car Porch (casts sun stripes onto driveway!)
  addBox(roofGroup, 250, TOP - 16, 1210, 260, TOP - 8, 1240, mats.extWall);
  addBox(roofGroup, 438, TOP - 16, 1210, 448, TOP - 8, 1240, mats.extWall);
  addBox(roofGroup, 250, TOP - 16, 1234, 448, TOP - 8, 1240, mats.extWall);
  for (let pz = 1213; pz <= 1231; pz += 6) {
    addBox(roofGroup, 260, TOP - 14, pz, 438, TOP - 9, pz + 2, mats.darkTeak);
  }
  // Sleek Car Porch Pillars
  addBox(houseGroup, 254, 0, 1222, 268, TOP - 16, 1236, mats.travertine, { collide: true });
  addBox(houseGroup, 430, 0, 1222, 444, TOP - 16, 1236, mats.travertine, { collide: true });

  // =========================================================================
  // 8. REAL SITE CONTEXT: WEST 2-STOREY BLIND WALL & BOUNDARY WALLS
  // =========================================================================
  // West Neighbor's 2-Storey Blind Wall (24' = 288" high!) along x = 0" West boundary!
  addBox(neighborGroup, -10, 0, 60, 0, 288, 1140, mats.neighborWall, { collide: true });
  // Subtle horizontal floor band on neighbor's 2-storey blind wall
  addBox(neighborGroup, -11, 144, 60, 1, 150, 1140, mats.kotaStone);
  // Lower West boundary wall along North Rear Garden & South Front Lawn
  addBox(neighborGroup, -8, 0, 0, 0, 84, 60, mats.extWall, { collide: true });
  addBox(neighborGroup, -8, 0, 1140, 0, 74, 1596, mats.extWall, { collide: true });

  // East Neighbor's 9'6" (114") White Boundary Wall along x = 504" East boundary
  addBox(neighborGroup, 504, 0, 0, 512, 114, 1596, mats.neighborEastWall, { collide: true });

  // North Rear Boundary Wall (z = 0")
  addBox(neighborGroup, -8, 0, -8, 512, 92, 0, mats.extWall, { collide: true });

  // South Front Compound Wall + Modern Indian Main Gate (z = 1596..1604, outside clear 41'0"/30'0" plot!)
  // Left wall with travertine coping & teak slats
  addBox(houseGroup, 0, 0, 1596, 120, 68, 1604, mats.extWall, { collide: true });
  addBox(houseGroup, 10, 48, 1595, 110, 62, 1605, mats.teakWood);
  // Pedestrian gate pillar + brass nameplate
  addBox(houseGroup, 120, 0, 1592, 138, 80, 1608, mats.travertine, { collide: true });
  addBox(houseGroup, 123, 52, 1608, 135, 64, 1609.5, mats.brass); // Brass address plaque
  // Pedestrian open entryway (x = 138..184) — open so player can walk straight to South Main Road!
  addBox(houseGroup, 184, 0, 1592, 202, 80, 1608, mats.travertine, { collide: true });
  // Middle compound wall between pedestrian gate & driveway gate
  addBox(houseGroup, 202, 0, 1596, 250, 68, 1604, mats.extWall, { collide: true });
  addBox(houseGroup, 250, 0, 1592, 268, 86, 1608, mats.travertine, { collide: true });
  // Right driveway gate pillar + East garden wall
  addBox(houseGroup, 428, 0, 1592, 446, 86, 1608, mats.travertine, { collide: true });
  addBox(houseGroup, 446, 0, 1596, 508, 68, 1604, mats.extWall, { collide: true });

  // Sleek Modern Indian Driveway Gate (partially open for grand curb appeal)
  const gatePanel = new THREE.Group();
  addBox(gatePanel, 268, 4, 1598, 344, 68, 1602, mats.charcoalMetal);
  for (let gx = 274; gx < 340; gx += 7) {
    addBox(gatePanel, gx, 8, 1597, gx + 4, 64, 1603, mats.teakWood);
  }
  houseGroup.add(gatePanel);

  // =========================================================================
  // 9. ARCHITECTURAL WARM RECESSED LIGHTS & PENDANT FIXTURES (FOR EVENING/NIGHT)
  // =========================================================================
  const lightSpecs = [
    { x: 308, y: TOP - 10, z: 905, dist: 11, color: 0xffd599, label: 'Drawing Chandelier' },
    { x: 185, y: TOP - 8, z: 600, dist: 10, color: 0xffd8a0, label: 'Dining Pendant' },
    { x: 356, y: TOP - 6, z: 720, dist: 8, color: 0xfff0d4, label: 'Kitchen' },
    { x: 322, y: P + 65, z: 610, dist: 6, color: 0xffb84d, label: 'Puja Mandir Warm Glow' },
    { x: 92, y: TOP - 8, z: 890, dist: 8, color: 0xffd59e, label: 'Parents Master' },
    { x: 355, y: TOP - 8, z: 488, dist: 8, color: 0xffd59e, label: 'Bedroom 2' },
    { x: 88, y: TOP - 8, z: 165, dist: 8, color: 0xffd59e, label: 'Bedroom 3' },
    { x: 355, y: TOP - 8, z: 165, dist: 8, color: 0xffd59e, label: 'Bedroom 4' },
    { x: 222, y: TOP - 8, z: 245, dist: 8, color: 0xffe2b3, label: 'Study Lobby' },
    { x: 130, y: TOP - 16, z: 1055, dist: 9, color: 0xffcc80, label: 'Verandah Soffit' },
    { x: 348, y: TOP - 20, z: 1120, dist: 9, color: 0xffd28a, label: 'Car Porch' },
    { x: 40, y: P + 40, z: 540, dist: 8, color: 0xffcb78, label: 'West Courtyard Uplight' },
  ];

  for (const ls of lightSpecs) {
    const pt = new THREE.PointLight(ls.color, 0, ls.dist, 1.5);
    pt.position.set(m(ls.x), m(ls.y), m(ls.z));
    scene.add(pt);
    interiorLights.push({ light: pt, maxIntensity: ls.label.includes('Mandir') ? 2.4 : 1.7 });

    // Subtle glowing ceiling fixture disc
    const bulb = new THREE.Mesh(
      new THREE.CylinderGeometry(m(4), m(4), m(1.2), 14),
      mats.warmGlow
    );
    bulb.position.set(m(ls.x), m(Math.min(ls.y + 4, TOP - 1)), m(ls.z));
    roofGroup.add(bulb);
  }

  return {
    houseGroup,
    roofGroup,
    neighborGroup,
    colliders,
    walkableSurfaces,
    doors,
    interiorLights,
  };
}
