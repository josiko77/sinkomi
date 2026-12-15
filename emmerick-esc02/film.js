// Visiones Ocultas · Ep.1 · Escena 2 — Impasto Oil Painting
import { Impasto, Strokes, hex, KNIFE, DAB } from './engine/impasto.js';
import { buildFarm, buildGirl, buildConvent, W, H, GIRL, CONV } from './scenes.js';
import { lerp, clamp, ss, seg, eio, hash } from './common.js';
import { DUR, CUT } from './timeline.js';
export { DUR };
let E, dyn, PL = {};
const ID = [1, 0, 0, 1, 0, 0];
export async function setup(canvas) {
  const FAST = new URLSearchParams(location.search).get('fast') === '1'; E = FAST ? new Impasto(canvas, { W: 1280, H: 720, ss: 1 }) : new Impasto(canvas); E.VS = FAST ? 1280 / 1920 : 1; dyn = new Strokes(4096);
  const up = b => ({ b: E.batch(b.st.data()), tex: E.texture(b.ref.ctx.canvas) });
  PL.farm = up(buildFarm()); PL.girl = up(buildGirl()); PL.conv = up(buildConvent());
  return frame;
}
function plate(pl, cam, o = {}) {
  const inTrans = o.appear !== undefined && o.t < o.appear + 1.0;
  const ua = o.appear === undefined ? 1 : seg(o.t, o.appear + .55, o.appear + 1.0);
  if (ua > 0) E.under(pl.tex, W, H, { t: o.t, cam, M: ID, grey: 0, alpha: ua });
  E.draw(pl.b, { t: o.t, cam, M: ID, grey: 0, reveal: 1e6, appear: inTrans ? o.appear : -1e6, appDur: .9 });
}
const flush = o => { if (dyn.n) E.drawNow(dyn.data(), { grey: 0, ...o }); dyn.clear(); };
function frame(t) {
  E.begin();
  let post = { light: [-.5, -.55, .75], norm: 2.8, expo: 1.04, sat: 1.06, vig: .28, lightCol: [1, .92, .78], spec: .18 };
  if (t < CUT.girl + 1.0) {   // A: la granja; travelling lento de izquierda a derecha
    const k = eio(seg(t, .3, CUT.girl));
    const cam = { x: lerp(W / 2 - 40, W / 2 + 40, k), y: lerp(H / 2 + 10, H / 2 - 10, k), zoom: lerp(1.0, 1.14, k) };
    plate(PL.farm, cam, { t });
    // humo de la chimenea / niebla: pinceladas largas y pálidas que derivan
    for (let i = 0; i < 10; i++) { const x = ((hash(i * 3.1) * 2200 + t * 14) % 2200) - 140; dyn.push({ x, y: 620 + hash(i + 7) * 40, ang: 0, len: 240 + hash(i) * 160, wid: 18 + hash(i + 2) * 14, c: hex('#fbeed4'), type: KNIFE, seed: 300 + i, alpha: .1, hgt: .15 }); }
    flush({ t, cam });
  }
  if (t >= CUT.girl && t < CUT.convent + 1.0) {   // B: empuje hacia la niña; luz que sube
    const k = eio(seg(t, CUT.girl, CUT.convent));
    const cam = { x: lerp(W / 2 + 60, GIRL.X - 30, k), y: lerp(H / 2 + 40, GIRL.Y - 120, k), zoom: lerp(1.0, 1.7, k) };
    plate(PL.girl, cam, { t, appear: CUT.girl });
    const v = ss(seg(t, 22, 25)) * (1 - ss(seg(t, 33.5, 36)));
    for (let i = 0; i < 22; i++) { const ph = (t * .06 + hash(i * 2.7)) % 1, x = GIRL.X + (hash(i * 4.3) - .5) * 520 + Math.sin(t * .7 + i) * 18, y = GIRL.Y - 120 - ph * 560; dyn.push({ x, y, ang: .3, len: 18 + hash(i) * 14, wid: 14 + hash(i + 4) * 10, c: hex('#fff0b0'), c2: hex('#ffd070'), type: DAB, seed: 400 + i, alpha: .55 * v * Math.sin(ph * 3.14159), hgt: .7 }); }
    flush({ t, cam });
    const g = ss(seg(t, 26, 29)) * (1 - ss(seg(t, 31, 34)));
    post = { ...post, light: [lerp(-.5, -.85, g), lerp(-.55, -.2, g), lerp(.75, .35, g)], norm: lerp(2.8, 5.8, g) };
  }
  if (t >= CUT.convent) {   // C: el convento lejano; empuje muy lento y fundido final
    const k = eio(seg(t, CUT.convent, DUR));
    const cam = { x: lerp(W / 2 - 80, CONV.X - 280, k), y: lerp(H / 2 + 10, 560, k), zoom: lerp(1.0, 1.3, k) };
    plate(PL.conv, cam, { t, appear: CUT.convent });
    flush({ t, cam });
    post = { ...post, expo: post.expo * (1 - ss(seg(t, DUR - 1.4, DUR)) * .95) };
  }
  E.finish(post);
}
