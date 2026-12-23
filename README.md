# Lab Lost & Found!

Search-and-find game for chemistry lab equipment, CHEM 3A and CHEM 1A. Current version: 1.2 (1.1 live since 2026-12-22 at https://itsdrdan.github.io/lablostfound/; hidden from the Study Hub until Dr. Dan vets it).

Otti the otter runs the stockroom. Read the slip, find the piece in the room, learn what it is for.

- **Files:** `gear.js` (equipment, clues, board builder), `art.js` (every drawing), `scenes.js` (4 rooms and their places), `labs.js` (lab sets, emergencies, chaos levels, 12 lab-only pieces), `setups.js` (11 bench pictures: build steps and mistakes), `index.html` (the game), `assets/` (painted rooms and characters).
- **Modes:** 🎓 Gear School (8 lessons) + 🧪 Lab Day (one set per experiment) → 🔎 Stockroom Shift (9 skills × 4 rooms), 📅 Daily Scene, 🔧 Build It, 🦺 Lab Safety, 🌪️ Chaos Shift → 📝 Skill Check + ⏱️ Rush Hour (optional clock). Missed slips come back in 🔁 Review (`ddReplay`).
- **Skills:** names, shapes, uses, look-alikes, readings, setups, waste, safety, mix.
- **Lab Day (v1.2):** `LABS` in `labs.js`. CHEM 3A follows the Spring 2027 manual (10 labs; 4b and 6a use no lab equipment, so they have no set). CHEM 1A follows the make-up labs (10 labs).
- **Lab Safety (v1.2):** 24 emergencies, the hazard hunt, 34 "What's wrong here?" pictures and waste.
- **Build It (v1.2):** 9 setups. Steps that can go in either order share a group number.
- **Chaos Shift (v1.2):** 10 levels (`CHAOS`), then random mixes. Clutter never covers a piece; bubbles and ducklings can't be tapped.
- **Class Hunt (v1.2):** projector mode with squares A1 to H5 and 2 to 4 teams. It saves and reports nothing.
- **Readings (v1.1):** `READS` + `CASES` + `expand()` in `gear.js`, `closeUp()` in `art.js`. Several copies of one tool stand in the room; a tap opens an eye-level close-up, and only "This is the one" counts. Numbers are new every time. Wrong copies come from real mistakes (top edge, wrong end of the scale, one line off, skipped the math). One digit past the lines: 100-mL cylinder and thermometer to tenths, 10-mL cylinder and buret to hundredths.
- **Fairness rules:** each clue lists the pieces that would also fit (`avoid`), and the board never shows them. Glassware is empty in safety hunts, because an unlabeled liquid would be a hazard too. Nothing hides more than 30% behind something else.
- **Deep links:** `?course=1A|3A`, `&mode=school|labs|shift|daily|build|safety|chaos|class|check|rush`, `&lab=5a`, `&topic=emg|haz|fault|waste`, `&setup=titration`, `&level=1..`, `&skill=…`, `&scene=lab|stock|after|demo`, `&lesson=1..8`, `&try=<clue key>`, `&mute=1`.
- **Vetting:** `vet.html` lists every clue with its answer and a link. Rebuild it with `node tools/make-vet.js`.
- **Checks:** `tools/check.js` (clues and boards), `tools/check-visible.js` (every piece can be seen), `tools/check-play.js` (plays it at six screen sizes; run parts `a` and `b` at the same time to save time).
- **Painted rooms:** see `ART-BRIEF.md`; `tools/cut-rooms.js` cuts them into layers. If a picture can't load, the drawn room shows instead. Done 2026-12-22: 4 rooms, logo, 10 mode icons (`mode-icons-2.png` has the 5 for v1.2). Full-size originals: `Study Games/Lab Lost and Found art source/`.
