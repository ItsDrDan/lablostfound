/* Lab Lost & Found! · scenes.js: the rooms (isometric, 1600 × 1000), and the spots where equipment can sit.
   A scene is a list of parts in painting order (back to front). Each part has a picture and the slots that sit on it, so an
   item is always painted after the furniture under it. Slots: {k: kind, x, y: where the item's bottom middle goes (for walls:
   the top middle), w, h: the largest item that fits without covering its neighbors}. tools/check.js measures the covering.
   To use a painted room: run tools/cut-rooms.js and paste the table it prints into pics (keep the same layout). */
(function (root) {
'use strict';
const A = root.PB_ART || require('./art.js'), { O, S, T, f, rc, pth, el, ci, tx } = A;
const U = 66, V = 27, OX = 800, OY = 392;                         /* one floor tile: 66 across, 27 down */
const P = (x, y, z) => [OX + (x - y) * U, OY + (x + y) * V - (z || 0)];
const pt = p => p[0].toFixed(1) + ',' + p[1].toFixed(1), poly = (a, s) => `<path d="M${a.map(pt).join('L')}z" ${s}/>`;
const line = (a, b, s) => `<path d="M${pt(a)}L${pt(b)}" ${s}/>`;
const mix = (a, b, t) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const dk = (c, t) => mix(c, '#54405f', t), lt = (c, t) => mix(c, '#ffffff', t);
/* a box standing on the floor (or at height z0): top, left face (toward the bottom left), right face */
function box(x, y, w, d, z0, h, c, top) {
  const z = z0 + h; return poly([P(x, y + d, z0), P(x + w, y + d, z0), P(x + w, y + d, z), P(x, y + d, z)], `${f(c)} ${S}`)
    + poly([P(x + w, y, z0), P(x + w, y + d, z0), P(x + w, y + d, z), P(x + w, y, z)], `${f(dk(c, .16))} ${S}`)
    + poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], `${f(top || lt(c, .4))} ${S}`);
}
/* doors and knobs on the front (left-facing) side of a counter that runs along x, or the right side of one along y */
function doorsX(x, w, yf, h, n, c) { let s = ''; for (let i = 0; i < n; i++) { const a = x + w * i / n + .12, b = x + w * (i + 1) / n - .12; s += poly([P(a, yf, 9), P(b, yf, 9), P(b, yf, h - 14), P(a, yf, h - 14)], `${f(lt(c, .28))} stroke="${O}" stroke-width="2.2" stroke-linejoin="round"`) + ci(...P((a + b) / 2, yf, h - 25), 3.4, f(O)); } return s; }
function doorsY(y, d, xf, h, n, c) { let s = ''; for (let i = 0; i < n; i++) { const a = y + d * i / n + .12, b = y + d * (i + 1) / n - .12; s += poly([P(xf, a, 9), P(xf, b, 9), P(xf, b, h - 14), P(xf, a, h - 14)], `${f(lt(c, .12))} stroke="${O}" stroke-width="2.2" stroke-linejoin="round"`) + ci(...P(xf, (a + b) / 2, h - 25), 3.4, f(O)); } return s; }
/* shapes on the walls: right wall is y = 0, left wall is x = 0 */
const wallR = (a, b, z0, z1, s) => poly([P(a, 0, z0), P(b, 0, z0), P(b, 0, z1), P(a, 0, z1)], s);
const wallL = (a, b, z0, z1, s) => poly([P(0, a, z0), P(0, b, z0), P(0, b, z1), P(0, a, z1)], s);
const shadow = (x, y, r) => el(x, y, r, r * .3, f('#54405f22'));

