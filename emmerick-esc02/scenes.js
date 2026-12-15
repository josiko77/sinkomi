// Escena 2 · Una niña que veía cosas — planchas pintadas (amanecer en Westfalia)
import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad, hash } from './common.js';
export const W = 1920, H = 1080;
const hills = (R, y0, cols, grp, amp = 40) => {
  R.fill(c => { c.moveTo(0, y0); for (let x = 0; x <= W; x += 120) c.lineTo(x, y0 - amp * Math.sin(x / 260 + y0) - amp * .4 * Math.sin(x / 90)); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); }, lin(0, y0 - amp, 0, y0 + 200, cols), { dir: 4, fallback: 4, group: grp, maxR: 36, detail: 1.5 });
};

// ---- Plancha A: la granja al amanecer
export function buildFarm() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, 640], [0, 640]]), lin(0, 0, 0, 640, [[0, '#7fa0c8'], [.45, '#f3c9a0'], [1, '#fbe3b8']]), { dir: 2, fallback: 2, group: 'sky', maxR: 48, detail: 1.4 });
  R.fill(EL(1500, 470, 120, 120), 'rgba(255,238,190,.95)', { dir: 0, group: 'sun', maxR: 16 });
  hills(R, 560, [[0, '#7c9ba0'], [1, '#9fb6a0']], 'far', 30);
  hills(R, 640, [[0, '#6f8f58'], [1, '#8da760']], 'mid', 36);
  R.fill(P([[0, 600], [W, 590], [W, 700], [0, 710]]), 'rgba(250,232,205,.55)', { dir: 0, group: 'mist', maxR: 30 });
  hills(R, 760, [[0, '#587a3c'], [.6, '#6f8f44'], [1, '#3e5a2c']], 'near', 26);
  // campo con surcos
  for (let i = 0; i < 9; i++) R.line(c => { c.moveTo(-40, 800 + i * 34); c.lineTo(W + 40, 780 + i * 36); }, i % 2 ? '#4a6a30' : '#7a9448', 14, { dir: 'edge', group: 'furrow' + i, maxR: 10 });
  // granja humilde: muro encalado, tejado de paja, puerta, ventana encendida
  R.fill(P([[330, 600], [800, 590], [804, 720], [326, 730]]), lin(330, 0, 800, 0, [[0, '#f4e6c8'], [1, '#d8c29a']]), { dir: 0, group: 'wall', maxR: 12 });
  R.fill(P([[290, 604], [570, 450], [850, 596], [800, 612], [570, 500], [340, 620]]), lin(0, 450, 0, 620, [[0, '#c8a05a'], [1, '#6a4c26']]), { dir: 20, group: 'thatch', maxR: 12 });
  R.fill(P([[290, 606], [570, 452], [850, 598], [820, 630], [570, 520], [320, 640]]), lin(0, 450, 0, 640, [[0, '#d7ae6a'], [1, '#7a5630']]), { dir: 24, group: 'thatch2', maxR: 10 });
  R.fill(P([[500, 640], [560, 640], [560, 724], [500, 726]]), '#4a2e1a', { dir: 88, group: 'door', maxR: 8 });
  R.fill(P([[640, 628], [700, 626], [702, 676], [640, 678]]), '#ffcf70', { dir: 0, group: 'win', maxR: 6 });
  R.line(c => { c.moveTo(670, 626); c.lineTo(670, 678); c.moveTo(640, 652); c.lineTo(702, 652); }, '#5a3a20', 5, { dir: 'edge', group: 'winbar', maxR: 3 });
  // vigas de madera
  for (const x of [350, 780]) R.line(c => { c.moveTo(x, 604); c.lineTo(x, 726); }, '#5a3a20', 8, { dir: 'edge', group: 'beam' + x, maxR: 4 });
  // árbol, valla, vacas
  R.fill(P([[1360, 700], [1392, 700], [1396, 540], [1356, 540]]), '#4a3220', { dir: 88, group: 'trunk', maxR: 8 });
  R.fill(EL(1376, 480, 170, 120), lin(0, 380, 0, 600, [[0, '#8fae52'], [1, '#4a6a30']]), { dir: 10, group: 'crown', maxR: 14 });
  for (let i = 0; i < 9; i++) R.line(c => { c.moveTo(900 + i * 54, 748); c.lineTo(900 + i * 54, 690); }, '#6a4a2a', 7, { dir: 'edge', group: 'post' + i, maxR: 3 });
  R.line(c => { c.moveTo(890, 706); c.lineTo(1340, 704); c.moveTo(890, 728); c.lineTo(1340, 728); }, '#7a5a34', 6, { dir: 'edge', group: 'rail', maxR: 3 });
  for (const [x, y, s] of [[1120, 820, 1], [1260, 850, .8]]) { R.fill(EL(x, y, 70 * s, 34 * s), '#6a4a34', { dir: 0, group: 'cow' + x, maxR: 6 }); R.fill(EL(x - 62 * s, y - 14 * s, 26 * s, 22 * s), '#6a4a34', { dir: 0, group: 'cowh' + x, maxR: 4 }); }
  return { st: paintRef(R, { R: [44, 22, 10, 5, 2.4], T: 10, seed: 81 }), ref: R };
}

