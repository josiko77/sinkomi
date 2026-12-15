import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle, bedShot } from './kit.js';
export const DUR = 40, FINAL_FADE = 1.8;
function wes() {
  const R = new Ref(W, H, .75);
  full(R, rad(700, 500, 30, 1300, [[0, '#e0a860'], [.3, '#6a4428'], [.7, '#241a1c'], [1, '#0a0a10']]), { dir: -6 });
  floor(R, 880, '#4a3626', '#1c130e');
  box(R, 420, 760, 1080, 40, '#6a4a2c', 'desk', { dir: 0 }); box(R, 480, 800, 40, 240, '#4a3220', 'leg1'); box(R, 1400, 800, 40, 240, '#4a3220', 'leg2');
  R.fill(P([[820, 700], [1020, 700], [1060, 760], [780, 760]]), '#f0e6cc', { dir: 0, group: 'diary', maxR: 8 });
  R.line(c => { for (let i = 0; i < 4; i++) { c.moveTo(830 + i * 6, 716 + i * 10); c.lineTo(1010 - i * 8, 716 + i * 10); } }, '#5a4a3a', 3, { dir: 'edge', group: 'ink', maxR: 2 });
  candle(R, 1200, 620, 'candle');
  person(R, 930, 780, 1.5, { dress: '#3a2e28', dressLit: '#6a5a4a', cap: '#8a8a8a', eyes: 'open', tag: 'wes', hands: [[880, 730], [980, 730]] });
  return pk(R, 301);
}
function guard() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#2a3048'], [1, '#161824']]));
  box(R, 1250, 180, 300, 420, '#0c1028', 'win'); R.fill(EL(1400, 280, 50, 50), '#f0ecd0', { dir: 0, group: 'moon', maxR: 8 });
  floor(R, 900, '#3a3446', '#17151e');
  [[360, 1.3], [1560, 1.3]].forEach(([x, s], i) => person(R, x, 1040, s, { dress: '#2a3a6a', dressLit: '#4a5e9a', cap: '#d8c8a0', hat: 'shako', eyes: 'open', tag: 'g' + i, hands: [[x - 50, 880], [x + 50, 880]] }));
  box(R, 760, 760, 400, 140, '#6a4a2c', 'cot'); R.fill(EL(960, 740, 200, 50), '#e9d6ac', { dir: 0, group: 'pil', maxR: 10 }); R.fill(EL(960, 700, 50, 62), '#e9c8a0', { dir: 88, group: 'face', maxR: 6 });
  R.fill(EL(1130, 650, 32, 46), '#cfe4f2', { dir: 88, group: 'glass', maxR: 5 });
  return pk(R, 302);
}
export const SHOTS = [
  bedShot(0, true, 1.0, 1.4, { post: k => ({ expo: 1.0 }) }),
  { id: 'wes', from: 14.2, build: wes, cam: k => [lerp(900, 1000, k), 600, lerp(1.0, 1.25, k)], flames: [[1218, 610, .7, 1]] },
  { id: 'guard', from: 26.0, build: guard, cam: k => [lerp(1100, 860, k), 560, lerp(1.0, 1.2, k)] },
];
