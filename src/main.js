import * as THREE from 'three';
import { ROOMS, IN, findRoomAt } from './planData.js';
import { createMaterials } from './textures.js';
import { buildArchitecture } from './architecture.js';
import { buildFurniture } from './furniture.js';
import { buildOutdoor } from './outdoor.js';
import { createSolarSystem } from './lighting.js';
import { createGameControls } from './controls.js';
import { createMinimap } from './minimap.js';
import { buildDimensionsOverlay } from './dimensionsOverlay.js';

// =========================================================================
// 1. RENDERER, SCENE & CAMERA SETUP
// =========================================================================
const canvas = document.getElementById('scene-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 240);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================================================================
// 2. BUILD EXACT 4BHK MODERN INDIAN HOME, FURNITURE & GARDENS
// =========================================================================
const mats = createMaterials();
const arch = buildArchitecture(scene, mats);
buildFurniture(scene, mats, arch.colliders);
buildOutdoor(scene, mats, arch.colliders, arch.walkableSurfaces);

const solar = createSolarSystem(scene, arch.interiorLights, mats.warmGlow);
const dimOverlay = buildDimensionsOverlay(scene);
const controls = createGameControls(camera, canvas, arch.colliders, arch.walkableSurfaces, arch.doors);

// =========================================================================
// 3. UI & HUD WIRING
// =========================================================================
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

// --- Sunlight Simulator Controls ---
let sunHour = 9.5; // Default 9:30 AM crisp Indian morning sun!
let sunSeason = 'equinox';
let sunTimelapse = false;
let currentSunInfo = null;

const sunSlider = document.getElementById('sun-slider');
const sunTimeEl = document.getElementById('sun-time-display');
const sunPhaseEl = document.getElementById('sun-phase-badge');
const sunAngleEl = document.getElementById('sun-angle-info');
const sunIconEl = document.getElementById('sun-icon');
const btnSunPlay = document.getElementById('btn-sun-play');
const seasonBtns = document.querySelectorAll('.season-btn');
const presetBtns = document.querySelectorAll('.preset-btn');

function applySunState() {
  currentSunInfo = solar.updateSun(sunHour, sunSeason);
  sunSlider.value = sunHour.toFixed(2);
  sunTimeEl.textContent = currentSunInfo.timeStr;
  sunPhaseEl.textContent = currentSunInfo.phase;
  sunIconEl.textContent = currentSunInfo.icon;
  const seasonLabel = sunSeason === 'summer' ? 'Jun 21' : sunSeason === 'winter' ? 'Dec 21' : 'Mar/Sep';
  sunAngleEl.textContent = `Kasganj 27.8°N (${seasonLabel}) • Elev ${currentSunInfo.altDeg}° • Azim ${currentSunInfo.azDeg}° (${currentSunInfo.compass})`;

  presetBtns.forEach((b) => {
    const h = parseFloat(b.dataset.hour);
    b.classList.toggle('active', Math.abs(h - sunHour) < 0.35);
  });
}

sunSlider.addEventListener('input', (e) => {
  sunTimelapse = false;
  btnSunPlay.classList.remove('playing');
  btnSunPlay.textContent = '▶ Timelapse';
  sunHour = parseFloat(e.target.value);
  applySunState();
});

seasonBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sunSeason = btn.dataset.season;
    seasonBtns.forEach((b) => b.classList.toggle('active', b === btn));
    applySunState();
    showToast(`Solar Season: ${btn.textContent}`);
  });
});

presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sunTimelapse = false;
    btnSunPlay.classList.remove('playing');
    btnSunPlay.textContent = '▶ Timelapse';
    sunHour = parseFloat(btn.dataset.hour);
    applySunState();
  });
});

function toggleTimelapse() {
  sunTimelapse = !sunTimelapse;
  btnSunPlay.classList.toggle('playing', sunTimelapse);
  btnSunPlay.textContent = sunTimelapse ? '⏸ Pause Sun' : '▶ Timelapse';
}
btnSunPlay.addEventListener('click', toggleTimelapse);

// --- Camera Mode Buttons (Walk / Orbit / Cutaway) ---
const btnWalk = document.getElementById('btn-mode-walk');
const btnOrbit = document.getElementById('btn-mode-orbit');
const btnDollhouse = document.getElementById('btn-mode-dollhouse');

