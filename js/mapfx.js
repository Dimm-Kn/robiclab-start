// Живая карта (WebGL): вода течёт и блестит, по воде от касания расходятся круги (волновое уравнение),
// деревья и трава качаются от ветра с порывами, по земле ползут тени облаков, мерцает фонарь маяка.
// Маска областей img/map_mask.png: R — вода, G — зелень, B — небо. Нет WebGL — остаётся обычная картинка.
window.RL = window.RL || {};
RL.MapFX = (function () {
  const VS = 'attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(p, 0., 1.); }';
  const FS = `precision mediump float;
varying vec2 v; uniform sampler2D uMap, uMask, uRip; uniform float uT, uGust; uniform vec2 uRipPx, uAsp, uWind;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int k = 0; k < 4; k++) { s += a * n(p); p *= 2.03; a *= .5; } return s; }
// поверхность воды: три системы волн разной длины и направления + мелкая рябь; всё переносится течением f
float wv(vec2 p, vec2 f, float t){
  vec2 q = p - f * t;
  float s = sin(dot(q, vec2(.92, .38))) * .5 + sin(dot(q, vec2(.28, 1.13)) * 1.7 + 1.3) * .3 + sin(dot(q, vec2(-.62, .79)) * 2.6 + 2.1 + t * .7) * .18;
  return s + (n(q * .8) - .5) * .9 + (n(q * 2.3 + 7.) - .5) * .35;
}
void main(){
  vec2 uv = v; vec4 m = texture2D(uMask, uv); float t = uT;
  vec3 c0 = texture2D(uMap, uv).rgb;
  // ветер: волна порыва бежит по карте слева направо, кроны (тёмная зелень) качаются сильнее травы
  float gust = .35 + .65 * pow(.5 + .5 * sin(t * .45 - uv.x * 4. + uv.y * 1.3), 3.) * uGust;
  float dark = 1. - dot(c0, vec3(.3, .55, .15));
  float sway = m.g * (.25 + .75 * smoothstep(.45, .72, dark));
  vec2 off = vec2(sin(t * 1.9 + uv.y * 55. + uv.x * 17.) + .6 * sin(t * 3.1 + uv.x * 70.), .35 * cos(t * 1.4 + uv.x * 40.)) * .0011 * sway * gust;
  // вода. m.r — расстояние до берега: 0 на суше, мало у кромки, 1 — далеко от берега
  float sh = m.r, w = smoothstep(.02, .14, sh);
  bool sea = uv.x < .3 && uv.y < .62;
  vec2 P = uv * uAsp * (sea ? 70. : 95.), fl = sea ? vec2(.85, .3) : vec2(1.25, -.05);
  float e = .12, h0 = wv(P, fl, t), hx = wv(P + vec2(e, 0.), fl, t), hy = wv(P + vec2(0., e), fl, t);
  vec2 nrm = vec2(hx - h0, hy - h0) / e;                                   // наклон поверхности
  float r0 = texture2D(uRip, uv).r, rx = texture2D(uRip, uv + vec2(uRipPx.x, 0.)).r, ry = texture2D(uRip, uv + vec2(0., uRipPx.y)).r;
  vec2 grad = vec2(rx - r0, ry - r0) * 22.;                                // круги от касания
  vec2 N2 = nrm * .32 + grad;
  off += w * N2 * .0024;                                                   // преломление: дно и краски под водой колышутся
  vec3 col = texture2D(uMap, uv + off).rgb;
  vec3 N = normalize(vec3(-N2, 1.)), Hv = normalize(normalize(vec3(-.35, -.55, .75)) + vec3(0., 0., 1.));
  float spec = pow(max(dot(N, Hv), 0.), 140.) * 1.6 + pow(max(dot(N, Hv), 0.), 18.) * .12;   // солнечные блики на гребнях
  float fres = clamp(1. - N.z, 0., 1.);
  col = mix(col, col * .9 + vec3(.06, .1, .14), w * .25);                // вода чуть глубже и прохладнее
  col += w * (spec * vec3(1., .97, .88) + fres * 2.2 * vec3(.75, .88, 1.) * .25);
  // прибой: у кромки пена набегает и откатывается полосами, рвётся на клочья
  float lap = .5 + .5 * sin(sh * 26. - t * (sea ? 1.6 : 2.4) + n(uv * 70.) * 4.);
  float near = 1. - smoothstep(.0, sea ? .42 : .3, sh);
  float foam = near * smoothstep(.62, .9, lap) * smoothstep(.3, .7, n(uv * vec2(300., 210.) + vec2(t * .4, 0.)))
             + (1. - smoothstep(.04, .16, sh)) * .5 * smoothstep(.55, .8, n(uv * vec2(260., 190.) + vec2(t * .25, -t * .15)));
  col = mix(col, vec3(1., 1., .98), clamp(foam, 0., 1.) * step(.015, sh) * .85);
  // облака: мягкие тени ползут по земле, лёгкие облачка по небу
  vec2 cuv = uv * uAsp * vec2(2.2, 2.2) + uWind * t;
  float cl = fbm(cuv);
  col *= 1. - .16 * smoothstep(.52, .72, cl) * (1. - m.b);
  col = mix(col, vec3(1.), m.b * .55 * smoothstep(.58, .78, fbm(cuv * 1.7 + 3.1)));
  // фонарь маяка
  float d = length((uv - vec2(.155, .137)) * uAsp);
  col += vec3(1., .88, .5) * (.35 + .25 * sin(t * 2.3) + .1 * sin(t * 7.1)) * exp(-d * d * 1400.);
  gl_FragColor = vec4(col, 1.);
}`;
  const NX = 256, NY = 144;
  let gl, prog, cv, raf = 0, t0 = 0, tex = {}, maskData = null, h0, h1, wmask, rip8, lastDrop = 0, ok = null, imgs = null;

  function load(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
  function texture(img, unit, data) {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, NX, NY, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, data);
    return t;
  }
  function setup(canvas) {
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    tex.map = texture(imgs.map, 0); tex.mask = texture(imgs.mask, 1);
    rip8 = new Uint8Array(NX * NY).fill(128); tex.rip = texture(null, 2, rip8);
    ['uMap', 'uMask', 'uRip'].forEach((u, k) => gl.uniform1i(gl.getUniformLocation(prog, u), k));
    gl.uniform2f(gl.getUniformLocation(prog, 'uRipPx'), 1 / NX, 1 / NY);
    gl.uniform2f(gl.getUniformLocation(prog, 'uAsp'), imgs.map.width / imgs.map.height, 1);
    gl.uniform2f(gl.getUniformLocation(prog, 'uWind'), .012, .002);
    return true;
  }
  // маска воды на сетке волн: вне воды поверхность «закреплена», и круги отражаются от берегов
  function buildWaterGrid() {
    const c = document.createElement('canvas'); c.width = NX; c.height = NY; const x = c.getContext('2d'); x.drawImage(imgs.mask, 0, 0, NX, NY);
    const d = x.getImageData(0, 0, NX, NY).data; wmask = new Float32Array(NX * NY);
    for (let i = 0; i < NX * NY; i++) wmask[i] = d[i * 4] > 25 ? 1 : 0;
    const mc = document.createElement('canvas'); mc.width = imgs.mask.width; mc.height = imgs.mask.height; const mx = mc.getContext('2d'); mx.drawImage(imgs.mask, 0, 0);
    maskData = { w: mc.width, h: mc.height, d: mx.getImageData(0, 0, mc.width, mc.height).data };
    h0 = new Float32Array(NX * NY); h1 = new Float32Array(NX * NY);
  }
  function stepWaves() {
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) {
      const i = y * NX + x;
      if (!wmask[i]) { h0[i] = 0; continue; }
      h0[i] = ((h1[i - 1] + h1[i + 1] + h1[i - NX] + h1[i + NX]) * .5 - h0[i]) * .986;   // волновое уравнение с затуханием
    }
    const tmp = h0; h0 = h1; h1 = tmp;
    for (let i = 0; i < NX * NY; i++) rip8[i] = Math.max(0, Math.min(255, 128 + h1[i] * 60));
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex.rip);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NY, gl.LUMINANCE, gl.UNSIGNED_BYTE, rip8);
  }
  function drop(u, v, power = 1, r = 2) {
    const cx = Math.round(u * NX), cy = Math.round(v * NY);
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const X = cx + x, Y = cy + y; if (X < 1 || Y < 1 || X >= NX - 1 || Y >= NY - 1) continue;
      const k = 1 - Math.hypot(x, y) / (r + .5); if (k > 0) h1[Y * NX + X] -= power * 2.2 * k;
    }
  }
  function isWater(u, v) { if (!maskData) return false; const x = Math.floor(u * maskData.w), y = Math.floor(v * maskData.h); return maskData.d[(y * maskData.w + x) * 4] > 25; }
  function frame(ts) {
    if (!cv || !cv.isConnected) { raf = 0; return; }
    const r = cv.getBoundingClientRect(), dpr = Math.min(1.5, devicePixelRatio || 1), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (W && (cv.width !== W || cv.height !== H)) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
    const t = (ts - t0) / 1000;
    if (t - lastDrop > 1.6 + Math.random() * 2) {   // где-то плеснула рыбка
      lastDrop = t; for (let k = 0; k < 20; k++) { const u = Math.random(), v = Math.random(); if (isWater(u, v)) { drop(u, v, .45, 1); break; } }
    }
    stepWaves();
    gl.uniform1f(gl.getUniformLocation(prog, 'uT'), t);
    gl.uniform1f(gl.getUniformLocation(prog, 'uGust'), 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  }
  return {
    // canvas — внутри .bg карты; вызывается после каждой перерисовки экрана карты
    async attach(canvas, mapSrc) {
      if (ok === false || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return false;
      try {
        if (!imgs) { const [map, mask] = await Promise.all([load(mapSrc), load('img/map_mask.png?v=33')]); imgs = { map, mask }; }
        if (canvas !== cv) { cv = canvas; gl = null; }
        if (!gl) { if (!setup(canvas)) { ok = false; return false; } if (!wmask) buildWaterGrid(); else { h0.fill(0); h1.fill(0); } }
        ok = true; canvas.classList.add('on');
        if (!raf) { t0 = performance.now() - (t0 ? 0 : 0); raf = requestAnimationFrame(frame); }
        return true;
      } catch (e) { console.warn('MapFX:', e); ok = false; return false; }
    },
    // касание карты: в воде — круги
    tap(u, v) { if (ok && isWater(u, v)) { drop(u, v, 1.4, 3); return true; } return false; },
    isWater,
    // маска (для живности): что в точке — вода, зелень, небо; тёмная зелень — кроны деревьев
    sample(u, v) { if (!maskData) return null; const x = Math.max(0, Math.min(maskData.w - 1, Math.floor(u * maskData.w))), y = Math.max(0, Math.min(maskData.h - 1, Math.floor(v * maskData.h))), i = (y * maskData.w + x) * 4;
      return { water: maskData.d[i] / 255, green: maskData.d[i + 1] / 255, sky: maskData.d[i + 2] / 255 }; },
    ready: () => !!maskData
  };
})();

