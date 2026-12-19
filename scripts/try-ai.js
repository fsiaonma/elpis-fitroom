/**
 * 命令行里直接试 AI 布局（走真实大模型），并打印俯视字符图，方便不开浏览器就验收。
 *
 *   npm run try:ai -- "20平米的卧室，双人床、大衣柜、靠窗书桌"
 *   npm run try:ai -- --room studio-28-l "预算五千养猫打游戏"
 */
const { loadConfig } = require('./load-config');
const { FitroomOrchestratorService } = require('../dist/modules/fitroom/fitroom.orchestrator');
const { getTemplate } = require('../dist/modules/fitroom/fitroom.templates');
const { PRESETS_BY_TEMPLATE } = require('../dist/modules/fitroom/fitroom.presets');
const { CATALOG_MAP } = require('../dist/modules/fitroom/fitroom.catalog');
const { getFurnitureRect, getPolygonBounds, pointInPolygon, getWallSegments } = require('../dist/modules/fitroom/fitroom.spatial');

function renderAscii(room, items) {
  const b = getPolygonBounds(room.polygon);
  const cell = 20;
  const cols = Math.ceil((b.maxX - b.minX) / cell);
  const rows = Math.ceil((b.maxZ - b.minZ) / cell);
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const line = [];
    for (let c = 0; c < cols; c++) {
      const p = { x: b.minX + (c + 0.5) * cell, z: b.minZ + (r + 0.5) * cell };
      line.push(pointInPolygon(p, room.polygon, 0.5) ? '·' : ' ');
    }
    grid.push(line);
  }
  const legend = [];
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  items.forEach((it, i) => {
    const cat = CATALOG_MAP[it.catalogId];
    const rect = getFurnitureRect(it, cat);
    const ch = letters[i % letters.length];
    legend.push(`${ch}=${cat.name}${cat.walkable ? '(地面)' : ''} @(${it.x},${it.z}) ${it.rotation}°`);
    if (cat.walkable) return;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = b.minX + (c + 0.5) * cell;
        const z = b.minZ + (r + 0.5) * cell;
        if (x >= rect.minX && x <= rect.maxX && z >= rect.minZ && z <= rect.maxZ) grid[r][c] = ch;
      }
    }
  });
  const walls = getWallSegments(room.polygon);
  const openings = room.openings.map((o) => {
    const w = walls[o.wallIndex];
    const mid = o.offsetCm + o.widthCm / 2;
    return `${o.type === 'door' ? '门' : '窗'}@(${Math.round(w.start.x + w.dx * mid)},${Math.round(w.start.z + w.dz * mid)}) 宽${o.widthCm}`;
  });
  return `        北 (z=0)\n${grid.map((l) => `  ${l.join('')}`).join('\n')}\n        南\n  开口：${openings.join('；')}\n  ${legend.join('\n  ')}`;
}

async function main() {
  const args = process.argv.slice(2);
  let templateId = 'studio-28-l';
  let empty = false;
  let scope = 'auto';
  let jsonOut = '';
  const rest = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--room') templateId = args[++i];
    else if (args[i] === '--empty') empty = true;
    else if (args[i] === '--scope') scope = args[++i];
    else if (args[i] === '--json') jsonOut = args[++i];
    else rest.push(args[i]);
  }
  const prompt = rest.join(' ').trim();
  if (!prompt) {
    console.error('用法：npm run try:ai -- "你的需求"');
    process.exit(1);
  }
  const room = getTemplate(templateId);
  const preset = (PRESETS_BY_TEMPLATE[room.id] || []).find((p) => p.id === 'original');
  const items = empty ? [] : (preset?.items || []).map((it, i) => ({ ...it, uid: `f-${i + 1}` }));
  const svc = new FitroomOrchestratorService(loadConfig());
  const t0 = Date.now();
  let ready = null;
  await svc.renovateStream(prompt, room, items, (ev, data) => {
    if (ev === 'agent_step' && data.state !== 'thinking') console.log(`  [${data.title}] ${data.message}`);
    if (ev === 'renovate_ready') ready = data;
  }, { scope });
  const finalRoom = ready.room || room;
  console.log(`\n需求：${prompt}`);
  console.log(`房间：${finalRoom.name} · ${finalRoom.areaSqm}㎡ ${ready.room ? '（AI 新生成）' : '（沿用当前房间）'}`);
  console.log(`方案：${ready.plan.summary}`);
  console.log(`体检 ${ready.plan.score}/100 · 错误 ${ready.report.errorCount} · 警告 ${ready.report.warningCount} · 总价 ¥${ready.plan.budgetCny} · 模型 ${ready.plan.rounds} 轮 · ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  if (ready.plan.notes.length) console.log(`说明：\n  - ${ready.plan.notes.join('\n  - ')}`);
  console.log(renderAscii(finalRoom, ready.items));
  if (jsonOut) require('fs').writeFileSync(jsonOut, JSON.stringify({ room: finalRoom, items: ready.items, plan: ready.plan }, null, 1));
}

main().catch((err) => {
  console.error('失败：', err.message);
  process.exit(1);
});
