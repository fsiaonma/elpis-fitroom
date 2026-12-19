/**
 * 布局求解器：把大模型输出的「放什么、靠哪面墙、挨着谁」换算成厘米坐标。
 *
 * 模型不直接给坐标（它算不准），坐标全部在这里由确定性代码算出，
 * 并且每放一件都用 evaluateRoom 校验，保证不会引入新的碰撞 / 穿墙 / 堵门 / 过道问题。
 */
import * as crypto from 'crypto';
import type {
  AccessibilityMode,
  FloorZone,
  FurnitureCatalogItem,
  Opening,
  PlacedFurniture,
  Point2D,
  Rect2D,
  RoomTemplate,
  RotationDeg,
  WallSegment,
} from '../../contracts/fitroom.types';
import { CATALOG_MAP } from './fitroom.catalog';
import { planDailyRoutine } from './fitroom.pathfinding';
import {
  evaluateRoom,
  getFurnitureRect,
  getPolygonBounds,
  getWallSegments,
  pointInPolygon,
  polygonAreaSqm,
} from './fitroom.spatial';

export type WallSide = 'N' | 'E' | 'S' | 'W';
type ZoneKind = 'bath' | 'kitchen' | 'balcony';

/** 模型输出的单件家具意图（已清洗） */
export interface LayoutItemSpec {
  key: string;
  catalogId: string;
  /** 靠哪面墙；'free' 表示不靠墙；undefined 表示由求解器决定 */
  wall?: WallSide | 'free';
  /** 沿墙位置 0~1（N/S 墙：0=西端；E/W 墙：0=北端） */
  along?: number;
  /** 不靠墙时的位置（占房间宽/深的比例） */
  pos?: { x: number; z: number };
  /** 附属于哪件家具（椅子→书桌、床头柜→床、茶几→沙发、地毯→任意） */
  attachTo?: string;
  /** 与哪件家具正对（电视柜→沙发） */
  alignWith?: string;
  /** 限定功能区（bath / kitchen / balcony） */
  zone?: string;
  /** 引用当前房间里已有的家具 */
  uid?: string;
  /** 保持原位不动（仅对已有家具有效） */
  keep?: boolean;
  /** 整体重新布置时：即使模型写了 keep，也在原位置附近重新找一个合规的位置 */
  relocate?: boolean;
}

export interface RoomSpec {
  name?: string;
  shape?: 'rect' | 'L';
  widthCm?: number;
  depthCm?: number;
  notch?: { corner?: string; widthCm?: number; depthCm?: number };
  door?: { wall?: string; along?: number };
  windows?: Array<{ wall?: string; along?: number; widthCm?: number; type?: string }>;
  zones?: Array<{ kind?: string; corner?: string; widthCm?: number; depthCm?: number }>;
}

export interface DroppedItem {
  key: string;
  catalogId: string;
  name: string;
  reason: string;
}

export interface SolveResult {
  items: PlacedFurniture[];
  dropped: DroppedItem[];
  /** 求解器做出的、与模型意图不一致的调整（换墙等） */
  adjustments: string[];
  /** 各面墙最长的空闲墙段，用于给模型的修正反馈 */
  freeWalls: string;
}

const SIDES: WallSide[] = ['N', 'E', 'S', 'W'];
const SIDE_LABEL: Record<WallSide, string> = { N: '北墙', E: '东墙', S: '南墙', W: '西墙' };

const BED_MODELS = ['bed', 'bunk-bed', 'tatami', 'crib'];
const CHAIR_ANCHOR_MODELS = ['desk', 'dining-table', 'dining-table-rect', 'dresser', 'piano'];
const DINING_MODELS = ['dining-table', 'dining-table-rect'];
const SCREEN_MODELS = ['tv-stand', 'screen'];
/** 默认不靠墙的家具 */
const FREE_DEFAULT_MODELS = ['dining-table', 'dining-table-rect', 'rug', 'coffee-table'];
/** 不允许摆上阳台的大件 */
const NO_BALCONY_MODELS = ['bed', 'bunk-bed', 'tatami', 'crib', 'wardrobe', 'sofa', 'desk', 'tv-stand', 'screen', 'bookshelf', 'dresser', 'piano'];

/** 正面需要留出的使用净空（cm）。衣柜 / 冰箱的开门净空由 evaluateRoom 的门扇检测负责 */
const FRONT_ACCESS_CM: Record<string, number> = {
  desk: 90,
  dresser: 85,
  piano: 85,
  sofa: 45,
  toilet: 50,
  vanity: 50,
  'kitchen-counter': 65,
  bookshelf: 40,
  cabinet: 45,
  'shoe-cabinet': 40,
  'tv-stand': 40,
  washer: 50,
  shower: 50,
  'cat-litter': 30,
};

/* ------------------------------------------------------------------ */
/* 基础几何                                                            */
/* ------------------------------------------------------------------ */

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function num(v: unknown, fallback: number): number {
  const n = typeof v === 'string' ? Number(v) : (v as number);
  return typeof n === 'number' && Number.isFinite(n) ? n : fallback;
}

/**
 * 模型偶尔会把对象写成字符串（如 "wall: N, along: 0.5, widthCm: 200"），这里尽量还原成对象。
 */
export function coerceObject(v: unknown): Record<string, unknown> | null {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v as Record<string, unknown>;
  if (typeof v !== 'string') return null;
  const text = v.trim();
  if (text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === 'object') return parsed as Record<string, unknown>;
    } catch {
      /* fall through to key:value parsing */
    }
  }
  const out: Record<string, unknown> = {};
  const re = /["']?([A-Za-z_]+)["']?\s*[:=：]\s*["']?([^,;，；"'{}]+)["']?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const raw = m[2].trim();
    out[m[1]] = raw !== '' && Number.isFinite(Number(raw)) ? Number(raw) : raw === 'true' ? true : raw === 'false' ? false : raw;
  }
  return Object.keys(out).length ? out : null;
}

function wallSide(w: WallSegment): WallSide {
  if (w.nz < -0.5) return 'N';
  if (w.nz > 0.5) return 'S';
  return w.nx > 0.5 ? 'E' : 'W';
}

/** 背靠某面墙时的朝向（正面朝向房间内） */
function rotForSide(side: WallSide): RotationDeg {
  return side === 'N' ? 0 : side === 'E' ? 90 : side === 'S' ? 180 : 270;
}

/** 家具正面方向（与 fitroom.spatial 的 rotateLocalDir 一致：0° 正面朝 +z） */
function frontDir(rot: RotationDeg): Point2D {
  if (rot === 90) return { x: -1, z: 0 };
  if (rot === 180) return { x: 0, z: -1 };
  if (rot === 270) return { x: 1, z: 0 };
  return { x: 0, z: 1 };
}

function rotFromFront(dir: Point2D): RotationDeg {
  if (dir.z > 0.5) return 0;
  if (dir.x < -0.5) return 90;
  if (dir.z < -0.5) return 180;
  return 270;
}

/** 正面方向顺时针 90° 的侧向 */
function lateralDir(rot: RotationDeg): Point2D {
  const f = frontDir(rot);
  return { x: f.z, z: -f.x };
}

function rectOverlap(a: Rect2D, b: Rect2D): { w: number; d: number } | null {
  const w = Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX);
  const d = Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ);
  return w > 0 && d > 0 ? { w, d } : null;
}

function rectsCollide(a: Rect2D, b: Rect2D, tol = 3): boolean {
  const o = rectOverlap(a, b);
  return Boolean(o && o.w > tol && o.d > tol);
}

function rectInsidePolygon(rect: Rect2D, poly: Point2D[], inset = 3): boolean {
  const pts: Point2D[] = [
    { x: rect.minX + inset, z: rect.minZ + inset },
    { x: rect.maxX - inset, z: rect.minZ + inset },
    { x: rect.maxX - inset, z: rect.maxZ - inset },
    { x: rect.minX + inset, z: rect.maxZ - inset },
    { x: (rect.minX + rect.maxX) / 2, z: (rect.minZ + rect.maxZ) / 2 },
    { x: (rect.minX + rect.maxX) / 2, z: rect.minZ + inset },
    { x: (rect.minX + rect.maxX) / 2, z: rect.maxZ - inset },
    { x: rect.minX + inset, z: (rect.minZ + rect.maxZ) / 2 },
    { x: rect.maxX - inset, z: (rect.minZ + rect.maxZ) / 2 },
  ];
  return pts.every((p) => pointInPolygon(p, poly, 2));
}

