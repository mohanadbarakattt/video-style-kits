---
name: pixels
description: Makes a short pixel art video, with small figures written as rows of letters, a small set of colours and woven dots in the sky. Use when someone asks for pixel art, an 8-bit or 16-bit look, a retro game scene, a sprite animation, or a pixel version of a logo, product or story. Works from one web page file.
---

# Pixels

You draw a real pixel art scene in one web page: `pixels.html`, next to this file. It already has the colours, the woven sky and the dark outline. You change the figures, the scene and how it moves.

If you only have this text, the full file is at the end.

## Steps

1. **Ask only what you need:** who or what is in it, what happens, and wide or tall. If they gave you that, start.
2. **Write the move in one line:** "crouches, leaps, eats the firefly, lands". One main action for every 4 seconds.
3. **Copy `pixels.html`** to a new file. Change only `COLORS`, `KEY`, `SPRITES`, `scene()` and the timing lines.
4. **Look at it.** Look at the first moment, the biggest move and the end. Fix what is wrong before you show it.
5. **Hand it over.** "Save video" on the page draws every picture first, then saves one loop as a WebM file. With ffmpeg: `ffmpeg -i pixels.webm -c:v libx264 -crf 12 -pix_fmt yuv420p pixels.mp4`. Keep the quality high, or the pixels smear.

For a phone video, open it with `?w=1080&h=1920` at the end of the address.

## Figures

A figure is rows of letters, one letter for each pixel, and a dot for empty. `KEY` says which colour each letter is.

- Make every row the same length. Count them.
- 16 to 28 pixels wide is enough for a character.
- Draw one full figure for each pose: still, low, in the air. Three poses beat one that slides.
- The outline is added for you, so do not draw it.
- Eyes are at least 2 by 2, dark, with a light part.
- `sprite(pose, x, foot, shut)` puts it on the ground at `foot`. `shut` closes the eyes: it recolours `c` and `k` in the top four rows, so change that line in `sprite` if your eyes are lower.

## The scene

The short side is 120 pixels. 0,0 is the top left. `WW` and `HH` are the full size, `mid` is the middle.

| Call | Use it for |
|---|---|
| `sky(from, to, inks)` | sky, water, any wide area that changes colour |
| `hills(base, height, spacing, start, ink)` | hills, treetops. Far ones first, and lighter |
| `box`, `dot`, `oval`, `ball`, `ring` | the rest |

Place things from `mid`, `WW` and `HH`, never from fixed numbers, so wide and tall both work.

## What makes it look like pixel art

- **Whole pixels only.** Round every place. Never turn or stretch a figure.
- **One pixel size** for everything, text too.
- **Under 20 colours,** and shadows lean to blue or purple, not to black.
- **Woven dots** between two colours, for big areas only. Keep figures flat.
- **The figure is the brightest thing,** on a calm background.

## What makes it move well

- **12 drawings a second.** `STEP` does this. Never smooth it out.
- **Low, up, low.** Crouch before a jump and squash on landing.
- **Small things keep moving:** a blink, water, grass, a light that goes on and off.
- **The end meets the start,** so the loop has no jump. Every timing must be back at 0 by `LOOP`.

## Sound

Short beeps: up for a jump, two quick notes for a catch, a low blip for landing. A simple chip tune under it, quiet.

## Check before you hand it over

- You can tell what the figure is at the size of a stamp.
- No row of a figure is shorter than the others.
- Wide and tall both work, with nothing important cut off.
- The last drawing flows into the first.
- You looked at real pictures of it, not only at the code.

If the page stays empty, open the browser's console: the message gives the line.

Do not copy a character or a game that belongs to someone else. Make a new one.

## Three prompts to start with

> Use the pixels skill. A small knight sits by a fire at night, a moth lands on the helmet, the knight sneezes and the fire jumps. 4 seconds, loops.

> Use the pixels skill. Turn my logo into pixel art. The pixels fall in like rain, land in place and shine once. Tall video for Instagram. The logo is: [describe it or attach it]

> Use the pixels skill. A tiny food cart on a Cairo street at sunset: steam rises, a cat waits, and the cook flips a pancake. Loops.
