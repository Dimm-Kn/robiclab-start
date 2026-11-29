// Живые фоны домиков (WebGL): качаются растения и шторы, рябит жидкость, мерцают огонь и лампы,
// по солнечным пятнам бегут тени листвы, в окнах плывут облака, по стеклу пробегает блик.
// Маска img/fx/<фон>.png (1600x450, две половины): слева R — качание, G — вода, B — небо;
// справа R — солнечные пятна, G — огонь, B — блеск. Точки света, пар, пузырьки, искорки — в RL.SceneFXData.
// Один холст на всё приложение: после перерисовки экрана он переезжает в новый .bg (новых WebGL-контекстов не плодим).
// Нет WebGL или «меньше движения» в системе — остаётся обычная картинка.
window.RL = window.RL || {};
RL.SceneFX = (function () {
  const VS = 'attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(p, 0., 1.); }';
  const FS = `precision mediump float;
varying vec2 v; uniform sampler2D uImg, uMask; uniform float uT; uniform vec2 uAsp; uniform vec4 uG[8]; uniform vec3 uGC[8];
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int k = 0; k < 4; k++) { s += a * n(p); p *= 2.03; a *= .5; } return s; }
float wv(vec2 p, float t){ return n(p * vec2(1., 2.4) + vec2(t * .8, 0.)) + .55 * n(p * vec2(2.3, 5.) - vec2(t * .5, t * 1.1)) + .3 * sin(p.x * .9 + p.y * .4 - t * 1.7); }
void main(){
  vec2 uv = v; float t = uT;
  vec3 m1 = texture2D(uMask, vec2(uv.x * .5, uv.y)).rgb;            // качание, вода, небо
  vec3 m2 = texture2D(uMask, vec2(.5 + uv.x * .5, uv.y)).rgb;       // солнце, огонь, блеск
  // ветерок: порывы бегут по сцене, листья дрожат мелко, ветки гнутся крупно
  float gust = .4 + .6 * pow(.5 + .5 * sin(t * .55 - uv.x * 3.1), 2.) * (.7 + .3 * sin(t * .23));
  vec2 off = (vec2(sin(t * 1.6 + uv.y * 9.) * .7 + .35 * sin(t * 3.3 + uv.x * 70. + uv.y * 40.), .25 * cos(t * 1.25 + uv.x * 30.))) * .0026 * m1.r * gust;
  // вода: мелкая рябь, преломление и блики
  vec2 P = uv * uAsp * 120.; float e = .15;
  float h0 = wv(P, t), hx = wv(P + vec2(e, 0.), t), hy = wv(P + vec2(0., e), t);
  vec2 nrm = vec2(hx - h0, hy - h0) / e;
  off += m1.g * nrm * .0011;
  // жар над огнём: воздух дрожит вверх
  off += m2.g * (vec2(n(uv * vec2(70., 30.) - vec2(0., t * 3.2)), n(uv * vec2(60., 26.) - vec2(t * .4, t * 4.))) - .5) * .007;
  vec3 col = texture2D(uImg, uv + off).rgb;
  vec3 N = normalize(vec3(-nrm * .35, 1.));
  float spec = pow(max(dot(N, normalize(vec3(-.3, -.5, 1.))), 0.), 90.);
  // блик только там, где вода на картинке освещена (лунная дорожка, солнце); тёмное ночное море не рябит искрами (v44)
  float lum = dot(col, vec3(.3, .59, .11));
  col += m1.g * spec * vec3(1., .98, .92) * .9 * mix(.08, 1., smoothstep(.22, .62, lum));
  // облака в небе: светлые пряди медленно плывут
  float cl = fbm(uv * uAsp * vec2(2.6, 4.2) + vec2(t * .018, t * .002));
  col = mix(col, vec3(1., .995, .98), m1.b * smoothstep(.52, .8, cl) * .32);
  // солнечные пятна: за окном колышется листва — пятна чуть гаснут и вспыхивают
  vec2 lp = uv * uAsp * 6.5 + vec2(sin(t * .7) * .35 + t * .04, cos(t * .53) * .3);
  float lv = fbm(lp) + .25 * n(lp * 3. + t * .6);
  col *= 1. - m2.r * .3 * smoothstep(.5, .72, lv);
  col += m2.r * .045 * (.5 + .5 * sin(t * 1.1 + uv.x * 7.));
  // огонь: живое мерцание
  float fl = .62 + .5 * n(vec2(t * 7., uv.y * 9. + uv.x * 3.)) + .12 * sin(t * 17. + uv.y * 30.);
  col *= 1. + m2.g * (fl - .85) * .8;
  col += m2.g * vec3(.25, .1, 0.) * max(0., fl - .9);
  // блеск: по стеклу и металлу изредка пробегает световая полоса
  float sw = fract((uv.x * 1.2 + uv.y * .7) * .9 - t * .09);
  col += m2.b * smoothstep(0., .025, sw) * smoothstep(.07, .025, sw) * .55;
  // источники света: лампа дышит, свеча и фонарь трепещут, камин пляшет
  for (int i = 0; i < 8; i++) {
    vec4 g = uG[i]; if (g.z <= 0.) break;
    vec2 d = (uv - g.xy) * uAsp; float k = g.w, fi = float(i) * 3.7, f;
    if (k < .5) f = .88 + .12 * sin(t * 1.1 + fi);                                                     // lamp
    else if (k < 1.5) f = .72 + .28 * n(vec2(t * 4.5, fi)) + .06 * sin(t * 11. + fi);                // lantern / candle
    else if (k < 2.5) f = .6 + .45 * n(vec2(t * 6.5, fi)) + .1 * sin(t * 13. + fi);                  // fire
    else if (k < 3.5) f = .9 + .1 * sin(t * .5 + fi);                                                // moon
    else if (k < 4.5) f = .85 + .15 * sin(t * .35 + fi) + .05 * sin(t * 1.3);                         // sun
    else f = .8 + .2 * sin(t * .8 + fi);                                                             // spot
    col += uGC[i] * exp(-dot(d, d) / (g.z * g.z) * 2.2) * .3 * f;
  }
  gl_FragColor = vec4(col, 1.);
}`;
  const KIND = { lamp: 0, lantern: 1, candle: 1, fire: 2, moon: 3, sun: 4, spot: 5 };
  let cv = null, gl = null, prog = null, U = {}, texImg = null, texMask = null, raf = 0, t0 = performance.now(), cur = '', want = '', ok = null;
  const cache = {};   // имя фона → { img, mask } (Promise)

  const load = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  function mkTex(unit) {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function setup() {
    cv = document.createElement('canvas'); cv.className = 'scenegl';
    gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    texImg = mkTex(0); texMask = mkTex(1);
    gl.uniform1i(gl.getUniformLocation(prog, 'uImg'), 0); gl.uniform1i(gl.getUniformLocation(prog, 'uMask'), 1);
    ['uT', 'uAsp', 'uG', 'uGC'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
    gl.uniform2f(U.uAsp, 16 / 9, 1);
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; cv.remove(); });
    return true;
  }
  function upload(name, a) {
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texImg); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, a.img);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texMask); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, a.mask);
    const g = new Float32Array(32), c = new Float32Array(24);
    ((RL.SceneFXData[name] || {}).glows || []).slice(0, 8).forEach((q, i) => {
      g.set([q[0] / 100, q[1] / 100, q[2] / 100 * 16 / 9, KIND[q[3]] || 0], i * 4);
      c.set(String(q[4] || '255,220,160').split(',').map(x => +x / 255), i * 3);
    });
    gl.uniform4fv(U.uG, g); gl.uniform3fv(U.uGC, c);
    cur = name;
  }
  function frame(ts) {
    if (!cv || !cv.isConnected || !cur) { raf = 0; return; }
    const r = cv.getBoundingClientRect(), dpr = Math.min(1.5, devicePixelRatio || 1);
    let Wd = Math.round(r.width * dpr), Hd = Math.round(r.height * dpr);
    if (Wd > 1600) { Hd = Math.round(Hd * 1600 / Wd); Wd = 1600; }   // фон 1600 px — больше не нужно
    if (Wd && (cv.width !== Wd || cv.height !== Hd)) { cv.width = Wd; cv.height = Hd; gl.viewport(0, 0, Wd, Hd); }
    gl.uniform1f(U.uT, (ts - t0) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  }
  // имя фона по адресу картинки: img/bg_owl_room_empty.jpg?v=3 → bg_owl_room_empty
  const nameOf = url => { const m = /(bg_[a-z0-9_]+)\.jpg/i.exec(url || ''); return m ? m[1] : ''; };
  const alias = n => RL.SceneFXData[n] ? n : n.replace(/_empty$/, '');

  return {
    nameOf,
    has: url => { const n = nameOf(url); return !!(n && RL.SceneFXData && RL.SceneFXData[alias(n)]); },
    // частицы фона (пар, пузырьки, искорки, пылинки) — в координатах сцены (фон шире сцены на 2% с каждой стороны)
    emitters(url) {
      const n = nameOf(url), d = n && RL.SceneFXData && RL.SceneFXData[alias(n)]; if (!d) return [];
      const X = x => -2 + x * 1.04, out = [];
      (d.steam || []).forEach(s => out.push({ type: 'steam', x: X(s[0]), y: X(s[1]), w: (s[2] || 2) * 1.04, rate: 2.2 }));
      (d.bubbles || []).forEach(r => out.push({ type: 'bubbles', x0: X(r[0]), y0: X(r[1]), x1: X(r[2]), y1: X(r[3]), rate: 1.6 }));
      (d.twinkle || []).forEach(r => out.push({ type: 'twinkle', x0: X(r[0]), y0: X(r[1]), x1: X(r[2]), y1: X(r[3]), kind: r[4] || 'star', rate: r[4] === 'star' ? 1.4 : 1 }));
      (d.dust || []).forEach(r => out.push({ type: 'dust', x0: X(r[0]), y0: X(r[1]), x1: X(r[2]), y1: X(r[3]), rate: 2.5, color: '255,245,210' }));
      return out;
    },
    // bgEl — .bg текущего экрана; url — его картинка
    attach(bgEl, url) {
      if (ok === false || !bgEl || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return false;
      const raw = nameOf(url); if (!raw || !RL.SceneFXData) return false;
      const name = alias(raw); if (!RL.SceneFXData[name]) { if (cv) cv.remove(); return false; }
      try { if (!gl) { if (!setup()) { ok = false; return false; } ok = true; } } catch (e) { ok = false; console.warn('SceneFX', e); return false; }
      const same = cur === name + '|' + raw;
      cv.classList.toggle('on', same); cv.style.transition = same ? 'none' : '';
      bgEl.appendChild(cv);
      want = name + '|' + raw;
      if (!same) {
        const v = RL.SceneFXData._v || 1;
        if (!cache[want]) cache[want] = Promise.all([load(url), load(`img/fx/${name}.png?v=${v}`)]).then(([img, mask]) => ({ img, mask }));
        cache[want].then(a => { if (want !== name + '|' + raw || !cv.isConnected) return; upload(name, a); cur = want; void cv.offsetWidth; cv.classList.add('on');
          if (!raf) raf = requestAnimationFrame(frame); }).catch(() => { delete cache[want]; });
      } else if (!raf) raf = requestAnimationFrame(frame);
      return true;
    }
  };
})();
