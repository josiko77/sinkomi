// Visiones Ocultas · Ep.1 · Escena 1 — prueba de 5 s (Impasto Oil Painting)
import { Impasto, Strokes, hex, KNIFE, DAB } from './engine/impasto.js';
import { Ref, paintRef } from './engine/plate.js';
import { P, E as EL, lin, rad, lerp, clamp, ss, seg, eio, hash } from './common.js';

const W = 1920, H = 1080, CX = 1210, CY = 600;   // CX,CY: la cara de la mujer
const FX = 560, FY = 470;                         // la llama
let E, plateB, plateTex, dyn, titleB, titleTex;

function buildRoom() {
  const R = new Ref(W, H, .75);
  // pared: oscuridad cálida alrededor de la vela
  R.fill(P([[0, 0], [W, 0], [W, 700], [0, 700]]), rad(FX, FY, 20, 1250, [[0, '#d99a52'], [.16, '#8a4c24'], [.45, '#3a2216'], [1, '#0f0d16']]), { dir: -6, fallback: -6, group: 'wall', maxR: 44, detail: 1.6 });
  // suelo
  R.fill(P([[0, 700], [W, 700], [W, H], [0, H]]), rad(FX, 760, 30, 1300, [[0, '#5a3418'], [.5, '#241610'], [1, '#0a0910']]), { dir: 2, fallback: 2, group: 'floor', maxR: 40, detail: 1.5 });
  // mesita
  R.fill(P([[430, 640], [700, 640], [716, 668], [414, 668]]), '#6a4122', { dir: 0, group: 'tabtop', maxR: 8 });
  R.fill(P([[440, 668], [704, 668], [696, 900], [452, 900]]), lin(430, 0, 700, 0, [[0, '#3a2012'], [1, '#150d0a']]), { dir: 88, group: 'tab', maxR: 14 });
  // vela
  R.fill(P([[535, 560], [585, 560], [588, 642], [532, 642]]), lin(530, 0, 590, 0, [[0, '#fff0cc'], [.5, '#f0d49a'], [1, '#b88a52']]), { dir: 88, group: 'candle', maxR: 8 });
  R.fill(EL(560, 556, 28, 7), '#ffe6a8', { dir: 0, group: 'wax', maxR: 5 });
  R.line(c => { c.moveTo(560, 548); c.lineTo(560, 530); }, '#1a0e08', 4, { dir: 'edge', group: 'wick', maxR: 3 });
  // cama: cabecero y marco
  R.fill(P([[880, 330], [1960, 330], [1960, 470], [880, 470]]), lin(0, 330, 0, 470, [[0, '#2a1810'], [1, '#150d0b']]), { dir: 0, group: 'head', maxR: 20 });
  R.fill(P([[820, 470], [1960, 470], [1960, 1080], [760, 1080]]), lin(0, 470, 0, 1080, [[0, '#1c1210'], [1, '#0b090c']]), { dir: 6, group: 'bedframe', maxR: 30 });
  // manta (plano claro, apagado) con luz de vela por la izquierda
  R.fill(P([[820, 770], [1700, 740], [1960, 1080], [700, 1080]]), lin(700, 0, 1700, 0, [[0, '#a0764a'], [.35, '#6c5238'], [1, '#2a2020']]), { dir: -4, fallback: -4, group: 'blanket', maxR: 30, detail: 1.4 });
  // sábana vuelta
  R.fill(P([[900, 720], [1620, 700], [1700, 760], [820, 780]]), lin(860, 0, 1660, 0, [[0, '#e6cfa0'], [.5, '#b79c78'], [1, '#5a4a40']]), { dir: -3, group: 'sheet', maxR: 14 });
  // almohada
  R.fill(EL(1210, 690, 330, 120, -.02), lin(900, 0, 1500, 0, [[0, '#e9d6ac'], [.55, '#b49c78'], [1, '#4d423c']]), { dir: 0, group: 'pillow', maxR: 22 });
  // cuerpo bajo la sábana (hombro)
  R.fill(EL(1400, 780, 300, 90, -.1), lin(1100, 0, 1700, 0, [[0, '#8f7656'], [1, '#33282a']]), { dir: -8, group: 'body', maxR: 20 });
  // toca de la monja: velo redondeado que cae sobre los hombros
  R.fill(c => { c.moveTo(1050, 700); c.bezierCurveTo(1000, 560, 1060, 440, 1210, 430); c.bezierCurveTo(1360, 440, 1420, 560, 1370, 700); c.bezierCurveTo(1300, 730, 1120, 730, 1050, 700); }, lin(1030, 0, 1390, 0, [[0, '#d9c29a'], [.45, '#bfa47c'], [.8, '#6b5646'], [1, '#2e2222']]), { dir: 78, group: 'coif', maxR: 12 });
  // cara
  R.fill(EL(CX, CY + 10, 92, 128, .04), lin(CX - 100, 0, CX + 100, 0, [[0, '#f4d6b0'], [.5, '#d9ae85'], [1, '#6f5446']]), { dir: 88, group: 'face', maxR: 7, detail: 2 });
  // sombra bajo la toca, frente
  R.tint(P([[CX - 100, CY - 125], [CX + 100, CY - 130], [CX + 90, CY - 70], [CX - 90, CY - 70]]), 'rgba(90,50,40,.35)');
  // ojos cerrados, nariz, boca
  R.line(c => { c.moveTo(CX - 62, CY - 12); c.quadraticCurveTo(CX - 40, CY - 4, CX - 18, CY - 14); }, '#3a1e16', 5, { dir: 'edge', group: 'eyeL', maxR: 2.5 });
  R.line(c => { c.moveTo(CX + 22, CY - 14); c.quadraticCurveTo(CX + 44, CY - 4, CX + 66, CY - 12); }, '#3a1e16', 5, { dir: 'edge', group: 'eyeR', maxR: 2.5 });
  R.line(c => { c.moveTo(CX - 4, CY - 4); c.quadraticCurveTo(CX - 14, CY + 40, CX - 2, CY + 48); }, '#9a6a52', 5, { dir: 'edge', group: 'nose', maxR: 2.5 });
  R.line(c => { c.moveTo(CX - 28, CY + 84); c.quadraticCurveTo(CX, CY + 94, CX + 26, CY + 84); }, '#8a3d33', 6, { dir: 'edge', group: 'mouth', maxR: 2.5 });
  // manos con vendas, juntas sobre la sábana
  R.fill(EL(1210, 815, 150, 42, .02), '#e3c39a', { dir: 0, group: 'hands', maxR: 5 });
  for (let k = 0; k < 4; k++) R.fill(EL(1210, 798 + k * 12, 150 - k * 6, 8, k % 2 ? .05 : -.05), lin(0, 780, 0, 850, [[0, '#f8eedb'], [1, '#c4af8c']]), { dir: 0, group: 'band' + k, maxR: 3 });
  R.fill(EL(1215, 812, 8, 6), '#a53a2c', { dir: 0, group: 'mark', maxR: 3 });
  return { st: paintRef(R, { R: [40, 20, 9, 4.5, 2.2], T: 10, seed: 41 }), ref: R };
}

