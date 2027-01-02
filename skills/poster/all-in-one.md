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

## The starter file: poster.html

```html
<!doctype html>
<!-- Poster style starter. Open it in a browser. Change INK, scene() and the timing lines at the top of it; leave the rest.
     MIT licence, github.com/mohanadbarakattt/video-style-kits -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Poster scene</title>
<style>html,body{margin:0;height:100%;background:#1d1a17;display:grid;place-items:center}canvas{max-width:100vw;max-height:100vh}button{position:fixed;right:16px;bottom:16px;font:600 16px system-ui;padding:12px 18px;border:0;border-radius:10px;background:#fff}</style></head>
<body><canvas id="c"></canvas><button id="save">Save video</button>
<script>
// Page options: ?w=1080&h=1920 for a phone video.
const ask = new URLSearchParams(location.search), W = +(ask.get('w') || 1280), H = +(ask.get('h') || 720), LOOP = 4;
const STEP = 12; // drawings a second
const c = document.getElementById('c'); c.width = W; c.height = H; const g = c.getContext('2d');
const ease = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };   // 0 before a, 1 after b
const bump = (a, b, t) => Math.sin(Math.min(1, Math.max(0, (t - a) / (b - a))) * Math.PI);                          // up and back down

// ---------- the inks. An old poster has four or five, never more ----------
const INK = { paper: '#f3ead3', line: '#1d2340', sun: '#f5b82e', red: '#d9402b', sea: '#1f9a90' };

// ---------- the scene. The middle is 0,0 and the short side of the picture is 1000 wide ----------
function scene(t) {
  const back = ease(.7, 1.05, t) * (1 - ease(2.7, 3.1, t));          // the head goes back to crow, then comes down
  const breath = bump(.25, .75, t);                                   // a dip before the big move
  const shout = ease(1.0, 1.15, t) * (1 - ease(2.55, 2.75, t));       // the beak opens
  const shake = shout * Math.sin(t * 26) * 6;

  rays(t / LOOP * (Math.PI * 2 / 14) * 2, 28, INK.sun);               // turns by two whole rays each loop, so the end meets the start
  dots(INK.sea, (x, y) => (y - 160) / 520);                           // dots that grow towards the bottom
  disc(0, -20, 400 + shout * 16, INK.sea);

  // the rooster: `cut` draws it once as a cream cut-out, then in colour, with a dark line that never quite fits
  cut(shake, 40 + breath * 22, () => {
    const tail = [[-120, 90, -430, -40, -330, -300], [-130, 120, -500, 60, -450, -190], [-130, 150, -470, 170, -500, -40]];
    tail.forEach(([a, b, x, y, X, Y], i) => shape([INK.sea, INK.red, INK.line][i], (p) => { p.moveTo(a, b - 60); p.quadraticCurveTo(x, y - 60 - back * 26, X, Y - back * 34); p.quadraticCurveTo(x + 110, y + 40, a + 60, b + 60); p.closePath(); }));
    for (const x of [-20, 70]) shape(INK.sun, (p) => { p.moveTo(x, 210); p.lineTo(x + 26, 210); p.lineTo(x + 22, 330); p.lineTo(x + 74, 352); p.lineTo(x - 44, 352); p.lineTo(x - 2, 330); p.closePath(); });
    // body: the shade is the same shape filled with dots, heavier on the lower left
    const body = (p) => { p.moveTo(-190, 40); p.bezierCurveTo(-170, 240, 60, 300, 150, 170); p.bezierCurveTo(200, 90, 190, 10, 140, -90); p.bezierCurveTo(60, -40, -60, 60, -190, 40); p.closePath(); };
    shape(INK.red, body); shade(INK.line, body, (x, y) => (y - x * .7 - 20) / 330);
    const wing = (p) => { p.moveTo(-100, 70); p.bezierCurveTo(-20, 30, 70, 60, 84, 110); p.bezierCurveTo(50, 210, -70, 220, -170, 130 - shout * 60); p.closePath(); };
    shape(INK.sun, wing); shade(INK.red, wing, (x, y) => (y - 60) / 150);

    // neck and head swing from the shoulders
    turn(70, 20, -.16 * breath - .5 * back, () => {
      const neck = (p) => { p.moveTo(-40, 60); p.bezierCurveTo(10, -60, 30, -150, 60, -220); p.bezierCurveTo(110, -250, 160, -220, 160, -170); p.bezierCurveTo(150, -80, 170, 0, 130, 90); p.lineTo(84, 50); p.lineTo(48, 104); p.lineTo(8, 52); p.closePath(); };
      for (const [x, y, r] of [[66, -262, 32], [108, -284, 36], [150, -258, 28]]) shape(INK.red, (p) => p.arc(x, y, r, 0, 7));
      shape(INK.sun, neck); shade(INK.red, neck, (x, y) => (90 - x + y * .25) / 170);
      turn(150, -190, -.42 * shout, () => shape(INK.paper, (p) => { p.moveTo(140, -222); p.quadraticCurveTo(214, -220, 246, -180); p.lineTo(146, -186); p.closePath(); }));
      turn(150, -176, .34 * shout, () => shape(INK.paper, (p) => { p.moveTo(142, -186); p.lineTo(222, -176); p.quadraticCurveTo(190, -150, 144, -158); p.closePath(); }));
      shape(INK.red, (p) => { p.moveTo(134, -160); p.quadraticCurveTo(184, -120, 146, -84); p.quadraticCurveTo(112, -110, 134, -160); });
      if (back < .6) { shape(INK.paper, (p) => p.arc(112, -200, 19, 0, 7)); shape(INK.line, (p) => p.arc(117, -200, 6, 0, 7)); }
      else shape(null, (p) => { p.moveTo(92, -196); p.quadraticCurveTo(112, -216, 132, -196); });
    });
  });

  word('WAKE UP', 0, W > H ? 384 : 560, W > H ? 128 : 170, shout, INK.red);
}

// ---------- tools ----------
const S = Math.min(W, H) / 1000, HX = W / S / 2, HY = H / S / 2;       // half the picture, in scene units
const film = document.createElement('canvas'), line = document.createElement('canvas'); film.width = line.width = W; film.height = line.height = H;
const color = film.getContext('2d'), plate = line.getContext('2d'); let pens = [g], mode = 'color';
const all = (f) => pens.forEach(f);
function rays(a, n, ink) { g.fillStyle = ink; for (let i = 0; i < n; i += 2) { g.beginPath(); g.moveTo(0, -20); const R = 2400; g.lineTo(Math.cos(a + i * Math.PI * 2 / n) * R, Math.sin(a + i * Math.PI * 2 / n) * R); g.lineTo(Math.cos(a + (i + 1) * Math.PI * 2 / n) * R, Math.sin(a + (i + 1) * Math.PI * 2 / n) * R); g.fill(); } }
function disc(x, y, r, ink) { g.fillStyle = ink; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
// Printed dots on a slanted grid. amount(x, y) is 0 for none and 1 for solid.
function halftone(p, amount, x0, y0, x1, y1, gap = 15) {
  const a = .4, co = Math.cos(a), si = Math.sin(a), R = Math.hypot(Math.max(-x0, x1), Math.max(-y0, y1)); p.beginPath();
  for (let u = -R; u < R; u += gap) for (let v = -R; v < R; v += gap) { const x = u * co - v * si, y = u * si + v * co; if (x < x0 || x > x1 || y < y0 || y > y1) continue; const r = Math.sqrt(Math.min(1, Math.max(0, amount(x, y)))) * gap * .72; if (r > 1.2) { p.moveTo(x + r, y); p.arc(x, y, r, 0, 7); } }
  p.fill();
}
function dots(ink, amount) { g.fillStyle = ink; halftone(g, amount, -HX, -HY, HX, HY, 20); }
function shape(ink, draw) {
  if (mode === 'cut') { for (const p of pens) { p.beginPath(); draw(p); p.fill(); p.stroke(); } return; }
  if (ink) { color.fillStyle = ink; color.beginPath(); draw(color); color.fill(); plate.globalCompositeOperation = 'destination-out'; plate.beginPath(); draw(plate); plate.fill(); plate.globalCompositeOperation = 'source-over'; }   // hides the lines behind it
  plate.beginPath(); draw(plate); plate.stroke();
}
function shade(ink, draw, amount) { if (mode === 'cut') return; color.save(); color.beginPath(); draw(color); color.clip(); color.fillStyle = ink; halftone(color, amount, -520, -420, 420, 420, 13); color.restore(); }
function turn(x, y, a, draw) { all((p) => { p.save(); p.translate(x, y); p.rotate(a); p.translate(-x, -y); }); draw(); all((p) => p.restore()); }
function cut(x, y, draw) {
  for (const p of [color, plate]) { p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, W, H); p.setTransform(S, 0, 0, S, W / 2 + x * S, H / 2 + y * S); p.lineJoin = p.lineCap = 'round'; }
  pens = [color]; mode = 'cut'; color.fillStyle = color.strokeStyle = INK.paper; color.lineWidth = 46; draw();
  pens = [color, plate]; mode = 'color'; plate.strokeStyle = INK.line; plate.lineWidth = 9; draw();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(film, 0, 0); g.drawImage(line, 4 * S, -3 * S); g.restore();   // the line is printed a little off, on purpose
}
// A big word on a cream band. show goes from 0 to 1.
function word(text, x, y, size, show, ink) {
  if (show <= 0) return; g.save(); g.translate(x, y); g.rotate(-.05); g.scale(.6 + .4 * show, show); g.font = `900 ${size}px Impact, "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width; g.fillStyle = INK.line; g.fillRect(-w / 2 - 38, -size * .62 + 10, w + 96, size * 1.24); g.fillStyle = INK.paper; g.fillRect(-w / 2 - 50, -size * .62, w + 100, size * 1.24);
  g.fillStyle = INK.sun; g.fillText(text, 7, 13); g.fillStyle = ink; g.fillText(text, 0, 6); g.restore();
}
// Paper: worn spots and speckle. Made once, and the same every time.
const paper = document.createElement('canvas'); paper.width = W; paper.height = H; { const p = paper.getContext('2d'); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < W * H / 260; i++) { p.fillStyle = rnd() < .6 ? 'rgba(243,234,211,.55)' : 'rgba(29,35,64,.18)'; const r = rnd() * rnd() * 2.6 * S; p.fillRect(rnd() * W, rnd() * H, r + .6, r + .6); } }

