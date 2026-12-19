<template>
  <header class="fr-top">
    <div class="fr-panel fr-brand-row">
      <a class="fr-brand-link" :href="homeUrl" title="回到官网首页">
        <img class="fr-logo" :src="brandIcon" alt="" />
        <div class="fr-brand-text"><b>小屋沙盘</b><span>FitRoom · 2.5D 爆改沙盘</span></div>
      </a>
      <div class="fr-sep"></div>
      <select class="fr-select" :value="roomId" @change="$emit('select-template', $event.target.value)">
        <option v-if="isCustomRoom" :value="roomId">{{ room.shortName }} · {{ room.areaSqm }}㎡</option>
        <option v-for="t in templates" :key="t.id" :value="t.id">{{ t.shortName }} · {{ t.areaSqm }}㎡</option>
      </select>
      <button class="fr-btn dark" @click="$emit('open-upload')">上传户型图</button>
      <a v-if="dashboardUrl" class="fr-btn ghost" :href="dashboardUrl" target="_blank" rel="noreferrer">后台</a>
    </div>

    <div class="fr-panel fr-sun-row">
      <button class="fr-icon-btn" :title="sunPlaying ? '暂停' : '播放日照'" @click="$emit('toggle-sun')">{{ sunPlaying ? '❚❚' : '▶' }}</button>
      <span>{{ sun.eveningFactor > 0.35 ? '🌇' : '☀️' }}</span>
      <span class="fr-time">{{ sun.timeLabel }}</span>
      <div class="fr-slider-wrap">
        <input class="fr-sun-slider" type="range" min="420" max="1125" step="5" :value="timeMinutes" @input="$emit('set-time', Number($event.target.value))" />
        <div class="fr-sun-meta"><span>07:00</span><span class="mid">{{ sun.phaseLabel }} · {{ sun.elevationDeg }}°</span><span>18:45</span></div>
      </div>
      <div class="fr-sep"></div>
      <button v-for="o in orientations" :key="o.id" class="fr-chip" :class="{ active: orientation === o.id }" @click="$emit('set-orientation', o.id)">{{ o.label }}</button>
    </div>

    <div class="fr-panel fr-cam-row">
      <button class="fr-icon-btn" title="旋转 90°" @click="$emit('rotate')">↻</button>
      <button class="fr-icon-btn" title="重置视角" @click="$emit('reset-view')">⛶</button>
    </div>
  </header>
</template>

<script>
import { BRAND_ICON_URI } from '../brand.js';
import { isDemo } from '../api.js';

// 官网首页：线上体验在官网的 demo/ 子目录下，用相对路径回上一级；本地运行时没有官网，跳线上地址
// （演示标记在模块加载之后才设置，所以要到组件创建时再判断）
const homeUrl = () => (isDemo() ? '../' : 'https://fsiaonma.github.io/elpis-fitroom/');

export default {
  props: {
    templates: { type: Array, default: () => [] },
    roomId: String,
    room: { type: Object, default: () => ({}) },
    timeMinutes: Number,
    orientation: String,
    sunPlaying: Boolean,
    sun: { type: Object, required: true },
    dashboardUrl: { type: String, default: '#' },
  },
  emits: ['select-template', 'open-upload', 'toggle-sun', 'set-time', 'set-orientation', 'rotate', 'reset-view'],
  computed: {
    // AI 生成或导入的房间不在内置模板列表里，单独列一项，否则下拉框会显示为空
    isCustomRoom() { return !this.templates.some((t) => t.id === this.roomId); },
  },
  data() {
    return { brandIcon: BRAND_ICON_URI, homeUrl: homeUrl(), orientations: [{ id: 'south', label: '朝南' }, { id: 'east', label: '朝东' }, { id: 'west', label: '朝西' }] };
  },
};
</script>
