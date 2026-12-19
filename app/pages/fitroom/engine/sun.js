function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r, g, b) {
  const to = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

function lerpHex(a, b, t) {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return rgbToHex(lerp(ar, br, t), lerp(ag, bg, t), lerp(ab, bb, t));
}

const STOPS = [
  { t: 420, light: '#FFD0A1', sky: '#FFE8D4', ground: '#E4CEB9', bgTop: '#F8ECE2', bgBottom: '#EAD7C6', intensity: 1.7, ambient: 0.9 },
  { t: 570, light: '#FFF1D9', sky: '#FFF9F0', ground: '#EFE1CF', bgTop: '#F9F3EC', bgBottom: '#EDE3D5', intensity: 2.35, ambient: 1.05 },
  { t: 750, light: '#FFFDF8', sky: '#F7FAFF', ground: '#EFE4D6', bgTop: '#F7F4EF', bgBottom: '#EAE4DA', intensity: 2.55, ambient: 1.12 },
  { t: 960, light: '#FFE0B5', sky: '#FDEEDB', ground: '#E2CBB2', bgTop: '#F5EAE0', bgBottom: '#E5D3C0', intensity: 2.15, ambient: 0.94 },
  { t: 1065, light: '#FFA86B', sky: '#F4C9AD', ground: '#C6AC9C', bgTop: '#EAD8CD', bgBottom: '#D4BFAF', intensity: 1.4, ambient: 0.72 },
  { t: 1125, light: '#8EA7D6', sky: '#93A6CC', ground: '#857D8A', bgTop: '#D2D6E4', bgBottom: '#B8BCCC', intensity: 0.68, ambient: 0.55 },
];

function sampleStops(t) {
  if (t <= STOPS[0].t) return STOPS[0];
  for (let i = 0; i < STOPS.length - 1; i++) {
    const a = STOPS[i];
    const b = STOPS[i + 1];
    if (t <= b.t) {
      const u = (t - a.t) / (b.t - a.t);
      return {
        light: lerpHex(a.light, b.light, u),
        sky: lerpHex(a.sky, b.sky, u),
        ground: lerpHex(a.ground, b.ground, u),
        bgTop: lerpHex(a.bgTop, b.bgTop, u),
        bgBottom: lerpHex(a.bgBottom, b.bgBottom, u),
        intensity: lerp(a.intensity, b.intensity, u),
        ambient: lerp(a.ambient, b.ambient, u),
      };
    }
  }
  return STOPS[STOPS.length - 1];
}

export function formatTime(timeMinutes) {
  const m = Math.round(clamp(timeMinutes, 0, 1439));
  return `${Math.floor(m / 60).toString().padStart(2, '0')}:${(m % 60).toString().padStart(2, '0')}`;
}

export function computeSunState(timeMinutes, orientation) {
  const t = clamp(timeMinutes, 420, 1125);
  const stop = sampleStops(t);
  const dayU = clamp((t - 360) / (1140 - 360), 0.04, 0.96);
  const elevationDeg = 12 + Math.sin(dayU * Math.PI) * 44;
  const elevRad = (elevationDeg * Math.PI) / 180;
  let azDeg = lerp(-72, 72, dayU);
  if (orientation === 'east') azDeg += 52;
  if (orientation === 'west') azDeg -= 52;
  const azRad = (azDeg * Math.PI) / 180;
  const cosE = Math.cos(elevRad);
  const phaseLabel =
    t < 510 ? '清晨柔光' : t < 660 ? '上午斜阳' : t < 840 ? '正午明亮' : t < 1005 ? '午后暖阳' : t < 1090 ? '日落金光' : '蓝调开灯';
  return {
    timeMinutes: t,
    timeLabel: formatTime(t),
    phaseLabel,
    elevationDeg: Math.round(elevationDeg),
    dirX: Math.sin(azRad) * cosE,
    dirY: Math.sin(elevRad),
    dirZ: -Math.cos(azRad) * cosE,
    lightColor: stop.light,
    lightIntensity: stop.intensity,
    skyColor: stop.sky,
    groundColor: stop.ground,
    ambientIntensity: stop.ambient,
    eveningFactor: clamp((t - 1035) / 75, 0, 1),
    bgTop: stop.bgTop,
    bgBottom: stop.bgBottom,
  };
}
