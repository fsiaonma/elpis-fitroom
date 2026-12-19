import { Injectable } from '@nestjs/common';
import { ConfigService } from '@fsiaonma/elpis/nest';
import type {
  AccessibilityMode,
  FitroomAgentStepEvent,
  FloorplanAnalysisResult,
  PlacedFurniture,
  RenovatePlanResult,
  RoomTemplate,
  SpatialReport,
} from '../../contracts/fitroom.types';
import { CATALOG_MAP, CATEGORY_META, FURNITURE_CATALOG } from './fitroom.catalog';
import { analyzeFloorplanOffline, mergeFloorplanAnalysis } from './fitroom.floorplan';
import {
  buildRoomFromSpec,
  describeItems,
  describeRoom,
  normalizeItemSpecs,
  solveLayout,
  type DroppedItem,
  type RoomSpec,
} from './fitroom.layout';
import { planDailyRoutine } from './fitroom.pathfinding';
import { evaluateRoom } from './fitroom.spatial';

export type SseEmitter = (event: string, data: unknown) => void;

type LlmConfig = { baseURL?: string; model?: string; apiKey?: string };
type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

/** 模型返回的布局方案（未清洗） */
interface RawLayoutPlan {
  summary?: unknown;
  unsupported?: unknown;
  editKind?: unknown;
  accessibilityMode?: unknown;
  budgetCny?: unknown;
  room?: unknown;
  items?: unknown;
}

interface RoundResult {
  room: RoomTemplate;
  newRoom: boolean;
  items: PlacedFurniture[];
  report: SpatialReport;
  mode: AccessibilityMode;
  summary: string;
  budgetCny: number;
  dropped: DroppedItem[];
  adjustments: string[];
  /** 需要反馈给模型修正的问题 */
  issues: string[];
  /** 模型自己声明做不到的部分 */
  unsupported: string[];
  freeWalls: string;
}

const MAX_ROUNDS = 3;

function catalogPrompt(): string {
  const lines: string[] = [];
  for (const [category, meta] of Object.entries(CATEGORY_META)) {
    const rows = FURNITURE_CATALOG.filter((c) => c.category === category);
    if (!rows.length) continue;
    lines.push(`# ${meta.label}`);
    for (const c of rows) {
      const extra = [c.walkable ? '地面软装，可踩踏' : '', c.doorSwing ? `门前需留 ${c.doorSwing.clearanceCm}cm` : '', c.note || ''].filter(Boolean).join('；');
      lines.push(`${c.id} | ${c.name} | 宽${c.widthCm}×深${c.depthCm}×高${c.heightCm}cm | ¥${c.priceCny}${extra ? ` | ${extra}` : ''}`);
    }
  }
  return lines.join('\n');
}

