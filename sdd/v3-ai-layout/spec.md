# v3 · AI 画房间（需求 → 房间 + 布局 → 微调）

## 目标

用户输入一句需求，模型理解后画出一间房（尺寸 / 形状 / 门窗 / 功能区）并摆好家具，结果直接进入 3D 沙盘，用户再拖拽或继续用文字微调。

## 流程

```text
需求文本 ──► 大模型（只输出结构化意图，不输出坐标）
              room:  矩形 / L 形、宽深、门、窗、卫浴 / 厨房 / 阳台功能区
              items: catalogId + 靠哪面墙 / 沿墙位置 / 依附哪件家具 / 对着哪件家具
         ──► 求解器 fitroom.layout.ts（确定性）
              候选位置逐个过 evaluateRoom（碰撞 / 出界 / 门扇 / 过道）+ 日常动线可达
         ──► 有问题（放不下、新增报警、动线被堵、超预算）→ 原样回喂模型，最多 3 轮，取最好一轮
         ──► SSE renovate_ready { plan, room?, items, report } → 前端载入沙盘
```

## 稳定面

- 接口：`POST /api/fitroom/renovate/stream`，body `{ prompt, room, items, scope }`，`scope ∈ auto | new | current`。
- 坐标：整数厘米，x 西→东，z 北→南；模型永远不写坐标。
- 模型配置：`config/config.local.js` 的 `ai.llm`（OpenAI 兼容接口，当前 `qwen-max`）。不使用 `response_format: json_object`（DashScope 上会截断嵌套数组）。

## 边界与禁止

- 禁止静默降级：没配 Key、模型报错 / 超时、返回内容解析不了，一律向用户报错，不回退到预设方案。
- 放不下的家具必须出现在结果说明里，不能悄悄丢掉。
- 局部微调（"把 X 挪到…""去掉 X"）不改动用户没点名的家具；这些家具原有的问题只提示、不自动修。
- 不支持：隔墙 / 多房间（按一个开间近似并说明）、斜墙、从户型图精确还原墙体（上传入口沿用 v2）。

## 验收

- `npm run test:fitroom` 全部通过（房间生成、求解器、模型打桩的编排循环）。
- `npm run try:ai -- "需求"` 用真实模型出结果并打印俯视图。
- 浏览器：输入需求 → 新房间渲染 → 文字修改 → 拖拽微调，体检面板实时更新。

## 在线演示（GitHub Pages）

- `docs/` 整个目录由 `.github/workflows/pages.yml` 发布到 GitHub Pages：根目录是官网（`docs/index.html` + `docs/site/`，手写静态页，中英双语），`docs/demo/` 是线上体验，官网上的「线上体验」才进入演示。
- 线上体验纯静态、无后端、不含任何密钥：`npm run demo:build` 把 `demo/` 打包到 `docs/demo/`。
- 进入线上体验会自动回放一个示例（默认 `apartment`）；`?example=<示例 id>` 指定示例，`?example=none` 不自动回放。官网的示例卡片用这个参数直达。
- 官网截图在 `docs/screenshots/`，用 `npm run demo:shots` 重新截（需要本机有 Chrome，且先 `demo:build`）。
- 图标是自制的等轴测小屋：`docs/site/icon.svg`（官网）、`demo/index.html`（线上体验）、`app/pages/fitroom/brand.js`（应用页头和浏览器标签）三处是同一份图形，改动时一起改。
- 数据是录制的：`npm run demo:record` 用真实模型跑 `scripts/record-demo.js` 里列出的需求，把完整事件流存进 `demo/data/scenarios.json`，演示版原样回放。
- 前端所有接口调用都走 `app/pages/fitroom/api.js`；演示入口 `demo/main.js` 设置 `window.__FITROOM_DEMO__` 后，`api.js` 改读录制数据。
- 演示版明确标注「演示回放」；输入和示例对不上时直接提示没有接入模型，不伪造结果。
- 拖拽微调、碰撞 / 过道体检、小人走日常、日照在演示版里都是真实计算（本来就在浏览器里跑）。

## 付费入口

- 右侧面板的「¥19.9 解锁」按钮和解锁弹窗由 `fitroom.vue` 里的 `PAYWALL_ENABLED` 控制，当前为 `false`（隐藏）。后端 `/api/fitroom/unlock` 与 `UnlockModal.vue` 保留未删。
