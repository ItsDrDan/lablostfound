/* Lab Lost & Found! · labs.js: lab-day content. No DOM (tools/check.js loads it in Node after gear.js).
   1. EXTRAS   pieces that only show up in lab sets and safety slips (ruler, eudiometer, steel wool...)
   2. LABS     one set per experiment: equipment, safety and waste slips. CHEM 3A follows the Spring 2027 lab manual;
               CHEM 1A follows the make-up labs (virtuallabs), which follow the CHEM 1A manual. CHEM 3B is in labs3b.js.
   3. EMG      emergencies and safe choices, from the CHEM 3A Lab Safety Contract
   4. CHAOS    the ten chaos levels
   Clue keys: lab|<course>-<lab>|<number> and emg|<number>. */
(function (root) {
'use strict';
const P = root.PB || require('./gear.js'), G = P.G, add = P.add, X = { lab: 1 };
/* ---------- 1. extras ---------- */
add('ruler', 'lab', 'Ruler', 'wL', 30, 140, 'a flat, straight strip with evenly spaced lines and numbers along one edge',
  'It measures length. With marks every 0.1 cm, estimate one more digit, such as 5.24 cm.', [], X);
add('metalbar', 'lab', 'Metal bar', 'bs', 74, 26, 'a small, shiny, solid block', 'Find its density from its mass and its volume. Dry it before you return it.', [], X);
add('weighpaper', 'lab', 'Weighing paper', 'bs', 74, 28, 'a thin, smooth white square with creases across the middle',
  'It keeps a solid off the balance pan. Crease it first, so the solid slides off easily.', [], X);
add('steelwool', 'lab', 'Steel wool', 'bs', 66, 44, 'a gray, fuzzy, tangled ball', 'It scrapes metal clean, such as the dull coating on magnesium ribbon.', [], X);
add('eudiometer', 'lab', 'Eudiometer', 'wL', 34, 190, 'a very long glass tube with lines, closed at one end and with no valve',
  'It collects a gas over water and shows its volume. Use it upside down, with its open end under water.', [], X);
add('litmus', 'lab', 'Red litmus paper', 'bs', 46, 64, 'a small clear vial full of thin red strips', 'It turns blue when it touches a base, such as moist ammonia gas.', [], X);
add('marker', 'lab', 'Permanent marker', 'wL', 24, 104, 'a short, thick pen with a black cap', 'It labels glassware. Acetone on a paper towel takes the ink off.', [], X);
add('spectroscope', 'lab', 'Spectroscope', 'b', 112, 62, 'a small black box with a slit at one end and a lens at the other', 'It spreads light into its separate colors, so you can see each element’s lines.', [], X);
add('swab', 'lab', 'Cotton swabs', 'bs', 46, 88, 'a small cup holding thin sticks with fluffy white tips', 'Each one carries a sample into the flame. Use a fresh one each time so samples don’t mix.', [], X);
add('foil', 'lab', 'Aluminum foil', 'b', 100, 44, 'a shiny roll with a loose flap hanging off', 'Crimped over a flask, it makes a quick lid that can stand heat.', [], X);
add('bicarb', 'lab', 'Sodium bicarbonate', 'bs', 54, 72, 'a white tub with a blue lid and the letters NaHCO₃', 'Baking soda is a weak base, so it neutralizes spilled acid. It fizzes until the acid is gone. Tell your instructor before you clean up a spill.', [], X);
add('citricacid', 'lab', 'Citric acid', 'bs', 54, 72, 'a white tub with an orange lid and a lemon on it', 'It is a weak acid, so it neutralizes a spilled base. Tell your instructor before you clean up a spill.', [], X);
P.PAIRS.push(...[
  ['bicarb', 'citricacid', 'Sodium bicarbonate is a weak base, so it neutralizes acid. Citric acid is a weak acid, so it neutralizes base.'],
  ['eudiometer', 'buret', 'A buret has a stopcock and is open at both ends. A eudiometer is closed at one end, so it can trap a gas.'],
  ['eudiometer', 'gradcyl', 'A graduated cylinder stands on a foot and measures liquids. A eudiometer has no foot and traps a gas over water.'],
  ['weighpaper', 'filterpaper', 'Weighing paper is a smooth square that nothing soaks through. Filter paper is a circle that lets liquid through.'],
  ['litmus', 'phpaper', 'Litmus only tells you acid or base. pH paper has a color chart, so you can estimate a number.'],
  ['ruler', 'thermometer', 'A ruler is flat and measures length. A thermometer is a glass stick with a bulb, and it measures temperature.']
].map(p => Object.assign(p, { lab: 1 })));

/* ---------- 2. lab sets ----------
   gear: [id, slip text, avoid, what to say (default: the piece's fact)].  safe / waste: same shape.
   ppe: what to wear.  build: the setup in setups.js that goes with it.  k: the steps in one line. */
const EYES = [['shower'], 'Flush for at least 15 minutes with your eyelids open, and have someone tell your instructor. Get medical care if you need it.'];
const GOG = ['goggles', 'Find what protects your eyes. It goes on first and stays on until everyone is done.', ['eyewash', 'fumehood', 'labcoat', 'gloves']];
const DRAINOK = 'This lab’s solutions can go down the drain, because your manual says so. Never do that unless you are told to.';
const L3 = [
  { id: '0a', name: 'Lab Exploration', k: 'Tour the lab, then practice with the buret, the pipet and the volumetric flask.', ppe: ['goggles', 'labcoat'], build: 'titration', gear: [
    ['volpipet', 'Pipet exactly 10.00 mL of DI water, then weigh it. Find the tool.', ['buret', 'gradpipet', 'gradcyl']],
    ['pipetbulb', 'Find what pulls the liquid up into your glass pipet. Don’t let any get inside it.', ['transferpipet']],
    ['buretclamp', 'Your buret has to stand straight up. Find the clamp made for it.', ['utilityclamp']],
    ['funnel', 'You are filling the buret. Find what keeps it from spilling, then take it out before you read.', ['buchner'], 'If it stays in the buret, a late drop changes your reading.'],
    ['volflask', 'Rinse all the salt into this, then add water up to its one etched line. Find it.', ['gradcyl']],
    ['gradcyl', 'Let about 2 mL out of the buret into this, then read it. Find the small tool with lines up its side.', ['volpipet', 'gradpipet', 'buret']],
    ['gradcyl', 'Measure between 20 and 30 mL of DI water. Find the quick tool.', ['buret', 'gradpipet', 'beaker', 'volpipet']],
    ['washbottle', 'Half a drop hangs from the buret tip. Find what rinses it into the flask.', ['transferpipet']],
    ['anbalance', 'Find the balance that reads to 0.0001 g. Close its doors and don’t bump the counter.', []],
    ['scoopula', 'Move 4 to 6 g of salt from the bottle to your beaker. Find the tool.', ['forceps', 'weighboat']]],
    safe: [GOG, ['glassbox', 'You find a chipped beaker in your drawer. Find where it goes.', ['dustpan'], 'Never use chipped or cracked glass. Tell your instructor, too.']],
    waste: [] , drain: 1 },
  { id: '1a', name: 'Making Measurements', k: 'Measure a metal bar two ways: with a ruler, and by how much water it pushes up.', ppe: ['labcoat'], note: 'Goggles are optional for this lab. Follow your instructor’s rule.', gear: [
    ['ruler', 'Measure the length and width of the metal bar. Find the tool.', []],
    ['metalbar', 'Find the solid whose density you are measuring.', []],
    ['gradcyl', 'Slide the metal into this and see how far the water goes up. Find it.', ['buret', 'beaker']],
    ['stirrod', 'Air bubbles are stuck to the metal under water. Find the glass stick that knocks them loose.', ['thermometer', 'gradpipet']],
    ['anbalance', 'Find the mass of the metal bar to 0.0001 g.', []],
    ['washbottle', 'Add DI water to the cylinder a little at a time. Find what squirts it.', ['transferpipet']],
    ['beaker', 'You need a wide glass to hold extra water at your bench. Find it.', ['erlenmeyer', 'evapdish']]],
    safe: [['dustpan', 'The cylinder tipped over and broke. Find what you sweep up the pieces with.', ['glassbox', 'gloves', 'forceps', 'tongs'], 'Tilt the cylinder and slide the metal in gently, so it doesn’t crack the bottom.'],
      ['glassbox', 'You swept up a broken cylinder. Find where the pieces go.', ['dustpan']]],
    waste: [], drain: 1 },
  { id: '3z', name: 'Found or Forgery?', k: 'Use flame tests and spectra to decide whether a painting is real.', ppe: ['goggles', 'labcoat', 'gloves'], gear: [
    ['bunsen', 'You need a hot blue flame for a flame test. Find it.', ['hotplate']],
    ['striker', 'Have this in your hand before you turn on the gas, because gas builds up fast. Find what makes the spark.', []],
    ['swab', 'Find what carries a bit of each paint sample into the flame.', ['forceps', 'scoopula']],
    ['spectroscope', 'Find what splits a lamp’s light into separate colored lines.', []],
    ['beaker', 'Find the wide glass that holds used swabs at your station.', ['erlenmeyer', 'evapdish', 'testtube', 'wSol', 'wAq']],
    ['labcoat', 'Paint samples can stain. Find what covers your arms and clothes.', ['gloves']]],
    safe: [GOG, ['extinguisher', 'Paper near the burner caught fire, and it’s too big to cover with a beaker. Find what puts it out.', ['fireblanket', 'shower']],
      ['wiregauze', 'You need a safe place for something hot. Find the metal mesh.', ['claytriangle', 'hotplate']]],
    waste: [] },
  { id: '5a', name: 'Empirical Formula', k: 'Burn magnesium in a crucible, then find the formula of the oxide from the masses.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'crucible', gear: [
    ['crucible', 'Find what holds the magnesium while it burns.', ['evapdish']],
    ['claytriangle', 'Find what holds your crucible over the flame.', ['wiregauze']],
    ['ironring', 'Find what screws onto the bench post and holds the clay triangle.', []],
    ['bunsen', 'The bottom of the crucible has to glow red. Find the heat source.', ['hotplate']],
    ['striker', 'Find what lights the burner.', []],
    ['tongs', 'Lift the hot lid a little to let in air. Find the tool.', ['gloves', 'forceps', 'beakertongs']],
    ['wiregauze', 'Find where the crucible cools. Never use the counter or paper.', ['claytriangle', 'hotplate']],
    ['weighpaper', 'Weigh the magnesium turnings on a sheet of this. Find it.', ['weighboat', 'filterpaper', 'watchglass', 'beaker']],
    ['steelwool', 'The crucible has old residue stuck in it. Find what scrapes it out.', ['tubebrush', 'scoopula']],
    ['anbalance', 'Weigh the crucible at room temperature, to 0.0001 g. Find the balance.', []]],
    safe: [['goggles', 'Find what you put on before you light the burner. And don’t look right at burning magnesium.', ['eyewash', 'fumehood', 'labcoat', 'gloves'], 'Burning magnesium is bright enough to hurt your eyes, even through goggles.'],
      ['gloves', 'Find what keeps finger oils off the crucible. They don’t protect you from heat!', ['tongs', 'forceps', 'beakertongs']]],
    waste: [['wSol', 'Your data are checked. Find where the magnesium oxide goes.', [], 'It is a solid, so it goes in solid waste.']] },
  { id: '10a', name: 'Types of Reactions', k: 'Run ten small reactions at stations and decide what type each one is.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'heattube', gear: [
    ['testtube', 'Mix small amounts of two solutions and watch. Find what you do it in.', ['beaker', 'erlenmeyer', 'watchglass', 'evapdish', 'tuberack', 'cuvette']],
    ['tuberack', 'Find what keeps your tubes standing up between stations.', ['beaker', 'tubeclamp']],
    ['tubeclamp', 'You are about to heat KClO₃ in a test tube. Find what you hold the tube with.', ['utilityclamp', 'tongs', 'beakertongs']],
    ['forceps', 'Take the zinc pellet out of the waste beaker. Find the tool.', ['scoopula', 'tongs', 'tubeclamp']],
    ['watchglass', 'Rinsed zinc pellets can be used again. Find the curved glass they go on.', ['evapdish', 'beaker']],
    ['litmus', 'Hold a moist strip of this over the tube to test for ammonia gas. Find it.', ['phpaper']],
    ['tubebrush', 'Find what scrubs the inside of your used tubes.', ['washbottle']],
    ['bunsen', 'Find the heat source with a blue flame.', ['hotplate']],
    ['scoopula', 'Find what you scoop the solid KClO₃ with.', ['forceps', 'weighboat']]],
    safe: [['fumehood', 'Find where you heat the KClO₃.', [], 'Heat only in the hood, and point the tube away from everyone.'],
      GOG, ['eyewash', 'A tube splashed in your partner’s eye. Find where to take them.', EYES[0], EYES[1]]],
    waste: [['wAq', 'Your tubes have metal salts dissolved in water. Find where they go.', [], 'Dissolved metal salts are aqueous waste. The litmus paper goes in the trash.']] },
  { id: '7a', name: 'Calorimetry', k: 'Find the heat of a reaction from a temperature change.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'calorimeter', gear: [
    ['calorimeter', 'Find the cups that keep heat from escaping.', []],
    ['thermometer', 'Read the starting temperature to 0.1 °C. Find what you use.', ['calorimeter', 'hotplate']],
    ['gradcyl', 'Measure the water for your calorimeter. Find the tool.', ['buret', 'beaker', 'volpipet', 'gradpipet']],
    ['weighpaper', 'Weigh the solid citric acid on a sheet of this. Find it.', ['weighboat', 'filterpaper', 'watchglass', 'beaker']],
    ['scoopula', 'Find what you scoop the sodium carbonate with.', ['forceps', 'weighboat']],
    ['beaker', 'Find the big, wide glass for waste at your bench.', ['erlenmeyer', 'evapdish']],
    ['ringstand', 'The thermometer clamp needs a tall post to hold on to. Find it.', []],
    ['anbalance', 'Find the balance that reads to 0.0001 g.', []],
    ['washbottle', 'Rinse out the inner cup between runs. Find what squirts DI water.', []]],
    safe: [GOG, ['gloves', 'Find what protects your hands from the citric acid and sodium carbonate.', ['tongs', 'forceps', 'labcoat']]],
    waste: [['wAq', 'You brushed spilled citric acid out of the balance. Find where it goes.', [], 'Citric acid can go in aqueous waste or down the sink in this lab. The mixed acid and carbonate can go down the drain too, because they neutralize each other.']] },
  { id: '8a', name: 'The Gas Constant, R', k: 'Collect hydrogen gas over water, then calculate R.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'gas', gear: [
    ['eudiometer', 'Find the tube that collects the hydrogen and shows its volume.', ['gradcyl', 'buret']],
    ['steelwool', 'Clean the magnesium ribbon until it’s shiny. Find what you scrub it with.', ['tubebrush']],
    ['stopper', 'This holds the fishing line in the tube, and its hole lets liquid out. Find it.', []],
    ['beaker', 'Turn the tube upside down into this. Find the wide glass full of water.', ['erlenmeyer', 'evapdish']],
    ['utilityclamp', 'Find what holds the upside-down tube to the post.', ['buretclamp', 'tubeclamp']],
    ['clampholder', 'Find the small block that joins the clamp to the post.', []],
    ['thermometer', 'You need T for PV = nRT. Find what measures it.', ['calorimeter']],
    ['washbottle', 'Top off the tube with DI water, slowly, so the acid stays at the bottom. Find the squeeze bottle for it.', ['transferpipet']]],
    safe: [['gloves', 'If 6 M HCl gets on these, change them right away. Find them.', ['labcoat', 'goggles', 'tongs']],
      ['bicarb', 'Find what neutralizes the leftover HCl before it goes down the drain.', [], 'Add it slowly until the fizzing stops. Then the manual lets you pour it down the drain.'],
      ['shower', 'A lot of 6 M HCl spilled down your lab partner’s arm. Find where they go right away.', ['eyewash']]],
    waste: [] },
  { id: '9a', name: 'Solutions and Dilutions', k: 'Make a salt solution of known molarity, then dilute it.', ppe: ['labcoat'], note: 'Goggles are optional for this lab. Follow your instructor’s rule.', build: 'dilution', gear: [
    ['volflask', 'Find where you make exactly 50.00 mL of Solution A.', ['gradcyl', 'volpipet', 'buret']],
    ['volpipet', 'Move exactly 10.00 mL of Solution A to the smaller flask. Find the tool.', ['buret', 'gradpipet', 'gradcyl']],
    ['pipetbulb', 'Find what fills your glass pipet.', ['transferpipet']],
    ['marker', 'Label the flasks “A” and “B.” Find what you write with.', []],
    ['stopper', 'Find what seals the flask before you turn it over 10 times.', ['watchglass', 'foil']],
    ['washbottle', 'Fill the flask to the line with DI water. Find what squirts it.', ['transferpipet']],
    ['weighpaper', 'Weigh the NaCl on a sheet of this. Find it.', ['weighboat', 'filterpaper', 'watchglass', 'beaker']],
    ['anbalance', 'Record every digit, to 0.0001 g. Find the balance.', []],
    ['transferpipet', 'You are a few drops below the line. Find what adds them.', ['dropbottle', 'washbottle', 'buret']]],
    safe: [['sds', 'You will rinse with acetone. Find where you check whether it’s flammable.', ['firstaid'], 'Acetone is very flammable, so keep it away from flames.'], ['goggles', 'Your instructor may ask you to wear these for this lab. Find what protects your eyes.', GOG[2]]],
    waste: [], drain: 1 },
  { id: '12b', name: 'Citric Acid in Soda', k: 'Titrate a soda with NaOH to find how much citric acid is in it.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'titration', gear: [
    ['buret', 'Find what adds the NaOH and tells you the exact volume.', ['transferpipet', 'dropbottle', 'gradpipet']],
    ['buretclamp', 'Find what holds your buret straight up.', ['utilityclamp']],
    ['erlenmeyer', 'Find the flask you swirl under the buret.', ['beaker', 'filterflask', 'roundbottom', 'volflask']],
    ['dropbottle', 'Find the phenolphthalein. A few drops turn light pink at the endpoint.', ['transferpipet']],
    ['volpipet', 'Deliver exactly 10.00 mL of soda. Find the tool.', ['buret', 'gradpipet', 'gradcyl']],
    ['pipetbulb', 'Find what draws the soda up into the pipet.', ['transferpipet']],
    ['beaker', 'Rinse the buret into this large, wide waste glass. Find it.', ['erlenmeyer', 'evapdish']],
    ['washbottle', 'Rinse the sides of the flask while you titrate. Find what you use.', ['transferpipet']],
    ['ringstand', 'Find what the buret clamp is attached to.', []]],
    safe: [['eyewash', 'NaOH splashed in your partner’s eye. Find where to take them.', EYES[0], EYES[1]],
      ['citricacid', 'You spilled NaOH on the bench. Find the weak acid that neutralizes it.', [], 'Use a weak acid on a base spill, and sodium bicarbonate on an acid spill.'], GOG],
    waste: [['wAq', 'Your waste beaker holds NaOH, soda and indicator in water. Find where it goes.', [], 'It is all dissolved in water, so it is aqueous waste.']] },
  { id: '12a', name: 'pH of Household Items', k: 'Use red cabbage juice to find the pH of things from home.', ppe: ['goggles', 'labcoat', 'gloves'], gear: [
    ['mortar', 'Crush an antacid tablet into powder. Find what you use.', []],
    ['tuberack', 'Line up your pH standards in order. Find what holds the tubes.', ['beaker', 'tubeclamp']],
    ['testtube', 'Mix 1 mL of cabbage juice with each product. Find what you mix them in.', ['beaker', 'erlenmeyer', 'watchglass', 'evapdish', 'cuvette', 'tuberack']],
    ['transferpipet', 'Add about 1 mL of cabbage juice. Find the plastic tool.', ['dropbottle', 'washbottle', 'buret']],
    ['beaker', 'Find the wide glass that holds the cabbage juice.', ['erlenmeyer', 'evapdish']],
    ['tubebrush', 'Purple rings are left in your tubes. Find what scrubs them out.', ['washbottle']],
    ['marker', 'Number your tubes so you don’t mix them up. Find what you write with.', []]],
    safe: [['gloves', 'Drain cleaner is a strong base. Find what protects your hands.', ['tongs', 'forceps', 'labcoat']], GOG,
      ['eyewash', 'A cleaner splashed in someone’s eye. Find where to take them.', EYES[0], EYES[1]]],
    waste: [['wAq', 'Your tubes hold cabbage juice and household products in water. Find where they go.', [], 'They are dissolved in water, so they are aqueous waste. Your instructor checks that it’s neutral.']] }
];
const by3 = id => L3.find(x => x.id === id), from = (id, L) => by3(id).gear.filter(g => L.includes(g[0]));
const L1 = [
  { id: '0a', name: 'Laboratory Techniques', k: 'Practice with the balance, the pipet and the buret.', ppe: ['goggles', 'labcoat'], build: 'titration', safe: by3('0a').safe, waste: [], drain: 1,
    gear: from('0a', ['volpipet', 'pipetbulb', 'buretclamp', 'funnel', 'transferpipet', 'washbottle', 'anbalance']).concat([
      ['buret', 'Deliver any volume you want, to 0.01 mL, through a stopcock. Find it.', []], ['beaker', 'Find the wide glass that catches your waste water.', ['erlenmeyer', 'evapdish']]]) },
  { id: '1a', name: 'Measurements', k: 'Compare how accurate and precise different glassware is.', ppe: ['goggles', 'labcoat'], waste: [], drain: 1, safe: by3('0a').safe, gear: [
    ['beaker', 'Its lines are only rough guides. Find the least accurate glass in this lab.', ['erlenmeyer']],
    ['gradcyl', 'Find the quick tool with lines up its side. You read the 10-mL one to 0.01 mL.', ['buret', 'gradpipet']],
    ['volpipet', 'It delivers only 10.00 mL. Find it.', ['gradpipet']],
    ['pipetbulb', 'Find what fills the pipet. Never use your mouth.', ['transferpipet']],
    ['buret', 'Initial reading, final reading, subtract. Find the tool with a stopcock.', []],
    ['thermometer', 'Water’s density depends on temperature. Find what measures it.', ['calorimeter']],
    ['anbalance', 'Weigh the water to 0.0001 g to check each volume. Find the balance.', []]] },
  { id: '2a', name: 'Qualitative Observations', k: 'Take copper through a cycle of reactions and get it back.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'vacuum', gear: [
    ['buchner', 'Find the funnel that collects the black CuO by vacuum.', []],
    ['filterflask', 'Find the thick flask with a side arm that catches the filtrate.', []],
    ['filterpaper', 'Wet this so it lies flat over the holes. Find it.', []],
    ['hotplate', 'Warm the beaker with no flame. Find what you use.', ['bunsen']],
    ['stirrod', 'Stir gently while it heats, so it doesn’t bump. Find what you stir with.', ['stirbar', 'scoopula', 'hotplate']],
    ['gradcyl', 'Measure 4.0 mL of nitric acid, in the hood. Find the tool.', ['buret', 'beaker', 'gradpipet', 'volpipet']],
    ['beaker', 'The whole copper cycle starts in this wide glass. Find it.', ['erlenmeyer', 'evapdish', 'roundbottom']],
    ['washbottle', 'Rinse the last solid onto the filter. Find what you use.', ['transferpipet']]],
    safe: [['fumehood', 'Copper and nitric acid make brown, toxic NO₂ gas. Find where to do this step.', [], 'NO₂ is toxic. Keep the sash at the marked line.'],
      ['eyewash', 'Nitric acid splashed in someone’s eye. Find where to take them.', EYES[0], EYES[1]], GOG],
    waste: [['wAq', 'The colorless filtrate has dissolved salts and leftover NaOH in it. Find where it goes.', [], 'Salts and bases dissolved in water are aqueous waste. The copper is in the black solid on the filter.'],
      ['wNon', 'You rinsed your copper with acetone so it dries fast. Find where the used acetone goes.', [], 'Acetone is organic and has no halogen.'],
      ['wSol', 'Your recovered copper is dry and weighed. Find where it goes.', [], 'It is a solid, so it goes in solid waste.']] },
  { id: '3a', name: 'Determination of a Chemical Formula', k: 'React zinc with iodine in methanol, then find the formula of zinc iodide.', ppe: ['goggles', 'labcoat', 'gloves'], gear: [
    ['erlenmeyer', 'Zinc and iodine react in this cone-shaped flask. Find it.', ['filterflask', 'roundbottom']],
    ['foil', 'Crimp this over the flask to keep the vapor in. Find it.', ['stopper', 'watchglass']],
    ['hotplate', 'Methanol is flammable. Find the heat source with no flame.', []],
    ['anbalance', 'Weigh the zinc before and after. Find the balance with doors.', []],
    ['gradcyl', 'Measure the methanol. Find the tool.', ['buret', 'beaker', 'gradpipet', 'volpipet']],
    ['beaker', 'Pour the zinc iodide solution into this wide glass to dry. Find it.', ['erlenmeyer', 'evapdish']],
    ['scoopula', 'Find what you scoop the zinc with.', ['forceps', 'weighboat']]],
    safe: [['fumehood', 'You are heating methanol and iodine. Find where to do it.', [], 'Both give off harmful vapor. Keep the sash at the marked line.'], ['gloves', 'Iodine stains and harms skin. Find what protects your hands.', ['tongs', 'forceps', 'labcoat']]],
    waste: [['wSol', 'Your leftover zinc is clean and dry. Find where it goes.', [], 'It is a solid, so it goes in solid waste.'], ['wHal', 'You have leftover iodine in methanol. Find where it goes.', [], 'Br₂ and I₂ solutions go in halogenated waste.']] },
  { id: '5b', name: 'Densities of NaCl Solutions', k: 'Make standards by dilution, then use a graph to find an unknown.', ppe: ['goggles', 'labcoat'], build: 'dilution', waste: [], drain: 1,
    gear: from('9a', ['pipetbulb', 'marker', 'stopper', 'washbottle', 'anbalance', 'transferpipet']).concat([
      ['volflask', 'Make 50.00 mL of a standard solution. Find where.', ['gradcyl', 'volpipet', 'buret']], ['volpipet', 'Move exactly 5.00 mL of Solution A. Find the tool.', ['buret', 'gradpipet', 'gradcyl']],
      ['beaker', 'Weigh about 15 g of NaCl in this wide glass, then dissolve it. Find it.', ['erlenmeyer', 'evapdish', 'weighboat', 'watchglass']]]),
    safe: [GOG, ['glassbox', 'Your 25-mL flask has a crack in its neck. Find where it goes.', ['dustpan'], 'Cracked glass can break in your hand.']] },
  { id: 'fire', name: 'Fire Salt Activity', k: 'Make salt solutions and see the colors they give a flame.', ppe: ['goggles', 'labcoat', 'gloves'], gear: [
    ['bunsen', 'Find the flame you test each salt in.', ['hotplate']], ['striker', 'Find what lights the burner.', []],
    ['volflask', 'Make each salt solution to an exact volume. Find where.', ['gradcyl']],
    ['anbalance', 'Find the balance that reads to 0.0001 g.', []],
    ['scoopula', 'Find what you scoop each salt with.', ['forceps', 'weighboat']],
    ['washbottle', 'Rinse every bit of salt into the flask. Find what you use.', ['transferpipet']],
    ['weighboat', 'Weigh the salt in this small plastic tray. Find it.', ['watchglass', 'beaker', 'weighpaper']]],
    safe: [GOG, ['extinguisher', 'A paper towel caught fire, and it’s too big to cover with a beaker. Find what puts it out.', ['fireblanket', 'shower']]],
    waste: [['wAq', 'Your table is done with its salt solutions. Find where they go.', [], 'Salts dissolved in water are aqueous waste.']] },
  { id: '5f', name: 'Acetic Acid in Vinegar', k: 'Standardize NaOH, then titrate vinegar with it.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'titration', safe: by3('12b').safe,
    gear: from('12b', ['buret', 'buretclamp', 'erlenmeyer', 'dropbottle', 'beaker', 'ringstand']).concat([
      ['volpipet', 'Deliver exactly 2.00 mL of vinegar. Find the tool.', ['buret', 'gradpipet', 'gradcyl']], ['pipetbulb', 'Find what draws the vinegar up into the pipet.', ['transferpipet']],
      ['anbalance', 'Weigh the oxalic acid to 0.0001 g. Find the balance.', []]]),
    waste: [['wAq', 'Your flasks hold sodium acetate and a little NaOH in water. Find where they go.', [], 'Everything is dissolved in water, so it is aqueous waste.']] },
  { id: '5l', name: 'Citric Acid in Soda', k: 'Titrate a soda with NaOH to find how much citric acid is in it.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'titration', safe: by3('12b').safe.map(x => x[0] === 'citricacid' ? ['citricacid', 'Your waste beaker is still pink from extra NaOH. Find what you stir in until the pink is gone.', [], 'Your manual says to neutralize this waste, then pour it down the sink. Never use the sink unless you are told to.'] : x), waste: [], gear: by3('12b').gear.concat([['anbalance', 'Find the balance that reads to 0.0001 g.', []]]) },
  { id: '6a', name: 'Molar Mass of a Volatile Liquid', k: 'Boil a liquid into a gas, then find its molar mass from PV = nRT.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'bath', gear: [
    ['erlenmeyer', 'Find the flask that fills up with vapor.', ['filterflask', 'roundbottom']],
    ['foil', 'Make a lid with one tiny pinhole. Find what you make it from.', ['stopper', 'watchglass']],
    ['hotplate', 'The liquid is flammable. Find the safe heat source.', []],
    ['beaker', 'Find the big, wide glass for the hot-water bath.', ['evapdish']],
    ['utilityclamp', 'Find what grips the flask’s neck and lowers it into the bath.', ['buretclamp', 'tubeclamp']],
    ['thermometer', 'You need the temperature of the boiling water. Find what measures it.', ['calorimeter']],
    ['stirbar', 'Find the magnet that keeps the bath water moving.', []],
    ['anbalance', 'The vapor weighs very little. Find the balance that reads to 0.0001 g.', []]],
    safe: [['fumehood', 'Vapor comes out of the pinhole as it boils. Find where to work.', [], 'The hood pulls the vapor away. Your class may spread out across several hoods.'], GOG, ['sds', 'Find where you look up whether your liquid is flammable.', ['firstaid']]],
    waste: [['wHal', 'You have leftover unknown liquid, and one of the unknowns has chlorine in it. Find where it goes.', [], 'You don’t know what it is, so treat it as halogenated. Your manual says so for this lab.']] },
  { id: '7b', name: 'Calorimetry: Hess’s Law', k: 'Measure two heats of reaction, then add them to get a third.', ppe: ['goggles', 'labcoat', 'gloves'], build: 'calorimeter', gear: [
    ['calorimeter', 'Find the nested foam cups.', []],
    ['stirbar', 'This spins at the bottom of the cup. Keep the thermometer clear of it. Find it.', ['hotplate']],
    ['thermometer', 'Find what gives you ΔT.', ['calorimeter', 'hotplate']],
    ['gradcyl', 'Measure 40. mL of solution. Find the tool.', ['buret', 'beaker', 'gradpipet', 'volpipet']],
    ['transferpipet', 'Add the last drops up to the 40 mL line. Find what you use.', ['dropbottle', 'washbottle', 'buret']],
    ['anbalance', 'Weigh the solid copper(II) sulfate to 0.0001 g. Find the balance.', []],
    ['scoopula', 'Find what you scoop the copper(II) sulfate with.', ['forceps', 'weighboat']]],
    safe: [['fumehood', 'You are pouring ammonia solution. Find where its vapor is pulled away from you.', [], 'Ammonia vapor stings your eyes and nose. Your class may spread out across several hoods.'], GOG, ['eyewash', 'Ammonia splashed in someone’s eye. Find where to take them.', EYES[0], EYES[1]]],
    waste: [['wAq', 'Your cup holds a deep blue copper and ammonia solution. Find where it goes.', [], 'Copper and ammonia in water are aqueous waste. Never pour them down the sink.']] },
  { id: '8a', name: 'Emission Spectra', k: 'Look at glowing gases and measure their lines.', ppe: [], gear: [
    ['spectroscope', 'Find what separates a lamp’s light into lines.', []], ['ruler', 'Use this straight edge to draw your calibration line. Find it.', []]],
    safe: [['firstaid', 'You touched the edge of a cracked lamp tube and got a small cut. Tell your instructor, then find this.', []], ['glassbox', 'A gas tube broke, and your instructor swept it up. Find where the glass goes.', ['dustpan']],
      ['sds', 'Find where you look up the hazards of the gases in the tubes.', ['firstaid']]],
    waste: [], short: 1 }
];
const LABS = { '3A': L3, '1A': L1.filter(x => !x.short) };   /* Emission Spectra uses one tool: too few for a set of its own */
const labOf = (course, id) => (LABS[course] || []).find(x => x.id === id);
const slips = L => [].concat(L.gear.map(x => ['gear', x]), L.safe.map(x => ['safe', x]), L.waste.map(x => ['waste', x]));
P.TYPES.lab = { icon: '🧪', label: 'Lab days', can: 'get everything ready for a lab' };
P.TYPES.emg = { icon: '🚨', label: 'Emergencies', can: 'know what to do when something goes wrong' };
P.MORE.clue.lab = p => { const q = p[1].split('-'), L = labOf(q[0], q[1]), s = L && slips(L)[+p[2]]; if (!s) return null; const [part, x] = s;
  if (p[3]) { const a = P.clue(p[3].replace(/~/g, '|')); return a && a.ok.length === 1 && a.ok[0] === x[0] ? { id: x[0], text: a.text, ok: [x[0]], avoid: a.avoid, say: a.say || x[3] || G[x[0]].fact, part, lab: L.id, bring: a.bring || [] } : null; }
  return { id: x[0], text: x[1], ok: [x[0]], avoid: x[2] || [], say: x[3] || G[x[0]].fact, part, lab: L.id, bring: part === 'waste' ? P.WASTE_IDS.slice(0, 4).filter(i => i !== x[0]) : [] }; };