function rectInsideRect(inner: Rect2D, outer: Rect2D, tol = 8): boolean {
  return (
    inner.minX >= outer.minX - tol &&
    inner.maxX <= outer.maxX + tol &&
    inner.minZ >= outer.minZ - tol &&
    inner.maxZ <= outer.maxZ + tol
  );
}

function expandRect(r: Rect2D, by: number): Rect2D {
  return { minX: r.minX - by, maxX: r.maxX + by, minZ: r.minZ - by, maxZ: r.maxZ + by };
}

function zoneRect(z: FloorZone): Rect2D {
  return { minX: z.x, maxX: z.x + z.widthCm, minZ: z.z, maxZ: z.z + z.depthCm };
}

function zoneKind(z: FloorZone): ZoneKind | null {
  if (z.material === 'tile-bath') return 'bath';
  if (z.material === 'tile-kitchen') return 'kitchen';
  if (z.material === 'tile-balcony') return 'balcony';
  return null;
}

function parseSide(v: unknown): WallSide | null {
  const s = String(v ?? '').trim().toLowerCase();
  if (!s) return null;
  if (s === 'n' || s.startsWith('north') || s.includes('北')) return 'N';
  if (s === 'e' || s.startsWith('east') || s.includes('东')) return 'E';
  if (s === 's' || s.startsWith('south') || s.includes('南')) return 'S';
  if (s === 'w' || s.startsWith('west') || s.includes('西')) return 'W';
  return null;
}

function parseCorner(v: unknown): 'NW' | 'NE' | 'SW' | 'SE' | null {
  const s = String(v ?? '').trim().toUpperCase();
  const n = s.includes('N') || s.includes('北');
  const so = s.includes('S') || s.includes('南');
  const e = s.includes('E') || s.includes('东');
  const w = s.includes('W') || s.includes('西');
  if (n && w) return 'NW';
  if (n && e) return 'NE';
  if (so && w) return 'SW';
  if (so && e) return 'SE';
  return null;
}

/* ------------------------------------------------------------------ */
/* 由模型参数生成房间                                                  */
/* ------------------------------------------------------------------ */

function outerWallForSide(room: Pick<RoomTemplate, 'polygon'>, side: WallSide): WallSegment | null {
  const b = getPolygonBounds(room.polygon);
  const walls = getWallSegments(room.polygon).filter((w) => wallSide(w) === side);
  const onOuter = walls.filter((w) => {
    if (side === 'N') return Math.abs(w.start.z - b.minZ) < 1;
    if (side === 'S') return Math.abs(w.start.z - b.maxZ) < 1;
    if (side === 'W') return Math.abs(w.start.x - b.minX) < 1;
    return Math.abs(w.start.x - b.maxX) < 1;
  });
  const pool = onOuter.length ? onOuter : walls;
  return pool.sort((a, c) => c.lengthCm - a.lengthCm)[0] || null;
}

/** 把「某面墙 + 0~1 位置」换算成该墙段上的起始偏移 */
function openingOffset(room: Pick<RoomTemplate, 'polygon'>, wall: WallSegment, along: number, widthCm: number): number {
  const b = getPolygonBounds(room.polygon);
  const horizontal = Math.abs(wall.dx) > 0.5;
  const target = horizontal ? b.minX + along * (b.maxX - b.minX) : b.minZ + along * (b.maxZ - b.minZ);
  const t = horizontal ? (target - wall.start.x) * wall.dx : (target - wall.start.z) * wall.dz;
  return Math.round(clamp(t - widthCm / 2, 20, Math.max(20, wall.lengthCm - widthCm - 20)));
}

export function buildRoomFromSpec(input: RoomSpec): RoomTemplate {
  const objects = (list: unknown): Record<string, unknown>[] =>
    (Array.isArray(list) ? list : list ? [list] : []).map(coerceObject).filter((o): o is Record<string, unknown> => Boolean(o));
  const spec: RoomSpec = {
    ...input,
    notch: (coerceObject(input.notch) as RoomSpec['notch']) || undefined,
    door: (coerceObject(input.door) as RoomSpec['door']) || undefined,
    windows: objects(input.windows) as RoomSpec['windows'],
    zones: objects(input.zones) as RoomSpec['zones'],
  };
  const W = Math.round(clamp(num(spec.widthCm, 400), 240, 1000) / 10) * 10;
  const D = Math.round(clamp(num(spec.depthCm, 350), 240, 900) / 10) * 10;

  let polygon: Point2D[] = [
    { x: 0, z: 0 },
    { x: W, z: 0 },
    { x: W, z: D },
    { x: 0, z: D },
  ];
  const corner = parseCorner(spec.notch?.corner);
  const isL = String(spec.shape || '').toUpperCase() === 'L' && corner && spec.notch;
  if (isL && corner) {
    const nw = Math.round(clamp(num(spec.notch?.widthCm, W * 0.3), 80, W * 0.6) / 10) * 10;
    const nd = Math.round(clamp(num(spec.notch?.depthCm, D * 0.3), 80, D * 0.6) / 10) * 10;
    if (corner === 'SW') polygon = [{ x: 0, z: 0 }, { x: W, z: 0 }, { x: W, z: D }, { x: nw, z: D }, { x: nw, z: D - nd }, { x: 0, z: D - nd }];
    else if (corner === 'SE') polygon = [{ x: 0, z: 0 }, { x: W, z: 0 }, { x: W, z: D - nd }, { x: W - nw, z: D - nd }, { x: W - nw, z: D }, { x: 0, z: D }];
    else if (corner === 'NE') polygon = [{ x: 0, z: 0 }, { x: W - nw, z: 0 }, { x: W - nw, z: nd }, { x: W, z: nd }, { x: W, z: D }, { x: 0, z: D }];
    else polygon = [{ x: nw, z: 0 }, { x: W, z: 0 }, { x: W, z: D }, { x: 0, z: D }, { x: 0, z: nd }, { x: nw, z: nd }];
  }

  const shell = { polygon };
  const openings: Opening[] = [];
  const overlapsExisting = (wallIndex: number, offset: number, width: number) =>
    openings.some((o) => o.wallIndex === wallIndex && offset < o.offsetCm + o.widthCm + 20 && o.offsetCm < offset + width + 20);

  // 入户门
  const doorSide = parseSide(spec.door?.wall) || 'S';
  const doorWall = outerWallForSide(shell, doorSide);
  if (doorWall) {
    const width = Math.min(90, Math.max(70, doorWall.lengthCm - 40));
    const along = clamp(num(spec.door?.along, 0.85), 0, 1);
    const offsetCm = openingOffset(shell, doorWall, along, width);
    // 门轴放在靠近墙角的一侧，门扇贴墙打开
    const hinge: 'start' | 'end' = offsetCm + width / 2 < doorWall.lengthCm / 2 ? 'start' : 'end';
    openings.push({ id: 'door-entry', type: 'door', wallIndex: doorWall.index, offsetCm, widthCm: width, sillHeightCm: 0, heightCm: 208, hinge, label: '房门' });
  }

  // 窗
  const defaultWindow = { wall: doorSide === 'N' ? 'S' : 'N', along: 0.5, widthCm: Math.min(200, W * 0.45), type: 'normal' };
  const addWindow = (w: NonNullable<RoomSpec['windows']>[number], i: number) => {
    const side = parseSide(w?.wall);
    const wall = side ? outerWallForSide(shell, side) : null;
    if (!wall) return;
    const type = String(w?.type || 'normal').toLowerCase();
    let width = Math.round(clamp(num(w?.widthCm, 160), 60, Math.min(360, wall.lengthCm - 40)));
    if (width < 60) return;
    const along = clamp(num(w?.along, 0.5), 0, 1);
    let offsetCm = openingOffset(shell, wall, along, width);
    // 和门 / 其它窗撞了：先挪到墙的两端，还不行就把窗缩窄，保住用户要的朝向，而不是悄悄换一面墙
    while (overlapsExisting(wall.index, offsetCm, width)) {
      const wanted = offsetCm;
      const alternatives = [20, wall.lengthCm - width - 20].filter((o) => o >= 20 && !overlapsExisting(wall.index, o, width));
      if (alternatives.length) {
        offsetCm = Math.round(alternatives.sort((x, y) => Math.abs(x - wanted) - Math.abs(y - wanted))[0]);
        break;
      }
      width -= 20;
      if (width < 60) return;
      offsetCm = openingOffset(shell, wall, along, width);
    }
    const dims = type.includes('high') || type.includes('高')
      ? { sillHeightCm: 175, heightCm: 56, label: '高窗' }
      : type.includes('floor') || type.includes('落地')
        ? { sillHeightCm: 40, heightCm: 195, label: '落地窗' }
        : { sillHeightCm: 80, heightCm: 150, label: '采光窗' };
    openings.push({ id: `win-${i + 1}`, type: 'window', wallIndex: wall.index, offsetCm, widthCm: width, ...dims });
  };
  (spec.windows || []).slice(0, 4).forEach(addWindow);
  // 模型没给窗、或给的窗都不合法时，保证至少有一扇窗
  if (!openings.some((o) => o.type === 'window')) addWindow(defaultWindow, 0);

  // 功能区（卫浴 / 厨房 / 阳台地砖）
  const zones: FloorZone[] = [];
  const b = getPolygonBounds(polygon);
  for (const z of (spec.zones || []).slice(0, 3)) {
    const kindRaw = String(z?.kind || '').toLowerCase();
    const kind: ZoneKind | null = kindRaw.includes('bath') || kindRaw.includes('卫') ? 'bath' : kindRaw.includes('kitchen') || kindRaw.includes('厨') ? 'kitchen' : kindRaw.includes('balcony') || kindRaw.includes('阳台') ? 'balcony' : null;
    if (!kind || zones.some((e) => e.id === kind)) continue;
    const zw = Math.round(clamp(num(z?.widthCm, kind === 'balcony' ? W : 160), 90, kind === 'balcony' ? W : W * 0.55));
    const zd = Math.round(clamp(num(z?.depthCm, kind === 'balcony' ? 100 : 180), 90, D * 0.55));
    const preferred = parseCorner(z?.corner);
    const order = (['NW', 'NE', 'SW', 'SE'] as const).slice().sort((a, c) => (a === preferred ? -1 : c === preferred ? 1 : 0));
    for (const c of order) {
      const x = c.includes('W') ? b.minX : b.maxX - zw;
      const zz = c.includes('N') ? b.minZ : b.maxZ - zd;
      const rect: Rect2D = { minX: x, maxX: x + zw, minZ: zz, maxZ: zz + zd };
      if (!rectInsidePolygon(rect, polygon, 2)) continue;
      if (zones.some((e) => rectsCollide(rect, zoneRect(e), 1))) continue;
      zones.push({
        id: kind,
        label: kind === 'bath' ? '卫浴' : kind === 'kitchen' ? '厨房' : '阳台',
        x,
        z: zz,
        widthCm: zw,
        depthCm: zd,
        material: kind === 'bath' ? 'tile-bath' : kind === 'kitchen' ? 'tile-kitchen' : 'tile-balcony',
      });
      break;
    }
  }

  const areaSqm = Number(polygonAreaSqm(polygon).toFixed(1));
  const name = String(spec.name || '').trim().slice(0, 16) || 'AI 生成房间';
  return {
    id: `ai-${crypto.randomBytes(3).toString('hex')}`,
    name: `${name}（${areaSqm}㎡）`,
    shortName: name,
    tag: 'AI 生成',
    areaSqm,
    wallHeightCm: 260,
    wallThicknessCm: 16,
    polygon,
    zones,
    openings,
  };
}

