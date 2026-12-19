/**
 * 录制静态演示版（GitHub Pages）用的数据：
 *   demo/data/bootstrap.json  户型模板 / 家具库 / 预设（和 /api/fitroom/bootstrap 返回的一样）
 *   demo/data/scenarios.json  若干条需求走真实大模型后的完整事件流，演示版原样回放
 *
 *   npm run demo:record            录制全部
 *   npm run demo:record -- kids    只重录 id 含 "kids" 的场景（其余沿用已有录制）
 *
 * 需要 config/config.local.js 里配好大模型 Key。录制结果里不含任何密钥。
 */
const fs = require('fs');
const path = require('path');
const { loadConfig } = require('./load-config');
const { FitroomOrchestratorService } = require('../dist/modules/fitroom/fitroom.orchestrator');
const { ROOM_TEMPLATES, getTemplate } = require('../dist/modules/fitroom/fitroom.templates');
const { PRESETS_BY_TEMPLATE } = require('../dist/modules/fitroom/fitroom.presets');
const { FURNITURE_CATALOG, CATEGORY_META } = require('../dist/modules/fitroom/fitroom.catalog');

const OUT_DIR = path.resolve(__dirname, '../demo/data');
const SCENARIO_FILE = path.join(OUT_DIR, 'scenarios.json');
const MAX_ATTEMPTS = 3;

/**
 * from: 从哪里开始 —— 'template:<户型 id>'（当前房间是某个内置户型）或另一条场景的 id（接着它的结果继续改）。
 * 不写 from 的是「画新房间」，任何时候都能回放。
 */
const SCENARIOS = [
  { id: 'bedroom', prompt: '画一间 15 平米的主卧，1.8 米床、大衣柜、靠窗书桌' },
  { id: 'bedroom-edit', from: 'bedroom', prompt: '把床换成 1.5 米的，再加一个书架' },
  { id: 'apartment', prompt: '30 平单身公寓，带卫生间和厨房，养一只猫，预算两万' },
  { id: 'apartment-edit', from: 'apartment', prompt: '去掉沙发和茶几，再加一个书架' },
  { id: 'elder', prompt: '给爸妈设计一间 20 平的适老卧室，两张单人床，留轮椅通道' },
  { id: 'kids', prompt: '12 平儿童房，上下铺、学习桌和玩具架' },
  { id: 'living', prompt: '25 平客厅，三人沙发、电视柜、餐桌配四把椅子' },
  { id: 'gaming', from: 'template:studio-28-l', scope: 'current', prompt: '预算五千，喜欢打游戏，养一只猫，帮我重新布置' },
];

function templateStart(templateId) {
  const room = getTemplate(templateId);
  const preset = (PRESETS_BY_TEMPLATE[room.id] || []).find((p) => p.id === 'original');
  // uid 用 d- 前缀，避免和前端新增家具的 f-N 撞号
  return { room, items: (preset?.items || []).map((it, i) => ({ ...it, uid: `d-${i + 1}` })) };
}

async function runOnce(svc, sc, start) {
  const events = [];
  let ready = null;
  const t0 = Date.now();
  await svc.renovateStream(sc.prompt, start.room, start.items, (event, data) => {
    events.push({ event, data });
    if (event === 'renovate_ready') ready = data;
  }, { scope: sc.scope || (sc.from ? 'current' : 'new') });
  if (!ready) throw new Error('没有返回布局结果');
  return { events, ready, elapsedMs: Date.now() - t0 };
}

/** 越小越好：先看有没有错误，再看遗留说明的条数，最后看分数 */
function badness(run) {
  return run.ready.report.errorCount * 1000 + run.ready.plan.notes.length * 50 + (100 - run.ready.plan.score);
}

async function main() {
  const only = process.argv.slice(2);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(OUT_DIR, 'bootstrap.json'),
    JSON.stringify({ templates: ROOM_TEMPLATES, catalog: FURNITURE_CATALOG, categories: CATEGORY_META, presetsByTemplate: PRESETS_BY_TEMPLATE, dashboardUrl: '' }),
  );

  const previous = fs.existsSync(SCENARIO_FILE) ? JSON.parse(fs.readFileSync(SCENARIO_FILE, 'utf-8')) : [];
  const svc = new FitroomOrchestratorService(loadConfig());
  const done = new Map();
  const rerecorded = new Set();

  for (const sc of SCENARIOS) {
    const old = previous.find((p) => p.id === sc.id && p.prompt === sc.prompt);
    const parentChanged = sc.from && rerecorded.has(sc.from);
    if (old && !parentChanged && only.length && !only.some((k) => sc.id.includes(k))) {
      done.set(sc.id, old);
      console.log(`· ${sc.id}: 沿用已有录制`);
      continue;
    }
    let start;
    if (!sc.from) start = templateStart('studio-28-l');
    else if (sc.from.startsWith('template:')) start = templateStart(sc.from.slice(9));
    else {
      const parent = done.get(sc.from);
      if (!parent) throw new Error(`${sc.id} 依赖的场景 ${sc.from} 还没有录制`);
      start = { room: parent.room, items: parent.items };
    }

    let best = null;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const run = await runOnce(svc, sc, start);
        console.log(`  ${sc.id} 第 ${attempt} 次：体检 ${run.ready.plan.score} · 错误 ${run.ready.report.errorCount} · 说明 ${run.ready.plan.notes.length} 条 · ${(run.elapsedMs / 1000).toFixed(1)}s`);
        if (!best || badness(run) < badness(best)) best = run;
        if (badness(best) === 0) break;
      } catch (err) {
        console.log(`  ${sc.id} 第 ${attempt} 次失败：${err.message}`);
      }
    }
    if (!best) throw new Error(`${sc.id} 录制失败`);
    const room = best.ready.room || start.room;
    done.set(sc.id, {
      id: sc.id,
      prompt: sc.prompt,
      // 只有当前房间是 fromRoomId 时才能回放；null 表示随时可以回放（新建房间）
      fromRoomId: sc.from ? start.room.id : null,
      elapsedMs: best.elapsedMs,
      events: best.events,
      room,
      items: best.ready.items,
    });
    rerecorded.add(sc.id);
    console.log(`✓ ${sc.id}: ${room.shortName} · ${best.ready.items.length} 件 · ${best.ready.plan.summary}`);
    for (const n of best.ready.plan.notes) console.log(`    - ${n}`);
  }

  fs.writeFileSync(SCENARIO_FILE, JSON.stringify(SCENARIOS.map((sc) => done.get(sc.id))));
  console.log(`\n已写入 ${path.relative(process.cwd(), SCENARIO_FILE)}（${SCENARIOS.length} 条）`);
}

main().catch((err) => {
  console.error('失败：', err.message);
  process.exit(1);
});
