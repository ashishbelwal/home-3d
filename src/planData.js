// ============================================================================
// EXACT 1:1 ARCHITECTURAL COORDINATE SPECIFICATION — SHEET A-101 (REV 4)
// Plot: 42' 0" (504") West-to-East (X) × 133' 0" (1596") North-to-South (Z)
// Outer Walls: 9" Thick | Inner Walls: 4" Thick
// Setbacks: North 6'0" (72") | East 5'0" (60") | West 0'0"
// Orientation: North = -Z (0"), South = +Z (1596"), West = -X (0"), East = +X (504")
// ============================================================================

export const IN = 0.0254; // 1 inch = 0.0254 meters exact (ISO)
export const FT = 0.3048; // 1 foot = 0.3048 meters exact

export const m = (inches) => inches * IN;
export const ft = (feet, inches = 0) => (feet * 12 + inches) * IN;

export const PLOT = {
  W: 504,        // 42' 0"
  L: 1596,       // 133' 0"
  PLINTH: 20,    // 1' 8" plinth height above ground
  WALL_H: 132,   // 11' 0" clear ceiling height
  SLAB_T: 6,     // 6" RCC roof slab
  PARAPET_H: 40, // 3' 4" roof parapet
  OUTER_W: 9,    // 9" outer walls
  INNER_W: 4,    // 4" inner walls
};

