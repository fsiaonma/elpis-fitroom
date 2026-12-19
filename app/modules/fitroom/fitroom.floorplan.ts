import type { FloorplanAnalysisResult } from '../../contracts/fitroom.types';
import { ROOM_TEMPLATES } from './fitroom.templates';
import { dataUrlToBuffer, readImageSize } from './fitroom.image';

const TEMPLATE_IDS = new Set(ROOM_TEMPLATES.map((t) => t.id));

export function normalizeAspectRatio(width: number, height: number, bboxRatio?: number): number {
  const raw = bboxRatio && bboxRatio > 0 ? bboxRatio : width / Math.max(1, height);
  return raw < 1 ? 1 / raw : raw;
}

export function pickTemplateByAspect(aspectRatio: number, areaSqm: number): string {
  const nr = aspectRatio < 1 ? 1 / aspectRatio : aspectRatio;
  if (nr >= 1.48) return 'studio-18-narrow';
  if (areaSqm >= 33) return 'studio-36-loft';
  return 'studio-28-l';
}

export function analyzeFloorplanOffline(input: {
  imageDataUrl?: string;
  aspectRatio?: number;
  areaSqm?: number;
}): FloorplanAnalysisResult {
  let aspect = Number(input.aspectRatio);
  let confidence = 0.55;

  const parsed = input.imageDataUrl ? dataUrlToBuffer(input.imageDataUrl) : null;
  if (parsed) {
    const size = readImageSize(parsed.buffer, parsed.mime);
    if (size) {
      const fromFile = normalizeAspectRatio(size.width, size.height);
      if (!Number.isFinite(aspect) || aspect <= 0) {
        aspect = fromFile;
        confidence = 0.62;
      } else {
        aspect = (aspect + fromFile) / 2;
        confidence = 0.68;
      }
    }
  }

  if (!Number.isFinite(aspect) || aspect <= 0) aspect = 1.25;

  const areaInput = Number(input.areaSqm);
  const templateId = pickTemplateByAspect(aspect, areaInput);
  const tpl = ROOM_TEMPLATES.find((t) => t.id === templateId) || ROOM_TEMPLATES[0];
  const suggestedArea =
    Number.isFinite(areaInput) && areaInput >= 12 && areaInput <= 60
      ? Number(areaInput.toFixed(1))
      : tpl.areaSqm;

  const nr = aspect < 1 ? 1 / aspect : aspect;
  return {
    templateId: tpl.id,
    suggestedAreaSqm: suggestedArea,
    aspectRatio: Number(nr.toFixed(3)),
    roomName: `导入 · ${Math.round(suggestedArea)}㎡ 实测户型`,
    hint: `轮廓宽高比约 ${nr.toFixed(2)} : 1，已匹配「${tpl.shortName}」轮廓，请确认套内面积校准比例尺。`,
    source: 'offline',
    confidence,
  };
}

export function mergeFloorplanAnalysis(
  offline: FloorplanAnalysisResult,
  vl: {
    templateId?: string;
    suggestedAreaSqm?: number;
    aspectRatio?: number;
    roomName?: string;
    summary?: string;
    confidence?: number;
  } | null,
): FloorplanAnalysisResult {
  if (!vl) return offline;
  const tplId = vl.templateId && TEMPLATE_IDS.has(vl.templateId) ? vl.templateId : offline.templateId;
  const area =
    typeof vl.suggestedAreaSqm === 'number' && vl.suggestedAreaSqm >= 12 && vl.suggestedAreaSqm <= 60
      ? Number(vl.suggestedAreaSqm.toFixed(1))
      : offline.suggestedAreaSqm;
  const ratio =
    typeof vl.aspectRatio === 'number' && vl.aspectRatio > 0.2 && vl.aspectRatio < 8
      ? vl.aspectRatio
      : offline.aspectRatio;
  const conf = typeof vl.confidence === 'number' ? Math.min(0.95, Math.max(offline.confidence, vl.confidence)) : 0.78;
  const tpl = ROOM_TEMPLATES.find((t) => t.id === tplId) || ROOM_TEMPLATES[0];
  return {
    templateId: tpl.id,
    suggestedAreaSqm: area,
    aspectRatio: ratio,
    roomName: (vl.roomName || offline.roomName).slice(0, 40),
    hint: vl.summary
      ? `${vl.summary}（已对齐 ${tpl.shortName}）`
      : offline.hint,
    source: 'hybrid',
    confidence: conf,
    vlNotes: vl.summary,
  };
}