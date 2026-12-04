// Игры с Робиком (v38–v41): наклон — «Лабиринт», «Снежный шар», «Тихоня»; свет — «Светлячок»; звук — «Птичка-певунья».
// RL.Tilt — откуда берётся наклон: акселерометр Робика (строка a=x,y,z по USB, в g), сам планшет (вектор силы тяжести)
// или палец/мышь. Наклон x, y — от −1 до 1 (Робик: 1 ≈ 20°, планшет: 1 ≈ 25°), с мёртвой зоной и мягкой кривой.
// «Ровно» запоминает текущее положение как ноль. Палец всегда главнее датчиков, пока он на экране.
// RL.Arcade — сами игры: один холст на сцену, своя физика (катящийся шарик, снег в воде шара, корзинка-маятник).
window.RL = window.RL || {};

RL.Tilt = (function () {
  const st = { x: 0, y: 0, raw: [0, 0], shake: 0, jx: 0, source: 'touch', flip: false };   // jx — толчок вбок (g, без силы тяжести)
  let lpx = null, robikAt = 0, devAt = 0, g = null, zero = null, lastA = null, ptr = null, keys = {}, asked = false;
  const clamp = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
  const curve = v => { const d = Math.max(0, Math.abs(v) - 0.06) / 0.94; return Math.sign(v) * Math.min(1, Math.pow(d, 1.4)); };   // мёртвая зона + мягкое начало
  // общий путь: вектор «куда катится» в экранных осях (x вправо, y вниз) → сглаживание (≈80 мс) → ноль
  function take(sx, sy, dt) {
    const k = 1 - Math.exp(-dt / 0.08);
    if (!g) g = [sx, sy]; else { g[0] += (sx - g[0]) * k; g[1] += (sy - g[1]) * k; }
    if (!zero) zero = g.slice();
    st.raw = [clamp(g[0] - zero[0], -2, 2), clamp(g[1] - zero[1], -2, 2)];
  }
  // Робик лежит на столе экраном вверх: a — сила реакции опоры в g; катится в сторону −a. 1 ≈ 20° (sin 20° ≈ 0.34)
  let lastFeed = 0;
  function feed(ax, ay, az) {
    const now = performance.now(), dt = Math.min(0.2, (now - (lastFeed || now)) / 1000) || 0.05; lastFeed = now; robikAt = now;
    take(-ax / 0.34, ay / 0.34, dt);
    lpx = lpx == null ? ax : lpx + (ax - lpx) * (1 - Math.exp(-dt / 0.3)); st.jx = -(ax - lpx);   // высокие частоты = толчок
    if (lastA) { const d = Math.hypot(ax - lastA[0], ay - lastA[1], az - lastA[2]); if (d > 0.35) st.shake = Math.min(1, st.shake + d * 0.45); }
    lastA = [ax, ay, az];
  }
  // планшет: accelerationIncludingGravity в осях устройства; поворачиваем в оси экрана; iOS даёт знаки наоборот
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let lastDev = 0;
  function onMotion(e) {
    const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
    const now = performance.now(), dt = Math.min(0.2, (now - (lastDev || now)) / 1000) || 0.02; lastDev = now; devAt = now;
    const s = IOS ? -1 : 1, dx = -s * a.x / 9.81, dy = -s * a.y / 9.81;          // куда катится, в осях устройства (y — к верху устройства)
    const ang = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180;
    const sx = dx * Math.cos(ang) - dy * Math.sin(ang), syUp = dx * Math.sin(ang) + dy * Math.cos(ang);
    take(sx / 0.42, -syUp / 0.42, dt);
    const l = e.acceleration; if (l && l.x != null) { const m = Math.hypot(l.x, l.y, l.z); if (m > 9) st.shake = Math.min(1, st.shake + (m - 9) * 0.04);
      st.jx = (s * l.x * Math.cos(ang) - s * l.y * Math.sin(ang)) / 9.81; }
  }
  addEventListener('devicemotion', onMotion);
  function ask() {   // iPad просит разрешение на датчики — спрашиваем при касании
    if (asked) return; asked = true;
    try { if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().catch(() => {}); } catch (e) {}
  }
  // стрелки (v44): зажали и держим — корзинка разгоняется плавно; «дёрганые» нажатия (снова нажали сразу после отпускания,
  // резко сменили направление) — это толчок, как если бы дёрнули Робика: совёнок в «Тихоне» его почувствует
  let keyUpAt = 0, keyUpDir = 0;
  const dirOf = k => k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0;
  addEventListener('keydown', e => {
    if (/^Arrow/.test(e.key) && !e.repeat) { const d = dirOf(e.key), now = performance.now(), other = d && keys[d > 0 ? 'ArrowLeft' : 'ArrowRight'];
      if (d && (other || (now - keyUpAt < 350) || (keyUpDir && keyUpDir !== d && now - keyUpAt < 700))) st.jx += d * 0.3 * (st.flip ? -1 : 1); }
    if (/^Arrow/.test(e.key)) keys[e.key] = 1; if (e.key === ' ' && RL.Arcade && RL.Arcade.on) st.shake = Math.min(1, st.shake + 0.5); });
  addEventListener('keyup', e => { if (/^Arrow/.test(e.key)) { keyUpAt = performance.now(); keyUpDir = dirOf(e.key); } delete keys[e.key]; });
  return {
    feed, ask, state: st,
    // палец: следим только за первым касанием — второй палец не мешает
    pointer(id, u, v, phase) {
      if (phase === 'down') { if (ptr) return; ptr = { id, u, v, t: performance.now() }; ask(); return; }
      if (!ptr || ptr.id !== id) return;
      if (phase === 'up') { ptr = null; return; }
      const now = performance.now(), dt = Math.max(0.008, (now - ptr.t) / 1000), sp = Math.hypot(u - ptr.u, v - ptr.v) / dt;
      if (sp > 2.2) st.shake = Math.min(1, st.shake + (sp - 2.2) * 0.04);
      Object.assign(ptr, { u, v, t: now });
    },
    get finger() { return ptr && [ptr.u, ptr.v]; },
    recenter() { zero = null; lastA = null; st.shake = 0; },
    setFlip(f) { st.flip = f; },
    step(dt) {
      const now = performance.now();
      st.source = ptr ? 'touch' : now - robikAt < 1000 ? 'robik' : now - devAt < 1000 ? 'device' : 'touch';
      let tx = 0, ty = 0;
      if (st.source !== 'touch') { const f = st.flip ? -1 : 1; tx = curve(st.raw[0]) * f; ty = curve(st.raw[1]) * f; }
      else { tx = ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 0.7; ty = ((keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0)) * 0.7; }
      const keyed = st.source === 'touch' && !ptr, k = 1 - Math.exp(-dt * (keyed ? 2.2 : 14));   // стрелки: плавный разгон и торможение (~0,5 с)
      st.x += (tx - st.x) * k; st.y += (ty - st.y) * k;
      st.shake *= Math.exp(-dt * 1.6); st.jx *= Math.exp(-dt * 8);
    }
  };
})();

// ---------- звук игр: катящийся шарик (шум с фильтром), деревянный «ток», скрип корзинки ----------
RL.ArcSound = (function () {
  let ac = null, roll = null;
  function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === 'suspended') ac.resume(); return ac; }
  function noise(c) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); let p = 0; for (let i = 0; i < d.length; i++) { p = p * 0.97 + (Math.random() * 2 - 1) * 0.03; d[i] = p * 6; } return b; }
  return {
    // громкость и высота шуршания — от скорости шарика (0…1)
    roll(v) {
      const c = ac; if (!c || c.state !== 'running') return;
      if (!roll) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = 'bandpass'; f.Q.value = 1.2; g.gain.value = 0; s.connect(f).connect(g).connect(c.destination); s.start(); roll = { f, g }; }
      roll.g.gain.setTargetAtTime(Math.min(0.22, v * 0.25), c.currentTime, 0.05); roll.f.frequency.setTargetAtTime(160 + v * 520, c.currentTime, 0.05);
    },
    stopRoll() { if (roll && ac) roll.g.gain.setTargetAtTime(0, ac.currentTime, 0.05); },
    tok(v) { const c = ctx(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(420 + v * 120, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.08);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.min(0.35, 0.05 + v * 0.3), t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.15); },
    creak(v) { const c = ctx(); if (!c) return; const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(150, t); o.frequency.linearRampToValueAtTime(230, t + 0.25);
      f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 6; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05 * v, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(f).connect(g).connect(c.destination); o.start(t); o.stop(t + 0.32); },
    wake() { ctx(); },
    // нотка песенки: мягкий колокольчик
    note(f) { const c = ctx(); if (!c) return; const t = c.currentTime;
      [[1, .22], [2, .06], [3, .03]].forEach(([m, v]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9 / m); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1); }); }
  };
})();

