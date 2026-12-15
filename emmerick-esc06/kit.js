import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad, lerp } from './common.js';
import { person } from './figs.js';
export { Ref, P, EL, lin, rad, lerp, person };
export const W = 1920, H = 1080;
export const pk = (R, seed) => ({ st: paintRef(R, { R: [44, 22, 10, 5, 2.4], T: 10, seed, app: (x, y) => x / W * .7 + y / H * .05 }), ref: R });
export const NUN = { dress: '#26222c', dressLit: '#4a4458', cap: '#f6efe0', veilDown: true, eyes: 'open' };
export const ANA = { ...NUN, cap: '#e8e0d0', skinLit: '#f0e2d0', skinDark: '#b8a89a' };
export const full = (R, fill, o = {}) => R.fill(P([[0, 0], [W, 0], [W, H], [0, H]]), fill, { dir: 2, fallback: 2, group: 'bg', maxR: 44, detail: 1.5, ...o });
export const floor = (R, y, a, b) => R.fill(P([[0, y], [W, y], [W, H], [0, H]]), lin(0, y, 0, H, [[0, a], [1, b]]), { dir: 0, group: 'floor', maxR: 30 });
export const box = (R, x, y, w, h, fill, g, o = {}) => R.fill(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), fill, { dir: 88, group: g, maxR: 10, ...o });
export const candle = (R, x, y, g) => box(R, x, y, 36, 140, lin(x, 0, x + 36, 0, [[0, '#fff0cc'], [1, '#c8985a']]), g, { maxR: 5 });
// cama con Ana: hands -> manos vendadas
export function bed(hands) {
  const R = new Ref(W, H, .75);
  full(R, rad(540, 420, 20, 1400, [[0, '#d99850'], [.2, '#7c4623'], [.55, '#2e1c14'], [1, '#0c0a10']]), { dir: -6, fallback: -6 });
  box(R, 820, 330, 1140, 140, '#1c1210', 'head', { dir: 0, maxR: 20 });
  R.fill(P([[760, 470], [1960, 470], [1960, 1080], [700, 1080]]), lin(0, 470, 0, 1080, [[0, '#1c1210'], [1, '#0b090c']]), { dir: 6, group: 'frame', maxR: 30 });
  R.fill(P([[800, 770], [1700, 740], [1960, 1080], [700, 1080]]), lin(700, 0, 1700, 0, [[0, '#a0764a'], [.4, '#6c5238'], [1, '#2a2020']]), { dir: -4, group: 'blanket', maxR: 30 });
  R.fill(EL(1210, 690, 330, 120, -.02), lin(900, 0, 1500, 0, [[0, '#e9d6ac'], [.55, '#b49c78'], [1, '#4d423c']]), { dir: 0, group: 'pillow', maxR: 22 });
  R.fill(c => { c.moveTo(1050, 700); c.bezierCurveTo(1000, 560, 1060, 440, 1210, 430); c.bezierCurveTo(1360, 440, 1420, 560, 1370, 700); c.bezierCurveTo(1300, 730, 1120, 730, 1050, 700); }, lin(1030, 0, 1390, 0, [[0, '#d9c29a'], [.5, '#bfa47c'], [1, '#2e2222']]), { dir: 78, group: 'coif', maxR: 12 });
  R.fill(EL(1210, 610, 92, 128, .04), lin(1110, 0, 1310, 0, [[0, '#f4d6b0'], [.5, '#d9ae85'], [1, '#6f5446']]), { dir: 88, group: 'face', maxR: 7, detail: 2 });
  R.line(c => { c.moveTo(1148, 588); c.quadraticCurveTo(1170, 596, 1192, 586); c.moveTo(1232, 586); c.quadraticCurveTo(1254, 596, 1276, 588); }, '#3a1e16', 5, { dir: 'edge', group: 'eyes', maxR: 2.5 });
  R.line(c => { c.moveTo(1182, 684); c.quadraticCurveTo(1210, 692, 1238, 684); }, '#8a3d33', 6, { dir: 'edge', group: 'mouth', maxR: 2.5 });
  if (hands) {
    R.fill(EL(1130, 850, 120, 54, -.1), '#f2ead8', { dir: 0, group: 'hand1', maxR: 8 }); R.fill(EL(1290, 850, 120, 54, .1), '#f2ead8', { dir: 0, group: 'hand2', maxR: 8 });
    R.fill(EL(1130, 850, 24, 18), '#9a2a2a', { dir: 0, group: 'st1', maxR: 4 }); R.fill(EL(1290, 850, 24, 18), '#9a2a2a', { dir: 0, group: 'st2', maxR: 4 });
    R.fill(P([[1198, 760], [1222, 760], [1222, 800], [1198, 800]]), '#e8dcc0', { dir: 0, group: 'cx', maxR: 3 });
  }
  candle(R, 540, 650, 'candle'); box(R, 430, 800, 270, 140, '#3a2012', 'tab', { maxR: 12 });
  return pk(R, 105);
}
export const bedShot = (from, hands, k0 = 1.0, k1 = 1.5, extra = {}) => ({ id: 'bed' + from, from, build: () => bed(hands), cam: k => [lerp(960, 1180, k), lerp(540, 620, k), lerp(k0, k1, k)], flames: [[558, 640, .8, 3]], ...extra });
