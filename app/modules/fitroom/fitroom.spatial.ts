import type {
  AccessibilityMode,
  DoorClearanceZone,
  FurnitureCatalogItem,
  Opening,
  PlacedFurniture,
  Point2D,
  Rect2D,
  RoomTemplate,
  RotationDeg,
  SpatialDiagnostic,
  SpatialReport,
  WallSegment,
} from '../../contracts/fitroom.types';

export function getThresholds(mode: AccessibilityMode) {
  return mode === 'elderly' ? { comfortCm: 80, blockedCm: 58 } : { comfortCm: 60, blockedCm: 38 };
}

export function polygonSignedArea(poly: Point2D[]): number {
  let sum = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    sum += a.x * b.z - b.x * a.z;
  }
  return sum * 0.5;
}

export function polygonAreaSqm(poly: Point2D[]): number {
  return Math.abs(polygonSignedArea(poly)) / 10000;
}

export function getPolygonBounds(poly: Point2D[]): Rect2D {
  let minX = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxZ = -Infinity;
  for (const p of poly) {
    if (p.x < minX) minX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.x > maxX) maxX = p.x;
    if (p.z > maxZ) maxZ = p.z;
  }
  return { minX, minZ, maxX, maxZ };
}

export function getWallSegments(poly: Point2D[]): WallSegment[] {
  const cw = polygonSignedArea(poly) >= 0;
  const walls: WallSegment[] = [];
  for (let i = 0; i < poly.length; i++) {
    const start = poly[i];
    const end = poly[(i + 1) % poly.length];
    const vx = end.x - start.x;
    const vz = end.z - start.z;
    const lengthCm = Math.hypot(vx, vz) || 1;
    const dx = vx / lengthCm;
    const dz = vz / lengthCm;
    walls.push({ index: i, start, end, lengthCm, nx: cw ? dz : -dz, nz: cw ? -dx : dx, dx, dz });
  }
  return walls;
}

export function distPointToSegment(p: Point2D, a: Point2D, b: Point2D): number {
  const vx = b.x - a.x;
  const vz = b.z - a.z;
  const wx = p.x - a.x;
  const wz = p.z - a.z;
  const c1 = wx * vx + wz * vz;
  if (c1 <= 0) return Math.hypot(p.x - a.x, p.z - a.z);
  const c2 = vx * vx + vz * vz;
  if (c2 <= c1) return Math.hypot(p.x - b.x, p.z - b.z);
  const t = c1 / c2;
  return Math.hypot(p.x - (a.x + t * vx), p.z - (a.z + t * vz));
}

