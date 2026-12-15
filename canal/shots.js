import { Ref, P, EL, lin, rad, lerp, W, H, pk, full } from './kit.js';
export const DUR = 14, FINAL_FADE = 0.01;
const gold = lin(0, 100, 0, 700, [[0, '#fff3d6'], [1, '#e2b266']]);
function eye(R, cx, cy, s, g) {
  R.fill(c => { c.moveTo(cx - 270 * s, cy); c.quadraticCurveTo(cx, cy - 190 * s, cx + 270 * s, cy); c.quadraticCurveTo(cx, cy + 190 * s, cx - 270 * s, cy); c.closePath(); }, lin(0, cy - 150 * s, 0, cy + 150 * s, [[0, '#f6e6c0'], [1, '#c89a58']]), { dir: 0, group: g + 'e', maxR: 8 * s + 3 });
  R.line(c => { c.moveTo(cx - 270 * s, cy); c.quadraticCurveTo(cx, cy - 190 * s, cx + 270 * s, cy); c.quadraticCurveTo(cx, cy + 190 * s, cx - 270 * s, cy); c.closePath(); }, '#fff0c0', 14 * s + 3, { dir: 'edge', group: g + 'o', maxR: 4 });
  R.fill(EL(cx, cy, 100 * s, 100 * s), rad(cx, cy, 5, 100 * s, [[0, '#7a4a20'], [1, '#2a1408']]), { dir: 0, group: g + 'i', maxR: 6 * s + 2 });
  R.fill(EL(cx, cy, 42 * s, 42 * s), '#0a0608', { dir: 0, group: g + 'p', maxR: 4 * s + 2 });
  R.fill(EL(cx - 30 * s, cy - 32 * s, 14 * s, 14 * s), '#fff6d8', { dir: 0, group: g + 'h', maxR: 3 });
  for (let i = 0; i < 9; i++) { const a = -Math.PI + (i + 1) * Math.PI / 10; R.line(c => { c.moveTo(cx + Math.cos(a) * 250 * s, cy - 40 * s + Math.sin(a) * 235 * s); c.lineTo(cx + Math.cos(a) * 340 * s, cy - 40 * s + Math.sin(a) * 320 * s); }, '#e8c070', 11 * s + 3, { dir: 'edge', group: g + 'r' + i, maxR: 3 }); }
}
function logo() {
  const R = new Ref(W, H, .75);
  full(R, rad(960, 480, 20, 900, [[0, '#6a3c1c'], [.4, '#2a1810'], [1, '#07050a']]), { dir: -6 });
  eye(R, 960, 400, 1.0, 'L');
  R.text('VISIONES', 960, 700, '700 135px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 7, group: 'l1' });
  R.text('OCULTAS', 960, 840, '700 135px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 7, group: 'l2' });
  return pk(R, 801);
}
function banner() {
  const R = new Ref(W, H, .75);
  full(R, rad(640, 540, 20, 1500, [[0, '#7a4824'], [.35, '#2c1a10'], [1, '#07050a']]), { dir: -6 });
  R.fill(P([[560, 0], [720, 0], [1100, 1080], [180, 1080]]), 'rgba(255,225,150,.06)', { dir: 90, group: 'b1', maxR: 30 });
  eye(R, 560, 540, .46, 'B');
  R.text('VISIONES OCULTAS', 1160, 545, '700 74px "Cormorant SC"', gold, { dir: 'edge', fallback: 10, maxR: 5, group: 'bt' });
  R.text('Las visiones de Ana Catalina Emmerick', 1160, 610, 'italic 700 42px "Cormorant Garamond"', '#fff0c0', { dir: 'edge', fallback: 10, maxR: 3, group: 'bs' });
  return pk(R, 802);
}
export const SHOTS = [
  { id: 'logo', from: 0, build: logo, cam: k => [960, 540, 1.0] },
  { id: 'banner', from: 6, build: banner, cam: k => [960, 540, 1.0] },
];
