<template>
  <div v-if="open" class="fr-modal-mask" @click.self="$emit('close')">
    <div class="fr-modal wide">
      <div class="fr-bp">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div><b>2D 厘米级施工尺寸图</b><div style="font-size:10px;color:#78716c">{{ room.name }} · {{ Math.round(bounds.maxX - bounds.minX) }}×{{ Math.round(bounds.maxZ - bounds.minZ) }} cm</div></div>
          <span style="font-size:10px;font-weight:750;color:#047857;background:#d1fae5;border-radius:999px;padding:2px 8px">体检 {{ report.score }} 分</span>
        </div>
        <div style="position:relative;margin-top:12px">
          <svg id="fitroom-blueprint-svg" xmlns="http://www.w3.org/2000/svg" :viewBox="viewBox" :style="{ filter: unlocked ? 'none' : 'blur(1.5px)' }">
            <rect :x="vb.x" :y="vb.y" :width="vb.w" :height="vb.h" fill="#FCFBF9" />
            <polygon :points="poly" fill="#F4EFE6" stroke="#3B332B" stroke-width="10" />
            <g v-for="it in blueprintItems" :key="it.uid">
              <rect :x="it.minX" :y="it.minZ" :width="it.w" :height="it.d" rx="6" :fill="it.fill" stroke="#4A4036" :stroke-width="it.walkable ? 2 : 4" :stroke-dasharray="it.walkable ? '8 6' : undefined" />
              <text v-if="!it.walkable && it.w >= 45 && it.d >= 38" :x="it.minX + it.w / 2" :y="it.minZ + it.d / 2" text-anchor="middle" dominant-baseline="middle" font-size="16" font-weight="700" fill="#2A241E">{{ Math.round(it.w) }}×{{ Math.round(it.d) }}</text>
            </g>
            <line :x1="bounds.minX" :y1="bounds.minZ - 26" :x2="bounds.maxX" :y2="bounds.minZ - 26" stroke="#8C7B6B" stroke-width="3" />
            <text :x="(bounds.minX + bounds.maxX) / 2" :y="bounds.minZ - 34" text-anchor="middle" font-size="20" font-weight="700" fill="#6B5B4B">{{ Math.round(bounds.maxX - bounds.minX) }} cm</text>
          </svg>
          <div v-if="!unlocked" style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none">
            <span style="background:rgba(28,25,23,0.88);color:#fff;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:750">🔒 解锁后去除水印并下载高清矢量图</span>
          </div>
        </div>
      </div>
      <div class="fr-pay">
        <div>
          <div style="display:flex;justify-content:space-between">
            <div><h2 style="margin:0;font-size:16px">{{ unlocked ? '已解锁完整图纸包 ✨' : '解锁完整尺寸与清单' }}</h2>
              <p style="margin:4px 0 0;font-size:12px;color:#78716c">本次方案预估总预算 <b>¥{{ budget.toLocaleString() }}</b></p></div>
            <button class="fr-icon-btn" @click="$emit('close')">✕</button>
          </div>
          <ul>
            <li>✓ 1:1 厘米级 2D 平面尺寸图（SVG）</li>
            <li>✓ 完整 {{ items.length }} 件家具长宽高与坐标 JSON 清单</li>
            <li>✓ 门扇 / 过道碰撞避坑核验报告</li>
            <li>✓ 可发给木工或照着网购精准下单</li>
          </ul>
          <div v-if="!unlocked" class="price">
            <div style="display:flex;justify-content:space-between;align-items:baseline"><span>单套方案完整包</span><span><b>¥19.9</b><s>¥49.9</s></span></div>
            <div style="font-size:10px;color:#92400e;margin-top:4px">Demo 体验模式：点击下方立即免费模拟解锁并导出真实文件</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <template v-if="unlocked">
            <button class="fr-btn dark" @click="exportSvg">下载 2D SVG 尺寸图</button>
            <button class="fr-btn ghost" @click="exportJson">下载家具尺寸清单 (JSON)</button>
          </template>
          <button v-else class="fr-btn hot" :disabled="unlocking" @click="unlock">{{ unlocking ? '解锁中…' : '¥19.9 立即解锁（体验免费）' }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    open: Boolean,
    room: Object,
    items: { type: Array, default: () => [] },
    catalogMap: Object,
    report: Object,
    budget: Number,
  },
  emits: ['close', 'unlocked'],
  data() { return { unlocked: false, unlocking: false }; },
  computed: {
    bounds() {
      const poly = this.room?.polygon || [{ x: 0, z: 0 }];
      let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
      for (const p of poly) { minX = Math.min(minX, p.x); minZ = Math.min(minZ, p.z); maxX = Math.max(maxX, p.x); maxZ = Math.max(maxZ, p.z); }
      return { minX, minZ, maxX, maxZ };
    },
    vb() {
      const pad = 55;
      return { x: this.bounds.minX - pad, y: this.bounds.minZ - pad, w: this.bounds.maxX - this.bounds.minX + pad * 2, h: this.bounds.maxZ - this.bounds.minZ + pad * 2 };
    },
    viewBox() { return `${this.vb.x} ${this.vb.y} ${this.vb.w} ${this.vb.h}`; },
    poly() { return (this.room?.polygon || []).map((p) => `${p.x},${p.z}`).join(' '); },
    blueprintItems() {
      return this.items.map((it) => {
        const cat = this.catalogMap[it.catalogId] || { widthCm: 40, depthCm: 40, color: '#ddd', walkable: false };
        const rot = it.rotation === 90 || it.rotation === 270;
        const w = rot ? cat.depthCm : cat.widthCm;
        const d = rot ? cat.widthCm : cat.depthCm;
        return { uid: it.uid, minX: it.x - w / 2, minZ: it.z - d / 2, w, d, walkable: !!cat.walkable, fill: cat.walkable ? 'rgba(200,185,165,0.28)' : cat.color };
      });
    },
  },
  watch: { open(v) { if (v) this.unlocked = false; } },
  methods: {
    async unlock() {
      this.unlocking = true;
      try {
        const res = await fetch('/api/fitroom/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: `${this.room.shortName} · 解锁方案`,
            room: this.room,
            items: this.items,
          }),
        });
        const json = await res.json();
        if (json?.success) {
          this.unlocked = true;
          this.$emit('unlocked', json.data);
        }
      } finally {
        this.unlocking = false;
      }
    },
    exportSvg() {
      const svg = document.getElementById('fitroom-blueprint-svg');
      if (!svg) return;
      const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `fitroom-${this.room.id}-${this.room.areaSqm}sqm.svg`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    exportJson() {
      const payload = {
        room: { name: this.room.name, areaSqm: this.room.areaSqm, polygonCm: this.room.polygon },
        score: this.report.score,
        totalBudgetCny: this.budget,
        items: this.items.map((it) => {
          const cat = this.catalogMap[it.catalogId] || {};
          return { name: cat.name, widthCm: cat.widthCm, depthCm: cat.depthCm, heightCm: cat.heightCm, centerCm: { x: it.x, z: it.z }, rotationDeg: it.rotation, priceCny: it.priceOverride ?? cat.priceCny };
        }),
        diagnostics: (this.report.diagnostics || []).map((d) => ({ badge: d.badge, detail: d.detail })),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `fitroom-bom-${this.room.id}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
  },
};
</script>