export function pointInPolygon(p: Point2D, poly: Point2D[], eps = 1.5): boolean {
  for (let i = 0; i < poly.length; i++) {
    if (distPointToSegment(p, poly[i], poly[(i + 1) % poly.length]) <= eps) return true;
  }
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const zi = poly[i].z;
    const xj = poly[j].x;
    const zj = poly[j].z;
    const intersect = zi > p.z !== zj > p.z && p.x < ((xj - xi) * (p.z - zi)) / (zj - zi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function getRotatedSize(w: number, d: number, rot: RotationDeg) {
  return rot === 90 || rot === 270 ? { w: d, d: w } : { w, d };
}

export function getFurnitureRect(item: PlacedFurniture, cat: FurnitureCatalogItem): Rect2D {
  const { w, d } = getRotatedSize(cat.widthCm, cat.depthCm, item.rotation);
  return { minX: item.x - w / 2, maxX: item.x + w / 2, minZ: item.z - d / 2, maxZ: item.z + d / 2 };
}

function rotateLocalDir(lx: number, lz: number, rot: RotationDeg) {
  if (rot === 90) return { x: -lz, z: lx };
  if (rot === 180) return { x: -lx, z: -lz };
  if (rot === 270) return { x: lz, z: -lx };
  return { x: lx, z: lz };
}

function getRectIntersection(a: Rect2D, b: Rect2D): Rect2D | null {
  const minX = Math.max(a.minX, b.minX);
  const maxX = Math.min(a.maxX, b.maxX);
  const minZ = Math.max(a.minZ, b.minZ);
  const maxZ = Math.min(a.maxZ, b.maxZ);
  return maxX <= minX || maxZ <= minZ ? null : { minX, maxX, minZ, maxZ };
}

function isRectInsidePolygon(rect: Rect2D, poly: Point2D[], eps = 3): boolean {
  const pts: Point2D[] = [
    { x: rect.minX + eps, z: rect.minZ + eps },
    { x: rect.maxX - eps, z: rect.minZ + eps },
    { x: rect.maxX - eps, z: rect.maxZ - eps },
    { x: rect.minX + eps, z: rect.maxZ - eps },
    { x: (rect.minX + rect.maxX) / 2, z: (rect.minZ + rect.maxZ) / 2 },
  ];
  return pts.every((c) => pointInPolygon(c, poly, eps));
}

function getOpeningDoorZone(opening: Opening, walls: WallSegment[]): DoorClearanceZone | null {
  if (opening.type !== 'door') return null;
  const wall = walls[opening.wallIndex];
  if (!wall) return null;
  const sx = wall.start.x + wall.dx * opening.offsetCm;
  const sz = wall.start.z + wall.dz * opening.offsetCm;
  const ex = sx + wall.dx * opening.widthCm;
  const ez = sz + wall.dz * opening.widthCm;
  const inx = -wall.nx;
  const inz = -wall.nz;
  const depth = opening.widthCm;
  const p1 = { x: sx, z: sz };
  const p2 = { x: ex, z: ez };
  const p3 = { x: ex + inx * depth, z: ez + inz * depth };
  const p4 = { x: sx + inx * depth, z: sz + inz * depth };
  const hinge = opening.hinge === 'end' ? p2 : p1;
  const tipClosed = opening.hinge === 'end' ? p1 : p2;
  const tipOpen = { x: hinge.x + inx * depth, z: hinge.z + inz * depth };
  return {
    id: `door-${opening.id}`,
    label: opening.label || '房门',
    kind: 'room-door',
    rect: {
      minX: Math.min(p1.x, p2.x, p3.x, p4.x),
      maxX: Math.max(p1.x, p2.x, p3.x, p4.x),
      minZ: Math.min(p1.z, p2.z, p3.z, p4.z),
      maxZ: Math.max(p1.z, p2.z, p3.z, p4.z),
    },
    blocked: false,
    blockedByCm: 0,
    arc: {
      cx: hinge.x,
      cz: hinge.z,
      radius: depth,
      startAngle: Math.atan2(tipClosed.z - hinge.z, tipClosed.x - hinge.x),
      endAngle: Math.atan2(tipOpen.z - hinge.z, tipOpen.x - hinge.x),
    },
  };
}

function getFurnitureDoorZone(item: PlacedFurniture, cat: FurnitureCatalogItem): DoorClearanceZone | null {
  if (!cat.doorSwing) return null;
  const rect = getFurnitureRect(item, cat);
  const { side, clearanceCm, label } = cat.doorSwing;
  const local = side === 'front' ? { x: 0, z: 1 } : side === 'left' ? { x: -1, z: 0 } : { x: 1, z: 0 };
  const dir = rotateLocalDir(local.x, local.z, item.rotation);
  const inset = 6;
  let zoneRect: Rect2D;
  if (dir.z > 0.5) zoneRect = { minX: rect.minX + inset, maxX: rect.maxX - inset, minZ: rect.maxZ, maxZ: rect.maxZ + clearanceCm };
  else if (dir.z < -0.5) zoneRect = { minX: rect.minX + inset, maxX: rect.maxX - inset, minZ: rect.minZ - clearanceCm, maxZ: rect.minZ };
  else if (dir.x > 0.5) zoneRect = { minX: rect.maxX, maxX: rect.maxX + clearanceCm, minZ: rect.minZ + inset, maxZ: rect.maxZ - inset };
  else zoneRect = { minX: rect.minX - clearanceCm, maxX: rect.minX, minZ: rect.minZ + inset, maxZ: rect.maxZ - inset };
  return { id: `fdoor-${item.uid}`, label, kind: 'furniture-door', rect: zoneRect, blocked: false, blockedByCm: 0 };
}

function getRectAxisGap(a: Rect2D, b: Rect2D) {
  const overlapX = Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX);
  const overlapZ = Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ);
  if (overlapZ > 0 && (b.minX >= a.maxX || a.minX >= b.maxX)) {
    const gapCm = b.minX >= a.maxX ? b.minX - a.maxX : a.minX - b.maxX;
    const x1 = b.minX >= a.maxX ? a.maxX : b.maxX;
    const x2 = b.minX >= a.maxX ? b.minX : a.minX;
    const midZ = (Math.max(a.minZ, b.minZ) + Math.min(a.maxZ, b.maxZ)) / 2;
    return { gapCm, overlapLenCm: overlapZ, segment: [{ x: x1, z: midZ }, { x: x2, z: midZ }] as [Point2D, Point2D], anchor: { x: (x1 + x2) / 2, z: midZ } };
  }
  if (overlapX > 0 && (b.minZ >= a.maxZ || a.minZ >= b.maxZ)) {
    const gapCm = b.minZ >= a.maxZ ? b.minZ - a.maxZ : a.minZ - b.maxZ;
    const z1 = b.minZ >= a.maxZ ? a.maxZ : b.maxZ;
    const z2 = b.minZ >= a.maxZ ? b.minZ : a.minZ;
    const midX = (Math.max(a.minX, b.minX) + Math.min(a.maxX, b.maxX)) / 2;
    return { gapCm, overlapLenCm: overlapX, segment: [{ x: midX, z: z1 }, { x: midX, z: z2 }] as [Point2D, Point2D], anchor: { x: midX, z: (z1 + z2) / 2 } };
  }
  return null;
}

