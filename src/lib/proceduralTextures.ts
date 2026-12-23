import * as THREE from "three";

export interface ArchitecturalTexturePack {
  travertineMap: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  teakMap: THREE.CanvasTexture;
  teakBump: THREE.CanvasTexture;
  basaltMap: THREE.CanvasTexture;
  basaltBump: THREE.CanvasTexture;
  linenBump: THREE.CanvasTexture;
  waterNormal: THREE.CanvasTexture;
}

let cachedPack: ArchitecturalTexturePack | null = null;

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function getArchitecturalTexturePack(): ArchitecturalTexturePack | null {
  if (typeof document === "undefined") return null;
  if (cachedPack) return cachedPack;

  // 1. 256px Honed Travertine Stone
  const [travC, travCtx] = makeCanvas(256);
  const [travBC, travBCtx] = makeCanvas(256);
  travCtx.fillStyle = "#dad1c2";
  travCtx.fillRect(0, 0, 256, 256);
  travBCtx.fillStyle = "#848484";
  travBCtx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const wave =
      Math.sin(y * 0.16) * 10 + Math.cos(y * 0.46) * 6 + Math.sin(y * 1.1) * 3;
    const tone = Math.round(212 + wave);
    travCtx.fillStyle = `rgba(${tone}, ${tone - 9}, ${tone - 22}, 0.34)`;
    travCtx.fillRect(0, y, 256, 2);

    const bTone = Math.round(132 + wave * 1.4);
    travBCtx.fillStyle = `rgb(${bTone}, ${bTone}, ${bTone})`;
    travBCtx.fillRect(0, y, 256, 2);
  }
  // Organic mineral travertine pores
  for (let i = 0; i < 210; i++) {
    const px = (i * 101) % 256;
    const py = (i * 157) % 256;
    const pw = 4 + (i % 10);
    travCtx.fillStyle = "rgba(150, 140, 124, 0.22)";
    travCtx.fillRect(px, py, pw, 2);
    travBCtx.fillStyle = "#5d5d5d";
    travBCtx.fillRect(px, py, pw, 2);
  }
  // Architectural slab joint lines
  travCtx.strokeStyle = "rgba(110, 102, 88, 0.36)";
  travCtx.lineWidth = 1.5;
  travBCtx.strokeStyle = "#424242";
  travBCtx.lineWidth = 1.5;
  [0, 128].forEach((gx) => {
    [0, 128].forEach((gy) => {
      travCtx.strokeRect(gx, gy, 128, 128);
      travBCtx.strokeRect(gx, gy, 128, 128);
    });
  });

  // 2. 256px Burmese Teak Fluted Planks
  const [teakC, teakCtx] = makeCanvas(256);
  const [teakBC, teakBCtx] = makeCanvas(256);
  teakCtx.fillStyle = "#8a542f";
  teakCtx.fillRect(0, 0, 256, 256);
  teakBCtx.fillStyle = "#808080";
  teakBCtx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x++) {
    const plankEdge = x % 24 === 0;
    const grain = Math.sin(x * 0.62) * 14 + Math.sin(x * 1.84) * 7 + Math.cos(x * 3.8) * 3;
    const r = Math.min(255, Math.max(0, Math.round(140 + grain)));
    const g = Math.min(255, Math.max(0, Math.round(86 + grain * 0.65)));
    const b = Math.min(255, Math.max(0, Math.round(46 + grain * 0.42)));
    teakCtx.fillStyle = plankEdge ? "#4b2a14" : `rgb(${r}, ${g}, ${b})`;
    teakCtx.fillRect(x, 0, 1, 256);

    const bumpVal = plankEdge ? 42 : Math.round(132 + grain * 1.4);
    teakBCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
    teakBCtx.fillRect(x, 0, 1, 256);
  }

  // 3. 256px Split Black Basalt Stone
  const [basC, basCtx] = makeCanvas(256);
  const [basBC, basBCtx] = makeCanvas(256);
  basCtx.fillStyle = "#252721";
  basCtx.fillRect(0, 0, 256, 256);
  basBCtx.fillStyle = "#7a7a7a";
  basBCtx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 600; i++) {
    const x = (i * 59) % 256;
    const y = (i * 113) % 256;
    const w = 10 + (i % 14);
    const h = 5 + (i % 9);
    const shade = 32 + (i % 18);
    basCtx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade - 2})`;
    basCtx.fillRect(x, y, w, h);

    const bShade = 92 + (i % 60);
    basBCtx.fillStyle = `rgb(${bShade}, ${bShade}, ${bShade})`;
    basBCtx.fillRect(x, y, w, h);
  }

  // 4. 128px Woven Linen / Jute Bump
  const [linBC, linBCtx] = makeCanvas(128);
  linBCtx.fillStyle = "#808080";
  linBCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 2) {
    for (let x = 0; x < 128; x += 2) {
      const checker = ((x + y) / 2) % 2 === 0 ? 158 : 102;
      linBCtx.fillStyle = `rgb(${checker}, ${checker}, ${checker})`;
      linBCtx.fillRect(x, y, 2, 2);
    }
  }

  // 5. 256px Seamless Water Ripple Tangent-Space Normal Map for MeshReflectorMaterial
  const [watC, watCtx] = makeCanvas(256);
  const imgData = watCtx.createImageData(256, 256);
  const data = imgData.data;
  const TAU = Math.PI * 2;
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const u = (x / 256) * TAU;
      const v = (y / 256) * TAU;
      // Seamless periodic multi-wave derivatives
      const dx =
        Math.cos(u * 3 + Math.sin(v * 2)) * 0.45 +
        Math.cos(u * 7 - v * 5) * 0.25 +
        Math.cos(u * 11 + v * 9) * 0.12;
      const dy =
        Math.sin(v * 4 + Math.cos(u * 3)) * 0.45 +
        Math.sin(v * 6 + u * 4) * 0.25 +
        Math.sin(v * 10 - u * 8) * 0.12;

      const idx = (y * 256 + x) * 4;
      data[idx] = Math.round(128 + dx * 44);
      data[idx + 1] = Math.round(128 + dy * 44);
      data[idx + 2] = 248;
      data[idx + 3] = 255;
    }
  }
  watCtx.putImageData(imgData, 0, 0);

  cachedPack = {
    travertineMap: finalizeTexture(travC, 3, 3, true),
    travertineBump: finalizeTexture(travBC, 3, 3, false),
    teakMap: finalizeTexture(teakC, 4, 4, true),
    teakBump: finalizeTexture(teakBC, 4, 4, false),
    basaltMap: finalizeTexture(basC, 4, 4, true),
    basaltBump: finalizeTexture(basBC, 4, 4, false),
    linenBump: finalizeTexture(linBC, 8, 8, false),
    waterNormal: finalizeTexture(watC, 6, 3, false),
  };

  return cachedPack;
}
