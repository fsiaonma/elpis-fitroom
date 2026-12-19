export type RotationDeg = 0 | 90 | 180 | 270;
export type Orientation = 'south' | 'east' | 'west';
export type AccessibilityMode = 'standard' | 'elderly';

export interface Point2D {
  x: number;
  z: number;
}

export interface Rect2D {
  minX: number;
  minZ: number;
  maxX: number;
  maxZ: number;
}

export interface WallSegment {
  index: number;
  start: Point2D;
  end: Point2D;
  lengthCm: number;
  nx: number;
  nz: number;
  dx: number;
  dz: number;
}

export interface Opening {
  id: string;
  type: 'window' | 'door';
  wallIndex: number;
  offsetCm: number;
  widthCm: number;
  sillHeightCm: number;
  heightCm: number;
  hinge?: 'start' | 'end';
  label?: string;
}

export interface FloorZone {
  id: string;
  label: string;
  x: number;
  z: number;
  widthCm: number;
  depthCm: number;
  material: 'tile-bath' | 'tile-kitchen' | 'tile-balcony' | 'wood';
}

export interface RoomTemplate {
  id: string;
  name: string;
  shortName: string;
  tag: string;
  areaSqm: number;
  wallHeightCm: number;
  wallThicknessCm: number;
  polygon: Point2D[];
  zones: FloorZone[];
  openings: Opening[];
  underlayUrl?: string;
}

export type FurnitureCategory =
  | 'sleep'
  | 'storage'
  | 'work'
  | 'living'
  | 'kitchen'
  | 'bath'
  | 'pet'
  | 'elderly'
  | 'decor';

export interface FurnitureCatalogItem {
  id: string;
  name: string;
  category: FurnitureCategory;
  role: string;
  model: string;
  widthCm: number;
  depthCm: number;
  heightCm: number;
  priceCny: number;
  color: string;
  accentColor: string;
  secondaryColor?: string;
  walkable?: boolean;
  emissiveEvening?: boolean;
  doorSwing?: {
    side: 'front' | 'left' | 'right';
    clearanceCm: number;
    type: 'hinged' | 'drawer';
    label: string;
  };
  note?: string;
}

export interface PlacedFurniture {
  uid: string;
  catalogId: string;
  x: number;
  z: number;
  rotation: RotationDeg;
  priceOverride?: number;
}

export type PresetId = 'original' | 'minimal-2k' | 'cat-gaming-5k' | 'elderly-care';

export interface RoomPreset {
  id: PresetId;
  name: string;
  badge: string;
  budgetHint: string;
  accent: string;
  description: string;
  accessibilityMode: AccessibilityMode;
  items: Omit<PlacedFurniture, 'uid'>[];
}

export interface SpatialDiagnostic {
  id: string;
  kind: 'overlap' | 'out_of_bounds' | 'door_blocked' | 'blocked_passage' | 'narrow_passage';
  severity: 'error' | 'warning';
  badge: string;
  detail: string;
  anchor: Point2D;
  segment?: [Point2D, Point2D];
  valueCm: number;
  uids: string[];
  openingId?: string;
}

export interface DoorClearanceZone {
  id: string;
  label: string;
  kind: 'room-door' | 'furniture-door';
  rect: Rect2D;
  blocked: boolean;
  blockedByCm: number;
  arc?: {
    cx: number;
    cz: number;
    radius: number;
    startAngle: number;
    endAngle: number;
  };
}

export interface SpatialReport {
  score: number;
  diagnostics: SpatialDiagnostic[];
  doorZones: DoorClearanceZone[];
  errorCount: number;
  warningCount: number;
  occupiedAreaSqm: number;
  occupancyRatio: number;
  minPassageCm: number | null;
}

export interface SavedProject {
  id: string;
  title: string;
  templateId: string;
  templateName: string;
  presetId: string;
  presetName: string;
  areaSqm: number;
  accessibilityMode: AccessibilityMode;
  items: PlacedFurniture[];
  budgetCny: number;
  score: number;
  unlocked: boolean;
  /** AI 生成 / 导入的自定义房间需要随方案一起保存 */
  room?: RoomTemplate;
  createdAt: string;
  updatedAt: string;
}

export type FitroomAgentRole = 'surveyor' | 'stylist' | 'inspector';

export interface FitroomAgentStepEvent {
  role: FitroomAgentRole;
  state: 'thinking' | 'done' | 'warn';
  title: string;
  message: string;
  durationMs?: number;
}

export interface FloorplanAnalysisResult {
  templateId: string;
  suggestedAreaSqm: number;
  aspectRatio: number;
  roomName: string;
  hint: string;
  source: 'offline' | 'vl' | 'hybrid';
  confidence: number;
  vlNotes?: string;
}

export interface RenovatePlanResult {
  /** AI 生成的方案固定为 'ai'，不再从写死的预设里挑 */
  presetId: string;
  presetName: string;
  accessibilityMode: AccessibilityMode;
  summary: string;
  source: 'ai';
  score: number;
  budgetCny: number;
  /** 模型调用轮数（含根据校验结果的修正轮） */
  rounds: number;
  /** 是否生成了新房间（false 表示沿用当前房间） */
  newRoom: boolean;
  /** 放不下而被省略的家具、未解决的问题等，必须展示给用户 */
  notes: string[];
}