export const SYSTEM_PROMPT = `你是 FitRoom 的室内布局设计师。你根据用户的自然语言需求，输出一份 JSON 布局方案。
你只负责决定「房间什么样、放哪些家具、每件靠哪面墙、挨着谁」，精确的厘米坐标由程序计算并做碰撞校验，所以不要输出坐标。

## 坐标约定（俯视图）
- 面宽沿 X 轴（西→东），进深沿 Z 轴（北→南）。
- 四面墙：N 北墙、E 东墙、S 南墙、W 西墙。
- along 是沿墙位置，取 0~1：N/S 墙上 0=最西端、1=最东端；E/W 墙上 0=最北端、1=最南端。0 或 1 表示贴墙角，0.5 表示墙中间。

## 输出 JSON 结构
{
  "summary": "不超过 60 字，说明设计思路和取舍",
  "unsupported": [],
  "editKind": "refurnish" 或 "tweak" 或 null,
  "accessibilityMode": "standard" 或 "elderly"（有老人/轮椅/适老需求时用 elderly，过道要求 ≥80cm）,
  "budgetCny": 用户给的预算（数字，单位元；「1万」=10000，「五千」=5000，「5k」=5000），没提则为 null,
  "room": null 或 房间对象,
  "items": [ 家具对象, ... ]
}

## unsupported 怎么填
默认是空数组 []。只有当用户明确提出了某个要求、而你确实没能做到时，才用一句话写进去（例如用户要浴缸但家具库没有；用户要两室一厅但这里不能砌隔墙）。用户没提的事情不要写。你已经通过新建房间、换款式等方式满足了的要求也不要写（例如新建了房间，就不要再提当前房间面积不合适）。

## editKind 怎么填
- 输出了 room 对象（新建房间）→ null。
- 用户要整体重新布置当前房间（给出预算、生活方式、风格、居住人群等，如"养猫打游戏""适老改造""日式风"）→ "refurnish"。
- 用户只是局部微调（"把 X 挪到…""去掉 X""加一个 X""把 X 换成…"）→ "tweak"。

## room 什么时候给
用户消息里的【房间范围】会告诉你该怎么做：
- 「新建房间」→ 必须输出 room 对象，忽略当前房间和当前家具。
- 「沿用当前房间」→ room 必须为 null。
- 「自动判断」→ 按下面的规则：
  - 只有当用户给出了房间的类型加面积/尺寸，或明确说要画/设计/生成一间新房间时，才输出 room 对象。例："20平米的卧室""画一间带阳台的一居室""3米乘4米的书房""设计一个儿童房"。
  - 其余情况 room 一律为 null，沿用当前房间。例："预算五千养猫打游戏""给爸妈做适老改造""日式原木风""把书桌挪到窗边""去掉沙发""再加个书架"。注意「改造」「爆改」「翻新」「布置」都是指当前房间，不要新建，也不要改动房间的墙体和门窗。

room 对象：
{
  "name": "不超过 10 字，如「北欧主卧」",
  "shape": "rect" 或 "L",
  "widthCm": 面宽 240~1000,
  "depthCm": 进深 240~900,
  "notch": 仅 L 型需要 { "corner": "NW|NE|SW|SE", "widthCm": 缺角宽, "depthCm": 缺角深 },
  "door": { "wall": "N|E|S|W", "along": 0~1 },
  "windows": [ { "wall": "N|E|S|W", "along": 0~1, "widthCm": 60~360, "type": "normal|high|floor" } ],
  "zones": [ { "kind": "bath|kitchen|balcony", "corner": "NW|NE|SW|SE", "widthCm": 数字, "depthCm": 数字 } ]
}
- 面积 = widthCm × depthCm ÷ 10000（L 型要减去缺角）。用户给了面积就让结果尽量接近；没给就按房间类型取常见尺寸（卧室 10~18㎡，书房 8~12㎡，客厅 15~30㎡，单身公寓/出租屋 18~40㎡）。
- 独立的卧室、书房、客厅、儿童房：zones 为空数组，不要放马桶、灶台等。
- 单身公寓、出租屋、开间、一居室这类「一间房里什么都有」的户型：加 bath 区（约 160×180）和 kitchen 区（约 100×200），并放入 toilet、vanity-60、kitchen-120、fridge-55 等；想要阳台就加 balcony 区（通常占满一整面墙，进深约 100）。
- 门不要开在窗的同一位置；门通常在窗的对面或侧面墙上。
- 本工具只支持单个房间，不支持内部隔墙。用户要「两室一厅」之类的多房间时，用一个开间加家具分区来近似，并在 unsupported 里说明隔墙做不了。

## 家具对象
{
  "key": "本方案内唯一的短名，如 bed、desk、chair1",
  "catalogId": "必须是下面家具库里的 id",
  "wall": "N|E|S|W" 表示背靠哪面墙（正面朝向房间内）；"free" 表示不靠墙（餐桌、地毯等）；不确定可以省略让程序找位置,
  "along": 0~1，沿墙位置（可省略）,
  "pos": 仅 wall 为 free 时可用 { "x": 0~1, "z": 0~1 }，表示在房间宽/深方向的比例位置,
  "attachTo": 附属于哪件家具的 key（椅子→书桌/餐桌/梳妆台/电钢琴，床头柜→床，茶几→沙发，地毯→床或沙发，落地灯/绿植→想挨着的家具）,
  "alignWith": 与哪件家具正对的 key（电视柜/投影幕布 → 沙发或床，程序会放到对面墙上）,
  "zone": "bath|kitchen|balcony"，要放进功能区时填写
}

修改当前房间（room 为 null）时的额外规则：
- 想原样保留的已有家具，必须逐件返回 { "uid": "原 uid", "keep": true }。
- 想移动的已有家具：返回 { "uid": "原 uid", "wall": ..., "along": ... }（给出新位置）。
- 想换款式：返回 { "uid": "原 uid", "catalogId": "新 id" }，程序会在原位置附近重新摆放。
- 没有返回的 uid 视为删除。新增的家具不要带 uid。
- editKind 为 "refurnish" 时：只保留卫浴、厨房里的固定设施（keep），其余家具按新需求重新挑选和摆放，并给出 wall / along；原来的摆法往往有问题，不要照搬。
- editKind 为 "tweak" 时：除了用户点名的那几件，其余家具必须全部 keep，一件都不能少。

## 设计原则
1. 严格满足用户明确提到的每一项需求（要什么、不要什么、几个人住、预算、风格）。用户说不要的东西绝不能放；用户没提宠物就不要放猫狗用品。
2. 家具总价不要超过预算。价格为 0 的是房屋自带设施，不计入预算。预算很紧时减少件数、选便宜款。
3. 量力而行：小房间少放。所有家具占地面积之和不要超过房间面积的 40%，并且每面墙上贴墙家具的宽度之和要小于该墙长度（减去门宽）。
4. 床头靠墙，尽量不正对房门；床至少一侧留出上下床的空间。
5. 书桌优先靠窗或窗的侧墙，每张书桌配一把椅子（attachTo 指向书桌）。
6. 衣柜、书柜等高柜不要挡窗，门附近 1 米内不要放大件。
7. 电视柜/投影幕布要用 alignWith 指向沙发或床。茶几 attachTo 沙发。
8. 卫浴洁具带 zone:"bath"，灶台冰箱带 zone:"kitchen"。
9. 风格需求（日式、北欧、电竞等）通过选款体现：日式选榻榻米/原木色，电竞选电竞桌椅和深色床，儿童选儿童床/学习桌/玩具架。家具库里没有的东西（如浴缸、钢琴以外的乐器）不要编造 id，写进 unsupported。

## 输出示例（仅示意格式，内容要按用户需求设计）
{"summary":"12㎡ 次卧，床靠东墙，书桌靠北窗","unsupported":[],"editKind":null,"accessibilityMode":"standard","budgetCny":5000,
 "room":{"name":"原木次卧","shape":"rect","widthCm":300,"depthCm":400,"door":{"wall":"S","along":0.15},"windows":[{"wall":"N","along":0.5,"widthCm":160,"type":"normal"}],"zones":[]},
 "items":[{"key":"bed","catalogId":"bed-120","wall":"E","along":0.6},{"key":"ns","catalogId":"nightstand","attachTo":"bed"},{"key":"desk","catalogId":"desk-120","wall":"N","along":0.3},{"key":"chair","catalogId":"chair-minimal","attachTo":"desk"},{"key":"wardrobe","catalogId":"wardrobe-100","wall":"W","along":0.8}]}
door、windows 里的每一项、zones 里的每一项、items 里的每一项都必须是 JSON 对象，不能写成字符串。

只输出 JSON，不要任何解释文字。

## 家具库（id | 名称 | 尺寸 | 价格 | 备注）
${catalogPrompt()}`;