P.MORE.bank.lab = course => [].concat(...LABS[course].map(L => slips(L).map((s, i) => 'lab|' + course + '-' + L.id + '|' + i)));
/* other ways to ask for the same piece in a lab (its name, its uses, its look-alike slips), so the same lab reads differently each time: 'lab|3A-5a|7|use~crucible~0' */
const words = (course, key) => { const p = key.split('|'), q = p[1].split('-'), s = slips(labOf(q[0], q[1]))[+p[2]]; if (!s || s[0] !== 'gear') return [key]; const id = s[1][0];
  return [key].concat(P.bank('use', course).concat(P.bank('twin', course)).filter(k => { const c = P.clue(k); return c.ok.length === 1 && c.ok[0] === id; }).concat('name|' + id).map(k => key + '|' + k.replace(/\|/g, '~'))); };
/* the slips of one lab: safety and waste first, so they always fit; the page puts them in lab order */
function labKeys(course, id, sort) { const L = labOf(course, id), K = slips(L).map((s, i) => [s[0], 'lab|' + course + '-' + id + '|' + i]), g = t => sort(K.filter(k => k[0] === t).map(k => k[1])), s = g('safe'), w = g('waste'), e = g('gear');
  return s.slice(0, w.length ? 1 : 2).concat(w.slice(0, course === '3B' ? 2 : 1), e); }   /* CHEM 3B sorts more waste */

