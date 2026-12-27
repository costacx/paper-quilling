# Mini manual

## 1. Make your first piece

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/fish.js`:

```js
// fish.js: second example. A fish with scales of pinched paper. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, sway } from './stage.js';
import { group, strip, sheet, curve, oval, roll, crowd, along, fill, rainbow, rnd, seed } from './quill.js';
const { sin, PI, max } = Math, fish = group(0.2, 0.2), many = crowd(), BODY = curve([[-2.2, 0], [-1.3, 1.05], [0.2, 1.45], [1.6, 0.95], [2.3, 0], [1.6, -0.95], [0.2, -1.45], [-1.3, -1.05]], true), small = (k) => BODY.map(([x, y]) => [x * k, y * k]);
const back = sheet(BODY, '#0f5a8a', fish), out = strip([...BODY, BODY[0]], 'navy', fish, { tall: 0.76 }), two = strip([...small(0.955), small(0.955)[0]], 'sky', fish, { tall: 0.68 }); seed(2);
along(small(0.8), 0.27).forEach(([x, y, a], i, L) => many.add({ x, y, r: 0.27, pinch: 1, turn: a, color: rainbow(i / L.length), part: fish, at: 0.8 + i * 0.02 })); for (const [x, y, r] of fill(small(0.62), { holes: [[0.95, 0.12, 0.5]], big: 0.3, small: 0.06 })) many.add({ x, y, r, color: rainbow(0.05 + 0.3 * (x + 1.4) / 2.8 + rnd(-0.04, 0.04)), part: fish, turn: rnd(0, 6), at: 1.2 + rnd(0, 0.8) });
const eye = group(0.95, 0.12, fish), white = strip(roll(0.44, { hole: 0.32 }), 'white', eye, { tall: 0.74 }); sheet(oval(0, 0, 0.42), '#fff6dc', eye, [], 0.05); const dark = strip(roll(0.2, { gap: 0.042 }), '#0c1a3c', eye, { tall: 0.6, pale: 0.12 });
const fin = (x, y, turn, n, r, k0) => { const g = group(x, y, fish); return Array.from({ length: n }, (_, i) => { const q = group(0, 0, g); strip(roll(r, { pinch: 1, slide: 0.3 }).map(([a, b]) => [a + r * 1.3, b * 0.95]), rainbow(k0 + i * 0.06), q); return { q, a: turn + (i - (n - 1) / 2) * 0.34, i }; }); }, fins = [fin(-2.1, 0, PI, 6, 0.62, 0.5), fin(0.1, 1.38, PI * 0.62, 4, 0.36, 0.7), fin(-0.1, -1.38, -PI * 0.62, 3, 0.32, 0.62)]; const bubbles = Array.from({ length: 9 }, (_, i) => many.add({ x: 2.7, y: 0, r: 0.13 + 0.03 * (i % 4), color: ['sky', 'mint', 'cream'][i % 3], at: 0, bubble: i })), weed = [-2.9, -2.3, 2.4, 3.0].map((x, i) => strip([[0, 0], [0, 1]], ['green', 'lime', 'teal', 'green'][i])); many.ready();
run({ dur: 6, sounds: [[0.1, 'rub', 0.5, 0.8], ...Array.from({ length: 20 }, (_, i) => [0.8 + i * 0.07, 'pluck', 0.3, 60 + [0, 4, 7, 11, 12][i % 5] + 12 * Math.floor(i / 10)]), ...Array.from({ length: 6 }, (_, i) => [2.6 + i * 0.5, 'drop', 0.5])], act(t, studio) {
  const line = (a, d) => ease(ramp(t, a, d)); fish.position.set(0.1 + 0.25 * sway(t, 5), 0.3 + 0.18 * sway(t, 3), 0); fish.rotation.z = 0.07 * sway(t, 3, 0.2); out.draw(line(0.1, 0.8)); two.draw(line(0.3, 0.8)); back.visible = t > 0.8; const k = pop(t, 1.6, 0.4); eye.scale.set(max(0.01, k), max(0.01, k), 1); dark.position.set(0.1 * sin(t * 2), 0.05, 0); fins.forEach((F, j) => F.forEach(({ q, a, i }) => { const p = pop(t, 1.3 + j * 0.3 + i * 0.06, 0.35); q.visible = p > 0; q.scale.set(max(0.01, p), max(0.01, p), 1); q.rotation.z = a + (j ? 0.1 : 0.24) * sin(t * 6 - i * 0.3); }));
  weed.forEach((w, i) => w.bend(curve([[0, 0], [0.25 * sin(t * 1.6 + i), 1.1], [0.35 * sin(t * 1.6 + i + 0.8), 2.1 + i % 2]])).position.set([-2.9, -2.3, 2.4, 3.0][i], -6.4, 0)); many.update((e, i) => { if (e.bubble !== undefined) { const u = ((t - 2.4) * 0.45 + 9 - e.bubble * 0.23) % 1; return t < 2.4 + e.bubble * 0.2 ? { k: 0 } : { x: 2.9 + 0.2 * sin(u * 9 + i), y: 0.4 + 5.6 * u, turn: t * 3, k: Math.min(1, u * 6) }; } const q = ease(ramp(t, e.at, 0.5)); return q > 0 ? { x: e.x - 3 * (1 - q), y: e.y + 2 * (1 - q) * sin(i), turn: e.turn + 6 * (1 - q), k: q } : { k: 0 }; }); studio.shot = { x: 0, y: 0, zoom: 1.02, lean: [0.12 * sway(t, 7), -0.16] };
} });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 1 2.9 5 8 12.8`. Render it: `python3 scripts/capture.py FOLDER video`.

**The picture is about 7.2 units wide and 12.8 tall,** with (0, 0) in the middle. x goes to the right and y goes up. The paper stands towards you. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `strip(points, color, parent, {tall, thick, pale})` | a strip along a line. `.draw(k)` shows a part of it, `.bend(points)` gives it another shape |
| `sheet(line, color, parent, holes)` | flat paper inside a closed line |
| `curve(points, closed)` `oval(x, y, a, b)` `box(x, y, w, h, corner)` | lines |
| `roll(r, {gap, pinch, turn, slide, hole})` | the line of a roll. `pinch` 1 is an eye with two points |
| `rolling(x, y, r, k, from, long)` | a strip that rolls itself: 0 is straight, 1 is finished |
| `crowd()` | many rolls: `.add({x, y, r, color, pinch, turn, part})`, then `.ready()`, then `.update(f)` in each picture |
| `fill(line, {holes, big, small})` | places for rolls inside a shape: `[[x, y, r], …]` |
| `along(line, step)` | places in a row: `[[x, y, angle], …]` |
| `letters(text, x, y, h, {gap, wide})` | the outlines and holes of each letter |
| `group(x, y, parent)` `rainbow(k)` | a part that moves, and a colour of the round |

**Papers:** `navy` `blue` `sky` `teal` `mint` `green` `lime` `yellow` `orange` `coral` `red` `pink` `magenta` `purple` `violet` `cream` `white`, or your own colour.

**The lens:** `studio.shot = { x: 0, y: 0, zoom: 1, lean: [0.1, -0.17] }`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A leaf full of rolls

```js
const LEAF = curve([[-1.5, 0], [0, 1], [1.6, 0], [0, -1]], true), many = crowd();
sheet(LEAF, 'green'); const wall = strip([...LEAF, LEAF[0]], 'lime');
fill(LEAF.map(([x, y]) => [x * 0.95, y * 0.95]), { big: 0.35 }).forEach(([x, y, r], i) => many.add({ x, y, r, color: rainbow(0.25 + 0.01 * i), at: i * 0.03 }));
many.ready();
const act = (t) => { wall.draw(ease(ramp(t, 0, 1))); many.update((e) => ({ turn: t, k: ease(ramp(t, 0.8 + e.at, 0.4)) })); };
```

## 4. A strip that becomes an eye

`eye.bend(rolling(0, 0, 0.5, ease(ramp(t, 0, 1.2)), Math.PI, 5))`: it comes from the left, five units long. Then `eye.bend(roll(0.5, { hole: 0.35, pinch: 0 }))`, and move a small dark roll inside.

## Prompts to copy

**A birthday**
> Use the paper-quilling skill. Vertical 10-second paper quilling video: strips of paper roll into candles, a cake and the number 7. At the end the flames, that are pinched rolls, go out one by one. No prices.

**A tea shop**
> Use the paper-quilling skill. A long green strip bends, and it is a cup. Then small rolls go up from it as steam.

**A nature page**
> Use the paper-quilling skill. A hummingbird builds itself from pinched rolls in front of a flower that opens.

**A wedding card**
> Use the paper-quilling skill. Two white strips meet, roll together and become two names and one heart.

**A still**
> Use the paper-quilling skill. One vertical paper quilling picture: a whale full of blue and green rolls on white card, seen from above with soft daylight. No words.

To correct a result, name the piece and the change: "It looks empty":: A smaller `small` in `fill`, or a darker `sheet` below.
"It looks like cables":: More height, `tall: 0.8`, and a smaller `thick`.
"I do not see that it is paper":: Lean the lens more, and leave a white table round it.
"Too many colours":: Use only a part of the round: `rainbow(0.05 + 0.2 * k)`.
"More delicate":: `gap: 0.06`, smaller rolls and pastel papers.
"The rolls are all the same":: Mix three sizes, and pinch the ones that are near the wall..

## If it does not look right

| You see | Do this |
|---|---|
| Black page| Open it from a server, not as a file. The capture script does this. |
| No rolls| Call `many.ready()` after the last `add`, and `many.update` in each picture. |
| `fill` gives nothing| The line has to be closed, and its shape bigger than `small`. |
| Small letters have no holes| Use less `tall` for them. The walls hide the inside. |
| A strip is cut| The points jump. Keep them in order, and not far from each other. |
