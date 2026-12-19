const assert = require('assert');
const { ROOM_TEMPLATES, getTemplate } = require('../dist/modules/fitroom/fitroom.templates');
const { CATALOG_MAP, FURNITURE_CATALOG } = require('../dist/modules/fitroom/fitroom.catalog');
const { PRESETS_BY_TEMPLATE } = require('../dist/modules/fitroom/fitroom.presets');
const { evaluateRoom, polygonAreaSqm } = require('../dist/modules/fitroom/fitroom.spatial');
const { planDailyRoutine } = require('../dist/modules/fitroom/fitroom.pathfinding');
const { analyzeFloorplanOffline, pickTemplateByAspect } = require('../dist/modules/fitroom/fitroom.floorplan');
const { FitroomOrchestratorService } = require('../dist/modules/fitroom/fitroom.orchestrator');
const {
  buildRoomFromSpec,
  coerceObject,
  normalizeItemSpecs,
  solveLayout,
} = require('../dist/modules/fitroom/fitroom.layout');

function hydrate(templateId, presetId) {
  const p = PRESETS_BY_TEMPLATE[templateId].find((x) => x.id === presetId);
  return p.items.map((it, i) => ({ ...it, uid: `u-${i}` }));
}

async function run() {
  console.log('1. Checking templates & catalog...');
  assert.strictEqual(ROOM_TEMPLATES.length, 3);
  assert.ok(FURNITURE_CATALOG.length >= 26);
  assert.ok(Math.abs(polygonAreaSqm(getTemplate('studio-28-l').polygon) - 28.2) < 0.05);
  assert.ok(Math.abs(polygonAreaSqm(getTemplate('studio-18-narrow').polygon) - 18.0) < 0.05);
  console.log('   OK');

  console.log('2. Checking 28㎡ original layout flags 48cm walkway & blocked wardrobe door...');
  const room28 = getTemplate('studio-28-l');
  const origReport = evaluateRoom(room28, hydrate('studio-28-l', 'original'), CATALOG_MAP, 'standard');
  assert.ok(origReport.diagnostics.some((d) => d.kind === 'door_blocked'), 'expected blocked wardrobe door');
  assert.ok(origReport.diagnostics.some((d) => d.kind === 'narrow_passage' && d.valueCm === 48), 'expected 48cm walkway');
  console.log(`   OK (score=${origReport.score}, issues=${origReport.diagnostics.length})`);

  console.log('3. Checking all renovated presets have zero overlaps/OOB/blocked doors...');
  for (const tpl of ROOM_TEMPLATES) {
    for (const preset of PRESETS_BY_TEMPLATE[tpl.id]) {
      if (preset.id === 'original') continue;
      const items = hydrate(tpl.id, preset.id);
      const report = evaluateRoom(tpl, items, CATALOG_MAP, preset.accessibilityMode);
      const severe = report.diagnostics.filter((d) => d.kind === 'overlap' || d.kind === 'out_of_bounds' || d.kind === 'door_blocked');
      assert.strictEqual(severe.length, 0, `${tpl.id}/${preset.id} severe: ${JSON.stringify(severe)}`);
      console.log(`   - ${tpl.shortName} / ${preset.name}: ${report.score}/100`);
    }
  }

  console.log('4. Checking A* daily routine pathfinding...');
  const plan = planDailyRoutine(room28, hydrate('studio-28-l', 'minimal-2k'), CATALOG_MAP, 'standard');
  assert.ok(plan.steps.length >= 4);
  assert.ok(plan.waypoints.length > 20);
  assert.strictEqual(plan.blockedSteps.length, 0);
  console.log(`   OK (${plan.steps.length} steps, ${plan.waypoints.length} waypoints)`);

  console.log('5. Checking floorplan offline heuristics...');
  assert.strictEqual(pickTemplateByAspect(1.7, 18), 'studio-18-narrow');
  assert.strictEqual(pickTemplateByAspect(1.2, 35), 'studio-36-loft');
  const fp = analyzeFloorplanOffline({ aspectRatio: 1.25, areaSqm: 28 });
  assert.strictEqual(fp.templateId, 'studio-28-l');
  console.log('   OK');

  console.log('6. Checking room generation from model parameters...');
  const rect = buildRoomFromSpec({ name: '主卧', shape: 'rect', widthCm: 360, depthCm: 420, door: { wall: 'S', along: 0.2 }, windows: [{ wall: 'N', along: 0.5, widthCm: 160 }] });
  assert.strictEqual(rect.polygon.length, 4);
  assert.ok(Math.abs(rect.areaSqm - 15.1) < 0.1);
  assert.strictEqual(rect.openings.filter((o) => o.type === 'door').length, 1);
  assert.strictEqual(rect.openings.filter((o) => o.type === 'window').length, 1);
  const lroom = buildRoomFromSpec({ shape: 'L', widthCm: 600, depthCm: 500, notch: { corner: 'NW', widthCm: 200, depthCm: 150 }, zones: [{ kind: 'bath', corner: 'NE', widthCm: 160, depthCm: 180 }, { kind: 'kitchen', corner: 'SW', widthCm: 100, depthCm: 200 }] });
  assert.strictEqual(lroom.polygon.length, 6);
  assert.ok(Math.abs(lroom.areaSqm - 27) < 0.1);
  assert.strictEqual(lroom.zones.length, 2);
  // 模型把窗写成字符串时也要能还原；窗全都不合法时保证至少有一扇
  assert.deepStrictEqual(coerceObject('wall: N, along: 0.5, widthCm: 200'), { wall: 'N', along: 0.5, widthCm: 200 });
  assert.strictEqual(buildRoomFromSpec({ widthCm: 300, depthCm: 400, windows: ['wall: E, along: 0.5, widthCm: 120'] }).openings.filter((o) => o.type === 'window').length, 1);
  assert.strictEqual(buildRoomFromSpec({ widthCm: 300, depthCm: 400, windows: ['wall'] }).openings.filter((o) => o.type === 'window').length, 1);
  console.log('   OK');

  console.log('7. Checking layout solver produces collision-free placements...');
  const isSevere = (d) => d.severity === 'error';
  const bedroomSpecs = normalizeItemSpecs([
    { key: 'bed', catalogId: 'bed-180', wall: 'E', along: 0.5 },
    { key: 'ns', catalogId: 'nightstand', attachTo: 'bed' },
    { key: 'wardrobe', catalogId: 'wardrobe-180', wall: 'W', along: 0.5 },
    { key: 'desk', catalogId: 'desk-120', wall: 'N', along: 0.5 },
    { key: 'chair', catalogId: 'chair-minimal', attachTo: 'desk' },
    { key: 'rug', catalogId: 'rug-160', attachTo: 'bed' },
    { key: 'bogus', catalogId: 'jacuzzi-9000' },
  ]);
  assert.deepStrictEqual(bedroomSpecs.unknown, ['jacuzzi-9000']);
  const solved = solveLayout(rect, bedroomSpecs.specs, [], 'standard');
  assert.strictEqual(solved.dropped.length, 0, JSON.stringify(solved.dropped));
  assert.strictEqual(solved.items.length, 6);
  const solvedReport = evaluateRoom(rect, solved.items, CATALOG_MAP, 'standard');
  assert.strictEqual(solvedReport.diagnostics.length, 0, JSON.stringify(solvedReport.diagnostics));
  const byCat = (id) => solved.items.find((it) => it.catalogId === id);
  // 书桌背靠北墙（窗），椅子在书桌正面
  assert.ok(byCat('desk-120').z < 60 && byCat('desk-120').rotation === 0, 'desk should sit on the north wall');
  assert.ok(byCat('chair-minimal').z > byCat('desk-120').z, 'chair should be in front of the desk');
  assert.ok(byCat('bed-180').x > 180, 'bed should be on the east side');
  // 动线可达
  assert.strictEqual(planDailyRoutine(rect, solved.items, CATALOG_MAP, 'standard').blockedSteps.length, 0);

  // 塞不下时如实报告，而不是硬塞出碰撞
  const tiny = buildRoomFromSpec({ widthCm: 260, depthCm: 260 });
  const crowded = solveLayout(
    tiny,
    normalizeItemSpecs([
      { key: 'bed', catalogId: 'bed-180', wall: 'N' },
      { key: 'sofa', catalogId: 'sofa-200', wall: 'S' },
      { key: 'w1', catalogId: 'wardrobe-180', wall: 'W' },
      { key: 'w2', catalogId: 'wardrobe-180', wall: 'E' },
    ]).specs,
    [],
    'standard',
  );
  assert.ok(crowded.dropped.length >= 1, 'overfull room must report dropped furniture');
  assert.strictEqual(evaluateRoom(tiny, crowded.items, CATALOG_MAP, 'standard').diagnostics.filter(isSevere).length, 0);

  // 卫浴洁具必须落在卫浴区内
  const apt = solveLayout(
    lroom,
    normalizeItemSpecs([
      { key: 'toilet', catalogId: 'toilet', zone: 'bath' },
      { key: 'vanity', catalogId: 'vanity-60', zone: 'bath' },
      { key: 'counter', catalogId: 'kitchen-120', zone: 'kitchen' },
      { key: 'fridge', catalogId: 'fridge-55', zone: 'kitchen' },
      { key: 'bed', catalogId: 'bed-150', wall: 'E', along: 0.7 },
      { key: 'sofa', catalogId: 'sofa-140', wall: 'S', along: 0.5 },
      { key: 'tv', catalogId: 'tv-stand-160', alignWith: 'sofa' },
    ]).specs,
    [],
    'standard',
  );
  assert.strictEqual(apt.dropped.length, 0, JSON.stringify(apt.dropped));
  const bathZone = lroom.zones.find((z) => z.id === 'bath');
  const aptToilet = apt.items.find((it) => it.catalogId === 'toilet');
  assert.ok(aptToilet.x >= bathZone.x && aptToilet.x <= bathZone.x + bathZone.widthCm && aptToilet.z >= bathZone.z && aptToilet.z <= bathZone.z + bathZone.depthCm);
  assert.strictEqual(evaluateRoom(lroom, apt.items, CATALOG_MAP, 'standard').diagnostics.filter(isSevere).length, 0);

  // 编辑：keep 的家具原位不动，没返回的 uid 被删除，移动书桌时椅子跟着走
  const original = hydrate('studio-28-l', 'minimal-2k');
  const deskOld = original.find((it) => CATALOG_MAP[it.catalogId].model === 'desk');
  const chairOld = original.find((it) => CATALOG_MAP[it.catalogId].model === 'chair');
  const removed = original.find((it) => CATALOG_MAP[it.catalogId].model === 'plant');
  const editSpecs = original
    .filter((it) => it.uid !== removed.uid)
    .map((it) => (it.uid === deskOld.uid ? { uid: it.uid, wall: 'N', along: 0.36 } : { uid: it.uid, keep: true }));
  const edited = solveLayout(room28, normalizeItemSpecs(editSpecs).specs, original, 'standard');
  assert.ok(!edited.items.some((it) => it.uid === removed.uid), 'unlisted uid should be removed');
  for (const it of original) {
    if ([deskOld.uid, chairOld.uid, removed.uid].includes(it.uid)) continue;
    const now = edited.items.find((e) => e.uid === it.uid);
    assert.ok(now && now.x === it.x && now.z === it.z && now.rotation === it.rotation, `${it.catalogId} should stay in place`);
  }
  const deskNew = edited.items.find((it) => it.uid === deskOld.uid);
  const chairNew = edited.items.find((it) => it.uid === chairOld.uid);
  assert.ok(deskNew && (deskNew.x !== deskOld.x || deskNew.z !== deskOld.z), 'desk should move');
  assert.ok(chairNew && Math.hypot(chairNew.x - deskNew.x, chairNew.z - deskNew.z) < 90, 'chair should follow the desk');
  console.log('   OK');

  console.log('8. Checking AI orchestration loop (model stubbed, no network)...');
  const orch = new FitroomOrchestratorService({ get: () => undefined });
  async function runWith(replies, prompt, scope) {
    const events = [];
    const seen = [];
    let i = 0;
    const plan = await orch.renovateStream(prompt, room28, hydrate('studio-28-l', 'original'), (ev, data) => events.push({ ev, data }), {
      scope,
      chat: async (messages) => {
        seen.push(messages);
        return replies[Math.min(i++, replies.length - 1)];
      },
    });
    return { plan, events, seen, ready: events.find((e) => e.ev === 'renovate_ready').data };
  }
  const goodPlan = JSON.stringify({
    summary: '主卧',
    budgetCny: 10000,
    room: { name: '主卧', shape: 'rect', widthCm: 360, depthCm: 420, door: { wall: 'S', along: 0.2 }, windows: [{ wall: 'N', along: 0.5, widthCm: 160 }], zones: [] },
    items: [
      { key: 'bed', catalogId: 'bed-180', wall: 'E', along: 0.5 },
      { key: 'desk', catalogId: 'desk-120', wall: 'N', along: 0.5 },
      { key: 'chair', catalogId: 'chair-minimal', attachTo: 'desk' },
    ],
  });
  const ok = await runWith(['```json\n' + goodPlan + '\n```'], '画一间主卧');
  assert.strictEqual(ok.plan.rounds, 1);
  assert.strictEqual(ok.plan.newRoom, true);
  assert.strictEqual(ok.plan.source, 'ai');
  assert.strictEqual(ok.ready.room.polygon.length, 4);
  assert.strictEqual(ok.ready.items.length, 3);
  assert.strictEqual(ok.ready.report.errorCount, 0);

  // 超预算 → 问题回喂模型 → 第二轮修正
  const pricey = JSON.stringify({ summary: '贵', budgetCny: 1000, room: null, items: [{ key: 'bed', catalogId: 'bed-180', wall: 'E' }] });
  const cheap = JSON.stringify({ summary: '便宜', budgetCny: 1000, room: null, items: [{ key: 'bed', catalogId: 'bed-120', wall: 'E' }] });
  const retried = await runWith([pricey, cheap], '预算一千只要一张床');
  assert.strictEqual(retried.plan.rounds, 2);
  assert.strictEqual(retried.plan.newRoom, false);
  assert.ok(retried.seen[1].some((m) => m.role === 'user' && m.content.includes('超出预算')), 'budget issue must be fed back to the model');
  assert.strictEqual(retried.ready.items[0].catalogId, 'bed-120');
  assert.strictEqual(retried.ready.room, null);

  // scope=current 时即使模型给了 room 也不换房间
  const forced = await runWith([goodPlan], '随便', 'current');
  assert.strictEqual(forced.plan.newRoom, false);

  // 模型不可用 / 返回垃圾时必须报错，不能静默降级
  await assert.rejects(() => orch.renovateStream('画一间卧室', room28, [], () => {}), /API Key/);
  await assert.rejects(() => runWith(['抱歉，我无法完成'], '画一间卧室'), /JSON/);
  await assert.rejects(
    () => orch.renovateStream('画一间卧室', room28, [], () => {}, { chat: async () => { throw new Error('HTTP 401'); } }),
    /401/,
  );
  console.log('   OK');

  console.log('\nALL FITROOM TESTS PASSED!');
}

run().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