const CHAIR_ANCHOR_MODELS = ['desk', 'dining-table', 'dining-table-rect', 'dresser', 'piano'];
const BED_MODELS = ['bed', 'bunk-bed', 'tatami', 'crib'];

function isIntentionalPairing(a: FurnitureCatalogItem, b: FurnitureCatalogItem, gapCm: number): boolean {
  const models = [a.model, b.model];
  if (models.includes('chair') && models.some((m) => CHAIR_ANCHOR_MODELS.includes(m))) return true;
  if (models.includes('sofa') && models.includes('coffee-table')) return gapCm < 60;
  if (models.includes('nightstand') && models.some((m) => BED_MODELS.includes(m))) return gapCm < 35;
  if (a.model === 'grab-bar' || b.model === 'grab-bar') return gapCm < 45;
  return gapCm < 20;
}

function isFlushWithSameWall(a: Rect2D, b: Rect2D, seg: [Point2D, Point2D], walls: WallSegment[], tol = 12): boolean {
  const isHoriz = Math.abs(seg[0].z - seg[1].z) < 0.1;
  for (const w of walls) {
    if (isHoriz && Math.abs(w.dz) < 0.01) {
      const wz = w.start.z;
      if (Math.min(Math.abs(a.minZ - wz), Math.abs(a.maxZ - wz)) <= tol && Math.min(Math.abs(b.minZ - wz), Math.abs(b.maxZ - wz)) <= tol) return true;
    } else if (!isHoriz && Math.abs(w.dx) < 0.01) {
      const wx = w.start.x;
      if (Math.min(Math.abs(a.minX - wx), Math.abs(a.maxX - wx)) <= tol && Math.min(Math.abs(b.minX - wx), Math.abs(b.maxX - wx)) <= tol) return true;
    }
  }
  return false;
}