function computeBudget(items: PlacedFurniture[]): number {
  return items.reduce((sum, it) => sum + (it.priceOverride ?? CATALOG_MAP[it.catalogId]?.priceCny ?? 0), 0);
}

function parseJsonLoose(raw: string): RawLayoutPlan | null {
  const text = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  try {
    return JSON.parse(text) as RawLayoutPlan;
  } catch {
    const a = text.indexOf('{');
    const b = text.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try {
      return JSON.parse(text.slice(a, b + 1)) as RawLayoutPlan;
    } catch {
      return null;
    }
  }
}

@Injectable()
export class FitroomOrchestratorService {
  constructor(private readonly configService: ConfigService) {}

  hasLlmConfigured(): boolean {
    const cfg = this.getTextLlmConfig();
    return Boolean(cfg?.apiKey && cfg?.baseURL && cfg?.model);
  }

  hasVlConfigured(): boolean {
    const cfg = this.getVlConfig();
    return Boolean(cfg?.apiKey && cfg?.baseURL && cfg?.model);
  }

  private getTextLlmConfig(): LlmConfig | undefined {
    const defaultKey = (this.configService?.get('ai.llm.default') as string) || 'qwen';
    return this.configService?.get(`ai.llm.models.${defaultKey}`) as LlmConfig | undefined;
  }

