# Spec · Elpis FitRoom v2 视觉识别与 AI 爆改

## 1. 目标
在 v1 离线沙盘之上，接入 **可降级** 的大模型能力：户型图识图校准、自然语言一键爆改，且 **无 Key 时行为与 v1 一致**。

## 2. 稳定面（本阶段交付）
1. `GET /api/fitroom/config` 返回 `llmEnabled` / `vlEnabled`。
2. `POST /api/fitroom/analyze/floorplan`：轮廓宽高比 + 模板匹配；配置 VL 时用 `qwen-vl-max` 复核。
3. `POST /api/fitroom/renovate/stream`：SSE 三 Agent（户型参谋 / 爆改搭配 / 体检校验）→ `renovate_ready` 含家具列表与体检分。不同话术必须落到不同家具组合（预算/适老/养猫/小孩），体检 Agent 对新增件做碰撞与过道自愈。
4. 前端底部 **AI 爆改** 输入条 + 上传户型走服务端分析（失败回退本地启发式）。
5. `app/agents/` 注册 surveyor / stylist / inspector（Elpis Agent 发现）。

## 3. 仍属 v2 后续（本阶段不做）
- 矢量墙体拉线编辑、真实微信支付、短视频导出。

## 4. 验收
- 无 `config.local.js`：`npm run test:fitroom` 通过，AI 条显示「离线规则」，关键词爆改可用。
- 配置 DashScope Key：文本走 `qwen-max`/`qwen-plus`，视觉走账号可用的 `qwen3-vl-plus`（`qwen-vl-max` 不可用时自动回退）。上传户型与 AI 爆改可走云端。