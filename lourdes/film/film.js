// Visiones Ocultas · Padre Pío — una página de cómic de papel: cada viñeta es un momento, la cámara pasa de una a otra
import { W, H, C, seg, ss, eio, hash, clamp } from './lib.js';
import { SHOTS } from './shots.js';
import { TL, DUR } from './tl.js';
import { thumb } from './thumb.js';
export { DUR };
const M = 30, FR = 7; // margen de la viñeta y grosor del marco
let cv, cx, VS = 1, pc = [], tex, table, S = [];
const mk = () => { const k = document.createElement('canvas'); k.width = Math.round(W * VS); k.height = Math.round(H * VS); return k; };
export async function setup(canvas) {
  const FAST = new URLSearchParams(location.search).get('fast') === '1';
  VS = FAST ? 1280 / 1920 : 1; cv = canvas; cv.width = Math.round(W * VS); cv.height = Math.round(H * VS); cx = cv.getContext('2d');
  await Promise.all([`60px 'Lilita One'`, `40px 'IM Fell English'`, `40px Fredoka`].map(f => document.fonts.load(f)));
  pc = [mk(), mk()];
  // textura de papel: manchas + fibras + grano
  tex = mk(); const tc = tex.getContext('2d'), w = tex.width, h = tex.height, id = tc.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const m = 18 * Math.sin(x * .011 + Math.sin(y * .007) * 2) * Math.sin(y * .013 + x * .002), g = (Math.random() - .5) * 26;
    const v = clamp(232 + m * .5 + g, 190, 255), i = (y * w + x) * 4; id.data[i] = v; id.data[i + 1] = v - 4; id.data[i + 2] = v - 12; id.data[i + 3] = 255;
  }
  tc.putImageData(id, 0, 0); tc.strokeStyle = 'rgba(120,100,70,.10)'; tc.lineWidth = 1;
  for (let i = 0; i < 900; i++) { const x = Math.random() * w, y = Math.random() * h, a = Math.random() * 6.3, l = 6 + Math.random() * 22; tc.beginPath(); tc.moveTo(x, y); tc.quadraticCurveTo(x + Math.cos(a + 1) * l * .5, y + Math.sin(a + 1) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); tc.stroke(); }
  S = SHOTS.map((s, i) => ({ ...s, from: i === 0 ? 0 : TL[s.at][0] + (s.off || 0) - .35, first: s.part }));
  S.forEach((s, i) => s.to = i + 1 < S.length ? S[i + 1].from : DUR);
  const TH = +new URLSearchParams(location.search).get('thumb');
  if (TH) return () => { const c = cx; c.setTransform(VS, 0, 0, VS, 0, 0); thumb(c, TH); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .45; c.drawImage(tex, 0, 0); c.restore(); };
  return frame;
}
function panel(k, s, t) {
  const c = pc[k].getContext('2d'); c.setTransform(VS, 0, 0, VS, 0, 0);
  const u = t - s.from, d = s.to - s.from, z = 1 + .045 * ss(clamp(u / Math.max(d, 1)));
  c.fillStyle = C.paper; c.fillRect(0, 0, W, H);
  c.save(); const px = s.push ? s.push[0] : W / 2, py = s.push ? s.push[1] : H / 2;
  c.translate(px, py); c.scale(z, z); c.translate(-px, -py);
  s.draw(c, u, d, t); c.restore();
  return pc[k];
}
function place(img, ox, shake) {
  const c = cx; c.save(); c.setTransform(VS, 0, 0, VS, 0, 0); c.translate(ox + shake[0], shake[1]);
  c.fillStyle = C.ink; c.fillRect(M - FR, M - FR, W - 2 * M + 2 * FR, H - 2 * M + 2 * FR);
  c.drawImage(img, 0, 0, img.width, img.height, M, M, W - 2 * M, H - 2 * M); c.restore();
}
function frame(t) {
  const c = cx; c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = C.paper; c.fillRect(0, 0, cv.width, cv.height);
  let i = S.length - 1; while (i > 0 && S[i].from > t) i--;
  const s = S[i], TR = s.first ? .75 : .55, k = i > 0 ? eio(seg(t, s.from, s.from + TR)) : 1;
  const sh = s.shake ? s.shake(t - s.from) : 0, shake = [sh * (hash(Math.floor(t * 24)) - .5) * 30, sh * (hash(Math.floor(t * 24) + 9) - .5) * 30];
  const G = W + 60;
  if (k < 1) place(panel(1, S[i - 1], t), -k * G, [0, 0]);
  place(panel(0, s, t), (1 - k) * G, shake);
  if (k < 1 && s.first) { // líneas de velocidad sobre el canal
    c.save(); c.setTransform(VS, 0, 0, VS, 0, 0); c.strokeStyle = C.ink; c.globalAlpha = Math.sin(k * Math.PI) * .7; c.lineWidth = 4;
    for (let j = 0; j < 26; j++) { const y = hash(j * 3.1) * H, x = (1 - k) * G - 200 + hash(j * 7.7) * 300; c.beginPath(); c.moveTo(x - 300 - hash(j) * 400, y); c.lineTo(x, y); c.stroke(); }
    c.restore();
  }
  // papel encima de todo
  c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .55; c.drawImage(tex, 0, 0); c.restore();
  const vf = seg(t, DUR - 1.8, DUR) + (1 - seg(t, 0, .6));
  if (vf > 0) { c.fillStyle = `rgba(14,10,8,${clamp(vf)})`; c.fillRect(0, 0, cv.width, cv.height); }
}
