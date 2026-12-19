import { W, H, C, card, ell, glow, hash } from './lib.js';
import { fig } from './puppets.js';
import * as S from './scenery.js';
import * as B from './bscenery.js';
const big = (c, s, x, y, size, fill, al = 'left', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px 'Lilita One'`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = '#140E0C'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore(); };
export function thumb(c, v) {
  S.night(c, 3, '#120E28', '#3A2A5A');
  glow(c, 1450, 520, 1000, 'rgba(255,225,150,.55)'); glow(c, 1450, 520, 520, 'rgba(255,245,210,.55)');
  for (let i = 0; i < 14; i++) card(c, ell(80 + hash(i * 3) * 1000, 700 + hash(i * 7) * 300, 3 + hash(i) * 4, 3 + hash(i) * 4), '#F6E7B2', { sh: 0, rim: 0 });
  B.orbs(c, 1450, 480, 1.2, 6);
  fig(c, 1450, 1330, 2.5, B.VANGA, { aL: .2, aR: .3, eyes: 'closed', halo: .55, t: 0 });
  big(c, '5079', 1560, 930, 170, '#FF5A4A', 'center', -.1);
  big(c, 'BABA VANGA', 70, 170, 190, '#F6E7C0');
  if (v === 1) { big(c, 'VEÍA', 80, 470, 200, '#FFD24A'); big(c, 'EL FUTURO', 80, 690, 200, '#FFD24A'); big(c, '¿O ERA MENTIRA?', 80, 900, 110, '#FFFFFF'); }
  else { big(c, '¿VERDAD', 80, 480, 200, '#FFD24A'); big(c, 'O LEYENDA?', 80, 700, 200, '#FFD24A'); big(c, 'LA CIEGA DE LOS BALCANES', 80, 910, 84, '#FFFFFF'); }
}
