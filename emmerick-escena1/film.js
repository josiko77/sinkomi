// Visiones Ocultas · Ep.1 · Escena 1 — Impasto Oil Painting
import { Impasto, Strokes, hex, KNIFE, DAB } from './engine/impasto.js';
import { buildRoom, buildFace, buildMan, buildTitleCard, W, H, ROOM, FACE, MAN } from './scenes.js';
import { lerp, clamp, ss, seg, eio, hash } from './common.js';
import { DUR, CUT, TITLE_AT } from './timeline.js';
export { DUR };

let E, dyn, sub, PL = {};
const ID = [1, 0, 0, 1, 0, 0];

export async function setup(canvas) {
  await document.fonts.load('500 150px "Cormorant SC"'); await document.fonts.load('italic 600 40px "Cormorant Garamond"');
  E = new Impasto(canvas); dyn = new Strokes(4096);
  const up = b => ({ b: E.batch(b.st.data()), tex: E.texture(b.ref.ctx.canvas) });
  PL.room = up(buildRoom()); PL.face = up(buildFace()); PL.man = up(buildMan()); PL.title = up(buildTitleCard());
  sub = document.createElement('div');
  sub.style.cssText = 'position:fixed;left:0;right:0;top:690px;text-align:center;font-family:"Cormorant Garamond",serif;font-style:italic;font-weight:600;font-size:44px;letter-spacing:.06em;color:#ecd7a8;opacity:0;text-shadow:0 2px 8px rgba(0,0,0,.6)';
  sub.textContent = 'Episodio 1 · Ana Catalina Emmerick';
  document.body.appendChild(sub);
  return frame;
}

const flick = t => clamp(.78 + .22 * Math.sin(t * 9.1) * .6 + .14 * Math.sin(t * 17.3 + 1) + .1 * Math.sin(t * 5.2 + 2), .45, 1.12);
function flame(x, y, t, sc = 1, seed = 0) {
  const f = flick(t + seed), up = 1 + .12 * Math.sin(t * 7 + seed), wob = Math.sin(t * 6.3 + seed) * 3 + Math.sin(t * 11.1) * 1.5;
  dyn.push({ x: x + wob * .5, y: y - 4 * sc, ang: 1.5708, len: 70 * f * up * sc, wid: 34 * f * sc, c: hex('#f08a28'), c2: hex('#ffb040'), type: DAB, seed: 3 + seed, hgt: .6 });
  dyn.push({ x: x + wob * .3, y: y - 6 * sc, ang: 1.5708, len: 48 * f * up * sc, wid: 22 * f * sc, c: hex('#ffd060'), c2: hex('#ffe9a0'), type: DAB, seed: 4 + seed, hgt: .9 });
  dyn.push({ x, y: y + 2 * sc, ang: 1.5708, len: 22 * f * sc, wid: 12 * f * sc, c: hex('#fff6dc'), type: DAB, seed: 5 + seed, hgt: 1.1 });
}
function plate(pl, cam, o = {}) {
  const inTrans = o.appear !== undefined && o.t < o.appear + 1.0;
  const ua = o.appear === undefined ? 1 : seg(o.t, o.appear + .55, o.appear + 1.0);
  if (ua > 0) E.under(pl.tex, W, H, { t: o.t, cam, M: ID, grey: 0, alpha: ua });
  E.draw(pl.b, { t: o.t, cam, M: ID, grey: 0, reveal: 1e6, appear: inTrans ? o.appear : -1e6, appDur: .9 });
}
const flush = (o) => { if (dyn.n) E.drawNow(dyn.data(), { grey: 0, ...o }); dyn.clear(); };

