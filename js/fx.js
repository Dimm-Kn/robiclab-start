// Игровые эффекты: звуки (файлы audio/sfx, запасной вариант — синтез) и частицы.
window.RL = window.RL || {};

// Громкость <audio>. На iPhone и iPad браузер не даёт сайту менять a.volume (всегда 1): плавные переходы не доходили до нуля,
// старые мелодии не вставали на паузу и звучали все разом в полную силу. Там громкость ведём через Web Audio (GainNode).
RL.Mix = (function () {
  const VOLOK = (() => { try { const a = new Audio(); a.volume = 0.5; return Math.abs(a.volume - 0.5) < 0.01; } catch (e) { return true; } })();
  let ctx = null;
  function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } return ctx; }
  if (!VOLOK) ['pointerdown', 'touchend', 'keydown'].forEach(t => window.addEventListener(t, () => { const c = ac(); if (c && c.state !== 'running') c.resume().catch(() => {}); }, { passive: true, capture: true }));
  // обёртка над <audio>: level — громкость 0…1, которая работает везде; само значение храним сами, а не читаем из a.volume
  function chan(a) {
    let lv = 0, g = null;
    if (!VOLOK && /^https?:/.test(location.protocol)) { const c = ac(); if (c) try { g = c.createGain(); g.gain.value = 0; c.createMediaElementSource(a).connect(g).connect(c.destination); } catch (e) { g = null; } }
    const set = v => { lv = Math.max(0, Math.min(1, v)); if (g) g.gain.value = lv; else try { a.volume = lv; } catch (e) {} };
    return { a, get level() { return lv; }, set level(v) { set(v); }, ok: VOLOK || !!g };
  }
  return { chan, get volumeWorks() { return VOLOK; } };
})();

