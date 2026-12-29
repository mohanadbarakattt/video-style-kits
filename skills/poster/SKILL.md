---
name: poster
description: Makes a short video that looks like an old printed poster that moves, with sun rays, printed dots, thick dark lines, a cream cut-out edge and a big word. Use when someone asks for a retro, vintage, fight, travel, circus or screen-print poster look, halftone dots, or a poster version of a logo, product or announcement. Works from one web page file.
---

# Poster

You draw a printed poster that moves, in one web page: `poster.html`, next to this file. It already has the inks, the printed dots, the cream edge and the line that sits a little off. You change what is on the poster and how it moves.

If you only have this text, the full file is at the end.

## Steps

1. **Ask only what you need:** who or what is on it, the one word it shouts, and wide or tall. If they gave you that, start.
2. **Write the move in one line:** "breathes in, throws its head back, crows, the word slams in". One main action for every 4 seconds.
3. **Copy `poster.html`** to a new file. Change only `INK`, `scene()` and the timing lines at the top of it.
4. **Look at it.** Look at the first moment, the biggest move and the end. Fix what is wrong before you show it.
5. **Hand it over.** "Save video" on the page draws every picture first, then saves one loop as a WebM file. With ffmpeg: `ffmpeg -i poster.webm -c:v libx264 -pix_fmt yuv420p poster.mp4`.

For a phone video, open it with `?w=1080&h=1920` at the end of the address.

## Building things

The middle of the picture is 0,0. The short side is 1000 wide. Down is plus.

| Call | What it does |
|---|---|
| `rays(angle, count, ink)` | the sun behind everything. Use an even count |
| `disc(x, y, r, ink)` | the plain circle that the figure stands in front of |
| `dots(ink, amount)` | printed dots over the background. `amount(x, y)` is 0 for none, 1 for solid |
| `cut(x, y, draw)` | everything drawn inside gets one cream edge, like a paper cut-out |
| `shape(ink, path)` | one flat colour with a dark line. Use `null` for a line only |
| `shade(ink, path, amount)` | dots inside a shape, for its dark side |
| `turn(x, y, angle, draw)` | swings a part from a joint: a neck, an arm, a beak |
| `word(text, x, y, size, show, ink)` | the big word on a band. `show` goes from 0 to 1 |

- Draw back to front. A new shape hides the lines behind it.
- Keep `shape`, `shade` and `turn` inside `cut`, or the figure loses its edge.
- 8 to 20 shapes make a figure. Use long curves, not many small ones.

## What makes it look printed

- **Five inks.** Paper, one dark, one yellow, one red, one blue or green. No sixth colour: mix two with dots.
- **Shade with dots only.** Never a soft gradient, never a see-through shadow.
- **One light side.** All the dots grow the same way, down and to the left in the starter.
- **The line sits a little off.** `cut` does this. Do not straighten it.
- **One figure, one circle, one word.** Leave the rays empty.

## What makes it move well

- **12 drawings a second.** `STEP` does this. Never smooth it out.
- **Dip before the big move.** The starter's `breath` goes down before `back` goes up.
- **The word lands with the move,** not before it, and stays for at least one second.
- **Rays turn slowly,** by a whole number of ray pairs each loop, so the end meets the start.
- Every other timing must be back at 0 by `LOOP`.

## Sound

A drum hit and a cymbal when the word lands, a brass stab or a crowd under it. Nothing soft.

## Check before you hand it over

- You can tell what the figure is from its outline alone.
- The word is spelled right and nothing is cut off, wide and tall.
- The last drawing flows into the first.
- You looked at real pictures of it, not only at the code.

If the page stays empty, open the browser's console: the message gives the line.

Do not copy a real poster, a film title or a character that belongs to someone else. Make a new one.

## Three prompts to start with

> Use the poster skill. A strong octopus lifts eight dumbbells, breathes in, then lifts them all at once. The word is LIFT. Tall video for Instagram.

> Use the poster skill. Turn my logo into an old travel poster. The sun rises behind it and the word is my city. The logo is: [describe it or attach it]

> Use the poster skill. A coffee pot jumps, pours a cup and lands. The word is OPEN. Red, cream and dark blue, 4 seconds, loops.
