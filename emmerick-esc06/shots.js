import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle, bed } from './kit.js';
export const DUR = 30, FINAL_FADE = 1.8;
const BRE = { dress: '#2e2a38', dressLit: '#5a5470', cap: '#3a2418', eyes: 'open' };
function arrive() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#d8a870'], [.5, '#a08060'], [1, '#5a4a3a']]));
  box(R, 1000, 280, 600, 640, lin(0, 280, 0, 920, [[0, '#c8b088'], [1, '#8a7456']]), 'house', { maxR: 14 });
  box(R, 1180, 500, 200, 420, '#4a2c18', 'door', { maxR: 10 }); box(R, 1060, 380, 80, 90, '#3a3040', 'w1'); box(R, 1440, 380, 80, 90, '#3a3040', 'w2');
  floor(R, 920, '#7a6444', '#3a2c1e');
  for (let i = 0; i < 16; i++) R.fill(EL(120 + (i * 227) % 900, 940 + (i * 53) % 100, 26, 10, .5), i % 2 ? '#b8601c' : '#d89030', { dir: 0, group: 'leaf' + i, maxR: 4 });
  person(R, 700, 1040, 1.5, { ...BRE, hat: 'biretta', collar: false, tag: 'bren', hands: [[640, 880], [760, 880]] });
  return pk(R, 311);
}
function write() {
  const R = new Ref(W, H, .75);
  full(R, rad(700, 500, 30, 1300, [[0, '#e0a860'], [.3, '#6a4428'], [.7, '#241a1c'], [1, '#0a0a10']]), { dir: -6 });
  floor(R, 880, '#4a3626', '#1c130e');
  box(R, 1000, 520, 900, 40, '#2a1a14', 'bedhead'); R.fill(P([[980, 700], [1900, 680], [1900, 960], [980, 960]]), '#a0764a', { dir: -4, group: 'blanket', maxR: 20 });
  R.fill(EL(1500, 660, 170, 70), '#e9d6ac', { dir: 0, group: 'pil', maxR: 12 }); R.fill(EL(1480, 620, 58, 74), '#f0d2ac', { dir: 88, group: 'face', maxR: 6 });
  R.fill(c => { c.moveTo(1400, 640); c.bezierCurveTo(1390, 540, 1560, 540, 1560, 640); c.lineTo(1500, 660); c.closePath(); }, '#d9c8a8', { dir: 78, group: 'coif', maxR: 8 });
  person(R, 640, 1040, 1.5, { ...BRE, tag: 'bren', hands: [[600, 840], [700, 800]] });
  box(R, 520, 840, 300, 20, '#6a4a2c', 'desk'); box(R, 590, 790, 120, 50, '#f0e6cc', 'page', { dir: 0 });
  candle(R, 330, 760, 'candle'); return pk(R, 312);
}
function vision() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 400, 20, 1200, [[0, '#fff2c0'], [.25, '#e0a860'], [.6, '#5a3a2a'], [1, '#14101a']]), { dir: -6 });
  floor(R, 920, '#3a2c20', '#110b09');
  person(R, 1240, 1040, 1.3, { ...ANA, tag: 'ana', hands: [[1210, 860], [1270, 860]] });
  person(R, 640, 1040, 1.3, { ...BRE, tag: 'bren', hands: [[600, 860], [690, 840]] });
  return pk(R, 313);
}
export const SHOTS = [
  { id: 'arrive', from: 0, build: arrive, cam: k => [lerp(700, 1000, k), 600, lerp(1.0, 1.2, k)] },
  { id: 'write', from: 11.2, build: write, cam: k => [lerp(900, 1100, k), 620, lerp(1.0, 1.25, k)], flames: [[348, 750, .7, 2]] },
  { id: 'vision', from: 20.4, build: vision, cam: k => [960, 600, lerp(1.0, 1.15, k)], motes: { a: 20.4, b: 30, x: 960, y: 900 } },
];
