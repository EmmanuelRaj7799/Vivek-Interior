import * as THREE from 'three';
import type { ProceduralTextureSet } from './proceduralTextures';
import { ROOM_MATERIAL_PALETTES, type RoomMaterialKey } from '../config/business';

export type RoomPresetId =
  | 'living'
  | 'bedroom'
  | 'kitchen'
  | 'dining'
  | 'office'
  | 'apartment';

export interface HotspotDef {
  id: string;
  label: string;
  category: string;
  description: string;
  position: [number, number, number];
}

export const ROOM_HOTSPOTS: Record<RoomPresetId, HotspotDef[]> = {
  living: [
    {
      id: 'wall',
      label: 'Fluted Feature Wall',
      category: 'Wall Finishes',
      description: 'Vertical fluted walnut slats framed with brushed champagne gold inlay strips and integrated ambient wash.',
      position: [0, 2.0, -3.3],
    },
    {
      id: 'sofa',
      label: 'Modular Boucle Sofa',
      category: 'Furniture',
      description: 'Low-profile ivory boucle seating grounded on a recessed dark walnut plinth for visual lightness.',
      position: [-0.8, 0.9, 0.7],
    },
    {
      id: 'lighting',
      label: 'Tiered Brass Chandelier',
      category: 'Lighting',
      description: 'Sculptural multi-tier champagne brass pendant paired with warm 3000K recessed ceiling cove illumination.',
      position: [0, 3.05, -0.2],
    },
    {
      id: 'floor',
      label: 'Calacatta Marble Floor',
      category: 'Flooring',
      description: 'Large-format honed white marble flooring with delicate warm grey and champagne veining.',
      position: [1.3, 0.15, 1.5],
    },
    {
      id: 'storage',
      label: 'Floating Media Console',
      category: 'Storage',
      description: 'Streamlined walnut entertainment console with concealed cable routing and marble top slab.',
      position: [0, 0.75, -2.9],
    },
    {
      id: 'decor',
      label: 'Architectural Greenery',
      category: 'Decorative Materials',
      description: 'Textured stoneware planter with sculptural indoor foliage softening the crisp architectural geometry.',
      position: [2.7, 1.35, -2.2],
    },
  ],
  bedroom: [
    {
      id: 'wall',
      label: 'Headboard Panelling',
      category: 'Wall Finishes',
      description: 'Floor-to-ceiling fluted timber headboard wall with soft hidden backlight creating calm evening depth.',
      position: [0, 2.1, -3.2],
    },
    {
      id: 'sofa',
      label: 'Upholstered Platform Bed',
      category: 'Furniture',
      description: 'Warm ivory linen-upholstered bed frame layered with neutral beige cushions and crisp tailored throw.',
      position: [0, 0.9, -0.8],
    },
    {
      id: 'lighting',
      label: 'Bedside Pendant Lamps',
      category: 'Lighting',
      description: 'Dropped brushed brass cylinder pendants paired with perimeter cove lighting for glare-free rest.',
      position: [-1.75, 1.9, -2.3],
    },
    {
      id: 'storage',
      label: 'Tinted Glass Wardrobe',
      category: 'Storage',
      description: 'Sleek floor-to-ceiling wardrobe enclosure with dark charcoal aluminum framing and backlit shelves.',
      position: [-3.2, 1.6, 0.5],
    },
    {
      id: 'floor',
      label: 'Warm Flooring & Rug',
      category: 'Flooring',
      description: 'Light marble perimeter balanced with a plush woven beige area rug beneath the bed zone.',
      position: [1.5, 0.18, 1.2],
    },
  ],
  kitchen: [
    {
      id: 'storage',
      label: 'Two-Tone Modular Units',
      category: 'Storage',
      description: 'Matte charcoal base cabinetry balanced with warm timber overhead units and slim champagne brass pulls.',
      position: [0, 1.95, -3.0],
    },
    {
      id: 'sofa',
      label: 'Breakfast Island Counter',
      category: 'Furniture',
      description: 'Central marble-clad island with overhang seating and paired upholstered neutral bar stools.',
      position: [0, 1.0, 0.3],
    },
    {
      id: 'wall',
      label: 'Marble Backsplash',
      category: 'Wall Finishes',
      description: 'Full-height honed stone backsplash illuminated by concealed under-cabinet warm LED task strips.',
      position: [-1.4, 1.35, -3.0],
    },
    {
      id: 'lighting',
      label: 'Linear Island Pendant',
      category: 'Lighting',
      description: 'Architectural brushed brass suspension light centered precisely over the culinary island.',
      position: [0, 2.75, 0.3],
    },
    {
      id: 'floor',
      label: 'Stain-Resistant Flooring',
      category: 'Flooring',
      description: 'Large-format matte stone tile flooring engineered for durability and seamless visual continuity.',
      position: [1.8, 0.16, 1.3],
    },
  ],
  dining: [
    {
      id: 'sofa',
      label: 'Marble Dining Table',
      category: 'Furniture',
      description: 'Six-seater honed marble table supported by twin sculptural timber pedestals and neutral dining chairs.',
      position: [0, 0.9, -0.3],
    },
    {
      id: 'lighting',
      label: 'Linear Brass Chandelier',
      category: 'Lighting',
      description: 'Suspended geometric brass luminaire washing warm directional light across the dining centerpiece.',
      position: [0, 2.65, -0.3],
    },
    {
      id: 'storage',
      label: 'Backlit Display Unit',
      category: 'Storage',
      description: 'Floor-to-ceiling crockery showcase with smoked glass shutters and integrated warm shelf lighting.',
      position: [0, 1.8, -3.1],
    },
    {
      id: 'floor',
      label: 'Woven Jute-Tone Rug',
      category: 'Flooring',
      description: 'Textured neutral area rug grounding the dining zone cleanly against the surrounding stone floor.',
      position: [1.6, 0.18, 1.2],
    },
  ],
  office: [
    {
      id: 'sofa',
      label: 'Executive Timber Desk',
      category: 'Furniture',
      description: 'Clean monolithic walnut work desk featuring inlaid leather blotter zone and chamfered brass legs.',
      position: [0, 0.9, -0.6],
    },
    {
      id: 'storage',
      label: 'Architectural Shelving',
      category: 'Storage',
      description: 'Symmetrical illuminated library cabinetry with closed matte lower storage and open display bays.',
      position: [0, 1.85, -3.15],
    },
    {
      id: 'lighting',
      label: 'Focused Linear Light',
      category: 'Lighting',
      description: 'Glare-free warm overhead suspension bar paired with natural daylight from floor-to-ceiling glazing.',
      position: [0, 2.7, -0.6],
    },
    {
      id: 'decor',
      label: 'Curated Studio Accent',
      category: 'Decorative Materials',
      description: 'Indoor ceramic planter and framed abstract artwork completing a calm, focused work atmosphere.',
      position: [2.6, 1.3, -2.0],
    },
  ],
  apartment: [
    {
      id: 'wall',
      label: 'Unified Material Spine',
      category: 'Wall Finishes',
      description: 'Continuous walnut slat wall transitions smoothly from the living lounge into the dining gallery.',
      position: [-1.1, 2.0, -3.2],
    },
    {
      id: 'sofa',
      label: 'Open-Plan Lounge Zone',
      category: 'Furniture',
      description: 'Modular seating anchors the social heart of the apartment without obstructing balcony daylight.',
      position: [-1.4, 0.85, 0.5],
    },
    {
      id: 'storage',
      label: 'Dining & Kitchen Link',
      category: 'Storage',
      description: 'Coordinated dining counter and concealed tall storage unite multi-room living into one fluid plan.',
      position: [1.8, 1.1, -1.6],
    },
    {
      id: 'lighting',
      label: 'Continuous Cove Ceiling',
      category: 'Lighting',
      description: 'Recessed perimeter LED trays tie living and dining zones together with unified warm illumination.',
      position: [0, 3.3, -0.5],
    },
  ],
};

