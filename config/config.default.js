module.exports = {
  name: 'elpis-fitroom',
  apiSignVerify: {
    whiteList: [
      '/api/fitroom/config',
      '/api/fitroom/bootstrap',
      '/api/fitroom/evaluate',
      '/api/fitroom/routine',
      '/api/fitroom/projects',
      '/api/fitroom/save',
      '/api/fitroom/unlock',
      '/api/fitroom/manage',
      '/api/fitroom/manage/list',
      '/api/fitroom/analyze/floorplan',
      '/api/fitroom/renovate/stream',
    ],
  },
  ai: {
    llm: {
      default: 'qwen',
      models: {
        qwen: {
          provider: 'openai-compatible',
          baseURL: process.env.LLM_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
          model: process.env.LLM_MODEL || 'qwen-plus',
          apiKey: process.env.LLM_API_KEY || '',
        },
      },
    },
    vl: {
      defaultModel: process.env.VL_MODEL || 'qwen3-vl-plus',
      models: {
        'qwen-vl': {
          provider: 'openai-compatible',
          baseURL: process.env.LLM_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
          model: process.env.VL_MODEL || 'qwen3-vl-plus',
          apiKey: process.env.LLM_API_KEY || '',
        },
      },
    },
  },
};
