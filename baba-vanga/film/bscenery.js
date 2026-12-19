// Escenario de Baba Vanga: tormenta, mapa de los Balcanes, fantasmas, submarino, torres, tumba…
import { W, H, C, card, rect, ell, poly, glow, txt, hash, twos, ss, seg, clamp } from './lib.js';
import { fig } from './puppets.js';
export const VANGA = { kind: 'woman', robe: '#3E3A4A', robeL: '#524E60', hair: '#B8B8B8', scarf: '#2A2630' };
export const VANGA_Y = { kind: 'child', robe: '#B58A5A', robeL: '#C89A68', hair: '#3A2A1E', legs: '#6B5A48' };
export const GHOST = { kind: 'suit', robe: '#B8C4D4', robeL: '#D0DAE6', legs: '#98A4B4', hair: '#8A96A6', cap: '#A8B4C4' };
export function storm(c, u, dark = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${90 - 30 * dark},${88 - 30 * dark},${96 - 30 * dark})`); g.addColorStop(1, '#C8B48A'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) card(c, ell(300 + i * 360 + Math.sin(twos(u) * .6 + i) * 40, 150 + (i % 2) * 60, 260, 90), '#6A6672', { sh: 0, rim: 0 });
  c.save(); c.strokeStyle = 'rgba(236,214,160,.75)'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) { const k = (u * .9 + hash(i * 1.7)) % 1, x = W + 200 - k * (W + 700), y = 120 + hash(i * 4.1) * 900; c.globalAlpha = .75 * Math.sin(k * Math.PI); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 140 + hash(i) * 120, y - 20 + hash(i * 2) * 40); c.stroke(); }
  c.restore();
}
export function ground(c, col = '#8E7A5A', y = 900) { card(c, rect(-20, y, W + 40, H), col, { sh: 8 }); }
const BG = [[.05, .30], [.20, .22], [.38, .18], [.58, .14], [.78, .16], [.95, .26], [.96, .42], [.88, .54], [.78, .60], [.66, .68], [.54, .78], [.40, .84], [.26, .80], [.14, .70], [.06, .52]];
const MK = [[-.42, .62], [-.30, .56], [-.10, .58], [.06, .58], [.06, .72], [-.06, .88], [-.26, .92], [-.40, .80]];
export const BGP = { petrich: [.17, .72], strumica: [-.03, .66], rupite: [.15, .78], sofia: [.26, .40], zemun: [-.30, .10] };
export function balkans(c, x, y, s) {
  const P = a => a.map(([p, q]) => [x + p * s, y + q * s]);
  card(c, poly(P(MK)), '#C9B48A', { sh: 3, ink: 3 }); card(c, poly(P(BG)), '#D8C08E', { sh: 4, ink: 3 });
}
export const bgAt = (x, y, s, k) => [x + BGP[k][0] * s, y + BGP[k][1] * s];
export function ghost(c, x, y, s, u, a = .5, spec = GHOST) { c.save(); c.globalAlpha = a * (.8 + .2 * Math.sin(twos(u) * 2 + x)); fig(c, x, y + Math.sin(twos(u) * 1.5 + x) * 8, s, spec, { aL: .2, aR: .2, eyes: 'open', t: u }); c.restore(); }
export function orbs(c, x, y, u, n = 3) { for (let i = 0; i < n; i++) { const a = u * .9 + i * 2.1, ox = x + Math.cos(a) * (90 + i * 30), oy = y + Math.sin(a * 1.3) * 60 - i * 40; glow(c, ox, oy, 90, 'rgba(255,240,190,.55)'); card(c, ell(ox, oy, 12, 12), '#FFF6D0', { sh: 0, rim: 2 }); } }
export function piano(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); card(c, rect(-260, -190, 520, 190), '#3A2A22', { sh: 6, rim: 4 }); card(c, rect(-240, -120, 480, 70), '#F4EEDD', { sh: 0, rim: 3 }); c.fillStyle = '#1E1612'; for (let i = 0; i < 12; i++) c.fillRect(-230 + i * 38, -120, 20, 42); c.restore(); }
export function braille(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); card(c, rect(-160, -110, 320, 220), '#F5EAC8', { sh: 6, ink: 2 }); c.fillStyle = '#2B2219'; for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) for (let k = 0; k < 6; k++) if (hash(r * 31 + q * 7 + k) > .45) { const bx = -120 + q * 48 + (k % 2) * 14, by = -70 + r * 60 + Math.floor(k / 2) * 14; c.beginPath(); c.arc(bx, by, 5, 0, 7); c.fill(); } c.restore(); }
export function sub(c, x, y, s = 1, tilt = 0, a = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(tilt); c.scale(s, s); card(c, rect(-260, -50, 520, 100), '#6A7482', { sh: 6, ink: 3 }); card(c, ell(-260, 0, 40, 50), '#6A7482', { sh: 0, ink: 3 }); card(c, ell(260, 0, 40, 50), '#6A7482', { sh: 0, ink: 3 }); card(c, rect(-60, -110, 100, 70), '#7A8492', { sh: 4, ink: 3 }); card(c, rect(-6, -150, 10, 50), '#5A6472', { sh: 0, rim: 2 }); for (let i = 0; i < 4; i++) card(c, ell(-170 + i * 110, 0, 16, 16), '#C8D4E0', { sh: 0, rim: 3 }); c.restore(); }
export function tower(c, x, y, w, h, col = '#8A93A4') { card(c, rect(x - w / 2, y - h, w, h), col, { sh: 6, ink: 3 }); c.fillStyle = 'rgba(255,240,190,.5)'; for (let i = 0; i < h / 60; i++) for (let k = 0; k < 3; k++) c.fillRect(x - w / 2 + 16 + k * (w - 40) / 3, y - h + 20 + i * 60, 22, 30); }
export function flowers(c, x, y, n) { for (let i = 0; i < n; i++) { const fx = x + i * 46 + (hash(i) - .5) * 14, fy = y + (hash(i * 3) - .5) * 18; card(c, rect(fx - 2, fy, 4, 40), '#5E7A5E', { sh: 0, rim: 2 }); card(c, ell(fx, fy, 15, 15), ['#C8463A', '#F2D060', '#F4EEDD', '#C070A0'][i % 4], { sh: 2, rim: 3 }); } }
export function star(c, x, y, r, col = '#C8463A') { const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; P.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } card(c, poly(P), col, { sh: 3, ink: 3 }); }
export function phone(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, -40, 260, 'rgba(200,230,255,.5)'); card(c, rect(-70, -150, 140, 260), '#1E2A3A', { sh: 6, ink: 3 }); card(c, rect(-58, -134, 116, 220), '#BFE0F4', { sh: 0, rim: 2 }); c.fillStyle = '#2B3A4A'; for (let i = 0; i < 6; i++) c.fillRect(-46, -118 + i * 32, 92 - (i % 3) * 22, 10); c.restore(); }
export function churchOut(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-260, -260, 520, 260), '#E8DCC0', { sh: 8, ink: 3 }); card(c, poly([[-290, -260], [0, -400], [290, -260]]), '#A8503A', { sh: 6, ink: 3 });
  card(c, rect(-70, -480, 140, 120), '#E8DCC0', { sh: 5, ink: 3 }); card(c, ell(0, -480, 90, 90), '#6A8AA8', { sh: 5, ink: 3 });
  card(c, rect(-4, -640, 8, 80), '#C8A04A', { sh: 0, rim: 2 }); card(c, rect(-26, -616, 52, 8), '#C8A04A', { sh: 0, rim: 2 });
  card(c, cc => { cc.moveTo(-50, 0); cc.lineTo(-50, -120); cc.quadraticCurveTo(0, -190, 50, -120); cc.lineTo(50, 0); cc.closePath(); }, '#5A3A2A', { sh: 3, ink: 3 });
  for (const wx of [-170, 170]) card(c, cc => { cc.moveTo(wx - 28, -90); cc.lineTo(wx - 28, -170); cc.quadraticCurveTo(wx, -210, wx + 28, -170); cc.lineTo(wx + 28, -90); cc.closePath(); }, '#7A9AB8', { sh: 0, ink: 2 });
  c.restore();
}