  private getVlConfig(): LlmConfig | undefined {
    const vl = this.configService?.get('ai.vl.models.qwen-vl') as LlmConfig | undefined;
    if (vl?.apiKey) return vl;
    const text = this.getTextLlmConfig();
    const vlModel =
      (this.configService?.get('ai.vl.defaultModel') as string) ||
      (typeof text?.model === 'string' && text.model.includes('vl') ? text.model : 'qwen3-vl-plus');
    if (!text?.apiKey || !text?.baseURL) return undefined;
    return { ...text, model: vlModel };
  }

  async analyzeFloorplan(input: {
    imageDataUrl?: string;
    aspectRatio?: number;
    areaSqm?: number;
    mode?: 'auto' | 'offline';
  }): Promise<FloorplanAnalysisResult> {
    const offline = analyzeFloorplanOffline(input);
    if (input.mode === 'offline' || !this.hasVlConfigured() || !input.imageDataUrl) {
      return offline;
    }
    const vl = await this.callVlFloorplan(input.imageDataUrl, offline);
    return mergeFloorplanAnalysis(offline, vl);
  }

  /**
   * 需求 → 模型出结构化布局 → 求解器落位 → 校验 →（有问题则把问题回喂模型修正）。
   * 模型不可用或返回无法解析时直接抛错，不做任何静默降级。
   */
  async renovateStream(
    prompt: string,
    room: RoomTemplate,
    items: PlacedFurniture[],
    emit: SseEmitter,
    options?: {
      /** 'new' 强制新建房间；'current' 强制沿用当前房间；默认由模型判断 */
      scope?: 'auto' | 'new' | 'current';
      chat?: (messages: ChatMessage[]) => Promise<string>;
    },
  ): Promise<RenovatePlanResult> {
    const scope = options?.scope === 'new' || options?.scope === 'current' ? options.scope : 'auto';
    const scopeLabel = scope === 'new' ? '新建房间' : scope === 'current' ? '沿用当前房间' : '自动判断';
    const emitStep = (step: FitroomAgentStepEvent) => emit('agent_step', step);
    const text = (prompt || '').trim();
    if (!text) throw new Error('请先输入你的需求');
    const chat = options?.chat || ((messages: ChatMessage[]) => this.chatJson(messages));
    if (!options?.chat && !this.hasLlmConfigured()) {
      throw new Error('未配置大模型 API Key：请在 config/config.local.js 中填写 ai.llm.models 的 apiKey 后重启服务');
    }

    const messages: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content:
          `【房间范围】${scopeLabel}\n\n【当前房间】\n${describeRoom(room)}\n\n` +
          `【当前家具】\n${scope === 'new' ? '（新建房间，忽略）' : describeItems(room, items)}\n\n【用户需求】\n${text}`,
      },
    ];

    let best: RoundResult | null = null;
    let rounds = 0;
    for (let round = 1; round <= MAX_ROUNDS; round++) {
      const t0 = Date.now();
      emitStep({
        role: 'surveyor',
        state: 'thinking',
        title: '理解需求',
        message: round === 1 ? '模型正在理解需求并设计布局…' : `第 ${round} 轮：模型根据校验结果修正方案…`,
      });
      let plan: RawLayoutPlan | null = null;
      try {
        // 模型偶尔会输出残缺的 JSON，原样重问一次
        for (let attempt = 0; attempt < 2 && !plan; attempt++) {
          const raw = await chat(messages);
          if (process.env.FITROOM_DEBUG) console.log(`[fitroom] round ${round} raw plan:\n${raw}`);
          const parsed = parseJsonLoose(raw);
          if (parsed && Array.isArray(parsed.items)) plan = parsed;
        }
      } catch (err) {
        if (best) break; // 已有可用方案时，修正轮失败不影响结果
        throw err;
      }
      if (!plan) {
        if (best) break;
        throw new Error('模型连续两次返回的内容都不是合法的布局 JSON，请重试或换一种说法');
      }
      if (scope === 'current') plan.room = null;
      rounds = round;
      const result = this.solveRound(plan, room, items);
      if (scope === 'new' && !result.newRoom) result.issues.unshift('用户要求新建房间，但你没有输出 room 对象');
      if (process.env.FITROOM_DEBUG && result.issues.length) console.log(`[fitroom] round ${round} issues:\n- ${result.issues.join('\n- ')}`);
      emitStep({ role: 'surveyor', state: 'done', title: '理解需求', message: result.summary || '已生成布局方案', durationMs: Date.now() - t0 });
      emitStep({
        role: 'stylist',
        state: result.dropped.length ? 'warn' : 'done',
        title: '落位求解',
        message: result.dropped.length
          ? `${result.items.length} 件已落位，${result.dropped.length} 件放不下：${result.dropped.map((d) => d.name).join('、')}`
          : `${result.items.length} 件家具全部落位`,
      });
      emitStep({
        role: 'inspector',
        state: result.report.errorCount > 0 || result.issues.length ? 'warn' : 'done',
        title: '体检校验',
        message: result.issues.length
          ? `体检 ${result.report.score}/100 · ${result.issues.length} 个问题${round < MAX_ROUNDS ? '，交回模型修正' : ''}：${result.issues[0].slice(0, 60)}`
          : `通过校验 · 体检 ${result.report.score}/100`,
      });

      if (!best || this.isBetter(result, best)) best = result;
      if (!result.issues.length) break;
      messages.push({ role: 'assistant', content: JSON.stringify(plan) });
      messages.push({
        role: 'user',
        content:
          `程序按你的方案落位并校验后，发现以下问题：\n${result.issues.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
          `目前各面墙剩余的最长空闲墙段：${result.freeWalls}。\n` +
          '请输出修正后的完整 JSON（结构不变）。可以换更小的款式、换到有空位的墙、减少件数' +
          (result.newRoom ? '，或适当加大房间尺寸' : '') +
          '。已经放好的家具尽量保持原来的 wall 和 along，不要推翻重来；仍要满足用户原始需求。',
      });
    }

    if (!best) throw new Error('模型没有返回可用的布局方案');
    // 所有没解决的问题都要如实告诉用户，不能只给一个分数
    const notes = [
      ...best.unsupported.map((u) => `做不到：${u}`),
      ...best.dropped.map((d) => `「${d.name}」放不下，已省略（${d.reason}）`),
      ...best.adjustments,
      ...best.issues.filter((i) => !i.includes('没能放下')),
    ];
    // 没让改的旧家具本身带着的问题不会自动修（局部微调不该乱动别的家具），但要讲清楚
    const inherited = best.report.diagnostics.filter((d) => !best!.issues.includes(d.detail));
    if (inherited.length) {
      notes.push(`原布局里没改动的家具还有 ${inherited.length} 处问题（${inherited[0].detail}）。想一并解决，可以说「帮我整体重新布置」`);
    }
    const result: RenovatePlanResult = {
      presetId: 'ai',
      presetName: best.newRoom ? best.room.shortName : 'AI 布局',
      accessibilityMode: best.mode,
      summary: best.summary,
      source: 'ai',
      score: best.report.score,
      budgetCny: best.budgetCny,
      rounds,
      newRoom: best.newRoom,
      notes,
    };
    emit('renovate_ready', {
      plan: result,
      room: best.newRoom ? best.room : null,
      items: best.items,
      report: best.report,
    });
    return result;
  }

  private isBetter(a: RoundResult, b: RoundResult): boolean {
    if (a.dropped.length !== b.dropped.length) return a.dropped.length < b.dropped.length;
    if (a.report.errorCount !== b.report.errorCount) return a.report.errorCount < b.report.errorCount;
    if (a.issues.length !== b.issues.length) return a.issues.length < b.issues.length;
    return a.report.score > b.report.score;
  }

  private solveRound(plan: RawLayoutPlan, currentRoom: RoomTemplate, currentItems: PlacedFurniture[]): RoundResult {
    const mode: AccessibilityMode = plan.accessibilityMode === 'elderly' ? 'elderly' : 'standard';
    const newRoom = Boolean(plan.room && typeof plan.room === 'object');
    const room = newRoom ? buildRoomFromSpec(plan.room as RoomSpec) : currentRoom;
    const { specs, unknown } = normalizeItemSpecs(plan.items);
    if (!newRoom && plan.editKind === 'refurnish') {
      // 整体重新布置：除卫浴 / 厨房固定设施外，沿用的旧家具也要重新找合规的位置。
      // 否则模型偷懒写 keep 时，原布局里悬在房间中间、挡门的家具会原样留下。
      const byUid = new Map(currentItems.map((it) => [it.uid, it]));
      for (const s of specs) {
        const old = s.uid ? byUid.get(s.uid) : undefined;
        const category = old ? CATALOG_MAP[old.catalogId]?.category : undefined;
        if (old && category !== 'bath' && category !== 'kitchen') {
          s.keep = false;
          s.relocate = true;
        }
      }
    }
    const solved = solveLayout(room, specs, newRoom ? [] : currentItems, mode);
    const report = evaluateRoom(room, solved.items, CATALOG_MAP, mode);
    const routine = planDailyRoutine(room, solved.items, CATALOG_MAP, mode);
    const budgetCny = computeBudget(solved.items);
    const budgetLimit = typeof plan.budgetCny === 'number' && plan.budgetCny > 0 ? plan.budgetCny : null;

    const issues: string[] = [];
    for (const d of solved.dropped) issues.push(`「${d.name}」(key=${d.key}) 没能放下：${d.reason}`);
    for (const id of unknown) issues.push(`catalogId「${id}」不在家具库里，已忽略，请改用家具库中的 id`);
    // 只反馈本次布局新引入的问题；原位保留的家具之间原本就有的问题不算
    const preExisting = new Set(newRoom ? [] : evaluateRoom(room, currentItems, CATALOG_MAP, mode).diagnostics.map((d) => d.id));
    for (const d of report.diagnostics) if (!preExisting.has(d.id)) issues.push(d.detail);
    const preBlocked = new Set(
      newRoom ? [] : planDailyRoutine(room, currentItems, CATALOG_MAP, mode).blockedSteps.map((b) => b.label),
    );
    for (const b of routine.blockedSteps) {
      if (!preBlocked.has(b.label)) issues.push(`动线被堵：小人走不到「${b.label}」的位置，请挪开挡路的家具`);
    }
    if (budgetLimit !== null && budgetCny > budgetLimit * 1.05) {
      issues.push(`家具总价 ¥${budgetCny} 超出预算 ¥${budgetLimit}，请换便宜款或减少件数`);
    }
    if (!solved.items.length) issues.push('没有任何家具被放下');

    return {
      room,
      newRoom,
      items: solved.items,
      report,
      mode,
      summary: typeof plan.summary === 'string' ? plan.summary.trim().slice(0, 120) : '',
      budgetCny,
      dropped: solved.dropped,
      adjustments: solved.adjustments,
      issues,
      unsupported: (Array.isArray(plan.unsupported) ? plan.unsupported : [])
        .filter((u): u is string => typeof u === 'string' && Boolean(u.trim()))
        // 已经新建了房间，模型还抱怨「当前房间面积不符」属于废话，不展示
        .filter((u) => !(newRoom && u.includes('当前房间')))
        .map((u) => u.trim().slice(0, 80))
        .slice(0, 5),
      freeWalls: solved.freeWalls,
    };
  }

  /** 调用文本模型，要求返回 JSON；任何失败都带着原因抛出 */
  private async chatJson(messages: ChatMessage[]): Promise<string> {
    const cfg = this.getTextLlmConfig();
    if (!cfg?.apiKey || !cfg?.baseURL || !cfg?.model) throw new Error('未配置大模型 API Key');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 75000);
    try {
      const resp = await fetch(`${cfg.baseURL.replace(/\/+$/, '')}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
        body: JSON.stringify({
          model: cfg.model,
          temperature: 0.3,
          // 注意：不要开 response_format=json_object。实测 qwen-max 在该模式下会把嵌套数组截断成残缺内容
          messages,
        }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        const body = (await resp.text().catch(() => '')).slice(0, 200);
        throw new Error(`模型接口返回 HTTP ${resp.status}（${cfg.model}）${body ? `：${body}` : ''}`);
      }
      const data = (await resp.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const raw = data?.choices?.[0]?.message?.content;
      if (!raw) throw new Error('模型返回了空内容');
      return raw;
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') throw new Error(`模型响应超时（75 秒，${cfg.model}）`);
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  private vlModelCandidates(primary?: string): string[] {
    const list = [primary, 'qwen3-vl-plus', 'qwen-vl-ocr', 'qwen-vl-max-latest'].filter(
      (v): v is string => Boolean(v),
    );
    return [...new Set(list)];
  }

  private async callVlFloorplan(
    imageDataUrl: string,
    offline: FloorplanAnalysisResult,
  ): Promise<{
    templateId?: string;
    suggestedAreaSqm?: number;
    aspectRatio?: number;
    roomName?: string;
    summary?: string;
    confidence?: number;
  } | null> {
    const cfg = this.getVlConfig();
    if (!cfg?.apiKey || !cfg?.baseURL || !cfg?.model) return null;

    const endpoint = `${cfg.baseURL.replace(/\/+$/, '')}/chat/completions`;
    for (const model of this.vlModelCandidates(cfg.model)) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 25000);
      try {
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.apiKey}`,
          },
          body: JSON.stringify({
            model,
            temperature: 0.1,
            response_format: { type: 'json_object' },
            messages: [
              {
                role: 'system',
                content:
                  '你是户型识图 Agent。根据户型平面图判断：templateId 只能是 studio-28-l（约方/L型28㎡）、' +
                  'studio-18-narrow（狭长18㎡）、studio-36-loft（偏大带阳台36㎡）；' +
                  'suggestedAreaSqm(12-60)、aspectRatio(长边/短边)、roomName(<=20字)、summary(<=60字中文)、confidence(0-1)。只返回 JSON。',
              },
              {
                role: 'user',
                content: [
                  {
                    type: 'text',
                    text: `离线估计：模板=${offline.templateId}，面积≈${offline.suggestedAreaSqm}㎡，宽高比=${offline.aspectRatio}。请看图复核。`,
                  },
                  { type: 'image_url', image_url: { url: imageDataUrl } },
                ],
              },
            ],
          }),
          signal: controller.signal,
        });
        if (!resp.ok) continue;
        const data = (await resp.json()) as { choices?: Array<{ message?: { content?: string } }> };
        const raw = data?.choices?.[0]?.message?.content;
        if (!raw) continue;
        return JSON.parse(raw) as Record<string, unknown>;
      } catch {
        /* try next model */
      } finally {
        clearTimeout(timer);
      }
    }
    return null;
  }
}
