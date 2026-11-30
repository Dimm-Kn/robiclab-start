// «Гимнастика для глаз» (v48): светлячок летает по ночному небу, Робик голосом ведёт упражнения.
// Голова на месте — следим только глазками. Каждое упражнение начинается после того, как Робик договорил.
// RL.EyeGym.start(onDone) / stop() / attach(box) — box перерисовывается вместе со сценой, состояние живёт здесь.
window.RL = window.RL || {};
RL.EyeGym = (function () {
  const SAY = {
    intro: 'Гимнастика для глаз! Голову не крутим — смотрим только глазками. Следите за светлячком!',
    close: 'Закройте глазки. Светлячок спрятался… Раз, два, три, четыре, пять. Открываем!',
    updown: 'Светлячок летит вверх — и вниз. Вверх — и вниз!',
    side: 'А теперь — влево и вправо!',
    circle: 'Нарисуем глазками круг!',
    circle2: 'А теперь — в другую сторону!',
    eight: 'Светлячок рисует восьмёрку. Следим глазками!',
    blink: 'Поморгайте быстро-быстро, как бабочка крылышками!',
    far: 'Светлячок прилетел к самому носу… А теперь посмотрите далеко-далеко в окно!',
    done: 'Молодцы! Глазки отдохнули и снова готовы к опытам!'
  };
  // путь: u — доля одного повтора (0..1), r — номер повтора; возвращает точку в долях сцены (с учётом пропорций)
  const shp = s => Math.sign(s) * Math.pow(Math.abs(s), 0.55);   // задержка на краях: глазам нужно «дойти»
  const TAU = Math.PI * 2;
  const STEPS = [
    { id: 'intro', title: 'Следим за светлячком', reps: 0, hold: 1.2 },
    { id: 'close', title: 'Закрываем глазки', reps: 0, hold: 0.8, dark: true },
    { id: 'updown', title: 'Вверх — вниз', reps: 4, dur: 2.6, path: (u, r, A) => [0.5, 0.5 - 0.36 * shp(Math.sin(TAU * u))] },
    { id: 'side', title: 'Влево — вправо', reps: 4, dur: 2.8, path: (u, r, A) => [0.5 + 0.40 * shp(Math.sin(TAU * u)), 0.5] },
    { id: 'circle', title: 'Круг', reps: 4, dur: 3.4, path: (u, r, A) => { const d = r < 2 ? 1 : -1, R = 0.34; return [0.5 + R / A * Math.sin(d * TAU * u), 0.5 - R * Math.cos(TAU * u)]; }, rep: r => r === 2 && RL.Voice.say(SAY.circle2) },
    { id: 'eight', title: 'Восьмёрка', reps: 3, dur: 4.4, path: (u, r, A) => [0.5 + 0.36 * Math.sin(TAU * u), 0.5 - 0.26 * Math.sin(2 * TAU * u)] },
    { id: 'blink', title: 'Бабочка: моргаем', reps: 0, hold: 6, fly: 'butter', now: true },
    { id: 'far', title: 'Близко — далеко', reps: 0, hold: 9, fly: 'far', now: true },
    { id: 'done', title: 'Молодцы!', reps: 0, hold: 3.2, fly: 'party', now: true }
  ];
  let st = null, box = null, cv = null, ctx = null, raf = 0, spk = false, stars = null, font = 'sans-serif';
  document.addEventListener('rl:speaker', e => { spk = !!e.detail; if (st && spk) st.heard = true; });
  const sfx = n => { try { RL.Sfx && RL.Sfx[n] && RL.Sfx[n](); } catch (e) {} };

  function start(onDone) {
    st = { i: -1, t: 0, phase: 'say', wait: 0, rep: 0, u: 0, pos: [0.5, 0.55], trail: [], onDone, dark: 0, heard: false, end: 0 };
    next(); if (!raf) { let last = performance.now(); const loop = now => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now; tick(dt); draw(now / 1000); }; raf = requestAnimationFrame(loop); }
  }
  function stop() { st = null; cancelAnimationFrame(raf); raf = 0; }
  function next() {
    st.i++; const s = STEPS[st.i]; if (!s) { const f = st.onDone; stop(); f && f(); return; }
    st.phase = 'say'; st.wait = 0; st.rep = 0; st.u = 0; st.t = 0; st.heard = false; st.from = st.pos.slice();
    RL.Voice.say(SAY[s.id]); if (st.i) sfx('star');
  }
  function tick(dt) {
    if (!st) return; const s = STEPS[st.i]; if (!s) return;
    st.t += dt; st.dark += ((s.dark && st.phase === 'say' ? 1 : 0) - st.dark) * Math.min(1, dt * 3);
    const A = aspect();
    if (st.phase === 'say' && s.now) { st.phase = 'go'; st.t = 0; }
    if (st.phase === 'say') {   // светлячок подлетает к началу дорожки, пока Робик объясняет
      st.wait += dt;
      const to = s.path ? s.path(0, 0, A) : [0.5, 0.5], k = Math.min(1, st.wait / 1.1), e = k * k * (3 - 2 * k);
      st.pos = [st.from[0] + (to[0] - st.from[0]) * e, st.from[1] + (to[1] - st.from[1]) * e + Math.sin(st.t * 3) * 0.008];
      const said = (st.heard || st.wait > 1.2) && !spk;   // озвучки нет — ждём не дольше 7 с
      if ((said && st.wait > (s.hold && !s.reps ? 0.4 : 1.2)) || st.wait > 7 + (s.id === 'close' ? 4 : 0)) { st.phase = 'go'; st.t = 0; if (s.reps) sfx('tap'); }
      return;
    }
    if (s.reps) {
      st.u += dt / s.dur; if (st.u >= 1) { st.u -= 1; st.rep++; sfx('tap'); if (st.rep >= s.reps) { next(); return; } s.rep && s.rep(st.rep); }
      st.pos = s.path(st.u, st.rep, A);
    } else {
      if (s.fly === 'far') {   // близко у носа → улетает к звезде и там светит, пока дети смотрят в окно
        const t = st.t, k = Math.min(1, Math.max(0, (t - 1.6) / 1.6)), e = 1 - Math.pow(1 - k, 3);
        st.pos = [0.5 + (0.82 - 0.5) * e, 0.52 + (0.18 - 0.52) * e]; st.scale = t < 1.6 ? 1 + 3 * Math.min(1, t / 1.2) : 4 - 3.75 * e;
      } else st.pos = [0.5 + Math.sin(st.t * 1.3) * 0.02, 0.5 + Math.sin(st.t * 2.1) * 0.02];
      if (st.t > s.hold && !spk) next();
    }
    if (st && s.reps) { st.trail.push(st.pos.slice()); if (st.trail.length > 28) st.trail.shift(); } else if (st && st.trail.length) st.trail.shift();
  }
  function aspect() { return cv && cv.height ? cv.width / cv.height : 16 / 9; }

  function attach(el) {
    box = el; if (!el) return; cv = el.querySelector('canvas'); ctx = cv.getContext('2d');
    font = getComputedStyle(el).getPropertyValue('--game-font') || 'sans-serif';
    const fit = () => { if (!cv.isConnected) return; const r = cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.max(2, r.width * d | 0); cv.height = Math.max(2, r.height * d | 0); stars = null; };
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(cv);
  }

  function draw(T) {
    if (!st || !ctx || !cv.isConnected) return; const s = STEPS[st.i]; if (!s) return;
    const W = cv.width, H = cv.height, u = Math.min(W, H) / 100, A = W / H;
    // небо, звёзды, луна, холмы
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1433'); g.addColorStop(0.65, '#1c2c5e'); g.addColorStop(1, '#2d3f74');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!stars) { stars = []; for (let i = 0; i < 90; i++) stars.push([Math.random(), Math.random() * 0.8, Math.random() * 0.9 + 0.3, Math.random() * 6]); }
    stars.forEach(([x, y, r, p]) => { ctx.globalAlpha = 0.35 + 0.35 * Math.sin(T * 1.7 + p); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x * W, y * H, r * u * 0.35, 0, TAU); ctx.fill(); });
    ctx.globalAlpha = 1;
    moon(W * 0.12, H * 0.2, u * 7, s.id === 'close' && st.phase === 'say');
    ctx.fillStyle = '#16244a'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * 0.86);
    for (let x = 0; x <= W; x += W / 40) ctx.lineTo(x, H * (0.86 + 0.04 * Math.sin(x / W * 5 + 1) + 0.015 * Math.sin(x / W * 17)));
    ctx.lineTo(W, H); ctx.fill();
    // дорожка упражнения — пунктиром, чтобы глаза знали, куда полетит светлячок
    if (s.path) {
      ctx.save(); ctx.setLineDash([u * 1.2, u * 1.6]); ctx.lineWidth = u * 0.5; ctx.strokeStyle = 'rgba(255,236,150,.22)'; ctx.beginPath();
      const r0 = st.phase === 'go' ? st.rep : 0;
      for (let k = 0; k <= 120; k++) { const p = s.path(k / 120, r0, A); k ? ctx.lineTo(p[0] * W, p[1] * H) : ctx.moveTo(p[0] * W, p[1] * H); }
      ctx.stroke(); ctx.restore();
    }
    // шлейф
    st.trail.forEach((p, i) => { const a = i / st.trail.length; ctx.fillStyle = `rgba(255,230,120,${a * 0.35})`; ctx.beginPath(); ctx.arc(p[0] * W, p[1] * H, u * (0.4 + a * 1.4), 0, TAU); ctx.fill(); });
    const sc = s.fly === 'far' && st.phase === 'go' ? st.scale : 1;
    if (s.fly === 'butter' && st.phase === 'go') butterfly(st.pos[0] * W, st.pos[1] * H, u * 4, T);
    else bug(st.pos[0] * W, st.pos[1] * H, u * 3.2 * sc, T, s.fly === 'party');
    if (s.fly === 'party' && st.phase === 'go') confetti(W, H, u, st.t);
    // закрытые глазки: темнеет, «Zzz» и большие цифры счёта
    if (st.dark > 0.01) {
      ctx.fillStyle = `rgba(3,6,18,${0.9 * st.dark})`; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = st.dark; closedEyes(W / 2, H * 0.47, u * 9);
      ctx.fillStyle = '#9fb3ff'; ctx.font = `900 ${u * 5}px ${font}`; ctx.textAlign = 'center';
      ctx.fillText('z', W * 0.62 + Math.sin(T * 2) * u, H * 0.3 - (T * 8 % 10) * u * 0.3);
      ctx.globalAlpha = 1;
    }
    // «смотрим в окно»
    if (s.fly === 'far' && st.phase === 'go' && st.t > 3.2) {
      const a = Math.min(1, (st.t - 3.2) / 0.8); ctx.fillStyle = `rgba(3,6,18,${0.55 * a})`; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = a; windowIcon(W / 2, H * 0.48, u * 11); ctx.globalAlpha = 1;
      label(W / 2, H * 0.78, 'Смотрим далеко-далеко в окно', u * 4.2, a);
    }
    // заголовок и счётчик повторов
    label(W / 2, H * 0.09, s.title, u * 5, 1);
    if (s.reps) { const n = s.reps, gap = u * 3.4; for (let k = 0; k < n; k++) { const on = st.phase === 'go' && k < st.rep + (st.u > 0.02 ? 1 : 0); ctx.fillStyle = on ? '#ffd84a' : 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(W / 2 + (k - (n - 1) / 2) * gap, H * 0.16, u * 1, 0, TAU); ctx.fill(); } }
    // все упражнения — точками внизу
    const N = STEPS.length - 2, gap = u * 4;
    for (let k = 0; k < N; k++) { const j = k + 1, done = j < st.i, cur = j === st.i; ctx.fillStyle = done ? '#7ee08a' : cur ? '#ffd84a' : 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(W / 2 + (k - (N - 1) / 2) * gap, H * 0.95, u * (cur ? 1.3 : 0.9), 0, TAU); ctx.fill(); }
    if (st.phase === 'say' && s.reps) label(W / 2, H * 0.24, 'Слушаем Робика…', u * 2.8, 0.7 + 0.3 * Math.sin(T * 4));
  }
  function label(x, y, t, sz, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${sz}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = sz * 0.22; ctx.strokeStyle = 'rgba(8,14,36,.85)'; ctx.lineJoin = 'round'; ctx.strokeText(t, x, y); ctx.fillStyle = '#fff'; ctx.fillText(t, x, y); ctx.restore();
  }
  function bug(x, y, r, T, happy) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 4); glow.addColorStop(0, 'rgba(255,240,140,.75)'); glow.addColorStop(0.35, 'rgba(255,220,90,.25)'); glow.addColorStop(1, 'rgba(255,220,90,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, TAU); ctx.fill();
    const f = Math.sin(T * 38) * 0.35;   // крылышки
    ctx.fillStyle = 'rgba(210,235,255,.7)';
    [-1, 1].forEach(sd => { ctx.save(); ctx.translate(x + sd * r * 0.3, y - r * 0.55); ctx.rotate(sd * (0.5 + f)); ctx.beginPath(); ctx.ellipse(sd * r * 0.55, -r * 0.25, r * 0.7, r * 0.38, 0, 0, TAU); ctx.fill(); ctx.restore(); });
    ctx.fillStyle = '#ffe766'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a3150'; ctx.beginPath(); ctx.arc(x, y - r * 0.95, r * 0.62, 0, TAU); ctx.fill();   // голова
    ctx.fillStyle = '#fff'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(x + sd * r * 0.25, y - r * 1.02, r * 0.2, 0, TAU); ctx.fill(); });
    ctx.fillStyle = '#111'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(x + sd * r * 0.25, y - r * 1.0, r * 0.1, 0, TAU); ctx.fill(); });
    if (happy) { ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.arc(x, y - r * 0.82, r * 0.18, 0.2, Math.PI - 0.2); ctx.stroke(); }
  }
  function butterfly(x, y, r, T) {
    const f = Math.abs(Math.sin(T * 7));   // быстро машет — дети моргают в такт
    const cols = ['#ff7ab6', '#ffb84a'];
    [-1, 1].forEach(sd => { ctx.save(); ctx.translate(x, y); ctx.scale(sd * (0.25 + 0.75 * f), 1);
      ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.ellipse(r * 1.6, -r * 1.1, r * 1.6, r * 1.3, -0.4, 0, TAU); ctx.fill();
      ctx.fillStyle = cols[1]; ctx.beginPath(); ctx.ellipse(r * 1.2, r * 0.9, r * 1.1, r * 0.9, 0.5, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(r * 1.8, -r * 1.2, r * 0.4, 0, TAU); ctx.fill(); ctx.restore(); });
    ctx.fillStyle = '#3a3150'; ctx.beginPath(); ctx.ellipse(x, y, r * 0.35, r * 1.5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#3a3150'; ctx.lineWidth = r * 0.12; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(x, y - r * 1.3); ctx.quadraticCurveTo(x + sd * r * 0.5, y - r * 2.4, x + sd * r * 0.9, y - r * 2.5); ctx.stroke(); });
  }
  function moon(x, y, r, sleep) {
    ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#c9a84a'; ctx.lineWidth = r * 0.08; ctx.lineCap = 'round';
    [-1, 1].forEach(sd => { ctx.beginPath(); if (sleep) ctx.arc(x + sd * r * 0.35, y - r * 0.05, r * 0.16, 0.2, Math.PI - 0.2); else ctx.arc(x + sd * r * 0.35, y - r * 0.05, r * 0.07, 0, TAU); sleep ? ctx.stroke() : (ctx.fillStyle = '#7a6420', ctx.fill()); });
    ctx.beginPath(); ctx.arc(x, y + r * 0.2, r * 0.25, 0.3, Math.PI - 0.3); ctx.stroke();
  }
  function closedEyes(x, y, r) {
    ctx.strokeStyle = '#cfd8ff'; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round';
    [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(x + sd * r * 0.9, y, r * 0.6, 0.15, Math.PI - 0.15); ctx.stroke();
      for (let k = -1; k <= 1; k++) { const a = Math.PI / 2 + k * 0.6; ctx.beginPath(); ctx.moveTo(x + sd * r * 0.9 + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62); ctx.lineTo(x + sd * r * 0.9 + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85); ctx.stroke(); } });
  }
  function windowIcon(x, y, r) {
    ctx.fillStyle = '#9fd0ff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - r, y - r * 1.1, r * 2, r * 2.2, r * 0.25) : ctx.rect(x - r, y - r * 1.1, r * 2, r * 2.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7ccf7a'; ctx.beginPath(); ctx.moveTo(x - r, y + r * 1.1); ctx.quadraticCurveTo(x - r * 0.3, y + r * 0.2, x + r, y + r * 0.6); ctx.lineTo(x + r, y + r * 1.1); ctx.fill();
    ctx.fillStyle = '#ffe766'; ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.5, r * 0.28, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - r * 1.1); ctx.lineTo(x, y + r * 1.1); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.stroke();
  }
  function confetti(W, H, u, t) {
    const C = ['#ffd84a', '#ff7ab6', '#7ee08a', '#7cc4ff', '#ffb84a'];
    for (let i = 0; i < 40; i++) { const x = (i * 0.137 % 1) * W + Math.sin(t * 2 + i) * u * 2, y = ((i * 0.071 % 1) * 0.4 + t * 0.35) % 1.1 * H; ctx.fillStyle = C[i % 5]; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillRect(-u * 0.6, -u * 0.3, u * 1.2, u * 0.6); ctx.restore(); }
  }
  return { start, stop, attach, SAY, get on() { return !!st; } };
})();
