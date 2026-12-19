<template>
  <aside v-if="open" class="fr-panel fr-catalog">
    <div class="fr-inspector-head">
      <div><b>真实尺寸家具库</b><span>点击即放入房间 · 按 R 旋转</span></div>
      <button class="fr-icon-btn" @click="$emit('close')">✕</button>
    </div>
    <div class="fr-cats">
      <button class="fr-chip" :class="{ active: activeCat === 'all' }" @click="activeCat = 'all'">全部</button>
      <button v-for="(meta, key) in categories" :key="key" class="fr-chip" :class="{ active: activeCat === key }" @click="activeCat = key">
        {{ meta.emoji }} {{ meta.label }}
      </button>
    </div>
    <div class="fr-cat-list">
      <button v-for="item in filtered" :key="item.id" class="fr-cat-item" @click="$emit('add', item.id)">
        <span class="swatch" :style="{ background: item.color }"></span>
        <span>
          <b>{{ item.name }}</b>
          <small>{{ item.widthCm }}×{{ item.depthCm }}×{{ item.heightCm }} cm</small>
        </span>
        <span class="price">{{ item.priceCny === 0 ? '自带' : `¥${item.priceCny}` }}</span>
      </button>
    </div>
  </aside>
</template>

<script>
export default {
  props: {
    open: Boolean,
    catalog: { type: Array, default: () => [] },
    categories: { type: Object, default: () => ({}) },
  },
  emits: ['close', 'add'],
  data() { return { activeCat: 'all' }; },
  computed: {
    filtered() {
      return this.activeCat === 'all' ? this.catalog : this.catalog.filter((c) => c.category === this.activeCat);
    },
  },
};
</script>
