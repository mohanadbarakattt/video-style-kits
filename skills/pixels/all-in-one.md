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

## The starter file: pixels.html

```html
<!doctype html>
<!-- Pixels style starter. Open it in a browser. Change COLORS, SPRITES, scene() and the timing lines; leave the rest.
     MIT licence, github.com/mohanadbarakattt/video-style-kits -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Pixels scene</title>
<style>html,body{margin:0;height:100%;background:#1d1a17;display:grid;place-items:center}canvas{max-width:100vw;max-height:100vh;image-rendering:pixelated}button{position:fixed;right:16px;bottom:16px;font:600 16px system-ui;padding:12px 18px;border:0;border-radius:10px;background:#fff}</style></head>
<body><canvas id="c"></canvas><button id="save">Save video</button>
<script>
// Page options: ?w=1080&h=1920 for a phone video.
const ask = new URLSearchParams(location.search), W = +(ask.get('w') || 1280), H = +(ask.get('h') || 720), LOOP = 4;
const STEP = 12; // drawings a second
const c = document.getElementById('c'); c.width = W; c.height = H; const g = c.getContext('2d');
const ease = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };   // 0 before a, 1 after b
const bump = (a, b, t) => Math.sin(Math.min(1, Math.max(0, (t - a) / (b - a))) * Math.PI);                          // up and back down

// ---------- the colours. Every picture is snapped to these, so keep it under 20 ----------
const COLORS = { ink: '#14122b', night: '#231f4b', dusk: '#43357a', plum: '#7a4a8f', rose: '#c9677f', peach: '#f2a773', moon: '#fbe9b7', deep: '#16324f', water: '#1f5570', shine: '#4f97a3',
  moss: '#1f4a3c', leaf: '#2f7d4f', lime: '#8ccf5a', cream: '#f4f1d6', red: '#d8484f', glow: '#ffd84d' };

// ---------- the figures, one letter for each pixel. A dark outline is added for you ----------
const KEY = { g: 'leaf', l: 'lime', d: 'moss', c: 'cream', k: 'ink', r: 'red', y: 'glow' };
const SPRITES = {
  sit: [
    '....lll.......lll...',
    '...lcccl.....lcccl..',
    '...lckkl.....lckkl..',
    '..llckkllllllllckkl.',
    '..lllllllllllllllll.',
    '.lllllllllllllllllll',
    '.llkllllllllllllllkl',
    '.lllkkkkkkkkkkkkkkll',
    '..lllccccccccccclll.',
    '.gglcccccccccccclgg.',
    'ggglcccccccccccclggg',
    'gdglccccccccccccgdgg',
    'gdgglccccccccccggdgg',
    'ggggllccccccccllgggg',
    '.llll.ll....ll.llll.'],
  low: [
    '....lll.......lll...',
    '...lcccl.....lcccl..',
    '...lckkl.....lckkl..',
    '.lllckkllllllllckkll',
    'llllllllllllllllllll',
    'llkllllllllllllllkll',
    'lllkkkkkkkkkkkkkklll',
    'gglccccccccccccclggg',
    'gdgglccccccccccggdgg',
    'llllllccccccccllllll'],
  leap: [
    '....lll.......lll...',
    '...lcccl.....lcccl..',
    '...lkkcl.....lkkcl..',
    '..llkkcllllllllkkcl.',
    '..lllllllllllllllll.',
    '.lllllkkkkkkkkklllll',
    '.llllkrrrrrrrrrkllll',
    '..llllkrrrrrrrkllll.',
    'l..lllckkkkkkkcll..l',
    'll.llcccccccccccl.ll',
    '.lllcccccccccccclll.',
    '...lcccccccccccccl..',
    '..gglcccccccccclgg..',
    '..ggglccccccccl.ggg.',
    '.ggg...........ggg..',
    '.gg.............gg..',
    '.gg.............gg..',
    'lll.............lll.'],
};

// ---------- the scene. Whole pixels only: the short side is 120, 0,0 is the top left ----------
function scene(t) {
  const crouch = ease(.6, .8, t) * (1 - ease(1.0, 1.05, t)), air = Math.min(1, Math.max(0, (t - 1.05) / .95)), high = air > 0 && air < 1 ? 4 * air * (1 - air) : 0;
  const land = ease(1.98, 2.0, t) * (1 - ease(2.15, 2.3, t)), fed = ease(1.5, 1.52, t) * (1 - ease(3.4, 3.5, t));
  const shore = Math.round(HH * .62), mid = WW >> 1, dip = Math.round(land * 3 + crouch), pad = shore + Math.round((HH - shore) * .5), moon = mid + Math.min(56, (WW >> 1) - 20), side = Math.min(78, (WW >> 1) - 12);

  sky(0, shore, ['night', 'dusk', 'plum', 'rose', 'peach']);
  for (const [x, y, k] of STARS) if (y < shore * .5 && (k + Math.floor(t * 2)) % 4) dot(x * WW | 0, y, 'cream');
  ball(moon, Math.round(shore * .42), 14, 'moon'); ball(moon - 5, Math.round(shore * .42) - 4, 3, 'peach'); ball(moon + 5, Math.round(shore * .42) + 5, 2, 'peach');
  hills(shore, 19, .04, 1, 'plum'); hills(shore, 12, .07, 4, 'dusk'); hills(shore, 5, .15, 2, 'moss');

  sky(shore, HH, ['water', 'deep', 'ink']);
  for (let i = 0; i < 26; i++) { const y = shore + 3 + i * 5 % (HH - shore), w = 5 + i * 7 % 14, x = (i * 53 + Math.round(Math.sin((t / LOOP + i * .13) * Math.PI * 2) * 4)) % WW; box(x, y, w, 1, i % 3 ? 'water' : 'shine'); }
  for (let i = 0; i < 8; i++) { const w = 15 - i + Math.round(Math.sin((t / LOOP * 2 + i * .3) * Math.PI * 2) * 3); box(moon - (w >> 1), shore + 3 + i * 4, w, 1, 'moon'); }

  for (const [a, b] of [[2.0, 2.9], [2.2, 3.2]]) if (t > a && t < b) ring(mid, pad + 6, 36 + (t - a) * 46, 9 + (t - a) * 10, 'shine');
  oval(mid, pad + 8 + dip, 33, 7, 'moss'); oval(mid, pad + 6 + dip, 33, 7, 'leaf'); oval(mid - 4, pad + 5 + dip, 24, 4, 'lime'); oval(mid - 4, pad + 6 + dip, 23, 3, 'leaf');
  oval(mid - side + 8, pad - 12, 17, 4, 'leaf'); oval(mid + side, pad + 16, 22, 5, 'leaf'); flower(mid + side, pad + 12);

  const pose = air > 0 && air < 1 ? 'leap' : crouch > .4 || land > .4 ? 'low' : 'sit', foot = pad + 8 + dip - Math.round(high * 46);
  sprite(pose, mid, foot, bump(2.9, 3.1, t) > .5 || fed && t < 2.7 && pose !== 'leap');   // the last one closes the eyes

  if (!fed) firefly(mid + Math.round(Math.sin(t / LOOP * Math.PI * 4) * 5), pad - 51 + Math.round(Math.cos(t / LOOP * Math.PI * 6) * 2), t);
  firefly(mid - 62 + Math.round(Math.sin(t / LOOP * Math.PI * 2) * 9), shore - 16 + Math.round(Math.sin(t / LOOP * Math.PI * 4) * 4), t + .4);
  firefly(mid + 84 + Math.round(Math.cos(t / LOOP * Math.PI * 2) * 7), shore + 4 + Math.round(Math.sin(t / LOOP * Math.PI * 2) * 6), t + .9);
  for (const [x, h, k] of [[5, 46, 0], [12, 60, 1], [20, 38, 2], [WW - 7, 56, 1], [WW - 16, 42, 0]]) reed(x, h, k, t);
}

// ---------- tools ----------
const BIG = Math.max(1, Math.round(Math.min(W, H) / 120)), WW = Math.ceil(W / BIG), HH = Math.ceil(H / BIG);
const small = document.createElement('canvas'); small.width = WW; small.height = HH; const p = small.getContext('2d', { willReadFrequently: true });
const STARS = Array.from({ length: 46 }, (_, i) => [(i * .6180339) % 1, (i * 37) % 47 + 2, i % 4]);
const box = (x, y, w, h, ink) => { p.fillStyle = COLORS[ink]; p.fillRect(Math.round(x), Math.round(y), w, h); }, dot = (x, y, ink) => box(x, y, 1, 1, ink);
const oval = (x, y, rx, ry, ink) => { for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j / (ry + .5)) ** 2)); box(x - w, y + j, w * 2 + 1, 1, ink); } }, ball = (x, y, r, ink) => oval(x, y, r, r, ink);
const ring = (x, y, rx, ry, ink) => { for (let a = 0; a < 90; a++) if (a % 9 < 6) dot(x + Math.cos(a / 90 * Math.PI * 2) * rx, y + Math.sin(a / 90 * Math.PI * 2) * ry, ink); };
const MIX = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];     // the order that makes the woven dots between two colours
function sky(from, to, inks) { for (let y = from; y < to; y++) { const v = (y - from) / (to - from) * (inks.length - 1), i = Math.floor(v), f = v - i; box(0, y, WW, 1, inks[i]); for (let x = 0; x < WW; x++) if ((MIX[(y & 3) * 4 + (x & 3)] + .5) / 16 < f) dot(x, y, inks[i + 1]); } }
function hills(base, h, k, s, ink) { for (let x = 0; x < WW; x++) { const q = x - (WW >> 1), y = Math.round(h * (.55 + .3 * Math.sin(q * k + s) + .15 * Math.sin(q * k * 2.7 + s * 3))); box(x, base - y, 1, y, ink); } }
function sprite(name, x, foot, shut) {
  const rows = SPRITES[name], w = Math.max(...rows.map((r) => r.length)), X = x - (w >> 1), Y = foot - rows.length, on = (i, j) => rows[j]?.[i] && rows[j][i] !== '.';
  for (let j = -1; j <= rows.length; j++) for (let i = -1; i <= w; i++) if (!on(i, j) && (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1))) dot(X + i, Y + j, 'ink');
  rows.forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.') dot(X + i, Y + j, KEY[shut && j < 4 && 'ck'.includes(k) ? (j === 2 ? 'k' : 'l') : k]); }));
}
function firefly(x, y, t) { const on = Math.floor(t * 4) % 4 !== 3; if (on) { for (const [i, j] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, 2], [-2, 2], [2, -2]]) dot(x + i, y + j, 'peach'); box(x - 1, y - 1, 3, 3, 'glow'); } dot(x, y, on ? 'cream' : 'ink'); }
function flower(x, y) { oval(x, y, 5, 2, 'rose'); oval(x, y - 2, 3, 2, 'cream'); dot(x, y - 3, 'glow'); }
function reed(x, h, k, t) { const s = Math.sin((t / LOOP + k * .2) * Math.PI * 2) * 2.4; for (let i = 0; i < h; i++) box(x + s * (i / h) ** 2, HH - i, 2, 1, 'ink'); box(x + s - 1, HH - h - 2, 4, 13, 'ink'); }

// Draws one moment. The same second always gives the same picture, so a tool can call it frame by frame.
window.drawAt = (sec) => { const n = Math.floor(sec * STEP + 1e-6); scene(n / STEP % LOOP); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, WW * BIG, HH * BIG); };
// Writes every picture into the video file itself (WebM, VP8). So a slow computer takes longer, but loses nothing.
const bytes = (v) => { const b = []; do { b.unshift(v % 256); v = Math.floor(v / 256); } while (v); return b; }, join = (list) => { const out = new Uint8Array(list.reduce((n, x) => n + x.length, 0)); let at = 0; for (const x of list) { out.set(x, at); at += x.length; } return out; };
const el = (id, ...body) => { const data = join(body), n = data.length; return join([bytes(id), [0x10 | (n / 2 ** 24), (n >> 16) & 255, (n >> 8) & 255, n & 255], data]); }, num = (id, v) => el(id, bytes(v)), str = (id, s) => el(id, new TextEncoder().encode(s));
const webm = (film, ms) => { const len = new Uint8Array(8); new DataView(len.buffer).setFloat64(0, ms); return new Blob([el(0x1A45DFA3, num(0x4286, 1), num(0x42F7, 1), num(0x42F2, 4), num(0x42F3, 8), str(0x4282, 'webm'), num(0x4287, 2), num(0x4285, 2)),
  el(0x18538067, el(0x1549A966, num(0x2AD7B1, 1e6), el(0x4489, len), str(0x4D80, 'pixels'), str(0x5741, 'pixels')), el(0x1654AE6B, el(0xAE, num(0xD7, 1), num(0x73C5, 1), num(0x83, 1), str(0x86, 'V_VP8'), el(0xE0, num(0xB0, W), num(0xBA, H)))),
    ...film.map((f) => el(0x1F43B675, num(0xE7, f.ms), el(0xA3, [0x81, 0, 0, f.key ? 0x80 : 0], f.data))))], { type: 'video/webm' }); };
document.getElementById('save').onclick = async (e) => {
  const b = e.target, total = LOOP * STEP, film = [], wait = () => new Promise((r) => setTimeout(r, 0)); if (!window.VideoEncoder) { b.textContent = 'Open this page in Chrome or Edge to save'; return; }
  b.disabled = saving = true; let bad; const enc = new VideoEncoder({ error: (x) => { bad = x; }, output: (k) => { const data = new Uint8Array(k.byteLength); k.copyTo(data); film.push({ ms: Math.round(k.timestamp / 1000), key: k.type === 'key', data }); } });
  enc.configure({ codec: 'vp8', width: W, height: H, bitrate: 16e6, framerate: STEP, latencyMode: 'quality' });
  for (let i = 0; i < total && !bad; i++) { b.textContent = `Drawing ${i + 1} of ${total}`; drawAt(i / STEP, 2); const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / STEP), duration: Math.round(1e6 / STEP) }); enc.encode(f, { keyFrame: i % 24 === 0 }); f.close(); do await wait(); while (enc.encodeQueueSize > 2 && !bad); }
  if (!bad) await enc.flush().catch((x) => { bad = x; });
  if (!bad) { const a = document.createElement('a'); a.href = URL.createObjectURL(webm(film, LOOP * 1000)); a.download = 'pixels.webm'; a.click(); }
  b.disabled = saving = false; b.textContent = bad ? 'It did not save. Try again' : 'Save video';
};
let last = -1, saving = false; const start = performance.now();
if (!ask.has('still')) (function tick() { const n = Math.floor((performance.now() - start) / 1000 * STEP); if (n !== last && !saving) { last = n; drawAt(n / STEP); } requestAnimationFrame(tick); })();
</script></body></html>
```
