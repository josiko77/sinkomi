// Viñetas de Lourdes: una por momento del guion. at = línea de voz, off = segundos dentro de esa línea
import { W, H, C, card, rect, ell, poly, rrect, glow, txt, place, yearTag, slip, bubble, stamp, burst, seg, ss, eio, pop, lerp, hash, twos, clamp, pin, hills } from './lib.js';
import { fig, talk, PRIEST, WOMAN, PEASANT, SOLDIER, DOC, POPE, KID } from './puppets.js';
import * as S from './scenery.js';
import * as J from './jscenery.js';
import * as L from './lscenery.js';
import { LADY, BERN, BERN_N, POLICE, SICK } from './lscenery.js';

const sw = (u, f = 1.2, a = .12) => Math.sin(twos(u) * f) * a;
const winter = c => { S.sunsky(c, '#B7C6CE', '#E8E0CC'); hills(c, 640, 90, '#9AA8B0', 3); hills(c, 800, 50, '#7E9278', 7, { wl: 520 }); };
const ground = (c, col = '#8E7A5A', y = 900) => card(c, rect(-20, y, W + 40, H), col, { sh: 8 });
// escena de la gruta: roca, río, suelo
const gruta = (c, u, o = {}) => {
  if (o.night) { S.night(c, u, '#1C1830', '#2E2A44'); } else { winter(c); }
  L.grotto(c, 1180, 960, 1.15, o.lit); card(c, rect(-20, 940, W + 40, H), o.night ? '#2A3040' : '#7E8C6E', { sh: 8 });
  L.river(c, 960, u);
};
const bern = (c, x, y, s, p = {}) => fig(c, x, y, s, BERN, { aL: .2, aR: .3, eyes: 'open', ...p });
const kneel = (c, x, y, s, p = {}) => fig(c, x, y + 10, s, BERN, { aL: .9, aR: .9, eyes: 'up', tilt: -.1, ...p });
const mother = (c, x, y, s, col, p = {}) => fig(c, x, y, s, WOMAN(col, '#E8DCC0'), { aL: .2, aR: .2, eyes: 'open', ...p });
const crowdAt = (c, u, y0 = 900, y1 = 1040, n = 16, seed = 3) => S.crowd(c, n, y0, y1, u, seed, .45, 0);
const PRI = { ...PRIEST };

