import { W, H, C, card, ell, glow } from './lib.js';
import { fig } from './puppets.js';
import * as S from './scenery.js';
import * as J from './jscenery.js';
const big = (c, s, x, y, size, fill, al = 'left', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px 'Lilita One'`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = '#140E0C'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore(); };
export function thumb(c, v) {
  S.sunsky(c, '#8E98A4', '#E6D6B0'); glow(c, 1380, 430, 900, 'rgba(255,230,160,.6)'); J.fire(c, 1380, 1120, 0, 1.4, .9);
  fig(c, 1330, 1230, 1.95, J.JOAN, { aL: .2, aR: .5, eyes: 'up', halo: .9, t: 0 }); J.banner(c, 1330 + 270, 1230 - 258 - 300 * 1.0, 1.0, 0);
  big(c, 'JUANA DE ARCO', 70, 170, 175, '#F6E7C0');
  if (v === 1) { big(c, 'OÍA VOCES', 80, 560, 170, '#FFD24A'); big(c, 'Y SALVÓ FRANCIA', 80, 770, 130, '#FFFFFF'); }
  else { big(c, '¿LOCA', 80, 560, 190, '#FFD24A'); big(c, 'O SANTA?', 80, 780, 190, '#FFD24A'); }
}
