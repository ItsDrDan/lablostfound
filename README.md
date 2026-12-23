# Lab Lost & Found!

Search-and-find game for chemistry lab equipment, CHEM 3A and CHEM 1A. Current version: 1.1 (1.0 live since 2026-12-22 at https://itsdrdan.github.io/lablostfound/; hidden from the Study Hub until Dr. Dan vets it).

Otti the otter runs the stockroom. Read the slip, find the piece in the room, learn what it is for.

- **Files:** `gear.js` (equipment, clues, board builder), `art.js` (every drawing), `scenes.js` (4 rooms and their places), `index.html` (the game), `assets/` (painted rooms and characters).
- **Modes:** 🎓 Gear School (8 lessons) → 🔎 Stockroom Shift (9 skills × 4 rooms) + 📅 Daily Scene → 📝 Skill Check + ⏱️ Rush Hour (optional clock). Missed slips come back in 🔁 Review (`ddReplay`).
- **Skills:** names, shapes, uses, look-alikes, readings, setups, waste, safety, mix.
- **Readings (v1.1):** `READS` + `CASES` + `expand()` in `gear.js`, `closeUp()` in `art.js`. Several copies of one tool stand in the room; a tap opens an eye-level close-up, and only "This is the one" counts. Numbers are new every time. Wrong copies come from real mistakes (top edge, wrong end of the scale, one line off, skipped the math). One digit past the lines: 100-mL cylinder and thermometer to tenths, 10-mL cylinder and buret to hundredths.
- **Fairness rules:** each clue lists the pieces that would also fit (`avoid`), and the board never shows them. Glassware is empty in safety hunts, because an unlabeled liquid would be a hazard too. Nothing hides more than 30% behind something else.
- **Deep links:** `?course=1A|3A`, `&mode=school|shift|daily|check|rush`, `&skill=…`, `&scene=lab|stock|after|demo`, `&lesson=1..8`, `&try=<clue key>`, `&mute=1`.
- **Vetting:** `vet.html` lists every clue with its answer and a link. Rebuild it with `node tools/make-vet.js`.
- **Checks:** `tools/check.js` (clues and boards), `tools/check-visible.js` (every piece can be seen), `tools/check-play.js` (plays it at six screen sizes).
- **Painted rooms:** see `ART-BRIEF.md`; `tools/cut-rooms.js` cuts them into layers. If a picture can't load, the drawn room shows instead. Done 2026-12-22: 4 rooms, logo, 5 mode icons. Full-size originals: `Study Games/Lab Lost and Found art source/`.
