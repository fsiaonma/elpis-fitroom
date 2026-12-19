import { distPointToSegment, getFurnitureRect, getPolygonBounds, getThresholds, getWallSegments, pointInPolygon } from './spatial-client.js';

const CELL_CM = 12;
const AGENT_MIN_RADIUS_CM = 15;

function distPointToRect(p, r) {
  return Math.hypot(Math.max(r.minX - p.x, 0, p.x - r.maxX), Math.max(r.minZ - p.z, 0, p.z - r.maxZ));
}

export function planDailyRoutine(room, items, catalogMap, mode = 'standard') {
  const bounds = getPolygonBounds(room.polygon);
  const cols = Math.ceil((bounds.maxX - bounds.minX) / CELL_CM);
  const rows = Math.ceil((bounds.maxZ - bounds.minZ) / CELL_CM);
  const clearance = new Float32Array(cols * rows);
  const inside = new Uint8Array(cols * rows);
  const walls = getWallSegments(room.polygon);
  const obstacles = items
    .map((it) => {
      const cat = catalogMap[it.catalogId];
      return cat && !cat.walkable && cat.model !== 'grab-bar' ? getFurnitureRect(it, cat) : null;
    })
    .filter(Boolean);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const p = { x: bounds.minX + (c + 0.5) * CELL_CM, z: bounds.minZ + (r + 0.5) * CELL_CM };
      if (!pointInPolygon(p, room.polygon, 0.5)) continue;
      inside[idx] = 1;
      let minDist = Infinity;
      for (const w of walls) minDist = Math.min(minDist, distPointToSegment(p, w.start, w.end));
      for (const ob of obstacles) {
        minDist = Math.min(minDist, distPointToRect(p, ob));
        if (minDist <= 0) break;
      }
      clearance[idx] = minDist;
    }
  }

  const toWorld = (c, r) => ({ x: bounds.minX + (c + 0.5) * CELL_CM, z: bounds.minZ + (r + 0.5) * CELL_CM });
  const nearestCell = (target, maxR = 12) => {
    const tc = Math.round((target.x - bounds.minX) / CELL_CM - 0.5);
    const tr = Math.round((target.z - bounds.minZ) / CELL_CM - 0.5);
    let best = null, bestD = Infinity;
    for (let dr = -maxR; dr <= maxR; dr++) {
      for (let dc = -maxR; dc <= maxR; dc++) {
        const c = tc + dc, r = tr + dr;
        if (c < 0 || c >= cols || r < 0 || r >= rows) continue;
        const idx = r * cols + c;
        if (!inside[idx] || clearance[idx] < AGENT_MIN_RADIUS_CM) continue;
        const d = Math.hypot(dc, dr);
        if (d < bestD) { bestD = d; best = { c, r }; }
      }
    }
    return best;
  };
  const standNear = (rect) => {
    const cx = (rect.minX + rect.maxX) / 2, cz = (rect.minZ + rect.maxZ) / 2;
    // 四个方向都算候选，按净空从大到小排；最宽敞的那一侧可能是走不进去的死角，路由时会依次尝试
    const found = [];
    for (const cand of [{ x: cx, z: rect.maxZ + 28 }, { x: cx, z: rect.minZ - 28 }, { x: rect.minX - 28, z: cz }, { x: rect.maxX + 28, z: cz }]) {
      const cell = nearestCell(cand, 4);
      if (!cell) continue;
      found.push({ ...cell, clr: clearance[cell.r * cols + cell.c] });
    }
    found.sort((a, b) => b.clr - a.clr);
    if (found.length) return found.map((f) => toWorld(f.c, f.r));
    const fb = nearestCell({ x: cx, z: cz }, 14);
    return fb ? [toWorld(fb.c, fb.r)] : [];
  };

  const comfortRadius = getThresholds(mode).comfortCm / 2;
  const astar = (start, goal) => {
    const total = cols * rows;
    const g = new Float32Array(total).fill(Infinity);
    const f = new Float32Array(total).fill(Infinity);
    const prev = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const inOpen = new Uint8Array(total);
    const sIdx = start.r * cols + start.c, gIdx = goal.r * cols + goal.c;
    g[sIdx] = 0; f[sIdx] = Math.hypot(goal.c - start.c, goal.r - start.r);
    const open = [sIdx]; inOpen[sIdx] = 1;
    let closest = sIdx, closestH = f[sIdx];
    const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]];
    const rebuild = (end) => {
      const out = []; let cur = end;
      while (cur !== -1) { out.push({ c: cur % cols, r: Math.floor(cur / cols) }); cur = prev[cur]; }
      return out.reverse();
    };
    while (open.length) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (f[open[i]] < f[open[bi]]) bi = i;
      const cur = open[bi]; open[bi] = open[open.length - 1]; open.pop(); inOpen[cur] = 0;
      if (cur === gIdx) return { cells: rebuild(cur), reached: true };
      closed[cur] = 1;
      const cc = cur % cols, cr = Math.floor(cur / cols);
      for (const [dc, dr, cost] of dirs) {
        const nc = cc + dc, nr = cr + dr;
        if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
        const ni = nr * cols + nc;
        if (closed[ni] || !inside[ni] || clearance[ni] < AGENT_MIN_RADIUS_CM) continue;
        const pen = clearance[ni] < comfortRadius ? ((comfortRadius - clearance[ni]) / comfortRadius) * 2.2 : 0;
        const tg = g[cur] + cost + pen;
        if (tg < g[ni]) {
          prev[ni] = cur; g[ni] = tg;
          const h = Math.hypot(goal.c - nc, goal.r - nr);
          f[ni] = tg + h;
          if (h < closestH) { closestH = h; closest = ni; }
          if (!inOpen[ni]) { open.push(ni); inOpen[ni] = 1; }
        }
      }
    }
    return { cells: rebuild(closest), reached: false };
  };

  const findRole = (role) => items.find((it) => catalogMap[it.catalogId]?.role === role);
  const steps = [];
  const alternatives = new Map();
  const push = (id, label, emoji, it, role) => {
    if (!it) return;
    const pts = standNear(getFurnitureRect(it, catalogMap[it.catalogId]));
    if (!pts.length) return;
    steps.push({ id, label, emoji, target: pts[0], role });
    alternatives.set(id, pts);
  };
  push('wake', '起床', '🛏️', findRole('bed'), 'bed');
  push('brush', '刷牙洗漱', '🪥', findRole('vanity') || findRole('toilet'), 'vanity');
  push('cook', '做早饭', '🍳', findRole('kitchen') || findRole('fridge'), 'kitchen');
  const door = room.openings.find((o) => o.type === 'door');
  if (door && walls[door.wallIndex]) {
    const w = walls[door.wallIndex];
    const mx = w.start.x + w.dx * (door.offsetCm + door.widthCm / 2) - w.nx * 46;
    const mz = w.start.z + w.dz * (door.offsetCm + door.widthCm / 2) - w.nz * 46;
    const cell = nearestCell({ x: mx, z: mz }, 10);
    steps.push({ id: 'parcel', label: '开门拿快递', emoji: '📦', target: cell ? toWorld(cell.c, cell.r) : { x: mx, z: mz }, role: 'door' });
  }
  push('relax', '办公/摸鱼', '💻', findRole('desk') || findRole('sofa'), 'desk');

  const waypoints = [], blockedSteps = [];
  if (!steps.length) return { steps, waypoints, blockedSteps };
  // 起点（床边）也要选一个能走出去的位置
  const startAlts = alternatives.get(steps[0].id) || [];
  if (steps.length > 1 && startAlts.length > 1) {
    const goal = nearestCell((steps.find((st) => st.role === 'door') || steps[1]).target, 8);
    for (const alt of startAlts) {
      const cell = nearestCell(alt, 8);
      if (cell && goal && astar(cell, goal).reached) { steps[0].target = alt; break; }
    }
  }

  let curPt = steps[0].target;
  for (let i = 1; i < steps.length; i++) {
    const sc = nearestCell(curPt, 8);
    let gc = nearestCell(steps[i].target, 8);
    if (!sc || !gc) {
      blockedSteps.push({ stepIndex: i, label: steps[i].label, emoji: steps[i].emoji, stopPoint: curPt, targetPoint: steps[i].target });
      continue;
    }
    let res = astar(sc, gc);
    if (!res.reached) {
      // 换家具的另一侧试试，任何一侧走得到都算可达
      for (const alt of (alternatives.get(steps[i].id) || []).slice(1)) {
        const cell = nearestCell(alt, 8);
        if (!cell) continue;
        const attempt = astar(sc, cell);
        if (attempt.reached) { res = attempt; gc = cell; steps[i].target = alt; break; }
      }
    }
    res.cells.forEach((cell, k) => {
      const world = toWorld(cell.c, cell.r);
      const clr = clearance[cell.r * cols + cell.c];
      const isEnd = k < 2 || k > res.cells.length - 3;
      waypoints.push({ x: world.x, z: world.z, clearanceCm: Math.round(clr), passageWidthCm: Math.round(clr * 2), tight: !isEnd && clr < comfortRadius - 1, stepIndex: i });
    });
    if (!res.reached) {
      const last = res.cells[res.cells.length - 1] || sc;
      const stop = toWorld(last.c, last.r);
      blockedSteps.push({ stepIndex: i, label: steps[i].label, emoji: steps[i].emoji, stopPoint: stop, targetPoint: steps[i].target });
      curPt = stop;
    } else curPt = steps[i].target;
  }
  return { steps, waypoints, blockedSteps };
}
