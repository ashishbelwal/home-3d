import * as THREE from 'three';
import { PLOT, m } from './planData.js';

// Real solar position math for Kasganj, Uttar Pradesh, India (Latitude 27.8° N)
// Coordinate Mapping: North = -Z, South = +Z, East = +X, West = -X
const LAT_RAD = (27.8 * Math.PI) / 180;
const DECLINATION = {
  summer: (23.44 * Math.PI) / 180,  // June 21 — High near-zenith Indian summer sun
  equinox: 0,                        // March / September 21
  winter: (-23.44 * Math.PI) / 180,  // December 21 — Low warm southern winter sun
};

export function createSolarSystem(scene, interiorLights, warmGlowMat) {
  const center = new THREE.Vector3(m(PLOT.W / 2), 0, m(PLOT.L * 0.45));

  // Main Directional Sunlight with crisp high-res architectural shadow map
  const sunLight = new THREE.DirectionalLight(0xfff4e0, 2.8);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(4096, 4096);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 115;
  const extent = 30;
  sunLight.shadow.camera.left = -extent;
  sunLight.shadow.camera.right = extent;
  sunLight.shadow.camera.top = extent;
  sunLight.shadow.camera.bottom = -extent;
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.025;
  sunLight.target.position.copy(center);
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Subtle moonlight when sun is below horizon
  const moonLight = new THREE.DirectionalLight(0x88a8e6, 0.0);
  moonLight.position.set(center.x - 18, 28, center.z + 20);
  moonLight.target.position.copy(center);
  scene.add(moonLight);
  scene.add(moonLight.target);

  // Sky / Ground bounce Hemisphere Light (crucial for realistic indoor daylight bounce!)
  const hemiLight = new THREE.HemisphereLight(0xbbe0ff, 0x7c6a56, 0.72);
  scene.add(hemiLight);

  // Soft ambient fill so shadowed corners remain legible
  const ambientLight = new THREE.AmbientLight(0xfff5e8, 0.22);
  scene.add(ambientLight);

  // Procedural Atmospheric Sky Dome Shader
  const skyUniforms = {
    topColor: { value: new THREE.Color(0x3a7bd5) },
    horizonColor: { value: new THREE.Color(0xdbeeff) },
    groundColor: { value: new THREE.Color(0x635c50) },
    sunDir: { value: new THREE.Vector3(1, 1, 0).normalize() },
    sunGlowColor: { value: new THREE.Color(0xffe6a3) },
    sunStrength: { value: 1.0 },
  };

  const skyGeo = new THREE.SphereGeometry(140, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 groundColor;
      uniform vec3 sunDir;
      uniform vec3 sunGlowColor;
      uniform float sunStrength;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(horizonColor, groundColor, clamp(-h * 4.0, 0.0, 1.0));
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        col += sunGlowColor * pow(sunAmt, 14.0) * 0.45 * sunStrength;
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9985, 0.9996, sunAmt) * 1.4 * sunStrength;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.position.copy(center);
  scene.add(skyMesh);

  // Subtle atmospheric distance fog matching horizon
  const fog = new THREE.FogExp2(0xdbeeff, 0.0052);
  scene.fog = fog;

  function compassLabel(azDeg) {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const idx = Math.round(((azDeg % 360) + 360) % 360 / 22.5) % 16;
    return dirs[idx];
  }

  function formatTime(hour) {
    const totalMins = Math.round(hour * 60);
    const h24 = Math.floor(totalMins / 60) % 24;
    const mins = totalMins % 60;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
  }

  function updateSun(hour, season = 'equinox') {
    const dec = DECLINATION[season] ?? 0;
    // Solar hour angle: 0 at 12:15 PM (local solar noon for Kasganj IST)
    const ha = ((hour - 12.25) * 15 * Math.PI) / 180;

    // Solar altitude (elevation)
    const sinAlt = Math.sin(LAT_RAD) * Math.sin(dec) + Math.cos(LAT_RAD) * Math.cos(dec) * Math.cos(ha);
    const altRad = Math.asin(THREE.MathUtils.clamp(sinAlt, -1, 1));
    const altDeg = (altRad * 180) / Math.PI;

    // Solar azimuth clockwise from North (0=N, 90=E, 180=S, 270=W)
    const cosAz = (Math.sin(dec) - Math.sin(altRad) * Math.sin(LAT_RAD)) / (Math.cos(altRad) * Math.cos(LAT_RAD) + 1e-6);
    let azRad = Math.acos(THREE.MathUtils.clamp(cosAz, -1, 1));
    if (ha > 0) azRad = Math.PI * 2 - azRad;
    const azDeg = (azRad * 180) / Math.PI;

    // Direction vector pointing TOWARD the sun in Three.js (North = -Z, East = +X, South = +Z, West = -X)
    const cosAlt = Math.cos(altRad);
    const sx = cosAlt * Math.sin(azRad);
    const sy = Math.sin(altRad);
    const sz = -cosAlt * Math.cos(azRad);

    const sunDir = new THREE.Vector3(sx, sy, sz).normalize();
    const dist = 52;
    sunLight.position.copy(center).addScaledVector(sunDir, dist);
    skyUniforms.sunDir.value.copy(sunDir);

    // Day / Golden Hour / Twilight / Night smooth interpolation
    const dayFactor = THREE.MathUtils.smoothstep(altDeg, -3, 18);
    const goldenFactor = THREE.MathUtils.clamp(1 - Math.abs(altDeg - 7) / 14, 0, 1) * THREE.MathUtils.smoothstep(altDeg, -4, 3);
    const nightFactor = 1 - THREE.MathUtils.smoothstep(altDeg, -6, 8);

    // Sunlight color & intensity
    const sunColor = new THREE.Color().setRGB(
      1.0,
      THREE.MathUtils.lerp(0.54, 0.96, THREE.MathUtils.smoothstep(altDeg, 0, 32)),
      THREE.MathUtils.lerp(0.28, 0.88, THREE.MathUtils.smoothstep(altDeg, 2, 42))
    );
    sunLight.color.copy(sunColor);
    sunLight.intensity = altDeg > -1 ? THREE.MathUtils.lerp(0.2, 3.15, THREE.MathUtils.smoothstep(altDeg, 0, 40)) : 0;
    sunLight.castShadow = altDeg > 0.5;

    // Sky colors
    const dayTop = new THREE.Color(0x2e6fc4);
    const dayHor = new THREE.Color(0xd5ebff);
    const goldTop = new THREE.Color(0x3f4e7d);
    const goldHor = new THREE.Color(0xf49d62);
    const nightTop = new THREE.Color(0x090f20);
    const nightHor = new THREE.Color(0x16223d);

    const topCol = nightTop.clone().lerp(dayTop, dayFactor).lerp(goldTop, goldenFactor * 0.7);
    const horCol = nightHor.clone().lerp(dayHor, dayFactor).lerp(goldHor, goldenFactor * 0.9);
    skyUniforms.topColor.value.copy(topCol);
    skyUniforms.horizonColor.value.copy(horCol);
    skyUniforms.sunGlowColor.value.copy(sunColor);
    skyUniforms.sunStrength.value = THREE.MathUtils.smoothstep(altDeg, -4, 8);
    fog.color.copy(horCol);

    // Hemisphere & Ambient bounce
    hemiLight.color.copy(horCol);
    hemiLight.groundColor.setHex(nightFactor > 0.6 ? 0x1d1a18 : 0x8a755e);
    hemiLight.intensity = THREE.MathUtils.lerp(0.18, 0.82, dayFactor);
    ambientLight.intensity = THREE.MathUtils.lerp(0.12, 0.28, dayFactor);
    moonLight.intensity = nightFactor * 0.42;

    // Warm Architectural Interior Lights automatically turn on as dusk approaches!
    const lampLevel = THREE.MathUtils.smoothstep(nightFactor, 0.15, 0.85);
    const baseMandirWarmth = 0.35;
    for (const item of interiorLights) {
      item.light.intensity = item.maxIntensity * Math.max(lampLevel, item.maxIntensity > 2.0 ? baseMandirWarmth : 0.08);
    }
    if (warmGlowMat) {
      warmGlowMat.emissiveIntensity = THREE.MathUtils.lerp(0.45, 2.2, lampLevel);
    }

    // Human-readable Phase Badge
    let phase = 'Night';
    let icon = '☾';
    if (altDeg >= 36) { phase = 'High Sun'; icon = '☀'; }
    else if (altDeg >= 16) { phase = hour < 12.25 ? 'Morning Sun' : 'Afternoon Sun'; icon = '☀'; }
    else if (altDeg >= 2) { phase = hour < 12.25 ? 'Golden Dawn' : 'Golden Hour'; icon = '🌅'; }
    else if (altDeg >= -6) { phase = hour < 12.25 ? 'Dawn Twilight' : 'Dusk Twilight'; icon = '🌇'; }

    return {
      timeStr: formatTime(hour),
      phase,
      icon,
      altDeg: Math.round(altDeg),
      azDeg: Math.round(azDeg),
      compass: compassLabel(azDeg),
      sunDir,
    };
  }

  return { updateSun, sunLight, skyMesh };
}
