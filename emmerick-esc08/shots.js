import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle } from './kit.js';
export const DUR = 34, FINAL_FADE = 1.8;
const BRE = { dress: '#2e2a38', dressLit: '#5a5470', cap: '#3a2418', eyes: 'open' };
function book() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 420, 30, 1300, [[0, '#e0a860'], [.3, '#6a4428'], [.7, '#241a1c'], [1, '#0a0a10']]), { dir: -6 });
  floor(R, 760, '#5a3e26', '#241810');
  R.fill(P([[560, 620], [960, 580], [1360, 620], [1400, 860], [960, 900], [520, 860]]), '#f0e6cc', { dir: 0, group: 'pages', maxR: 12 });
  box(R, 955, 590, 10, 300, '#8a7050', 'spine', { maxR: 3 });
  R.line(c => { for (let i = 0; i < 7; i++) { c.moveTo(600, 650 + i * 30); c.lineTo(930, 640 + i * 30); c.moveTo(990, 640 + i * 30); c.lineTo(1330, 650 + i * 30); } }, '#6a5a4a', 4, { dir: 'edge', group: 'text', maxR: 2 });
  candle(R, 1480, 640, 'candle'); return pk(R, 331);
}
function glory() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 460, 20, 1200, [[0, '#fff6d0'], [.3, '#e8c070'], [.7, '#5a4030'], [1, '#14101a']]), { dir: -6 });
  R.fill(EL(960, 440, 220, 280), '#3a2418', { dir: 0, group: 'frame', maxR: 14 });
  R.fill(EL(960, 440, 190, 250), '#dcc8a0', { dir: 0, group: 'canvas', maxR: 12 });
  person(R, 960, 780, 1.1, { ...ANA, tag: 'ana', hands: [[925, 620], [995, 620]] });
  R.line(c => c.arc(960, 360, 120, 0, Math.PI * 2), '#ffe890', 10, { dir: 'edge', group: 'halo', maxR: 4 });
  return pk(R, 332);
}
function cinema() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#14121e'], [1, '#08060c']]));
  R.fill(P([[560, 160], [1360, 160], [1360, 620], [560, 620]]), lin(0, 160, 0, 620, [[0, '#d8c090'], [1, '#8a6a48']]), { dir: 0, group: 'screen', maxR: 14 });
  R.fill(P([[960, 1000], [700, 160], [1220, 160]]), 'rgba(255,240,200,.12)', { dir: 90, group: 'beam', maxR: 20 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) R.fill(EL(300 + i * 160 + (r % 2) * 80, 800 + r * 90, 44 - r * 4, 52 - r * 4), '#0a0810', { dir: 0, group: 'h' + r + i, maxR: 8 });
  return pk(R, 333);
}
function split() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, W, 0, [[0, '#8a6a48'], [.5, '#2a2030'], [1, '#2a3a5a']]), { dir: 0 });
  floor(R, 900, '#3a2c20', '#110b09');
  person(R, 540, 1040, 1.5, { ...ANA, tag: 'ana', hands: [[510, 860], [570, 860]] });
  person(R, 1380, 1040, 1.5, { ...BRE, tag: 'bren', hands: [[1340, 850], [1420, 850]] });
  box(R, 940, 200, 40, 720, lin(0, 0, 0, 700, [[0, '#fff0b0'], [1, '#c8985a']]), 'sep', { maxR: 6 });
  return pk(R, 334);
}
export const SHOTS = [
  { id: 'book', from: 0, build: book, cam: k => [960, lerp(640, 720, k), lerp(1.0, 1.3, k)], flames: [[1498, 630, .7, 1]] },
  { id: 'glory', from: 13.8, build: glory, cam: k => [960, lerp(640, 520, k), lerp(1.0, 1.25, k)], motes: { a: 13.8, b: 21, x: 960, y: 900 } },
  { id: 'cinema', from: 21.0, build: cinema, cam: k => [960, 520, lerp(1.0, 1.2, k)] },
  { id: 'split', from: 28.2, build: split, cam: k => [lerp(1100, 860, k), 600, lerp(1.0, 1.15, k)] },
];
