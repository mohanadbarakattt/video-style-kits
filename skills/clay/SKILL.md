---
name: clay
description: Makes a short video that looks like real stop-motion clay, with soft figures, finger marks and moves done by hand. Use when someone asks for claymation, a clay animation, plasticine, a clay character, or a clay version of a logo, product or story. Works from one web page file, with no 3D program.
---

# Clay

You draw a real 3D clay scene in one web page: `clay.html`, next to this file. It already has the light, the finger marks and the hand-moved timing. You change what is in the scene and how it moves.

If you only have this text, the full file is at the end.

## Steps

1. **Ask only what you need:** who or what is in it, what happens, and wide or tall. If they gave you that, start.
2. **Write the move in one line:** "crouches, jumps, lands, waves". One main action for every 4 seconds.
3. **Copy `clay.html`** to a new file. Change only `scene()`, the colours and the timing lines at the top of it.
4. **Look at it.** Open the file and look at the first moment, the biggest move and the end. Fix what is wrong before you show it.
5. **Hand it over.** "Save video" on the page draws every picture first, then saves one loop as a WebM file. With ffmpeg: `ffmpeg -i clay.webm -c:v libx264 -pix_fmt yuv420p clay.mp4`.

For a phone video, open it with `?w=1080&h=1920` at the end of the address.

## Building things

Think of what hands would do: roll it, squash it, press it on.

| Shape | Use it for |
|---|---|
| `egg(p, radii)` | bodies, heads, leaves, stones, cheeks |
| `ball(p, r)` | eyes, berries, treetops |
| `roll(p, a, b, r1, r2)` | arms, legs, trunks, stems, eyebrows |
| `slab(p, half_size, corner)` | houses, books, letters, phones |

- `put(s, colour, d)` presses a separate lump on. Use it for eyes, spots and buttons.
- `blend(s, colour, d, k)` smears two lumps together. `k` of 0.03 to 0.15. Use it for arms into bodies and trunks into the ground.
- Move a thing with `p - vec3(x, y, z)`. The ground is y 0, the wall is z 6.4, the camera looks from z -6.6. Lower z is closer.
- Wrap each group in `far` and `skip`, as in the file. The ball must be bigger than the whole group, moves included. If a part vanishes, the ball is too small.
- 5 to 9 things in a scene is enough. Every thing you add slows the page.

## What makes it look like clay

- **Thick, round and a bit wrong.** No thin lines, no sharp corners, no perfect copies. Make the left and the right side differ a little.
- **Few colours.** Four to six, warm and a little dusty. One bright colour, on the main figure only.
- **Finger marks.** `skin()` makes them. Keep it, and do not make it stronger: it should show in the light and nowhere else.
- **One big soft lamp** from the upper left, and real shadows on the ground.
- **Eyes sell it.** Big white balls, a black dot, one tiny white shine. Add a blink.

## What makes it move like clay

- **12 drawings a second.** `STEP` does this. Never smooth it out.
- **Squash and stretch.** Down before a jump, long in the air, flat on landing. Keep the volume: when it gets shorter, make it wider. The starter's `tall` shows how.
- **Hold.** Leave 4 to 8 drawings still after a big move.
- **Something answers.** When it lands, the leaves shake.
- **The end meets the start,** so the loop has no jump. Every timing must be back at 0 by `LOOP`.

## Sound

Clay has no sound of its own, so add soft ones: a finger press for steps, a small pop when something appears, a dull thud for landing. A ukulele, a marimba or pizzicato strings under it, quiet.

## Check before you hand it over

- The figure stands out from the background with your eyes half shut.
- Nothing cuts through the ground or vanishes in the biggest move.
- The last drawing flows into the first.
- You looked at real pictures of it, not only at the code.

If the page stays black, open the browser's console: the message gives the line in the shader. The first start takes up to 15 seconds on a laptop, and saving a tall video can take a minute.

Do not copy a character that belongs to someone else. Make a new one.

## Three prompts to start with

> Use the clay skill. A round blue bird sits on a branch, a snowflake lands on its beak, it sneezes and all the snow falls off the branch. 4 seconds, loops.

> Use the clay skill. Turn my logo into clay. The pieces roll in, press together and bounce once. Tall video for Instagram. The logo is: [describe it or attach it]

> Use the clay skill. A clay coffee cup wakes up, stretches, steam comes out as little clay curls, and it winks. Warm kitchen colours, 4 seconds, loops.
