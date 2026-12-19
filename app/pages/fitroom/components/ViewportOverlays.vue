<template>
  <div class="fr-overlays">
    <button
      v-for="lbl in showBadges ? diagnosticLabels : []"
      :key="lbl.id"
      v-show="lbl.visible && diagMap[lbl.id]"
      class="fr-badge"
      :class="{ warn: diagMap[lbl.id]?.severity !== 'error' }"
      :style="{ left: lbl.screenX + 'px', top: lbl.screenY + 'px' }"
      @click="diagMap[lbl.id]?.uids?.[0] && $emit('select', diagMap[lbl.id].uids[0])"
    >{{ diagMap[lbl.id]?.badge }}</button>

    <div
      v-for="(m, idx) in dragMeasures"
      :key="'m' + idx"
      class="fr-measure"
      :class="m.status"
      :style="{ left: m.midScreenX + 'px', top: m.midScreenY + 'px' }"
    >{{ m.cm }} cm</div>

    <div
      v-if="selectedItem && selectedCat && selectedAnchor?.visible"
      class="fr-selbar"
      :style="{ left: selectedAnchor.x + 'px', top: Math.max(82, selectedAnchor.y) + 'px' }"
    >
      <span>
        <b>{{ selectedCat.name }}</b>
        <small>{{ selectedSize }}</small>
      </span>
      <button title="旋转 90° (R)" @click="$emit('rotate')">↻</button>
      <button title="复制" @click="$emit('duplicate')">⧉</button>
      <button title="删除 (Del)" @click="$emit('delete')">🗑</button>
    </div>

    <div
      v-if="agentHud?.active && agentHud.visible"
      class="fr-agent"
      :style="{ left: agentHud.screenX + 'px', top: Math.max(82, agentHud.screenY) + 'px' }"
    >
      <div v-if="agentHud.alertText" class="alert">⚠️ {{ agentHud.alertText }}</div>
      <div class="pill" :class="agentHud.status">
        <span>{{ agentHud.stepEmoji }}</span>
        <span>{{ agentHud.stepLabel }}</span>
        <button @click="$emit('toggle-pause')">{{ agentHud.paused || agentHud.completed ? '▶' : '❚❚' }}</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    diagnosticLabels: { type: Array, default: () => [] },
    diagnostics: { type: Array, default: () => [] },
    selectedAnchor: Object,
    dragMeasures: { type: Array, default: () => [] },
    agentHud: Object,
    selectedItem: Object,
    selectedCat: Object,
    showBadges: Boolean,
  },
  emits: ['select', 'rotate', 'duplicate', 'delete', 'toggle-pause'],
  computed: {
    diagMap() {
      return Object.fromEntries((this.diagnostics || []).map((d) => [d.id, d]));
    },
    selectedSize() {
      if (!this.selectedItem || !this.selectedCat) return '';
      const rot = this.selectedItem.rotation === 90 || this.selectedItem.rotation === 270;
      const w = rot ? this.selectedCat.depthCm : this.selectedCat.widthCm;
      const d = rot ? this.selectedCat.widthCm : this.selectedCat.depthCm;
      return `${w}×${d} cm`;
    },
  },
};
</script>
