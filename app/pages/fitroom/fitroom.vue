<template>
  <div class="fr-root" :style="{ background: `radial-gradient(circle at 46% 38%, ${sun.bgTop} 0%, ${sun.bgBottom} 100%)` }">
    <div ref="canvasHost" class="fr-canvas"></div>
    <div class="fr-hint">左键拖拽家具（按住 Shift 1cm 微调）· 右键/空白拖拽旋转 · 滚轮缩放 · <kbd>R</kbd> 旋转</div>

    <ViewportOverlays
      :diagnostic-labels="diagnosticLabels"
      :diagnostics="report.diagnostics"
      :selected-anchor="selectedAnchor"
      :drag-measures="dragMeasures"
      :agent-hud="agentHud"
      :selected-item="selectedItem"
      :selected-cat="selectedCat"
      :show-badges="showBadges"
      @select="selectedUid = $event"
      @rotate="rotateSelected"
      @duplicate="duplicateSelected"
      @delete="deleteSelected"
      @toggle-pause="engine?.toggleAgentPause()"
    />

    <TopBar
      :templates="templates"
      :room-id="room.id"
      :room="room"
      :time-minutes="timeMinutes"
      :orientation="orientation"
      :sun-playing="sunPlaying"
      :sun="sun"
      :dashboard-url="dashboardUrl"
      @select-template="selectTemplate"
      @open-upload="uploadOpen = true"
      @toggle-sun="sunPlaying = !sunPlaying"
      @set-time="timeMinutes = $event"
      @set-orientation="orientation = $event"
      @rotate="engine?.rotateBy90()"
      @reset-view="engine?.resetCamera()"
    />

    <CatalogDrawer :open="catalogOpen" :catalog="catalog" :categories="categories" @close="catalogOpen = false" @add="addFurniture" />

    <RightInspector
      :open="inspectorOpen"
      :room="room"
      :report="report"
      :items="items"
      :catalog-map="catalogMap"
      :mode="mode"
      :show-badges="showBadges"
      :budget="budget"
      @toggle="inspectorOpen = !inspectorOpen"
      @toggle-badges="showBadges = !showBadges"
      @set-mode="setMode"
      @select="selectedUid = $event"
      :show-unlock="paywallEnabled"
      @unlock="unlockOpen = true"
    />

    <PresetDock
      :presets="presets"
      :active-preset-id="presetId"
      :agent-running="agentRunning"
      :catalog-open="catalogOpen"
      @apply-preset="applyPreset"
      @toggle-agent="toggleAgent"
      @toggle-catalog="catalogOpen = !catalogOpen"
    />

    <AiRenovateBar
      :llm-enabled="llmEnabled"
      :generating="renovateGenerating"
      :steps="renovateSteps"
      :result="renovateResult"
      :error="renovateError"
      :demo="demoMode"
      :examples="demoExampleList"
      @submit="runAiRenovate"
      @dismiss="renovateResult = null; renovateError = ''"
    />

    <UploadModal
      :open="uploadOpen"
      :templates="templates"
      :vl-enabled="vlEnabled"
      @close="uploadOpen = false"
      @confirm="applyImport"
    />
    <UnlockModal
      v-if="paywallEnabled"
      :open="unlockOpen"
      :room="room"
      :items="items"
      :catalog-map="catalogMap"
      :report="report"
      :budget="budget"
      @close="unlockOpen = false"
    />
  </div>
</template>

<script>
import TopBar from './components/TopBar.vue';
import PresetDock from './components/PresetDock.vue';
import RightInspector from './components/RightInspector.vue';
import CatalogDrawer from './components/CatalogDrawer.vue';
import ViewportOverlays from './components/ViewportOverlays.vue';
import UploadModal from './components/UploadModal.vue';
import UnlockModal from './components/UnlockModal.vue';
import AiRenovateBar from './components/AiRenovateBar.vue';
import { RoomEngine } from './engine/RoomEngine.js';
import { planDailyRoutine } from './engine/pathfinding-client.js';
import { evaluateRoom } from './engine/spatial-client.js';
import { computeSunState } from './engine/sun.js';
import './brand.js';
import { demoAutoPlay, demoExamples, fetchBootstrap, fetchConfig, isDemo, renovateStream } from './api.js';
import './styles/fitroom.less';

