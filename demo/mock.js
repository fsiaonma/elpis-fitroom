/**
 * 演示版的「假后端」：回放 scripts/record-demo.js 录下来的真实模型结果。
 * 这里不做任何布局计算，也不联网。
 */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 去掉空白和标点后按相邻两字切片，用来判断用户输入和哪条示例最像 */
function bigrams(text) {
  const s = String(text || '').toLowerCase().replace(/[\s，。,.、；;：:！!？?「」“”"'（）()]/g, '');
  const set = new Set();
  for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
  return set;
}

function similarity(a, b) {
  const x = bigrams(a);
  const y = bigrams(b);
  if (!x.size || !y.size) return 0;
  let hit = 0;
  for (const g of x) if (y.has(g)) hit++;
  return (2 * hit) / (x.size + y.size);
}

const DEFAULT_EXAMPLE = 'apartment';

export function createDemoBackend(bootstrap, scenarios) {
  /** 当前房间能回放的场景：针对这个房间的修改排前面，其次是随时可用的「画新房间」 */
  const available = (roomId) => [
    ...scenarios.filter((s) => s.fromRoomId && s.fromRoomId === roomId),
    ...scenarios.filter((s) => !s.fromRoomId),
  ];

  return {
    // llmEnabled 只是让输入条可用；真正有没有模型由 demo 标记告诉界面
    config: { llmEnabled: true, vlEnabled: false },
    bootstrap,
    examples: (roomId) => available(roomId).map((s) => s.prompt),

    /**
     * 进入页面自动回放的示例：默认 `apartment`；?example=<示例 id> 可指定，?example=none 则不自动回放。
     * 「修改」类示例依赖前一步生成的房间，所以返回的是按顺序执行的步骤。
     */
    autoPlay() {
      const wanted = new URLSearchParams(window.location.search).get('example');
      if (wanted === 'none') return [];
      const target = scenarios.find((s) => s.id === wanted) || scenarios.find((s) => s.id === DEFAULT_EXAMPLE);
      if (!target) return [];
      const steps = [{ prompt: target.prompt }];
      if (target.fromRoomId) {
        const parent = scenarios.find((s) => !s.fromRoomId && s.room?.id === target.fromRoomId);
        if (parent) steps.unshift({ prompt: parent.prompt });
        else steps[0].templateId = target.fromRoomId; // 基于内置户型的示例：先切到那个户型
      }
      return steps;
    },

    async renovate(body, onEvent) {
      const list = available(body?.room?.id);
      let best = null;
      let bestScore = 0;
      for (const s of list) {
        const score = similarity(body?.prompt, s.prompt);
        if (score > bestScore) {
          best = s;
          bestScore = score;
        }
      }
      if (!best || bestScore < 0.5) {
        throw new Error('在线演示没有接入大模型，只能回放下方的示例。想自由输入需求，请把项目拉到本地、配置模型 API Key 后运行。');
      }
      // 按录制的事件顺序回放，中间停一下，让「理解需求 → 落位求解 → 体检校验」看得清
      for (const ev of best.events) {
        await sleep(ev.event === 'renovate_ready' ? 500 : 650);
        onEvent(ev.event, JSON.parse(JSON.stringify(ev.data)));
      }
    },
  };
}
