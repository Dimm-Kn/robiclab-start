// 3D-сцена «Гимнастики для глаз» (v50, three.js r149). Ночная долина, которая за гимнастику доживает до рассвета:
// - небо с северным сиянием (дышит в такт музыке), луна, лунные лучи, падающие звёзды, на финале — восход солнца и созвездие-светлячок;
// - горы в дымке, ёлки и пихты из ярусов с хвоей и корой (текстуры Codex), качаются на ветру, по краю — лунный ободок;
// - земля с мхом, трава на ветру, роса загорается там, где пролетел светлячок, озерцо с отражениями луны и светлячка, камыш, камни;
// - светящиеся грибы вспыхивают и звенят, когда рядом пролетает светлячок; рой светлячков в финале складывается в сердечко;
// - светлячок: фонарик-брюшко, большие глаза с бликами, усики с огоньками, лапки, радужные крылья; летит «на пружине» с креном;
// - бабочка: передние и задние крылья машут вразнобой и прогибаются, пушистое тельце, усики-завитки, сыплет розовую пыльцу;
// - постпроцесс: свечение, виньетка, зерно; в «Близко — далеко» фон размывается, как у глаза, смотрящего на близкое.
// Безопасность для глаз: ничего не мигает чаще 2 раз в секунду, общая яркость меняется плавно; «меньше движения» в системе — тише и спокойнее.
// Позицию задаёт RL.EyeGym в долях экрана — точку переводим на плоскость z = 0, дорожки совпадают с 2D-подсказками.
window.RL = window.RL || {};
RL.EyeGym3D = (function () {
  function create(onEvent) {
    const T3 = window.THREE; if (!T3) return null;
    const probe = document.createElement('canvas');
    if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return null;
    const fire = (e, d) => { try { onEvent && onEvent(e, d); } catch (x) {} };
    const CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    const R = new T3.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
    R.outputEncoding = T3.sRGBEncoding; R.toneMapping = T3.ACESFilmicToneMapping; R.toneMappingExposure = 1;
    const GL2 = R.capabilities.isWebGL2;
    const el = R.domElement; el.className = 'gl';
    const scene = new T3.Scene();
    const FOGN = new T3.Color('#2c2d63'), FOGD = new T3.Color('#8a6f9c');
    scene.fog = new T3.Fog(FOGN.clone(), 20, 230);
    const cam = new T3.PerspectiveCamera(45, 16 / 9, 0.1, 900);
    const LOOK = new T3.Vector3(0, 3.1, 0);
    const MOON = new T3.Vector3(-0.55, 0.42, -1).normalize();
    const SUN = new T3.Vector3(0.62, 0.02, -1).normalize();
    const OUT = 'gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(2.2));';
    const ENC = '\n#include <encodings_fragment>\n';
    const loader = new T3.TextureLoader();
    const ext = (name, apply) => loader.load('img/eg/' + name, t => { t.encoding = T3.sRGBEncoding; apply(t); }, undefined, () => {});
    const U = { uT: { value: 0 }, uDawn: { value: 0 }, uBeat: { value: 0 } };   // общие для шейдеров
    const hh = x => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };
    const rnd = () => Math.random() * 2 - 1;

    // ---------- небо ----------
    const SKYFN = `
      vec3 skyCol(vec3 d, float dawn){
        float y = d.y;
        vec3 zen = mix(vec3(.025,.035,.12), vec3(.10,.17,.40), dawn), mid = mix(vec3(.09,.10,.30), vec3(.36,.33,.58), dawn);
        vec3 hor = mix(vec3(.30,.22,.48), vec3(.98,.66,.58), dawn), warm = mix(vec3(.62,.36,.50), vec3(1.,.80,.50), dawn);
        vec3 c = mix(hor, mid, smoothstep(.0, .28, y)); c = mix(c, zen, smoothstep(.25, .85, y));
        return mix(c, warm, smoothstep(.12, .0, y) * .55);
      }`;
    const sky = new T3.Mesh(new T3.SphereGeometry(500, 32, 16), new T3.ShaderMaterial({
      side: T3.BackSide, depthWrite: false, fog: false,
      uniforms: Object.assign({ uMoon: { value: MOON }, uSun: { value: SUN } }, U),
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vD; uniform float uT, uDawn, uBeat; uniform vec3 uMoon, uSun;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        ${SKYFN}
        void main(){
          vec3 c = skyCol(vD, uDawn); float y = vD.y;
          float az = atan(vD.x, -vD.z);
          float band = smoothstep(.10, .26, y) * smoothstep(.6, .30, y);
          float cur = n(vec2(az * 3. + uT * .05, y * 4.)) * .6 + n(vec2(az * 9. - uT * .08, y * 10. + uT * .03)) * .4;
          float curt = pow(n(vec2(az * 22. + uT * .12, 1.)), 3.);
          float breathe = .85 + .25 * uBeat;
          c += mix(vec3(.10, .62, .48), vec3(.45, .25, .75), smoothstep(.2, .5, y)) * band * (pow(cur, 2.2) * .7 + curt * .25) * breathe * (1. - uDawn);
          float m = max(dot(vD, uMoon), 0.); c += vec3(.55, .58, .85) * (pow(m, 60.) * .5 + pow(m, 8.) * .14) * (1. - uDawn * .7);
          float s = max(dot(vD, uSun), 0.); c += vec3(1., .72, .42) * (pow(s, 6.) * .45 + pow(s, 40.) * .5) * smoothstep(.55, 1., uDawn);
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
    const starMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false, uniforms: Object.assign({ uPR: { value: 1 } }, U),
      vertexShader: 'attribute vec2 a; uniform float uT, uPR; varying float vA; void main(){ vA = .55 + .45 * sin(uT * (.6 + a.x * .1) + a.x * 7.); gl_PointSize = a.y * uPR * (1.6 + vA); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uDawn; varying float vA; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); float x = exp(-abs(q.x) * 40.) * exp(-abs(q.y) * 6.) + exp(-abs(q.y) * 40.) * exp(-abs(q.x) * 6.);
        gl_FragColor = vec4(vec3(.85,.9,1.) * vA * (smoothstep(.5, .0, d) + x * .5) * (1. - uDawn * .9), 1.); ${OUT} ${ENC} }` });
    scene.add(new T3.Points(sg, starMat));

    // ---------- текстуры кодом (запасные) ----------
    const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; return t; };
    const glowTex = tex(128, 128, (g, w) => { const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,255,255,.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    const halo = (color, size, op) => { const s = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color, blending: T3.AdditiveBlending, depthWrite: false, transparent: true, opacity: op, fog: false, toneMapped: false })); s.scale.set(size, size, 1); return s; };

    // ---------- луна и солнце ----------
    const moonMat = new T3.SpriteMaterial({ map: glowTex, fog: false, depthWrite: false, transparent: true, toneMapped: false, blending: T3.AdditiveBlending, color: '#bdb6a6' });
    const moon = new T3.Sprite(moonMat); moon.position.copy(MOON).multiplyScalar(400); moon.scale.set(52, 52, 1); scene.add(moon);
    const moonGlow = halo('#b9b8ff', 190, 0.28); moonGlow.position.copy(moon.position).multiplyScalar(1.01); scene.add(moonGlow);
    ext('moon.webp', t => { moonMat.map = t; moonMat.needsUpdate = true; });
    const sunGlow = halo('#ffb36a', 260, 0), sunDisc = halo('#fff1c8', 34, 0); scene.add(sunGlow, sunDisc);

    // ---------- свет ----------
    const hemi = new T3.HemisphereLight('#4a52a8', '#06060f', 0.32); scene.add(hemi);
    const moonL = new T3.DirectionalLight('#aab8ff', 0.45); moonL.position.copy(MOON).multiplyScalar(50); scene.add(moonL);
    const flyL = new T3.PointLight('#ffcf5a', 3.2, 11, 1.4); scene.add(flyL);
    [hemi, moonL, flyL].forEach(l => l.layers.enableAll());
    const HEMI_N = new T3.Color('#4a52a8'), HEMI_D = new T3.Color('#c2a6d8'), ML_N = new T3.Color('#aab8ff'), ML_D = new T3.Color('#ffc89a');

    // ---------- рельеф (с ямкой под озерцо) ----------
    const vn = x => { const i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f); return hh(i) * (1 - e) + hh(i + 1) * e; };
    const fbm = x => vn(x) * 0.55 + vn(x * 2.1 + 3) * 0.28 + vn(x * 4.3 + 7) * 0.12 + vn(x * 9.1 + 1) * 0.05;
    const POND = { x: -1.0, z: 3.1, rx: 3.2, rz: 1.35 };   // на переднем плане: над водой пролетает светлячок, отражаются он и луна
    const gyRaw = (x, z) => 0.35 * Math.sin(x * 0.18 + 1) * Math.cos(z * 0.21) + 0.25 * Math.sin(x * 0.07 - z * 0.05) + (z < -8 ? (-8 - z) * 0.05 : 0);
    const pondK = (x, z) => Math.exp(-(Math.pow((x - POND.x) / (POND.rx * 1.05), 2) + Math.pow((z - POND.z) / (POND.rz * 1.05), 2)) * 1.6);
    const gY = (x, z) => gyRaw(x, z) - 0.9 * pondK(x, z);
    const inPond = (x, z, m) => Math.pow((x - POND.x) / (POND.rx + m), 2) + Math.pow((z - POND.z) / (POND.rz + m), 2) < 1;

    // ---------- горы ----------
    const mountMats = [];
    [[-150, 26, 0.012, '#3a3a7c', '#5b5598', 4], [-95, 18, 0.018, '#2b2c66', '#4c478c', 11], [-60, 11, 0.03, '#1f2253', '#3c3b78', 23], [-36, 6, 0.05, '#171b44', '#2e3066', 37]].forEach(([z, amp, fr, base, rim, seed]) => {
      const pts = [], W = 340, N = 160;
      for (let i = 0; i <= N; i++) { const x = -W / 2 + W * i / N; pts.push([x, amp * (0.25 + fbm(x * fr + seed)) + (Math.abs(x) > 60 ? (Math.abs(x) - 60) * 0.05 : 0)]); }
      const sh = new T3.Shape(); sh.moveTo(-W / 2, -8); pts.forEach(p => sh.lineTo(p[0], p[1])); sh.lineTo(W / 2, -8);
      const g = new T3.ShapeGeometry(sh), pos = g.attributes.position, col = new Float32Array(pos.count * 3), cb = new T3.Color(base), cr = new T3.Color(rim);
      for (let i = 0; i < pos.count; i++) { const k = pos.getY(i) > 0 ? 1 : 0, c = cb.clone().lerp(cr, k * 0.8); col.set([c.r, c.g, c.b], i * 3); }
      g.setAttribute('color', new T3.BufferAttribute(col, 3));
      const mat = new T3.MeshBasicMaterial({ vertexColors: true }); mountMats.push(mat);
      const m = new T3.Mesh(g, mat); m.position.set(0, -1, z); scene.add(m);
    });

    // ---------- лунные лучи ----------
    const rayGeo = new T3.BufferGeometry(), rp = [], rk = [], apex = MOON.clone().multiplyScalar(210);
    for (let i = 0; i < 7; i++) {
      const bx = -26 + i * 9 + (hh(i + 9) - 0.5) * 6, bz = -22 - hh(i) * 18, w = 2.5 + hh(i + 2) * 4;
      rp.push(apex.x, apex.y, apex.z, bx - w, -1, bz, bx + w, -1, bz); rk.push(1, i, 0, i, 0, i);
    }
    rayGeo.setAttribute('position', new T3.Float32BufferAttribute(rp, 3)); rayGeo.setAttribute('k', new T3.Float32BufferAttribute(rk, 2));
    const rayMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, side: T3.DoubleSide, fog: false, uniforms: Object.assign({ uA: { value: 1 } }, U),
      vertexShader: 'attribute vec2 k; varying vec2 vK; void main(){ vK = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uT, uA, uDawn; varying vec2 vK; void main(){ float a = smoothstep(0., .5, vK.x) * smoothstep(1., .55, vK.x); float fl = .55 + .45 * sin(uT * .4 + vK.y * 2.1);
        gl_FragColor = vec4(mix(vec3(.45, .5, .95), vec3(1., .75, .5), uDawn) * a * fl * .11 * uA, 1.); ${OUT} ${ENC} }` });
    scene.add(new T3.Mesh(rayGeo, rayMat));

    // ---------- земля ----------
    const ground = new T3.PlaneGeometry(160, 90, 120, 60); ground.rotateX(-Math.PI / 2);
    { const p = ground.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, gY(p.getX(i), p.getZ(i) - 20)); ground.computeVertexNormals(); }
    const mossTex = tex(64, 64, g => { g.fillStyle = '#18264a'; g.fillRect(0, 0, 64, 64); });
    const groundMat = new T3.MeshLambertMaterial({ color: '#8090c0', map: mossTex });
    const gm = new T3.Mesh(ground, groundMat); gm.position.z = -20; scene.add(gm);
    ext('ground.webp', t => { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(26, 14); t.anisotropy = R.capabilities.getMaxAnisotropy(); groundMat.map = t; groundMat.color.set('#a8b4e0'); groundMat.needsUpdate = true; });

    // ---------- ёлки и пихты: ярусы с хвоей, кора, ветер, лунный ободок ----------
    function tierGeo(parts) {   // parts: [радиус, высота, низ, зубцов, провисание]
      const P = [], N = [], UV = [], C = [];
      const push = (p, n, uv, c) => { P.push(...p); N.push(...n); UV.push(...uv); C.push(c, c, c); };
      parts.forEach(([r, h, y, n, droop], ti) => {
        const top = [0, y + h, 0], under = [0, y + h * 0.28, 0], rim = [];
        for (let i = 0; i <= n * 2; i++) {
          const a = i / (n * 2) * Math.PI * 2, tip = i % 2 === 0, j = hh(i * 7.3 + ti * 13.1);
          const rr = tip ? r * (0.92 + j * 0.16) : r * 0.7, ry = y + (tip ? -droop * (0.6 + j * 0.6) : 0.1 * h);
          rim.push([Math.cos(a) * rr, ry, Math.sin(a) * rr, a, tip]);
        }
        for (let i = 0; i < n * 2; i++) {
          const A = rim[i], B = rim[i + 1], nA = [Math.cos(A[3]) * 0.75, 0.66, Math.sin(A[3]) * 0.75], nB = [Math.cos(B[3]) * 0.75, 0.66, Math.sin(B[3]) * 0.75];
          const uA = A[3] / 6.283 * 4 * r, uB = B[3] / 6.283 * 4 * r, cA = A[4] ? 1 : 0.72, cB = B[4] ? 1 : 0.72;
          push(top, [0, 1, 0], [(uA + uB) / 2, 0], 0.42); push(A.slice(0, 3), nA, [uA, h * 1.3], cA); push(B.slice(0, 3), nB, [uB, h * 1.3], cB);
          push(under, [0, -1, 0], [(uA + uB) / 2, 0], 0.22); push(B.slice(0, 3), [nB[0], -0.4, nB[2]], [uB, 0.6], 0.38); push(A.slice(0, 3), [nA[0], -0.4, nA[2]], [uA, 0.6], 0.38);
        }
      });
      const g = new T3.BufferGeometry();
      g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3));
      g.setAttribute('uv', new T3.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new T3.Float32BufferAttribute(C, 3));
      return g;
    }
    const PINE = tierGeo([[1.45, 1.5, 0.9, 9, 0.35], [1.2, 1.35, 1.75, 8, 0.3], [0.95, 1.2, 2.55, 8, 0.26], [0.7, 1.05, 3.3, 7, 0.22], [0.45, 0.95, 4.0, 6, 0.18]]);
    const FIR = tierGeo([[1.9, 1.3, 0.7, 11, 0.45], [1.5, 1.2, 1.5, 10, 0.38], [1.1, 1.1, 2.25, 9, 0.3], [0.7, 1.0, 2.95, 7, 0.22]]);
    const needleFallback = tex(64, 64, g => { g.fillStyle = '#163040'; g.fillRect(0, 0, 64, 64); });
    const treeUniforms = { uT: U.uT, uDawn: U.uDawn, uMoon: { value: MOON } };
    const treeMat = new T3.MeshLambertMaterial({ map: needleFallback, vertexColors: true });
    treeMat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, treeUniforms);
      sh.vertexShader = 'uniform float uT; uniform vec3 uMoon; varying float vRim;\n' + sh.vertexShader
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec4 iw = instanceMatrix * vec4(0., 0., 0., 1.);
          float sway = (sin(uT * .9 + iw.x * .35 + iw.z * .2) * .6 + sin(uT * 2.1 + iw.x) * .2) * (.6 + .4 * sin(uT * .5 - iw.x * .12));
          transformed.x += sway * .035 * transformed.y * transformed.y * .25;`)
        .replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>
          vec3 wn = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
          vRim = pow(max(dot(wn, normalize(vec3(uMoon.x, .25, uMoon.z))), 0.), 1.5);`);
      sh.fragmentShader = 'uniform float uDawn; varying float vRim;\n' + sh.fragmentShader
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += mix(vec3(.05,.08,.22), vec3(.25,.14,.12), uDawn) * vRim * vColor.r;`);
    };
    ext('needles.webp', t => { t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 4; treeMat.map = t; treeMat.needsUpdate = true; });
    const barkMat = new T3.MeshLambertMaterial({ color: '#5a4a6a' });
    ext('bark.webp', t => { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(2, 2); barkMat.map = t; barkMat.color.set('#a090b0'); barkMat.needsUpdate = true; });
    const TRUNK = new T3.CylinderGeometry(0.11, 0.2, 1.4, 7).translate(0, 0.55, 0);
    const trees = [];
    const near = [[-9.5, -6.5, 1.5, 0], [-12.5, -9, 1.7, 1], [9.8, -7, 1.6, 1], [12.8, -10, 1.5, 0], [-7.2, -10, 1.2, 0], [7.4, -11, 1.25, 0]];   // крупные ёлки по краям — «рамка» кадра
    near.forEach(([x, z, s, k]) => trees.push([x, z, s, Math.random() * 6.28, k]));
    for (let i = 0; i < 230; i++) {
      const z = -8 - Math.pow(Math.random(), 0.8) * 38, x = (Math.random() * 2 - 1) * (14 + (-z) * 1.1);
      if (z > -13 && Math.abs(x) < 7) continue;
      trees.push([x, z, 0.65 + Math.random() * 0.8, Math.random() * 6.28, Math.random() < 0.35 ? 1 : 0]);
    }
    const M4 = new T3.Matrix4(), Q = new T3.Quaternion(), V = new T3.Vector3(), S3 = new T3.Vector3(), UP = new T3.Vector3(0, 1, 0);
    const TC = ['#a8b8d0', '#b8c8d8', '#98a8c8', '#c0c8e0', '#a0b8c8'].map(c => new T3.Color(c));
    [0, 1].forEach(kind => {
      const list = trees.filter(t => t[4] === kind);
      const mesh = new T3.InstancedMesh(kind ? FIR : PINE, treeMat, list.length), trunk = new T3.InstancedMesh(TRUNK, barkMat, list.length);
      list.forEach(([x, z, s, r], i) => { Q.setFromAxisAngle(UP, r); M4.compose(V.set(x, gY(x, z) - 0.1, z), Q, S3.set(s, s * (0.9 + 0.3 * hh(i + kind * 50)), s)); mesh.setMatrixAt(i, M4); trunk.setMatrixAt(i, M4); mesh.setColorAt(i, TC[(i + kind) % TC.length]); });
      scene.add(mesh, trunk);
    });

    // ---------- туман ----------
    const mists = [];
    for (let i = 0; i < 7; i++) {
      const m = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color: i % 2 ? '#9aa0ff' : '#c8b8ff', transparent: true, opacity: 0.0, depthWrite: false, fog: false }));
      const z = -4 - i * 5.5; m.scale.set(30 + i * 6, 6 + i, 1); m.position.set((hh(i) - 0.5) * 30, 0.9 + i * 0.25, z); m.userData = { v: 0.25 + hh(i + 5) * 0.35, x0: m.position.x };
      scene.add(m); mists.push(m);
    }
    ext('mist.webp', t => mists.forEach(m => { m.material.map = t; m.material.needsUpdate = true; }));

    // ---------- трава ----------
    const blade = new T3.BufferGeometry();
    blade.setAttribute('position', new T3.Float32BufferAttribute([-0.05, 0, 0, 0.05, 0, 0, -0.035, 0.33, 0, 0.035, 0.33, 0, -0.018, 0.66, 0, 0.018, 0.66, 0, 0, 1, 0], 3));
    blade.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6]);
    const grassMat = new T3.ShaderMaterial({ side: T3.DoubleSide, fog: true,
      uniforms: T3.UniformsUtils.merge([T3.UniformsLib.fog, { uFly: { value: new T3.Vector3() }, uFlyI: { value: 1 } }]),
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
      fragmentShader: `uniform vec3 uFly; uniform float uFlyI, uDawn; varying float vH; varying vec3 vW; varying float vR;
        #include <fog_pars_fragment>
        void main(){
          vec3 c = mix(vec3(.02,.04,.10), mix(vec3(.09,.25,.32), vec3(.16,.22,.38), vR), vH);
          c += mix(vec3(.40,.42,.85), vec3(1.,.7,.55), uDawn) * pow(vH, 4.) * (.18 + uDawn * .25);
          float dl = length(vW - uFly); c += vec3(1., .72, .25) * uFlyI * .9 * exp(-dl * dl * .12) * (.3 + vH);
          gl_FragColor = vec4(c, 1.); ${OUT}
          #include <fog_fragment>
          ${ENC}
        }`
    });
    Object.assign(grassMat.uniforms, { uT: U.uT, uDawn: U.uDawn });
    const GN = 5200, gpos = [];
    for (let i = 0; i < GN * 1.3 && gpos.length < GN; i++) { const z = 6 - Math.pow(Math.random(), 1.3) * 18, x = (Math.random() * 2 - 1) * (9 + (8 - z) * 0.55); if (!inPond(x, z, 0.1)) gpos.push([x, z]); }
    const grass = new T3.InstancedMesh(blade, grassMat, gpos.length);
    gpos.forEach(([x, z], i) => { Q.setFromAxisAngle(UP, Math.random() * 6.28); const s = 0.35 + Math.random() * 0.55; M4.compose(V.set(x, gY(x, z) - 0.05, z), Q, S3.set(s * 1.3, s * (0.4 + Math.random() * 0.45), s)); grass.setMatrixAt(i, M4); });
    grass.frustumCulled = false; scene.add(grass);

    // ---------- роса: загорается там, где пролетел светлячок ----------
    const DN = 900, dp = new Float32Array(DN * 3), dr = new Float32Array(DN);
    for (let i = 0; i < DN; i++) { const g = gpos[Math.random() * gpos.length | 0]; dp.set([g[0] + rnd() * 0.1, gY(g[0], g[1]) + 0.15 + Math.random() * 0.25, g[1]], i * 3); dr[i] = Math.random(); }
    const dg = new T3.BufferGeometry(); dg.setAttribute('position', new T3.BufferAttribute(dp, 3)); dg.setAttribute('r', new T3.BufferAttribute(dr, 1));
    const TRN = 14, trv = []; for (let i = 0; i < TRN; i++) trv.push(new T3.Vector4(0, -99, 0, 99));
    const dewMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: Object.assign({ uPR: { value: 1 }, uH: { value: 800 }, uTr: { value: trv } }, U),
      vertexShader: `attribute float r; uniform float uT, uPR, uH; uniform vec4 uTr[${TRN}]; varying float vL, vR;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); float L = 0.;
          for (int i = 0; i < ${TRN}; i++) { vec2 d = position.xz - uTr[i].xz; float hgt = max(uTr[i].y - position.y, 0.); L += exp(-dot(d, d) * .7) * exp(-uTr[i].w * .8) * exp(-hgt * .3); }
          vL = min(L, 1.4); vR = r; gl_PointSize = uPR * uH * .012 * (.6 + r) * (1. + vL) * 11. / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uT; varying float vL, vR; void main(){ float d = length(gl_PointCoord - .5) * 2.; float tw = .5 + .5 * sin(uT * 1.7 + vR * 30.);
        vec3 c = vec3(.55, .7, 1.) * .12 * tw + vec3(1., .85, .45) * vL; gl_FragColor = vec4(c * exp(-d * d * 6.), 1.); ${OUT} ${ENC} }` });
    const dew = new T3.Points(dg, dewMat); dew.frustumCulled = false; scene.add(dew);

    // ---------- озерцо: небо, луна и светлячок отражаются, по воде бежит рябь ----------
    const pondY = gyRaw(POND.x, POND.z) - 0.22;
    const pondMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: Object.assign({ uFly: { value: new T3.Vector3() }, uFlyI: { value: 1 }, uMoon: { value: MOON }, uSun: { value: SUN } }, U),
      vertexShader: 'varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uT, uDawn, uFlyI; uniform vec3 uFly, uMoon, uSun; varying vec3 vW; varying vec2 vUv;
        ${SKYFN}
        void main(){
          vec2 q = vUv * 2. - 1.; float r = length(q); if (r > 1.) discard;
          float rip = sin(vW.x * 6. + uT * 1.3) * sin(vW.z * 7. - uT * 1.1) * .5 + sin((vW.x + vW.z) * 13. + uT * 2.) * .25;
          vec3 n = normalize(vec3(rip * .05, 1., rip * .04));
          vec3 v = normalize(vW - cameraPosition), rd = reflect(v, n);
          vec3 c = skyCol(rd, uDawn) * 1.5;
          vec2 sq = floor(rd.xz / max(rd.y, .05) * 60.); float sh = fract(sin(dot(sq, vec2(12.9898, 78.233))) * 43758.5453);
          c += vec3(.8, .85, 1.) * step(.985, sh) * (.5 + .5 * sin(uT * 1.3 + sh * 40.)) * .35 * (1. - uDawn);   // звёзды в воде
          float m = max(dot(rd, uMoon), 0.); c += (vec3(1., .95, .85) * pow(m, 400.) * 2.5 + vec3(.6, .6, .9) * pow(m, 40.) * .35) * (1. - uDawn * .7);
          float s = max(dot(rd, uSun), 0.); c += vec3(1., .75, .45) * pow(s, 30.) * smoothstep(.6, 1., uDawn);
          vec3 F = vec3(uFly.x, 2. * vW.y - uFly.y, uFly.z); float a = 1. - dot(v, normalize(F - cameraPosition));
          c += vec3(1., .8, .35) * uFlyI * (exp(-a * 9000.) * 1.6 + exp(-a * 700.) * .35);
          c *= .55 + .45 * pow(1. - max(-v.y, 0.), 3.);
          c += vec3(.5, .6, 1.) * smoothstep(.8, .98, r) * .25;
          c += vec3(.6, .7, 1.) * pow(max(sin(r * 26. - uT * 1.6), 0.), 12.) * .08 * smoothstep(.95, .3, r);   // тихие круги на воде
          gl_FragColor = vec4(c, smoothstep(1., .9, r) * .94); ${OUT} ${ENC}
        }` });
    const pond = new T3.Mesh(new T3.CircleGeometry(1, 56).rotateX(-Math.PI / 2), pondMat); pond.scale.set(POND.rx, 1, POND.rz); pond.position.set(POND.x, pondY, POND.z); scene.add(pond);
    const reedMat = new T3.MeshLambertMaterial({ color: '#1a3a46' });
    const reeds = new T3.InstancedMesh(new T3.ConeGeometry(0.025, 1, 4).translate(0, 0.5, 0), reedMat, 46);
    for (let i = 0; i < 46; i++) { const a = (i < 30 ? 2.2 + i * 0.07 : 5.2 + (i - 30) * 0.06) + rnd() * 0.05, rr = 1.02 + Math.random() * 0.12, x = POND.x + Math.cos(a) * POND.rx * rr, z = POND.z + Math.sin(a) * POND.rz * rr; Q.setFromEuler(new T3.Euler(rnd() * 0.12, 0, rnd() * 0.12)); M4.compose(V.set(x, gY(x, z), z), Q, S3.set(1, 0.6 + Math.random() * 0.7, 1)); reeds.setMatrixAt(i, M4); }
    scene.add(reeds);
    const rocks = new T3.InstancedMesh(new T3.DodecahedronGeometry(0.3, 0), new T3.MeshLambertMaterial({ color: '#2e3150', flatShading: true }), 9);
    for (let i = 0; i < 9; i++) { const a = i * 0.71 + 0.3, x = POND.x + Math.cos(a) * POND.rx * 1.04, z = POND.z + Math.sin(a) * POND.rz * 1.06; Q.setFromEuler(new T3.Euler(rnd(), rnd(), rnd())); const s = 0.5 + Math.random() * 0.8; M4.compose(V.set(x, gY(x, z) + 0.02, z), Q, S3.set(s, s * 0.55, s)); rocks.setMatrixAt(i, M4); }
    scene.add(rocks);

    // ---------- грибы: вспыхивают и звенят, когда рядом светлячок ----------
    const shrooms = [];
    [[-5.2, 1.5, '#5ef2ff'], [-5.1, 2.0, '#7dffc9'], [-5.9, 2.8, '#5ef2ff'], [5.0, 1.0, '#ff8de1'], [5.8, 2.1, '#b48dff'], [4.4, 3.1, '#ff8de1'], [-2.8, -3.4, '#7dffc9'], [0.9, -2.6, '#5ef2ff'], [-4.9, 4.7, '#b48dff'], [2.9, 0.7, '#7dffc9']].forEach(([x, z, c], i) => {
      const g = new T3.Group(), s = 0.6 + hh(i + 3) * 0.6;
      const stem = new T3.Mesh(new T3.CylinderGeometry(0.05, 0.08, 0.32, 6).translate(0, 0.16, 0), new T3.MeshLambertMaterial({ color: '#8a86b0' }));
      const capMat = new T3.MeshBasicMaterial({ color: c, toneMapped: false });
      const cap = new T3.Mesh(new T3.SphereGeometry(0.2, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.75, 1).translate(0, 0.3, 0), capMat);
      const h = halo(c, 1.6, 0.55); h.position.y = 0.35;
      g.add(stem, cap, h); g.position.set(x, gY(x, z), z); g.scale.setScalar(s); g.rotation.z = (hh(i) - 0.5) * 0.4; scene.add(g);
      shrooms.push({ h, i, g, base: new T3.Color(c), capMat, boost: 0, cool: 0 });
    });

    // ---------- рой светлячков (в финале — сердечко) ----------
    const FN = 170, fp = new Float32Array(FN * 3), fa = new Float32Array(FN * 2), fh = new Float32Array(FN * 3);
    for (let i = 0; i < FN; i++) {
      fp.set([(Math.random() * 2 - 1) * 26, 0.3 + Math.random() * 7, 7 - Math.random() * 40], i * 3); fa.set([Math.random() * 6.28, 0.6 + Math.random() * 0.8], i * 2);
      const t = i / FN * Math.PI * 2, hx = 16 * Math.pow(Math.sin(t), 3), hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      fh.set([hx / 17 * 2.4, 3.3 + hy / 17 * 2.4, -1.5], i * 3);
    }
    const fg = new T3.BufferGeometry(); fg.setAttribute('position', new T3.BufferAttribute(fp, 3)); fg.setAttribute('a', new T3.BufferAttribute(fa, 2)); fg.setAttribute('h', new T3.BufferAttribute(fh, 3));
    const swarmMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: Object.assign({ uPR: { value: 1 }, uH: { value: 800 }, uI: { value: 1 }, uHeart: { value: 0 } }, U),
      vertexShader: `attribute vec2 a; attribute vec3 h; uniform float uT, uPR, uH, uHeart; varying float vA, vB;
        void main(){ vec3 p = position + vec3(sin(uT * .3 * a.y + a.x) * 1.2, sin(uT * .5 * a.y + a.x * 2.) * .5, cos(uT * .25 + a.x) * 1.);
          float k = smoothstep(0., 1., clamp(uHeart * 1.6 - a.x / 6.28 * .6, 0., 1.));
          p = mix(p, h + vec3(sin(uT * 2. + a.x) * .04, cos(uT * 1.7 + a.x) * .04, 0.), k);
          vec4 mv = modelViewMatrix * vec4(p, 1.); float dz = -mv.z;
          vA = mix(smoothstep(-.2, .8, sin(uT * 1.6 * a.y + a.x * 5.)), 1., k); vB = clamp(1. - abs(dz - 11.) / 9., .15, 1.);
          gl_PointSize = uPR * uH * .018 * (1. + (1. - vB) * 2.5) * 11. / dz * a.y * (1. + k * .3); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uI; varying float vA, vB; void main(){ float d = length(gl_PointCoord - .5) * 2.; float core = exp(-d * d * mix(3., 14., vB)); gl_FragColor = vec4(vec3(1., .86, .38) * core * vA * mix(.35, 1., vB) * uI, 1.); ${OUT} ${ENC} }` });
    const swarm = new T3.Points(fg, swarmMat); swarm.frustumCulled = false; scene.add(swarm);

    // ---------- пыльца с физикой ----------
    const PN = 700, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 3), pl = new Float32Array(PN * 2), pv = new Float32Array(PN * 3), plife = new Float32Array(PN * 2);
    const pgeo = new T3.BufferGeometry(); pgeo.setAttribute('position', new T3.BufferAttribute(pp, 3)); pgeo.setAttribute('color', new T3.BufferAttribute(pc, 3)); pgeo.setAttribute('l', new T3.BufferAttribute(pl, 2));
    const dustMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, uniforms: Object.assign({ uPR: { value: 1 }, uH: { value: 800 } }, U),
      vertexShader: `attribute vec3 color; attribute vec2 l; uniform float uPR, uH, uT; varying vec3 vC; varying float vA, vR;
        void main(){ vC = color; float k = l.x; vA = k * k * (3. - 2. * k) * (.8 + .2 * sin(uT * 9. + l.y * 40.)); vR = l.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = uPR * uH * .02 * (.5 + l.y) * (.4 + k) * 11. / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA, vR; void main(){ vec2 q = gl_PointCoord - .5; float c = cos(vR * 6.), s = sin(vR * 6.); q = mat2(c, -s, s, c) * q;
        float d = length(q); float star = exp(-abs(q.x) * 26.) * exp(-abs(q.y) * 5.) + exp(-abs(q.y) * 26.) * exp(-abs(q.x) * 5.);
        gl_FragColor = vec4(vC * (exp(-d * d * 60.) * 1.4 + star * .9) * vA, 1.); ${OUT} ${ENC} }` });
    const dust = new T3.Points(pgeo, dustMat); dust.frustumCulled = false; scene.add(dust);
    const PAL = { gold: ['#ffe27a', '#ffd04a', '#fff3b8', '#ffb86a'], party: ['#ffd84a', '#ff7ab6', '#7ee08a', '#7cc4ff', '#c79bff'], pink: ['#ff9fd0', '#ffc2a0', '#ffe3f2', '#e8b0ff'] };
    const PALC = {}; for (const k in PAL) PALC[k] = PAL[k].map(c => new T3.Color(c));
    let pHead = 0;
    const DUSTK = CALM ? 0.35 : 1;
    function emit(x, y, z, vx, vy, vz, life, pal) {
      const i = pHead; pHead = (pHead + 1) % PN; const c = PALC[pal][Math.random() * PALC[pal].length | 0];
      pp.set([x, y, z], i * 3); pv.set([vx, vy, vz], i * 3); pc.set([c.r, c.g, c.b], i * 3); plife[i * 2] = life; plife[i * 2 + 1] = life; pl[i * 2] = 1; pl[i * 2 + 1] = Math.random();
    }
    function burst(at, n, speed, pal, up) { n = Math.round(n * DUSTK); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, b = Math.acos(rnd()), s = speed * (0.5 + Math.random() * 0.6); emit(at.x, at.y, at.z, Math.sin(b) * Math.cos(a) * s, Math.cos(b) * s * 0.8 + (up || 0), Math.sin(b) * Math.sin(a) * s * 0.6, 0.9 + Math.random() * 0.9, pal); } }
    function stepDust(dt, T) {
      for (let i = 0; i < PN; i++) {
        if (plife[i * 2] <= 0) { pl[i * 2] = 0; continue; }
        plife[i * 2] -= dt; const k = Math.max(0, plife[i * 2] / plife[i * 2 + 1]); pl[i * 2] = k;
        const j = i * 3; let vx = pv[j], vy = pv[j + 1], vz = pv[j + 2];
        const x = pp[j], y = pp[j + 1], z = pp[j + 2];
        vx += Math.sin(y * 2.1 + T * 1.3 + i) * 0.6 * dt; vz += Math.cos(x * 1.7 + T) * 0.4 * dt;
        vy += (-0.55 + 0.35 * (1 - k)) * dt;
        const drag = Math.exp(-1.6 * dt); vx *= drag; vy *= drag; vz *= drag;
        pv[j] = vx; pv[j + 1] = vy; pv[j + 2] = vz; pp[j] = x + vx * dt; pp[j + 1] = Math.max(gY(x, z) + 0.02, y + vy * dt); pp[j + 2] = z + vz * dt;
      }
      pgeo.attributes.position.needsUpdate = true; pgeo.attributes.l.needsUpdate = true; pgeo.attributes.color.needsUpdate = true;
    }

    // ---------- мультяшный материал для тел: мягкий свет, ободок, отсвет фонарика ----------
    const GLOWP = { value: new T3.Vector3() };
    const toon = (col, rim, glow) => new T3.ShaderMaterial({ uniforms: { uCol: { value: new T3.Color(col) }, uRim: { value: new T3.Color(rim) }, uGlow: { value: glow == null ? 1 : glow }, uGP: GLOWP, uDawn: U.uDawn },
      vertexShader: 'varying vec3 vN, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform vec3 uCol, uRim, uGP; uniform float uGlow, uDawn; varying vec3 vN, vW;
        void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
          float key = smoothstep(.2, .8, dot(n, normalize(vec3(-.5, .7, .6))) * .5 + .5);
          vec3 c = uCol * (.38 + .62 * key) * mix(vec3(.85,.9,1.15), vec3(1.15,1.,.9), uDawn);
          vec3 gl = uGP - vW; float gd = length(gl); c += vec3(1., .78, .35) * max(dot(n, gl / gd), 0.) * uGlow * .55 / (1. + gd * gd * 30.);
          c += uRim * pow(1. - max(dot(n, v), 0.), 2.6);
          gl_FragColor = vec4(c, 1.); ${ENC} }` });
    // глаз: белок, радужка с переливом, зрачок, два блика (рисуем по направлению нормали в координатах глаза)
    const eyeMat = (iris) => new T3.ShaderMaterial({ uniforms: { uIris: { value: new T3.Color(iris) } },
      vertexShader: 'varying vec3 vL, vN, vW; void main(){ vL = normalize(position); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform vec3 uIris; varying vec3 vL, vN, vW;
        void main(){ float z = vL.z; vec2 p = vL.xy;
          float r = length(p) * step(0., z);
          vec3 c = vec3(.97, .97, 1.) * (.75 + .25 * vL.y);
          float iris = smoothstep(.62, .58, r) * step(0., z); float pup = smoothstep(.34, .30, r) * step(0., z);
          vec3 ic = mix(uIris * 1.4, uIris * .5, smoothstep(.1, .6, length(p - vec2(0., -.15))));
          c = mix(c, ic, iris); c = mix(c, vec3(.03, .02, .06), pup);
          c += vec3(1.) * smoothstep(.13, .09, length(p - vec2(.2, .24))) * step(0., z);
          c += vec3(1.) * smoothstep(.06, .04, length(p - vec2(-.17, -.2))) * step(0., z) * .8;
          vec3 v = normalize(cameraPosition - vW); c *= .8 + .2 * max(dot(normalize(vN), v), 0.);
          gl_FragColor = vec4(c, 1.); ${ENC} }` });

    // ---------- светлячок ----------
    const hero = new T3.Group();
    const lanternPts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, r = Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.27 * (1 + 0.06 * Math.sin(t * 6.283 * 4)); lanternPts.push(new T3.Vector2(Math.max(0.001, r), -t * 0.62)); }
    const lanternMat = new T3.ShaderMaterial({ uniforms: { uT: U.uT, uP: { value: 1 } },
      vertexShader: 'varying float vY; varying vec3 vN, vW; void main(){ vY = position.y; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uT, uP; varying float vY; varying vec3 vN, vW;
        void main(){ float t = clamp(-vY / .62, 0., 1.); vec3 v = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), v), 0.);
          float seg = smoothstep(.0, .18, abs(fract(t * 4.) - .5));
          vec3 shell = vec3(.30, .22, .42) * (.5 + .5 * f);
          vec3 lamp = mix(vec3(1., .78, .3), vec3(1., .98, .7), f) * (1.1 + .25 * uP);
          float lit = smoothstep(.25, .55, t);
          vec3 c = mix(shell * (.7 + .3 * seg), lamp * (.85 + .15 * seg), lit);
          c += vec3(1., .85, .4) * pow(1. - f, 2.) * lit * .6;
          gl_FragColor = vec4(c, 1.); ${ENC} }` });
    const lantern = new T3.Mesh(new T3.LatheGeometry(lanternPts, 28), lanternMat); lantern.position.set(0, 0.06, -0.04); lantern.rotation.x = 0.25;
    const thorax = new T3.Mesh(new T3.SphereGeometry(0.17, 24, 16).scale(1.05, 0.85, 1), toon('#4b3c78', '#8d7cff', 1)); thorax.position.set(0, 0.14, 0.02);
    const collar = new T3.Mesh(new T3.TorusGeometry(0.15, 0.035, 10, 24), toon('#ff9f6a', '#ffd0a0', 1)); collar.position.set(0, 0.22, 0.03); collar.rotation.x = Math.PI / 2 - 0.25;
    const head = new T3.Mesh(new T3.SphereGeometry(0.22, 32, 24), toon('#3f3270', '#9a8cff', 1.4)); head.position.set(0, 0.42, 0.07);
    hero.add(lantern, thorax, collar, head);
    const eyes = [];
    [-1, 1].forEach(sd => {
      const e = new T3.Mesh(new T3.SphereGeometry(0.085, 24, 18), eyeMat('#6a4cff')); e.position.set(sd * 0.085, 0.45, 0.22); e.rotation.y = sd * 0.18; hero.add(e); eyes.push(e);
      const lid = new T3.Mesh(new T3.SphereGeometry(0.09, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon('#3f3270', '#9a8cff', 1.4)); lid.position.copy(e.position); lid.rotation.x = -0.15; lid.scale.y = 0.01; hero.add(lid); e.userData.lid = lid;
      const cheek = new T3.Mesh(new T3.CircleGeometry(0.04, 16), new T3.MeshBasicMaterial({ color: '#ff8fb8', transparent: true, opacity: 0.55, depthWrite: false })); cheek.position.set(sd * 0.15, 0.36, 0.25); cheek.rotation.y = sd * 0.5; hero.add(cheek);
      const curve = new T3.CatmullRomCurve3([new T3.Vector3(sd * 0.06, 0.6, 0.1), new T3.Vector3(sd * 0.09, 0.74, 0.12), new T3.Vector3(sd * 0.18, 0.84, 0.08), new T3.Vector3(sd * 0.27, 0.86, 0.02)]);
      hero.add(new T3.Mesh(new T3.TubeGeometry(curve, 16, 0.013, 6, false), toon('#2c2350', '#8d7cff', 0.5)));
      const tip = new T3.Mesh(new T3.SphereGeometry(0.035, 12, 10), new T3.MeshBasicMaterial({ color: '#ffe680', toneMapped: false })); tip.position.set(sd * 0.28, 0.86, 0.02); hero.add(tip);
      const th = halo('#ffd75a', 0.35, 0.8); th.position.copy(tip.position); hero.add(th);
      for (let k = 0; k < 3; k++) {
        const lc = new T3.CatmullRomCurve3([new T3.Vector3(sd * 0.1, 0.1 - k * 0.05, 0.08), new T3.Vector3(sd * 0.2, 0.02 - k * 0.05, 0.12), new T3.Vector3(sd * 0.23, -0.12 - k * 0.06, 0.1)]);
        const leg = new T3.Mesh(new T3.TubeGeometry(lc, 8, 0.012, 5, false), toon('#2c2350', '#7c6cff', 0.8)); leg.userData.k = k; hero.add(leg);
      }
    });
    const smile = new T3.Mesh(new T3.TorusGeometry(0.05, 0.011, 8, 16, Math.PI), new T3.MeshBasicMaterial({ color: '#ffffff' })); smile.position.set(0, 0.34, 0.285); smile.rotation.z = Math.PI; hero.add(smile);
    const fwMat = new T3.MeshBasicMaterial({ map: glowTex, transparent: true, side: T3.DoubleSide, depthWrite: false, fog: false, opacity: 0.85, color: '#cfe4ff' });
    ext('fwing.webp', t => { fwMat.map = t; fwMat.color.set('#e8f0ff'); fwMat.needsUpdate = true; });
    const wings = [];
    [[-1, 0.62, 0.3, 0.3, 0], [1, 0.62, 0.3, 0.3, 0], [-1, 0.5, 0.25, 0.18, 1], [1, 0.5, 0.25, 0.18, 1]].forEach(([sd, w, h, y, hind]) => {
      const pvt = new T3.Group(); const m = new T3.Mesh(new T3.PlaneGeometry(w, h).translate(w / 2, 0, 0), fwMat); pvt.add(m);
      pvt.position.set(sd * 0.1, y, -0.08); pvt.scale.x = sd; pvt.userData = { hind, tilt: hind ? -0.45 : 0.3 }; hero.add(pvt); wings.push(pvt);
    });
    const heroHalo = halo('#ffd75a', 3.2, 0.5), heroHalo2 = halo('#ffef9a', 0.9, 0.7);
    heroHalo.position.y = -0.2; heroHalo2.position.y = -0.24;
    hero.add(heroHalo, heroHalo2); scene.add(hero);

    // ---------- бабочка ----------
    const bfly = new T3.Group();
    const bwTex = { value: glowTex };
    ext('wing.webp', t => { bwTex.value = t; });
    const bwMat = (v0, v1) => new T3.ShaderMaterial({ transparent: true, side: T3.DoubleSide, depthWrite: false, uniforms: { map: bwTex, uT: U.uT, uV: { value: new T3.Vector2(v0, v1) }, uCup: { value: 0 } },
      vertexShader: `uniform float uT, uCup; uniform vec2 uV; varying vec2 vUv; varying vec3 vN, vW;
        void main(){ vUv = vec2(uv.x, uV.x + uv.y * (uV.y - uV.x)); vec3 p = position; float x = p.x;
          p.z += (x * x * .35 + abs(p.y) * x * .25) * (.4 + uCup) + sin(uT * 3. + x * 4.) * .02 * x;
          vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * vec3(0., 0., 1.)); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vN, vW;
        void main(){ vec4 t = texture2D(map, vUv); if (t.a < .02) discard; vec3 v = normalize(cameraPosition - vW); float f = abs(dot(normalize(vN), v));
          vec3 c = t.rgb * (.75 + .35 * f) + mix(vec3(.35, .2, .6), vec3(.2, .5, .6), f) * pow(1. - f, 2.) * .5;
          gl_FragColor = vec4(c * 1.05, t.a); ${ENC} }` });
    const bwings = [];
    [-1, 1].forEach(sd => {
      [[0, 0.46, 1, 0.3], [1, 0, 0.56, -0.3]].forEach(([hind, v0, v1, y]) => {
        const pvt = new T3.Group(); const mat = bwMat(v0, v1);
        const m = new T3.Mesh(new T3.PlaneGeometry(1.3, 1.3 * (v1 - v0), 10, 8).translate(0.65, 0, 0), mat); pvt.add(m);
        pvt.position.set(sd * 0.05, y * 0.9, 0); pvt.scale.x = sd; pvt.userData = { hind, mat }; bfly.add(pvt); bwings.push(pvt);
      });
    });
    const bodyMat = toon('#3a2a5a', '#ffb0e0', 0.4);
    for (let k = 0; k < 6; k++) { const s = new T3.Mesh(new T3.SphereGeometry(0.075 * (1 - k * 0.1), 14, 10), bodyMat); s.position.set(0, -0.1 - k * 0.11, -0.01); s.scale.set(1, 1.2, 1); bfly.add(s); }
    const bthor = new T3.Mesh(new T3.SphereGeometry(0.1, 18, 12).scale(1, 1.3, 1), toon('#4a3070', '#ffc0f0', 0.4)); bthor.position.y = 0.06; bfly.add(bthor);
    const bhead = new T3.Mesh(new T3.SphereGeometry(0.1, 20, 14), toon('#3a2a5a', '#ffb0e0', 0.4)); bhead.position.y = 0.25; bfly.add(bhead);
    [-1, 1].forEach(sd => {
      const e = new T3.Mesh(new T3.SphereGeometry(0.045, 16, 12), eyeMat('#ff5aa8')); e.position.set(sd * 0.05, 0.27, 0.075); bfly.add(e);
      const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new T3.Vector3(sd * (0.03 + t * 0.22), 0.32 + t * 0.42, 0.05 - t * 0.05)); }
      const last = pts[pts.length - 1]; for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI * 1.4; pts.push(new T3.Vector3(last.x + sd * Math.sin(a) * 0.05, last.y + (1 - Math.cos(a)) * 0.05, last.z)); }
      bfly.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), 24, 0.01, 5, false), toon('#2a1a40', '#ffb0e0', 0)));
    });
    bfly.add(halo('#ff9fd0', 3.5, 0.15)); bfly.scale.setScalar(1.35); bfly.visible = false; scene.add(bfly);

    // светлячок и бабочка — на своём слое: при «фокусе на близком» их рисуем поверх размытого фона
    hero.traverse(o => o.layers.set(1)); bfly.traverse(o => o.layers.set(1));
    cam.layers.enableAll();

    // ---------- конфетти ----------
    const CN = 160, conf = new T3.InstancedMesh(new T3.PlaneGeometry(0.12, 0.07), new T3.MeshBasicMaterial({ side: T3.DoubleSide, fog: false, toneMapped: false }), CN);
    const cdat = []; for (let i = 0; i < CN; i++) { conf.setColorAt(i, PALC.party[i % PALC.party.length]); cdat.push([(Math.random() * 2 - 1) * 6, Math.random() * 6, 2 + Math.random() * 5, Math.random() * 6.28, 0.6 + Math.random()]); }
    conf.visible = false; conf.frustumCulled = false; scene.add(conf);

    // ---------- созвездие-светлячок (финал) ----------
    const CST = [[0.74, 0.12], [0.74, 0.19], [0.74, 0.27], [0.68, 0.15], [0.63, 0.21], [0.80, 0.15], [0.85, 0.21], [0.71, 0.08], [0.77, 0.08]];
    const CSL = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 1], [1, 5], [5, 6], [6, 1], [0, 7], [0, 8]];
    const cst = new T3.Group(); cst.visible = false; scene.add(cst);
    const cstStars = CST.map(() => { const s = halo('#dfe8ff', 7, 0); cst.add(s); return s; });
    const lineMat = new T3.MeshBasicMaterial({ color: '#bcd0ff', transparent: true, opacity: 0, blending: T3.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false });
    const cstLines = CSL.map(() => { const m = new T3.Mesh(new T3.PlaneGeometry(1, 0.7).translate(0.5, 0, 0), lineMat); cst.add(m); return m; });
    let cstT = -1;
    function placeConstellation() {
      const P = CST.map(([x, y]) => screenTo(x, y, -280, new T3.Vector3()));
      cstStars.forEach((s, i) => s.position.copy(P[i]));
      cstLines.forEach((m, i) => { const [a, b] = CSL[i], A = P[a], B = P[b]; m.position.copy(A); m.userData.len = A.distanceTo(B); m.rotation.set(0, 0, Math.atan2(B.y - A.y, B.x - A.x)); m.scale.x = 0.001; });
    }

    // ---------- падающие звёзды ----------
    const shootMat = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: T3.AdditiveBlending, fog: false, uniforms: { uA: { value: 0 } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uA; varying vec2 vU; void main(){ float a = pow(vU.x, 3.) * exp(-pow((vU.y - .5) * 2.6, 2.) * (1. + 6. * (1. - vU.x))); gl_FragColor = vec4(vec3(.85, .9, 1.) * a * uA * 1.6, 1.); ${OUT} ${ENC} }` });
    const shoot = new T3.Mesh(new T3.PlaneGeometry(1, 1), shootMat); shoot.visible = false; scene.add(shoot);
    const sh = { t: -3, dur: 1.1, from: new T3.Vector3(), dir: new T3.Vector3() };

    // ---------- постпроцесс ----------
    const RTO = { type: T3.UnsignedByteType };
    const rtScene = new T3.WebGLRenderTarget(2, 2, Object.assign({ samples: GL2 ? 4 : 0 }, RTO)), rtMix = new T3.WebGLRenderTarget(2, 2, Object.assign({ samples: GL2 ? 4 : 0 }, RTO));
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
    const mixMat = new T3.ShaderMaterial({ uniforms: { tS: { value: null }, tB: { value: null }, uK: { value: 0 } }, vertexShader: VQ, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D tS, tB; uniform float uK; varying vec2 vUv; void main(){ vec2 q = vUv - .5; float k = uK * smoothstep(.0, .25, length(q * vec2(1.6, 1.))); gl_FragColor = vec4(mix(texture2D(tS, vUv).rgb, texture2D(tB, vUv).rgb, k), 1.); }' });
    const compMat = new T3.ShaderMaterial({ uniforms: { tS: { value: null }, tB1: { value: null }, tB2: { value: null }, uT: { value: 0 }, uK: { value: 1 }, uDark: { value: 0 }, uDawn: U.uDawn }, vertexShader: VQ, depthTest: false, depthWrite: false,
      fragmentShader: `uniform sampler2D tS, tB1, tB2; uniform float uT, uK, uDark, uDawn; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          vec3 c = texture2D(tS, vUv).rgb;
          vec3 b = texture2D(tB1, vUv).rgb * .9 + texture2D(tB2, vUv).rgb * 1.3;
          c += b * uK * mix(vec3(1., .95, 1.05), vec3(1.08, .96, .9), uDawn);
          c = pow(max(c, 0.), vec3(1. / 2.2));
          c = mix(c, c * mix(vec3(1.02, .98, 1.08), vec3(1.06, 1., .96), uDawn), .5);
          vec2 q = vUv - .5; c *= 1. - dot(q, q) * .85;
          c += (h(vUv * 931. + fract(uT * 7.)) - .5) * .02;
          c *= 1. - uDark * .82;
          gl_FragColor = vec4(min(c, vec3(1.)), 1.);
        }` });
    function pass(mat, target) { quad.material = mat; R.setRenderTarget(target); R.render(qScene, qCam); }
    function blur2(src, a, b, s) { blurMat.uniforms.tex.value = src.texture; blurMat.uniforms.dir.value.set(s / a.width, 0); pass(blurMat, a); blurMat.uniforms.tex.value = a.texture; blurMat.uniforms.dir.value.set(0, s / a.height); pass(blurMat, b); }

    // ---------- кадр ----------
    let host = null, W = 2, H = 2, prevT = 0, fN = 0, fT = 0, qual = 0;
    const PRS = [Math.min(1.5, devicePixelRatio || 1), 1, 1, 0.75];
    const ray = new T3.Vector3(), tmp = new T3.Vector3(), tgt = new T3.Vector3(), hp = new T3.Vector3(0, 3, 0), hv = new T3.Vector3();
    let emitAcc = 0, dawn = 0, heart = 0, trAcc = 0, trHead = 0;
    function screenTo(fx, fy, z, out) {
      ray.set(fx * 2 - 1, -(fy * 2 - 1), 0.5).unproject(cam).sub(cam.position).normalize();
      const t = (z - cam.position.z) / ray.z; return out.copy(cam.position).addScaledVector(ray, t);
    }
    function sizeRT() {
      const pw = Math.max(2, W * R.getPixelRatio() | 0), ph = Math.max(2, H * R.getPixelRatio() | 0);
      rtScene.setSize(pw, ph); rtMix.setSize(pw, ph); rtA.setSize(pw >> 1, ph >> 1); rtB.setSize(pw >> 1, ph >> 1); rtC.setSize(pw >> 2, ph >> 2); rtD.setSize(pw >> 2, ph >> 2);
    }
    function fit() { if (!host) return; const r = host.getBoundingClientRect(); const w = Math.max(2, r.width | 0), h = Math.max(2, r.height | 0); if (w === W && h === H) return; W = w; H = h; R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); sizeRT(); }
    const api = {
      ok: true, calm: CALM, hero: null,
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
        const now = performance.now(); if (!fT) fT = now; fN++;
        if (now - fT > 1500) { const fps = fN * 1000 / (now - fT); fN = 0; fT = now; if (fps < 28) { if (qual < PRS.length - 1) { qual++; R.setPixelRatio(PRS[qual]); W = H = 0; fit(); } else if (fps < 18) { api.ok = false; el.remove(); return; } } }
        const pr = R.getPixelRatio();
        // рассвет: ночь понемногу теплеет, в финале — солнце
        dawn += ((s.dawn || 0) - dawn) * Math.min(1, dt * 0.6);
        U.uT.value = T; U.uDawn.value = dawn; U.uBeat.value = s.beat || 0;
        const sway = CALM ? 0 : 1;
        cam.position.set(Math.sin(T * 0.11) * 0.45 * sway, 2.2 + Math.sin(T * 0.17) * 0.12 * sway, 11 + Math.sin(T * 0.07) * 0.2 * sway); cam.lookAt(LOOK); cam.updateMatrixWorld();
        for (const m of [starMat, swarmMat, dustMat, dewMat]) m.uniforms.uPR.value = pr;
        swarmMat.uniforms.uH.value = H; dustMat.uniforms.uH.value = H; dewMat.uniforms.uH.value = H;
        swarmMat.uniforms.uI.value = (1 - 0.7 * s.dark) * (1 - dawn * 0.4); rayMat.uniforms.uA.value = (1 - 0.6 * s.dark) * (1 - dawn);
        scene.fog.color.copy(FOGN).lerp(FOGD, dawn);
        hemi.color.copy(HEMI_N).lerp(HEMI_D, dawn); hemi.intensity = 0.32 + dawn * 0.35;
        moonL.color.copy(ML_N).lerp(ML_D, dawn); moonL.position.copy(MOON).lerp(SUN, dawn).multiplyScalar(50); moonL.intensity = 0.45 + dawn * 0.3;
        mountMats.forEach(m => m.color.setRGB(1 + dawn * 0.45, 1 + dawn * 0.2, 1 + dawn * 0.25));
        moonMat.opacity = 1 - dawn * 0.65; moonGlow.material.opacity = 0.28 * (1 - dawn);
        const sunK = Math.max(0, (dawn - 0.6) / 0.4);
        sunGlow.position.copy(SUN).multiplyScalar(420).setY(-12 + sunK * 34); sunDisc.position.copy(sunGlow.position);
        sunGlow.material.opacity = sunK * 0.7; sunDisc.material.opacity = sunK;

        // светлячок «на пружине»
        screenTo(s.pos[0], s.pos[1], 0, tgt); let sc = 1, focus = 0;
        if (s.mode === 'far') {
          const t = s.t, a = Math.min(1, t / 1.2), e = Math.min(1, Math.max(0, (t - 1.6) / 2)), ee = 1 - Math.pow(1 - e, 3);
          const nearP = screenTo(0.5, 0.52, 6.6 * (a * a * (3 - 2 * a)), new T3.Vector3());
          const farP = tmp.copy(cam.position).addScaledVector(MOON.clone().add(new T3.Vector3(0.12, -0.05, 0)).normalize(), 140);
          tgt.copy(nearP).lerp(farP, ee); sc = 1 + 0.3 * a;
          focus = a * (1 - Math.min(1, e * 1.6));   // близко — фон размыт; улетает — резкость возвращается
          hp.copy(tgt); hv.set(0, 0, 0);
        } else if (dt === 0) { hp.copy(tgt); hv.set(0, 0, 0); }
        else { const k = 190, c = 2 * Math.sqrt(k) * 0.82; hv.addScaledVector(tmp.copy(tgt).sub(hp).multiplyScalar(k).addScaledVector(hv, -c), dt); hp.addScaledVector(hv, dt); }
        const speed = hv.length();
        const bob = Math.sin(T * 3.1) * 0.05 * (1 - Math.min(1, speed / 3));
        hero.position.set(hp.x, hp.y + bob, hp.z); hero.scale.setScalar(sc * 1.55);
        hero.lookAt(cam.position); hero.rotateY(Math.sin(T * 0.7) * 0.32 - hv.x * 0.05); hero.rotateZ(-hv.x * 0.07 + Math.sin(T * 1.7) * 0.05); hero.rotateX(-hv.y * 0.04);
        const wf = T * (30 + speed * 6);
        wings.forEach(w => { const u = w.userData; w.rotation.y = 0.45 + Math.sin(wf - (u.hind ? 0.8 : 0)) * 0.55; w.rotation.z = u.tilt; });
        const blinkT = T % 3.7, blink = blinkT < 0.14 ? Math.sin(blinkT / 0.14 * Math.PI) : 0;
        eyes.forEach(e => { e.userData.lid.scale.y = 0.01 + blink * 1.1; });
        hero.children.forEach(o => { if (o.userData.k != null) o.rotation.x = Math.sin(T * 2 + o.userData.k) * 0.08; });
        const pulse = 0.85 + 0.15 * Math.sin(T * 4.2);
        lanternMat.uniforms.uP.value = pulse; GLOWP.value.copy(hero.position).add(tmp.set(0, -0.3, 0));
        heroHalo.material.opacity = 0.5 * pulse * (1 - 0.5 * s.dark); heroHalo.scale.setScalar(3.2 * pulse * (1 + speed * 0.04));
        const butter = s.mode === 'butter';
        hero.visible = !butter; bfly.visible = butter;
        if (butter) {
          bfly.position.copy(screenTo(s.pos[0], s.pos[1] - 0.02, 1.5, tmp)); bfly.position.y += Math.sin(T * 1.6) * 0.08;
          bfly.lookAt(cam.position); bfly.rotateX(-0.3); bfly.rotateY(Math.sin(T * 0.6) * 0.25); bfly.rotateZ(Math.sin(T * 1.1) * 0.1);
          const w = 13;   // ~2 взмаха в секунду — дети моргают в такт, без мелькания
          bwings.forEach(p => { const u = p.userData, f = Math.sin(T * w - (u.hind ? 0.55 : 0)); p.rotation.y = 0.1 + (f * 0.5 + 0.5) * (u.hind ? 0.8 : 0.9); u.mat.uniforms.uCup.value = 0.2 + (f * 0.5 + 0.5) * 0.3; });
          bfly.updateMatrixWorld();
        }
        flyL.position.copy(butter ? bfly.position : hero.position); flyL.intensity = (butter ? 1.2 : 3.2) * pulse * (1 - 0.5 * s.dark);
        grassMat.uniforms.uFly.value.copy(flyL.position); grassMat.uniforms.uFlyI.value = butter ? 0.4 : 1 - 0.6 * s.dark;
        pondMat.uniforms.uFly.value.copy(flyL.position); pondMat.uniforms.uFlyI.value = butter ? 0.5 : 1 - 0.6 * s.dark;

        // роса помнит, где пролетел светлячок
        trAcc += dt; for (let i = 0; i < TRN; i++) trv[i].w += dt;
        if (trAcc > 0.12) { trAcc = 0; trv[trHead].set(flyL.position.x, flyL.position.y, flyL.position.z, 0); trHead = (trHead + 1) % TRN; }
        // грибы вспыхивают, когда светлячок рядом
        shrooms.forEach(m => {
          m.cool -= dt; const d = Math.hypot(flyL.position.x - m.g.position.x, flyL.position.z - m.g.position.z), hgt = flyL.position.y - m.g.position.y;
          if (d < 2.3 && hgt < 4.5 && m.cool <= 0 && !butter && s.dark < 0.3) { m.boost = 1; m.cool = 3; fire('shroom', { pan: Math.max(-1, Math.min(1, m.g.position.x / 7)), i: m.i }); }
          m.boost = Math.max(0, m.boost - dt * 0.6);
          m.h.material.opacity = (0.4 + 0.15 * Math.sin(T * 1.3 + m.i * 1.7) + 0.12 * (s.beat || 0)) * (1 - s.dark * 0.5) + m.boost * 0.6;
          m.h.scale.setScalar(1.6 * (1 + m.boost * 0.8)); m.capMat.color.copy(m.base).multiplyScalar(1 + m.boost * 0.9);
        });

        // пыльца
        const src = butter ? bfly.position : hero.position;
        emitAcc += dt * DUSTK * (butter ? 40 : s.dark > 0.5 ? 4 : 14 + speed * 22);
        while (emitAcc >= 1) {
          emitAcc -= 1;
          if (butter) { const side = Math.random() < 0.5 ? -1 : 1; tmp.set(side * 1.0, 0.25, 0).applyMatrix4(bfly.matrixWorld); emit(tmp.x, tmp.y, tmp.z, rnd() * 0.3, -0.1 + rnd() * 0.2, rnd() * 0.2, 1 + Math.random(), 'pink'); }
          else emit(src.x + rnd() * 0.12, src.y - 0.25 + rnd() * 0.1, src.z + rnd() * 0.1, -hv.x * 0.12 + rnd() * 0.35, -hv.y * 0.12 + rnd() * 0.25 + 0.1, rnd() * 0.25, 0.8 + Math.random() * 1.1, 'gold');
        }
        const party = s.mode === 'party';
        if (party && Math.random() < dt * 6 * DUSTK) burst(tmp.set(rnd() * 5, 2 + Math.random() * 3, rnd() * 2), 18, 1.8, 'party', 0.5);
        stepDust(dt, T);

        // финал: сердечко из светлячков и созвездие
        heart += ((party ? 1 : 0) - heart) * Math.min(1, dt * 1.6); swarmMat.uniforms.uHeart.value = heart;
        if (party && cstT < 0) { cstT = 0; placeConstellation(); cst.visible = true; }
        if (!party && cstT >= 0) { cstT = -1; cst.visible = false; }
        if (cstT >= 0) {
          cstT += dt;
          cstStars.forEach((st, i) => { const k = Math.min(1, Math.max(0, (cstT - i * 0.12) / 0.5)); st.material.opacity = k * (0.8 + 0.2 * Math.sin(T * 2 + i)); st.scale.setScalar(7 + 3 * k); });
          cstLines.forEach((m, i) => { const k = Math.min(1, Math.max(0, (cstT - 0.6 - i * 0.18) / 0.4)); m.scale.x = Math.max(0.001, k * m.userData.len); });
          lineMat.opacity = Math.min(0.55, cstT * 0.5);
        }

        mists.forEach((m, i) => { m.position.x = m.userData.x0 + ((T * m.userData.v + i * 13) % 60) - 30; m.material.opacity = 0.2 * (1 - Math.abs(m.position.x - m.userData.x0) / 34) * (1 - dawn * 0.4); });
        conf.visible = party;
        if (party) { cdat.forEach(([x, y0, z, r, v], i) => { const y = 7.5 - ((y0 + s.t * v * 1.6) % 8); Q.setFromEuler(new T3.Euler(T * 3 * v + r, T * 2 + r, r)); M4.compose(V.set(x + Math.sin(T * 1.5 + r) * 0.3, y, z), Q, S3.set(1, 1, 1)); conf.setMatrixAt(i, M4); }); conf.instanceMatrix.needsUpdate = true; }

        // падающая звезда раз в 6–12 с
        if (!CALM) {
          sh.t += dt;
          if (sh.t > sh.dur + 5 + hh(Math.floor(T)) * 6 && s.dark < 0.3 && dawn < 0.7) { sh.t = 0; const a = -0.25 - Math.random() * 0.35, x0 = -0.2 + Math.random() * 0.9; sh.from.set(x0 * 300 - 60, 160 + Math.random() * 60, -300); sh.dir.set(Math.cos(a) * (Math.random() < 0.5 ? 1 : -1), Math.sin(a), 0).normalize(); fire('shoot', { pan: Math.max(-1, Math.min(1, sh.from.x / 200)) }); }
          shoot.visible = sh.t < sh.dur;
          if (shoot.visible) { const k = sh.t / sh.dur; shoot.position.copy(sh.from).addScaledVector(sh.dir, k * 160); shoot.quaternion.copy(cam.quaternion); shoot.rotateZ(Math.atan2(sh.dir.y, sh.dir.x)); shoot.scale.set(38, 1.1, 1); shootMat.uniforms.uA.value = Math.sin(k * Math.PI); }
        }
        api.hero = { x: flyL.position.x, y: flyL.position.y, z: flyL.position.z, near: focus };

        R.toneMappingExposure = (1 - 0.35 * s.dark) * (1 + dawn * 0.12);
        if (qual >= 2) { R.setRenderTarget(null); R.render(scene, cam); return; }
        let base = rtScene;
        if (focus > 0.02) {   // фон отдельно → размыть → смешать → светлячок поверх, резкий
          cam.layers.set(0); R.setRenderTarget(rtScene); R.render(scene, cam);
          blur2(rtScene, rtA, rtB, 1.6); blur2(rtB, rtA, rtB, 3.2);
          mixMat.uniforms.tS.value = rtScene.texture; mixMat.uniforms.tB.value = rtB.texture; mixMat.uniforms.uK.value = Math.min(1, focus * 1.2); pass(mixMat, rtMix);
          cam.layers.set(1); R.autoClear = false; R.setRenderTarget(rtMix); R.clearDepth(); R.render(scene, cam); R.autoClear = true;
          cam.layers.enableAll(); base = rtMix;
        } else { R.setRenderTarget(rtScene); R.render(scene, cam); }
        brightMat.uniforms.tex.value = base.texture; pass(brightMat, rtA);
        blur2(rtA, rtB, rtA, 1);
        blurMat.uniforms.tex.value = rtA.texture; blurMat.uniforms.dir.value.set(1.5 / rtC.width, 0); pass(blurMat, rtC);
        blurMat.uniforms.tex.value = rtC.texture; blurMat.uniforms.dir.value.set(0, 1.5 / rtC.height); pass(blurMat, rtD);
        blurMat.uniforms.tex.value = rtD.texture; blurMat.uniforms.dir.value.set(2.5 / rtC.width, 0); pass(blurMat, rtC);
        blurMat.uniforms.tex.value = rtC.texture; blurMat.uniforms.dir.value.set(0, 2.5 / rtC.height); pass(blurMat, rtD);
        compMat.uniforms.tS.value = base.texture; compMat.uniforms.tB1.value = rtA.texture; compMat.uniforms.tB2.value = rtD.texture;
        compMat.uniforms.uT.value = T; compMat.uniforms.uDark.value = s.dark * 0.6; compMat.uniforms.uK.value = 0.85;
        pass(compMat, null);
      }
    };
    el.addEventListener('webglcontextlost', e => { e.preventDefault(); api.ok = false; });
    return api;
  }
  return { create };
})();
