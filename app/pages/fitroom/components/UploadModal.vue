<template>
  <div v-if="open" class="fr-modal-mask" @click.self="$emit('close')">
    <div class="fr-modal">
      <div class="fr-modal-head">
        <div><h2>上传户型图 · 秒变 2.5D 沙盘</h2><p>支持 PNG / JPG / WebP，自动匹配比例尺与轮廓</p></div>
        <button class="fr-icon-btn" @click="$emit('close')">✕</button>
      </div>
      <div class="fr-modal-body">
        <div class="fr-drop" :class="{ scan: scanning }" @click="$refs.file.click()" @dragover.prevent @drop.prevent="onDrop">
          <input ref="file" type="file" accept="image/*" hidden @change="onPick" />
          <img v-if="previewUrl" :src="previewUrl" alt="户型图预览" />
          <div v-else><div style="font-size:28px">🖼️</div><b>点击或拖拽粉丝户型图到此处</b><p style="font-size:11px;color:#a8a29e">也可直接选标准户型 + 输入套内面积</p></div>
        </div>
        <div v-if="hint" class="fr-ok">{{ hint }}</div>
        <div class="fr-form-grid">
          <label><span>匹配基础轮廓</span>
            <select v-model="templateId"><option v-for="t in templates" :key="t.id" :value="t.id">{{ t.shortName }}</option></select>
          </label>
          <label><span>实际套内面积（㎡）</span>
            <input v-model.number="areaSqm" type="number" min="12" max="60" step="0.5" />
          </label>
        </div>
        <label class="fr-form-grid" style="grid-template-columns:1fr"><span style="font-size:11px;font-weight:750">沙盘名称</span>
          <input v-model="roomName" type="text" style="width:100%;border:1px solid #e7e5e4;border-radius:12px;padding:8px 10px" />
        </label>
      </div>
      <div class="fr-modal-foot">
        <button class="fr-btn ghost" @click="$emit('close')">取消</button>
        <button class="fr-btn hot" :disabled="scanning" @click="confirm">✦ 生成 2.5D 沙盘</button>
      </div>
    </div>
  </div>
</template>

<script>
import { analyzeFloorplan } from '../api.js';

export default {
  props: { open: Boolean, templates: { type: Array, default: () => [] }, vlEnabled: { type: Boolean, default: false } },
  emits: ['close', 'confirm'],
  data() {
    return {
      scanning: false,
      previewUrl: '',
      templateId: 'studio-28-l',
      areaSqm: 28,
      roomName: '粉丝 28㎡ 奇葩出租屋',
      hint: '',
    };
  },
  methods: {
    onPick(e) { const f = e.target.files?.[0]; if (f) this.analyze(f); },
    onDrop(e) { const f = e.dataTransfer.files?.[0]; if (f) this.analyze(f); },
    async analyze(file) {
      this.scanning = true;
      this.hint = '';
      try {
        const url = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('无法读取图片'));
          reader.readAsDataURL(file);
        });
        const img = await new Promise((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('图片格式不支持'));
          el.src = url;
        });
        await new Promise((r) => setTimeout(r, 900));
        const scale = Math.min(1, 220 / Math.max(img.width, img.height));
        const w = Math.max(16, Math.round(img.width * scale));
        const h = Math.max(16, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        let ratio = img.width / Math.max(1, img.height);
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          const { data } = ctx.getImageData(0, 0, w, h);
          let minX = w, maxX = 0, minY = h, maxY = 0, dark = 0;
          for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            if (lum < 145 && data[i + 3] > 80) {
              dark++; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
          }
          if (dark > 40 && maxX - minX > 20 && maxY - minY > 20) ratio = (maxX - minX) / (maxY - minY);
        }
        const nr = ratio < 1 ? 1 / ratio : ratio;
        this.previewUrl = url;
        let serverHint = '';
        try {
          const data = await analyzeFloorplan({
            imageDataUrl: url,
            aspectRatio: nr,
            areaSqm: this.areaSqm,
            mode: this.vlEnabled ? 'auto' : 'offline',
          });
          if (data) {
            this.templateId = data.templateId || this.templateId;
            this.areaSqm = data.suggestedAreaSqm || this.areaSqm;
            this.roomName = data.roomName || this.roomName;
            serverHint = data.hint || '';
            if (data.source === 'hybrid' || data.source === 'vl') {
              serverHint = `（${data.source === 'vl' ? '视觉模型' : '视觉+轮廓'}）${serverHint}`;
            }
          }
        } catch {
          /* keep local fallback */
        }
        if (!serverHint) {
          this.templateId = nr >= 1.55 ? 'studio-18-narrow' : this.areaSqm >= 33 ? 'studio-36-loft' : 'studio-28-l';
          if (this.templateId === 'studio-18-narrow') this.areaSqm = 18;
          this.roomName = `导入 · ${this.areaSqm}㎡ 实测户型`;
          serverHint = `已识别主轮廓宽高比 ${nr.toFixed(2)} : 1，请确认套内面积校准比例尺。`;
        }
        this.hint = serverHint;
      } catch (err) {
        this.hint = err.message || '解析失败';
      } finally {
        this.scanning = false;
      }
    },
    confirm() {
      this.$emit('confirm', { templateId: this.templateId, areaSqm: this.areaSqm, name: this.roomName, underlayUrl: this.previewUrl });
    },
  },
};
</script>
