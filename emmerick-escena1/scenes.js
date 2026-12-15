// Planchas pintadas de la Escena 1 (Visiones Ocultas, ep. 1). Todo se dibuja en código y se repinta con espátula.
import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad } from './common.js';

export const W = 1920, H = 1080;
export const ROOM = { FX: 560, FY: 470, CX: 1210, CY: 600 };

// ---------- Plancha 1: la habitación (plano general) ----------
export function buildRoom() {
  const { FX, FY, CX, CY } = ROOM;
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, 700], [0, 700]]), rad(FX, FY, 20, 1250, [[0, '#d99a52'], [.16, '#8a4c24'], [.45, '#3a2216'], [1, '#0f0d16']]), { dir: -6, fallback: -6, group: 'wall', maxR: 44, detail: 1.6 });
  // ventana de postigos con luz fría de luna
  R.fill(P([[1500, 120], [1720, 120], [1720, 420], [1500, 420]]), lin(0, 120, 0, 420, [[0, '#33456a'], [1, '#1a2036']]), { dir: 90, group: 'win', maxR: 12 });
  R.line(c => { c.moveTo(1610, 120); c.lineTo(1610, 420); c.moveTo(1500, 270); c.lineTo(1720, 270); }, '#120e12', 9, { dir: 'edge', group: 'winbar', maxR: 4 });
  R.fill(P([[0, 700], [W, 700], [W, H], [0, H]]), rad(FX, 760, 30, 1300, [[0, '#5a3418'], [.5, '#241610'], [1, '#0a0910']]), { dir: 2, fallback: 2, group: 'floor', maxR: 40, detail: 1.5 });
  R.fill(P([[430, 640], [700, 640], [716, 668], [414, 668]]), '#6a4122', { dir: 0, group: 'tabtop', maxR: 8 });
  R.fill(P([[440, 668], [704, 668], [696, 900], [452, 900]]), lin(430, 0, 700, 0, [[0, '#3a2012'], [1, '#150d0a']]), { dir: 88, group: 'tab', maxR: 14 });
  R.fill(P([[535, 560], [585, 560], [588, 642], [532, 642]]), lin(530, 0, 590, 0, [[0, '#fff0cc'], [.5, '#f0d49a'], [1, '#b88a52']]), { dir: 88, group: 'candle', maxR: 8 });
  R.fill(EL(560, 556, 28, 7), '#ffe6a8', { dir: 0, group: 'wax', maxR: 5 });
  R.line(c => { c.moveTo(560, 548); c.lineTo(560, 530); }, '#1a0e08', 4, { dir: 'edge', group: 'wick', maxR: 3 });
  R.fill(P([[880, 330], [1960, 330], [1960, 470], [880, 470]]), lin(0, 330, 0, 470, [[0, '#2a1810'], [1, '#150d0b']]), { dir: 0, group: 'head', maxR: 20 });
  R.fill(P([[820, 470], [1960, 470], [1960, 1080], [760, 1080]]), lin(0, 470, 0, 1080, [[0, '#1c1210'], [1, '#0b090c']]), { dir: 6, group: 'bedframe', maxR: 30 });
  R.fill(P([[820, 770], [1700, 740], [1960, 1080], [700, 1080]]), lin(700, 0, 1700, 0, [[0, '#a0764a'], [.35, '#6c5238'], [1, '#2a2020']]), { dir: -4, fallback: -4, group: 'blanket', maxR: 30, detail: 1.4 });
  R.fill(P([[900, 720], [1620, 700], [1700, 760], [820, 780]]), lin(860, 0, 1660, 0, [[0, '#e6cfa0'], [.5, '#b79c78'], [1, '#5a4a40']]), { dir: -3, group: 'sheet', maxR: 14 });
  R.fill(EL(1210, 690, 330, 120, -.02), lin(900, 0, 1500, 0, [[0, '#e9d6ac'], [.55, '#b49c78'], [1, '#4d423c']]), { dir: 0, group: 'pillow', maxR: 22 });
  R.fill(EL(1400, 780, 300, 90, -.1), lin(1100, 0, 1700, 0, [[0, '#8f7656'], [1, '#33282a']]), { dir: -8, group: 'body', maxR: 20 });
  R.fill(c => { c.moveTo(1050, 700); c.bezierCurveTo(1000, 560, 1060, 440, 1210, 430); c.bezierCurveTo(1360, 440, 1420, 560, 1370, 700); c.bezierCurveTo(1300, 730, 1120, 730, 1050, 700); }, lin(1030, 0, 1390, 0, [[0, '#d9c29a'], [.45, '#bfa47c'], [.8, '#6b5646'], [1, '#2e2222']]), { dir: 78, group: 'coif', maxR: 12 });
  R.fill(EL(CX, CY + 10, 92, 128, .04), lin(CX - 100, 0, CX + 100, 0, [[0, '#f4d6b0'], [.5, '#d9ae85'], [1, '#6f5446']]), { dir: 88, group: 'face', maxR: 7, detail: 2 });
  R.tint(P([[CX - 100, CY - 125], [CX + 100, CY - 130], [CX + 90, CY - 70], [CX - 90, CY - 70]]), 'rgba(90,50,40,.35)');
  R.line(c => { c.moveTo(CX - 62, CY - 12); c.quadraticCurveTo(CX - 40, CY - 4, CX - 18, CY - 14); }, '#3a1e16', 5, { dir: 'edge', group: 'eyeL', maxR: 2.5 });
  R.line(c => { c.moveTo(CX + 22, CY - 14); c.quadraticCurveTo(CX + 44, CY - 4, CX + 66, CY - 12); }, '#3a1e16', 5, { dir: 'edge', group: 'eyeR', maxR: 2.5 });
  R.line(c => { c.moveTo(CX - 4, CY - 4); c.quadraticCurveTo(CX - 14, CY + 40, CX - 2, CY + 48); }, '#9a6a52', 5, { dir: 'edge', group: 'nose', maxR: 2.5 });
  R.line(c => { c.moveTo(CX - 28, CY + 84); c.quadraticCurveTo(CX, CY + 94, CX + 26, CY + 84); }, '#8a3d33', 6, { dir: 'edge', group: 'mouth', maxR: 2.5 });
  R.fill(EL(1210, 815, 150, 42, .02), '#e3c39a', { dir: 0, group: 'hands', maxR: 5 });
  for (let k = 0; k < 4; k++) R.fill(EL(1210, 798 + k * 12, 150 - k * 6, 8, k % 2 ? .05 : -.05), lin(0, 780, 0, 850, [[0, '#f8eedb'], [1, '#c4af8c']]), { dir: 0, group: 'band' + k, maxR: 3 });
  R.fill(EL(1215, 812, 8, 6), '#a53a2c', { dir: 0, group: 'mark', maxR: 3 });
  return { st: paintRef(R, { R: [40, 20, 9, 4.5, 2.2], T: 10, seed: 41 }), ref: R };
}

