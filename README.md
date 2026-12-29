<div align="center">

<img src="docs/site/icon.svg" width="72" height="72" alt="FitRoom icon">

# FitRoom

**Describe a room in one sentence. Get it drawn, furnished at real dimensions, and checked for walkability.**

[Website](https://fsiaonma.github.io/elpis-fitroom/) · [Live Demo](https://fsiaonma.github.io/elpis-fitroom/demo/) · [Quick Start](#quick-start) · [How It Works](#how-it-works)

**English** · [简体中文](./README.zh-CN.md)

<a href="https://fsiaonma.github.io/elpis-fitroom/demo/"><img src="docs/screenshots/apartment.jpg" alt="FitRoom: a 30 m² studio generated from one sentence, with the dimension check-up on the right" width="900"></a>

</div>

## Elpis 3.0.0 · Check room clearance

Room preset → geometry engine → clearance report

Compare the original 28 m² L-shaped studio with a renovated preset. Flag a blocked door and a 48 cm passage in the original studio layout.

[`fitroom.evaluate`](https://fsiaonma.github.io/elpis-fitroom/site/business.html) · [Rules](sdd/elpis-3/business.md) · [Implementation](app/modules/fitroom/fitroom.spatial.ts) · [Replay](scripts/business/replay.cjs)

From the repository root with Node.js 22.12+ and `@fsiaonma/elpis@3.0.0`, run the following checks. The replay uses synthetic data and a fixed model. It covers denial and answer correction. Production access and model quality need separate verification.

```sh
npm ci --ignore-scripts
npm run build:modules
npm run verify:impact
npm run verify:business
```

## Overview

FitRoom (小屋沙盘) is a 2.5D room-planning sandbox built on [Elpis](https://github.com/fsiaonma/elpis) (NestJS + Vue 3) and Three.js.

You say what room you want, how big it is, what goes in it and what you can spend. FitRoom draws the room, places the furniture in centimetres, verifies that doors open and aisles are wide enough, and then lets you drag things around or change the layout with another sentence.

> The application interface is in Chinese.

## Why FitRoom

A pretty render that hides a wardrobe that cannot open is of no use. FitRoom is built around three rules:

| | |
|---|---|
| **It draws what you asked for** | Room type, area, furniture, budget and occupants are read from your sentence. If the model is unavailable or returns something unusable, you get an error, never a silent default room. |
| **Positions come from rules, not from the model** | The model only decides *what* to place and *roughly where*. A deterministic solver computes every position, and the result is checked again at real sizes. |
| **It says what it could not do** | A piece that was moved to another wall, a piece that was left out, a request that is not supported yet: each is listed under the result. |

## Features

- **Natural-language brief.** Reads room type, area, furniture, budget, occupants and pets, and tells "draw a new room" apart from "change this one".
- **Room generation.** Produces the outline, door and windows for the requested area, plus bathroom and kitchen zones when asked.
- **Rule-based placement.** Beds and wardrobes go against walls, desks near the window, the TV faces the sofa or bed, and the door stays clear.
- **Real-dimension check-up.** Scores every layout on collisions, aisle width (60 cm, or 80 cm in wheelchair mode) and door swing. A walking figure runs a daily routine to prove each spot is reachable.
- **Hands-on editing.** Drag furniture in the 2.5D sandbox (hold <kbd>Shift</kbd> for 1 cm steps), rotate it, or add pieces from a 50-item catalog. The check-up and the budget update live.
- **Follow-up edits in words.** "Swap the bed for a 1.5 m one and add a bookshelf" changes only what you mention.
- **Sunlight.** Preview light and shadow by time of day and room orientation.
- **Works without a key.** Three built-in floor plans with four preset layouts each, the catalog, dragging and the check-up need no model.

## Live Demo

**[fsiaonma.github.io/elpis-fitroom/demo](https://fsiaonma.github.io/elpis-fitroom/demo/)** requires no install, account or key.

| [25 m² living room](https://fsiaonma.github.io/elpis-fitroom/demo/?example=living) | [Swap the bed, add a shelf](https://fsiaonma.github.io/elpis-fitroom/demo/?example=bedroom-edit) | [Accessible bedroom for parents](https://fsiaonma.github.io/elpis-fitroom/demo/?example=elder) |
|:---:|:---:|:---:|
| [![Living room](docs/screenshots/living.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=living) | [![Bedroom edit](docs/screenshots/edit.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=bedroom-edit) | [![Accessible bedroom](docs/screenshots/elder.jpg)](https://fsiaonma.github.io/elpis-fitroom/demo/?example=elder) |

The demo is the same frontend served as static files, with no backend and no model. "Generate" replays one of 8 examples recorded from a real model (qwen-max); free-form text is not planned there. Dragging, rotating, adding furniture, the check-up and sunlight are computed in the browser as usual.

## Quick Start

Developed and tested on **Node.js 22**.

```bash
git clone https://github.com/fsiaonma/elpis-fitroom.git
cd elpis-fitroom
npm install

npm run build && npm start
# open http://localhost:8032/view/fitroom
```

`npm run dev` starts a hot-reloading setup instead. It needs port 9002 to be free: if another Elpis project is already running in dev mode, the page stays blank.

### Connect a model

Generating a room from a sentence needs an OpenAI-compatible model. The defaults target Qianwen (DashScope).

```bash
export LLM_API_KEY=sk-...
npm run build && npm start
```

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `LLM_API_KEY` | For AI features | – | API key for the text and vision models |
| `LLM_MODEL` | No | `qwen-plus` | Text model used to understand the brief |
| `LLM_BASE_URL` | No | `https://dashscope.aliyuncs.com/compatible-mode/v1` | Any OpenAI-compatible endpoint |
| `VL_MODEL` | No | `qwen3-vl-plus` | Vision model used to read an uploaded floor plan |

The same settings can be placed in `config/config.local.js`, which overrides `config/config.default.js` and is ignored by git.

Without a key, the input bar shows "AI 未配置" and is disabled. Everything else keeps working, and nothing pretends to be AI output.

## How It Works

```mermaid
flowchart LR
    A[One sentence] --> B[Understand<br/>LLM → structured brief]
    B --> C[Draw<br/>outline, door, windows, zones]
    C --> D[Place<br/>deterministic solver]
    D --> E[Check<br/>collisions, aisles, doors, reachability]
    E -- problems, up to 3 rounds --> B
    E --> F[2.5D sandbox<br/>drag, rotate, edit in words]
```

1. **Understand.** The model turns the sentence into a structured brief: room, zones, furniture list and preferences.
2. **Draw.** The outline, door and windows are generated from the brief, or the current room is kept.
3. **Place.** The solver tries wall and free-standing candidates for each piece and keeps the best-scoring one.
4. **Check.** Collisions, aisles, door swing and walkability are verified with real sizes.
5. **Revise.** Remaining problems are fed back to the model for up to 3 rounds. Whatever still does not fit is reported.

## Project Structure

```text
app/
  modules/fitroom/        NestJS module (TypeScript)
    fitroom.orchestrator.ts   prompt, model rounds, validation loop
    fitroom.layout.ts         placement solver
    fitroom.spatial.ts        collisions, aisles, door swing
    fitroom.pathfinding.ts    daily-routine reachability
    fitroom.catalog.ts        furniture catalog with real dimensions
    fitroom.templates.ts      built-in floor plans
  pages/fitroom/          Vue 3 page
    api.js                    single gateway to the backend (or demo data)
    engine/                   Three.js room engine
    components/               top bar, inspector, catalog, AI input bar
config/                   config.default.js, config.local.js (git-ignored)
demo/                     static demo entry and recorded scenarios
docs/                     website (GitHub Pages) and built demo (docs/demo/)
scripts/                  CLI tools, tests, demo recording and build
sdd/                      specs, plans and tasks for each iteration
```

## Scripts

| Command | Description |
|---|---|
| `npm run build` | Compile the backend modules and build the frontend for production |
| `npm start` | Start the server on port 8032 (override with `PORT`) |
| `npm run dev` | Frontend dev server, TypeScript watch and auto-restarting backend |
| `npm run try:ai -- "20平米的卧室，双人床、大衣柜、靠窗书桌"` | Run the AI pipeline from the terminal and print a top-down ASCII plan |
| `npm run test:fitroom` | Run the layout, spatial and orchestration tests (model stubbed, no network) |
| `npm run demo:record` | Re-record the demo scenarios with the real model |
| `npm run demo:build` | Build the static demo into `docs/demo/` |
| `npm run demo:shots` | Retake the website screenshots (requires Google Chrome) |

## Known Limitations

- One room at a time: no partition walls and no multi-room apartments.
- A real generation takes roughly 10–30 seconds.
- The model occasionally drops or moves a requested piece. When it does, the change is listed under the result.
- Prices are catalog estimates.

## Built on Elpis

Module loading, configuration, the server and the frontend build come from [Elpis](https://fsiaonma.github.io/elpis/), a NestJS + Vue framework. FitRoom is an application repository on top of it.