/* ---------- 3. emergencies and safe choices: [text, answer, avoid, why, courses (none = all)] ---------- */
const EMG = [
  ['Acid splashed in your lab partner’s eye. Where do you take them?', 'eyewash', ['shower'], EYES[1]],
  ['Someone rubbed their eye with a dirty glove, and it burns. Where do they go?', 'eyewash', ['shower'], EYES[1]],
  ['A whole beaker of acid spilled down someone’s shirt. Where do they go?', 'shower', ['eyewash'], 'Pull the handle, take off the wet clothes and rinse for at least 15 minutes. Have someone tell your instructor.'],
  ['A small fire is burning inside a beaker. What curved glass can you lay over the top to put it out?', 'watchglass', ['extinguisher', 'fireblanket', 'wiregauze', 'evapdish'], 'With no air, the fire goes out. Keep your hands and face back.'],
  ['A fire on the bench is too big to cover, but still small enough to fight. What do you use?', 'extinguisher', ['fireblanket', 'shower'], 'Pull, Aim at the base, Squeeze, Sweep. If it keeps growing, get everyone out.'],
  ['Your friend’s sleeve caught fire. They stop, drop and roll. What cloth helps smother the flames?', 'fireblanket', ['shower', 'extinguisher', 'labcoat'], 'Don’t let them run, because that feeds the fire. Stop, drop and roll comes first.'],
  ['Someone has a small cut from a chipped tube. You told your instructor. What do you get?', 'firstaid', [], 'Report every cut, even a tiny one.'],
  ['Broken glass is all over the floor. What do you clean it up with?', 'dustpan', ['gloves', 'forceps', 'glassbox', 'tongs'], 'Never use your hands, even in gloves.'],
  ['You swept up a broken flask. Where does the glass go?', 'glassbox', ['dustpan'], 'In the trash, it can cut the person who empties the can.'],
  ['Your reaction is about to make a toxic gas. Where do you run it?', 'fumehood', [], 'Keep the sash at the marked line and your head outside the hood.'],
  ['You have never used this chemical before. Where do you look up its hazards?', 'sds', ['firstaid'], 'Read Section 2 for hazards and Section 4 for first aid, before you start.'],
  ['Your crucible is red hot. Where can you set it down?', 'wiregauze', ['claytriangle', 'hotplate'], 'Hot porcelain can burn paper and crack on a cold counter. Hot things look just like cold things.', '1A 3A'],
  ['You need to warm ethanol, which is flammable. What do you heat it with?', 'hotplate', [], 'Its vapor can catch fire from any open flame, even one across the bench.'],
  ['Never pipet by mouth! What do you use to fill a glass pipet?', 'pipetbulb', ['transferpipet'], 'You could swallow the chemical, or breathe in its vapor.'],
  ['Lab is starting, and your neighbor is still pouring acid. What must be on your face?', 'goggles', ['eyewash', 'labcoat', 'gloves'], 'Regular glasses don’t count, because a splash can go around them.'],
  ['What do you wear over your clothes the whole time, buttoned up?', 'labcoat', ['gloves', 'goggles'], 'It takes the splash, and you can pull it off fast.'],
  ['You are pouring 6 M HCl. What protects your hands?', 'gloves', ['tongs', 'forceps', 'labcoat'], 'If acid gets on a glove, take it off and put on a new one. Take gloves off before you touch your phone or face.'],
  ['The crucible just came off the burner. What do you pick it up with?', 'tongs', ['gloves', 'forceps', 'beakertongs'], 'Thin gloves melt. They don’t protect you from heat.', '1A 3A'],
  ['A beaker of boiling water has to move. What do you grab it with?', 'beakertongs', ['tongs', 'gloves'], 'Their wide jaws hug the whole beaker, so it can’t slip.'],
  ['You are heating a test tube. What do you hold it with?', 'tubeclamp', ['utilityclamp', 'tongs', 'beakertongs'], 'Keep the tube at an angle, move it in the flame, and never point it at anyone.'],
  ['Your beaker has a crack up the side. Where does it go?', 'glassbox', ['dustpan'], 'Never use cracked glass, because heat can make it break.'],
  ['Acid spilled on the bench. What powder neutralizes it?', 'bicarb', [], 'Sodium bicarbonate is a weak base. Sprinkle it on until the fizzing stops, then wipe it up.'],
  ['NaOH spilled on the bench. What neutralizes it?', 'citricacid', [], 'Citric acid is a weak acid. Never use a strong acid on a spill, because it makes a lot of heat.'],
  ['You are pushing a glass tube through a hole in this. Use glycerin first, so the glass can’t snap in your hand. Find it.', 'stopper', [], 'Hold the glass close to the stopper, and twist gently. Don’t push hard.']
];
P.MORE.clue.emg = p => { const e = EMG[+p[1]]; return e ? { id: e[1], text: e[0], ok: [e[1]], avoid: e[2], say: e[3], bring: e[1] === 'bicarb' ? ['citricacid'] : e[1] === 'citricacid' ? ['bicarb'] : [] } : null; };
P.MORE.bank.emg = course => EMG.map((e, i) => (!e[4] || e[4].includes(course)) && 'emg|' + i).filter(Boolean);

