// Viñetas de Baba Vanga: una por momento del guion. at = línea de voz, off = segundos dentro de esa línea
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, place, yearTag, slip, bubble, stamp, burst, seg, ss, eio, pop, lerp, hash, twos, clamp, pin, hills } from './lib.js';
import { fig, talk, PRIEST, CARD, WOMAN, PEASANT, SOLDIER, ANGEL } from './puppets.js';
import * as S from './scenery.js';
import * as J from './jscenery.js';
import { JOAN, JOAN_GIRL, KING, ENGLISH, FRENCH, BISHOP, ARCH } from './jscenery.js';

const sw = (u, f = 1.2, a = .12) => Math.sin(twos(u) * f) * a;
const darken = (c, a) => { c.fillStyle = `rgba(18,14,20,${a})`; c.fillRect(0, 0, W, H); };
const BURG = { ...ENGLISH, robe: '#6A3A6A', robeL: '#82507F' };
const field = c => { S.sunsky(c, '#B9D6DA', '#F0E2BC'); hills(c, 720, 70, '#A9BC90', 3); hills(c, 880, 40, '#86A06E', 8, { wl: 500 }); };
const ground = (c, col = '#8E7A5A', y = 900) => card(c, rect(-20, y, W + 40, H), col, { sh: 8 });
// estandarte en la mano de Juana (x,y = pies; s = escala de la figura)
const withBanner = (c, x, y, s, u, bs = .75) => J.banner(c, x + 140 * s, y - 132 * s - 300 * bs, bs, u);
const sheepRow = (c, u) => { for (let i = 0; i < 3; i++) J.sheep(c, 300 + i * 190, 960 + (i % 2) * 24, 1 + .1 * i); };
const army = (c, u, n, x0, spec, y = 1010, sc = .55) => { for (let i = 0; i < n; i++) fig(c, x0 + i * 150 - (i % 2) * 40, y + (i % 2) * 20, sc, { ...spec, dir: 1 }, { aR: .3 + sw(u + i, 3, .2), aL: .1, step: sw(u + i, 4, .6) }); };

import * as B from './bscenery.js';
import { VANGA, VANGA_Y, GHOST } from './bscenery.js';
import { DOC, POPE, KID, WOMAN as WM } from './puppets.js';

const wm = (c, x, y, s, col, p = {}) => fig(c, x, y, s, { kind: 'woman', robe: col, robeL: col, hair: '#4A3020', scarf: '#E8DCC0' }, { aL: .2, aR: .2, eyes: 'open', ...p });
const house1 = (c, x = 200) => { S.house(c, x, 900, 340, 250, '#D8C8A0', C.brick, 0); };
const blind = (c, x, y, s, p = {}) => fig(c, x, y, s, VANGA, { aL: .2, aR: .3, eyes: 'closed', ...p });

export const SHOTS = [
  { at: 'q0_1', part: 1, push: [960, 560], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); blind(c, 800, 1070, 1.4, { halo: .6, t: u }); B.orbs(c, 800, 520, u, 4);
    stamp(c, 'AÑO 2027', 1400, 330, u - .4, { size: 110, rot: .04 }); slip(c, 'según cuentan…', 1400, 520, u - 2.6, { size: 52, rot: -.02 });
  } },
  { at: 'q1_1', push: [960, 600], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); B.phone(c, 960, 800, 1.5);
    stamp(c, 'LO QUE CIRCULA POR INTERNET', 960, 190, u - .3, { size: 64, rot: -.02 });
  } },
  { at: 'q1_1', off: 3.4, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); const a = ss(seg(u, .4, 1.6)); glow(c, 960, 560, 700, 'rgba(160,255,200,.45)', a);
    fig(c, 960, 1060, 1.4, DOC('#3E4652', {}), { aL: 1.2, aR: 1.2, eyes: 'wide', t: u });
    stamp(c, 'ENFERMEDAD MISTERIOSA', 560, 220, u - .4, { size: 62, rot: -.03 }); slip(c, 'poderes sobrehumanos', 1450, 400, u - 2.0, { size: 50, rot: .03 });
  } },
  { at: 'q1_1', off: 8.4, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); B.star(c, 520, 500, 130); J.coins(c, 1400, 900, 1.2, 14);
    stamp(c, 'CAMBIO EN RUSIA', 520, 200, u - .3, { size: 60, rot: -.03 }); stamp(c, 'CRISIS Y ORO', 1400, 200, u - 1.8, { size: 60, rot: .03 });
  } },
  { at: 'q1_2', push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.calendar(c, 520, 470, '1996', C.red); blind(c, 1350, 1040, 1.4, { halo: .5, dir: -1 });
    stamp(c, 'AHORA, EL DETALLE', 960, 190, u - .3, { size: 68, rot: -.03 }); slip(c, 'murió en 1996', 520, 760, u - 2.2, { size: 46, rot: .02 });
  } },
  { at: 'q1_2', off: 5.0, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 860, 900, '#6A4A30'); J.scroll(c, 960, 640, 0, 1.0, 0);
    stamp(c, 'NO DEJÓ NADA ESCRITO', 960, 190, u - .4, { size: 66, rot: -.03 }); for (let i = 0; i < 3; i++) { const k = (u * .8 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * Math.PI); txt(c, '¿?', 560 + i * 400, 560 - k * 120, { font: `84px 'Lilita One'`, col: '#2B2219' }); c.restore(); }
  } },
  { at: 'q1_2', off: 8.6, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); B.ground(c, '#8E7A5A', 930); for (let i = 0; i < 4; i++) fig(c, 340 + i * 420, 1040, .95, i % 2 ? WM : { ...PEASANT(), dir: 1 }, { aL: .3, aR: 1.0, eyes: 'open' });
    bubble(c, 'Dijo A', 360, 300, 360, 700, u - .3, { size: 46 }); bubble(c, 'Dijo B', 1200, 260, 1200, 700, u - 1.3, { size: 46 }); bubble(c, 'Dijo C', 1700, 340, 1560, 740, u - 2.3, { size: 46 });
    slip(c, 'cada versión dice una cosa distinta', 960, 170, u - .2, { size: 50, rot: -.02 });
  } },
  { at: 'q1_2', off: 12.0, push: [960, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .1); blind(c, 960, 1040, 1.45, { t: u }); stamp(c, 'SIN PRUEBAS', 960, 220, u - .4, { size: 100, rot: -.04 });
  } },
  { at: 'q2_1', part: 1, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); blind(c, 960, 1050, 1.5, { halo: .8, t: u }); B.orbs(c, 960, 520, u, 3);
    stamp(c, '¿VERDAD O LEYENDA?', 960, 190, u - .3, { size: 90, rot: -.03 });
  } },
];
