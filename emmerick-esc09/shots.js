import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle } from './kit.js';
export const DUR = 27, FINAL_FADE = 1.8;
function ruins() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#7a9ac0'], [.55, '#e8d0a0'], [1, '#b89868']]));
  R.fill(P([[0, 640], [500, 520], [1000, 600], [1500, 480], [W, 580], [W, H], [0, H]]), lin(0, 480, 0, H, [[0, '#8a7a58'], [1, '#5a4c36']]), { dir: 0, group: 'hills', maxR: 28 });
  [[300, 760, 70, 300], [520, 800, 60, 220], [760, 760, 80, 340], [1260, 740, 70, 280]].forEach(([x, y, w, h], i) => { box(R, x, y - h, w, h, lin(0, y - h, 0, y, [[0, '#d8c8a0'], [1, '#a89468']]), 'col' + i, { maxR: 8 }); });
  box(R, 880, 700, 360, 160, '#c8b890', 'wall'); box(R, 1500, 780, 280, 120, '#c8b890', 'wall2');
  return pk(R, 341);
}
function house() {
  const R = new Ref(W, H, .75);
  full(R, lin(0, 0, 0, H, [[0, '#6a88b4'], [.6, '#c8b890'], [1, '#6a5a40']]));
  R.fill(P([[0, 700], [W, 620], [W, H], [0, H]]), lin(0, 620, 0, H, [[0, '#7a8a4a'], [1, '#3a3a24']]), { dir: 0, group: 'grass', maxR: 28 });
  R.fill(P([[700, 760], [1300, 760], [1300, 520], [1000, 420], [700, 520]]), lin(0, 420, 0, 760, [[0, '#cbbfa8'], [1, '#9a8c72']]), { dir: 88, group: 'house', maxR: 12 });
  R.fill(P([[670, 520], [1000, 380], [1330, 520]]), '#7a4a38', { dir: 88, group: 'roof', maxR: 10 });
  box(R, 940, 620, 120, 140, '#3a2418', 'door', { maxR: 8 }); box(R, 770, 580, 70, 80, '#2a2030', 'win');
  for (let i = 0; i < 9; i++) R.fill(EL(240 + i * 200, 840 + (i % 3) * 60, 40, 22), '#4a6a38', { dir: 0, group: 'bush' + i, maxR: 6 });
  return pk(R, 342);
}
function title() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 540, 40, 1300, [[0, '#3a2a3c'], [.6, '#161020'], [1, '#07050b']]), { dir: -6 });
  R.text('VISIONES OCULTAS', 960, 520, '500 150px "Cormorant SC"', lin(0, 400, 0, 540, [[0, '#fff3d6'], [1, '#e2b266']]), { dir: 'edge', fallback: 10, maxR: 7, group: 't' });
  R.text('Suscríbete para descubrir lo que vio', 960, 660, 'italic 500 56px "Cormorant Garamond"', '#e8d6b0', { dir: 'edge', fallback: 10, maxR: 4, group: 'st' });
  return pk(R, 343);
}
export const SHOTS = [
  { id: 'ruins', from: 0, build: ruins, cam: k => [lerp(1100, 800, k), 560, lerp(1.0, 1.2, k)] },
  { id: 'house', from: 10.2, build: house, cam: k => [1000, lerp(640, 560, k), lerp(1.0, 1.5, k)] },
  { id: 'title', from: 14.6, build: title, cam: k => [960, 560, lerp(1.0, 1.04, k)] },
];
