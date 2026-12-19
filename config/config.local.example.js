// 复制本文件为 config/config.local.js 并填入 API Key（已被 .gitignore 忽略）
// 不配置也可直接运行离线完整模式（3 大户型模板 + 12 套爆改方案 + 真实尺寸碰撞/采光/寻路）

module.exports = {
  ai: {
    llm: {
      models: {
        qwen: {
          model: 'qwen-plus',
          apiKey: '',
        },
      },
    },
    vl: {
      models: {
        'qwen-vl': {
          model: 'qwen3-vl-plus',
          apiKey: '',
        },
      },
    },
  },
};
