---
name: paper-quilling
description: >-
  Builds paper quilling animations and videos in code with three.js: strips of coloured paper that stand on edge, roll
  into coils, pinch into petals, fill silhouettes and write letters, seen from above with real depth and soft shadows,
  exported as MP4 (vertical 9:16 or any size). Use when something should look like quilling, paper filigree or rolled
  paper strips, or when the user asks for filigrana de papel. Not for paper pop-up books, cut-out collage, origami, or
  cardboard.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Paper Quilling

Quilling is **drawing with the edge of the paper**. A strip has almost no width and a lot of height. `assets/quill.js` has the strips and the rolls, `assets/stage.js` the light and the lens, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **No holes.** If you can see much of the table inside a shape, it needs more rolls.
2. **Outline first.** A strong wall holds the shape, and a second one inside in a lighter colour.
3. **Pieces with an order:** a row of petals that look out, a big roll in the middle, small ones in the corners.
4. **Colour goes round.** The neighbour of a blue roll is green or violet, as in a rainbow.
5. **Dark paper below, bright paper above.** It makes each roll clear.
6. **White table and soft light** from one corner. The shadow says how tall the paper is.
7. **Show the hand.** Rolls begin as strips, so let the audience see one roll itself.

## Steps

1. **Choose a simple silhouette.** Animals, letters and round robots are good.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw the outline** with `curve` or `box`, and put a `sheet` below it and two `strip` walls.
4. **Fill it:** `along` for rows, `fill` for the rest. Each place becomes a roll with `many.add`.
5. **Write `act(t, studio)`:** groups first, then lines with `.draw(k)`, then the rolls with `many.update`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/fish.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Rolls travel as wheels:** they turn while they move, and stop turning when they arrive.
- **A blink is a pinch.** `roll` with `pinch` from 0 to 1 and back, in a fifth of a second.
- **Lines draw themselves** at one speed, and the next one begins before the end.
- **A tight roll wants to open.** Hold it, and then let it jump.
- **The lens leans slowly** from one side to the other. It is the best way to show the height.

## Before rendering

- [ ] Each roll touches something: a wall or another roll.
- [ ] No roll crosses a wall.
- [ ] You see the sides of the paper, not only its edge.
- [ ] The face is clear: white eyes on a dark paper.
- [ ] For vertical social video: the words are in the upper third, and nothing important touches the edges.

## Do not

- Use only round rolls. Pinch a third of them.
- Paint a flat colour where there should be paper.
- Make the paper lie flat on the table.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
