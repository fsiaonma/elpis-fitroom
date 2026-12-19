# Plan · Elpis FitRoom v1 MVP

## 1. 技术选型与框架对齐
完全对齐同仓兄弟项目 `elpis-wayplay`（8030）与 `elpis-playlab`（8031）：
- **基座**：`@fsiaonma/elpis: "file:../elpis"`
- **端口**：`8032`（`server.js` 与 `package.json` `dev`/`start` 均默认 `8032`）
- **后端**：NestJS 模块 `app/modules/fitroom/`（`tsc -p tsconfig.json` 编译到 `dist/`），暴露 `/api/fitroom/*` 与 `schemaConfig` CRUD `/api/fitroom/manage/*`，JSON 文件持久化到 `data/projects/`。
- **前端**：Vue 3 单页入口 `app/pages/fitroom/entry.fitroom.js`（Elpis Vite 构建至 `app/public/dist/`，`.js`/`.vue`/`.less` 扩展名），内部挂载 `Three.js` 正交等距引擎（`app/pages/fitroom/engine/RoomEngine.js`）。
- **双端一致的几何校验**：
  - 后端 `fitroom.spatial.ts` / `fitroom.pathfinding.ts` 作为权威接口（`/api/fitroom/evaluate`、`/api/fitroom/routine`、`save` 时落库计分），并由 `scripts/test-fitroom.js` 自动化验证。
  - 前端 `engine/spatial-client.js` / `engine/pathfinding-client.js` 保持同构算法，保证拖拽家具与切换方案时 **0ms 延迟 60fps 实时反馈**。

## 2. 目录结构
- `server.js` / `build.js` / `tsconfig.json` / `config/`
- `model/fitroom/model.js` & `project/studio.js`
- `app/contracts/fitroom.types.ts`
- `app/modules/fitroom/`（`module`, `controller`, `manage.controller`, `repository`, `catalog`, `templates`, `presets`, `spatial`, `pathfinding`）
- `app/pages/fitroom/`（`entry.fitroom.js`, `fitroom.vue`, `engine/*.js`, `components/*.vue`, `styles/fitroom.less`）
- `scripts/test-fitroom.js`

## 3. 降级策略
- 无 LLM API Key 时完全离线可用：上传户型图使用前端 `<canvas>` 亮度阈值边界框估算宽高比并匹配模板。
- 避免与其他 Elpis 项目的 Vite Dev Server 端口 `9002` 冲突：默认使用 `npm run build && npm start` 在 `8032` 独立提供服务。