// Exact clear interior coordinates (x1, z1, x2, z2) in INCHES — verified to 0.00"
export const CLEAR_BOXES = {
  // North Strip (z = 0..72)
  northGarden:    { x1: 0,   z1: 0,    x2: 504, z2: 72   }, // 42'0" x 6'0" (504" x 72")
  outerStore:     { x1: 169, z1: 0,    x2: 275, z2: 72   }, // 8'10" x 6'0" (106" x 72")

  // North Rooms (z = 81..249 -> 14'0" = 168")
  bed3:           { x1: 9,   z1: 81,   x2: 165, z2: 249  }, // 13'0" x 14'0" (156" x 168")
  studyLobby:     { x1: 169, z1: 81,   x2: 275, z2: 253  }, // 8'10" x 14'4" (106" x 172")
  bed4:           { x1: 279, z1: 81,   x2: 435, z2: 249  }, // 13'0" x 14'0" (156" x 168")

  // North Suite Baths & Open Dresses (z = 253..325 -> 6'0" = 72")
  bath3:          { x1: 9,   z1: 253,  x2: 99,  z2: 325  }, // 7'6" x 6'0" (90" x 72")
  dress3:         { x1: 103, z1: 253,  x2: 165, z2: 325  }, // 5'2" x 6'0" (62" x 72")
  dress4:         { x1: 279, z1: 253,  x2: 341, z2: 325  }, // 5'2" x 6'0" (62" x 72")
  bath4:          { x1: 345, z1: 253,  x2: 435, z2: 325  }, // 7'6" x 6'0" (90" x 72")

  // Middle West Court (x = 0..78 -> 6'6", z = 334..704 -> 30'10" = 370")
  westCourt:      { x1: 0,   z1: 334,  x2: 78,  z2: 704  }, // 6'6" x 30'10" (78" x 370")

  // Internal U-Turn Staircase (x = 87..219 -> 11'0" = 132", z = 329..425 -> 8'0" = 96")
  staircase:      { x1: 87,  z1: 329,  x2: 219, z2: 425  }, // 11'0" x 8'0" (132" x 96")

  // Common Bath + Outside Basin (z = 429..493 -> 5'4" = 64")
  commonBath:     { x1: 87,  z1: 429,  x2: 171, z2: 493  }, // 7'0" x 5'4" (84" x 64")
  outsideBasin:   { x1: 175, z1: 429,  x2: 219, z2: 493  }, // 3'8" x 5'4" (44" x 64")

  // Suite 2 Open Dress + Bath 2 (z = 329..401 -> 6'0" = 72")
  dress2:         { x1: 279, z1: 329,  x2: 341, z2: 401  }, // 5'2" x 6'0" (62" x 72")
  bath2:          { x1: 345, z1: 329,  x2: 435, z2: 401  }, // 7'6" x 6'0" (90" x 72")

  // Bedroom 2 (z = 405..573 -> 14'0" = 168")
  bed2:           { x1: 279, z1: 405,  x2: 435, z2: 573  }, // 13'0" x 14'0" (156" x 168")

  // East Puja Mandir + Kitchen Store (z = 577..643 -> 5'6" = 66")
  mandir:         { x1: 279, z1: 577,  x2: 365, z2: 643  }, // 7'2" x 5'6" (86" x 66")
  kitchenStore:   { x1: 369, z1: 577,  x2: 435, z2: 643  }, // 5'6" x 5'6" (66" x 66")

  // Dining & Family Hall (x = 87..275 -> 15'8" = 188", z = 497..704 -> 17'3" = 207")
  dining:         { x1: 87,  z1: 497,  x2: 275, z2: 704  }, // 15'8" x 17'3" (188" x 207")
  breezeway:      { x1: 181, z1: 704,  x2: 275, z2: 795  }, // 7'10" x 7'7" open transition

  // Modern Modular Kitchen (z = 647..791 -> 12'0" = 144")
  kitchen:        { x1: 279, z1: 647,  x2: 435, z2: 791  }, // 13'0" x 12'0" (156" x 144")

  // Parents' Master Bath + Open M. Dress (z = 713..791 -> 6'6" = 78")
  masterBath:     { x1: 9,   z1: 713,  x2: 105, z2: 791  }, // 8'0" x 6'6" (96" x 78")
  masterDress:    { x1: 109, z1: 713,  x2: 177, z2: 791  }, // 5'8" x 6'6" (68" x 78")

  // Parents' Master Bed (z = 795..987 -> 16'0" = 192")
  parentsMaster:  { x1: 9,   z1: 795,  x2: 177, z2: 987  }, // 14'0" x 16'0" (168" x 192")

  // Big Drawing Room (No Foyer, Stepped +2'0") (z = 795..1011 -> 18'0" = 216")
  drawing:        { x1: 181, z1: 795,  x2: 435, z2: 1011 }, // 21'2" x 18'0" (254" x 216")

  // Covered Front Verandah (x = 0..252 -> 21'0", z = 996..1104 -> 9'0" at Master / 7'0" at Drawing)
  verandah:       { x1: 0,   z1: 996,  x2: 252, z2: 1104 }, // 21'0" x 9'0"/7'0"

  // Car Parking Porch (x = 252..444 -> 16'0" = 192", z = 1020..1236 -> 18'0" = 216")
  carPorch:       { x1: 252, z1: 1020, x2: 444, z2: 1236 }, // 16'0" x 18'0" (192" x 216")

  // South Front Lawn (x = 0..252 -> 21'0", z = 1104..1596 -> 41'0" = 492")
  frontLawn:      { x1: 0,   z1: 1104, x2: 252, z2: 1596 }, // 21'0" x 41'0" (252" x 492")

  // Paved Driveway (x = 252..444 -> 16'0", z = 1236..1596 -> 30'0" = 360")
  driveway:       { x1: 252, z1: 1236, x2: 444, z2: 1596 }, // 16'0" x 30'0" (192" x 360")

  // East Open Garden Strip (x = 444..504 -> 5'0" = 60", z = 72..1596 -> 127'0" = 1524")
  eastGarden:     { x1: 444, z1: 72,   x2: 504, z2: 1596 }, // 5'0" x 127'0" (60" x 1524")
};