export interface LuxuryRoomController {
  root: THREE.Group;
  setStageProgress: (progress: number) => void;
  setRoomPreset: (preset: RoomPresetId) => void;
  setMaterialTheme: (key: RoomMaterialKey) => void;
  setAmbientPulse: (elapsed: number) => void;
  getLightIntensities: () => { cove: number; pendant: number };
}

export function buildLuxuryRoomScene(
  textures: ProceduralTextureSet,
  initialPreset: RoomPresetId = 'living',
  initialPalette: RoomMaterialKey = 'walnut'
): LuxuryRoomController {
  const root = new THREE.Group();

  // Shared Dynamic PBR Materials
  const palette = ROOM_MATERIAL_PALETTES[initialPalette];

  const floorFinishedMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(palette.floorColor),
    map: textures.marbleMap,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.24,
  });
  const floorRawMat = new THREE.MeshStandardMaterial({
    color: 0x9b9891,
    map: textures.concreteMap,
    roughness: 0.94,
    metalness: 0.0,
  });

  const wallFinishedMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.wallColor),
    roughness: 0.85,
    metalness: 0.02,
  });
  const wallRawMat = new THREE.MeshStandardMaterial({
    color: 0x8e8c87,
    map: textures.concreteMap,
    roughness: 0.96,
    metalness: 0.0,
  });

  const woodMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.woodColor),
    map: textures.woodFlutedMap,
    bumpMap: textures.woodFlutedBump,
    bumpScale: 0.045,
    roughness: 0.56,
    metalness: 0.04,
  });

  const cabinetMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.cabinetColor),
    roughness: 0.42,
    metalness: 0.06,
  });

  const sofaMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.sofaColor),
    map: textures.boucleMap,
    roughness: 0.92,
    metalness: 0.0,
  });

  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(palette.accentColor),
    metalness: 0.92,
    roughness: 0.24,
    clearcoat: 0.35,
  });

  const darkFrameMat = new THREE.MeshStandardMaterial({
    color: 0x1a1917,
    roughness: 0.38,
    metalness: 0.72,
  });

  const curtainMat = new THREE.MeshStandardMaterial({
    color: 0xf4eee2,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });

  const rugMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.rugMap,
    roughness: 0.95,
    metalness: 0.0,
  });

  const marbleTopMat = new THREE.MeshPhysicalMaterial({
    color: 0xf3efe8,
    map: textures.marbleMap,
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
  });

  const ceilingCoveEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d4,
    emissive: 0xffd28e,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  const pendantGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff4df,
    emissive: 0xffcb80,
    emissiveIntensity: 2.0,
    roughness: 0.15,
  });

  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x0b0b0c,
    roughness: 0.16,
    metalness: 0.45,
  });

  // =========================================================================
  // 1. ARCHITECTURAL SHELL (always visible, transitions raw -> finished)
  // =========================================================================
  const shellGroup = new THREE.Group();
  root.add(shellGroup);

  const floorW = 8.4;
  const floorD = 7.4;
  const roomH = 3.85;

  const floorRawMesh = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.16, floorD), floorRawMat);
  floorRawMesh.position.set(0, -0.08, 0);
  floorRawMesh.receiveShadow = true;
  shellGroup.add(floorRawMesh);

  const floorFinishedMesh = new THREE.Mesh(
    new THREE.BoxGeometry(floorW, 0.04, floorD),
    floorFinishedMat
  );
  floorFinishedMesh.position.set(0, 0.015, 0);
  floorFinishedMesh.receiveShadow = true;
  shellGroup.add(floorFinishedMesh);

  // Brass inlay lines across finished floor (subtle luxury motif)
  const floorInlays = new THREE.Group();
  for (const x of [-2.4, 2.4]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.01, floorD - 0.8), brassMat);
    strip.position.set(x, 0.036, 0);
    floorInlays.add(strip);
  }
  shellGroup.add(floorInlays);

  // Back wall
  const backWallRaw = new THREE.Mesh(new THREE.BoxGeometry(floorW, roomH, 0.18), wallRawMat);
  backWallRaw.position.set(0, roomH / 2, -floorD / 2);
  backWallRaw.receiveShadow = true;
  shellGroup.add(backWallRaw);

  const backWallFin = new THREE.Mesh(new THREE.BoxGeometry(floorW, roomH, 0.05), wallFinishedMat);
  backWallFin.position.set(0, roomH / 2, -floorD / 2 + 0.1);
  backWallFin.receiveShadow = true;
  shellGroup.add(backWallFin);

  // Left wall
  const leftWallRaw = new THREE.Mesh(new THREE.BoxGeometry(0.18, roomH, floorD), wallRawMat);
  leftWallRaw.position.set(-floorW / 2, roomH / 2, 0);
  leftWallRaw.receiveShadow = true;
  shellGroup.add(leftWallRaw);

  const leftWallFin = new THREE.Mesh(new THREE.BoxGeometry(0.05, roomH, floorD), wallFinishedMat);
  leftWallFin.position.set(-floorW / 2 + 0.1, roomH / 2, 0);
  leftWallFin.receiveShadow = true;
  shellGroup.add(leftWallFin);

  // Right wall with tall floor-to-ceiling architectural window opening
  const rightWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, floorD), wallRawMat);
  rightWallTop.position.set(floorW / 2, roomH - 0.225, 0);
  shellGroup.add(rightWallTop);

  const rightWallRear = new THREE.Mesh(new THREE.BoxGeometry(0.18, roomH, 1.4), wallRawMat);
  rightWallRear.position.set(floorW / 2, roomH / 2, -floorD / 2 + 0.7);
  shellGroup.add(rightWallRear);

  const rightWallFront = new THREE.Mesh(new THREE.BoxGeometry(0.18, roomH, 1.1), wallRawMat);
  rightWallFront.position.set(floorW / 2, roomH / 2, floorD / 2 - 0.55);
  shellGroup.add(rightWallFront);

  // Exterior daylight sky plane right outside the window
  const skyPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(floorD + 2, roomH + 1.5),
    new THREE.MeshBasicMaterial({ map: textures.exteriorSkyMap })
  );
  skyPlane.position.set(floorW / 2 + 0.9, roomH / 2, 0);
  skyPlane.rotation.y = -Math.PI / 2;
  shellGroup.add(skyPlane);

  // Window mullions & glazing
  const windowFrame = new THREE.Group();
  for (const z of [-2.25, -0.55, 1.15, 2.55]) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.09, roomH - 0.45, 0.06), darkFrameMat);
    mullion.position.set(floorW / 2 - 0.02, (roomH - 0.45) / 2, z);
    windowFrame.add(mullion);
  }
  const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(4.9, roomH - 0.5), glassMat);
  glassPane.position.set(floorW / 2 - 0.02, (roomH - 0.45) / 2, 0.15);
  glassPane.rotation.y = -Math.PI / 2;
  windowFrame.add(glassPane);
  shellGroup.add(windowFrame);

  // Base ceiling slab
  const ceilingSlab = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.16, floorD), wallFinishedMat);
  ceilingSlab.position.set(0, roomH + 0.08, 0);
  shellGroup.add(ceilingSlab);

  // Skirting baseboards
  const baseboardGroup = new THREE.Group();
  const backSkirt = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.12, 0.06), brassMat);
  backSkirt.position.set(0, 0.08, -floorD / 2 + 0.14);
  baseboardGroup.add(backSkirt);
  const leftSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, floorD), brassMat);
  leftSkirt.position.set(-floorW / 2 + 0.14, 0.08, 0);
  baseboardGroup.add(leftSkirt);
  shellGroup.add(baseboardGroup);

  // =========================================================================
  // 2. STAGE 2: ARCHITECTURAL BLUEPRINT LINES & WIREFRAME CONCEPT
  // =========================================================================
  const blueprintGroup = new THREE.Group();
  root.add(blueprintGroup);

  const goldLineMat = new THREE.LineBasicMaterial({
    color: 0xc6a477,
    transparent: true,
    opacity: 0.9,
  });
  const ivoryLineMat = new THREE.LineBasicMaterial({
    color: 0xe6dac7,
    transparent: true,
    opacity: 0.55,
  });

  // Floor spatial grid
  const gridPts: number[] = [];
  for (let x = -4; x <= 4; x += 0.8) {
    gridPts.push(x, 0.05, -3.5, x, 0.05, 3.5);
  }
  for (let z = -3.2; z <= 3.2; z += 0.8) {
    gridPts.push(-4, 0.05, z, 4, 0.05, z);
  }
  const floorGridGeo = new THREE.BufferGeometry();
  floorGridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  blueprintGroup.add(new THREE.LineSegments(floorGridGeo, goldLineMat));

  // Dimension ticks & architectural bounding lines
  const archLinePts = [
    // Back wall datum lines
    -3.9, 2.8, -3.45, 3.9, 2.8, -3.45,
    -3.9, 1.2, -3.45, 3.9, 1.2, -3.45,
    -2.2, 0.1, -3.45, -2.2, 3.7, -3.45,
    2.2, 0.1, -3.45, 2.2, 3.7, -3.45,
    // Ceiling tray projection
    -3.0, 3.5, -2.4, 3.0, 3.5, -2.4,
    3.0, 3.5, -2.4, 3.0, 3.5, 2.2,
    3.0, 3.5, 2.2, -3.0, 3.5, 2.2,
    -3.0, 3.5, 2.2, -3.0, 3.5, -2.4,
  ];
  const archGeo = new THREE.BufferGeometry();
  archGeo.setAttribute('position', new THREE.Float32BufferAttribute(archLinePts, 3));
  blueprintGroup.add(new THREE.LineSegments(archGeo, ivoryLineMat));

  // Wireframe furniture footprints (sofa, table, TV unit)
  const addWireBox = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d));
    const lines = new THREE.LineSegments(edges, goldLineMat);
    lines.position.set(x, y, z);
    blueprintGroup.add(lines);
  };
  addWireBox(3.4, 0.85, 1.15, -0.7, 0.48, 0.9);
  addWireBox(1.5, 0.42, 0.9, -0.5, 0.25, -0.55);
  addWireBox(3.2, 0.55, 0.5, 0, 0.52, -3.15);

  // =========================================================================
  // 3. STAGE 3: FEATURE WALLS, FALSE CEILING & PREMIUM FINISHES
  // =========================================================================
  const finishesGroup = new THREE.Group();
  root.add(finishesGroup);

  // Main Fluted Walnut Feature Panel on Back Wall
  const featurePanel = new THREE.Mesh(new THREE.BoxGeometry(4.6, roomH - 0.15, 0.12), woodMat);
  featurePanel.position.set(0, roomH / 2, -floorD / 2 + 0.18);
  featurePanel.castShadow = true;
  featurePanel.receiveShadow = true;
  finishesGroup.add(featurePanel);

  // Brass vertical trim flanking the feature panel
  for (const x of [-2.32, 2.32]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.05, roomH - 0.1, 0.16), brassMat);
    trim.position.set(x, roomH / 2, -floorD / 2 + 0.18);
    finishesGroup.add(trim);
  }

  // Left Wall Architectural Moulding Panels
  for (const z of [-1.8, 0.2, 2.2]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.6, 1.65), woodMat);
    panel.position.set(-floorW / 2 + 0.15, 1.75, z);
    panel.receiveShadow = true;
    finishesGroup.add(panel);
  }

  // Layered False Ceiling Coffer Tray
  const ceilingTray = new THREE.Group();
  const trayOuterBack = new THREE.Mesh(new THREE.BoxGeometry(floorW - 0.2, 0.26, 0.95), wallFinishedMat);
  trayOuterBack.position.set(0, roomH - 0.13, -floorD / 2 + 0.48);
  ceilingTray.add(trayOuterBack);

  const trayOuterFront = new THREE.Mesh(new THREE.BoxGeometry(floorW - 0.2, 0.26, 0.95), wallFinishedMat);
  trayOuterFront.position.set(0, roomH - 0.13, floorD / 2 - 0.48);
  ceilingTray.add(trayOuterFront);

  const trayOuterLeft = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, floorD - 1.9), wallFinishedMat);
  trayOuterLeft.position.set(-floorW / 2 + 0.48, roomH - 0.13, 0);
  ceilingTray.add(trayOuterLeft);

  const trayOuterRight = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, floorD - 1.9), wallFinishedMat);
  trayOuterRight.position.set(floorW / 2 - 0.48, roomH - 0.13, 0);
  ceilingTray.add(trayOuterRight);

  // Brass inlay rim along ceiling tray
  const trayRimPts: [number, number, number, number][] = [
    [0, -floorD / 2 + 0.96, floorW - 1.9, 0.03],
    [0, floorD / 2 - 0.96, floorW - 1.9, 0.03],
  ];
  trayRimPts.forEach(([x, z, w, d]) => {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, d), brassMat);
    rim.position.set(x, roomH - 0.26, z);
    ceilingTray.add(rim);
  });
  finishesGroup.add(ceilingTray);

  // =========================================================================
  // 4. STAGE 4: FURNITURE SETS FOR ALL 6 ROOM PRESETS
  // =========================================================================
  const furnitureGroup = new THREE.Group();
  root.add(furnitureGroup);

  // Curtains (shared luxury sheer drapes along window wall)
  const curtainsGroup = new THREE.Group();
  const curtainRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 5.2, 16), brassMat);
  curtainRod.rotation.x = Math.PI / 2;
  curtainRod.position.set(floorW / 2 - 0.28, roomH - 0.24, 0.15);
  curtainsGroup.add(curtainRod);

  const addDrapeColumn = (zStart: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const pleat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.13, roomH - 0.3, 12),
        curtainMat
      );
      pleat.position.set(floorW / 2 - 0.3 + (i % 2) * 0.05, (roomH - 0.3) / 2 + 0.03, zStart + i * 0.16);
      pleat.scale.set(0.65, 1, 1);
      pleat.castShadow = true;
      curtainsGroup.add(pleat);
    }
  };
  addDrapeColumn(-2.25, 6);
  addDrapeColumn(1.45, 7);
  furnitureGroup.add(curtainsGroup);

  // Potted Olive/Ficus Tree helper (composite group with InstancedMesh foliage)
  const createIndoorPlant = (x: number, z: number, scale = 1): THREE.Group => {
    const plant = new THREE.Group();
    const planter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.22, 0.56, 20),
      new THREE.MeshStandardMaterial({ color: 0xdfd5c6, roughness: 0.88 })
    );
    planter.position.y = 0.28;
    planter.castShadow = true;
    planter.receiveShadow = true;
    plant.add(planter);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.05, 16),
      new THREE.MeshStandardMaterial({ color: 0x3b2f24, roughness: 0.98 })
    );
    soil.position.y = 0.54;
    plant.add(soil);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4a3a, roughness: 0.9 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.055, 1.15, 10), trunkMat);
    trunk.position.y = 1.1;
    trunk.rotation.z = 0.06;
    trunk.castShadow = true;
    plant.add(trunk);

    const leafCount = 46;
    const leafGeo = new THREE.SphereGeometry(0.11, 7, 6);
    leafGeo.scale(1.15, 0.35, 0.72);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4b6043, roughness: 0.74 });
    const foliage = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < leafCount; i++) {
      const a = i * 2.39996;
      const r = 0.08 + ((i % 7) / 7) * 0.42;
      const h = 1.48 + ((i * 17) % 13) * 0.055;
      dummy.position.set(Math.cos(a) * r, h, Math.sin(a) * r);
      dummy.rotation.set(
        Math.sin(i * 1.3) * 0.45,
        a,
        Math.cos(i * 0.9) * 0.35
      );
      const s = 0.8 + ((i * 7) % 5) * 0.14;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      foliage.setMatrixAt(i, dummy.matrix);
      tint.setHSL(0.28 + (i % 5) * 0.015, 0.25, 0.28 + (i % 4) * 0.04);
      foliage.setColorAt(i, tint);
    }
    foliage.instanceMatrix.needsUpdate = true;
    if (foliage.instanceColor) foliage.instanceColor.needsUpdate = true;
    foliage.computeBoundingSphere();
    foliage.castShadow = true;
    plant.add(foliage);

    plant.position.set(x, 0.03, z);
    plant.scale.setScalar(scale);
    return plant;
  };

  // --- Preset Group: Living Room ---
  const livingGroup = new THREE.Group();
  const livingPieces: { obj: THREE.Object3D; startOffset: THREE.Vector3; delay: number }[] = [];

  const registerPiece = (
    parent: THREE.Group,
    obj: THREE.Object3D,
    offset: [number, number, number],
    delay: number
  ) => {
    obj.userData.restPos = obj.position.clone();
    parent.add(obj);
    livingPieces.push({
      obj,
      startOffset: new THREE.Vector3(...offset),
      delay,
    });
  };

  // Area rug
  const rug = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.025, 3.2), rugMat);
  rug.position.set(-0.3, 0.048, 0.25);
  rug.receiveShadow = true;
  registerPiece(livingGroup, rug, [0, -0.35, 0], 0.0);

  // Floating TV Console + Screen (Composite multi-part)
  const tvUnit = new THREE.Group();
  const consoleBody = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.44, 0.48), cabinetMat);
  consoleBody.position.set(0, 0.46, 0);
  consoleBody.castShadow = true;
  consoleBody.receiveShadow = true;
  tvUnit.add(consoleBody);
  const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.04, 0.52), marbleTopMat);
  consoleTop.position.set(0, 0.7, 0);
  consoleTop.receiveShadow = true;
  tvUnit.add(consoleTop);
  for (const dx of [-1.2, 0, 1.2]) {
    const brassStrip = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.02), brassMat);
    brassStrip.position.set(dx, 0.65, 0.245);
    tvUnit.add(brassStrip);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.24, 10), brassMat);
    leg.position.set(dx, 0.12, 0.12);
    tvUnit.add(leg);
  }
  const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.28, 0.05), darkFrameMat);
  tvFrame.position.set(0, 1.82, -0.1);
  tvFrame.castShadow = true;
  tvUnit.add(tvFrame);
  const tvPanel = new THREE.Mesh(new THREE.PlaneGeometry(2.14, 1.18), screenMat);
  tvPanel.position.set(0, 1.82, -0.072);
  tvUnit.add(tvPanel);
  tvUnit.position.set(0, 0.03, -3.15);
  registerPiece(livingGroup, tvUnit, [0, 0, -1.6], 0.12);

  // Modular Luxury Boucle Sofa (multi-part composite)
  const sofa = new THREE.Group();
  const sofaPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.11, 1.05), cabinetMat);
  sofaPlinth.position.set(0, 0.055, 0);
  sofaPlinth.castShadow = true;
  sofa.add(sofaPlinth);
  for (let i = -1; i <= 1; i++) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.24, 0.96), sofaMat);
    seat.position.set(i * 1.09, 0.28, 0.04);
    seat.castShadow = true;
    seat.receiveShadow = true;
    sofa.add(seat);
  }
  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.56, 0.24), sofaMat);
  sofaBack.position.set(0, 0.58, 0.42);
  sofaBack.castShadow = true;
  sofa.add(sofaBack);
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 1.02), sofaMat);
    arm.position.set(side * 1.66, 0.42, 0.03);
    arm.castShadow = true;
    sofa.add(arm);
  }
  // Chaise extension
  const chaise = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.24, 0.85), sofaMat);
  chaise.position.set(-1.09, 0.28, -0.82);
  chaise.castShadow = true;
  sofa.add(chaise);
  const chaisePlinth = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.11, 0.82), cabinetMat);
  chaisePlinth.position.set(-1.09, 0.055, -0.82);
  sofa.add(chaisePlinth);
  // Throw pillows
  const pillowMat = new THREE.MeshStandardMaterial({ color: 0x8b7059, roughness: 0.92 });
  for (const px of [-1.25, 0.0, 1.25]) {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.34, 0.14), px === 0 ? sofaMat : pillowMat);
    pillow.position.set(px, 0.56, 0.24);
    pillow.rotation.x = -0.18;
    pillow.rotation.z = px * 0.06;
    pillow.castShadow = true;
    sofa.add(pillow);
  }
  sofa.position.set(-0.65, 0.05, 1.05);
  registerPiece(livingGroup, sofa, [0, 0.6, 2.2], 0.22);

  // Sculptural Coffee Table (Brass cruciform base + Travertine/Marble top)
  const coffeeTable = new THREE.Group();
  const baseA = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.34, 0.06), brassMat);
  baseA.position.y = 0.17;
  baseA.castShadow = true;
  coffeeTable.add(baseA);
  const baseB = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.72), brassMat);
  baseB.position.y = 0.17;
  baseB.castShadow = true;
  coffeeTable.add(baseB);
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.66, 0.055, 36), marbleTopMat);
  tableTop.scale.set(1.22, 1, 0.85);
  tableTop.position.y = 0.365;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  coffeeTable.add(tableTop);
  coffeeTable.position.set(-0.2, 0.05, -0.55);
  registerPiece(livingGroup, coffeeTable, [0, 1.4, 0], 0.34);

  // Accent Lounge Chair
  const armChair = new THREE.Group();
  const acSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.24, 20), pillowMat);
  acSeat.position.y = 0.28;
  acSeat.castShadow = true;
  armChair.add(acSeat);
  const acBack = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.44, 20, 1, true, Math.PI * 0.2, Math.PI * 1.15), pillowMat);
  acBack.material.side = THREE.DoubleSide;
  acBack.position.y = 0.56;
  armChair.add(acBack);
  const acBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.14, 18), brassMat);
  acBase.position.y = 0.07;
  armChair.add(acBase);
  armChair.position.set(1.95, 0.05, 0.15);
  armChair.rotation.y = -0.65;
  registerPiece(livingGroup, armChair, [1.8, 0.3, 0], 0.42);

  // Tall Storage Cabinet with backlit display shelves (left back corner)
  const storageTower = new THREE.Group();
  const towerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 3.25, 0.42), cabinetMat);
  towerFrame.position.set(0, 1.625, 0);
  towerFrame.castShadow = true;
  storageTower.add(towerFrame);
  for (let sy = 0.9; sy <= 2.6; sy += 0.58) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.035, 0.38), woodMat);
    shelf.position.set(0, sy, 0.04);
    storageTower.add(shelf);
  }
  const brassHandleL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.65, 0.03), brassMat);
  brassHandleL.position.set(-0.08, 0.6, 0.23);
  storageTower.add(brassHandleL);
  storageTower.position.set(-3.15, 0.03, -3.2);
  registerPiece(livingGroup, storageTower, [-1.5, 0, 0], 0.48);

  // Plant
  const livingPlant = createIndoorPlant(2.85, -2.25, 1.0);
  registerPiece(livingGroup, livingPlant, [0, 0.9, -0.5], 0.55);

  furnitureGroup.add(livingGroup);

  // --- Preset Group: Bedroom ---
  const bedroomGroup = new THREE.Group();
  const bedRug = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.025, 3.4), rugMat);
  bedRug.position.set(0, 0.048, -0.65);
  bedRug.receiveShadow = true;
  bedroomGroup.add(bedRug);

  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.34, 2.45), sofaMat);
  bedFrame.position.set(0, 0.22, -1.65);
  bedFrame.castShadow = true;
  bedroomGroup.add(bedFrame);

  const mattress = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.26, 2.25),
    new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.9 })
  );
  mattress.position.set(0, 0.48, -1.65);
  mattress.castShadow = true;
  bedroomGroup.add(mattress);

  const blanket = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.14, 1.35),
    new THREE.MeshStandardMaterial({ color: 0xbba995, roughness: 0.95 })
  );
  blanket.position.set(0, 0.58, -1.2);
  bedroomGroup.add(blanket);

  const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.15, 0.16), sofaMat);
  headboard.position.set(0, 0.85, -2.92);
  headboard.castShadow = true;
  bedroomGroup.add(headboard);

  for (const sx of [-1.75, 1.75]) {
    const nightStand = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.48), cabinetMat);
    nightStand.position.set(sx, 0.28, -2.65);
    nightStand.castShadow = true;
    bedroomGroup.add(nightStand);
    const nsTop = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.03, 0.5), marbleTopMat);
    nsTop.position.set(sx, 0.53, -2.65);
    bedroomGroup.add(nsTop);
  }
  const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.1, 3.2), cabinetMat);
  wardrobe.position.set(-3.75, 1.58, 0.25);
  wardrobe.castShadow = true;
  bedroomGroup.add(wardrobe);
  const wardrobeGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.85), glassMat);
  wardrobeGlass.position.set(-3.44, 1.58, 0.25);
  wardrobeGlass.rotation.y = Math.PI / 2;
  bedroomGroup.add(wardrobeGlass);
  bedroomGroup.add(createIndoorPlant(2.7, -2.2, 0.95));
  bedroomGroup.visible = false;
  furnitureGroup.add(bedroomGroup);

  // --- Preset Group: Kitchen ---
  const kitchenGroup = new THREE.Group();
  const baseCabinets = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.9, 0.72), cabinetMat);
  baseCabinets.position.set(0, 0.48, -3.0);
  baseCabinets.castShadow = true;
  kitchenGroup.add(baseCabinets);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(5.66, 0.06, 0.78), marbleTopMat);
  counterTop.position.set(0, 0.95, -2.98);
  counterTop.receiveShadow = true;
  kitchenGroup.add(counterTop);

  const backsplash = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.9, 0.05), marbleTopMat);
  backsplash.position.set(0, 1.43, -3.32);
  kitchenGroup.add(backsplash);

  const upperCabinets = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.05, 0.42), woodMat);
  upperCabinets.position.set(0, 2.4, -3.14);
  upperCabinets.castShadow = true;
  kitchenGroup.add(upperCabinets);

  const islandBase = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.9, 1.1), cabinetMat);
  islandBase.position.set(0, 0.48, 0.25);
  islandBase.castShadow = true;
  kitchenGroup.add(islandBase);

  const islandTop = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.07, 1.32), marbleTopMat);
  islandTop.position.set(0, 0.96, 0.25);
  islandTop.castShadow = true;
  islandTop.receiveShadow = true;
  kitchenGroup.add(islandTop);

  for (const bx of [-0.72, 0.72]) {
    const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.08, 18), sofaMat);
    stoolSeat.position.set(bx, 0.68, 1.12);
    kitchenGroup.add(stoolSeat);
    const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.65, 10), brassMat);
    stoolLeg.position.set(bx, 0.34, 1.12);
    kitchenGroup.add(stoolLeg);
  }
  kitchenGroup.visible = false;
  furnitureGroup.add(kitchenGroup);

  // --- Preset Group: Dining ---
  const diningGroup = new THREE.Group();
  const diningRug = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.025, 3.0), rugMat);
  diningRug.position.set(0, 0.048, -0.2);
  diningGroup.add(diningRug);

  const diningTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.065, 1.25), marbleTopMat);
  diningTop.position.set(0, 0.78, -0.2);
  diningTop.castShadow = true;
  diningGroup.add(diningTop);

  for (const px of [-0.9, 0.9]) {
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.74, 20), woodMat);
    pedestal.position.set(px, 0.4, -0.2);
    pedestal.castShadow = true;
    diningGroup.add(pedestal);
  }
  for (const cx of [-0.85, 0, 0.85]) {
    for (const side of [-1, 1]) {
      const chair = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.44), sofaMat);
      seat.position.y = 0.46;
      chair.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.07), sofaMat);
      back.position.set(0, 0.7, side * 0.2);
      chair.add(back);
      const legBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.38), cabinetMat);
      legBase.position.y = 0.22;
      chair.add(legBase);
      chair.position.set(cx, 0.04, -0.2 + side * 0.78);
      diningGroup.add(chair);
    }
  }
  const crockery = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 0.42), cabinetMat);
  crockery.position.set(0, 1.54, -3.15);
  diningGroup.add(crockery);
  diningGroup.visible = false;
  furnitureGroup.add(diningGroup);

  // --- Preset Group: Home Office ---
  const officeGroup = new THREE.Group();
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.06, 1.0), woodMat);
  deskTop.position.set(0, 0.76, -0.55);
  deskTop.castShadow = true;
  officeGroup.add(deskTop);
  for (const lx of [-0.95, 0.95]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.74, 0.76), cabinetMat);
    leg.position.set(lx, 0.39, -0.55);
    leg.castShadow = true;
    officeGroup.add(leg);
  }
  const officeChair = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.85, 0.62), sofaMat);
  officeChair.position.set(0, 0.56, 0.28);
  officeChair.castShadow = true;
  officeGroup.add(officeChair);

  const library = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.1, 0.4), cabinetMat);
  library.position.set(0, 1.58, -3.18);
  officeGroup.add(library);
  officeGroup.add(createIndoorPlant(2.65, -2.15, 0.9));
  officeGroup.visible = false;
  furnitureGroup.add(officeGroup);

  // --- Preset Group: Luxury Apartment (open-plan living + dining) ---
  const aptGroup = new THREE.Group();
  const aptSofa = sofa.clone();
  aptSofa.position.set(-1.5, 0.05, 0.85);
  aptSofa.scale.set(0.84, 0.92, 0.88);
  aptGroup.add(aptSofa);
  const aptTable = coffeeTable.clone();
  aptTable.position.set(-1.4, 0.05, -0.55);
  aptGroup.add(aptTable);
  const aptDining = diningTop.clone();
  aptDining.scale.set(0.76, 1, 0.88);
  aptDining.position.set(1.85, 0.78, -1.6);
  aptGroup.add(aptDining);
  const aptPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.74, 20), woodMat);
  aptPedestal.position.set(1.85, 0.4, -1.6);
  aptGroup.add(aptPedestal);
  aptGroup.add(createIndoorPlant(2.95, -2.4, 0.95));
  aptGroup.visible = false;
  furnitureGroup.add(aptGroup);

  const presetGroups: Record<RoomPresetId, THREE.Group> = {
    living: livingGroup,
    bedroom: bedroomGroup,
    kitchen: kitchenGroup,
    dining: diningGroup,
    office: officeGroup,
    apartment: aptGroup,
  };

  // =========================================================================
  // 5. STAGE 5: LIGHTING FIXTURES & STYLING ACCESSORIES
  // =========================================================================
  const stylingGroup = new THREE.Group();
  root.add(stylingGroup);

  // Recessed Ceiling Cove LED Strips
  const coveStrips = new THREE.Group();
  const coveBack = new THREE.Mesh(new THREE.BoxGeometry(floorW - 2.0, 0.03, 0.08), ceilingCoveEmissiveMat);
  coveBack.position.set(0, roomH - 0.14, -floorD / 2 + 0.98);
  coveStrips.add(coveBack);
  const coveFront = new THREE.Mesh(new THREE.BoxGeometry(floorW - 2.0, 0.03, 0.08), ceilingCoveEmissiveMat);
  coveFront.position.set(0, roomH - 0.14, floorD / 2 - 0.98);
  coveStrips.add(coveFront);
  const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, floorD - 2.0), ceilingCoveEmissiveMat);
  coveLeft.position.set(-floorW / 2 + 0.98, roomH - 0.14, 0);
  coveStrips.add(coveLeft);
  const coveRight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, floorD - 2.0), ceilingCoveEmissiveMat);
  coveRight.position.set(floorW / 2 - 0.98, roomH - 0.14, 0);
  coveStrips.add(coveRight);
  stylingGroup.add(coveStrips);

  // Tiered Designer Brass Chandelier
  const chandelier = new THREE.Group();
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 24), brassMat);
  canopy.position.y = roomH - 0.04;
  chandelier.add(canopy);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.85, 10), brassMat);
  stem.position.y = roomH - 0.45;
  chandelier.add(stem);

  const ringRadii = [0.62, 0.42, 0.24];
  ringRadii.forEach((r, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 12, 42), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = roomH - 0.82 - idx * 0.2;
    chandelier.add(ring);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.97, 0.015, 8, 36), pendantGlowMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = roomH - 0.85 - idx * 0.2;
    chandelier.add(glowRing);
  });
  chandelier.position.set(-0.2, 0, -0.35);
  stylingGroup.add(chandelier);

  // Sculptural Floor Lamp (right side of sofa)
  const floorLamp = new THREE.Group();
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 20), brassMat);
  lampBase.position.y = 0.02;
  floorLamp.add(lampBase);
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 1.72, 10), brassMat);
  lampPole.position.y = 0.88;
  floorLamp.add(lampPole);
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.28, 22), pendantGlowMat);
  lampShade.position.y = 1.72;
  floorLamp.add(lampShade);
  floorLamp.position.set(1.55, 0.03, 1.15);
  stylingGroup.add(floorLamp);

  // Framed Abstract Wall Artwork on left wall
  const artGroup = new THREE.Group();
  const frameBox = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.35, 1.05), brassMat);
  artGroup.add(frameBox);
  const canvasPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 1.25),
    new THREE.MeshStandardMaterial({ map: textures.artworkMap, roughness: 0.72 })
  );
  canvasPlane.position.x = 0.03;
  canvasPlane.rotation.y = Math.PI / 2;
  artGroup.add(canvasPlane);
  artGroup.position.set(-floorW / 2 + 0.2, 1.9, 0.2);
  stylingGroup.add(artGroup);

  // Ceramic Vase & Art Books on coffee table
  const decorVase = new THREE.Group();
  const vase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.095, 0.22, 18),
    new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.45 })
  );
  vase.position.set(0.18, 0.11, -0.05);
  decorVase.add(vase);
  const book1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.04, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x3a322c, roughness: 0.8 })
  );
  book1.position.set(-0.2, 0.02, 0.08);
  decorVase.add(book1);
  const book2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.03, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xd8cbb8, roughness: 0.85 })
  );
  book2.position.set(-0.19, 0.055, 0.08);
  book2.rotation.y = 0.14;
  decorVase.add(book2);
  decorVase.position.set(-0.2, 0.44, -0.55);
  stylingGroup.add(decorVase);

  // Warm interior PointLights controlled by Stage 5
  const coveLight = new THREE.PointLight(0xffcb88, 3.2, 12, 1.5);
  coveLight.position.set(0, roomH - 0.55, -0.35);
  stylingGroup.add(coveLight);

  const lampPointLight = new THREE.PointLight(0xffc97e, 1.8, 7, 1.6);
  lampPointLight.position.set(1.55, 1.65, 1.15);
  stylingGroup.add(lampPointLight);

  let currentPreset: RoomPresetId = initialPreset;

  const setStageProgress = (rawProgress: number) => {
    const p = THREE.MathUtils.clamp(rawProgress, 0, 1);

    // Stage 1 (0.00–0.16): Empty raw concrete shell
    // Stage 2 (0.16–0.34): Architectural blueprint wireframe lines fade in
    // Stage 3 (0.34–0.54): Materials & finishes fade in over raw surfaces
    // Stage 4 (0.54–0.76): Individual furniture pieces enter & assemble
    // Stage 5 (0.76–0.92): Lighting, chandelier & styling ignite
    // Stage 6 (0.92–1.00): Final luxury reveal

    const bpIn = THREE.MathUtils.smoothstep(p, 0.12, 0.26);
    const bpOut = 1 - THREE.MathUtils.smoothstep(p, 0.46, 0.62);
    const bpOpacity = bpIn * bpOut;
    blueprintGroup.visible = bpOpacity > 0.01;
    goldLineMat.opacity = bpOpacity * 0.9;
    ivoryLineMat.opacity = bpOpacity * 0.6;

    const finishT = THREE.MathUtils.smoothstep(p, 0.30, 0.54);
    floorFinishedMesh.visible = finishT > 0.02;
    floorFinishedMesh.position.y = THREE.MathUtils.lerp(-0.04, 0.015, finishT);
    floorInlays.visible = finishT > 0.35;
    backWallFin.visible = finishT > 0.08;
    leftWallFin.visible = finishT > 0.08;
    baseboardGroup.visible = finishT > 0.25;
    finishesGroup.visible = finishT > 0.02;
    finishesGroup.position.y = THREE.MathUtils.lerp(0.65, 0, finishT);
    ceilingTray.position.y = THREE.MathUtils.lerp(0.7, 0, finishT);

    // Furniture assembly (deterministic reversible animation)
    const furnT = THREE.MathUtils.smoothstep(p, 0.48, 0.78);
    furnitureGroup.visible = furnT > 0.01;
    curtainsGroup.scale.y = Math.max(0.01, THREE.MathUtils.smoothstep(p, 0.50, 0.72));

    if (currentPreset === 'living') {
      livingPieces.forEach(({ obj, startOffset, delay }) => {
        const localT = THREE.MathUtils.clamp((p - (0.48 + delay * 0.35)) / 0.18, 0, 1);
        const eased = 1 - Math.pow(1 - localT, 3);
        const rest = obj.userData.restPos as THREE.Vector3;
        obj.visible = localT > 0.01;
        obj.position.set(
          rest.x + startOffset.x * (1 - eased),
          rest.y + startOffset.y * (1 - eased),
          rest.z + startOffset.z * (1 - eased)
        );
        const s = 0.85 + 0.15 * eased;
        obj.scale.set(s, s, s);
      });
    } else {
      furnitureGroup.scale.setScalar(0.92 + 0.08 * furnT);
    }

    // Stage 5 lighting & styling
    const styleT = THREE.MathUtils.smoothstep(p, 0.72, 0.92);
    stylingGroup.visible = styleT > 0.01;
    chandelier.position.y = THREE.MathUtils.lerp(0.6, 0, styleT);
    floorLamp.position.y = THREE.MathUtils.lerp(-0.4, 0.03, styleT);
    decorVase.position.y = THREE.MathUtils.lerp(0.85, 0.44, styleT);
    coveLight.intensity = styleT * 3.4;
    lampPointLight.intensity = styleT * 1.9;
    ceilingCoveEmissiveMat.emissiveIntensity = 0.25 + styleT * 1.65;
    pendantGlowMat.emissiveIntensity = 0.2 + styleT * 2.1;
  };

  const setRoomPreset = (preset: RoomPresetId) => {
    currentPreset = preset;
    (Object.keys(presetGroups) as RoomPresetId[]).forEach((key) => {
      presetGroups[key].visible = key === preset;
    });
    if (preset !== 'living') {
      furnitureGroup.scale.setScalar(1);
    }
    decorVase.visible = preset === 'living';
    floorLamp.visible = preset === 'living' || preset === 'bedroom' || preset === 'apartment';
  };

  const setMaterialTheme = (key: RoomMaterialKey) => {
    const p = ROOM_MATERIAL_PALETTES[key];
    woodMat.color.set(p.woodColor);
    wallFinishedMat.color.set(p.wallColor);
    floorFinishedMat.color.set(p.floorColor);
    sofaMat.color.set(p.sofaColor);
    brassMat.color.set(p.accentColor);
    cabinetMat.color.set(p.cabinetColor);
  };

  const setAmbientPulse = (elapsed: number) => {
    // Extremely calm, imperceptible warm light breathing
    const breath = 1 + Math.sin(elapsed * 0.75) * 0.035;
    chandelier.rotation.y = Math.sin(elapsed * 0.22) * 0.03;
    if (stylingGroup.visible) {
      coveLight.intensity = Math.max(coveLight.intensity, 3.0) * 0.0 + 3.1 * breath;
    }
  };

  setRoomPreset(initialPreset);
  setMaterialTheme(initialPalette);
  setStageProgress(1);

  return {
    root,
    setStageProgress,
    setRoomPreset,
    setMaterialTheme,
    setAmbientPulse,
    getLightIntensities: () => ({
      cove: coveLight.intensity,
      pendant: lampPointLight.intensity,
    }),
  };
}
