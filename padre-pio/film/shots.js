// Viñetas: una por momento del guion. at = línea de voz, off = segundos dentro de esa línea
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, place, yearTag, slip, bubble, stamp, burst, seg, ss, eio, pop, lerp, hash, twos, clamp, pin, hills } from './lib.js';
import { fig, talk, PIO, PIO_Y, KID, DOC, PRIEST, POPE, CARD, WOMAN, PEASANT, PILOT, SOLDIER, ANGEL } from './puppets.js';
import * as S from './scenery.js';

const sw = (u, f = 1.2, a = .12) => Math.sin(twos(u) * f) * a;  // balanceo en dos
const drops = (c, x, y, u, n = 3) => { for (let i = 0; i < n; i++) { const p = ((u * .8 + i / n) % 1); card(c, ell(x + (i - 1) * 16, y + p * 260, 9, 14), C.blood, { sh: 2, rim: 3 }); } };
const petals = (c, u, n = 22, a = 1) => { for (let i = 0; i < n; i++) { const p = (u * .05 + hash(i * 3.3)) % 1, x = hash(i * 7.1) * W + Math.sin(u * .8 + i) * 60, y = H * 1.05 - p * H * 1.2; c.save(); c.globalAlpha = a * Math.sin(p * Math.PI); c.translate(x, y); c.rotate(u * .7 + i); card(c, ell(0, 0, 16, 9), i % 2 ? '#8A5CB0' : '#D2506A', { sh: 2, rim: 3 }); c.restore(); } };
const darken = (c, a) => { c.fillStyle = `rgba(18,14,20,${a})`; c.fillRect(0, 0, W, H); };

