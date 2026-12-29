// Makes a style's preview from its own starter file, so the preview is what the kit really gives:
//   node render.mjs clay            -> skills/clay/preview.mp4, preview.gif and poster.png
//   node render.mjs clay --still 2  -> one picture, to check a change quickly
// Needs ffmpeg, Chrome or Edge, and playwright-core (npm i playwright-core, or set PLAYWRIGHT to its folder).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [style, flag, at] = process.argv.slice(2), dir = resolve('skills', style ?? ''), page_ = join(dir, `${style}.html`);
if (!style || !existsSync(page_)) { console.error('Usage: node render.mjs <style> [--still seconds]'); process.exit(1); }
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright-core');
const LOOP = 4, FPS = 12, still = flag === '--still';
const browser = await chromium.launch({ channel: process.env.CHANNEL || 'chrome', args: ['--use-angle=default', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${pathToFileURL(page_).href}?still=1&w=${still ? 960 : 1280}&h=${still ? 540 : 720}`);
const shot = async (sec, aa) => Buffer.from(await page.evaluate(([s, a]) => { drawAt(s, a); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, [sec, aa]), 'base64');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (still) { for (const s of at.split(',')) writeFileSync(join(tmpdir(), `${style}-${s}.png`), await shot(+s, 2)); console.log(tmpdir()); }
else {
  const tmp = mkdtempSync(join(tmpdir(), 'style-')); 
  for (let i = 0; i < LOOP * FPS; i++) writeFileSync(join(tmp, `${String(i).padStart(3, '0')}.png`), await shot(i / FPS, 2));
  writeFileSync(join(dir, 'poster.png'), await shot(JSON.parse(readFileSync(join(dir, 'style.json'), 'utf8')).cover ?? 2.25, 3));
  const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(tmp, '%03d.png'), ...a]);
  ff('-r', '24', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(dir, 'preview.mp4'));
  ff('-vf', 'scale=640:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=160[p];[b][p]paletteuse=dither=bayer:bayer_scale=4', join(dir, 'preview.gif'));
  rmSync(tmp, { recursive: true, force: true });
  console.log('made', style);
}
await browser.close();