function buildTitle() {
  const R = new Ref(900, 130, 1);
  R.text('VISIONES OCULTAS', 450, 92, '500 76px "Cormorant SC"', lin(0, 30, 0, 110, [[0, '#fff3d6'], [1, '#e8be72']]), { dir: 'edge', fallback: 8, maxR: 5, group: 't' });
  return { st: paintRef(R, { R: [6, 3, 1.8], T: 10, seed: 22, app: x => x / 900 * .85 }), ref: R };
}

export async function setup(canvas) {
  await document.fonts.load('500 76px "Cormorant SC"');
  E = new Impasto(canvas); dyn = new Strokes(4096);
  const r = buildRoom(); plateB = E.batch(r.st.data()); plateTex = E.texture(r.ref.ctx.canvas);
  const t = buildTitle(); titleB = E.batch(t.st.data()); titleTex = E.texture(t.ref.ctx.canvas);
  return frame;
}

const flick = t => .5 + .5 * Math.sin(t * 9.1) * .5 + .3 * Math.sin(t * 17.3 + 1) + .2 * Math.sin(t * 5.2 + 2);

function frame(t) {
  E.begin();
  // cámara: empuje lento hacia la cara, con un leve desplazamiento
  const k = eio(seg(t, .8, 4.0));
  const zoom = lerp(1.0, 2.1, k);
  const cam = { x: lerp(W / 2, CX - 70, k), y: lerp(H / 2, CY + 20, k), zoom };
  E.under(plateTex, W, H, { t, cam, M: [1, 0, 0, 1, 0, 0], grey: 0 });
  E.draw(plateB, { t, cam, grey: 0, reveal: 1e6, appear: -1e6 });
  // llama: dabs que titilan (semilla fija: no hierve)
  const f = clamp(flick(t) * .5 + .55, .3, 1.15), up = 1 + .12 * Math.sin(t * 7);
  dyn.clear();
  const wob = Math.sin(t * 6.3) * 3 + Math.sin(t * 11.1) * 1.5;
  dyn.push({ x: FX + wob * .5, y: FY - 4, ang: 1.5708, len: 70 * f * up, wid: 34 * f, c: hex('#f08a28'), c2: hex('#ffb040'), type: DAB, seed: 3, hgt: .6 });
  dyn.push({ x: FX + wob * .3, y: FY - 6, ang: 1.5708, len: 48 * f * up, wid: 22 * f, c: hex('#ffd060'), c2: hex('#ffe9a0'), type: DAB, seed: 4, hgt: .9 });
  dyn.push({ x: FX + wob * .2, y: FY + 2, ang: 1.5708, len: 22 * f, wid: 12 * f, c: hex('#fff6dc'), type: DAB, seed: 5, hgt: 1.1 });
  E.drawNow(dyn.data(), { t, cam, grey: 0 });
  // halo de luz de vela sobre la cara: pinceladas cálidas suaves
  dyn.clear();
  const glow = ss(seg(t, 2.6, 3.8));
  for (let i = 0; i < 14; i++) {
    const a = hash(i * 3.3) * 6.28, d = 40 + hash(i * 1.9) * 80;
    dyn.push({ x: CX - 70 + Math.cos(a) * d, y: CY + 10 + Math.sin(a) * d * 1.2, ang: -.5, len: 60 + hash(i) * 50, wid: 20 + hash(i + 4) * 20, c: hex('#e8a668'), c2: hex('#f6c890'), type: KNIFE, seed: 90 + i, alpha: .16 * glow, hgt: .5 });
  }
  E.drawNow(dyn.data(), { t, cam, grey: 0 });
  // título pintado con la espátula, fijo en pantalla (abajo a la derecha)
  if (t > 3.55) {
    const tc = { x: 10, y: 505, zoom: 1 };
    E.under(titleTex, 900, 130, { t, cam: tc, M: [1, 0, 0, 1, 0, 0], grey: 0, alpha: ss(seg(t, 3.9, 4.4)) });
    E.draw(titleB, { t, cam: tc, grey: 0, appear: 3.6, appDur: 1.0, reveal: 1e6 });
  }
  // post: luz rasante al final
  const g = ss(seg(t, 3.2, 4.2)) * (1 - ss(seg(t, 4.5, 5.0)) * .6);
  E.finish({ light: [lerp(-.55, -.9, g), lerp(-.6, -.2, g), lerp(.7, .3, g)], norm: lerp(3.2, 6.5, g), expo: lerp(1.0, 1.08, g), sat: 1.05, vig: .34, lightCol: [1, .88, .68], spec: .2 });
}