RL.Sfx = (function () {
  let ctx = null, on = true;
  function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  function tone(freq, t0, dur, type = 'sine', vol = 0.18, slide = 0) {
    const c = ac(); if (!c || !on) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  let nbuf = null;
  function noise(t0, dur, type, freq, vol) {
    const c = ac(); if (!c || !on) return;
    if (!nbuf) { nbuf = c.createBuffer(1, c.sampleRate * 0.5 | 0, c.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + t0;
    n.buffer = nbuf; f.type = type; f.frequency.value = freq; f.Q.value = type === 'bandpass' ? 1.4 : 0.7;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(c.destination); n.start(t); n.stop(t + dur + 0.02);
  }
  const notes = { C5: 523, E5: 659, G5: 784, C6: 1047, A4: 440, D5: 587 };
  // запасной вариант — синтезированные звуки, если файла нет или он не загрузился
  const synth = {
    pop() { tone(420, 0, 0.12, 'triangle', 0.22, 2.2); },
    tap() { tone(700, 0, 0.06, 'square', 0.06); },
    success() { [notes.C5, notes.E5, notes.G5].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle', 0.16)); },
    fanfare() { [notes.C5, notes.E5, notes.G5, notes.C6].forEach((f, i) => tone(f, i * 0.12, i === 3 ? 0.6 : 0.22, 'triangle', 0.18)); tone(notes.C6 * 1.5, 0.48, 0.5, 'sine', 0.06); },
    melt() { tone(900, 0, 0.35, 'sine', 0.14, 0.4); tone(1400, 0.08, 0.25, 'sine', 0.07, 0.5); },
    chime() { [notes.G5, notes.C6, notes.E5 * 2].forEach((f, i) => tone(f, i * 0.14, 0.5, 'sine', 0.13)); },
    whoosh() { tone(200, 0, 0.35, 'sawtooth', 0.04, 4); },
    star() { tone(1320, 0, 0.12, 'triangle', 0.12); tone(1760, 0.08, 0.22, 'sine', 0.1); },
    // барабан: слышно и на маленьких динамиках доски/планшета (раньше был чистый тон 120 Гц — его такие динамики не играют)
    drum() {
      tone(190, 0, 0.2, 'sine', 0.5, 0.45);          // корпус
      tone(380, 0, 0.12, 'sine', 0.22, 0.5);         // обертон — по нему ухо «слышит» низкий удар на маленьких колонках
      tone(330, 0, 0.09, 'triangle', 0.2, 0.55);     // обечайка
      noise(0, 0.035, 'bandpass', 2200, 0.35);        // щелчок палочки
      noise(0, 0.16, 'lowpass', 1100, 0.22);          // кожа
    }
  };
  // основной вариант — файлы audio/sfx/<имя>.mp3 (делает audio/sfx/make_sfx.py); громкость подобрана под голос
  const VOL = { pop: 0.4, tap: 0.22, success: 0.8, fanfare: 0.85, melt: 0.8, chime: 0.75, whoosh: 0.2, star: 0.75 };
  const files = {};
  for (const name in VOL) {
    const a = new Audio('audio/sfx/' + name + '.mp3');
    a.preload = 'auto'; a.onerror = () => { a.dead = true; };
    files[name] = a;
  }
  function play(name) {
    if (!on) return;
    const src = files[name];
    if (!src || src.dead || src.readyState < 2) { synth[name](); return; }
    const a = src.cloneNode();            // копия, чтобы одинаковые звуки могли наложиться
    RL.Mix.chan(a).level = VOL[name];
    const p = a.play(); if (p) p.catch(() => {});
  }
  const api = { set enabled(v) { on = v; }, get enabled() { return on; } };
  for (const name in VOL) api[name] = () => play(name);
  api.drum = () => { if (on) synth.drum(); };   // барабан Шумозавра — только синтез
  return api;
})();

RL.Fx = {
  // частицы-эмодзи из точки (в % от сцены)
  burst(stage, xPct, yPct, chars = ['⭐', '✨'], n = 14, spread = 22) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'pt';
      s.textContent = chars[i % chars.length];
      const a = Math.random() * Math.PI * 2, d = spread * (0.5 + Math.random() * 0.7);
      s.style.left = xPct + '%'; s.style.top = yPct + '%';
      s.style.setProperty('--dx', Math.cos(a) * d + 'cqw');
      s.style.setProperty('--dy', Math.sin(a) * d * 0.8 - 6 + 'cqw');
      s.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      s.style.animationDelay = Math.random() * 0.1 + 's';
      stage.appendChild(s);
      setTimeout(() => s.remove(), 1500);
    }
  },
  // конфетти сверху
  confetti(stage, n = 70) {
    const cols = ['#f2b632', '#1a8f8a', '#f26b1d', '#5fd0ff', '#ff7aa8', '#8fd45a'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = 'cf';
      s.style.left = Math.random() * 100 + '%';
      s.style.background = cols[i % cols.length];
      s.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      s.style.setProperty('--sx', (Math.random() * 20 - 10) + 'cqw');
      stage.appendChild(s);
      setTimeout(() => s.remove(), 4200);
    }
  },
  // падающий снег — слой внутри экрана
  snow(n = 26) {
    let h = '<div class="snow">';
    for (let i = 0; i < n; i++) h += `<i style="left:${Math.random() * 100}%;animation-duration:${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 8}s;font-size:${0.9 + Math.random() * 1.6}cqw">❄</i>`;
    return h + '</div>';
  }
};

// Фоновые звуки сцен (Epidemic Sound через Higgsfield): петли с плавной сменой,
// приглушаются, пока кто-то говорит. Будильник звучит громче или тише вслед за датчиком.
RL.Amb = (function () {
  const FILES = { meadow: 'audio/amb/meadow.mp3', winter: 'audio/amb/winter.mp3', fireplace: 'audio/amb/fireplace.mp3',
                  night: 'audio/amb/night.mp3', tower: 'audio/amb/tower.mp3', alarm: 'audio/amb/alarm.mp3', ice: 'audio/amb/ice.mp3' };
  const BASE = { meadow: 0.22, winter: 0.3, fireplace: 0.35, night: 0.3, tower: 0.25, alarm: 0 };
  const loops = {}; let want = {}, on = true, duck = false, unlocked = false;
  function el(name) {
    if (!loops[name]) { const a = new Audio(FILES[name]); a.loop = true; a.preload = 'auto'; loops[name] = RL.Mix.chan(a); }
    return loops[name];
  }
  // плавная подстройка громкости всех петель
  setInterval(() => {
    for (const name in loops) {
      const c = loops[name], a = c.a;
      const target = on && unlocked ? (want[name] || 0) * (duck && name !== 'alarm' ? 0.4 : 1) : 0;
      c.level += (target - c.level) * 0.15;
      if (target > 0.001 && a.paused) a.play().catch(() => {});
      if (target <= 0.001 && (c.level < 0.01 || !c.ok) && !a.paused) { a.pause(); c.level = 0; }
    }
  }, 60);
  document.addEventListener('rl:speaker', e => { duck = !!e.detail; });
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { unlocked = true; }, { once: false, passive: true }));
  return {
    // набор петель для сцены: { winter: 1 } или { tower: 1, alarm: 0.5 }
    scene(mix) { want = {}; for (const k in mix) { el(k); want[k] = (BASE[k] || 0.3) * mix[k]; } },
    level(name, v) { el(name); want[name] = v; },
    sfx(name, vol = 0.7) { if (!on || !unlocked) return; const a = new Audio(FILES[name]); RL.Mix.chan(a).level = vol; a.play().catch(() => {}); },
    set enabled(v) { on = v; }, get enabled() { return on; }
  };
})();

// Музыка (Suno): одна тема на сцену, тихо под голосом и фоном. Файлы — audio/music/<имя>.mp3.
// Если файла нет, просто тишина — занятие от музыки не зависит.
RL.Music = (function () {
  const VOL = 0.16;
  let cur = null, curName = '', on = true, duck = false, unlocked = false, calm = false;   // calm — идёт замер: музыка еле слышна
  const tracks = {};
  function el(name) { if (!tracks[name]) { const a = new Audio('audio/music/' + name + '.mp3'); a.loop = true; a.preload = 'auto'; a.onerror = () => { a.dead = true; }; tracks[name] = RL.Mix.chan(a); } return tracks[name]; }
  setInterval(() => {
    for (const n in tracks) {
      const c = tracks[n], a = c.a; if (a.dead) continue;
      const target = on && unlocked && n === curName ? VOL * (duck ? 0.45 : 1) * (calm ? 0.3 : 1) : 0;
      c.level += (target - c.level) * 0.08;
      if (target > 0.001 && a.paused) a.play().catch(() => {});
      // не текущая тема: тише до нуля и пауза (если громкость не управляется — сразу пауза, иначе было бы несколько мелодий разом)
      if (target <= 0.001 && (c.level < 0.005 || !c.ok) && !a.paused) { a.pause(); c.level = 0; }
    }
  }, 60);
  document.addEventListener('rl:speaker', e => { duck = !!e.detail; });
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { unlocked = true; }, { passive: true }));
  return {
    play(name) { if (name === curName) return; curName = name || ''; if (name) el(name); },
    set enabled(v) { on = v; }, get enabled() { return on; },
    set calm(v) { calm = !!v; }, get calm() { return calm; }
  };
})();