// Draws one moment. The same second always gives the same picture, so a tool can call it frame by frame.
window.drawAt = (sec) => {
  const n = Math.floor(sec * STEP + 1e-6); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = INK.paper; g.fillRect(0, 0, W, H);
  g.setTransform(S, 0, 0, S, W / 2, H / 2); scene(n / STEP % LOOP);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); if (n % 4 > 1) { g.translate(W, H); g.rotate(Math.PI); } g.drawImage(paper, 0, 0); g.restore();
};
// Writes every picture into the video file itself (WebM, VP8). So a slow computer takes longer, but loses nothing.
const bytes = (v) => { const b = []; do { b.unshift(v % 256); v = Math.floor(v / 256); } while (v); return b; }, join = (list) => { const out = new Uint8Array(list.reduce((n, x) => n + x.length, 0)); let at = 0; for (const x of list) { out.set(x, at); at += x.length; } return out; };
const el = (id, ...body) => { const data = join(body), n = data.length; return join([bytes(id), [0x10 | (n / 2 ** 24), (n >> 16) & 255, (n >> 8) & 255, n & 255], data]); }, num = (id, v) => el(id, bytes(v)), str = (id, s) => el(id, new TextEncoder().encode(s));
const webm = (film, ms) => { const len = new Uint8Array(8); new DataView(len.buffer).setFloat64(0, ms); return new Blob([el(0x1A45DFA3, num(0x4286, 1), num(0x42F7, 1), num(0x42F2, 4), num(0x42F3, 8), str(0x4282, 'webm'), num(0x4287, 2), num(0x4285, 2)),
  el(0x18538067, el(0x1549A966, num(0x2AD7B1, 1e6), el(0x4489, len), str(0x4D80, 'poster'), str(0x5741, 'poster')), el(0x1654AE6B, el(0xAE, num(0xD7, 1), num(0x73C5, 1), num(0x83, 1), str(0x86, 'V_VP8'), el(0xE0, num(0xB0, W), num(0xBA, H)))),
    ...film.map((f) => el(0x1F43B675, num(0xE7, f.ms), el(0xA3, [0x81, 0, 0, f.key ? 0x80 : 0], f.data))))], { type: 'video/webm' }); };