// --- Dimensions Overlay Toggle ---
let showDims = false;
const btnDims = document.getElementById('btn-toggle-dims');
function setDimsVisible(val) {
  showDims = val;
  dimOverlay.visible = showDims;
  btnDims.classList.toggle('active', showDims);
}
btnDims.addEventListener('click', () => {
  setDimsVisible(!showDims);
  showToast(showDims ? 'Exact 1:1 Dimensions Overlay ON' : 'Dimensions Overlay OFF');
});

function switchMode(newMode) {
  controls.setMode(newMode, arch.roofGroup);
  btnWalk.classList.toggle('active', newMode === 'walk');
  btnOrbit.classList.toggle('active', newMode === 'orbit');
  btnDollhouse.classList.toggle('active', newMode === 'cutaway');
  // Automatically show exact room dimensions in Cutaway mode, hide in Walk mode
  setDimsVisible(newMode === 'cutaway');
  const labels = { walk: 'First-Person Walk Mode', orbit: '3D Exterior Orbit Mode', cutaway: '3D Cutaway Floor Plan Mode (Exact Dimensions)' };
  showToast(labels[newMode]);
}

btnWalk.addEventListener('click', () => switchMode('walk'));
btnOrbit.addEventListener('click', () => switchMode('orbit'));
btnDollhouse.addEventListener('click', () => switchMode('cutaway'));

// --- Doors Toggle All ---
let allDoorsOpen = false;
const btnToggleDoors = document.getElementById('btn-toggle-doors');
function toggleAllDoors() {
  allDoorsOpen = !allDoorsOpen;
  for (const d of arch.doors) d.isOpen = allDoorsOpen;
  btnToggleDoors.textContent = allDoorsOpen ? 'Doors: Open' : 'Doors: Closed';
  btnToggleDoors.classList.toggle('active', allDoorsOpen);
  showToast(allDoorsOpen ? 'All doors opened' : 'All doors closed');
}
btnToggleDoors.addEventListener('click', toggleAllDoors);

// --- Neighbor Context Walls Toggle ---
let showNeighbors = true;
const btnNeighbors = document.getElementById('btn-toggle-neighbors');
function toggleNeighbors() {
  showNeighbors = !showNeighbors;
  arch.neighborGroup.visible = showNeighbors;
  btnNeighbors.classList.toggle('active', showNeighbors);
  showToast(showNeighbors ? 'Neighbor Walls Visible (2-Storey West Blind Wall ON)' : 'Neighbor Walls Hidden');
}
btnNeighbors.addEventListener('click', toggleNeighbors);

// --- Minimap Toggle & Creation ---
const minimapPanel = document.getElementById('minimap-panel');
const btnMinimap = document.getElementById('btn-toggle-minimap');
btnMinimap.addEventListener('click', () => {
  const vis = minimapPanel.classList.toggle('hidden');
  btnMinimap.classList.toggle('active', !vis);
});

const minimap = createMinimap(document.getElementById('minimap-canvas'), (x, z, floorY, yaw, name) => {
  controls.teleportTo(x, z, floorY, yaw, arch.roofGroup);
  btnWalk.classList.add('active');
  btnOrbit.classList.remove('active');
  btnDollhouse.classList.remove('active');
  setDimsVisible(false);
  showToast(`Teleported to ${name}`);
});

// --- Room Teleport Sidebar ---
const roomListEl = document.getElementById('room-list');
const roomButtons = new Map();
for (const r of ROOMS) {
  if (r.hideInNav) continue;
  const btn = document.createElement('button');
  btn.className = 'room-item';
  btn.innerHTML = `<span>${r.name}</span>`;
  btn.addEventListener('click', () => {
    controls.teleportTo(r.spawn.x, r.spawn.z, r.floorY, r.spawn.yaw, arch.roofGroup);
    btnWalk.classList.add('active');
    btnOrbit.classList.remove('active');
    btnDollhouse.classList.remove('active');
    setDimsVisible(false);
    showToast(`Entered ${r.name}`);
  });
  roomListEl.appendChild(btn);
  roomButtons.set(r.id, btn);
}

