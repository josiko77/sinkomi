import { W, H, C, card, ell, glow } from './lib.js';
import { fig } from './puppets.js';
import * as S from './scenery.js';
import * as J from './jscenery.js';
const big = (c, s, x, y, size, fill, al = 'left', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px 'Lilita One'`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = size * .2; c.strokeStyle = '#140E0C'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore(); };
export function thumb(c, v) {
  if (v === 3) return impact(c);
  S.sunsky(c, '#8E98A4', '#E6D6B0'); glow(c, 1380, 430, 900, 'rgba(255,230,160,.6)'); J.fire(c, 1380, 1120, 0, 1.4, .9);
  fig(c, 1330, 1230, 1.95, J.JOAN, { aL: .2, aR: .5, eyes: 'up', halo: .9, t: 0 }); J.banner(c, 1330 + 270, 1230 - 258 - 300 * 1.0, 1.0, 0);
  big(c, 'JUANA DE ARCO', 70, 170, 175, '#F6E7C0');
  if (v === 1) { big(c, 'OÍA VOCES', 80, 560, 170, '#FFD24A'); big(c, 'Y SALVÓ FRANCIA', 80, 770, 130, '#FFFFFF'); }
  else { big(c, '¿LOCA', 80, 560, 190, '#FFD24A'); big(c, 'O SANTA?', 80, 780, 190, '#FFD24A'); }
}

function impact(c) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#140E1E'); g.addColorStop(.55, '#4A1E22'); g.addColorStop(1, '#C8501E'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // rayos de luz detrás de Juana
  c.save(); c.translate(1470, 430); for (let i = 0; i < 18; i++) { c.rotate(Math.PI * 2 / 18); c.fillStyle = i % 2 ? 'rgba(255,214,120,.16)' : 'rgba(255,214,120,.04)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -1300); c.lineTo(90, -1300); c.closePath(); c.fill(); } c.restore();
  glow(c, 1470, 430, 760, 'rgba(255,225,150,.75)'); glow(c, 960, 1080, 1100, 'rgba(255,120,40,.7)');
  for (const [x, s, o] of [[200, 1.5, 1], [760, 1.8, 1], [1100, 1.6, .9], [1560, 1.9, 1], [1850, 1.5, 1]]) J.fire(c, x, 1130, x * .01, s, o);
  fig(c, 1470, 1430, 2.85, J.JOAN, { aL: .1, aR: .3, eyes: 'wide', brow: 8, halo: .95, mouth: .5, t: 0 });
  const T = (s, x, y, size, fill, rot = 0) => big(c, s, x, y, size, fill, 'left', rot);
  T('JUANA DE ARCO', 60, 130, 118, '#F6E7C0', -.02);
  T('¿LOCA', 50, 440, 330, '#FFD24A', -.03);
  T('O SANTA?', 50, 760, 285, '#FFFFFF', -.03);
  c.save(); c.translate(560, 960); c.rotate(-.04); c.fillStyle = '#C8463A'; c.fillRect(-470, -62, 940, 124); c.strokeStyle = '#F6E7C0'; c.lineWidth = 6; c.strokeRect(-470, -62, 940, 124); c.restore();
  big(c, 'LA HOGUERA DE ROUEN', 560, 962, 76, '#F6E7C0', 'center', -.04);
}
