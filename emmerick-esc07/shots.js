import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle, bedShot } from './kit.js';
export const DUR = 25, FINAL_FADE = 2.2;
function snow(church) {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#8a98b4'], [.6, '#c4ccd8'], [1, '#e8ecf2']]));
  R.fill(P([[0, 760], [W, 700], [W, H], [0, H]]), lin(0, 700, 0, H, [[0, '#f2f4f8'], [1, '#c8d0e0']]), { dir: 0, group: 'snow', maxR: 28 });
  if (church) { box(R, 1100, 340, 260, 420, '#b8b0a4', 'tower', {}); R.fill(P([[1080, 340], [1230, 200], [1380, 340]]), '#4a4048', { dir: 88, group: 'roof', maxR: 10 }); box(R, 600, 520, 560, 240, '#c8bca8', 'nave'); R.fill(P([[580, 520], [880, 400], [1180, 520]]), '#5a4a50', { dir: 88, group: 'roof2', maxR: 10 });
    for (let i = 0; i < 6; i++) { const x = 1300 + i * 100; box(R, x, 780 + (i % 2) * 40, 18, 70, '#6a6470', 'cr' + i, { maxR: 4 }); box(R, x - 14, 800 + (i % 2) * 40, 46, 14, '#6a6470', 'cb' + i, { maxR: 4 }); } }
  else { box(R, 940, 520, 24, 300, '#5a4a40', 'cross'); box(R, 880, 580, 144, 24, '#5a4a40', 'cross2'); R.fill(EL(960, 840, 260, 40), '#fafbfe', { dir: 0, group: 'mound', maxR: 10 }); }
  for (let i = 0; i < 70; i++) R.fill(EL((i * 331) % W, (i * 197) % 760, 7, 7), '#ffffff', { dir: 0, group: 'fl' + i, maxR: 3 });
  return pk(R, church ? 321 : 322);
}
export const SHOTS = [
  bedShot(0, true, 1.0, 1.35),
  { id: 'town', from: 10.5, build: () => snow(true), cam: k => [lerp(1100, 850, k), 560, lerp(1.0, 1.2, k)] },
  { id: 'grave', from: 18.5, build: () => snow(false), cam: k => [960, lerp(640, 560, k), lerp(1.0, 1.3, k)] },
];
