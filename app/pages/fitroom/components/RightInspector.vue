<template>
  <button v-if="!open" class="fr-panel fr-reopen" @click="$emit('toggle')">体检与清单 · {{ report.diagnostics.length }}</button>
  <aside v-else class="fr-panel fr-inspector">
    <div class="fr-inspector-head">
      <div>
        <b>真实尺寸体检</b>
        <span>{{ room.areaSqm }}㎡ · 占地 {{ report.occupiedAreaSqm }}㎡ ({{ Math.round(report.occupancyRatio * 100) }}%)</span>
      </div>
      <div>
        <button class="fr-icon-btn" @click="$emit('toggle-badges')">{{ showBadges ? '👁' : '🚫' }}</button>
        <button class="fr-icon-btn" @click="$emit('toggle')">›</button>
      </div>
    </div>
    <div class="fr-inspector-body">
      <div class="fr-score-row">
        <div class="ring" :style="{ '--ring': report.score >= 90 ? '#10b981' : report.score >= 75 ? '#f59e0b' : '#f43f5e' }">{{ report.score }}</div>
        <div>
          <small>预估改造总预算</small>
          <div class="money">{{ budget === 0 ? '¥0（现状）' : `¥${budget.toLocaleString()}` }}</div>
          <small>{{ report.minPassageCm !== null ? `最窄净距 ${report.minPassageCm}cm` : '通道极度宽敞' }}</small>
        </div>
      </div>
      <div class="fr-mode">
        <button :class="{ active: mode === 'standard' }" @click="$emit('set-mode', 'standard')">标准过道 ≥60cm</button>
        <button class="amber" :class="{ active: mode === 'elderly' }" @click="$emit('set-mode', 'elderly')">适老轮椅 ≥80cm</button>
      </div>
      <div class="fr-sec-title">
        <span>碰撞与动线报警</span>
        <span :style="{ color: report.diagnostics.length ? '#e11d48' : '#059669' }">{{ report.diagnostics.length ? `${report.diagnostics.length} 处隐患` : '全部合格' }}</span>
      </div>
      <div v-if="!report.diagnostics.length" class="fr-ok">所有过道、房门与柜门均畅通无阻，放心按尺寸下单！</div>
      <button
        v-for="d in report.diagnostics"
        :key="d.id"
        class="fr-alert"
        :class="{ warn: d.severity !== 'error' }"
        @click="d.uids[0] && $emit('select', d.uids[0])"
      >
        <b>{{ d.severity === 'error' ? '⛔' : '⚠️' }} {{ d.badge }}</b>
        <p>{{ d.detail }}</p>
      </button>
      <div class="fr-sec-title" style="margin-top: 14px"><span>家具尺寸清单</span><span>共 {{ items.length }} 件</span></div>
      <div class="fr-list">
        <button v-for="it in previewItems" :key="it.uid" @click="$emit('select', it.uid)">
          <span><b>{{ it.name }}</b><small>{{ it.size }}</small></span>
          <b>{{ it.price === 0 ? '保留' : `¥${it.price}` }}</b>
        </button>
      </div>
    </div>
    <div v-if="showUnlock" class="fr-inspector-foot">
      <button class="fr-btn dark" @click="$emit('unlock')">🔒 ¥19.9 解锁完整尺寸图 + 清单</button>
    </div>
  </aside>
</template>

<script>
export default {
  props: {
    open: Boolean,
    showUnlock: { type: Boolean, default: false },
    room: Object,
    report: Object,
    items: { type: Array, default: () => [] },
    catalogMap: Object,
    mode: String,
    showBadges: Boolean,
    budget: Number,
  },
  emits: ['toggle', 'toggle-badges', 'set-mode', 'select', 'unlock'],
  computed: {
    previewItems() {
      return this.items.slice(0, 5).map((it) => {
        const cat = this.catalogMap[it.catalogId] || {};
        return { uid: it.uid, name: cat.name || it.catalogId, size: `${cat.widthCm}×${cat.depthCm}cm`, price: it.priceOverride !== undefined ? it.priceOverride : cat.priceCny || 0 };
      });
    },
  },
};
</script>
