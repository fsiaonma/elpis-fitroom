<template>
  <div class="fr-panel fr-ai-bar">
    <div class="fr-ai-row">
      <span
        class="fr-ai-tag"
        :class="{ on: llmEnabled }"
        :title="demo ? '在线演示没有接入大模型：这里回放的是真实模型事先生成好的结果' : ''"
      >{{ demo ? '演示回放' : llmEnabled ? 'AI 在线' : 'AI 未配置' }}</span>
      <div v-if="!demo" class="fr-ai-scope" title="AI 是新画一间房，还是在当前房间里布置">
        <button
          v-for="s in scopes"
          :key="s.id"
          class="fr-chip"
          :class="{ active: scope === s.id }"
          :disabled="generating"
          @click="scope = s.id"
        >{{ s.label }}</button>
      </div>
      <input
        v-model="prompt"
        class="fr-ai-input"
        type="text"
        :disabled="generating || !llmEnabled"
        :placeholder="llmEnabled ? placeholder : '请先在 config/config.local.js 配置大模型 API Key 并重启'"
        @keydown.enter.prevent="submit"
      />
      <button class="fr-btn hot" :disabled="generating || !llmEnabled || !prompt.trim()" @click="submit">
        {{ generating ? '生成中…' : '✦ AI 生成' }}
      </button>
    </div>

    <div v-if="showExamples" class="fr-ai-examples">
      <span>{{ demo ? '点一个示例回放：' : '试试：' }}</span>
      <button v-for="e in exampleList" :key="e" class="fr-ai-example" @click="pickExample(e)">{{ e }}</button>
    </div>

    <div v-if="generating && steps.length" class="fr-ai-steps">
      <span v-for="s in steps" :key="s.role" :class="s.state">{{ s.title }}：{{ s.message }}</span>
    </div>

    <div v-if="error" class="fr-ai-result error">
      <b>生成失败</b>
      <span>{{ error }}</span>
      <button class="fr-ai-close" title="关闭" @click="$emit('dismiss')">×</button>
    </div>

    <div v-else-if="result && !generating" class="fr-ai-result" :class="{ warn: result.notes.length }">
      <div class="fr-ai-result-head">
        <b>{{ result.newRoom ? '已生成新房间' : '已更新当前房间' }}</b>
        <span>体检 {{ result.score }}/100 · 家具 ¥{{ result.budgetCny.toLocaleString('zh-CN') }} · 模型 {{ result.rounds }} 轮</span>
        <button class="fr-ai-close" title="关闭" @click="$emit('dismiss')">×</button>
      </div>
      <p v-if="result.summary">{{ result.summary }}</p>
      <ul v-if="result.notes.length">
        <li v-for="(n, i) in result.notes" :key="i">{{ n }}</li>
      </ul>
      <small v-if="demo">可以直接拖拽微调。这是回放的录制结果；本地配置模型 API Key 后可以自由输入需求和修改。</small>
      <small v-else>可以直接拖拽微调，或继续输入「把书桌挪到窗边」「去掉沙发」这类修改。</small>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    llmEnabled: { type: Boolean, default: false },
    generating: { type: Boolean, default: false },
    steps: { type: Array, default: () => [] },
    result: { type: Object, default: null },
    error: { type: String, default: '' },
    /** 静态演示版：没有大模型，只回放录制好的示例 */
    demo: { type: Boolean, default: false },
    /** 演示版当前可回放的示例；不传则用内置示例 */
    examples: { type: Array, default: null },
  },
  emits: ['submit', 'dismiss'],
  data() {
    return {
      prompt: '',
      scope: 'auto',
      scopes: [
        { id: 'auto', label: '自动' },
        { id: 'new', label: '画新房间' },
        { id: 'current', label: '改当前房间' },
      ],
      builtinExamples: [
        '画一间 15 平米的主卧，1.8 米床、大衣柜、靠窗书桌',
        '30 平单身公寓，带卫生间和厨房，养一只猫，预算两万',
        '预算五千，喜欢打游戏，不养宠物',
        '把床换成 1.2 米的，再加一个书架',
      ],
    };
  },
  computed: {
    exampleList() { return this.examples || this.builtinExamples; },
    showExamples() {
      if (this.generating || !this.llmEnabled || !this.exampleList.length) return false;
      // 演示版只能回放示例，所以出了结果之后示例也一直留着
      return this.demo ? true : !this.steps.length && !this.result && !this.error;
    },
    placeholder() {
      if (this.demo) return '在线演示：点下方示例，回放真实模型生成的房间';
      if (this.scope === 'new') return '描述你想要的房间：类型、面积、要放什么、预算…';
      if (this.scope === 'current') return '描述怎么布置或修改当前房间：预算、生活方式，或「把书桌挪到窗边」';
      return '说出你的需求：画一间什么样的房间，或怎么改当前房间';
    },
  },
  methods: {
    pickExample(text) {
      this.prompt = text;
      if (this.demo) this.submit();
    },
    submit() {
      const text = this.prompt.trim();
      if (!text || this.generating || !this.llmEnabled) return;
      this.$emit('submit', { prompt: text, scope: this.scope });
    },
  },
};
</script>