export const SHOTS = [
  // —— PARTE 1 ——
  { at: 'p1_1', part: 1, push: [960, 600], draw(c, u) {
    winter(c); ground(c, '#A89A7C', 930);
    for (const [x, sc, p] of [[560, .8, WOMAN('#8A6A9A', '#E8DCC0')], [980, .95, BERN], [1340, .85, WOMAN('#7A8A6A', '#E8DCC0')]])
      fig(c, x - u * 18, 1030, sc, p, { aL: .3, aR: .3, eyes: 'open', step: sw(u, 4, .4), lean: -.05 });
    stamp(c, 'FEBRERO DE 1858', 520, 230, u - .5, { size: 76, rot: -.05 }); slip(c, 'a buscar leña', 1400, 330, u - 2.2, { size: 48, rot: .03 });
  } },
  { at: 'p1_1', off: 5.6, push: [960, 600], draw(c, u) {
    winter(c); ground(c, '#A89A7C', 930); glow(c, 960, 520, 600, 'rgba(255,240,200,.35)');
    bern(c, 960, 1050, 1.5, { t: u }); stamp(c, 'BERNADETTE', 470, 230, u - .3, { size: 84, rot: -.04 }); stamp(c, '14 AÑOS', 1460, 300, u - 1.4, { size: 84, rot: .04 });
    slip(c, 'Soubirous', 1460, 440, u - 2.2, { size: 46, rot: .02 });
  } },
  { at: 'p1_1', off: 10.2, push: [1180, 560], draw(c, u) {
    gruta(c, u, { lit: 1 }); const a = ss(seg(u, .5, 1.6)); L.niche(c, 1470, 660, a); L.lady(c, 1470, 760, .5, u, a);
    bern(c, 520, 1060, 1.1, { eyes: 'wide', aL: .5, aR: .5, t: u }); slip(c, 'una señora vestida de blanco', 800, 260, u - 1.4, { size: 52, rot: -.02 });
  } },
  { at: 'p1_2', push: [900, 560], draw(c, u) {
    S.sunsky(c, '#B7C6CE', '#E0D8C4'); L.town(c, 900); card(c, rect(-20, 900, W + 40, H), '#9A8A6A', { sh: 8 });
    place(c, 'Lourdes', 960, 130, 60, seg(u, .3, 1), '#2B2219'); slip(c, 'sur de Francia', 1500, 230, u - 1.2, { size: 44, rot: .02 });
    bern(c, 960, 1050, 1.1, { t: u }); slip(c, 'una antigua cárcel', 960, 420, u - 2.6, { size: 54, rot: -.02 });
  } },
  { at: 'p1_2', off: 7.5, push: [960, 600], draw(c, u) {
    S.wall(c, '#CDBB98', '#8E7A5A'); S.bedRoom(c, 1330, 930);
    fig(c, 560, 1050, 1.4, BERN, { aL: .8, aR: .6, eyes: 'closed', tilt: .1, mouth: Math.max(0, Math.sin(twos(u) * 5)) * .5 });
    slip(c, 'asma', 560, 230, u - .6, { size: 60, rot: -.03 }); slip(c, 'no sabía leer', 1200, 250, u - 2.2, { size: 52, rot: .02 }); slip(c, 'apenas fue a la escuela', 1200, 360, u - 4.0, { size: 44, rot: -.02 });
  } },
  { at: 'p1_2', off: 13.2, push: [900, 600], draw(c, u) {
    winter(c); L.river(c, 880, u); ground(c, '#8E8A6E', 980); J.tree(c, 1560, 960, 1.1);
    bern(c, 800, 1040, 1.3, { lean: .25, aL: .9, aR: .2, eyes: 'down' }); slip(c, 'se quitó las medias', 560, 260, u - .5, { size: 46, rot: -.03 });
    stamp(c, 'UN RUIDO', 1360, 240, u - 3.0, { size: 72, rot: .04 }); slip(c, 'como un golpe de viento', 1360, 360, u - 3.8, { size: 44, rot: .02 });
    c.save(); c.strokeStyle = 'rgba(70,60,50,.5)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const k = (u * .8 + hash(i)) % 1; c.beginPath(); c.moveTo(W - k * 1900, 540 + hash(i * 3) * 300); c.lineTo(W - k * 1900 + 130, 540 + hash(i * 3) * 300); c.stroke(); } c.restore();
  } },
  { at: 'p1_2', off: 18.0, push: [1180, 560], draw(c, u) {
    gruta(c, u, { lit: 1 }); const a = ss(seg(u, .3, 1.2)); L.niche(c, 1470, 650, a); L.lady(c, 1470, 770, .52, u, a);
    bern(c, 560, 1060, 1.1, { aL: .9, aR: .9, eyes: 'up', t: u }); slip(c, 'faja azul', 1000, 250, u - .8, { size: 50, rot: -.02 }); slip(c, 'un rosario', 1000, 360, u - 1.8, { size: 50, rot: .02 });
    slip(c, 'las otras no vieron nada', 560, 800, u - 3.6, { size: 46, rot: -.02 });
  } },
  { at: 'p1_3', push: [960, 560], draw(c, u) {
    S.sunsky(c, '#F4EBD2', '#FFFDF0'); glow(c, 960, 420, 800, 'rgba(255,248,215,.7)'); L.lady(c, 960, 1000, 1.25, u, 1);
    stamp(c, 'AQUÉRO', 440, 250, u - .4, { size: 92, rot: -.04 }); slip(c, '«aquella», en su dialecto', 1470, 360, u - 1.6, { size: 46, rot: .03 });
    slip(c, 'y le sonrió', 1470, 470, u - 3.4, { size: 50, rot: -.02 });
  } },
  // —— PARTE 2 ——
  { at: 'p2_1', part: 1, push: [960, 600], draw(c, u) {
    winter(c); ground(c, '#A89A7C', 930); crowdAt(c, u, 940, 1060, 18, 5);
    bern(c, 900, 1050, 1.3, { step: sw(u, 4, .4) }); slip(c, 'cientos de personas', 1400, 260, u - 1.6, { size: 52, rot: .02 });
    stamp(c, 'NADIE LA VEÍA', 520, 240, u - .4, { size: 80, rot: -.04 });
  } },
  { at: 'p2_2', push: [1100, 600], draw(c, u) {
    gruta(c, u, { lit: 1 }); const a = ss(seg(u, .3, 1)); L.niche(c, 1470, 650, a); L.lady(c, 1470, 770, .52, u, a);
    kneel(c, 780, 1060, 1.3); crowdAt(c, u, 1010, 1060, 8, 9);
    stamp(c, 'QUINCE DÍAS', 480, 230, u - .6, { size: 80, rot: -.04 }); slip(c, 'cada mañana', 480, 350, u - 1.6, { size: 48, rot: .02 });
  } },
  { at: 'p2_2', off: 7.5, push: [900, 560], draw(c, u) {
    S.sunsky(c, '#E8E0CC', '#FFFDF0'); glow(c, 900, 540, 700, 'rgba(255,248,215,.6)'); kneel(c, 900, 1090, 1.9, { halo: .35 });
    slip(c, 'el rostro cambiado', 1440, 330, u - 1.0, { size: 54, rot: .02 }); slip(c, 'no oía nada a su alrededor', 1440, 450, u - 2.6, { size: 46, rot: -.02 });
  } },
  { at: 'p2_2', off: 14.2, push: [900, 620], draw(c, u) {
    S.wall(c, '#CDBB98', '#8E7A5A'); fig(c, 1380, 1050, 1.3, DOC('#3E4652'), { dir: -1, aL: .3, aR: .9, eyes: 'open' });
    kneel(c, 740, 1060, 1.3); S.candle(c, 1020, 900, u, 1.6, 1);
    stamp(c, 'LA LLAMA NO LE QUEMÓ', 960, 220, u - .8, { size: 70, rot: -.02 }); slip(c, 'según contó un médico', 960, 330, u - 2.2, { size: 46, rot: .02 });
  } },
  { at: 'p2_2', off: 20.3, push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); fig(c, 420, 1050, 1.25, DOC('#E8E4DC'), { aL: .3, aR: .8, eyes: 'open' }); fig(c, 960, 1070, 1.25, BERN, { aL: .2, aR: .2, eyes: 'open' });
    fig(c, 1500, 1050, 1.25, DOC('#3E4652', { glasses: true }), { dir: -1, aL: .3, aR: .8, eyes: 'open' });
    stamp(c, 'MÉDICOS', 960, 220, u - .4, { size: 84, rot: -.03 }); slip(c, 'ninguna enfermedad mental', 960, 340, u - 1.6, { size: 52, rot: .02 });
  } },
  { at: 'p2_2', off: 25.2, push: [900, 600], draw(c, u) {
    S.wall(c, '#CDBB98', '#7B6A57'); S.table(c, 960, 960, 700); L.dossier(c, 960, 840, -.04, .8);
    fig(c, 480, 1050, 1.35, L.POLICE, { aL: .3, aR: 1.0, eyes: 'open', mouth: talk(u) }); fig(c, 1440, 1060, 1.25, BERN, { dir: -1, aL: .2, aR: .2, eyes: 'open' });
    bubble(c, '¿Seguro que ha visto eso?', 560, 300, 500, 560, u - .3, { size: 44 }); bubble(c, 'Sí. Es lo que vi.', 1440, 300, 1440, 640, u - 2.2, { size: 44 });
    slip(c, 'el comisario', 480, 150, u - .2, { size: 40, rot: -.02 });
  } },
  { at: 'p2_3', push: [960, 600], draw(c, u) {
    gruta(c, u, { lit: 0 }); L.fence(c, 960); fig(c, 560, 1070, 1.3, POLICE, { aL: .3, aR: 1.0, eyes: 'open' });
    crowdAt(c, u, 1000, 1060, 12, 4); stamp(c, 'PROHIBIDO', 560, 240, u - .4, { size: 84, rot: -.04 }); slip(c, 'el prefecto mandó vallar la gruta', 1100, 360, u - 1.6, { size: 46, rot: .02 });
    slip(c, 'pero la gente seguía llegando', 1100, 470, u - 4.2, { size: 46, rot: -.02 });
  } },
  // —— PARTE 3 ——
  { at: 'p3_1', part: 1, push: [1180, 560], draw(c, u) {
    gruta(c, u, { lit: 1 }); const a = ss(seg(u, .2, 1)); L.niche(c, 1470, 650, a); L.lady(c, 1470, 770, .52, u, a, { aR: 1.1 });
    kneel(c, 640, 1060, 1.3); bubble(c, 'Bebe de la fuente', 1000, 250, 1450, 520, u - .8, { size: 48 }); slip(c, 'pero no había fuente', 640, 340, u - 3.2, { size: 48, rot: -.02 });
  } },
  { at: 'p3_2', push: [960, 640], draw(c, u) {
    gruta(c, u, { lit: 0 }); L.mud(c, 780, 1030, 130);
    c.save(); c.translate(780, 1010); c.rotate(.5); fig(c, 0, 0, 1.2, BERN, { lean: .5, aL: 1.6, aR: 1.6, eyes: 'down' }); c.restore();
    slip(c, 'escarbó con las manos', 1300, 280, u - .8, { size: 54, rot: .02 }); slip(c, 'en el fondo de la gruta', 1300, 390, u - 2.4, { size: 46, rot: -.02 });
  } },
  { at: 'p3_2', off: 6.0, push: [960, 620], draw(c, u) {
    gruta(c, u, { lit: 0 }); L.mud(c, 900, 1040, 150); fig(c, 900, 1050, 1.8, BERN, { aL: 1.0, aR: 1.3, eyes: 'closed' });
    c.save(); c.fillStyle = '#6A4E36'; c.beginPath(); c.ellipse(900, 1050 - 285 * 1.8 - 76 * 1.8 * .85 + 30, 40, 18, 0, 0, 7); c.fill(); c.restore();
    stamp(c, 'BARRO', 1500, 300, u - .6, { size: 90, rot: .04 }); slip(c, 'se lo untó en la cara', 1500, 430, u - 2.2, { size: 46, rot: -.02 });
  } },
  { at: 'p3_2', off: 11.0, push: [960, 620], draw(c, u) {
    gruta(c, u, { lit: 0 }); crowdAt(c, u, 980, 1060, 14, 11); fig(c, 560, 1060, 1.1, BERN, { aL: .3, aR: .3, eyes: 'closed' });
    bubble(c, '¡Está loca!', 1100, 300, 1100, 640, u - .4, { size: 50 }); bubble(c, 'Qué vergüenza…', 1560, 360, 1560, 700, u - 1.8, { size: 44 });
    slip(c, 'algunos se rieron', 560, 260, u - 1.0, { size: 46, rot: -.02 });
  } },
  { at: 'p3_3', push: [960, 600], draw(c, u) {
    gruta(c, u, { lit: 0 }); L.mud(c, 780, 1030, 130); L.spring(c, 780, 880, ss(seg(u, .8, 4.5)), u);
    stamp(c, 'AL DÍA SIGUIENTE', 520, 240, u - .4, { size: 74, rot: -.04 }); slip(c, 'un hilo de agua', 1400, 330, u - 1.6, { size: 52, rot: .02 }); slip(c, 'cada día salía más', 1400, 440, u - 3.4, { size: 46, rot: -.02 });
  } },
  { at: 'p3_3', off: 6.0, push: [960, 600], draw(c, u) {
    gruta(c, u, { lit: 0 }); L.spring(c, 1180, 850, 1, u);
    fig(c, 640, 1060, 1.3, WOMAN('#8A6A9A', '#C8463A'), { aL: 1.0, aR: .2, eyes: 'wide', mouth: talk(u) }); card(c, ell(716, 835, 24, 24), C.skin, { sh: 0, rim: 3 });
    stamp(c, 'LA MANO PARALIZADA', 960, 210, u - .6, { size: 70, rot: -.02 }); slip(c, 'según cuentan, dijo que se curó', 960, 320, u - 2.0, { size: 44, rot: .02 });
  } },
  { at: 'p3_3', off: 10.8, push: [900, 600], draw(c, u) {
    S.sunsky(c, '#B7C6CE', '#E8E0CC'); L.grotto(c, 960, 960, 1.4, 0); card(c, rect(-20, 940, W + 40, H), '#7E8C6E', { sh: 8 }); L.spring(c, 960, 830, 1, u);
    stamp(c, 'SIGUE MANANDO HOY', 960, 190, u - .4, { size: 74, rot: -.02 });
  } },
  // —— PARTE 4 ——
  { at: 'p4_1', part: 1, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); L.cross(c, 960, 360, 1.4); fig(c, 1300, 1060, 1.4, PRI, { dir: -1, aL: .5, aR: .5, eyes: 'open', brow: 8, mouth: talk(u) }); bern(c, 620, 1050, 1.3);
    stamp(c, 'EL PÁRROCO', 520, 230, u - .3, { size: 80, rot: -.04 }); bubble(c, '¿Cómo se llama?', 1300, 330, 1300, 620, u - 1.4, { size: 48 });
  } },
  { at: 'p4_2', push: [1180, 560], draw(c, u) {
    gruta(c, u, { lit: 1 }); const a = ss(seg(u, .2, 1)); L.niche(c, 1470, 650, a); L.lady(c, 1470, 770, .52, u, a);
    kneel(c, 700, 1060, 1.3); slip(c, 'le preguntó su nombre', 960, 250, u - .8, { size: 54, rot: -.02 });
  } },
  { at: 'p4_2', off: 6.2, push: [960, 560], draw(c, u) {
    S.sunsky(c, '#F4EBD2', '#FFFDF0'); glow(c, 960, 520, 800, 'rgba(255,248,215,.7)'); L.lady(c, 560, 1040, 1.4, u, 1, { aR: 1.1 });
    bubble(c, 'Yo soy la\nInmaculada Concepción', 1250, 330, 760, 520, u - .6, { size: 54 }); slip(c, 'en el dialecto de la niña', 1250, 620, u - 3.0, { size: 44, rot: .02 });
  } },
  { at: 'p4_2', off: 11.8, push: [900, 600], draw(c, u) {
    winter(c); ground(c, '#A89A7C', 930); bern(c, 760 + u * 40, 1050, 1.4, { step: sw(u, 4, .5), eyes: 'up', mouth: talk(u) });
    bubble(c, 'Inmaculada… Concepción…', 960, 280, 880, 600, u - .3, { size: 50 }); slip(c, 'no entendía esas palabras', 1450, 420, u - 2.0, { size: 46, rot: .02 });
  } },
  { at: 'p4_2', off: 16.8, push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); L.cross(c, 960, 330, 1.2); fig(c, 1280, 1060, 1.5, PRI, { dir: -1, aL: .9, aR: .9, eyes: 'wide', brow: 12 }); bern(c, 620, 1050, 1.2, { mouth: talk(u) });
    stamp(c, 'SE QUEDÓ PÁLIDO', 960, 200, u - .6, { size: 76, rot: -.03 });
  } },
  { at: 'p4_2', off: 20.5, push: [900, 600], draw(c, u) {
    S.arches(c, '#E8DCC0', 3, 120); S.wall(c, '#E8DCC0', '#9A8466'); fig(c, 1280, 1050, 1.3, POPE, { aL: .3, aR: .9, eyes: 'open' });
    yearTag(c, '1854', u - .2); slip(c, 'el dogma, cuatro años antes', 1000, 420, u - 1.2, { size: 50, rot: -.02 }); bern(c, 560, 1050, 1.1); slip(c, 'no sabía leer', 560, 330, u - 2.4, { size: 44, rot: .02 });
  } },
  { at: 'p4_3', push: [900, 600], draw(c, u) {
    S.arches(c, '#E8DCC0', 3, 120); S.wall(c, '#E8DCC0', '#9A8466'); fig(c, 960, 1050, 1.45, J.BISHOP, { aL: .3, aR: .9, eyes: 'open', mouth: talk(u) });
    yearTag(c, '1862', u - .2); stamp(c, 'DIGNAS DE CRÉDITO', 1400, 300, u - 1.0, { size: 68, rot: .04 });
  } },
  { at: 'p4_3', off: 6.4, push: [1000, 640], draw(c, u) {
    winter(c); card(c, rect(-20, 940, W + 40, H), '#8E8A6E', { sh: 8 }); L.grotto(c, 700, 960, 1.0, 0); L.basilica(c, 1500, 960, .55);
    slip(c, 'una capilla donde pidió la señora', 960, 220, u - .6, { size: 50, rot: -.02 }); stamp(c, 'NADIE OBLIGADO A CREER', 960, 340, u - 3.0, { size: 56, rot: .02 });
  } },
  // —— PARTE 5 ——
  { at: 'p5_1', part: 1, push: [960, 700], draw(c, u) {
    S.sunsky(c, '#B7D0E0', '#F4EBD2'); hills(c, 800, 60, '#9AA8B0', 3); L.basilica(c, 960, 920, 1.05); card(c, rect(-20, 920, W + 40, H), '#B8AE98', { sh: 8 });
    crowdAt(c, u, 940, 1060, 26, 8); stamp(c, 'MILLONES', 460, 230, u - .3, { size: 84, rot: -.04 }); slip(c, 'de peregrinos cada año', 1460, 300, u - 1.8, { size: 48, rot: .02 });
  } },
  { at: 'p5_2', push: [900, 600], draw(c, u) {
    S.sunsky(c, '#B7D0E0', '#F4EBD2'); card(c, rect(-20, 900, W + 40, H), '#B8AE98', { sh: 8 });
    for (let i = 0; i < 3; i++) { L.wheelchair(c, 380 + i * 330, 1040, 1.2); fig(c, 380 + i * 330 + 10, 1010, .8, SICK, { aL: .3, aR: .3, eyes: 'closed', bob: -30 }); }
    L.bath(c, 1560, 1000, 520); slip(c, 'en camillas y sillas de ruedas', 900, 250, u - .6, { size: 50, rot: -.02 }); slip(c, 'se bañan en el agua del manantial', 1400, 380, u - 2.4, { size: 44, rot: .02 });
  } },
  { at: 'p5_2', off: 5.6, push: [960, 640], draw(c, u) {
    S.night(c, u, '#161430', '#2E2A4A'); L.basilica(c, 960, 840, .85, 1); card(c, rect(-20, 840, W + 40, H), '#2A2E40', { sh: 8 });
    for (let i = 0; i < 12; i++) L.pilgrim(c, 160 + i * 150, 960 + (i % 3) * 36, .55, [PEASANT('#8A6A9A'), WOMAN('#6B7A8E', '#E8DCC0'), PEASANT('#B5684A')][i % 3], u, i);
    slip(c, 'procesión con velas', 960, 200, u - .6, { size: 54, rot: -.02 });
  } },
  { at: 'p5_2', off: 10.4, push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); S.table(c, 960, 960, 760); L.dossier(c, 700, 830, -.05, .7); L.dossier(c, 1100, 830, .05, .7);
    fig(c, 420, 1060, 1.25, DOC('#E8E4DC'), { aL: .3, aR: .6, eyes: 'open' }); fig(c, 1500, 1060, 1.25, DOC('#3E4652'), { dir: -1, aL: .3, aR: .6, eyes: 'open' });
    yearTag(c, '1883', u - .2); stamp(c, 'BURÓ MÉDICO', 960, 190, u - .8, { size: 70, rot: -.02 }); stamp(c, 'MÁS DE 7.000', 960, 330, u - 2.6, { size: 70, rot: .03 });
  } },
  { at: 'p5_3', push: [960, 600], draw(c, u) {
    S.sunsky(c, '#F4EBD2', '#FFFDF0'); glow(c, 960, 520, 800, 'rgba(255,248,215,.55)');
    txt(c, '70', 960, 560, { font: `520px 'Lilita One'`, col: C.red }); stamp(c, 'RECONOCIDAS POR LA IGLESIA', 960, 190, u - .4, { size: 66, rot: -.02 }); slip(c, 'de más de siete mil declaradas', 960, 900, u - 2.0, { size: 52, rot: .02 });
  } },
  { at: 'p5_3', off: 6.4, push: [960, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); L.dossier(c, 560, 640, -.04, 1.4);
    slip(c, 'repentina', 1400, 280, u - .4, { size: 66, rot: -.02 }); slip(c, 'completa', 1400, 420, u - 1.6, { size: 66, rot: .02 }); slip(c, 'duradera', 1400, 560, u - 2.8, { size: 66, rot: -.02 });
    slip(c, 'y la medicina no la explica', 1100, 760, u - 4.4, { size: 52, rot: .02 });
  } },
  { at: 'p5_3', off: 12.8, push: [900, 600], draw(c, u) {
    S.wall(c, '#CDBB98', '#7B6A57'); S.table(c, 960, 960, 760); fig(c, 560, 1060, 1.35, DOC('#E8E4DC'), { aL: .3, aR: .9, eyes: 'open' });
    for (let i = 0; i < 6; i++) { const k = (u * .35 + i * .17) % 1; L.dossier(c, 1000 + i * 90 + k * 200, 700 + k * 340, -.3 + i * .15, .35); }
    slip(c, 'los médicos descartan casi todos', 1300, 230, u - .4, { size: 50, rot: .02 });
  } },
  { at: 'p5_3', off: 17.6, push: [900, 600], draw(c, u) {
    S.arches(c, '#E8DCC0', 3, 120); S.wall(c, '#E8DCC0', '#9A8466'); fig(c, 960, 1050, 1.45, J.BISHOP, { aL: .3, aR: .9, eyes: 'open', mouth: talk(u) });
    slip(c, 'los médicos dicen si hay explicación', 640, 270, u - .4, { size: 44, rot: -.02 }); stamp(c, 'DECIDE EL OBISPO', 1400, 330, u - 1.8, { size: 66, rot: .03 });
  } },
  // —— PARTE 6 ——
  { at: 'p6_1', part: 1, push: [960, 600], draw(c, u) {
    winter(c); ground(c, '#A89A7C', 930); crowdAt(c, u, 940, 1060, 20, 6); bern(c, 1500 + sw(u, 6, 20), 1050, 1.3, { dir: -1, aL: .5, aR: .5, eyes: 'wide' });
    stamp(c, 'NUNCA SE APROVECHÓ', 700, 230, u - .4, { size: 74, rot: -.03 });
  } },
  { at: 'p6_2', push: [900, 600], draw(c, u) {
    S.wall(c, '#D6C7A6', '#9A8466'); J.coins(c, 960, 860, .9, 8); bern(c, 560, 1050, 1.4, { aL: 1.0, aR: 1.0, eyes: 'closed', mouth: 0 });
    stamp(c, 'NI DINERO', 460, 220, u - .3, { size: 80, rot: -.04 }); stamp(c, 'NI FAMA', 1450, 300, u - 1.4, { size: 80, rot: .04 });
  } },
  { at: 'p6_2', off: 6.0, push: [900, 640], draw(c, u) {
    S.sunsky(c, '#B7C6CE', '#E8E0CC'); card(c, rect(-20, 900, W + 40, H), '#9A8A6A', { sh: 8 }); S.convent(c, 1220, 960, 1.35, 0);
    yearTag(c, '1866', u - .2); place(c, 'Nevers', 560, 330, 60, seg(u, .8, 1.6), '#2B2219'); slip(c, 'muy lejos de Lourdes', 560, 440, u - 2.0, { size: 48, rot: -.02 });
    fig(c, 640 + u * 20, 1060, 1.1, BERN_N, { step: sw(u, 4, .4), aL: .2, aR: .2, eyes: 'open' });
  } },
  { at: 'p6_2', off: 11.6, push: [960, 640], draw(c, u) {
    gruta(c, u, { lit: 0 }); fig(c, 600, 1060, 1.2, BERN_N, { dir: -1, aL: .2, aR: .2, eyes: 'closed', step: sw(u, 3, .2) }); L.cross(c, 760, 560, 1.3, '#C8463A'); 
    stamp(c, 'JAMÁS VOLVIÓ A LA GRUTA', 960, 190, u - .4, { size: 66, rot: -.02 }); slip(c, 'repetía que su deber era pasar desapercibida', 960, 320, u - 2.2, { size: 42, rot: .02 });
  } },
  { at: 'p6_2', off: 16.6, push: [900, 620], draw(c, u) {
    S.wall(c, '#CDBB98', '#8E7A5A'); S.bedRoom(c, 960, 960); fig(c, 560, 1060, 1.1, BERN_N, { aL: .5, aR: .5, eyes: 'closed' });
    stamp(c, '16 DE ABRIL DE 1879', 960, 190, u - .4, { size: 66, rot: -.02 }); slip(c, 'treinta y cinco años', 1450, 330, u - 1.8, { size: 52, rot: .02 });
  } },
  { at: 'p6_3', push: [960, 600], draw(c, u) {
    S.sunsky(c, '#F4EBD2', '#FFFDF0'); glow(c, 960, 520, 800, 'rgba(255,248,215,.6)'); fig(c, 960, 1070, 1.5, BERN_N, { aL: .3, aR: .3, eyes: 'up', halo: .8, t: u });
    yearTag(c, '1933', u - .2); stamp(c, 'DECLARADA SANTA', 1450, 300, u - 1.0, { size: 70, rot: .04 });
  } },
  { at: 'p6_3', off: 6.2, push: [960, 640], draw(c, u) {
    S.night(c, u, '#161430', '#2E2A4A'); card(c, rect(-20, 900, W + 40, H), '#2A2E40', { sh: 8 }); L.urn(c, 960, 980, 1.5);
    slip(c, 'el cuerpo apareció intacto', 960, 230, u - .6, { size: 54, rot: -.02 }); slip(c, 'según los informes de la Iglesia', 960, 350, u - 2.2, { size: 44, rot: .02 });
  } },
  { at: 'p6_3', off: 12.6, push: [1000, 600], draw(c, u) {
    gruta(c, u, { night: 1, lit: 1 }); const a = .5 + .2 * Math.sin(u * 2); L.niche(c, 1470, 650, a * .8);
    for (let i = 0; i < 8; i++) L.taper(c, 140 + i * 150, 1040 + (i % 2) * 30, u, 1.2);
    stamp(c, '¿QUÉ VIO?', 560, 230, u - .8, { size: 100, rot: -.04 });
  } },
];
