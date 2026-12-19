/**
 * 构建静态演示版到 docs/demo/（线上体验）。docs/ 根目录是官网（docs/index.html + docs/site/），
 * 整个 docs/ 由 .github/workflows/pages.yml 发布到 GitHub Pages。
 *
 *   npm run demo:build
 *
 * 产物是纯静态文件，用相对路径，放在任何子路径下都能打开。
 * 数据来自 demo/data/*.json（用 npm run demo:record 重新录制）。
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
// vite / vue 是 @fsiaonma/elpis 的依赖：从它所在的位置解析，file: 链接和 npm 安装两种方式都能找到
const elpisDir = path.dirname(require.resolve('@fsiaonma/elpis'));
const fromElpis = (id) => require.resolve(id, { paths: [elpisDir] });

async function main() {
  for (const f of ['bootstrap.json', 'scenarios.json']) {
    if (!fs.existsSync(path.join(root, 'demo/data', f))) {
      throw new Error(`缺少 demo/data/${f}，请先运行 npm run demo:record`);
    }
  }
  const { build } = require(fromElpis('vite'));
  const vuePlugin = require(fromElpis('@vitejs/plugin-vue'));
  const outDir = path.join(root, 'docs/demo');

  await build({
    configFile: false,
    root: path.join(root, 'demo'),
    base: './',
    plugins: [(vuePlugin.default || vuePlugin)()],
    resolve: {
      alias: { vue: path.join(path.dirname(fromElpis('vue/package.json')), 'dist/vue.runtime.esm-bundler.js') },
    },
    build: { outDir, emptyOutDir: true, chunkSizeWarningLimit: 1500 },
  });
  // 告诉 GitHub Pages 不要用 Jekyll 处理（否则下划线开头的文件会被忽略）
  fs.writeFileSync(path.join(root, 'docs/.nojekyll'), '');
  console.log(`\n演示版已生成：${path.relative(root, outDir)}/`);
}

main().catch((err) => {
  console.error('构建失败：', err.message);
  process.exit(1);
});
