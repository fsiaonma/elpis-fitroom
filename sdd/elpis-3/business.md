# fitroom.evaluate · 检查户型通行受阻

28 平米 L 型原方案应报衣柜开门受阻和 48 厘米窄道，改造预设不应继续报开门受阻。

Flag a blocked door and a 48 cm passage in the original studio layout.

## Decision

以 [fitroom.orchestrator.ts](../../app/modules/fitroom/fitroom.orchestrator.ts) 调用的 [evaluateRoom](../../app/modules/fitroom/fitroom.spatial.ts) 为依据。
[合成样例](../../scripts/business/sample.cjs) 只选择 studio-28-l，实际调用本项目业务函数，限定输出字段。
[独立断言](../../scripts/business/check.cjs) 按上述规则固定预期，修改前需复核业务含义。

在仓库根用 Node.js 22.12+ 执行 `npm ci --ignore-scripts`、`npm run build:modules` 和 `npm run verify:business`。
`node_modules/.bin/elpis capability show fitroom.evaluate` 查看声明。check-fitroom 为验收用 Skill 名称。声明不注册线上接口，离线校验不能证明生产授权或模型质量。
