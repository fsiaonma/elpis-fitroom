import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CM, createRugTexture } from './math.js';

function makeMat(color, opts = {}, collector) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.82,
    metalness: opts.metalness ?? 0.04,
    emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
  if (collector) collector.push({ mat, baseColor: new THREE.Color(color) });
  return mat;
}

function addBox(parent, w, h, d, x, y, z, mat, radius = 0.015) {
  const safeR = Math.min(radius, w * 0.28, h * 0.28, d * 0.28);
  const geo = safeR > 0.004 ? new RoundedBoxGeometry(w, h, d, 2, safeR) : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function buildFurnitureMesh(cat) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const emissiveMaterials = [];
  const baseMaterials = [];

  const W = cat.widthCm * CM;
  const H = cat.heightCm * CM;
  const D = cat.depthCm * CM;

  const mainMat = makeMat(cat.color, { roughness: 0.78 }, baseMaterials);
  const accentMat = makeMat(cat.accentColor, { roughness: 0.86 }, baseMaterials);
  const secMat = makeMat(cat.secondaryColor ?? cat.accentColor, { roughness: 0.84 }, baseMaterials);

  switch (cat.model) {
    case 'bed': {
      const frameH = H * 0.28;
      addBox(body, W, frameH, D, 0, frameH / 2 + 0.05, 0, mainMat, 0.025);
      const legMat = makeMat('#B48A60', { roughness: 0.75 }, baseMaterials);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.055, 0.07, 0.055, sx * (W / 2 - 0.06), 0.035, sz * (D / 2 - 0.06), legMat, 0.01);
      addBox(body, W + 0.02, H * 0.92, 0.09, 0, H * 0.46, -D / 2 + 0.045, mainMat, 0.03);
      const mattH = 0.22;
      addBox(body, W - 0.06, mattH, D - 0.14, 0, frameH + 0.05 + mattH / 2 - 0.02, 0.03, accentMat, 0.04);
      const duvetD = D * 0.64;
      addBox(body, W - 0.02, 0.09, duvetD, 0, frameH + 0.05 + mattH + 0.015, D / 2 - duvetD / 2 - 0.03, secMat, 0.035);
      addBox(body, W - 0.03, 0.06, 0.16, 0, frameH + 0.05 + mattH + 0.05, D / 2 - duvetD + 0.05, accentMat, 0.025);
      const count = cat.widthCm >= 140 ? 2 : 1;
      const pw = count === 2 ? W * 0.4 : W * 0.56;
      for (let i = 0; i < count; i++) {
        const px = count === 2 ? (i === 0 ? -W * 0.23 : W * 0.23) : 0;
        const p = addBox(body, pw, 0.14, 0.34, px, frameH + 0.05 + mattH + 0.05, -D / 2 + 0.3, accentMat, 0.06);
        p.rotation.x = 0.14;
      }
      break;
    }
    case 'wardrobe': {
      addBox(body, W, H, D - 0.03, 0, H / 2, -0.015, mainMat, 0.02);
      addBox(body, W + 0.02, 0.03, D, 0, H - 0.015, 0, mainMat, 0.008);
      const doorW = (W - 0.04) / 2;
      const doorMat = makeMat(cat.color, { roughness: 0.72 }, baseMaterials);
      addBox(body, doorW, H - 0.1, 0.026, -doorW / 2 - 0.008, H / 2 + 0.02, D / 2 - 0.013, doorMat, 0.01);
      addBox(body, doorW, H - 0.1, 0.026, doorW / 2 + 0.008, H / 2 + 0.02, D / 2 - 0.013, doorMat, 0.01);
      addBox(body, 0.022, 0.28, 0.03, -0.045, H * 0.52, D / 2 + 0.01, accentMat, 0.008);
      addBox(body, 0.022, 0.28, 0.03, 0.045, H * 0.52, D / 2 + 0.01, accentMat, 0.008);
      break;
    }
    case 'desk': {
      addBox(body, W, 0.045, D, 0, H - 0.022, 0, mainMat, 0.012);
      const isGaming = cat.id.includes('gaming');
      const legMat = makeMat(isGaming ? '#2D313B' : '#FAF6F0', { roughness: 0.68, metalness: 0.15 }, baseMaterials);
      addBox(body, 0.045, H - 0.04, D - 0.08, -W / 2 + 0.05, (H - 0.04) / 2, 0, legMat, 0.008);
      addBox(body, 0.045, H - 0.04, D - 0.08, W / 2 - 0.05, (H - 0.04) / 2, 0, legMat, 0.008);
      const screenGlow = makeMat(isGaming ? '#7CC6FE' : '#DDE9F5', { roughness: 0.3, emissive: isGaming ? '#5EB1FF' : '#CFE6FF', emissiveIntensity: isGaming ? 0.55 : 0.2 }, baseMaterials);
      emissiveMaterials.push({ mat: screenGlow, maxIntensity: isGaming ? 1.45 : 0.95 });
      const bezelMat = makeMat('#2B303A', { roughness: 0.45 }, baseMaterials);
      for (const mx of isGaming ? [-0.26, 0.26] : [0]) {
        addBox(body, 0.46, 0.29, 0.026, mx, H + 0.23, -D / 2 + 0.16, bezelMat, 0.008);
        addBox(body, 0.42, 0.25, 0.008, mx, H + 0.23, -D / 2 + 0.175, screenGlow, 0.002);
        addBox(body, 0.04, 0.1, 0.03, mx, H + 0.05, -D / 2 + 0.15, bezelMat, 0.005);
        addBox(body, 0.16, 0.014, 0.12, mx, H + 0.007, -D / 2 + 0.16, bezelMat, 0.004);
      }
      addBox(body, 0.32, 0.016, 0.11, 0, H + 0.008, 0.08, bezelMat, 0.005);
      if (isGaming) {
        const rgb = makeMat('#F29F6D', { emissive: '#FF8E6E', emissiveIntensity: 0.7 }, baseMaterials);
        emissiveMaterials.push({ mat: rgb, maxIntensity: 1.6 });
        addBox(body, W - 0.1, 0.02, 0.015, 0, H - 0.055, -D / 2 + 0.01, rgb, 0.004);
      } else {
        addBox(body, 0.09, 0.09, 0.09, W / 2 - 0.14, H + 0.045, -D / 2 + 0.14, makeMat('#D99A73', { roughness: 0.85 }, baseMaterials), 0.02);
        const sp = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), makeMat('#7AA67A', { roughness: 0.8 }, baseMaterials));
        sp.position.set(W / 2 - 0.14, H + 0.12, -D / 2 + 0.14);
        sp.castShadow = true;
        body.add(sp);
      }
      break;
    }
    case 'chair': {
      const seatH = 0.44;
      addBox(body, W, 0.06, D, 0, seatH, 0, accentMat, 0.025);
      addBox(body, W - 0.02, H - seatH, 0.065, 0, seatH + (H - seatH) / 2, -D / 2 + 0.035, mainMat, 0.028);
      if (cat.id.includes('ergo')) {
        const metal = makeMat('#303642', { metalness: 0.4, roughness: 0.45 }, baseMaterials);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, seatH, 10), metal);
        cyl.position.y = seatH / 2; cyl.castShadow = true; body.add(cyl);
        addBox(body, W * 0.85, 0.035, 0.05, 0, 0.02, 0, metal, 0.01);
        addBox(body, 0.05, 0.035, D * 0.85, 0, 0.02, 0, metal, 0.01);
        addBox(body, 0.05, 0.2, 0.28, -W / 2 + 0.025, seatH + 0.1, 0, mainMat, 0.015);
        addBox(body, 0.05, 0.2, 0.28, W / 2 - 0.025, seatH + 0.1, 0, mainMat, 0.015);
      } else {
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.035, seatH, 0.035, sx * (W / 2 - 0.045), seatH / 2, sz * (D / 2 - 0.045), mainMat, 0.008);
      }
      break;
    }
    case 'sofa': {
      const seatH = 0.38;
      addBox(body, W, 0.2, D, 0, 0.16, 0, mainMat, 0.03);
      const legMat = makeMat('#A9805A', { roughness: 0.78 }, baseMaterials);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.05, 0.07, 0.05, sx * (W / 2 - 0.07), 0.035, sz * (D / 2 - 0.07), legMat, 0.01);
      addBox(body, W, H - 0.2, 0.18, 0, 0.2 + (H - 0.2) / 2, -D / 2 + 0.09, mainMat, 0.05);
      addBox(body, 0.14, 0.34, D - 0.06, -W / 2 + 0.07, 0.42, 0.02, mainMat, 0.04);
      addBox(body, 0.14, 0.34, D - 0.06, W / 2 - 0.07, 0.42, 0.02, mainMat, 0.04);
      addBox(body, W - 0.3, 0.16, D - 0.22, 0, seatH - 0.04, 0.07, mainMat, 0.045);
      const p1 = addBox(body, 0.28, 0.26, 0.11, -W / 2 + 0.3, seatH + 0.16, -D / 2 + 0.28, accentMat, 0.04);
      p1.rotation.set(-0.18, 0.32, 0.12);
      if (cat.widthCm >= 120) {
        const p2 = addBox(body, 0.26, 0.24, 0.1, W / 2 - 0.3, seatH + 0.15, -D / 2 + 0.28, accentMat, 0.04);
        p2.rotation.set(-0.15, -0.28, -0.1);
      }
      break;
    }
    case 'coffee-table': {
      addBox(body, W, 0.045, D, 0, H - 0.022, 0, mainMat, 0.02);
      addBox(body, W - 0.12, 0.025, D - 0.12, 0, H * 0.42, 0, accentMat, 0.01);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.038, H - 0.04, 0.038, sx * (W / 2 - 0.07), (H - 0.04) / 2, sz * (D / 2 - 0.07), mainMat, 0.01);
      break;
    }
    case 'dining-table': {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(W / 2, W / 2, 0.04, 24), mainMat);
      top.position.y = H - 0.02; top.castShadow = true; top.receiveShadow = true; body.add(top);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, H - 0.04, 16), accentMat);
      col.position.y = (H - 0.04) / 2; col.castShadow = true; body.add(col);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.3, W * 0.32, 0.03, 20), accentMat);
      base.position.y = 0.015; base.receiveShadow = true; body.add(base);
      break;
    }
    case 'kitchen-counter': {
      addBox(body, W, H - 0.05, D, 0, (H - 0.05) / 2, 0, mainMat, 0.015);
      addBox(body, W + 0.02, 0.05, D + 0.02, 0, H - 0.025, 0, secMat, 0.01);
      addBox(body, W * 0.34, 0.018, D * 0.62, -W * 0.24, H + 0.005, 0, accentMat, 0.006);
      addBox(body, 0.026, 0.16, 0.026, -W * 0.24, H + 0.08, -D * 0.28, accentMat, 0.006);
      addBox(body, 0.024, 0.024, 0.11, -W * 0.24, H + 0.15, -D * 0.2, accentMat, 0.006);
      addBox(body, W * 0.36, 0.016, D * 0.62, W * 0.24, H + 0.008, 0, makeMat('#333842', { roughness: 0.28, metalness: 0.2 }, baseMaterials), 0.006);
      break;
    }
    case 'fridge': {
      addBox(body, W, H, D, 0, H / 2, 0, mainMat, 0.035);
      addBox(body, W + 0.008, 0.016, 0.02, 0, H * 0.34, D / 2 - 0.005, accentMat, 0.004);
      addBox(body, 0.022, 0.26, 0.03, -W / 2 + 0.07, H * 0.62, D / 2 + 0.014, accentMat, 0.008);
      addBox(body, 0.022, 0.16, 0.03, -W / 2 + 0.07, H * 0.2, D / 2 + 0.014, accentMat, 0.008);
      break;
    }
    case 'vanity': {
      addBox(body, W, 0.82, D, 0, 0.41, 0, mainMat, 0.018);
      addBox(body, W * 0.72, 0.03, D * 0.64, 0, 0.83, 0, makeMat('#E7ECEF', { roughness: 0.35 }), 0.008);
      addBox(body, W - 0.04, 0.62, 0.08, 0, H - 0.36, -D / 2 + 0.04, makeMat('#D9EEF5', { roughness: 0.18, metalness: 0.12 }, baseMaterials), 0.012);
      break;
    }
    case 'toilet': {
      addBox(body, W - 0.02, H, 0.2, 0, H / 2, -D / 2 + 0.1, mainMat, 0.025);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.44, W * 0.34, 0.38, 16), mainMat);
      bowl.scale.set(1, 1, 1.2); bowl.position.set(0, 0.19, 0.08); bowl.castShadow = true; body.add(bowl);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.45, W * 0.45, 0.04, 16), accentMat);
      lid.scale.set(1, 1, 1.2); lid.position.set(0, 0.4, 0.08); lid.castShadow = true; body.add(lid);
      break;
    }
    case 'cat-tree': {
      addBox(body, W, 0.04, D, 0, 0.02, 0, mainMat, 0.015);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, H - 0.08, 12), makeMat('#C9A87C', { roughness: 0.96 }, baseMaterials));
      post.position.set(0, (H - 0.08) / 2, 0); post.castShadow = true; body.add(post);
      addBox(body, W * 0.76, 0.035, D * 0.62, -0.06, H * 0.38, 0.04, accentMat, 0.015);
      addBox(body, W * 0.72, 0.035, D * 0.62, 0.06, H * 0.68, -0.04, accentMat, 0.015);
      const perch = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.4, W * 0.38, 0.09, 16), accentMat);
      perch.position.y = H - 0.05; perch.castShadow = true; body.add(perch);
      const catMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), secMat);
      catMesh.scale.set(1.2, 0.72, 0.95); catMesh.position.set(0, H + 0.04, 0); catMesh.castShadow = true; body.add(catMesh);
      break;
    }
    case 'cat-litter': {
      addBox(body, W, H * 0.52, D, 0, H * 0.26, 0, mainMat, 0.04);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(W * 0.46, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), mainMat);
      dome.position.y = H * 0.46; dome.castShadow = true; body.add(dome);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.11, 14), makeMat('#3B424D'));
      hole.position.set(0, H * 0.42, D / 2 + 0.005); body.add(hole);
      break;
    }
    case 'plant': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.34, W * 0.24, H * 0.28, 14), accentMat);
      pot.position.y = H * 0.14; pot.castShadow = true; body.add(pot);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, H * 0.55, 8), makeMat('#7C5A3E', { roughness: 0.9 }));
      trunk.position.y = H * 0.46; trunk.castShadow = true; body.add(trunk);
      for (const [px, py, pz, r] of [[0, H * 0.78, 0, W * 0.42], [-0.11, H * 0.68, 0.08, W * 0.29], [0.12, H * 0.72, -0.06, W * 0.28], [0.04, H * 0.89, 0.05, W * 0.25]]) {
        const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mainMat);
        s.position.set(px, py, pz); s.castShadow = true; body.add(s);
      }
      break;
    }
    case 'rug': {
      const rugMat = new THREE.MeshStandardMaterial({ map: createRugTexture(cat.color, cat.accentColor), roughness: 0.96, metalness: 0 });
      baseMaterials.push({ mat: rugMat, baseColor: new THREE.Color('#FFFFFF') });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, D), rugMat);
      mesh.position.y = 0.008; mesh.receiveShadow = true; body.add(mesh);
      break;
    }
    case 'floor-lamp': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.03, 16), accentMat);
      base.position.y = 0.015; base.castShadow = true; body.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, H - 0.28, 10), accentMat);
      pole.position.y = (H - 0.28) / 2; pole.castShadow = true; body.add(pole);
      const shadeMat = makeMat(cat.color, { roughness: 0.7, emissive: '#FFD08A', emissiveIntensity: 0.22 }, baseMaterials);
      emissiveMaterials.push({ mat: shadeMat, maxIntensity: 1.6 });
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 0.28, 18), shadeMat);
      shade.position.y = H - 0.16; shade.castShadow = true; body.add(shade);
      break;
    }
    case 'nightstand': {
      addBox(body, W, H, D, 0, H / 2, 0, mainMat, 0.02);
      addBox(body, W - 0.06, H * 0.36, 0.02, 0, H * 0.68, D / 2 + 0.005, accentMat, 0.008);
      addBox(body, 0.08, 0.018, 0.02, 0, H * 0.68, D / 2 + 0.018, mainMat, 0.005);
      const bulbMat = makeMat('#FFF2D6', { emissive: '#FFCC7A', emissiveIntensity: 0.18 }, baseMaterials);
      emissiveMaterials.push({ mat: bulbMat, maxIntensity: 1.4 });
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), bulbMat);
      globe.position.set(0, H + 0.095, 0); body.add(globe);
      break;
    }
    case 'grab-bar': {
      addBox(body, W, 0.045, 0.045, 0, H * 0.85, 0, mainMat, 0.02);
      addBox(body, 0.045, H * 0.85, 0.045, -W / 2 + 0.04, H * 0.425, 0, mainMat, 0.02);
      addBox(body, 0.045, H * 0.85, 0.045, W / 2 - 0.04, H * 0.425, 0, mainMat, 0.02);
      break;
    }
    case 'bunk-bed': {
      const postMat = makeMat(cat.color, { roughness: 0.74 }, baseMaterials);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.06, H, 0.06, sx * (W / 2 - 0.03), H / 2, sz * (D / 2 - 0.03), postMat, 0.012);
      for (const level of [0.28, H * 0.62]) {
        addBox(body, W, 0.08, D, 0, level, 0, mainMat, 0.02);
        addBox(body, W - 0.1, 0.14, D - 0.12, 0, level + 0.11, 0, accentMat, 0.04);
        addBox(body, W - 0.12, 0.07, D * 0.58, 0, level + 0.2, D * 0.16, secMat, 0.03);
        const pillow = addBox(body, W * 0.56, 0.1, 0.3, 0, level + 0.22, -D / 2 + 0.26, accentMat, 0.05);
        pillow.rotation.x = 0.12;
      }
      // 上铺护栏 + 爬梯
      addBox(body, 0.03, 0.26, D - 0.1, -W / 2 + 0.02, H * 0.62 + 0.24, 0, mainMat, 0.01);
      addBox(body, 0.03, 0.26, D * 0.55, W / 2 - 0.02, H * 0.62 + 0.24, -D * 0.2, mainMat, 0.01);
      addBox(body, W, 0.4, 0.04, 0, H * 0.62 + 0.2, -D / 2 + 0.02, mainMat, 0.012);
      for (let i = 0; i < 4; i++) addBox(body, 0.04, 0.03, 0.34, W / 2 + 0.01, 0.34 + i * ((H * 0.62 - 0.3) / 4), D / 2 - 0.22, postMat, 0.008);
      break;
    }
    case 'crib': {
      addBox(body, W, 0.06, D, 0, 0.34, 0, mainMat, 0.015);
      addBox(body, W - 0.08, 0.09, D - 0.08, 0, 0.41, 0, accentMat, 0.03);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.045, H, 0.045, sx * (W / 2 - 0.022), H / 2, sz * (D / 2 - 0.022), mainMat, 0.01);
      for (const sx of [-1, 1]) {
        addBox(body, 0.03, 0.03, D - 0.05, sx * (W / 2 - 0.02), H - 0.02, 0, mainMat, 0.008);
        const bars = Math.max(5, Math.round((cat.depthCm - 10) / 11));
        for (let i = 1; i < bars; i++) addBox(body, 0.016, H - 0.38, 0.016, sx * (W / 2 - 0.02), 0.36 + (H - 0.38) / 2, -D / 2 + (D * i) / bars, mainMat, 0.004);
      }
      for (const sz of [-1, 1]) addBox(body, W - 0.05, H - 0.36, 0.024, 0, 0.36 + (H - 0.36) / 2, sz * (D / 2 - 0.02), mainMat, 0.01);
      break;
    }
    case 'tatami': {
      addBox(body, W, H * 0.72, D, 0, (H * 0.72) / 2, 0, mainMat, 0.015);
      addBox(body, W + 0.02, 0.025, D + 0.02, 0, H * 0.72 + 0.012, 0, makeMat('#C9A977', { roughness: 0.8 }, baseMaterials), 0.006);
      // 地台抽屉缝
      for (const dx of [-W / 4, W / 4]) addBox(body, W / 2 - 0.05, H * 0.46, 0.012, dx, H * 0.36, D / 2 + 0.004, makeMat('#CDB084', { roughness: 0.8 }, baseMaterials), 0.006);
      addBox(body, W - 0.1, 0.1, D - 0.3, 0, H * 0.72 + 0.075, 0.1, accentMat, 0.035);
      addBox(body, W - 0.1, 0.06, D * 0.5, 0, H * 0.72 + 0.15, D * 0.2, secMat, 0.03);
      for (const px of [-W * 0.23, W * 0.23]) {
        const p = addBox(body, W * 0.38, 0.1, 0.3, px, H * 0.72 + 0.16, -D / 2 + 0.3, secMat, 0.05);
        p.rotation.x = 0.1;
      }
      break;
    }
    case 'tv-stand': {
      const standH = 0.42;
      addBox(body, W, standH - 0.08, D, 0, 0.08 + (standH - 0.08) / 2, 0, mainMat, 0.015);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.04, 0.08, 0.04, sx * (W / 2 - 0.08), 0.04, sz * (D / 2 - 0.06), makeMat('#8A6B4A', { roughness: 0.7 }, baseMaterials), 0.008);
      for (const dx of [-W / 3, 0, W / 3]) addBox(body, W / 3 - 0.04, standH - 0.16, 0.012, dx, 0.08 + (standH - 0.08) / 2, D / 2 + 0.004, makeMat(cat.color, { roughness: 0.7 }, baseMaterials), 0.006);
      const bezel = makeMat(cat.accentColor, { roughness: 0.4 }, baseMaterials);
      const glow = makeMat('#9CC9F5', { roughness: 0.3, emissive: '#7FB8F5', emissiveIntensity: 0.25 }, baseMaterials);
      emissiveMaterials.push({ mat: glow, maxIntensity: 1.3 });
      const tvW = Math.min(W - 0.3, 1.24);
      const tvH = H - standH - 0.1;
      addBox(body, 0.26, 0.02, 0.16, 0, standH + 0.01, -0.02, bezel, 0.005);
      addBox(body, 0.05, 0.08, 0.03, 0, standH + 0.05, -0.04, bezel, 0.005);
      addBox(body, tvW, tvH, 0.035, 0, standH + 0.08 + tvH / 2, -0.04, bezel, 0.008);
      addBox(body, tvW - 0.04, tvH - 0.04, 0.008, 0, standH + 0.08 + tvH / 2, -0.02, glow, 0.002);
      break;
    }
    case 'screen': {
      const frame = makeMat(cat.accentColor, { roughness: 0.5 }, baseMaterials);
      const glow = makeMat(cat.color, { roughness: 0.6, emissive: '#DDE9FF', emissiveIntensity: 0.12 }, baseMaterials);
      emissiveMaterials.push({ mat: glow, maxIntensity: 1.1 });
      const sh = W * 0.5625;
      const top = Math.min(H, 0.55 + sh);
      addBox(body, W, 0.07, 0.07, 0, top + 0.035, -D / 2 + 0.04, frame, 0.015);
      addBox(body, W - 0.06, sh, 0.012, 0, top - sh / 2, -D / 2 + 0.03, glow, 0.003);
      addBox(body, W - 0.04, 0.025, 0.03, 0, top - sh - 0.012, -D / 2 + 0.03, frame, 0.006);
      break;
    }
    case 'bookshelf': {
      const t = 0.022;
      addBox(body, t, H, D, -W / 2 + t / 2, H / 2, 0, mainMat, 0.006);
      addBox(body, t, H, D, W / 2 - t / 2, H / 2, 0, mainMat, 0.006);
      addBox(body, W, H, 0.012, 0, H / 2, -D / 2 + 0.006, accentMat, 0.004);
      const shelves = Math.max(2, Math.round(cat.heightCm / 38));
      const palette = ['#D99A73', '#8FB0C9', '#A8BCA1', '#E2C27A', '#C9A0B8', '#F1E9DC'];
      for (let i = 0; i <= shelves; i++) {
        const y = t / 2 + ((H - t) * i) / shelves;
        addBox(body, W - 0.01, t, D, 0, y, 0, mainMat, 0.006);
        if (i === shelves) continue;
        const gap = (H - t) / shelves;
        const n = Math.max(3, Math.round(cat.widthCm / 16));
        for (let b = 0; b < n; b++) {
          if ((b * 7 + i * 3) % 5 === 0) continue;
          const bw = (W - 0.1) / n - 0.012;
          const bh = gap * (0.5 + (((b * 13 + i * 5) % 7) / 7) * 0.32);
          addBox(body, bw, bh, D * 0.62, -W / 2 + 0.05 + (b + 0.5) * ((W - 0.1) / n), y + t / 2 + bh / 2, 0.01, makeMat(palette[(b + i * 2) % palette.length], { roughness: 0.85 }, baseMaterials), 0.006);
        }
      }
      break;
    }
    case 'cabinet': {
      addBox(body, W, H - 0.1, D, 0, 0.1 + (H - 0.1) / 2, 0, mainMat, 0.018);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.04, 0.1, 0.04, sx * (W / 2 - 0.06), 0.05, sz * (D / 2 - 0.06), accentMat, 0.008);
      const rows = Math.max(3, Math.round((cat.heightCm - 10) / 20));
      for (let i = 0; i < rows; i++) {
        const dh = (H - 0.14) / rows;
        const y = 0.12 + dh * (i + 0.5);
        addBox(body, W - 0.05, dh - 0.02, 0.014, 0, y, D / 2 + 0.004, makeMat(cat.color, { roughness: 0.7 }, baseMaterials), 0.006);
        addBox(body, 0.12, 0.014, 0.02, 0, y, D / 2 + 0.018, accentMat, 0.005);
      }
      break;
    }
    case 'dresser': {
      const topH = 0.76;
      addBox(body, W, 0.04, D, 0, topH - 0.02, 0, mainMat, 0.012);
      addBox(body, W - 0.04, 0.14, D - 0.04, 0, topH - 0.11, 0, mainMat, 0.01);
      for (const dx of [-W / 4, W / 4]) addBox(body, 0.1, 0.012, 0.02, dx, topH - 0.11, D / 2 - 0.008, makeMat('#C8A986', { roughness: 0.6 }, baseMaterials), 0.004);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.035, topH - 0.18, 0.035, sx * (W / 2 - 0.04), (topH - 0.18) / 2, sz * (D / 2 - 0.04), mainMat, 0.008);
      const mirror = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.3, W * 0.3, 0.02, 28), makeMat(cat.accentColor, { roughness: 0.15, metalness: 0.2 }, baseMaterials));
      mirror.rotation.x = Math.PI / 2;
      mirror.position.set(0, Math.min(H - W * 0.3, topH + W * 0.34), -D / 2 + 0.03);
      mirror.castShadow = true;
      body.add(mirror);
      break;
    }
    case 'washer': {
      addBox(body, W, H, D, 0, H / 2, 0, mainMat, 0.03);
      addBox(body, W - 0.06, 0.1, 0.012, 0, H - 0.08, D / 2 + 0.004, accentMat, 0.006);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.3, W * 0.3, 0.03, 24), accentMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(0, H * 0.44, D / 2 + 0.01); body.add(ring);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.22, W * 0.22, 0.035, 24), makeMat('#3F4A56', { roughness: 0.2, metalness: 0.2 }, baseMaterials));
      glass.rotation.x = Math.PI / 2; glass.position.set(0, H * 0.44, D / 2 + 0.014); body.add(glass);
      break;
    }
    case 'shower': {
      addBox(body, W, 0.08, D, 0, 0.04, 0, makeMat('#F4F6F5', { roughness: 0.5 }, baseMaterials), 0.015);
      const glassMat = new THREE.MeshPhysicalMaterial({ color: cat.color, transparent: true, opacity: 0.28, roughness: 0.08, depthWrite: false });
      const front = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.08, 0.012), glassMat);
      front.position.set(0, 0.08 + (H - 0.08) / 2, D / 2 - 0.006); body.add(front);
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.012, H - 0.08, D), glassMat);
      side.position.set(W / 2 - 0.006, 0.08 + (H - 0.08) / 2, 0); body.add(side);
      const metal = makeMat('#B8C1C6', { roughness: 0.3, metalness: 0.6 }, baseMaterials);
      for (const [px, pz] of [[W / 2 - 0.01, D / 2 - 0.01], [-W / 2 + 0.01, D / 2 - 0.01], [W / 2 - 0.01, -D / 2 + 0.01]]) addBox(body, 0.022, H, 0.022, px, H / 2, pz, metal, 0.005);
      addBox(body, 0.02, H * 0.6, 0.02, -W / 2 + 0.08, H * 0.6, -D / 2 + 0.05, metal, 0.005);
      addBox(body, 0.16, 0.02, 0.16, -W / 2 + 0.14, H * 0.9, -D / 2 + 0.12, metal, 0.008);
      break;
    }
    case 'treadmill': {
      const dark = makeMat(cat.color, { roughness: 0.6 }, baseMaterials);
      addBox(body, W, 0.12, D, 0, 0.1, 0, dark, 0.02);
      addBox(body, W - 0.16, 0.014, D - 0.3, 0, 0.167, 0.08, makeMat('#23262C', { roughness: 0.9 }, baseMaterials), 0.004);
      for (const sx of [-1, 1]) {
        const arm = addBox(body, 0.05, H - 0.1, 0.05, sx * (W / 2 - 0.04), (H - 0.1) / 2 + 0.1, -D / 2 + 0.16, dark, 0.012);
        arm.rotation.x = -0.12;
        addBox(body, 0.04, 0.04, 0.46, sx * (W / 2 - 0.04), H * 0.82, -D / 2 + 0.36, accentMat, 0.015);
      }
      addBox(body, W - 0.06, 0.2, 0.06, 0, H - 0.06, -D / 2 + 0.1, dark, 0.02);
      addBox(body, W * 0.5, 0.11, 0.012, 0, H - 0.05, -D / 2 + 0.135, makeMat('#7CC6FE', { emissive: '#5EB1FF', emissiveIntensity: 0.4 }, baseMaterials), 0.004);
      break;
    }
    case 'pet-bed': {
      addBox(body, W, H * 0.45, D, 0, H * 0.225, 0, mainMat, 0.05);
      addBox(body, W, H, 0.1, 0, H / 2, -D / 2 + 0.05, mainMat, 0.05);
      addBox(body, 0.1, H, D, -W / 2 + 0.05, H / 2, 0, mainMat, 0.05);
      addBox(body, 0.1, H, D, W / 2 - 0.05, H / 2, 0, mainMat, 0.05);
      addBox(body, W - 0.2, 0.06, D - 0.16, 0, H * 0.5, 0.03, accentMat, 0.03);
      break;
    }
    case 'dining-table-rect': {
      addBox(body, W, 0.045, D, 0, H - 0.022, 0, mainMat, 0.015);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(body, 0.05, H - 0.045, 0.05, sx * (W / 2 - 0.07), (H - 0.045) / 2, sz * (D / 2 - 0.07), accentMat, 0.01);
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 12), makeMat('#E8E2D6', { roughness: 0.5 }, baseMaterials));
      vase.position.set(0, H + 0.07, 0); vase.castShadow = true; body.add(vase);
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 1), makeMat('#7AA67A', { roughness: 0.8 }, baseMaterials));
      leaf.position.set(0, H + 0.2, 0); leaf.castShadow = true; body.add(leaf);
      break;
    }
    case 'piano': {
      addBox(body, W, 0.16, D, 0, H - 0.08, 0, mainMat, 0.015);
      addBox(body, W - 0.08, 0.014, D * 0.42, 0, H - 0.165, D * 0.24, accentMat, 0.003);
      addBox(body, W - 0.08, 0.18, 0.03, 0, H + 0.09, -D / 2 + 0.04, mainMat, 0.008);
      for (const sx of [-1, 1]) addBox(body, 0.045, H - 0.16, D - 0.06, sx * (W / 2 - 0.04), (H - 0.16) / 2, 0, mainMat, 0.01);
      addBox(body, W - 0.1, 0.03, 0.03, 0, 0.14, -D / 2 + 0.08, mainMat, 0.008);
      break;
    }
    case 'shoe-cabinet': {
      addBox(body, W, H, D, 0, H / 2, 0, mainMat, 0.015);
      for (let i = 0; i < 3; i++) {
        const dh = (H - 0.08) / 3;
        addBox(body, W - 0.04, dh - 0.02, 0.012, 0, 0.05 + dh * (i + 0.5), D / 2 + 0.004, makeMat(cat.color, { roughness: 0.7 }, baseMaterials), 0.006);
        addBox(body, 0.14, 0.014, 0.018, 0, 0.05 + dh * (i + 0.86), D / 2 + 0.014, accentMat, 0.004);
      }
      break;
    }
    default: {
      addBox(body, W, H, D, 0, H / 2, 0, mainMat, 0.02);
      addBox(body, W - 0.06, H - 0.12, 0.02, 0, H / 2, D / 2 + 0.005, accentMat, 0.008);
      break;
    }
  }

  const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.06, Math.max(H, 0.08) + 0.05, D + 0.06));
  const selectionBox = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x2f6fed, transparent: true, opacity: 0.92 }));
  selectionBox.position.y = Math.max(H, 0.08) / 2 + 0.01;
  selectionBox.visible = false;
  group.add(selectionBox);
  return { group, emissiveMaterials, baseMaterials, selectionBox };
}
