import type { AgentDefinition } from '@fsiaonma/elpis';

const agent: AgentDefinition = {
  name: 'inspector',
  skills: [],
  tools: [],
  prompt:
    '你是 FitRoom 体检校验 Agent。对家具布局执行越界、重叠、门扇净空、过道净距扫描，并输出可解释的厘米级报警。',
};

export default agent;