/* ------------------------------------------------------------------ */
/* 把当前房间 / 家具描述给模型                                         */
/* ------------------------------------------------------------------ */

export function describeRoom(room: RoomTemplate): string {
  const b = getPolygonBounds(room.polygon);
  const W = Math.round(b.maxX - b.minX);
  const D = Math.round(b.maxZ - b.minZ);
  const walls = getWallSegments(room.polygon);
  const lines: string[] = [];
  const shape = room.polygon.length === 4 ? '矩形' : room.polygon.length === 6 ? 'L 型' : '多边形';
  lines.push(`名称：${room.shortName}；形状：${shape}；面宽(X) ${W}cm × 进深(Z) ${D}cm；面积 ${room.areaSqm}㎡`);
  if (room.polygon.length !== 4) {
    lines.push(`轮廓顶点(x,z)：${room.polygon.map((p) => `(${Math.round(p.x - b.minX)},${Math.round(p.z - b.minZ)})`).join(' ')}`);
  }
  for (const o of room.openings) {
    const w = walls[o.wallIndex];
    if (!w) continue;
    const mid = o.offsetCm + o.widthCm / 2;
    const px = w.start.x + w.dx * mid;
    const pz = w.start.z + w.dz * mid;
    const horizontal = Math.abs(w.dx) > 0.5;
    const along = horizontal ? (px - b.minX) / Math.max(1, W) : (pz - b.minZ) / Math.max(1, D);
    lines.push(`${o.type === 'door' ? '门' : '窗'}「${o.label || o.id}」：${SIDE_LABEL[wallSide(w)]}，along=${along.toFixed(2)}，宽 ${o.widthCm}cm${o.type === 'window' ? `，窗台高 ${o.sillHeightCm}cm` : ''}`);
  }
  for (const z of room.zones) {
    const kind = zoneKind(z);
    if (!kind) continue;
    lines.push(`功能区 zone="${kind}"（${z.label}）：x ${Math.round(z.x - b.minX)}~${Math.round(z.x - b.minX + z.widthCm)}，z ${Math.round(z.z - b.minZ)}~${Math.round(z.z - b.minZ + z.depthCm)}`);
  }
  return lines.join('\n');
}

function nearestWallSide(room: RoomTemplate, rect: Rect2D, rot: RotationDeg): WallSide | null {
  let best: { side: WallSide; dist: number } | null = null;
  for (const w of getWallSegments(room.polygon)) {
    const side = wallSide(w);
    const horizontal = Math.abs(w.dx) > 0.5;
    let dist: number;
    if (horizontal) {
      const lo = Math.min(w.start.x, w.end.x);
      const hi = Math.max(w.start.x, w.end.x);
      if (rect.maxX < lo || rect.minX > hi) continue;
      dist = side === 'N' ? rect.minZ - w.start.z : w.start.z - rect.maxZ;
    } else {
      const lo = Math.min(w.start.z, w.end.z);
      const hi = Math.max(w.start.z, w.end.z);
      if (rect.maxZ < lo || rect.minZ > hi) continue;
      dist = side === 'W' ? rect.minX - w.start.x : w.start.x - rect.maxX;
    }
    if (dist < -5 || dist > 18) continue;
    // 背靠的那面墙优先
    const score = dist - (rotForSide(side) === rot ? 30 : 0);
    if (!best || score < best.dist) best = { side, dist: score };
  }
  return best?.side || null;
}

function rectGap(a: Rect2D, b: Rect2D): number {
  const dx = Math.max(a.minX - b.maxX, b.minX - a.maxX, 0);
  const dz = Math.max(a.minZ - b.maxZ, b.minZ - a.maxZ, 0);
  return Math.hypot(dx, dz);
}

/** 推断已有家具的附属关系（椅子属于哪张桌子等），用于编辑时跟随移动 */
function inferAnchorUid(item: PlacedFurniture, all: PlacedFurniture[]): string | undefined {
  const cat = CATALOG_MAP[item.catalogId];
  if (!cat) return undefined;
  const anchorModels =
    cat.model === 'chair' ? CHAIR_ANCHOR_MODELS : cat.model === 'nightstand' ? BED_MODELS : cat.model === 'coffee-table' ? ['sofa'] : null;
  if (!anchorModels) return undefined;
  const rect = getFurnitureRect(item, cat);
  let best: { uid: string; gap: number } | null = null;
  for (const other of all) {
    if (other.uid === item.uid) continue;
    const oc = CATALOG_MAP[other.catalogId];
    if (!oc || !anchorModels.includes(oc.model)) continue;
    const gap = rectGap(rect, getFurnitureRect(other, oc));
    if (gap <= 60 && (!best || gap < best.gap)) best = { uid: other.uid, gap };
  }
  return best?.uid;
}