const btnCollapseNav = document.getElementById('btn-collapse-nav');
btnCollapseNav.addEventListener('click', () => {
  const collapsed = roomListEl.classList.toggle('hidden');
  btnCollapseNav.textContent = collapsed ? '+' : '−';
});

// --- Welcome Overlay & Help ---
const welcomeOverlay = document.getElementById('welcome-overlay');
document.getElementById('btn-start-walk').addEventListener('click', () => {
  welcomeOverlay.classList.add('hidden');
  controls.requestLock();
});
document.getElementById('btn-start-explore').addEventListener('click', () => {
  welcomeOverlay.classList.add('hidden');
});
document.getElementById('btn-help').addEventListener('click', () => {
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  welcomeOverlay.classList.remove('hidden');
});

// Double-click canvas in Walk mode to enter immersive Pointer Lock
canvas.addEventListener('dblclick', () => {
  if (controls.getMode() === 'walk' && welcomeOverlay.classList.contains('hidden')) {
    controls.requestLock();
  }
});

// --- Keyboard Shortcuts (E Door, O All Doors, 1/2/3 Modes, M Map, N Neighbors, T Timelapse, H Help) ---
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (e.code === 'KeyE') {
    const nd = controls.getNearestDoor();
    if (nd) {
      nd.isOpen = !nd.isOpen;
      showToast(`${nd.isOpen ? 'Opened' : 'Closed'} ${nd.label}`);
    }
  } else if (e.code === 'KeyO') {
    toggleAllDoors();
  } else if (e.code === 'Digit1') {
    switchMode('walk');
  } else if (e.code === 'Digit2') {
    switchMode('orbit');
  } else if (e.code === 'Digit3') {
    switchMode('cutaway');
  } else if (e.code === 'KeyM') {
    const vis = minimapPanel.classList.toggle('hidden');
    btnMinimap.classList.toggle('active', !vis);
  } else if (e.code === 'KeyN') {
    toggleNeighbors();
  } else if (e.code === 'KeyD' && controls.getMode() !== 'walk') {
    setDimsVisible(!showDims);
  } else if (e.code === 'KeyT') {
    toggleTimelapse();
  } else if (e.code === 'KeyH') {
    welcomeOverlay.classList.toggle('hidden');
  }
});

// =========================================================================
// 4. MAIN ANIMATION LOOP
// =========================================================================
applySunState();

const roomNameEl = document.getElementById('current-room-name');
const roomMetaEl = document.getElementById('current-room-meta');
const compassDirEl = document.getElementById('compass-dir');
const interactPromptEl = document.getElementById('interact-prompt');

let lastTime = performance.now();
let lastRoomId = '';

function getCompassFromYaw(yaw) {
  // yaw = 0 faces North (-Z), yaw = -PI/2 faces East (+X), yaw = PI faces South (+Z), yaw = +PI/2 faces West (-X)
  const deg = (((-yaw * 180) / Math.PI) % 360 + 360) % 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (sunTimelapse) {
    sunHour += dt * 1.15;
    if (sunHour > 21.5) sunHour = 5.5;
    applySunState();
  }

  const { nearestDoor } = controls.update(dt);

  // Update interactive door prompt
  if (nearestDoor && controls.getMode() === 'walk') {
    interactPromptEl.textContent = `Press [E] to ${nearestDoor.isOpen ? 'Close' : 'Open'} ${nearestDoor.label}`;
    interactPromptEl.classList.remove('hidden');
  } else {
    interactPromptEl.classList.add('hidden');
  }

  // Update Current Room HUD & Active Sidebar Highlight
  const pos = controls.getPlayerPos();
  const room = findRoomAt(pos.x / IN, pos.z / IN, pos.y / IN);
  if (room && room.id !== lastRoomId) {
    lastRoomId = room.id;
    roomNameEl.textContent = room.name;
    roomMetaEl.textContent = room.dims;
    roomButtons.forEach((btn, id) => btn.classList.toggle('active', id === room.id));
  }

  // Update Compass & Minimap
  const yaw = controls.getYaw();
  compassDirEl.textContent = getCompassFromYaw(yaw);
  if (!minimapPanel.classList.contains('hidden')) {
    minimap.render(pos, yaw, currentSunInfo?.sunDir);
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
