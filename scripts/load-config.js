/** 合并 config.default.js 与 config.local.js，给命令行脚本提供和服务端 ConfigService 一样的 get('a.b.c') */
const path = require('path');

function loadConfig() {
  const base = require(path.resolve(__dirname, '../config/config.default.js'));
  let local = {};
  try {
    local = require(path.resolve(__dirname, '../config/config.local.js'));
  } catch {
    /* no local config */
  }
  const merge = (a, b) => {
    const out = { ...a };
    for (const k of Object.keys(b || {})) {
      out[k] = a && typeof a[k] === 'object' && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a[k], b[k]) : b[k];
    }
    return out;
  };
  const cfg = merge(base, local);
  return { get: (key) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), cfg) };
}

module.exports = { loadConfig };