export function describeItems(room: RoomTemplate, items: PlacedFurniture[]): string {
  if (!items.length) return '（空房间，没有家具）';
  const b = getPolygonBounds(room.polygon);
  const W = Math.max(1, b.maxX - b.minX);
  const D = Math.max(1, b.maxZ - b.minZ);
  return items
    .map((it) => {
      const cat = CATALOG_MAP[it.catalogId];
      if (!cat) return null;
      const rect = getFurnitureRect(it, cat);
      const side = cat.walkable ? null : nearestWallSide(room, rect, it.rotation);
      const along = side === 'N' || side === 'S' ? (it.x - b.minX) / W : side ? (it.z - b.minZ) / D : null;
      const anchor = inferAnchorUid(it, items);
      const where = anchor
        ? `attachTo=${anchor}`
        : side
          ? `wall=${side} along=${(along as number).toFixed(2)}`
          : `wall=free pos=(${((it.x - b.minX) / W).toFixed(2)},${((it.z - b.minZ) / D).toFixed(2)})`;
      return `uid=${it.uid} | ${it.catalogId} | ${cat.name} | ${where}`;
    })
    .filter(Boolean)
    .join('\n');
}

/* ------------------------------------------------------------------ */
/* 清洗模型输出                                                        */
/* ------------------------------------------------------------------ */

export function normalizeItemSpecs(raw: unknown): { specs: LayoutItemSpec[]; unknown: string[] } {
  const specs: LayoutItemSpec[] = [];
  const unknown: string[] = [];
  const list = Array.isArray(raw) ? raw.slice(0, 40) : [];
  const usedKeys = new Set<string>();
  list.forEach((r, i) => {
    const o = coerceObject(r);
    if (!o) return;
    const uid = typeof o.uid === 'string' && o.uid.trim() ? o.uid.trim() : undefined;
    const catalogId = typeof o.catalogId === 'string' ? o.catalogId.trim() : '';
    if (!uid && !CATALOG_MAP[catalogId]) {
      if (catalogId) unknown.push(catalogId);
      return;
    }
    let key = typeof o.key === 'string' && o.key.trim() ? o.key.trim() : uid || `${catalogId}-${i}`;
    while (usedKeys.has(key)) key = `${key}_${i}`;
    usedKeys.add(key);
    const wallRaw = String(o.wall ?? '').trim().toLowerCase();
    const wall: LayoutItemSpec['wall'] = wallRaw === 'free' || wallRaw === 'center' || wallRaw.includes('中') ? 'free' : parseSide(o.wall) || undefined;
    const pos = coerceObject(o.pos);
    specs.push({
      key,
      catalogId,
      wall,
      along: o.along === undefined || o.along === null ? undefined : clamp(num(o.along, 0.5), 0, 1),
      pos: pos ? { x: clamp(num(pos.x, 0.5), 0, 1), z: clamp(num(pos.z, 0.5), 0, 1) } : undefined,
      attachTo: typeof o.attachTo === 'string' && o.attachTo.trim() ? o.attachTo.trim() : undefined,
      alignWith: typeof o.alignWith === 'string' && o.alignWith.trim() ? o.alignWith.trim() : undefined,
      zone: typeof o.zone === 'string' && o.zone.trim() ? o.zone.trim().toLowerCase() : undefined,
      uid,
      keep: o.keep === true,
    });
  });
  return { specs, unknown };
}

/* ------------------------------------------------------------------ */
/* 求解器                                                              */
/* ------------------------------------------------------------------ */

interface Entry {
  item: PlacedFurniture;
  cat: FurnitureCatalogItem;
  rect: Rect2D;
  key: string;
  anchorUid?: string;
  /** 'in:bath' 必须在卫浴区；'main' 不得进入卫浴/厨房区；'any' 不限制 */
  zoneRule: string;
  accessFree: boolean;
}

interface Cand {
  x: number;
  z: number;
  rotation: RotationDeg;
  score: number;
  /** 贴的是哪面墙（不靠墙的候选没有） */
  side?: WallSide;
}

/** 一轮摆放尝试：strict=不允许出现任何新问题；lockWall=只在模型指定的那面墙上找 */
interface PlacePass {
  strict: boolean;
  lockWall: boolean;
}

interface WorkSpec extends LayoutItemSpec {
  cat: FurnitureCatalogItem;
  /** 重新摆放时尽量靠近原位置 */
  near?: Point2D;
  children: WorkSpec[];
  done?: boolean;
  dropped?: boolean;
}

class Solver {
  readonly entries: Entry[] = [];
  private baseline = new Set<string>();
  private readonly walls: WallSegment[];
  private readonly bounds: Rect2D;
  private readonly zones: Array<{ kind: ZoneKind; rect: Rect2D }>;
  private evalCount = 0;

  constructor(
    private readonly room: RoomTemplate,
    private readonly mode: AccessibilityMode,
  ) {
    this.walls = getWallSegments(room.polygon);
    this.bounds = getPolygonBounds(room.polygon);
    this.zones = room.zones
      .map((z) => ({ kind: zoneKind(z), rect: zoneRect(z) }))
      .filter((z): z is { kind: ZoneKind; rect: Rect2D } => Boolean(z.kind));
  }

  items(): PlacedFurniture[] {
    return this.entries.map((e) => e.item);
  }

  hasZone(kind: string): boolean {
    return this.zones.some((z) => z.kind === kind);
  }

  private refresh() {
    const report = evaluateRoom(this.room, this.items(), CATALOG_MAP, this.mode);
    this.baseline = new Set(report.diagnostics.map((d) => d.id));
    for (const e of this.entries) e.accessFree = this.accessFree(e, this.entries);
  }

  makeEntry(item: PlacedFurniture, cat: FurnitureCatalogItem, key: string, zoneRule: string, anchorUid?: string): Entry {
    return { item, cat, rect: getFurnitureRect(item, cat), key, zoneRule, anchorUid, accessFree: false };
  }

  commit(entry: Entry) {
    this.entries.push(entry);
    this.refresh();
  }

  mark(): number {
    return this.entries.length;
  }

  rollback(mark: number) {
    if (this.entries.length === mark) return;
    this.entries.length = mark;
    this.refresh();
  }

  /** 整体替换已落位列表（用于局部重排失败后的还原） */
  reset(entries: Entry[]) {
    this.entries.length = 0;
    this.entries.push(...entries);
    this.refresh();
  }

  newDiagnostics(ignore: Set<string>): Array<{ id: string; uids: string[] }> {
    return evaluateRoom(this.room, this.items(), CATALOG_MAP, this.mode).diagnostics.filter((d) => !ignore.has(d.id));
  }

  /** 以家具自身坐标系（侧向 lat、正面 fr）描述的矩形，换算成房间坐标 */
  private localRect(e: Entry, lat0: number, lat1: number, fr0: number, fr1: number): Rect2D {
    const f = frontDir(e.item.rotation);
    const l = lateralDir(e.item.rotation);
    const p = (lat: number, fr: number) => ({ x: e.item.x + l.x * lat + f.x * fr, z: e.item.z + l.z * lat + f.z * fr });
    const a = p(lat0, fr0);
    const c = p(lat1, fr1);
    return { minX: Math.min(a.x, c.x), maxX: Math.max(a.x, c.x), minZ: Math.min(a.z, c.z), maxZ: Math.max(a.z, c.z) };
  }

  /** 使用净空的候选区域：任意一组完全空闲即可 */
  private accessAlternatives(e: Entry): Rect2D[] {
    const hw = e.cat.widthCm / 2;
    const hd = e.cat.depthCm / 2;
    if (BED_MODELS.includes(e.cat.model)) {
      // 床：左侧、右侧或床尾至少有一处能上下床（床头 55cm 让给床头柜）
      return [
        this.localRect(e, hw, hw + 45, -hd + 55, hd - 6),
        this.localRect(e, -hw - 45, -hw, -hd + 55, hd - 6),
        this.localRect(e, -hw + 6, hw - 6, hd, hd + 50),
      ];
    }
    const depth = FRONT_ACCESS_CM[e.cat.model];
    return depth ? [this.localRect(e, -hw + 6, hw - 6, hd, hd + depth)] : [];
  }

  private accessFree(e: Entry, all: Entry[]): boolean {
    const alts = this.accessAlternatives(e);
    if (!alts.length) return true;
    return alts.some((alt) => {
      if (!rectInsidePolygon(alt, this.room.polygon, 2)) return false;
      for (const other of all) {
        if (other === e || other.cat.walkable || other.cat.model === 'grab-bar') continue;
        if (other.anchorUid === e.item.uid) continue;
        if (rectsCollide(alt, other.rect, 3)) return false;
      }
      return true;
    });
  }

