const assert = require('node:assert/strict');
const sample = 'studio-28-l';

async function run(target) {
  assert.equal(target, sample);
  const { evaluateRoom } = require('../../dist/modules/fitroom/fitroom.spatial');
  const { getTemplate } = require('../../dist/modules/fitroom/fitroom.templates');
  const { PRESETS_BY_TEMPLATE } = require('../../dist/modules/fitroom/fitroom.presets');
  const { CATALOG_MAP } = require('../../dist/modules/fitroom/fitroom.catalog');
  const presets = PRESETS_BY_TEMPLATE[target];
  const analyze = preset => evaluateRoom(getTemplate(target),
    preset.items.map((it, i) => ({ ...it, uid: 'u-' + i })), CATALOG_MAP, 'standard').diagnostics;
  const blocked = rows => rows.some(d => d.kind === 'door_blocked');
  assert.equal(blocked(analyze(presets.find(p => p.id !== 'original'))), false);
  const issues = analyze(presets.find(p => p.id === 'original'));
  return { blocked: blocked(issues), widthCm: issues.find(d => d.kind === 'narrow_passage')?.valueCm };
}

module.exports = { run, sample };
