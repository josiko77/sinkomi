// Escenario de Lourdes: gruta de Massabielle, la Señora de blanco, manantial, procesión, piscinas, basílica, convento, urna
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, hash, twos, ss, seg, clamp, hills } from './lib.js';
import { fig } from './puppets.js';
export const LADY = { kind: 'woman', robe: '#FBF7EC', robeL: '#FFFFFF', hair: '#E8DCC0', scarf: '#FBF7EC' };
export const BERN = { kind: 'woman', robe: '#6A4A5A', robeL: '#7E5A6C', hair: '#3A2A1E', scarf: '#EDE4D0' };
export const BERN_N = { kind: 'woman', robe: '#2E2A34', robeL: '#3E3944', hair: '#3A2A1E', scarf: '#1E1A22' };   // hermana de convento
export const POLICE = { kind: 'suit', robe: '#26324F', robeL: '#26324F', legs: '#1E2438', hair: '#3A2A1E', cap: '#26324F' };
export const SICK = { kind: 'suit', robe: '#8A8F98', robeL: '#8A8F98', legs: '#5A5A64', hair: '#8A8A8A', cap: null };
export const BISHOP2 = { kind: 'cassock', robe: '#6A2A4A', robeL: '#82405E', hair: '#8A8A8A', zucchetto: '#6A2A4A', collar: true };