  private zoneOk(e: Entry): boolean {
    if (e.zoneRule === 'any') return true;
    if (e.zoneRule.startsWith('in:')) {
      const kind = e.zoneRule.slice(3);
      return this.zones.some((z) => z.kind === kind && rectInsideRect(e.rect, z.rect));
    }
    for (const z of this.zones) {
      const o = rectOverlap(e.rect, z.rect);
      if (!o || o.w <= 10 || o.d <= 10) continue;
      if (z.kind === 'bath' || z.kind === 'kitchen') return false;
      if (z.kind === 'balcony' && NO_BALCONY_MODELS.includes(e.cat.model)) return false;
    }
    return true;
  }

  fits(e: Entry, strict: boolean): boolean {
    if (!rectInsidePolygon(e.rect, this.room.polygon, 3)) return false;
    if (!this.zoneOk(e)) return false;
    if (e.cat.walkable) return true;
    for (const other of this.entries) {
      if (!other.cat.walkable && rectsCollide(e.rect, other.rect, 3)) return false;
    }
    const all = [...this.entries, e];
    if (!this.accessFree(e, all)) return false;
    for (const other of this.entries) {
      if (other.accessFree && !this.accessFree(other, all)) return false;
    }
    this.evalCount++;
    const report = evaluateRoom(this.room, [...this.items(), e.item], CATALOG_MAP, this.mode);
    for (const d of report.diagnostics) {
      if (this.baseline.has(d.id)) continue;
      if (strict || d.severity === 'error') return false;
    }
    return true;
  }

  /** 贴墙候选位置 */
  wallCandidates(
    cat: FurnitureCatalogItem,
    opts: {
      wall?: WallSide;
      along?: number;
      target?: Entry;
      facingTarget?: boolean;
      near?: Point2D;
      sideways?: boolean;
    },
  ): Cand[] {
    const out: Cand[] = [];
    const b = this.bounds;
    const targetFront = opts.target ? frontDir(opts.target.item.rotation) : null;
    for (const w of this.walls) {
      const side = wallSide(w);
      const inward = { x: -w.nx, z: -w.nz };
      const horizontal = Math.abs(w.dx) > 0.5;
      // 单人床 / 上下铺 / 婴儿床：默认长边贴墙（省面积）；双人床：默认床头靠墙（两侧可上下床）
      const narrowBed = Boolean(opts.sideways) && cat.widthCm <= 120;
      const variants: Array<{ alongLen: number; perp: number; rot: RotationDeg; penalty: number }> = [
        { alongLen: cat.widthCm, perp: cat.depthCm, rot: rotForSide(side), penalty: narrowBed ? 300 : 0 },
      ];
      if (opts.sideways) {
        const penalty = narrowBed ? 0 : 400;
        variants.push({ alongLen: cat.depthCm, perp: cat.widthCm, rot: (((rotForSide(side) + 90) % 360) as RotationDeg), penalty });
        variants.push({ alongLen: cat.depthCm, perp: cat.widthCm, rot: (((rotForSide(side) + 270) % 360) as RotationDeg), penalty });
      }
      for (const v of variants) {
        if (w.lengthCm < v.alongLen + 2) continue;
        let base = v.penalty;
        if (opts.wall && side !== opts.wall) base += 2000;
        if (opts.facingTarget && targetFront && (Math.abs(inward.x + targetFront.x) > 0.1 || Math.abs(inward.z + targetFront.z) > 0.1)) base += 3000;
        const tMin = v.alongLen / 2 + 1;
        const tMax = w.lengthCm - v.alongLen / 2 - 1;
        const ts: number[] = [];
        for (let t = tMin; t < tMax; t += 10) ts.push(t);
        ts.push(tMax);
        for (const t of ts) {
          const cx = w.start.x + w.dx * t + inward.x * (v.perp / 2 + 2);
          const cz = w.start.z + w.dz * t + inward.z * (v.perp / 2 + 2);
          const axis = horizontal ? cx : cz;
          let score = base;
          if (opts.target) {
            const tc = opts.target.item;
            score += opts.wall || opts.facingTarget ? Math.abs(axis - (horizontal ? tc.x : tc.z)) : Math.hypot(cx - tc.x, cz - tc.z);
          } else if (opts.along !== undefined) {
            const want = horizontal ? b.minX + opts.along * (b.maxX - b.minX) : b.minZ + opts.along * (b.maxZ - b.minZ);
            score += Math.abs(axis - want);
          } else if (opts.near) {
            score += Math.hypot(cx - opts.near.x, cz - opts.near.z);
          } else {
            // 没有偏好时优先塞墙角，留出中间的活动空间
            score += Math.min(t - tMin, tMax - t) * 0.5;
          }
          // 高柜不要挡窗
          if (cat.heightCm > 120) {
            for (const o of this.room.openings) {
              if (o.type !== 'window' || o.wallIndex !== w.index || o.sillHeightCm > cat.heightCm) continue;
              const ov = Math.min(t + v.alongLen / 2, o.offsetCm + o.widthCm) - Math.max(t - v.alongLen / 2, o.offsetCm);
              if (ov > 15) score += 800;
            }
          }
          out.push({ x: Math.round(cx), z: Math.round(cz), rotation: v.rot, score, side });
        }
      }
    }
    return out.sort((a, c) => a.score - c.score);
  }

  /** 不靠墙的候选位置（四周留出可绕行的空间） */
  freeCandidates(cat: FurnitureCatalogItem, pref: Point2D, margin: number): Cand[] {
    const out: Cand[] = [];
    const b = this.bounds;
    const roomWide = b.maxX - b.minX >= b.maxZ - b.minZ;
    const itemWide = cat.widthCm >= cat.depthCm;
    const rots: RotationDeg[] = roomWide === itemWide ? [0, 90] : [90, 0];
    rots.forEach((rotation, ri) => {
      for (let z = b.minZ + 20; z <= b.maxZ - 20; z += 10) {
        for (let x = b.minX + 20; x <= b.maxX - 20; x += 10) {
          const rect = getFurnitureRect({ uid: '', catalogId: cat.id, x, z, rotation }, cat);
          if (!rectInsidePolygon(expandRect(rect, margin), this.room.polygon, 2)) continue;
          out.push({ x, z, rotation, score: Math.hypot(x - pref.x, z - pref.z) + ri * 5 });
        }
      }
    });
    return out.sort((a, c) => a.score - c.score);
  }

  prefPoint(spec: LayoutItemSpec): Point2D {
    const b = this.bounds;
    const px = spec.pos?.x ?? 0.5;
    const pz = spec.pos?.z ?? 0.5;
    return { x: b.minX + px * (b.maxX - b.minX), z: b.minZ + pz * (b.maxZ - b.minZ) };
  }

  /** 各面墙最长的空闲墙段，反馈给模型用于修正 */
  freeWallSummary(): string {
    const parts: string[] = [];
    for (const side of SIDES) {
      let best = 0;
      for (const w of this.walls.filter((x) => wallSide(x) === side)) {
        const horizontal = Math.abs(w.dx) > 0.5;
        const busy: Array<[number, number]> = [];
        for (const e of this.entries) {
          if (e.cat.walkable) continue;
          const r = e.rect;
          const dist = side === 'N' ? r.minZ - w.start.z : side === 'S' ? w.start.z - r.maxZ : side === 'W' ? r.minX - w.start.x : w.start.x - r.maxX;
          if (dist > 60 || dist < -5) continue;
          const a0 = horizontal ? r.minX : r.minZ;
          const a1 = horizontal ? r.maxX : r.maxZ;
          const s0 = horizontal ? Math.min(w.start.x, w.end.x) : Math.min(w.start.z, w.end.z);
          busy.push([a0 - s0, a1 - s0]);
        }
        for (const o of this.room.openings) {
          if (o.wallIndex !== w.index || o.type !== 'door') continue;
          const s = w.dx + w.dz > 0 ? o.offsetCm : w.lengthCm - o.offsetCm - o.widthCm;
          busy.push([s, s + o.widthCm]);
        }
        busy.sort((a, c) => a[0] - c[0]);
        let cursor = 0;
        for (const [s, e] of busy) {
          if (s > cursor) best = Math.max(best, s - cursor);
          cursor = Math.max(cursor, e);
        }
        best = Math.max(best, w.lengthCm - cursor);
      }
      parts.push(`${SIDE_LABEL[side]}约 ${Math.max(0, Math.round(best))}cm`);
    }
    return parts.join('，');
  }
}

