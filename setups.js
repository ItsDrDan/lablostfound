/* Lab Lost & Found! · setups.js: big bench pictures, drawn from parts. One picture does two jobs:
     🔧 Build It            the parts appear one step at a time (steps)
     🦺 What’s wrong here?  the finished setup with one mistake in it (faults)
   Facts follow the CHEM 3A lab manual (Spring 2027), its Lab Safety Contract, and the CHEM 3B OER lab manual.
   c: the courses that use a setup (none = all three).
   A part: [key, name, what it looks like now, why it is fine, drawing, x, y, w, h].  x,y = bottom middle, like every item in the game.
   draw(f, has): f = the fault id ('' = all good); has(key) = is this part in the picture yet?  Each fault changes one part only.
   fault: id → [part that is wrong (a+b = a tap on either counts), title, why and how to fix it, how it looks (list view), hint] */
(function (root) {
'use strict';
const P = root.PB || require('./gear.js'), A = root.PB_ART || require('./art.js'), { O, S, T, f, rc, pth, el, ci, tx, I } = A;
const GO = '#54708f', SG = `stroke="${GO}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, S5 = S.replace('stroke-width="3"', 'stroke-width="5"'), GL = '#e3f3fb90', MET = '#c9d2e0', Y0 = 880;
/* one drawn piece, scaled */
const at = (id, x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})">${I[id](o || {})}</g>`;
const box = (id, x, y, k) => { const g = P.G[id]; return [x, y, g.w * k, g.h * k]; };
const rod = (x, y, k) => at('ringstand', x, y, k);
/* round close-up of a detail, joined to the place it shows */
const lens = (x, y, r, tox, toy, inside) => pth(`M${x},${y} L${tox},${toy}`, `fill="none" stroke="${O}" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"`) + ci(tox, toy, 9, `fill="none" stroke="${O}" stroke-width="5"`) + `<clipPath id="ln${x}${y}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>` + ci(x, y, r, f('#f7fcff')) + `<g clip-path="url(#ln${x}${y})">${inside}</g>` + ci(x, y, r, `fill="none" stroke="${O}" stroke-width="8"`);
const flame = (x, y, k, yellow) => { const s = `<g transform="translate(${x} ${y}) scale(${k})">${A.flame(0, 0, 1)}</g>`; return yellow ? s.replace('#7cc4f7', '#ffc24a').replace('#4a8fd0', '#e08a1e').replace('#e4f6ff', '#fff0b8') : s; };
const burner = (x, y, k, yellow) => at('bunsen', x, y, k) + flame(x, y - 106 * k, k * (yellow ? 1.15 : 1), yellow);
const bottle = (x, y, k, t, c) => `<g transform="translate(${x} ${y}) scale(${k})">` + rc(-10, -88, 20, 13, 4, `${f('#c43b46')} ${S}`) + pth('M-9,-75 H9 V-68 Q25,-64 25,-52 V-8 Q25,-1 18,-1 H-18 Q-25,-1 -25,-8 V-52 Q-25,-64 -9,-68z', `${f(c || '#f8ecd9')} ${S}`) + rc(-22, -52, 44, 40, 3, `${f('#fff')} ${S}`) + pth('M0,-28 q-10,-6 -4,-15 q1,-4 4,-7 q3,4 4,7 q5,9 -4,15z', f('#ef6a3a')) + tx(0, -16, 10, t, '#a5323c', 'textLength="38" lengthAdjust="spacingAndGlyphs"') + '</g>';
const clampArm = (x0, x1, y) => pth(`M${x0},${y} H${x1}`, `fill="none" stroke="${O}" stroke-width="26" stroke-linecap="round"`) + pth(`M${x0},${y} H${x1}`, T(MET, 16)) + rc(x0 - 26, y - 28, 52, 56, 8, `${f('#8892a6')} ${S5}`);
const grip = (x, y, w) => rc(x - w / 2 - 14, y - 22, w + 28, 44, 12, `${f('#8892a6')} ${S5}`) + rc(x - w / 2, y - 22, w, 44, 0, f('#dfe7f1'));
const thermo = (x, y, h) => rc(x - 9, y - h, 18, h - 10, 9, `${f('#fbfdff')} ${SG}`) + ci(x, y - 16, 16, `${f('#ef5a72')} ${SG}`) + rc(x - 4, y - h * .55, 8, h * .5, 3, f('#ef5a72')) + Array.from({ length: 9 }, (_, i) => pth(`M${x + 1},${y - h * .3 - i * h * .07} h7`, T(GO, 3))).join('');
const bench = () => rc(0, 0, 1600, 1000, 0, f('#e4f3ec')) + Array.from({ length: 8 }, (_, i) => rc(i * 200 + 3, 0, 194, 838, 0, f(i % 2 ? '#dcefe6' : '#e8f6ef'))).join('') + rc(0, 838, 1600, 170, 0, `${f('#f6d9a8')} ${S5}`) + rc(0, 838, 1600, 20, 0, f('#fbe9c8')) + pth('M0,940 H1600', T('#e3bb7c', 5));

const X = {};
/* ---------- titration ---------- */
X.titration = { c: '1A 3A', name: 'Titration', icon: '⚗️', gear: 'buret', kit: 'titration', draw: (q, has) => { const bx = 836, off = q === 'off', fx = off ? 1010 : bx;
  return [
    ['stand', 'Ring stand', 'on the bench, holding up the clamp', 'It holds everything straight up.', rod(690, Y0, 4.3), ...box('ringstand', 690, Y0, 4.3)],
    ['buret', 'Buret', 'in the clamp, filled with NaOH', 'It is straight up, and filled just below zero.', at('buret', bx, 706, 2.9, { liq: '#a9dcf7' }), bx - 6, 560, 90, 390],
    ['clamp', 'Buret clamp', 'on the stand, gripping the buret', 'It holds the buret straight up.', at('buretclamp', 697, 420, 3.5), 697, 420, 330, 190],
    ['flask', 'Erlenmeyer flask', off ? 'on the bench, next to the buret tip' : 'right under the buret tip', 'It is right under the tip, so every drop lands inside.', at('erlenmeyer', fx, Y0, 2.2, { liq: '#f9d7e4' }), fx, Y0, 176, 212],
    ['drops', 'Phenolphthalein', 'a brown dropper bottle on the bench, closed', 'The indicator is closed and out of the way.', at('dropbottle', 420, Y0, 2.5), ...box('dropbottle', 420, Y0, 2.5)],
    ['lens', 'Buret tip, up close', q === 'bubble' ? 'the glass tip has an empty round space in it' : 'the glass tip is full of liquid', 'The tip is full of liquid, with no air in it.', lens(1230, 420, 150, bx, 694, rc(1130, 262, 200, 50, 10, `${f('#fffdf8')} ${S5}`) + rc(1286, 268, 90, 38, 10, `${f('#ff8f7a')} ${S5}`) + pth('M1180,314 H1280 V350 L1254,520 H1206 L1180,350z', `${f('#a9dcf7')} ${SG}`) + (q === 'bubble' ? el(1230, 400, 30, 50, `${f('#ffffff')} ${SG}`) + pth('M1216,380 q3,-14 14,-18', T('#cfe6f3', 7)) : '')), 1230, 570, 300, 300],
    (q === 'funnel' || (has.build && has('funnel'))) && ['funnel', 'Funnel', 'sitting in the top of the buret', 'It guides the liquid in.', at('funnel', bx, 222, 1.9), bx, 222, 150, 182]
  ].filter(Boolean); },
  faults: { funnel: ['funnel', 'The funnel is still in the buret.', 'A drop can fall from it while you titrate, so your volume is wrong. Take it out before you read the buret.', '', 'Look at the very top.'],
    bubble: ['lens', 'There is an air bubble in the tip.', 'When it comes out, the buret counts it as liquid. Open the stopcock all the way for a second over the waste beaker, until the bubble is gone.', '', 'Look inside the buret tip.'],
    off: ['flask', 'The flask is not under the tip.', 'The NaOH drips on the bench, but the buret still counts it. Move the flask right under the tip.', '', 'Where will the next drop land?'] },
  steps: [['ringstand', 'Ring stand', ['stand'], 'The heavy base goes on the bench first.', '', 1],
    ['buretclamp', 'Buret clamp', ['clamp'], 'It screws onto the rod, up high.', 'It needs a rod to hold on to.', 2],
    ['buret', 'Buret, rinsed with NaOH', ['buret'], 'Rinse with DI water 3 times, then NaOH 3 times. Then clamp it straight up.', 'Nothing is there to hold it yet.', 3],
    ['funnel', 'Funnel, then pour in NaOH', ['funnel'], 'Close the stopcock first. The funnel keeps NaOH from spilling. Fill the buret below your eye level.', 'There’s no buret to fill yet.', 4],
    ['washbottle', 'Take out the funnel and clear the tip', ['-funnel', 'lens'], 'Let a little NaOH run out, so there’s no bubble in the tip. Then record your first reading.', 'Fill the buret first.', 5],
    ['erlenmeyer', 'Flask of acid and indicator', ['flask', 'drops'], 'The acid and 2 or 3 drops of phenolphthalein go right under the tip. Now you can titrate.', 'Get the buret full and read it first.', 6]],
  decoys: [['beaker', 'Beaker of acid', 'A beaker’s wide top splashes when you swirl. Use the cone-shaped flask.']] };

/* ---------- heating a crucible ---------- */
X.crucible = { c: '1A 3A', name: 'Heating a crucible', icon: '🔥', gear: 'crucible', kit: 'crucible', draw: (q, has) => { const cx = 860, ry = 520, y2 = q === 'yellow';
  return [
    ['stand', 'Ring stand', 'on the bench, holding the iron ring', 'The ring is over its base, so it won’t tip.', rod(610, Y0, 4.3), ...box('ringstand', 610, Y0, 4.3)],
    ['burner', 'Bunsen burner', y2 ? 'lit, with a tall, floppy yellow flame' : 'lit, with a steady blue flame', 'The flame is blue and its tip touches the crucible.', (!has.build || has('lit') ? burner(cx, Y0, 2.35, y2) : at('bunsen', cx, Y0, 2.35)), cx, Y0, 150, 350],
    ['ring', 'Iron ring', 'screwed to the stand, above the burner', 'It is tight, and at the right height.', clampArm(610, 730, ry) + el(cx, ry, 128, 32, `fill="none" stroke="${O}" stroke-width="22"`) + el(cx, ry, 128, 32, T('#a5b0c4', 12)), 735, ry + 34, 230, 68],
    ['tri', 'Clay triangle', 'lying on the iron ring', 'It holds the crucible so it can’t fall through.', [[-112, 6, 112, 6], [-104, -2, 0, -26], [104, -2, 0, -26]].map(p => pth(`M${cx + p[0]},${ry + p[1]} L${cx + p[2]},${ry + p[3]}`, `fill="none" stroke="${O}" stroke-width="28" stroke-linecap="round"`) + pth(`M${cx + p[0]},${ry + p[1]} L${cx + p[2]},${ry + p[3]}`, T('#f6e6cf', 18))).join(''), 975, ry + 26, 110, 56],
    ['cruc', 'Crucible and lid', 'sitting in the clay triangle', 'It sits safely in the triangle, right in the hot part of the flame.', at('crucible', cx, ry + 14, 2.6), cx, ry + 10, 166, 158],
    ['mat', 'Wire gauze', 'flat on the bench, empty', 'It’s ready, so the hot crucible has a safe place to cool.', pth('M1160,872 L1210,836 H1440 L1400,872z', `${f('#dbe1ec')} ${S5}`) + Array.from({ length: 7 }, (_, i) => pth(`M${1192 + i * 32},868 l44,-28`, T('#9aa5ba', 3))).join('') + el(1302, 854, 62, 12, `${f('#fffdf6')} stroke="#c9bfae" stroke-width="4"`), 1300, 884, 280, 60],
    ['tongs', 'Crucible tongs', 'lying on the bench', 'They’re close by, so nobody grabs a hot crucible.', `<g transform="translate(330 884) rotate(-84)">${`<g transform="scale(2.1) translate(0 0)">${I.tongs({})}</g>`}</g>`, 200, 930, 280, 120],
    q === 'book' && ['book', 'Lab notebook', 'open, right next to the burner', '', pth('M940,874 L970,826 Q1030,808 1064,832 Q1100,808 1156,826 L1130,874 Q1080,858 1040,876 Q1000,858 940,874z', `${f('#fffefb')} ${S5}`) + pth('M1064,832 L1040,874 M986,840 l50,2 M976,856 l50,0 M1084,840 l48,-2 M1074,858 l46,-2', T('#8fb7dd', 5)), 1048, 884, 216, 84],
    q === 'fuel' && ['fuel', 'Ethanol bottle', 'open shelf bottle with a flame symbol, right next to the burner', '', bottle(1050, Y0, 2.6, 'ETHANOL'), 1050, Y0, 136, 232]
  ].filter(Boolean); },
  faults: { yellow: ['burner', 'The flame is yellow.', 'A yellow flame is cooler and leaves black soot on the crucible, which adds mass. Open the air collar until the flame turns blue.', '', 'Look at the color of the flame.'],
    book: ['book', 'A notebook is too close to the flame.', 'Paper catches fire fast. Keep paper, sleeves and long hair away from a burner.', '', 'What could catch fire?'],
    fuel: ['fuel', 'Ethanol is next to a flame.', 'Its vapor can travel to the flame and catch fire. Never have flammable liquids near an open flame.', '', 'Read the labels on the bench.'] },
  steps: [['ringstand', 'Ring stand', ['stand'], 'Start with the stand.', '', 1],
    ['bunsen', 'Bunsen burner, gas still off', ['burner'], 'Put it under where the ring goes, so you can set the right height.', 'Start with the stand.', 2],
    ['ironring', 'Iron ring', ['ring'], 'Screw it on above the burner, so the crucible sits just above the inner blue cone, the hottest part of the flame.', 'Start with the stand.', 2],
    ['claytriangle', 'Clay triangle', ['tri'], 'It lies flat on the ring.', 'It needs the ring under it.', 4],
    ['crucible', 'Crucible and lid', ['cruc'], 'Set it in the triangle. Check that it doesn’t wobble.', 'It would fall right through.', 5],
    ['wiregauze', 'Wire gauze and tongs on the bench', ['mat', 'tongs'], 'Get these ready before anything is hot.', 'This can wait.', 6, []],
    ['striker', 'Check your goggles, then light the burner', ['lit'], 'Lighting comes last. Turn on the gas, spark it right away, and open the air until the flame is blue.', 'Never light the burner until everything else is ready.', 7]],
  decoys: [['wiregauze', 'Wire gauze on the ring', 'Gauze is for a beaker. It would block heat from the crucible.']] };

/* ---------- gravity filtration ---------- */
X.gravity = { name: 'Gravity filtration', icon: '🫗', gear: 'funnel', kit: 'gravity', draw: (q, has) => { const cx = 860, over = q === 'over', hole = q === 'hole', bx = q === 'miss' ? 1080 : cx, m = 372, wet = !has.build || has('pour');
  return [
    ['stand', 'Ring stand', 'on the bench, holding the ring', 'The funnel is over its base, so it won’t tip.', rod(610, Y0, 4.3), ...box('ringstand', 610, Y0, 4.3)],
    ['funnel', 'Stem funnel', 'in the iron ring', 'It sits straight in the ring.', pth(`M${cx - 130},${m} L${cx - 20},${m + 150} V${m + 290} L${cx + 20},${m + 268} V${m + 150} L${cx + 130},${m}z`, `${f(GL)} ${SG}`) + el(cx, m, 130, 24, `${f('#f4fbff')} ${SG}`), cx, m + 292, 90, 150],
    ['paper', 'Filter paper', over ? 'a cone in the funnel, with liquid above its top edge' : hole ? 'a cone in the funnel, with a jagged rip in it' : 'a cone in the funnel, with liquid below its top edge', 'The cone fits, and the liquid is below its edge.', over
      ? pth(`M${cx - 122},${m + 6} L${cx},${m + 146} L${cx + 122},${m + 6}z`, f('#8fc4ecd0')) + pth(`M${cx - 78},${m + 52} L${cx},${m + 142} L${cx + 78},${m + 52} Q${cx},${m + 84} ${cx - 78},${m + 52}z`, `${f('#fffefa')} ${S5}`) + el(cx, m + 4, 120, 18, f('#8fc4ec')) + pth(`M${cx - 60},${m + 2} q30,-8 60,0`, T('#ffffffb0', 5))
      : pth(`M${cx - 104},${m + 10} L${cx},${m + 142} L${cx + 104},${m + 10}z`, `${f('#fffefa')} ${S5}`) + el(cx, m + 10, 104, 18, `${f('#fbf5ea')} ${S5}`) + (wet ? el(cx, m + 22, 84, 11, f('#8fc4ec')) : '') + (hole ? pth(`M${cx + 18},${m + 60} l-20,16 l16,8 l-24,22 l34,-14 l-8,-10 l22,-14z`, `${f('#54405f')} ${S5}`) : ''), cx, m + 140, 264, 168],
    ['ring', 'Iron ring', 'screwed to the stand, around the funnel', 'It holds the funnel straight.', clampArm(610, 770, m + 62) + pth(`M${cx - 92},${m + 62} Q${cx},${m + 104} ${cx + 92},${m + 62}`, `fill="none" stroke="${O}" stroke-width="22" stroke-linecap="round"`) + pth(`M${cx - 92},${m + 62} Q${cx},${m + 104} ${cx + 92},${m + 62}`, T('#a5b0c4', 12)), 690, m + 96, 170, 70],
    ['beaker', 'Beaker', q === 'miss' ? 'on the bench, off to the side of the funnel' : 'right under the funnel, with the stem touching its wall', 'It’s right under the stem, so it catches every drop.', at('beaker', bx + 28, Y0, 2.9, { liq: wet ? '#bfe3f7' : '' }), bx + 28, Y0, 220, 226],
    ['rod2', 'Stirring rod', 'lying on the bench', 'It’s clean and ready. Pour down it, so nothing splashes.', `<g transform="translate(200 876) rotate(80)">${`<g transform="scale(2)">${I.stirrod({})}</g>`}</g>`, 335, 912, 290, 70]
  ]; },
  faults: { over: ['paper', 'The liquid is above the edge of the paper.', 'It runs around the paper and carries solid into the beaker. Keep it at least 1 cm below the edge.', '', 'How full is it?'],
    hole: ['paper', 'The filter paper has a hole in it.', 'The solid goes right through. Start again with new paper, and press it gently into the funnel.', '', 'Look closely at the paper.'],
    miss: ['beaker', 'The beaker is not under the funnel.', 'You would lose your filtrate all over the bench. Slide it over until the stem touches its wall.', '', 'Where will the liquid land?'] },
  steps: [['ringstand', 'Ring stand', ['stand'], 'Start with the stand.', '', 1],
    ['ironring', 'Iron ring', ['ring'], 'Screw it on high enough that the beaker fits under the funnel’s stem.', 'It needs a stand.', 2],
    ['funnel', 'Stem funnel', ['funnel'], 'Set it in the ring.', 'It has nothing to sit in yet.', 3],
    ['filterpaper', 'Folded filter paper, wet with DI water', ['paper'], 'Fold it in half twice and open it into a cone. A little water makes it stick to the glass.', 'You need the funnel first.', 4],
    ['beaker', 'Beaker under the stem', ['beaker', 'rod2'], 'Touch the stem to the wall of the beaker, so the liquid runs down without splashing.', 'Set up the funnel first.', 5, ['funnel']],
    ['stirrod', 'Pour the mixture down the stirring rod', ['pour'], 'Pour slowly and stay below the edge of the paper.', 'Don’t pour until something can catch it!', 6]],
  decoys: [['buchner', 'Büchner funnel', 'That one needs a vacuum. Gravity filtration uses a stem funnel.']] };

/* ---------- vacuum filtration ---------- */
X.vacuum = { name: 'Vacuum filtration', icon: '🌬️', gear: 'buchner', kit: 'vacuum', draw: (q, has) => { const cx = 820, off = q === 'hose', small = q === 'small', on = !has.build || has('pull');
  return [
    ['stand', 'Ring stand', 'on the bench, holding the clamp', 'It keeps the whole thing from tipping.', rod(560, Y0, 4.3), ...box('ringstand', 560, Y0, 4.3)],
    ['tap', 'Vacuum tap', 'a tap on the wall', 'It’s ready to pull a vacuum.', rc(1350, 470, 90, 90, 14, `${f('#e9eef7')} ${S5}`) + rc(1330, 500, 40, 28, 6, `${f(MET)} ${S5}`) + rc(1384, 440, 22, 46, 8, `${f('#5fa88a')} ${S5}`) + tx(1395, 540, 24, 'VAC'), 1390, 566, 130, 130],
    ['flask', 'Filter flask', 'thick glass with a side arm, held by the clamp', 'It has thick walls, so the vacuum won’t break it.', at('filterflask', cx, Y0, 3.3, { liq: on ? '#bfe3f7' : '' }), cx, Y0, 280, 250],
    ['clamp', 'Utility clamp', 'gripping the neck of the flask', 'The setup is top-heavy, so the clamp is important.', clampArm(560, 740, 606) + grip(cx, 606, 92), 690, 640, 200, 74],
    ['funnel', 'Büchner funnel', 'sitting in the top of the flask', 'Its rubber ring seals it to the flask.', at('buchner', cx, 654, 3.1), cx, 640, 236, 240],
    ['hose', 'Vacuum hose', off ? 'on the flask at one end, with the other end hanging loose' : 'from the flask’s side arm to the tap on the wall', 'Both ends are on tight.', (d => pth(d, `fill="none" stroke="${O}" stroke-width="30" stroke-linecap="round"`) + pth(d, T('#e89a86', 19)))(off ? 'M938,614 Q1040,560 1090,690 Q1130,800 1230,800' : 'M938,614 Q1040,540 1110,640 Q1190,740 1330,514'), off ? 1130 : 1140, off ? 820 : 720, 260, off ? 230 : 190],
    ['paper', 'Filter paper, from above', small ? 'a small circle that leaves a ring of holes showing' : 'a circle that covers every hole and lies flat', 'It lies flat and covers every hole.', lens(1150, 270, 160, cx + 60, 396, ci(1150, 270, 160, f('#efe8dc')) + ci(1150, 270, 132, `${f('#fffdf8')} ${S5}`) + [[0, 0], [50, 0], [-50, 0], [25, 44], [-25, 44], [25, -44], [-25, -44], [96, 0], [-96, 0], [48, 84], [-48, 84], [48, -84], [-48, -84], [84, 46], [-84, 46], [84, -46], [-84, -46]].map(p => ci(1150 + p[0], 270 + p[1], 9, f(O))).join('') + ci(1150, 270, small ? 66 : 122, `${f('#fffefaf2')} ${S5}`) + pth('M1120,262 h54 M1130,282 h40', T('#dcd2c4', 5))), 1150, 430, 320, 320]
  ]; },
  faults: { hose: ['hose', 'The vacuum hose isn’t connected.', 'With no vacuum, the liquid only drips. Push the loose end onto the tap before you turn it on.', '', 'Follow the path of the air.'],
    small: ['paper', 'The paper is too small.', 'Solid goes down through the holes that aren’t covered. The paper has to cover every hole and still lie flat.', '', 'Look at the holes.'] },
  steps: [['ringstand', 'Ring stand', ['stand'], 'Start with the stand, because this setup is top-heavy.', '', 1],
    ['filterflask', 'Filter flask in the clamp', ['flask', 'clamp'], 'Clamp its neck so it can’t tip over.', 'Without a stand, it will tip.', 2],
    ['buchner', 'Büchner funnel', ['funnel'], 'It sits in a rubber ring, which makes a seal.', 'It needs a flask to sit in.', 3],
    ['filterpaper', 'Filter paper', ['paper'], 'It lies flat and covers every hole.', 'You need the funnel first.', 4],
    ['!💨', 'Hose to the vacuum tap', ['hose', 'tap'], 'It goes from the side arm to the tap.', 'Clamp the flask first.', 5, ['flask']],
    ['washbottle', 'Vacuum on, wet the paper, then pour', ['pull'], 'Water and the vacuum pull the paper down flat. Now pour in the mixture.', 'Nothing is ready to catch the solid yet.', 6]],
  decoys: [['erlenmeyer', 'Erlenmeyer flask', 'Its glass is thin and it has no side arm. A vacuum could break it.']] };

/* ---------- weighing ---------- */
X.weighing = { name: 'Weighing a solid', icon: '⚖️', gear: 'anbalance', kit: 'weighing', draw: (q, has) => { const b = has.build, load = !b || has('solid'), hot = q === 'hot', bare = q === 'bare', open = q === 'door' || (b && !has('shut'));
  return [
    ['bal', 'Balance display', 'reads ' + (load && !hot && !bare ? '2.5137 g' : hot ? '61.0482 g' : bare ? '2.5137 g' : '0.0000 g'), 'It shows every digit. Record them all.', rc(480, 720, 640, 160, 24, `${f('#e9eef7')} ${S5}`) + rc(620, 750, 360, 92, 14, `${f('#d6f3dd')} ${S5}`) + tx(800, 818, 64, hot ? '61.0482 g' : load ? '2.5137 g' : '0.0000 g', '#2f6b48'), 800, 880, 640, 160],
    ['case', 'Glass case', 'around the pan, with its top closed', 'It keeps moving air away from the pan.', rc(510, 210, 580, 510, 14, `${f('#e3f3fb80')} ${SG}`) + rc(496, 196, 608, 34, 12, `${f('#c5cfe2')} ${S5}`) + pth('M560,290 V600 M590,270 V420', T('#ffffffc0', 9)), 800, 330, 560, 120],
    ['pan', 'Balance pan', 'in the middle of the case', 'It’s clean and dry.', rc(780, 650, 40, 72, 4, `${f('#8892a6')} ${S5}`) + el(800, 646, 170, 28, `${f('#f4f7fb')} ${S5}`), 800, 722, 340, 90],
    bare ? ['stuff', 'White solid', 'a heap lying right on the metal pan', '', pth('M700,642 Q720,560 780,566 Q830,530 868,580 Q910,590 906,642 Q800,664 700,642z', `${f('#fff')} ${S5}`), 804, 656, 220, 120]
      : hot ? ['stuff', 'Beaker', 'on the pan, with steam coming off it', '', at('beaker', 800, 650, 2.4, { liq: '#ffd277' }) + pth('M760,420 q-20,-24 0,-48 q20,-24 0,-48 M810,420 q-20,-24 0,-48 q20,-24 0,-48 M860,420 q-20,-24 0,-48 q20,-24 0,-48', T('#e8876a', 9)), 800, 652, 190, 320]
      : (!b || has('boat')) && ['stuff', 'Weigh boat', load ? 'on the pan, holding the white solid' : 'on the pan, empty', 'The solid is in a boat, so it never touches the pan.', (load ? pth('M730,590 Q760,540 800,548 Q850,540 872,590z', `${f('#fff')} ${S5}`) : '') + at('weighboat', 800, 650, 3.1), 800, 652, 226, 110],
    ['door', 'Side door', open ? 'slid open' : 'closed', 'It’s closed, so air can’t push on the pan.', open ? pth('M1090,240 L1250,280 V760 L1090,720z', `${f('#cfe8f580')} ${SG}`) + pth('M1220,500 v40', T(O, 9)) + pth('M1010,300 q50,-20 90,0 M1000,350 q60,-20 110,0', T('#8fb7dd', 7)) : pth('M1010,236 H1086 V716 H1010z', `${f('#cfe8f560')} ${SG}`) + pth('M1028,460 v50', T(O, 9)), open ? 1172 : 1048, open ? 760 : 716, open ? 164 : 90, 480],
    ['scoop', 'Scoopula', 'on the bench', 'It’s ready to add a little solid at a time.', `<g transform="translate(180 880) rotate(82)">${`<g transform="scale(2)">${I.scoopula({})}</g>`}</g>`, 305, 916, 270, 76]
  ].filter(Boolean); },
  faults: { door: ['door', 'The door is open.', 'Moving air pushes on the pan, so the last digits keep changing. Close every door before you read.', '', 'What could make the numbers jump around?'],
    bare: ['stuff', 'The solid is right on the pan.', 'Chemicals damage the pan, and you can’t collect all of the solid. Use a weigh boat or paper, and tare it first.', '', 'Look at the pan.'],
    hot: ['stuff', 'The beaker is still hot.', 'Warm air rises from it and lifts the pan, so the mass reads too low. Let it cool to room temperature first.', '', 'Look for steam.'] },
  steps: [['anbalance', 'Check that the pan is clean and the display reads zero', ['bal', 'case', 'pan', 'door'], 'Brush off any spills first.', '', 1],
    ['weighboat', 'Weigh boat on the pan', ['boat', 'stuff'], 'It keeps the solid off the pan.', 'Check the balance first.', 2],
    ['balance', 'Close the doors and press tare', ['tare'], 'Tare makes the boat count as zero, so you see only the mass of the solid.', 'Put the boat on first, or its mass gets added.', 3],
    ['scoopula', 'Add the solid a little at a time', ['solid', 'scoop'], 'Never put extra solid back in the bottle.', 'Tare first, or you weigh the boat too.', 4],
    ['anbalance', 'Close the doors, wait, then record every digit', ['shut'], 'Wait until the number stops changing.', 'There’s nothing to read yet.', 5]],
  decoys: [['scoopula', 'Pour the solid right on the pan', 'Chemicals damage the pan. Always use a boat or paper.']] };

/* ---------- transferring with a volumetric pipet, and filling to the line ---------- */
X.dilution = { c: '1A 3A', name: 'Dilution', icon: '🧪', gear: 'volflask', kit: 'dilution', draw: (q, has) => { const b = has.build, bulbIn = q === 'bulb', high = q === 'air', over = q === 'over', px = 560, py = high ? 700 : 852, full = !b || has('fill');
  return [
    ['stock', 'Beaker of Solution A', 'about half full', 'It has enough liquid to keep the pipet tip under.', at('beaker', px, Y0, 3, { liq: '#c7a5ee' }), px, Y0, 226, 150],
    (!b || has('pipet')) && ['pipet', 'Volumetric pipet', high ? 'its tip is above the liquid' : 'its tip is under the liquid', 'The tip stays under the liquid, so it doesn’t suck in air.', at('volpipet', px, py, 2.9, { liq: '#c7a5ee' }), px, py - 130, 90, 330],
    (!b || has('bulb')) && ['bulb', 'Pipet bulb', bulbIn ? 'on the pipet, with purple liquid inside it' : 'on the pipet, with only air inside it', 'Only air is inside. Stop when the liquid is just above the line.', at('pipetbulb', px, py - 480, 2.4) + (bulbIn ? pth(`M${px - 56},${py - 594} q56,26 112,0 q-2,46 -44,54 h-24 q-42,-8 -44,-54z`, `${f('#a56fe0')} ${S5}`) : ''), px, py - 480, 150, 196],
    ['flask', 'Volumetric flask', full ? 'filled up into its neck' : 'empty', 'It holds one exact volume.', at('volflask', 1000, Y0, 3.9, { liq: full ? '#e2d0f7' : has('move') ? '' : '' }) + (b && has('move') && !full ? pth(`M888,840 Q1000,858 1112,840 Q1108,868 1072,868 H928 Q892,868 888,840z`, f('#c7a5ee')) : ''), 1000, Y0, 250, 230],
    (!b || full) && ['lens', 'Neck of the flask, up close', over ? 'the bottom of the curve is above the line' : 'the bottom of the curve is right on the line', 'The bottom of the meniscus is on the line. That’s exact.', lens(1330, 360, 160, 1000, Y0 - 304, (y => rc(1250, 180, 160, 360, 0, f('#f4fbff')) + pth(`M1250,${y - 34} Q1330,${y + 34} 1410,${y - 34} V560 H1250z`, `${f('#dcc7f5')} ${SG}`) + pth('M1250,180 V540 M1410,180 V540', T(GO, 7)))(over ? 276 : 372) + pth('M1240,374 H1420', T('#e0567a', 9))), 1330, 520, 320, 320],
    ['wash', 'Wash bottle', 'on the bench', 'It’s full of DI water, for filling to the line.', at('washbottle', 270, Y0, 2.4), ...box('washbottle', 270, Y0, 2.4)]
  ].filter(Boolean); },
  faults: { bulb: ['bulb', 'There is liquid inside the bulb.', 'It ruins the bulb, and it can contaminate your solution. Squeeze gently, and watch the liquid as it gets near the line.', '', 'Look for color where it shouldn’t be.'],
    air: ['pipet', 'The pipet tip is above the liquid.', 'It sucks in air, and the liquid shoots up into the bulb. Keep the tip under the liquid the whole time.', '', 'Look at the tip.'],
    over: ['lens', 'The flask is filled past the line.', 'Now the volume is too large, so the molarity is too low. You can’t take the extra out. Start over, and add the last drops with a transfer pipet.', '', 'Look at the line on the neck.'] },
  steps: [['beaker', 'Pour a little Solution A into a dry beaker', ['stock', 'flask', 'wash'], 'Never put a pipet in the main bottle. It can contaminate all of it.', '', 1],
    ['volpipet', 'Volumetric pipet, rinsed with Solution A', ['pipet'], 'Rinse it so leftover water doesn’t dilute your solution.', 'What will you put it in?', 2],
    ['pipetbulb', 'Bulb on: fill to the line', ['bulb'], 'Draw the liquid past the line, then let it down to the line.', 'The bulb goes on the pipet.', 3],
    ['volflask', 'Drain the pipet into the volumetric flask', ['move', '-pipet', '-bulb'], 'Let it drain by itself. The last drop in the tip is meant to stay there.', 'Fill the pipet first.', 4],
    ['washbottle', 'Add DI water up to the line', ['fill', 'lens'], 'Stop when the bottom of the curve touches the line.', 'If you add water first, there may be no room for Solution A.', 5],
    ['stopper', 'Stopper it and invert 10 times', ['mix'], 'Now it’s the same everywhere in the flask. Label it, too.', 'Fill it to the line first. After you mix, some liquid stays on the stopper.', 6]],
  decoys: [['gradcyl', 'Measure Solution A in a graduated cylinder', 'It’s not exact enough for a dilution. Use the volumetric pipet.']] };

/* ---------- coffee-cup calorimeter ---------- */
X.calorimeter = { c: '1A 3A', name: 'Calorimeter', icon: '☕', gear: 'calorimeter', kit: 'calorimeter', draw: (q, has) => { const b = has.build, cx = 830, ty = q === 'touch' ? 848 : q === 'above' ? 560 : 780, lidOff = q === 'lid', wet = !b || has('water');
  return [
    ['stand', 'Ring stand', 'on the bench, holding the thermometer clamp', 'It holds the thermometer, so you don’t have to.', rod(520, Y0, 4.3), ...box('ringstand', 520, Y0, 4.3)],
    ['cups', 'Foam cups', 'two cups, one inside the other', 'Two cups keep in more heat than one.', pth(`M${cx - 190},470 L${cx - 145},880 H${cx + 145} L${cx + 190},470z`, `${f('#fffdf9')} ${S5}`) + pth(`M${cx - 160},480 L${cx - 122},856 H${cx + 122} L${cx + 160},480z`, `${f('#f3ece0')} ${S5}`) + (wet ? pth(`M${cx - 140},640 L${cx - 119},852 H${cx + 119} L${cx + 140},640z`, f('#a9dcf7')) + el(cx, 640, 140, 14, f('#d6effb')) : '') + tx(cx, 0, 1, ''), cx, 880, 380, 200],
    (!b || has('therm')) && ['therm', 'Thermometer', q === 'touch' ? 'its bulb is resting on the bottom of the cup' : q === 'above' ? 'its bulb is hanging in the air above the liquid' : 'its bulb is in the middle of the liquid', 'Its bulb is in the liquid and doesn’t touch the cup.', thermo(cx, ty, 520), cx, ty, 110, Math.min(ty - 420, 330)],
    (!b || has('clampT')) && ['clamp', 'Thermometer clamp', 'on the stand, gripping the thermometer', 'It keeps the bulb off the bottom.', clampArm(520, 760, 330) + grip(cx, 330, 26), 680, 366, 320, 76],
    (!b || has('lid')) && ['lid', 'Lid', lidOff ? 'lying on the bench' : 'on top of the cups', 'It’s on, so heat can’t escape from the top.', lidOff ? pth('M1130,866 L1160,836 H1430 L1400,866z', `${f('#fff')} ${S5}`) + rc(1130, 866, 270, 14, 6, `${f('#e6ddd0')} ${S5}`) + el(1280, 850, 14, 5, f(O)) : rc(cx - 212, 440, 424, 38, 14, `${f('#fff')} ${S5}`) + rc(cx - 16, 436, 32, 14, 4, f('#d8cdbb')), lidOff ? 1280 : cx - 110, lidOff ? 886 : 482, lidOff ? 300 : 210, lidOff ? 60 : 56],
    ['paper', 'Weighed solid', b && has('add') ? 'empty weighing paper on the bench' : 'on weighing paper on the bench', 'It’s weighed and ready to pour in all at once.', at('weighpaper', 270, Y0, 3) + (b && has('add') ? '' : pth('M210,840 Q240,800 276,806 Q316,808 330,842 Q270,856 210,840z', `${f('#fff')} ${S5}`)), 270, Y0, 222, 90]
  ].filter(Boolean); },
  faults: { touch: ['therm', 'The thermometer is touching the bottom.', 'Then it reads the temperature of the cup, not the liquid, and it can poke a hole in the foam. Raise it so the bulb is in the middle of the liquid.', '', 'Look at the bulb.'],
    above: ['therm', 'The thermometer isn’t in the liquid.', 'It’s reading the temperature of the air. Lower it until the bulb is under the liquid.', '', 'Look at the bulb.'],
    lid: ['lid', 'The lid is off.', 'Heat escapes to the air, so ΔT comes out too small. Put the lid on right after you add the solid.', '', 'How could heat get out?'] },
  steps: [['calorimeter', 'Nest one cup inside the other', ['cups'], 'Two cups hold heat better than one.', '', 1],
    ['gradcyl', 'Add a measured volume of water', ['water'], 'You need its mass for q = mcΔT.', 'You need the cups first.', 2],
    ['thermometer', 'Clamp the thermometer in the water', ['stand', 'clampT', 'therm'], 'Its bulb is in the liquid, not on the bottom.', 'There’s nothing to measure yet.', 3],
    ['thermometer', 'Record the starting temperature', ['t0', 'paper'], 'Wait until it stops changing. This is T initial.', 'Put the thermometer in first.', 4],
    ['weighpaper', 'Add the solid all at once', ['add'], 'All at once, so the whole reaction happens before heat can leak out.', 'If you add it now, you never get a starting temperature.', 5],
    ['stirrod', 'Lid on fast, swirl, and watch for the highest or lowest temperature', ['lid'], 'That is T final. ΔT = T final − T initial.', 'The lid goes on after the solid goes in.', 6]],
  decoys: [['beaker', 'Use a glass beaker instead', 'Glass lets heat out much faster than foam.']] };

/* ---------- hot-water bath ---------- */
X.bath = { name: 'Hot-water bath', icon: '♨️', gear: 'hotplate', kit: 'bath', draw: (q, has) => { const b = has.build, cx = 860, brim = q === 'brim', touch = q === 'touch', cord = q === 'cord', hot = !b || has('heat'), wet = !b || has('water');
  const lv = brim ? 352 : q === 'dry' ? 610 : q === 'half' ? 478 : 440, cy = 640;
  return [
    ['stand', 'Ring stand', 'behind the hot plate, holding the clamp', 'It’s steady, and it keeps your hands away from the heat.', rod(500, Y0, 4.3), ...box('ringstand', 500, Y0, 4.3)],
    ['cord', 'Power cord', cord ? 'hanging in a loop off the front of the bench' : 'running back to the wall', 'It’s out of the way, so nobody can snag it.', (d => pth(d, `fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"`) + pth(d, T('#6f6880', 10)))(cord ? 'M1068,820 Q1160,830 1180,900 Q1200,990 1290,985 Q1370,980 1360,860 V690' : 'M1068,820 Q1200,850 1300,820 Q1370,790 1360,690') + rc(1318, 610, 84, 100, 12, `${f('#fffefb')} ${S5}`) + pth('M1346,640 v20 M1374,640 v20', T(O, 7)), cord ? 1250 : 1300, cord ? 996 : 860, cord ? 230 : 200, cord ? 190 : 250],
    ['plate', 'Hot plate', hot ? 'turned on' : 'turned off', 'It has no flame, so it’s the safe choice.', at('hotplate', cx, Y0, 4.2) + (hot ? ci(cx - 118, Y0 - 63, 10, f('#ffe08a')) : ''), cx, Y0, 430, 210],
    ['bath', 'Beaker of water', brim ? 'water all the way up to the rim' : q === 'dry' ? 'only a little water at the bottom' : 'about two-thirds full of water', 'It’s two-thirds full, so it won’t boil over.', pth(`M${cx - 150},320 V${cy + 20} Q${cx - 150},${cy + 48} ${cx - 122},${cy + 48} H${cx + 122} Q${cx + 150},${cy + 48} ${cx + 150},${cy + 20} V320`, `${f('#e3f3fb90')} ${SG}`) + (wet ? pth(`M${cx - 146},${lv} H${cx + 146} V${cy + 20} Q${cx + 146},${cy + 44} ${cx + 120},${cy + 44} H${cx - 120} Q${cx - 146},${cy + 44} ${cx - 146},${cy + 20}z`, f('#a9dcf7c8')) + el(cx, lv, 146, 14, f('#dff3fd')) + (hot ? [[-70, 600, 11], [-20, 560, 8], [60, 610, 12], [100, 540, 9], [-110, 540, 8]].map(p => ci(cx + p[0], q === 'dry' ? 634 : p[1], p[2], `fill="#ffffffa0" stroke="#fff" stroke-width="3"`)).join('') : '') : '') + el(cx, 320, 156, 18, `${f('#f4fbff80')} ${SG}`) + (brim ? pth(`M${cx + 154},340 q22,40 6,86 q-14,-30 -6,-86z M${cx - 158},346 q-16,34 -4,64 q12,-26 4,-64z`, `${f('#8fd0f5')} ${SG}`) : ''), cx + 95, 690, 120, 380],
    (!b || has('therm')) && ['therm', 'Thermometer', touch ? 'its bulb is resting on the bottom of the beaker' : 'its bulb is in the middle of the water', 'Its bulb is in the water and doesn’t touch the glass.', thermo(cx - 60, touch ? 684 : 590, touch ? 480 : 440), cx - 60, touch ? 690 : 600, 84, 260],
    (!b || has('clampT')) && ['clamp', 'Clamp', 'on the stand, gripping the thermometer', 'It holds the thermometer off the bottom.', clampArm(500, cx - 110, 236) + grip(cx - 60, 236, 26), 640, 274, 270, 80]
  ].filter(Boolean); },
  faults: { touch: ['therm', 'The thermometer is touching the bottom.', 'The glass right over the hot plate is hotter than the water, so it reads too high. Raise the bulb to the middle of the water.', '', 'Look at the bulb.'],
    cord: ['cord', 'The cord is hanging off the bench.', 'Someone could catch it and pull hot water onto themselves. Run it behind the hot plate.', '', 'What could someone trip on or catch?'],
    brim: ['bath', 'The beaker is too full.', 'It will boil over onto the hot plate. Fill it no more than two-thirds full.', '', 'What happens when the water boils?'] },
  steps: [['hotplate', 'Hot plate, turned off', ['plate', 'cord'], 'Keep the cord behind it, and away from water.', '', 1],
    ['beaker', 'Beaker on the hot plate', ['bath'], 'Check it for cracks first.', 'What will heat it?', 2],
    ['washbottle', 'Water, about two-thirds full', ['water'], 'Leave room, so it doesn’t boil over.', 'You need something to put the water in.', 3],
    ['thermometer', 'Stand, clamp and thermometer', ['stand', 'clampT', 'therm'], 'The bulb is in the water and off the bottom.', 'Its bulb has to go in the water.', 4],
    ['hotplate', 'Turn on the heat', ['heat'], 'Heat comes last. Never leave it alone while it’s on.', 'Never heat an empty beaker, or a setup that isn’t finished.', 5]],
  decoys: [['bunsen', 'Heat it with a Bunsen burner', 'Hot-water baths are often used for flammable liquids. Never use a flame.']] };

/* ---------- heating a solid in a test tube ---------- */
X.heattube = { c: '1A 3A', name: 'Heating a test tube', icon: '🧯', gear: 'tubeclamp', draw: q => { const aim = q === 'aim', plug = q === 'plug', gog = q === 'gog', cx = 700;
  /* the tube tilts away from Otti (left), or right at them */
  const d = aim ? 1 : -1, tube = `<g transform="translate(${cx} 560) rotate(${d * 52})"><g transform="scale(3.4) translate(0 8)">${pth('M-12,-92 V-14 a12,13 0 0 0 24,0 V-92', `${f('#e3f3fb90')} ${S.replace(O, GO)}`) + pth('M-10,-22 V-14 a10,11 0 0 0 20,0 V-20z', f('#fff')) + el(0, -93, 15, 4, `${f('#f4fbff')} ${S.replace(O, GO)}`)}${plug ? pth('M-15,-112 L-10,-86 H10 L15,-112z', `${f('#8c93ad')} ${S}`) + el(0, -112, 15, 4.5, `${f('#adb4ca')} ${S}`) : ''}</g></g>`;
  const ox = cx + d * 252, oy = 350;
  return [
    ['hood', 'Fume hood', 'behind the bench, with its fan on', 'You heat it in the hood, so the gas is pulled away.', rc(180, 40, 1000, 800, 20, `${f('#c4d0e4')} ${S5}`) + rc(230, 120, 900, 716, 12, `${f('#dfe8f4')} ${S5}`) + tx(680, 98, 48, 'FUME HOOD', '#3f5577') + pth('M300,170 V330 M350,170 V330 M400,170 V330', T('#b3c2da', 9)), 1040, 220, 170, 160],
    ['burner', 'Bunsen burner', 'lit, with a blue flame under the end of the tube', 'The flame is blue, and it’s under the solid.', burner(cx, Y0, 1.9), cx, Y0, 130, 270],
    ['tube', 'Test tube', aim ? 'tilted, with its open end pointing right at Otti' : 'tilted, with its open end pointing away from everyone', 'It points at the wall, away from everyone.', tube, cx + d * 130, 592, 280, 254],
    plug && ['plug', 'Rubber stopper', 'pushed into the open end of the tube', '', '', cx + d * 245, 408, 130, 120],
    ['hold', 'Test tube holder', 'gripping the tube near its top', 'It keeps your fingers away from the hot glass.', `<g transform="translate(${cx + d * 170} 430) rotate(${d * -38})">${`<g transform="scale(2) translate(0 8)">${I.tubeclamp({})}</g>`}</g>`, cx + d * 99, 436, 170, 200],
    ['otti', 'Otti', gog ? 'watching, with goggles pushed up on top of their head' : 'watching, with goggles and a lab coat on', 'Otti’s goggles and coat are on.', `<g transform="translate(1330 890) scale(4.3)">${A.critter('otter', { strap: '#5fb98c', gogUp: gog, mood: aim ? 'smile' : 'smile' })}</g>`, 1330, 880, 330, 500]
  ].filter(Boolean); },
  faults: { aim: ['tube', 'The tube points at someone.', 'Hot liquid or solid can shoot out of it. Point it away from everyone, and that includes you.', '', 'If something shoots out, where does it go?'],
    plug: ['plug', 'The tube is closed with a stopper.', 'The gas can’t get out, so pressure builds up until the tube bursts. Never heat a closed container.', '', 'Where can the gas go?'],
    gog: ['otti', 'Otti’s goggles are up on their head.', 'Goggles only work over your eyes. Keep them on until everyone is done, even if you’re just watching.', '', 'Check the people, too.'] } };

/* ---------- collecting a gas over water ---------- */
X.gas = { c: '1A 3A', name: 'Collecting a gas', icon: '🫧', gear: 'eudiometer', kit: 'gas', draw: (q, has) => { const b = has.build, cx = 880, lift = q === 'lift', air = q === 'air', bot = lift ? 520 : 800, top = bot - 640, gas = air ? 190 : b && has('react') ? 250 : 0;
  return [
    ['stand', 'Ring stand', 'on the bench, holding the clamp', 'It holds the tube so it can’t fall over.', rod(520, Y0, 4.3), ...box('ringstand', 520, Y0, 4.3)],
    (!b || has('tube')) && ['tube', 'Eudiometer', air ? 'upside down, with a big empty space at the top' : lift ? 'upside down, with its open end above the water' : 'upside down, with its open end under the water', 'It starts full, and its open end is under water.', pth(`M${cx - 36},${bot} V${top + 40} a36,40 0 0 1 72,0 V${bot}`, `${f('#f4fbff')} ${SG}`) + pth(gas ? `M${cx - 32},${bot - 3} V${top + gas} H${cx + 32} V${bot - 3}z` : `M${cx - 32},${bot - 3} V${top + 42} a32,36 0 0 1 64,0 V${bot - 3}z`, f('#a9dcf7')) + Array.from({ length: 19 }, (_, i) => pth(`M${cx - 32},${top + 70 + i * 26} h${i % 5 ? 20 : 36}`, T(GO, 4))).join('') + (b && has('react') ? [[-8, 700], [10, 620], [-4, 540], [8, 470]].map(p => ci(cx + p[0], p[1], 8, `fill="#fff" stroke="${GO}" stroke-width="3"`)).join('') : ''), cx, bot - (lift ? 0 : 210), 110, lift ? 330 : 420],
    (!b || has('plug')) && ['plug', 'One-hole stopper', 'in the open end of the tube', 'Its hole lets liquid out as the gas pushes down.', pth(`M${cx - 44},${bot + 26} L${cx - 32},${bot - 22} H${cx + 32} L${cx + 44},${bot + 26}z`, `${f('#8c93ad')} ${S5}`) + ci(cx, bot + 14, 7, f(O)), cx, bot + 30, 110, 56],
    ['bath', 'Beaker of water', 'large, and more than half full', 'The water is deep enough to cover the end of the tube.', pth(`M${cx - 200},560 V850 Q${cx - 200},880 ${cx - 170},880 H${cx + 170} Q${cx + 200},880 ${cx + 200},850 V560`, `${f('#e3f3fb70')} ${SG}`) + pth(`M${cx - 196},640 H${cx + 196} V850 Q${cx + 196},876 ${cx + 168},876 H${cx - 168} Q${cx - 196},876 ${cx - 196},850z`, f('#8fd0f590')) + el(cx, 640, 196, 18, f('#dff3fdc0')) + el(cx, 560, 206, 20, `fill="none" ${SG}`), cx + 128, 884, 150, 320],
    (!b || has('clampT')) && ['clamp', 'Utility clamp', 'on the stand, gripping the tube', 'It holds the tube straight up.', clampArm(520, cx - 70, 330) + grip(cx, 330, 76), 660, 368, 270, 80],
    ['soda', 'Sodium bicarbonate', 'on the bench, closed', 'It’s ready to neutralize the acid when you clean up.', at('bicarb', 1290, Y0, 2.8), ...box('bicarb', 1290, Y0, 2.8)]
  ].filter(Boolean); },
  faults: { lift: ['tube', 'The open end is above the water.', 'The gas escapes, and so does the liquid. Lower the tube until its open end is well under water.', '', 'Could the gas get away?'],
    air: ['tube', 'There’s air in the tube before you start.', 'You would count that air as hydrogen, so your volume is too large. Fill the tube to the very top before you turn it over.', '', 'The reaction hasn’t started yet. Look at the top of the tube.'] },
  steps: [['beaker', 'Large beaker of water by the stand', ['stand', 'bath'], 'It has to be ready before you turn the tube over.', '', 1],
    ['eudiometer', 'Acid in the tube, then DI water up to the top', ['fillup'], 'Pour the water slowly, so the acid stays at the bottom.', 'Get the water bath ready first.', 2],
    ['steelwool', 'Shiny magnesium on fishing line, hung at the top', ['mg'], 'Clean it with steel wool, so only pure Mg reacts.', 'Fill the tube first. Mg starts to react when it touches the acid.', 3],
    ['stopper', 'One-hole stopper', ['s1'], 'It holds the line in place, and its hole lets liquid out.', 'The magnesium goes in first.', 4],
    ['eudiometer', 'Finger on the hole, turn it over into the water', ['tube', 'plug'], 'Take your finger off once the hole is under water. The acid sinks down to the Mg.', 'The liquid would pour out! Put in the stopper first.', 5],
    ['utilityclamp', 'Clamp the tube and let it react', ['clampT', 'react', 'soda'], 'Record the water temperature while it reacts. When the bubbles stop, read the gas volume.', 'Turn the tube over into the water first.', 6]],
  decoys: [['buret', 'Collect the gas in a buret', 'A buret’s lines stop before the stopcock, so you couldn’t read all of the gas. Use the gas collection tube (eudiometer).']] };

/* ---------- ready for lab? ---------- */
X.ready = { name: 'Ready for lab?', icon: '🥽', gear: 'goggles', draw: q => { const x = 800, k = 5.3, c = (a, b) => [x + a * k, Y0 + b * k];
  const hairD = q === 'hair' ? 'M-34,-112 Q-58,-90 -46,-52 Q-40,-34 -30,-50 Q-34,-80 -26,-104z M34,-112 Q58,-90 46,-52 Q40,-34 30,-50 Q34,-80 26,-104z' : '';
  const cr = A.critter('bear', { strap: '#5f9fe0', gogUp: q === 'gog', sandals: q === 'toes', tee: q === 'coat' });
  const G = s => `<g transform="translate(${x} ${Y0}) scale(${k})">${s}</g>`;
  return [
    ['shoes', 'Shoes', q === 'toes' ? 'open sandals, with toes showing' : 'closed shoes', 'They cover the whole foot.', G((hairD ? pth(hairD, `${f('#7a4a2a')} ${S}`) : '') + cr), ...c(0, 2), 250, 90],
    ['coat', q === 'coat' ? 'Shirt' : 'Lab coat', q === 'coat' ? 'a striped T-shirt with short sleeves, and no lab coat' : 'on and buttoned', 'It’s on and buttoned.', '', ...c(0, -14), 330, 210],
    ['eyes', 'Goggles', q === 'gog' ? 'pushed up on the forehead' : 'over the eyes', 'They’re down over the eyes, where they work.', '', ...c(0, -76 - (q === 'gog' ? 20 : 0)), 390, 140],
    ['hair', 'Hair', q === 'hair' ? 'long and loose, hanging over both shoulders' : 'tied up in a bun', 'It’s tied back, away from flames and chemicals.', G(q === 'hair' ? pth('M-34,-108 Q-20,-126 0,-122 Q20,-126 34,-108 Q0,-120 -34,-108z', `${f('#7a4a2a')} ${S}`) : ci(0, -130, 12, `${f('#7a4a2a')} ${S}`) + pth('M-9,-121 q9,-5 18,0', T('#ff9db0', 4)) + pth('M-30,-110 Q-14,-124 0,-121 Q14,-124 30,-110 Q0,-118 -30,-110z', `${f('#7a4a2a')} ${S}`)), ...(q === 'hair' ? c(0, -48) : c(0, -118)), q === 'hair' ? 530 : 150, q === 'hair' ? 390 : 130],
    q === 'drink' && ['drink', 'Cup with a straw', 'iced tea in one paw', '', `<g transform="translate(${x + 33 * k} ${Y0 - 14 * k}) scale(${k * .62})">${A.H.zDrink({})}</g>`, x + 33 * k, Y0 - 12 * k, 180, 340],
    q === 'buds' && ['buds', 'Headphones', 'on over both ears', '', G(pth('M-39,-94 Q-42,-134 0,-134 Q42,-134 39,-94', T(O, 9)) + pth('M-39,-94 Q-42,-134 0,-134 Q42,-134 39,-94', T('#8f76c2', 4.5)) + rc(-47, -98, 14, 26, 6, `${f('#8f76c2')} ${S}`) + rc(33, -98, 14, 26, 6, `${f('#8f76c2')} ${S}`)), x, Y0 - 66 * k, 530, 380],
    ['bag', 'Backpack', 'on a shelf, off the floor', 'It’s out of the walkway.', rc(1180, 660, 330, 26, 6, `${f('#d9a873')} ${S5}`) + `<g transform="translate(1345 662) scale(2.6)">${A.H.zBag({})}</g>`, 1345, 664, 230, 254],
    ['clip', 'Lab notebook', 'on the bench', 'The pre-lab is done. Nice.', rc(170, 850, 250, 26, 6, `${f('#7fbde8')} ${S5}`) + rc(180, 826, 240, 26, 6, `${f('#ffd45e')} ${S5}`), 295, 884, 270, 90]
  ].filter(Boolean); },
  faults: { gog: ['eyes', 'The goggles are up on the forehead.', 'They only protect your eyes when they cover them. Keep them on until everyone is done.', '', 'Check the face.'],
    toes: ['shoes', 'Those are sandals.', 'Dropped glass and spilled acid land on your feet. Wear shoes that cover your whole foot.', '', 'Look down.'],
    hair: ['hair', 'The long hair isn’t tied back.', 'It can catch fire or dip into a chemical. Tie it back before you start.', '', 'What could touch a flame?'],
    coat: ['coat', 'There’s no lab coat.', 'Wear one the whole time, over your clothes. It takes the spill, and you can pull it off fast.', '', 'What is missing?'],
    drink: ['drink', 'There’s a drink in the lab.', 'No food or drinks, not even water. Chemicals can get on the cup and into your mouth.', '', 'What doesn’t belong in lab?'],
    buds: ['buds', 'Headphones are on.', 'You won’t hear an alarm, or someone shouting “watch out!” Leave them in your bag.', '', 'Could they hear an alarm?'] } };

/* ---------- CHEM 3B: running a TLC plate ---------- */
const DOTS = [['#9d6fd0', .52], ['#e58a3c', .3], ['#4f9fd6', .72], ['#9d6fd0', .52]];
X.tlc = { c: '3B', name: 'Running a TLC plate', icon: '🧫', gear: 'tlcplate', kit: 'tlc', draw: (q, has) => { const b = has.build, inn = !b || has('in'), deep = q === 'deep', ink = q === 'ink', open = q === 'open', big = q === 'big', front = b && has('front'), cx = 640, px = inn ? cx : 1130, py = inn ? 852 : 860, H = 420, W = 250, line = py - 74, lv = deep ? 742 : 822;
  /* what the solvent has carried so far: nothing before it goes in, halfway while it runs, all the way at the end */
  const run = front ? 1 : inn ? .55 : 0, wet = line - 300 * run, spot = (x, i) => el(x, line - 300 * run * DOTS[i][1], 11, 13, f(DOTS[i][0]) + (b && front && !has('vis') ? ' opacity=".28"' : ''));
  const card = rc(px - W / 2, py - H, W, H, 6, `${f('#fffefb')} ${S5}`) + (run ? rc(px - W / 2 + 4, wet - 6, W - 8, py - wet, 0, f('#e4eef6')) : '') + ((!b || has('line')) ? (ink ? pth(`M${px - 112},${line} H${px + 112}`, T('#5a3fc0', 13)) + [-90, -52, -8, 34, 80].map((x, i) => pth(`M${px + x},${line} q${i % 2 ? 10 : -8},-50 ${i % 2 ? -4 : 6},-${[92, 130, 74, 118, 96][i]}`, T('#7b63d8b0', 15))).join('') : pth(`M${px - 112},${line} H${px + 112}`, T('#8d879b', 4))) + [1, 2, 3, 4].map(n => tx(px - 135 + n * 54, line + 42, 28, String(n), '#8d879b')).join('') : '') + ((!b || has('spots')) ? [0, 1, 2, 3].map(i => spot(px - 81 + i * 54, i)).join('') : '') + (front ? pth(`M${px - 112},${wet - 6} H${px + 112}`, T('#8d879b', 4)) : '');
  const beaker = pth(`M${cx - 200},372 V840 Q${cx - 200},876 ${cx - 164},876 H${cx + 164} Q${cx + 200},876 ${cx + 200},840 V372`, `${f('#e3f3fb66')} ${SG}`) + el(cx, 372, 202, 18, `fill="none" ${SG}`);
  const lid = open ? pth('M880,882 L920,850 Q1000,842 1140,852 L1112,884 Q1010,876 880,882z', `${f('#f4f0faf0')} ${S5}`) + pth('M950,860 l-14,14 M1020,856 l-6,18 M1086,858 l-12,18', T('#c9bfd4', 5)) : pth(`M${cx - 206},362 Q${cx},352 ${cx + 206},362 L${cx + 210},404 Q${cx + 150},418 ${cx + 96},404 Q${cx + 20},420 ${cx - 52},406 Q${cx - 140},420 ${cx - 210},402z`, `${f('#f4f0fae0')} ${S5}`) + pth(`M${cx - 176},376 l12,20 M${cx - 90},372 l6,24 M${cx + 6},372 l-4,28 M${cx + 92},374 l-8,22 M${cx + 172},376 l-10,18`, T('#c9bfd4', 5));
  return [
    ['tank', 'Beaker', 'standing on the bench with a little liquid in it', 'It’s wide enough that the plate doesn’t touch the sides.', beaker, cx, Y0, 420, 520],
    ['plate', 'TLC plate', ink ? 'with a thick purple start line that is spreading upward' : !b || has('line') ? 'with a thin gray start line near the bottom' : 'a blank white card', 'Its start line is in pencil, and pencil doesn’t dissolve.', card, px, py, W, H],
    ['solvent', 'Solvent', deep ? 'covering the start line' : 'a thin layer, below the start line', 'It is below the start line, so the spots don’t wash off.', pth(`M${cx - 196},${lv} H${cx + 196} V838 Q${cx + 196},872 ${cx + 162},872 H${cx - 162} Q${cx - 196},872 ${cx - 196},838z`, f(deep ? '#8fd0f5a0' : '#8fd0f590')) + el(cx, lv, 196, 11, f('#dff3fdc0')) + pth(`M${cx - 196},${lv} H${cx + 196}`, T('#5fa9d6', 4)), cx, 874, 400, 874 - lv + 12],
    ['cover', 'Parafilm', open ? 'lying on the bench beside the beaker' : 'stretched over the top of the beaker', 'It keeps the vapor in, so the solvent climbs evenly.', lid, open ? 1010 : cx, open ? 890 : 418, open ? 270 : 440, open ? 54 : 70],
    (!b || (inn && has('lens'))) && ['lens', 'Starting spots, up close', big ? 'four huge blobs that run into each other' : 'four tiny dots with space between them', 'They’re tiny, 2 or 3 mm wide, so they stay apart.', lens(1250, 400, 165, cx + 112, line, rc(1070, 220, 360, 360, 0, f('#fffefb')) + [0, 1, 2, 3].map(i => el(1142 + i * 72, 392, big ? 50 : 15, big ? 44 : 16, f(DOTS[i][0] + (big ? 'd8' : ''))) + tx(1142 + i * 72, 494, 34, String(i + 1), '#8d879b')).join('')), 1250, 566, 330, 330],
    b && has('uv') && ['uv', 'UV lamp', 'turned on, shining down on the plate', '', at('uvlamp', 1420, 470, 2.3), 1420, 470, 250, 150],
    !b && ['pencil', 'Pencil', 'on the bench', 'It’s the right tool to mark a plate.', `<g transform="translate(190 906) rotate(90) scale(1.9)">${I.pencil({})}</g>`, 294, 926, 214, 46]
  ].filter(Boolean); },
  faults: { deep: ['solvent', 'The solvent is too deep.', 'It covers the start line, so the spots wash off into the beaker and don’t climb. Use about 0.5 cm of solvent.', '', 'Where is the start line?'],
    ink: ['plate', 'The start line is in ink.', 'Ink dissolves in the solvent and runs up the plate with your spots. Draw the line in pencil.', '', 'What drew that line?'],
    open: ['cover+tank', 'The beaker isn’t covered.', 'Solvent dries off the plate before it can climb, so the spots don’t move right, and you breathe the vapor. Keep it covered.', '', 'Where does the vapor go?'],
    big: ['lens', 'The spots are too big.', 'They run into each other, so you can’t tell them apart. Touch the capillary tube to the plate for just an instant.', '', 'Look at the close-up.'] },
  steps: [['beaker', 'About 0.5 cm of solvent in a beaker, covered with parafilm', ['tank', 'solvent', 'cover'], 'Pour it in the fume hood. The covered beaker fills with vapor while you mark the plate.', '', 1],
    ['pencil', 'Draw the start line and marks in pencil', ['plate', 'line'], 'Press lightly, so you don’t scrape the coating. Hold the plate by its edges.', '', 1],
    ['capillary', 'Touch a tiny spot of each sample to its mark', ['spots'], 'Use a new capillary tube for each sample.', 'Draw the line first, so you know where the spots go.', 2, ['line']],
    ['hairdryer', 'Let the spots dry', ['dry'], 'Wet spots spread out. A hair dryer on low speeds it up.', 'There aren’t any spots to dry yet.', 3, ['spots']],
    ['tlcplate', 'Stand the plate in the beaker and cover it', ['in', 'lens'], 'The solvent has to stay below the line. Then leave it alone while the solvent climbs.', 'You need dry spots on the plate, and solvent in the beaker.', 4],
    ['forceps', 'Take it out near the top and mark the solvent front', ['-in', '-lens', 'front'], 'Do it about 1 cm from the top, in pencil, right away. The wet edge disappears as it dries.', 'The solvent hasn’t climbed yet.', 5],
    ['uvlamp', 'Dry the plate, then look at it under the UV lamp', ['uv', 'vis'], 'Circle each spot in pencil. For amino acids, you spray ninhydrin and warm the plate instead.', 'Run the plate first.', 6]],
  decoys: [['marker', 'Draw the start line with a marker', 'Marker ink dissolves in the solvent and runs up the plate.']] };

/* ---------- CHEM 3B: test tubes in hot water ---------- */
X.tubes = { c: '3B', name: 'Heating tubes in hot water', icon: '🌡️', gear: 'tubeclamp', draw: q => { const aim = q === 'aim', plug = q === 'plug', near = q === 'near', cx = 700, d = aim ? 1 : -1, B = X.bath.draw(q === 'dry' ? 'dry' : 'half', Object.assign(() => true, {})).filter(p => /^(plate|bath)$/.test(p[0])), mv = p => [p[0], p[1], p[2], p[3], `<g transform="translate(-160 0)">${p[4]}</g>`, p[5] - 160, p[6], p[7], p[8]];
  const tube = `<g transform="translate(${cx} 640) rotate(${d * 22})"><g transform="scale(3.6)">${pth('M-12,-116 V-14 a12,13 0 0 0 24,0 V-116', `${f('#e3f3fb90')} ${S.replace(O, GO)}`) + pth('M-10,-40 V-14 a10,11 0 0 0 20,0 V-40z', f('#f3a86ad8')) + el(0, -117, 15, 4, `${f('#f4fbff')} ${S.replace(O, GO)}`)}${plug ? pth('M-15,-136 L-10,-110 H10 L15,-136z', `${f('#8c93ad')} ${S}`) + el(0, -136, 15, 4.5, `${f('#adb4ca')} ${S}`) : ''}</g></g>`, tx1 = cx + d * 156;
  return [
    ['alc', 'Bottle of ethanol', near ? 'right next to the hot plate' : 'capped, far down the bench', 'It is capped and far from the heat.', bottle(near ? 420 : 150, Y0, 2.1, 'ethanol', '#e2f0ff'), near ? 420 : 150, Y0, 118, 190],
    mv(B[0]), (b => (b[5] = cx, b[7] = 310, b[2] = q === 'dry' ? b[2] : 'about half full of water', b[3] = 'The water is higher than the liquid in the tube.', b))(mv(B[1])),
    ['tube', 'Test tube', aim ? 'its open end is tilted toward Otti' : 'its open end is tilted away from everyone', 'It is tilted away from everyone.', tube, cx + d * 60, 634, 190, 330],
    plug && ['plug', 'Rubber stopper', 'pushed into the top of the tube', '', '', tx1 + d * 22, 262, 120, 110],
    ['hold', 'Test tube holder', 'gripping the tube near its top', 'It keeps your fingers away from the hot water.', `<g transform="translate(${tx1 - d * 20} 296) rotate(${d * 60})"><g transform="scale(2) translate(0 8)">${I.tubeclamp({})}</g></g>`, tx1 + d * 96, 330, 190, 150],
    ['otti', 'Otti', 'watching, with goggles and a lab coat on', 'Otti’s goggles and coat are on.', `<g transform="translate(1290 890) scale(4.3)">${A.critter('otter', { strap: '#5fb98c', mood: 'smile' })}</g>`, 1290, 880, 330, 500]
  ].filter(Boolean); },
  faults: { aim: ['tube', 'The tube points at someone.', 'Hot liquid can shoot out of it. Point it away from everyone, and that includes you.', '', 'If something shoots out, where does it go?'],
    plug: ['plug', 'The tube is closed with a stopper.', 'Pressure builds up as it heats, so the stopper can shoot out or the tube can break. Never heat a closed container.', '', 'Where can the vapor go?'],
    near: ['alc', 'The ethanol is too close to the heat.', 'Ethanol is very flammable. Cap it and keep it far from the hot plate.', '', 'What on this bench can burn?'],
    dry: ['bath', 'There isn’t enough water in the bath.', 'The water is lower than the liquid in the tube, so it heats slowly and unevenly, and the beaker can boil dry. Fill it about half full, and add water as it boils away.', '', 'Compare the two liquid levels.'] } };

/* ---------- CHEM 3B: vitamin C titration (the titration bench, with iodine) ---------- */
{ const T3 = X.titration, F = T3.faults, lead = t => t.replace('NaOH', 'iodine');
X.iodine = { c: '3B', name: 'Vitamin C titration', icon: '🍊', gear: 'buret', kit: 'iodine', draw: (q, has) => T3.draw(q, has).map(p => { p = p.slice(); if (p[0] === 'drops') { p[1] = 'Starch solution'; p[3] = 'The indicator is closed and out of the way.'; } [2, 3].forEach(i => p[i] = lead(p[i])); p[4] = p[4].replace(/#a9dcf7/g, '#c98a3a').replace(/#f9d7e4/g, '#fdf0cf').replace('>phth<', '>starch<'); return p; }),
  faults: { funnel: F.funnel, bubble: F.bubble, off: ['flask', F.off[1], lead(F.off[2]), '', F.off[4]] },
  steps: [['ringstand', 'Ring stand', ['stand'], 'The heavy base goes on the bench first.', '', 1],
    ['buretclamp', 'Buret clamp', ['clamp'], 'It screws onto the rod, up high.', 'It needs a rod to hold on to.', 2],
    ['buret', 'Buret, rinsed with iodine solution', ['buret'], 'Rinse with DI water, then with a little iodine. The iodine rinse goes in halogenated waste.', 'Nothing is there to hold it yet.', 3],
    ['funnel', 'Funnel, then pour in the iodine', ['funnel'], 'Close the stopcock first. Fill the buret below your eye level, to just under the 0 mark. Wear gloves, because iodine stains.', 'There’s no buret to fill yet.', 4],
    ['washbottle', 'Take out the funnel and clear the tip', ['-funnel', 'lens'], 'Let a little iodine run into a waste beaker, so there’s no bubble in the tip. Then record your first reading.', 'Fill the buret first.', 5],
    ['erlenmeyer', 'Flask of vitamin C and starch', ['flask', 'drops'], 'Put it right under the tip, on white paper. Stop when a blue-black color stays for 20 seconds.', 'Get the buret full and read it first.', 6]],
  decoys: [['beaker', 'Beaker of vitamin C and starch', 'A beaker’s wide top splashes when you swirl. Use the cone-shaped flask.']] }; }

/* setups that need a find-the-pieces round of their own (the other six are in gear.js KITS) */
P.KITS.push(
  { id: 'bath', lab: 1, name: 'a hot-water bath', need: ['hotplate', 'beaker', 'thermometer', 'utilityclamp', 'clampholder', 'ringstand'], avoid: ['bunsen', 'calorimeter', 'erlenmeyer', 'buretclamp', 'tubeclamp', 'wiregauze', 'ironring', 'evapdish', 'tuberack', 'testtube', 'washbottle', 'gradcyl'], say: 'The clamp holds the thermometer, so its bulb hangs in the water.' },
  { id: 'calorimeter', lab: 1, name: 'a coffee-cup calorimeter run', need: ['calorimeter', 'gradcyl', 'weighpaper', 'scoopula', 'anbalance'], avoid: ['thermometer', 'balance', 'weighboat', 'beaker', 'buret', 'volpipet', 'gradpipet', 'ringstand', 'stirrod', 'stirbar', 'goggles', 'gloves', 'watchglass', 'forceps', 'filterpaper', 'utilityclamp', 'clampholder'], say: 'The calorimeter comes with its thermometer. You weigh the solid and measure the water.' },
  { id: 'gas', lab: 1, name: 'collecting hydrogen over water', need: ['eudiometer', 'stopper', 'steelwool', 'beaker', 'utilityclamp', 'clampholder', 'ringstand'], avoid: ['gradcyl', 'buret', 'buretclamp', 'thermometer', 'calorimeter', 'erlenmeyer', 'washbottle', 'forceps', 'tubeclamp', 'ironring', 'gloves', 'goggles', 'filterflask', 'evapdish'], say: 'The gas collects at the top of the upside-down eudiometer. The clamp holds it in the beaker of water.' });

/* ---------- plug the pictures into the game ---------- */
const ids = Object.keys(X), forC = (i, c) => !c || !X[i].c || X[i].c.includes(c), builds = c => ids.filter(i => X[i].steps && forC(i, c)), none = Object.assign(() => true, {});
const parts = (id, fault, has) => X[id].draw(fault || '', has || none).filter(p => !has || has(p[0])).map(p => ({ key: p[0], id: 'pt~' + id + '~' + p[0] + (fault ? '~' + fault : ''), name: p[1], look: p[2], fine: p[3], svg: p[4], x: p[5], y: p[6], w: p[7], h: p[8] }));
const memo = {};
P.MORE.def = i => { if (typeof i !== 'string' || i.slice(0, 3) !== 'pt~') return null; if (memo[i]) return memo[i]; const p = i.split('~'), q = X[p[1]] && parts(p[1], p[3]).find(x => x.key === p[2]);
  return q ? memo[i] = { id: i, part: 1, name: q.name, plain: q.name, look: q.look, fact: q.fine, w: q.w, h: q.h, at: '' } : null; };
P.TYPES.fault = { icon: '🧐', label: 'What’s wrong?', can: 'spot the mistake in a lab setup' };
P.MORE.clue.fault = p => { const s = X[p[1]], F = s && s.faults[p[2]]; return F ? { id: p[1], sid: p.join('|'), ok: F[0].split('+').map(k => 'pt~' + p[1] + '~' + k + '~' + p[2]), text: (p[1] === 'ready' ? 'Is this bear ready for lab? ' : s.name + '. ') + 'One thing is wrong. Tap it.', title: F[1], say: F[2], tip: F[4] } : null; };
P.MORE.bank.fault = c => [].concat(...ids.filter(i => forC(i, c)).map(i => Object.keys(X[i].faults).map(k => 'fault|' + i + '|' + k)));
/* the items of a picture, in the same shape as a room's items */
const items = (id, fault, has) => parts(id, fault, has).map((q, n) => Object.assign(q, { n, slot: n, k: 'pic', liq: '' }));
/* n pictures from an ordered list of keys: a new setup each time while they last */
function pick(keys, n) { const out = [], seen = new Set(); [0, 1].forEach(two => keys.forEach(k => { const s = k.split('|')[1]; if (out.length < n && !out.includes(k) && (two || !seen.has(s))) { out.push(k); seen.add(s); } })); return out; }

const API = { X, ids, builds, parts, items, pick, bench };
root.PB_SETUPS = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
