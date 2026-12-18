// Muñecos de cartulina con encuadernadores de latón: cabeza grande, brazos que giran sobre el hombro
import { C, card, pin, rect, ell, poly, rrect } from './lib.js';

export const PIO = { kind: 'friar', robe: C.habit, robeL: C.habitL, beard: '#E8E2D6', hair: '#D8D2C4', gloves: true, old: true };
export const PIO_Y = { kind: 'friar', robe: C.habit, robeL: C.habitL, beard: '#3A2A1E', hair: '#3A2A1E', gloves: false };
export const KID = { kind: 'child', robe: '#C9B48A', robeL: '#D8C49A', hair: '#3A2A1E', legs: '#6B5A48' };
export const DOC = (coat = '#3E4652', o = {}) => ({ kind: 'suit', robe: coat, robeL: coat, legs: '#2E2F36', hair: '#4A3A2E', glasses: true, beard: null, ...o });
export const PRIEST = { kind: 'cassock', robe: '#26232A', robeL: '#38343E', hair: '#7A5A3A', collar: true };
export const POPE = { kind: 'cassock', robe: '#F4F0E6', robeL: '#FFFFFF', hair: '#9A8A7A', zucchetto: '#FFFFFF', collar: false, cape: '#F4F0E6' };
export const CARD = { kind: 'cassock', robe: '#A8262A', robeL: '#C03A36', hair: '#9A9AA0', zucchetto: '#A8262A' };
export const WOMAN = (dress = '#8A6A9A', scarf = '#C8463A') => ({ kind: 'woman', robe: dress, robeL: dress, hair: '#4A3020', scarf });
export const PEASANT = (shirt = '#B5684A') => ({ kind: 'suit', robe: shirt, robeL: shirt, legs: '#5A4A3A', hair: '#3A2A1E', cap: '#4A3A2E' });
export const PILOT = { kind: 'suit', robe: '#6B4A2E', robeL: '#7E5A38', legs: '#4E4A3A', hair: '#6A4A2A', cap: '#5A3A22', goggles: true };
export const SOLDIER = { kind: 'suit', robe: '#6B6E4A', robeL: '#6B6E4A', legs: '#55583A', hair: '#3A2A1E', cap: '#5E6140' };
export const ANGEL = { kind: 'angel', robe: '#FBF7EC', robeL: '#FFFFFF', hair: '#E6B84A' };

