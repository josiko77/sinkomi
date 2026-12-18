// Decorados y muñecos nuevos de Juana de Arco (cartulina recortada, dibujado en código)
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, hash, pin, hills, seg, ss } from './lib.js';

export const JOAN = { kind: 'suit', robe: '#C4CBD2', robeL: '#DDE2E7', legs: '#8E969E', hair: '#3A2A1E', cap: '#AEB6BE' };
export const JOAN_GIRL = { kind: 'woman', robe: '#A8503A', robeL: '#B8604A', hair: '#3A2A1E', scarf: '#E8DCC0' };
export const KING = { kind: 'suit', robe: '#2E3F8A', robeL: '#3A4DA0', legs: '#2A2A40', hair: '#5A3A22', cap: null };
export const ENGLISH = { kind: 'suit', robe: '#A8262A', robeL: '#C03A36', legs: '#55313A', hair: '#6A4A2A', cap: '#8A8F98' };
export const FRENCH = { kind: 'suit', robe: '#3E5FA8', robeL: '#4E70BC', legs: '#2E3550', hair: '#4A3020', cap: '#9AA2AC' };
export const BISHOP = { kind: 'cassock', robe: '#6A2A4A', robeL: '#82405E', hair: '#8A8A8A', zucchetto: '#6A2A4A', collar: true };
export const ARCH = { kind: 'angel', robe: '#C9D6F0', robeL: '#E8EEFF', hair: '#E6B84A' };

