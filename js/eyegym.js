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
    { id: 'updown', title: 'Вверх — вниз', reps: 4, dur: 2.6, path: (u, r, A) => [0.5, 0.52 - 0.31 * shp(Math.sin(TAU * u))] },
    { id: 'side', title: 'Влево — вправо', reps: 4, dur: 2.8, path: (u, r, A) => [0.5 + 0.40 * shp(Math.sin(TAU * u)), 0.5] },
    { id: 'circle', title: 'Круг', reps: 4, dur: 3.4, path: (u, r, A) => { const d = r < 2 ? 1 : -1, R = 0.29; return [0.5 + R / A * Math.sin(d * TAU * u), 0.54 - R * Math.cos(TAU * u)]; }, rep: r => r === 2 && RL.Voice.say(SAY.circle2) },
    { id: 'eight', title: 'Восьмёрка', reps: 3, dur: 4.4, path: (u, r, A) => [0.5 + 0.36 * Math.sin(TAU * u), 0.5 - 0.26 * Math.sin(2 * TAU * u)] },
    { id: 'blink', title: 'Бабочка: моргаем', reps: 0, hold: 6, fly: 'butter', now: true },
    { id: 'far', title: 'Близко — далеко', reps: 0, hold: 9, fly: 'far', now: true },
    { id: 'done', title: 'Молодцы!', reps: 0, hold: 3.2, fly: 'party', now: true }
  ];
  let G3 = null, g3load = false;   // 3D-сцена (js/eyegym3d.js + three.js) — грузим при первом запуске; пока грузится или нет WebGL — 2D
  function load3D() {
    if (g3load) return; g3load = true;
    const add = (src, cb) => { const e = document.createElement('script'); e.src = src; e.onload = cb; e.onerror = () => {}; document.head.appendChild(e); };
    const go = () => { try { G3 = RL.EyeGym3D && RL.EyeGym3D.create((e, d) => { if (e === 'shroom') Mus.shroom(d.pan); else if (e === 'shoot') Mus.shoot(d.pan); }); if (G3 && box) G3.mount(box); } catch (e) { G3 = null; console.warn('eyegym3d', e); } };
    const v = (document.querySelector('script[src*="eyegym.js"]') || {}).src || ''; const q = (v.match(/\?v=\d+/) || [''])[0];
    window.THREE ? add('js/eyegym3d.js' + q, go) : add('js/vendor/three.min.js?r149', () => add('js/eyegym3d.js' + q, go));
  }

  // Звук гимнастики (Web Audio, всё генерируется на лету — без чужих треков):
  // - музыка-шкатулка: пэд, бас и колокольчики в фа мажоре, эхо-зал; под голосом Робика тише; на «закройте глазки» — только пэд;
  // - светлячок звучит тихим «стеклянным» гулом там, где летит: слева/справа (панорама), выше — выше тон, вдали — тише и в большем эхе;
  // - музыкальная дорожка: вверх — ноты вверх, вниз — вниз, круг — гамма, восьмёрка — качели; всегда в тон музыке;
  // - звуки ночи: сверчки, ветер в траве (в такт волнам на траве), редкая сова; гриб звенит, падающая звезда шуршит;
  // - счёт «раз…пять» колокольчиками, всё выше; финал — каданс с мягким «хором»; ограничитель громкости для классных колонок.
  const Mus = (function () {
    let ac = null, master = null, dry = null, revG = null, timer = 0, nextT = 0, beat = 0, barT = 0, on = false, thin = false, solo = false, mel = 4, vol = 0.32;
    let hum = null, wind = null, owlAt = 0;
    const BPM = 66, E8 = 60 / BPM / 2;
    const CH = [[53, 57, 60, 64], [50, 57, 60, 65], [46, 53, 57, 62], [48, 55, 60, 64]];   // Fmaj7, Dm7(add), Bbmaj7, C(add9)
    const SC = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86];   // фа-мажорная пентатоника
    const RHY = [1, 0, 1, 1, 0, 1, 0, 1];
    const f = m => 440 * Math.pow(2, (m - 69) / 12);
    let noiseBuf = null;
    function init() {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = 0;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -14; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.25;
      master.connect(lim); lim.connect(ac.destination);
      const rev = ac.createConvolver(), len = ac.sampleRate * 3.8 | 0, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      rev.buffer = ir; revG = ac.createGain(); revG.gain.value = 0.6; rev.connect(revG); revG.connect(master);
      dry = ac.createGain(); dry.gain.value = 0.8; dry.connect(master); dry.connect(rev);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); { const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      // гул светлячка: два мягких тона + шорох крыльев, через панораму
      const hp = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(), hg = ac.createGain(); hg.gain.value = 0;
      const o1 = ac.createOscillator(), o2 = ac.createOscillator(), o2g = ac.createGain(); o1.type = 'sine'; o2.type = 'triangle'; o2g.gain.value = 0.25;
      const trem = ac.createOscillator(), tremG = ac.createGain(), am = ac.createGain(); trem.frequency.value = 22; tremG.gain.value = 0.25; am.gain.value = 0.75;
      trem.connect(tremG); tremG.connect(am.gain);
      const nz = ac.createBufferSource(); nz.buffer = noiseBuf; nz.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.2; const nzg = ac.createGain(); nzg.gain.value = 0.12;
      o1.connect(am); o2.connect(o2g); o2g.connect(am); nz.connect(bp); bp.connect(nzg); nzg.connect(am); am.connect(hg); hg.connect(hp); hp.connect(dry);
      [o1, o2, trem, nz].forEach(n => n.start());
      hum = { o1, o2, hg, hp, bp };
      // ветер в траве
      const wn = ac.createBufferSource(); wn.buffer = noiseBuf; wn.loop = true; const wl = ac.createBiquadFilter(); wl.type = 'lowpass'; wl.frequency.value = 520; const wg = ac.createGain(); wg.gain.value = 0;
      wn.connect(wl); wl.connect(wg); wg.connect(master); wn.start(); wind = { wg, wl };
    }
    function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0.0001, t + a, d); }
    function out(pan) { if (pan == null || !ac.createStereoPanner) return dry; const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(dry); return p; }
    function pad(m, t, dur, v) {
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 950; lp.Q.value = 0.3;
      const pk = v || 0.028, g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(pk, t + 1.4); g.gain.setValueAtTime(pk, t + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.8);
      [-7, 7].forEach(dt => { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f(m); o.detune.value = dt; o.connect(lp); o.start(t); o.stop(t + dur + 2); });
      lp.connect(g); g.connect(dry);
    }
    function choir(m, t, dur) {   // мягкое «а-а»: пила через две форманты
      const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 0.9); g.gain.setValueAtTime(0.018, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 2.2);
      const f1 = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(); f1.type = f2.type = 'bandpass'; f1.frequency.value = 800; f2.frequency.value = 1150; f1.Q.value = f2.Q.value = 6;
      [-9, 0, 9].forEach(dt => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f(m); o.detune.value = dt; const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5; vg.gain.value = 6; vib.connect(vg); vg.connect(o.detune); o.connect(f1); o.connect(f2); o.start(t); o.stop(t + dur + 2.5); vib.start(t); vib.stop(t + dur + 2.5); });
      f1.connect(g); f2.connect(g); g.connect(dry);
    }
    function bell(m, t, v, pan) {
      const dst = out(pan);
      [[1, 1, 2.2], [2.0, 0.28, 0.6], [3.01, 0.08, 0.3], [4.2, 0.03, 0.15]].forEach(([k, a, d]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f(m) * k; env(g, t, 0.004, v * a, d / 3); o.connect(g); g.connect(dst); o.start(t); o.stop(t + d * 2 + 0.1);
      });
    }
    function bass(m, t) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f(m - 12); env(g, t, 0.25, 0.07, 1.1); o.connect(g); g.connect(dry); o.start(t); o.stop(t + 5); }
    function cricket(t) {   // три коротких «цвирка» где-то в траве
      const dst = out(Math.random() * 1.6 - 0.8), fr = 4100 + Math.random() * 700, v = 0.006 + Math.random() * 0.006;
      for (let k = 0; k < 3; k++) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = fr; env(g, t + k * 0.055, 0.004, v, 0.012); o.connect(g); g.connect(dst); o.start(t + k * 0.055); o.stop(t + k * 0.055 + 0.08); }
    }
    function owl(t) {   // «у-ху» далеко слева, в эхе
      const dst = out(-0.7);
      [[0, 0.32], [0.45, 0.5]].forEach(([d, len]) => { const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; o.frequency.setValueAtTime(390, t + d); o.frequency.linearRampToValueAtTime(350, t + d + len); env(g, t + d, 0.06, 0.022, len / 3); o.connect(lp); lp.connect(g); g.connect(dst); o.start(t + d); o.stop(t + d + len + 0.5); });
    }
    function whoosh(pan) {
      const t = ac.currentTime + 0.02, n = ac.createBufferSource(); n.buffer = noiseBuf; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2; bp.frequency.setValueAtTime(3400, t); bp.frequency.exponentialRampToValueAtTime(700, t + 0.9);
      const g = ac.createGain(); env(g, t, 0.15, 0.03, 0.25); n.connect(bp); bp.connect(g); g.connect(out(pan)); n.start(t); n.stop(t + 1.4); bell(93, t + 0.25, 0.04, pan);
    }
    function sched() {
      if (!ac) return;
      while (nextT < ac.currentTime + 0.35) {
        const bar = Math.floor(beat / 8), ch = CH[bar % 4], b = beat % 8;
        if (b === 0) { barT = nextT; ch.forEach(m => pad(m, nextT, E8 * 8)); if (!thin) bass(ch[0], nextT); }
        if (!thin && !solo && RHY[b] && Math.random() > 0.18) {
          mel = Math.max(0, Math.min(SC.length - 1, mel + [-2, -1, -1, 1, 1, 2, 0][Math.random() * 7 | 0]));
          let m = SC[mel]; if (b === 0) { const want = ch.map(x => x + 12 * Math.round((m - x) / 12)); m = want.reduce((a, x) => Math.abs(x - m) < Math.abs(a - m) ? x : a, want[0]); }
          bell(m, nextT + (Math.random() - 0.5) * 0.015, 0.09 + Math.random() * 0.04);
        }
        if (Math.random() < 0.28) cricket(nextT + Math.random() * E8);
        nextT += E8; beat++;
      }
      if (ac.currentTime > owlAt) { if (owlAt) owl(ac.currentTime + 0.1); owlAt = ac.currentTime + 18 + Math.random() * 16; }
    }
    function level() { if (master) master.gain.setTargetAtTime(on ? (spk ? vol * 0.42 : vol) : 0, ac.currentTime, on ? 0.35 : 0.25); }
    return {
      start() {
        if (RL.Music && RL.Music.enabled === false) return;
        try { if (!ac) init(); ac.resume(); } catch (e) { ac = null; return; }
        on = true; thin = false; solo = false; nextT = ac.currentTime + 0.1; beat = 0; owlAt = ac.currentTime + 9; clearInterval(timer); timer = setInterval(sched, 90); level();
      },
      stop() { on = false; if (ac) { level(); clearInterval(timer); timer = 0; hum.hg.gain.setTargetAtTime(0, ac.currentTime, 0.2); wind.wg.gain.setTargetAtTime(0, ac.currentTime, 0.4); } },
      set thin(v) { thin = v; }, set solo(v) { solo = v; }, level,
      get on() { return on && !!ac; },
      get beat() { if (!ac) return 0; const ph = ((ac.currentTime - barT) / (E8 * 2)) % 1; return Math.exp(-Math.max(0, ph) * 4); },   // мягкий «вздох» на каждую долю
      // светлячок: x, y — доли экрана, far — 0..1 насколько далеко, a — громкость (0 — молчит)
      hum(x, y, far, a, T) {
        if (!this.on) return; const t = ac.currentTime;
        if (hum.hp.pan) hum.hp.pan.setTargetAtTime((x - 0.5) * 1.6, t, 0.05);
        const fr = 230 + (1 - y) * 300; hum.o1.frequency.setTargetAtTime(fr, t, 0.06); hum.o2.frequency.setTargetAtTime(fr * 2.01, t, 0.06); hum.bp.frequency.setTargetAtTime(1800 + (1 - y) * 1600, t, 0.08);
        hum.hg.gain.setTargetAtTime(0.03 * a * (1 - far * 0.85), t, 0.12);
        revG.gain.setTargetAtTime(0.6 + far * 0.7, t, 0.3);
        const gust = 0.6 + 0.4 * Math.sin(T * 0.5);   // как волна на траве
        wind.wg.gain.setTargetAtTime(0.012 + 0.016 * gust, t, 0.3); wind.wl.frequency.setTargetAtTime(380 + gust * 320, t, 0.3);
      },
      note(i, pan) { if (!this.on) return; const ch = CH[Math.floor(beat / 8) % 4]; let m = SC[Math.max(0, Math.min(SC.length - 1, i))]; if (i === 0) m = ch[0] + 12; bell(m, ac.currentTime + 0.01, 0.075, pan); },
      count(k) { if (!this.on) return; bell([72, 74, 77, 79, 81][k] || 84, ac.currentTime + 0.01, 0.1, 0); },
      shroom(pan) { if (!this.on) return; bell(SC[5 + Math.random() * 5 | 0] + 12, ac.currentTime + 0.01, 0.05, pan); },
      shoot(pan) { if (this.on) whoosh(pan); },
      chime(kind) {   // звон в тон текущему аккорду
        if (!this.on) return false;
        const t = ac.currentTime + 0.02, ch = CH[Math.floor(beat / 8) % 4];
        if (kind === 'done') {   // каданс: си-бемоль → до → фа, с хором и колокольчиками
          [[46, 50, 53, 58], [48, 52, 55, 60], [53, 57, 60, 65]].forEach((c, i) => { c.forEach(m => { pad(m, t + i * 1.2, 1.2, 0.034); choir(m + 12, t + i * 1.2, 1.1); }); bell(c[3] + 24, t + i * 1.2, 0.1); });
          [65, 69, 72, 77, 81, 84].forEach((m, i) => bell(m + 12, t + 2.4 + i * 0.12, 0.09));
          thin = true; setTimeout(() => { thin = false; }, 4200); return true;
        }
        const notes = kind === 'step' ? [ch[0] + 24, ch[2] + 24, ch[3] + 24] : [ch[1] + 24, ch[3] + 24];
        notes.forEach((m, i) => bell(m, t + i * 0.08, 0.1)); return true;
      }
    };
  })();
  document.addEventListener('rl:speaker', () => Mus.level());
  let st = null, box = null, cv = null, ctx = null, raf = 0, spk = false, stars = null, font = 'sans-serif';
  document.addEventListener('rl:speaker', e => { spk = !!e.detail; if (st && spk) { st.heard = true; if (!st.heardAt) st.heardAt = performance.now(); } });
  const COUNT_AT = [3.46, 4.26, 4.84, 5.46, 6.26];   // «раз…пять» в реплике eg_close (по распознаванию речи)
  const DAWN = [0, 0, 0.1, 0.22, 0.36, 0.5, 0.62, 0.72, 1];   // ночь → рассвет по шагам
  const dev = p => { try { RL.Sensor && RL.Sensor.setDevice && RL.Sensor.setDevice(p); } catch (e) {} };   // настоящий Робик светится вместе с гимнастикой
  const sfx = n => { try { RL.Sfx && RL.Sfx[n] && RL.Sfx[n](); } catch (e) {} };

  function start(onDone) {
    st = { i: -1, t: 0, phase: 'say', wait: 0, rep: 0, u: 0, pos: [0.5, 0.55], trail: [], onDone, dark: 0, heard: false, end: 0 };
    load3D(); Mus.start(); dev({ eyes: 'warm' }); next(); if (!raf) { let last = performance.now(); const loop = now => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now; tick(dt); draw(now / 1000); }; raf = requestAnimationFrame(loop); }
  }
  function stop() { if (st) dev({ eyes: 'blue' }); st = null; cancelAnimationFrame(raf); raf = 0; Mus.stop(); }
  function next() {
    st.i++; const s = STEPS[st.i]; if (!s) { const f = st.onDone; stop(); f && f(); return; }
    st.phase = 'say'; st.wait = 0; st.rep = 0; st.u = 0; st.t = 0; st.heard = false; st.heardAt = 0; st.cnt = 0; st.noteI = -1; st.from = st.pos.slice();
    Mus.solo = !!s.reps; dev(s.dark ? { eyes: 'neutral' } : s.id === 'done' ? { eyes: 'happy', vibrate: 1 } : { eyes: 'warm' });
    RL.Voice.say(SAY[s.id]); Mus.thin = !!s.dark;
    if (st.i) { if (!Mus.chime(s.id === 'done' ? 'done' : 'step')) sfx('star'); G3 && G3.burst && G3.burst(s.id === 'done' ? 'party' : 'step'); }
    st.since = 0;
  }
  function tick(dt) {
    if (!st) return; const s = STEPS[st.i]; if (!s) return;
    st.t += dt; st.since = (st.since || 0) + dt; st.dark += ((s.dark && st.phase === 'say' ? 1 : 0) - st.dark) * Math.min(1, dt * 3);
    const A = aspect();
    if (s.id === 'close' && st.heardAt && st.cnt < 5 && (performance.now() - st.heardAt) / 1000 >= COUNT_AT[st.cnt]) { Mus.count(st.cnt); st.cnt++; st.cntAt = st.since; }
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
      st.u += dt / s.dur; if (st.u >= 1) { st.u -= 1; st.rep++; if (!Mus.chime('rep')) sfx('tap'); G3 && G3.burst && G3.burst('rep'); if (st.rep >= s.reps) { next(); return; } s.rep && s.rep(st.rep); }
      st.pos = s.path(st.u, st.rep, A);
    } else {
      if (s.fly === 'far') {   // близко у носа → улетает к звезде и там светит, пока дети смотрят в окно
        const t = st.t, k = Math.min(1, Math.max(0, (t - 1.6) / 1.6)), e = 1 - Math.pow(1 - k, 3);
        st.pos = [0.5 + (0.82 - 0.5) * e, 0.52 + (0.18 - 0.52) * e]; st.scale = t < 1.6 ? 1 + 3 * Math.min(1, t / 1.2) : 4 - 3.75 * e;
      } else st.pos = [0.5 + Math.sin(st.t * 1.3) * 0.02, 0.5 + Math.sin(st.t * 2.1) * 0.02];
      if (st.t > s.hold && !spk) next();
    }
    if (st && s.reps) { st.trail.push(st.pos.slice()); if (st.trail.length > 28) st.trail.shift(); } else if (st && st.trail.length) st.trail.shift();
    if (!st) return;
    // музыкальная дорожка: нота меняется, когда светлячок перелетает в новую «ступеньку»
    if (s.reps && st.phase === 'go') {
      const x = st.pos[0], y = st.pos[1]; let i;
      if (s.id === 'updown') i = Math.round((0.83 - y) / 0.62 * 7);
      else if (s.id === 'side') i = Math.round((x - 0.1) / 0.8 * 7);
      else if (s.id === 'circle') { const a = (Math.atan2(x - 0.5, 0.54 - y) / TAU + 1) % 1; i = Math.round((a < 0.5 ? a * 2 : (1 - a) * 2) * 7); }
      else i = Math.round((x - 0.14) / 0.72 * 3) * 2 + 1;
      i = Math.max(0, Math.min(9, i));
      if (i !== st.noteI) { if (st.noteI >= 0) Mus.note(i, (x - 0.5) * 1.6); st.noteI = i; }
    }
    const far = s.fly === 'far' && st.phase === 'go' ? Math.min(1, Math.max(0, (st.t - 1.6) / 2)) : 0;
    Mus.hum(st.pos[0], st.pos[1], far, s.fly === 'butter' && st.phase === 'go' ? 0.25 : 1 - st.dark, performance.now() / 1000);
  }
  function aspect() { return cv && cv.height ? cv.width / cv.height : 16 / 9; }

  function attach(el) {
    box = el; if (!el) return; cv = el.querySelector('canvas.hud') || el.querySelector('canvas'); ctx = cv.getContext('2d'); if (G3) G3.mount(el);
    font = getComputedStyle(el).getPropertyValue('--game-font') || 'sans-serif';
    const fit = () => { if (!cv.isConnected) return; const r = cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.max(2, r.width * d | 0); cv.height = Math.max(2, r.height * d | 0); stars = null; };
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(cv);
  }

  function draw(T) {
    if (!st || !ctx || !cv.isConnected) return; const s = STEPS[st.i]; if (!s) return;
    const W = cv.width, H = cv.height, u = Math.min(W, H) / 100, A = W / H;
    const d3 = G3 && G3.ok;
    if (d3) {   // объёмная сцена рисует небо, лес, светлячка; здесь — только подсказки поверх
      ctx.clearRect(0, 0, W, H);
      G3.render({ pos: st.pos, mode: st.phase === 'go' && s.fly ? s.fly : 'bug', t: st.t, trail: st.trail, dark: st.dark, sleep: s.id === 'close' && st.phase === 'say', dawn: DAWN[st.i] || 0, beat: Mus.beat }, T);
    } else {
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
    }
    // дорожка упражнения — пунктиром, чтобы глаза знали, куда полетит светлячок
    if (s.path) {
      ctx.save(); ctx.setLineDash([u * 0.2, u * 2.2]); ctx.lineDashOffset = -T * u * 6; ctx.lineCap = 'round'; ctx.lineWidth = u * 0.7; ctx.strokeStyle = 'rgba(255,236,150,.32)'; if (d3) { ctx.shadowColor = 'rgba(255,220,120,.8)'; ctx.shadowBlur = u * 1.2; } ctx.beginPath();
      const r0 = st.phase === 'go' ? st.rep : 0;
      for (let k = 0; k <= 120; k++) { const p = s.path(k / 120, r0, A); k ? ctx.lineTo(p[0] * W, p[1] * H) : ctx.moveTo(p[0] * W, p[1] * H); }
      ctx.stroke(); ctx.restore();
    }
    if (!d3) {
    // шлейф
    st.trail.forEach((p, i) => { const a = i / st.trail.length; ctx.fillStyle = `rgba(255,230,120,${a * 0.35})`; ctx.beginPath(); ctx.arc(p[0] * W, p[1] * H, u * (0.4 + a * 1.4), 0, TAU); ctx.fill(); });
    const sc = s.fly === 'far' && st.phase === 'go' ? st.scale : 1;
    if (s.fly === 'butter' && st.phase === 'go') butterfly(st.pos[0] * W, st.pos[1] * H, u * 4, T);
    else bug(st.pos[0] * W, st.pos[1] * H, u * 3.2 * sc, T, s.fly === 'party');
    if (s.fly === 'party' && st.phase === 'go') confetti(W, H, u, st.t);
    }
    // закрытые глазки: темнеет, «Zzz» и большие цифры счёта
    if (st.dark > 0.01) {
      ctx.fillStyle = `rgba(3,6,18,${0.9 * st.dark})`; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = st.dark; closedEyes(W / 2, H * 0.47, u * 9);
      if (st.cnt) { const k = Math.min(1, ((st.since || 0) - (st.cntAt || 0)) / 0.4), sc = 1 + 0.35 * (1 - k); label(W / 2, H * 0.68, String(st.cnt), u * 9 * sc, st.dark * (0.55 + 0.45 * k)); }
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
    const pk = Math.min(1, (st.since || 0) / 0.5), pop = 1 + 0.25 * Math.sin(pk * Math.PI) * (1 - pk);   // заголовок «выпрыгивает»
    label(W / 2, H * 0.09, s.title, u * 5 * pop, Math.min(1, pk * 2.5));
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
