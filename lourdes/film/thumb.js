import { W, H, C, card, ell, glow, hash } from './lib.js';
import { fig } from './puppets.js';
import * as S from './scenery.js';
import * as L from './lscenery.js';
const big = (c, s, x, y, size, fill, al = 'left', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px 'Lilita One'`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = '#140E0C'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore(); };
export function thumb(c, v) {
  S.night(c, 3, '#120E28', '#3A2A5A');
  for (let i = 0; i < 18; i++) card(c, ell(60 + hash(i * 3) * 1800, 40 + hash(i * 7) * 500, 3 + hash(i) * 3, 3 + hash(i) * 3), '#F6E7B2', { sh: 0, rim: 0 });
  L.grotto(c, 1330, 1120, 1.15, 1); L.niche(c, 1330 + 320 * 1.15, 1120 - 400 * 1.15, 1);
  L.lady(c, 1330 + 320 * 1.15, 1120 - 330 * 1.15, .85, 1.2, 1);
  fig(c, 1240, 1230, 1.6, L.BERN, { aL: .9, aR: .9, eyes: 'up', t: 0, tilt: -.05 });
  big(c, 'LOURDES', 70, 160, 200, '#F6E7C0');
  if (v === 1) { big(c, '¿QUÉ VIO', 80, 470, 190, '#FFD24A'); big(c, 'BERNADETTE?', 80, 690, 190, '#FFD24A'); big(c, 'LA SEÑORA DE BLANCO', 80, 900, 90, '#FFFFFF'); }
  else { big(c, '7.000 CURACIONES', 80, 470, 130, '#FFD24A'); big(c, 'SOLO 70', 80, 680, 220, '#FF5A4A'); big(c, 'RECONOCIDAS', 80, 890, 130, '#FFFFFF'); }
}
