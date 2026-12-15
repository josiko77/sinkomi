// Escena 4 · La monja rara (claustro, capilla, expulsión de 1811, la casa del padre Lambert, la cama)
import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad, hash, lerp } from './common.js';
import { person } from './figs.js';
export const DUR = 49, FINAL_FADE = 1.8;
export const VOICE = { l1: 1.5, l2: 17.0, l3: 31.5 };
const W = 1920, H = 1080;
const pk = (R, seed) => ({ st: paintRef(R, { R: [44, 22, 10, 5, 2.4], T: 10, seed, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R });
const NUN = { dress: '#26222c', dressLit: '#4a4458', cap: '#f6efe0', veilDown: true, eyes: 'open' };

function cloister() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), lin(0, 0, 0, H, [[0, '#6a6a84'], [1, '#3a3a4c']]), { dir: 2, fallback: 2, group: 'wall', maxR: 44, detail: 1.5 });
  for (let i = 0; i < 5; i++) { const x = 60 + i * 400; R.fill(c => { c.moveTo(x, 900); c.lineTo(x, 400); c.arc(x + 160, 400, 160, Math.PI, 0); c.lineTo(x + 320, 900); c.closePath(); }, lin(0, 240, 0, 900, [[0, '#f0d49a'], [1, '#c89a5e']]), { dir: 88, group: 'arch' + i, maxR: 12 }); R.line(c => { c.moveTo(x - 10, 910); c.lineTo(x - 10, 400); c.arc(x + 160, 400, 170, Math.PI, 0); c.lineTo(x + 330, 910); }, '#8a8aa0', 26, { dir: 'edge', group: 'frame' + i, maxR: 8 }); }
  R.fill(P([[0, 900], [W, 900], [W, H], [0, H]]), lin(0, 900, 0, H, [[0, '#8a7a68'], [1, '#4a4038']]), { dir: 0, group: 'floor', maxR: 30 });
  [[300, 1040, 1.2], [560, 1030, 1.15], [820, 1026, 1.1], [1080, 1022, 1.05]].forEach(([x, y, s], i) => person(R, x, y, s, { ...NUN, tag: 'n' + i, hands: [[x - 22 * s, y - 150 * s], [x + 22 * s, y - 150 * s]] }));
  person(R, 1540, 1040, 1.25, { ...NUN, cap: '#e8e0d0', skinLit: '#f0e2d0', skinDark: '#b8a89a', sad: true, tag: 'ana', hands: [[1500, 880], [1590, 880]] });   // la más pálida, apoyada
  R.fill(P([[1700, 400], [1760, 400], [1760, 900], [1700, 900]]), '#8a8aa0', { dir: 88, group: 'col', maxR: 10 });
  return pk(R, 101);
}
function chapel() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(960, 360, 40, 1400, [[0, '#d8b070'], [.3, '#6a4a30'], [.7, '#241a1c'], [1, '#0a0a10']]), { dir: 90, fallback: 90, group: 'bg', maxR: 44, detail: 1.5 });
  R.fill(P([[800, 300], [1120, 300], [1120, 700], [800, 700]]), lin(0, 300, 0, 700, [[0, '#8a2a2a'], [1, '#4a1a1c']]), { dir: 88, group: 'altar', maxR: 12 });
  R.fill(P([[950, 360], [970, 360], [970, 560], [950, 560]]), '#e8cf8a', { dir: 88, group: 'crossv', maxR: 4 }); R.fill(P([[900, 420], [1020, 420], [1020, 440], [900, 440]]), '#e8cf8a', { dir: 0, group: 'crossh', maxR: 4 });
  R.fill(P([[0, 900], [W, 900], [W, H], [0, H]]), lin(0, 900, 0, H, [[0, '#5a4a3a'], [1, '#241a14']]), { dir: 0, group: 'floor', maxR: 30 });
  person(R, 960, 1040, 1.6, { ...NUN, cap: '#e8e0d0', skinLit: '#f0e2d0', skinDark: '#b8a89a', eyes: 'closed', tag: 'ana', hands: [[935, 790], [985, 790]] });
  for (const x of [640, 1280]) { R.fill(P([[x, 760], [x + 34, 760], [x + 36, 900], [x - 2, 900]]), lin(x, 0, x + 36, 0, [[0, '#fff0cc'], [1, '#c8985a']]), { dir: 88, group: 'candle' + x, maxR: 5 }); }
  return pk(R, 102);
}
function expel() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), lin(0, 0, 0, H, [[0, '#7a8cb0'], [.5, '#c8c0b8'], [1, '#6a6a60']]), { dir: 2, fallback: 2, group: 'sky', maxR: 48, detail: 1.4 });
  R.fill(P([[200, 300], [1100, 300], [1100, 860], [200, 860]]), lin(0, 300, 0, 860, [[0, '#d8c8a0'], [1, '#a89870']]), { dir: 0, group: 'conv', maxR: 14 });
  for (const x of [320, 520, 720, 920]) R.fill(P([[x, 440], [x + 80, 440], [x + 80, 560], [x, 560]]), '#3a3040', { dir: 0, group: 'w' + x, maxR: 6 });
  R.fill(c => { c.moveTo(560, 860); c.lineTo(560, 700); c.arc(680, 700, 120, Math.PI, 0); c.lineTo(800, 860); c.closePath(); }, '#2a1c16', { dir: 88, group: 'gate', maxR: 10 });
  R.fill(P([[0, 860], [W, 860], [W, H], [0, H]]), lin(0, 860, 0, H, [[0, '#8a7a60'], [1, '#4a4034']]), { dir: 0, group: 'ground', maxR: 30 });
  [1240, 1440].forEach((x, i) => person(R, x, 1020, 1.25, { dress: '#2a3a6a', dressLit: '#4a5e9a', cap: '#d8c8a0', hat: 'shako', collar: false, eyes: 'open', tag: 'sol' + i, hands: [[x - 50, 880], [x + 50, 880]] }));
  [[700, 1000, 1.1], [880, 1020, 1.05], [1050, 1010, 1.0]].forEach(([x, y, s], i) => { person(R, x, y, s, { ...NUN, sad: true, tag: 'ex' + i, hands: [[x - 40 * s, y - 120 * s], [x + 40 * s, y - 120 * s]] }); R.fill(EL(x + 50 * s, y - 100 * s, 36 * s, 30 * s), '#6a5a4a', { dir: 0, group: 'bun' + i, maxR: 5 }); });
  return pk(R, 103);
}
function lambert() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), lin(0, 0, 0, H, [[0, '#4a5470'], [1, '#2a2c3a']]), { dir: 2, fallback: 2, group: 'wall', maxR: 44, detail: 1.5 });
  R.fill(P([[1000, 300], [1500, 300], [1500, 900], [1000, 900]]), lin(0, 300, 0, 900, [[0, '#7a4a28'], [1, '#4a2a16']]), { dir: 88, group: 'door', maxR: 12 });
  R.fill(P([[1060, 380], [1440, 380], [1440, 900], [1060, 900]]), '#ffd890', { dir: 88, group: 'light', maxR: 12 });
  R.fill(P([[0, 900], [W, 900], [W, H], [0, H]]), lin(0, 900, 0, H, [[0, '#4a4a5a'], [1, '#22232e']]), { dir: 0, group: 'ground', maxR: 30 });
  person(R, 1240, 1030, 1.35, { dress: '#1c1c24', dressLit: '#3a3a4a', cap: '#d8c8a8', hat: 'biretta', collar: true, eyes: 'open', tag: 'lam', hands: [[1180, 840], [1300, 840]] });
  person(R, 640, 1030, 1.3, { ...NUN, cap: '#e8e0d0', skinLit: '#f0e2d0', skinDark: '#b8a89a', dress: '#26222c', sad: true, tag: 'ana', hands: [[600, 850], [690, 850]] });
  R.fill(EL(610, 880, 46, 38), '#5a4a3a', { dir: 0, group: 'bundle', maxR: 5 });
  return pk(R, 104);
}
function bed() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(540, 420, 20, 1400, [[0, '#d99850'], [.2, '#7c4623'], [.55, '#2e1c14'], [1, '#0c0a10']]), { dir: -6, fallback: -6, group: 'bg', maxR: 44, detail: 1.6 });
  R.fill(P([[820, 330], [1960, 330], [1960, 470], [820, 470]]), '#1c1210', { dir: 0, group: 'head', maxR: 20 });
  R.fill(P([[760, 470], [1960, 470], [1960, 1080], [700, 1080]]), lin(0, 470, 0, 1080, [[0, '#1c1210'], [1, '#0b090c']]), { dir: 6, group: 'frame', maxR: 30 });
  R.fill(P([[800, 770], [1700, 740], [1960, 1080], [700, 1080]]), lin(700, 0, 1700, 0, [[0, '#a0764a'], [.4, '#6c5238'], [1, '#2a2020']]), { dir: -4, group: 'blanket', maxR: 30 });
  R.fill(EL(1210, 690, 330, 120, -.02), lin(900, 0, 1500, 0, [[0, '#e9d6ac'], [.55, '#b49c78'], [1, '#4d423c']]), { dir: 0, group: 'pillow', maxR: 22 });
  R.fill(c => { c.moveTo(1050, 700); c.bezierCurveTo(1000, 560, 1060, 440, 1210, 430); c.bezierCurveTo(1360, 440, 1420, 560, 1370, 700); c.bezierCurveTo(1300, 730, 1120, 730, 1050, 700); }, lin(1030, 0, 1390, 0, [[0, '#d9c29a'], [.5, '#bfa47c'], [1, '#2e2222']]), { dir: 78, group: 'coif', maxR: 12 });
  R.fill(EL(1210, 610, 92, 128, .04), lin(1110, 0, 1310, 0, [[0, '#f4d6b0'], [.5, '#d9ae85'], [1, '#6f5446']]), { dir: 88, group: 'face', maxR: 7, detail: 2 });
  R.line(c => { c.moveTo(1148, 588); c.quadraticCurveTo(1170, 596, 1192, 586); c.moveTo(1232, 586); c.quadraticCurveTo(1254, 596, 1276, 588); }, '#3a1e16', 5, { dir: 'edge', group: 'eyes', maxR: 2.5 });
  R.line(c => { c.moveTo(1182, 684); c.quadraticCurveTo(1210, 692, 1238, 684); }, '#8a3d33', 6, { dir: 'edge', group: 'mouth', maxR: 2.5 });
  R.fill(P([[540, 640], [588, 640], [590, 800], [540, 802]]), lin(540, 0, 590, 0, [[0, '#fff0cc'], [1, '#c8985a']]), { dir: 88, group: 'candle', maxR: 6 });
  R.fill(P([[430, 800], [700, 800], [690, 940], [440, 940]]), '#3a2012', { dir: 88, group: 'tab', maxR: 12 });
  return pk(R, 105);
}
export const SHOTS = [
  { id: 'cloister', from: 0, build: cloister, cam: k => [lerp(900, 1300, k), 560, lerp(1.0, 1.25, k)] },
  { id: 'chapel', from: 9.0, build: chapel, cam: k => [960, lerp(600, 760, k), lerp(1.0, 1.35, k)], flames: [[657, 748, .7, 1], [1297, 748, .7, 2]] },
  { id: 'expel', from: 16.8, build: expel, cam: k => [lerp(1100, 800, k), 620, lerp(1.0, 1.15, k)] },
  { id: 'lambert', from: 31.2, build: lambert, cam: k => [lerp(1100, 960, k), 640, lerp(1.0, 1.25, k)] },
  { id: 'bed', from: 38.8, build: bed, cam: k => [lerp(W / 2, 1180, k), lerp(H / 2, 620, k), lerp(1.0, 1.55, k)], flames: [[564, 630, .8, 3]], post: (k) => ({ expo: 1.0 - .05 * k }) },
];