let uidSeq = 1;
const nextUid = () => `f-${++uidSeq}`;

/** 付费解锁（¥19.9 图纸包）入口开关。目前整体隐藏；改成 true 即恢复右侧面板的解锁按钮和弹窗 */
const PAYWALL_ENABLED = false;

export default {
  components: {
    TopBar,
    PresetDock,
    RightInspector,
    CatalogDrawer,
    ViewportOverlays,
    UploadModal,
    UnlockModal,
    AiRenovateBar,
  },
  data() {
    return {
      templates: [],
      catalog: [],
      catalogMap: {},
      categories: {},
      presetsByTemplate: {},
      dashboardUrl: '/view/dashboard?proj_key=studio#/schema?key=projects',
      llmEnabled: false,
      vlEnabled: false,
      paywallEnabled: PAYWALL_ENABLED,
      demoMode: isDemo(),
      renovateGenerating: false,
      renovateSteps: [],
      renovateResult: null,
      renovateError: '',
      room: { id: 'studio-28-l', shortName: '28㎡ L型出租屋', areaSqm: 28.2, polygon: [], zones: [], openings: [] },
      baseTemplate: null,
      items: [],
      presetId: 'original',
      mode: 'standard',
      selectedUid: null,
      timeMinutes: 600,
      orientation: 'south',
      sunPlaying: false,
      agentRunning: false,
      catalogOpen: false,
      inspectorOpen: true,
      uploadOpen: false,
      unlockOpen: false,
      showBadges: true,
      diagnosticLabels: [],
      selectedAnchor: null,
      dragMeasures: [],
      agentHud: null,
      engine: null,
      sunTimer: 0,
      lastSunTs: 0,
    };
  },
  computed: {
    presets() { return this.presetsByTemplate[this.baseTemplate?.id || this.room.id] || []; },
    sun() { return computeSunState(this.timeMinutes, this.orientation); },
    report() {
      if (!this.room?.polygon?.length) {
        return { score: 100, diagnostics: [], doorZones: [], errorCount: 0, warningCount: 0, occupiedAreaSqm: 0, occupancyRatio: 0, minPassageCm: null };
      }
      return evaluateRoom(this.room, this.items, this.catalogMap, this.mode);
    },
    budget() {
      return this.items.reduce((s, it) => s + (it.priceOverride !== undefined ? it.priceOverride : (this.catalogMap[it.catalogId]?.priceCny || 0)), 0);
    },
    selectedItem() { return this.items.find((i) => i.uid === this.selectedUid) || null; },
    selectedCat() { return this.selectedItem ? this.catalogMap[this.selectedItem.catalogId] : null; },
    demoExampleList() { return this.demoMode ? demoExamples(this.room.id) : null; },
  },
  watch: {
    items: { deep: true, handler(v) { this.engine?.syncFurniture(v, false); } },
    selectedUid(v) { this.engine?.setSelected(v); },
    report: { deep: true, handler(v) { this.engine?.setSpatialReport(v, this.mode); } },
    sun: { deep: true, handler(v) { this.engine?.setSun(v); } },
    sunPlaying(v) {
      cancelAnimationFrame(this.sunTimer);
      if (!v) return;
      this.lastSunTs = performance.now();
      const tick = (now) => {
        const dt = (now - this.lastSunTs) / 1000;
        this.lastSunTs = now;
        const next = this.timeMinutes + dt * 85;
        this.timeMinutes = next >= 1125 ? 420 : next;
        this.sunTimer = requestAnimationFrame(tick);
      };
      this.sunTimer = requestAnimationFrame(tick);
    },
  },
  async mounted() {
    window.addEventListener('keydown', this.onKey);
    await this.loadBootstrap();
    this.engine = new RoomEngine(this.$refs.canvasHost, {
      onSelect: (uid) => { this.selectedUid = uid; },
      onMoveFurniture: (uid, x, z) => this.moveItem(uid, x, z),
      onOverlayFrame: (p) => {
        this.diagnosticLabels = p.diagnostics;
        this.selectedAnchor = p.selectedAnchor;
        this.dragMeasures = p.dragMeasures;
        this.agentHud = p.agentHud;
      },
    });
    this.engine.setCatalogMap(this.catalogMap);
    this.engine.setRoom(this.room, true);
    this.engine.setSun(this.sun);
    this.engine.syncFurniture(this.items, true);
    this.engine.setSpatialReport(this.report, this.mode);
    // 演示版：进来先自动回放一个示例，让人第一眼就看到结果
    for (const step of demoAutoPlay()) {
      if (step.templateId && this.room.id !== step.templateId) this.selectTemplate(step.templateId);
      await this.runAiRenovate({ prompt: step.prompt, scope: 'auto' });
      if (this.renovateError) break;
    }
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey);
    cancelAnimationFrame(this.sunTimer);
    this.engine?.dispose();
  },
  methods: {
    async loadBootstrap() {
      try {
        const cfg = await fetchConfig();
        this.llmEnabled = Boolean(cfg?.llmEnabled);
        this.vlEnabled = Boolean(cfg?.vlEnabled);
      } catch {
        /* offline */
      }
      const data = await fetchBootstrap();
      if (!data) return;
      this.templates = data.templates;
      this.catalog = data.catalog;
      this.categories = data.categories;
      this.presetsByTemplate = data.presetsByTemplate;
      this.dashboardUrl = data.dashboardUrl;
      this.catalogMap = Object.fromEntries(data.catalog.map((c) => [c.id, c]));
      this.baseTemplate = data.templates[0];
      this.room = { ...data.templates[0] };
      this.applyPreset('original', false);
    },
    instantiate(presetId, scale = 1) {
      const preset = (this.presetsByTemplate[this.baseTemplate.id] || []).find((p) => p.id === presetId);
      return (preset?.items || []).map((it) => ({ ...it, uid: nextUid(), x: Math.round(it.x * scale), z: Math.round(it.z * scale) }));
    },
    refreshEngine(animate) {
      this.engine?.setCatalogMap(this.catalogMap);
      this.engine?.setRoom(this.room, true);
      this.engine?.syncFurniture(this.items, animate);
      this.engine?.setSpatialReport(this.report, this.mode);
      this.engine?.setSun(this.sun);
    },
    selectTemplate(id) {
      const tpl = this.templates.find((t) => t.id === id) || this.templates[0];
      this.baseTemplate = tpl;
      this.room = { ...tpl };
      this.mode = 'standard';
      this.applyPreset('original');
    },
    applyPreset(presetId, animate = true) {
      const preset = (this.presetsByTemplate[this.baseTemplate?.id] || []).find((p) => p.id === presetId);
      const scale = this.baseTemplate ? Math.sqrt(this.room.areaSqm / this.baseTemplate.areaSqm) : 1;
      this.presetId = presetId;
      this.mode = preset?.accessibilityMode || 'standard';
      this.items = this.instantiate(presetId, scale);
      this.selectedUid = null;
      this.stopAgent();
      this.$nextTick(() => {
        this.engine?.syncFurniture(this.items, animate);
        this.engine?.setSpatialReport(this.report, this.mode);
      });
    },
    setMode(mode) {
      this.mode = mode;
      if (this.agentRunning) this.startAgent();
    },
    moveItem(uid, x, z) {
      this.items = this.items.map((it) => (it.uid === uid ? { ...it, x, z } : it));
      this.presetId = null;
    },
    rotateSelected() {
      if (!this.selectedUid) return;
      this.items = this.items.map((it) => (it.uid === this.selectedUid ? { ...it, rotation: (it.rotation + 90) % 360 } : it));
      this.presetId = null;
      if (this.agentRunning) this.startAgent();
    },
    duplicateSelected() {
      const orig = this.selectedItem;
      if (!orig) return;
      const copy = { ...orig, uid: nextUid(), x: orig.x + 40, z: orig.z + 40, priceOverride: undefined };
      this.items = [...this.items, copy];
      this.selectedUid = copy.uid;
      this.presetId = null;
    },
    deleteSelected() {
      if (!this.selectedUid) return;
      this.items = this.items.filter((i) => i.uid !== this.selectedUid);
      this.selectedUid = null;
      this.presetId = null;
      if (this.agentRunning) this.startAgent();
    },
    addFurniture(catalogId) {
      const xs = this.room.polygon.map((p) => p.x);
      const zs = this.room.polygon.map((p) => p.z);
      const cx = Math.round(((Math.min(...xs) + Math.max(...xs)) / 2) / 10) * 10;
      const cz = Math.round(((Math.min(...zs) + Math.max(...zs)) / 2) / 10) * 10;
      const created = { uid: nextUid(), catalogId, x: cx, z: cz, rotation: 0 };
      this.items = [...this.items, created];
      this.selectedUid = created.uid;
      this.presetId = null;
    },
    toggleAgent() {
      if (this.agentRunning) this.stopAgent();
      else this.startAgent();
    },
    startAgent() {
      const plan = planDailyRoutine(this.room, this.items, this.catalogMap, this.mode);
      this.agentRunning = true;
      this.selectedUid = null;
      this.engine?.startRoutine(plan);
    },
    stopAgent() {
      this.agentRunning = false;
      this.agentHud = null;
      this.engine?.stopRoutine();
    },
    async runAiRenovate({ prompt, scope }) {
      if (this.renovateGenerating) return;
      this.renovateGenerating = true;
      this.renovateSteps = [];
      this.renovateResult = null;
      this.renovateError = '';
      this.stopAgent();
      try {
        let ready = false;
        await renovateStream({ prompt, scope, room: this.room, items: this.items }, (ev, payload) => {
          if (ev === 'agent_step' && payload.role) {
            this.renovateSteps = [...this.renovateSteps.filter((s) => s.role !== payload.role), payload];
          } else if (ev === 'error') {
            // 服务端明确报错（模型不可用、返回内容非法等）必须让用户看到
            throw new Error(payload.message || 'AI 生成失败');
          } else if (ev === 'renovate_ready' && payload.plan) {
            ready = true;
            this.applyAiLayout(payload);
          }
        });
        if (!ready) throw new Error('生成中断：服务端没有返回布局结果');
      } catch (err) {
        this.renovateError = err?.message || 'AI 生成失败，请稍后重试';
      } finally {
        this.renovateGenerating = false;
      }
    },
    applyAiLayout(payload) {
      const plan = payload.plan;
      if (payload.room?.polygon?.length) {
        // AI 新生成的房间：它自己就是基准户型（没有写死的预设方案）
        this.baseTemplate = payload.room;
        this.room = { ...payload.room };
      }
      this.presetId = plan.presetId;
      this.mode = plan.accessibilityMode || 'standard';
      this.selectedUid = null;
      this.engine?.clearFurniture();
      this.items = (payload.items || []).map((it) => ({ ...it, uid: it.uid || nextUid() }));
      this.renovateResult = plan;
      this.$nextTick(() => this.refreshEngine(true));
    },
    applyImport({ templateId, areaSqm, name, underlayUrl }) {
      const base = this.templates.find((t) => t.id === templateId) || this.templates[0];
      const area = Math.max(12, Math.min(60, Number(areaSqm) || base.areaSqm));
      const scale = Math.sqrt(area / base.areaSqm);
      this.baseTemplate = base;
      this.room = {
        ...base,
        name: name || `${area}㎡ 导入户型`,
        shortName: `${Math.round(area)}㎡ 导入户型`,
        areaSqm: Number(area.toFixed(1)),
        polygon: base.polygon.map((p) => ({ x: Math.round(p.x * scale), z: Math.round(p.z * scale) })),
        zones: base.zones.map((z) => ({ ...z, x: Math.round(z.x * scale), z: Math.round(z.z * scale), widthCm: Math.round(z.widthCm * scale), depthCm: Math.round(z.depthCm * scale) })),
        openings: base.openings.map((o) => ({ ...o, offsetCm: Math.round(o.offsetCm * scale), widthCm: Math.round(o.widthCm * scale) })),
        underlayUrl,
      };
      this.mode = 'standard';
      this.items = this.instantiate('original', scale);
      this.presetId = 'original';
      this.uploadOpen = false;
      this.stopAgent();
      this.$nextTick(() => this.refreshEngine(true));
    },
    onKey(e) {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'r' || e.key === 'R') this.rotateSelected();
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); this.deleteSelected(); }
      else if (e.key === 'Escape') { this.selectedUid = null; this.uploadOpen = false; this.unlockOpen = false; }
    },
  },
};
</script>