function defaultZoneRule(cat: FurnitureCatalogItem, spec: LayoutItemSpec, solver: Solver): string[] {
  const asked = spec.zone && ['bath', 'kitchen', 'balcony'].includes(spec.zone) && solver.hasZone(spec.zone) ? spec.zone : null;
  if (asked) {
    // 卫浴洁具只能在卫浴区；其余放不进指定区时退回主空间
    // 马桶、洗手台、淋浴房只能在卫浴区，放不进就省略并反馈给模型；其余放不进指定区时退回主空间
    return cat.category === 'bath' && cat.model !== 'washer' && asked === 'bath' ? [`in:${asked}`] : [`in:${asked}`, 'main', 'any'];
  }
  if (cat.model === 'grab-bar' || cat.model === 'washer') {
    return solver.hasZone('bath') ? ['in:bath', 'any'] : ['any'];
  }
  if (cat.category === 'bath') return solver.hasZone('bath') ? ['in:bath'] : ['main'];
  if (cat.category === 'kitchen') return solver.hasZone('kitchen') ? ['in:kitchen', 'main'] : ['main'];
  return ['main'];
}

/**
 * 摆放顺序会影响结果（先放的家具占住位置后，后放的可能被挤到别的墙）。
 * 单次求解只要十几毫秒，所以换多种顺序各解一遍，取问题最少的那个。
 */
export function solveLayout(
  room: RoomTemplate,
  rawSpecs: LayoutItemSpec[],
  existing: PlacedFurniture[],
  mode: AccessibilityMode,
): SolveResult {
  const clone = () => rawSpecs.map((s) => ({ ...s, pos: s.pos ? { ...s.pos } : undefined }));
  const mainKeys = rawSpecs
    .filter((s) => {
      const cat = CATALOG_MAP[s.catalogId];
      return cat && !cat.walkable && !s.keep && !['bath', 'kitchen', 'decor', 'pet', 'elderly'].includes(cat.category) && !['chair', 'nightstand', 'coffee-table'].includes(cat.model);
    })
    .map((s) => s.key)
    .slice(0, 8);
  const orders: string[][] = [[], ...mainKeys.map((k) => [k]), [...mainKeys].reverse()];
  for (let i = 0; i + 1 < mainKeys.length; i++) orders.push([mainKeys[i + 1], mainKeys[i]]);

  let best: (SolveResult & { penalty: number }) | null = null;
  for (const order of orders) {
    const result = solveOnce(room, clone(), existing, mode, order);
    if (!best || result.penalty < best.penalty) best = result;
    if (best.penalty === 0) break;
  }
  const { penalty: _penalty, ...rest } = best as SolveResult & { penalty: number };
  return rest;
}