// ---- Plancha B: la niña reza sola en el prado, luz suave alrededor
export const GIRL = { X: 1160, Y: 700 };
export function buildGirl() {
  const R = new Ref(W, H, .8), { X, Y } = GIRL;
  R.fill(P([[0, 0], [W, 0], [W, 620], [0, 620]]), rad(X, Y - 220, 20, 1300, [[0, '#fff0c8'], [.25, '#f6d29c'], [.6, '#a7b4c4'], [1, '#6c86ac']]), { dir: 2, fallback: 2, group: 'sky', maxR: 48, detail: 1.4 });
  hills(R, 560, [[0, '#86a2a4'], [1, '#a3b8a0']], 'far', 28);
  hills(R, 640, [[0, '#6f9058'], [1, '#8aa65c']], 'mid', 34);
  R.fill(P([[0, 600], [W, 596], [W, 700], [0, 704]]), 'rgba(250,236,210,.5)', { dir: 0, group: 'mist', maxR: 30 });
  R.fill(P([[0, 700], [W, 700], [W, H], [0, H]]), lin(0, 700, 0, H, [[0, '#7a9a4a'], [.5, '#587a3a'], [1, '#2e4a24']]), { dir: 2, fallback: 2, group: 'grass', maxR: 34, detail: 1.6 });
  // flores silvestres
  const cols = ['#f4e8a0', '#e86a5a', '#fff', '#c88ad0'];
  for (let i = 0; i < 70; i++) R.fill(EL(60 + hash(i * 2.3) * 1800, 760 + hash(i * 5.1) * 280, 8 + hash(i) * 8, 7), cols[i % 4], { dir: 0, group: 'fl' + i, maxR: 4 });
  // la niña: vestido pardo, delantal claro, pelo rubio, descalza, manos juntas
  R.fill(c => { c.moveTo(X - 120, Y + 150); c.bezierCurveTo(X - 130, Y + 20, X - 70, Y - 70, X, Y - 80); c.bezierCurveTo(X + 70, Y - 70, X + 130, Y + 20, X + 120, Y + 150); c.closePath(); }, lin(X - 120, 0, X + 120, 0, [[0, '#9a6a44'], [.5, '#7a4c2c'], [1, '#4a2e1c']]), { dir: 86, group: 'dress', maxR: 12 });
  R.fill(P([[X - 60, Y - 30], [X + 60, Y - 30], [X + 78, Y + 140], [X - 78, Y + 140]]), lin(0, Y - 30, 0, Y + 140, [[0, '#f6ecd4'], [1, '#c8b898']]), { dir: 88, group: 'apron', maxR: 8 });
  R.fill(EL(X, Y - 130, 58, 66), lin(X - 60, 0, X + 60, 0, [[0, '#f6d9b6'], [1, '#c89a76']]), { dir: 88, group: 'head', maxR: 5, detail: 2 });
  R.fill(c => { c.moveTo(X - 62, Y - 120); c.bezierCurveTo(X - 70, Y - 210, X + 70, Y - 210, X + 62, Y - 120); c.bezierCurveTo(X + 50, Y - 160, X - 50, Y - 160, X - 62, Y - 120); }, lin(0, Y - 210, 0, Y - 110, [[0, '#f0d078'], [1, '#c8a048']]), { dir: 80, group: 'hair', maxR: 6 });
  R.line(c => { c.moveTo(X - 32, Y - 126); c.quadraticCurveTo(X - 20, Y - 120, X - 8, Y - 126); c.moveTo(X + 8, Y - 126); c.quadraticCurveTo(X + 20, Y - 120, X + 32, Y - 126); }, '#4a2a1c', 4, { dir: 'edge', group: 'eyes', maxR: 2 });
  R.line(c => { c.moveTo(X - 14, Y - 96); c.quadraticCurveTo(X, Y - 90, X + 14, Y - 96); }, '#a04a40', 4, { dir: 'edge', group: 'mouth', maxR: 2 });
  R.fill(EL(X, Y - 20, 34, 30), '#f2cfa6', { dir: 0, group: 'hands', maxR: 4 });
  R.fill(EL(X - 40, Y + 160, 30, 12), '#e8c298', { dir: 0, group: 'footL', maxR: 3 }); R.fill(EL(X + 40, Y + 160, 30, 12), '#e8c298', { dir: 0, group: 'footR', maxR: 3 });
  return { st: paintRef(R, { R: [44, 22, 10, 5, 2.2], T: 10, seed: 82, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R };
}

// ---- Plancha C: el convento lejano al atardecer; la niña lo mira desde el camino
export const CONV = { X: 1380, Y: 520 };
export function buildConvent() {
  const R = new Ref(W, H, .75), { X, Y } = CONV;
  R.fill(P([[0, 0], [W, 0], [W, 640], [0, 640]]), lin(0, 0, 0, 640, [[0, '#4a5c8c'], [.4, '#d88a58'], [1, '#f6c47c']]), { dir: 2, fallback: 2, group: 'sky', maxR: 48, detail: 1.4 });
  R.fill(EL(X - 40, 560, 160, 120), 'rgba(255,225,160,.9)', { dir: 0, group: 'sun', maxR: 16 });
  hills(R, 600, [[0, '#6a6a88'], [1, '#8a7a8a']], 'far', 30);
  // colina con el convento: muro de piedra, iglesia con torre y cúpula, ventanas encendidas
  R.fill(c => { c.moveTo(X - 560, 700); c.bezierCurveTo(X - 360, 560, X + 200, 540, X + 560, 700); c.lineTo(X + 560, H); c.lineTo(X - 560, H); c.closePath(); }, lin(0, 540, 0, 760, [[0, '#6a5a50'], [1, '#3a3028']]), { dir: -6, group: 'hill', maxR: 30 });
  R.fill(P([[X - 230, 600], [X + 240, 596], [X + 240, 650], [X - 230, 654]]), lin(0, 596, 0, 654, [[0, '#d8bc90'], [1, '#a88a64']]), { dir: 0, group: 'conv', maxR: 10 });
  R.fill(P([[X + 120, 500], [X + 200, 500], [X + 204, 600], [X + 116, 600]]), lin(X + 116, 0, X + 204, 0, [[0, '#e6cba0'], [1, '#a88a64']]), { dir: 88, group: 'tower', maxR: 8 });
  R.fill(P([[X + 108, 502], [X + 160, 440], [X + 212, 502]]), '#5a3a2c', { dir: 60, group: 'spire', maxR: 8 });
  R.fill(P([[X - 40, 560], [X + 60, 560], [X + 62, 604], [X - 42, 606]]), '#e0c498', { dir: 0, group: 'chapel', maxR: 8 });
  R.fill(P([[X - 50, 560], [X + 10, 520], [X + 70, 560]]), '#5a3a2c', { dir: 40, group: 'chroof', maxR: 8 });
  for (const wx of [-180, -110, 160]) R.fill(P([[X + wx, 616], [X + wx + 24, 616], [X + wx + 24, 640], [X + wx, 640]]), '#ffcf70', { dir: 0, group: 'cw' + wx, maxR: 4 });
  R.fill(P([[0, 800], [W, 790], [W, H], [0, H]]), lin(0, 790, 0, H, [[0, '#5a6a38'], [1, '#26341c']]), { dir: 2, fallback: 2, group: 'ground', maxR: 34, detail: 1.5 });
  // camino de tierra que sube al convento
  R.fill(c => { c.moveTo(560, H); c.bezierCurveTo(700, 900, 1100, 760, X - 40, 650); c.lineTo(X + 40, 652); c.bezierCurveTo(1200, 790, 900, 920, 980, H); c.closePath(); }, lin(0, 650, 0, H, [[0, '#d8b88a'], [1, '#8a6a44']]), { dir: -30, group: 'path', maxR: 14 });
  // la niña de espaldas, en sombra, mirando el convento
  const gx = 700, gy = 880;
  R.fill(c => { c.moveTo(gx - 70, gy + 140); c.bezierCurveTo(gx - 76, gy + 20, gx - 40, gy - 60, gx, gy - 66); c.bezierCurveTo(gx + 40, gy - 60, gx + 76, gy + 20, gx + 70, gy + 140); c.closePath(); }, lin(gx - 70, 0, gx + 70, 0, [[0, '#6a442c'], [1, '#2e1c14']]), { dir: 86, group: 'gdress', maxR: 10 });
  R.fill(EL(gx, gy - 102, 36, 40), '#3a2a22', { dir: 0, group: 'ghead', maxR: 5 });
  R.fill(c => { c.moveTo(gx - 38, gy - 96); c.bezierCurveTo(gx - 46, gy - 160, gx + 46, gy - 160, gx + 38, gy - 96); c.bezierCurveTo(gx + 30, gy - 120, gx - 30, gy - 120, gx - 38, gy - 96); }, '#c8a048', { dir: 80, group: 'ghair', maxR: 5 });
  return { st: paintRef(R, { R: [44, 22, 10, 5, 2.4], T: 10, seed: 83, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R };
}
