/**
 * 前端访问后端的唯一出口。
 *
 * 正常运行时请求本项目的 NestJS 接口；静态演示版（GitHub Pages，没有后端）
 * 会在挂载前设置 window.__FITROOM_DEMO__，这里改为读取其中录制好的数据。
 */
const demo = () => (typeof window !== 'undefined' && window.__FITROOM_DEMO__) || null;

export const isDemo = () => Boolean(demo());

/** 演示版当前房间可以回放的示例需求；正常运行时返回 null（用输入条自带的示例） */
export function demoExamples(roomId) {
  return demo() ? demo().examples(roomId) : null;
}

/** 演示版进入页面后自动回放的步骤（[{ prompt, templateId? }]）；正常运行时为空 */
export function demoAutoPlay() {
  return demo()?.autoPlay?.() || [];
}

export async function fetchConfig() {
  if (demo()) return demo().config;
  const res = await fetch('/api/fitroom/config');
  const json = await res.json();
  return json?.success ? json.data : null;
}

export async function fetchBootstrap() {
  if (demo()) return demo().bootstrap;
  const res = await fetch('/api/fitroom/bootstrap');
  const json = await res.json();
  return json?.success ? json.data : null;
}

/** 户型图识别；拿不到结果时返回 null，由调用方走本地轮廓估算 */
export async function analyzeFloorplan(body) {
  if (demo()) return null;
  const res = await fetch('/api/fitroom/analyze/floorplan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  return json?.success && json.data ? json.data : null;
}

/**
 * AI 布局（SSE）。每收到一个事件调用 onEvent(eventName, payload)；
 * onEvent 抛出的错误会原样抛给调用方。
 */
export async function renovateStream(body, onEvent) {
  if (demo()) return demo().renovate(body, onEvent);
  const res = await fetch('/api/fitroom/renovate/stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const reader = res.body?.getReader();
  if (!res.ok || !reader) throw new Error(`生成接口不可用（HTTP ${res.status}）`);
  const decoder = new TextDecoder();
  let buf = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const chunks = buf.split('\n\n');
    buf = chunks.pop() || '';
    for (const block of chunks) {
      let ev = 'message';
      let data = '';
      for (const line of block.split('\n')) {
        if (line.startsWith('event:')) ev = line.slice(6).trim();
        else if (line.startsWith('data:')) data += line.slice(5).trim();
      }
      if (!data) continue;
      let payload;
      try {
        payload = JSON.parse(data);
      } catch {
        continue; // 半截数据块，跳过
      }
      onEvent(ev, payload);
    }
  }
}
