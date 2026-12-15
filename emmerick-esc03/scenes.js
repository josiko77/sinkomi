// Escena 3 · La puerta cerrada del convento
import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad, hash } from './common.js';
import { person } from './figs.js';
export const W = 1920, H = 1080;
const pk = (R, seed, app = true) => ({ st: paintRef(R, { R: [44, 22, 10, 5, 2.4], T: 10, seed, app: app ? (x, y) => x / W * .7 + y / H * .05 : undefined }), ref: R });

// ---- puerta del convento: state 'ajar' | 'shut' | 'open'
export function buildDoor(state, seed) {
  const R = new Ref(W, H, .75);
  const open = state === 'open';
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), lin(0, 0, 0, H, open ? [[0, '#c8a070'], [1, '#7a5a40']] : [[0, '#566078'], [1, '#2e3040']]), { dir: 2, fallback: 2, group: 'wall', maxR: 44, detail: 1.5 });
  // sillares de piedra
  for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) { const x = c * 260 + (r % 2) * 130 - 60, y = r * 120 + 20; R.line(cx => { cx.rect(x, y, 250, 112); }, open ? 'rgba(90,60,40,.5)' : 'rgba(20,24,34,.55)', 6, { dir: 'edge', group: 'ashlar' + r + '_' + c, maxR: 4 }); }
  // arco y hueco de la puerta
  R.fill(c => { c.moveTo(1100, 940); c.lineTo(1100, 420); c.arc(1300, 420, 200, Math.PI, 0); c.lineTo(1500, 940); c.closePath(); }, state === 'shut' ? '#4a2e1c' : (open ? '#fff0c0' : '#ffd890'), { dir: 88, group: 'doorway', maxR: 12 });
  R.line(c => { c.moveTo(1080, 950); c.lineTo(1080, 420); c.arc(1300, 420, 220, Math.PI, 0); c.lineTo(1520, 950); }, open ? '#8a6a48' : '#5a5e70', 34, { dir: 'edge', group: 'arch', maxR: 10 });
  if (state === 'shut') {
    for (let i = 0; i < 6; i++) R.line(c => { c.moveTo(1100 + i * 66.7, 940); c.lineTo(1100 + i * 66.7, 380 + 150 * Math.abs(Math.sin((i + .5) / 6 * Math.PI)) * 0); }, '#2e1a10', 6, { dir: 'edge', group: 'plank' + i, maxR: 4 });
    for (const y of [520, 760]) R.line(c => { c.moveTo(1100, y); c.lineTo(1500, y); }, '#1a1412', 18, { dir: 'edge', group: 'strap' + y, maxR: 6 });
    R.fill(P([[1260, 560], [1340, 560], [1340, 640], [1260, 640]]), '#14100e', { dir: 0, group: 'grille', maxR: 5 });
    R.fill(EL(1300, 700, 16, 16), '#c8a050', { dir: 0, group: 'knob', maxR: 3 });
  } else if (state === 'ajar') {
    R.fill(P([[1100, 940], [1100, 420], [1220, 440], [1220, 920]]), '#4a2e1c', { dir: 88, group: 'leaf', maxR: 10 });   // la hoja entreabierta
    R.fill(EL(1330, 700, 120, 230), 'rgba(255,238,190,.75)', { dir: 88, group: 'glow', maxR: 12 });
  } else {
    R.fill(P([[1100, 940], [1040, 440], [1100, 420]]), '#6a4a30', { dir: 88, group: 'leafL', maxR: 10 }); R.fill(P([[1500, 940], [1560, 440], [1500, 420]]), '#6a4a30', { dir: 88, group: 'leafR', maxR: 10 });
    R.fill(P([[1180, 940], [1420, 940], [1380, 600], [1220, 600]]), 'rgba(255,255,230,.65)', { dir: 88, group: 'beam', maxR: 14 });
  }
  R.fill(P([[0, 940], [W, 940], [W, H], [0, H]]), lin(0, 940, 0, H, open ? [[0, '#b89868'], [1, '#6a5238']] : [[0, '#46485a'], [1, '#22232e']]), { dir: 0, group: 'ground', maxR: 30 });
  if (open) { person(R, 1010, 1000, 1.25, { dress: '#2a2630', dressLit: '#4a4458', cap: '#f6efe0', veilDown: true, apron: false, eyes: 'open', tag: 'a', hands: [[950, 790], [1070, 790]] }); }
  else {
    person(R, 760, 1010, 1.15, { dress: '#6a5a4c', dressLit: '#8a7458', cap: '#d8c8a8', eyes: 'open', sad: state === 'shut', tag: 'a', hands: state === 'shut' ? [[700, 830], [820, 830]] : [[700, 780], [830, 800]] });
    R.fill(EL(700, 830, 52, 44), '#5a4a3a', { dir: 0, group: 'bundle', maxR: 6 });   // el hatillo
  }
  return pk(R, seed);
}