export function evaluateRoom(
  room: RoomTemplate,
  items: PlacedFurniture[],
  catalogMap: Record<string, FurnitureCatalogItem>,
  mode: AccessibilityMode = 'standard',
): SpatialReport {
  const thresholds = getThresholds(mode);
  const walls = getWallSegments(room.polygon);
  const diagnostics: SpatialDiagnostic[] = [];
  const doorZones: DoorClearanceZone[] = [];

  const solid = items
    .map((item) => {
      const cat = catalogMap[item.catalogId];
      return cat && !cat.walkable ? { item, cat, rect: getFurnitureRect(item, cat) } : null;
    })
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  for (const e of solid) {
    if (!isRectInsidePolygon(e.rect, room.polygon, 3)) {
      diagnostics.push({
        id: `oob-${e.item.uid}`,
        kind: 'out_of_bounds',
        severity: 'error',
        badge: `${e.cat.name} 穿墙了！`,
        detail: `${e.cat.name}（${e.cat.widthCm}×${e.cat.depthCm}cm）超出房间墙体边界，请向内移动。`,
        anchor: { x: e.item.x, z: e.item.z },
        valueCm: 0,
        uids: [e.item.uid],
      });
    }
  }

  const overlaps = new Set<string>();
  for (let i = 0; i < solid.length; i++) {
    for (let j = i + 1; j < solid.length; j++) {
      const a = solid[i];
      const b = solid[j];
      const inter = getRectIntersection(a.rect, b.rect);
      if (inter) {
        const iw = inter.maxX - inter.minX;
        const id = inter.maxZ - inter.minZ;
        if (iw > 3 && id > 3) {
          overlaps.add(`${a.item.uid}|${b.item.uid}`);
          const depth = Math.round(Math.min(iw, id));
          diagnostics.push({
            id: `ov-${a.item.uid}-${b.item.uid}`,
            kind: 'overlap',
            severity: 'error',
            badge: `家具碰撞重叠 ${depth}cm！`,
            detail: `${a.cat.name} 与 ${b.cat.name} 发生物理重叠（约 ${depth}cm），无法同时摆放。`,
            anchor: { x: (inter.minX + inter.maxX) / 2, z: (inter.minZ + inter.maxZ) / 2 },
            valueCm: depth,
            uids: [a.item.uid, b.item.uid],
          });
        }
      }
    }
  }

  for (const opening of room.openings) {
    const dz = getOpeningDoorZone(opening, walls);
    if (!dz) continue;
    let worst = 0;
    let blockerName = '';
    let blockerUid = '';
    for (const e of solid) {
      const inter = getRectIntersection(dz.rect, e.rect);
      if (inter) {
        const depth = Math.min(inter.maxX - inter.minX, inter.maxZ - inter.minZ);
        if (depth > 3 && depth > worst) {
          worst = depth;
          blockerName = e.cat.name;
          blockerUid = e.item.uid;
        }
      }
    }
    if (worst > 3) {
      dz.blocked = true;
      dz.blockedByCm = Math.round(worst);
      diagnostics.push({
        id: `db-${opening.id}`,
        kind: 'door_blocked',
        severity: 'error',
        badge: `${dz.label}打不开！被挡 ${dz.blockedByCm}cm`,
        detail: `${dz.label}向内开启半径 ${opening.widthCm}cm，被「${blockerName}」挡住约 ${dz.blockedByCm}cm。`,
        anchor: { x: (dz.rect.minX + dz.rect.maxX) / 2, z: (dz.rect.minZ + dz.rect.maxZ) / 2 },
        valueCm: dz.blockedByCm,
        uids: blockerUid ? [blockerUid] : [],
        openingId: opening.id,
      });
    }
    doorZones.push(dz);
  }

  for (const e of solid) {
    const dz = getFurnitureDoorZone(e.item, e.cat);
    if (!dz) continue;
    let worst = 0;
    let blockerName = '';
    let blockerUid = '';
    for (const other of solid) {
      if (other.item.uid === e.item.uid) continue;
      if (overlaps.has(`${e.item.uid}|${other.item.uid}`) || overlaps.has(`${other.item.uid}|${e.item.uid}`)) continue;
      const inter = getRectIntersection(dz.rect, other.rect);
      if (inter) {
        const depth = Math.min(inter.maxX - inter.minX, inter.maxZ - inter.minZ);
        if (depth > 4 && depth > worst) {
          worst = depth;
          blockerName = other.cat.name;
          blockerUid = other.item.uid;
        }
      }
    }
    if (worst > 4) {
      dz.blocked = true;
      dz.blockedByCm = Math.round(worst);
      diagnostics.push({
        id: `fdb-${e.item.uid}`,
        kind: 'door_blocked',
        severity: 'error',
        badge: `${dz.label}打不开！被挡 ${dz.blockedByCm}cm`,
        detail: `${e.cat.name}的${dz.label}需 ${e.cat.doorSwing?.clearanceCm}cm 开启净空，被「${blockerName}」挡住 ${dz.blockedByCm}cm。`,
        anchor: { x: (dz.rect.minX + dz.rect.maxX) / 2, z: (dz.rect.minZ + dz.rect.maxZ) / 2 },
        valueCm: dz.blockedByCm,
        uids: [e.item.uid, blockerUid].filter(Boolean),
      });
    }
    doorZones.push(dz);
  }

  let minPassageCm: number | null = null;
  for (let i = 0; i < solid.length; i++) {
    for (let j = i + 1; j < solid.length; j++) {
      const a = solid[i];
      const b = solid[j];
      const gap = getRectAxisGap(a.rect, b.rect);
      if (!gap || gap.overlapLenCm < 28) continue;
      if (isIntentionalPairing(a.cat, b.cat, gap.gapCm)) continue;
      if (isFlushWithSameWall(a.rect, b.rect, gap.segment, walls)) continue;
      const rounded = Math.round(gap.gapCm);
      if (rounded >= 20 && (minPassageCm === null || rounded < minPassageCm)) minPassageCm = rounded;
      if (rounded >= 20 && rounded < thresholds.comfortCm) {
        if (diagnostics.some((d) => d.kind === 'door_blocked' && d.uids.includes(a.item.uid) && d.uids.includes(b.item.uid))) continue;
        const isBlocked = rounded < thresholds.blockedCm;
        diagnostics.push({
          id: `gap-${a.item.uid}-${b.item.uid}`,
          kind: isBlocked ? 'blocked_passage' : 'narrow_passage',
          severity: isBlocked ? 'error' : 'warning',
          badge: isBlocked ? `缝隙仅 ${rounded}cm，过不去！` : mode === 'elderly' ? `走道 ${rounded}cm，轮椅难通过` : `走道 ${rounded}cm，撞腿！`,
          detail: `${a.cat.name} 与 ${b.cat.name} 之间净距 ${rounded}cm（${mode === 'elderly' ? '适老化建议 ≥80cm' : '舒适通行建议 ≥60cm'}）。`,
          anchor: gap.anchor,
          segment: gap.segment,
          valueCm: rounded,
          uids: [a.item.uid, b.item.uid],
        });
      }
    }
  }

  diagnostics.sort((a, b) => (a.severity !== b.severity ? (a.severity === 'error' ? -1 : 1) : a.valueCm - b.valueCm));
  let penalty = 0;
  for (const d of diagnostics) {
    if (d.kind === 'overlap' || d.kind === 'out_of_bounds') penalty += 18;
    else if (d.kind === 'door_blocked') penalty += 15;
    else if (d.kind === 'blocked_passage') penalty += 14;
    else penalty += 8;
  }
  const occupiedAreaSqm = solid.reduce((acc, e) => acc + (e.cat.widthCm * e.cat.depthCm) / 10000, 0);
  const totalArea = polygonAreaSqm(room.polygon) || room.areaSqm;

  return {
    score: Math.max(20, Math.min(100, 100 - penalty)),
    diagnostics,
    doorZones,
    errorCount: diagnostics.filter((d) => d.severity === 'error').length,
    warningCount: diagnostics.filter((d) => d.severity === 'warning').length,
    occupiedAreaSqm: Number(occupiedAreaSqm.toFixed(1)),
    occupancyRatio: Math.min(1, occupiedAreaSqm / totalArea),
    minPassageCm,
  };
}