const WALL = 336;
function room(c) {
  let s = `<rect width="1600" height="1000" fill="${c.sky}"/>` + (c.out || '');
  /* floor */
  s += poly([P(0, 0), P(20, 0), P(20, 20), P(0, 20)], `${f(c.floor)}`);
  let g = ''; for (let i = 0; i < 20; i++) { g += `M${pt(P(i, 0))}L${pt(P(i, 20))}`; if (c.tiles) g += `M${pt(P(0, i))}L${pt(P(20, i))}`; }
  if (c.tiles) { for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) if ((i + j) % 2) s += poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], f(c.floor2)); }
  else for (let i = 0; i < 20; i++) for (let j = (i % 3) * 1.7; j < 20; j += 5) g += `M${pt(P(i, j))}L${pt(P(i + 1, j))}`;
  s += `<path d="${g}" fill="none" stroke="${c.grout}" stroke-width="2.4"/>`;
  /* walls */
  s += wallL(0, 14, 0, WALL, `${f(c.wallL)} ${S}`) + wallR(0, 14, 0, WALL, `${f(c.wallR)} ${S}`);
  if (c.stripe) for (let i = .5; i < 14; i += 1) s += wallL(i, i + .5, 0, WALL - 3, f(c.stripe)) + wallR(i, i + .5, 0, WALL - 3, f(c.stripe));
  s += wallL(0, 14, 0, 16, `${f(c.base)} ${S}`) + wallR(0, 14, 0, 16, `${f(c.base)} ${S}`);
  s += poly([P(0, 0, WALL), P(0, 14, WALL), P(-.35, 14, WALL + 9), P(-.35, -.35, WALL + 19), P(14, -.35, WALL + 9), P(14, 0, WALL)], `${f(lt(c.wallR, .5))} ${S}`);
  return s;
}
function windowR(a, b, z0, z1, sky) { return wallR(a, b, z0, z1, `${f('#fffaf0')} ${S}`) + wallR(a + .15, b - .15, z0 + 10, z1 - 10, `${f(sky || '#bfe6fb')} ${S}`) + line(P((a + b) / 2, 0, z0 + 8), P((a + b) / 2, 0, z1 - 8), T('#fffaf0', 8)) + line(P(a, 0, (z0 + z1) / 2), P(b, 0, (z0 + z1) / 2), T('#fffaf0', 6)) + pth(`M${pt(P(a + .4, 0, z1 - 40))} l24,-10 M${pt(P(a + .4, 0, z1 - 60))} l12,-5`, T('#ffffffc0', 5)); }
function peg(side, a, b, z0, z1, c) { const w = side === 'R' ? wallR : wallL, q = (t, z) => side === 'R' ? P(t, 0, z) : P(0, t, z); let s = w(a, b, z0, z1, `${f(c)} stroke="${O}" stroke-width="4" stroke-linejoin="round"`), d = ''; for (let t = a + .3; t < b - .1; t += .42) for (let z = z0 + 14; z < z1 - 6; z += 24) d += `M${pt(q(t, z))}h.1`; return s + `<path d="${d}" stroke="${dk(c, .3)}" stroke-width="4.5" stroke-linecap="round"/>`; }
function shelfR(a, b, z, c) { return poly([P(a, 0, z), P(b, 0, z), P(b, .7, z), P(a, .7, z)], `${f(lt(c, .35))} ${S}`) + poly([P(a, .7, z - 11), P(b, .7, z - 11), P(b, .7, z), P(a, .7, z)], `${f(c)} ${S}`) + poly([P(b, 0, z - 11), P(b, .7, z - 11), P(b, .7, z), P(b, 0, z)], `${f(dk(c, .2))} ${S}`); }
function shelfL(a, b, z, c) { return poly([P(0, a, z), P(0, b, z), P(.7, b, z), P(.7, a, z)], `${f(lt(c, .35))} ${S}`) + poly([P(.7, a, z - 11), P(.7, b, z - 11), P(.7, b, z), P(.7, a, z)], `${f(c)} ${S}`) + poly([P(0, b, z - 11), P(.7, b, z - 11), P(.7, b, z), P(0, b, z)], `${f(dk(c, .2))} ${S}`); }
const bunting = (pts, cs) => { let s = pth('M' + pts.map(p => p.join(',')).join(' Q'), T(O, 2.4)); return s; };
function flags(x1, y1, x2, y2, sag, n, cs) { let s = `<path d="M${x1},${y1}Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag * 2} ${x2},${y2}" ${T(O, 2.6)}/>`; for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + sag * 2) + t * t * y2; s += `<path d="M${x - 13},${y - 1}h26l-13,25z" ${f(cs[i % cs.length])} stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>`; } return s; }
function lights(x1, y1, x2, y2, sag, n) { let s = `<path d="M${x1},${y1}Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag * 2} ${x2},${y2}" ${T(O, 2.6)}/>`; for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + sag * 2) + t * t * y2; s += ci(x, y + 9, 17, f('#fff1a855')) + ci(x, y + 9, 7, `${f('#ffe58a')} stroke="${O}" stroke-width="2.2"`); } return s; }
const cloud = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-50,10q-22,-2 -18,-20q4,-14 20,-11q4,-22 28,-20q18,2 21,16q24,-8 32,10q18,2 14,16q-4,10 -18,9z" fill="${c || '#ffffffd0'}"/></g>`;
const tree = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${rc(-9, -40, 18, 46, 4, `${f('#a9764f')} ${S}`)}<path d="M-52,-46q-26,-20 -8,-46q-6,-32 28,-36q18,-28 44,-10q34,-4 34,28q24,22 2,48q-16,24 -48,16q-30,14 -52,0z" ${f(c)} ${S}/><path d="M-26,-98q8,-12 20,-12M10,-76q12,0 16,-10" ${T('#ffffff80', 5)}/></g>`;
function table(cells, x, y, z) { return ''; }
/* a poster of the periodic table, on the left wall */
function ptable(a, b, z0, z1) { let s = wallL(a, b, z0, z1, `${f('#fffefa')} ${S}`); const W = 18, H = 7, C = ['#ffb3b0', '#ffd59e', '#fff0a8', '#c3ecc0', '#b9dcf8', '#d8c8f3']; const w = b - a - .3, h = z1 - z0 - 26;
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { if ((r === 0 && c > 0 && c < 17) || (r > 0 && r < 3 && c > 1 && c < 12)) continue; const col = c < 1 ? 0 : c < 2 ? 1 : c < 12 ? 2 : c < 16 ? 3 : c < 17 ? 4 : 5; const y1 = b - .15 - w * c / W, y2 = b - .15 - w * (c + .86) / W, t = z1 - 18 - h * r / H, u = z1 - 18 - h * (r + .82) / H; s += poly([P(0, y1, t), P(0, y2, t), P(0, y2, u), P(0, y1, u)], f(C[col])); }
  return s; }
function board(side, a, b, z0, z1, c, inner) { const w = side === 'R' ? wallR : wallL; return w(a, b, z0, z1, `${f('#d9a873')} ${S}`) + w(a + .12, b - .12, z0 + 8, z1 - 8, `${f(c)} ${S}`) + inner; }
/* text that lies on a wall */
const wallText = (side, t, z, size, s, c) => { const p = side === 'R' ? P(t, 0, z) : P(0, t, z), k = V / U * (side === 'R' ? 1 : -1); return `<text transform="matrix(1 ${k.toFixed(3)} 0 1 ${p[0].toFixed(1)} ${p[1].toFixed(1)})" font-size="${size}" font-weight="900" text-anchor="middle" font-family="Nunito,Arial Rounded MT Bold,Arial,sans-serif" fill="${c}">${s}</text>`; };
const sink = (x, y, w, d, z) => poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], `${f('#dfe7f1')} ${S}`) + poly([P(x + .15, y + .15, z), P(x + w - .15, y + .15, z), P(x + w - .15, y + d - .15, z), P(x + .15, y + d - .15, z)], `${f('#a9bad0')} ${S}`);
const faucet = (x, y, z) => { const p = P(x, y, z); return pth(`M${pt(p)} v-44 q2,-14 16,-10 q10,3 9,16`, `fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"`) + pth(`M${pt(p)} v-44 q2,-14 16,-10 q10,3 9,16`, T('#c9d2e0', 6)); };
const rug = (x, y, w, d, c) => poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], `${f(c)} ${S}`) + poly([P(x + .25, y + .25), P(x + w - .25, y + .25), P(x + w - .25, y + d - .25), P(x + .25, y + d - .25)], T(lt(c, .5), 5));

