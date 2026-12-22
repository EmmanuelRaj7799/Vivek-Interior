import * as THREE from 'three';

function pseudoNoise(x: number, y: number, seed = 1): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

export interface ProceduralTextureSet {
  marbleMap: THREE.CanvasTexture;
  woodFlutedMap: THREE.CanvasTexture;
  woodFlutedBump: THREE.CanvasTexture;
  concreteMap: THREE.CanvasTexture;
  boucleMap: THREE.CanvasTexture;
  rugMap: THREE.CanvasTexture;
  artworkMap: THREE.CanvasTexture;
  exteriorSkyMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextureSet(maxAnisotropy: number): ProceduralTextureSet {
  const aniso = Math.min(Math.max(maxAnisotropy, 1), 8);

  // 1. Italian Calacatta White Marble with warm champagne & grey veining
  const marbleCanvas = document.createElement('canvas');
  marbleCanvas.width = 512;
  marbleCanvas.height = 512;
  const mctx = marbleCanvas.getContext('2d')!;
  mctx.fillStyle = '#EFEBE4';
  mctx.fillRect(0, 0, 512, 512);

  // Subtle slab tiles
  mctx.strokeStyle = 'rgba(180, 168, 152, 0.28)';
  mctx.lineWidth = 1.5;
  for (let i = 0; i <= 512; i += 256) {
    mctx.beginPath();
    mctx.moveTo(i, 0);
    mctx.lineTo(i, 512);
    mctx.stroke();
    mctx.beginPath();
    mctx.moveTo(0, i);
    mctx.lineTo(512, i);
    mctx.stroke();
  }

  // Organic veins
  for (let v = 0; v < 18; v++) {
    mctx.beginPath();
    let x = pseudoNoise(v, 1, 3) * 512;
    let y = pseudoNoise(v, 2, 7) * 512;
    mctx.moveTo(x, y);
    const steps = 26;
    for (let s = 0; s < steps; s++) {
      x += (pseudoNoise(v, s, 11) - 0.35) * 42;
      y += (pseudoNoise(v, s, 19) - 0.2) * 32;
      mctx.lineTo(x, y);
    }
    const isGold = v % 4 === 0;
    mctx.strokeStyle = isGold
      ? 'rgba(198, 164, 119, 0.28)'
      : `rgba(128, 120, 110, ${0.12 + pseudoNoise(v, 5, 2) * 0.16})`;
    mctx.lineWidth = isGold ? 1.4 : 1.2 + pseudoNoise(v, 8, 5) * 2.4;
    mctx.stroke();
  }

  const marbleMap = new THREE.CanvasTexture(marbleCanvas);
  marbleMap.colorSpace = THREE.SRGBColorSpace;
  marbleMap.wrapS = THREE.RepeatWrapping;
  marbleMap.wrapT = THREE.RepeatWrapping;
  marbleMap.repeat.set(3, 3);
  marbleMap.anisotropy = aniso;

  // 2. Fluted Walnut Wood Albedo + Bump
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 512;
  woodCanvas.height = 512;
  const wctx = woodCanvas.getContext('2d')!;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext('2d')!;

  const slats = 24;
  const slatW = 512 / slats;
  for (let i = 0; i < slats; i++) {
    const x = i * slatW;
    const toneShift = (pseudoNoise(i, 3, 9) - 0.5) * 18;
    const grad = wctx.createLinearGradient(x, 0, x + slatW, 0);
    grad.addColorStop(0, `rgb(${Math.round(52 + toneShift)}, ${Math.round(35 + toneShift * 0.7)}, ${Math.round(24 + toneShift * 0.5)})`);
    grad.addColorStop(0.18, `rgb(${Math.round(112 + toneShift)}, ${Math.round(80 + toneShift * 0.7)}, ${Math.round(56 + toneShift * 0.5)})`);
    grad.addColorStop(0.62, `rgb(${Math.round(102 + toneShift)}, ${Math.round(72 + toneShift * 0.7)}, ${Math.round(48 + toneShift * 0.5)})`);
    grad.addColorStop(0.88, `rgb(${Math.round(68 + toneShift)}, ${Math.round(46 + toneShift * 0.7)}, ${Math.round(32 + toneShift * 0.5)})`);
    grad.addColorStop(1, '#20150E');
    wctx.fillStyle = grad;
    wctx.fillRect(x, 0, slatW, 512);

    // Fine wood grain lines
    wctx.strokeStyle = 'rgba(35, 22, 14, 0.25)';
    wctx.lineWidth = 0.8;
    for (let g = 0; g < 3; g++) {
      wctx.beginPath();
      const gx = x + slatW * (0.25 + g * 0.25);
      wctx.moveTo(gx, 0);
      wctx.bezierCurveTo(gx + 2, 170, gx - 2, 340, gx + 1, 512);
      wctx.stroke();
    }

    const bgrad = bctx.createLinearGradient(x, 0, x + slatW, 0);
    bgrad.addColorStop(0, '#101010');
    bgrad.addColorStop(0.15, '#EFEFEF');
    bgrad.addColorStop(0.82, '#E0E0E0');
    bgrad.addColorStop(1, '#080808');
    bctx.fillStyle = bgrad;
    bctx.fillRect(x, 0, slatW, 512);
  }

  const woodFlutedMap = new THREE.CanvasTexture(woodCanvas);
  woodFlutedMap.colorSpace = THREE.SRGBColorSpace;
  woodFlutedMap.wrapS = THREE.RepeatWrapping;
  woodFlutedMap.wrapT = THREE.RepeatWrapping;
  woodFlutedMap.repeat.set(2, 1);
  woodFlutedMap.anisotropy = aniso;

  const woodFlutedBump = new THREE.CanvasTexture(bumpCanvas);
  woodFlutedBump.wrapS = THREE.RepeatWrapping;
  woodFlutedBump.wrapT = THREE.RepeatWrapping;
  woodFlutedBump.repeat.set(2, 1);

  // 3. Seamless raw concrete plaster texture for Stage 1 (Empty Space)
  const concCanvas = document.createElement('canvas');
  concCanvas.width = 256;
  concCanvas.height = 256;
  const cctx = concCanvas.getContext('2d')!;
  cctx.fillStyle = '#7E7B75';
  cctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const cx = pseudoNoise(i, 1, 5) * 256;
    const cy = pseudoNoise(i, 2, 8) * 256;
    const r = 6 + pseudoNoise(i, 3, 12) * 24;
    const shade = Math.round(112 + pseudoNoise(i, 4, 15) * 32);
    cctx.fillStyle = `rgba(${shade}, ${shade - 3}, ${shade - 6}, 0.085)`;
    for (const ox of [-256, 0, 256]) {
      for (const oy of [-256, 0, 256]) {
        if (cx + ox + r < 0 || cx + ox - r > 256 || cy + oy + r < 0 || cy + oy - r > 256) continue;
        cctx.beginPath();
        cctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
        cctx.fill();
      }
    }
  }
  // Subtle architectural formwork lines
  cctx.strokeStyle = 'rgba(65, 62, 58, 0.16)';
  cctx.lineWidth = 1;
  cctx.beginPath();
  cctx.moveTo(0, 128);
  cctx.lineTo(256, 128);
  cctx.moveTo(128, 0);
  cctx.lineTo(128, 256);
  cctx.stroke();

