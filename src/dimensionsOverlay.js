import * as THREE from 'three';
import { PLOT, ROOMS, m } from './planData.js';

function makeBadgeSprite(title, dims, accent = '#f5d393') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 148;
  const ctx = canvas.getContext('2d');

  // Rounded dark pill background
  const r = 22;
  ctx.fillStyle = 'rgba(16, 18, 24, 0.86)';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, r);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f7f3eb';
  ctx.font = '700 34px Inter, Segoe UI, sans-serif';
  ctx.fillText(title, canvas.width / 2, dims ? 50 : 74);

  if (dims) {
    ctx.fillStyle = accent;
    ctx.font = '700 38px Inter, Segoe UI, sans-serif';
    ctx.fillText(dims, canvas.width / 2, 102);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.renderOrder = 20;
  return sprite;
}

export function buildDimensionsOverlay(scene) {
  const dimGroup = new THREE.Group();
  dimGroup.visible = false; // Shown automatically in Cutaway mode or via "Dims" button (D)
  scene.add(dimGroup);

  const lineMat = new THREE.LineBasicMaterial({ color: 0xf5d393, transparent: true, opacity: 0.92 });
  const tickMat = new THREE.LineBasicMaterial({ color: 0x7ad3ff, transparent: true, opacity: 0.95 });

  function addRuler(x1, z1, x2, z2, yIn, labelText, offset = 0, isX = true) {
    const pts = [
      new THREE.Vector3(m(x1), m(yIn), m(z1)),
      new THREE.Vector3(m(x2), m(yIn), m(z2)),
    ];
    dimGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));

    // End ticks
    const tick = 14;
    if (isX) {
      for (const tx of [x1, x2]) {
        const tPts = [
          new THREE.Vector3(m(tx), m(yIn), m(z1 - tick)),
          new THREE.Vector3(m(tx), m(yIn), m(z1 + tick)),
        ];
        dimGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(tPts), tickMat));
      }
    } else {
      for (const tz of [z1, z2]) {
        const tPts = [
          new THREE.Vector3(m(x1 - tick), m(yIn), m(tz)),
          new THREE.Vector3(m(x1 + tick), m(yIn), m(tz)),
        ];
        dimGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(tPts), tickMat));
      }
    }

    const sp = makeBadgeSprite(labelText, '', '#7ad3ff');
    sp.position.set(m((x1 + x2) / 2 + (isX ? 0 : offset)), m(yIn + 14), m((z1 + z2) / 2 + (isX ? offset : 0)));
    sp.scale.set(3.2, 0.92, 1);
    dimGroup.add(sp);
  }

  // Exact Plot Boundary Dimension Rulers
  const RY = PLOT.PLINTH + 142;
  // North Rear Boundary: 42' 0" (504")
  addRuler(0, -36, 504, -36, 20, `TOTAL WIDTH: 42' 0" (504")`, -24, true);
  // West Full Plot Length: 133' 0" (1596")
  addRuler(-48, 0, -48, 1596, 20, `TOTAL LENGTH: 133' 0" (1596")`, -42, false);
  // South Front Boundary: 42' 0" (504")
  addRuler(0, 1638, 504, 1638, 20, `SOUTH ROAD FRONT: 42' 0"`, 24, true);

  // Room-by-Room Exact Clear Dimension Labels
  const labelsToShow = [
    ['outer-store', 'OUTER STORE', `8'10" × 6'0"`],
    ['bed3', 'BEDROOM 3', `13'0" × 14'0"`],
    ['study', 'STUDY LOBBY', `8'10" × 14'4"`],
    ['bed4', 'BEDROOM 4', `13'0" × 14'0"`],
    ['bath3', 'BATH 3', `7'6" × 6'0"`],
    ['dress3', 'DRESS 3', `5'2" × 6'0"`],
    ['dress4', 'DRESS 4', `5'2" × 6'0"`],
    ['bath4', 'BATH 4', `7'6" × 6'0"`],
    ['staircase', 'U-STAIRS', `11'0" × 8'0"`],
    ['dress2', 'DRESS 2', `5'2" × 6'0"`],
    ['bath2', 'BATH 2', `7'6" × 6'0"`],
    ['common-bath', 'C. BATH', `7'0" × 5'4"`],
    ['outside-basin', 'BASIN', `3'8" × 5'4"`],
    ['west-court', 'WEST LIGHT COURT', `6'6" × 30'10"`],
    ['bed2', 'BEDROOM 2', `13'0" × 14'0"`],
    ['dining', 'DINING & FAMILY', `15'8" × 17'3"+`],
    ['mandir', 'MANDIR', `7'2" × 5'6"`],
    ['kitchen-store', 'K. STORE', `5'6" × 5'6"`],
    ['kitchen', 'MODULAR KITCHEN', `13'0" × 12'0"`],
    ['master-bath', 'M. BATH', `8'0" × 6'6"`],
    ['master-dress', 'M. DRESS', `5'8" × 6'6"`],
    ['parents-master', `PARENTS' MASTER`, `14'0" × 16'0"`],
    ['drawing', 'BIG DRAWING ROOM', `21'2" × 18'0"`],
    ['verandah', 'VERANDAH', `21'0" × 9'/7'`],
    ['car-porch', 'CAR PORCH', `16'0" × 18'0"`],
    ['front-lawn', 'SOUTH FRONT LAWN', `21'0" × 41'0"`],
    ['driveway', 'PAVED DRIVEWAY', `16'0" × 30'0"`],
    ['east-garden', 'EAST GARDEN', `5'0" × 127'0"`],
  ];

  for (const [id, title, dims] of labelsToShow) {
    const r = ROOMS.find((item) => item.id === id);
    if (!r) continue;
    const isSmall = (r.x2 - r.x1) < 110 || (r.z2 - r.z1) < 85;
    const sp = makeBadgeSprite(title, dims, isSmall ? '#e2c58d' : '#f5d393');
    const yPos = r.floorY > 0 ? RY : 48;
    sp.position.set(m((r.x1 + r.x2) / 2), m(yPos), m((r.z1 + r.z2) / 2));
    const sc = isSmall ? 1.55 : 2.35;
    sp.scale.set(sc, sc * (148 / 512), 1);
    dimGroup.add(sp);
  }

  return dimGroup;
}