/* ---------- slot helpers ---------- */
const row = (n, a, b, fn) => Array.from({ length: n }, (_, i) => fn(n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2, i));
const at = (k, p, w, h) => ({ k, x: Math.round(p[0]), y: Math.round(p[1]), w, h });
/* an island bench with a raised back shelf: along 'x' (runs down to the right) or 'y' (runs down to the left) */
function island(dir, x, y, len, c, o) {
  o = o || {}; const h = 74, dep = 1.75, rise = 82, n = o.n || Math.round(len / 1.5); const parts = [];
  if (dir === 'x') {
    parts.push({ svg: box(x, y, len, dep, 0, h, c, o.top) + doorsX(x, len, y + dep, h, Math.round(len / 1.3), c) + box(x + .1, y + .08, len - .2, .55, h, rise, lt(c, .3)) , slots: row(n, x + .75, x + len - .75, t => at('b', P(t, y + .36, h + rise), 98, o.bh || 112)) });
    parts.push({ svg: '', slots: row(n, x + .75, x + len - .75, t => at('b', P(t, y + 1.3, h), 98, 104)) });
  } else {
    parts.push({ svg: box(x, y, dep, len, 0, h, c, o.top) + doorsX(x, dep, y + len, h, 1, c) + doorsY(y, len, x + dep, h, Math.round(len / 1.3), c) + box(x + .08, y + .1, .55, len - .2, h, rise, lt(c, .3)), slots: row(n, y + .75, y + len - .75, t => at('b', P(x + .36, t, h + rise), 98, o.bh || 112)) });
    parts.push({ svg: '', slots: row(n, y + .75, y + len - .75, t => at('b', P(x + 1.3, t, h), 98, 104)) });
  }
  return parts;
}
const counterR = (a, b, c, h) => box(a, 0, b - a, 1.5, 0, h, c) + doorsX(a, b - a, 1.5, h, Math.round((b - a) / 1.4), c);
const counterL = (a, b, c, h) => box(0, a, 1.5, b - a, 0, h, c) + doorsX(0, 1.5, b, h, 1, c) + doorsY(a, b - a, 1.5, h, Math.round((b - a) / 1.4), c);
const critter = (kind, x, y, o, k) => { const p = P(x, y); return { svg: shadow(p[0], p[1], 40) + `<g transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)}) scale(${k || 1.05})">${A.critter(kind, o)}</g>`, slots: [], who: { kind, x: Math.round(p[0]), y: Math.round(p[1]), w: 92 * (k || 1.05), h: 140 * (k || 1.05) } }; };

