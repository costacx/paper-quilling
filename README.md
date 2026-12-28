# Paper Quilling

**A paper quilling skill for AI agents.** Long strips of paper that stand on their edge: they roll, pinch, bend and fill a shape until there is no hole. Seen from above, with real walls, shadows and the pale edge of the paper. All of it moves: a strip can roll itself, a roll can blink, and a word can grow round its own line. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="Two white strips of paper roll themselves and become eyes. Lines and hundreds of small rolls build a robot round them, a crest opens, its belly unrolls as a spring and the signature is written in paper"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. Two strips of paper roll themselves on a white table, and they are two eyes. They blink, by pinching. A strip draws a window round them, and then hundreds of small rolls arrive as wheels and fill a head and a body. In the second row a crest opens as a fan, and the robot dances. The big roll of its belly was too tight: it jumps out of its place, and the paper goes up to write the signature.

## Install

```bash
npx skills add costacx/paper-quilling
```

Or copy `skills/paper-quilling/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the paper-quilling skill. Vertical 10-second paper quilling video: strips of paper roll into candles, a cake and the number 7. At the end the flames, that are pinched rolls, go out one by one. No prices.

> Use the paper-quilling skill. A long green strip bends, and it is a cup. Then small rolls go up from it as steam.

More prompts, and a step-by-step guide, in the [mini manual](skills/paper-quilling/MANUAL.md).

## What it does

- **Strips with real walls:** pale edge, bright side and a dark foot, as folded paper.
- **Rolls** that are tight, loose, with a hole, or pinched into an eye or a petal.
- **A strip that rolls itself,** from straight to finished.
- **It fills any shape,** with big rolls first and then smaller ones, without crossing.
- **Rows along a line,** for frames, manes and scales.
- **Hundreds of pieces** that arrive as wheels, each one at its second.
- **Letters** with walls outside and rolls inside.
- **A lens that leans,** so you see how tall the paper is.
- **MP4 export** in any size, with paper, a toy piano and a spring.

## Frames

| | | |
|---|---|---|
| ![Two strips have become two eyes](media/frame-1.jpg) | ![The crest is open](media/frame-2.jpg) | ![The belly is empty, and the words are written](media/frame-3.jpg) |

## A second example

![Five frames of a fish that fills itself with pinched rolls of paper in all colours and makes bubbles](media/example-2.jpg)

A fish with scales of pinched paper, fins that open as a fan, and bubbles that are small rolls. The scene is in [`examples/fish.js`](skills/paper-quilling/examples/fish.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/paper-quilling/scripts/requirements.txt
python3 skills/paper-quilling/scripts/capture.py skills/paper-quilling/assets sheet   # contact sheet
python3 skills/paper-quilling/scripts/capture.py skills/paper-quilling/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/paper-quilling/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
