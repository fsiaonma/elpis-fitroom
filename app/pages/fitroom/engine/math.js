import * as THREE from 'three';

export const CM = 0.01;
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export function easeOutBack(t, overshoot = 1.35) {
  const u = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + overshoot * Math.pow(u - 1, 2);
}

export function createWoodTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#E4C9A8';
  ctx.fillRect(0, 0, size, size);
  const plankRows = 8;
  const plankH = size / plankRows;
  const tones = ['#E6CCA9', '#DFC29D', '#E9D2B3', '#D9BA93', '#E3C7A3'];
  for (let r = 0; r < plankRows; r++) {
    const y = r * plankH;
    const offset = (r % 2) * 140 + ((r * 37) % 80);
    const segs = [offset - size, offset, offset + size * 0.52, offset + size];
    for (let s = 0; s < segs.length - 1; s++) {
      const x1 = segs[s];
      const x2 = segs[s + 1];
      ctx.fillStyle = tones[(r * 3 + s) % tones.length];
      ctx.fillRect(x1, y + 1, x2 - x1 - 1, plankH - 2);
      ctx.strokeStyle = 'rgba(138, 98, 60, 0.07)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        const gy = y + 8 + g * 9;
        ctx.beginPath();
        ctx.moveTo(x1 + 2, gy);
        ctx.bezierCurveTo(x1 + (x2 - x1) * 0.33, gy + ((r + g) % 2 === 0 ? 2 : -2), x1 + (x2 - x1) * 0.66, gy + ((r + g) % 2 === 0 ? -1.5 : 1.5), x2 - 2, gy);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(122, 86, 52, 0.16)';
      ctx.fillRect(x2 - 1, y, 1.5, plankH);
    }
    ctx.fillStyle = 'rgba(122, 86, 52, 0.18)';
    ctx.fillRect(0, y, size, 1.5);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(0.45, 0.45);
  tex.anisotropy = 4;
  return tex;
}

export function createTileTexture(baseHex, groutHex, altHex, cells = 6) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = groutHex;
  ctx.fillRect(0, 0, size, size);
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? baseHex : altHex;
      ctx.fillRect(c * step + 1.5, r * step + 1.5, step - 3, step - 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createRugTexture(color, accent) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, size, size);
  const cw = size / 6;
  const ch = size / 4;
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.42;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      if ((r + c) % 2 === 1) ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
    }
  }
  ctx.globalAlpha = 0.25;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, size - 16, size - 16);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