  const concreteMap = new THREE.CanvasTexture(concCanvas);
  concreteMap.colorSpace = THREE.SRGBColorSpace;
  concreteMap.wrapS = THREE.RepeatWrapping;
  concreteMap.wrapT = THREE.RepeatWrapping;
  concreteMap.repeat.set(2, 2);

  // 4. Boucle upholstery weave
  const bouCanvas = document.createElement('canvas');
  bouCanvas.width = 128;
  bouCanvas.height = 128;
  const fctx = bouCanvas.getContext('2d')!;
  fctx.fillStyle = '#EAE2D5';
  fctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 3) {
    for (let x = 0; x < 128; x += 3) {
      const shade = Math.round(218 + (pseudoNoise(x, y, 21) - 0.5) * 28);
      fctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 20})`;
      fctx.fillRect(x, y, 2, 2);
    }
  }
  const boucleMap = new THREE.CanvasTexture(bouCanvas);
  boucleMap.colorSpace = THREE.SRGBColorSpace;
  boucleMap.wrapS = THREE.RepeatWrapping;
  boucleMap.wrapT = THREE.RepeatWrapping;
  boucleMap.repeat.set(4, 4);

  // 5. Woven Luxury Area Rug
  const rugCanvas = document.createElement('canvas');
  rugCanvas.width = 512;
  rugCanvas.height = 384;
  const rctx = rugCanvas.getContext('2d')!;
  rctx.fillStyle = '#C9BDAE';
  rctx.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 420; i++) {
    const rx = pseudoNoise(i, 1, 31) * 512;
    const ry = pseudoNoise(i, 2, 37) * 384;
    const rw = 16 + pseudoNoise(i, 3, 41) * 60;
    const rh = 10 + pseudoNoise(i, 4, 43) * 40;
    const dark = i % 2 === 0;
    rctx.fillStyle = dark ? 'rgba(98, 73, 54, 0.08)' : 'rgba(245, 241, 232, 0.16)';
    rctx.fillRect(rx, ry, rw, rh);
  }
  // Subtle champagne border line
  rctx.strokeStyle = 'rgba(198, 164, 119, 0.45)';
  rctx.lineWidth = 4;
  rctx.strokeRect(20, 20, 472, 344);
  const rugMap = new THREE.CanvasTexture(rugCanvas);
  rugMap.colorSpace = THREE.SRGBColorSpace;
  rugMap.anisotropy = aniso;

  // 6. Abstract Editorial Wall Artwork
  const artCanvas = document.createElement('canvas');
  artCanvas.width = 256;
  artCanvas.height = 320;
  const actx = artCanvas.getContext('2d')!;
  actx.fillStyle = '#EFE9DD';
  actx.fillRect(0, 0, 256, 320);
  // Warm terracotta / walnut / gold geometric composition
  actx.fillStyle = '#624936';
  actx.beginPath();
  actx.arc(105, 195, 76, 0, Math.PI * 2);
  actx.fill();
  actx.fillStyle = '#C6A477';
  actx.beginPath();
  actx.arc(165, 128, 52, 0, Math.PI * 2);
  actx.fill();
  actx.strokeStyle = '#141414';
  actx.lineWidth = 3;
  actx.beginPath();
  actx.moveTo(45, 260);
  actx.quadraticCurveTo(135, 110, 210, 82);
  actx.stroke();
  const artworkMap = new THREE.CanvasTexture(artCanvas);
  artworkMap.colorSpace = THREE.SRGBColorSpace;
  artworkMap.anisotropy = aniso;

  // 7. Golden Hour Sky Backdrop seen outside floor-to-ceiling window
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 256;
  skyCanvas.height = 256;
  const sctx = skyCanvas.getContext('2d')!;
  const sgrad = sctx.createLinearGradient(0, 0, 0, 256);
  sgrad.addColorStop(0, '#9FB8CE');
  sgrad.addColorStop(0.55, '#E9DFCF');
  sgrad.addColorStop(0.85, '#EBCDA1');
  sgrad.addColorStop(1, '#CFA678');
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 256, 256);
  // Subtle distant soft skyline silhouettes
  sctx.fillStyle = 'rgba(130, 122, 112, 0.24)';
  sctx.fillRect(0, 196, 65, 60);
  sctx.fillRect(72, 180, 48, 76);
  sctx.fillRect(130, 204, 70, 52);
  sctx.fillRect(206, 172, 50, 84);
  const exteriorSkyMap = new THREE.CanvasTexture(skyCanvas);
  exteriorSkyMap.colorSpace = THREE.SRGBColorSpace;

  return {
    marbleMap,
    woodFlutedMap,
    woodFlutedBump,
    concreteMap,
    boucleMap,
    rugMap,
    artworkMap,
    exteriorSkyMap,
    dispose: () => {
      marbleMap.dispose();
      woodFlutedMap.dispose();
      woodFlutedBump.dispose();
      concreteMap.dispose();
      boucleMap.dispose();
      rugMap.dispose();
      artworkMap.dispose();
      exteriorSkyMap.dispose();
    },
  };
}