function solveOnce(
  room: RoomTemplate,
  rawSpecs: LayoutItemSpec[],
  existing: PlacedFurniture[],
  mode: AccessibilityMode,
  firstKeys: string[],
): SolveResult & { penalty: number } {
  const solver = new Solver(room, mode);
  const dropped: DroppedItem[] = [];
  const adjustments: string[] = [];
  const existingByUid = new Map(existing.map((it) => [it.uid, it]));
  const byKey = new Map<string, Entry>();
  const register = (e: Entry) => {
    byKey.set(e.key, e);
    byKey.set(e.item.uid, e);
  };
  const newUid = () => `ai-${crypto.randomBytes(4).toString('hex')}`;

  // 1) 整理 spec：补全已有家具信息，区分「原位保留」与「需要重新摆放」
  const work: WorkSpec[] = [];
  const fixed: Array<{ spec: LayoutItemSpec; item: PlacedFurniture }> = [];
  const seenUids = new Set<string>();
  for (const s of rawSpecs) {
    const old = s.uid ? existingByUid.get(s.uid) : undefined;
    if (s.uid && (!old || seenUids.has(s.uid))) {
      // 引用了不存在的 uid：当作新家具处理（前提是给了合法的 catalogId）
      if (!CATALOG_MAP[s.catalogId]) continue;
      s.uid = undefined;
    }
    if (old) seenUids.add(old.uid);
    const catalogId = CATALOG_MAP[s.catalogId] ? s.catalogId : old?.catalogId || '';
    const cat = CATALOG_MAP[catalogId];
    if (!cat) continue;
    const hasPlacement = Boolean(s.wall || s.along !== undefined || s.pos || s.attachTo || s.alignWith);
    if (old && catalogId === old.catalogId && !s.relocate && (s.keep || !hasPlacement)) {
      fixed.push({ spec: s, item: old });
      continue;
    }
    work.push({ ...s, uid: old ? old.uid : newUid(), catalogId, cat, near: old ? { x: old.x, z: old.z } : undefined, children: [] });
  }

  // 主家具被移动 / 替换时，原本跟着它的椅子、床头柜、茶几一并跟随
  const movingUids = new Set(work.map((w) => w.uid as string));
  for (let i = fixed.length - 1; i >= 0; i--) {
    const anchorUid = inferAnchorUid(fixed[i].item, existing);
    if (anchorUid && movingUids.has(anchorUid)) {
      const { spec, item } = fixed[i];
      fixed.splice(i, 1);
      work.push({ ...spec, uid: item.uid, catalogId: item.catalogId, cat: CATALOG_MAP[item.catalogId], attachTo: anchorUid, keep: false, children: [] });
    }
  }

  for (const f of fixed) {
    const cat = CATALOG_MAP[f.item.catalogId];
    const e = solver.makeEntry({ ...f.item }, cat, f.spec.key, 'any', inferAnchorUid(f.item, existing));
    solver.commit(e);
    register(e);
  }

  // 2) 建立附属关系
  const findWork = (ref: string | undefined, models?: string[]): WorkSpec | undefined => {
    if (!ref) return undefined;
    const r = ref.toLowerCase();
    return (
      work.find((w) => w.key.toLowerCase() === r || w.uid === ref) ||
      work.find((w) => (w.catalogId.toLowerCase() === r || w.cat.model === r || w.catalogId.toLowerCase().startsWith(`${r}-`)) && (!models || models.includes(w.cat.model)))
    );
  };
  const anchorModelsFor = (cat: FurnitureCatalogItem): string[] | null =>
    cat.model === 'chair' ? CHAIR_ANCHOR_MODELS : cat.model === 'nightstand' ? BED_MODELS : cat.model === 'coffee-table' ? ['sofa'] : null;

  const roots: WorkSpec[] = [];
  const pendingFixedAnchor: WorkSpec[] = [];
  for (const w of work) {
    const models = anchorModelsFor(w.cat);
    const isAccessory = Boolean(models) || (w.cat.model === 'rug' && Boolean(w.attachTo));
    if (!isAccessory) {
      roots.push(w);
      continue;
    }
    let parent = findWork(w.attachTo, models || undefined);
    if (parent === w) parent = undefined;
    if (!parent && w.attachTo && byKey.has(w.attachTo)) {
      pendingFixedAnchor.push(w); // 附属于一件原位保留的家具
      continue;
    }
    if (!parent && models) {
      // 模型没写 attachTo：自动配给还缺附属件的主家具
      const capacity = (p: WorkSpec) => (w.cat.model === 'chair' ? (DINING_MODELS.includes(p.cat.model) ? 4 : 1) : w.cat.model === 'nightstand' ? 2 : 1);
      parent = work.find((p) => p !== w && models.includes(p.cat.model) && p.children.filter((c) => c.cat.model === w.cat.model).length < capacity(p));
    }
    if (parent) parent.children.push(w);
    else if (models && w.cat.model !== 'coffee-table') {
      // 找不到主家具：尝试挂到原位保留的家具上
      const fixedAnchor = solver.entries.find((e) => models.includes(e.cat.model));
      if (fixedAnchor) {
        w.attachTo = fixedAnchor.item.uid;
        pendingFixedAnchor.push(w);
      } else roots.push(w);
    } else roots.push(w);
  }

  const drop = (w: WorkSpec, reason: string) => {
    w.done = true;
    w.dropped = true;
    dropped.push({ key: w.key, catalogId: w.catalogId, name: w.cat.name, reason });
    for (const c of w.children) if (!c.done) drop(c, `所属的「${w.cat.name}」没能放下`);
  };

  const toEntry = (w: WorkSpec, c: Cand, zoneRule: string, anchorUid?: string): Entry =>
    solver.makeEntry({ uid: w.uid as string, catalogId: w.catalogId, x: c.x, z: c.z, rotation: c.rotation }, w.cat, w.key, zoneRule, anchorUid);

  const finalize = (w: WorkSpec, e: Entry) => {
    w.done = true;
    register(e);
  };

  /** 附属件相对主家具的候选位置 */
  const accessoryCandidates = (w: WorkSpec, anchor: Entry): Cand[] => {
    const a = anchor.item;
    const ac = anchor.cat;
    const f = frontDir(a.rotation);
    const l = lateralDir(a.rotation);
    const halfFront = ac.depthCm / 2;
    const halfSide = ac.widthCm / 2;
    const at = (dir: Point2D, dist: number, lat = 0): Point2D => ({
      x: Math.round(a.x + dir.x * dist + l.x * lat),
      z: Math.round(a.z + dir.z * dist + l.z * lat),
    });
    const out: Cand[] = [];
    if (w.cat.model === 'chair') {
      const seat = (dir: Point2D, half: number, lat = 0) => {
        const p = at(dir, half + w.cat.depthCm / 2 + 3, lat);
        out.push({ ...p, rotation: rotFromFront({ x: -dir.x, z: -dir.z }), score: out.length });
      };
      if (DINING_MODELS.includes(ac.model)) {
        const offsets = ac.model === 'dining-table-rect' && ac.widthCm >= 110 ? [-ac.widthCm / 4, ac.widthCm / 4] : [0];
        for (const o of offsets) seat(f, halfFront, o);
        for (const o of offsets) seat({ x: -f.x, z: -f.z }, halfFront, o);
        // 侧边座位：侧向即 lateral 方向
        const sideSeat = (sign: number) => {
          const dir = { x: l.x * sign, z: l.z * sign };
          const dist = halfSide + w.cat.depthCm / 2 + 3;
          out.push({ x: Math.round(a.x + dir.x * dist), z: Math.round(a.z + dir.z * dist), rotation: rotFromFront({ x: -dir.x, z: -dir.z }), score: out.length });
        };
        sideSeat(1);
        sideSeat(-1);
      } else {
        seat(f, halfFront);
      }
    } else if (w.cat.model === 'nightstand') {
      for (const sign of [1, -1]) {
        const lat = sign * (halfSide + w.cat.widthCm / 2 + 3);
        const p = at({ x: -f.x, z: -f.z }, halfFront - w.cat.depthCm / 2, lat);
        out.push({ ...p, rotation: a.rotation, score: out.length });
      }
    } else if (w.cat.model === 'coffee-table') {
      for (const gap of [35, 26]) {
        const p = at(f, halfFront + gap + w.cat.depthCm / 2);
        out.push({ ...p, rotation: a.rotation, score: out.length });
      }
    } else if (w.cat.model === 'rug') {
      const rugHalf = w.cat.depthCm / 2;
      const dists = BED_MODELS.includes(ac.model) ? [halfFront * 0.5, 0] : [halfFront + rugHalf - 25, halfFront, 0];
      for (const d of dists) for (const rot of [a.rotation, (((a.rotation + 90) % 360) as RotationDeg)]) out.push({ ...at(f, d), rotation: rot, score: out.length });
    }
    return out;
  };

  const placeAccessory = (w: WorkSpec, anchor: Entry, strictOnly: boolean): boolean => {
    const cands = accessoryCandidates(w, anchor);
    for (const strict of strictOnly ? [true] : [true, false]) {
      for (const c of cands) {
        const e = toEntry(w, c, 'any', anchor.item.uid);
        if (solver.fits(e, strict)) {
          solver.commit(e);
          finalize(w, e);
          return true;
        }
      }
    }
    return false;
  };

  const mainCandidates = (w: WorkSpec): Cand[] => {
    const target = byKey.get(w.alignWith || '') || byKey.get(w.attachTo || '');
    const isScreen = SCREEN_MODELS.includes(w.cat.model);
    // 电视 / 幕布必须在观看者正对面，由几何关系决定墙面，不采用模型写的 wall
    if (isScreen && target && w.wall !== 'free') w.wall = undefined;
    const wantsFree = w.wall === 'free' || (!w.wall && FREE_DEFAULT_MODELS.includes(w.cat.model));
    if (wantsFree) {
      const pref = target && !w.pos ? { x: target.item.x, z: target.item.z } : w.near && !w.pos ? w.near : solver.prefPoint(w);
      const margin = w.cat.walkable ? 0 : 45;
      const free = solver.freeCandidates(w.cat, pref, margin);
      return free.length ? free : solver.freeCandidates(w.cat, pref, 0);
    }
    return solver.wallCandidates(w.cat, {
      wall: w.wall as WallSide | undefined,
      along: w.along,
      target,
      facingTarget: Boolean(target && isScreen),
      near: w.near,
      sideways: BED_MODELS.includes(w.cat.model),
    });
  };

  /**
   * 摆放一件主家具及其附属件。
   * allOrNothing：任何附属件放不下就整体失败并还原（用于局部重排）；否则放不下的附属件记为省略。
   */
  const tryPlaceRoot = (w: WorkSpec, passes: PlacePass[], allOrNothing: boolean, accept?: () => boolean): boolean => {
    const rules = defaultZoneRule(w.cat, w, solver);
    // 必须进功能区的家具，位置由功能区决定；模型写的 wall 往往和功能区的实际位置对不上，不采用
    if (rules[0].startsWith('in:')) w.wall = undefined;
    const kids = w.children.filter((c) => !c.dropped);
    const required = kids.filter((c) => c.cat.model === 'chair' || c.cat.model === 'coffee-table');
    const optional = kids.filter((c) => !required.includes(c));
    const allCands = mainCandidates(w);
    const wallLockable = Boolean(w.wall && w.wall !== 'free' && allCands.some((c) => c.side === w.wall));

    const undoKids = (list: WorkSpec[], mark: number) => {
      for (const kid of list) {
        kid.done = false;
        byKey.delete(kid.key);
        byKey.delete(kid.uid as string);
      }
      solver.rollback(mark);
    };

    /** 主家具已 commit 后，摆放其余附属件 */
    const finishChildren = (anchor: Entry, pending: WorkSpec[], strict: boolean): boolean => {
      for (const c of pending) {
        if (c.done) continue;
        if (placeAccessory(c, anchor, allOrNothing && strict)) continue;
        if (allOrNothing) return false;
        drop(c, `「${w.cat.name}」旁边没有足够空间`);
      }
      return true;
    };

    // 「主家具放下了但必配的椅子/茶几放不下」只作为最后的兜底：宁可换墙，也不要一张没有椅子的书桌
    let lastResort: { cand: Cand; rule: string } | null = null;
    for (const rule of rules) {
      for (const { strict, lockWall } of passes) {
        if (lockWall && !wallLockable) continue;
        const cands = lockWall ? allCands.filter((c) => c.side === w.wall) : allCands;
        let fallback: Cand | null = null;
        let tried = 0;
        for (const c of cands) {
          const e = toEntry(w, c, rule);
          if (!solver.fits(e, strict)) continue;
          if (!fallback) fallback = c;
          if (++tried > (accept ? 80 : 24)) break;
          // 书桌必须连椅子一起放得下，否则换下一个位置
          const mark = solver.mark();
          solver.commit(e);
          const placedKids: WorkSpec[] = [];
          let ok = true;
          for (const kid of required) {
            if (placeAccessory(kid, e, strict)) placedKids.push(kid);
            else {
              ok = false;
              break;
            }
          }
          if (ok && allOrNothing) {
            const before = optional.filter((k) => !k.done);
            ok = finishChildren(e, optional, strict);
            if (!ok) placedKids.push(...before.filter((k) => k.done));
          }
          if (ok && accept && !accept()) {
            ok = false;
            placedKids.push(...kids.filter((k) => k.done && !placedKids.includes(k)));
          }
          if (ok) {
            finalize(w, e);
            noteAdjust(w, e);
            if (!allOrNothing) finishChildren(e, optional, strict);
            return true;
          }
          undoKids(placedKids, mark);
        }
        if (fallback && !lastResort) lastResort = { cand: fallback, rule };
      }
    }
    if (lastResort && !allOrNothing) {
      const e = toEntry(w, lastResort.cand, lastResort.rule);
      solver.commit(e);
      finalize(w, e);
      noteAdjust(w, e);
      finishChildren(e, [...required, ...optional], false);
      return true;
    }
    return false;
  };

  const placeRoot = (w: WorkSpec): void => {
    // 优先尊重模型指定的墙面（哪怕暂时有窄过道，后面的局部重排会去挪别的家具），实在不行再换墙
    const passes: PlacePass[] = [
      { strict: true, lockWall: true },
      { strict: false, lockWall: true },
      { strict: true, lockWall: false },
      { strict: false, lockWall: false },
    ];
    if (tryPlaceRoot(w, passes, false)) return;
    const bathOnly = w.cat.category === 'bath' && w.cat.model !== 'washer' && solver.hasZone('bath');
    drop(
      w,
      bathOnly
        ? '卫浴区放不下（需加大卫浴区或减少洁具）'
        : w.wall && w.wall !== 'free'
          ? `${SIDE_LABEL[w.wall]}及其它墙面都没有足够空间（含通道、开门与使用净空）`
          : '房间内没有足够空间（含通道、开门与使用净空）',
    );
  };

  const noteAdjust = (w: WorkSpec, e: Entry) => {
    const target = byKey.get(w.alignWith || '');
    if (target && SCREEN_MODELS.includes(w.cat.model)) {
      const tf = frontDir(target.item.rotation);
      const sf = frontDir(e.item.rotation);
      if (Math.abs(tf.x + sf.x) > 0.1 || Math.abs(tf.z + sf.z) > 0.1) {
        adjustments.push(`「${w.cat.name}」没能放到「${target.cat.name}」正对面的墙上（那面墙没有合适位置）`);
      }
    }
    if (e.zoneRule === 'main' && w.zone && solver.hasZone(w.zone)) {
      adjustments.push(`「${w.cat.name}」放不进指定的功能区，已放在主空间`);
    }
    if (!w.wall || w.wall === 'free' || e.cat.walkable) return;
    const actual = nearestWallSide(room, e.rect, e.item.rotation);
    if (actual && actual !== w.wall) adjustments.push(`「${w.cat.name}」在${SIDE_LABEL[w.wall]}放不下，已改放${SIDE_LABEL[actual]}`);
  };

  // 模型经常忘了写电视 / 幕布对着谁：没写（或写的对象不存在）时默认对着沙发，没有沙发就对着床
  for (const w of roots) {
    if (!SCREEN_MODELS.includes(w.cat.model)) continue;
    if (w.alignWith && (byKey.has(w.alignWith) || findWork(w.alignWith))) continue;
    for (const models of [['sofa'], BED_MODELS]) {
      const viewer = roots.find((r) => models.includes(r.cat.model));
      const placed = solver.entries.find((e) => models.includes(e.cat.model));
      if (viewer || placed) {
        w.alignWith = viewer ? viewer.key : (placed as Entry).item.uid;
        break;
      }
    }
  }

  // 3) 摆放顺序：功能区洁具 → 大件 → 依赖其它家具定位的 → 软装
  const priority = (w: WorkSpec): number => {
    const area = w.cat.widthCm * w.cat.depthCm;
    if (SCREEN_MODELS.includes(w.cat.model) && w.alignWith) {
      // 电视 / 幕布只能放在观看者正对面那面墙上，位置没得选：紧跟在观看者后面放，
      // 既不能抢在观看者前面（那时还不知道该对着哪），也别让其它柜子先把那面墙占了
      const viewer = findWork(w.alignWith);
      if (viewer && viewer !== w && !SCREEN_MODELS.includes(viewer.cat.model)) return priority(viewer) + 0.5;
    }
    const forced = firstKeys.indexOf(w.key);
    if (forced >= 0) return -1e7 + forced;
    if (w.cat.walkable) return 5e6;
    if (w.alignWith || (w.attachTo && !anchorModelsFor(w.cat))) return 3e6 - area;
    if (w.cat.category === 'bath' || w.cat.category === 'kitchen') return 0 - area;
    if (['decor', 'pet', 'elderly'].includes(w.cat.category)) return 2e6 - area;
    return 1e6 - area;
  };
  roots.sort((a, c) => priority(a) - priority(c));
  for (const w of roots) placeRoot(w);

  // 4) 挂在原位保留家具上的附属件
  for (const w of pendingFixedAnchor) {
    const anchor = byKey.get(w.attachTo || '');
    if (anchor && (anchorModelsFor(w.cat) || w.cat.model === 'rug')) {
      if (!placeAccessory(w, anchor, false)) drop(w, `「${anchor.cat.name}」旁边没有足够空间`);
    } else placeRoot(w);
  }

  // 5) 局部重排：后放的家具可能和先放的家具挤出窄过道，或把某个区域围成走不进去的死角。
  //    逐个把主家具拿起来，在其它家具已就位的前提下重新找位置，只接受「问题总数变少」的结果。
  const preExisting = new Set(evaluateRoom(room, fixed.map((f) => f.item), CATALOG_MAP, mode).diagnostics.map((d) => d.id));
  const preBlocked = new Set(planDailyRoutine(room, fixed.map((f) => f.item), CATALOG_MAP, mode).blockedSteps.map((b) => b.label));
  const blockedCount = () => planDailyRoutine(room, solver.items(), CATALOG_MAP, mode).blockedSteps.filter((b) => !preBlocked.has(b.label)).length;
  const problemCount = () => solver.newDiagnostics(preExisting).length + blockedCount() * 3;
  const rootOf = new Map<string, WorkSpec>();
  for (const w of work) {
    if (w.dropped) continue;
    const parent = work.find((p) => p.children.includes(w));
    rootOf.set(w.uid as string, parent && !parent.dropped ? parent : w);
  }
  const movableRoots = [...new Set(rootOf.values())].sort((a, c) => a.cat.widthCm * a.cat.depthCm - c.cat.widthCm * c.cat.depthCm);
  for (let pass = 0; pass < 8; pass++) {
    const before = problemCount();
    if (!before) break;
    const diags = solver.newDiagnostics(preExisting);
    const involved = new Set(diags.flatMap((d) => d.uids).map((uid) => rootOf.get(uid)));
    // 先试直接涉事的家具（小件优先，大件尽量保持模型指定的位置）；动线被堵时所有家具都可能是元凶
    const candidates = [...movableRoots.filter((w) => involved.has(w)), ...(blockedCount() ? movableRoots.filter((w) => !involved.has(w)) : [])];
    let improved = false;
    for (const w of candidates) {
      const snapshot = solver.entries.slice();
      const kids = w.children.filter((c) => !c.dropped);
      const group = new Set<string>([w.uid as string, ...kids.map((c) => c.uid as string)]);
      solver.reset(snapshot.filter((e) => !group.has(e.item.uid)));
      for (const k of kids) k.done = false;
      // 有指定墙面的家具先只在那面墙上滑动，不行再换墙
      const passes: PlacePass[] = [{ strict: true, lockWall: true }, { strict: true, lockWall: false }];
      const noteCount = adjustments.length;
      if (tryPlaceRoot(w, passes, true, () => problemCount() < before)) {
        improved = true;
        break;
      }
      adjustments.length = noteCount;
      solver.reset(snapshot);
      for (const k of kids) k.done = true;
      for (const e of snapshot) register(e);
    }
    if (!improved) break;
  }

  const uniqueAdjustments = [...new Set(adjustments)];
  const remaining = evaluateRoom(room, solver.items(), CATALOG_MAP, mode).diagnostics.filter((d) => !preExisting.has(d.id));
  const penalty =
    dropped.reduce((sum, d) => sum + (['decor', 'pet'].includes(CATALOG_MAP[d.catalogId]?.category) ? 300 : 1000), 0) +
    remaining.reduce((sum, d) => sum + (d.severity === 'error' ? 500 : 60), 0) +
    blockedCount() * 400 +
    uniqueAdjustments.length * 100;
  return { items: solver.items(), dropped, adjustments: uniqueAdjustments, freeWalls: solver.freeWallSummary(), penalty };
}
