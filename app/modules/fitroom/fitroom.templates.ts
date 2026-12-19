import type { RoomTemplate } from '../../contracts/fitroom.types';

export const ROOM_TEMPLATES: RoomTemplate[] = [
  {
    id: 'studio-28-l',
    name: '28㎡ 奇葩出租屋（L型拐角）',
    shortName: '28㎡ L型出租屋',
    tag: '爆款粉丝户型',
    areaSqm: 28.2,
    wallHeightCm: 260,
    wallThicknessCm: 16,
    polygon: [
      { x: 0, z: 0 },
      { x: 580, z: 0 },
      { x: 580, z: 520 },
      { x: 140, z: 520 },
      { x: 140, z: 380 },
      { x: 0, z: 380 },
    ],
    zones: [
      { id: 'bath', label: '卫浴湿区', x: 0, z: 0, widthCm: 160, depthCm: 175, material: 'tile-bath' },
      { id: 'kitchen', label: '迷你厨区', x: 0, z: 175, widthCm: 95, depthCm: 205, material: 'tile-kitchen' },
    ],
    openings: [
      { id: 'win-main', type: 'window', wallIndex: 0, offsetCm: 215, widthCm: 260, sillHeightCm: 78, heightCm: 152, label: '主采光窗' },
      { id: 'win-side', type: 'window', wallIndex: 5, offsetCm: 235, widthCm: 105, sillHeightCm: 178, heightCm: 56, label: '卫浴高窗' },
      { id: 'door-entry', type: 'door', wallIndex: 2, offsetCm: 315, widthCm: 88, sillHeightCm: 0, heightCm: 208, hinge: 'end', label: '入户门' },
    ],
  },
  {
    id: 'studio-18-narrow',
    name: '18㎡ 极小长条单间',
    shortName: '18㎡ 长条单间',
    tag: '高频踩坑',
    areaSqm: 18.0,
    wallHeightCm: 255,
    wallThicknessCm: 16,
    polygon: [
      { x: 0, z: 0 },
      { x: 600, z: 0 },
      { x: 600, z: 300 },
      { x: 0, z: 300 },
    ],
    zones: [
      { id: 'bath', label: '卫浴', x: 0, z: 0, widthCm: 145, depthCm: 145, material: 'tile-bath' },
      { id: 'kitchen', label: '厨台', x: 145, z: 0, widthCm: 135, depthCm: 75, material: 'tile-kitchen' },
    ],
    openings: [
      { id: 'win-main', type: 'window', wallIndex: 0, offsetCm: 320, widthCm: 210, sillHeightCm: 82, heightCm: 145, label: '南向窗' },
      { id: 'door-entry', type: 'door', wallIndex: 2, offsetCm: 485, widthCm: 85, sillHeightCm: 0, heightCm: 205, hinge: 'end', label: '入户门' },
    ],
  },
  {
    id: 'studio-36-loft',
    name: '36㎡ 一室一厅带小阳台',
    shortName: '36㎡ 带阳台一居',
    tag: '舒适升级',
    areaSqm: 35.8,
    wallHeightCm: 268,
    wallThicknessCm: 16,
    polygon: [
      { x: 0, z: 0 },
      { x: 640, z: 0 },
      { x: 640, z: 560 },
      { x: 0, z: 560 },
    ],
    zones: [
      { id: 'bath', label: '卫浴', x: 0, z: 0, widthCm: 170, depthCm: 185, material: 'tile-bath' },
      { id: 'balcony', label: '阳光阳台', x: 170, z: 0, widthCm: 470, depthCm: 95, material: 'tile-balcony' },
      { id: 'kitchen', label: '开放厨区', x: 0, z: 185, widthCm: 100, depthCm: 200, material: 'tile-kitchen' },
    ],
    openings: [
      { id: 'win-main', type: 'window', wallIndex: 0, offsetCm: 205, widthCm: 350, sillHeightCm: 58, heightCm: 180, label: '落地景观窗' },
      { id: 'win-side', type: 'window', wallIndex: 3, offsetCm: 390, widthCm: 100, sillHeightCm: 175, heightCm: 58, label: '侧高窗' },
      { id: 'door-entry', type: 'door', wallIndex: 2, offsetCm: 495, widthCm: 90, sillHeightCm: 0, heightCm: 210, hinge: 'end', label: '入户门' },
    ],
  },
];

export function getTemplate(id: string): RoomTemplate {
  return ROOM_TEMPLATES.find((t) => t.id === id) || ROOM_TEMPLATES[0];
}
