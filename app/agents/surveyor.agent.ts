import type { AgentDefinition } from '@fsiaonma/elpis';

const agent: AgentDefinition = {
  name: 'surveyor',
  skills: [],
  tools: [],
  prompt:
    '你是 FitRoom 户型参谋 Agent。读懂用户预算、生活方式与户型限制，在固定爆改方案族中做选择，不编造墙体坐标。',
};

export default agent;