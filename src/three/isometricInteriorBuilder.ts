import * as THREE from 'three';
import type { ProceduralTextureSet } from './proceduralTextures';

export interface IsoFinishTheme {
  id: 'walnut' | 'marble' | 'oak' | 'charcoal';
  name: string;
  swatch: string;
  wood: string;
  floor: string;
  plinth: string;
  roof: string;
  sofa: string;
  frame: string;
  accent: string;
}

export const ISO_FINISH_THEMES: ReadonlyArray<IsoFinishTheme> = [
  {
    id: 'walnut',
    name: 'Walnut & Gold',
    swatch: '#624936',
    wood: '#624936',
    floor: '#EFEAE2',
    plinth: '#1C1B1A',
    roof: '#C6A477',
    sofa: '#F2ECE2',
    frame: '#141414',
    accent: '#C6A477',
  },
  {
    id: 'marble',
    name: 'White Marble',
    swatch: '#E8E3DA',
    wood: '#9A8C7D',
    floor: '#F6F3EE',
    plinth: '#2A2826',
    roof: '#DFD6C7',
    sofa: '#E5DDD1',
    frame: '#2C2A28',
    accent: '#C6A477',
  },
  {
    id: 'oak',
    name: 'Natural Oak',
    swatch: '#C29A6C',
    wood: '#B98F62',
    floor: '#EFE7DA',
    plinth: '#24211D',
    roof: '#C8AE85',
    sofa: '#F5EFE4',
    frame: '#1D1A17',
    accent: '#D4B282',
  },
  {
    id: 'charcoal',
    name: 'Matte Charcoal',
    swatch: '#262422',
    wood: '#45372D',
    floor: '#3B3734',
    plinth: '#11100F',
    roof: '#8D7350',
    sofa: '#D8CBB8',
    frame: '#0F0F0F',
    accent: '#C6A477',
  },
];

export interface ClickablePartInfo {
  id: string;
  kicker: string;
  name: string;
  detail: string;
}

export const ISO_PART_INFO: Record<string, ClickablePartInfo> = {
  overview: {
    id: 'overview',
    kicker: 'Interior Concept Studio',
    name: 'Luxury Living & Partition Suite',
    detail: 'Click any architectural element to inspect materials, or drag to orbit 360°.',
  },
  doors: {
    id: 'doors',
    kicker: 'Architectural Glazing',
    name: 'Sliding Glass Partition Doors',
    detail: 'Powder-coated matte frame with clear tempered glazing connecting living and balcony spaces.',
  },
  ceiling: {
    id: 'ceiling',
    kicker: 'False Ceiling & Terrace',
    name: 'Champagne Cove Ceiling & Glass Rail',
    detail: 'Recessed perimeter LED cove slab crowned with architectural glass balustrade on brushed spigots.',
  },
  wall: {
    id: 'wall',
    kicker: 'Feature Wall Panelling',
    name: 'Fluted Walnut TV & Display Wall',
    detail: 'Vertical slatted timber treatment with integrated console and warm ambient backlighting.',
  },
  furniture: {
    id: 'furniture',
    kicker: 'Modular Furniture',
    name: 'Ivory Boucle Sofa & Marble Table',
    detail: 'Low-profile tailored lounge seating paired with a sculptural stone-and-brass centre table.',
  },
  floor: {
    id: 'floor',
    kicker: 'Premium Flooring',
    name: 'Calacatta Marble Plinth Slab',
    detail: 'Honed veined marble laid over a dark architectural base trimmed with champagne brass inlay.',
  },
  window: {
    id: 'window',
    kicker: 'Natural Light',
    name: 'Floor-to-Ceiling Mullion Window',
    detail: 'Maximises cross-ventilation and golden daylight across the living room interior.',
  },
};

export interface IsometricInteriorController {
  root: THREE.Group;
  polarGrid: THREE.Group;
  interactiveMeshes: THREE.Object3D[];
  setExplode: (t: number) => void;
  setDoorsOpen: (openAmt: number) => void;
  setTheme: (id: IsoFinishTheme['id']) => void;
  setPulse: (elapsed: number) => void;
}

