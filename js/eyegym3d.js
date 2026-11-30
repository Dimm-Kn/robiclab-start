// 3D-сцена «Гимнастики для глаз» (v49, three.js r149). Ночная долина:
// - небо с северным сиянием, луна (текстура Codex), лунные лучи, падающие звёзды;
// - горы в дымке, гранёный хвойный лес, земля с мхом (текстура Codex), трава на ветру, туман, светящиеся грибы, рой светлячков;
// - главный светлячок: объёмный, со своим светом, летит с инерцией и кренится на виражах; за ним — волшебная пыльца с физикой;
// - свечение (bloom), виньетка и зерно — свой постпроцесс; на слабой видеокарте качество снижается само, в крайнем случае — 2D.
// Позицию задаёт RL.EyeGym в долях экрана — точку переводим на плоскость z = 0, поэтому дорожки совпадают с 2D-подсказками.
window.RL = window.RL || {};
RL.EyeGym3D = (function () {
  function create() {
    const T3 = window.THREE; if (!T3) return null;
    const probe = document.createElement('canvas');
    if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return null;
    const R = new T3.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
    R.outputEncoding = T3.sRGBEncoding; R.toneMapping = T3.ACESFilmicToneMapping; R.toneMappingExposure = 1;
    const GL2 = R.capabilities.isWebGL2;
    const el = R.domElement; el.className = 'gl';
    const scene = new T3.Scene();
    const FOG = new T3.Color('#2c2d63');
    scene.fog = new T3.Fog(FOG, 20, 230);
    const cam = new T3.PerspectiveCamera(45, 16 / 9, 0.1, 900);
    const LOOK = new T3.Vector3(0, 3.1, 0);
    const MOON = new T3.Vector3(-0.55, 0.42, -1).normalize();
    // свои шейдеры: цвет считаем «как на экране», переводим в линейный, затем туман и вывод как у встроенных материалов
    const OUT = 'gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(2.2));';
    const ENC = '\n#include <encodings_fragment>\n';
    const loader = new T3.TextureLoader();
    const ext = (name, apply) => loader.load('img/eg/' + name, t => { t.encoding = T3.sRGBEncoding; apply(t); }, undefined, () => {});

    // ---------- небо: градиент, сияние, ореол луны ----------
    const sky = new T3.Mesh(new T3.SphereGeometry(500, 32, 16), new T3.ShaderMaterial({
      side: T3.BackSide, depthWrite: false, fog: false,
      uniforms: { uT: { value: 0 }, uMoon: { value: MOON } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vD; uniform float uT; uniform vec3 uMoon;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){
          float y = vD.y;
          vec3 zen = vec3(.025,.035,.12), mid = vec3(.09,.10,.30), hor = vec3(.30,.22,.48), warm = vec3(.62,.36,.50);
          vec3 c = mix(hor, mid, smoothstep(.0, .28, y)); c = mix(c, zen, smoothstep(.25, .85, y));
          c = mix(c, warm, smoothstep(.12, .0, y) * .55);
          float az = atan(vD.x, -vD.z);
          float band = smoothstep(.10, .26, y) * smoothstep(.6, .30, y);
          float cur = n(vec2(az * 3. + uT * .05, y * 4.)) * .6 + n(vec2(az * 9. - uT * .08, y * 10. + uT * .03)) * .4;
          float curt = pow(n(vec2(az * 22. + uT * .12, 1.)), 3.);
          c += mix(vec3(.10, .62, .48), vec3(.45, .25, .75), smoothstep(.2, .5, y)) * band * (pow(cur, 2.2) * .7 + curt * .25);
          float m = max(dot(vD, uMoon), 0.);
          c += vec3(.55, .58, .85) * (pow(m, 60.) * .5 + pow(m, 8.) * .14);
          gl_FragColor = vec4(c, 1.); ${OUT} ${ENC}
        }`
    }));
    scene.add(sky);

    // ---------- звёзды ----------
    const SN = 1600, sp = new Float32Array(SN * 3), sa = new Float32Array(SN * 2);
    for (let i = 0; i < SN; i++) {
      const th = Math.random() * Math.PI * 2, yy = 0.06 + Math.random() * 0.94, r = Math.sqrt(1 - yy * yy);
      sp.set([Math.cos(th) * r * 450, yy * 450, Math.sin(th) * r * 450], i * 3); sa.set([Math.random() * 6.28, Math.pow(Math.random(), 3) * 2.4 + 0.6], i * 2);
    }
    const sg = new T3.BufferGeometry(); sg.setAttribute('position', new T3.BufferAttribute(sp, 3)); sg.setAttribute('a', new T3.BufferAttribute(sa, 2));
    const starMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 }, uPR: { value: 1 } },
      vertexShader: 'attribute vec2 a; uniform float uT, uPR; varying float vA; void main(){ vA = .55 + .45 * sin(uT * (1. + a.x * .3) + a.x * 7.); gl_PointSize = a.y * uPR * (1.6 + vA); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying float vA; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); float x = exp(-abs(q.x) * 40.) * exp(-abs(q.y) * 6.) + exp(-abs(q.y) * 40.) * exp(-abs(q.x) * 6.);
        gl_FragColor = vec4(vec3(.85,.9,1.) * vA * (smoothstep(.5, .0, d) + x * .5), 1.); ${OUT} ${ENC} }` });
    scene.add(new T3.Points(sg, starMat));

    // ---------- текстуры кодом (пока грузятся картинки Codex, и если их нет) ----------
    const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; return t; };
    const glowTex = tex(128, 128, (g, w) => { const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,255,255,.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    const halo = (color, size, op) => { const s = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color, blending: T3.AdditiveBlending, depthWrite: false, transparent: true, opacity: op, fog: false, toneMapped: false })); s.scale.set(size, size, 1); return s; };

    // ---------- луна ----------
    const moonTex = tex(256, 256, (g, w) => {
      const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.9, 'rgba(255,246,214,1)'); gr.addColorStop(1, 'rgba(255,246,214,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, w);
      g.fillStyle = 'rgba(205,190,160,.35)'; [[.38, .4, .12], [.62, .58, .09], [.45, .7, .06], [.66, .32, .05]].forEach(([x, y, q]) => { g.beginPath(); g.arc(x * w, y * w, q * w, 0, 7); g.fill(); });
    });
    const moonMat = new T3.SpriteMaterial({ map: moonTex, fog: false, depthWrite: false, transparent: true, toneMapped: false });
    const moon = new T3.Sprite(moonMat); moon.position.copy(MOON).multiplyScalar(400); moon.scale.set(44, 44, 1); scene.add(moon);
    const moonGlow = halo('#b9b8ff', 190, 0.28); moonGlow.position.copy(moon.position).multiplyScalar(1.01); scene.add(moonGlow);
    ext('moon.webp', t => { moonMat.map = t; moonMat.blending = T3.AdditiveBlending; moonMat.color.set('#bdb6a6'); moonMat.needsUpdate = true; moon.scale.set(52, 52, 1); });

    // ---------- свет ----------
    scene.add(new T3.HemisphereLight('#4a52a8', '#06060f', 0.32));
    const moonL = new T3.DirectionalLight('#aab8ff', 0.45); moonL.position.copy(MOON).multiplyScalar(50); scene.add(moonL);
    const flyL = new T3.PointLight('#ffcf5a', 3.2, 11, 1.4); scene.add(flyL);

    // ---------- шум для рельефа ----------
    const hh = (x) => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };
    const vn = x => { const i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f); return hh(i) * (1 - e) + hh(i + 1) * e; };
    const fbm = x => vn(x) * 0.55 + vn(x * 2.1 + 3) * 0.28 + vn(x * 4.3 + 7) * 0.12 + vn(x * 9.1 + 1) * 0.05;

    // ---------- горы слоями ----------
    [[-150, 26, 0.012, '#3a3a7c', '#5b5598', 4], [-95, 18, 0.018, '#2b2c66', '#4c478c', 11], [-60, 11, 0.03, '#1f2253', '#3c3b78', 23], [-36, 6, 0.05, '#171b44', '#2e3066', 37]].forEach(([z, amp, fr, base, rim, seed]) => {
      const pts = [], W = 340, N = 160;
      for (let i = 0; i <= N; i++) { const x = -W / 2 + W * i / N; pts.push([x, amp * (0.25 + fbm(x * fr + seed)) + (Math.abs(x) > 60 ? (Math.abs(x) - 60) * 0.05 : 0)]); }
      const sh = new T3.Shape(); sh.moveTo(-W / 2, -8); pts.forEach(p => sh.lineTo(p[0], p[1])); sh.lineTo(W / 2, -8);
      const g = new T3.ShapeGeometry(sh), pos = g.attributes.position, col = new Float32Array(pos.count * 3), cb = new T3.Color(base), cr = new T3.Color(rim);
      for (let i = 0; i < pos.count; i++) { const k = pos.getY(i) > 0 ? 1 : 0, c = cb.clone().lerp(cr, k * 0.8); col.set([c.r, c.g, c.b], i * 3); }
      g.setAttribute('color', new T3.BufferAttribute(col, 3));
      const m = new T3.Mesh(g, new T3.MeshBasicMaterial({ vertexColors: true })); m.position.set(0, -1, z); scene.add(m);
    });

    // ---------- лунные лучи (объёмный свет) ----------
    const rayGeo = new T3.BufferGeometry(), rp = [], rk = [], apex = MOON.clone().multiplyScalar(210);
    for (let i = 0; i < 7; i++) {
      const bx = -26 + i * 9 + (hh(i + 9) - 0.5) * 6, bz = -22 - hh(i) * 18, w = 2.5 + hh(i + 2) * 4;
      rp.push(apex.x, apex.y, apex.z, bx - w, -1, bz, bx + w, -1, bz); rk.push(1, i, 0, i, 0, i);
    }
    rayGeo.setAttribute('position', new T3.Float32BufferAttribute(rp, 3)); rayGeo.setAttribute('k', new T3.Float32BufferAttribute(rk, 2));
    const rayMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, side: T3.DoubleSide, fog: false, uniforms: { uT: { value: 0 }, uA: { value: 1 } },
      vertexShader: 'attribute vec2 k; varying vec2 vK; void main(){ vK = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uT, uA; varying vec2 vK; void main(){ float a = smoothstep(0., .5, vK.x) * smoothstep(1., .55, vK.x); float fl = .55 + .45 * sin(uT * .4 + vK.y * 2.1);
        gl_FragColor = vec4(vec3(.45, .5, .95) * a * fl * .11 * uA, 1.); ${OUT} ${ENC} }` });
    scene.add(new T3.Mesh(rayGeo, rayMat));

    // ---------- земля с мхом ----------
    const gy = (x, z) => 0.35 * Math.sin(x * 0.18 + 1) * Math.cos(z * 0.21) + 0.25 * Math.sin(x * 0.07 - z * 0.05) + (z < -8 ? (-8 - z) * 0.05 : 0);
    const ground = new T3.PlaneGeometry(160, 90, 80, 45); ground.rotateX(-Math.PI / 2);
    { const p = ground.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, gy(p.getX(i), p.getZ(i))); ground.computeVertexNormals(); }
    const mossTex = tex(256, 256, (g, w) => { g.fillStyle = '#18264a'; g.fillRect(0, 0, w, w); for (let i = 0; i < 900; i++) { const x = Math.random() * w, y = Math.random() * w, r = 1 + Math.random() * 5; g.fillStyle = `rgba(${40 + Math.random() * 40 | 0},${70 + Math.random() * 60 | 0},${110 + Math.random() * 50 | 0},${0.15 + Math.random() * 0.25})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
    mossTex.wrapS = mossTex.wrapT = T3.RepeatWrapping; mossTex.repeat.set(22, 12);
    const groundMat = new T3.MeshLambertMaterial({ color: '#8090c0', map: mossTex });
    const gm = new T3.Mesh(ground, groundMat); gm.position.z = -20; scene.add(gm);
    ext('ground.webp', t => { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(26, 14); t.anisotropy = R.capabilities.getMaxAnisotropy(); groundMat.map = t; groundMat.color.set('#a8b4e0'); groundMat.needsUpdate = true; });
    const gY = (x, z) => gy(x, z + 20);

    // ---------- ёлки (гранёные, разного оттенка) ----------
    const pine = (() => {
      const parts = [new T3.CylinderGeometry(0.12, 0.16, 0.9, 5).translate(0, 0.45, 0)];
      [[1.25, 1.4, 1.2], [1.0, 1.25, 2.0], [0.72, 1.05, 2.75], [0.45, 0.85, 3.4]].forEach(([r, h, y]) => parts.push(new T3.ConeGeometry(r, h, 6).translate(0, y, 0)));
      const pos = []; parts.forEach(g => { const n = g.toNonIndexed(); pos.push(...n.attributes.position.array); });
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
    })();
    const trees = [];
    for (let i = 0; i < 260; i++) {
      const z = -6 - Math.pow(Math.random(), 0.8) * 40, x = (Math.random() * 2 - 1) * (14 + (-z) * 1.1);
      if (z > -12 && Math.abs(x) < 6) continue;
      trees.push([x, z, 0.7 + Math.random() * 0.9, Math.random() * 6.28]);
    }
    const treeMesh = new T3.InstancedMesh(pine, new T3.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), trees.length);
    const M4 = new T3.Matrix4(), Q = new T3.Quaternion(), V = new T3.Vector3(), S3 = new T3.Vector3(), UP = new T3.Vector3(0, 1, 0);
    const TC = ['#0e1a36', '#112442', '#0c1630', '#14213f', '#0f2038'].map(c => new T3.Color(c));
    trees.forEach(([x, z, s, r], i) => { Q.setFromAxisAngle(UP, r); M4.compose(V.set(x, gY(x, z) - 0.1, z), Q, S3.set(s, s * (0.9 + 0.3 * hh(i)), s)); treeMesh.setMatrixAt(i, M4); treeMesh.setColorAt(i, TC[i % TC.length]); });
    scene.add(treeMesh);

    // ---------- туман (текстура Codex), плывёт слоями ----------
    const mistTex = tex(256, 128, (g, w, h) => { for (let i = 0; i < 40; i++) { const x = w * (0.15 + Math.random() * 0.7), y = h * (0.35 + Math.random() * 0.3), r = 20 + Math.random() * 40, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
    const mists = [];
    for (let i = 0; i < 7; i++) {
      const m = new T3.Sprite(new T3.SpriteMaterial({ map: mistTex, color: i % 2 ? '#9aa0ff' : '#c8b8ff', transparent: true, opacity: 0.22, depthWrite: false, fog: false }));
      const z = -4 - i * 5.5; m.scale.set(30 + i * 6, 6 + i, 1); m.position.set((hh(i) - 0.5) * 30, 0.9 + i * 0.25, z); m.userData = { v: 0.25 + hh(i + 5) * 0.35, x0: m.position.x };
      scene.add(m); mists.push(m);
    }
    ext('mist.webp', t => mists.forEach(m => { m.material.map = t; m.material.needsUpdate = true; }));

    // ---------- трава на ветру; у светлячка — тёплый отсвет ----------
    const blade = new T3.BufferGeometry();
    blade.setAttribute('position', new T3.Float32BufferAttribute([-0.05, 0, 0, 0.05, 0, 0, -0.035, 0.33, 0, 0.035, 0.33, 0, -0.018, 0.66, 0, 0.018, 0.66, 0, 0, 1, 0], 3));
    blade.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
    const GN = 5200;
    const grassMat = new T3.ShaderMaterial({ side: T3.DoubleSide, fog: true,
      uniforms: T3.UniformsUtils.merge([T3.UniformsLib.fog, { uT: { value: 0 }, uFly: { value: new T3.Vector3() }, uFlyI: { value: 1 } }]),
      vertexShader: `uniform float uT; uniform vec3 uFly; varying float vH; varying vec3 vW; varying float vR;
        #include <fog_pars_vertex>
        void main(){
          vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.);
          float h = position.y; vH = h; vR = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9, 78.2))) * 43758.5);
          float gust = .6 + .4 * sin(uT * .5 - w.x * .12);
          float wind = (sin(uT * 1.3 + w.x * .35 + w.z * .2) * .5 + sin(uT * 2.7 + w.x * 1.3) * .18) * gust;
          vec3 d = w.xyz - uFly; float near = exp(-dot(d, d) * .35);
          w.x += (wind * .28 + d.x * near * .3) * h * h; w.z += (wind * .1 + d.z * near * .3) * h * h;
          vW = w.xyz;
          vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform vec3 uFly; uniform float uFlyI; varying float vH; varying vec3 vW; varying float vR;
        #include <fog_pars_fragment>
        void main(){
          vec3 c = mix(vec3(.02,.04,.10), mix(vec3(.09,.25,.32), vec3(.16,.22,.38), vR), vH);
          c += vec3(.40,.42,.85) * pow(vH, 4.) * .18;
          float dl = length(vW - uFly); c += vec3(1., .72, .25) * uFlyI * .9 * exp(-dl * dl * .12) * (.3 + vH);
          gl_FragColor = vec4(c, 1.); ${OUT}
          #include <fog_fragment>
          ${ENC}
        }`
    });
    const grass = new T3.InstancedMesh(blade, grassMat, GN);
    for (let i = 0; i < GN; i++) {
      const z = 6 - Math.pow(Math.random(), 1.3) * 18, x = (Math.random() * 2 - 1) * (9 + (8 - z) * 0.55);
      Q.setFromAxisAngle(UP, Math.random() * 6.28); const s = 0.35 + Math.random() * 0.55;
      M4.compose(V.set(x, gY(x, z) - 0.05, z), Q, S3.set(s * 1.3, s * (0.4 + Math.random() * 0.45), s)); grass.setMatrixAt(i, M4);
    }
    grass.frustumCulled = false; scene.add(grass);

    // ---------- светящиеся грибы ----------
    const shrooms = [];
    [[-5.2, 1.5, '#5ef2ff'], [-4.5, 2.4, '#7dffc9'], [-5.9, 2.8, '#5ef2ff'], [5.0, 1.0, '#ff8de1'], [5.8, 2.1, '#b48dff'], [4.4, 3.1, '#ff8de1'], [-2.8, -3, '#7dffc9'], [3.2, -2.4, '#5ef2ff']].forEach(([x, z, c], i) => {
      const g = new T3.Group(), s = 0.6 + hh(i + 3) * 0.6;
      const stem = new T3.Mesh(new T3.CylinderGeometry(0.05, 0.08, 0.32, 6).translate(0, 0.16, 0), new T3.MeshLambertMaterial({ color: '#8a86b0' }));
      const cap = new T3.Mesh(new T3.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.75, 1).translate(0, 0.3, 0), new T3.MeshBasicMaterial({ color: c, toneMapped: false }));
      const h = halo(c, 1.6, 0.55); h.position.y = 0.35;
      g.add(stem, cap, h); g.position.set(x, gY(x, z), z); g.scale.setScalar(s); g.rotation.z = (hh(i) - 0.5) * 0.4; scene.add(g); shrooms.push([h, i, cap]);
    });

    // ---------- рой светлячков (боке вблизи) ----------
    const FN = 170, fp = new Float32Array(FN * 3), fa = new Float32Array(FN * 2);
    for (let i = 0; i < FN; i++) { fp.set([(Math.random() * 2 - 1) * 26, 0.3 + Math.random() * 7, 7 - Math.random() * 40], i * 3); fa.set([Math.random() * 6.28, 0.6 + Math.random() * 0.8], i * 2); }
    const fg = new T3.BufferGeometry(); fg.setAttribute('position', new T3.BufferAttribute(fp, 3)); fg.setAttribute('a', new T3.BufferAttribute(fa, 2));
    const swarmMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: { uT: { value: 0 }, uPR: { value: 1 }, uH: { value: 800 }, uI: { value: 1 } },
      vertexShader: `attribute vec2 a; uniform float uT, uPR, uH; varying float vA, vB;
        void main(){ vec3 p = position + vec3(sin(uT * .3 * a.y + a.x) * 1.2, sin(uT * .5 * a.y + a.x * 2.) * .5, cos(uT * .25 + a.x) * 1.);
          vec4 mv = modelViewMatrix * vec4(p, 1.); float dz = -mv.z;
          vA = smoothstep(-.2, .8, sin(uT * 1.6 * a.y + a.x * 5.)); vB = clamp(1. - abs(dz - 11.) / 9., .15, 1.);
          gl_PointSize = uPR * uH * .018 * (1. + (1. - vB) * 2.5) * 11. / dz * a.y; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uI; varying float vA, vB; void main(){ float d = length(gl_PointCoord - .5) * 2.; float core = exp(-d * d * mix(3., 14., vB)); gl_FragColor = vec4(vec3(1., .86, .38) * core * vA * mix(.35, 1., vB) * uI, 1.); ${OUT} ${ENC} }` });
    const swarm = new T3.Points(fg, swarmMat); swarm.frustumCulled = false; scene.add(swarm);

    // ---------- волшебная пыльца: частицы с физикой (скорость, гравитация, сопротивление, завихрения) ----------
    const PN = 700, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 3), pl = new Float32Array(PN * 2), pv = new Float32Array(PN * 3), plife = new Float32Array(PN * 2);
    const pgeo = new T3.BufferGeometry(); pgeo.setAttribute('position', new T3.BufferAttribute(pp, 3)); pgeo.setAttribute('color', new T3.BufferAttribute(pc, 3)); pgeo.setAttribute('l', new T3.BufferAttribute(pl, 2));
    const dustMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: { uPR: { value: 1 }, uH: { value: 800 }, uT: { value: 0 } },
      vertexShader: `attribute vec3 color; attribute vec2 l; uniform float uPR, uH, uT; varying vec3 vC; varying float vA, vR;
        void main(){ vC = color; float k = l.x; vA = k * k * (3. - 2. * k) * (.7 + .3 * sin(uT * 18. + l.y * 40.)); vR = l.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = uPR * uH * .02 * (.5 + l.y) * (.4 + k) * 11. / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA, vR; void main(){ vec2 q = gl_PointCoord - .5; float c = cos(vR * 6.), s = sin(vR * 6.); q = mat2(c, -s, s, c) * q;
        float d = length(q); float star = exp(-abs(q.x) * 26.) * exp(-abs(q.y) * 5.) + exp(-abs(q.y) * 26.) * exp(-abs(q.x) * 5.);
        float core = exp(-d * d * 60.);
        gl_FragColor = vec4(vC * (core * 1.4 + star * .9) * vA, 1.); ${OUT} ${ENC} }` });
    const dust = new T3.Points(pgeo, dustMat); dust.frustumCulled = false; scene.add(dust);
    const PAL = { gold: ['#ffe27a', '#ffd04a', '#fff3b8', '#ffb86a'], party: ['#ffd84a', '#ff7ab6', '#7ee08a', '#7cc4ff', '#c79bff'], pink: ['#ff9fd0', '#ffc2a0', '#ffe3f2'] };
    const PALC = {}; for (const k in PAL) PALC[k] = PAL[k].map(c => new T3.Color(c));
    let pHead = 0;
    function emit(x, y, z, vx, vy, vz, life, pal) {
      const i = pHead; pHead = (pHead + 1) % PN; const c = PALC[pal][Math.random() * PALC[pal].length | 0];
      pp.set([x, y, z], i * 3); pv.set([vx, vy, vz], i * 3); pc.set([c.r, c.g, c.b], i * 3); plife[i * 2] = life; plife[i * 2 + 1] = life; pl[i * 2] = 1; pl[i * 2 + 1] = Math.random();
    }
    const rnd = () => Math.random() * 2 - 1;
    function burst(at, n, speed, pal, up) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, b = Math.acos(rnd()), s = speed * (0.5 + Math.random() * 0.6); emit(at.x, at.y, at.z, Math.sin(b) * Math.cos(a) * s, Math.cos(b) * s * 0.8 + (up || 0), Math.sin(b) * Math.sin(a) * s * 0.6, 0.9 + Math.random() * 0.9, pal); } }
    function stepDust(dt, T) {
      for (let i = 0; i < PN; i++) {
        if (plife[i * 2] <= 0) { pl[i * 2] = 0; continue; }
        plife[i * 2] -= dt; const k = Math.max(0, plife[i * 2] / plife[i * 2 + 1]); pl[i * 2] = k;
        const j = i * 3; let vx = pv[j], vy = pv[j + 1], vz = pv[j + 2];
        const x = pp[j], y = pp[j + 1], z = pp[j + 2];
        vx += Math.sin(y * 2.1 + T * 1.3 + i) * 0.6 * dt; vz += Math.cos(x * 1.7 + T) * 0.4 * dt;   // завихрения воздуха
        vy += (-0.55 + 0.35 * (1 - k)) * dt;   // падает, а в конце жизни чуть всплывает тёплым воздухом
        const drag = Math.exp(-1.6 * dt); vx *= drag; vy *= drag; vz *= drag;
        pv[j] = vx; pv[j + 1] = vy; pv[j + 2] = vz; pp[j] = x + vx * dt; pp[j + 1] = Math.max(gY(x, z) + 0.02, y + vy * dt); pp[j + 2] = z + vz * dt;
      }
      pgeo.attributes.position.needsUpdate = true; pgeo.attributes.l.needsUpdate = true; pgeo.attributes.color.needsUpdate = true;
    }

    // ---------- главный светлячок ----------
    const hero = new T3.Group();
    const glowBody = new T3.Mesh(new T3.SphereGeometry(0.24, 20, 14).scale(1, 0.9, 1.15), new T3.MeshBasicMaterial({ color: '#fff2a0', toneMapped: false }));
    glowBody.position.set(0, -0.06, 0);
    const thorax = new T3.Mesh(new T3.SphereGeometry(0.15, 16, 12), new T3.MeshLambertMaterial({ color: '#4a3d72', emissive: '#1c1530' })); thorax.position.set(0, 0.17, 0.02);
    const head = new T3.Mesh(new T3.SphereGeometry(0.17, 18, 14), new T3.MeshLambertMaterial({ color: '#3a2f5e', emissive: '#18122a' })); head.position.set(0, 0.33, 0.1);
    const eyeW = new T3.MeshBasicMaterial({ color: '#ffffff' }), eyeB = new T3.MeshBasicMaterial({ color: '#141022' });
    const lids = [];
    [-1, 1].forEach(sd => {
      const e = new T3.Mesh(new T3.SphereGeometry(0.065, 12, 10), eyeW); e.position.set(sd * 0.07, 0.36, 0.23); hero.add(e); lids.push(e);
      const p = new T3.Mesh(new T3.SphereGeometry(0.035, 10, 8), eyeB); p.position.set(sd * 0.07, 0.36, 0.285); hero.add(p); lids.push(p);
      const gl = new T3.Mesh(new T3.SphereGeometry(0.012, 6, 4), eyeW); gl.position.set(sd * 0.07 + 0.015, 0.38, 0.31); hero.add(gl);
      const ant = new T3.Mesh(new T3.CylinderGeometry(0.008, 0.008, 0.2, 4), new T3.MeshBasicMaterial({ color: '#2a2245' })); ant.position.set(sd * 0.06, 0.53, 0.08); ant.rotation.z = -sd * 0.4; hero.add(ant);
      const tip = new T3.Mesh(new T3.SphereGeometry(0.025, 8, 6), new T3.MeshBasicMaterial({ color: '#ffe680', toneMapped: false })); tip.position.set(sd * 0.1, 0.62, 0.08); hero.add(tip);
    });
    const smile = new T3.Mesh(new T3.TorusGeometry(0.045, 0.01, 6, 12, Math.PI), new T3.MeshBasicMaterial({ color: '#ffffff' })); smile.position.set(0, 0.29, 0.26); smile.rotation.z = Math.PI; hero.add(smile);
    const wingTex = tex(128, 128, (g, w) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(170,200,255,.65)'); gr.addColorStop(1, 'rgba(140,180,255,.25)'); g.fillStyle = gr; g.beginPath(); g.ellipse(w / 2, w / 2, w / 2 - 2, w / 3.2, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(6, w / 2); g.quadraticCurveTo(w / 2, w / 2 - 12, w - 10, w / 2 - 4); g.stroke(); });
    const wings = [-1, 1].map(sd => { const pvt = new T3.Group(); const m = new T3.Mesh(new T3.PlaneGeometry(0.62, 0.34).translate(0.31, 0, 0), new T3.MeshBasicMaterial({ map: wingTex, transparent: true, side: T3.DoubleSide, depthWrite: false, fog: false })); pvt.add(m); pvt.position.set(sd * 0.08, 0.26, -0.02); pvt.scale.x = sd; hero.add(pvt); return pvt; });
    const heroHalo = halo('#ffd75a', 3.2, 0.9), heroHalo2 = halo('#ffef9a', 0.9, 0.7);
    heroHalo.position.y = -0.05; heroHalo2.position.y = -0.06;
    hero.add(glowBody, thorax, head, heroHalo, heroHalo2); scene.add(hero);

    // ---------- бабочка (крыло — текстура Codex) ----------
    const bfly = new T3.Group();
    const wTex = tex(256, 256, (g, w) => {
      const gr = g.createLinearGradient(0, 0, w, w); gr.addColorStop(0, '#ff6fb3'); gr.addColorStop(0.6, '#ff9f5a'); gr.addColorStop(1, '#ffd15a');
      g.fillStyle = gr; g.beginPath(); g.ellipse(w * 0.55, w * 0.32, w * 0.42, w * 0.3, -0.35, 0, 7); g.fill(); g.beginPath(); g.ellipse(w * 0.42, w * 0.74, w * 0.3, w * 0.22, 0.5, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; [[.7, .25, .07], [.5, .38, .045], [.42, .76, .05]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x * w, y * w, r * w, 0, 7); g.fill(); });
    });
    const bwMat = new T3.MeshBasicMaterial({ map: wTex, color: '#d8c8d0', transparent: true, side: T3.DoubleSide, depthWrite: false, fog: false });
    const bw = [-1, 1].map(sd => { const pvt = new T3.Group(); const m = new T3.Mesh(new T3.PlaneGeometry(1.3, 1.3).translate(0.62, 0, 0), bwMat); pvt.add(m); pvt.scale.x = sd; bfly.add(pvt); return pvt; });
    ext('wing.webp', t => { bwMat.map = t; bwMat.needsUpdate = true; });
    const bbody = new T3.Mesh(T3.CapsuleGeometry ? new T3.CapsuleGeometry(0.07, 0.8, 4, 8) : new T3.CylinderGeometry(0.07, 0.07, 0.9, 8), new T3.MeshLambertMaterial({ color: '#3a2a5a', emissive: '#1a1030' }));
    bfly.add(bbody, halo('#ff9fd0', 3.5, 0.18)); bfly.visible = false; scene.add(bfly);

    // ---------- конфетти ----------
    const CN = 160, conf = new T3.InstancedMesh(new T3.PlaneGeometry(0.12, 0.07), new T3.MeshBasicMaterial({ side: T3.DoubleSide, fog: false, toneMapped: false }), CN);
    const CC = PALC.party;
    const cdat = []; for (let i = 0; i < CN; i++) { conf.setColorAt(i, CC[i % CC.length]); cdat.push([(Math.random() * 2 - 1) * 6, Math.random() * 6, 2 + Math.random() * 5, Math.random() * 6.28, 0.6 + Math.random()]); }
    conf.visible = false; conf.frustumCulled = false; scene.add(conf);

    // ---------- падающие звёзды ----------
    const shootMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false, uniforms: { uA: { value: 0 } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uA; varying vec2 vU; void main(){ float a = pow(vU.x, 3.) * exp(-pow((vU.y - .5) * 2.6, 2.) * (1. + 6. * (1. - vU.x))); gl_FragColor = vec4(vec3(.85, .9, 1.) * a * uA * 1.6, 1.); ${OUT} ${ENC} }` });
    const shoot = new T3.Mesh(new T3.PlaneGeometry(1, 1), shootMat); shoot.visible = false; scene.add(shoot);
    const sh = { t: -3, dur: 1.1, from: new T3.Vector3(), dir: new T3.Vector3() };

    // ---------- постпроцесс: свечение, виньетка, зерно ----------
    const RTO = { type: T3.UnsignedByteType };
    const rtScene = new T3.WebGLRenderTarget(2, 2, Object.assign({ samples: GL2 ? 4 : 0 }, RTO));
    const rtA = new T3.WebGLRenderTarget(2, 2, RTO), rtB = new T3.WebGLRenderTarget(2, 2, RTO), rtC = new T3.WebGLRenderTarget(2, 2, RTO), rtD = new T3.WebGLRenderTarget(2, 2, RTO);
    const qCam = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1), qScene = new T3.Scene(), quad = new T3.Mesh(new T3.PlaneGeometry(2, 2)); quad.frustumCulled = false; qScene.add(quad);
    const VQ = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
    const brightMat = new T3.ShaderMaterial({ uniforms: { tex: { value: null } }, vertexShader: VQ, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D tex; varying vec2 vUv; void main(){ vec3 c = texture2D(tex, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.62, 1., l), 1.); }' });
    const blurMat = new T3.ShaderMaterial({ uniforms: { tex: { value: null }, dir: { value: new T3.Vector2() } }, vertexShader: VQ, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv; void main(){
        vec3 c = texture2D(tex, vUv).rgb * .227;
        c += (texture2D(tex, vUv + dir * 1.385).rgb + texture2D(tex, vUv - dir * 1.385).rgb) * .316;
        c += (texture2D(tex, vUv + dir * 3.231).rgb + texture2D(tex, vUv - dir * 3.231).rgb) * .070;
        gl_FragColor = vec4(c, 1.); }` });
    const compMat = new T3.ShaderMaterial({ uniforms: { tS: { value: null }, tB1: { value: null }, tB2: { value: null }, uT: { value: 0 }, uK: { value: 1 }, uDark: { value: 0 } }, vertexShader: VQ, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tS, tB1, tB2; uniform float uT, uK, uDark; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec3 c = texture2D(tS, vUv).rgb;
          vec3 b = texture2D(tB1, vUv).rgb * .9 + texture2D(tB2, vUv).rgb * 1.3;
          c += b * uK * vec3(1., .95, 1.05);
          c = pow(max(c, 0.), vec3(1. / 2.2));                         // в sRGB
          c = mix(c, c * vec3(1.02, .98, 1.08), .5);                     // лёгкий холодный тон ночи
          vec2 q = vUv - .5; c *= 1. - dot(q, q) * .85;                  // виньетка
          c += (h(vUv * 931. + fract(uT * 7.)) - .5) * .025;              // плёночное зерно
          c *= 1. - uDark * .82;
          gl_FragColor = vec4(c, 1.);
        }` });
    function pass(mat, target) { quad.material = mat; R.setRenderTarget(target); R.render(qScene, qCam); }

    // ---------- кадр ----------
    let host = null, W = 2, H = 2, prevT = 0, fN = 0, fT = 0, qual = 0, last = null;
    const PRS = [Math.min(1.5, devicePixelRatio || 1), 1, 1, 0.75];   // уровни: 0 — всё, 1 — меньше пикселей, 2 — без свечения, 3 — совсем просто
    const ray = new T3.Vector3(), tmp = new T3.Vector3(), tgt = new T3.Vector3(), hp = new T3.Vector3(0, 3, 0), hv = new T3.Vector3(), prevPos = new T3.Vector3();
    let emitAcc = 0, lastMode = '', lastRep = -1, lastStep = -1;
    function screenTo(fx, fy, z, out) {
      ray.set(fx * 2 - 1, -(fy * 2 - 1), 0.5).unproject(cam).sub(cam.position).normalize();
      const t = (z - cam.position.z) / ray.z; return out.copy(cam.position).addScaledVector(ray, t);
    }
    function sizeRT() {
      const pw = Math.max(2, W * R.getPixelRatio() | 0), ph = Math.max(2, H * R.getPixelRatio() | 0);
      rtScene.setSize(pw, ph); rtA.setSize(pw >> 1, ph >> 1); rtB.setSize(pw >> 1, ph >> 1); rtC.setSize(pw >> 2, ph >> 2); rtD.setSize(pw >> 2, ph >> 2);
    }
    function fit() { if (!host) return; const r = host.getBoundingClientRect(); const w = Math.max(2, r.width | 0), h = Math.max(2, r.height | 0); if (w === W && h === H) return; W = w; H = h; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); sizeRT(); }
    const api = {
      ok: true,
      get quality() { return qual; },
      mount(box) { host = box; if (el.parentNode !== box) box.insertBefore(el, box.firstChild); W = H = 0; fit(); },
      burst(kind) {
        if (kind === 'rep') burst(hp, 46, 2.4, 'gold', 0.4);
        else if (kind === 'step') burst(hp, 26, 1.4, 'gold', 0.8);
        else if (kind === 'party') { for (let k = 0; k < 5; k++) burst(tmp.set(-5 + k * 2.5, 0.6, 2), 50, 3.2, 'party', 3.2); }
      },
      render(s, T) {
        if (!host || !el.isConnected) return; fit();
        const dt = Math.min(0.05, Math.max(0, T - prevT)); prevT = T;
        // слабая видеокарта: меньше пикселей → без свечения → ещё меньше → назад в 2D
        const now = performance.now(); if (!fT) fT = now; fN++;
        if (now - fT > 1500) { const fps = fN * 1000 / (now - fT); fN = 0; fT = now; if (fps < 28) { if (qual < PRS.length - 1) { qual++; R.setPixelRatio(PRS[qual]); W = H = 0; fit(); } else if (fps < 18) { api.ok = false; el.remove(); return; } } }
        const pr = R.getPixelRatio();
        cam.position.set(Math.sin(T * 0.11) * 0.45, 2.2 + Math.sin(T * 0.17) * 0.12, 11 + Math.sin(T * 0.07) * 0.2); cam.lookAt(LOOK); cam.updateMatrixWorld();
        for (const m of [sky.material, starMat, swarmMat, rayMat, dustMat]) if (m.uniforms.uT) m.uniforms.uT.value = T;
        for (const m of [starMat, swarmMat, dustMat]) m.uniforms.uPR.value = pr;
        swarmMat.uniforms.uH.value = H; dustMat.uniforms.uH.value = H; grassMat.uniforms.uT.value = T;
        swarmMat.uniforms.uI.value = 1 - 0.7 * s.dark; rayMat.uniforms.uA.value = 1 - 0.6 * s.dark;

        // светлячок летит за целью на «пружине»: инерция, мягкие развороты, крен на виражах
        screenTo(s.pos[0], s.pos[1], 0, tgt); let sc = 1;
        if (s.mode === 'far') {
          const t = s.t, a = Math.min(1, t / 1.2), e = Math.min(1, Math.max(0, (t - 1.6) / 2)), ee = 1 - Math.pow(1 - e, 3);
          const near = screenTo(0.5, 0.52, 6.6 * (a * a * (3 - 2 * a)), new T3.Vector3());
          const far = tmp.copy(cam.position).addScaledVector(MOON.clone().add(new T3.Vector3(0.12, -0.05, 0)).normalize(), 140);
          tgt.copy(near).lerp(far, ee); sc = 1 + 0.3 * a;
        }
        prevPos.copy(hp);
        if (s.mode === 'far' || dt === 0) hp.copy(tgt), hv.set(0, 0, 0);
        else { const k = 190, c = 2 * Math.sqrt(k) * 0.82; hv.addScaledVector(tmp.copy(tgt).sub(hp).multiplyScalar(k).addScaledVector(hv, -c), dt); hp.addScaledVector(hv, dt); }
        const speed = hv.length();
        const bob = Math.sin(T * 3.1) * 0.05 * (1 - Math.min(1, speed / 3));
        hero.position.set(hp.x, hp.y + bob, hp.z); hero.scale.setScalar(sc * 1.6);
        hero.lookAt(cam.position); hero.rotateZ(-hv.x * 0.07 + Math.sin(T * 1.7) * 0.05); hero.rotateX(-hv.y * 0.04);
        const flap = Math.sin(T * (30 + speed * 6));
        wings.forEach(w => { w.rotation.y = 0.35 + flap * 0.5; w.rotation.z = 0.35; });
        const blink = (T % 3.7) < 0.12 ? 0.15 : 1; lids.forEach(e => { e.scale.y = blink; });
        const pulse = 0.85 + 0.15 * Math.sin(T * 4.2);
        heroHalo.material.opacity = 0.5 * pulse; heroHalo.scale.setScalar(3.2 * pulse * (1 + speed * 0.04)); glowBody.material.color.setRGB(1, 0.92 + 0.08 * pulse, 0.55 + 0.15 * pulse);
        smile.visible = s.mode === 'party' || s.mode === 'bug';
        const butter = s.mode === 'butter';
        hero.visible = !butter; bfly.visible = butter;
        if (butter) {
          bfly.position.copy(screenTo(s.pos[0], s.pos[1] - 0.02, 1.5, tmp)); bfly.lookAt(cam.position); bfly.rotateX(-0.35); bfly.rotateZ(Math.sin(T * 1.1) * 0.12);
          const f = Math.sin(T * 13); bw.forEach(w => { w.rotation.y = 0.15 + (f * 0.5 + 0.5) * 1.15; });
        }
        flyL.position.copy(butter ? bfly.position : hero.position); flyL.intensity = (butter ? 1.2 : 3.2) * pulse * (1 - 0.5 * s.dark);
        grassMat.uniforms.uFly.value.copy(flyL.position); grassMat.uniforms.uFlyI.value = butter ? 0.4 : 1 - 0.6 * s.dark;

        // пыльца: чем быстрее летит, тем гуще след
        const src = butter ? bfly.position : hero.position;
        emitAcc += dt * (butter ? 40 : s.dark > 0.5 ? 4 : 14 + speed * 22);
        while (emitAcc >= 1) { emitAcc -= 1; emit(src.x + rnd() * 0.12, src.y - 0.1 + rnd() * 0.1, src.z + rnd() * 0.1, -hv.x * 0.12 + rnd() * 0.35, -hv.y * 0.12 + rnd() * 0.25 + 0.1, rnd() * 0.25, 0.8 + Math.random() * 1.1, butter ? 'pink' : 'gold'); }
        if (s.mode === 'party' && Math.random() < dt * 6) burst(tmp.set(rnd() * 5, 2 + Math.random() * 3, rnd() * 2), 18, 1.8, 'party', 0.5);
        stepDust(dt, T);

        shrooms.forEach(([h, i]) => { h.material.opacity = 0.4 + 0.2 * Math.sin(T * 1.3 + i * 1.7); });
        mists.forEach((m, i) => { m.position.x = m.userData.x0 + ((T * m.userData.v + i * 13) % 60) - 30; m.material.opacity = 0.2 * (1 - Math.abs(m.position.x - m.userData.x0) / 34); });
        conf.visible = s.mode === 'party';
        if (conf.visible) { cdat.forEach(([x, y0, z, r, v], i) => { const y = 7.5 - ((y0 + s.t * v * 1.6) % 8); Q.setFromEuler(new T3.Euler(T * 3 * v + r, T * 2 + r, r)); M4.compose(V.set(x + Math.sin(T * 1.5 + r) * 0.3, y, z), Q, S3.set(1, 1, 1)); conf.setMatrixAt(i, M4); }); conf.instanceMatrix.needsUpdate = true; }

        // падающая звезда раз в 6–12 с
        sh.t += dt;
        if (sh.t > sh.dur + 5 + hh(Math.floor(T)) * 6) { sh.t = 0; const a = -0.25 - Math.random() * 0.35, x0 = -0.2 + Math.random() * 0.9; sh.from.set(x0 * 300 - 60, 160 + Math.random() * 60, -300); sh.dir.set(Math.cos(a) * (Math.random() < 0.5 ? 1 : -1), Math.sin(a), 0).normalize(); }
        shoot.visible = sh.t < sh.dur && s.dark < 0.3;
        if (shoot.visible) { const k = sh.t / sh.dur; shoot.position.copy(sh.from).addScaledVector(sh.dir, k * 160); shoot.quaternion.copy(cam.quaternion); shoot.rotateZ(Math.atan2(sh.dir.y, sh.dir.x)); shoot.scale.set(38, 1.1, 1); shootMat.uniforms.uA.value = Math.sin(k * Math.PI); }

        R.toneMappingExposure = 1 - 0.35 * s.dark;
        if (qual >= 2) { R.setRenderTarget(null); R.render(scene, cam); return; }
        R.setRenderTarget(rtScene); R.render(scene, cam);
        brightMat.uniforms.tex.value = rtScene.texture; pass(brightMat, rtA);
        const tw = 1 / rtA.width, th = 1 / rtA.height, qw = 1 / rtC.width, qh = 1 / rtC.height;
        blurMat.uniforms.tex.value = rtA.texture; blurMat.uniforms.dir.value.set(tw, 0); pass(blurMat, rtB);
        blurMat.uniforms.tex.value = rtB.texture; blurMat.uniforms.dir.value.set(0, th); pass(blurMat, rtA);
        blurMat.uniforms.tex.value = rtA.texture; blurMat.uniforms.dir.value.set(qw * 1.5, 0); pass(blurMat, rtC);
        blurMat.uniforms.tex.value = rtC.texture; blurMat.uniforms.dir.value.set(0, qh * 1.5); pass(blurMat, rtD);
        blurMat.uniforms.tex.value = rtD.texture; blurMat.uniforms.dir.value.set(qw * 2.5, 0); pass(blurMat, rtC);
        blurMat.uniforms.tex.value = rtC.texture; blurMat.uniforms.dir.value.set(0, qh * 2.5); pass(blurMat, rtD);
        compMat.uniforms.tS.value = rtScene.texture; compMat.uniforms.tB1.value = rtA.texture; compMat.uniforms.tB2.value = rtD.texture;
        compMat.uniforms.uT.value = T; compMat.uniforms.uDark.value = s.dark * 0.6; compMat.uniforms.uK.value = 0.85;
        pass(compMat, null);
      }
    };
    el.addEventListener('webglcontextlost', e => { e.preventDefault(); api.ok = false; });
    return api;
  }
  return { create };
})();
