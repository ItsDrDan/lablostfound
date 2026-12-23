/* Lab Lost & Found! · gear.js: the equipment, every clue, and the board builder. No DOM: tools/check.js loads this in Node.
   Sources: the CHEM 3A lab manual's Equipment List, Lab Safety Contract and lab steps (Spring 2027), the lab practical
   (labpractical EQUIP + EQUIP_MORE), the CHEM 3B OER lab manual, the CHEM 3A and CHEM 1A lab hubs, and Dr. Dan's four-container waste rule.

   Every clue has exactly one kind of right answer. Where another piece could also do the job, it is listed in `avoid`
   and the board builder never puts it in that scene. tools/check.js proves this on thousands of boards. */
(function (root) {
'use strict';
/* ---------- families (sticker book pages and lessons) ---------- */
const FAMS = [
  ['measure', '📏 Measuring volume'], ['hold', '🫙 Holding & mixing'], ['move', '💧 Moving & pouring'], ['heat', '🔥 Heating'],
  ['support', '🗜️ Holding things up'], ['weigh', '⚖️ Weighing & testing'], ['safe', '🥽 Safety gear'], ['waste', '♻️ Waste & cleanup']];

/* ---------- equipment ----------
   at: b bench · s shelf · w hangs on a wall or pegboard · f floor · L lies flat on a bench.  w,h: size in scene units.
   c: the courses that use it, such as '3B' or '1A 3A' (none = all three).  look: what it looks like, never its name (hints, screen readers).
   uses: [clue text, avoid (ids that could also be right), ok (extra right ids)] */
const G = {};
function add(id, fam, name, at, w, h, look, fact, uses, o) { G[id] = Object.assign({ id, fam, name, at, w, h, look, fact, uses: uses.map(u => typeof u === 'string' ? [u, []] : u), a: /^[aeiou]/i.test(name) ? 'an' : 'a' }, o || {}); }

/* measuring volume */
add('gradcyl', 'measure', 'Graduated cylinder', 'bs', 46, 126, 'a tall, narrow glass tube standing on a wide foot, with lines all the way up',
  'It measures the volume of a liquid fairly precisely. Read the bottom of the meniscus at eye level.',
  [['You need about 38 mL of water, measured to the nearest 0.1 mL or so. Find the quick tool for that.', ['buret', 'gradpipet']],
   ['Find what you would use to measure water volume when you find density by water displacement.', ['buret', 'beaker']],
   ['Its numbers get larger going up, and you pour out of its lip. Find it.', ['beaker', 'erlenmeyer']]]);
add('buret', 'measure', 'Buret', 'wL', 40, 190, 'a very long, thin glass tube with lines, a turning valve near the bottom and a narrow tip',
  'It delivers any measured amount through a stopcock, even one drop at a time. Its numbers start at 0 at the top and get larger going down.',
  [['You are doing a titration. Find what adds the NaOH drop by drop and tells you the exact volume you added.', ['transferpipet', 'dropbottle', 'gradpipet']],
   'Volume delivered = final reading − initial reading, and zero is at the top. Find it.',
   ['Find the piece with a stopcock you open and close.', []],
   ['Before you fill it with NaOH, rinse it with DI water, then with NaOH. Find it.', []]]);
add('volpipet', 'measure', 'Volumetric pipet', 'wL', 30, 172, 'a thin glass tube with one swollen part in the middle and a single line above it',
  'It delivers one exact volume, such as 10.00 mL. It has a single line, so it can’t measure other amounts.',
  [['Find what you would use to deliver exactly 25.00 mL of a solution in one go.', ['buret', 'gradpipet', 'gradcyl']],
   ['For a dilution, you move 10.00 mL of Solution A into a new flask. Find the tool that does it best.', ['buret', 'gradpipet', 'gradcyl']],
   ['Find the pipet that measures only one volume.', []]]);
add('gradpipet', 'measure', 'Graduated pipet', 'wL', 26, 166, 'a thin, straight glass tube with many lines and a narrow tip, but no valve',
  'It delivers different small volumes, such as 3.40 mL, using the lines along its side. You need a pipet bulb or pump to fill it.',
  [['Find the pipet you could use for 3.40 mL now and 7.25 mL next.', ['buret']],
   ['Find the pipet with many lines, so it measures many different volumes.', ['buret', 'transferpipet']]], { c: '1A' });
add('volflask', 'measure', 'Volumetric flask', 'bs', 66, 116, 'a round, pear-shaped bottom with a long thin neck and one line around the neck',
  'It holds one exact volume when you fill it to the line on its neck. Use it to make solutions of known molarity.',
  [['Find what you would use to make exactly 250.0 mL of 0.100 M NaCl.', []],
   ['Dissolve the solid, add water up to the line on the neck, stopper it and invert it 10 times. Find it.', ['gradcyl']],
   ['You are diluting a solution to exactly 50.00 mL. Find where the final mixture goes.', ['gradcyl']]]);

/* holding and mixing */
add('beaker', 'hold', 'Beaker', 'bs', 76, 84, 'a wide glass cup with straight sides, a flat bottom and a small spout',
  'It holds, mixes and heats liquids. The lines on its side are only rough guides, so don’t measure with it.',
  [['Find the wide, straight-sided glass that is handy for holding waste during a lab, but poor for measuring.', ['erlenmeyer']],
   ['You need a wide-mouth glass with a spout to boil water in on a hot plate. Find it.', ['erlenmeyer', 'roundbottom', 'evapdish']],
   ['Find the glass you would set up as an ice-water bath, wide enough to stand a test tube in.', ['erlenmeyer', 'calorimeter']]]);
add('erlenmeyer', 'hold', 'Erlenmeyer flask', 'bs', 78, 96, 'a cone-shaped flask, wide and flat at the bottom, with a narrow neck',
  'Its cone shape lets you swirl without splashing. In a titration it sits under the buret.',
  [['In a titration, find what sits under the buret so you can swirl without splashing.', ['beaker', 'filterflask', 'roundbottom']],
   ['Oxalic acid, water and 2 or 3 drops of phenolphthalein go into this before you titrate. Find it.', ['beaker', 'filterflask', 'roundbottom', 'volflask']],
   ['Find the cone-shaped flask made for swirling.', ['filterflask']]]);
add('roundbottom', 'hold', 'Round-bottom flask', 'bs', 72, 92, 'a glass ball with a short neck, sitting in a ring so it won’t roll',
  'Its round shape heats evenly, but it can’t stand on its own. It needs a clamp or a cork ring.',
  [['Find the flask that heats evenly on all sides but can’t stand up by itself.', []],
   ['Find the flask that needs a cork ring or a clamp, because its bottom is a ball.', []]], { c: '1A' });
add('testtube', 'hold', 'Test tube', 'bs', 32, 98, 'a small glass tube, open at the top and rounded at the bottom, with no lines',
  'It holds small amounts for quick reactions. When you heat one, hold it at an angle and point it away from everyone.',
  [['You want to mix about 1 mL of two solutions and watch for a precipitate. Find what to mix them in.', ['beaker', 'erlenmeyer', 'watchglass', 'cuvette', 'evapdish', 'tuberack']],
   ['When you heat this, never point its open end at anyone. Find it.', ['erlenmeyer', 'roundbottom', 'cuvette', 'volflask', 'filterflask']]]);
add('tuberack', 'hold', 'Test tube rack', 'b', 116, 74, 'a small wooden stand with a row of round holes',
  'It keeps test tubes upright and in order so you don’t mix up your samples.',
  [['You have six samples to keep upright and in order. Find what holds them.', []],
   ['Round-bottomed tubes roll away. Find what stops that.', ['beaker', 'tubeclamp']]]);
add('watchglass', 'hold', 'Watch glass', 'bs', 86, 34, 'a shallow, curved round piece of glass, like a clear saucer',
  'It covers a beaker, or holds a small solid sample while it dries.',
  [['Find the curved glass you would lay over a beaker as a cover.', []],
   ['You rinsed zinc pellets and want a clear glass dish to dry them on. Find it.', ['evapdish', 'beaker']]]);
add('evapdish', 'hold', 'Evaporating dish', 'bs', 84, 46, 'a wide, shallow white bowl with a small spout',
  'It is porcelain, so you can heat it to drive off water and leave the solid behind.',
  [['You want to boil off the water from salt water and keep the salt. Find the wide porcelain bowl for it.', ['beaker', 'crucible', 'watchglass']],
   ['Its wide, shallow shape lets a liquid evaporate quickly over heat. Find it.', ['watchglass', 'beaker', 'weighboat']]]);
add('mortar', 'hold', 'Mortar and pestle', 'bs', 86, 78, 'a thick, heavy bowl with a club-shaped grinder resting in it',
  'It grinds a solid into a fine powder, which dissolves and reacts faster.',
  [['Find what you would use to grind an antacid tablet into powder.', []],
   ['Big crystals dissolve slowly. Find what crushes them to a fine powder.', []]]);
add('calorimeter', 'hold', 'Coffee-cup calorimeter', 'b', 70, 118, 'two stacked foam cups with a lid and a thin stick poking out of the top',
  'Nested cups keep heat from escaping (in CHEM 3A, a plastic cup inside a foam cup), so the temperature change shows the heat of a reaction (q = mcΔT).',
  [['You want to measure the heat given off when a salt dissolves. Find the foam cups for it.', []],
   ['Find what keeps heat from escaping so you can use q = mcΔT.', []]], { contains: ['thermometer'], c: '1A 3A' });
add('stopper', 'hold', 'Rubber stopper', 'bs', 50, 42, 'a short, thick plug that is narrower at the bottom',
  'It seals a flask or test tube. Use glycerin when you push a thermometer or tube through one.',
  [['Find what seals a flask so you can shake it without spilling.', ['watchglass']],
   ['Put a little glycerin on the glass tube before you push it through this. Find it.', []]]);
add('stirbar', 'hold', 'Stir bar', 'bs', 58, 26, 'a small white capsule, like a big pill',
  'It is a magnet with a plastic coating. It spins in the liquid when the stirring plate under it is on.',
  [['Drop this magnet in the beaker and the plate below makes it spin. Find it.', []],
   ['Find the piece that stirs a solution for you, with no hands.', ['hotplate']]]);
add('stirrod', 'hold', 'Stirring rod', 'wL', 20, 138, 'a thin, solid glass stick with rounded ends and no lines',
  'You stir with it by hand, or pour a liquid down it so it doesn’t splash. Never stir with a thermometer.',
  [['Find what you stir with by hand, so you don’t have to risk the thermometer.', ['stirbar', 'scoopula', 'hotplate']],
   ['Pour the liquid down this glass stick so it doesn’t splash into the filter. Find it.', []]]);

/* moving and pouring */
add('transferpipet', 'move', 'Transfer pipet', 'wL', 28, 116, 'a soft plastic dropper, all one piece, with a squeezy top',
  'It moves small amounts drop by drop. It is not for measuring exact volumes.',
  [['The water is just below the line on your flask. Find the plastic dropper that adds the last few drops.', ['dropbottle', 'washbottle', 'buret']],
   ['Find the throwaway plastic dropper with its own squeezy top.', []]]);
add('pipetbulb', 'move', 'Pipet bulb', 'bs', 58, 80, 'a soft rubber ball with a short tube on the bottom',
  'It pulls liquid up into a glass pipet. Never use your mouth, and don’t let liquid get into the bulb.',
  [['Never pipet by mouth! Find what pulls the liquid up instead.', ['transferpipet']],
   ['A volumetric pipet can’t fill itself. Find its helper.', []]]);
add('funnel', 'move', 'Stem funnel', 'w', 74, 96, 'a glass cone that narrows to a long, thin tube',
  'It guides liquid into a narrow opening. With folded filter paper in it, it does gravity filtration.',
  [['You are pouring NaOH into the narrow top of a buret. Find what stops it from spilling.', ['buchner']],
   ['You want to filter a precipitate using only gravity and folded filter paper. Find what holds the paper.', []]]);
add('buchner', 'move', 'Büchner funnel', 'w', 82, 92, 'a white cup with a flat floor full of small holes and a short stem below',
  'Filter paper lies flat over its small holes. A vacuum pulls the liquid through quickly.',
  [['You are doing a vacuum filtration. Find the porcelain piece the filter paper lies flat in.', []],
   ['Find the funnel with a flat floor full of small holes.', []]]);
add('filterflask', 'move', 'Filter flask', 'bs', 92, 100, 'a thick cone-shaped flask with a little side arm near the top',
  'Its side arm connects to the vacuum hose. It catches the liquid (the filtrate) in a vacuum filtration.',
  [['Find the thick-walled flask with a side arm for a vacuum hose.', []],
   ['In a vacuum filtration, find what catches the liquid that comes through.', []]]);
add('filterpaper', 'move', 'Filter paper', 'bs', 72, 36, 'a stack of thin white paper circles',
  'It lets the liquid through and traps the solid (the precipitate).',
  [['Find what traps the solid while the liquid passes through.', ['funnel', 'buchner']],
   ['Fold this circle into a cone and set it in a funnel. Find it.', []]]);
add('washbottle', 'move', 'Wash bottle', 'bs', 64, 112, 'a soft squeeze bottle with a bent tube coming out of the top',
  'It squirts a thin stream of DI water to rinse glassware or wash every last bit of solid into a flask.',
  [['A half drop is hanging from the buret tip. Find what rinses it into the flask with DI water.', ['transferpipet']],
   ['Squeeze it and it squirts deionized (DI) water. Find it.', ['transferpipet']]]);
add('dropbottle', 'move', 'Dropper bottle', 'bs', 46, 78, 'a small brown bottle with a rubber squeeze top',
  'It stores a liquid you use by the drop, such as the indicator phenolphthalein. Brown glass keeps light out.',
  [['Your titration needs 2 or 3 drops of phenolphthalein. Find where the indicator is kept.', ['transferpipet']],
   ['Find the small bottle that stores a liquid and has its own dropper.', []]]);
add('scoopula', 'move', 'Scoopula', 'wL', 28, 126, 'a long metal strip, curved like a gutter, with a pointed end',
  'It scoops solid chemicals. Never put extra solid back in the bottle.',
  [['Find what you would use to scoop solid NaCl out of its bottle.', ['forceps']],
   ['Never use your fingers to pick up a powder. Find the tool for it.', ['weighboat']]]);
add('forceps', 'move', 'Forceps', 'wL', 34, 112, 'two thin metal arms joined at one end, like big tweezers',
  'They pick up small solids, such as zinc pellets or magnesium ribbon, without touching them.',
  [['Find what picks one zinc pellet out of the waste beaker.', ['scoopula', 'tongs', 'tubeclamp']],
   ['Find the big tweezers.', ['tongs']]]);

/* heating */
add('bunsen', 'heat', 'Bunsen burner', 'b', 64, 112, 'a metal tube standing on a round base, with a rubber hose on the side',
  'It burns gas for strong heating. Open the air collar for a hot blue flame. Never use it near flammable liquids.',
  [['You need to heat a crucible until it glows red. Find the heat source.', ['hotplate']],
   ['Turn the collar to let in more air and get a hot blue flame. Find it.', []]], { c: '1A 3A' });
add('striker', 'heat', 'Striker', 'wL', 54, 104, 'a bent wire handle with a small metal cup on the end',
  'It scrapes a flint to make a spark that lights a Bunsen burner.',
  [['Find what makes the spark to light a Bunsen burner.', []],
   ['Squeeze it and flint scrapes steel. Find it.', []]], { c: '1A 3A' });
add('hotplate', 'heat', 'Hot plate', 'b', 104, 66, 'a flat white square top on a box with two dials',
  'It heats with no flame. Its hot top can still light flammable vapor, so keep bottles away from it. It stays hot after you turn it off.',
  [['You need to warm a flammable liquid. Find the heat source with no open flame.', []],
   ['One knob heats and one knob spins a magnet. Find it.', []]]);
add('crucible', 'heat', 'Crucible and lid', 'bs', 64, 62, 'a small white cup with a lid that has a tiny knob',
  'It is porcelain, so it survives red-hot heat. Weigh it cool, because fingerprints and warm air change the reading.',
  [['You are burning magnesium to make magnesium oxide. Find what holds the magnesium.', ['evapdish']],
   ['Find the small porcelain cup that can be heated until it glows.', ['evapdish', 'mortar']]], { c: '1A 3A' });
add('tongs', 'heat', 'Crucible tongs', 'wL', 58, 128, 'metal scissor handles with bent, pointed tips',
  'They pick up a hot crucible or its lid. They also keep finger oils off, so the mass stays right.',
  [['Your crucible is hot. Find what you pick it up with.', ['gloves', 'forceps']],
   ['Fingerprints add mass to a crucible. Find the metal tool that moves it without fingers.', ['gloves', 'forceps', 'beakertongs']]]);
add('beakertongs', 'heat', 'Beaker tongs', 'wL', 68, 124, 'metal scissor handles with wide, curved, rubber-coated ends',
  'Their wide, rubber-coated jaws hug the outside of a hot beaker.',
  [['A 250-mL beaker of hot water has to come off the hot plate. Find the tongs with wide, coated jaws.', []],
   ['Find the tongs that hug a round beaker.', []]]);
add('tubeclamp', 'heat', 'Test tube holder', 'wL', 42, 122, 'a springy wire handle that squeezes open, with a small round grip on the end',
  'It holds one hot test tube. Squeeze it to open it.',
  [['You are heating KClO₃ in a test tube over a burner. Find what you hold the tube with.', ['utilityclamp', 'tongs', 'beakertongs']],
   ['Find the wire holder that grips a single hot test tube.', ['utilityclamp']]]);
add('claytriangle', 'heat', 'Clay triangle', 'wbs', 82, 74, 'three clay tubes on twisted wire, making a triangle',
  'It sits on an iron ring and holds a crucible right in the flame.',
  [['The crucible would fall through the iron ring. Find what holds it over the flame.', ['wiregauze']],
   ['Find the three clay tubes that cradle a crucible.', []]], { c: '1A 3A' });
add('wiregauze', 'heat', 'Wire gauze', 'wbs', 84, 72, 'a square of metal mesh with a white circle in the middle',
  'It spreads heat evenly under a beaker. It is also a safe place to set a hot crucible.',
  [['A beaker is going on an iron ring over a burner. Find what goes under it to spread the heat.', ['claytriangle', 'hotplate']],
   ['Never set a hot crucible on paper or the counter. Find the mesh it can cool on.', ['claytriangle', 'hotplate']]]);

/* holding things up */
add('ringstand', 'support', 'Ring stand', 'b', 96, 176, 'a tall metal pole on a heavy flat base',
  'Clamps and rings attach to its rod. Keep your setup over the base so it doesn’t tip.',
  [['Find the tall pole everything else clamps onto.', []],
   ['Your buret clamp needs something to grip. Find it.', []]]);
add('ironring', 'support', 'Iron ring', 'w', 86, 58, 'a metal circle on a short arm with a screw',
  'It attaches to a ring stand and holds a wire gauze, a clay triangle or a funnel.',
  [['Find the metal circle that screws onto a ring stand and holds a clay triangle.', []],
   ['Your wire gauze needs to sit above the burner. Find the round support that holds it.', []]]);
add('buretclamp', 'support', 'Buret clamp', 'w', 104, 60, 'a butterfly-shaped clamp with a jaw on each side',
  'It holds one or two burets straight up on a ring stand.',
  [['Find what holds a buret straight up on a ring stand.', ['utilityclamp']],
   ['Find the butterfly-shaped clamp that can hold two tubes side by side.', []]]);
add('utilityclamp', 'support', 'Utility clamp', 'wbs', 95, 46, 'a long rod with rubber-tipped fingers that close with a screw',
  'Its fingers close around a flask neck or test tube. A clamp holder attaches it to the ring stand.',
  [['Find the long-armed clamp that grips the neck of a flask.', ['buretclamp', 'tubeclamp']],
   ['Find the clamp with fingers that you tighten with a screw.', ['buretclamp']]]);
add('clampholder', 'support', 'Clamp holder', 'wbs', 60, 60, 'a small metal block with two notches and two screws',
  'It joins a clamp’s rod to the ring stand’s rod, at a right angle.',
  [['Your utility clamp has a bare rod. Find what joins it to the ring stand.', []],
   ['Find the small block with two screws that joins two rods.', []]]);

/* weighing and testing */
add('balance', 'weigh', 'Top-loading balance', 'b', 104, 66, 'a flat box with a round metal pan on top and a number display',
  'It weighs to 0.01 g or so, quickly. Tare it with the weigh boat on, then add your solid.',
  [['You need about 5.00 g of NaCl, to the nearest 0.01 g. Find the quick balance for that.', ['anbalance']]]);
add('anbalance', 'weigh', 'Analytical balance', 'b', 104, 112, 'a glass box with doors around a small pan, on a base with a number display',
  'It reads to 0.0001 g. The glass doors block air currents, so close them before you read it.',
  [['You need a mass to the nearest 0.0001 g. Find the right balance.', []],
   ['Close its glass doors so moving air doesn’t change the reading. Find it.', []]]);
add('weighboat', 'weigh', 'Weigh boat', 'bs', 72, 32, 'a small, shallow plastic tray with four corners',
  'It holds a solid on the balance so chemicals never touch the pan. Tare it first.',
  [['Never put a chemical right on the balance pan. Find the small plastic tray for it.', ['watchglass', 'beaker']],
   ['Set it on the balance, press tare, then add your solid. Find the plastic tray.', ['watchglass', 'beaker']]]);
add('thermometer', 'weigh', 'Thermometer', 'wL', 26, 140, 'a thin glass stick with lines, a bulb at the bottom and a red line inside',
  'It measures temperature. With marks every 1 °C, estimate one more digit, such as 23.4 °C. Don’t stir with it.',
  [['Find what tells you when the water reaches 100 °C.', ['calorimeter', 'hotplate']],
   ['You need ΔT for a calorimetry calculation. Find what you read it from.', ['calorimeter']]]);
add('phpaper', 'weigh', 'pH paper', 'bs', 58, 64, 'a small tub of paper strips with a rainbow color chart',
  'Touch a drop of the solution to it with a stirring rod, then match the color to the chart.',
  [['Find the quick way to check whether a solution is acidic or basic.', ['dropbottle']],
   ['Put a drop on a strip and match its color to a chart. Find it.', []]]);
add('cuvette', 'weigh', 'Cuvette', 'bs', 38, 66, 'a small, square, clear tube with flat sides',
  'It holds a sample in a spectrophotometer. Wipe its clear sides, because fingerprints absorb light.',
  [['You are measuring how much light a blue solution absorbs. Find what holds the sample.', ['testtube']],
   ['Find the small square tube whose clear sides must be free of fingerprints.', []]], { c: '1A' });

/* safety gear */
add('goggles', 'safe', 'Splash goggles', 'wbs', 88, 48, 'clear eye covers that seal to the face, with a stretchy strap',
  'Wear them the whole time anyone is doing an experiment, even while you clean up.',
  [['Find what you put on before anything else, and keep on until your instructor says so, to protect your eyes.', ['eyewash']],
   ['A tube could splash. Find what protects your eyes.', ['fumehood', 'eyewash']]]);
add('gloves', 'safe', 'Gloves', 'wbs', 70, 76, 'a pair of thin blue hands',
  'They protect your skin from chemicals and keep finger oils off a crucible. Thin gloves don’t protect you from heat.',
  [['Find what protects your hands from a chemical that harms skin.', ['tongs', 'forceps']],
   ['Find what you take off before touching your phone, your face or a door handle.', ['goggles', 'labcoat']]]);
add('labcoat', 'safe', 'Lab coat', 'w', 104, 142, 'a long white jacket with pockets',
  'It protects your skin and clothes from spills. If it gets soaked, take it off right away.',
  [['Find what protects your arms and clothes from a spill.', ['gloves']],
   ['The safety contract says you wear this at all times during an experiment, over your clothes. Find it.', ['goggles', 'gloves']]]);
add('eyewash', 'safe', 'Eyewash station', 'f', 92, 134, 'a green bowl on a post with two little water spouts',
  'Flush your eyes for at least 15 minutes, hold your eyelids open, and have someone tell your instructor. Get medical care if you need it.',
  [['Acid splashed in your lab partner’s eye! Find where to take them.', ['shower']],
   ['Find where you flush your eyes for at least 15 minutes.', ['shower']]]);
add('shower', 'safe', 'Safety shower', 'f', 96, 206, 'a tall pole with a big water head at the top and a triangle pull handle',
  'Pull the handle, take off wet clothing and rinse for at least 15 minutes. Have someone tell your instructor.',
  [['A lot of acid spilled down someone’s arms and shirt. Find where they should go right away.', ['eyewash']],
   ['Pull the triangle handle and water pours down. Find it.', []]]);
add('extinguisher', 'safe', 'Fire extinguisher', 'wf', 56, 108, 'a red metal can with a handle, a gauge and a short black hose',
  'PASS: Pull the pin, Aim at the base of the fire, Squeeze, Sweep. If the fire is too big, get everyone out.',
  [['Paper on the bench is on fire, and it is too big to cover with a beaker. Find what puts it out.', ['fireblanket', 'shower']],
   ['Pull, Aim, Squeeze, Sweep. Find it.', []]]);
add('fireblanket', 'safe', 'Fire blanket', 'w', 78, 92, 'a red wall box with cloth folded inside and two pull straps',
  'It smothers a fire by keeping oxygen out. If your clothes catch fire: stop, drop and roll.',
  [['Find the cloth that smothers a fire by keeping oxygen away.', []],
   ['Pull the straps down and a heavy cloth drops out of the box. Find it.', []]]);
add('firstaid', 'safe', 'First aid kit', 'wbs', 82, 66, 'a white case with a green cross',
  'It has bandages for small cuts. Report every injury to your instructor, even a small one.',
  [['Someone has a small cut. After telling the instructor, find where the bandages are.', []],
   ['Find the case that has bandages.', []]]);
add('sds', 'safe', 'SDS binder', 'bs', 60, 80, 'a thick yellow binder with a warning diamond on the front',
  'A Safety Data Sheet lists each chemical’s hazards (Section 2) and first aid (Section 4). Read it before lab.',
  [['Find where you look up a chemical’s hazards and first aid before lab.', ['firstaid']],
   ['Section 2 lists the hazards and Section 4 lists first aid. Find it.', ['firstaid']]]);
add('fumehood', 'safe', 'Fume hood', 'h', 176, 236, 'a big cabinet with a sliding glass window and a fan on top',
  'It pulls harmful vapors away from you. Keep the sash (window) at the marked line.',
  [['You are using concentrated ammonia, and the vapor is harmful. Find where to work.', []],
   ['Keep its glass sash at the marked line. Find it.', []],
   ['Your reaction gives off a toxic gas. Find the safest place to run it.', []]]);

/* waste and cleanup: Dr. Dan's four containers + broken glass */
add('wAq', 'waste', 'Aqueous waste', 'fb', 74, 104, 'a white jug with a blue label and a water drop on it',
  'It takes chemicals dissolved in water: acids, bases and salts, including dissolved metals like Ag⁺ and Cu²⁺.', []);
add('wHal', 'waste', 'Halogenated waste', 'fb', 74, 104, 'a white jug with a green label and a diamond on it',
  'It takes organic compounds that contain a halogen, like CH₂Cl₂, plus Br₂ and I₂ solutions. NaCl and HCl don’t count.', [], { c: '1A 3B' });
add('wNon', 'waste', 'Non-halogenated organic waste', 'fb', 74, 104, 'a white jug with an orange label and a hexagon on it',
  'It takes organic liquids with no halogen, like acetone, ethanol and hexane.', [], { c: '1A 3B' });
add('wSol', 'waste', 'Solid waste', 'fb', 82, 88, 'a wide tub with a purple label and three little rocks on it',
  'It takes solids, including precipitates and used filter paper.', []);
add('glassbox', 'waste', 'Broken glass box', 'fb', 86, 106, 'a tall cardboard box with a slot on top and a jagged symbol on it',
  'It keeps sharp pieces out of the regular trash, so no one gets cut. Never pick up broken glass with bare hands.',
  [['A beaker broke. Find where the swept-up pieces go.', ['dustpan']],
   ['Never put sharp glass in the regular trash. Find where it goes.', ['dustpan']]]);
add('dustpan', 'waste', 'Dustpan and brush', 'fLb', 98, 60, 'a flat scoop with a handle and a small brush',
  'It picks up broken glass so your hands never touch it. Dry spilled solids can be swept up too.',
  [['Glass is on the floor. Never use your bare hands. Find what picks it up.', ['gloves', 'forceps', 'glassbox', 'tongs']],
   ['Find what you sweep up broken glass with.', ['glassbox']]]);
add('tubebrush', 'waste', 'Test tube brush', 'wL', 32, 132, 'a long twisted wire with a ring at one end and stiff bristles at the other',
  'It scrubs the inside of test tubes. Push gently, because the wire end can poke through the bottom.',
  [['Find what scrubs the inside of a narrow tube.', []],
   ['Your test tubes have dried gunk at the bottom. Find what cleans them.', ['washbottle']]]);

/* CHEM 3B only (the OER lab manual): chromatography, spot tests and biochemistry.
   contains: keep this piece out of a room where one of these is the answer, because it holds one or does the same job */
const B = { c: '3B' };
add('tlcplate', 'weigh', 'TLC plate', 'bs', 52, 86, 'a small white card with a thin pencil line near the bottom and a few colored spots',
  'It separates a mixture. The liquid climbs the plate and carries each spot up a different distance. Hold it by its edges.',
  [['You want to see which pain relievers are in a tablet. Find what you put the spots on.', ['filterpaper', 'spotplate', 'phpaper']],
   ['Never touch its white coating, because your fingers leave marks. Find it.', []]], B);
add('tlctank', 'hold', 'Developing chamber', 'bs', 84, 104, 'a covered glass with a white card standing in a little liquid',
  'It is a covered beaker with about 0.5 cm of solvent. The cover keeps the air inside full of vapor, so the plate runs evenly.',
  [['Find where your TLC plate stands while the solvent climbs.', ['tlcplate']],
   ['Keep its solvent below the pencil line, and don’t move it until it’s done. Find it.', ['tlcplate']]], { c: '3B', contains: ['beaker', 'tlcplate'] });
add('capillary', 'move', 'Capillary tubes', 'bs', 46, 90, 'a little jar full of glass tubes as thin as needles',
  'Each one puts a tiny spot on a TLC plate. Use a new one for each sample. They snap easily, so they go in the broken glass box.',
  [['Your spots should be only 2 or 3 mm wide. Find what makes them.', ['transferpipet']],
   ['Find the thinnest glass in the room. Use a fresh one for every sample.', []]], B);
add('uvlamp', 'weigh', 'UV lamp', 'b', 108, 66, 'a dark box with a handle on top and a purple glow underneath',
  'It makes hidden spots show up as dark marks on a TLC plate. Never look into it, and keep your skin out of the light.',
  [['Your dry silica plate looks blank. Find what makes the spots show up.', ['ninspray', 'hairdryer']],
   ['Look at the plate, never at this. Find it.', []]], B);
add('spotplate', 'hold', 'Spot plate', 'bs', 92, 39, 'a thick white slab with two rows of small round dips',
  'It holds many tiny tests side by side, a few drops in each well. It’s handy for iodine tests.',
  [['You need to test six samples with 1 drop of iodine each. Find where to do it.', ['testtube', 'tuberack', 'watchglass']],
   ['Each well holds just a few drops. Find it.', []]], B);
add('hairdryer', 'heat', 'Hair dryer', 'b', 92, 86, 'a pink thing with a wide nozzle, a handle and a cord',
  'It dries spots and warms a TLC plate so the ninhydrin color shows. Use the low setting, away from the solvent and the spray bottle.',
  [['You sprayed your plate with ninhydrin. Find what warms it until purple spots show up.', ['hotplate', 'uvlamp']],
   ['Find what blows warm air to dry your spots.', []]], B);
add('fermtube', 'hold', 'Fermentation tube', 'bs', 74, 108, 'a bent glass tube with one tall closed arm and one open bulb, on a foot',
  'Its closed arm traps the CO₂ gas that yeast makes from a sugar. Fill the closed arm all the way, with no air bubbles.',
  [['Yeast is eating glucose and making CO₂. Find what traps the gas so you can see it.', []],
   ['Tilt it until its closed arm is full, with no bubbles. Find it.', []]], B);
add('ninspray', 'move', 'Ninhydrin spray', 'bs', 56, 108, 'a bottle with a trigger on top, a label and a purple splash on it',
  'It turns amino acids purple. Spray it lightly in the fume hood, with gloves on, because it turns skin purple too.',
  [['Your amino acid spots have no color. Find what turns them purple.', ['uvlamp']],
   ['Use this only in the hood, and never without gloves. It stains skin for days. Find it.', []]], B);
add('cheesecloth', 'move', 'Cheesecloth', 'bs', 82, 46, 'a soft, folded white cloth with big square holes in its weave',
  'It strains out big, soft pieces, such as strawberry pulp or egg. Filter paper would clog.',
  [['Your strawberry is mashed. Find what holds back the pulp and lets the juice through.', ['filterpaper', 'funnel', 'buchner']],
   ['Two layers of this go in a funnel to strain out pulp. Find it.', ['filterpaper']]], B);
add('icebath', 'heat', 'Ice bath', 'bs', 88, 88, 'a wide glass full of water and floating blue cubes',
  'It cools things fast, to about 0 °C. Cooling makes more crystals form.',
  [['Your aspirin is still dissolved at room temperature. Find what cools it so crystals form.', []],
   ['You need an enzyme to be at about 0 °C. Find where the tube goes.', ['thermometer']]], { c: '3B', contains: ['beaker'] });
['testtube', 'tuberack'].forEach(i => G[i].uses.forEach(u => u[1].push('spotplate', 'fermtube')));
G.filterpaper.uses.forEach(u => u[1].push('cheesecloth'));
G.dropbottle.uses[1][1].push('ninspray');

/* ---------- look-alikes: [a, b, how they differ, clue for a, clue for b] ---------- */
const PAIRS = [
  ['gradcyl', 'buret', 'A graduated cylinder stands on a foot and you pour from it. A buret has a stopcock and its numbers get larger going down.',
    'Both are tall tubes with lines. Find the one that stands on its own foot.', 'Both are tall tubes with lines. Find the one with zero at the top and a stopcock at the bottom.'],
  ['volflask', 'erlenmeyer', 'A volumetric flask has a long, thin neck with one exact line. An Erlenmeyer flask is a cone for swirling, and its marks are rough.',
    'Don’t mix up the flasks. Find the one that holds one exact volume.', 'Don’t mix up the flasks. Find the one for swirling, not for exact volumes.', ['filterflask', 'roundbottom', 'beaker']],
  ['beaker', 'crucible', 'A beaker is glass, for liquids. A crucible is a small porcelain cup with a lid, for red-hot heating.',
    'Don’t mix up the lab cups. Find the one for mixing liquids, not for red-hot heating.', 'Don’t mix up the lab cups. Find the one that can be heated red-hot over a burner.', ['evapdish', 'mortar', 'erlenmeyer']],
  ['buchner', 'funnel', 'A Büchner funnel has a flat floor with small holes, for vacuum filtration. A stem funnel is an open cone, for gravity.',
    'Don’t mix up the funnels. Find the one used with a vacuum.', 'Don’t mix up the funnels. Find the one that works with only gravity.'],
  ['volpipet', 'gradpipet', 'A volumetric pipet has a bulge and one line, so one volume. A graduated pipet has many lines, so many volumes.',
    'Don’t mix up the glass pipets. Find the one that delivers just one exact volume.', 'Don’t mix up the glass pipets. Find the one that can deliver many different volumes.', ['transferpipet']],
  ['volpipet', 'transferpipet', 'A volumetric pipet is glass and exact. A transfer pipet is soft plastic, for drops, not for exact volumes.',
    'Don’t mix up the pipets. Find the exact one.', 'Don’t mix up the pipets. Find the one for adding a few drops when the exact volume doesn’t matter.', ['gradpipet']],
  ['buret', 'gradpipet', 'A buret has a stopcock that controls the flow. A graduated pipet has no valve, so you use a pipet bulb or pump.',
    'Don’t mix up the long tubes with many lines. Find the one with a valve.', 'Don’t mix up the long tubes with many lines. Find the one that needs a bulb or pump.', ['volpipet']],
  ['gradcyl', 'beaker', 'A graduated cylinder is for measuring volume. A beaker’s lines are only rough guides.',
    'Both hold liquid and have lines. Find the better one for measuring 42.5 mL.', 'Both hold liquid and have lines. Find the one whose lines are only rough guides.', ['erlenmeyer', 'buret', 'gradpipet']],
  ['volflask', 'gradcyl', 'A volumetric flask makes one exact volume. A graduated cylinder measures many volumes, less exactly.',
    'Find the better one for making exactly 100.0 mL of a standard solution.', 'Find the one that can measure 23.5 mL and then 61.0 mL.', ['buret', 'gradpipet']],
  ['erlenmeyer', 'filterflask', 'A filter flask has thick walls and a side arm for a vacuum hose. An Erlenmeyer flask has no side arm.',
    'Don’t mix up the cone-shaped flasks. Find the one for a titration.', 'Don’t mix up the cone-shaped flasks. Find the one made for a vacuum.', ['roundbottom', 'beaker']],
  ['erlenmeyer', 'roundbottom', 'An Erlenmeyer flask has a flat bottom and stands up. A round-bottom flask needs a ring or a clamp.',
    'Don’t mix up the flasks. Find the one that stands on the bench by itself.', 'Don’t mix up the flasks. Find the one that would roll over without a ring.', ['volflask', 'filterflask']],
  ['volflask', 'roundbottom', 'A volumetric flask has a long neck with an exact line. A round-bottom flask has no line and is made for heating.',
    'Don’t mix up the round flasks. Find the one with an exact fill line.', 'Don’t mix up the round flasks. Find the one made for even heating.', ['erlenmeyer']],
  ['beaker', 'erlenmeyer', 'A beaker has straight sides and a wide mouth. An Erlenmeyer flask narrows at the top, so it doesn’t splash when you swirl.',
    'Find the one with straight sides and a pouring spout.', 'Find the one you can swirl without splashing.', ['filterflask', 'roundbottom', 'volflask', 'gradcyl', 'evapdish', 'mortar']],
  ['evapdish', 'watchglass', 'An evaporating dish is a porcelain bowl you can heat. A watch glass is a clear, nearly flat cover.',
    'Don’t mix up the shallow dishes. Find the porcelain one that boils off water.', 'Don’t mix up the shallow dishes. Find the clear one that covers a beaker.', ['weighboat']],
  ['weighboat', 'watchglass', 'A weigh boat is a light plastic tray for the balance. A watch glass is curved glass that can also cover a beaker.',
    'Don’t mix up the small dishes. Find the plastic one.', 'Don’t mix up the small dishes. Find the glass one.', ['evapdish']],
  ['evapdish', 'crucible', 'An evaporating dish is wide and shallow, for driving off a liquid. A crucible is a small deep cup with a lid, for very strong heating.',
    'Don’t mix up the porcelain pieces. Find the wide, shallow one for driving off water.', 'Don’t mix up the porcelain pieces. Find the one with a lid, for red-hot heating.', ['mortar', 'watchglass']],
  ['mortar', 'evapdish', 'A mortar is a thick, heavy bowl for grinding. An evaporating dish is thin, for heating a liquid.',
    'Don’t mix up the bowls. Find the one for grinding.', 'Don’t mix up the bowls. Find the thin one for heating.', ['crucible']],
  ['tongs', 'beakertongs', 'Crucible tongs have bent, pointed tips. Beaker tongs have wide, rubber-coated jaws.',
    'Don’t mix up the tongs. Find the pair for a hot crucible.', 'Don’t mix up the tongs. Find the pair for a hot beaker.'],
  ['tongs', 'forceps', 'Tongs cross like scissors and handle hot crucibles. Forceps are big tweezers for tiny pieces.',
    'Don’t mix up the gripping tools. Find the one for a hot crucible lid.', 'Don’t mix up the gripping tools. Find the one for a tiny zinc pellet.', ['beakertongs', 'tubeclamp', 'gloves']],
  ['tubeclamp', 'tongs', 'A test tube holder grips one test tube and springs shut. Crucible tongs have bent tips for a crucible.',
    'Don’t mix up the metal grippers. Find the one for a hot test tube.', 'Don’t mix up the metal grippers. Find the one for a hot crucible.', ['beakertongs', 'forceps', 'utilityclamp', 'gloves']],
  ['buretclamp', 'utilityclamp', 'A buret clamp looks like a butterfly and holds burets. A utility clamp has fingers on a long rod, for flasks and tubes.',
    'Don’t mix up the clamps. Find the one made for burets.', 'Don’t mix up the clamps. Find the one with fingers for a flask neck.', ['tubeclamp']],
  ['clampholder', 'utilityclamp', 'A clamp holder only joins two rods. A utility clamp has fingers that hold the glassware.',
    'Find the piece that joins two rods and never touches the glassware.', 'Find the piece whose fingers hold the glassware.', ['buretclamp', 'ironring', 'tubeclamp']],
  ['claytriangle', 'wiregauze', 'A clay triangle holds a crucible in the flame. Wire gauze is flat mesh that goes under a beaker.',
    'Both sit on an iron ring. Find the one for a crucible.', 'Both sit on an iron ring. Find the one for a beaker.'],
  ['bunsen', 'hotplate', 'A Bunsen burner has an open flame and gets hotter. A hot plate has no flame, so it’s safer for warming a flammable liquid in a water bath.',
    'Don’t mix up the heat sources. Find the one for red-hot heating.', 'Don’t mix up the heat sources. Find the one for warming a flammable liquid in a water bath.'],
  ['balance', 'anbalance', 'A top-loading balance is quick and reads to about 0.01 g. An analytical balance has glass doors and reads to 0.0001 g.',
    'Don’t mix up the balances. Find the open one for a quick mass to 0.01 g.', 'Don’t mix up the balances. Find the one that reads to 0.0001 g.'],
  ['balance', 'hotplate', 'A balance has a pan and a number display. A hot plate has a flat square top and dials.',
    'Don’t mix up the flat-topped boxes. Find the one that measures mass.', 'Don’t mix up the flat-topped boxes. Find the one that could burn you.', ['anbalance', 'bunsen']],
  ['thermometer', 'stirrod', 'A thermometer has a bulb, a red line and marks. A stirring rod is plain glass, and it is the one you stir with.',
    'Don’t mix up the thin glass sticks. Find the one you must never stir with.', 'Don’t mix up the thin glass sticks. Find the one you do stir with.', ['calorimeter', 'stirbar']],
  ['testtube', 'cuvette', 'A test tube is round, for small reactions. A cuvette is square with clear flat sides, for a spectrophotometer.',
    'Don’t mix up the small tubes. Find the one for heating and mixing.', 'Don’t mix up the small tubes. Find the one that goes in a spectrophotometer.'],
  ['transferpipet', 'dropbottle', 'A transfer pipet is an empty plastic dropper. A dropper bottle stores a liquid and has its own dropper.',
    'Don’t mix up the droppers. Find the one that stores nothing.', 'Don’t mix up the droppers. Find the one that stores the liquid too.', ['pipetbulb']],
  ['washbottle', 'dropbottle', 'A wash bottle squirts DI water. A dropper bottle gives single drops of an indicator or reagent.',
    'Don’t mix up the bottles. Find the one for rinsing glassware.', 'Don’t mix up the bottles. Find the one for adding 2 drops of indicator.', ['transferpipet']],
  ['eyewash', 'shower', 'The eyewash is for eyes. The safety shower is for a big spill on your body.',
    'Don’t mix up the water stations. Find the one for a splash in the eyes.', 'Don’t mix up the water stations. Find the one for a big spill on the body.'],
  ['extinguisher', 'fireblanket', 'An extinguisher sprays a fire from a few feet away. A fire blanket is a cloth that covers and smothers it.',
    'Don’t mix up the fire tools. Find the one with a pin and a hose.', 'Don’t mix up the fire tools. Find the one that covers the fire.'],
  ['scoopula', 'forceps', 'A scoopula scoops powders. Forceps pinch one small piece at a time.',
    'Don’t mix up the metal hand tools. Find the one for powder.', 'Don’t mix up the metal hand tools. Find the one that pinches one small piece.', ['tongs', 'tubeclamp', 'weighboat']],
  ['stirbar', 'stirrod', 'A stir bar is a magnet that a stirring plate spins. A stirring rod is glass, and you move it by hand.',
    'Don’t mix up the things that stir. Find the one that is a magnet.', 'Don’t mix up the things that stir. Find the one you use by hand.', ['thermometer', 'hotplate']],
  ['glassbox', 'wSol', 'Broken glass goes in its own box, because it cuts. Solid waste is for solid chemicals.',
    'A cracked test tube, empty and clean. Find where it goes.', 'Dried CuCO₃ on used filter paper. Find where it goes.'],
  ['capillary', 'transferpipet', 'A capillary tube leaves a tiny spot, 2 or 3 mm wide. A transfer pipet drops whole drops.',
    'Both move tiny amounts of liquid. Find the one for spotting a TLC plate.', 'Both move tiny amounts of liquid. Find the plastic one you squeeze to add drops.', ['dropbottle', 'washbottle', 'buret']],
  ['cheesecloth', 'filterpaper', 'Cheesecloth has big holes, for soft pulp. Filter paper traps even fine crystals.',
    'Don’t mix up the filters. Find the one for strawberry pulp.', 'Don’t mix up the filters. Find the one that catches fine crystals.', ['funnel', 'buchner']],
  ['ninspray', 'washbottle', 'The ninhydrin spray makes a fine mist that turns amino acids purple. A wash bottle squirts DI water.',
    'Don’t mix up the squeeze and spray bottles. Find the one that needs a fume hood.', 'Don’t mix up the squeeze and spray bottles. Find the one that holds only DI water.', ['dropbottle']],
  ['fermtube', 'testtube', 'A fermentation tube has a tall closed arm that traps gas. In a test tube, the gas just floats away.',
    'Both are glass tubes for small tests. Find the one that traps gas.', 'Both are glass tubes for small tests. Find the one you can heat in a boiling water bath.', ['spotplate', 'tuberack']],
  ['spotplate', 'tuberack', 'A spot plate has wells, and each test is just a few drops. A rack only holds the tubes.',
    'Both keep many samples in order. Find the one the drops go right into.', 'Both keep many samples in order. Find the one that holds tubes.', ['testtube']],
  ['uvlamp', 'hairdryer', 'A UV lamp shows hidden spots with light. A hair dryer dries or warms the plate.',
    'Both plug in, and both help you read a TLC plate. Find the one that could hurt your eyes.', 'Both plug in, and both help you read a TLC plate. Find the one that blows warm air.', ['hotplate']]
];

/* ---------- setups: find every piece ---------- */
const KITS = [
  { id: 'titration', c: '1A 3A', name: 'a titration', need: ['buret', 'buretclamp', 'ringstand', 'erlenmeyer', 'dropbottle'], avoid: ['beaker', 'funnel', 'washbottle', 'volpipet', 'gradpipet', 'pipetbulb', 'transferpipet', 'stirbar', 'hotplate', 'utilityclamp', 'clampholder', 'gradcyl', 'volflask', 'filterflask', 'roundbottom', 'phpaper', 'anbalance', 'balance', 'weighboat', 'wAq'],
    say: 'The buret clamp holds the buret on the ring stand. The acid and 2 drops of indicator go in the Erlenmeyer flask below.' },
  { id: 'crucible', name: 'heating a crucible red-hot', need: ['bunsen', 'striker', 'ringstand', 'ironring', 'claytriangle', 'crucible'], avoid: ['tongs', 'wiregauze', 'hotplate', 'evapdish', 'beakertongs', 'anbalance', 'balance', 'utilityclamp', 'clampholder', 'gloves', 'forceps'],
    say: 'The ring goes on the stand, the clay triangle on the ring, and the crucible on the triangle. The burner goes underneath.' },
  { id: 'vacuum', name: 'a vacuum filtration', need: ['buchner', 'filterflask', 'filterpaper'], avoid: ['funnel', 'erlenmeyer', 'ringstand', 'utilityclamp', 'clampholder', 'washbottle', 'stirrod', 'stopper', 'beaker', 'watchglass', 'scoopula'],
    say: 'The paper lies flat in the Büchner funnel, the funnel sits on the filter flask, and a hose on the side arm pulls the vacuum.' },
  { id: 'dilution', c: '1A 3A', name: 'an exact dilution', need: ['volpipet', 'pipetbulb', 'volflask', 'washbottle'], avoid: ['transferpipet', 'gradpipet', 'gradcyl', 'buret', 'beaker', 'erlenmeyer', 'stopper', 'dropbottle', 'funnel', 'stirbar', 'stirrod'],
    say: 'The bulb fills the volumetric pipet, the pipet moves an exact volume into the volumetric flask, and the wash bottle adds DI water up to the line.' },
  { id: 'gravity', name: 'a gravity filtration', need: ['funnel', 'filterpaper', 'ironring', 'ringstand', 'beaker'], avoid: ['buchner', 'filterflask', 'erlenmeyer', 'stirrod', 'washbottle', 'utilityclamp', 'clampholder', 'watchglass', 'roundbottom', 'volflask', 'evapdish', 'gradcyl', 'testtube', 'claytriangle', 'wiregauze'],
    say: 'The iron ring holds the funnel on the stand, the folded paper sits in the funnel, and the beaker catches the liquid.' },
  { id: 'weighing', name: 'weighing a solid to 0.0001 g', need: ['anbalance', 'weighboat', 'scoopula'], avoid: ['balance', 'watchglass', 'beaker', 'forceps', 'gloves', 'mortar', 'evapdish', 'crucible', 'tongs'],
    say: 'The weigh boat goes on the pan, then tare. Add the solid with the scoopula and close the doors before you read.' },
  { id: 'cuffs', name: 'getting dressed for lab', need: ['goggles', 'labcoat', 'gloves'], avoid: [], say: 'Splash goggles, a lab coat, and gloves when the chemicals call for them. Add long pants and closed-toe shoes at home.' },
  { id: 'tlc', c: '3B', name: 'running a TLC plate', need: ['beaker', 'parafilm', 'tlcplate', 'pencil', 'capillary', 'uvlamp'], avoid: ['marker', 'tlctank', 'icebath', 'evapdish', 'watchglass', 'foil', 'ruler', 'forceps', 'gloves', 'ninspray', 'hairdryer', 'transferpipet', 'spotplate', 'fumehood', 'filterpaper', 'gradcyl'],
    say: 'Draw the line in pencil, spot it with capillary tubes, stand it in the beaker with parafilm over the top, then look at the dry plate under the UV lamp.' },
  { id: 'iodine', c: '3B', name: 'a vitamin C titration', need: ['buret', 'buretclamp', 'ringstand', 'erlenmeyer', 'funnel'], avoid: ['beaker', 'dropbottle', 'washbottle', 'volpipet', 'pipetbulb', 'transferpipet', 'stirbar', 'hotplate', 'utilityclamp', 'clampholder', 'gradcyl', 'volflask', 'filterflask', 'buchner', 'mortar', 'cheesecloth', 'anbalance', 'balance', 'weighboat', 'wHal'],
    say: 'The funnel fills the buret with iodine, then comes out. The vitamin C and starch go in the Erlenmeyer flask below.' }
];

/* ---------- waste: what goes where (Dr. Dan's rule) ---------- */
const WASTE = [
  ['leftover NaOH and HCl solution from your titration', 'wAq', 'Acids and bases dissolved in water are aqueous waste.'],
  ['a tube of copper(II) sulfate, CuSO₄, solution', 'wAq', 'The copper is dissolved in water, so it is aqueous waste.'],
  ['extra silver nitrate, AgNO₃, solution', 'wAq', 'A dissolved metal salt with no organic compound is aqueous waste.'],
  ['a salt solution, NaCl(aq)', 'wAq', 'NaCl has chlorine, but as chloride ions in a salt. Only organic halides and Br₂ or I₂ solutions count as halogenated.', '1A 3B'],
  ['leftover hydrochloric acid, HCl(aq)', 'wAq', 'HCl doesn’t make waste halogenated. It is an acid in water, so it is aqueous.', '1A 3B'],
  ['iron(III) chloride, FeCl₃, dissolved in water', 'wAq', 'It is a dissolved salt. Chloride ions don’t make it halogenated.', '1A 3B'],
  ['calcium chloride solution from a cold-pack test', 'wAq', 'It is a salt dissolved in water, so it is aqueous.', '1A 3A'],
  ['dichloromethane, CH₂Cl₂', 'wHal', 'It is an organic compound with C–Cl bonds, so it is halogenated.', '3B'],
  ['a solution of bromine, Br₂', 'wHal', 'Br₂ and I₂ solutions go in halogenated waste.', '3B'],
  ['iodine, I₂, solution from an iodine test', 'wHal', 'Br₂ and I₂ solutions go in halogenated waste.', '1A 3B'],
  ['chloroform, CHCl₃, from an extraction', 'wHal', 'It is an organic compound with C–Cl bonds, so it is halogenated.', '3B'],
  ['1-bromobutane, C₄H₉Br', 'wHal', 'It is an organic compound with a C–Br bond, so it is halogenated.', '3B'],
  ['acetone you used to rinse a flask', 'wNon', 'Acetone, C₃H₆O, is organic and has no halogen.', '1A 3B'],
  ['leftover ethanol, C₂H₅OH', 'wNon', 'Ethanol is organic and has no halogen.', '3B'],
  ['hexane, C₆H₁₄', 'wNon', 'Hexane is organic and has no halogen.', '3B'],
  ['isopropyl alcohol from cleaning a cuvette', 'wNon', 'Isopropyl alcohol, C₃H₈O, is organic and has no halogen.', '3B'],
  ['a test tube of acetone with a few drops of HCl', 'wNon', 'The acetone makes it organic waste. A little HCl doesn’t make it halogenated.', '1A 3B'],
  ['ethyl acetate, C₄H₈O₂', 'wNon', 'It is an organic liquid with no halogen.', '3B'],
  ['dry silver chloride, AgCl, precipitate', 'wSol', 'It is a solid that doesn’t dissolve in water, so it goes in solid waste.'],
  ['used filter paper with dry CaCO₃ on it', 'wSol', 'Solids and used filter paper go in solid waste.'],
  ['a pile of spilled, dry copper(II) oxide powder', 'wSol', 'Dry solids go in solid waste.', '1A 3A'],
  ['magnesium oxide scraped from a crucible', 'wSol', 'It is a solid, so it goes in solid waste.', '1A 3A'],
  ['a chipped beaker, clean and empty', 'glassbox', 'Broken or chipped glass goes in the broken glass box, never the regular trash.'],
  ['a snapped glass stirring rod, clean', 'glassbox', 'Sharp glass goes in the broken glass box.'],
  /* CHEM 3B: each one follows the Waste Instructions of that experiment in the OER lab manual */
  ['a bromine test tube, with Br₂ in CH₂Cl₂', 'wHal', 'Br₂ and CH₂Cl₂ both count as halogenated. Pour it out in the hood.', '3B'],
  ['a Lucas test tube that turned cloudy', 'wHal', 'The cloudiness is an alkyl chloride, which is an organic compound with a C–Cl bond.', '3B'],
  ['an iodoform test tube with yellow solid in it', 'wHal', 'Iodoform, CHI₃, has C–I bonds, and there’s leftover I₂ in the tube too.', '3B'],
  ['a spot plate with iodine and starch in its wells', 'wHal', 'I₂ solutions go in halogenated waste, even just a few drops.', '3B'],
  ['a finished vitamin C titration, blue-black with iodine and starch', 'wHal', 'It has I₂ in it, so it is halogenated.', '3B'],
  ['leftover iodine solution in your buret', 'wHal', 'I₂ solutions go in halogenated waste. Never pour leftovers back into the stock bottle.', '3B'],
  ['olive oil dissolved in CH₂Cl₂', 'wHal', 'Olive oil has no halogen, but the CH₂Cl₂ does. One halogenated part makes it all halogenated.', '3B'],
  ['a Tollens’ test tube with a silver mirror and leftover aldehyde', 'wNon', 'It holds an organic compound, and silver doesn’t change that. Pour it out right away, because old Tollens’ reagent can explode.', '3B'],
  ['a KMnO₄ test tube with cyclohexene in it', 'wNon', 'Cyclohexene is organic and has no halogen. The KMnO₄ doesn’t change where it goes.', '3B'],
  ['a purple tube of FeCl₃ and salicylic acid', 'wNon', 'Salicylic acid is organic. The chlorine in FeCl₃ is an ion in a salt, so it doesn’t make the tube halogenated.', '3B'],
  ['a tube of aniline mixed with HCl', 'wNon', 'Aniline is an organic compound with no halogen. HCl doesn’t make it halogenated.', '3B'],
  ['a wintergreen-smelling ester, still in methanol', 'wNon', 'Esters and alcohols are organic and have no halogen.', '3B'],
  ['a red Seliwanoff’s test tube', 'wNon', 'It has resorcinol in it, which is an organic reagent. The HCl doesn’t make it halogenated.', '3B'],
  ['TLC solvent made of ethyl acetate and hexane', 'wNon', 'Both are organic and have no halogen.', '3B'],
  ['TLC solvent made of isopropyl alcohol and ammonia', 'wNon', 'Isopropyl alcohol is organic and has no halogen.', '3B'],
  ['a tube of gelatin and ninhydrin, now purple', 'wNon', 'Ninhydrin is an organic reagent with no halogen.', '3B'],
  ['a strawberry DNA tube with alcohol on top', 'wNon', 'The alcohol is organic and has no halogen.', '3B'],
  ['a brick-red Benedict’s test tube', 'wAq', 'It is copper and a sugar in water. Sugars and proteins mixed with these reagents count as aqueous.', '3B'],
  ['a violet biuret test tube, with CuSO₄, NaOH and egg white', 'wAq', 'Copper in water is aqueous waste, and the protein doesn’t change that.', '3B'],
  ['egg white mixed with silver nitrate, AgNO₃', 'wAq', 'It is a metal salt in water with a protein, so it is aqueous.', '3B'],
  ['egg white mixed with nitric acid', 'wAq', 'It is an acid in water with a protein, so it is aqueous.', '3B'],
  ['a paper towel with ninhydrin on it', 'wSol', 'It is a solid with chemicals on it, so it doesn’t go in the regular trash.', '3B'],
  ['your aspirin crystals and their filter paper', 'wSol', 'They are solids. The liquid that went through the filter is non-halogenated organic waste.', '3B'],
  ['strawberry pulp in used cheesecloth', 'wSol', 'It’s a solid with detergent and salt on it.', '3B'],
  ['a glass capillary tube you used on a TLC plate', 'glassbox', 'It is thin glass that snaps easily and can cut someone.', '3B'],
  /* CHEM 3A only sorts aqueous, solid and glass (Dr. Dan, 2026-12-22); CHEM 1A sorts what its own labs make. New ones go at the end: saved progress uses the position. */
  ['leftover hydrochloric acid, HCl(aq)', 'wAq', 'It is an acid dissolved in water, so it is aqueous.', '3A'],
  ['iron(III) chloride, FeCl₃, dissolved in water', 'wAq', 'It is a salt dissolved in water, so it is aqueous.', '3A'],
  ['test tubes of cabbage juice mixed with vinegar or ammonia', 'wAq', 'Everything in them is dissolved in water, so they are aqueous waste.', '3A'],
  ['a flask of soda you titrated with NaOH', 'wAq', 'The acid, base and indicator are all dissolved in water, so it is aqueous.', '3A'],
  ['test tubes of metal salt solutions from your reactions lab', 'wAq', 'Dissolved metal salts are aqueous waste.', '3A'],
  ['a dry precipitate scraped off filter paper', 'wSol', 'A precipitate is a solid, so it goes in solid waste.', '3A'],
  ['a cracked test tube, clean and empty', 'glassbox', 'Cracked glass goes in the broken glass box, never the regular trash.'],
  ['leftover iodine, I₂, in methanol', 'wHal', 'I₂ solutions go in halogenated waste.', '1A'],
  ['acetone you used to dry your copper', 'wNon', 'Acetone is organic and has no halogen.', '1A'],
  ['a deep blue solution of copper and ammonia', 'wAq', 'Dissolved metals are aqueous waste. Never pour copper down the sink.', '1A'],
  ['leftover zinc, clean and dry', 'wSol', 'It is a solid, so it goes in solid waste.', '1A'],
  ['a broken glass pipet, rinsed and empty', 'glassbox', 'Broken glass goes in the broken glass box, never the regular trash.'],
  ['a watch glass with a chip in its rim, clean', 'glassbox', 'A chipped edge can cut someone, so it goes in the broken glass box.'],
  ['a spill of dry sodium chloride you swept up', 'wSol', 'It is a dry solid with nothing dissolved in water, so it goes in solid waste.', '3A']
];
const WASTE_IDS = ['wAq', 'wHal', 'wNon', 'wSol', 'glassbox'];

/* ---------- hazards: things that are wrong at a bench ---------- */
const HAZ = {};
function hz(id, name, at, w, h, look, fix, avoid) { HAZ[id] = { id, haz: 1, name, at, w, h, look, fix, avoid: avoid || [] }; }
hz('zLit', 'A lit burner with nobody watching', 'b', 52, 120, 'a burner with its flame on and no one near it', 'Never leave a lit heat source. Turn off the gas when you are not using it.', ['bunsen']);
hz('zBroken', 'Broken glass on the bench', 'b', 96, 56, 'a glass cup in sharp pieces', 'Sweep it up with a brush and dustpan and put it in the broken glass box. Never use bare hands.');
hz('zCracked', 'A cracked beaker still in use', 'b', 76, 84, 'a glass cup with a long crack and liquid in it', 'Cracked glass can break when it is heated or lifted. Tell your instructor and put it in the broken glass box.', ['beaker']);
hz('zDrink', 'A drink in the lab', 'b', 52, 98, 'a cup of iced tea with a straw', 'No food or drinks in lab, not even water. Chemicals can get on the cup.');
hz('zSnack', 'Food on the lab bench', 'b', 86, 50, 'a plate with a half-eaten sandwich', 'Food picks up chemicals from the bench. Step outside to eat, and wash your hands first.');
hz('zNoLabel', 'A bottle with no label', 'b', 52, 92, 'a bottle of green liquid with a blank sticker', 'Label every container. Nobody can use or throw away a mystery liquid safely.');
hz('zSpill', 'A chemical spill nobody cleaned up', 'b', 104, 36, 'a puddle spreading from a tipped-over tube', 'Tell your instructor and clean it up right away, so no one touches it.', ['testtube']);
hz('zBag', 'A backpack in the walkway', 'f', 88, 98, 'a school bag sitting on the floor', 'Keep walkways clear so no one trips and everyone can get out fast.');
hz('zFlam', 'A flammable liquid beside a flame', 'b', 98, 101, 'a bottle with a fire symbol right next to a burning flame', 'Flammable vapor can catch fire. Move the bottle away and use a hot plate, not a flame.', ['bunsen']);
hz('zHotPaper', 'A hot crucible sitting on paper', 'b', 98, 66, 'a glowing red cup sitting on a sheet of paper', 'A hot crucible can burn the paper or the counter. Let it cool on a wire gauze.', ['crucible']);
hz('zAcid', 'An acid bottle left open', 'b', 60, 94, 'an acid bottle with its cap lying beside it', 'Close every bottle when you are done, so it can’t spill or give off vapor.');
hz('zShoes', 'Flip-flops in the lab', 'f', 84, 44, 'a pair of open sandals on the floor', 'Your feet must be fully covered. A drop of acid or a piece of glass lands on your toes first.');
hz('zPan', 'Spilled powder on the balance', 'b', 104, 74, 'a scale with white powder all over its pan', 'Brush it off right away. Powder ruins the reading and can eat into the pan.', ['balance']);
hz('zTrash', 'Broken glass in the regular trash', 'f', 82, 108, 'a trash can with sharp glass sticking out of the top', 'It can cut the person who empties the can. Broken glass has its own box.');
hz('zPlug', 'A cord next to spilled water', 'b', 98, 46, 'a power cord lying in a puddle', 'Water and electricity can shock you. Tell your instructor and keep cords away from water.');

/* items that look fine only if they are really fine: never shown during a "what's wrong" hunt */
const HAZ_KEEP_OUT = ['dropbottle', 'dustpan', 'glassbox'];

/* ---------- readings: several copies of one measuring tool, each filled to a different level ----------
   Matches the lab hubs (chem3alabs readScale) and the class rule: read the bottom of the meniscus, one digit past the lines.
   n is the reading in its last decimal place, so 10 = one small line and 100 = one numbered line for every tool here.
   A copy on the board is 'cyl100~325' (= 32.5 mL). Clue key: read|case; expand() adds fresh numbers: read|case|n|others|start|change */
const READS = {
  cyl100: { base: 'gradcyl', name: '100-mL graduated cylinder', unit: 'mL', dec: 1, up: 1, lo: 120, hi: 960, full: 1000, w: 40, h: 90 },
  cyl10: { base: 'gradcyl', name: '10-mL graduated cylinder', unit: 'mL', dec: 2, up: 1, lo: 130, hi: 960, full: 1000, w: 32, h: 72 },
  bur: { base: 'buret', name: 'buret', unit: 'mL', dec: 2, up: 0, lo: 60, hi: 4780, full: 5000, w: 60, h: 90, contains: ['buret', 'ringstand', 'buretclamp'] },
  thermo: { base: 'thermometer', name: 'thermometer', unit: '°C', dec: 1, up: 1, flat: 1, lo: 60, hi: 960, full: 1100, w: 46, h: 90, contains: ['beaker', 'thermometer'] }
};
const CASES = {
  cyl100: ['cyl100', 'Read a 100-mL graduated cylinder (lines every 1 mL, record to 0.1 mL)'], cylmark: ['cyl100', 'Read a level that sits right on a line (record the zero)'],
  drop: ['cyl100', 'Water displacement: work out the new level, then find it'], cyl10: ['cyl10', 'Read a 10-mL graduated cylinder (lines every 0.1 mL, record to 0.01 mL)'],
  buret: ['bur', 'Read a buret (numbers get larger going down, record to 0.01 mL)'], buretmark: ['bur', 'Read a buret level right on a line (record the zero)'],
  used: ['bur', 'Titration: starting reading + volume delivered, then find the buret'], thermo: ['thermo', 'Read a thermometer (lines every 1 °C, record to 0.1 °C)'],
  heat: ['thermo', 'Calorimetry: work out the final temperature, then find it']
};
const val = (R, n) => (n / Math.pow(10, R.dec)).toFixed(R.dec), withU = (R, n) => val(R, n) + '\u00a0' + R.unit;
const lineV = (R, n) => (n / Math.pow(10, R.dec)).toFixed(R.dec - 1), bigV = (R, n) => String(n / Math.pow(10, R.dec));
const readOf = id => { const p = String(id).split('~'), R = READS[p[0]]; return R && p.length === 2 ? { inst: p[0], R, n: +p[1] } : null; };
const baseOf = id => { const q = readOf(id); return q ? q.R.base : id; };
const rdefs = {};
function rdef(id) {
  if (rdefs[id]) return rdefs[id]; const q = readOf(id); if (!q) return undefined; const R = q.R, fl = Math.floor(q.n / 100) * 100;
  return rdefs[id] = { id, fam: G[R.base].fam, name: R.name[0].toUpperCase() + R.name.slice(1) + ': ' + withU(R, q.n), plain: R.name, at: 'bs', w: R.w, h: R.h, a: 'a', read: q, contains: R.contains, fact: G[R.base].fact, uses: [],
    look: 'a ' + R.name + (R.flat ? ' standing in a beaker, with its red column' : R.up ? ', filled' : ' on a stand, with its liquid level') + (R.flat || !R.up ? '' : ' to somewhere') + ' between ' + bigV(R, fl) + ' and ' + bigV(R, fl + 100) + ' ' + R.unit };
}
/* where the level sits, in words (after an answer, and for screen readers) */
function level(R, n) {
  const k = n % 10, what = R.flat ? 'The top of the red column' : 'The bottom of the meniscus';
  return k ? what + ' is ' + (k === 5 ? 'halfway' : 'about ' + k + ' tenths of the way') + ' from the ' + lineV(R, n - k) + ' line to the ' + lineV(R, n - k + 10) + ' line.' : what + ' is right on the ' + lineV(R, n) + ' line.';
}
const recorded = (R, n) => 'The lines are ' + lineV(R, 10) + '\u00a0' + R.unit + ' apart, so ' + (n % 10 ? 'estimate one more digit: <b>' + withU(R, n) + '</b>.' : 'write one more digit, a zero: <b>' + withU(R, n) + '</b>. The zero shows how carefully you read it.');
/* reading the scale from the wrong end */
const mirror = n => { const f = Math.floor(n / 100) * 100; return 2 * f + 100 - n; };
function readClue(cs, n, others, st, ch) {
  const C = CASES[cs]; if (!C) return null; const inst = C[0], R = READS[inst], id = k => inst + '~' + k, add = Math.abs(ch), warm = ch > 0;
  const text = cs === 'drop' ? 'The water was at ' + withU(R, st) + '. Then you sank a piece of metal with a volume of ' + withU(R, ch) + '. Find the cylinder now.'
    : cs === 'used' ? 'A buret started at ' + withU(R, st) + ' and delivered ' + withU(R, ch) + '. Find that buret now.'
    : cs === 'heat' ? 'The water started at ' + withU(R, st) + ' and ' + (warm ? 'warmed' : 'cooled') + ' by ' + withU(R, add) + '. Find the thermometer now.'
    : 'Find the ' + R.name + ' that reads ' + withU(R, n) + '.';
  const sum = st ? '<b>' + val(R, st) + (ch < 0 ? ' − ' : ' + ') + val(R, add) + ' = ' + withU(R, n) + '</b>. ' : '';
  const tip = (cs === 'drop' ? 'Metal pushes the water up. New level = ' + val(R, st) + ' + ' + val(R, ch) + '. '
    : cs === 'used' ? 'Volume delivered = final − initial, so final = ' + val(R, st) + ' + ' + val(R, ch) + '. ' : cs === 'heat' ? 'New temperature = ' + val(R, st) + (warm ? ' + ' : ' − ') + val(R, add) + '. '
    : n % 10 ? 'Look between the ' + lineV(R, n - n % 10) + ' and ' + lineV(R, n - n % 10 + 10) + ' lines. ' : 'Look for a level right on the ' + lineV(R, n) + ' line. ')
    + (R.flat ? 'Read the top of the red column.' : R.up ? 'Read the bottom of the curve.' : 'A buret’s numbers get larger going down. Read the bottom of the curve.');
  return { key: 'read|' + cs, type: 'read', id: R.base, sid: 'read|' + cs, text, ok: [id(n)], avoid: [R.base], bring: others.map(id), n: 1, say: sum + level(R, n) + ' ' + recorded(R, n), tip, rd: { inst, R, n, st, ch, cs } };
}
/* give every reading slip fresh numbers. Slips about the same tool share its copies, so a room stays roomy. */
function expand(keys, r) {
  const groups = {}, pick = (a, b) => a + Math.floor(r() * (b - a + 1));
  return keys.map(k => { const p = k.split('|'); if (p[0] !== 'read' || p.length > 2 || !CASES[p[1]]) return k;
    const cs = p[1], inst = CASES[cs][0], R = READS[inst], g = groups[inst] || (groups[inst] = []), far = (v, L) => v >= R.lo && v <= R.hi && L.every(x => Math.abs(x - v) >= 5);
    for (let t = 0; t < 400; t++) {
      let n, st = 0, ch = 0;
      if (cs === 'drop') { st = pick(250, 550); ch = pick(35, 220); n = st + ch; } else if (cs === 'used') { st = pick(20, 400); ch = pick(900, 3200); n = st + ch; }
      else if (cs === 'heat') { st = pick(195, 260); ch = pick(35, 160); if (r() < .35) ch = -pick(35, 110); n = st + ch; } else { n = pick(R.lo + 10, R.hi - 10); if (/mark/.test(cs)) n = Math.round(n / 10) * 10; }
      if (!/mark/.test(cs) && (n % 10 < 2 || n % 10 > 8)) continue;
      if (!far(n, g)) continue;
      /* wrong copies come from real mistakes: the edge of the curve, counting from the wrong end, one line off, skipping the math */
      const trap = [cs === 'drop' ? st : cs === 'used' ? ch : cs === 'heat' ? st - ch : 0, R.flat ? 0 : R.up ? n - 5 : n + 5, mirror(n), n + 10, n - 10, n + 100], mine = [];
      for (const v of trap) { if (mine.length >= (g.length ? 2 : 3)) break; if (v && far(v, g.concat(n, mine))) mine.push(v); }
      if (mine.length < 2 || (st && cs !== 'heat' && !mine.includes(trap[0]))) continue;
      const others = g.concat(mine).slice(-5); g.push(n, ...mine); return ['read', cs, n, others.join(','), st, ch].join('|');
    }
    return k; });
}
/* why a copy is not the one: names the mistake that leads to it */
function readWhy(q, c) {
  const R = q.R, n = q.n, t = c.rd, T = t.n;
  if (q.inst !== t.inst) return '<b>That’s a ' + R.name + '.</b> You need the ' + t.R.name + '.';
  const head = '<b>This one reads ' + withU(R, n) + '.</b> ';
  if (t.cs === 'drop' && n === t.st) return head + 'That’s the level before the metal went in. Add the metal’s volume.';
  if (t.cs === 'used' && n === t.ch) return head + 'That’s only the volume delivered. Add it to the starting reading.';
  if (t.cs === 'heat' && n === t.st - t.ch) return head + 'Check the direction: the water got ' + (t.ch > 0 ? 'warmer' : 'colder') + '.';
  if (!R.flat && n === (R.up ? T - 5 : T + 5)) return head + 'Did you read the top edge? Read the bottom of the curve.';
  if (n === mirror(T)) return head + (R.up ? 'Count up from the lower number, not down from the higher one.' : 'Buret numbers get larger going down. Count down from the number above.');
  if (Math.abs(n - T) === 10) return head + 'That’s one line off. Each small line is ' + lineV(R, 10) + '\u00a0' + R.unit + '.';
  return head + (t.st ? 'Work out the new reading first, then look for it.' : 'You need ' + withU(R, T) + '.');
}
/* short label of the mistake, for Review and the class report */
function slipOf(id, c) { const q = readOf(id); if (!q || !c.rd || q.inst !== c.rd.inst) return id; const T = c.rd.n, n = q.n; return !q.R.flat && n === (q.R.up ? T - 5 : T + 5) ? 'read the top edge' : n === mirror(T) ? 'counted from the wrong end' : Math.abs(n - T) === 10 ? 'one line off' : c.rd.st && (n === c.rd.st || n === c.rd.ch) ? 'skipped the math' : 'wrong reading'; }

/* ---------- clue bank ---------- */
const inCourse = (id, course) => !G[id] || !G[id].c || G[id].c.includes(course);
const ids = course => Object.keys(G).filter(i => !G[i].lab && inCourse(i, course));   /* lab: 1 = a lab-day extra (labs.js), only in lab sets */
/* labs.js and setups.js plug in here: clue makers and banks by type, and defs for ids that are not equipment */
const MORE = { clue: {}, bank: {}, def: null };
const TYPES = {
  name: { icon: '🏷️', label: 'Names', can: 'match lab equipment to its name' },
  shape: { icon: '👤', label: 'Shapes', can: 'spot lab equipment from its shape' },
  use: { icon: '🛠️', label: 'Uses', can: 'pick the right equipment for a job' },
  twin: { icon: '👯', label: 'Look-alikes', can: 'tell look-alike equipment apart' },
  read: { icon: '📏', label: 'Readings', can: 'read a graduated cylinder, buret or thermometer' },
  kit: { icon: '🧰', label: 'Setups', can: 'gather all the pieces for a lab setup' },
  waste: { icon: '♻️', label: 'Waste', can: 'choose the right waste container' },
  haz: { icon: '⚠️', label: 'Safety', can: 'spot what is wrong at a lab bench' }
};
const low = s => /^(Büchner|Erlenmeyer|Bunsen|SDS|pH)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
/* a clue: {key, type, id, text, ok:[ids], avoid:[ids], bring:[ids that must be there], n: how many to find} */
function clue(key) {
  const p = key.split('|'), t = p[0], id = p[1], i = +p[2] || 0; let c = null;
  if (MORE.clue[t]) { c = MORE.clue[t](p, key); return c && Object.assign({ key, type: t, avoid: [], n: 1 }, c); }
  if (t === 'read') { if (!CASES[id]) return null; if (p.length < 4) return clue(expand(['read|' + id], rng(key))[0]); return readClue(id, +p[2], p[3].split(',').map(Number), +p[4] || 0, +p[5] || 0); }
  if (t === 'name' && G[id]) c = { text: 'Find the ' + low(G[id].name) + '.', ok: [id], avoid: [] };
  if (t === 'shape' && G[id]) c = { text: 'Find the item with this shape.', ok: [id], avoid: SHAPE_AVOID[id] || [] };
  if (t === 'use' && G[id] && G[id].uses[i]) { const u = G[id].uses[i]; c = { text: u[0], ok: [id].concat(u[2] || []), avoid: u[1] }; }
  if (t === 'twin' && PAIRS[+id]) { const P = PAIRS[+id], a = P[i], b = P[1 - i]; c = { text: P[3 + i], ok: [a], avoid: (P[5] || []).filter(x => x !== a && x !== b), bring: [b], pair: +id }; return Object.assign(c, { key, type: t, id: a, n: 1 }); }
  if (t === 'kit') { const K = KITS.find(k => k.id === id); if (K) return { key, type: t, id, text: 'Gather everything for ' + K.name + ': ' + K.need.length + ' pieces.', ok: K.need.slice(), avoid: K.avoid, n: K.need.length, each: 1, say: K.say }; }
  if (t === 'waste' && WASTE[+id]) { const W = WASTE[+id]; return { key, type: t, id: W[1], text: 'You have ' + W[0] + '. Find where it goes.', ok: [W[1]], avoid: [], bring: WASTE_IDS.filter(x => x !== W[1]), n: 1, say: W[2] }; }
  if (t === 'haz') { const L = id.split('+').filter(x => HAZ[x]); if (L.length) return { key, type: t, id, text: 'Find ' + L.length + (L.length > 1 ? ' things' : ' thing') + ' wrong here.', ok: L, avoid: HAZ_KEEP_OUT.concat(...L.map(x => HAZ[x].avoid)), n: L.length, each: 1 }; }
  if (!c) return null;
  G[id].contains && 0; return Object.assign(c, { key, type: t, id, n: 1 });
}
/* shapes that share an outline too closely to be fair */
const SHAPE_AVOID = { wAq: ['wHal', 'wNon'], wHal: ['wAq', 'wNon'], wNon: ['wAq', 'wHal'], stirrod: ['thermometer', 'gradpipet'], thermometer: ['stirrod', 'gradpipet'], gradpipet: ['stirrod', 'thermometer', 'buret'],
  crucible: ['stopper'], stopper: ['crucible'], balance: ['hotplate', 'anbalance'], hotplate: ['balance'], anbalance: ['balance'], testtube: ['cuvette'], cuvette: ['testtube'], watchglass: ['weighboat', 'evapdish', 'filterpaper'], weighboat: ['watchglass', 'evapdish', 'filterpaper'], evapdish: ['watchglass', 'weighboat'], filterpaper: ['watchglass', 'weighboat', 'stirbar'], stirbar: ['filterpaper'],
  scoopula: ['stirrod', 'forceps'], forceps: ['scoopula'], tongs: ['beakertongs'], beakertongs: ['tongs'], beaker: ['calorimeter'], sds: ['firstaid', 'phpaper'], fireblanket: ['firstaid', 'glassbox'], firstaid: ['fireblanket', 'wiregauze'], wiregauze: ['firstaid', 'fireblanket'], phpaper: ['sds'], glassbox: ['wSol', 'fireblanket'], wSol: ['glassbox'], dropbottle: ['washbottle'], erlenmeyer: ['filterflask'], filterflask: ['erlenmeyer'] };
const NO_SHAPE = ['wAq', 'wHal', 'wNon', 'fumehood', 'wSol', 'sds', 'filterpaper'];

function bank(type, course) {
  const L = ids(course), ok = k => { const c = clue(k); return c && c.ok.every(x => HAZ[x] || inCourse(x, course)) && (c.bring || []).every(x => WASTE_IDS.includes(x) || inCourse(x, course)); };
  let out = MORE.bank[type] ? MORE.bank[type](course) : [];
  if (type === 'name') out = L.map(i => 'name|' + i);
  if (type === 'shape') out = L.filter(i => !NO_SHAPE.includes(i)).map(i => 'shape|' + i);
  if (type === 'use') L.forEach(i => G[i].uses.forEach((u, k) => out.push('use|' + i + '|' + k)));
  if (type === 'twin') PAIRS.forEach((p, k) => { if (p.lab) return; out.push('twin|' + k + '|0', 'twin|' + k + '|1'); });
  if (type === 'kit') out = KITS.filter(k => !k.lab && (!k.c || k.c.includes(course))).map(k => 'kit|' + k.id);
  if (type === 'waste') out = WASTE.map((w, k) => (!w[3] || w[3].includes(course)) && 'waste|' + k).filter(Boolean);
  if (type === 'read') out = Object.keys(CASES).filter(k => k !== 'heat' || course !== '3B').map(k => 'read|' + k);
  if (type === 'haz') out = Object.keys(HAZ).map(i => 'haz|' + i);
  return out.filter(ok);
}

/* ---------- random (seeded, so the Daily is the same for everyone) ---------- */
function rng(seed) { let a = 2166136261; const s = String(seed); for (let i = 0; i < s.length; i++) { a ^= s.charCodeAt(i); a = Math.imul(a, 16777619); } a >>>= 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* can this group of clues share one scene? (no clue's right answer may be on another clue's avoid list) */
function clash(cs, scene) {
  const need = new Set(), no = new Set();
  cs.forEach(c => { c.ok.forEach(i => need.add(i)); (c.bring || []).forEach(i => need.add(i)); c.avoid.forEach(i => no.add(i)); });
  /* a filled copy of a tool is still that tool: keep it out of slips where the tool itself would be a second answer */
  for (const i of need) if (readOf(i) && cs.some(c => c.type !== 'read' && c.avoid.includes(baseOf(i)))) return true;
  for (const i of need) { const g = def(i); if (g && g.contains) g.contains.forEach(x => { if (cs.some(c => c.ok.includes(x))) no.add(i); }); }
  for (const i of need) if (no.has(i)) return true;
  const hood = scene && scene.slots.some(s => s.k === 'h');
  if (need.has('fumehood') && !hood) return true;
  if (no.has('fumehood') && hood) return true;
  if (cs.some(c => c.type === 'haz') && cs.length > 1) return true;
  return false;
}
/* pick up to n clues from an ordered list of keys that fit together in this scene */
function pickClues(keys, n, scene, test) {
  const out = [], seen = new Set();
  for (const k of keys) { if (out.length >= n) break; const c = clue(k); if (!c || seen.has(c.sid || c.id)) continue;
    if (clash(out.concat(c), scene) || need(out.concat(c)) > 24 || (test && !test(c, out)) || !fits(out.concat(c), scene)) continue; out.push(c); seen.add(c.sid || c.id); }
  return out;
}
/* a "find what's wrong" slip: n hazards that can share this room (first: ones that must be in it, such as missed ones) */
function hazMix(keys, n, scene, first) {
  const out = [], all = (first || []).concat(keys.map(k => k.split('|')[1]));
  for (const h of all) { if (out.length >= n) break; if (!HAZ[h] || out.includes(h)) continue; const t = out.concat(h);
    if (t.includes('zLit') && t.includes('zFlam')) continue;            /* two flames: one of them would be the other's answer */
    if (!pickClues(['haz|' + t.join('+')], 1, scene).length) continue; out.push(h); }
  return out.length ? ['haz|' + out.join('+')] : [];
}
const need = cs => { const s = new Set(); cs.forEach(c => { c.ok.forEach(i => s.add(i)); (c.bring || []).forEach(i => s.add(i)); }); return s.size; };
function fits(cs, scene) { if (!scene) return true; const s = new Set(); cs.forEach(c => { c.ok.forEach(i => s.add(i)); (c.bring || []).forEach(i => s.add(i)); }); for (let i = 0; i < 6; i++) if (place([...s], scene, rng('fit' + i))) return true; return false; }

const def = id => G[id] || HAZ[id] || rdef(id) || (MORE.def && MORE.def(id)) || null;
function box(id, slot) { const g = def(id), lay = slot.k === 'L' && g.at.includes('L') && g.h > g.w; return lay ? { w: Math.round(g.h * .97), h: Math.round(g.w * .8 + g.h * .24), lay: true } : { w: g.w, h: g.h, lay: false }; }
function fit(id, s) { const g = def(id); if (!g.at.includes(s.k)) return false; const b = box(id, s); return b.w <= s.w && b.h <= s.h; }
/* give every item a slot: the pickiest items first */
function place(list, scene, r) {
  const free = scene.slots.slice(), out = [];
  const opts = list.map(id => ({ id, n: free.filter(s => fit(id, s)).length, r: r() })).sort((a, b) => a.n - b.n || a.r - b.r);
  for (const o of opts) {
    const c = free.filter(s => fit(o.id, s)); if (!c.length) return null;
    /* prefer the slot the fewest kinds of items can use, with some luck, so big slots stay open */
    const s = c.map(x => ({ x, v: x.w * x.h * (.55 + r() * .9) })).sort((a, b) => a.v - b.v)[0].x;
    free.splice(free.indexOf(s), 1); out.push({ id: o.id, s });
  }
  return { out, free };
}
/* board: {items:[{n,id,x,y,w,h,lay,flip,liq,slot}], free:[slots for decoration]} */
function board(o) {
  const { scene, clues, course = '1A', seed = Math.random(), fill = 28 } = o, r = rng(seed), safety = clues.some(c => c.type === 'haz');
  const must = new Set(), no = new Set(), okAll = new Set();
  clues.forEach(c => { c.ok.forEach(i => { must.add(i); okAll.add(i); }); (c.bring || []).forEach(i => inCourse(i, course) && must.add(i)); c.avoid.forEach(i => no.add(i)); });
  if (scene.slots.some(s => s.k === 'h') && !no.has('fumehood')) must.add('fumehood');
  Object.keys(G).forEach(i => { if (G[i].contains && G[i].contains.some(x => okAll.has(x))) no.add(i); });
  if (!clues.some(c => c.type === 'waste') && okAll.size) WASTE_IDS.slice(0, 4).forEach(i => { if (!must.has(i) && r() < .5) no.add(i); });
  let best = null;
  for (let t = 0; t < 40; t++) {
    const base = place([...must], scene, r); if (!base) continue;
    const { out, free } = base;
    /* helpful company: look-alikes of the targets first, then a mix */
    const pals = []; PAIRS.forEach(p => { if (okAll.has(p[0])) pals.push(p[1]); if (okAll.has(p[1])) pals.push(p[0]); });
    const pool = [...new Set(shuf(pals, r).concat(shuf(o.pool || ids(course), r)))].filter(i => inCourse(i, course) && !no.has(i) && !must.has(i) && i !== 'fumehood' && (!G[i].lab || (o.pool || []).includes(i)));
    for (const id of pool) { if (out.length >= fill) break; const c = free.filter(s => fit(id, s)); if (!c.length) continue; const s = c[Math.floor(r() * c.length)]; free.splice(free.indexOf(s), 1); out.push({ id, s }); }
    /* nothing hides behind something else: a filler piece that covers or is covered goes back to the shelf; if two needed pieces clash, deal again */
    const size = q => { const b = box(q.id, q.s); return { x: q.s.x, y: q.s.k === 'w' ? q.s.y + b.h : q.s.y, w: b.w, h: b.h }; };
    const cover = (a, b) => { const ox = Math.min(a.x + a.w / 2, b.x + b.w / 2) - Math.max(a.x - a.w / 2, b.x - b.w / 2), oy = Math.min(a.y, b.y) - Math.max(a.y - a.h, b.y - b.h); return ox > 0 && oy > 0 ? ox * oy / (a.w * a.h) : 0; };
    const drop = new Set(), need = q => must.has(q.id); let clashes = 0; out.sort((a, b) => a.s.i - b.s.i);
    out.forEach((a, i) => { const A = size(a);
      (scene.parts || []).forEach((p, k) => { if (p.who && k > a.s.p && cover(A, p.who) > .3) need(a) ? clashes++ : drop.add(a); });
      out.slice(i + 1).forEach(b => { if (drop.has(a) || drop.has(b) || cover(A, size(b)) <= .3) return; if (!need(b)) drop.add(b); else if (!need(a)) drop.add(a); else clashes++; }); });
    drop.forEach(q => { out.splice(out.indexOf(q), 1); free.push(q.s); });
    if (!best || clashes < best.clashes) best = { out, free, clashes }; if (!clashes) break;
  }
  if (!best) return null;
  const LIQ = ['#8fd0f5', '#f7a8c4', '#a9e0b4', '#ffd277', '#c7b2f0', '#ffb08a'];
  const items = best.out.map(({ id, s }) => { const b = box(id, s), hang = s.k === 'w'; return { id, slot: s.i, k: s.k, x: s.x, y: hang ? s.y + b.h : s.y, w: b.w, h: b.h, lay: b.lay, flip: r() < .5, liq: safety ? '' : LIQ[Math.floor(r() * LIQ.length)] }; });
  items.sort((a, b) => a.slot - b.slot).forEach((q, n) => { q.n = n; });
  return { scene: scene.id, items, free: best.free.map(s => s.i), clues };
}
/* right copies of a clue on a board */
const hits = (b, c) => b.items.filter(q => c.ok.includes(q.id));

/* what to say after a wrong tap: what it is, and how it differs from what was asked */
function pairOf(a, b) { return PAIRS.find(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a)); }
function wrong(tapped, c) {
  const g = def(tapped); if (!g) return '';
  if (g.part) return '<b>' + g.name + ':</b> that’s fine. ' + g.fact;
  if (g.haz) return g.name + '. ' + g.fix;
  if (g.read) return c.rd ? readWhy(g.read, c) : '<b>That’s a ' + g.plain + '.</b> ' + g.fact;
  const head = '<b>That’s ' + (/^(Gloves|Splash|Forceps|Crucible tongs|Beaker tongs|pH paper|Filter paper)/.test(g.name) ? '' : /^(Aqueous|Halogenated|Non-|Solid)/.test(g.name) ? 'the ' : g.a + ' ') + low(g.name) + (/waste$/.test(g.name) ? ' container' : '') + '.</b> ';
  if (c.type === 'haz') return head + 'It’s fine where it is. ' + 'Look for something that could hurt someone.';
  const p = c.ok.length === 1 && pairOf(tapped, c.ok[0]);
  if (p) return head + p[2];
  return head + g.fact;
}

const API = { add, MORE, G, HAZ, FAMS, PAIRS, KITS, WASTE, WASTE_IDS, TYPES, NO_SHAPE, READS, CASES, readOf, expand, level, val, lineV, bigV, slipOf, clue, bank, ids, inCourse, rng, shuf, clash, pickClues, hazMix, place, fit, box, board, hits, wrong, pairOf, def, low };
root.PB = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
