// Viñetas de Baba Vanga: una por momento del guion. at = línea de voz, off = segundos dentro de esa línea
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

import * as B from './bscenery.js';
import { VANGA, VANGA_Y, GHOST } from './bscenery.js';
import { DOC, POPE, KID, WOMAN as WM } from './puppets.js';

const wm = (c, x, y, s, col, p = {}) => fig(c, x, y, s, { kind: 'woman', robe: col, robeL: col, hair: '#4A3020', scarf: '#E8DCC0' }, { aL: .2, aR: .2, eyes: 'open', ...p });
const house1 = (c, x = 200) => { S.house(c, x, 900, 340, 250, '#D8C8A0', C.brick, 0); };
const blind = (c, x, y, s, p = {}) => fig(c, x, y, s, VANGA, { aL: .2, aR: .3, eyes: 'closed', ...p });

export const SHOTS = [
  // —— PARTE 1 ——
  { at: 'p1_1', part: 1, push: [1100, 600], draw(c, u) {
    B.storm(c, u, 1); B.ground(c, '#8E7A5A', 930);
    fig(c, 1000 - u * 14, 1030, 1.15, VANGA_Y, { aL: 1.0, aR: 1.2, eyes: 'wide', lean: -.12 + sw(u, 3, .05), t: u });
    stamp(c, '12 AÑOS', 360, 250, u - .5, { size: 86, rot: -.05 }); yearTag(c, '1923', u - 1.2, 120, 400);
  } },
  { at: 'p1_1', off: 5.6, push: [900, 700], draw(c, u) {
    B.storm(c, u, .5); B.ground(c, '#B8A070', 900);
    c.save(); c.translate(960, 1000); c.rotate(-1.45); fig(c, 0, 0, 1.1, VANGA_Y, { aL: .2, aR: .2, eyes: 'closed' }); c.restore();
    for (let i = 0; i < 20; i++) { const k = (u * .5 + hash(i)) % 1; card(c, ell(700 + hash(i * 5) * 600, 900 + hash(i * 3) * 120 - k * 40, 7, 5), '#D8C28A', { sh: 0, rim: 0 }); }
    slip(c, 'tirada en un campo', 960, 330, u - 1.0, { size: 52, rot: -.02 }); slip(c, 'los ojos llenos de arena', 960, 440, u - 2.8, { size: 46, rot: .02 });
  } },
  { at: 'p1_1', off: 10.6, push: [960, 600], draw(c, u) {
    B.storm(c, 2, .1); B.ground(c, '#8E7A5A', 940); glow(c, 960, 520, 700, 'rgba(255,235,170,.4)');
    blind(c, 960, 1040, 1.5, { t: u }); stamp(c, 'VANGELIA', 460, 250, u - .3, { size: 84, rot: -.04 }); stamp(c, 'BABA VANGA', 1450, 300, u - 1.6, { size: 90, rot: .04 });
    slip(c, '«abuela» Vanga', 1450, 450, u - 2.4, { size: 44, rot: .03 });
  } },
  { at: 'p1_2', push: [900, 560], draw(c, u) {
    S.sea(c); B.balkans(c, 760, 80, 860); const [px, py] = B.bgAt(760, 80, 860, 'strumica'); S.mapPin(c, px, py, u - 1.5);
    yearTag(c, '1911', u - .4); if (u > 2.0) place(c, 'Strumica', px - 160, py + 90, 42, seg(u, 2.0, 2.8), '#2B2219');
    place(c, 'Balcanes', 1450, 900, 44, seg(u, 3.4, 4.2), '#F2E2B8'); slip(c, 'Imperio otomano', 1500, 220, u - 4.2, { size: 44, rot: .02 });
  } },
  { at: 'p1_2', off: 8.2, push: [900, 600], draw(c, u) {
    B.ground(c, '#9A8A66', 920); S.sunsky(c, '#B9C4CA', '#E6D6B0'); B.ground(c, '#9A8A66', 920); house1(c, 120);
    fig(c, 1100, 1030, 1.2, SOLDIER, { aL: .3, aR: .3, eyes: 'open', step: sw(u, 3, .5) }); fig(c, 1380, 1030, .8, VANGA_Y, { aL: .3, aR: .3, eyes: 'closed' });
    slip(c, 'familia pobre', 360, 280, u - .4, { size: 48, rot: -.03 }); slip(c, 'su padre, a la guerra', 1100, 400, u - 2.6, { size: 46, rot: .02 });
    slip(c, 'su madre murió pronto', 360, 380, u - 1.4, { size: 42, rot: .03 });
  } },
  { at: 'p1_2', off: 13.4, push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); fig(c, 560, 1040, 1.2, VANGA_Y, { aL: .3, aR: .3, eyes: 'closed' });
    fig(c, 1380, 1040, 1.3, DOC('#E8E4DC'), { dir: -1, aL: .3, aR: 1.2, eyes: 'open' });
    stamp(c, 'SIN DINERO', 960, 220, u - .6, { size: 80, rot: -.03 }); J.coins(c, 960, 900, .6, 3); slip(c, 'nadie podía operarla', 960, 360, u - 2.4, { size: 46, rot: .02 });
  } },
  { at: 'p1_2', off: 20, push: [960, 600], draw(c, u) {
    S.wall(c, '#CDBB98', '#8E7A5A'); B.piano(c, 1250, 960, 1.0); B.braille(c, 540, 700, 1.0);
    fig(c, 1250, 1050, 1.0, VANGA_Y, { aL: 1.0, aR: 1.1 + sw(u, 5, .08), eyes: 'closed', dir: -1 });
    place(c, 'Zemun', 960, 150, 56, seg(u, .3, 1.0), '#2B2219'); slip(c, 'leer con los dedos', 540, 880, u - 2.0, { size: 46, rot: -.02 }); slip(c, 'tocar el piano', 1250, 620, u - 3.4, { size: 46, rot: .02 });
  } },
  { at: 'p1_2', off: 27.2, push: [900, 600], draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); hills(c, 760, 60, '#9AA08A', 5); B.ground(c, '#8E7A5A', 930); J.tree(c, 1500, 960, 1.1);
    fig(c, 760 + u * 30, 1040, 1.1, VANGA_Y, { aL: .3, aR: .3, eyes: 'closed', step: sw(u, 4, .5) }); slip(c, 'la vida siguió siendo muy dura', 960, 280, u - .5, { size: 50, rot: -.02 });
  } },
  { at: 'p1_3', push: [960, 560], draw(c, u) {
    S.night(c, u); hills(c, 900, 40, '#3A4766', 4); B.ground(c, '#2E3446', 960);
    const a = ss(seg(u, .6, 2)); J.beam(c, 960, 0, 340, a); glow(c, 960, 420, 760, 'rgba(255,240,200,.45)', a);
    fig(c, 960, 1060, 1.3, VANGA_Y, { aL: .3, aR: .3, eyes: 'closed', t: u });
    stamp(c, '¿UNA VOZ?', 1450, 260, u - 1.4, { size: 80, rot: .04 });
  } },
  { at: 'p1_3', off: 5.6, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980);
    for (let i = 0; i < 5; i++) B.ghost(c, 360 + i * 300, 1000 + (i % 2) * 24, .85, u + i, ss(seg(u, .4 + i * .3, 1.4 + i * .3)) * .55);
    blind(c, 960, 1070, 1.3, { t: u }); slip(c, 'empezó a ver otras cosas', 960, 260, u - 1.0, { size: 54, rot: -.02 });
  } },
  // —— PARTE 2 ——
  { at: 'p2_1', part: 1, push: [960, 560], draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); hills(c, 900, 30, '#8A8272', 3); B.ground(c, '#7E7258', 940);
    for (let i = 0; i < 8; i++) fig(c, 1700 - i * 130 - u * 60, 1030 + (i % 2) * 20, .6, { ...SOLDIER, dir: -1 }, { aR: .3, step: sw(u + i, 3, .5) });
    stamp(c, 'LOS QUE NO VOLVÍAN', 960, 240, u - .4, { size: 80, rot: -.03 });
  } },
  { at: 'p2_1', off: 3.8, draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); B.ground(c, '#8E7A5A', 930); house1(c, 1300);
    for (let i = 0; i < 6; i++) wm(c, 220 + i * 170, 1040 + (i % 2) * 20, .85, ['#8A6A9A', '#A8503A', '#5A7A6A'][i % 3], { eyes: 'down' });
    slip(c, 'miles de familias sin respuestas', 800, 300, u - .4, { size: 50, rot: -.02 });
  } },
  { at: 'p2_2', push: [900, 560], draw(c, u) {
    S.sea(c); B.balkans(c, 760, 80, 860); const [px, py] = B.bgAt(760, 80, 860, 'petrich'); S.mapPin(c, px, py, u - 1.2);
    place(c, 'Petrich', px - 40, py + 90, 44, seg(u, 1.8, 2.6), '#2B2219'); place(c, 'Bulgaria', 1300, 360, 56, seg(u, 3.2, 4), '#2B2219');
  } },
  { at: 'p2_2', off: 5.8, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980);
    for (let i = 0; i < 4; i++) B.ghost(c, 420 + i * 360, 1010, .9, u + i, ss(seg(u, .3 + i * .4, 1.3 + i * .4)) * .55);
    blind(c, 960, 1080, 1.35, { t: u }); bubble(c, '«Veo a los muertos»', 1400, 260, 1010, 560, u - .3, { size: 52 });
  } },
  { at: 'p2_2', off: 9.4, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); blind(c, 1350, 1040, 1.3, { dir: -1 }); wm(c, 540, 1040, 1.25, '#8A6A9A', { aR: 1.2, eyes: 'wide' });
    J.scroll(c, 940, 640, .03, .5); bubble(c, '¿Dónde está mi hijo?', 540, 260, 540, 680, u - .3, { size: 52 }); slip(c, 'hijos desaparecidos en el frente', 1250, 430, u - 2.4, { size: 40, rot: .02 });
  } },
  { at: 'p2_2', off: 13.4, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); B.ghost(c, 560, 1020, 1.1, u, .6); blind(c, 1300, 1060, 1.35, { dir: -1 });
    stamp(c, 'CÓMO MURIÓ', 560, 240, u - .4, { size: 66, rot: -.03 }); stamp(c, 'DÓNDE ESTÁ ENTERRADO', 1340, 360, u - 1.6, { size: 54, rot: .03 });
  } },
  { at: 'p2_3', push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); hills(c, 760, 60, '#9AA08A', 5); B.ground(c, '#8E7A5A', 930); S.crowd(c, 22, 900, 1060, u, 4, .5, 1);
    for (let i = 0; i < 3; i++) S.house(c, 200 + i * 600, 900, 240, 190, '#D8C8A0', C.brick, 0);
    slip(c, 'de pueblo en pueblo', 960, 260, u - .8, { size: 56, rot: -.02 }); slip(c, 'nadie sabe cuántas veces acertó', 960, 360, u - 2.4, { size: 44, rot: .02 });
  } },
  { at: 'p2_3', off: 7.6, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); blind(c, 960, 1070, 1.4, { t: u }); B.orbs(c, 960, 560, u, 4);
    slip(c, 'seres invisibles', 400, 300, u - .8, { size: 54, rot: -.03 }); slip(c, 'que le susurraban', 1500, 420, u - 2.0, { size: 48, rot: .03 });
  } },
  { at: 'p2_3', off: 15.6, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); blind(c, 960, 1040, 1.45, { halo: .5 });
    stamp(c, '¿SANTA?', 420, 270, u - .4, { size: 86, rot: -.05 }); stamp(c, '¿BRUJA?', 1500, 270, u - 1.4, { size: 86, rot: .05 });
    bubble(c, 'Solo soy\nuna mensajera', 1460, 460, 1030, 560, u - 3.2, { size: 50 });
  } },
  // —— PARTE 3 ——
  { at: 'p3_1', part: 1, push: [960, 560], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); fig(c, 960, 1040, 1.4, { ...KING, robe: '#2E5A3A', robeL: '#3A7048' }, { aL: .2, aR: .3, eyes: 'open' }); J.crown(c, 960, 458, 1.0);
    S.calendar(c, 400, 400, '1943', C.red); stamp(c, 'ZAR BORIS III', 1450, 260, u - .4, { size: 76, rot: -.04 }); slip(c, 'tras reunirse con Hitler', 1450, 400, u - 3.0, { size: 44, rot: .03 });
  } },
  { at: 'p3_1', off: 6.4, push: [900, 600], draw(c, u) {
    S.sunsky(c, '#8E98A4', '#E6D6B0'); B.ground(c, '#7E7A62', 930); house1(c, 1200);
    fig(c, 760 + u * 20, 1040, 1.1, { ...KING, robe: '#2E5A3A', robeL: '#3A7048' }, { aL: .2, aR: .3, eyes: 'open', step: sw(u, 4, .5) }); J.crown(c, 760 + u * 20, 700, .8);
    slip(c, 'cuentan que fue a verla', 960, 280, u - .6, { size: 52, rot: -.02 });
  } },
  { at: 'p3_2', push: [960, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .1); fig(c, 560, 1040, 1.3, { ...KING, robe: '#2E5A3A', robeL: '#3A7048' }, { aL: .2, aR: .2, eyes: 'down' }); J.crown(c, 560, 499, .85);
    blind(c, 1380, 1040, 1.3, { dir: -1 }); bubble(c, '…', 1380, 330, 1380, 500, u - 1.0, { size: 72 }); slip(c, 'nadie sabe qué le dijo', 960, 220, u - .4, { size: 50, rot: -.02 });
  } },
  { at: 'p3_2', off: 4.8, push: [960, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); darken(c, .2); S.calendar(c, 420, 440, 'AGOSTO', C.red);
    stamp(c, '49 AÑOS', 1200, 300, u - .3, { size: 90, rot: -.04 }); slip(c, '¿un infarto?', 1100, 520, u - 2.0, { size: 56, rot: -.02 }); slip(c, '¿veneno?', 1450, 620, u - 3.4, { size: 56, rot: .03 });
  } },
  { at: 'p3_3', push: [960, 560], draw(c, u) {
    S.sunsky(c, '#B8888A', '#E6C8A8'); B.ground(c, '#7E6E62', 940); card(c, rect(500, 400, 920, 540), '#C8B8A8', { sh: 8 }); B.star(c, 960, 300, 90);
    for (let i = 0; i < 4; i++) card(c, rect(560 + i * 220, 520, 110, 150), '#6A5A62', { sh: 3 });
    stamp(c, 'COMUNISMO', 400, 240, u - .4, { size: 86, rot: -.04 });
  } },
  { at: 'p3_3', off: 3.6, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 860, 900, '#6A4A30'); J.scroll(c, 760, 660, 0, .9, 8); J.coins(c, 1250, 830, .8, 9);
    fig(c, 1500, 1040, 1.1, DOC('#4A4A52'), { dir: -1, aL: .3, aR: 1.0, eyes: 'open' });
    stamp(c, 'EN NÓMINA DEL ESTADO', 960, 220, u - .6, { size: 66, rot: -.03 });
  } },
  { at: 'p3_3', off: 8.6, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.calendar(c, 360, 420, '196X', C.red); J.coins(c, 960, 980, 1.0, 12); blind(c, 1450, 1040, 1.2, { dir: -1 });
    slip(c, 'a cada visitante, una tarifa', 960, 300, u - .6, { size: 50, rot: -.02 }); stamp(c, 'LA CONSULTA SE COBRABA', 960, 180, u - 2.0, { size: 56, rot: .02 });
  } },
  { at: 'p3_3', off: 15.2, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); house1(c, 1300);
    for (let i = 0; i < 6; i++) fig(c, 240 + i * 150, 1040 + (i % 2) * 20, .8, DOC(['#3E4652', '#4A4A52', '#5A4A42'][i % 3], { cap: '#2E2E34' }), { aL: .2, aR: .2, eyes: 'open' });
    stamp(c, 'EN SECRETO', 560, 240, u - .4, { size: 80, rot: -.03 }); slip(c, 'políticos y poderosos', 560, 380, u - 1.6, { size: 46, rot: .02 });
  } },
  { at: 'p3_3', off: 23.4, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); blind(c, 960, 1040, 1.5, { t: u, mouth: talk(u, u < 4) });
    bubble(c, 'Lo que vea,\nlo diré.', 1480, 300, 1040, 540, u - .4, { size: 60 }); stamp(c, 'DESDE LA URSS', 400, 300, u - 1.6, { size: 56, rot: -.04 });
  } },
  // —— PARTE 4 ——
  { at: 'p4_1', part: 1, push: [960, 560], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); blind(c, 960, 1070, 1.3, { halo: .6, t: u });
    for (let i = 0; i < 8; i++) { const k = (u * .3 + i / 8) % 1; c.save(); c.globalAlpha = Math.sin(k * Math.PI); J.scroll(c, 200 + i * 220, 900 - k * 600, -.3 + i * .1, .3, 4); c.restore(); }
    stamp(c, 'CIENTOS DE PREDICCIONES', 960, 220, u - .3, { size: 72, rot: -.02 });
  } },
  { at: 'p4_2', push: [960, 600], draw(c, u) {
    S.wall(c, '#6E5A62', '#3E3238'); blind(c, 640, 1040, 1.4, { t: u, mouth: talk(u, u < 7) });
    bubble(c, 'Kursk quedará\ncubierto por las aguas', 1400, 300, 700, 560, u - .3, { size: 52 }); slip(c, 'años antes', 1420, 560, u - 2.6, { size: 46, rot: .02 });
  } },
  { at: 'p4_2', off: 8.6, push: [960, 700], draw(c, u) {
    S.sea(c); const k = ss(seg(u, .6, 4.2)); B.sub(c, 960, 640 + k * 250, 1.0, .18 * k, 1 - .4 * k);
    stamp(c, 'KURSK · AÑO 2000', 960, 160, u - .3, { size: 74, rot: -.02 }); slip(c, '118 hombres a bordo', 960, 940, u - 2.2, { size: 54, rot: .02 });
  } },
  { at: 'p4_2', off: 13.6, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); B.ground(c, '#7E7A82', 960); B.tower(c, 700, 960, 150, 620); B.tower(c, 1000, 960, 150, 680);
    S.plane(c, 300 + u * 150, 420, 1.2, 1, '#8A93A4'); slip(c, '«dos hermanos americanos»', 1450, 380, u - .8, { size: 48, rot: .02 }); stamp(c, '«PÁJAROS DE ACERO»', 560, 190, u - 2.0, { size: 56, rot: -.03 });
  } },
  { at: 'p4_2', off: 20.8, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); B.ground(c, '#7E7258', 960); B.star(c, 640, 480, 150); S.calendar(c, 1400, 470, 'URSS', C.red);
    stamp(c, 'OTROS CUENTAN QUE…', 960, 200, u - .3, { size: 64, rot: -.02 }); slip(c, 'el fin de la Unión Soviética', 960, 760, u - 1.6, { size: 48, rot: .02 }); slip(c, 'una gran enfermedad', 960, 860, u - 4.2, { size: 48, rot: -.02 });
  } },
  { at: 'p4_3', push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 860, 900, '#6A4A30'); J.scroll(c, 960, 640, 0, 1.0, 8);
    stamp(c, 'PERO HAY UN PROBLEMA', 960, 190, u - .4, { size: 72, rot: -.03 }); slip(c, 'casi ninguna está escrita antes', 960, 920, u - 3.2, { size: 46, rot: .02 });
  } },
  { at: 'p4_3', off: 6.4, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9C4CA', '#E6D6B0'); B.ground(c, '#8E7A5A', 930); for (let i = 0; i < 4; i++) { fig(c, 340 + i * 420, 1040, .95, i % 2 ? WM : { ...PEASANT(), dir: 1 }, { aL: .3, aR: 1.0, eyes: 'open' }); }
    bubble(c, '¿lo dijo?', 360, 300, 360, 660, u - .3, { size: 46 }); bubble(c, 'eso dicen', 1200, 260, 1200, 660, u - 1.3, { size: 46 }); bubble(c, 'yo lo oí', 1700, 340, 1560, 700, u - 2.3, { size: 46 });
    slip(c, 'de boca en boca', 960, 170, u - .2, { size: 52, rot: -.02 });
  } },
  // —— PARTE 5 ——
  { at: 'p5_1', part: 1, push: [960, 560], draw(c, u) {
    S.sunsky(c, '#B9D6DA', '#F0E2BC'); hills(c, 720, 70, '#A9BC90', 3); B.ground(c, '#8E7A5A', 930); house1(c, 1200);
    S.crowd(c, 26, 900, 1070, u, 6, .5, 0); stamp(c, 'CIENTOS CADA DÍA', 560, 240, u - .4, { size: 74, rot: -.03 }); slip(c, 'esperaban horas para entrar', 560, 360, u - 1.6, { size: 46, rot: .02 });
  } },
  { at: 'p5_1', off: 8.8, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 1100, 880, 700, '#6A4A30'); for (let i = 0; i < 4; i++) card(c, rect(840 + i * 120, 730, 64, 120), ['#6A9A5A', '#8AAA6A', '#5A8A4A', '#9ABA7A'][i], { sh: 4, ink: 2 });
    blind(c, 560, 1040, 1.4, { t: u }); slip(c, 'curaba con hierbas', 1100, 340, u - .6, { size: 52, rot: -.02 });
  } },
  { at: 'p5_1', off: 15.2, push: [960, 600], draw(c, u) {
    S.night(c, u); hills(c, 900, 40, '#3A4766', 4); B.ground(c, '#2E3446', 960); S.moon(c, 1500, 260, 70);
    for (let i = 0; i < 4; i++) fig(c, 420 + i * 240 + u * 20, 1040, .9 - (i > 2 ? .3 : 0), i < 2 ? WM('#8A6A9A') : KID, { aL: .2, aR: .2, eyes: 'open', step: sw(u + i, 4, .5) });
    slip(c, 'viajaban toda la noche', 960, 260, u - .4, { size: 52, rot: -.02 }); slip(c, '«¿mi hijo sigue vivo?»', 960, 370, u - 2.6, { size: 46, rot: .02 });
  } },
  { at: 'p5_2', push: [960, 620], draw(c, u) {
    S.sunsky(c, '#B9D6DA', '#F0E2BC'); hills(c, 720, 70, '#A9BC90', 3); B.ground(c, '#8FA874', 930); B.churchOut(c, 960, 960, 1.35);
    yearTag(c, '1994', u - .3); place(c, 'Rupite', 400, 250, 60, seg(u, .4, 1.2), '#2B2219');
  } },
  { at: 'p5_2', off: 7.4, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9D6DA', '#F0E2BC'); B.ground(c, '#8FA874', 930); B.churchOut(c, 960, 960, 1.35); glow(c, 960, 500, 640, 'rgba(255,235,170,.3)');
    stamp(c, 'SANTA PETKA', 400, 260, u - .4, { size: 74, rot: -.03 }); slip(c, 'la levantó con el dinero de sus visitantes', 1400, 330, u - 1.6, { size: 42, rot: .03 });
  } },
  { at: 'p5_3', push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.calendar(c, 480, 460, '11·VIII', C.red); blind(c, 1280, 1040, 1.45, { halo: .6 });
    stamp(c, '1996', 960, 200, u - .3, { size: 100, rot: -.04 }); slip(c, 'ella misma anunció la fecha', 960, 330, u - 1.4, { size: 46, rot: .02 });
  } },
  { at: 'p5_3', off: 6.8, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#8A8E98', '#B8A890'); B.ground(c, '#6E6254', 940); S.crowd(c, 28, 900, 1070, u, 8, .5, 0);
    stamp(c, '85 AÑOS', 400, 240, u - .4, { size: 84, rot: -.04 }); slip(c, 'miles fueron a despedirla', 1400, 300, u - 1.4, { size: 50, rot: .02 });
  } },
  { at: 'p5_3', off: 11.4, push: [960, 600], draw(c, u) {
    S.sunsky(c, '#B9D6DA', '#F0E2BC'); B.ground(c, '#8FA874', 930); B.churchOut(c, 1350, 930, 1.0); card(c, rect(360, 880, 420, 110), '#9A9A9E', { sh: 5, ink: 3 }); card(c, rect(540, 790, 60, 100), '#8A8A8E', { sh: 4, ink: 3 });
    B.flowers(c, 340, 930, 10); slip(c, 'su tumba sigue llena de flores', 960, 200, u - .4, { size: 52, rot: -.02 });
  } },
  // —— PARTE 6 ——
  { at: 'p6_1', part: 1, push: [960, 560], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); S.calendar(c, 440, 420, 'DIC', C.red); J.scroll(c, 1300, 600, .05, 1.2, 9);
    stamp(c, 'PROFECÍAS PARA EL AÑO QUE VIENE', 960, 200, u - .4, { size: 60, rot: -.02 });
  } },
  { at: 'p6_1', off: 5.2, push: [960, 600], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); B.phone(c, 960, 800, 1.6); slip(c, 'todos los años, en Navidad', 960, 230, u - .4, { size: 54, rot: -.02 });
  } },
  { at: 'p6_2', push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); J.scroll(c, 960, 640, 0, 1.4, 9);
    slip(c, 'guerras', 400, 300, u - .3, { size: 56, rot: -.04 }); slip(c, 'catástrofes', 1500, 380, u - 1.5, { size: 56, rot: .03 }); slip(c, 'el fin de Europa', 420, 880, u - 2.8, { size: 52, rot: .03 });
  } },
  { at: 'p6_2', off: 4.8, push: [960, 600], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); S.calendar(c, 960, 520, '5079', C.red); stamp(c, 'EL FIN DEL MUNDO', 960, 190, u - .5, { size: 80, rot: -.03 });
  } },
  { at: 'p6_2', off: 9.6, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); J.scroll(c, 960, 620, 0, 1.2, 8); stamp(c, '¿QUIÉN LO ESCRIBIÓ?', 960, 200, u - .4, { size: 78, rot: -.03 });
    for (let i = 0; i < 3; i++) { const k = (u * .8 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * Math.PI); txt(c, '¿?', 400 + i * 560, 600 - k * 120, { font: `88px 'Lilita One'`, col: '#2B2219' }); c.restore(); }
    slip(c, 'textos de dudosa autoría', 960, 900, u - 2.0, { size: 46, rot: .02 });
  } },
  { at: 'p6_2', off: 15.4, push: [960, 600], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); B.phone(c, 1300, 800, 1.5); fig(c, 700, 1040, 1.2, WM('#8A6A9A'), { aL: .3, aR: 1.2, eyes: 'open' });
    stamp(c, 'CADA DICIEMBRE', 560, 220, u - .4, { size: 70, rot: -.03 }); slip(c, 'millones de personas lo buscan', 960, 330, u - 1.8, { size: 46, rot: .02 });
  } },
  { at: 'p6_2', off: 20.4, push: [960, 600], draw(c, u) {
    S.night(c, u, '#16203A', '#2E3A5A'); B.ground(c, '#1E2438', 980); S.moon(c, 1500, 260, 70);
    fig(c, 960, 1050, 1.35, WM('#8A6A9A'), { aL: .3, aR: .4, eyes: 'up' }); slip(c, 'cuando el mundo da miedo…', 960, 260, u - .4, { size: 56, rot: -.02 }); slip(c, 'necesitamos que alguien nos diga qué va a pasar', 960, 370, u - 2.0, { size: 42, rot: .02 });
  } },
  { at: 'p6_3', push: [960, 600], draw(c, u) {
    B.storm(c, u, .6); B.ground(c, '#8E7A5A', 930); fig(c, 760, 1030, 1.2, VANGA_Y, { aL: .3, aR: .3, eyes: 'closed', t: u }); const a = ss(seg(u, .6, 2)); glow(c, 1400, 360, 700, 'rgba(255,240,200,.45)', a);
    blind(c, 1400, 1040, 1.4, { halo: .6 * a, dir: -1 }); slip(c, 'qué vio aquella niña en el campo', 960, 230, u - .3, { size: 50, rot: -.02 });
  } },
  { at: 'p6_3', off: 8.6, push: [960, 600], draw(c, u) {
    S.night(c, u, '#1C1830', '#2E2A44'); B.ground(c, '#241F32', 980); blind(c, 960, 1050, 1.5, { halo: .8, t: u }); B.orbs(c, 960, 520, u, 3);
    stamp(c, '¿VERDAD O LEYENDA?', 960, 190, u - .6, { size: 90, rot: -.03 });
  } },
];
