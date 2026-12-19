// Short 9 de Juana: la ropa de hombre y la excusa para quemarla
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, place, yearTag, slip, bubble, stamp, burst, seg, ss, eio, pop, lerp, hash, twos, clamp, pin, hills } from './lib.js';
import { fig, talk, PRIEST, CARD, WOMAN, PEASANT, SOLDIER, ANGEL } from './puppets.js';
import * as S from './scenery.js';
import * as J from './jscenery.js';
import { JOAN, JOAN_GIRL, KING, ENGLISH, FRENCH, BISHOP, ARCH } from './jscenery.js';

const sw = (u, f = 1.2, a = .12) => Math.sin(twos(u) * f) * a;
const darken = (c, a) => { c.fillStyle = `rgba(18,14,20,${a})`; c.fillRect(0, 0, W, H); };
const BURG = { ...ENGLISH, robe: '#6A3A6A', robeL: '#82507F' };
const field = c => { S.sunsky(c, '#B9D6DA', '#F0E2BC'); hills(c, 720, 70, '#A9BC90', 3); hills(c, 880, 40, '#86A06E', 8, { wl: 500 }); };
const ground = (c, col = '#8E7A5A', y = 900) => card(c, rect(-20, y, W + 40, H), col, { sh: 8 });
// estandarte en la mano de Juana (x,y = pies; s = escala de la figura)
const withBanner = (c, x, y, s, u, bs = .75) => J.banner(c, x + 140 * s, y - 132 * s - 300 * bs, bs, u);

export const SHOTS = [
  { at: 'q0_1', part: 1, push: [960, 560], draw(c, u) {
    field(c); ground(c, '#8FA874', 900);
    fig(c, 760, 1020, 1.5, JOAN, { aL: .2, aR: .5, eyes: 'open', mouth: talk(u, u < 3), t: u }); withBanner(c, 760, 1020, 1.5, u, .95);
    stamp(c, 'ROPA DE HOMBRE', 1400, 260, u - .5, { size: 74, rot: -.04 });
    slip(c, 'la excusa para quemarla', 1400, 480, u - 2.6, { size: 48, rot: .02 });
  } },
  { at: 'q1_1', push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466');
    fig(c, 520, 1030, 1.35, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'open', t: u });
    const a = ss(seg(u, 2.0, 3.0));
    c.save(); c.globalAlpha = a; fig(c, 1380, 1030, 1.35, JOAN, { aL: .2, aR: .3, eyes: 'open', t: u }); c.restore();
    txt(c, '→', 950, 700, { font: `160px 'Lilita One'`, col: '#2B2219', a });
    yearTag(c, '17 AÑOS', u - .3); slip(c, 'se cortó el pelo', 520, 300, u - 1.0, { size: 48, rot: -.03 });
  } },
  { at: 'q1_1', off: 5.6, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#8E98A4', '#E6D6B0'); hills(c, 800, 60, '#9AA08A', 5); ground(c, '#7E7A62', 930);
    for (let i = 0; i < 6; i++) if (i !== 3) fig(c, 280 + i * 250, 1030 + (i % 2) * 20, .8, { ...(i % 2 ? ENGLISH : FRENCH), dir: i < 3 ? 1 : -1 }, { aR: .3, step: sw(u + i, 3, .5) });
    fig(c, 910, 1040, 1.3, JOAN, { aL: .2, aR: .3, eyes: 'wide' });
    slip(c, 'así se protegía', 960, 280, u - 1.6, { size: 54, rot: -.02 }); slip(c, 'entre tantos soldados', 960, 380, u - 2.4, { size: 44, rot: .02 });
  } },
  { at: 'q1_2', push: [960, 580], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238');
    fig(c, 520, 1040, 1.4, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'down' }); fig(c, 1380, 1040, 1.3, { ...BISHOP, dir: -1 }, { aR: 1.4 });
    J.scroll(c, 960, 640, .04, .9); stamp(c, 'OBLIGADA A FIRMAR', 960, 200, u - .6, { size: 66, rot: -.03 });
    slip(c, 'y a ponerse un vestido', 520, 340, u - 2.4, { size: 44, rot: -.02 });
  } },
  { at: 'q1_2', off: 4.3, push: [900, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .1);
    fig(c, 960, 1040, 1.45, JOAN, { aL: .2, aR: .3, eyes: 'open', t: u });
    stamp(c, 'OTRA VEZ DE HOMBRE', 960, 210, u - .4, { size: 68, rot: .03 }); slip(c, 'pocos días después', 1500, 480, u - 1.4, { size: 46, rot: .03 });
  } },
  { at: 'q1_2', off: 7.0, push: [900, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .15);
    fig(c, 560, 1040, 1.3, JOAN, { aL: .3, aR: .3, eyes: 'wide', mouth: talk(u, u < 3), t: u }); fig(c, 1400, 1040, 1.2, { ...ENGLISH, dir: -1 }, { aR: 1.2 });
    bubble(c, '«Me quitaron\nel vestido»', 1400, 300, 640, 560, u - .3, { size: 56 });
  } },
  { at: 'q1_3', part: 1, push: [960, 580], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238');
    for (let i = 0; i < 3; i++) fig(c, 420 + i * 560, 1040, 1.1, i % 2 ? { ...BISHOP, dir: 1 } : { ...PRIEST, dir: -1 }, { aL: .1, aR: .1, eyes: 'closed', tilt: .1 });
    J.scroll(c, 960, 450, -.04, .8); stamp(c, 'REINCIDENTE', 960, 110, u - .5, { size: 90, rot: -.04 }); darken(c, .1 + .2 * ss(seg(u, 1, 3)));
  } },
  { at: 'q1_3', off: 3.6, push: [960, 560], draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); hills(c, 900, 30, '#8A8272', 3); ground(c, '#6E6254', 940);
    S.crowd(c, 26, 900, 1060, u, 3, .55); J.stake(c, 960, 960, 1.0);
    fig(c, 960, 700, .95, JOAN, { aL: .1, aR: .1, eyes: 'up', t: u }); J.fire(c, 960, 960, u, 1.1, ss(seg(u, 1, 4)));
    place(c, 'Rouen', 960, 150, 56, seg(u, .4, 1.1), '#F2E2B8');
  } },
  { at: 'q1_3', off: 6.4, draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 840, 800, '#6A4A30'); J.scroll(c, 960, 640, 0, 1.1, 9);
    S.calendar(c, 400, 400, '1456', C.red); stamp(c, 'CONDENA ANULADA', 1450, 300, u - 1.0, { size: 70, rot: -.04 });
    slip(c, 'Veinticinco años después', 960, 160, u - .2, { size: 52 });
  } },
  { at: 'q2_1', part: 1, draw(c, u) {
    field(c); ground(c, '#8FA874', 920); const a = ss(seg(u, .2, 1.2)); J.beam(c, 1500, 0, 280, a * .9);
    fig(c, 1000, 1020, 1.3, JOAN, { aL: .2, aR: .5, eyes: 'up', look: .6, t: u });
    bubble(c, '¿Una excusa?', 560, 300, 940, 600, u - .2, { size: 70 });
  } },
];