// la gruta: roca gris con hueco oscuro y nicho arriba a la derecha
export function grotto(c, x, y, s = 1, lit = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, poly([[-520, 0], [-470, -260], [-330, -470], [-120, -600], [120, -620], [330, -500], [470, -280], [540, 0]]), '#8D8C88', { sh: 8, ink: 3 });
  card(c, poly([[-400, 0], [-380, -200], [-270, -330], [-110, -400], [60, -380], [200, -280], [280, -120], [300, 0]]), '#6E6D6A', { sh: 0, rim: 5 });
  card(c, cc => { cc.moveTo(-230, 0); cc.lineTo(-220, -170); cc.quadraticCurveTo(-60, -300, 100, -170); cc.lineTo(110, 0); cc.closePath(); }, '#25232A', { sh: 0, rim: 5 });
  // nicho
  card(c, cc => { cc.moveTo(250, -330); cc.lineTo(250, -470); cc.quadraticCurveTo(320, -540, 390, -470); cc.lineTo(390, -330); cc.closePath(); }, lit ? '#F3EAC8' : '#2E2C32', { sh: 0, ink: 3 });
  for (let i = 0; i < 6; i++) card(c, ell(-420 + i * 190 + hash(i) * 40, -30 - hash(i + 3) * 50, 60 + hash(i * 2) * 30, 24), i % 2 ? '#5E7A5E' : '#7E9468', { sh: 2, rim: 3 });
  c.restore();
}
// la Señora: figura blanca con faja azul, aura y rosario
export function lady(c, x, y, s, u, a = 1, o = {}) {
  c.save(); c.globalAlpha = a;
  glow(c, x, y - 300 * s, 520 * s, 'rgba(255,248,215,.75)', .9); glow(c, x, y - 300 * s, 300 * s, 'rgba(255,255,255,.7)', .9);
  const bob = Math.sin(twos(u) * 1.8) * 6;
  fig(c, x, y + bob, s, LADY, { aL: .25, aR: .5, eyes: 'open', halo: .0, t: u, ...o });
  // faja azul + lazo
  c.save(); c.translate(x, y + bob); c.scale(s, s);
  card(c, rect(-82, -170, 164, 28), '#6FA0D8', { sh: 0, rim: 3 });
  card(c, poly([[10, -142], [38, -40], [14, -40], [-4, -142]]), '#6FA0D8', { sh: 0, rim: 3 });
  c.restore();
  // rosas doradas a los pies
  for (let i = 0; i < 2; i++) { const rx = x + (i ? 40 : -40) * s; card(c, ell(rx, y - 6 * s + bob, 18 * s, 14 * s), '#F2D060', { sh: 0, rim: 3 }); }
  c.restore();
}
export function rosary(c, x, y, s = 1, sw = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 12; i++) { const a = Math.PI * (i / 11); card(c, ell(Math.cos(a) * 46, Math.sin(a) * 70 + sw, 7, 7), '#F6EBC4', { sh: 0, rim: 2 }); }
  card(c, rect(-4, 70 + sw, 8, 34), '#D9B158', { sh: 0, rim: 2 }); card(c, rect(-14, 80 + sw, 28, 8), '#D9B158', { sh: 0, rim: 2 });
  c.restore();
}
export function river(c, y = 940, u = 0) {
  card(c, rect(-20, y, W + 40, 160), '#6FA8C8', { sh: 4, rim: 0 });
  c.save(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const x = ((hash(i * 3) * W + u * 40) % (W + 100)) - 50, yy = y + 20 + hash(i * 7) * 120; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 70, yy); c.stroke(); }
  c.restore();
}
// manantial: hilo de agua que va creciendo (k 0..1)
export function spring(c, x, y, k, u = 0) {
  if (k <= 0) return; const L = 40 + 380 * k;
  card(c, cc => { cc.moveTo(x - 8, y); cc.quadraticCurveTo(x + 20, y + L * .5, x - 30, y + L); cc.lineTo(x + 50, y + L); cc.quadraticCurveTo(x + 40, y + L * .5, x + 10, y); cc.closePath(); }, '#7DB6D6', { sh: 2, rim: 4 });
  card(c, ell(x + 10, y + L, 90 * k + 20, 22 * k + 8), '#7DB6D6', { sh: 2, rim: 4 });
  glow(c, x + 10, y + L * .6, 150, 'rgba(190,230,255,.45)', .8);
}
export function mud(c, x, y, r = 70) { card(c, ell(x, y, r, r * .32), '#6A4E36', { sh: 3, rim: 5 }); }
// basílica: la superior (aguja) y la cúpula
export function basilica(c, x, y, s = 1, lit = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-250, -220, 500, 220), '#EDE3CC', { sh: 8, ink: 3 });
  card(c, poly([[-300, -220], [-90, -330], [90, -330], [300, -220]]), '#9AA8B6', { sh: 5, ink: 3 });
  card(c, rect(-60, -640, 120, 330), '#EDE3CC', { sh: 6, ink: 3 });
  card(c, poly([[-80, -640], [0, -860], [80, -640]]), '#6E86A8', { sh: 5, ink: 3 });
  card(c, rect(-3, -930, 6, 76), '#D9B158', { sh: 0, rim: 2 }); card(c, rect(-22, -905, 44, 7), '#D9B158', { sh: 0, rim: 2 });
  card(c, cc => { cc.moveTo(-60, 0); cc.lineTo(-60, -130); cc.quadraticCurveTo(0, -210, 60, -130); cc.lineTo(60, 0); cc.closePath(); }, '#3A2A2A', { sh: 0, ink: 3 });
  for (const wx of [-190, -130, 130, 190]) card(c, cc => { cc.moveTo(wx - 22, -110); cc.lineTo(wx - 22, -170); cc.quadraticCurveTo(wx, -200, wx + 22, -170); cc.lineTo(wx + 22, -110); cc.closePath(); }, lit ? '#FFD37A' : '#7A9AB8', { sh: 0, ink: 2 });
  card(c, cc => { cc.moveTo(-14, -520); cc.lineTo(-14, -570); cc.quadraticCurveTo(0, -590, 14, -570); cc.lineTo(14, -520); cc.closePath(); }, '#6A8AA8', { sh: 0, ink: 2 });
  c.restore();
}
// vela con llama para la procesión (más pequeña que S.candle)
export function taper(c, x, y, t, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); const f = 1 + .12 * Math.sin(t * 11 + x) + .08 * Math.sin(t * 17);
  glow(c, 0, -34, 70 * f, 'rgba(255,190,90,.6)'); card(c, rect(-5, -30, 10, 30), '#F2E6C8', { sh: 0, rim: 2 });
  c.fillStyle = '#FFB648'; c.beginPath(); c.ellipse(0, -40, 5 * f, 11 * f, 0, 0, 7); c.fill(); c.restore();
}
export function pilgrim(c, x, y, s, spec, u, i = 0, candle = true) {
  fig(c, x, y, s, spec, { aL: .3, aR: .8, eyes: 'open', step: Math.sin(twos(u) * 4 + i) * .4, hold: candle ? (cc, hx, hy) => taper(cc, hx, hy + 6, u, 1.6) : undefined });
}
// piscina de baño: tina de piedra
export function bath(c, x, y, w = 560) {
  card(c, rect(x - w / 2, y - 160, w, 160), '#BDB29C', { sh: 6, ink: 3 });
  card(c, rect(x - w / 2 + 24, y - 130, w - 48, 100), '#7DB6D6', { sh: 0, rim: 4 });
  c.save(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - w / 2 + 60 + i * 120, y - 90 + (i % 2) * 20); c.lineTo(x - w / 2 + 130 + i * 120, y - 90 + (i % 2) * 20); c.stroke(); } c.restore();
}
// camilla o silla de ruedas
export function wheelchair(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-70, -170, 20, 120), '#4A3A2E', { sh: 2, rim: 3 }); card(c, rect(-70, -70, 130, 18), '#4A3A2E', { sh: 2, rim: 3 });
  card(c, ell(-10, -20, 56, 56), 'rgba(0,0,0,0)', { sh: 0, rim: 0 }); c.strokeStyle = '#2B2219'; c.lineWidth = 9; c.beginPath(); c.arc(-10, -34, 50, 0, 7); c.stroke();
  c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-10, -34); c.lineTo(-10 + Math.cos(i * .785) * 50, -34 + Math.sin(i * .785) * 50); c.stroke(); }
  c.restore();
}
// urna de cristal con la figura dentro
export function urn(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, -120, 360, 'rgba(255,240,200,.45)');
  card(c, rect(-300, -60, 600, 60), '#7A5A3A', { sh: 6, ink: 3 });
  card(c, rect(-280, -200, 560, 150), 'rgba(214,236,244,.55)', { sh: 0, ink: 3 });
  card(c, rrect(-220, -150, 440, 70, 30), '#EDE4D0', { sh: 2, rim: 4 }); card(c, ell(-190, -115, 34, 34), '#E9C49C', { sh: 0, rim: 3 });
  card(c, rect(-70, -140, 14, 50), '#2E2A34', { sh: 0, rim: 2 });
  c.restore();
}
// estrellas del cielo y luz del nicho
export function niche(c, x, y, a = 1) { glow(c, x, y, 380, 'rgba(255,245,210,.7)', a); glow(c, x, y, 190, 'rgba(255,255,255,.7)', a); }
export function cross(c, x, y, s = 1, col = '#D9B158') { card(c, rect(x - 5 * s, y - 60 * s, 10 * s, 120 * s), col, { sh: 0, rim: 3 }); card(c, rect(x - 32 * s, y - 28 * s, 64 * s, 10 * s), col, { sh: 0, rim: 3 }); }
// ciudad con casitas y tejados de pizarra
export function town(c, y = 880) {
  for (let i = 0; i < 6; i++) { const hx = 80 + i * 320; card(c, rect(hx, y - 150 - (i % 3) * 30, 220, 150 + (i % 3) * 30), ['#D8C8A0', '#C9B48A', '#E2D5B4'][i % 3], { sh: 5, ink: 2 }); card(c, poly([[hx - 16, y - 150 - (i % 3) * 30], [hx + 110, y - 250 - (i % 3) * 30], [hx + 236, y - 150 - (i % 3) * 30]]), '#6E7A8C', { sh: 4, ink: 2 }); card(c, rect(hx + 80, y - 90, 60, 90), '#5A3A2A', { sh: 0, rim: 3 }); }
}
// bastón de mando de la policía / expediente
export function dossier(c, x, y, r = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); card(c, rect(-130, -90, 260, 180), '#E8DCC0', { sh: 6, ink: 3 }); c.fillStyle = '#2B2219'; for (let i = 0; i < 5; i++) c.fillRect(-100, -60 + i * 28, 200 - (i % 2) * 60, 6); c.restore(); }
// lápida / valla
export function fence(c, y = 860) { c.save(); for (let i = 0; i < 24; i++) { card(c, rect(40 + i * 78, y - 120, 12, 120), '#6A4A30', { sh: 2, rim: 3 }); } card(c, rect(0, y - 90, W, 12), '#6A4A30', { sh: 2, rim: 3 }); card(c, rect(0, y - 40, W, 12), '#6A4A30', { sh: 2, rim: 3 }); c.restore(); }