// ---- costurera junto a la vela
export function buildSew() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(500, 440, 20, 1400, [[0, '#d99850'], [.2, '#7c4623'], [.55, '#2e1c14'], [1, '#0c0a10']]), { dir: -6, fallback: -6, group: 'bg', maxR: 44, detail: 1.6 });
  person(R, 1180, 960, 1.45, { dress: '#6a5a4c', dressLit: '#9a7e5a', apron: true, cap: '#e6d6b6', eyes: 'open', tag: 'a', hands: [[1080, 760], [1290, 740]] });
  R.fill(P([[420, 780], [1700, 770], [1780, 900], [360, 920]]), lin(0, 770, 0, 920, [[0, '#9a6a38'], [1, '#4a2c16']]), { dir: -2, group: 'table', maxR: 14 });
  R.fill(P([[360, 920], [1780, 900], [1800, 1080], [380, 1080]]), lin(0, 900, 0, 1080, [[0, '#2a1a10'], [1, '#0e0a0c']]), { dir: 88, group: 'tabfront', maxR: 20 });
  R.fill(c => { c.moveTo(900, 800); c.bezierCurveTo(1000, 740, 1200, 740, 1500, 800); c.bezierCurveTo(1400, 860, 1000, 870, 900, 800); c.closePath(); }, lin(0, 740, 0, 870, [[0, '#f6ecd4'], [1, '#c8b690']]), { dir: -4, group: 'cloth', maxR: 10 });
  R.line(c => { c.moveTo(1240, 760); c.lineTo(1300, 748); }, '#cfd8e0', 4, { dir: 'edge', group: 'needle', maxR: 2 });
  R.fill(P([[540, 640], [588, 640], [590, 790], [540, 792]]), lin(540, 0, 590, 0, [[0, '#fff0cc'], [1, '#c8985a']]), { dir: 88, group: 'candle', maxR: 6 });
  R.fill(EL(564, 636, 26, 6), '#ffe6a8', { dir: 0, group: 'wax', maxR: 4 });
  return pk(R, 91);
}

// ---- el órgano en la iglesia
export function buildOrgan() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(960, 420, 40, 1400, [[0, '#e6c07a'], [.3, '#8a5a30'], [.7, '#2e1c14'], [1, '#0c0a10']]), { dir: 90, fallback: 90, group: 'bg', maxR: 44, detail: 1.5 });
  for (let i = 0; i < 17; i++) { const h = 360 + 220 * Math.sin(i / 16 * Math.PI) - (i % 2) * 40, x = 480 + i * 56; R.fill(P([[x, 760 - h], [x + 44, 760 - h], [x + 44, 760], [x, 760]]), lin(x, 0, x + 44, 0, [[0, '#f0d890'], [.5, '#c8a050'], [1, '#6a4a22']]), { dir: 88, group: 'pipe' + i, maxR: 6 }); R.fill(EL(x + 22, 760 - h + 60, 12, 20), '#3a2812', { dir: 0, group: 'mouth' + i, maxR: 3 }); }
  R.fill(P([[420, 760], [1500, 760], [1540, 880], [380, 880]]), lin(0, 760, 0, 880, [[0, '#6a4426'], [1, '#34200f']]), { dir: 0, group: 'case', maxR: 12 });
  R.fill(P([[420, 880], [1500, 880], [1500, 940], [420, 940]]), '#f4ecd8', { dir: 0, group: 'keys', maxR: 10 });
  for (let i = 0; i < 22; i++) R.fill(P([[440 + i * 48, 880], [460 + i * 48, 880], [460 + i * 48, 920], [440 + i * 48, 920]]), '#1a1210', { dir: 0, group: 'bk' + i, maxR: 3 });
  person(R, 1100, 760, 1.3, { dress: '#6a5a4c', dressLit: '#9a7e5a', apron: true, cap: '#e6d6b6', eyes: 'open', tag: 'a', hands: [[1020, 880], [1170, 880]] });
  R.fill(P([[420, 940], [1500, 940], [1540, 1080], [380, 1080]]), '#1a1210', { dir: 0, group: 'bench', maxR: 14 });
  return pk(R, 92);
}

// ---- las monedas para la familia del organista
export function buildCoins() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(960, 440, 40, 1500, [[0, '#c8905a'], [.3, '#6a3e22'], [.7, '#2a1a12'], [1, '#0c0a10']]), { dir: -4, fallback: -4, group: 'bg', maxR: 44, detail: 1.5 });
  R.fill(P([[0, 900], [W, 900], [W, H], [0, H]]), lin(0, 900, 0, H, [[0, '#4a2e1a'], [1, '#1a100a']]), { dir: 0, group: 'floor', maxR: 30 });
  R.fill(P([[740, 720], [1180, 716], [1220, 800], [700, 806]]), '#7a4e28', { dir: 0, group: 'table', maxR: 10 });
  person(R, 560, 1010, 1.3, { dress: '#6a5a4c', dressLit: '#9a7e5a', apron: true, cap: '#e6d6b6', eyes: 'open', tag: 'a', hands: [[760, 740], [850, 730]] });
  person(R, 1380, 1010, 1.2, { dress: '#4a5a6a', dressLit: '#6a7e90', cap: '#cdbfa2', eyes: 'open', sad: true, tag: 'm', hands: [[1190, 750], [1280, 770]] });
  person(R, 1640, 1030, .78, { dress: '#7a5a4a', cap: '#dccfb2', eyes: 'open', tag: 'c1' }); person(R, 1790, 1040, .66, { dress: '#5a6a5a', cap: '#d0c4a8', eyes: 'open', tag: 'c2' });
  for (let i = 0; i < 9; i++) R.fill(EL(920 + (i % 5) * 38 + hash(i) * 10, 730 + Math.floor(i / 5) * 18, 14, 9), lin(0, 720, 0, 750, [[0, '#ffe39a'], [1, '#c8942e']]), { dir: 0, group: 'coin' + i, maxR: 3 });
  return pk(R, 93);
}
