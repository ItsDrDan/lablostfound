# Lab Lost & Found! art brief

Everything is drawn in code first (`art.js`, `scenes.js`). Painted pictures replace pieces one at a time. If a picture is missing, the drawing shows.

**Style block (paste at the top of every request)**
> Original cozy kawaii art for a college chemistry search-and-find game. Clean dark plum outlines (#54405f), pastel colors, soft painted shading, tiny smiling dot-eye faces with pink cheeks. Real chemistry equipment must be drawn accurately. Original characters only: nothing that looks like an existing game, brand, cartoon or mascot. No text unless I give the exact words.

**The cast** (all wear splash goggles, a white lab coat and closed shoes): Otti the otter (stockroom manager, clipboard), a bunny, a frog, a bear, a hedgehog, a duck, and Nib, a tiny shy gray-lavender mouse who hides and wears hats.

| # | Picture | File | Status |
|---|---|---|---|
| 1–4 | Rooms, painted over the empty drawn room (3:2). Same camera and edges, nothing added | source `room-<id>.png` → `tools/cut-rooms.js` → `assets/rooms/` | see README |
| 5 | Logo: Otti holding a big beaker with Nib peeking out, round badge, transparent | `assets/logo.webp` | see README |
| 6 | Mode icons ×5: open book with a beaker; magnifying glass over a flask; calendar page with a sun; checklist on a clipboard; stopwatch | `assets/modes/*.webp` | see README |
| 6b | Mode icons ×5 (v1.2): lab coat with goggles; ring stand with flask and wrench; shield in goggles; dizzy tornado with a duckling; projector screen | `assets/modes/{labs,build,safety,chaos,class}.webp` | see README |
| 7 | Share picture 1200×630 | `share.jpg` | made from the game |
| 8 | Badges ×12, plain round bronze disc, ONE object, no scene | `assets/badges/*.webp` | later |
| 9 | Painted cast cutouts, transparent, full body, front view | `assets/cast/*.webp` | later, only if they beat the drawings |
| 10 | Painted equipment | `PB_ART.pics` → `assets/gear/<id>.webp` | later; the drawings already have correct graduations and stay sharp when zoomed |

**Room request (works well):** upload the empty room picture and say: "Edit this picture. This is a paint-over: keep the exact same size, camera and geometry, so I can lay it over the original and the edges line up. Improve only the surfaces and light. Keep every counter, shelf, board and floor area empty. Add no objects, people, animals or text." Then describe the light.
