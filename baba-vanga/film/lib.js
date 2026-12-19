// Padre Pío · estilo "cómic de papel recortado" dibujado en código (Canvas 2D)
export const W = 1920, H = 1080;
export const C = {
  paper: '#F1E8D2', ink: '#2B2219', red: '#C8463A', brass: '#D9B158', table: '#7B6A57', cap: '#F5E9C4',
  rim: '#F8F0DE', habit: '#6E4B31', habitL: '#86603F', glove: '#4A3222', skin: '#E9C49C', skinD: '#C99D74',
  sky: '#A6CCD3', night: '#27324A', night2: '#3A4766', sand: '#D8C08E', sage: '#9DAF86', brick: '#B5684A', ochre: '#C99A4A',
  stone: '#BDB29C', blood: '#A8262A', white: '#FBF7EC', gold: '#E6B84A', black: '#1E1A1A', grey: '#7E7F86'
};
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const ss = x => x * x * (3 - 2 * x);
export const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const lerp = (a, b, k) => a + (b - a) * k;
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// rebote con sobrepaso (para golpes de papel)
export const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
export const twos = t => Math.floor(t * 12) / 12;   // muñecos "en dos": 12 poses por segundo

// recorte de papel: borde crema + sombra corta + relleno plano
export function card(c, path, fill, o = {}) {
  const sh = o.sh ?? 4, rim = o.rim ?? 7;
  c.save();
  c.beginPath(); path(c);
  if (sh) { c.shadowColor = 'rgba(30,20,10,' + (o.sha ?? .35) + ')'; c.shadowOffsetX = sh * .8; c.shadowOffsetY = sh; c.shadowBlur = sh * 1.2; }
  if (rim) { c.lineJoin = 'round'; c.lineWidth = rim; c.strokeStyle = o.rimc || C.rim; c.stroke(); }
  c.shadowColor = 'transparent';
  c.fillStyle = fill; c.fill();
  if (o.ink) { c.lineWidth = o.ink; c.strokeStyle = C.ink; c.stroke(); }
  c.restore();
}
export const rect = (x, y, w, h) => c => c.rect(x, y, w, h);
export const ell = (x, y, rx, ry, r = 0) => c => c.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
export const poly = pts => c => { c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.closePath(); };
export const rrect = (x, y, w, h, r) => c => c.roundRect(x, y, w, h, r);
export function pin(c, x, y, r = 6) {
  c.save(); c.fillStyle = C.brass; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = '#F3D98A'; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .35, 0, 7); c.fill(); c.restore();
}
// borde de papel cortado a mano (puntos con jitter)
export function cutline(x0, x1, yf, seed, step = 60) {
  const pts = []; for (let x = x0, i = 0; x <= x1 + step; x += step, i++) pts.push([Math.min(x, x1), yf(Math.min(x, x1)) + (hash(seed + i) - .5) * 6]);
  return pts;
}
export function hills(c, y, amp, color, seed, o = {}) {
  const pts = cutline(-40, W + 40, x => y - amp * (.5 + .5 * Math.sin(x / (o.wl || 380) + seed)) - amp * .35 * Math.sin(x / 170 + seed * 2), seed, 40);
  pts.push([W + 40, H + 40], [-40, H + 40]); card(c, poly(pts), color, { sh: o.sh ?? 6, rim: 6 });
}
export function glow(c, x, y, r, col, a = 1) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a;
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
// texto
export function txt(c, s, x, y, o = {}) {
  c.save(); c.font = o.font || `64px 'IM Fell English'`; c.fillStyle = o.col || C.ink; c.textAlign = o.al || 'center'; c.textBaseline = 'middle';
  if (o.ls) c.letterSpacing = o.ls + 'px';
  if (o.rot) { c.translate(x, y); c.rotate(o.rot); x = 0; y = 0; }
  if (o.a !== undefined) c.globalAlpha = o.a;
  c.fillText(s, x, y); c.restore();
}
// etiqueta de año, pegada arriba a la izquierda
export function yearTag(c, s, u, x = 120, y = 110) {
  const k = pop(seg(u, .15, .55)); if (k <= 0) return;
  c.save(); c.font = `60px 'Lilita One'`; const hw = Math.max(120, c.measureText(s).width / 2 + 40);
  c.translate(x + hw, y + 50); c.rotate(-.03); c.scale(k, k);
  card(c, rect(-hw, -50, hw * 2, 100), C.cap, { sh: 5, ink: 3 });
  txt(c, s, 0, 2, { font: `60px 'Lilita One'` });
  c.fillStyle = C.ink; c.fillRect(-80, 34, 160, 3);
  c.restore();
}
// nombre de lugar impreso
export const place = (c, s, x, y, size = 44, a = 1, col) => txt(c, s.toUpperCase(), x, y, { font: `${size}px 'IM Fell English'`, ls: size * .22, a, col });
// letrero de papel (nombres de personas, datos)
export function slip(c, s, x, y, u, o = {}) {
  const k = pop(seg(u, 0, .4)); if (k <= 0) return;
  const F = o.lil ? 'Lilita One' : 'IM Fell English'; c.save(); c.font = `${o.size || 40}px '${F}'`; const w = c.measureText(s).width + 60, h = (o.size || 40) * 1.7;
  c.translate(x, y); c.rotate(o.rot ?? .02); c.scale(k, k);
  card(c, rect(-w / 2, -h / 2, w, h), o.fill || C.cap, { sh: 4, ink: 2.5 });
  txt(c, s, 0, 3, { font: `${o.size || 40}px '${F}'`, col: o.col || C.ink });
  c.restore();
}
// bocadillo
export function bubble(c, s, x, y, tx, ty, u, o = {}) {
  const k = pop(seg(u, 0, .35)); if (k <= 0) return;
  const size = o.size || 46; c.save(); c.font = `${size}px 'Lilita One'`;
  const lines = s.split('\n'); const w = Math.max(...lines.map(l => c.measureText(l).width)) + 80, h = lines.length * size * 1.15 + 50;
  c.translate(x, y); c.scale(k, k);
  const path = cc => { cc.roundRect(-w / 2, -h / 2, w, h, 40); cc.moveTo(-30, h / 2 - 4); cc.lineTo((tx - x), (ty - y)); cc.lineTo(30, h / 2 - 4); };
  card(c, path, C.white, { sh: 5, ink: 4 });
  c.fillStyle = C.white; c.beginPath(); c.roundRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4, 38); c.fill();
  lines.forEach((l, i) => txt(c, l, 0, (i - (lines.length - 1) / 2) * size * 1.15 + 4, { font: `${size}px 'Lilita One'`, col: o.col || C.ink }));
  c.restore();
}
// sello rojo que golpea el papel
export function stamp(c, s, x, y, u, o = {}) {
  if (u < 0) return; const k = u < .18 ? lerp(2.2, 1, ss(u / .18)) : 1;
  const size = o.size || 70; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.12); c.scale(k, k); c.globalAlpha = clamp(u / .1) * .92;
  c.font = `${size}px 'Lilita One'`; const w = c.measureText(s).width + 70, h = size * 1.5;
  if (o.bg !== 0) { c.fillStyle = o.bg || 'rgba(245,233,196,.93)'; c.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); }
  c.strokeStyle = o.col || C.red; c.lineWidth = 9; c.strokeRect(-w / 2, -h / 2, w, h); c.lineWidth = 3; c.strokeRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28);
  txt(c, s, 0, 4, { font: `${size}px 'Lilita One'`, col: o.col || C.red });
  c.restore();
}
// líneas de impacto de tinta
export function burst(c, x, y, u, r = 120) {
  if (u < 0 || u > .5) return; const k = u / .5; c.save(); c.strokeStyle = C.ink; c.lineWidth = 6; c.globalAlpha = 1 - k;
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .2; c.beginPath(); c.moveTo(x + Math.cos(a) * r * (.8 + k), y + Math.sin(a) * r * (.8 + k)); c.lineTo(x + Math.cos(a) * r * (1.3 + k), y + Math.sin(a) * r * (1.3 + k)); c.stroke(); }
  c.restore();
}