document.getElementById('save').onclick = async (e) => {
  const b = e.target, total = LOOP * STEP, film = [], wait = () => new Promise((r) => setTimeout(r, 0)); if (!window.VideoEncoder) { b.textContent = 'Open this page in Chrome or Edge to save'; return; }
  b.disabled = saving = true; let bad; const enc = new VideoEncoder({ error: (x) => { bad = x; }, output: (k) => { const data = new Uint8Array(k.byteLength); k.copyTo(data); film.push({ ms: Math.round(k.timestamp / 1000), key: k.type === 'key', data }); } });
  enc.configure({ codec: 'vp8', width: W, height: H, bitrate: 16e6, framerate: STEP, latencyMode: 'quality' });
  for (let i = 0; i < total && !bad; i++) { b.textContent = `Drawing ${i + 1} of ${total}`; drawAt(i / STEP, 2); const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / STEP), duration: Math.round(1e6 / STEP) }); enc.encode(f, { keyFrame: i % 24 === 0 }); f.close(); do await wait(); while (enc.encodeQueueSize > 2 && !bad); }
  if (!bad) await enc.flush().catch((x) => { bad = x; });
  if (!bad) { const a = document.createElement('a'); a.href = URL.createObjectURL(webm(film, LOOP * 1000)); a.download = 'poster.webm'; a.click(); }
  b.disabled = saving = false; b.textContent = bad ? 'It did not save. Try again' : 'Save video';
};
let last = -1, saving = false; const start = performance.now();
if (!ask.has('still')) (function tick() { const n = Math.floor((performance.now() - start) / 1000 * STEP); if (n !== last && !saving) { last = n; drawAt(n / STEP); } requestAnimationFrame(tick); })();
</script></body></html>
```