export const SHOTS = [
  // —— PARTE 1 ——
  { at: 'p1_1', part: 1, push: [960, 520], shake: u => u > 1.2 && u < 1.6 ? 1 : 0, draw(c, u) {
    S.church(c, 1); S.crucifix(c, 1500, 520, .9); S.candle(c, 260, 860, u, 1.1); S.candle(c, 1700, 860, u, 1.1);
    glow(c, 960, 420, 620, 'rgba(255,200,120,.18)');
    const raise = ss(seg(u, .2, 1.0));
    fig(c, 960, 1010, 1.55, PIO, { aL: lerp(0, 2.5, raise), aR: lerp(0, 2.5, raise), eyes: u > 6 ? 'up' : 'closed', wounds: 1 + .2 * Math.sin(u * 4), t: u });
    if (raise > .9) { drops(c, 960 - 205, 640, u); drops(c, 960 + 205, 640, u + .4); }
    stamp(c, '50 AÑOS SANGRANDO', 960, 140, u - 1.2, { size: 74, rot: -.05 });
    slip(c, 'PADRE PÍO', 960, 960, u - 8.1, { size: 64, rot: -.02 });
  } },
  { at: 'p1_2', push: [1240, 650], draw(c, u) {
    S.sea(c); const s = 900, x = 560, y = 90; S.italy(c, x, y, s);
    const [px, py] = S.itAt(x, y, s, 'pietrelcina'); S.mapPin(c, px, py, u - 2.2);
    yearTag(c, '1887', u - .6);
    if (u > 2.6) place(c, 'Pietrelcina', px + 40, py + 70, 40, seg(u, 2.6, 3.2));
    slip(c, 'Francesco Forgione', 1460, 880, u - 6.5, { size: 46 });
  } },
  { at: 'p1_2', off: 9.4, draw(c, u) {
    S.night(c, u); S.moon(c, 1560, 180); hills(c, 760, 90, '#4A5A48', 3);
    S.house(c, 240, 860, 260, 210, '#D8C8A0', C.brick, 1); S.house(c, 560, 880, 200, 170, '#E0D0AA', '#9A5040', 1);
    hills(c, 900, 40, '#5E6E52', 8, { wl: 500 });
    const fl = Math.sin(u * 2) * 14;
    glow(c, 1300, 500 + fl, 420, 'rgba(255,230,150,.35)', ss(seg(u, .3, 1.5)));
    c.save(); c.globalAlpha = ss(seg(u, .3, 1.5)); fig(c, 1300, 820 + fl, .95, ANGEL, { aL: 1.2, aR: .6 + sw(u, 2, .2), t: u, eyes: 'open' }); c.restore();
    fig(c, 900, 960, 1.05, KID, { aR: .9 + sw(u, 2.2, .25), look: .6, mouth: talk(u, u > 2 && u < 5) });
    if (u > 5.2) bubble(c, '¡Mi ángel!', 760, 380, 880, 600, u - 5.2, { size: 50 });
  } },
  { at: 'p1_3', draw(c, u) {
    S.church(c); yearTag(c, '1903', u - .3);
    const k = ss(seg(u, 2.2, 3.4)); // de niño a fraile
    c.save(); c.globalAlpha = 1 - k; fig(c, 960, 990, 1.25, KID, { aL: .2, aR: .2 }); c.restore();
    c.save(); c.globalAlpha = k; fig(c, 960, 1000, 1.35, PIO_Y, { aL: .3, aR: .3 + sw(u), eyes: 'open' }); c.restore();
    slip(c, 'fray Pío', 1380, 360, u - 5.6, { size: 58 });
    place(c, 'Capuchinos', 520, 300, 46, seg(u, 1.0, 1.6));
  } },
  { at: 'p1_3', off: 7.6, shake: u => u > 1.6 && u < 2.0 ? 1 : 0, draw(c, u) {
    S.wall(c, '#CDBB98', '#8A7258'); S.bedRoom(c, 900, 900);
    fig(c, 1180, 860, .95, PIO_Y, { aL: 0, aR: 0, eyes: 'closed', lean: -1.45, bob: 0 });
    // termómetro que revienta
    const T = clamp(u / 1.6); c.save(); c.translate(420, 520); card(c, rrect(-26, -260, 52, 330, 26), C.white, { sh: 5, ink: 3 });
    c.fillStyle = C.red; c.fillRect(-12, 60 - 300 * T, 24, 300 * T); card(c, ell(0, 70, 40, 40), C.red, { sh: 0, rim: 4 }); c.restore();
    burst(c, 420, 260, u - 1.6, 140); if (u > 1.6) for (let i = 0; i < 8; i++) { const a = i * .8, r = (u - 1.6) * 600; card(c, rect(420 + Math.cos(a) * r, 260 + Math.sin(a) * r * .7 + (u - 1.6) ** 2 * 300, 18, 34), C.white, { sh: 2, rim: 3, ink: 2 }); }
    fig(c, 1500, 1000, .9, { ...DOC(), dir: -1 }, { aR: 1.2 + sw(u, 3, .3), tilt: Math.sin(twos(u) * 5) * .15 });
    stamp(c, '81 AÑOS', 960, 260, u - 7.6, { size: 90 });
  } },
  // —— PARTE 2 ——
  { at: 'p2_1', part: 1, push: [900, 600], draw(c, u) {
    S.church(c, 1); S.crucifix(c, 1320, 540, 1.1); S.candle(c, 1650, 880, u); S.candle(c, 1000, 900, u, .8);
    fig(c, 760, 1000, 1.2, PIO_Y, { aL: 1.4, aR: 1.4, eyes: 'closed', bob: 0 });
    yearTag(c, '20 · IX · 1918', u - .3); place(c, 'San Giovanni Rotondo', 960, 980, 44, seg(u, 4.5, 5.2), '#F2E2B8');
  } },
  { at: 'p2_2', push: [760, 600], shake: u => u > 6.6 && u < 7.1 ? 1.2 : 0, draw(c, u) {
    S.church(c, 1); darken(c, .35);
    const a = ss(seg(u, .5, 2.5)) * (1 - ss(seg(u, 6.4, 7.0)));
    glow(c, 1300, 520, 700, 'rgba(255,240,200,.6)', a);
    c.save(); c.globalAlpha = a; fig(c, 1300, 1000, 1.3, { kind: 'angel', robe: '#FFF6E0', robeL: '#FFFFFF', hair: '#FFF0C0' }, { aL: 1.5, aR: 1.5, wounds: 1, eyes: 'closed', t: u }); c.restore();
    for (let i = 0; i < 5; i++) { if (u > 4 && u < 7) { c.save(); c.strokeStyle = `rgba(255,220,160,${.6 * a})`; c.lineWidth = 6; c.beginPath(); c.moveTo(1300, 600); c.lineTo(760 + (i - 2) * 60, 620 + (i % 2) * 200); c.stroke(); c.restore(); } }
    const w = u > 6.8 ? 1 : 0; fig(c, 700, 1000, 1.2, PIO_Y, { aL: 1.6, aR: 1.6, eyes: w ? 'wide' : 'up', wounds: w * (1 + .2 * Math.sin(u * 4)) });
    if (u > 6.8) { glow(c, 960, 540, 1400, 'rgba(255,255,255,.9)', 1 - seg(u, 6.8, 7.4)); drops(c, 520, 600, u); drops(c, 880, 600, u + .3); }
  } },
  { at: 'p2_3', draw(c, u) {
    S.wall(c, '#6E5A48', '#4E3E32'); S.table(c, 960, 760, 700); S.candle(c, 1240, 734, u);
    S.letter(c, 900, 690, -.1, .9);
    fig(c, 620, 1000, 1.15, PIO_Y, { aR: 1.1 + sw(u, 6, .08), aL: .3, eyes: 'closed', tilt: .1 });
    bubble(c, 'Me muero de dolor\ny de vergüenza', 760, 220, 640, 460, u - .9, { size: 52 });
    if (u > 4.2) stamp(c, 'NO SE LAS QUITÓ', 1400, 300, u - 6.6, { size: 60 });
  } },
  { at: 'p2_4', push: [960, 560], draw(c, u) {
    S.church(c); S.crucifix(c, 1500, 560, .8);
    fig(c, 960, 1010, 1.45, PIO, { aL: 1.0 + sw(u, 1.3, .1), aR: 1.0 - sw(u, 1.3, .1), eyes: 'closed', t: u });
    petals(c, u, 26, ss(seg(u, 4.5, 6)));
    slip(c, 'guantes sin dedos', 420, 300, u - 1.0, { size: 44 });
    if (u > 6) place(c, 'violetas · rosas', 1460, 980, 40, seg(u, 6.5, 7.2));
  } },
  // —— PARTE 3 ——
  { at: 'p3_1', part: 1, shake: u => (u % 1.1 < .15 && u > .6 && u < 3.5) ? .7 : 0, draw(c, u) {
    S.sea(c); S.italy(c, 560, 90, 900);
    for (let i = 0; i < 4; i++) { const t0 = .6 + i * 1.1, k = pop(seg(u, t0, t0 + .3)); if (k <= 0) continue;
      c.save(); c.translate(420 + i * 380, 360 + (i % 2) * 320); c.rotate((hash(i) - .5) * .4); c.scale(k, k); card(c, rect(-170, -120, 340, 240), C.white, { sh: 6, ink: 3 });
      txt(c, '¡ESTIGMAS!', 0, -60, { font: `48px 'Lilita One'` }); c.fillStyle = 'rgba(43,34,25,.5)'; for (let l = 0; l < 4; l++) c.fillRect(-130, -10 + l * 28, 260 - l * 40, 10); c.restore(); }
  } },
  { at: 'p3_2', draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466');
    fig(c, 720, 1000, 1.2, PIO_Y, { aL: 1.3, aR: .3, wounds: 1, eyes: 'open', look: .5 });
    const lean = Math.sin(twos(u) * 1.5) * .05;
    fig(c, 1240, 1000, 1.2, { ...DOC('#3E4652'), dir: -1 }, { aR: 1.4 + sw(u, 2, .15), lean, eyes: 'wide', hold: (cc, x, y) => { cc.strokeStyle = '#3A2A20'; cc.lineWidth = 10; cc.beginPath(); cc.moveTo(x, y); cc.lineTo(x, y + 80); cc.stroke(); card(cc, ell(x, y + 130, 50, 50), 'rgba(200,230,240,.6)', { sh: 2, rim: 0, ink: 8 }); } });
    slip(c, 'Luigi Romanelli', 1280, 220, u - .8, { size: 50 }); if (u > 4.5) bubble(c, 'Sin explicación', 1500, 450, 1300, 560, u - 4.6, { size: 46 });
  } },
  { at: 'p3_2', off: 7.6, draw(c, u) {
    S.wall(c, '#C9BFA6', '#8A7C66');
    const wrap = ss(seg(u, 3.5, 5.0));
    fig(c, 720, 1000, 1.2, PIO_Y, { aL: 1.4, aR: .3, wounds: 1 - wrap, eyes: 'open' });
    if (wrap > 0) { c.save(); c.globalAlpha = wrap; card(c, ell(720 + 104, 1000 - 342 * 1.2 + 40, 44, 34), C.white, { sh: 2, rim: 3, ink: 2 }); c.restore(); }
    fig(c, 1240, 1000, 1.2, { ...DOC('#4A3E3A', { hair: '#8A8A8A' }), dir: -1 }, { aR: 1.2 + sw(u, 4, .2), eyes: 'open', brow: 8 });
    slip(c, 'Amico Bignami', 1260, 200, u - .4, { size: 50 });
    if (u < 4.5) bubble(c, '¡Química!', 1500, 440, 1300, 560, u - 1.8, { size: 50 });
    stamp(c, 'SELLADO', 820, 300, u - 5.4, { size: 70 });
    if (u > 7.0) S.calendar(c, 1650, 760, '8 días');
  } },
  { at: 'p3_2', off: 15.4, push: [820, 620], shake: u => u > 2.6 && u < 3.0 ? 1 : 0, draw(c, u) {
    S.wall(c, '#C9BFA6', '#8A7C66');
    const off = ss(seg(u, 1.0, 2.6));
    fig(c, 820, 1000, 1.35, PIO_Y, { aL: 1.5, aR: 1.5, wounds: off > .9 ? 1.1 + .2 * Math.sin(u * 5) : 0, eyes: 'closed' });
    if (off < 1) for (const hx of [820 - 270, 820 + 270]) { c.save(); c.globalAlpha = 1 - off; c.translate(hx, 600 - off * 300); c.rotate(off * 2); card(c, ell(0, 0, 44, 34), C.white, { sh: 2, rim: 3, ink: 2 }); c.restore(); }
    if (off > .9) { drops(c, 820 - 270, 580, u); drops(c, 820 + 270, 580, u + .5); }
    stamp(c, 'IGUAL QUE ANTES', 1440, 300, u - 2.8, { size: 66 });
  } },
  { at: 'p3_3', draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466');
    fig(c, 520, 1000, 1.1, PIO_Y, { aL: 1.3, aR: .2, wounds: 1, eyes: 'open' });
    fig(c, 1000, 1000, 1.1, { ...DOC('#5A4A3A'), dir: -1 }, { aR: 1.0 + sw(u, 6, .1), aL: .8, eyes: 'wide' });
    slip(c, 'Giorgio Festa', 1000, 200, u - .4, { size: 50 });
    stamp(c, 'NO SE INFECTAN', 1500, 440, u - 4.6, { size: 54, rot: -.08 });
    stamp(c, 'NO CICATRIZAN', 1500, 600, u - 6.1, { size: 54, rot: .05 });
    if (u > 7.4) { const yr = Math.floor(lerp(1918, 1968, ss(seg(u, 7.6, 9.6)))); S.calendar(c, 1500, 850, String(yr)); }
  } },
  // —— PARTE 4 ——
  { at: 'p4_1', part: 1, push: [960, 700], draw(c, u) {
    S.sunsky(c, '#8E98A4', '#D8CCB0'); hills(c, 900, 30, '#9A9080', 4);
    S.dome(c, 960, 900, 1.1); fig(c, 1560, 1000, .55, PIO_Y, { eyes: 'up', look: -.8 });
    place(c, 'Vaticano', 960, 1000, 52, seg(u, 1.6, 2.3));
  } },
  { at: 'p4_2', draw(c, u) {
    S.wall(c, '#7E8088', '#5A5C62');
    fig(c, 760, 1000, 1.25, { kind: 'friar', robe: '#5E5A56', robeL: '#74706A', hair: '#3A2E26', beard: null, glasses: true }, { aR: 2.0 + sw(u, 5, .25), eyes: 'open', brow: -6, mouth: talk(u, u > 3 && u < 8) });
    slip(c, 'Agostino Gemelli', 760, 200, u - 1.4, { size: 50 });
    bubble(c, '¡Sugestión!', 1340, 380, 980, 560, u - 4.2, { size: 64 });
  } },
  { at: 'p4_2', off: 9.0, shake: u => u > 3.2 && u < 3.6 ? 1.2 : 0, draw(c, u) {
    S.wall(c, '#5C4E52', '#3E3438'); S.table(c, 960, 780, 1100, '#4A2A22');
    for (const [x, k] of [[620, 0], [960, 1], [1300, 2]]) fig(c, x, 790, .8, CARD, { aL: .4, aR: .4 + sw(u + k, 2, .1), eyes: 'open' });
    yearTag(c, '1923', u - .2); S.letter(c, 960, 700, 0, 1.2, 6);
    stamp(c, 'NADA SOBRENATURAL', 960, 250, u - 3.2, { size: 70 });
  } },
  { at: 'p4_2', off: 13.6, shake: u => [2.2, 3.3, 4.4].some(a => u > a && u < a + .3) ? 1 : 0, draw(c, u) {
    S.wall(c, '#6E5A48', '#4E3E32'); yearTag(c, '1931', u - .2);
    fig(c, 1460, 1000, 1.1, PIO_Y, { eyes: 'closed', aL: .2, aR: .2 });
    const L = ['NO CONFESAR', 'NO MISA EN PÚBLICO', 'NO CARTAS'];
    L.forEach((s, i) => stamp(c, s, 720, 380 + i * 200, u - (2.2 + i * 1.1), { size: 64, rot: (i - 1) * .06 }));
  } },
  { at: 'p4_3', push: [960, 640], draw(c, u) {
    S.wall(c, '#2E262A', '#1E181C'); card(c, rect(760, 360, 400, 360), '#3A3036', { sh: 6 }); S.crucifix(c, 960, 560, .55);
    S.candle(c, 1240, 900, u, 1.2); darken(c, .15);
    fig(c, 820, 1010, 1.2, PIO_Y, { aL: 1.4, aR: 1.4, eyes: 'closed' });
    if (u < 4) yearTag(c, '1931–1933', u - .3);
    bubble(c, 'Que se haga\nla voluntad de Dios', 1300, 330, 900, 500, u - 8.0, { size: 50 });
  } },
  // —— PARTE 5 ——
  { at: 'p5_1', part: 1, draw(c, u) {
    S.sunsky(c); hills(c, 640, 120, '#B7B48A', 2); S.convent(c, 1450, 640, .9);
    hills(c, 820, 50, '#9DAF86', 6); S.crowd(c, 60, 700, 1080, u, 3, .42, 1);
  } },
  { at: 'p5_2', draw(c, u) {
    S.wall(c, '#7A6450', '#56463A');
    card(c, rect(560, 220, 460, 780), '#5A3A24', { sh: 8 }); card(c, rect(600, 280, 380, 680), '#3A2618', { sh: 0 });
    fig(c, 790, 1000, 1.0, PIO, { aL: .9, aR: 1.0, eyes: 'closed', tilt: .2 });
    S.clock(c, 1460, 400, 190, u * 3); stamp(c, '15 HORAS AL DÍA', 1460, 760, u - 2.4, { size: 56 });
    slip(c, 'Nº 1247', 300, 820, u - 5.8, { size: 60, fill: '#F2C9A0' });
  } },
  { at: 'p5_2', off: 9.6, push: [1000, 520], draw(c, u) {
    S.wall(c, '#7A6450', '#56463A'); card(c, rect(360, 220, 460, 780), '#5A3A24', { sh: 8 });
    fig(c, 600, 1000, 1.0, PIO, { aL: .4, aR: 1.6 + sw(u, 3, .2), eyes: 'open', mouth: talk(u, u < 4), look: 1 });
    fig(c, 1200, 1000, 1.1, { ...PEASANT('#6B7A8E'), dir: -1 }, { aL: .2, aR: .2, eyes: u > 2 ? 'wide' : 'open', bob: 0 });
    if (u > 1.6) { const k = pop(seg(u, 1.6, 2.0)); c.save(); c.translate(1340, 300); c.scale(k, k); card(c, ell(0, 0, 210, 120), C.white, { sh: 4, ink: 3 }); txt(c, '¿Cómo lo sabe?', 0, 4, { font: `46px 'Lilita One'` }); c.restore(); }
  } },
  { at: 'p5_2', off: 16.0, shake: u => u > .5 && u < .9 ? 1.2 : 0, draw(c, u) {
    S.wall(c, '#7A6450', '#56463A'); card(c, rect(360, 220, 460, 780), '#5A3A24', { sh: 8 });
    fig(c, 600, 1000, 1.0, PIO, { aL: .4, aR: 2.4, eyes: 'wide', brow: -10, mouth: u < 2 ? .9 : 0 });
    const fly = ss(seg(u, .6, 2.0)); fig(c, lerp(1100, 1900, fly), 1000 - Math.sin(fly * 3.14) * 200, 1.0, { ...PEASANT('#B5684A'), dir: -1 }, { aL: 2.2, aR: 2.6, eyes: 'wide', lean: fly * .6 });
    bubble(c, '¡FUERA!', 760, 260, 640, 520, u - .4, { size: 80 });
    if (u > 3.6) { const k = ss(seg(u, 3.6, 4.6)); c.save(); c.globalAlpha = k; fig(c, 1300, 1000, 1.0, { ...PEASANT('#B5684A'), dir: -1 }, { aL: 1.4, aR: 1.4, eyes: 'closed' }); c.restore(); slip(c, 'años después…', 1500, 260, u - 4.0, { size: 46 }); }
  } },
  { at: 'p5_3', push: [960, 540], draw(c, u) {
    S.wall(c, '#3A4058', '#2A2E40'); S.convent(c, 960, 900, .8, 1);
    const spots = [[300, 380, 'hospital'], [1640, 360, 'frente'], [380, 800, 'casa'], [1560, 820, 'ciudad']];
    fig(c, 900, 1020, .7, PIO, { aL: .9, aR: .9, eyes: 'closed' });
    spots.forEach(([x, y, l], i) => { const a = ss(seg(u, 3 + i * .9, 4 + i * .9)) * (.55 + .2 * Math.sin(u * 3 + i)); if (a <= 0) return;
      glow(c, x, y, 220, 'rgba(200,220,255,.5)', a); c.save(); c.globalAlpha = a; fig(c, x, y + 140, .5, PIO, { aL: 1.2, aR: 1.2, eyes: 'open' }); c.restore();
      place(c, l, x, y + 190, 34, a / .75, '#F2E2B8'); });
    stamp(c, 'NUNCA SALÍA', 960, 160, u - 8.2, { size: 62 });
  } },
  // —— PARTE 6 ——
  { at: 'p6_1', part: 1, draw(c, u) {
    S.night(c, u, '#1E2436', '#3A3A44'); hills(c, 900, 60, '#2A2E2A', 5);
    for (let i = 0; i < 3; i++) { c.save(); c.translate(400 + i * 560, 900); c.rotate(-.5 + Math.sin(u * .7 + i * 2) * .35); const g = c.createLinearGradient(0, 0, 0, -900); g.addColorStop(0, 'rgba(255,250,210,.45)'); g.addColorStop(1, 'rgba(255,250,210,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-90, -900); c.lineTo(90, -900); c.lineTo(14, 0); c.fill(); c.restore(); }
    yearTag(c, '1943', u - .2); place(c, 'Segunda Guerra Mundial', 960, 980, 52, seg(u, .8, 1.5), '#F2E2B8');
  } },
  { at: 'p6_2', push: [960, 420], draw(c, u) {
    S.night(c, u, '#1E2436', '#4A4650'); hills(c, 920, 50, '#2E3230', 9); S.convent(c, 1500, 950, .45);
    const turn = ss(seg(u, 9.5, 12.5));
    for (let i = 0; i < 3; i++) { const x = lerp(-300 + i * 220, 900 + i * 220, ss(seg(u, 0, 7))), y = 260 + i * 120 + Math.sin(u + i) * 8;
      const xx = lerp(x, x - 1400, turn); S.plane(c, xx, y, .6, turn > .5 ? -1 : 1); }
    const a = ss(seg(u, 5.8, 7.3)); if (a > 0) { glow(c, 1250, 380, 700, 'rgba(255,236,190,.55)', a); c.save(); c.globalAlpha = a; fig(c, 1250, 800, 1.35, PIO, { aL: 2.3, aR: 2.3, eyes: 'open', halo: .9 }); c.restore(); }
    if (u > 8.4) for (let i = 0; i < 4; i++) { const p = seg(u, 8.4 + i * .3, 10 + i * .3); if (p > 0 && p < 1) S.bomb(c, 300 + i * 120 + p * 80, 380 + p * 520); }
    if (u > 10) for (let i = 0; i < 4; i++) burst(c, 380 + i * 120, 900, u - 10 - i * .3, 60);
  } },
  { at: 'p6_3', draw(c, u) {
    S.sunsky(c); hills(c, 900, 40, '#9DAF86', 11); S.convent(c, 520, 960, 1.0);
    fig(c, 1060, 1000, 1.1, PIO, { aL: .5, aR: .9, eyes: 'open' });
    fig(c, 1500, 1000, 1.1, { ...PILOT, dir: -1 }, { aR: u > 4.5 ? 2.0 : .3, eyes: u > 4.5 ? 'wide' : 'open', step: u < 2 ? Math.sin(twos(u) * 6) : 0 });
    bubble(c, '¡Es él!', 1540, 300, 1500, 520, u - 5.2, { size: 70 });
  } },
  { at: 'p6_4', draw(c, u) {
    S.night(c, u); hills(c, 860, 50, '#3E4A3E', 12);
    for (let i = 0; i < 6; i++) S.house(c, 160 + i * 290, 960, 220, 170 + (i % 2) * 40, '#D8C8A0', C.brick, 1);
    c.save(); c.translate(960, 420); c.rotate(-.03); card(c, rect(-260, -180, 520, 360), '#D8C08E', { sh: 7, ink: 3 }); txt(c, 'ARCHIVO MILITAR', 0, -110, { font: `44px 'IM Fell English'` }); c.restore();
    stamp(c, 'SIN DOCUMENTOS', 960, 440, u - 1.0, { size: 62 });
  } },
  // —— PARTE 7 ——
  { at: 'p7_1', part: 1, draw(c, u) {
    S.church(c); yearTag(c, '1947', u - .2);
    fig(c, 760, 1000, 1.15, PIO, { aL: .9, aR: 1.3 + sw(u, 2, .1), eyes: 'open', mouth: talk(u, u > 7.6 && u < 11) });
    fig(c, 1220, 1000, 1.05, { ...PRIEST, dir: -1 }, { aL: 1.4, aR: 1.4, eyes: 'closed', bob: 0 });
    slip(c, 'Karol Wojtyła', 1300, 220, u - 3.3, { size: 52, lil: 1 });
    if (u > 8) { glow(c, 1220, 500, 300, 'rgba(255,240,200,.5)', ss(seg(u, 8, 9))); }
  } },
  { at: 'p7_2', draw(c, u) {
    S.sea(c); yearTag(c, '1962', u - .2);
    S.italy(c, 1080, 230, 800); const [gx, gy] = S.itAt(1080, 230, 800, 'sgr');
    const fly = ss(seg(u, 1.5, 5)); S.mapPin(c, 360, 330, u - .5); S.mapPin(c, gx, gy, u - 4.8); place(c, 'Cracovia', 360, 380, 44); if (u > 5) place(c, 'San Giovanni Rotondo', gx - 40, gy + 60, 36);
    c.save(); c.setLineDash([16, 12]); c.strokeStyle = C.red; c.lineWidth = 5; c.beginPath(); c.moveTo(360, 300); c.lineTo(lerp(360, gx, fly), lerp(300, gy - 40, fly)); c.stroke(); c.restore();
    S.letter(c, lerp(360, gx, fly), lerp(300, gy - 40, fly) - Math.sin(fly * 3.14) * 220, fly * 6.28, .7);
    stamp(c, 'URGENTE', 960, 560, u - 2.0, { size: 64 });
  } },
  { at: 'p7_2', off: 5.6, draw(c, u) {
    S.wall(c, '#D9D4C4', '#A8A090'); S.bedRoom(c, 960, 900, '#EDE8DA');
    fig(c, 1230, 860, .95, WOMAN('#7E8EA8', null), { eyes: 'closed', lean: -1.45 });
    for (let i = 0; i < 4; i++) fig(c, 1260 + i * 140, 1010, .52, { ...KID, robe: ['#C8463A', '#8A6A9A', '#C99A4A', '#6B7A8E'][i], hair: '#6A4A2A', dir: -1 }, { aL: .3, aR: .4 + sw(u + i, 2, .15), eyes: 'open' });
    slip(c, 'Wanda Półtawska', 760, 260, u - .6, { size: 52, lil: 1 });
    stamp(c, 'CÁNCER', 1420, 360, u - 3.4, { size: 64, col: C.ink });
  } },
  { at: 'p7_2', off: 12.0, push: [1300, 500], draw(c, u) {
    S.wall(c, '#2E3440', '#1E222A');
    c.save(); c.translate(1300, 500); card(c, rect(-260, -300, 520, 600), '#1A1E26', { sh: 6, ink: 4 });
    c.strokeStyle = 'rgba(220,235,255,.8)'; c.lineWidth = 8; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, -150 + i * 55, 180 - i * 8, 18, 0, 0, Math.PI); c.stroke(); }
    const fade = 1 - ss(seg(u, 2.5, 5)); c.globalAlpha = fade; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(60, 0, 70, 0, 7); c.fill(); c.restore();
    S.letter(c, 520, 560, -.08, 1.1, 4); S.calendar(c, 520, 880, '11 días');
    stamp(c, 'DESAPARECIDO', 1300, 880, u - 5.0, { size: 58 });
  } },
  { at: 'p7_3', push: [960, 420], draw(c, u) {
    S.sunsky(c, '#9AB0C4', '#E8DCC0'); S.dome(c, 960, 1000, 1.0);
    for (let i = 0; i < 6; i++) { const p = (u * .25 + i / 6) % 1; c.save(); c.globalAlpha = (1 - p) * .9; card(c, ell(1300 + Math.sin(p * 6 + i) * 40, 600 - p * 500, 50 + p * 80, 40 + p * 60), '#FFFFFF', { sh: 2, rim: 0 }); c.restore(); }
    yearTag(c, '1978', u - .2);
    const k = ss(seg(u, 3.4, 4.6)); c.save(); c.globalAlpha = k; fig(c, 960, 1010, .7, POPE, { aL: 2.4 + sw(u, 4, .3), aR: .3, eyes: 'open' }); c.restore();
    slip(c, 'Juan Pablo II', 960, 140, u - 4.0, { size: 56 });
  } },
  // —— PARTE 8 ——
  { at: 'p8_1', part: 1, push: [900, 600], draw(c, u) {
    S.church(c, 1); S.table(c, 960, 760, 760, '#F2EBDC'); S.crucifix(c, 960, 330, .45);
    const out = 1 - ss(seg(u, 6.0, 7.0)); S.candle(c, 700, 734, u, 1, out); S.candle(c, 1220, 734, u, 1, out);
    fig(c, 960, 1020, 1.2, PIO, { aL: 1.8, aR: 1.8, eyes: 'closed', wounds: 1 });
    yearTag(c, '22 · IX · 1968', u - .2); darken(c, .5 * (1 - out));
    if (u > 6.2) { c.save(); c.globalAlpha = ss(seg(u, 6.2, 7)); c.strokeStyle = 'rgba(220,220,220,.6)'; c.lineWidth = 6; for (const x of [700, 1220]) { c.beginPath(); c.moveTo(x, 590); c.bezierCurveTo(x + 40, 500, x - 40, 420, x + 20, 300); c.stroke(); } c.restore(); }
  } },
  { at: 'p8_2', push: [960, 540], draw(c, u) {
    S.wall(c, '#2E2A30', '#1E1A20');
    const k = ss(seg(u, 2.5, 4.5)); glow(c, 960, 520, 600, 'rgba(255,240,200,.45)', k);
    c.save(); c.translate(960, 560); c.scale(2.4, 2.4);
    card(c, ell(0, 0, 90, 110), C.skin, { sh: 6 }); for (let i = 0; i < 4; i++) card(c, rrect(-78 + i * 42, -200, 34, 120, 16), C.skin, { sh: 3, rim: 5 }); card(c, rrect(70, -40, 34, 100, 16), C.skin, { sh: 3, rim: 5 });
    c.globalAlpha = 1 - k; c.fillStyle = C.blood; c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); c.restore();
    stamp(c, 'NI HERIDAS · NI CICATRICES', 960, 960, u - 5.0, { size: 56 });
  } },
  { at: 'p8_3', draw(c, u) {
    S.wall(c, '#CDBB98', '#8A7258');
    const tilt = Math.sin(twos(u) * .9) * .18; c.save(); c.translate(960, 380);
    card(c, rect(-16, 0, 32, 560), '#6A4A30', { sh: 6 }); c.rotate(tilt); card(c, rect(-520, -14, 1040, 28), '#6A4A30', { sh: 6 }); pin(c, 0, 0, 12);
    for (const sx of [-460, 460]) { c.save(); c.translate(sx, 0); c.rotate(-tilt); c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(-120, 220); c.moveTo(0, 0); c.lineTo(120, 220); c.stroke(); card(c, ell(0, 230, 160, 30), C.brass, { sh: 5 });
      if (sx < 0) { card(c, rrect(-50, 70, 100, 150, 14), '#7E5A2E', { sh: 4, ink: 3 }); card(c, rect(-60, 120, 120, 60), C.white, { sh: 0, ink: 2 }); txt(c, 'FENOL', 0, 152, { font: `32px 'Lilita One'` }); }
      else for (let i = 0; i < 3; i++) { c.save(); c.translate(-60 + i * 60, 210); c.rotate(-1.57); card(c, rrect(0, -10, 130, 20, 8), '#E8F0F4', { sh: 3, ink: 2 }); c.fillStyle = C.ink; c.fillRect(130, -2, 40, 4); c.restore(); }
      c.restore(); }
    c.restore();
    place(c, 'Críticos', 500, 960, 50); place(c, 'Defensores', 1420, 960, 50);
    if (u > 2) slip(c, '¿engaño?', 500, 200, u - 2.2, { size: 50 }); if (u > 7.2) slip(c, 'jeringuillas', 1420, 200, u - 7.4, { size: 50 });
  } },
  { at: 'p8_4', push: [960, 600], draw(c, u) {
    S.church(c); yearTag(c, '2002', u - .2);
    card(c, rect(560, 620, 800, 220), 'rgba(220,235,240,.5)', { sh: 6, ink: 4 });
    c.save(); c.translate(960, 740); c.rotate(-1.5708); fig(c, 0, 0, .55, PIO, { aL: 1.4, aR: 1.4, eyes: 'closed' }); c.restore();
    card(c, rect(560, 620, 800, 220), 'rgba(220,235,240,.25)', { sh: 0, rim: 0 });
    glow(c, 960, 700, 500, 'rgba(255,230,160,.35)', ss(seg(u, 1, 3)));
    stamp(c, 'SANTO', 960, 360, u - 2.0, { size: 100, col: '#B8862A' });
    S.crowd(c, 30, 900, 1080, u, 7, .35, 0);
  } },
  { at: 'p8_5', draw(c, u) {
    S.wall(c, '#221C22', '#161216'); glow(c, 960, 480, 700, 'rgba(255,200,120,.22)');
    S.candle(c, 960, 920, u, 1.3);
    const k1 = pop(seg(u, .2, .7)), k2 = pop(seg(u, 1.3, 1.8));
    if (k1 > 0) { c.save(); c.translate(960, 330); c.scale(k1, k1); txt(c, '¿FRAUDE O MILAGRO?', 0, 0, { font: `120px 'Lilita One'`, col: '#F2E2B8' }); c.restore(); }
    if (k2 > 0) { c.save(); c.translate(960, 500); c.scale(k2, k2); txt(c, 'Tú decides', 0, 0, { font: `76px 'IM Fell English'`, col: '#E6B84A' }); c.restore(); }
    place(c, 'Visiones Ocultas', 960, 640, 44, seg(u, 3.0, 4.0) * .9, '#D8C8A8');
  } },
];
