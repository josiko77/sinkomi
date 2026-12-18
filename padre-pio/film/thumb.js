// Miniaturas de YouTube (variante v=1 o 2): Padre Pío grande, manos sangrando, texto enorme
import { W, H, C, card, rect, ell, glow, txt } from './lib.js';
import { fig, PIO } from './puppets.js';
import * as S from './scenery.js';
const big = (c, s, x, y, size, fill, al = 'left', rot = 0) => {
  c.save(); c.translate(x, y); c.rotate(rot); c.font = `${size}px 'Lilita One'`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.lineWidth = size * .2; c.strokeStyle = '#140E0C'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore();
};
export function thumb(c, v) {
  S.church(c, 1); c.fillStyle = 'rgba(10,6,8,.35)'; c.fillRect(0, 0, W, H);
  glow(c, 1380, 430, 900, 'rgba(255,190,100,.55)'); glow(c, 1380, 430, 380, 'rgba(255,235,190,.6)');
  S.crucifix(c, 1800, 520, .7);
  fig(c, 1380, 1130, 2.05, PIO, { aL: -2.45, aR: 2.45, eyes: 'up', wounds: 1.6, halo: .95, t: 0 });
  for (const hx of [1380 - 290, 1380 + 290]) for (let i = 0; i < 4; i++) card(c, ell(hx + (i - 1.5) * 10, 400 + i * 75 + (i % 2) * 30, 13, 20), C.blood, { sh: 3, rim: 4 });
  if (v === 1) {
    big(c, 'PADRE PÍO', 70, 250, 210, '#F6E7C0');
    c.save(); c.translate(400, 500); c.rotate(-.06); c.fillStyle = 'rgba(245,233,196,.96)'; c.fillRect(-330, -95, 660, 190); c.strokeStyle = C.red; c.lineWidth = 14; c.strokeRect(-305, -72, 610, 144); c.restore();
    big(c, 'SANGRÓ', 400, 470, 120, C.red, 'center', -.06); 
    big(c, '50 AÑOS', 400, 790, 190, '#FFD24A', 'center', -.03);
  } else {
    big(c, 'PADRE PÍO', 70, 250, 210, '#F6E7C0');
    big(c, '¿FRAUDE', 80, 560, 170, '#FFD24A'); big(c, 'O MILAGRO?', 80, 760, 170, '#FFD24A');
  }
}