export function buildIsometricInteriorModel(
  textures: ProceduralTextureSet
): IsometricInteriorController {
  const root = new THREE.Group();
  const interactiveMeshes: THREE.Object3D[] = [];

  const tagPart = (obj: THREE.Object3D, partId: string) => {
    obj.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.userData.partId = partId;
        interactiveMeshes.push(child);
      }
    });
  };

  // Shared Dynamic Materials
  const theme = ISO_FINISH_THEMES[0];
  const plinthMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.plinth),
    roughness: 0.45,
    metalness: 0.25,
  });
  const floorMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(theme.floor),
    map: textures.marbleMap,
    roughness: 0.2,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.22,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.wood),
    map: textures.woodFlutedMap,
    bumpMap: textures.woodFlutedBump,
    bumpScale: 0.04,
    roughness: 0.55,
    metalness: 0.05,
  });
  const wallPlainMat = new THREE.MeshStandardMaterial({
    color: 0xf0ebe2,
    roughness: 0.82,
    metalness: 0.02,
  });
  const roofMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(theme.roof),
    roughness: 0.3,
    metalness: 0.72,
    clearcoat: 0.4,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.frame),
    roughness: 0.34,
    metalness: 0.75,
  });
  const brassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(theme.accent),
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.35,
  });
  const sofaMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.sofa),
    map: textures.boucleMap,
    roughness: 0.92,
    metalness: 0.0,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbe8f0,
    roughness: 0.08,
    metalness: 0.08,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const railGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcfe2ec,
    roughness: 0.06,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const coveGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d4,
    emissive: 0xffcf87,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  // =========================================================================
  // 0. Polar Blueprint Rings floating underneath model (matches reference!)
  // =========================================================================
  const polarGrid = new THREE.Group();
  const ringMat = new THREE.LineBasicMaterial({
    color: 0xc6a477,
    transparent: true,
    opacity: 0.32,
  });
  const radialMat = new THREE.LineBasicMaterial({
    color: 0xc6a477,
    transparent: true,
    opacity: 0.16,
  });

  [2.5, 3.6, 4.8, 6.0].forEach((r) => {
    const pts: THREE.Vector3[] = [];
    const segs = 72;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, -0.32, Math.sin(a) * r));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    polarGrid.add(new THREE.Line(geo, ringMat));
  });

  const radPts: number[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    radPts.push(Math.cos(a) * 1.4, -0.32, Math.sin(a) * 1.4);
    radPts.push(Math.cos(a) * 6.0, -0.32, Math.sin(a) * 6.0);
  }
  const radGeo = new THREE.BufferGeometry();
  radGeo.setAttribute('position', new THREE.Float32BufferAttribute(radPts, 3));
  polarGrid.add(new THREE.LineSegments(radGeo, radialMat));

  // =========================================================================
  // 1. LAYER: Plinth & Calacatta Marble Floor Slab
  // =========================================================================
  const floorLayer = new THREE.Group();
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 3.6), plinthMat);
  plinth.position.y = -0.14;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  floorLayer.add(plinth);

  const brassBaseTrim = new THREE.Mesh(new THREE.BoxGeometry(5.05, 0.035, 3.45), brassMat);
  brassBaseTrim.position.y = -0.01;
  floorLayer.add(brassBaseTrim);

  const marbleSlab = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.14, 3.32), floorMat);
  marbleSlab.position.y = 0.07;
  marbleSlab.receiveShadow = true;
  marbleSlab.castShadow = true;
  floorLayer.add(marbleSlab);

  tagPart(floorLayer, 'floor');
  root.add(floorLayer);

  // =========================================================================
  // 2. LAYER: Back Fluted Walnut Wall + Display Cabinet + TV Unit
  // =========================================================================
  const wallLayer = new THREE.Group();

  // Structural back slab
  const backSlab = new THREE.Mesh(new THREE.BoxGeometry(4.75, 2.38, 0.14), wallPlainMat);
  backSlab.position.set(0, 1.33, -1.52);
  backSlab.castShadow = true;
  backSlab.receiveShadow = true;
  wallLayer.add(backSlab);

  // Fluted walnut feature panel
  const flutedPanel = new THREE.Mesh(new THREE.BoxGeometry(3.25, 2.26, 0.09), woodMat);
  flutedPanel.position.set(0.32, 1.33, -1.42);
  flutedPanel.castShadow = true;
  wallLayer.add(flutedPanel);

  // Brass inlay borders around walnut wall
  for (const x of [-1.33, 1.97]) {
    const vTrim = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.28, 0.11), brassMat);
    vTrim.position.set(x, 1.33, -1.42);
    wallLayer.add(vTrim);
  }

  // Left vertical architectural display column / wardrobe niche
  const tallCabinet = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.38, 0.56), plinthMat);
  tallCabinet.position.set(-1.92, 1.33, -1.28);
  tallCabinet.castShadow = true;
  wallLayer.add(tallCabinet);

  const cabGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 2.08), railGlassMat);
  cabGlass.position.set(-1.92, 1.33, -0.99);
  wallLayer.add(cabGlass);

  for (const sy of [0.65, 1.15, 1.65, 2.1]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.44), brassMat);
    shelf.position.set(-1.92, sy, -1.24);
    wallLayer.add(shelf);
  }

  // Floating TV console & screen
  const tvConsole = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.34, 0.38), plinthMat);
  tvConsole.position.set(0.32, 0.46, -1.22);
  tvConsole.castShadow = true;
  wallLayer.add(tvConsole);

  const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.04, 0.42), floorMat);
  consoleTop.position.set(0.32, 0.64, -1.22);
  wallLayer.add(consoleTop);

  const tvScreenFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.92, 0.05), frameMat);
  tvScreenFrame.position.set(0.32, 1.48, -1.36);
  wallLayer.add(tvScreenFrame);

  const tvPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48, 0.84),
    new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.14, metalness: 0.5 })
  );
  tvPanel.position.set(0.32, 1.48, -1.33);
  wallLayer.add(tvPanel);

  tagPart(wallLayer, 'wall');
  root.add(wallLayer);

  // =========================================================================
  // 3. LAYER: Right Architectural Mullion Window Wall
  // =========================================================================
  const windowLayer = new THREE.Group();
  const rwBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 3.16), wallPlainMat);
  rwBase.position.set(2.32, 0.5, 0.0);
  rwBase.castShadow = true;
  windowLayer.add(rwBase);

  const rwTop = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 3.16), wallPlainMat);
  rwTop.position.set(2.32, 2.42, 0.0);
  windowLayer.add(rwTop);

  for (const wz of [-1.5, -0.5, 0.5, 1.5]) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.08), wallPlainMat);
    mullion.position.set(2.32, 1.6, wz);
    windowLayer.add(mullion);
  }
  const midTransom = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 3.04), wallPlainMat);
  midTransom.position.set(2.32, 1.88, 0.0);
  windowLayer.add(midTransom);

  const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.56), glassMat);
  windowGlass.position.set(2.32, 1.6, 0.0);
  windowGlass.rotation.y = Math.PI / 2;
  windowLayer.add(windowGlass);

  tagPart(windowLayer, 'window');
  root.add(windowLayer);

  // =========================================================================
  // 4. LAYER: Front Sliding Glass Partition Doors (Animated Open / Close!)
  // =========================================================================
  const doorsLayer = new THREE.Group();
  const trackTop = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.09, 0.18), frameMat);
  trackTop.position.set(-0.78, 2.48, 1.52);
  doorsLayer.add(trackTop);

  const trackBottom = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.04, 0.18), frameMat);
  trackBottom.position.set(-0.78, 0.16, 1.52);
  doorsLayer.add(trackBottom);

  // Outer vertical jambs
  for (const jx of [-2.3, 0.74]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.34, 0.16), frameMat);
    jamb.position.set(jx, 1.32, 1.52);
    doorsLayer.add(jamb);
  }

  const createDoorLeaf = (xCenter: number, zOffset: number, handleSide: number) => {
    const leaf = new THREE.Group();
    const w = 1.48;
    const h = 2.26;
    // Vertical stiles
    for (const sx of [-w / 2 + 0.045, w / 2 - 0.045]) {
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.09, h, 0.06), frameMat);
      stile.position.set(sx, h / 2, 0);
      stile.castShadow = true;
      leaf.add(stile);
    }
    // Horizontal rails + muntins (inspired by reference French doors!)
    for (const ry of [0.045, 0.78, 1.52, h - 0.045]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w, ry === 0.045 || ry === h - 0.045 ? 0.09 : 0.035, 0.055), frameMat);
      rail.position.set(0, ry, 0);
      leaf.add(rail);
    }
    // Glass pane
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.16, h - 0.16), glassMat);
    pane.position.set(0, h / 2, 0);
    leaf.add(pane);
    // Champagne brass vertical handle
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.42, 0.04), brassMat);
    handle.position.set(handleSide * (w / 2 - 0.12), 1.05, 0.05);
    leaf.add(handle);

    leaf.position.set(xCenter, 0.18, 1.52 + zOffset);
    return leaf;
  };

  const leftLeaf = createDoorLeaf(-1.52, 0.03, 1);
  const rightLeaf = createDoorLeaf(-0.04, -0.03, -1);
  doorsLayer.add(leftLeaf, rightLeaf);

  // Subtle corner glass mullion on right front corner
  const cornerPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.38, 0.14), frameMat);
  cornerPost.position.set(2.32, 1.33, 1.52);
  doorsLayer.add(cornerPost);

  tagPart(doorsLayer, 'doors');
  root.add(doorsLayer);

  // =========================================================================
  // 5. LAYER: Interior Luxury Furniture (Sofa, Coffee Table, Plant)
  // =========================================================================
  const furnitureLayer = new THREE.Group();

  // Area rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.02, 1.65),
    new THREE.MeshStandardMaterial({ map: textures.rugMap, roughness: 0.95 })
  );
  rug.position.set(0.35, 0.155, -0.05);
  rug.receiveShadow = true;
  furnitureLayer.add(rug);

  // Low-profile Ivory Boucle Sofa
  const sofaGroup = new THREE.Group();
  const sBase = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.1, 0.78), plinthMat);
  sBase.position.y = 0.05;
  sofaGroup.add(sBase);

  const sSeat = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.22, 0.74), sofaMat);
  sSeat.position.set(0, 0.2, 0.02);
  sSeat.castShadow = true;
  sSeat.receiveShadow = true;
  sofaGroup.add(sSeat);

  const sBack = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.44, 0.18), sofaMat);
  sBack.position.set(0, 0.46, 0.3);
  sBack.castShadow = true;
  sofaGroup.add(sBack);

  for (const side of [-1, 1]) {
    const sArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.36, 0.76), sofaMat);
    sArm.position.set(side * 1.0, 0.34, 0.02);
    sArm.castShadow = true;
    sofaGroup.add(sArm);
  }
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x8d725b, roughness: 0.92 });
  for (const cx of [-0.72, 0.72]) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.1), cushionMat);
    c.position.set(cx, 0.42, 0.16);
    c.rotation.x = -0.18;
    sofaGroup.add(c);
  }
  sofaGroup.position.set(0.45, 0.16, 0.48);
  furnitureLayer.add(sofaGroup);

  // Sculptural Marble & Brass Coffee Table
  const table = new THREE.Group();
  const tBaseA = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.26, 0.045), brassMat);
  tBaseA.position.y = 0.13;
  table.add(tBaseA);
  const tBaseB = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.26, 0.48), brassMat);
  tBaseB.position.y = 0.13;
  table.add(tBaseB);
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.045, 0.56), floorMat);
  tTop.position.y = 0.28;
  tTop.castShadow = true;
  tTop.receiveShadow = true;
  table.add(tTop);
  table.position.set(0.45, 0.16, -0.35);
  furnitureLayer.add(table);

  // Side accent stool/table & minimal planter
  const planter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.14, 0.38, 18),
    new THREE.MeshStandardMaterial({ color: 0xe2d8c9, roughness: 0.85 })
  );
  planter.position.set(1.85, 0.33, -0.95);
  planter.castShadow = true;
  furnitureLayer.add(planter);

  const foliage = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.28, 1),
    new THREE.MeshStandardMaterial({ color: 0x4f6447, roughness: 0.78 })
  );
  foliage.scale.set(1, 1.35, 1);
  foliage.position.set(1.85, 0.88, -0.95);
  foliage.castShadow = true;
  furnitureLayer.add(foliage);

  tagPart(furnitureLayer, 'furniture');
  root.add(furnitureLayer);

  // =========================================================================
  // 6. LAYER: Floating False Ceiling Canopy + Glass Balustrade on Spigots
  // =========================================================================
  const ceilingLayer = new THREE.Group();

  // Dark structural soffit rim
  const soffit = new THREE.Mesh(new THREE.BoxGeometry(5.12, 0.1, 3.52), plinthMat);
  soffit.position.y = 2.54;
  soffit.castShadow = true;
  ceilingLayer.add(soffit);

  // Champagne-gold anodized roof deck (echoing reference top sheen!)
  const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(5.06, 0.05, 3.46), roofMat);
  roofDeck.position.y = 2.61;
  ceilingLayer.add(roofDeck);

  // Warm recessed LED cove strip underneath
  const coveStrip = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.025, 0.06), coveGlowMat);
  coveStrip.position.set(0.2, 2.48, -1.2);
  ceilingLayer.add(coveStrip);

  // Architectural glass balustrade panels mounted on metal spigots
  const spigotPositions: [number, number][] = [
    [-2.15, 1.56],
    [-1.15, 1.56],
    [-0.15, 1.56],
    [0.85, 1.56],
    [1.85, 1.56],
  ];
  spigotPositions.forEach(([sx, sz]) => {
    const spigot = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.045, 0.24, 12), brassMat);
    spigot.position.set(sx, 2.75, sz);
    ceilingLayer.add(spigot);
  });

  const frontRailGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.55, 0.62), railGlassMat);
  frontRailGlass.position.set(-0.15, 3.04, 1.56);
  ceilingLayer.add(frontRailGlass);

  const backRailGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.55, 0.68), railGlassMat);
  backRailGlass.position.set(-0.15, 2.98, -1.56);
  ceilingLayer.add(backRailGlass);

  const railCap = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.03, 0.04), frameMat);
  railCap.position.set(-0.15, 3.35, 1.56);
  ceilingLayer.add(railCap);

  tagPart(ceilingLayer, 'ceiling');
  root.add(ceilingLayer);

  // Warm interior cove PointLight
  const innerLight = new THREE.PointLight(0xffcf88, 2.6, 9, 1.6);
  innerLight.position.set(0.2, 2.15, 0.1);
  root.add(innerLight);

  // Layer Rest Positions
  const setExplode = (rawT: number) => {
    const t = THREE.MathUtils.clamp(rawT, 0, 1);
    floorLayer.position.y = -0.35 * t;
    wallLayer.position.set(0, 0.2 * t, -0.95 * t);
    windowLayer.position.set(1.05 * t, 0.2 * t, 0);
    doorsLayer.position.set(0, 0.25 * t, 1.15 * t);
    furnitureLayer.position.set(0, 0.35 * t, 0);
    ceilingLayer.position.set(0, 1.45 * t, 0);
  };

  const setDoorsOpen = (openAmt: number) => {
    const a = THREE.MathUtils.clamp(openAmt, 0, 1);
    leftLeaf.position.x = THREE.MathUtils.lerp(-1.52, -0.78, a);
    rightLeaf.position.x = THREE.MathUtils.lerp(-0.04, -0.78, a);
  };

  const setTheme = (id: IsoFinishTheme['id']) => {
    const found = ISO_FINISH_THEMES.find((x) => x.id === id) || ISO_FINISH_THEMES[0];
    plinthMat.color.set(found.plinth);
    floorMat.color.set(found.floor);
    woodMat.color.set(found.wood);
    roofMat.color.set(found.roof);
    sofaMat.color.set(found.sofa);
    frameMat.color.set(found.frame);
    brassMat.color.set(found.accent);
  };

  const setPulse = (elapsed: number) => {
    innerLight.intensity = 2.4 + Math.sin(elapsed * 1.1) * 0.22;
  };

  setExplode(0);
  setDoorsOpen(0);

  return {
    root,
    polarGrid,
    interactiveMeshes,
    setExplode,
    setDoorsOpen,
    setTheme,
    setPulse,
  };
}
