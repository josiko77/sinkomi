// Decorados de cartulina: iglesia, convento, pueblo, mapa de Italia, cielo, objetos
import { W, H, C, card, rect, ell, poly, rrect, hills, glow, txt, place, hash, pin, cutline } from './lib.js';

export function wall(c, col, floorCol, fy = 860) {
  c.fillStyle = col; c.fillRect(0, 0, W, H);
  card(c, poly(cutline(-20, W + 20, () => fy, 7).concat([[W + 20, H + 20], [-20, H + 20]])), floorCol, { sh: 8 });
}
export function arches(c, col, n = 3, y0 = 140) {
  for (let i = 0; i < n; i++) {
    const x = W / (n + 1) * (i + 1), w = 300, h = 560;
    card(c, cc => { cc.moveTo(x - w / 2, y0 + h); cc.lineTo(x - w / 2, y0 + w / 2); cc.arc(x, y0 + w / 2, w / 2, Math.PI, 0); cc.lineTo(x + w / 2, y0 + h); cc.closePath(); }, col, { sh: 6 });
  }
}
export function church(c, dark = 0) {
  wall(c, dark ? '#3A3036' : '#8C7360', dark ? '#2A2226' : '#6A5444');
  arches(c, dark ? '#2C2428' : '#6E5848');
  for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(i * 220 + 40, 0, 10, 860); }
}
export function crucifix(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-18, -260, 36, 420), '#5A3A24', { sh: 6 }); card(c, rect(-150, -190, 300, 34), '#5A3A24', { sh: 6 });
  card(c, cc => { cc.moveTo(-120, -175); cc.lineTo(0, -150); cc.lineTo(120, -175); cc.lineTo(110, -160); cc.lineTo(18, -120); cc.lineTo(22, 40); cc.lineTo(8, 110); cc.lineTo(-8, 110); cc.lineTo(-22, 40); cc.lineTo(-18, -120); cc.lineTo(-110, -160); cc.closePath(); }, '#E2CBA4', { sh: 3, rim: 4 });
  card(c, ell(0, -195, 24, 26), '#E2CBA4', { sh: 2, rim: 4 });
  c.fillStyle = '#F0E6D0'; c.fillRect(-30, -10, 60, 40);
  c.restore();
}
export function candle(c, x, y, t, s = 1, lit = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-14, -120, 28, 120), '#F2E6C8', { sh: 3, rim: 4 });
  if (lit > 0) {
    const f = 1 + .12 * Math.sin(t * 11) + .08 * Math.sin(t * 17);
    glow(c, 0, -150, 160 * f, 'rgba(255,190,90,.55)', lit);
    c.globalAlpha = lit; c.fillStyle = '#FFB648'; c.beginPath(); c.ellipse(0, -142, 11 * f, 24 * f, 0, 0, 7); c.fill();
    c.fillStyle = '#FFF2C0'; c.beginPath(); c.ellipse(0, -138, 5, 12, 0, 0, 7); c.fill();
  }
  c.restore();
}
export function house(c, x, y, w, h, wallc, roof, lit = 0) {
  card(c, rect(x, y - h, w, h), wallc, { sh: 5 });
  card(c, poly([[x - 20, y - h + 4], [x + w / 2, y - h - w * .42], [x + w + 20, y - h + 4]]), roof, { sh: 5 });
  for (let i = 0; i < 2; i++) { c.fillStyle = lit ? '#FFD37A' : '#4A3A30'; c.fillRect(x + w * (.2 + i * .45), y - h * .62, w * .18, h * .24); }
  c.fillStyle = '#4A3226'; c.fillRect(x + w * .4, y - h * .32, w * .2, h * .32);
}
export function convent(c, x, y, s = 1, lit = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-260, -200, 420, 200), '#E8DCC0', { sh: 6 }); card(c, poly([[-280, -196], [-50, -300], [180, -196]]), C.brick, { sh: 5 });
  card(c, rect(170, -380, 110, 380), '#E8DCC0', { sh: 6 }); card(c, poly([[160, -376], [225, -470], [290, -376]]), C.brick, { sh: 5 });
  card(c, rect(213, -505, 24, 60), C.ink, { sh: 0, rim: 3 }); card(c, rect(200, -488, 50, 14), C.ink, { sh: 0, rim: 3 });
  c.fillStyle = '#4A3226'; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-90, -110); c.arc(-50, -110, 40, Math.PI, 0); c.lineTo(-10, 0); c.fill();
  for (const wx of [-220, 60, 205]) { c.fillStyle = lit ? '#FFD37A' : '#5A4A3A'; c.fillRect(wx, wx === 205 ? -300 : -150, 38, 56); }
  c.restore();
}
export function night(c, t, top = C.night, bot = C.night2) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = hash(i * 3.3) * W, y = hash(i * 5.1) * H * .6, a = .5 + .5 * Math.sin(t * 2 + i); c.fillStyle = `rgba(255,246,210,${.35 + .5 * a})`; c.beginPath(); c.arc(x, y, 2 + hash(i) * 2.5, 0, 7); c.fill(); }
}
export function moon(c, x, y, r = 70) { glow(c, x, y, r * 3, 'rgba(255,240,190,.35)'); card(c, ell(x, y, r, r), '#F6E7B2', { sh: 0, rim: 5 }); }
export function sunsky(c, top = '#BFD8DA', bot = '#F0DFB8') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
// mapa impreso de Italia (forma aproximada, a mano)
const IT = [[0.105, 0.321], [0.203, 0.264], [0.266, 0.292], [0.301, 0.349], [0.315, 0.406], [0.407, 0.481], [0.463, 0.547], [0.533, 0.566], [0.575, 0.604], [0.617, 0.623], [0.673, 0.673], [0.701, 0.745], [0.677, 0.858], [0.708, 0.877], [0.778, 0.764], [0.785, 0.637], [0.866, 0.698], [0.876, 0.665], [0.838, 0.618], [0.761, 0.573], [0.694, 0.528], [0.715, 0.5], [0.631, 0.491], [0.575, 0.447], [0.526, 0.34], [0.461, 0.296], [0.442, 0.17], [0.545, 0.146], [0.54, 0.066], [0.421, 0.019], [0.315, 0.038], [0.21, 0.075], [0.07, 0.123], [0.042, 0.198], [0.07, 0.283]];
const SIC = [[0.449, 0.887], [0.512, 0.849], [0.673, 0.84], [0.638, 0.962], [0.582, 0.991], [0.463, 0.906]], SAR = [[0.168, 0.774], [0.252, 0.755], [0.266, 0.594], [0.224, 0.561], [0.154, 0.594], [0.168, 0.689]];
export const ITP = { pietrelcina: [0.62, 0.566], sgr: [0.675, 0.519], roma: [0.456, 0.5] };
export function sea(c) {
  c.fillStyle = C.sky; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(43,34,25,.22)'; c.lineWidth = 2; c.setLineDash([10, 10]);
  for (let x = 0; x < W; x += 160) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y < H; y += 160) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.setLineDash([]);
}
export function italy(c, x, y, s, fill = C.sand) {
  const P = IT.map(([a, b]) => [x + a * s, y + b * s]);
  c.save(); c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.lineJoin = 'round';
  for (let k = 6; k >= 1; k--) { c.lineWidth = k * 18; c.strokeStyle = 'rgba(43,34,25,.28)'; c.stroke(); c.lineWidth = k * 18 - 4; c.strokeStyle = C.sky; c.stroke(); }
  c.restore();
  card(c, poly(P), fill, { sh: 4, ink: 3 });
  card(c, poly(SIC.map(([a, b]) => [x + a * s, y + b * s])), fill, { sh: 4, ink: 3 });
  card(c, poly(SAR.map(([a, b]) => [x + a * s, y + b * s])), fill, { sh: 4, ink: 3 });
  c.save(); c.globalAlpha = .9; c.translate(x + .08 * s, y + .9 * s);
  c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.moveTo(0, -60); c.lineTo(0, 60); c.stroke();
  txt(c, 'N', 0, -80, { font: `34px 'IM Fell English'` }); c.restore();
}
export const itAt = (x, y, s, k) => [x + ITP[k][0] * s, y + ITP[k][1] * s];
export function mapPin(c, x, y, u, col = C.red) {
  const k = Math.min(1, Math.max(0, u / .3)); if (k <= 0) return;
  const dy = (1 - k) * -120; c.save(); c.translate(x, y + dy);
  card(c, cc => { cc.moveTo(0, 0); cc.lineTo(-18, -40); cc.arc(0, -46, 20, Math.PI * .85, Math.PI * .15); cc.closePath(); }, col, { sh: 4, rim: 5 });
  c.fillStyle = C.white; c.beginPath(); c.arc(0, -46, 7, 0, 7); c.fill(); c.restore();
}
export function plane(c, x, y, s = 1, d = 1, col = '#5E6676') {
  c.save(); c.translate(x, y); c.scale(s * d, s);
  card(c, poly([[-170, 0], [150, -16], [190, 0], [150, 16]]), col, { sh: 6 });
  card(c, poly([[-30, -6], [40, -6], [-20, -150], [-70, -150]]), col, { sh: 6 }); card(c, poly([[-30, 6], [40, 6], [-20, 150], [-70, 150]]), col, { sh: 6 });
  card(c, poly([[-170, 0], [-130, 0], [-160, -60], [-185, -60]]), col, { sh: 4 });
  c.fillStyle = C.white; c.beginPath(); c.arc(-40, -100, 16, 0, 7); c.fill(); c.restore();
}
export function bomb(c, x, y, s = 1) { card(c, ell(x, y, 14 * s, 30 * s), '#2E2E34', { sh: 3, rim: 4 }); }
export function table(c, x, y, w = 520, col = '#6A4A30') { card(c, rect(x - w / 2, y - 26, w, 26), col, { sh: 6 }); card(c, rect(x - w / 2 + 20, y, 24, 180), col, { sh: 4 }); card(c, rect(x + w / 2 - 44, y, 24, 180), col, { sh: 4 }); }
export function letter(c, x, y, r = 0, s = 1, lines = 5) {
  c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); card(c, rect(-90, -120, 180, 240), C.white, { sh: 5, ink: 2 });
  c.strokeStyle = 'rgba(43,34,25,.6)'; c.lineWidth = 3; for (let i = 0; i < lines; i++) { c.beginPath(); c.moveTo(-60, -80 + i * 32); c.lineTo(60 - (i % 2) * 30, -80 + i * 32); c.stroke(); }
  c.restore();
}
export function bedRoom(c, x, y, sheet = '#F2EBDC') {
  card(c, rect(x - 330, y - 170, 40, 230), '#5A3A24', { sh: 5 });
  card(c, rect(x - 330, y - 40, 680, 60), '#5A3A24', { sh: 5 });
  card(c, rect(x - 300, y - 90, 630, 60), sheet, { sh: 4 });
}
export function calendar(c, x, y, s, top = C.red) {
  c.save(); c.translate(x, y); card(c, rect(-110, -130, 220, 260), C.white, { sh: 6, ink: 3 }); c.fillStyle = top; c.fillRect(-108, -128, 216, 56);
  txt(c, s, 0, 34, { font: `${s.length > 4 ? 60 : 92}px 'Lilita One'` }); for (const px of [-60, 60]) pin(c, px, -128, 8); c.restore();
}
export function clock(c, x, y, r, a) {
  card(c, ell(x, y, r, r), C.white, { sh: 6, ink: 5 });
  for (let i = 0; i < 12; i++) { const q = i / 12 * 6.283; c.fillStyle = C.ink; c.fillRect(x + Math.cos(q) * r * .8 - 3, y + Math.sin(q) * r * .8 - 3, 6, 6); }
  c.strokeStyle = C.ink; c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a / 12 - 1.57) * r * .5, y + Math.sin(a / 12 - 1.57) * r * .5); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a - 1.57) * r * .75, y + Math.sin(a - 1.57) * r * .75); c.stroke(); pin(c, x, y, 9);
}
export function dome(c, x, y, s = 1, col = '#B8AE98') {
  c.save(); c.translate(x, y); c.scale(s, s);
  card(c, rect(-420, -180, 840, 180), col, { sh: 7 });
  for (let i = 0; i < 8; i++) { c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-390 + i * 105, -170, 22, 170); }
  card(c, rect(-180, -330, 360, 160), col, { sh: 6 });
  card(c, cc => { cc.moveTo(-200, -320); cc.quadraticCurveTo(-200, -560, 0, -580); cc.quadraticCurveTo(200, -560, 200, -320); cc.closePath(); }, '#9AA8A2', { sh: 6 });
  card(c, rect(-28, -650, 56, 80), col, { sh: 4 }); card(c, rect(-6, -720, 12, 70), C.gold, { sh: 2, rim: 3 }); card(c, rect(-24, -700, 48, 12), C.gold, { sh: 2, rim: 3 });
  c.restore();
}
export function crowd(c, n, y0, y1, u, seed = 1, sc = .38, walk = 0) {
  const cols = ['#B5684A', '#6B7A8E', '#8A6A9A', '#C99A4A', '#5E7A5E', '#3E4652', '#A8262A', '#7E5A38'];
  const arr = [];
  for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * hash(i * 1.7 + seed), x = ((hash(i * 9.1 + seed) * W * 1.2 + walk * u * (40 + 30 * hash(i))) % (W + 200)) - 100; arr.push([y, x, i]); }
  arr.sort((a, b) => a[0] - b[0]);
  for (const [y, x, i] of arr) {
    const s = sc * (.6 + .6 * (y - y0) / Math.max(1, y1 - y0)), b = Math.abs(Math.sin(Math.floor(u * 12) * .5 + i)) * 6 * walk;
    card(c, rrect(x - 40 * s, y - 230 * s - b, 80 * s, 200 * s, 26 * s), cols[i % cols.length], { sh: 2, rim: 4 });
    card(c, ell(x, y - 270 * s - b, 44 * s, 44 * s), C.skin, { sh: 2, rim: 4 });
    c.fillStyle = i % 3 ? '#3A2A1E' : '#6A4A2A'; c.beginPath(); c.arc(x, y - 280 * s - b, 44 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
  }
}
export { hills, glow, place };