// pose: aL, aR (rad, 0 = brazo colgando, + hacia delante/arriba), tilt, eyes ('open'|'closed'|'up'|'wide'), mouth 0..1, look (-1..1), bob, step
export function fig(c, x, y, s, sp, p = {}) {
  const d = sp.dir || 1;
  c.save(); c.translate(x, y + (p.bob || 0)); c.scale(s * d, s);
  if (p.lean) c.rotate(p.lean);
  const child = sp.kind === 'child', robe = ['friar', 'cassock', 'angel', 'woman'].includes(sp.kind);
  const sh = child ? 190 : 285, hw = child ? 52 : 72; // altura del hombro, medio ancho
  const L = child ? 105 : 150;
  // alas
  if (sp.kind === 'angel') {
    const f = Math.sin((p.t || 0) * 3) * .08;
    for (const side of [-1, 1]) card(c, cc => { cc.moveTo(side * 30, -sh + 20); cc.bezierCurveTo(side * 260, -sh - 160 - f * 300, side * 280, -sh + 80, side * 60, -sh + 160); cc.closePath(); }, '#FFFDF4', { sh: 5 });
  }
  const arm = (side, a) => {
    c.save(); c.translate(side * hw * .85, -sh + 18); c.rotate(-a);
    const sw = child ? 34 : 46;
    card(c, rrect(-sw / 2, -10, sw, L, sw / 2), side < 0 ? sp.robe : sp.robeL, { sh: 3 });
    const hc = sp.gloves ? C.glove : C.skin;
    card(c, ell(0, L + 4, child ? 15 : 21, child ? 15 : 21), hc, { sh: 2, rim: 5 });
    if (sp.gloves) { c.fillStyle = C.skin; c.beginPath(); c.rect(-12, L + 14, 24, 14); c.fill(); }
    if (p.wounds) { c.fillStyle = C.blood; c.beginPath(); c.arc(0, L + 4, 8 * p.wounds, 0, 7); c.fill(); }
    if (p.hold && side === 1) p.hold(c, 0, L + 10);
    pin(c, 0, 4, 6); c.restore();
  };
  arm(-1, p.aL || 0);
  // cuerpo
  if (robe) {
    const hem = sp.kind === 'woman' ? 135 : 120;
    card(c, poly([[-hw, -sh], [hw, -sh], [hem, -8], [-hem, -8]]), sp.robe, { sh: 5 });
    c.fillStyle = sp.robeL; c.globalAlpha = .45; c.beginPath(); c.moveTo(hw * .2, -sh); c.lineTo(hw, -sh); c.lineTo(hem, -8); c.lineTo(hem * .35, -8); c.fill(); c.globalAlpha = 1;
    if (sp.kind === 'friar') { // cordón blanco
      c.strokeStyle = '#F2EBDC'; c.lineWidth = 7; c.beginPath(); c.moveTo(-hw * 1.15, -sh * .55); c.lineTo(hw * 1.15, -sh * .55); c.moveTo(18, -sh * .55); c.lineTo(28, -sh * .1); c.stroke();
      c.fillStyle = '#F2EBDC'; c.beginPath(); c.arc(28, -sh * .1, 6, 0, 7); c.fill();
    }
    if (sp.cape) card(c, poly([[-hw - 10, -sh], [hw + 10, -sh], [hw + 30, -sh + 90], [-hw - 30, -sh + 90]]), sp.cape, { sh: 3 });
    if (sp.collar) { c.fillStyle = '#FFFFFF'; c.fillRect(-12, -sh - 4, 24, 14); }
    if (sp.kind === 'cassock') { c.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(0, -sh + 30 + i * 32, 4, 0, 7); c.fill(); } }
    card(c, ell(-38, -6, 30, 12), '#3A2A20', { sh: 2, rim: 4 }); card(c, ell(38, -6, 30, 12), '#3A2A20', { sh: 2, rim: 4 });
  } else {
    const st = p.step || 0, lh = child ? 95 : 140;
    for (const side of [-1, 1]) {
      c.save(); c.translate(side * hw * .45, -lh); c.rotate(side * st * .35);
      card(c, rrect(-18, 0, 36, lh, 12), sp.legs, { sh: 3 }); card(c, ell(10, lh, 26, 12), '#2A221C', { sh: 2, rim: 4 }); pin(c, 0, 6, 5); c.restore();
    }
    const top = -sh, bot = -(child ? 95 : 140) + 10;
    card(c, rrect(-hw, top, hw * 2, bot - top, 20), sp.robe, { sh: 5 });
    if (sp.kind === 'suit' && sp.glasses) { c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(-14, top); c.lineTo(14, top); c.lineTo(0, top + 46); c.fill(); c.fillStyle = C.ink; c.fillRect(-5, top + 6, 10, 46); }
  }
  // cabeza
  const hr = child ? 68 : 76, hy = -sh - hr * .86;
  c.save(); c.translate(0, -sh + 4); c.rotate(p.tilt || 0); c.translate(0, hy + sh - 4);
  if (sp.kind === 'friar') card(c, cc => { cc.moveTo(-hr * 1.05, hr * .55); cc.quadraticCurveTo(-hr * 1.25, -hr * .3, 0, -hr * .2); cc.quadraticCurveTo(hr * 1.25, -hr * .3, hr * 1.05, hr * .55); cc.closePath(); }, sp.robe, { sh: 3 });
  if (sp.kind === 'woman' && sp.scarf) card(c, ell(0, -6, hr * 1.12, hr * 1.1), sp.scarf, { sh: 3 });
  if (sp.kind === 'angel') { c.strokeStyle = C.gold; c.lineWidth = 8; c.beginPath(); c.ellipse(0, -hr * 1.05, hr * .7, hr * .2, 0, 0, 7); c.stroke(); }
  if (p.halo) { c.save(); c.globalAlpha = p.halo; card(c, ell(0, -10, hr * 1.45, hr * 1.45), C.gold, { sh: 0, rim: 5 }); c.restore(); }
  card(c, ell(0, 0, hr, hr), C.skin, { sh: 3 });
  // pelo
  c.fillStyle = sp.hair;
  if (sp.kind === 'friar' && sp.old) { c.beginPath(); c.ellipse(-hr * .78, -hr * .1, hr * .25, hr * .42, .2, 0, 7); c.ellipse(hr * .78, -hr * .1, hr * .25, hr * .42, -.2, 0, 7); c.fill(); }
  else if (sp.kind === 'friar') { c.beginPath(); c.arc(0, -hr * .25, hr * .98, Math.PI * 1.08, Math.PI * 1.92); c.lineTo(hr * .75, -hr * .45); c.quadraticCurveTo(0, -hr * .7, -hr * .75, -hr * .45); c.fill(); }
  else if (sp.kind !== 'woman' || !sp.scarf) { c.beginPath(); c.arc(0, -hr * .15, hr * 1.0, Math.PI * 1.05, Math.PI * 1.95); c.quadraticCurveTo(0, -hr * .55, -hr * .95, -hr * .3); c.fill(); }
  if (sp.zucchetto) card(c, ell(0, -hr * .92, hr * .45, hr * .18), sp.zucchetto, { sh: 2, rim: 4 });
  if (sp.cap) card(c, cc => { cc.ellipse(0, -hr * .78, hr * .95, hr * .38, 0, Math.PI, 0); cc.lineTo(hr * 1.25, -hr * .72); cc.lineTo(-hr * .95, -hr * .72); }, sp.cap, { sh: 2, rim: 4 });
  if (sp.goggles) { c.fillStyle = '#9AB4C0'; c.strokeStyle = C.ink; c.lineWidth = 4; for (const gx of [-26, 26]) { c.beginPath(); c.arc(gx, -hr * .62, 16, 0, 7); c.fill(); c.stroke(); } }
  // barba
  if (sp.beard) card(c, cc => { cc.moveTo(-hr * .78, hr * .05); cc.quadraticCurveTo(-hr * .7, hr * 1.25, 0, hr * 1.35); cc.quadraticCurveTo(hr * .7, hr * 1.25, hr * .78, hr * .05); cc.quadraticCurveTo(0, hr * .62, -hr * .78, hr * .05); }, sp.beard, { sh: 2, rim: 4 });
  // cara
  const lx = (p.look || 0) * 10, e = p.eyes || 'open';
  c.fillStyle = C.ink; c.strokeStyle = C.ink; c.lineWidth = 5; c.lineCap = 'round';
  for (const ex of [-hr * .36, hr * .36]) {
    if (e === 'closed') { c.beginPath(); c.arc(ex + lx, -hr * .08, 11, .2, Math.PI - .2); c.stroke(); }
    else { const up = e === 'up' ? -9 : 0, r = e === 'wide' ? 12 : 8; c.beginPath(); c.arc(ex + lx, -hr * .1 + up, r, 0, 7); c.fill(); }
  }
  c.beginPath(); c.moveTo(-hr * .52, -hr * .38 - (e === 'wide' ? 10 : 0)); c.lineTo(-hr * .2, -hr * .42 - (p.brow || 0)); c.moveTo(hr * .52, -hr * .38 - (e === 'wide' ? 10 : 0)); c.lineTo(hr * .2, -hr * .42 - (p.brow || 0)); c.stroke();
  if (sp.glasses) { c.lineWidth = 4; c.beginPath(); c.arc(-hr * .36, -hr * .1, 20, 0, 7); c.moveTo(hr * .36 + 20, -hr * .1); c.arc(hr * .36, -hr * .1, 20, 0, 7); c.moveTo(-hr * .16, -hr * .1); c.lineTo(hr * .16, -hr * .1); c.stroke(); }
  c.fillStyle = C.skinD; c.beginPath(); c.ellipse(lx * .6, hr * .12, 10, 14, 0, 0, 7); c.fill();
  const m = p.mouth || 0; c.fillStyle = '#6A2A22';
  if (!sp.beard || m > 0) { c.beginPath(); c.ellipse(lx * .5, hr * .42, 16, 4 + m * 16, 0, 0, 7); c.fill(); }
  c.restore();
  pin(c, 0, -sh + 2, 7);
  arm(1, p.aR || 0);
  c.restore();
}
// boca que habla: abre y cierra en dos
export const talk = (t, on = true) => on ? Math.max(0, Math.sin(Math.floor(t * 12) * 1.9)) * .8 : 0;