function frame(t) {
  E.begin();
  let post = { light: [-.55, -.6, .7], norm: 3.2, expo: 1.0, sat: 1.05, vig: .34, lightCol: [1, .88, .68], spec: .2 };

  // ---- Plano A: la habitación, empuje lento hacia su cara (0 – 17.6 s)
  const kA = eio(seg(t, .6, 17.2));
  const camA = { x: lerp(W / 2, ROOM.CX - 80, kA), y: lerp(H / 2, ROOM.CY + 10, kA), zoom: lerp(1.0, 1.85, kA) };
  if (t < CUT.face + 1.0) {
    plate(PL.room, camA, { t });
    flame(ROOM.FX, ROOM.FY, t); flush({ t, cam: camA });
  }
  // ---- Plano B: primer plano, la luz de las visiones (17.4 – 30.4 s)
  if (t >= CUT.face && t < CUT.man + 1.0) {
    const kB = eio(seg(t, CUT.face, CUT.man));
    const camB = { x: lerp(W / 2 + 40, W / 2 + 10, kB), y: lerp(H / 2 + 10, H / 2 - 20, kB), zoom: lerp(1.0, 1.28, kB) };
    plate(PL.face, camB, { t, appear: CUT.face });
    // motas de luz dorada que suben despacio: "ve cosas de hace dos mil años"
    const vis = ss(seg(t, 18.4, 21)) * (1 - ss(seg(t, 28.6, 30.2)));
    for (let i = 0; i < 26; i++) {
      const ph = (t * .05 + hash(i * 2.1)) % 1, x0 = 420 + hash(i * 3.7) * 1100, y = 900 - ph * 820, x = x0 + Math.sin(t * .6 + i) * 24;
      dyn.push({ x, y, ang: .4 + hash(i) * 1.4, len: 16 + hash(i + 8) * 16, wid: 14 + hash(i + 3) * 12, c: hex('#ffd98a'), c2: hex('#f0a850'), type: DAB, seed: 200 + i, alpha: .5 * vis * Math.sin(ph * 3.14159), hgt: .7 });
    }
    flush({ t, cam: camB });
  }
  // ---- Plano C: Brentano escribe junto a la cama (30.2 – 45.4 s)
  if (t >= CUT.man && t < CUT.title + 1.0) {
    const kC = eio(seg(t, CUT.man, CUT.title));
    const camC = { x: lerp(W / 2, 1000, kC), y: lerp(H / 2, 570, kC), zoom: lerp(1.0, 1.4, kC) };
    plate(PL.man, camC, { t, appear: CUT.man });
    flame(633, 606, t, .8, 2); flush({ t, cam: camC });
    // la pluma se mueve un poco sobre el papel
    const w = Math.sin(t * 2.6) * 10;
    dyn.push({ x: MAN.X - 300 + w, y: 756, ang: .1, len: 40, wid: 4, c: hex('#2a1a12'), type: DAB, seed: 91, alpha: .8, hgt: .5 });
    flush({ t, cam: camC });
  }
  // ---- Plano D: tarjeta de título en el centro (45.0 – 57 s)
  if (t >= CUT.title) {
    const camD = { x: W / 2, y: H / 2, zoom: lerp(1.0, 1.06, ss(seg(t, CUT.title, 56))) };
    plate(PL.title, camD, { t, appear: CUT.title });
    flame(960, 846, t, 1, 4); flush({ t, cam: camD });
    // luz rasante al aparecer el título
    const g = ss(seg(t, TITLE_AT, TITLE_AT + 1.2)) * (1 - ss(seg(t, TITLE_AT + 1.4, TITLE_AT + 3.2)) * .7);
    post = { ...post, light: [lerp(-.55, -.9, g), lerp(-.6, -.2, g), lerp(.7, .3, g)], norm: lerp(3.2, 6.8, g), expo: lerp(1.0, 1.08, g) };
  }
  // luz rasante breve al final del plano A (revelar la cara)
  if (t < CUT.face + 1.0) { const g = ss(seg(t, 13.5, 15.5)) * (1 - ss(seg(t, 16.0, 17.6))); post = { ...post, light: [lerp(-.55, -.85, g), lerp(-.6, -.25, g), lerp(.7, .35, g)], norm: lerp(3.2, 6.0, g) }; }
  E.finish(post);
  sub.style.opacity = String(ss(seg(t, 50.0, 51.2)));
}
