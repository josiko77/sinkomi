import { Ref, P, EL, lin, rad, lerp, person, W, H, pk, NUN, ANA, full, floor, box, candle, bedShot } from './kit.js';
export const DUR = 42, FINAL_FADE = 1.6;
const PRI = { dress: '#1e1c24', dressLit: '#3e3a4c', cap: '#2a1c14', eyes: 'open', collar: true };
function hill(R) {
  full(R, lin(0, 0, 0, H, [[0, '#6f92bc'], [.5, '#e6cfa0'], [1, '#b89868']]));
  R.fill(P([[0, 620], [420, 470], [900, 560], [1400, 430], [W, 540], [W, H], [0, H]]), lin(0, 430, 0, H, [[0, '#8a8050'], [1, '#4e4630']]), { dir: 0, group: 'hills', maxR: 28 });
  for (let i = 0; i < 7; i++) R.fill(EL(160 + i * 270, 600 + (i % 2) * 40, 60, 90), lin(0, 520, 0, 690, [[0, '#4e6a3a'], [1, '#2e3e24']]), { dir: 80, group: 'tree' + i, maxR: 8 });
}
function ruins() {
  const R = new Ref(W, H, .75); hill(R);
  [[260, 860, 70, 260], [480, 880, 60, 180], [1420, 860, 80, 300], [1640, 880, 60, 200]].forEach(([x, y, w, h], i) => box(R, x, y - h, w, h, lin(0, y - h, 0, y, [[0, '#d8c8a0'], [1, '#a89468']]), 'col' + i, { maxR: 8 }));
  box(R, 760, 760, 420, 130, '#bfae88', 'wall');
  person(R, 860, 1000, .62, { ...PRI, tag: 'p1', hat: 'biretta', hands: [[828, 900], [900, 880]] });
  person(R, 1060, 1010, .62, { ...PRI, tag: 'p2', hands: [[1026, 905], [1094, 900]] });
  box(R, 1084, 880, 40, 30, '#7a2a22', 'book', { maxR: 4 });
  return pk(R, 351);
}
function house() {
  const R = new Ref(W, H, .75); hill(R);
  R.fill(P([[700, 800], [1300, 800], [1300, 540], [1000, 440], [700, 540]]), lin(0, 440, 0, 800, [[0, '#cfc2a8'], [1, '#9a8c72']]), { dir: 88, group: 'house', maxR: 12 });
  R.fill(P([[670, 540], [1000, 400], [1330, 540]]), '#7a4a38', { dir: 88, group: 'roof', maxR: 10 });
  box(R, 940, 650, 120, 150, '#3a2418', 'door', { maxR: 8 });
  R.fill(EL(1000, 720, 40, 60), rad(1000, 720, 4, 70, [[0, '#ffe8a8'], [1, 'rgba(255,200,120,0)']]), { dir: 0, group: 'glow', maxR: 6 });
  [[420, 980, .5], [560, 1000, .55], [1480, 990, .5], [1620, 1005, .55]].forEach(([x, y, s], i) => person(R, x, y, s, { dress: ['#5a3a3a', '#3a4a5a', '#5a5a3a', '#4a3a5a'][i], cap: i % 2 ? '#d8c8a8' : '#3a2418', tag: 'pg' + i, hands: [[x - 30 * s, y - 140 * s], [x + 30 * s, y - 140 * s]] }));
  return pk(R, 352);
}
function title() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 540, 40, 1300, [[0, '#3a2a3c'], [.6, '#161020'], [1, '#07050b']]), { dir: -6 });
  R.text('¿CASUALIDAD…', 960, 430, '600 120px "Cormorant SC"', lin(0, 330, 0, 450, [[0, '#fff3d6'], [1, '#e2b266']]), { dir: 'edge', fallback: 10, maxR: 7, group: 't1' });
  R.text('O LO VIO DE VERDAD?', 960, 590, '600 120px "Cormorant SC"', lin(0, 490, 0, 610, [[0, '#fff3d6'], [1, '#e2b266']]), { dir: 'edge', fallback: 10, maxR: 7, group: 't2' });
  R.text('Visiones Ocultas', 960, 760, 'italic 500 60px "Cormorant Garamond"', '#e8d6b0', { dir: 'edge', fallback: 10, maxR: 4, group: 'st' });
  return pk(R, 353);
}
export const SHOTS = [
  bedShot(0, false, 1.0, 1.4),
  { id: 'ruins', from: 10.6, build: ruins, cam: k => [lerp(900, 980, k), lerp(600, 720, k), lerp(1.0, 1.35, k)] },
  { id: 'house', from: 24.9, build: house, cam: k => [1000, lerp(680, 620, k), lerp(1.0, 1.4, k)] },
  { id: 'title', from: 37.3, build: title, cam: k => [960, 560, lerp(1.0, 1.05, k)] },
];
