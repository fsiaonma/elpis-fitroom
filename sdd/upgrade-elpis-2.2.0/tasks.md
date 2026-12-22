# 任务 · Elpis 2.2.0

实施依据为 [spec](spec.md)、[plan](plan.md) 和本任务板。

- [x] T01 验证 2.1.6 的生产构建、布局求解及模型桩回归。
- [x] T02 锁定 2.2.0，确认实际安装、来源与完整性。
- [x] T03 新锁文件重装、构建、业务回归、HTTP 与 SSE、T07 全部通过。

## 验证记录 · 2026-12-22

- 基线为 `fb51e0a9a6` 的 2.1.6，使用 Node 22.22.0、npm 10.9.4。原版和升级版在独立副本按各自锁文件执行 `npm ci --offline --ignore-scripts`、`npm run build` 和 `npm run test:fitroom`，均通过。
- 工作区使用 `npm install --offline --save-exact @fsiaonma/elpis@2.2.0 --ignore-scripts`。仅更换一个包，`npm ls`、实际加载路径和锁文件均确认为官方 2.2.0，其余依赖记录不变。重新构建并运行同一业务脚本通过。
- `test:fitroom` 的 8 组检查覆盖户型、碰撞、动线、识图降级、布局及模型桩。两版副本和升级后工作区的脚本输出一致。保留原有大于 500 kB 的分包提示。
- 临时服务核对生产页面、配置、3 套户型、布局体检以及缺少密钥时 SSE 返回错误且不发成功事件。初次探测将 POST 成功误判为必须返回 200，旧版复现后按 Nest 默认的 201 校正探测，两版通过。未修改业务逻辑，未连接真实模型或支付服务。
- 在 Elpis 仓库执行 `npm run compat -- --project elpis-fitroom`，试装、最小 Job、生产构建、2 个模板与业务回归均通过。归档 SHA-512 与官方锁定值相同。报告保存在框架仓库本地 `outputs/compat/2026-12-22T07-58-30-286Z-QEy1RG/report.md`。
