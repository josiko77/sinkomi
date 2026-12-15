// Visiones Ocultas · Ep.1 — película genérica: cada escena define sus planos en shots.js
import { Impasto, Strokes, hex, KNIFE, DAB } from './engine/impasto.js';
import { SHOTS, DUR, FINAL_FADE } from './shots.js';
import { lerp, clamp, ss, seg, eio, hash } from './common.js';
export { DUR };
const W = 1920, H = 1080, ID = [1, 0, 0, 1, 0, 0];
let E, dyn, PL = {};
export async function setup(canvas) {
  const FAST = new URLSearchParams(location.search).get('fast') === '1';
  E = FAST ? new Impasto(canvas, { W: 1280, H: 720, ss: 1 }) : new Impasto(canvas); E.VS = FAST ? 1280 / 1920 : 1;
  dyn = new Strokes(4096);
  for (const s of SHOTS) { const b = s.build(); PL[s.id] = { b: E.batch(b.st.data()), tex: E.texture(b.ref.ctx.canvas) }; }
  return frame;
}
function plate(pl, cam, o) {
  const inTrans = o.appear !== undefined && o.t < o.appear + 1.0;
  const ua = o.appear === undefined ? 1 : seg(o.t, o.appear + .55, o.appear + 1.0);
  if (ua > 0) E.under(pl.tex, W, H, { t: o.t, cam, M: ID, grey: 0, alpha: ua });
  E.draw(pl.b, { t: o.t, cam, M: ID, grey: 0, reveal: 1e6, appear: inTrans ? o.appear : -1e6, appDur: .9 });
}
const flush = o => { if (dyn.n) E.drawNow(dyn.data(), { grey: 0, ...o }); dyn.clear(); };
const flick = t => clamp(.78 + .22 * Math.sin(t * 9.1) * .6 + .14 * Math.sin(t * 17.3 + 1) + .1 * Math.sin(t * 5.2 + 2), .45, 1.12);
function flame(x, y, t, sc = 1, seed = 0) {
  const f = flick(t + seed), up = 1 + .12 * Math.sin(t * 7 + seed), wob = Math.sin(t * 6.3 + seed) * 3;
  dyn.push({ x: x + wob * .5, y: y - 4 * sc, ang: 1.5708, len: 70 * f * up * sc, wid: 34 * f * sc, c: hex('#f08a28'), c2: hex('#ffb040'), type: DAB, seed: 3 + seed, hgt: .6 });
  dyn.push({ x: x + wob * .3, y: y - 6 * sc, ang: 1.5708, len: 48 * f * up * sc, wid: 22 * f * sc, c: hex('#ffd060'), c2: hex('#ffe9a0'), type: DAB, seed: 4 + seed, hgt: .9 });
  dyn.push({ x, y: y + 2 * sc, ang: 1.5708, len: 22 * f * sc, wid: 12 * f * sc, c: hex('#fff6dc'), type: DAB, seed: 5 + seed, hgt: 1.1 });
}
function frame(t) {
  E.begin();
  let post = { light: [-.55, -.6, .7], norm: 3.2, expo: 1.0, sat: 1.05, vig: .32, lightCol: [1, .9, .74], spec: .2 };
  SHOTS.forEach((s, i) => {
    const end = i + 1 < SHOTS.length ? SHOTS[i + 1].from : DUR;
    if (t < s.from || t >= end + 1.0) return;
    const k = eio(seg(t, s.from, end));
    const c = s.cam(k);
    const cam = { x: c[0], y: c[1], zoom: c[2] };
    plate(PL[s.id], cam, { t, appear: s.from === 0 ? undefined : s.from });
    (s.flames || []).forEach(([x, y, sc, sd]) => flame(x, y, t, sc, sd));
    if (s.motes) { const m = s.motes; const v = ss(seg(t, m.a, m.a + 2.5)) * (1 - ss(seg(t, m.b - 2.5, m.b))); for (let j = 0; j < 20; j++) { const ph = (t * .06 + hash(j * 2.7)) % 1, x = m.x + (hash(j * 4.3) - .5) * 520 + Math.sin(t * .7 + j) * 18, y = m.y - ph * 560; dyn.push({ x, y, ang: .3, len: 18 + hash(j) * 14, wid: 14 + hash(j + 4) * 10, c: hex('#fff0b0'), c2: hex('#ffd070'), type: DAB, seed: 400 + j, alpha: .55 * v * Math.sin(ph * 3.14159), hgt: .7 }); } }
    flush({ t, cam });
    if (s.post) post = { ...post, ...s.post(k, t) };
  });
  post = { ...post, expo: post.expo * (1 - ss(seg(t, DUR - FINAL_FADE, DUR)) * .95) };
  E.finish(post);
}
