# Tasks · Elpis FitRoom v1 MVP

| 编号 | 任务 | 完成标准 | 状态 |
| :--- | :--- | :--- | :---: |
| T01 | 搭建 Elpis 项目骨架与 `sdd/v1-mvp/` | `server.js`(8032)、`build.js`、`package.json`、`tsconfig.json`、`config/`、`model/` 就绪，`npm install` 成功 | ✅ |
| T02 | 后端契约与静态数据（户型/家具库/方案） | `fitroom.types.ts`、`catalog.ts`(26件)、`templates.ts`(3套)、`presets.ts`(12套) 通过 `tsc` | ✅ |
| T03 | 后端核心空间碰撞与 A* 寻路引擎 | `fitroom.spatial.ts` 与 `fitroom.pathfinding.ts` 完成，通过 `test-fitroom.js` 全部断言 | ✅ |
| T04 | NestJS 控制器、JSON 仓库与 `schemaConfig` 后台 | `/api/fitroom/{config,bootstrap,evaluate,routine,projects,save,unlock}` 与 `/api/fitroom/manage/*` 联调可用 | ✅ |
| T05 | Three.js 2.5D 渲染引擎（JS 模块化） | `RoomEngine.js`、`roomBuilder.js`、`furnitureBuilder.js`、`agentMesh.js`、`sun.js`、`math.js` | ✅ |
| T06 | Vue 3 主页面与 7 个浮动 HUD/弹窗组件 | `fitroom.vue`、`TopBar`、`PresetDock`、`RightInspector`、`CatalogDrawer`、`ViewportOverlays`、`UploadModal`、`UnlockModal` | ✅ |
| T07 | 全量构建与自动化测试 | `npm run build` 与 `npm run test:fitroom` 均退出码 0 | ✅ |
| T08 | 8032 端口启动与浏览器实机验收 | `http://localhost:8032/` 正常渲染，验证 28㎡ 原始报警、爆改飞入、AI 小人、解锁与后台入口 | ✅ |