/* furniture for the open floor: a rolling cart, a low table, a stool, a big plant, a hanging lamp */
const cart = (x, y, w, d, c, slots) => ({ svg: [[x + .12, y + d - .12], [x + w - .12, y + d - .12], [x + w - .12, y + .12]].map(p => { const q = P(p[0], p[1]); return ci(q[0], q[1] - 5, 7, `${f('#6b6480')} ${S}`); }).join('') + box(x, y, w, d, 9, 13, c) + box(x + .1, y + .1, .12, d - .2, 22, 26, '#c9d2e0') + box(x + w - .22, y + .1, .12, d - .2, 22, 26, '#c9d2e0') + box(x, y, w, d, 48, 12, c), slots });
const low = (x, y, w, d, h, c, slots) => ({ svg: box(x, y, w, d, 0, h, c) + doorsX(x, w, y + d, h, Math.max(1, Math.round(w / 1.4)), c), slots });
const stool = (x, y, c) => { const p = P(x, y); return pth(`M${p[0] - 13},${p[1] - 30}l-6,32M${p[0] + 13},${p[1] - 30}l6,32M${p[0]},${p[1] - 30}v36`, `fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"`) + pth(`M${p[0] - 13},${p[1] - 30}l-6,32M${p[0] + 13},${p[1] - 30}l6,32M${p[0]},${p[1] - 30}v36`, T('#d9a873', 4)) + rc(p[0] - 25, p[1] - 38, 50, 12, 6, `${f(dk(c, .15))} ${S}`) + el(p[0], p[1] - 38, 25, 9, `${f(c)} ${S}`); };
const bigPlant = (x, y, k) => { const p = P(x, y); return shadow(p[0], p[1], 40) + `<g transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)}) scale(${k || 1.5})">${A.DECO.plant[2]()}</g>`; };
const lamp = (x, y, len, c) => pth(`M${x},${y}v${len}`, T(O, 3)) + ci(x, y + len + 22, 34, f('#fff1a840')) + pth(`M${x - 26},${y + len + 20}q2,-24 26,-24q24,0 26,24z`, `${f(c)} ${S}`) + el(x, y + len + 20, 26, 5, `${f('#fff1a8')} ${S}`);
const put = (id, p, k) => `<g transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)}) scale(${k || 1})">${A.DECO[id][2]()}</g>`;

