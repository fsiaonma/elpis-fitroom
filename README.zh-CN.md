<div align="center">

<img src="docs/site/icon.svg" width="72" height="72" alt="小屋沙盘图标">

# 小屋沙盘 FitRoom

**一句话描述房间，把它画出来，按真实尺寸摆好家具，并检查走不走得通。**

[官网](https://fsiaonma.github.io/elpis-fitroom/) · [线上体验](https://fsiaonma.github.io/elpis-fitroom/demo/) · [快速开始](#快速开始) · [工作原理](#工作原理)

[English](./README.md) · **简体中文**

<a href="https://fsiaonma.github.io/elpis-fitroom/demo/"><img src="docs/screenshots/apartment.jpg" alt="小屋沙盘：一句话生成的 30 平单身公寓，右侧是真实尺寸体检" width="900"></a>

</div>

## Elpis 3.0.0 · 检查户型通行受阻

房间预设 → 空间计算 → 通行诊断

对比 28 平米 L 型户型的原始布局和改造方案。28 平米 L 型原方案应报衣柜开门受阻和 48 厘米窄道，改造预设不应继续报开门受阻。

[`fitroom.evaluate`](https://fsiaonma.github.io/elpis-fitroom/site/business.html) · [业务依据](sdd/elpis-3/business.md) · [业务实现](app/modules/fitroom/fitroom.spatial.ts) · [运行回放](scripts/business/replay.cjs)

在本仓库根目录使用 Node.js 22.12+ 和 `@fsiaonma/elpis@3.0.0`。合成数据与固定模型用于验证授权拒绝和回答修复。生产授权和模型质量需要另行验证。

```sh
npm ci --ignore-scripts
npm run build:modules
npm run verify:impact
npm run verify:business
```

## 简介

小屋沙盘（FitRoom）是一个 2.5D 房间规划沙盘，基于 [Elpis](https://github.com/fsiaonma/elpis)（NestJS + Vue 3）和 Three.js 构建。

说清楚要什么房间、多大、放什么、预算多少，小屋沙盘就把房间画出来，按厘米摆好家具，检查门能不能开、过道够不够宽。之后可以直接拖拽微调，也可以再说一句话让它改。

## 为什么做它

一张好看但衣柜门打不开的效果图帮不上忙。小屋沙盘遵循三条原则：

| | |
|---|---|
| **按你的话来画** | 房间类型、面积、家具、预算、谁来住，都从你的句子里读出来。模型不可用或返回内容不能用时直接报错，不会悄悄给一间默认的房间。 |
| **位置由规则算出，不由模型决定** | 模型只负责说「放什么、大致靠哪」。每件家具的位置由确定性的求解器计算，算完再按真实尺寸复核。 |
| **做不到的会明说** | 哪件家具改放到了另一面墙、哪件没放进去、哪个要求暂不支持，都列在生成结果下面。 |

## 功能

- **自然语言需求。** 读出房间类型、面积、家具、预算、居住者和宠物，并分清是「新画一间」还是「改当前这间」。
- **生成房间。** 按面积生成轮廓、门和窗；提到卫生间、厨房时划出对应分区。
- **按规则摆放。** 床和衣柜靠墙，书桌靠窗，电视对着沙发或床，门口保持通畅。
- **真实尺寸体检。** 每次布局都检查碰撞、过道宽度（60cm，轮椅模式 80cm）和开门空间。还可以放出一个小人走一遍日常，验证每个位置都走得到。
- **动手微调。** 在 2.5D 沙盘里拖拽家具（按住 <kbd>Shift</kbd> 以 1cm 微调）、旋转，或从 50 件家具库里添加。体检和预算实时更新。
- **继续用一句话改。** 「把床换成 1.5 米的，再加一个书架」只改动提到的部分。
- **日照。** 按时间和房间朝向预览光影。
- **不配 Key 也能用。** 内置 3 个户型、每个户型 4 套预设方案，家具库、拖拽和体检都不需要模型。

## 线上体验

**[fsiaonma.github.io/elpis-fitroom/demo](https://fsiaonma.github.io/elpis-fitroom/demo/)**，不用安装、不用账号、不用 Key。

| [25 平客厅](https://fsiaonma.github.io/elpis-fitroom/demo/?example=living) | [换张床，加个书架](https://fsiaonma.github.io/elpis-fitroom/demo/?example=bedroom-edit) | [给爸妈的适老卧室](https://fsiaonma.github.io/elpis-fitroom/demo/?example=elder) |
|:---:|:---:|:---:|
| [![客厅](docs/screenshots/living.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=living) | [![修改卧室](docs/screenshots/edit.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=bedroom-edit) | [![适老卧室](docs/screenshots/elder.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=elder) |

线上体验是同一套前端的纯静态版本，没有后端，也没有接模型。「生成」是回放 8 个用真实模型（qwen-max）录下来的示例，自己输入的文字不会被规划。拖拽、旋转、加家具、体检和日照照常在浏览器里实时计算。

## 快速开始

在 **Node.js 22** 上开发和测试。

```bash
git clone https://github.com/fsiaonma/elpis-fitroom.git
cd elpis-fitroom
npm install

npm run build && npm start
# 打开 http://localhost:8032/view/fitroom
```

也可以用 `npm run dev`，改代码会自动刷新。它需要 9002 端口空闲：如果另一个 Elpis 项目正在以 dev 模式运行，页面会是空白的。

### 接入模型

「一句话生成房间」需要一个 OpenAI 兼容的模型，默认配置指向通义千问（百炼）。

```bash
export LLM_API_KEY=sk-...
npm run build && npm start
```

| 变量 | 是否必填 | 默认值 | 用途 |
|---|---|---|---|
| `LLM_API_KEY` | 使用 AI 功能时必填 | – | 文本模型和视觉模型的 API Key |
| `LLM_MODEL` | 否 | `qwen-plus` | 理解需求用的文本模型 |
| `LLM_BASE_URL` | 否 | `https://dashscope.aliyuncs.com/compatible-mode/v1` | 任意 OpenAI 兼容的服务地址 |
| `VL_MODEL` | 否 | `qwen3-vl-plus` | 识别上传户型图用的视觉模型 |

这些配置也可以写进 `config/config.local.js`，它会覆盖 `config/config.default.js`，并且不进 git。

不配 Key 时，输入条显示「AI 未配置」并且不可用，其余功能照常，不会有任何内容冒充 AI 的结果。

## 工作原理

```mermaid
flowchart LR
    A[一句话] --> B[理解需求<br/>模型 → 结构化需求]
    B --> C[画房间<br/>轮廓、门窗、分区]
    C --> D[落位<br/>确定性求解器]
    D --> E[体检<br/>碰撞、过道、开门、可达]
    E -- 有问题，最多 3 轮 --> B
    E --> F[2.5D 沙盘<br/>拖拽、旋转、一句话修改]
```

1. **理解需求。** 模型把一句话变成结构化的需求：房间、分区、家具清单和偏好。
2. **画房间。** 按需求生成轮廓和门窗，或者沿用当前房间。
3. **落位。** 求解器为每件家具尝试靠墙和居中的候选位置，保留得分最高的。
4. **体检。** 用真实尺寸检查碰撞、过道、开门空间和能否走通。
5. **修正。** 剩下的问题回给模型，最多 3 轮；仍然放不下的如实列出。

## 目录结构

```text
app/
  modules/fitroom/        NestJS 模块（TypeScript）
    fitroom.orchestrator.ts   提示词、模型多轮调用、校验循环
    fitroom.layout.ts         落位求解器
    fitroom.spatial.ts        碰撞、过道、开门检测
    fitroom.pathfinding.ts    日常动线可达性
    fitroom.catalog.ts        带真实尺寸的家具库
    fitroom.templates.ts      内置户型
  pages/fitroom/          Vue 3 页面
    api.js                    访问后端（或演示数据）的唯一出口
    engine/                   Three.js 房间引擎
    components/               顶栏、体检面板、家具库、AI 输入条
config/                   config.default.js、config.local.js（不进 git）
demo/                     静态演示入口和录制的示例
docs/                     官网（GitHub Pages）和构建好的线上体验（docs/demo/）
scripts/                  命令行工具、测试、演示录制与构建
sdd/                      各阶段的规格、方案和任务
```

## 常用命令

| 命令 | 说明 |
|---|---|
| `npm run build` | 编译后端模块并构建生产版前端 |
| `npm start` | 启动服务，端口 8032（可用 `PORT` 覆盖） |
| `npm run dev` | 前端开发服务器、TypeScript 监听和自动重启的后端 |
| `npm run try:ai -- "20平米的卧室，双人床、大衣柜、靠窗书桌"` | 在终端里跑一遍 AI 流程，并打印俯视字符图 |
| `npm run test:fitroom` | 运行布局、空间和编排测试（模型已打桩，不联网） |
| `npm run demo:record` | 用真实模型重新录制演示示例 |
| `npm run demo:build` | 把静态演示构建到 `docs/demo/` |
| `npm run demo:shots` | 重新截取官网截图（需要 Google Chrome） |

## 已知限制

- 一次只处理一间房：不支持隔墙，也不支持多个房间的整套户型。
- 真实生成一次大约 10–30 秒。
- 模型偶尔会漏掉或挪动你要的家具，出现时会列在结果下面。
- 价格是家具库里的估算价。

## 基于 Elpis

模块加载、配置、服务启动和前端构建都来自 [Elpis](https://fsiaonma.github.io/elpis/)，一个 NestJS + Vue 框架。小屋沙盘是构建在它之上的业务仓库。
