import { Ref, P, EL, lin, rad, lerp, W, H, pk, full } from './kit.js';
export const DUR = 14, FINAL_FADE = 0.01;
function thumb(withText = true) {
  const R = new Ref(W, H, .75);
  full(R, rad(1380, 380, 20, 1500, [[0, '#ffe9a8'], [.18, '#e0a050'], [.45, '#5a3220'], [1, '#07050a']]), { dir: -6 });
  // haz de luz dorada desde arriba
  R.fill(P([[1250, 0], [1550, 0], [1900, 1080], [900, 1080]]), 'rgba(255,225,150,.18)', { dir: 90, group: 'beam', maxR: 30 });
  R.fill(P([[1330, 0], [1470, 0], [1620, 1080], [1180, 1080]]), 'rgba(255,240,190,.16)', { dir: 90, group: 'beam2', maxR: 24 });
  // almohada, toca y cara grandes
  R.fill(EL(1400, 800, 560, 190, -.02), lin(900, 0, 1900, 0, [[0, '#f2e2b8'], [.55, '#c4aa80'], [1, '#4d423c']]), { dir: 0, group: 'pillow', maxR: 28 });
  R.fill(c => { c.moveTo(1090, 800); c.bezierCurveTo(1010, 560, 1100, 260, 1400, 240); c.bezierCurveTo(1700, 260, 1790, 560, 1710, 800); c.bezierCurveTo(1600, 860, 1200, 860, 1090, 800); }, lin(1060, 0, 1740, 0, [[0, '#e6d2a8'], [.5, '#cdb48a'], [1, '#3a2c28']]), { dir: 78, group: 'coif', maxR: 16 });
  R.fill(EL(1400, 560, 215, 290, .03), lin(1190, 0, 1610, 0, [[0, '#fbe2bc'], [.5, '#ecc79c'], [1, '#8a6454']]), { dir: 88, group: 'face', maxR: 9, detail: 2 });
  R.line(c => { c.moveTo(1270, 520); c.quadraticCurveTo(1320, 546, 1370, 518); c.moveTo(1440, 518); c.quadraticCurveTo(1490, 546, 1540, 520); }, '#3a1e16', 9, { dir: 'edge', group: 'eyes', maxR: 3 });
  R.line(c => { c.moveTo(1340, 690); c.quadraticCurveTo(1400, 712, 1460, 690); }, '#8a3d33', 10, { dir: 'edge', group: 'mouth', maxR: 3 });
  R.line(c => { c.moveTo(1400, 540); c.quadraticCurveTo(1388, 600, 1410, 620); }, '#b88a6c', 7, { dir: 'edge', group: 'nose', maxR: 3 });
  // manos vendadas
  R.fill(EL(1250, 960, 190, 70, -.12), '#f2ead8', { dir: 0, group: 'h1', maxR: 10 }); R.fill(EL(1560, 960, 190, 70, .12), '#f2ead8', { dir: 0, group: 'h2', maxR: 10 });
  if (withText) {
  // texto
  const gold = lin(0, 100, 0, 600, [[0, '#fff3d6'], [1, '#e2b266']]);
  R.text('ANA', 440, 270, '700 240px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 9, group: 'ta' });
  R.text('CATALINA', 440, 430, '700 140px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 8, group: 'tb' });
  R.text('EMMERICK', 440, 580, '700 134px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 8, group: 'tc' });
  R.text('LO VIO TODO', 440, 770, '700 110px "Cormorant SC"', '#ffffff', { dir: 'edge', fallback: 10, maxR: 6, group: 'td' });
  R.text('VISIONES OCULTAS', 440, 910, 'italic 600 64px "Cormorant Garamond"', '#f0d890', { dir: 'edge', fallback: 10, maxR: 5, group: 'te' });
  }
  return pk(R, 777);
}
export const SHOTS = [{ id: 'thumb', from: 0, build: () => thumb(true), cam: k => [960, 540, 1.0] }, { id: 'face', from: 6, build: () => thumb(false), cam: k => [960, 540, 1.0] }];