// ---------- Plancha 2: primer plano de Ana Catalina ----------
export const FACE = { X: 1020, Y: 560 };
export function buildFace() {
  const { X, Y } = FACE;
  const R = new Ref(W, H, .9);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(80, 380, 20, 1500, [[0, '#c98a4a'], [.22, '#6e3d1f'], [.55, '#2c1a12'], [1, '#0c0a10']]), { dir: -8, fallback: -8, group: 'bg', maxR: 44, detail: 1.6 });
  // almohada y camisa
  R.fill(EL(X + 40, Y + 330, 760, 260, -.03), lin(X - 600, 0, X + 700, 0, [[0, '#e6c98f'], [.5, '#a98d68'], [1, '#3a2e2c']]), { dir: 2, group: 'pillow', maxR: 24 });
  // velo (toca): cae a ambos lados de la cara
  R.fill(c => { c.moveTo(X - 330, Y + 420); c.bezierCurveTo(X - 400, Y + 40, X - 300, Y - 330, X, Y - 350); c.bezierCurveTo(X + 300, Y - 330, X + 400, Y + 40, X + 340, Y + 430); c.bezierCurveTo(X + 200, Y + 330, X - 200, Y + 330, X - 330, Y + 420); }, lin(X - 380, 0, X + 380, 0, [[0, '#f0dcb4'], [.4, '#cdb088'], [.8, '#7a6048'], [1, '#2c2020']]), { dir: 80, group: 'veil', maxR: 12 });
  // banda de la frente
  R.fill(c => { c.moveTo(X - 215, Y - 150); c.bezierCurveTo(X - 120, Y - 230, X + 120, Y - 230, X + 215, Y - 150); c.lineTo(X + 215, Y - 105); c.bezierCurveTo(X + 120, Y - 175, X - 120, Y - 175, X - 215, Y - 105); c.closePath(); }, lin(0, Y - 220, 0, Y - 100, [[0, '#fbf1da'], [1, '#d6c19a']]), { dir: 0, group: 'band', maxR: 6 });
  // cara
  R.fill(c => { c.moveTo(X - 205, Y - 110); c.bezierCurveTo(X - 215, Y + 130, X - 130, Y + 300, X, Y + 318); c.bezierCurveTo(X + 130, Y + 300, X + 215, Y + 130, X + 205, Y - 110); c.bezierCurveTo(X + 120, Y - 175, X - 120, Y - 175, X - 205, Y - 110); }, lin(X - 210, 0, X + 210, 0, [[0, '#f6d9b4'], [.42, '#e2b88e'], [.8, '#b68a69'], [1, '#6f5042']]), { dir: 88, group: 'face', maxR: 6, detail: 2.2 });
  // mejilla iluminada y sombra del lado derecho
  R.tint(EL(X - 105, Y + 100, 80, 110, .1), 'rgba(255,225,180,.28)');
  R.tint(P([[X - 190, Y + 150], [X + 190, Y + 150], [X + 100, Y + 318], [X - 100, Y + 318]]), 'rgba(110,60,50,.16)');
  // cejas, párpados, pestañas, nariz, boca
  R.line(c => { c.moveTo(X - 150, Y - 62); c.quadraticCurveTo(X - 95, Y - 92, X - 36, Y - 62); }, '#5a3626', 9, { dir: 'edge', group: 'browL', maxR: 3 });
  R.line(c => { c.moveTo(X + 36, Y - 62); c.quadraticCurveTo(X + 95, Y - 92, X + 150, Y - 62); }, '#5a3626', 9, { dir: 'edge', group: 'browR', maxR: 3 });
  R.fill(EL(X - 92, Y - 18, 56, 20), '#d6a982', { dir: 0, group: 'lidL', maxR: 3 });
  R.fill(EL(X + 92, Y - 18, 56, 20), '#c79a76', { dir: 0, group: 'lidR', maxR: 3 });
  R.line(c => { c.moveTo(X - 150, Y - 14); c.quadraticCurveTo(X - 92, Y + 14, X - 34, Y - 14); }, '#3a1f17', 7, { dir: 'edge', group: 'lashL', maxR: 2.4 });
  R.line(c => { c.moveTo(X + 34, Y - 14); c.quadraticCurveTo(X + 92, Y + 14, X + 150, Y - 14); }, '#3a1f17', 7, { dir: 'edge', group: 'lashR', maxR: 2.4 });
  R.line(c => { c.moveTo(X - 8, Y - 12); c.quadraticCurveTo(X - 34, Y + 90, X - 14, Y + 120); c.quadraticCurveTo(X + 8, Y + 136, X + 38, Y + 118); }, '#a8745a', 8, { dir: 'edge', group: 'nose', maxR: 3 });
  R.fill(EL(X + 38, Y + 100, 46, 30, -.3), 'rgba(120,70,52,.35)', { dir: 0, group: 'noseS', maxR: 3 });
  R.fill(c => { c.moveTo(X - 66, Y + 212); c.quadraticCurveTo(X - 20, Y + 196, X, Y + 206); c.quadraticCurveTo(X + 20, Y + 196, X + 66, Y + 212); c.quadraticCurveTo(X, Y + 250, X - 66, Y + 212); }, '#b9604f', { dir: 0, group: 'lips', maxR: 3 });
  R.line(c => { c.moveTo(X - 66, Y + 212); c.quadraticCurveTo(X, Y + 222, X + 66, Y + 212); }, '#7a2f2a', 5, { dir: 'edge', group: 'lipline', maxR: 2 });
  // manos con vendas bajo la barbilla
  R.fill(EL(X, Y + 480, 250, 80, .02), '#e0bf96', { dir: 0, group: 'hands', maxR: 6 });
  for (let k = 0; k < 5; k++) R.fill(EL(X, Y + 448 + k * 18, 240 - k * 8, 11, k % 2 ? .04 : -.04), lin(0, Y + 430, 0, Y + 540, [[0, '#faf1de'], [1, '#c8b290']]), { dir: 0, group: 'wrap' + k, maxR: 3 });
  R.fill(EL(X + 40, Y + 480, 12, 9), '#a8392c', { dir: 0, group: 'mark', maxR: 3 });
  return { st: paintRef(R, { R: [44, 22, 11, 5.5, 2.5], T: 10, seed: 51, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R };
}

// ---------- Plancha 3: Brentano escribiendo ----------
export const MAN = { X: 1230, Y: 330 };
export function buildMan() {
  const R = new Ref(W, H, .8);
  const { X, Y } = MAN;
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(560, 640, 20, 1400, [[0, '#d99850'], [.2, '#7c4623'], [.55, '#2e1c14'], [1, '#0c0a10']]), { dir: -6, fallback: -6, group: 'bg', maxR: 44, detail: 1.6 });
  // borde de la cama, en sombra, a la izquierda
  R.fill(P([[0, 560], [420, 600], [470, H], [0, H]]), lin(0, 560, 420, 1000, [[0, '#7a5a38'], [1, '#2a2020']]), { dir: 8, group: 'bed', maxR: 26 });
  // cuerpo sentado detrás de la mesa: levita oscura
  R.fill(c => { c.moveTo(X - 200, Y + 560); c.bezierCurveTo(X - 250, Y + 330, X - 180, Y + 120, X - 60, Y + 62); c.lineTo(X + 130, Y + 72); c.bezierCurveTo(X + 290, Y + 140, X + 350, Y + 360, X + 320, Y + 560); c.closePath(); }, lin(X - 200, 0, X + 320, 0, [[0, '#4a4a64'], [.5, '#2a2a3c'], [1, '#14121c']]), { dir: 84, group: 'coat', maxR: 18 });
  R.fill(c => { c.moveTo(X - 70, Y + 40); c.lineTo(X + 60, Y + 40); c.lineTo(X + 90, Y + 122); c.lineTo(X - 40, Y + 132); c.closePath(); }, lin(X - 70, 0, X + 90, 0, [[0, '#fff2d8'], [1, '#c8b08a']]), { dir: 70, group: 'cravat', maxR: 6 });
  // cabeza de perfil mirando a la izquierda, hacia la cama
  R.fill(c => { c.moveTo(X + 80, Y - 110); c.bezierCurveTo(X + 120, Y - 40, X + 100, Y + 30, X + 40, Y + 52); c.lineTo(X - 52, Y + 44); c.lineTo(X - 74, Y + 34); c.lineTo(X - 84, Y + 12); c.lineTo(X - 100, Y - 4); c.lineTo(X - 82, Y - 14); c.lineTo(X - 90, Y - 40); c.lineTo(X - 76, Y - 76); c.bezierCurveTo(X - 52, Y - 130, X + 30, Y - 160, X + 80, Y - 110); c.closePath(); }, lin(X - 100, 0, X + 100, 0, [[0, '#f2cfa6'], [.5, '#d6a67e'], [1, '#7a5646']]), { dir: 80, group: 'head', maxR: 5, detail: 2 });
  R.fill(c => { c.moveTo(X - 74, Y - 70); c.bezierCurveTo(X - 40, Y - 190, X + 120, Y - 200, X + 130, Y - 70); c.bezierCurveTo(X + 130, Y - 10, X + 112, Y + 40, X + 80, Y + 60); c.bezierCurveTo(X + 90, Y - 20, X + 40, Y - 100, X - 74, Y - 70); }, lin(0, Y - 200, 0, Y, [[0, '#4a3020'], [1, '#1a110c']]), { dir: 60, group: 'hair', maxR: 6 });
  R.line(c => { c.moveTo(X - 66, Y - 14); c.quadraticCurveTo(X - 46, Y - 20, X - 26, Y - 14); }, '#2e1a12', 5, { dir: 'edge', group: 'eye', maxR: 2.5 });
  R.line(c => { c.moveTo(X - 76, Y - 34); c.quadraticCurveTo(X - 46, Y - 42, X - 16, Y - 32); }, '#3a2216', 6, { dir: 'edge', group: 'brow', maxR: 2.5 });
  R.line(c => { c.moveTo(X - 70, Y + 26); c.lineTo(X - 38, Y + 27); }, '#6a3028', 4, { dir: 'edge', group: 'mouth', maxR: 2 });
  // mesa por delante (tapa el cuerpo)
  R.fill(P([[500, 700], [1700, 690], [1780, 790], [460, 800]]), lin(0, 690, 0, 800, [[0, '#9a6a38'], [1, '#4a2c16']]), { dir: -2, group: 'desk', maxR: 14 });
  R.fill(P([[470, 800], [1770, 790], [1790, 1080], [490, 1080]]), lin(0, 800, 0, 1080, [[0, '#2a1a10'], [1, '#0e0a0c']]), { dir: 88, group: 'deskfront', maxR: 20 });
  // vela sobre la mesa
  R.fill(P([[610, 620], [656, 620], [658, 724], [608, 724]]), lin(606, 0, 660, 0, [[0, '#fff0cc'], [1, '#c8985a']]), { dir: 88, group: 'candle', maxR: 6 });
  R.fill(EL(633, 616, 25, 6), '#ffe6a8', { dir: 0, group: 'wax', maxR: 4 });
  // papel con renglones sobre la mesa
  R.fill(P([[X - 560, 724], [X - 150, 716], [X - 120, 780], [X - 600, 790]]), lin(0, 716, 0, 790, [[0, '#fbf0d2'], [1, '#d4bf94']]), { dir: -3, group: 'paper', maxR: 8 });
  for (let i = 0; i < 4; i++) R.line(c => { c.moveTo(X - 540 + i * 6, 738 + i * 12); c.lineTo(X - 200 + i * 6, 732 + i * 12); }, '#5a4636', 3, { dir: 'edge', group: 'ln' + i, maxR: 1.6 });
  // brazo hasta la mano que escribe
  R.line(c => { c.moveTo(X + 40, Y + 200); c.quadraticCurveTo(X - 120, Y + 330, X - 250, 744); }, '#2a2a3c', 74, { dir: 'edge', group: 'arm', maxR: 14 });
  R.fill(EL(X - 276, 748, 46, 26, .3), '#e6c49c', { dir: 0, group: 'hand', maxR: 4 });
  R.line(c => { c.moveTo(X - 290, 746); c.lineTo(X - 400, 640); }, '#f4ead0', 8, { dir: 'edge', group: 'quill', maxR: 3 });
  return { st: paintRef(R, { R: [44, 22, 11, 5.5, 2.5], T: 10, seed: 61, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R };
}

// ---------- Plancha 4: tarjeta de título (llama + oscuridad) ----------
export function buildTitleCard() {
  const R = new Ref(W, H, .75);
  R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), rad(960, 400, 20, 1300, [[0, '#4a2a16'], [.4, '#20130e'], [1, '#08070c']]), { dir: -4, fallback: -4, group: 'bg', maxR: 44, detail: 1.6 });
  R.fill(P([[936, 860], [984, 860], [988, 1000], [932, 1000]]), lin(930, 0, 990, 0, [[0, '#fff0cc'], [.5, '#f0d49a'], [1, '#b88a52']]), { dir: 88, group: 'candle', maxR: 7 });
  R.fill(EL(960, 858, 28, 7), '#ffe6a8', { dir: 0, group: 'wax', maxR: 4 });
  R.text('VISIONES OCULTAS', 960, 600, '500 150px "Cormorant SC"', lin(0, 480, 0, 620, [[0, '#fff3d6'], [1, '#e2b266']]), { dir: 'edge', fallback: 10, maxR: 7, group: 't' });
  return { st: paintRef(R, { R: [44, 22, 8, 4, 2], T: 10, seed: 71, app: (x, y) => x / W * .85 }), ref: R };
}
