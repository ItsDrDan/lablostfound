# Lab Lost & Found!

Search-and-find game for chemistry lab equipment, CHEM 3A, CHEM 1A and CHEM 3B. Current version: 1.4 (live at https://itsdrdan.github.io/lablostfound/; vetted by Dr. Dan 2026-12-22, on the Study Hub and in the Arcade).

Otti the otter runs the stockroom. Read the slip, find the piece in the room, learn what it is for.

- **Files:** `gear.js` (equipment, clues, board builder), `art.js` (every drawing), `scenes.js` (4 rooms and their places), `labs.js` (lab sets, emergencies, chaos levels, 12 lab-only pieces), `labs3b.js` (CHEM 3B lab sets, its 7 lab-only pieces and emergencies), `setups.js` (14 bench pictures: build steps and mistakes), `index.html` (the game), `assets/` (painted rooms and characters).
- **Modes:** 🎓 Gear School (8 lessons) + 🧪 Lab Day (one set per experiment) → 🔎 Stockroom Shift (9 skills × 4 rooms), 📅 Daily Scene, 🔧 Build It, 🦺 Lab Safety, 🌪️ Chaos Shift → 📝 Skill Check + ⏱️ Rush Hour (optional clock). Missed slips come back in 🔁 Review (`ddReplay`).
- **Skills:** names, shapes, uses, look-alikes, readings, setups, waste, safety, mix.
- **Lab Day (v1.2):** `LABS` in `labs.js`. CHEM 3A follows the Spring 2027 manual (10 labs; 4b and 6a use no lab equipment, so they have no set). CHEM 1A follows the make-up labs (10 labs). CHEM 3B (v1.3) follows the OER lab manual, Exp 3 to 15 (13 labs; Exp 1, 2 and the workshops use only model kits, so they have no set).
- **Courses (v1.3):** `c: '3B'` or `c: '1A 3A'` on a piece, kit or setup keeps it to those courses; `WASTE` item [3] and `EMG` item [4] do the same. No `c` = all three.
- **Lab Readiness (v1.3):** `ready.html?course=3A&lab=5a` shows what a class misses most before a lab. It reads the Professor Hub receiver (`?items=1&game=lablostfound`) and sends nothing. Each answer now sends `item` (the clue key, such as `lab|3A-5a|3`), `ver: 'out1'` and `pick` (0 right, 1 wrong, 3 hint or shown). Keep clue numbers stable: add new slips at the end of a lab’s list when you can.
- **Lab Safety (v1.2):** 24 emergencies (29 for CHEM 3B), the hazard hunt, "What's wrong here?" pictures and waste.
- **Build It (v1.2):** 9 setups, plus 2 for CHEM 3B (TLC plate, vitamin C titration). Steps that can go in either order share a group number; a seventh value lists the parts a step needs, so it can also go in early.
- **Chaos Shift (v1.2):** 10 levels (`CHAOS`), then random mixes. Clutter never covers a piece; bubbles and ducklings can't be tapped.
- **Class Hunt (v1.2):** projector mode with squares A1 to H5 and 2 to 4 teams. It saves and reports nothing.
- **Readings (v1.1):** `READS` + `CASES` + `expand()` in `gear.js`, `closeUp()` in `art.js`. Several copies of one tool stand in the room; a tap opens an eye-level close-up, and only "This is the one" counts. Numbers are new every time. Wrong copies come from real mistakes (top edge, wrong end of the scale, one line off, skipped the math). One digit past the lines: 100-mL cylinder and thermometer to tenths, 10-mL cylinder and buret to hundredths.
- **Fairness rules:** each clue lists the pieces that would also fit (`avoid`), and the board never shows them. Glassware is empty in safety hunts, because an unlabeled liquid would be a hazard too. Nothing hides more than 30% behind something else.
- **Deep links:** `?course=1A|3A|3B`, `&mode=school|labs|shift|daily|build|safety|chaos|class|check|rush`, `&lab=5a`, `&topic=emg|haz|fault|waste`, `&setup=titration`, `&level=1..`, `&skill=…`, `&scene=lab|stock|after|demo`, `&lesson=1..8`, `&try=<clue key>`, `&mute=1`.
- **Vetting:** `vet.html` lists every clue with its answer and a link. Rebuild it with `node tools/make-vet.js`.
- **Checks:** `tools/check.js` (clues and boards), `tools/check-visible.js` (every piece can be seen), `tools/check-play.js` (plays it at six screen sizes; run parts `a` and `b` at the same time to save time).
- **Painted rooms:** see `ART-BRIEF.md`; `tools/cut-rooms.js` cuts them into layers. If a picture can't load, the drawn room shows instead. Done 2026-12-22: 4 rooms, logo, 10 mode icons (`mode-icons-2.png` has the 5 for v1.2). Full-size originals: `Study Games/Lab Lost and Found art source/`.
- **Dr. Dan's calls (2026-12-22):** CHEM 3A 1a and 9a: lab coat yes, goggles up to the instructor. Dry citric acid in 7a: aqueous waste or the sink. CHEM 1A: students spread out across the hoods; gloves for acids, bases and anything harmful to skin. Eyewash: 15 minutes, then medical care if needed. Used TLC plates usually go in the trash, so no slip asks for them.
- **Waste by class (Dr. Dan, 2026-12-22):** CHEM 3A sorts aqueous, solid and broken glass only; the two organic containers never appear in its rooms. CHEM 1A sorts what its own labs make. CHEM 3B gets the full organic set. `tools/check.js` enforces it.
- **Variety (v1.4):** Lab Day asks for the same piece in different ways (`PB_LABS.words`), slips come in random order, and the room is never the same twice in a row.