/* ---------- 1. the teaching lab: bright morning ---------- */
function lab() {
  const wall = room({ sky: '#cfeefc', floor: '#f4dcb8', grout: '#e2c193', wallL: '#d4efe2', wallR: '#e2f6ea', base: '#fffaf0', out: cloud(190, 130, 1.3) + cloud(1400, 110, 1.5) + cloud(420, 60, .8) + tree(60, 330, 1.3, '#a5d99a') + tree(1540, 330, 1.4, '#9bd3a6') + tree(1430, 260, .9, '#b5e0a0') })
    + windowR(8.1, 11.6, 170, 306) + peg('R', 4.05, 7.7, 152, 322, '#ffe9c4') + ptable(1.0, 5.6, 178, 318)
    + peg('L', 6.2, 10.9, 150, 318, '#ffe3d3')
    + flags(806, 24, 1600, 346, 6, 18, ['#ff9d8f', '#ffd45e', '#8fd0f5', '#a9e0b4', '#c7b2f0']);
  return { id: 'lab', name: 'The Morning Lab', blurb: 'A bright teaching lab, all set up', icon: '🌤️', parts: [
    { svg: wall, slots: [at('h', P(2.35, .9, 0), 190, 240), at('w', P(4.45, 0, 314), 58, 192), at('w', P(5.45, 0, 314), 74, 140), at('w', P(6.45, 0, 314), 58, 192), at('w', P(7.25, 0, 312), 62, 140),
      at('w', P(0, 6.85, 308), 104, 146), at('w', P(0, 8.35, 308), 88, 146), at('w', P(0, 9.5, 308), 60, 192), at('w', P(0, 10.4, 308), 60, 192)] },
    { svg: put('clock', P(3.62, 0, 214)), slots: [] },
    { svg: counterR(3.7, 12.6, '#8fc7e8', 84), slots: [at('b', P(4.55, .85, 84), 104, 50), at('b', P(6.0, .85, 84), 104, 50), ...row(4, 7.45, 11.9, t => at('b', P(t, .85, 84), 96, 128))] },
    { svg: counterL(.6, 11.6, '#8fc7e8', 84), slots: [at('L', P(.85, 1.9, 84), 200, 74), ...row(3, 4.1, 7.5, t => at('b', P(.85, t, 84), 104, 118)), at('L', P(.85, 10.2, 84), 200, 50)] },
    { svg: lamp(560, 60, 0, '#ffd45e').slice(0, 0) + rug(2.0, 2.0, 2.2, 2.2, '#ffd0c4'), slots: [] },
    critter('bunny', 3.0, 2.7, { pose: 'hold', prop: A.clip, strap: '#ff8f9f' }),
    ...island('x', 4.6, 4.2, 6.2, '#f7b58f', { top: '#fff3e2' }),
    ...island('y', 4.1, 7.6, 4.8, '#f7b58f', { top: '#fff3e2' }),
    critter('otter', 10.4, 7.7, { pose: 'wave', strap: '#5fb98c' }, 1.15),
    { svg: stool(12.4, 7.1, '#ffd45e') + stool(6.2, 7.3, '#ff9d8f'), slots: [at('f', P(13.0, 4.4), 100, 210), at('f', P(13.3, 6.6), 100, 140)] },
        cart(7.4, 9.2, 3.6, 1.9, '#a9e0b4', [at('L', P(8.75, 10.0, 60), 200, 74), at('b', P(10.3, 10.0, 60), 92, 92)]),
    { svg: '', slots: [at('f', P(12.3, 8.5), 100, 112), at('f', P(4.9, 13.6), 100, 112), at('f', P(7.4, 12.2), 100, 112)] },
    { svg: bigPlant(3.7, 15.0, 1.6), slots: [at('f', P(6.6, 13.4), 100, 112)] },
    critter('frog', 2.9, 12.6, { strap: '#ffb347' }), critter('duck', 15.5, 4.7, { pose: 'wave', strap: '#7fbde8' })
  ] };
}
/* ---------- 2. the stockroom: shelves everywhere, warm lamp light ---------- */
function stock() {
  const c = '#d99a63';
  const wall = room({ sky: '#5d5477', floor: '#e9c8a2', grout: '#d2a878', wallL: '#f6dcc0', wallR: '#fbe7cd', stripe: '#fff3df66', base: '#c98a55', out: [[90, 90], [240, 190], [330, 60], [1290, 70], [1420, 170], [1530, 90], [1180, 40], [50, 260], [1560, 300]].map(p => pth(`M${p[0]},${p[1] - 7}l2.4,4.8 4.8,2.2 -4.8,2.2 -2.4,4.8 -2.4,-4.8 -4.8,-2.2 4.8,-2.2z`, f('#ffe9a8'))).join('') + ci(160, 130, 34, f('#ffe9a8')) + ci(176, 120, 30, f('#5d5477')) })
    + peg('R', .7, 4.1, 140, 322, '#cfe3f5') + peg('L', 1.0, 5.2, 146, 322, '#d8ecd2')
    + lights(800, 26, 1600, 344, 6, 15) + lights(800, 26, 0, 344, 6, 15);
  const sR = (z, h) => ({ svg: shelfR(4.7, 12.8, z, c), slots: row(6, 5.4, 12.1, t => at('s', P(t, .4, z), 96, h)) });
  const sL = (z, h) => ({ svg: shelfL(5.9, 12.6, z, c), slots: row(5, 6.6, 11.9, t => at('s', P(.4, t, z), 96, h)) });
  return { id: 'stock', name: 'Otti’s Stockroom', blurb: 'Shelves of glassware under lamp light', icon: '🏮', parts: [
    { svg: wall, slots: [at('w', P(1.1, 0, 314), 56, 192), at('w', P(1.95, 0, 314), 56, 192), at('w', P(2.8, 0, 314), 56, 192), at('w', P(3.65, 0, 314), 56, 192), at('w', P(0, 1.7, 314), 104, 154), at('w', P(0, 3.15, 314), 88, 154), at('w', P(0, 4.4, 314), 76, 154)] },
    sR(228, 98), sL(228, 98),
    { svg: counterR(.5, 12.8, '#b98ad0', 82), slots: [at('L', P(1.9, .95, 82), 200, 44), ...row(6, 4.4, 12.0, t => at('b', P(t, .85, 82), 104, 122))] },
    { svg: counterL(1.6, 12.7, '#b98ad0', 82), slots: [at('L', P(.85, 2.95, 82), 200, 70), ...row(5, 5.3, 11.9, t => at('b', P(.85, t, 82), 104, 122))] },
    { svg: rug(6.0, 7.6, 4.4, 3.6, '#f2a3a0'), slots: [] },
    critter('bear', 2.7, 3.1, { pose: 'hold', prop: A.book, strap: '#7fbde8' }),
    ...island('x', 4.7, 4.5, 7.0, '#e9b872', { top: '#fff1d8' }),
    { svg: stool(6.0, 7.7, '#8fd0f5'), slots: [at('f', P(13.4, 5.4), 100, 150)] },
    low(3.5, 7.6, 1.8, 1.7, 46, '#8fc9a8', [at('b', P(4.4, 8.4, 46), 118, 188)]),
    { svg: '', slots: [at('f', P(12.55, 8.35), 100, 112), at('f', P(2.7, 10.0), 100, 208)] },
    critter('otter', 6.9, 9.3, { pose: 'hold', prop: A.clip, strap: '#ff8f7a', mood: 'open' }, 1.2),
    cart(8.2, 8.8, 3.6, 1.9, '#8fd0f5', [at('L', P(9.6, 9.6, 60), 200, 76), at('b', P(11.15, 9.6, 60), 92, 96)]),
    { svg: '', slots: [at('f', P(3.2, 12.6), 100, 112), at('f', P(5.2, 11.9), 100, 112)] },
    critter('duck', 5.8, 14.0, { strap: '#ffb347' }),
    { svg: bigPlant(15.3, 5.7, 1.5), slots: [at('f', P(7.8, 12.6), 100, 112)] }
  ] };
}
/* ---------- 3. the after-lab bench: late afternoon, nothing put away yet ---------- */
function after() {
  const wall = room({ sky: '#ffd9b8', floor: '#dfe3f4', floor2: '#cfd5ec', tiles: true, grout: '#bfc7e2', wallL: '#e3d8f3', wallR: '#efe6fa', base: '#fff', out: cloud(220, 150, 1.5, '#fff1e2') + cloud(1390, 110, 1.3, '#fff1e2') + ci(1500, 190, 52, f('#ffb38a')) + tree(70, 350, 1.2, '#d7b27a') + tree(1330, 235, .8, '#e0b983') })
    + windowR(1.0, 4.2, 160, 308, '#ffcfa6') + windowR(4.9, 8.1, 160, 308, '#ffc49c') + peg('R', 8.8, 12.3, 150, 318, '#fff0c9')
    + board('L', 1.0, 5.0, 172, 318, '#5c8f7b', wallText('L', 3.0, 272, 27, 'Clean up!', '#fff') + wallText('L', 3.0, 236, 19, 'wash · wipe · put away', '#ffe9a8') + wallText('L', 3.0, 206, 18, 'goggles stay ON', '#ffd0dc'))
    + peg('L', 5.8, 10.6, 148, 318, '#cfeadf');
  return { id: 'after', name: 'The After-Lab Bench', blurb: 'Late afternoon, and nothing is put away', icon: '🌇', parts: [
    { svg: wall, slots: [at('w', P(9.35, 0, 310), 74, 192), at('w', P(10.6, 0, 310), 74, 192), at('w', P(11.55, 0, 310), 66, 144), at('w', P(0, 6.45, 308), 104, 146), at('w', P(0, 7.8, 308), 72, 146), at('w', P(0, 8.9, 308), 60, 192), at('w', P(0, 9.9, 308), 60, 192)] },
    { svg: counterR(.6, 12.6, '#f09a94', 84) + sink(5.6, .3, 1.9, 1, 84) + faucet(6.5, .22, 84), slots: [at('b', P(1.5, .85, 84), 104, 128), at('b', P(3.0, .85, 84), 104, 128), at('b', P(4.5, .85, 84), 104, 128), at('b', P(8.4, .85, 84), 80, 128), at('b', P(9.75, .85, 84), 84, 46), at('b', P(11.05, .85, 84), 84, 46), at('b', P(12.05, .85, 84), 60, 128)] },
    { svg: counterL(1.6, 11.8, '#f09a94', 84), slots: [at('L', P(.85, 3.0, 84), 200, 72), ...row(3, 5.0, 7.8, t => at('b', P(.85, t, 84), 90, 118)), at('L', P(.85, 10.0, 84), 200, 48)] },
    critter('hedge', 2.7, 8.3, { strap: '#c7b2f0', mood: 'sleepy' }),
    ...island('y', 4.4, 4.4, 5.0, '#8cbfe0', { top: '#f2faff' }),
    ...island('x', 7.4, 4.4, 5.0, '#8cbfe0', { top: '#f2faff' }),
    { svg: stool(11.4, 7.1, '#ffd45e'), slots: [at('f', P(14.3, 3.3), 100, 208), at('f', P(14.2, 5.6), 100, 140)] },
    critter('bear', 7.6, 8.4, { pose: 'wave', strap: '#ff8f7a' }, 1.1),
    low(1.6, 12.6, 1.8, 1.7, 46, '#c7b2f0', [at('b', P(2.5, 13.4, 46), 118, 188)]),
    { svg: '', slots: [at('f', P(4.4, 10.9), 100, 112), at('f', P(6.3, 10.5), 100, 112)] },
    cart(8.8, 8.4, 3.6, 1.9, '#ffd98f', [at('L', P(10.2, 9.2, 60), 204, 76), at('b', P(11.75, 9.2, 60), 92, 96)]),
    { svg: '', slots: [at('f', P(7.0, 12.9), 100, 112), at('f', P(13.6, 7.7), 100, 112)] },
    critter('bunny', 9.0, 11.6, { strap: '#ff8f9f' }),
    critter('otter', 5.0, 13.8, { pose: 'hold', prop: A.clip, strap: '#5fb98c' }, 1.12)
  ] };
}
/* ---------- 4. demo day: tables outside under the trees ---------- */
function demo() {
  let s = `<rect width="1600" height="1000" fill="#bfe8fb"/>` + cloud(260, 90, 1.4) + cloud(820, 70, 1.1) + cloud(1370, 100, 1.5);
  s += `<path d="M0,270Q240,190 520,250T1060,240T1600,250V1000H0z" fill="#a9dba0" stroke="${O}" stroke-width="3"/>`;
  s += rc(520, 96, 560, 196, 8, `${f('#f7e3c6')} ${S}`) + rc(500, 78, 600, 26, 8, `${f('#d97f63')} ${S}`) + [560, 660, 890, 990].map(x => rc(x, 134, 54, 74, 6, `${f('#bfe6fb')} ${S}`)).join('') + rc(748, 150, 104, 142, 8, `${f('#8a6a5a')} ${S}`) + tx(800, 134, 23, 'SCIENCE', '#a5523f') + pth('M800,152V292', T(O, 3));
  s += tree(80, 340, 1.9, '#86cb8c') + tree(300, 318, 1.35, '#a5d98a') + tree(1330, 318, 1.4, '#a5d98a') + tree(1530, 350, 1.95, '#86cb8c') + tree(450, 292, .8, '#b9e29a') + tree(1160, 292, .85, '#b9e29a');
  s += `<path d="M0,372Q400,300 800,318T1600,372V1000H0z" fill="#bfe6a5" stroke="${O}" stroke-width="3"/>`;
  s += `<path d="M720,320Q690,420 460,520T120,1000H1450Q1500,760 1180,560T884,320z" fill="#f6e4c3" stroke="${O}" stroke-width="3"/>`;
  s += [[60, 480], [130, 640], [40, 800], [1540, 520], [1480, 660], [1570, 830], [330, 410], [1290, 420], [230, 540], [1380, 540]].map((p, i) => `<g transform="translate(${p[0]} ${p[1]})">${i % 2 ? [0, 1, 2, 3, 4].map(k => ci(7 * Math.cos(k * 1.257), 7 * Math.sin(k * 1.257), 5, `${f('#fff')} stroke="${O}" stroke-width="1.8"`)).join('') + ci(0, 0, 4, f('#ffd45e')) : pth('M-9,0q0,-12 -5,-17M0,0q0,-16 1,-22M9,0q0,-10 6,-16', T('#7fbd72', 4))}</g>`).join('');
  s += rc(82, 250, 12, 230, 5, `${f('#d9a873')} ${S}`) + rc(1508, 250, 12, 230, 5, `${f('#d9a873')} ${S}`) + flags(92, 262, 522, 150, 40, 10, ['#ff9d8f', '#ffd45e', '#8fd0f5', '#a9e0b4', '#c7b2f0']) + flags(1078, 150, 1512, 262, 40, 10, ['#8fd0f5', '#ffd45e', '#ff9d8f', '#c7b2f0', '#a9e0b4']);
  /* two display racks stand in for walls */
  const rack = (x, y, w, h, c) => rc(x - 8, y - 10, 13, h + 74, 5, `${f('#c98a55')} ${S}`) + rc(x + w - 5, y - 10, 13, h + 74, 5, `${f('#c98a55')} ${S}`) + rc(x, y, w, h, 8, `${f(c)} stroke="${O}" stroke-width="4"`) + `<path d="${Array.from({ length: Math.floor(w / 26) - 1 }, (_, i) => Array.from({ length: Math.floor(h / 26) - 1 }, (_, j) => `M${x + 26 + i * 26},${y + 24 + j * 26}h.1`).join('')).join('')}" stroke="#54405f40" stroke-width="5" stroke-linecap="round"/>`;
  const tbl = (x, y, w, c) => { const n = 3; return shadow(x + w / 2, y + 108, w * .55) + rc(x + 14, y + 20, 13, 92, 3, `${f('#c98a55')} ${S}`) + rc(x + w - 27, y + 20, 13, 92, 3, `${f('#c98a55')} ${S}`) + `<path d="M${x},${y + 22}H${x + w}V${y + 60}${Array.from({ length: Math.round(w / 34) }, () => 'q' + (-w / Math.round(w / 34) / 2) + ',18 ' + (-w / Math.round(w / 34)) + ',0').join('')}z" ${f(c)} ${S}/>` + `<path d="M${x + 20},${y - 26}H${x + w - 20}L${x + w},${y + 22}H${x}z" ${f(lt(c, .55))} ${S}/>`; };
  const tslots = (x, y, w, n, h, k) => row(n, x + 54, x + w - 54, t => ({ k: k || 'b', x: Math.round(t), y: y + 8, w: Math.min(118, Math.floor((w - 96) / (n - 1)) - 4), h }));
  const cr = (kind, x, y, o, k) => ({ svg: shadow(x, y, 42) + `<g transform="translate(${x} ${y}) scale(${k || 1.1})">${A.critter(kind, o)}</g>`, slots: [], who: { kind, x, y, w: 92 * (k || 1.1), h: 140 * (k || 1.1) } });
  return { id: 'demo', name: 'Demo Day Outside', blurb: 'Tables, bunting and trees', icon: '🌳', parts: [
    { svg: s + rack(112, 312, 430, 204, '#fff0cf') + rack(1058, 312, 430, 204, '#e2f1fb'), slots: [...[158, 236, 324, 424, 500].map((x, i) => ({ k: 'w', x, y: 324, w: i === 3 ? 108 : 78, h: 192 })), ...[1102, 1180, 1280, 1370, 1446].map((x, i) => ({ k: 'w', x, y: 324, w: i === 2 ? 108 : 72, h: 192 }))] },
    cr('duck', 610, 452, { pose: 'wave', strap: '#ffb347' }, 1),
    { svg: tbl(668, 452, 330, '#ff9d8f'), slots: tslots(668, 452, 330, 3, 128) },
    { svg: tbl(60, 598, 520, '#8fd0f5'), slots: tslots(60, 598, 520, 5, 90) },
    { svg: tbl(1010, 598, 530, '#c7b2f0'), slots: tslots(1010, 598, 530, 5, 90) },
    cr('otter', 800, 712, { pose: 'hold', prop: A.clip, strap: '#5fb98c', mood: 'open' }, 1.25),
    { svg: '', slots: [{ k: 'f', x: 660, y: 724, w: 100, h: 112 }, { k: 'f', x: 946, y: 724, w: 88, h: 112 }] },
    { svg: tbl(150, 770, 500, '#ffd45e'), slots: [{ k: 'L', x: 268, y: 782, w: 202, h: 64 }, ...row(3, 420, 596, x => ({ k: 'b', x: Math.round(x), y: 778, w: 86, h: 100 }))] },
    { svg: tbl(930, 776, 500, '#a9e0b4'), slots: [...row(3, 984, 1160, x => ({ k: 'b', x: Math.round(x), y: 784, w: 86, h: 72 })), { k: 'L', x: 1312, y: 788, w: 202, h: 64 }] },
    { svg: '', slots: [{ k: 'f', x: 70, y: 838, w: 100, h: 208 }, { k: 'f', x: 1500, y: 850, w: 100, h: 140 }, { k: 'f', x: 736, y: 872, w: 100, h: 112 }, { k: 'f', x: 852, y: 890, w: 100, h: 112 }, { k: 'f', x: 250, y: 962, w: 100, h: 100 }, { k: 'f', x: 1010, y: 972, w: 100, h: 100 }, { k: 'f', x: 1330, y: 972, w: 100, h: 100 }] },
    cr('bunny', 1190, 976, { strap: '#ff8f9f' }, .95), cr('frog', 440, 978, { pose: 'wave', strap: '#ffb347' }, .95)
  ] };
}
/* painted rooms: [x, y, width, height] of each layer in assets/rooms/ (made by tools/cut-rooms.js) */
const pics = {"lab":{"2":[944,407,656,367],"3":[33,323,828,424],"6":[709,477,528,369],"all":[0,0,1600,1000]},"stock":{"7":[696,488,581,390],"13":[633,790,367,206],"all":[0,0,1600,1000]},"after":{"12":[699,795,367,205],"all":[0,0,1600,1000]},"demo":{"all":[0,0,1600,1000]}}, all = {};
[lab, stock, after, demo].forEach(fn => { const s = fn(); let i = 0; s.slots = []; s.parts.forEach((p, k) => { p.slots.forEach(q => { q.i = i++; q.p = k; s.slots.push(q); }); }); all[s.id] = s; });
root.PB_SCENES = { all, order: ['lab', 'stock', 'after', 'demo'], pics, W: 1600, H: 1000, P };
if (typeof module !== 'undefined' && module.exports) module.exports = root.PB_SCENES;
})(typeof window !== 'undefined' ? window : globalThis);
