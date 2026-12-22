import * as THREE from 'three';

function makeCanvasTexture(width, height, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  return tex;
}

export function createMaterials() {
  // 1. Italian Statuario / Makrana Honed White Marble (Living, Dining, Study)
  const marbleTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#f4efe7';
    ctx.fillRect(0, 0, w, h);

    // Subtle tile grid (large format 2x2 per repeat)
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      let x = Math.random() * w;
      let y = Math.random() * h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 14; s++) {
        x += (Math.random() - 0.35) * 65;
        y += (Math.random() - 0.4) * 55;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0
        ? 'rgba(186, 165, 134, 0.22)'
        : 'rgba(155, 150, 145, 0.16)';
      ctx.lineWidth = 1 + Math.random() * 2.5;
      ctx.stroke();
    }

    // Fine grout lines
    ctx.strokeStyle = 'rgba(195, 186, 173, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, w / 2, h / 2);
    ctx.strokeRect(w / 2, 0, w / 2, h / 2);
    ctx.strokeRect(0, h / 2, w / 2, h / 2);
    ctx.strokeRect(w / 2, h / 2, w / 2, h / 2);
  }, 5, 5);

  // 2. Burma Teak Wood Planks (Bedrooms, Doors, Louvers, Furniture)
  const teakTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#8b5a34';
    ctx.fillRect(0, 0, w, h);
    const planks = 6;
    const ph = h / planks;
    for (let p = 0; p < planks; p++) {
      const shade = (p % 3) * 7 - 7;
      ctx.fillStyle = `rgb(${144 + shade}, ${94 + shade}, ${54 + shade})`;
      ctx.fillRect(0, p * ph, w, ph - 2);
      // Wood grain fibers
      for (let g = 0; g < 38; g++) {
        const gy = p * ph + Math.random() * (ph - 3);
        ctx.fillStyle = g % 2 === 0 ? 'rgba(65, 36, 16, 0.14)' : 'rgba(205, 152, 102, 0.12)';
        ctx.fillRect(0, gy, w, 1 + Math.random() * 1.5);
      }
      ctx.fillStyle = 'rgba(42, 24, 12, 0.45)';
      ctx.fillRect(0, (p + 1) * ph - 2, w, 2);
    }
  }, 4, 4);

  const darkTeakTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5c3920';
    ctx.fillRect(0, 0, w, h);
    for (let g = 0; g < 90; g++) {
      ctx.fillStyle = g % 2 === 0 ? 'rgba(30, 15, 6, 0.22)' : 'rgba(135, 86, 48, 0.14)';
      ctx.fillRect(0, Math.random() * h, w, 1.5);
    }
  }, 1, 1);

  // 3. Dholpur / Beige Travertine Stone Cladding (Exterior Feature Walls & Verandah)
  const travertineTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#d3c2a8';
    ctx.fillRect(0, 0, w, h);
    const rows = 8;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * 85;
      for (let c = -1; c < 4; c++) {
        const v = (Math.sin(r * 7 + c * 13) * 10) | 0;
        ctx.fillStyle = `rgb(${210 + v}, ${193 + v}, ${166 + v})`;
        ctx.fillRect(c * 170 + offset, r * rh, 168, rh - 2);
        // Travertine linear pores
        for (let s = 0; s < 10; s++) {
          ctx.fillStyle = 'rgba(148, 126, 98, 0.16)';
          ctx.fillRect(c * 170 + offset + Math.random() * 120, r * rh + Math.random() * rh, 25 + Math.random() * 35, 1.5);
        }
      }
    }
  }, 3, 2);

  // 4. Exterior Warm Lime Plaster
  const plasterTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f2ece1';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      const a = Math.random() * 0.05;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(170,155,135,${a})` : `rgba(255,255,255,${a})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }, 3, 2);

  // 5. Kota / Sandstone Verandah & Courtyard Pavers
  const kotaTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#beb3a2';
    ctx.fillRect(0, 0, w, h);
    const n = 4;
    const s = w / n;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const d = ((r * 3 + c * 5) % 4) * 5 - 8;
        ctx.fillStyle = `rgb(${194 + d}, ${182 + d}, ${164 + d})`;
        ctx.fillRect(c * s + 2, r * s + 2, s - 4, s - 4);
      }
    }
  }, 4, 3);

  // 6. Driveway Interlocking Cobble Pavers
  const paverTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#5c5e61';
    ctx.fillRect(0, 0, w, h);
    const cols = 6;
    const rows = 10;
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const warm = (r + c) % 3 === 0;
        const base = warm ? [146, 134, 120] : [115, 118, 122];
        const j = ((r * 11 + c * 7) % 14) - 7;
        ctx.fillStyle = `rgb(${base[0] + j},${base[1] + j},${base[2] + j})`;
        ctx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
  }, 4, 8);

  // 7. Lush Indian Bermuda Lawn Grass
  const grassTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#4c7c3e';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const g = 105 + ((Math.random() * 50) | 0);
      ctx.fillStyle = `rgb(${55 + ((Math.random() * 35) | 0)}, ${g}, ${42 + ((Math.random() * 25) | 0)})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 4);
    }
  }, 6, 10);

  // 8. Bathroom Warm Terrazzo / Travertine Tile
  const bathTileTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e7dfd2';
    ctx.fillRect(0, 0, w, h);
    const n = 4;
    const s = w / n;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const d = ((r + c) % 2) * 5;
        ctx.fillStyle = `rgb(${232 - d}, ${223 - d}, ${210 - d})`;
        ctx.fillRect(c * s + 2, r * s + 2, s - 4, s - 4);
      }
    }
    // Subtle terrazzo flecks
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(160,142,120,0.22)' : 'rgba(255,255,255,0.3)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
  }, 3, 3);

  // 9. Woven Indian Dhurrie / Jute Carpet Rug
  const rugTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#d9c5a9';
    ctx.fillRect(0, 0, w, h);
    // Terracotta & indigo geometric Indian border
    ctx.strokeStyle = '#9e4e35';
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.strokeStyle = '#2d4756';
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    // Diamond motifs
    ctx.strokeStyle = 'rgba(158, 78, 53, 0.35)';
    ctx.lineWidth = 3;
    for (let x = 96; x <= w - 96; x += 64) {
      for (let y = 96; y <= h - 96; y += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y - 18);
        ctx.lineTo(x + 18, y);
        ctx.lineTo(x, y + 18);
        ctx.lineTo(x - 18, y);
        ctx.closePath();
        ctx.stroke();
      }
    }
    // Woven texture lines
    for (let y = 0; y < h; y += 4) {
      ctx.fillStyle = 'rgba(90, 70, 50, 0.06)';
      ctx.fillRect(0, y, w, 1);
    }
  }, 1, 1);

  // 10. Carved Indian Jaali Screen (Alpha Texture for Mandir & Facade)
  const jaaliTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c89e52';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3b2412';
    const cells = 4;
    const s = w / cells;
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const cx = (c + 0.5) * s;
        const cy = (r + 0.5) * s;
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx, cy - s * 0.42);
        ctx.lineTo(cx + s * 0.14, cy);
        ctx.lineTo(cx, cy + s * 0.42);
        ctx.lineTo(cx - s * 0.14, cy);
        ctx.closePath();
        ctx.fillStyle = '#e5be70';
        ctx.fill();
        ctx.fillStyle = '#3b2412';
      }
    }
  }, 2, 3);

  // 11. Pebble bed for West Light Courtyard
  const pebbleTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c8c2b8';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 450; i++) {
      const shade = 165 + ((Math.random() * 80) | 0);
      ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * w,
        Math.random() * h,
        4 + Math.random() * 6,
        3 + Math.random() * 4,
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }, 3, 12);

  // 12. Modern Indian Wall Artwork (Warm Gold/Terracotta/Lotus abstract)
  const artTex1 = makeCanvasTexture(256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f3e7d3');
    grad.addColorStop(1, '#d9b589');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b45335';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.44, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a34c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.56, 76, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.fillStyle = '#28404d';
    ctx.fillRect(28, h * 0.72, w - 56, 14);
  }, 1, 1);

  const artTex2 = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1f363d';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e0b363';
    ctx.lineWidth = 3;
    for (let r = 20; r <= 95; r += 18) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#d46b45';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 16, 0, Math.PI * 2);
    ctx.fill();
  }, 1, 1);

  return {
    extWall: new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.85, metalness: 0.02 }),
    intWall: new THREE.MeshStandardMaterial({ color: 0xf7f2e9, roughness: 0.88, metalness: 0.0 }),
    accentWall: new THREE.MeshStandardMaterial({ color: 0xdccdb8, roughness: 0.82, metalness: 0.02 }),
    sageWall: new THREE.MeshStandardMaterial({ color: 0xcbd3c8, roughness: 0.85 }),
    travertine: new THREE.MeshStandardMaterial({ map: travertineTex, roughness: 0.75, metalness: 0.04 }),
    marbleFloor: new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.22, metalness: 0.06 }),
    mandirMarble: new THREE.MeshStandardMaterial({ color: 0xfcfaf5, roughness: 0.18, metalness: 0.05 }),
    teakFloor: new THREE.MeshStandardMaterial({ map: teakTex, roughness: 0.42, metalness: 0.05 }),
    teakWood: new THREE.MeshStandardMaterial({ map: teakTex, roughness: 0.45, metalness: 0.05 }),
    darkTeak: new THREE.MeshStandardMaterial({ map: darkTeakTex, roughness: 0.4, metalness: 0.08 }),
    kotaStone: new THREE.MeshStandardMaterial({ map: kotaTex, roughness: 0.72, metalness: 0.04 }),
    bathTile: new THREE.MeshStandardMaterial({ map: bathTileTex, roughness: 0.35, metalness: 0.05 }),
    kitchenTile: new THREE.MeshStandardMaterial({ color: 0xe3dfd7, roughness: 0.35, metalness: 0.04 }),
    paver: new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.85, metalness: 0.02 }),
    grass: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95, metalness: 0.0 }),
    pebble: new THREE.MeshStandardMaterial({ map: pebbleTex, roughness: 0.9, metalness: 0.02 }),
    roofTerrace: new THREE.MeshStandardMaterial({ color: 0xd9d2c7, roughness: 0.82, metalness: 0.02 }),
    roadAsphalt: new THREE.MeshStandardMaterial({ color: 0x34383d, roughness: 0.92 }),
    charcoalMetal: new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.35, metalness: 0.75 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd2a44c, roughness: 0.25, metalness: 0.88 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xdde2e6, roughness: 0.15, metalness: 0.92 }),
    ceramicWhite: new THREE.MeshStandardMaterial({ color: 0xfafaf8, roughness: 0.15, metalness: 0.05 }),
    quartzCounter: new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.2, metalness: 0.08 }),
    oliveCabinet: new THREE.MeshStandardMaterial({ color: 0x4b5848, roughness: 0.45, metalness: 0.08 }),
    creamCabinet: new THREE.MeshStandardMaterial({ color: 0xefe7da, roughness: 0.4, metalness: 0.05 }),
    sofaFabric: new THREE.MeshStandardMaterial({ color: 0xe7dfd3, roughness: 0.88 }),
    accentCushion: new THREE.MeshStandardMaterial({ color: 0xb65d3f, roughness: 0.85 }),
    tealCushion: new THREE.MeshStandardMaterial({ color: 0x2f5a63, roughness: 0.85 }),
    mustardCushion: new THREE.MeshStandardMaterial({ color: 0xd49b3c, roughness: 0.85 }),
    bedLinen: new THREE.MeshStandardMaterial({ color: 0xf6f2eb, roughness: 0.9 }),
    bedThrow1: new THREE.MeshStandardMaterial({ color: 0xb56648, roughness: 0.88 }),
    bedThrow2: new THREE.MeshStandardMaterial({ color: 0x3b636b, roughness: 0.88 }),
    bedThrow3: new THREE.MeshStandardMaterial({ color: 0x7b8c6b, roughness: 0.88 }),
    bedThrow4: new THREE.MeshStandardMaterial({ color: 0xc2934c, roughness: 0.88 }),
    rug: new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 }),
    jaali: new THREE.MeshStandardMaterial({ map: jaaliTex, roughness: 0.4, metalness: 0.45 }),
    art1: new THREE.MeshStandardMaterial({ map: artTex1, roughness: 0.5 }),
    art2: new THREE.MeshStandardMaterial({ map: artTex2, roughness: 0.5 }),
    neighborWall: new THREE.MeshStandardMaterial({ color: 0xcfc9bf, roughness: 0.92 }),
    neighborEastWall: new THREE.MeshStandardMaterial({ color: 0xebe6dc, roughness: 0.9 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xdff2f8,
      transparent: true,
      opacity: 0.28,
      roughness: 0.06,
      metalness: 0.08,
      reflectivity: 0.9,
      depthWrite: false,
    }),
    frostedGlass: new THREE.MeshPhysicalMaterial({
      color: 0xeef5f7,
      transparent: true,
      opacity: 0.62,
      roughness: 0.45,
      metalness: 0.02,
      depthWrite: false,
    }),
    skylightGlass: new THREE.MeshPhysicalMaterial({
      color: 0xe8f6ff,
      transparent: true,
      opacity: 0.2,
      roughness: 0.05,
      metalness: 0.05,
      depthWrite: false,
    }),
    water: new THREE.MeshPhysicalMaterial({
      color: 0x4da8b8,
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
      metalness: 0.12,
    }),
    mirror: new THREE.MeshStandardMaterial({
      color: 0xdce5ea,
      roughness: 0.05,
      metalness: 0.95,
    }),
    leafDark: new THREE.MeshStandardMaterial({ color: 0x2e5e32, roughness: 0.75 }),
    leafBright: new THREE.MeshStandardMaterial({ color: 0x4b8544, roughness: 0.72 }),
    bark: new THREE.MeshStandardMaterial({ color: 0x614632, roughness: 0.9 }),
    terracotta: new THREE.MeshStandardMaterial({ color: 0xb96345, roughness: 0.78 }),
    bougainvillea: new THREE.MeshStandardMaterial({ color: 0xc93b6b, roughness: 0.7 }),
    frangipani: new THREE.MeshStandardMaterial({ color: 0xfff5d6, roughness: 0.6 }),
    warmGlow: new THREE.MeshStandardMaterial({
      color: 0xfff3d4,
      emissive: 0xffc970,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    }),
    diyaFlame: new THREE.MeshBasicMaterial({ color: 0xffb833 }),
    screenDark: new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.15, metalness: 0.4 }),
  };
}
