// 给官网截取在线体验的截图（docs/screenshots/*.jpg）。
// 用本机的 Chrome 无界面模式打开 docs/demo/，等示例回放完再截图。
// 用法：npm run demo:shots   （需要先 npm run demo:build，且本机装有 Google Chrome）
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const docsDir = path.join(root, 'docs');
const outDir = path.join(docsDir, 'screenshots');
const CHROME =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH = 1440;
const HEIGHT = 900;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

function serveDocs() {
  const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split('?')[0]);
    if (rel.endsWith('/')) rel += 'index.html';
    const file = path.join(docsDir, rel);
    if (!file.startsWith(docsDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function connect(debugPort) {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
      target = list.find((t) => t.type === 'page');
    } catch {
      // Chrome 还没起来
    }
  }
  if (!target) throw new Error('连不上 Chrome');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || '页面脚本出错');
    return r.result.value;
  };
  return { send, evaluate, close: () => ws.close() };
}

(async () => {
  if (!fs.existsSync(CHROME)) {
    console.error(`没找到 Chrome：${CHROME}（可以用 CHROME_PATH 指定）`);
    process.exit(1);
  }
  if (!fs.existsSync(path.join(docsDir, 'demo/index.html'))) {
    console.error('还没有构建在线体验，请先运行 npm run demo:build');
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const server = await serveDocs();
  const base = `http://127.0.0.1:${server.address().port}/demo/`;
  const debugPort = 9300 + Math.floor(Math.random() * 500);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'fitroom-shots-'));
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${profile}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      '--hide-scrollbars',
      '--enable-unsafe-swiftshader',
      '--no-first-run',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  try {
    const page = await connect(debugPort);
    await page.send('Page.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 2,
      mobile: false,
    });

    const open = async (query) => {
      await page.send('Page.navigate', { url: base + query });
      // 等回放结束：出现结果卡片、且不在「生成中」，连续保持 1.5 秒（「修改」类示例会连着回放两步）
      let stable = 0;
      for (let i = 0; i < 360 && stable < 6; i++) {
        await sleep(250);
        const done = await page.evaluate(
          "Boolean(document.querySelector('.fr-ai-result:not(.error)')) && ![...document.querySelectorAll('button')].some((b) => b.textContent.includes('生成中'))",
        );
        stable = done ? stable + 1 : 0;
        if (i === 359) throw new Error(`示例 ${query} 没有回放完`);
      }
      // 等家具落位动画和相机停下
      await sleep(3000);
    };
    const shoot = async (name) => {
      const { data } = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
      const file = path.join(outDir, `${name}.jpg`);
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
      console.log(`✓ ${path.relative(root, file)}（${Math.round(fs.statSync(file).size / 1024)} KB）`);
    };

    // 文件名 ← 示例 id（demo/data/scenarios.json）
    const shots = { apartment: 'apartment', living: 'living', edit: 'bedroom-edit', elder: 'elder' };
    for (const [name, example] of Object.entries(shots)) {
      await open(`?example=${example}`);
      await shoot(name);
    }

    page.close();
  } finally {
    const exited = new Promise((resolve) => chrome.once('exit', resolve));
    chrome.kill();
    server.close();
    await Promise.race([exited, sleep(3000)]);
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // 临时目录删不掉不影响结果，系统会自己清理
    }
  }
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
