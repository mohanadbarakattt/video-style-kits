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

## The starter file: clay.html

```html
<!doctype html>
<!-- Clay style starter. Open it in a browser. Change scene() and the timing lines above it; leave the rest.
     MIT licence, github.com/mohanadbarakattt/video-style-kits -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Clay scene</title>
<style>html,body{margin:0;height:100%;background:#1d1a17;display:grid;place-items:center}canvas{max-width:100vw;max-height:100vh}p{position:fixed;color:#fff;font:500 18px system-ui;padding:0 24px;text-align:center}button{position:fixed;right:16px;bottom:16px;font:600 16px system-ui;padding:12px 18px;border:0;border-radius:10px;background:#fff}</style></head>
<body><canvas id="c"></canvas><p id="wait">Getting the clay ready. The first time takes a few seconds.</p><button id="save" hidden>Save video</button>
<script id="clay" type="x-shader">#version 300 es
precision highp float;
uniform vec2 size; uniform float time, seed; uniform int aa; out vec4 pixel;

// O is always 0, but the driver cannot know that, so it keeps loops as loops and starts in seconds instead of a minute.
#define O int(min(time,0.))

// ---------- small tools ----------
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ x = mat3(.0,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*x; vec3 i = floor(x), f = fract(x); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
mat2 turn(float a){ float s = sin(a), c = cos(a); return mat2(c,-s,s,c); }
float ease(float a, float b, float t){ return smoothstep(a, b, t); }            // 0 before a, 1 after b
float bump(float a, float b, float t){ float x = clamp((t-a)/(b-a),0.,1.); return sin(x*3.14159); } // up and back down

// ---------- shapes: every one returns a distance ----------
float ball(vec3 p, float r){ return length(p) - r; }
float egg(vec3 p, vec3 r){ float k = length(p/r); return k*(k-1.)/length(p/(r*r)); }
float roll(vec3 p, vec3 a, vec3 b, float r1, float r2){ vec3 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(r1,r2,h); }
float slab(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }

// ---------- joining: xyz is colour, w is distance ----------
vec4 put(vec4 a, vec3 col, float d){ return d < a.w ? vec4(col,d) : a; }         // a separate lump, pressed on
vec4 blend(vec4 a, vec3 col, float d, float k){ float h=clamp(.5+.5*(a.w-d)/k,0.,1.); return vec4(mix(a.xyz,col,smoothstep(.3,.7,h)), mix(a.w,d,h)-k*h*(1.-h)); } // smeared together

// ---------- colours: a few, warm, slightly dusty ----------
const vec3 WALL=vec3(.46,.72,.78), GRASS=vec3(.42,.62,.24), HILL=vec3(.30,.53,.33), SKIN=vec3(.95,.52,.17), BELLY=vec3(.98,.78,.45),
           LEAF=vec3(.27,.55,.23), LEAF2=vec3(.40,.66,.25), BARK=vec3(.45,.26,.15), RED=vec3(.83,.20,.16), CREAM=vec3(.96,.91,.80), INK=vec3(.09,.07,.07), PINK=vec3(.95,.42,.36), SUN=vec3(.99,.78,.22);

// ---------- timing: one loop, in seconds ----------
const float LOOP = 4.;

// far(): when a group is far away, use one big ball instead of all its parts. Keep the ball bigger than the group.
#define far(q, mid, r) (length((q)-(mid)) > (r) + .5)
#define skip(q, mid, r) s.w = min(s.w, length((q)-(mid)) - (r))

vec4 scene(vec3 p){
  float t = mod(time, LOOP);
  float up = bump(.55,1.15,t)*.95, crouch = bump(.15,.65,t), land = bump(1.12,1.5,t), wave = ease(1.6,1.85,t)*(1.-ease(3.2,3.5,t));
  float tall = 1. - .24*crouch + .16*bump(.55,.95,t) - .28*land + .02*sin(t*3.14159*2.);   // squash and stretch
  float shake = land*.06*sin(t*40.);

  // ground, hills and a paper-smooth wall behind
  float g = p.y + .10*sin(p.x*.9)*sin(p.z*.8);
  vec4 s = vec4(GRASS, g);
  s = blend(s, HILL, egg(p-vec3(-3.1,-.5,3.6), vec3(3.1,1.55,1.4)), .15);
  s = blend(s, HILL*1.12, egg(p-vec3(3.2,-.6,4.), vec3(3.4,1.9,1.4)), .15);
  s = put(s, WALL, 6.4 - p.z);

  // sun and clouds, stuck on the wall
  if (p.z < 4.6) s.w = min(s.w, 5.2 - p.z); else {
    s = put(s, SUN, egg(p-vec3(2.35,3.45,6.1), vec3(.62,.62,.3)));
    for (int i=O;i<9;i++){ float a = float(i)*.698+.2; vec2 d = vec2(cos(a),sin(a)); s = put(s, SUN*.97, roll(p, vec3(2.35,3.45,6.2)+vec3(d*.82,0), vec3(2.35,3.45,6.2)+vec3(d*1.05,0), .085,.05)); }
    for (int i=O;i<2;i++){ vec3 q = p - (i==0 ? vec3(-2.5,3.35,5.9) : vec3(.15,4.05,6.1)); q /= i==0 ? 1. : .72; float d = egg(q, vec3(.75,.32,.3)); d = min(d, ball(q-vec3(-.28,.24,0),.36)); d = min(d, ball(q-vec3(.25,.3,0),.42)); s = put(s, CREAM, d*(i==0?1.:.72)); }
  }

  // tree: rolled trunk, squashed balls on top
  vec3 q = p - vec3(-2.05,0,1.1);
  if (far(q, vec3(0,1.3,0), 1.75)) skip(q, vec3(0,1.3,0), 1.75); else {
    s = blend(s, BARK, roll(q, vec3(0,-.1,0), vec3(.05,1.35,0), .24,.15), .12);
    vec3 k = q; k.x -= shake;
    s = put(s, LEAF, egg(k-vec3(0,1.85,0), vec3(.86,.74,.76)));
    s = blend(s, LEAF2, ball(k-vec3(-.52,1.55,-.22),.44), .05);
    s = blend(s, LEAF2, ball(k-vec3(.5,1.62,-.25),.46), .05);
    s = blend(s, LEAF2*1.05, ball(k-vec3(.02,2.35,-.12),.45), .05);
    for (int i=O;i<4;i++) s = put(s, RED, ball(k-vec3(-.5+.36*float(i),1.62+.42*mod(float(i),2.),-.72+.1*abs(float(i)-1.5)),.095));
  }

  // mushroom
  q = p - vec3(1.95,.02,.35);
  if (far(q, vec3(0,.35,0), .8)) skip(q, vec3(0,.35,0), .8); else {
    s = blend(s, CREAM, roll(q, vec3(0), vec3(0,.42,0), .17,.12), .06);
    vec3 k = q-vec3(shake,.46,0); float cap = max(egg(k, vec3(.46,.36,.46)), -k.y-.03);
    s = put(s, RED, cap-.03);
    s = put(s, CREAM, egg(k-vec3(-.12,.25,-.3),vec3(.1,.08,.07))); s = put(s, CREAM, egg(k-vec3(.21,.2,-.29),vec3(.075,.07,.06))); s = put(s, CREAM, egg(k-vec3(.03,.1,-.45),vec3(.06,.05,.05)));
  }

  // pebbles and grass tufts
  s = put(s, CREAM*.72, egg(p-vec3(1.15,.02,-.75), vec3(.2,.13,.16))); s = put(s, CREAM*.6, egg(p-vec3(1.42,.0,-.6), vec3(.12,.09,.1)));
  for (int i=O;i<5;i++){ float f = float(i); vec3 b = vec3(-1.35+f*.1,-.02,-.75+.06*sin(f*9.)); s = put(s, LEAF2, roll(p, b, b+vec3((f-2.)*.06,.26+.07*sin(f*5.),0), .05,.018)); }

  // the little one
  q = p - vec3(.1,up,0);
  if (far(q, vec3(0,.95,0), 1.5)) skip(q, vec3(0,.95,0), 1.5); else {
    float lift = up*.12;
    for (int i=O;i<2;i++){ float sd = i==0?-1.:1.; vec3 foot = vec3(sd*.26, .09-lift, -.08); s = blend(s, SKIN*.9, roll(q, vec3(sd*.2,.42*tall,0), foot, .12,.11), .03); s = blend(s, SKIN*.86, egg(q-foot-vec3(0,-.02,-.08), vec3(.17,.10,.23)), .05); }
    vec3 b = q - vec3(0,.88*tall,0); b.y /= tall; b.xz *= sqrt(tall);
    b.xy = turn(.06*sin(t*3.14159)*wave)*b.xy;
    vec4 c = vec4(SKIN, egg(b, vec3(.58,.68,.5)));
    c = blend(c, BELLY, egg(b-vec3(0,-.2,-.24), vec3(.36,.36,.29)), .03);
    // arms: the left one waves
    float w = wave*(2.1+.35*sin(t*15.)) ;
    vec3 hand = vec3(-.55,.05,-.05) + .46*vec3(-sin(.45+w*.95), -cos(.45+w*.95), -.1);
    c = blend(c, SKIN, roll(b, vec3(-.47,.08,-.03), hand, .115,.125), .06);
    vec3 other = vec3(.55,.05,-.05) + .44*vec3(sin(.45+up*1.5), -cos(.45+up*1.5), -.12);
    c = blend(c, SKIN, roll(b, vec3(.47,.08,-.03), other, .115,.125), .06);
    // face: white balls, black dots, pressed-in mouth, cheeks
    float blink = max(bump(1.62,1.8,t), bump(3.55,3.75,t)); vec2 look = vec2(-.03*wave, .02+.03*up);
    for (int i=O;i<2;i++){ float sd = i==0?-1.:1.; vec3 e = b-vec3(sd*.185,.2,-.435);
      c = put(c, CREAM*1.03, egg(e, vec3(.145,.165*(1.-.9*blink)+.012,.1))); 
      if (blink < .5) { c = put(c, INK, egg(e-vec3(look,-.082), vec3(.068,.078,.035))); c = put(c, CREAM*1.05, ball(e-vec3(look+vec2(-.022,.03),-.112),.017)); }
      c = blend(c, PINK, egg(b-vec3(sd*.35,.0,-.375), vec3(.085,.06,.05)), .03);
      c = put(c, SKIN*.55, roll(b+vec3(0,2.6*(b.x-sd*.19)*(b.x-sd*.19),0), vec3(sd*.19-.075,.445+.04*up,-.39), vec3(sd*.19+.075,.445+.04*up,-.39), .022,.022)); }
    float open = .032+.055*max(up,wave); vec3 m = b-vec3(0,-.045,-.485); m.y -= 2.4*m.x*m.x*(1.-.5*max(up,wave));
    float mouth = egg(m, vec3(.14,open,.1)); if (-mouth > c.w) c = vec4(.32,.06,.06,-mouth);
    c = put(c, PINK, egg(m-vec3(0,-open*.55,.06), vec3(.07,open*.5,.05)));
    // sprout
    c = blend(c, LEAF, roll(b, vec3(0,.62,0), vec3(.02,.9,0), .035,.03), .03);
    vec3 l = b-vec3(.02,.92,0); l.xy = turn(.5+.5*land)*l.xy; c = put(c, LEAF2, egg(l-vec3(.17,0,0), vec3(.2,.055,.11)));
    l = b-vec3(.02,.9,0); l.xy = turn(-.6-.5*land)*l.xy; c = put(c, LEAF2, egg(l+vec3(.14,0,0), vec3(.16,.05,.09)));
    c.w *= .8; s = c.w < s.w ? c : s;
  }
  return s;
}

// ---------- what makes it clay: thumb dents, finger ridges, and a new surface every other drawing ----------
float skin(vec3 p){
  vec3 q = p + seed*7.3;
  float d = .020*noise(p*3.2+seed*.35) + .006*noise(q*8.)*step(p.z,5.);
  float patch_ = smoothstep(.52,.72,noise(p*2.3+4.));
  float ridge = sin((length(p.xy*vec2(1.,1.25)+vec2(noise(p*1.7),noise(p*1.9+9.))*.5))*88.);
  return d + .0016*ridge*patch_ + .0022*noise(p*42.);
}
vec3 normal(vec3 p){ vec3 n = vec3(0); for(int i=O;i<4;i++){ vec3 e = .5773*(2.*vec3(((i+3)>>1)&1,(i>>1)&1,i&1)-1.); n += e*(scene(p+e*.006).w-skin(p+e*.006)); } return normalize(n); }
float shade(vec3 p, vec3 l){ float r=1., t=.05; for(int i=O;i<46;i++){ float h=scene(p+l*t).w; r=min(r,9.*h/t); t+=clamp(h*.7,.03,.2); if(r<.005||t>7.) break; } r=clamp(r,0.,1.); return r*r*(3.-2.*r); }
float corners(vec3 p, vec3 n){ float o=0., k=1.; for(int i=O+1;i<6;i++){ float h=.07*float(i); o+=(h-scene(p+n*h).w)*k; k*=.72; } return clamp(1.-1.5*o,0.,1.); }

vec3 look(vec2 uv){
  vec3 eye = vec3(.05,1.7,-6.6), at = vec3(0,1.62,0), f = normalize(at-eye), r = normalize(cross(vec3(0,1,0),f)), u = cross(f,r);
  vec3 d = normalize(f*2.75 + r*uv.x + u*uv.y), p; float t = .5; vec4 h;
  for (int i=O;i<110;i++){ p = eye+d*t; h = scene(p); if (h.w < .0012*t || t > 16.) break; t += h.w*.86; }
  vec3 n = normal(p), l = normalize(vec3(-.55,.85,-.75)), v = -d, c = h.xyz;
  c *= .90 + .12*noise(p*4.+2.) + .08*noise(p*1.3+5.);                                                   // clay is never one flat colour
  float dif = clamp(dot(n,l)*.82+.18,0.,1.), sh = shade(p+n*.02,l), ao = corners(p,n);
  float rim = pow(1.-max(dot(n,v),0.),3.), shine = pow(max(dot(n,normalize(l+v)),0.),22.);
  vec3 light = vec3(1.42,1.24,1.0)*dif*mix(.12,1.,sh) + vec3(.34,.43,.55)*(.6+.4*n.y)*ao + vec3(.30,.20,.10)*clamp(-n.y*.5+.4,0.,1.)*ao;
  vec3 o = c*c*light*1.12*mix(vec3(1),c+.35,.35*(1.-sh)) + c*c*rim*.22*ao + shine*.085*sh;
  o = o/(1.+o*.28); return pow(o, vec3(1./2.2));
}
void main(){
  vec3 o = vec3(0); for(int i=O;i<aa;i++) for(int j=O;j<aa;j++){ vec2 q = gl_FragCoord.xy + (vec2(i,j)+.5)/float(aa) - .5; o += look((2.*q-size)/min(size.y,size.x*.80)); }
  o /= float(aa*aa); vec2 w = gl_FragCoord.xy/size - .5; o *= 1.-.55*dot(w,w);
  pixel = vec4(o + (hash(vec3(gl_FragCoord.xy,seed))-.5)*.012, 1);
}</script>
<script>
// Page options: ?w=1080&h=1920 for a phone video, ?smooth=1 for no steps.
const ask = new URLSearchParams(location.search), W = +(ask.get('w') || 1280), H = +(ask.get('h') || 720), LOOP = 4;
const STEP = 12; // drawings a second. 12 is what makes it look moved by hand.
const c = document.getElementById('c'); c.width = W; c.height = H;
const gl = c.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
if (!gl) document.body.textContent = 'This browser cannot draw 3D. Try Chrome, Edge or Firefox.';
const begin = () => {
const make = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
const prog = gl.createProgram();
gl.attachShader(prog, make(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0,1); }'));
gl.attachShader(prog, make(gl.FRAGMENT_SHADER, document.getElementById('clay').textContent.trim())); gl.linkProgram(prog); gl.useProgram(prog);
const u = (n) => gl.getUniformLocation(prog, n), U = { size: u('size'), time: u('time'), seed: u('seed'), aa: u('aa') };
gl.viewport(0, 0, W, H); gl.uniform2f(U.size, W, H);
// Draws one moment. The same second always gives the same picture, so a tool can call it frame by frame.
window.drawAt = (sec, aa = 1) => { const n = Math.floor(sec * STEP + 1e-6); gl.uniform1f(U.time, ask.get('smooth') ? sec : n / STEP); gl.uniform1f(U.seed, Math.floor(n / 2) % 24); gl.uniform1i(U.aa, aa); gl.drawArrays(gl.TRIANGLES, 0, 3); };
document.getElementById('wait').remove(); document.getElementById('save').hidden = false;
let last = -1, saving = false; const start = performance.now();
if (!ask.has('still')) (function tick() { const n = Math.floor((performance.now() - start) / 1000 * STEP); if (n !== last && !saving) { last = n; drawAt(n / STEP); } requestAnimationFrame(tick); })();
// Writes every picture into the video file itself (WebM, VP8). So a slow computer takes longer, but loses nothing.
const bytes = (v) => { const b = []; do { b.unshift(v % 256); v = Math.floor(v / 256); } while (v); return b; }, join = (list) => { const out = new Uint8Array(list.reduce((n, x) => n + x.length, 0)); let at = 0; for (const x of list) { out.set(x, at); at += x.length; } return out; };
const el = (id, ...body) => { const data = join(body), n = data.length; return join([bytes(id), [0x10 | (n / 2 ** 24), (n >> 16) & 255, (n >> 8) & 255, n & 255], data]); }, num = (id, v) => el(id, bytes(v)), str = (id, s) => el(id, new TextEncoder().encode(s));
const webm = (film, ms) => { const len = new Uint8Array(8); new DataView(len.buffer).setFloat64(0, ms); return new Blob([el(0x1A45DFA3, num(0x4286, 1), num(0x42F7, 1), num(0x42F2, 4), num(0x42F3, 8), str(0x4282, 'webm'), num(0x4287, 2), num(0x4285, 2)),
  el(0x18538067, el(0x1549A966, num(0x2AD7B1, 1e6), el(0x4489, len), str(0x4D80, 'clay'), str(0x5741, 'clay')), el(0x1654AE6B, el(0xAE, num(0xD7, 1), num(0x73C5, 1), num(0x83, 1), str(0x86, 'V_VP8'), el(0xE0, num(0xB0, W), num(0xBA, H)))),
    ...film.map((f) => el(0x1F43B675, num(0xE7, f.ms), el(0xA3, [0x81, 0, 0, f.key ? 0x80 : 0], f.data))))], { type: 'video/webm' }); };
document.getElementById('save').onclick = async (e) => {
  const b = e.target, total = LOOP * STEP, film = [], wait = () => new Promise((r) => setTimeout(r, 0)); if (!window.VideoEncoder) { b.textContent = 'Open this page in Chrome or Edge to save'; return; }
  b.disabled = saving = true; let bad; const enc = new VideoEncoder({ error: (x) => { bad = x; }, output: (k) => { const data = new Uint8Array(k.byteLength); k.copyTo(data); film.push({ ms: Math.round(k.timestamp / 1000), key: k.type === 'key', data }); } });
  enc.configure({ codec: 'vp8', width: W, height: H, bitrate: 16e6, framerate: STEP, latencyMode: 'quality' });
  for (let i = 0; i < total && !bad; i++) { b.textContent = `Drawing ${i + 1} of ${total}`; drawAt(i / STEP, 2); const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / STEP), duration: Math.round(1e6 / STEP) }); enc.encode(f, { keyFrame: i % 24 === 0 }); f.close(); do await wait(); while (enc.encodeQueueSize > 2 && !bad); }
  if (!bad) await enc.flush().catch((x) => { bad = x; });
  if (!bad) { const a = document.createElement('a'); a.href = URL.createObjectURL(webm(film, LOOP * 1000)); a.download = 'clay.webm'; a.click(); }
  b.disabled = saving = false; b.textContent = bad ? 'It did not save. Try again' : 'Save video';
};
};
if (ask.has('still')) begin(); else setTimeout(begin, 60); // lets the message show first
</script></body></html>
```