RL.Arcade = (function () {
  const T = RL.Tilt, S = T.state, A = RL.ArcSound;
  const W = 160, H = 90;                       // логические единицы холста (16:9)
  const IMG = {}; const img = src => { if (!IMG[src]) { const i = new Image(); i.src = src; IMG[src] = i; } return IMG[src]; };
  const ok = i => i && i.complete && i.naturalWidth;
  const ART = ['img/bg_night_garden.jpg', 'img/bg_sound3_path.jpg', 'img/codex/firefly.webp', 'img/codex/lantern_off.webp', 'img/codex/lantern_on.webp', 'img/codex/bird_up.webp', 'img/codex/bird_down.webp', 'img/codex/note.webp', 'img/bg_move_room.jpg', 'img/bg_snow.jpg', 'img/bg_owl_room_empty.jpg', 'img/robik_happy.webp', 'img/robik_sneak.webp', 'img/owlet.webp',
    'img/codex/owlet_half.webp', 'img/codex/owlet_awake.webp', 'img/codex/maze_ball.webp', 'img/codex/maze_goal.webp', 'img/codex/maze_star.webp', 'img/codex/maze_floor.webp',
    'img/codex/globe_base.webp', 'img/codex/globe_scene.webp', 'img/codex/nest.webp', 'img/codex/snowflake.webp'];
  let cv = null, ctx = null, raf = 0, last = 0, game = null, sc = 1, api = {}, runN = -1, voiceIdle = true;
  document.addEventListener('rl:speaker', e => { voiceIdle = !e.detail; });
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const say = t => { voiceIdle = false; if (RL.Voice) RL.Voice.say(t); };
  const sfx = n => { try { RL.Sfx && RL.Sfx[n] && RL.Sfx[n](); } catch (e) {} };
  const eyes = e => { try { RL.Sensor.setDevice({ eyes: e, vibrate: 0 }); } catch (e2) {} };   // без вибрации: Робик сейчас — джойстик
  const alive = g => api.on && game === g;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function sprite(src, x, y, w, rot = 0, anchorY = 0.5, alpha = 1) {
    const i = img(src); if (!ok(i)) return false; const h = w * i.naturalHeight / i.naturalWidth;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.drawImage(i, -w / 2, -h * anchorY, w, h); ctx.restore(); return true;
  }
  function backdrop(src, dim) {
    const i = img(src); if (ok(i)) ctx.drawImage(i, 0, 0, W, H); else { ctx.fillStyle = '#2b2440'; ctx.fillRect(0, 0, W, H); }
    if (dim) { const v = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 95); v.addColorStop(0, `rgba(18,12,30,${dim * .6})`); v.addColorStop(1, `rgba(18,12,30,${Math.min(.92, dim * 1.35)})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  }
  // переход между уровнями: ждём, пока Робик договорит (или 5,5 с), «ровно» по текущему положению, отсчёт 3-2-1
  function countdown(g, then) { g.cd = { t: 0, wait: 0, then }; }
  function cdStep(g, dt) {
    const c = g.cd; if (!c) return false;
    if (!c.go) { c.wait += dt; if ((voiceIdle && c.wait > 1.2) || c.wait > 5.5) { c.go = true; T.recenter(); sfx('tap'); } return true; }
    const prev = Math.ceil(3 - c.t); c.t += dt * 1.25; const now = Math.ceil(3 - c.t);
    if (now !== prev && now > 0) sfx('tap');
    if (c.t >= 3) { g.cd = null; sfx('pop'); c.then(); }
    return true;
  }
  function cdDraw(g) {
    const c = g.cd; if (!c || !c.go) return;
    const n = Math.ceil(3 - c.t), f = (3 - c.t) % 1, s = 1 + (1 - f) * .35;
    ctx.fillStyle = 'rgba(10,8,20,.35)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, f * 3);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#8a5528'; ctx.lineWidth = 1.6; ctx.font = '900 22px "Segoe UI Black","Segoe UI",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText(String(n), 0, 1); ctx.fillText(String(n), 0, 1); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.font = '700 4px "Segoe UI",sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Следующий! Держи ровно…', W / 2, H / 2 + 17);
  }

  // ================= ЛАБИРИНТ =================
  // поднос с бортиками; шарик-стекляшка катится по войлоку. # — бортик, S — старт, G — лунка-домик, * — звёздочка
  const MAZES = [
    ['#############',
     '#S..........#',
     '#...........#',
     '#########...#',
     '#G..........#',
     '#...........#',
     '#############'],
    ['#############',
     '#S...#......#',
     '#....#......#',
     '#....#..##..#',
     '#.......##.G#',
     '#..*....##..#',
     '#############'],
    ['#############',
     '#S..#.......#',
     '#...#..*....#',
     '#...#..###..#',
     '#.*.......#G#',
     '#.....#...#.#',
     '#############'],
    ['#############',
     '#S.#....#...#',
     '#..#.##.#.#.#',
     '#..#..#...#.#',
     '#.....#####.#',
     '#.*.#......G#',
     '#############'],
    ['#############',
     '#S#...#...#*#',
     '#.#.#.#.#.#.#',
     '#.#.#.#.#.#.#',
     '#.#.#.#.#.#.#',
     '#...#...#..G#',
     '#############']
  ];
  const MAZE_SAY = l => l === 0 ? 'Наклоняй — и шарик покатится! Докати его до домика.' : l === MAZES.length - 1 ? 'Самый хитрый лабиринт — змейкой! Не торопись.' : 'Новый лабиринт! Ищи дорожку к домику.';
  function maze(level = 0) {
    level = ((level % MAZES.length) + MAZES.length) % MAZES.length;
    const M = MAZES[level], R = M.length, C = M[0].length;
    const c = Math.min(138 / C, 70 / R), ox = (W - c * C) / 2, oy = 13 + (70 - c * R) / 2;
    const g = { kind: 'maze', level, M, R, C, c, ox, oy, stars: [], t: 0, hitT: 0, sq: 0, dist: 0 };
    M.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === 'S') { g.bx = x + .5; g.by = y + .5; }
      if (ch === 'G') { g.gx = x + .5; g.gy = y + .5; }
      if (ch === '*') g.stars.push({ x: x + .5, y: y + .5, got: 0 });
    }));
    g.vx = g.vy = 0; g.r = .32; g.sink = 0; g.bake = null;
    say(MAZE_SAY(level)); eyes('wait');
    return g;
  }
  const wall = (g, x, y) => x < 0 || y < 0 || x >= g.C || y >= g.R || g.M[y][x] === '#';
  // столкновение с бортиком: клетка «растягивается» к соседним бортикам — шарик не цепляется за стыки
  function collide(g) {
    const cx = Math.floor(g.bx), cy = Math.floor(g.by); let hit = 0;
    for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) {
      if (!wall(g, x, y)) continue;
      // два прямоугольника: клетка, продлённая к соседям по горизонтали, и по вертикали (не по диагонали)
      const rects = [[wall(g, x - 1, y) ? x - .5 : x, wall(g, x + 1, y) ? x + 1.5 : x + 1, y, y + 1], [x, x + 1, wall(g, x, y - 1) ? y - .5 : y, wall(g, x, y + 1) ? y + 1.5 : y + 1]];
      for (const [x0, x1, y0, y1] of rects) {
        const px = clamp(g.bx, x0, x1), py = clamp(g.by, y0, y1);
        let dx = g.bx - px, dy = g.by - py, d = Math.hypot(dx, dy);
        if (d < g.r) {
          if (d < 1e-6) { dx = 0; dy = -1; d = 1; }
          const nx = dx / d, ny = dy / d; g.bx += nx * (g.r - d); g.by += ny * (g.r - d);
          const vn = g.vx * nx + g.vy * ny;
          if (vn < 0) { g.vx -= 1.35 * vn * nx; g.vy -= 1.35 * vn * ny; hit = Math.max(hit, -vn); }
        }
      }
    }
    return hit;
  }
  function mazeStep(g, dt) {
    g.t += dt; g.hitT -= dt; g.sq *= Math.exp(-dt * 10);
    if (g.sink) { g.sink += dt; A.stopRoll(); }
    if (cdStep(g, dt) || g.sink) return;
    let ax, ay;
    const f = T.finger;
    if (f) {   // палец: шарик тянется к пальцу на мягкой пружине
      const fx = (f[0] * W - g.ox) / g.c, fy = (f[1] * H - g.oy) / g.c;
      ax = clamp(30 * (fx - g.bx) - 6 * g.vx, -40, 40); ay = clamp(30 * (fy - g.by) - 6 * g.vy, -40, 40);
    } else { ax = S.x * 14; ay = S.y * 14; }
    // «воронка» у лунки: рядом с домиком шарик сам скатывается внутрь
    const dgx = g.gx - g.bx, dgy = g.gy - g.by, dg = Math.hypot(dgx, dgy);
    if (dg < 1.6) { ax += 8 * dgx; ay += 8 * dgy; }
    g.vx += ax * dt; g.vy += ay * dt;
    const fr = Math.exp(-dt * 0.9); g.vx *= fr; g.vy *= fr;
    const sp = Math.hypot(g.vx, g.vy), mx = 5; if (sp > mx) { g.vx *= mx / sp; g.vy *= mx / sp; }
    const n = Math.ceil(Math.max(Math.abs(g.vx), Math.abs(g.vy)) * dt / .08) || 1;
    let hit = 0;
    for (let k = 0; k < n && !g.sink; k++) {
      const ox = g.bx, oy = g.by;
      g.bx += g.vx * dt / n; g.by += g.vy * dt / n;
      hit = Math.max(hit, collide(g));
      g.dist += Math.hypot(g.bx - ox, g.by - oy);
      g.stars.forEach(s => { if (!s.got && Math.hypot(s.x - g.bx, s.y - g.by) < .55) { s.got = g.t; sfx('star'); RL.World && RL.World.burst(api.sx(g.ox + s.x * g.c), api.sy(g.oy + s.y * g.c), ['⭐', '✨'], 8, 18); } });
      if (Math.hypot(g.gx - g.bx, g.gy - g.by) < .4) win(g);
    }
    if (hit > 1 && g.hitT < 0) { A.tok(Math.min(1, hit / 5)); g.hitT = .1; g.sq = Math.min(.18, hit * .04); }
    A.roll(Math.min(1, Math.hypot(g.vx, g.vy) / 5));
  }
  function win(g) {
    g.sink = .001; g.bx = g.gx; g.by = g.gy; g.vx = g.vy = 0; A.stopRoll(); sfx('success'); eyes('happy');
    setTimeout(() => { if (alive(g)) { sfx('fanfare'); RL.World && RL.World.confetti(70); } }, 350);
    const got = g.stars.some(s => s.got), lastL = g.level === MAZES.length - 1;
    say(lastL ? (got ? 'Ура! Все лабиринты пройдены, и звёздочки собраны! Начнём сначала?' : 'Ура! Все лабиринты пройдены! Начнём сначала?') : got ? 'Шарик дома, и звёздочка с ним! Дальше — новый лабиринт.' : 'Шарик дома! Дальше — новый лабиринт.');
    countdown(g, () => { if (alive(g)) game = maze(g.level + 1); });
  }
  // дерево: процедурная текстура волокон (один раз)
  let woodTex = null;
  function wood() {
    if (woodTex) return woodTex;
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#d99a5b'); gr.addColorStop(1, '#c0803f'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i++) { const y = Math.random() * 512, a = Math.random() * .12 + .04; x.strokeStyle = `rgba(${Math.random() < .5 ? '120,66,24' : '255,214,160'},${a})`; x.lineWidth = Math.random() * 3 + .6; x.beginPath(); x.moveTo(0, y);
      for (let X = 0; X <= 512; X += 32) x.lineTo(X, y + Math.sin(X * .02 + i) * 4 + Math.sin(X * .007 + i * 3) * 6); x.stroke(); }
    return (woodTex = c);
  }
  // подложка уровня (войлок, бортики с тенью и фаской, лунка) рисуется один раз в отдельный холст
  function bakeMaze(g) {
    const K = 8, c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const x = c.getContext('2d'); x.scale(K, K);
    const bw = g.C * g.c, bh = g.R * g.c, X = v => g.ox + v * g.c, Y = v => g.oy + v * g.c;
    x.save(); x.filter = 'blur(2.2px)'; x.fillStyle = 'rgba(0,0,0,.55)'; rr(x, g.ox + .6, g.oy + 2, bw, bh, 2.5); x.fill(); x.restore();
    const fl = img('img/codex/maze_floor.webp');
    x.save(); rr(x, g.ox, g.oy, bw, bh, 2); x.clip();
    if (ok(fl)) x.drawImage(fl, g.ox, g.oy, bw, bh); else { const gr = x.createLinearGradient(0, g.oy, 0, g.oy + bh); gr.addColorStop(0, '#7fbf6a'); gr.addColorStop(1, '#5a9a4a'); x.fillStyle = gr; x.fillRect(g.ox, g.oy, bw, bh); }
    // лунка: тёмная ямка с внутренней тенью
    const gx = X(g.gx), gy = Y(g.gy), hr = g.c * .42, hg = x.createRadialGradient(gx, gy - hr * .3, hr * .1, gx, gy, hr * 1.15);
    hg.addColorStop(0, '#120a04'); hg.addColorStop(.7, '#2d1a0c'); hg.addColorStop(1, 'rgba(60,35,15,0)'); x.fillStyle = hg; x.beginPath(); x.arc(gx, gy, hr * 1.15, 0, 7); x.fill();
    // бортики: общий силуэт, тень на войлок, дерево, свет сверху и тень снизу
    const path = new Path2D(); for (let y = 0; y < g.R; y++) for (let k = 0; k < g.C; k++) if (g.M[y][k] === '#') path.rect(X(k) - .02, Y(y) - .02, g.c + .04, g.c + .04);
    x.save(); x.filter = 'blur(1.1px)'; x.translate(.5, 1.1); x.fillStyle = 'rgba(30,20,10,.55)'; x.fill(path); x.restore();
    x.save(); x.clip(path); x.drawImage(wood(), g.ox, g.oy, bw, bh);
    for (let y = 0; y < g.R; y++) for (let k = 0; k < g.C; k++) if (g.M[y][k] === '#') {
      if (y === 0 || !wall(g, k, y - 1)) { const gr = x.createLinearGradient(0, Y(y), 0, Y(y) + g.c * .3); gr.addColorStop(0, 'rgba(255,236,200,.75)'); gr.addColorStop(1, 'rgba(255,236,200,0)'); x.fillStyle = gr; x.fillRect(X(k), Y(y), g.c, g.c * .3); }
      if (y < g.R - 1 && !wall(g, k, y + 1)) { const gr = x.createLinearGradient(0, Y(y + 1) - g.c * .28, 0, Y(y + 1)); gr.addColorStop(0, 'rgba(80,40,10,0)'); gr.addColorStop(1, 'rgba(80,40,10,.55)'); x.fillStyle = gr; x.fillRect(X(k), Y(y + 1) - g.c * .28, g.c, g.c * .28); }
      if (k < g.C - 1 && !wall(g, k + 1, y)) { const gr = x.createLinearGradient(X(k + 1) - g.c * .2, 0, X(k + 1), 0); gr.addColorStop(0, 'rgba(80,40,10,0)'); gr.addColorStop(1, 'rgba(80,40,10,.35)'); x.fillStyle = gr; x.fillRect(X(k + 1) - g.c * .2, Y(y), g.c * .2, g.c); }
      if (k > 0 && !wall(g, k - 1, y)) { const gr = x.createLinearGradient(X(k), 0, X(k) + g.c * .16, 0); gr.addColorStop(0, 'rgba(255,230,190,.35)'); gr.addColorStop(1, 'rgba(255,230,190,0)'); x.fillStyle = gr; x.fillRect(X(k), Y(y), g.c * .16, g.c); }
    }
    x.restore(); x.restore();
    return c;
  }
  function mazeDraw(g) {
    backdrop('img/bg_move_room.jpg', .45);
    if (!g.bake || (!g.bakedFloor && ok(img('img/codex/maze_floor.webp')))) { g.bake = bakeMaze(g); g.bakedFloor = !!ok(img('img/codex/maze_floor.webp')); }
    // поднос чуть «клонится» вместе с наклоном — видно, куда наклоняешь
    const tx = T.finger ? 0 : S.x, ty = T.finger ? 0 : S.y;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.transform(1, ty * .008, tx * .008, 1, 0, 0); ctx.translate(-W / 2, -H / 2);
    ctx.drawImage(g.bake, 0, 0, W, H);
    const c = g.c, X = x => g.ox + x * c, Y = y => g.oy + y * c;
    const gx = X(g.gx), gy = Y(g.gy), pulse = .5 + .5 * Math.sin(g.t * 3);
    const hg = ctx.createRadialGradient(gx, gy, 0, gx, gy, c * 1.1); hg.addColorStop(0, `rgba(255,236,150,${.22 + .18 * pulse})`); hg.addColorStop(1, 'rgba(255,236,150,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(gx, gy, c * 1.1, 0, 7); ctx.fill();
    // звёздочки: крутятся и улетают вверх, когда собраны
    g.stars.forEach(s => {
      const age = s.got ? g.t - s.got : 0; if (age > .6) return;
      const x = X(s.x), y = Y(s.y) - age * 25 + Math.sin(g.t * 2.4 + s.x) * c * .05, w = c * .8 * (1 + age), sx = Math.cos(g.t * 2.2 + s.x);
      ctx.save(); ctx.translate(x, y); ctx.scale(.35 + .65 * Math.abs(sx), 1);
      if (!sprite('img/codex/maze_star.webp', 0, 0, w, 0, .5, 1 - age / .6)) { ctx.font = `${c * .55}px "Segoe UI Emoji",sans-serif`; ctx.fillText('⭐', 0, 0); }
      ctx.restore();
    });
    // шарик: тень вытягивается со скоростью, узор стекляшки катится, блик стоит на месте (свет сверху-слева)
    const sk = g.sink ? clamp(1 - g.sink / .45, 0, 1) : 1, bx = X(g.bx), by = Y(g.by) + (1 - sk) * c * .12, r = g.r * c * (.5 + .5 * sk);
    if (sk > 0) {
      const sp = Math.hypot(g.vx, g.vy), ang = Math.atan2(g.vy, g.vx);
      ctx.save(); ctx.translate(bx + r * .35, by + r * .55); ctx.rotate(ang); ctx.fillStyle = `rgba(20,30,10,${.32 * sk})`; ctx.beginPath(); ctx.ellipse(0, 0, r * (1 + sp * .06), r * .78, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(ang); ctx.scale(1 + g.sq, 1 - g.sq); ctx.rotate(-ang);
      if (!sprite('img/codex/maze_ball.webp', 0, 0, r * 2.1, g.dist / g.r * .9)) {
        const bg = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r); bg.addColorStop(0, '#fff'); bg.addColorStop(.25, '#7fd3ff'); bg.addColorStop(1, '#1d6fb8'); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
      }
      const hl = ctx.createRadialGradient(-r * .38, -r * .42, 0, -r * .38, -r * .42, r * .5); hl.addColorStop(0, 'rgba(255,255,255,.8)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
      ctx.restore();
    }
    // домик над лункой (поверх шарика — шарик «вкатывается» в дверь)
    if (!sprite('img/codex/maze_goal.webp', gx, gy + c * .3, c * 1.45, 0, 1)) { ctx.font = `${c * .6}px "Segoe UI Emoji",sans-serif`; ctx.fillText('🏠', gx, gy - c * .55); }
    ctx.restore();
    // какой по счёту лабиринт — точки внизу
    for (let i = 0; i < MAZES.length; i++) { ctx.fillStyle = i < g.level ? '#f2c94c' : i === g.level ? '#fff' : 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(W / 2 - (MAZES.length - 1) * 2.4 + i * 4.8, 86.5, i === g.level ? 1.3 : 1, 0, 7); ctx.fill(); }
    cdDraw(g);
  }

  // ================= СНЕЖНЫЙ ШАР =================
  // в воде шара: встряхни — вихри (поток без источников, curl) поднимают снег; оседает ≈12 с, ложится в сугроб;
  // сугроб — карта высот: наклон пересыпает снег на ту сторону
  const NB = 48;
  function globe() {
    const g = { kind: 'globe', t: 0, cx: 80, cy: 37, R: 26, flakes: [], hm: new Float32Array(NB), said: 0, calmT: 0, storms: 0, lastTx: 0 };
    g.floor = g.cy + g.R * .5;
    for (let i = 0; i < NB; i++) g.hm[i] = 3.2 + Math.random() * .4;
    for (let i = 0; i < 380; i++) { const f = { x: 0, y: 0, vx: 0, vy: 0, s: rnd(.35, 1), z: Math.random(), k: (Math.random() * 3) | 0, rot: rnd(0, 6), vr: rnd(-2, 2), rest: true, dy: 0 }; f.x = rnd(g.cx - g.R * .85, g.cx + g.R * .85); g.flakes.push(f); }
    say('Это волшебный снежный шар. Встряхни его — и пойдёт снег!'); eyes('wait');
    return g;
  }
  const colX = (g, i) => g.cx - g.R + (i + .5) * (2 * g.R / NB);
  const colOf = (g, x) => clamp(Math.floor((x - (g.cx - g.R)) / (2 * g.R / NB)), 0, NB - 1);
  const hmAt = (g, x) => { const f = clamp((x - (g.cx - g.R)) / (2 * g.R / NB) - .5, 0, NB - 1), i = Math.floor(f), k = f - i; return g.hm[i] * (1 - k) + g.hm[Math.min(NB - 1, i + 1)] * k; };   // сугроб гладкий, без ступенек
  const ground = (g, x) => { const d = Math.sqrt(Math.max(0, g.R * g.R - (x - g.cx) ** 2)); return Math.min(g.cy + d * .985, g.floor) - hmAt(g, x); };
  const psi = (x, y, t) => Math.sin(x * .21 + t * .9) * Math.cos(y * .17 - t * .7) + .6 * Math.sin((x + y) * .13 - t * .5) + .4 * Math.cos(x * .31 - y * .27 + t * 1.1);
  function globeStep(g, dt) {
    g.t += dt; const sh = S.shake, e = .5;
    const dTx = (S.x - g.lastTx) / Math.max(dt, .001); g.lastTx = S.x;
    if (sh > .22) {   // тряска срывает снег с верхушки сугроба
      g.calmT = 0;
      for (const f of g.flakes) if (f.rest && Math.random() < sh * dt * 14) {
        const i = colOf(g, f.x); g.hm[i] = Math.max(1.2, g.hm[i] - .1);
        f.rest = false; f.vy = -rnd(25, 55) * sh; f.vx = rnd(-35, 35) * sh;
      }
      if (!g.said || (g.said === 2 && sh > .5)) { g.said = 1; g.storms++; sfx('whoosh'); eyes('happy'); say(g.storms === 1 ? 'Ух, какая метель! А теперь не двигай шар — смотри, как снег ложится.' : 'Опять метель! Тише-тише — пусть снег уляжется.'); }
    } else g.calmT += dt;
    const gx = S.x * .7, gy = 1, gl = Math.hypot(gx, gy), G = 9;
    let flying = 0;
    for (const f of g.flakes) {
      if (f.rest) { f.y = ground(g, f.x) + f.dy; continue; }
      flying++;
      const vxp = (psi(f.x, f.y + e, g.t) - psi(f.x, f.y - e, g.t)) / (2 * e), vyp = -(psi(f.x + e, f.y, g.t) - psi(f.x - e, f.y, g.t)) / (2 * e);
      f.vx += (gx / gl * G * (.35 + .4 * f.s) + vxp * 60 * sh - dTx * 3) * dt;
      f.vy += (gy / gl * G * (.35 + .4 * f.s) + vyp * 60 * sh) * dt;
      const k = Math.exp(-dt * 1.8 * (1.4 - f.s * .5)); f.vx *= k; f.vy *= k;
      f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt * (1 + sh * 4);
      const d = Math.hypot(f.x - g.cx, f.y - g.cy), lim = g.R * .95;
      if (d > lim) { const nx = (f.x - g.cx) / d, ny = (f.y - g.cy) / d; f.x = g.cx + nx * lim; f.y = g.cy + ny * lim; const vn = f.vx * nx + f.vy * ny; if (vn > 0) { f.vx -= vn * nx * 1.4; f.vy -= vn * ny * 1.4; } }
      const gy0 = ground(g, f.x);
      if (f.y >= gy0 && sh < .25) { f.rest = true; f.dy = -rnd(0, .4); const i = colOf(g, f.x); g.hm[i] = Math.min(9, g.hm[i] + .12); f.y = gy0; }
    }
    // сугроб: края осыпаются (диффузия), наклон пересыпает снег в нижнюю сторону; лежащие снежинки едут вместе с ним
    const nh = new Float32Array(NB), tilt = Math.abs(S.x) > .15 ? S.x : 0;
    for (let i = 0; i < NB; i++) { const l = g.hm[Math.max(0, i - 1)], r = g.hm[Math.min(NB - 1, i + 1)]; nh[i] = g.hm[i] + dt * (2.5 * (l + r - 2 * g.hm[i]) + 1.6 * tilt * (l - r)); }
    for (let i = 0; i < NB; i++) nh[i] = Math.max(.8, nh[i]);
    g.hm.set(nh);
    if (tilt) for (const f of g.flakes) if (f.rest) { f.x += tilt * 2.2 * dt; const d = Math.sqrt(Math.max(0, (g.R * .92) ** 2 - (f.y - g.cy) ** 2)); f.x = clamp(f.x, g.cx - d, g.cx + d); }
    if (g.said === 1 && flying < 15 && g.calmT > 1.5) { g.said = 2; sfx('chime'); say('Снег улёгся. Красиво! Встряхни ещё раз.'); }
    if (g.said === 1 && g.calmT > 20) g.said = 2;
  }
  function globeDraw(g) {
    backdrop('img/bg_snow.jpg', .55);
    const { cx, cy, R } = g;
    const lg = ctx.createRadialGradient(cx, cy + R * 1.1, 2, cx, cy + R * 1.1, R * 1.5); lg.addColorStop(0, 'rgba(255,230,170,.35)'); lg.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
    if (!sprite('img/codex/globe_base.webp', cx, cy + R * .78, R * 1.95, 0, 0)) {
      const bg = ctx.createLinearGradient(0, cy + R * .8, 0, cy + R * 1.35); bg.addColorStop(0, '#b0743c'); bg.addColorStop(1, '#6e4220');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(cx - R * .78, cy + R * .78); ctx.lineTo(cx + R * .78, cy + R * .78); ctx.lineTo(cx + R * .98, cy + R * 1.32); ctx.lineTo(cx - R * .98, cy + R * 1.32); ctx.closePath(); ctx.fill();
    }
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    const sky = ctx.createLinearGradient(0, cy - R, 0, cy + R); sky.addColorStop(0, '#1b2b5c'); sky.addColorStop(.6, '#4f71b4'); sky.addColorStop(1, '#9db9e4'); ctx.fillStyle = sky; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    drawFlakes(g, f => !f.rest && f.z < .45);   // дальние снежинки — за домиком
    if (!sprite('img/codex/globe_scene.webp', cx, g.floor + 4, R * 1.55, 0, .9)) {
      const rb = img('img/robik_happy.webp'); if (ok(rb)) { const h = R * .6, w = h * rb.naturalWidth / rb.naturalHeight; ctx.drawImage(rb, cx - w / 2, g.floor - h + 2, w, h); }
    }
    ctx.beginPath(); ctx.moveTo(cx - R, cy + R);
    for (let i = 0; i < NB; i++) { const x = colX(g, i); ctx.lineTo(x, ground(g, x)); }
    ctx.lineTo(cx + R, cy + R); ctx.closePath();
    const sg = ctx.createLinearGradient(0, g.floor - 8, 0, cy + R); sg.addColorStop(0, '#ffffff'); sg.addColorStop(1, '#c9dcf2'); ctx.fillStyle = sg; ctx.fill();
    ctx.strokeStyle = 'rgba(150,180,220,.6)'; ctx.lineWidth = .35; ctx.stroke();
    for (const f of g.flakes) if (f.rest && f.z > .7) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(f.x, f.y - .2, .35, 0, 7); ctx.fill(); }
    drawFlakes(g, f => !f.rest && f.z >= .45);
    ctx.restore();
    // стекло: отражение фона, кромка ярче по краю (Френель), блики
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    const bgI = img('img/bg_snow.jpg'); if (ok(bgI)) { ctx.globalAlpha = .1; ctx.translate(cx * 2, 0); ctx.scale(-1, 1); ctx.drawImage(bgI, cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4); }
    ctx.restore();
    const fr = ctx.createRadialGradient(cx, cy, R * .7, cx, cy, R); fr.addColorStop(0, 'rgba(255,255,255,0)'); fr.addColorStop(1, 'rgba(220,240,255,.42)'); ctx.fillStyle = fr; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    const hl = ctx.createRadialGradient(cx - R * .42, cy - R * .48, 0, cx - R * .42, cy - R * .48, R * .45); hl.addColorStop(0, 'rgba(255,255,255,.5)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(cx, cy, R * .86, 3.65, 4.25); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.arc(cx, cy, R * .9, .3, .6); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = .45; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    meter(150, 20, S.shake, 'snow');
  }
  function drawFlakes(g, pick) {
    const sf = img('img/codex/snowflake.webp'), has = ok(sf);
    for (const f of g.flakes) {
      if (!pick(f)) continue;
      const s = (.45 + f.s * .7) * (.6 + f.z * .7);
      if (has && f.k === 0 && s > .6) { ctx.save(); ctx.globalAlpha = .55 + f.z * .45; ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.drawImage(sf, -s * 1.3, -s * 1.3, s * 2.6, s * 2.6); ctx.restore(); }
      else { ctx.fillStyle = `rgba(255,255,255,${.55 + f.z * .45})`; ctx.beginPath(); ctx.arc(f.x, f.y, s * .5, 0, 7); ctx.fill(); }
    }
  }
  function meter(x, y, v, kind, danger) {
    const h = 46; rr(ctx, x - 2.8, y, 5.6, h, 2.8); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = .45; ctx.stroke();
    const fh = clamp(v, 0, 1) * (h - 1.8); const col = kind === 'snow' ? '#9ad7ff' : v > .8 ? '#ff7a6b' : v > .55 ? '#ffd166' : '#7bd88f';
    if (fh > .3) { rr(ctx, x - 1.9, y + h - .9 - fh, 3.8, fh, 1.9); ctx.fillStyle = col; ctx.fill(); }
    ctx.font = '5px "Segoe UI Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(kind === 'snow' ? '🌨️' : '🦉', x, y - 4);
  }

  // ================= ТИХОНЯ =================
  // Робик несёт корзинку со спящим совёнком. Корзинка — маятник: резкий старт, остановка или рывок раскачивают её,
  // и совёнок просыпается, если угол больше предела (18°, 14°, 10°). Наклон вправо — Робик идёт (сильнее — быстрее).
  // Пальцем: тяни Робика вправо — медленно и плавно.
  const QLIM = [18, 14, 10];
  function quiet(level = 0) {
    level = ((level % 3) + 3) % 3;
    const g = { kind: 'quiet', level, t: 0, x: 0, v: 0, phi: 0, om: 0, wake: 0, cool: 0, rock: 0, done: 0, creakT: 0, calmT: 0, lim: QLIM[level] * Math.PI / 180, prevTy: 0 };
    say(level === 0 ? 'Совёнок уснул. Отнеси его в гнёздышко — только плавно-плавно, чтобы не разбудить!' : 'Ещё один соня! Теперь будь ещё аккуратнее.');
    eyes('wait');
    return g;
  }
  const QX0 = 22, QX1 = 112, QY = 72;
  function quietStep(g, dt) {
    g.t += dt; g.cool -= dt; g.creakT -= dt;
    if (cdStep(g, dt) || g.done) return;
    const v0 = g.v; let vT;
    const f = T.finger;
    if (g.rock > 0) vT = 0;
    else if (f) { const fx = clamp((f[0] * W - QX0) / (QX1 - QX0), 0, 1); vT = clamp((fx - g.x) / .15, -.25, .25); }
    else vT = clamp(S.x, 0, 1) * .12;
    g.v += (vT - g.v) * (1 - Math.exp(-dt / .15));
    g.x = clamp(g.x + g.v * dt, 0, 1);
    const acc = (g.v - v0) / Math.max(dt, .001) * (QX1 - QX0);   // ускорение Робика, единицы сцены/с²
    // маятник: φ'' = −(g/L)·sinφ − c·φ' − a/L; рывок наклоном «вперёд-назад» тоже качает; при баюкании — мягкое качание
    const rockF = g.rock > 0 ? Math.sin(g.t * Math.PI) * 6 : 0;
    const jolt = T.finger ? 0 : clamp((S.y - g.prevTy) / Math.max(dt, .001), -8, 8) * .25; g.prevTy = S.y;
    g.om += (-25 * Math.sin(g.phi) - 2.5 * g.om - acc * .08 - jolt - (T.finger ? 0 : S.jx * 60) + rockF) * dt;
    g.phi += g.om * dt;
    const ratio = Math.abs(g.phi) / g.lim;
    if (ratio > .7 && g.creakT < 0 && !g.rock) { A.creak(Math.min(1, ratio)); g.creakT = .45; }
    g.calmT = ratio < .4 ? g.calmT + dt : 0;
    if (g.rock > 0) { g.rock -= dt; if (g.rock <= 0) { g.wake = 0; g.cool = 0; eyes('wait'); } }
    else if (ratio > 1 && g.cool < 0) {
      g.wake++; g.cool = 1.4; sfx('pop'); eyes('surprised');
      if (g.wake >= 3) { g.rock = 3.2; g.x = Math.max(0, g.x - .12); say('Ой, совёнок проснулся! Покачаем его — и снова в путь, ещё тише.'); }
      else say(g.wake === 1 ? 'Тише-тише! Совёнок шевельнулся.' : 'Осторожно! Ещё рывок — и проснётся.');
    }
    if (g.calmT > 5 && g.wake && !g.rock) g.wake = 0;   // долго несём плавно — совёнок снова крепко спит
    if (g.x >= 1 && Math.abs(g.v) < .06 && !g.rock) {
      g.done = 1; sfx('chime'); setTimeout(() => alive(g) && sfx('success'), 400); eyes('happy');
      RL.World && RL.World.burst(api.sx(136), api.sy(QY - 6), ['💤', '⭐', '✨'], 10, 14);
      say(g.level >= 2 ? 'Все совята спят в гнёздышке. Вот это тишина!' : 'Совёнок спит в гнёздышке. Тихо-тихо!');
      countdown(g, () => { if (alive(g)) game = quiet(g.level + 1); });
    }
  }
  function quietDraw(g) {
    backdrop('img/bg_owl_room_empty.jpg', .62);
    const mg = ctx.createRadialGradient(80, 20, 2, 80, 40, 70); mg.addColorStop(0, 'rgba(170,200,255,.18)'); mg.addColorStop(1, 'rgba(170,200,255,0)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);
    const x = QX0 + (QX1 - QX0) * g.x;
    for (let k = 0; k <= 14; k++) { const px = QX0 + (QX1 - QX0 + 14) * k / 14; ctx.fillStyle = px < x ? 'rgba(255,226,150,.8)' : 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(px, QY + 2.5 + (k % 2) * 1.6, 1.5, .8, 0, 0, 7); ctx.fill(); }
    const nx = 138, ny = QY + 1;
    const ng = ctx.createRadialGradient(nx, ny - 4, 1, nx, ny - 4, 16); ng.addColorStop(0, 'rgba(255,220,150,.3)'); ng.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = ng; ctx.fillRect(nx - 16, ny - 20, 32, 30);
    if (!sprite('img/codex/nest.webp', nx, ny + 4, 26, 0, .8)) { ctx.fillStyle = '#7a4b25'; ctx.beginPath(); ctx.ellipse(nx, ny, 11, 4.5, 0, 0, 7); ctx.fill(); }
    if (g.done) sprite('img/owlet.webp', nx, ny + 1, 15, Math.sin(g.t * 1.2) * .03, 1);
    // Робик: при ходьбе подпрыгивает и покачивается
    const walk = Math.min(1, Math.abs(g.v) * 12), bob = Math.abs(Math.sin(g.t * 7)) * walk * 1.2;
    sprite('img/robik_sneak.webp', x, QY + 4 - bob, 30, Math.sin(g.t * 7) * walk * .05, 1);
    if (!g.done) {
      // корзинка на ручке висит на руке Робика и качается как маятник
      const hx = x + 14, hy = QY - 19 - bob, L = 8, bx = hx + Math.sin(g.phi) * L, by = hy + Math.cos(g.phi) * L;
      ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = .7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(bx - 2.4 * Math.cos(g.phi), by + 2.4 * Math.sin(g.phi) - 1); ctx.moveTo(hx, hy); ctx.lineTo(bx + 2.4 * Math.cos(g.phi), by - 2.4 * Math.sin(g.phi) - 1); ctx.stroke();
      ctx.fillStyle = '#e8d2a6'; ctx.beginPath(); ctx.arc(hx, hy, .9, 0, 7); ctx.fill();
      const ratio = Math.abs(g.phi) / g.lim, src = g.rock > 0 || g.cool > .6 ? 'img/codex/owlet_awake.webp' : ratio > .55 || g.cool > 0 ? 'img/codex/owlet_half.webp' : 'img/owlet.webp';
      sprite(src, bx, by + 11, 19, g.phi, 1);
      if (g.cool > 0 && !g.rock) { ctx.fillStyle = '#fff'; ctx.font = '900 4.5px "Segoe UI Black",sans-serif'; ctx.fillText('?!', bx + 8, by - 3); }
      if (g.cool < 0 && ratio < .5 && !g.rock) { const zt = g.t % 2.2; ctx.fillStyle = `rgba(230,235,255,${Math.max(0, .9 - zt * .4)})`; ctx.font = `${2.6 + zt}px "Segoe UI Black",sans-serif`; ctx.fillText('z', bx + 6 + zt * 2, by - 2 - zt * 4); }
      meter(150, 20, ratio, 'owl');
    }
    if (T.state.source === 'touch' && !T.finger && !g.done && !g.cd) { ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.font = '700 3.6px "Segoe UI",sans-serif'; ctx.fillText('👆 Тяни Робика вправо — медленно и плавно', 80, 86); }
    cdDraw(g);
  }

  // ================= ДАТЧИКИ СВЕТА И ЗВУКА =================
  // уровень 0…1: палец на экране (выше — больше), иначе прибор (USB или микрофон) по нужному каналу, иначе стрелки/пробел
  const held = {};
  addEventListener('keydown', e => { if (/^Arrow| /.test(e.key)) held[e.key] = 1; });
  addEventListener('keyup', e => { delete held[e.key]; });
  const LV = {
    light: v => clamp(Math.log(Math.max(v, 1) / 2) / Math.log(45), 0, 1) * .82 + .08,   // ладошка ≈ 3% → низ, комната ≈ 22% → середина, фонарик ≥ 70% → верх
    sound: v => clamp((v - 40) / 36, 0, 1) * .86 + .07                                // шёпот ≈ 44 дБ → низ, голос ≈ 60 → середина, громко ≥ 74 → верх
  };
  // ---------- датчики телефона и планшета в играх (v47) ----------
  // Подстройка: первые секунды игра запоминает свет или шум комнаты, дальше всё считается от него —
  // одинаково на любом телефоне. Свет: ладошка — низ, комната — чуть выше середины, фонарик — верх.
  // Звук: громкость от шума группы или высота голоса (режим «высота» бережёт голоса — не надо кричать).
  const DS = RL.DevSens;
  let birdMode = 'pitch'; try { birdMode = localStorage.getItem('rl.birdmode') || 'pitch'; } catch (e) {}
  const devOn = g => { const Sn = RL.Sensor; return !!(g && Sn && Sn.source === 'dev' && !Sn.lost && Sn.channel === g.ch && DS); };
  const pitchMode = g => !!(g && g.ch === 'sound' && birdMode === 'pitch' && devOn(g) && DS.kind === 'mic');
  const CAL_T = { light: 2.2, sound: 2 };
  const CAL_SAY = 'Тихо-тихо! Послушаю, как шумит комната…';
  const PITCH_SAY = 'Спой птичке песенку! Тоненьким голоском — птичка взлетит. Низким голосом — опустится.';   // записанная фраза (voice-pack) — текст не менять
  const LOUD_SAY = 'Ой, тише! Птичка пугается и прячется в облако.';
  // фон запоминается между уровнями и запусками (3 мин): на втором уровне не просим снова «тихо-тихо»
  let calMem = null;
  function calStep(g, dt, v) {   // копим фон; для звука — только в тишине (Робик молчит)
    const c = g.cal || (g.cal = { t: 0, vs: [] });
    if (c.done) return true;
    if (g.intro) return false;
    if (calMem && calMem.ch === g.ch && performance.now() - calMem.at < 180000) { c.done = true; c.t = CAL_T[g.ch]; g.base = calMem.base; return true; }
    if (g.ch === 'sound' && !voiceIdle) return false;
    if (g.ch === 'sound' && !c.said) { c.said = true; say(CAL_SAY); return false; }
    c.t += dt; c.vs.push(v);
    if (c.t >= CAL_T[g.ch]) {
      // звук: нижняя четверть — кто-то кашлянул или шепнул, фон от этого не вырастет; свет — среднее
      const s = c.vs.slice().sort((a, b) => a - b); g.base = g.ch === 'sound' ? s[Math.floor(s.length * .25)] : s.reduce((a, b) => a + b, 0) / s.length;
      c.done = true; calMem = { ch: g.ch, base: g.base, at: performance.now() };
    }
    return c.done;
  }
  function devLevel(g, dt) {
    const v = RL.Sensor.value;
    if (!calStep(g, dt, v)) return g.lv;
    if (g.ch === 'light') {
      const B = Math.max(2, g.base);
      if (v <= B) return .6 * clamp(Math.log(Math.max(v, .01) / (B * .05)) / Math.log(20), 0, 1);
      return .6 + .38 * Math.pow(clamp((v - B) / Math.max(10, 100 - B), 0, 1), .6);
    }
    if (pitchMode(g) ? v > Math.max(g.base + 45, 88) : (v > g.base + 38 || v > 92)) { if (!(g.scare > 0)) g.scare = 2.5; }   // крик — сильно громче шума группы
    if (!voiceIdle || performance.now() < (g.gate || 0)) return g.lv;          // Робик говорит или только что прозвенела нотка
    if (pitchMode(g)) {
      const f = DS.pitch();
      if (f) g.pl = clamp(Math.log2(f / 220) / Math.log2(600 / 220), 0, 1) * .86 + .07;   // ребёнок говорит ≈ 280 Гц — птичка чуть ниже середины; пискнул 550 — вверху
      else g.pl = Math.max(.16, (g.pl == null ? .3 : g.pl) - dt * .36);       // замолчал — птичка опускается (успевает от верхней нотки к нижней)
      return g.pl;
    }
    return clamp((v - (g.base + 4)) / 26, 0, 1) * .86 + .07;
  }
  // большая кнопка «включить глазок / ушко»: датчик у устройства есть, но разрешения ещё не давали
  function needBtn(g) {
    const Sn = RL.Sensor;
    return !!(g && g.ch && DS && Sn && Sn.source === 'sim' && !Sn.lost && Sn.hw !== 'sim' && Sn.hw !== 'robik' && (DS.MOBILE || Sn.hw === 'phone') && DS.can(g.ch) && !g.cd && !g.done);
  }
  const BTN = { x: 50, y: 16, w: 56, h: 13 };   // сверху по центру, под подсказкой: не закрывает фонарики и нотки
  function btnDraw(g) {
    if (!needBtn(g)) return;
    const p = .5 + .5 * Math.sin(g.t * 3);
    ctx.fillStyle = `rgba(31,199,182,${.85 + p * .1})`; rr(ctx, BTN.x, BTN.y, BTN.w, BTN.h, 4); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = .5; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '900 4.4px "RL Game","Segoe UI Black",sans-serif';
    ctx.fillText(g.ch === 'light' ? '📷 Включить глазок' : '🎤 Включить ушко', BTN.x + BTN.w / 2, BTN.y + BTN.h / 2 + .3);
    if (g.btnErr) { ctx.font = '700 3px "Segoe UI",sans-serif'; ctx.fillText(g.btnErr, BTN.x + BTN.w / 2, BTN.y + BTN.h + 3.5); }
  }
  // где «глазок» (фронтальная камера): у верхнего края устройства в его родной ориентации
  function camArrow(g) {
    if (!devOn(g) || g.ch !== 'light') return;
    const o = screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : (window.orientation || 0);
    const side = { 0: 'top', 90: 'left', '-90': 'right', 270: 'right', 180: 'bottom' }[o] || 'top';
    const b = Math.sin(g.t * 4) * 1.2, P = { top: [80, 16 + b, '⬆️'], bottom: [80, 85 - b, '⬇️'], left: [5 + b, 45, '⬅️'], right: [155 - b, 45, '➡️'] }[side];
    ctx.font = '5px "Segoe UI Emoji",sans-serif'; ctx.fillText(P[2], P[0], P[1]);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.font = '700 3.2px "Segoe UI",sans-serif';
    ctx.fillText('📷 глазок', P[0] + (side === 'left' ? 9 : side === 'right' ? -9 : 0), P[1] + (side === 'bottom' ? -5 : 5));
  }
  function calDraw(g) {   // «запоминаю комнату» — кольцо прогресса
    if (!devOn(g) || !g.cal || g.cal.done) return;
    const k = clamp(g.cal.t / CAL_T[g.ch], 0, 1);
    ctx.fillStyle = 'rgba(20,16,40,.55)'; rr(ctx, 50, 36, 60, 18, 5); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(59, 45, 4.5, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#5fe0d0'; ctx.beginPath(); ctx.arc(59, 45, 4.5, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '700 3.6px "Segoe UI",sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(g.ch === 'light' ? 'Запоминаю свет…' : (voiceIdle && g.cal.said ? 'Тихо… слушаю' : 'Сейчас послушаю'), 66, 45.3); ctx.textAlign = 'center';
  }
  const buzz = ms => { try { DS && DS.vibrate(ms); } catch (e) {} };

  function sensorLevel(g, dt) {
    const f = T.finger, Sn = RL.Sensor;
    if (f) { g.src = 'touch'; return clamp((.92 - f[1]) / .8, 0, 1); }
    if (Sn && Sn.source !== 'sim' && !Sn.lost && Sn.channel === g.ch) {
      g.src = Sn.source;
      if (Sn.source === 'dev') return devLevel(g, dt);
      return LV[g.ch](Sn.value);
    }
    g.src = 'keys';
    const up = held.ArrowUp || (g.ch === 'sound' && held[' ']), dn = held.ArrowDown;
    g.kl = clamp((g.kl == null ? .3 : g.kl) + ((up ? 1 : 0) - (dn ? 1 : 0)) * dt * .9 - (g.ch === 'sound' && !up ? dt * .5 : 0), 0, 1);
    return g.kl;
  }
  // сначала договорить вступление, потом подсказка (иначе вторая фраза обрывает первую)
  function sayAfter(g, text) { g.queue = text; }
  function queueStep(g) { if (g.queue && voiceIdle && g.t > 1) { say(g.queue); g.queue = null; } }
  function vmeter(x, y, v, lo, hi, band) {
    const h = 50; rr(ctx, x - 2.8, y, 5.6, h, 2.8); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = .4; ctx.stroke();
    if (band) { const b0 = y + h - .9 - band[1] * (h - 1.8), b1 = y + h - .9 - band[0] * (h - 1.8); ctx.fillStyle = 'rgba(255,226,120,.35)'; rr(ctx, x - 2.8, b0, 5.6, b1 - b0, 1.2); ctx.fill(); }
    const fy = y + h - .9 - clamp(v, 0, 1) * (h - 1.8); ctx.fillStyle = '#ffe17a'; ctx.beginPath(); ctx.arc(x, fy, 2, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a5528'; ctx.lineWidth = .35; ctx.stroke();
    ctx.font = '4.5px "Segoe UI Emoji",sans-serif'; ctx.fillText(hi, x, y - 4); ctx.fillText(lo, x, y + h + 4);
  }

  // ---------- «Светлячок»: свет поднимает светлячка, темнота опускает; зажигаем фонарики на трёх высотах ----------
  const FF = [{ h: .17, x: 74, say: 'Светлячок, вниз — к нижнему фонарику! Закрой Робика ладошкой.', icon: '✋' },
              { h: .47, x: 98, say: 'Теперь серединка: чуть-чуть прикрой Робика ладошкой.', icon: '🤏' },
              { h: .85, x: 122, say: 'А теперь высоко! Посвети на Робика фонариком.', icon: '🔦' }];
  const FF_ORDER = [[0, 1, 2], [2, 0, 1], [1, 2, 0]];
  const ffY = h => 80 - h * 64;   // высота 0…1 → y сцены
  function firefly(level = 0) {
    level = ((level % 3) + 3) % 3;
    try { RL.Sensor.setChannel('light'); } catch (e) {}
    const order = FF_ORDER[level];
    const g = { kind: 'firefly', ch: 'light', level, t: 0, y: .3, vy: 0, x: 40, vx: 0, lv: .3, cur: 0, hold: 0, lit: [], order, band: [.11, .09, .075][level], spark: [], done: 0 };
    say(level === 0 ? 'Помоги светлячку зажечь фонарики! Закроешь Робика ладошкой — светлячок спустится. Посветишь фонариком — взлетит.' : 'Ещё раз! Фонарики теперь в другом порядке.');
    sayAfter(g, FF[order[0]].say); eyes('wait');
    return g;
  }
  function fireflyStep(g, dt) {
    g.t += dt; queueStep(g);
    if (cdStep(g, dt)) return;
    g.lv = sensorLevel(g, dt);
    // полёт: пружина к высоте света + трепыхание; по горизонтали — к текущему фонарику
    const tgt = g.done ? .6 : g.lv;
    g.vy += ((tgt - g.y) * 26 - g.vy * 7.5) * dt; g.y += g.vy * dt;
    const L = !g.done && FF[g.order[g.cur]], tx = L ? L.x - 10 : 80;
    g.vx += ((tx - g.x) * 2.2 - g.vx * 2.9) * dt; g.x += g.vx * dt;   // перелёт к фонарику: мягкий разгон и торможение
    if (Math.random() < dt * 30) g.spark.push({ x: g.x - 3, y: ffY(g.y) + 1 + Math.sin(g.t * 9) * .6, a: 1 });
    g.spark.forEach(s => { s.a -= dt * 1.4; s.y += dt * 1.5; }); g.spark = g.spark.filter(s => s.a > 0);
    if (g.done) return;
    // iPhone и iPad: камера сама подстраивает яркость — полоса шире, держать меньше
    const soft = devOn(g) && DS.IOS && DS.state.kind === 'cam', band = g.band * (soft ? 1.4 : 1), need = soft ? 1 : 1.4; g.need = need;
    const inBand = Math.abs(g.y - L.h) < band && Math.abs(g.lv - L.h) < band * 1.3;
    g.hold = inBand ? g.hold + dt : Math.max(0, g.hold - dt * .8);
    if (g.hold >= need) {
      g.lit.push(g.order[g.cur]); g.hold = 0; g.cur++; sfx('chime'); eyes('happy'); g.queue = null; buzz(g.cur >= 3 ? 350 : 80);
      RL.World && RL.World.burst(api.sx(L.x), api.sy(ffY(L.h)), ['✨', '⭐'], 10, 16);
      if (g.cur >= 3) {
        g.done = 1; setTimeout(() => { if (alive(g)) { sfx('fanfare'); RL.World && RL.World.confetti(60); } }, 500);
        say('Весь сад светится! Спасибо, светлячок!');
        countdown(g, () => { if (alive(g)) game = firefly(g.level + 1); });
      } else say(FF[g.order[g.cur]].say);
    }
  }
  function fireflyDraw(g) {
    const bgok = ok(img('img/bg_night_garden.jpg'));
    backdrop(bgok ? 'img/bg_night_garden.jpg' : 'img/bg_harbor.jpg', 0);
    // сад светлее от зажжённых фонариков и от самого света
    ctx.fillStyle = `rgba(8,10,30,${clamp(.5 - g.lit.length * .12 - g.lv * .12, .05, .5)})`; ctx.fillRect(0, 0, W, H);
    FF.forEach((L, i) => {
      const lit = g.lit.includes(i), y = ffY(L.h), cur = !g.done && g.order[g.cur] === i, sw = Math.sin(g.t * 1.3 + i) * .04;
      ctx.strokeStyle = 'rgba(40,30,20,.85)'; ctx.lineWidth = .4; ctx.beginPath(); ctx.moveTo(L.x, 0); ctx.lineTo(L.x + Math.sin(sw) * (y - 6), y - 6); ctx.stroke();
      if (lit) { const gl = ctx.createRadialGradient(L.x, y, 1, L.x, y, 18); gl.addColorStop(0, 'rgba(255,214,120,.55)'); gl.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(L.x, y, 18, 0, 7); ctx.fill(); }
      if (!sprite(lit ? 'img/codex/lantern_on.webp' : 'img/codex/lantern_off.webp', L.x, y + 1, 9, sw, .55)) { ctx.fillStyle = lit ? '#ffd56a' : '#445'; ctx.beginPath(); ctx.arc(L.x, y, 3, 0, 7); ctx.fill(); }
      if (cur) {   // куда лететь: мерцающее кольцо, заполняется, пока светлячок держится рядом
        const rx = L.x - 10, pulse = .5 + .5 * Math.sin(g.t * 4);
        ctx.strokeStyle = `rgba(255,236,150,${.45 + .4 * pulse})`; ctx.lineWidth = .6; ctx.setLineDash([1.2, 1]); ctx.beginPath(); ctx.arc(rx, y, 5.5, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        if (g.hold > 0) { ctx.strokeStyle = '#ffe17a'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(rx, y, 5.5, -Math.PI / 2, -Math.PI / 2 + g.hold / (g.need || 1.4) * Math.PI * 2); ctx.stroke(); }
        ctx.font = '5px "Segoe UI Emoji",sans-serif'; ctx.fillText(L.icon, L.x + 9, y + Math.sin(g.t * 3) * .8);
      }
    });
    // светлячок: след искорок, свечение (сильнее при ярком свете), крылышки трепещут
    g.spark.forEach(s => { ctx.fillStyle = `rgba(255,240,150,${s.a * .8})`; ctx.beginPath(); ctx.arc(s.x, s.y, .35 + s.a * .3, 0, 7); ctx.fill(); });
    const fx = g.x, fy = ffY(g.y) + Math.sin(g.t * 2.3) * .8, R = 7 + g.lv * 9;
    const gl = ctx.createRadialGradient(fx - 2, fy + 1, 0, fx - 2, fy + 1, R); gl.addColorStop(0, `rgba(255,240,140,${.45 + g.lv * .4})`); gl.addColorStop(1, 'rgba(255,240,140,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(fx - 2, fy + 1, R, 0, 7); ctx.fill();
    const fl = Math.sin(g.t * 40);
    ctx.fillStyle = 'rgba(220,240,255,.55)'; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = .2;
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(fx, fy - 2); ctx.rotate(-.6 + k * .25 + fl * .5); ctx.beginPath(); ctx.ellipse(0, -2.4, 1.4, 2.8, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (!sprite('img/codex/firefly.webp', fx, fy, 8, clamp(-g.vy * .4, -.4, .4), .5)) { ctx.fillStyle = '#ffd56a'; ctx.beginPath(); ctx.arc(fx, fy, 2, 0, 7); ctx.fill(); }
    vmeter(150, 18, g.lv, '🌑', '☀️', g.done ? null : [FF[g.order[g.cur]].h - g.band, FF[g.order[g.cur]].h + g.band]);
    camArrow(g); calDraw(g); btnDraw(g);
    cdDraw(g);
  }

  // ---------- «Птичка-певунья»: голос поднимает птичку; собираем нотки — получается песенка ----------
  const BIRD_H = [[.3, .45, .6, .45, .3, .45, .6, .75], [.2, .5, .8, .5, .25, .65, .4, .85], [.15, .7, .3, .85, .5, .2, .75, .45]];
  const PENTA = [262, 294, 330, 392, 440, 523, 587, 659, 784];
  const birdY = h => 80 - h * 64;
  function bird(level = 0) {
    level = ((level % 3) + 3) % 3;
    try { RL.Sensor.setChannel('sound', { aec: true }); } catch (e) {}
    const g = { kind: 'bird', ch: 'sound', level, t: 0, y: .3, vy: 0, lv: .3, scroll: -30, speed: 11, notes: BIRD_H[level].map((h, i) => ({ x: 70 + i * 30, h, got: 0 })), song: [], done: 0, clouds: [], tufts: [] };
    for (let i = 0; i < 6; i++) g.clouds.push({ x: rnd(0, 200), y: rnd(6, 30), s: rnd(.7, 1.3) });
    for (let i = 0; i < 14; i++) g.tufts.push({ x: i * 13 + rnd(0, 6) });
    // первое объяснение — через миг: микрофон переподключается с подавлением эха, и только тогда ясно, высота это или громкость
    if (level === 0) g.intro = true; else say('Новая песенка! Нотки прячутся то выше, то ниже.');
    eyes('wait');
    return g;
  }
  function birdStep(g, dt) {
    g.t += dt;
    if (cdStep(g, dt)) return;
    if (g.intro && g.t > .8) { g.intro = false; say(pitchMode(g) ? PITCH_SAY : 'Птичка летит за нотками! Говори тише — она летит низко. Громче — взлетает выше. Спой ей песенку!'); }
    g.lv = sensorLevel(g, dt);
    if (g.scare > 0) {   // крикнули — птичка прячется в облако, Робик просит тише
      g.scare -= dt; g.lv = .25;
      if (!g.scareSaid || g.t - g.scareSaid > 8) { g.scareSaid = g.t; if (voiceIdle) say(LOUD_SAY); }
    }
    g.vy += ((g.lv - g.y) * 14 - g.vy * 5) * dt; g.y = clamp(g.y + g.vy * dt, 0, 1);
    if (g.done) { if (g.done === 1 && voiceIdle && g.t - g.doneT > 1.2) { g.done = 2; playSong(g); } return; }
    const calWait = devOn(g) && !(g.cal && g.cal.done);   // сначала послушать комнату
    const hush = devOn(g) && !voiceIdle;   // микрофон не слушает, пока Робик говорит, — нотки ждут
    if (g.t > 1.5 && !calWait && !hush && (voiceIdle || g.scroll > -25)) g.scroll += g.speed * dt;   // ждём, пока Робик объяснит
    const bx = 40;
    g.notes.forEach(n => {
      const sx = n.x - g.scroll;
      if (!n.got && Math.abs(sx - bx) < 4.5 && Math.abs(g.y - n.h) < .12) {
        n.got = g.t; const f = PENTA[clamp(Math.round(n.h * 8), 0, 8)]; g.song.push(f); A.note(f); g.gate = performance.now() + 450; buzz(40); RL.World && RL.World.burst(api.sx(sx), api.sy(birdY(n.h)), ['✨', '🎵'], 6, 12);
      }
    });
    if (g.notes[g.notes.length - 1].x - g.scroll < -10) {
      g.done = 1; g.doneT = g.t; eyes('happy'); buzz(300); say('Вот какая песенка получилась! Послушай!');
    }
  }
  function playSong(g) {
    const s = g.song.length ? g.song : [392, 330, 392];
    s.forEach((f, i) => setTimeout(() => alive(g) && A.note(f), i * 380));
    setTimeout(() => { if (!alive(g)) return; sfx('success'); RL.World && RL.World.confetti(50); countdown(g, () => { if (alive(g)) game = bird(g.level + 1); }); }, s.length * 380 + 500);
  }
  function birdDraw(g) {
    backdrop('img/bg_sound3_path.jpg', 0);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 0, W, H);
    // лёгкие пёрышки-искорки летят навстречу — видно, что птичка летит
    for (let i = 0; i < 18; i++) { const x = ((i * 37 - g.scroll * (1 + (i % 3) * .4)) % 180 + 180) % 180 - 10, y = 12 + (i * 29 % 66); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(x, y, 1.6 + (i % 3) * .5, .25, 0, 0, 7); ctx.fill(); }
    // дорожки-подсказки по высоте: тихо — низ, громко — верх
    const pm = pitchMode(g);
    for (const [h, lab] of pm ? [[.15, '🐻'], [.5, '🙂'], [.85, '🐭']] : [[.15, '🤫'], [.5, '🙂'], [.85, '📣']]) { ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = .3; ctx.setLineDash([1.5, 2]); ctx.beginPath(); ctx.moveTo(8, birdY(h)); ctx.lineTo(144, birdY(h)); ctx.stroke(); ctx.setLineDash([]); ctx.font = '4px "Segoe UI Emoji",sans-serif'; ctx.fillText(lab, 4.5, birdY(h)); }
    g.notes.forEach((n, i) => {
      const sx = n.x - g.scroll; if (sx < -10 || sx > 170) return;
      const age = n.got ? g.t - n.got : 0; if (age > .5) return;
      const y = birdY(n.h) + Math.sin(g.t * 2.5 + i) * .8 - age * 20;
      if (!sprite('img/codex/note.webp', sx, y, 7 * (1 + age), Math.sin(g.t * 2 + i) * .15, .5, 1 - age * 2)) { ctx.font = '7px "Segoe UI Emoji",sans-serif'; ctx.fillText('🎵', sx, y); }
    });
    // песенка сверху: собранные нотки
    g.song.forEach((f, i) => { ctx.font = '4px "Segoe UI Emoji",sans-serif'; ctx.fillText('🎵', 52 + i * 5.5, 8 + (1 - PENTA.indexOf(f) / 8) * 4); });
    // птичка: машет крыльями, когда набирает высоту, планирует, когда снижается
    const by = birdY(g.y), flap = g.vy > -.05 ? Math.sin(g.t * (14 + Math.max(0, g.vy) * 20)) > 0 : false;
    if (!sprite(flap ? 'img/codex/bird_up.webp' : 'img/codex/bird_down.webp', 40, by, 12, clamp(-g.vy * .5, -.5, .5), .55)) { ctx.font = '9px "Segoe UI Emoji",sans-serif'; ctx.fillText('🐦', 40, by); }
    if (g.scare > 0) {   // облако-укрытие
      ctx.fillStyle = `rgba(255,255,255,${Math.min(.95, g.scare)})`;
      [[-6, 1, 6], [0, -2, 7], [6, 1, 6], [0, 3, 6]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(40 + dx, by + dy, r, 0, 7); ctx.fill(); });
    }
    vmeter(150, 18, g.lv, pm ? '🐻' : '🤫', pm ? '🐭' : '📣');
    calDraw(g); btnDraw(g);
    cdDraw(g);
  }

  // ================= общий цикл =================
  const STEP = { maze: mazeStep, globe: globeStep, quiet: quietStep, firefly: fireflyStep, bird: birdStep }, DRAW = { maze: mazeDraw, globe: globeDraw, quiet: quietDraw, firefly: fireflyDraw, bird: birdDraw };
  function frame(ts) {
    if (!cv || !cv.isConnected) { raf = 0; api.on = false; A.stopRoll(); return; }
    const dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts;
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), Wd = Math.round(r.width * dpr), Hd = Math.round(r.height * dpr);
    if (Wd && (cv.width !== Wd || cv.height !== Hd)) { cv.width = Wd; cv.height = Hd; }
    sc = cv.width / W; T.step(dt);
    if (game) STEP[game.kind](game, dt);
    ctx.setTransform(sc, 0, 0, sc, 0, 0); ctx.clearRect(0, 0, W, H); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (game) DRAW[game.kind](game);
    const sens = game && game.ch, txt = !sens ? { robik: '🤖 Наклоняй Робика', device: '📱 Наклоняй планшет', touch: '👆 Веди пальцем · ⌨️ стрелки' }[S.source]
      : sens === 'light' ? { serial: '🤖 Закрывай Робика ладошкой или свети фонариком', dev: '📱 Ладошка на глазок — ниже, фонарик — выше', touch: '👆 Веди пальцем вверх-вниз', keys: '👆 Палец вверх-вниз · ⌨️ стрелки' }[game.src]
      : { dev: pitchMode(game) ? '🎤 Пой: тоненько — выше, низко — ниже' : '🎤 Пой: тише — ниже, громче — выше', serial: '🤖 Пой Робику: тише — ниже, громче — выше', touch: '👆 Веди пальцем вверх-вниз', keys: '👆 Палец вверх-вниз · ⌨️ пробел — громче' }[game.src];
    const note = document.getElementById('arcsrc');
    if (note && note.textContent !== txt) note.textContent = txt;
    raf = requestAnimationFrame(frame);
  }
  function onPtr(e) {
    const r = cv.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
    const ph = e.type === 'pointerdown' ? 'down' : e.type === 'pointermove' ? 'move' : 'up';
    if (ph === 'down') { A.wake(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} }
    if (ph === 'down' && needBtn(game)) {   // «Включить глазок / ушко» — разрешение спрашиваем по нажатию
      const x = u * W, y = v * H, g = game;
      if (x >= BTN.x && x <= BTN.x + BTN.w && y >= BTN.y - 2 && y <= BTN.y + BTN.h + 2) {
        RL.Sensor.connectDev(g.ch, { aec: g.ch === 'sound' }).then(() => { g.btnErr = ''; g.cal = null; }).catch(err => { g.btnErr = err && err.name === 'NotAllowedError' ? 'Браузер не разрешил — разрешите в настройках сайта' : 'Не получилось включить'; });
        return;
      }
    }
    T.pointer(e.pointerId, u, v, ph);
    if (ph === 'down' && game && game.kind === 'globe') S.shake = Math.min(1, S.shake + .3);
  }
  const NEW = { maze, globe: () => globe(), quiet, firefly, bird };
  Object.assign(api, {
    on: false,
    sx: x => x / W * 100, sy: y => y / H * 100,       // логические единицы → % сцены (для частиц RL.World)
    preload() { ART.forEach(src => { const i = img(src); if (i.decode && !i._dec) { i._dec = 1; i.decode().catch(() => {}); } }); },   // распаковать заранее — без заминки на первом кадре
    // id — maze | globe | quiet; n — номер запуска (новый n — игра с начала); level — с какого уровня
    attach(canvas, id, n, level) {
      if (!canvas) return;
      const fresh = !game || game.kind !== id || n !== runN; runN = n;
      if (cv !== canvas) { cv = canvas; ctx = cv.getContext('2d'); ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, onPtr)); }
      api.on = true; api.preload();
      if (fresh) { T.recenter(); game = NEW[id](level || 0); }
      if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
    },
    stop() { game = null; api.on = false; A.stopRoll(); },
    kind: () => game && game.kind,
    level: () => game && game.level,
    get birdMode() { return birdMode; },
    setBirdMode(m) { birdMode = m === 'loud' ? 'loud' : 'pitch'; try { localStorage.setItem('rl.birdmode', birdMode); } catch (e) {} if (game && game.kind === 'bird') game.pl = null; },
    _g: () => game
  });
  return api;
})();