// Живность на карте (2D-холст поверх карты): стая птиц (правила стаи: держаться вместе, не толкаться, лететь в одну сторону),
// бабочки над цветами, листья с дерева (ветер, сопротивление воздуха, кружение), дым из трубы Дома тепла.
RL.MapLife = (function () {
  let cv, cx, raf = 0, last = 0, W = 0, H = 0, birds = [], flies = [], leaves = [], puffs = [], tBird = 0, tLeaf = 0, tPuff = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const wind = t => .018 + .022 * Math.max(0, Math.sin(t * .45)) ** 3;                // как порывы в шейдере, доля ширины в секунду
  const CHIMNEY = [.117, .505];                                                          // труба Дома тепла на карте
  const FLOWERS = [[.36, .36], [.55, .35], [.62, .44], [.3, .52], [.68, .62], [.86, .6], [.47, .86], [.22, .3]];
  function flock(t) {
    const dir = Math.random() < .5 ? 1 : -1, y0 = rnd(.05, .17), n = 5 + Math.floor(Math.random() * 4);
    birds = Array.from({ length: n }, (_, k) => ({ x: dir > 0 ? -.05 - k * .02 * Math.random() : 1.05 + k * .02 * Math.random(), y: y0 + rnd(-.03, .03),
      vx: dir * rnd(.05, .07), vy: rnd(-.005, .005), ph: Math.random() * 6, dir }));
  }
  function stepBirds(dt) {
    birds.forEach(b => {
      let cx2 = 0, cy = 0, ax = 0, ay = 0, sx = 0, sy = 0, n = 0;
      birds.forEach(o => { if (o === b) return; const dx = o.x - b.x, dy = (o.y - b.y) * 1.78, d = Math.hypot(dx, dy);
        if (d < .12) { cx2 += o.x; cy += o.y; ax += o.vx; ay += o.vy; n++; if (d < .025) { sx -= dx / (d + 1e-4); sy -= dy / (d + 1e-4); } } });
      if (n) { b.vx += ((cx2 / n - b.x) * .6 + (ax / n - b.vx) * .8) * dt; b.vy += ((cy / n - b.y) * .6 + (ay / n - b.vy) * .8) * dt; }
      b.vx += sx * .004 * dt * 60; b.vy += sy * .004 * dt * 60;
      b.vy += (.11 - b.y) * .05 * dt;                                                    // держатся неба
      const sp = Math.hypot(b.vx, b.vy), want = .06; b.vx *= 1 + (want / sp - 1) * .05; b.vy *= 1 + (want / sp - 1) * .05;
      if (Math.sign(b.vx) !== b.dir) b.vx = b.dir * .02;
      b.x += b.vx * dt; b.y += b.vy * dt; b.ph += dt * (9 + 3 * Math.sin(b.x * 30));
    });
    birds = birds.filter(b => b.x > -.12 && b.x < 1.12);
  }
  function drawBird(b) {
    const x = b.x * W, y = b.y * H, s = W * .015, f = Math.sin(b.ph);
    cx.save(); cx.translate(x, y); cx.scale(b.dir, 1); cx.strokeStyle = 'rgba(45,38,50,.9)'; cx.lineWidth = Math.max(1.6, W * .0024); cx.lineCap = 'round';
    cx.beginPath(); cx.moveTo(-s, -f * s * .7); cx.quadraticCurveTo(-s * .45, -s * .35 - f * s * .25, 0, 0); cx.quadraticCurveTo(s * .45, -s * .35 - f * s * .25, s, -f * s * .7); cx.stroke(); cx.restore();
  }
  function stepFlies(dt, t) {
    while (flies.length < 4) { const p = FLOWERS[Math.floor(Math.random() * FLOWERS.length)]; flies.push({ x: p[0], y: p[1], hx: p[0], hy: p[1], a: rnd(0, 6), ph: rnd(0, 6), hue: [48, 300, 200, 20][flies.length % 4], life: rnd(15, 30) }); }
    flies.forEach(f => {
      f.a += (Math.sin(t * 1.3 + f.ph) + rnd(-1, 1)) * dt * 2.2;                         // блуждание
      f.x += Math.cos(f.a) * .018 * dt + (f.hx - f.x) * .25 * dt + wind(t) * .15 * dt; f.y += Math.sin(f.a) * .025 * dt + (f.hy - f.y) * .25 * dt;
      f.ph += dt * 14; f.life -= dt;
    });
    flies = flies.filter(f => f.life > 0);
  }
  function drawFly(f) {
    const x = f.x * W, y = f.y * H, s = W * .009, o = Math.abs(Math.sin(f.ph)) * .85 + .15, fade = Math.min(1, f.life / 2);
    cx.save(); cx.translate(x, y); cx.globalAlpha = fade; cx.fillStyle = `hsl(${f.hue} 85% 62%)`; cx.strokeStyle = 'rgba(70,40,30,.6)'; cx.lineWidth = 1;
    [-1, 1].forEach(side => { cx.beginPath(); cx.ellipse(side * s * .55 * o, -s * .2, s * .6 * o, s * .75, side * .3, 0, 7); cx.fill(); cx.stroke();
      cx.beginPath(); cx.ellipse(side * s * .4 * o, s * .45, s * .4 * o, s * .45, -side * .3, 0, 7); cx.fill(); });
    cx.fillStyle = '#4a3020'; cx.fillRect(-s * .08, -s * .5, s * .16, s * 1.2); cx.restore();
  }
  // лист: сила тяжести, сопротивление воздуха (скорость стремится к ветру), «маятник» — лист раскачивается и кружится
  function leafAt(u, v, n = 6) { for (let k = 0; k < n; k++) leaves.push({ x: u + rnd(-.015, .015), y: v + rnd(-.01, .01), vx: rnd(-.01, .01), vy: rnd(-.005, .01), a: rnd(0, 6), w: rnd(2, 4), ph: rnd(0, 6),
    ground: v + rnd(.06, .12), hue: [95, 55, 35, 20][Math.floor(Math.random() * 4)] + rnd(-8, 8), life: 9 }); }
  function stepLeaves(dt, t) {
    leaves.forEach(l => {
      if (l.y < l.ground) {
        const wx = wind(t) * 1.4 + Math.sin(t * 2 + l.ph) * .01;
        l.vx += (wx - l.vx) * 1.8 * dt + Math.cos(l.ph) * .02 * dt; l.vy += (.03 - l.vy) * 2.2 * dt;  // падают медленно: воздух держит
        l.ph += l.w * dt; l.x += (l.vx + Math.cos(l.ph) * .012) * dt; l.y += l.vy * dt; l.a += Math.sin(l.ph) * 2.5 * dt;
      } else l.life -= dt * 1.5;
    });
    leaves = leaves.filter(l => l.life > 0 && l.x < 1.05);
  }
  function drawLeaf(l) {
    const s = W * .009; cx.save(); cx.translate(l.x * W, l.y * H); cx.rotate(l.a); cx.scale(1, .55 + .45 * Math.abs(Math.cos(l.ph)));
    cx.globalAlpha = Math.min(1, l.life / 1.5); cx.fillStyle = `hsl(${l.hue} 80% 50%)`; cx.shadowColor = 'rgba(0,0,0,.35)'; cx.shadowBlur = 3; cx.shadowOffsetY = 2; cx.beginPath(); cx.ellipse(0, 0, s, s * .5, 0, 0, 7); cx.fill();
    cx.strokeStyle = 'rgba(30,60,20,.5)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(-s, 0); cx.lineTo(s, 0); cx.stroke(); cx.restore();
  }
  function stepPuffs(dt, t) {
    tPuff -= dt; if (tPuff <= 0) { tPuff = rnd(.5, .9); puffs.push({ x: CHIMNEY[0] + rnd(-.003, .003), y: CHIMNEY[1], r: .009, a: .7, vy: -.04 }); }
    puffs.forEach(p => { p.vy *= 1 - .35 * dt; p.y += p.vy * dt; p.x += wind(t) * .9 * dt; p.r += .016 * dt; p.a -= .1 * dt; });
    puffs = puffs.filter(p => p.a > 0);
  }
  function drawPuff(p) { const g = cx.createRadialGradient(p.x * W, p.y * H, 0, p.x * W, p.y * H, p.r * W);
    g.addColorStop(0, `rgba(245,245,245,${p.a})`); g.addColorStop(1, 'rgba(245,245,245,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x * W, p.y * H, p.r * W, 0, 7); cx.fill(); }
  function frame(ts) {
    if (!cv || !cv.isConnected) { raf = 0; return; }
    const dt = Math.min(.05, (ts - (last || ts)) / 1000), t = ts / 1000; last = ts;
    const r = cv.getBoundingClientRect(), dpr = Math.min(1.5, devicePixelRatio || 1);
    if (Math.round(r.width * dpr) !== cv.width) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
    W = cv.width; H = cv.height; cx.clearRect(0, 0, W, H);
    tBird -= dt; if (tBird <= 0 && !birds.length) { flock(t); tBird = rnd(8, 16); }
    tLeaf -= dt; if (tLeaf <= 0) { tLeaf = rnd(5, 9); const s = RL.MapFX.sample; for (let k = 0; k < 30; k++) { const u = rnd(.05, .95), v = rnd(.25, .9), m = s && s(u, v); if (m && m.green > .9) { leafAt(u, v, 1); break; } } }
    stepPuffs(dt, t); stepBirds(dt); stepFlies(dt, t); stepLeaves(dt, t);
    puffs.forEach(drawPuff); leaves.forEach(drawLeaf); flies.forEach(drawFly); birds.forEach(drawBird);
    raf = requestAnimationFrame(frame);
  }
  return {
    attach(canvas) { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; cv = canvas; cx = canvas.getContext('2d'); if (!raf) raf = requestAnimationFrame(frame); },
    // касание: по зелени — с дерева сыплются листья, бабочки рядом вспархивают
    tap(u, v) { const m = RL.MapFX.sample && RL.MapFX.sample(u, v); if (m && m.green > .6 && !m.water) { leafAt(u, v, 7); flies.forEach(f => { const d = Math.hypot(f.x - u, f.y - v); if (d < .1) { f.a = Math.atan2(f.y - v, f.x - u); f.hx += (f.x - u) * 1.5; f.hy += (f.y - v) * 1.5; } }); return true; } return false; }
  };
})();