/* ---------- 4. chaos levels ----------
   fill: pieces in the room · n: slips · types: what the slips ask · mess: bits of clutter · tilt: chance a piece is tipped or upside down
   ducks: ducklings on the loose · bub: bubbles · swap: the room reshuffles after each slip · dark: lights out · haz: find that many hazards */
const CHAOS = [
  { name: 'A quiet morning', say: 'Everything is in its place. Enjoy it.', fill: 13, n: 4, types: ['name', 'use'], mess: 0 },
  { name: 'Boxes arrive', say: 'A delivery! Now there’s packing paper everywhere.', fill: 20, n: 5, types: ['use', 'name', 'waste'], mess: 7 },
  { name: 'Ducklings get in', say: 'Who left the door open?', fill: 25, n: 5, types: ['use', 'twin', 'shape'], mess: 10, ducks: 4 },
  { name: 'Look-alikes move in', say: 'Every piece brought its twin.', fill: 30, n: 6, types: ['twin', 'twin', 'use'], mess: 12, ducks: 2 },
  { name: 'Things tip over', say: 'Some pieces are crooked. Some are upside down.', fill: 32, n: 6, types: ['use', 'twin', 'emg'], mess: 14, tilt: .45 },
  { name: 'Bubble trouble', say: 'Somebody used way too much soap.', fill: 36, n: 6, types: ['twin', 'use', 'waste'], mess: 14, tilt: .3, bub: 12 },
  { name: 'The hazard pile-up', say: 'Everyone left at once, and nobody cleaned up.', fill: 32, haz: 6, mess: 12, bub: 5 },
  { name: 'Nothing stays put', say: 'After every slip, the whole room moves.', fill: 36, n: 6, types: ['twin', 'use', 'emg'], mess: 14, ducks: 3, swap: 1 },
  { name: 'Lights out', say: 'The power is out. Your flashlight follows you.', fill: 34, n: 6, types: ['use', 'twin', 'name'], mess: 10, dark: 1 },
  { name: 'TOTAL CHAOS', say: 'All of it. At the same time.', fill: 40, n: 8, types: ['twin', 'use', 'emg', 'waste'], mess: 20, tilt: .5, bub: 10, ducks: 5, swap: 1 }
];
/* past level 10 it never ends: random mixes of everything, always at least three troubles at once */
function chaos(n) { if (n <= CHAOS.length) return CHAOS[n - 1]; const r = P.rng('chaos' + n), t = P.shuf(['tilt', 'bub', 'ducks', 'swap', 'dark'], r).slice(0, 3 + (n > 15 ? 1 : 0)), o = { name: 'Chaos forever, level ' + n, say: 'You did this to yourself.', fill: 40, n: 8, types: ['twin', 'use', 'emg', 'waste'], mess: 22 };
  t.forEach(k => { o[k] = { tilt: .55, bub: 13, ducks: 6, swap: 1, dark: 1 }[k]; }); return o; }

const API = { LABS, labOf, labKeys, words, slips, EMG, CHAOS, chaos, DRAINOK, extras: course => Object.keys(G).filter(i => G[i].lab && (/bicarb|citricacid/.test(i) || LABS[course].some(l => slips(l).some(x => x[1][0] === i)))) };
root.PB_LABS = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
