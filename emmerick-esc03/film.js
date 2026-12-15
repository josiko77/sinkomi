// Visiones Ocultas · Ep.1 · Escena 3 — Impasto Oil Painting
import { Impasto, Strokes, hex, KNIFE, DAB } from './engine/impasto.js';
import { buildDoor, buildSew, buildOrgan, buildCoins, W, H } from './scenes.js';
import { lerp, clamp, ss, seg, eio, hash } from './common.js';
import { DUR, CUT } from './timeline.js';
export { DUR };
let E, dyn, PL = {};
const ID = [1, 0, 0, 1, 0, 0];
export async function setup(canvas) {
  const FAST = new URLSearchParams(location.search).get('fast') === '1'; E = FAST ? new Impasto(canvas, { W: 1280, H: 720, ss: 1 }) : new Impasto(canvas); E.VS = FAST ? 1280 / 1920 : 1; dyn = new Strokes(4096);
  const up = b => ({ b: E.batch(b.st.data()), tex: E.texture(b.ref.ctx.canvas) });
  PL.ajar = up(buildDoor('ajar', 90)); PL.shut = up(buildDoor('shut', 94)); PL.open = up(buildDoor('open', 95));
  PL.sew = up(buildSew()); PL.organ = up(buildOrgan()); PL.coins = up(buildCoins());
  return frame;
}
function plate(pl, cam, o = {}) {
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
  const seq = [['ajar', 0, CUT.shut], ['shut', CUT.shut, CUT.sew], ['sew', CUT.sew, CUT.organ], ['organ', CUT.organ, CUT.coins], ['coins', CUT.coins, CUT.welcome], ['open', CUT.welcome, DUR]];
  for (const [name, a, b] of seq) {
    if (t < a || t >= b + 1.0) continue;
    const k = eio(seg(t, a, b));
    let cam = { x: W / 2, y: H / 2, zoom: 1 };
    if (name === 'ajar') cam = { x: lerp(W / 2 - 100, W / 2 + 40, k), y: H / 2, zoom: lerp(1.0, 1.18, k) };
    if (name === 'shut') cam = { x: lerp(W / 2 + 20, W / 2 - 120, k), y: lerp(H / 2, H / 2 + 30, k), zoom: lerp(1.1, 1.0, k) };
    if (name === 'sew') cam = { x: lerp(W / 2 + 40, 1060, k), y: lerp(H / 2 + 30, 760, k), zoom: lerp(1.0, 1.35, k) };
    if (name === 'organ') cam = { x: lerp(W / 2, 1020, k), y: lerp(H / 2 + 40, 800, k), zoom: lerp(1.0, 1.4, k) };
    if (name === 'coins') cam = { x: lerp(W / 2 - 100, W / 2 + 100, k), y: H / 2 + 40, zoom: lerp(1.05, 1.18, k) };
    if (name === 'open') cam = { x: lerp(W / 2 + 80, 1180, k), y: lerp(H / 2 + 60, 700, k), zoom: lerp(1.0, 1.28, k) };
    plate(PL[name], cam, { t, appear: a === 0 ? undefined : a });
    if (name === 'sew') flame(564, 626, t, .8, 1);
    flush({ t, cam });
    if (name === 'open') { const g = ss(seg(t, CUT.welcome + 2, CUT.welcome + 5)); post = { ...post, expo: 1.03 + .08 * g, lightCol: [1, .94, .8] }; post = { ...post, expo: post.expo * (1 - ss(seg(t, DUR - 1.4, DUR)) * .95) }; }
  }
  E.finish(post);
}