export function crown(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, poly([[-40, 0], [-40, -34], [-22, -14], [0, -42], [22, -14], [40, -34], [40, 0]]), C.gold, { sh: 3, rim: 4, ink: 2 });
  for (const px of [-40, 0, 40]) { c.fillStyle = C.red; c.beginPath(); c.arc(px * .55, -8, 6, 0, 7); c.fill(); }
  c.restore();
}
// estandarte blanco con flecos y letras, ondea
export function banner(c, x, y, s, t, text = 'JHESUS MARIA') {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-7, -20, 14, 560), '#5A3A24', { sh: 4, rim: 4 });
  card(c, ell(0, -26, 14, 14), C.gold, { sh: 2, rim: 3 });
  const w = Math.sin(Math.floor(t * 12) * .9) * 14;
  card(c, cc => { cc.moveTo(7, 10); cc.bezierCurveTo(120, 0 + w, 200, 30 - w, 330, 10 + w); cc.lineTo(290, 100); cc.lineTo(330, 190 - w); cc.bezierCurveTo(200, 200 + w, 120, 170 - w, 7, 190); cc.closePath(); }, '#FBF7EC', { sh: 5, rim: 5, ink: 2 });
  txt(c, text, 165, 100 + w * .3, { font: `34px 'Lilita One'`, col: C.red });
  c.fillStyle = C.gold; c.beginPath(); c.arc(60, 60, 12, 0, 7); c.fill();
  c.restore();
}
export function castle(c, x, y, s = 1, lit = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-330, -240, 660, 240), '#C9BFA4', { sh: 7 });
  for (let i = -6; i <= 6; i++) card(c, rect(i * 50 - 16, -276, 32, 38), '#C9BFA4', { sh: 0, rim: 3 });
  for (const tx of [-330, 330]) {
    card(c, rect(tx - 70, -420, 140, 420), '#BDB29C', { sh: 7 });
    card(c, poly([[tx - 90, -416], [tx, -560], [tx + 90, -416]]), '#5E6E9A', { sh: 5 });
    c.fillStyle = lit ? '#FFD37A' : '#4A3A30'; c.fillRect(tx - 14, -330, 28, 52);
  }
  c.fillStyle = '#3A2A20'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(-60, -130); c.arc(0, -130, 60, Math.PI, 0); c.lineTo(60, 0); c.fill();
  for (const wx of [-190, 120]) { c.fillStyle = lit ? '#FFD37A' : '#4A3A30'; c.fillRect(wx, -170, 44, 64); }
  c.restore();
}
export function fire(c, x, y, u, s = 1, a = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = a;
  glow(c, 0, -120, 360, 'rgba(255,150,60,.55)');
  for (let i = 0; i < 9; i++) {
    const k = Math.floor(u * 12) + i * 3.7, h = 150 + 120 * hash(k), w2 = 52 + 36 * hash(k + 1), dx = (i - 4) * 38;
    card(c, cc => { cc.moveTo(dx - w2, 0); cc.quadraticCurveTo(dx - w2 * .3, -h * .6, dx + (hash(k + 2) - .5) * 40, -h); cc.quadraticCurveTo(dx + w2 * .3, -h * .55, dx + w2, 0); cc.closePath(); }, i % 3 === 0 ? '#E8742A' : i % 3 === 1 ? '#F2A23A' : '#D8452A', { sh: 0, rim: 0 });
  }
  card(c, poly([[-120, 0], [120, 0], [90, -30], [-90, -30]]), '#FFD76A', { sh: 0, rim: 0 }); c.restore();
}
export function stake(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-16, -520, 32, 520), '#6A4A30', { sh: 5, rim: 5 });
  for (let i = 0; i < 7; i++) card(c, rrect(-150 + hash(i) * 30, -30 - i % 3 * 24, 300 - hash(i + 4) * 40, 26, 12), i % 2 ? '#7A5636' : '#5E4228', { sh: 3, rim: 4 });
  c.restore();
}
export function cross2(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); card(c, rect(-9, -90, 18, 180), '#8A5E36', { sh: 4, rim: 4 }); card(c, rect(-48, -50, 96, 18), '#8A5E36', { sh: 4, rim: 4 }); c.restore();
}
// mapa de Francia a mano
const FR = [[.42, .05], [.52, .03], [.66, .06], [.80, .12], [.90, .20], [.92, .34], [.84, .44], [.92, .58], [.88, .72], [.72, .78], [.60, .84], [.54, .95], [.36, .93], [.26, .84], [.18, .66], [.16, .50], [.06, .44], [.02, .36], [.12, .30], [.18, .22], [.24, .14], [.34, .12]];
export const FRP = { domremy: [.80, .25], orleans: [.47, .40], reims: [.66, .17], rouen: [.40, .10], chinon: [.32, .46], compiegne: [.55, .12], paris: [.50, .22] };
export function france(c, x, y, s, fill = '#D8C08E') {
  c.save(); const P = FR.map(([a, b]) => [x + a * s, y + b * s]);
  c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.lineJoin = 'round';
  for (let k = 6; k >= 1; k--) { c.lineWidth = k * 16; c.strokeStyle = 'rgba(43,34,25,.25)'; c.stroke(); c.lineWidth = k * 16 - 4; c.strokeStyle = C.sky; c.stroke(); }
  c.restore(); card(c, poly(P), fill, { sh: 4, ink: 3 });
}
export const frAt = (x, y, s, k) => [x + FRP[k][0] * s, y + FRP[k][1] * s];
export function arrow(c, x, y, a, s = 1) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.strokeStyle = '#5A3A24'; c.lineWidth = 6; c.beginPath(); c.moveTo(-70, 0); c.lineTo(60, 0); c.stroke();
  card(c, poly([[60, -10], [90, 0], [60, 10]]), '#8A929A', { sh: 0, rim: 2 }); card(c, poly([[-70, 0], [-90, -12], [-60, 0], [-90, 12]]), '#E8DCC0', { sh: 0, rim: 2 }); c.restore();
}
// ventana-rosetón de catedral
export function rose(c, x, y, r, u = 0) {
  glow(c, x, y, r * 2.2, 'rgba(255,220,150,.35)');
  card(c, ell(x, y, r, r), '#2E3F8A', { sh: 4, ink: 4 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = ['#C8463A', '#E6B84A', '#3E8A6A', '#8A5CB0'][i % 4]; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .92, a, a + .45); c.fill(); }
  card(c, ell(x, y, r * .22, r * .22), '#FFF2C0', { sh: 0, rim: 3 });
}
// rayo de luz del cielo
export function beam(c, x, y, w, a) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; const g = c.createLinearGradient(x, y, x, H); g.addColorStop(0, 'rgba(255,240,190,.7)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x + 20, y); c.lineTo(x + w, H); c.lineTo(x - w, H); c.closePath(); c.fill(); c.restore(); }
export function tree(c, x, y, s = 1, col = '#5E7A5E') { c.save(); c.translate(x, y); c.scale(s, s); card(c, rect(-16, -140, 32, 140), '#6A4A30', { sh: 3, rim: 4 }); card(c, ell(0, -210, 110, 100), col, { sh: 5, rim: 5 }); card(c, ell(-60, -170, 70, 62), col, { sh: 0, rim: 0 }); c.restore(); }
export function sheep(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); card(c, ell(0, -50, 56, 40), '#F4EEDD', { sh: 3, rim: 4 }); card(c, ell(52, -62, 20, 18), '#3A2A1E', { sh: 2, rim: 3 }); for (const lx of [-30, 24]) card(c, rect(lx, -20, 8, 24), '#3A2A1E', { sh: 0, rim: 2 }); c.restore(); }
export function tent(c, x, y, s = 1, col = '#E8DCC0') { c.save(); c.translate(x, y); c.scale(s, s); card(c, poly([[-140, 0], [0, -190], [140, 0]]), col, { sh: 5 }); c.fillStyle = '#3A2A20'; c.beginPath(); c.moveTo(-34, 0); c.lineTo(0, -90); c.lineTo(34, 0); c.fill(); card(c, rect(-3, -230, 6, 50), '#5A3A24', { sh: 0, rim: 2 }); card(c, poly([[3, -230], [60, -212], [3, -194]]), C.red, { sh: 0, rim: 2 }); c.restore(); }
export function wallBattle(c, y = 780) { // muralla de asedio
  card(c, rect(1100, y - 360, 900, 420), '#B8AD96', { sh: 8 }); for (let i = 0; i < 9; i++) card(c, rect(1100 + i * 100, y - 400, 60, 44), '#B8AD96', { sh: 0, rim: 3 });
}
export function ladder(c, x, y, h, a = 0) { c.save(); c.translate(x, y); c.rotate(a); for (const lx of [-26, 26]) card(c, rect(lx - 5, -h, 10, h), '#7A5636', { sh: 2, rim: 3 }); for (let i = 0; i < h / 50; i++) card(c, rect(-26, -h + i * 50 + 10, 52, 8), '#7A5636', { sh: 0, rim: 2 }); c.restore(); }
export function scroll(c, x, y, r = 0, s = 1, lines = 7) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); card(c, rect(-120, -160, 240, 320), '#F5EAC8', { sh: 6, ink: 2 }); c.strokeStyle = 'rgba(43,34,25,.55)'; c.lineWidth = 3; for (let i = 0; i < lines; i++) { c.beginPath(); c.moveTo(-90, -110 + i * 36); c.lineTo(90 - (i % 3) * 30, -110 + i * 36); c.stroke(); } c.restore(); }
export function coins(c, x, y, s = 1, n = 12) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < n; i++) { const cx = (hash(i * 3.1) - .5) * 220, cy = -(i % 4) * 22 - hash(i) * 14; card(c, ell(cx, cy, 34, 12), C.gold, { sh: 2, rim: 3, ink: 2 }); } c.restore(); }
