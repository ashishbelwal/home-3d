import { PLOT, ROOMS, SKYLIGHTS, IN } from './planData.js';

export function createMinimap(canvas, onTeleport) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const pad = 8;
  const scale = Math.min((W - pad * 2) / PLOT.W, (H - pad * 2) / PLOT.L);
  const ox = (W - PLOT.W * scale) / 2;
  const oy = (H - PLOT.L * scale) / 2;

  const toX = (inches) => ox + inches * scale;
  const toY = (inches) => oy + inches * scale;

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * W;
    const cy = ((e.clientY - rect.top) / rect.height) * H;
    const ix = (cx - ox) / scale;
    const iz = (cy - oy) / scale;
    if (ix >= 0 && ix <= PLOT.W && iz >= 0 && iz <= PLOT.L) {
      // Check Outer Store first, then all specific rooms, then North Garden
      const store = ROOMS.find((r) => r.id === 'outer-store');
      if (store && ix >= store.x1 && ix <= store.x2 && iz >= store.z1 && iz <= store.z2) {
        onTeleport(store.spawn.x, store.spawn.z, store.floorY, store.spawn.yaw, store.name);
        return;
      }
      for (const r of ROOMS) {
        if (r.isRoof || r.id === 'north-garden') continue;
        if (ix >= r.x1 && ix <= r.x2 && iz >= r.z1 && iz <= r.z2) {
          onTeleport(r.spawn.x, r.spawn.z, r.floorY, r.spawn.yaw, r.name);
          return;
        }
      }
      onTeleport(ix, iz, PLOT.PLINTH, 0, 'Custom Location');
    }
  });

  function render(playerPosMeters, playerYaw, sunDir) {
    ctx.clearRect(0, 0, W, H);

    // Plot footprint background (dark wall outline)
    ctx.fillStyle = '#14171c';
    ctx.fillRect(toX(0), toY(0), PLOT.W * scale, PLOT.L * scale);

    // Draw North Rear Garden first so Outer Store renders cleanly on top
    const ordered = [
      ...ROOMS.filter((r) => r.id === 'north-garden'),
      ...ROOMS.filter((r) => !r.isRoof && r.id !== 'north-garden'),
    ];

    for (const r of ordered) {
      ctx.fillStyle = r.color;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(
        toX(r.x1),
        toY(r.z1),
        (r.x2 - r.x1) * scale,
        (r.z2 - r.z1) * scale
      );
      ctx.globalAlpha = 1.0;
      ctx.strokeStyle = 'rgba(20, 22, 26, 0.78)';
      ctx.lineWidth = 0.7;
      ctx.strokeRect(
        toX(r.x1),
        toY(r.z1),
        (r.x2 - r.x1) * scale,
        (r.z2 - r.z1) * scale
      );
    }

    // Highlight Roof Skylights with soft cyan dashed box
    ctx.save();
    ctx.setLineDash([2, 2]);
    ctx.strokeStyle = '#6fd3ff';
    ctx.lineWidth = 1.2;
    for (const sk of SKYLIGHTS) {
      ctx.strokeRect(toX(sk.x1), toY(sk.z1), (sk.x2 - sk.x1) * scale, (sk.z2 - sk.z1) * scale);
    }
    ctx.restore();

    // West 2-storey blind wall indicator bar (orange accent on left edge)
    ctx.fillStyle = '#d96b43';
    ctx.fillRect(toX(0) - 2.5, toY(60), 2.5, (1140 - 60) * scale);

    // Exact Room Labels
    ctx.fillStyle = '#14161a';
    ctx.font = 'bold 6.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labels = [
      ['STORE', 222, 36],
      ['BED 3', 87, 165],
      ['STUDY', 222, 165],
      ['BED 4', 357, 165],
      ['STAIR', 153, 377],
      ['BED 2', 357, 488],
      ['DINING', 180, 600],
      ['MANDIR', 322, 610],
      ['KITCHEN', 357, 720],
      ['M.BATH', 57, 752],
      ['MASTER', 93, 890],
      ['DRAWING', 308, 905],
      ['VERANDAH', 126, 1052],
      ['CAR PORCH', 348, 1128],
      ['FRONT LAWN', 126, 1350],
      ['DRIVEWAY', 348, 1416],
    ];
    for (const [txt, lx, lz] of labels) {
      ctx.fillText(txt, toX(lx), toY(lz));
    }

    // Sun direction indicator in top-right
    if (sunDir && sunDir.y > -0.05) {
      const scx = W - 18;
      const scy = 18;
      ctx.beginPath();
      ctx.arc(scx, scy, 10, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 18, 24, 0.72)';
      ctx.fill();
      const sdx = sunDir.x;
      const sdz = sunDir.z;
      const len = Math.hypot(sdx, sdz) || 1;
      ctx.beginPath();
      ctx.arc(scx + (sdx / len) * 6.5, scy + (sdz / len) * 6.5, 3.0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd166';
      ctx.fill();
    }

    // Player position & viewing cone
    const px = toX(playerPosMeters.x / IN);
    const py = toY(playerPosMeters.z / IN);

    const fx = -Math.sin(playerYaw);
    const fz = -Math.cos(playerYaw);
    const angle = Math.atan2(fz, fx);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.arc(px, py, 18, angle - 0.5, angle + 0.5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 204, 102, 0.38)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 4.0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffbe44';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#111';
    ctx.stroke();
    ctx.restore();
  }

  return { render };
}
