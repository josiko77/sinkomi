// Viñetas de Juana de Arco: una por momento del guion. at = línea de voz, off = segundos dentro de esa línea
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
const sheepRow = (c, u) => { for (let i = 0; i < 3; i++) J.sheep(c, 300 + i * 190, 960 + (i % 2) * 24, 1 + .1 * i); };
const army = (c, u, n, x0, spec, y = 1010, sc = .55) => { for (let i = 0; i < n; i++) fig(c, x0 + i * 150 - (i % 2) * 40, y + (i % 2) * 20, sc, { ...spec, dir: 1 }, { aR: .3 + sw(u + i, 3, .2), aL: .1, step: sw(u + i, 4, .6) }); };

export const SHOTS = [
  // —— PARTE 1 ——
  { at: 'p1_1', part: 1, push: [1100, 560], draw(c, u) {
    field(c); ground(c, '#8FA874', 900); sheepRow(c, u);
    const a = ss(seg(u, .8, 2.2)); J.beam(c, 1500, 0, 280, a * .9); glow(c, 1500, 120, 500, 'rgba(255,240,190,.5)', a);
    fig(c, 1050, 1010, 1.3, JOAN_GIRL, { aL: .2, aR: 1.6 + sw(u, 2, .1), eyes: 'up', look: .6, t: u });
    yearTag(c, '13 AÑOS', u - 1.0); slip(c, 'Juana de Arco', 960, 960, u - 9.0, { size: 60, rot: -.02 });
  } },
  { at: 'p1_1', off: 5.3, push: [900, 600], draw(c, u) {
    S.sunsky(c, '#8E98A4', '#E6D6B0'); hills(c, 800, 60, '#9AA08A', 5); ground(c, '#7E7A62', 930);
    for (let i = 0; i < 5; i++) fig(c, 280 + i * 130, 1030 + (i % 2) * 20, .55, { ...FRENCH, dir: 1 }, { aR: .3, step: sw(u + i, 3, .5) });
    fig(c, 1000, 1030, 1.45, JOAN, { aL: .2, aR: .5, eyes: 'open', mouth: talk(u, u < 3), t: u }); withBanner(c, 1000, 1030, 1.45, u, .95);
    stamp(c, '17 AÑOS · UN EJÉRCITO', 1400, 200, u - 1.2, { size: 66, rot: -.04 });
  } },
  { at: 'p1_2', draw(c, u) {
    S.sea(c); const s = 880, x = 520, y = 110; J.france(c, x, y, s);
    const [px, py] = J.frAt(x, y, s, 'domremy'); S.mapPin(c, px, py, u - 2.0);
    yearTag(c, '1412', u - .5); if (u > 2.4) place(c, 'Domrémy', px - 20, py + 70, 42, seg(u, 2.4, 3.0));
    slip(c, 'noreste de Francia', 1500, 880, u - 3.6, { size: 44 });
  } },
  { at: 'p1_2', off: 5.3, draw(c, u) {
    field(c); ground(c, '#8FA874', 900); S.house(c, 160, 900, 300, 230, '#D8C8A0', C.brick, 1); J.tree(c, 700, 930, 1.1); sheepRow(c, u);
    fig(c, 1250, 1010, 1.3, JOAN_GIRL, { aL: .5 + sw(u, 5, .25), aR: .7, eyes: 'open', t: u });
    slip(c, 'labradores', 330, 280, u - .3, { size: 46 }); slip(c, 'No sabía leer ni escribir', 1260, 280, u - 1.5, { size: 46, rot: -.02 });
    slip(c, 'rezaba mucho', 1460, 520, u - 3.6, { size: 42, rot: .03 });
  } },
  { at: 'p1_3', push: [1000, 560], draw(c, u) {
    field(c); ground(c, '#8FA874', 920);
    card(c, rect(240, 560, 380, 380), '#CDBB98', { sh: 7 }); card(c, poly([[220, 566], [430, 440], [640, 566]]), C.brick, { sh: 6 }); card(c, rect(402, 360, 56, 100), '#CDBB98', { sh: 4 });
    const a = ss(seg(u, 1.0, 2.6)); glow(c, 1280, 520, 760, 'rgba(255,240,200,.6)', a); J.beam(c, 1280, 0, 300, a);
    c.save(); c.globalAlpha = a; fig(c, 1280, 760, .95, ARCH, { aL: 1.3, aR: 1.5, t: u }); c.restore();
    fig(c, 900, 1020, 1.25, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'wide', look: .8 });
    place(c, 'verano', 640, 990, 40, seg(u, .3, 1.0));
  } },
  { at: 'p1_3', off: 5.1, draw(c, u) {
    S.night(c, u); hills(c, 900, 40, '#3A4766', 4);
    for (const [x, sp, nm, t0] of [[560, ARCH, 'San Miguel', 0.3], [960, ANGEL, 'Santa Catalina', 1.7], [1360, ANGEL, 'Santa Margarita', 3.1]]) {
      const a = ss(seg(u, t0, t0 + 1)); glow(c, x, 480, 380, 'rgba(255,230,160,.45)', a); c.save(); c.globalAlpha = a;
      fig(c, x, 900, .85, x === 560 ? sp : { kind: 'woman', robe: '#F4EEDD', robeL: '#FFFFFF', hair: '#6A4A2A', scarf: null }, { aL: .7, aR: .9, halo: .9, t: u }); c.restore(); slip(c, nm, x, 960, u - t0 - .6, { size: 40 });
    }
    fig(c, 960, 1070, .62, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'up' });
  } },
  { at: 'p1_3', off: 10.8, draw(c, u) {
    J.beam(c, 960, 0, 460, .6); S.sunsky(c, '#F0E2B8', '#FFF6DA'); hills(c, 900, 40, '#B8C89A', 6);
    glow(c, 960, 360, 900, 'rgba(255,230,160,.5)');
    fig(c, 960, 1020, 1.5, JOAN_GIRL, { aL: .2, aR: 2.2, eyes: 'up', mouth: 0, t: u });
    bubble(c, 'Dios quiere\nque salves Francia', 1300, 300, 1040, 560, u - .6, { size: 58 });
  } },
  // —— PARTE 2 ——
  { at: 'p2_1', part: 1, push: [900, 560], draw(c, u) {
    S.sea(c); const s = 880, x = 520, y = 110; J.france(c, x, y, s);
    c.save(); c.globalAlpha = .55 * ss(seg(u, 3.5, 5)); c.fillStyle = C.red; c.beginPath(); c.moveTo(x + .2 * s, y + .1 * s); c.lineTo(x + .75 * s, y + .1 * s); c.lineTo(x + .6 * s, y + .45 * s); c.lineTo(x + .15 * s, y + .5 * s); c.closePath(); c.fill(); c.restore();
    stamp(c, 'CIEN AÑOS DE GUERRA', 1450, 220, u - 3.5, { size: 60, rot: -.05 }); place(c, 'Inglaterra', 520, 130, 44, seg(u, 3.8, 4.4));
  } },
  { at: 'p2_2', draw(c, u) {
    S.sunsky(c, '#8E98A4', '#D8CCB0'); hills(c, 880, 40, '#9A9080', 4);
    for (const x of [300, 960, 1620]) S.house(c, x - 120, 930, 240, 200, '#CFC2A4', '#7A8AA8', 0);
    army(c, u, 8, 220, ENGLISH, 1020, .7); place(c, 'París · el norte', 960, 160, 54, seg(u, .6, 1.4));
    slip(c, 'ocupado por los ingleses', 960, 300, u - 1.2, { size: 46 });
  } },
  { at: 'p2_2', off: 2.8, draw(c, u) {
    S.wall(c, '#8A7C9A', '#5A4E66'); card(c, rrect(520, 360, 220, 520, 18), '#5A3A2A', { sh: 6 }); card(c, rrect(1180, 360, 220, 520, 18), '#5A3A2A', { sh: 6 });
    fig(c, 960, 1010, 1.35, KING, { aL: .1, aR: .1, eyes: 'closed', tilt: .12, t: u }); bubble(c, '¿Rey… yo?', 1380, 280, 1050, 520, u - 1.0, { size: 56 });
    slip(c, 'el heredero Carlos', 960, 190, u - .2, { size: 50 }); stamp(c, 'SIN CORONAR', 520, 330, u - 3.0, { size: 56, rot: -.06 });
  } },
  { at: 'p2_2', off: 7.9, push: [1400, 640], draw(c, u) {
    S.sunsky(c, '#9AA3AD', '#D8CCB0'); hills(c, 900, 40, '#8E8A6E', 3);
    J.castle(c, 1240, 930, 1.05, 1);
    for (let i = 0; i < 5; i++) J.tent(c, 160 + i * 190, 960 + (i % 2) * 40, .7 + (i % 2) * .15);
    for (let i = 0; i < 7; i++) J.arrow(c, 300 + ((u * 340 + i * 270) % 900), 260 + i * 40 + Math.sin(i) * 20 + ((u * 340 + i * 270) % 900) * .12, .25, .8);
    place(c, 'Orleans', 1240, 150, 60, seg(u, .6, 1.3)); S.calendar(c, 260, 330, 'meses', C.red);
  } },
  { at: 'p2_3', draw(c, u) {
    field(c); ground(c, '#8FA874', 920); J.tree(c, 1560, 940, 1.2);
    fig(c, 900, 1020, 1.4, JOAN_GIRL, { aL: .5, aR: .5, eyes: 'open', step: sw(u, 4, .5), bob: Math.abs(Math.sin(twos(u) * 3)) * -6 });
    yearTag(c, '16 AÑOS', u - .4); stamp(c, 'LA VOZ TENÍA RAZÓN', 1180, 230, u - 2.2, { size: 62, rot: -.04 });
  } },
  { at: 'p2_3', off: 4.9, draw(c, u) {
    S.wall(c, '#CDBB98', '#8A7258'); S.table(c, 960, 800, 600, '#6A4A30');
    fig(c, 1320, 1010, 1.25, { ...FRENCH, dir: -1 }, { aR: 1.2, eyes: 'open', brow: 6 }); fig(c, 600, 1010, 1.25, JOAN_GIRL, { aR: 1.4 + sw(u, 5, .12), eyes: 'open', mouth: talk(u, u > .8) });
    slip(c, 'un capitán de la región', 960, 230, u - .2, { size: 46 }); bubble(c, '¡Llévame al rey!', 560, 370, 600, 560, u - 1.0, { size: 56 });
  } },
  // —— PARTE 3 ——
  { at: 'p3_1', part: 1, draw(c, u) {
    S.wall(c, '#CDBB98', '#8A7258');
    fig(c, 1280, 1010, 1.35, { ...FRENCH, dir: -1 }, { aR: 1.1 + sw(u, 6, .25), aL: .3, eyes: 'closed', tilt: -.15, mouth: .8 });
    fig(c, 620 - ss(seg(u, 3, 5.6)) * 380, 1010, 1.3, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'open', step: u > 3 ? sw(u, 4, .5) : 0 });
    slip(c, 'Robert de Baudricourt', 1280, 200, u - .3, { size: 48 }); bubble(c, '¡Ja, ja, ja!', 1000, 330, 1220, 560, u - .8, { size: 62 });
  } },
  { at: 'p3_1', off: 5.9, draw(c, u) {
    field(c); ground(c, '#8E7A5A', 920); S.house(c, 1180, 920, 420, 300, '#D8C8A0', C.brick, 0);
    fig(c, 400 + ss(seg(u, .2, 1.8)) * 480, 1020, 1.3, JOAN_GIRL, { aL: .4, aR: .4, eyes: 'wide', step: sw(u, 4, .5) });
    stamp(c, 'JUANA VOLVIÓ', 960, 220, u - 1.0, { size: 84, rot: -.03 }); stamp(c, 'Y OTRA VEZ', 1300, 400, u - 1.8, { size: 64, rot: .04 });
  } },
  { at: 'p3_2', draw(c, u) {
    S.wall(c, '#C9BFA6', '#8A7C66');
    for (let i = 0; i < 3; i++) fig(c, 380 + i * 250, 1020, .95, { ...SOLDIER, dir: 1 }, { aR: .4, aL: .3, eyes: 'wide' });
    fig(c, 1250, 1020, 1.3, JOAN_GIRL, { aL: .4, aR: .4, eyes: 'open' });
    bubble(c, '¡Le creemos!', 560, 360, 560, 620, u - .6, { size: 54 });
  } },
  { at: 'p3_2', off: 2.6, draw(c, u) {
    S.sea(c); const s = 880, x = 520, y = 110; J.france(c, x, y, s);
    const [ax, ay] = J.frAt(x, y, s, 'domremy'), [bx, by] = J.frAt(x, y, s, 'chinon'); S.mapPin(c, ax, ay, u - .3); S.mapPin(c, bx, by, u - 3.2);
    c.save(); c.strokeStyle = C.red; c.lineWidth = 8; c.setLineDash([22, 16]); const k = ss(seg(u, .8, 3.4));
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k); c.stroke(); c.restore();
    yearTag(c, '1429', u - .2); if (u > 3.6) place(c, 'Chinon', bx - 30, by + 70, 42, seg(u, 3.6, 4.2));
    slip(c, 'vestida de hombre', 1500, 880, u - 1.6, { size: 44 });
  } },
  { at: 'p3_3', push: [960, 600], draw(c, u) {
    S.wall(c, '#8A7C9A', '#5A4E66'); S.arches(c, '#6E6280');
    S.crowd(c, 18, 880, 1040, u, 4, .5); fig(c, 1260, 1040, 1.05, KING, { aL: .1, aR: .1, eyes: 'open', look: -.6 });
    fig(c, 300 + ss(seg(u, 1.0, 4.0)) * 780, 1050, 1.1, JOAN_GIRL, { aL: .3, aR: .3, eyes: 'open', step: sw(u, 4, .5) });
    slip(c, 'entre los cortesanos', 960, 170, u - .3, { size: 48 });
  } },
  { at: 'p3_3', off: 4.3, push: [960, 700], draw(c, u) {
    S.wall(c, '#8A7C9A', '#5A4E66'); S.arches(c, '#6E6280');
    fig(c, 1100, 1040, 1.4, KING, { aL: .3, aR: .1, eyes: 'wide' }); fig(c, 700, 1060 + ss(seg(u, .6, 1.6)) * 20, 1.3, JOAN_GIRL, { aL: .5, aR: .5, lean: .5 * ss(seg(u, .6, 1.6)), eyes: 'closed' });
    stamp(c, 'NUNCA LO HABÍA VISTO', 960, 190, u - 1.5, { size: 60, rot: -.03 });
  } },
  { at: 'p3_3', off: 8.9, draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 820, 900, '#6A4A30'); J.scroll(c, 780, 690, -.05, .6); J.scroll(c, 1160, 690, .05, .6);
    for (let i = 0; i < 3; i++) fig(c, 480 + i * 480, 1030, 1.1, i === 1 ? { ...BISHOP, dir: 1 } : { ...PRIEST, dir: i ? -1 : 1 }, { aR: 1.0 + sw(u + i, 4, .2), eyes: 'open' });
    slip(c, 'los teólogos', 960, 170, u - .3, { size: 50 }); stamp(c, 'NADA CONTRA ELLA', 960, 360, u - 3.2, { size: 70, rot: -.04 });
  } },
  // —— PARTE 4 ——
  { at: 'p4_1', part: 1, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B0C4D0', '#F0E2BC'); hills(c, 900, 40, '#9AA888', 4); J.castle(c, 1380, 940, .9, 0); ground(c, '#8E7A5A', 940);
    fig(c, 760, 1030, 1.5, JOAN, { aL: .2, aR: .5, eyes: 'open', t: u }); withBanner(c, 760, 1030, 1.5, u, 1.0);
    yearTag(c, 'abril · 1429', u - .3, 120, 110); place(c, 'Orleans', 1380, 160, 60, seg(u, 1.4, 2.0)); slip(c, 'Jesús · María', 760, 190, u - 6.0, { size: 48 });
  } },
  { at: 'p4_2', push: [800, 600], draw(c, u) {
    S.sunsky(c, '#9AA3AD', '#D8CCB0'); hills(c, 900, 40, '#8E8A6E', 3); ground(c, '#7E7A62', 930);
    army(c, u, 6, 80, FRENCH, 1030, .6);
    fig(c, 1050, 1040, 1.5, JOAN, { aL: .2, aR: .5, eyes: 'open', step: sw(u, 4, .4), t: u }); withBanner(c, 1050, 1040, 1.5, u, 1.0);
    stamp(c, 'SIN ESPADA', 1450, 230, u - .4, { size: 74, rot: .04 }); slip(c, 'primera línea', 1450, 400, u - 2.4, { size: 46 });
  } },
  { at: 'p4_2', off: 7.7, shake: u => u < 2.2 ? .35 : 0, draw(c, u) {
    S.sunsky(c, '#8A8E98', '#C8B898'); J.wallBattle(c);
    J.ladder(c, 1230, 800, 420, -.12); J.ladder(c, 1530, 800, 420, -.1);
    for (let i = 0; i < 5; i++) fig(c, 160 + i * 190 + ss(seg(u, 0, 4)) * 160, 1030 + (i % 2) * 20, .7, { ...FRENCH, dir: 1 }, { aR: 1.4 + sw(u + i, 5, .3), aL: .3, step: sw(u + i, 5, .6) });
    fig(c, 1050, 1040, 1.2, JOAN, { aL: .3, aR: .6, eyes: 'open' }); withBanner(c, 1050, 1040, 1.2, u, .85);
    stamp(c, '¡A LA FORTALEZA!', 960, 190, u - .5, { size: 72, rot: -.03 });
  } },
  { at: 'p4_3', shake: u => u > 1.0 && u < 1.4 ? 1.2 : 0, draw(c, u) {
    S.sunsky(c, '#9A8E94', '#D8B898'); ground(c, '#7E7A62', 940);
    const hit = u > 1.0;
    fig(c, 960, 1040, 1.45, JOAN, { aL: hit ? .8 : .2, aR: .5, eyes: hit ? 'wide' : 'open', mouth: hit ? .9 : 0 }); J.arrow(c, hit ? 1010 : 200 + u * 810, hit ? 640 : 560, 0, 1.4);
    burst(c, 975, 580, u - 1.0, 150); if (hit) stamp(c, '¡UNA FLECHA!', 1450, 250, u - 1.2, { size: 70, rot: .05 });
    if (u > 4) { slip(c, 'se la sacó ella misma', 1450, 440, u - 4.2, { size: 46 }); }
  } },
  { at: 'p4_3', off: 8.3, draw(c, u) {
    S.sunsky(c, '#B0C4D0', '#F0E2BC'); hills(c, 900, 40, '#9AA888', 4); J.castle(c, 1380, 940, .85, 0); ground(c, '#8E7A5A', 940);
    for (let i = 0; i < 4; i++) fig(c, 1300 + i * 170 + ss(seg(u, .5, 4)) * 420, 1030, .7, { ...ENGLISH, dir: -1 }, { aR: .3, step: sw(u + i, 4, .5) });
    S.calendar(c, 280, 330, '9 días', C.red); stamp(c, '8 DE MAYO', 960, 170, u - 1.0, { size: 80, rot: -.03 });
    fig(c, 760, 1040, 1.35, JOAN, { aL: .2, aR: .5, eyes: 'open' }); withBanner(c, 760, 1040, 1.35, u, .95);
  } },
  // —— PARTE 5 ——
  { at: 'p5_1', part: 1, draw(c, u) {
    S.sea(c); const s = 880, x = 520, y = 110; J.france(c, x, y, s);
    const cs = ['orleans', 'paris', 'reims'].map(k => J.frAt(x, y, s, k)); const [a, , r] = cs;
    S.mapPin(c, a[0], a[1], u - .4); S.mapPin(c, r[0], r[1], u - 4.1, C.gold);
    c.save(); c.strokeStyle = C.red; c.lineWidth = 8; c.setLineDash([22, 16]); const k = ss(seg(u, 1.0, 4.0)); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (r[0] - a[0]) * k, a[1] + (r[1] - a[1]) * k); c.stroke(); c.restore();
    place(c, 'Orleans', a[0] - 30, a[1] + 70, 40, seg(u, .6, 1.2)); place(c, 'Reims', r[0] + 20, r[1] - 100, 42, seg(u, 4.0, 4.6)); yearTag(c, '1429', u - .2);
  } },
  { at: 'p5_2', draw(c, u) {
    field(c); ground(c, '#8E7A5A', 920);
    for (let i = 0; i < 4; i++) fig(c, 160 + i * 180 + ss(seg(u, 0, 3.2)) * 120, 1030 + (i % 2) * 20, .65, { ...ENGLISH, dir: -1 }, { aR: .3, eyes: 'wide' });
    fig(c, 1150, 1040, 1.2, JOAN, { aL: .3, aR: .5, step: sw(u, 4, .5) }); withBanner(c, 1150, 1040, 1.2, u, .85); fig(c, 1560, 1040, 1.1, KING, { aL: .1, aR: .1, step: sw(u, 4, .5) });
    stamp(c, 'TERRITORIO ENEMIGO', 960, 190, u - .6, { size: 72, rot: -.03 });
  } },
  { at: 'p5_2', off: 3.2, draw(c, u) {
    S.sunsky(c, '#B0C4D0', '#F0E2BC'); hills(c, 900, 40, '#9AA888', 4); ground(c, '#8E7A5A', 940);
    for (const [x, nm, t0] of [[420, 'Troyes', .2], [960, 'Châlons', 2.0], [1500, 'Reims', 3.8]]) {
      J.castle(c, x, 930, .55, 0); const open = ss(seg(u, t0, t0 + 1)); c.fillStyle = '#FFD37A'; c.globalAlpha = open; c.beginPath(); c.moveTo(x - 33, 930); c.lineTo(x - 33, 858); c.arc(x, 858, 33, Math.PI, 0); c.lineTo(x + 33, 930); c.fill(); c.globalAlpha = 1; place(c, nm, x, 990, 38, seg(u, t0 + .5, t0 + 1.2));
    }
    stamp(c, 'PUERTAS ABIERTAS', 960, 200, u - 1.0, { size: 70, rot: -.03 });
  } },
  { at: 'p5_2', off: 7.0, push: [960, 600], draw(c, u) {
    S.church(c); J.rose(c, 960, 270, 150, u); S.crowd(c, 22, 900, 1060, u, 6, .5);
    fig(c, 960, 1020, 1.2, KING, { aL: .1, aR: .1, eyes: 'closed' }); J.crown(c, 960, 1020 - 440 * 1.2 - 14 + 200 * (1 - ss(seg(u, 1.0, 2.2))), 1.7);
    fig(c, 620, 1040, 1.25, JOAN, { aL: .2, aR: .5 }); withBanner(c, 620, 1040, 1.25, u, .9);
    stamp(c, '17 · VII · 1429', 1460, 230, u - 1.8, { size: 68, rot: .03 });
  } },
  { at: 'p5_3', draw(c, u) {
    field(c); ground(c, '#8FA874', 920); S.house(c, 1180, 920, 360, 270, '#D8C8A0', C.brick, 0);
    fig(c, 760, 1030, 1.4, JOAN, { aL: .3, aR: .5, eyes: 'open', mouth: talk(u, u < 2) }); withBanner(c, 760, 1030, 1.4, u, .95);
    bubble(c, 'Mi misión\nha terminado', 1180, 260, 830, 540, u - .2, { size: 54 }); if (u > 2.0) bubble(c, 'Quiero volver\na casa', 1450, 480, 1180, 660, u - 2.0, { size: 46 });
  } },
  { at: 'p5_3', off: 3.4, draw(c, u) {
    S.wall(c, '#8A7C9A', '#5A4E66'); fig(c, 1260, 1030, 1.4, { ...KING, dir: -1 }, { aR: 1.2, aL: .3, eyes: 'open', mouth: talk(u, u < 2) });
    fig(c, 640, 1030, 1.3, JOAN, { aL: .3, aR: .5, eyes: 'closed', tilt: .1 }); darken(c, .08 + .3 * ss(seg(u, 2.3, 5)));
    bubble(c, '¡Quédate!', 1020, 300, 1230, 540, u - .2, { size: 70 }); stamp(c, 'EL PRINCIPIO DEL FIN', 960, 170, u - 2.4, { size: 66, rot: -.02 });
  } },
  // —— PARTE 6 ——
  { at: 'p6_1', part: 1, shake: u => u > 2.2 && u < 2.6 ? 1 : 0, draw(c, u) {
    S.night(c, u, '#2A2A46', '#4A3A52'); hills(c, 920, 40, '#3A3A52', 5); J.castle(c, 360, 940, .7, 1);
    for (let i = 0; i < 4; i++) fig(c, 1100 + i * 190 - ss(seg(u, 0, 2.2)) * 220, 1040, .85, { ...BURG, dir: -1 }, { aR: 1.0 + sw(u + i, 5, .2), step: sw(u + i, 5, .5) });
    fig(c, 760, 1040, 1.2, JOAN, { aL: .8, aR: .8, eyes: 'wide', lean: u > 2.2 ? -.1 : 0 });
    yearTag(c, 'mayo · 1430', u - .2); place(c, 'Compiègne', 360, 290, 46, seg(u, .5, 1.1), '#F2E2B8'); stamp(c, 'CAPTURADA', 1450, 250, u - 2.4, { size: 80, rot: .04 });
  } },
  { at: 'p6_2', push: [960, 600], draw(c, u) {
    S.wall(c, '#4A4048', '#2E2830'); for (let i = 0; i < 7; i++) card(c, rect(1100 + i * 70, 220, 22, 520), '#2A2A30', { sh: 4, rim: 3 });
    fig(c, 640, 1030, 1.4, JOAN, { aL: .1, aR: .1, eyes: 'closed', tilt: .2 }); darken(c, .25);
    place(c, 'nadie fue a rescatarla', 960, 170, 54, seg(u, 1.0, 1.8), '#F2E2B8');
  } },
  { at: 'p6_2', off: 3.2, draw(c, u) {
    S.wall(c, '#8A7C9A', '#5A4E66'); S.table(c, 960, 800, 700, '#6A4A30');
    fig(c, 960, 1040, 1.3, { ...KING, dir: -1 }, { aL: .1, aR: .1, eyes: 'closed', tilt: -.2 }); J.crown(c, 960, 1040 - 440 * 1.3 - 14, 1.7);
    stamp(c, 'NO PAGÓ NADA', 960, 220, u - 1.4, { size: 80, rot: -.03 });
  } },
  { at: 'p6_2', off: 6.1, draw(c, u) {
    S.wall(c, '#8A6A60', '#5A4640'); S.table(c, 1100, 800, 760, '#6A4A30'); J.coins(c, 1100, 770, 1.8, 16);
    fig(c, 460, 1030, 1.3, { ...ENGLISH, dir: 1 }, { aR: 1.2 + sw(u, 4, .2), eyes: 'open' }); fig(c, 1750, 1030, 1.2, { ...BURG, dir: -1 }, { aR: 1.0 });
    stamp(c, '10.000 LIBRAS', 960, 200, u - 2.0, { size: 90, rot: -.03 }); slip(c, 'el precio de un príncipe', 960, 380, u - 3.8, { size: 46 });
  } },
  { at: 'p6_3', draw(c, u) {
    S.sea(c); const s = 880, x = 520, y = 110; J.france(c, x, y, s);
    const [ax, ay] = J.frAt(x, y, s, 'compiegne'), [bx, by] = J.frAt(x, y, s, 'rouen'); S.mapPin(c, ax, ay, u - .2); S.mapPin(c, bx, by, u - 2.2, C.ink);
    c.save(); c.strokeStyle = C.ink; c.lineWidth = 8; c.setLineDash([22, 16]); const k = ss(seg(u, .6, 2.4)); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k); c.stroke(); c.restore();
    place(c, 'Rouen', bx - 40, by - 90, 44, seg(u, 2.2, 2.8)); slip(c, 'territorio inglés', 1500, 880, u - 3.0, { size: 46 });
  } },
  { at: 'p6_3', off: 3.1, draw(c, u) {
    S.night(c, u, '#26263A', '#4A3A44'); hills(c, 940, 30, '#30303C', 3);
    card(c, rect(760, 380, 400, 560), '#5A5260', { sh: 8 }); card(c, poly([[730, 386], [960, 190], [1190, 386]]), '#3A3040', { sh: 6 }); c.fillStyle = '#FFD37A'; c.fillRect(930, 520, 60, 90);
    fig(c, 300, 1040, 1.0, { ...ENGLISH, dir: 1 }, { aR: .5 }); fig(c, 1600, 1040, 1.0, { ...ENGLISH, dir: -1 }, { aR: .5 });
    stamp(c, 'ACABAR CON UNA SANTA', 960, 140, u - 2.6, { size: 66, rot: -.02 });
  } },
  // —— PARTE 7 ——
  { at: 'p7_1', part: 1, push: [960, 640], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); S.arches(c, '#5A4650', 3, 100);
    card(c, rect(560, 740, 800, 60), '#4A3226', { sh: 6 }); fig(c, 960, 800, 1.3, BISHOP, { aR: 1.0 + sw(u, 3, .15), eyes: 'open', brow: -4 });
    fig(c, 300, 1040, 1.1, JOAN, { aL: .1, aR: .1, eyes: 'open' }); fig(c, 1650, 1040, .95, { ...PRIEST, dir: -1 }, { aR: .4 });
    slip(c, 'Pierre Cauchon', 960, 150, u - 1.4, { size: 52 }); stamp(c, 'SIN ABOGADO', 1450, 400, u - 3.8, { size: 62, rot: .04 });
  } },
  { at: 'p7_2', draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); fig(c, 1300, 1040, 1.3, { ...BISHOP, dir: -1 }, { aR: 1.2 + sw(u, 5, .2), mouth: talk(u, u < 5) });
    fig(c, 620, 1040, 1.3, JOAN, { aL: .2, aR: .2, eyes: 'open', look: .4 }); bubble(c, '¿Qué voces\noyes?', 1320, 250, 1300, 520, u - .5, { size: 56 });
    J.scroll(c, 1700, 880, .08, .45); for (let i = 0; i < 3; i++) { const k = (u * .8 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * Math.PI); txt(c, '¿?', 1000 + (i - 1) * 90, 420 - k * 120, { font: `72px 'Lilita One'`, col: '#F2E2B8' }); c.restore(); }
  } },
  { at: 'p7_2', off: 5.3, draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .15);
    fig(c, 1380, 1040, 1.2, { ...BISHOP, dir: -1 }, { aR: 1.4 }); fig(c, 560, 1040, 1.2, JOAN, { aL: .2, aR: .2, eyes: 'wide' });
    bubble(c, '¿Sabes si estás en\ngracia de Dios?', 1300, 240, 1380, 500, u - .2, { size: 56 }); stamp(c, 'LA TRAMPA', 560, 240, u - 1.6, { size: 70, rot: -.04 });
    if (u > 3.6) { slip(c, 'Si dice que sí: soberbia', 560, 460, u - 3.6, { size: 42, rot: -.02 }); } if (u > 5.4) slip(c, 'Si dice que no: culpable', 560, 560, u - 5.4, { size: 42, rot: .02 });
  } },
  { at: 'p7_2', off: 13.0, push: [700, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); J.beam(c, 640, 0, 340, .5); glow(c, 640, 420, 700, 'rgba(255,230,160,.35)');
    fig(c, 640, 1040, 1.45, JOAN, { aL: .3, aR: 1.8, eyes: 'up', mouth: talk(u, u < 6), halo: .5 });
    bubble(c, 'Si no lo estoy, que Dios\nme ponga en ella.\nY si lo estoy, que Dios me guarde.', 1380, 400, 760, 660, u - .3, { size: 46 });
  } },
  { at: 'p7_3', draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); for (let i = 0; i < 4; i++) fig(c, 380 + i * 400, 1040, 1.0, i % 2 ? { ...BISHOP, dir: 1 } : { ...PRIEST, dir: -1 }, { aL: .1, aR: .1, eyes: 'closed', tilt: .1 });
    J.scroll(c, 960, 520, -.04, .9); stamp(c, 'SENTENCIA YA ESCRITA', 960, 200, u - 2.2, { size: 70, rot: -.03 }); darken(c, .1 + .25 * ss(seg(u, 2, 4.4)));
  } },
  // —— PARTE 8 ——
  { at: 'p8_1', part: 1, push: [960, 560], draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); hills(c, 900, 30, '#8A8272', 3); ground(c, '#6E6254', 940);
    S.crowd(c, 26, 900, 1060, u, 3, .55); J.stake(c, 960, 960, 1.0);
    fig(c, 960, 700, .95, JOAN, { aL: .1, aR: .1, eyes: 'up', t: u }); J.fire(c, 960, 960, u, 1.1, ss(seg(u, 4, 7)));
    yearTag(c, '30 · V · 1431', u - .3); place(c, 'Rouen', 960, 150, 56, seg(u, .5, 1.2), '#F2E2B8');
  } },
  { at: 'p8_1', off: 7.5, draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); ground(c, '#6E6254', 940); J.stake(c, 960, 960, 1.0);
    fig(c, 960, 700, .95, JOAN, { aL: .1, aR: .1, eyes: 'up' }); J.fire(c, 960, 960, u, 1.1, 1);
    stamp(c, '19 AÑOS', 360, 260, u - .4, { size: 86, rot: -.05 }); fig(c, 1500, 1040, 1.0, { ...ENGLISH, dir: -1 }, { aR: 1.4 }); J.cross2(c, 1500 - 150, 760, 1.2);
    slip(c, 'una cruz de dos palitos', 1450, 420, u - 1.8, { size: 44, rot: .02 });
  } },
  { at: 'p8_2', draw(c, u) {
    S.night(c, u, '#1E1A2A', '#3A2A34'); ground(c, '#3A3036', 960); J.fire(c, 960, 960, u, 1.3, 1);
    txt(c, 'JESÚS', 960, 250, { font: `120px 'Lilita One'`, col: '#FFD76A', a: ss(seg(u, .4, 1.2)) }); darken(c, .05);
  } },
  { at: 'p8_2', off: 2.8, draw(c, u) {
    S.night(c, u, '#1E1A2A', '#3A2A34'); ground(c, '#3A3036', 960); J.fire(c, 960, 960, u, 1.0, .6);
    const f = 1 + .06 * Math.sin(u * 5); glow(c, 960, 640, 520 * f, 'rgba(255,200,140,.55)');
    c.save(); c.translate(960, 620); c.scale(5 * f, 5 * f); card(c, cc => { cc.moveTo(0, 24); cc.bezierCurveTo(-60, -20, -30, -60, 0, -30); cc.bezierCurveTo(30, -60, 60, -20, 0, 24); }, '#C8463A', { sh: 4, rim: 3 }); c.restore();
    stamp(c, 'EL CORAZÓN NO SE QUEMÓ', 960, 170, u - 1.0, { size: 64, rot: -.02 });
  } },
  { at: 'p8_3', draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 840, 800, '#6A4A30'); J.scroll(c, 960, 640, 0, 1.1, 9);
    S.calendar(c, 400, 400, '1456', C.red); stamp(c, 'JUICIO NULO', 1450, 300, u - 2.4, { size: 80, rot: -.04 });
    slip(c, 'Veinticinco años después', 960, 160, u - .3, { size: 52 });
  } },
  { at: 'p8_3', off: 5.8, draw(c, u) {
    S.church(c); J.rose(c, 960, 260, 150, u); glow(c, 960, 640, 700, 'rgba(255,230,160,.45)');
    fig(c, 960, 1030, 1.45, JOAN, { aL: .2, aR: .5, halo: .95, eyes: 'up', t: u }); withBanner(c, 960, 1030, 1.45, u, .95);
    stamp(c, '1920 · SANTA', 1450, 250, u - .5, { size: 80, rot: .04 });
  } },
  { at: 'p8_3', off: 9.0, draw(c, u) {
    field(c); ground(c, '#8FA874', 920); sheepRow(c, u); const a = ss(seg(u, .6, 2.0)); J.beam(c, 1500, 0, 280, a * .9); glow(c, 1500, 120, 500, 'rgba(255,240,190,.5)', a);
    fig(c, 1000, 1020, 1.3, JOAN_GIRL, { aL: .2, aR: 1.6, eyes: 'up', look: .6, t: u });
    bubble(c, '¿Qué oyó\nen aquel jardín?', 560, 300, 940, 560, u - 2.6, { size: 60 });
  } },
];
