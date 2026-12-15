// Figuras reutilizables (Ana Catalina adulta y personajes de apoyo), dibujadas para Ref
import { P, E as EL, lin } from './common.js';
// X: centro, Y: línea de los pies, s: escala (1 = 340 px de alto). o: dress, cap, skin, hands:[[x,y],[x,y]], eyes:'open'|'closed', tag
export function person(R, X, Y, s, o = {}) {
  const t = o.tag || 'p' + X + '_' + Y, dress = o.dress || '#6a5a4c', cap = o.cap || '#e6d6b6', skin = o.skin || '#e8c39c';
  const top = Y - 270 * s, hx = X, hy = Y - 320 * s;
  // vestido
  R.fill(c => { c.moveTo(X - 36 * s, top); c.lineTo(X + 36 * s, top); c.bezierCurveTo(X + 70 * s, top + 60 * s, X + 96 * s, Y - 90 * s, X + 98 * s, Y); c.lineTo(X - 98 * s, Y); c.bezierCurveTo(X - 96 * s, Y - 90 * s, X - 70 * s, top + 60 * s, X - 36 * s, top); c.closePath(); }, lin(X - 90 * s, 0, X + 90 * s, 0, [[0, o.dressLit || dress], [1, o.dressDark || '#2e2420']]), { dir: 86, group: t + 'dress', maxR: 10 * s + 3 });
  if (o.apron) R.fill(P([[X - 40 * s, top + 50 * s], [X + 40 * s, top + 50 * s], [X + 62 * s, Y - 4 * s], [X - 62 * s, Y - 4 * s]]), lin(0, top, 0, Y, [[0, '#f2e6cc'], [1, '#c4b290']]), { dir: 88, group: t + 'apron', maxR: 7 * s + 2 });
  // cuello y cabeza
  R.fill(P([[X - 14 * s, top - 6 * s], [X + 14 * s, top - 6 * s], [X + 12 * s, top + 16 * s], [X - 12 * s, top + 16 * s]]), skin, { dir: 88, group: t + 'neck', maxR: 4 });
  R.fill(EL(hx, hy, 40 * s, 48 * s), lin(hx - 40 * s, 0, hx + 40 * s, 0, [[0, o.skinLit || '#f6d9b6'], [1, o.skinDark || '#b98e6c']]), { dir: 88, group: t + 'head', maxR: 4 * s + 1, detail: 2 });
  // toca / velo
  R.fill(c => { c.moveTo(hx - 46 * s, hy + 18 * s); c.bezierCurveTo(hx - 56 * s, hy - 70 * s, hx + 56 * s, hy - 70 * s, hx + 46 * s, hy + 18 * s); c.bezierCurveTo(hx + 40 * s, hy - 24 * s, hx - 40 * s, hy - 24 * s, hx - 46 * s, hy + 18 * s); }, o.hair || cap, { dir: 80, group: t + 'cap', maxR: 5 * s + 1 });
  if (o.veilDown) R.fill(c => { c.moveTo(hx - 46 * s, hy + 10 * s); c.lineTo(hx - 70 * s, top + 120 * s); c.lineTo(hx + 70 * s, top + 120 * s); c.lineTo(hx + 46 * s, hy + 10 * s); c.closePath(); }, lin(hx - 70 * s, 0, hx + 70 * s, 0, [[0, '#f4ead2'], [1, '#bda988']]), { dir: 84, group: t + 'veil', maxR: 6 * s + 2 });
  if (o.hat === 'shako') { R.fill(P([[hx - 40 * s, hy - 40 * s], [hx + 40 * s, hy - 40 * s], [hx + 34 * s, hy - 130 * s], [hx - 34 * s, hy - 130 * s]]), '#22222c', { dir: 88, group: t + 'hat', maxR: 5 * s + 1 }); R.fill(EL(hx, hy - 128 * s, 12 * s, 12 * s), '#d8c060', { dir: 0, group: t + 'cock', maxR: 3 }); }
  if (o.hat === 'biretta') R.fill(P([[hx - 40 * s, hy - 44 * s], [hx + 40 * s, hy - 44 * s], [hx + 28 * s, hy - 84 * s], [hx - 28 * s, hy - 84 * s]]), '#1a1a20', { dir: 88, group: t + 'hat', maxR: 5 * s + 1 });
  if (o.collar) R.fill(P([[hx - 16 * s, top - 4 * s], [hx + 16 * s, top - 4 * s], [hx + 10 * s, top + 24 * s], [hx - 10 * s, top + 24 * s]]), '#f6f0e0', { dir: 88, group: t + 'collar', maxR: 3 });
  // ojos y boca
  const ey = hy - 4 * s;
  if (o.eyes === 'closed') R.line(c => { c.moveTo(hx - 24 * s, ey); c.quadraticCurveTo(hx - 14 * s, ey + 6 * s, hx - 4 * s, ey); c.moveTo(hx + 4 * s, ey); c.quadraticCurveTo(hx + 14 * s, ey + 6 * s, hx + 24 * s, ey); }, '#3a1e16', Math.max(3, 4 * s), { dir: 'edge', group: t + 'eyes', maxR: 2 });
  else { R.fill(EL(hx - 14 * s, ey, 5 * s, 4 * s), '#2e1a12', { dir: 0, group: t + 'eL', maxR: 2 }); R.fill(EL(hx + 14 * s, ey, 5 * s, 4 * s), '#2e1a12', { dir: 0, group: t + 'eR', maxR: 2 }); }
  R.line(c => { c.moveTo(hx - 12 * s, hy + 26 * s); c.quadraticCurveTo(hx, hy + (o.sad ? 22 : 32) * s, hx + 12 * s, hy + 26 * s); }, '#9a4a40', Math.max(3, 4 * s), { dir: 'edge', group: t + 'mouth', maxR: 2 });
  // brazos y manos
  const hands = o.hands || [[X - 56 * s, Y - 130 * s], [X + 56 * s, Y - 130 * s]];
  hands.forEach(([px, py], i) => {
    const sx = X + (i ? 34 : -34) * s;
    R.line(c => { c.moveTo(sx, top + 24 * s); c.quadraticCurveTo((sx + px) / 2 + (i ? 14 : -14) * s, (top + py) / 2, px, py); }, o.sleeve || dress, 30 * s, { dir: 'edge', group: t + 'arm' + i, maxR: 7 * s + 2 });
    R.fill(EL(px, py, 15 * s, 13 * s), skin, { dir: 0, group: t + 'hand' + i, maxR: 3 });
  });
}