export const ROOMS = [
  {
    id: 'front-lawn',
    name: 'South Front Lawn',
    dims: `21'0" × 41'0" • Main Entry Garden`,
    shortDims: `21'0" × 41'0"`,
    ...CLEAR_BOXES.frontLawn,
    floorY: 0,
    spawn: { x: 145, z: 1365, yaw: 0.12 },
    color: '#3b7a47',
  },
  {
    id: 'driveway',
    name: 'Paved Driveway',
    dims: `16'0" × 30'0" • Front Approach`,
    shortDims: `16'0" × 30'0"`,
    ...CLEAR_BOXES.driveway,
    floorY: 0,
    spawn: { x: 348, z: 1410, yaw: -0.18 },
    color: '#7a7f86',
  },
  {
    id: 'car-porch',
    name: 'Car Parking Porch',
    dims: `16'0" × 18'0" • 288 sq.ft. Covered Porch`,
    shortDims: `16'0" × 18'0"`,
    ...CLEAR_BOXES.carPorch,
    floorY: 0,
    spawn: { x: 292, z: 1185, yaw: 0.25 },
    color: '#5f646b',
  },
  {
    id: 'verandah',
    name: 'Covered Front Verandah',
    dims: `21'0" × 9'0"/7'0" • 177 sq.ft. SW Deck`,
    shortDims: `21'0" × 9'/7'`,
    ...CLEAR_BOXES.verandah,
    floorY: PLOT.PLINTH,
    spawn: { x: 145, z: 1055, yaw: 0.35 },
    color: '#c9a67a',
  },
  {
    id: 'drawing',
    name: 'Big Drawing Room',
    dims: `21'2" × 18'0" • 381 sq.ft. Stepped Pavilion`,
    shortDims: `21'2" × 18'0"`,
    ...CLEAR_BOXES.drawing,
    floorY: PLOT.PLINTH,
    spawn: { x: 245, z: 960, yaw: -0.55 },
    color: '#e5d9c3',
  },
  {
    id: 'parents-master',
    name: `Parents' Master Suite`,
    dims: `14'0" × 16'0" • 224 sq.ft. + Verandah Door`,
    shortDims: `14'0" × 16'0"`,
    ...CLEAR_BOXES.parentsMaster,
    floorY: PLOT.PLINTH,
    spawn: { x: 132, z: 925, yaw: 0.65 },
    color: '#d8c3a5',
  },
  {
    id: 'master-bath',
    name: `Master Bath`,
    dims: `8'0" × 6'6"`,
    shortDims: `8'0" × 6'6"`,
    ...CLEAR_BOXES.masterBath,
    floorY: PLOT.PLINTH,
    spawn: { x: 60, z: 752, yaw: 0 },
    color: '#b2c5cf',
    hideInNav: true,
  },
  {
    id: 'master-dress',
    name: `Parents' Open Dress`,
    dims: `5'8" × 6'6" • 0-Door Walk-In`,
    shortDims: `5'8" × 6'6"`,
    ...CLEAR_BOXES.masterDress,
    floorY: PLOT.PLINTH,
    spawn: { x: 140, z: 752, yaw: 1.5 },
    color: '#d2c2ad',
    hideInNav: true,
  },
  {
    id: 'dining',
    name: 'Dining & Family Hall',
    dims: `15'8" × 17'3"+ • 324 sq.ft. Skylit Heart`,
    shortDims: `15'8" × 17'3"`,
    ...CLEAR_BOXES.dining,
    floorY: PLOT.PLINTH,
    spawn: { x: 225, z: 685, yaw: 0.42 },
    color: '#ece2cf',
  },
  {
    id: 'breezeway',
    name: 'Dining & Family Hall (Breezeway)',
    dims: `7'10" × 7'7" • Open Living Spine`,
    shortDims: ``,
    ...CLEAR_BOXES.breezeway,
    floorY: PLOT.PLINTH,
    spawn: { x: 228, z: 750, yaw: 0 },
    color: '#ece2cf',
    hideInNav: true,
  },
  {
    id: 'kitchen',
    name: 'Modern Modular Kitchen',
    dims: `13'0" × 12'0" • 156 sq.ft. + Store`,
    shortDims: `13'0" × 12'0"`,
    ...CLEAR_BOXES.kitchen,
    floorY: PLOT.PLINTH,
    spawn: { x: 325, z: 715, yaw: -1.1 },
    color: '#d4ddd8',
  },
  {
    id: 'kitchen-store',
    name: 'Attached Kitchen Store',
    dims: `5'6" × 5'6" • 30 sq.ft.`,
    shortDims: `5'6" × 5'6"`,
    ...CLEAR_BOXES.kitchenStore,
    floorY: PLOT.PLINTH,
    spawn: { x: 402, z: 610, yaw: 0 },
    color: '#c7cbc8',
    hideInNav: true,
  },
  {
    id: 'mandir',
    name: 'East Puja Mandir',
    dims: `7'2" × 5'6" • 39 sq.ft. (0 WC Wall)`,
    shortDims: `7'2" × 5'6"`,
    ...CLEAR_BOXES.mandir,
    floorY: PLOT.PLINTH,
    spawn: { x: 284, z: 610, yaw: -Math.PI / 2 },
    color: '#f2d388',
  },
  {
    id: 'west-court',
    name: 'West Open-to-Sky Light Court',
    dims: `6'6" × 30'10" • 200 sq.ft. Daylight Shaft`,
    shortDims: `6'6" × 30'10"`,
    ...CLEAR_BOXES.westCourt,
    floorY: PLOT.PLINTH - 4,
    spawn: { x: 42, z: 585, yaw: 0.1 },
    color: '#88c48a',
  },
  {
    id: 'common-bath',
    name: 'Common Bath',
    dims: `7'0" × 5'4"`,
    shortDims: `7'0" × 5'4"`,
    ...CLEAR_BOXES.commonBath,
    floorY: PLOT.PLINTH,
    spawn: { x: 130, z: 460, yaw: 0 },
    color: '#b2c5cf',
    hideInNav: true,
  },
  {
    id: 'outside-basin',
    name: 'Outside Basin',
    dims: `3'8" × 5'4"`,
    shortDims: `3'8" × 5'4"`,
    ...CLEAR_BOXES.outsideBasin,
    floorY: PLOT.PLINTH,
    spawn: { x: 197, z: 472, yaw: 0 },
    color: '#d4dce0',
    hideInNav: true,
  },
  {
    id: 'staircase',
    name: 'Internal U-Turn Staircase',
    dims: `11'0" × 8'0" • 88 sq.ft. to Roof Terrace`,
    shortDims: `11'0" × 8'0"`,
    ...CLEAR_BOXES.staircase,
    floorY: PLOT.PLINTH,
    spawn: { x: 245, z: 405, yaw: 1.35 },
    color: '#d9c5aa',
  },
  {
    id: 'bed2',
    name: 'Bedroom 2 (Mid-East)',
    dims: `13'0" × 14'0" • 182 sq.ft. + Suite 2`,
    shortDims: `13'0" × 14'0"`,
    ...CLEAR_BOXES.bed2,
    floorY: PLOT.PLINTH,
    spawn: { x: 315, z: 455, yaw: -1.1 },
    color: '#d8c3a5',
  },
  {
    id: 'dress2',
    name: 'Open Dress 2',
    dims: `5'2" × 6'0"`,
    shortDims: `5'2" × 6'0"`,
    ...CLEAR_BOXES.dress2,
    floorY: PLOT.PLINTH,
    spawn: { x: 310, z: 365, yaw: -1.5 },
    color: '#d2c2ad',
    hideInNav: true,
  },
  {
    id: 'bath2',
    name: 'Bath 2',
    dims: `7'6" × 6'0"`,
    shortDims: `7'6" × 6'0"`,
    ...CLEAR_BOXES.bath2,
    floorY: PLOT.PLINTH,
    spawn: { x: 390, z: 365, yaw: 0 },
    color: '#b2c5cf',
    hideInNav: true,
  },
  {
    id: 'study',
    name: 'Skylit Family Study Lobby',
    dims: `8'10" × 14'4" • 127 sq.ft. Roof Skylight`,
    shortDims: `8'10" × 14'4"`,
    ...CLEAR_BOXES.studyLobby,
    floorY: PLOT.PLINTH,
    spawn: { x: 222, z: 220, yaw: 0 },
    color: '#e8dfc9',
  },
  {
    id: 'bed3',
    name: 'Bedroom 3 (North-West)',
    dims: `13'0" × 14'0" • 182 sq.ft. + Suite 3`,
    shortDims: `13'0" × 14'0"`,
    ...CLEAR_BOXES.bed3,
    floorY: PLOT.PLINTH,
    spawn: { x: 125, z: 210, yaw: 0.75 },
    color: '#d8c3a5',
  },
  {
    id: 'bath3',
    name: 'Bath 3',
    dims: `7'6" × 6'0"`,
    shortDims: `7'6" × 6'0"`,
    ...CLEAR_BOXES.bath3,
    floorY: PLOT.PLINTH,
    spawn: { x: 54, z: 289, yaw: 0 },
    color: '#b2c5cf',
    hideInNav: true,
  },
  {
    id: 'dress3',
    name: 'Open Dress 3',
    dims: `5'2" × 6'0"`,
    shortDims: `5'2" × 6'0"`,
    ...CLEAR_BOXES.dress3,
    floorY: PLOT.PLINTH,
    spawn: { x: 134, z: 289, yaw: 1.5 },
    color: '#d2c2ad',
    hideInNav: true,
  },
  {
    id: 'bed4',
    name: 'Bedroom 4 (North-East)',
    dims: `13'0" × 14'0" • 182 sq.ft. + Suite 4`,
    shortDims: `13'0" × 14'0"`,
    ...CLEAR_BOXES.bed4,
    floorY: PLOT.PLINTH,
    spawn: { x: 315, z: 210, yaw: -0.75 },
    color: '#d8c3a5',
  },
  {
    id: 'dress4',
    name: 'Open Dress 4',
    dims: `5'2" × 6'0"`,
    shortDims: `5'2" × 6'0"`,
    ...CLEAR_BOXES.dress4,
    floorY: PLOT.PLINTH,
    spawn: { x: 310, z: 289, yaw: -1.5 },
    color: '#d2c2ad',
    hideInNav: true,
  },
  {
    id: 'bath4',
    name: 'Bath 4',
    dims: `7'6" × 6'0"`,
    shortDims: `7'6" × 6'0"`,
    ...CLEAR_BOXES.bath4,
    floorY: PLOT.PLINTH,
    spawn: { x: 390, z: 289, yaw: 0 },
    color: '#b2c5cf',
    hideInNav: true,
  },
  {
    id: 'outer-store',
    name: 'Outer Garden Utility Store',
    dims: `8'10" × 6'0" • 53 sq.ft.`,
    shortDims: `8'10" × 6'0"`,
    ...CLEAR_BOXES.outerStore,
    floorY: 4,
    spawn: { x: 296, z: 36, yaw: 1.57 },
    color: '#c9c2b5',
  },
  {
    id: 'east-garden',
    name: 'East Open Garden Strip',
    dims: `5'0" × 127'0" • 635 sq.ft. Morning Sun`,
    shortDims: `5'0" × 127'0"`,
    ...CLEAR_BOXES.eastGarden,
    floorY: 0,
    spawn: { x: 474, z: 860, yaw: 0 },
    color: '#4e8f56',
  },
  {
    id: 'north-garden',
    name: 'North Rear Garden',
    dims: `42'0" × 6'0" • 252 sq.ft.`,
    shortDims: `42'0" × 6'0"`,
    ...CLEAR_BOXES.northGarden,
    floorY: 0,
    spawn: { x: 110, z: 36, yaw: -Math.PI / 2 },
    color: '#4e8f56',
  },
  {
    id: 'roof-terrace',
    name: 'Roof Terrace & Skylights',
    dims: `Open Terrace • View Both Roof Skylights`,
    shortDims: ``,
    x1: 87, z1: 81, x2: 435, z2: 1011,
    floorY: PLOT.PLINTH + PLOT.WALL_H + PLOT.SLAB_T,
    spawn: { x: 255, z: 455, yaw: 2.65 },
    isRoof: true,
    color: '#c9c4bb',
  },
];

// Two architectural roof skylights matching Revision 4 Highlight #3
export const SKYLIGHTS = [
  { id: 'study-skylight', name: 'Study Lobby Skylight', x1: 185, z1: 118, x2: 259, z2: 214 },
  { id: 'dining-skylight', name: 'Dining Hall Skylight', x1: 140, z1: 540, x2: 242, z2: 660 },
];

export function findRoomAt(xInches, zInches, yInches) {
  if (yInches > PLOT.PLINTH + PLOT.WALL_H - 10) {
    return ROOMS.find((r) => r.id === 'roof-terrace');
  }
  // Check Outer Store before North Rear Garden since it sits within z=0..72
  const store = ROOMS.find((r) => r.id === 'outer-store');
  if (store && xInches >= store.x1 && xInches <= store.x2 && zInches >= store.z1 && zInches <= store.z2) {
    return store;
  }
  for (const r of ROOMS) {
    if (r.isRoof || r.id === 'north-garden') continue;
    if (xInches >= r.x1 && xInches <= r.x2 && zInches >= r.z1 && zInches <= r.z2) {
      return r;
    }
  }
  if (zInches >= 0 && zInches <= 72) {
    return ROOMS.find((r) => r.id === 'north-garden');
  }
  return ROOMS[0];
}
