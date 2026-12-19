import * as THREE from 'three';
import { getPolygonBounds, getWallSegments } from './spatial-client.js';
import { CM, createTileTexture, createWoodTexture } from './math.js';

export function buildRoomMesh(room) {
  const group = new THREE.Group();
  const bounds = getPolygonBounds(room.polygon);
  const centerX = ((bounds.minX + bounds.maxX) / 2) * CM;
  const centerZ = ((bounds.minZ + bounds.maxZ) / 2) * CM;
  const span = Math.max(bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ) * CM;

  const shape = new THREE.Shape();
  room.polygon.forEach((p, idx) => {
    if (idx === 0) shape.moveTo(p.x * CM, p.z * CM);
    else shape.lineTo(p.x * CM, p.z * CM);
  });
  shape.closePath();

  const slabThickness = 0.24;
  const slabGeo = new THREE.ExtrudeGeometry(shape, { depth: slabThickness, bevelEnabled: false });
  slabGeo.rotateX(Math.PI / 2);
  const slab = new THREE.Mesh(slabGeo, new THREE.MeshStandardMaterial({ color: '#DDD1C2', roughness: 0.92 }));
  slab.position.y = -0.002;
  slab.receiveShadow = true;
  group.add(slab);

  const shadowGeo = new THREE.PlaneGeometry(span * 2.8, span * 2.8);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowPlane = new THREE.Mesh(shadowGeo, new THREE.ShadowMaterial({ opacity: 0.12 }));
  shadowPlane.position.set(centerX, -slabThickness - 0.01, centerZ);
  shadowPlane.receiveShadow = true;
  group.add(shadowPlane);

  const floorGeo = new THREE.ShapeGeometry(shape);
  floorGeo.rotateX(Math.PI / 2);
  const woodTex = createWoodTexture();
  const floor = new THREE.Mesh(
    floorGeo,
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide }),
  );
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  group.add(floor);

  const tileTextures = {
    'tile-bath': createTileTexture('#E3ECE8', '#C6D2CD', '#DCE6E2', 6),
    'tile-kitchen': createTileTexture('#EFEBE4', '#D7D0C5', '#E9E4DC', 4),
    'tile-balcony': createTileTexture('#E7DCCE', '#CEC0AE', '#E1D4C4', 4),
    wood: woodTex,
  };
  for (const z of room.zones) {
    const tex = tileTextures[z.material].clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, z.widthCm / 120), Math.max(1, z.depthCm / 120));
    const zGeo = new THREE.PlaneGeometry(z.widthCm * CM, z.depthCm * CM);
    zGeo.rotateX(-Math.PI / 2);
    const zMesh = new THREE.Mesh(zGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.74, metalness: 0.03 }));
    zMesh.position.set((z.x + z.widthCm / 2) * CM, 0.004, (z.z + z.depthCm / 2) * CM);
    zMesh.receiveShadow = true;
    group.add(zMesh);
  }

  if (room.underlayUrl) {
    new THREE.TextureLoader().load(room.underlayUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const uGeo = new THREE.PlaneGeometry((bounds.maxX - bounds.minX) * CM, (bounds.maxZ - bounds.minZ) * CM);
      uGeo.rotateX(-Math.PI / 2);
      const uMesh = new THREE.Mesh(uGeo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.22, depthWrite: false }));
      uMesh.position.set(centerX, 0.007, centerZ);
      group.add(uMesh);
    });
  }

  const gridPoints = [];
  for (let x = bounds.minX; x <= bounds.maxX; x += 50) gridPoints.push(x * CM, 0.005, bounds.minZ * CM, x * CM, 0.005, bounds.maxZ * CM);
  for (let z = bounds.minZ; z <= bounds.maxZ; z += 50) gridPoints.push(bounds.minX * CM, 0.005, z * CM, bounds.maxX * CM, 0.005, z * CM);
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3));
  group.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: 0x7c6852, transparent: true, opacity: 0.09 })));

  const wallSegments = getWallSegments(room.polygon);
  const wallH = room.wallHeightCm * CM;
  const wallT = room.wallThicknessCm * CM;
  const innerWallMat = new THREE.MeshStandardMaterial({ color: '#FFFDF9', roughness: 0.88 });
  const capMat = new THREE.MeshStandardMaterial({ color: '#EDE2D3', roughness: 0.86 });
  const frameMat = new THREE.MeshStandardMaterial({ color: '#E2CBB0', roughness: 0.72 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: '#DCEEFF', transparent: true, opacity: 0.24, roughness: 0.08, depthWrite: false });
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#E9DFD2', roughness: 0.82 });
  const walls = [];

  for (const seg of wallSegments) {
    const wallGroup = new THREE.Group();
    const len = seg.lengthCm * CM;
    wallGroup.position.set(seg.start.x * CM + (seg.nx * wallT) / 2, 0, seg.start.z * CM + (seg.nz * wallT) / 2);
    wallGroup.rotation.y = Math.atan2(-seg.dz, seg.dx);

    const openings = room.openings.filter((o) => o.wallIndex === seg.index).sort((a, b) => a.offsetCm - b.offsetCm);
    let cursor = 0;
    const addBlock = (x0, x1, y0, y1) => {
      const bw = x1 - x0, bh = y1 - y0;
      if (bw <= 0.005 || bh <= 0.005) return;
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, wallT), innerWallMat);
      m.position.set(x0 + bw / 2, y0 + bh / 2, 0);
      m.castShadow = true; m.receiveShadow = true; wallGroup.add(m);
      if (Math.abs(y1 - wallH) < 0.01) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.004, 0.025, wallT + 0.01), capMat);
        cap.position.set(x0 + bw / 2, wallH + 0.012, 0); wallGroup.add(cap);
      }
      if (y0 < 0.01) {
        const base = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.09, 0.016), baseboardMat);
        base.position.set(x0 + bw / 2, 0.045, wallT / 2 + 0.006); base.receiveShadow = true; wallGroup.add(base);
      }
    };

    for (const op of openings) {
      const ox0 = op.offsetCm * CM, ox1 = (op.offsetCm + op.widthCm) * CM;
      const oy0 = op.sillHeightCm * CM, oy1 = Math.min(wallH, (op.sillHeightCm + op.heightCm) * CM);
      addBlock(cursor, ox0, 0, wallH);
      addBlock(ox0, ox1, 0, oy0);
      addBlock(ox0, ox1, oy1, wallH);
      const ow = ox1 - ox0, oh = oy1 - oy0, cx = ox0 + ow / 2, cy = oy0 + oh / 2, ft = 0.045;
      if (op.type === 'window') {
        const topF = new THREE.Mesh(new THREE.BoxGeometry(ow, ft, wallT + 0.02), frameMat);
        topF.position.set(cx, oy1 - ft / 2, 0); topF.castShadow = true; wallGroup.add(topF);
        const botF = new THREE.Mesh(new THREE.BoxGeometry(ow + 0.04, ft + 0.015, wallT + 0.07), frameMat);
        botF.position.set(cx, oy0 + ft / 2, 0.02); botF.castShadow = true; botF.receiveShadow = true; wallGroup.add(botF);
        for (const sx of [ox0 + ft / 2, ox1 - ft / 2]) {
          const sf = new THREE.Mesh(new THREE.BoxGeometry(ft, oh, wallT + 0.02), frameMat);
          sf.position.set(sx, cy, 0); sf.castShadow = true; wallGroup.add(sf);
        }
        const panes = ow > 2.0 ? 3 : 2;
        for (let p = 1; p < panes; p++) {
          const mul = new THREE.Mesh(new THREE.BoxGeometry(0.032, oh, 0.045), frameMat);
          mul.position.set(ox0 + (ow * p) / panes, cy, 0); mul.castShadow = true; wallGroup.add(mul);
        }
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(ow, 0.028, 0.04), frameMat);
        hBar.position.set(cx, oy0 + oh * 0.65, 0); hBar.castShadow = true; wallGroup.add(hBar);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(ow - ft, oh - ft), glassMat);
        glass.position.set(cx, cy, 0); wallGroup.add(glass);
      } else {
        for (const sx of [ox0 + ft / 2, ox1 - ft / 2]) {
          const jamb = new THREE.Mesh(new THREE.BoxGeometry(ft, oh, wallT + 0.02), frameMat);
          jamb.position.set(sx, oh / 2, 0); wallGroup.add(jamb);
        }
        const head = new THREE.Mesh(new THREE.BoxGeometry(ow, ft, wallT + 0.02), frameMat);
        head.position.set(cx, oy1 - ft / 2, 0); wallGroup.add(head);
      }
      cursor = ox1;
    }
    addBlock(cursor, len, 0, wallH);
    const corner = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH + 0.02, wallT), capMat);
    corner.position.set(len, wallH / 2, 0); corner.castShadow = true; wallGroup.add(corner);
    group.add(wallGroup);
    walls.push({
      group: wallGroup, nx: seg.nx, nz: seg.nz,
      relX: ((seg.start.x + seg.end.x) / 2) * CM - centerX,
      relZ: ((seg.start.z + seg.end.z) / 2) * CM - centerZ,
      lengthM: len, currentScaleY: 1,
    });
  }
  return { group, walls, centerX, centerZ, span };
}
