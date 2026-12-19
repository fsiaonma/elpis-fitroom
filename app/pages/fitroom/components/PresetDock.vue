<template>
  <div class="fr-dock-wrap">
    <div class="fr-panel fr-dock">
      <button class="fr-btn" :class="catalogOpen ? 'dark' : 'ghost'" @click="$emit('toggle-catalog')">＋ 家具库</button>
      <div class="fr-sep"></div>
      <button
        v-for="p in presets"
        :key="p.id"
        class="fr-preset"
        :class="{ active: activePresetId === p.id }"
        :title="p.description"
        @click="$emit('apply-preset', p.id)"
      >
        <span class="dot" :style="{ background: p.accent }"></span>
        <span>
          <b>{{ p.id !== 'original' ? '✦ ' : '' }}{{ p.name }}</b>
          <small>{{ p.badge }} · {{ p.budgetHint }}</small>
        </span>
      </button>
      <div class="fr-sep"></div>
      <button class="fr-btn" :class="agentRunning ? 'danger' : 'hot'" @click="$emit('toggle-agent')">
        {{ agentRunning ? '■ 收回小人' : '🚶 放出小人走日常' }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    presets: { type: Array, default: () => [] },
    activePresetId: String,
    agentRunning: Boolean,
    catalogOpen: Boolean,
  },
  emits: ['apply-preset', 'toggle-agent', 'toggle-catalog'],
};
</script>
