// Встроенные датчики телефона и планшета (v46). Нужен https (GitHub Pages подходит) и разрешение браузера.
//   звук  — микрофон: только уровень громкости, звук не записывается и никуда не отправляется;
//   свет  — датчик освещённости (если браузер его даёт) или фронтальная камера: средняя яркость кадра,
//           экспозиция фиксируется по свету комнаты, чтобы камера сама не «высветляла» темноту;
//   пульс — задняя камера со вспышкой: палец закрывает камеру, по красному цвету видно, как кровь толкается
//           (фотоплетизмография); кадры не сохраняются;
//   pH    — задняя камера и капустный индикатор: цвет сока в стаканчике (красный — кисло, фиолетовый — ровно, зелёный — мыльно);
//   наклон — акселерометр и гироскоп уже работают в играх (RL.Tilt), вибрация — вместо «дрожи» Робика.
// Температуры, влажности, силы и расстояния у телефона нет; LiDAR iPad браузеру недоступен.
window.RL = window.RL || {};

RL.DevSens = (function () {
  const MOBILE = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 1;
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const st = { kind: null, ch: null, finger: false, bpm: null, torch: false, locked: false, note: '' };
  let caps = null, stream = null, track = null, onEnd = null, timer = null;
  let ac = null, an = null, abuf = null;                 // микрофон
  let video = null, cv = null, cx = null, lum = null;    // камера
  let als = null, lux = null;                            // датчик освещённости
  let base = null;                                       // свет комнаты (камера — яркость кадра, датчик — люксы): он = 22 %
  let ppg = null;                                        // пульс
  let ph = null;                                         // цвет индикатора

  const gum = c => {
    if (!window.isSecureContext) throw new Error('Датчики работают только на защищённой странице (https).');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('Браузер не даёт доступ к микрофону и камере.');
    return navigator.mediaDevices.getUserMedia(c);
  };
  async function perm(name) { try { return (await navigator.permissions.query({ name })).state; } catch (e) { return 'unknown'; } }

  function stop() {
    clearInterval(timer); timer = null;
    if (stream) stream.getTracks().forEach(t => { t.onended = null; t.stop(); });
    if (als) { try { als.stop(); } catch (e) {} }
    if (ac) { try { ac.close(); } catch (e) {} }
    if (video) { video.srcObject = null; video.remove(); }
    stream = track = video = als = ac = an = null; lum = lux = base = null; ppg = null; ph = null; floor = null;
    Object.assign(st, { kind: null, ch: null, finger: false, bpm: null, torch: false, locked: false, note: '', aec: false });
  }

  // ---------- камера ----------
  async function startCam(facing, torch) {
    stream = await gum({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: 30 } } });
    track = stream.getVideoTracks()[0];
    video = document.createElement('video'); video.muted = true; video.playsInline = true; video.setAttribute('playsinline', '');
    video.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:0;top:0';
    document.body.appendChild(video); video.srcObject = stream; await video.play().catch(() => {});
    cv = cv || document.createElement('canvas'); cv.width = 32; cv.height = 24; cx = cv.getContext('2d', { willReadFrequently: true });
    const c = track.getCapabilities ? track.getCapabilities() : {};
    if (torch && c.torch) { try { await track.applyConstraints({ advanced: [{ torch: true }] }); st.torch = true; } catch (e) {} }
    return c;
  }
  function frame() {   // средний цвет середины кадра
    if (!video || video.readyState < 2) return null;
    cx.drawImage(video, 0, 0, 32, 24);
    const d = cx.getImageData(6, 4, 20, 16).data; let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4; return [r / n, g / n, b / n];
  }
  // зафиксировать экспозицию по текущему свету (комната): тогда темно — темнее, фонарик — ярче
  async function lock() {
    if (!track || !track.getCapabilities) return false;
    const c = track.getCapabilities();
    try {
      if (c.exposureMode && c.exposureMode.includes('continuous')) await track.applyConstraints({ advanced: [{ exposureMode: 'continuous' }] });
      await new Promise(r => setTimeout(r, 1200));
      if (c.exposureMode && c.exposureMode.includes('manual')) {
        const s = track.getSettings(), et = s.exposureTime || (c.exposureTime ? Math.sqrt(Math.max(1, c.exposureTime.min) * c.exposureTime.max) : undefined);
        const a = { exposureMode: 'manual' }; if (et) a.exposureTime = et;
        if (c.iso && s.iso) a.iso = s.iso;
        await track.applyConstraints({ advanced: [a] });
        if (c.whiteBalanceMode && c.whiteBalanceMode.includes('manual')) await track.applyConstraints({ advanced: [{ whiteBalanceMode: 'manual' }] }).catch(() => {});
        st.locked = true; return true;
      }
    } catch (e) {}
    st.locked = false; return false;
  }

  // запомнить свет комнаты: камера — после фиксации экспозиции (или 1,3 с), датчик освещённости — текущие люксы
  async function calib() {
    if (st.kind === 'als') { base = lux; return true; }
    const t0 = performance.now(), ok = await lock(), left = 1300 - (performance.now() - t0);
    if (left > 0) await new Promise(r => setTimeout(r, left));
    base = lum; return ok;
  }
  // яркость → %: темнее комнаты — 0…22 линейно; светлее — до 100 (камера — до белого кадра, датчик — до ×40 люксов)
  function rel(v, B, cam) {
    if (v <= B) return 22 * v / B;
    return 22 + 78 * Math.min(1, cam ? (v - B) / Math.max(1, 255 - B) : Math.log(v / B) / Math.log(40));
  }

  // ---------- пульс по пальцу на камере ----------
  function ppgStep(c, now) {
    const [r, g] = c, finger = r > 35 && r > g * 1.7;
    if (!finger) { st.finger = false; ppg = null; return; }
    if (!ppg) ppg = { fast: r, slow: r, t0: now, last: now, beats: [], hi: 0, prev: 0, armed: true };
    const p = ppg, dt = Math.min(0.2, (now - p.last) / 1000); p.last = now; st.finger = true;
    p.fast += (r - p.fast) * (1 - Math.exp(-dt / 0.08));
    p.slow += (r - p.slow) * (1 - Math.exp(-dt / 0.9));
    const s = p.slow - p.fast;                               // толчок крови — палец темнеет: s растёт
    p.hi = Math.max(Math.abs(s), p.hi * Math.exp(-dt / 2.5));
    const th = p.hi * 0.45;
    if (now - p.t0 > 1500 && p.armed && s > th && p.prev <= th && th > 0.05) {
      const lb = p.beats[p.beats.length - 1];
      if (!lb || now - lb > 300) { p.beats.push(now); p.armed = false; }
    }
    if (s < 0) p.armed = true;
    p.prev = s;
    while (p.beats.length && now - p.beats[0] > 12000) p.beats.shift();
    const iv = []; for (let i = 1; i < p.beats.length; i++) { const d = p.beats[i] - p.beats[i - 1]; if (d > 300 && d < 1500) iv.push(d); }
    if (iv.length >= 4) {
      const med = iv.slice().sort((a, b) => a - b)[iv.length >> 1], good = iv.filter(d => Math.abs(d - med) < med * 0.3);
      if (good.length >= 3) { const m = good.reduce((a, b) => a + b, 0) / good.length; st.bpm = Math.round(60000 / m); }
    }
  }

  // ---------- pH по цвету капустного индикатора ----------
  // оттенок (°): красный 0/360 → розовый → фиолетовый → синий → зелёный → жёлтый; блёклый цвет — индикатора не видно
  const HUE = [[370, 2], [345, 3.5], [310, 5], [280, 6.5], [250, 7.5], [220, 8.3], [180, 9], [130, 10], [70, 12]];
  function phOf([r, g, b]) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (mx < 30 || d / mx < 0.18) return null;
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360;
    if (h < 40) h += 360;
    if (h >= HUE[0][0]) return HUE[0][1];
    for (let i = 1; i < HUE.length; i++) if (h >= HUE[i][0]) { const [h1, p1] = HUE[i - 1], [h2, p2] = HUE[i]; return p2 + (h - h2) * (p1 - p2) / (h1 - h2); }
    return HUE[HUE.length - 1][1];
  }

  // opts.aec — подавление эха (v47, для игр): телефон не слышит собственные звуки и голос Робика.
  // В замерах уроков эхо НЕ подавляем: браузер искажал бы громкость.
  async function start(ch, opts = {}) {
    stop();
    if (ch === 'sound') {
      const aec = !!opts.aec;
      stream = await gum({ audio: { echoCancellation: aec, noiseSuppression: false, autoGainControl: false }, video: false });
      ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => {});
      an = ac.createAnalyser(); an.fftSize = 2048; abuf = new Float32Array(an.fftSize);
      ac.createMediaStreamSource(stream).connect(an); st.kind = 'mic'; st.aec = aec;
    } else if (ch === 'light') {
      if ('AmbientLightSensor' in window) {
        try {
          als = new AmbientLightSensor({ frequency: 10 });
          await new Promise((res, rej) => { als.onreading = () => { lux = als.illuminance; res(); }; als.onerror = e => rej(e.error || e); als.start(); setTimeout(() => rej(new Error('нет ответа')), 1500); });
          als.onreading = () => { lux = als.illuminance; }; st.kind = 'als';
          setTimeout(() => { if (st.kind === 'als' && base == null) base = lux; }, 1200);
        } catch (e) { try { als && als.stop(); } catch (e2) {} als = null; }
      }
      if (!st.kind) {
        await startCam('user', false); st.kind = 'cam';
        timer = setInterval(() => { const c = frame(); if (c) lum = lum == null ? (c[0] + c[1] + c[2]) / 3 : lum + ((c[0] + c[1] + c[2]) / 3 - lum) * 0.5; }, 50);
        calib().then(ok => { st.note = ok ? '' : 'Камера сама подстраивает яркость: сравнивайте только сильные отличия.'; });
      }
    } else if (ch === 'pulse') {
      await startCam('environment', true); st.kind = 'ppg';
      if (!st.torch) st.note = IOS ? 'На iPhone и iPad браузер не включает вспышку: приложите палец к камере у яркой лампы или окна.' : 'Вспышка не включилась: приложите палец к камере у яркой лампы или окна.';
      timer = setInterval(() => { const c = frame(); if (c) ppgStep(c, performance.now()); }, 33);
    } else if (ch === 'ph') {
      await startCam('environment', false); st.kind = 'color';
      st.note = 'Налейте в стаканчик капустный индикатор, поставьте на белый лист и наведите камеру на сок вплотную.';
      timer = setInterval(() => { const c = frame(); if (!c) return; const v = phOf(c); st.finger = v !== null; if (v !== null) ph = ph == null ? v : ph + (v - ph) * 0.3; }, 100);
    } else throw new Error('У телефона и планшета нет такого датчика — нужен Робик.');
    st.ch = ch;
    if (stream) stream.getTracks().forEach(t => t.onended = () => { if (onEnd) onEnd(); });
  }

  // ---------- высота голоса (v47, «Птичка»): автокорреляция, 120–1000 Гц; null — тишина или не голос ----------
  // порог громкости следит за шумом комнаты (floor): тихий голос в метре от планшета (−50 дБFS) слышно, гул и шорох — нет (их отсекает схожесть периодов)
  let pAt = 0, pLast = null, floor = null;
  function pitch() {
    if (st.kind !== 'mic' || !an) return null;
    const now = performance.now(); if (now - pAt < 45) return pLast; pAt = now;
    an.getFloatTimeDomainData(abuf);
    let e = 0; for (let i = 0; i < abuf.length; i++) e += abuf[i] * abuf[i]; const rms = Math.sqrt(e / abuf.length);
    floor = floor == null ? rms : rms < floor ? floor * .8 + rms * .2 : floor * 1.002;
    return (pLast = pitchOf(abuf, ac.sampleRate, Math.max(0.0025, floor * 2.5)));
  }
  function pitchOf(abuf, sr, minRms = 0.012) {
    const n = abuf.length; let e = 0;
    for (let i = 0; i < n; i++) e += abuf[i] * abuf[i];
    if (Math.sqrt(e / n) < minRms) return null;
    const lo = Math.floor(sr / 1000), hi = Math.min(Math.floor(sr / 120), (n >> 1) - 1), r = new Float32Array(hi + 2); let best = 0;
    for (let l = lo; l <= hi; l++) {
      let s2 = 0, e1 = 0, e2 = 0;
      for (let i = 0; i < n - l; i += 2) { const a = abuf[i], b = abuf[i + l]; s2 += a * b; e1 += a * a; e2 += b * b; }
      r[l] = s2 / Math.sqrt(e1 * e2 + 1e-12); if (r[l] > best) best = r[l];
    }
    if (best < 0.72) return null;
    for (let l = lo + 1; l < hi; l++)   // первый пик почти с наибольшей схожестью — защита от ошибки «на октаву ниже»
      if (r[l] >= best * 0.92 && r[l] >= r[l - 1] && r[l] >= r[l + 1]) {
        const a = r[l - 1], b = r[l], c = r[l + 1], d = (a - c) / (2 * (a - 2 * b + c) || 1);
        return sr / (l + (isFinite(d) ? d : 0));
      }
    return null;
  }

  function read() {
    if (st.kind === 'mic' && an) {
      an.getFloatTimeDomainData(abuf); let s = 0; for (let i = 0; i < abuf.length; i++) s += abuf[i] * abuf[i];
      return Math.max(30, Math.min(100, 20 * Math.log10(Math.sqrt(s / abuf.length) + 1e-7) + 96));   // условная калибровка, как у микрофона компьютера
    }
    // свет — относительно комнаты: комната ≈ 22 % (как у Робика), ладошка — к нулю, фонарик — к 100. Пока комнату не запомнили — ждём
    if (st.kind === 'als') return lux == null || base == null ? null : rel(lux, Math.max(5, base), false);
    if (st.kind === 'cam') return lum == null || base == null ? null : rel(lum, Math.min(200, Math.max(8, base)), true);
    if (st.kind === 'ppg') return st.finger && st.bpm ? st.bpm : null;
    if (st.kind === 'color') return st.finger && ph != null ? ph : null;
    return null;
  }

  // ---------- что есть у устройства ----------
  // ask = true — спросить разрешения (только по нажатию кнопки); иначе — без вопросов
  async function probe(ask) {
    const r = { secure: !!window.isSecureContext, mobile: MOBILE, ios: IOS };
    r.serial = 'serial' in navigator; r.serialPorts = 0;
    if (r.serial) { try { r.serialPorts = (await navigator.serial.getPorts()).length; } catch (e) {} }
    r.media = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    const list = async () => { try { return await navigator.mediaDevices.enumerateDevices(); } catch (e) { return []; } };
    let devs = r.media ? await list() : [];
    r.micPerm = await perm('microphone'); r.camPerm = await perm('camera');
    if (ask && r.media && r.secure && !stream) {
      try { const s = await gum({ audio: true }); s.getTracks().forEach(t => t.stop()); r.micPerm = 'granted'; } catch (e) { r.micPerm = 'denied'; }
      try { const s = await gum({ video: { facingMode: { ideal: 'environment' } } }); const t = s.getVideoTracks()[0], c = t.getCapabilities ? t.getCapabilities() : {};
        r.torch = !!c.torch; r.exposure = !!(c.exposureMode && c.exposureMode.includes('manual')); s.getTracks().forEach(x => x.stop()); r.camPerm = 'granted'; } catch (e) { r.camPerm = 'denied'; }
      devs = await list();
    }
    r.mic = devs.some(d => d.kind === 'audioinput'); r.cams = devs.filter(d => d.kind === 'videoinput').length;
    r.als = 'AmbientLightSensor' in window;
    r.vibrate = 'vibrate' in navigator && MOBILE;
    r.motion = await new Promise(res => {
      const go = () => { let done = false; const h = e => { const a = e.accelerationIncludingGravity; if (a && a.x != null && !done) { done = true; removeEventListener('devicemotion', h); res(true); } };
        addEventListener('devicemotion', h); setTimeout(() => { if (!done) { removeEventListener('devicemotion', h); res(false); } }, 900); };
      if (!('DeviceMotionEvent' in window)) return res(false);
      if (ask && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then(go, () => res(false)); else go();
    });
    r.xr = false; try { r.xr = !!(navigator.xr && await navigator.xr.isSessionSupported('immersive-ar')); } catch (e) {}
    caps = r; return r;
  }
  // может ли устройство мерить этот канал (по последней проверке; без проверки — по наличию API)
  function can(ch) {
    const c = caps || { secure: !!window.isSecureContext, media: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia), mic: true, cams: 1, micPerm: 'unknown', camPerm: 'unknown', als: 'AmbientLightSensor' in window };
    if (!c.secure || !c.media) return ch === 'light' && c.als;
    if (ch === 'sound') return c.mic && c.micPerm !== 'denied';
    if (ch === 'light') return c.als || (c.cams > 0 && c.camPerm !== 'denied');
    if (ch === 'pulse' || ch === 'ph') return c.cams > 0 && c.camPerm !== 'denied';
    return false;
  }
  // можно включить без вопроса к пользователю (разрешение уже дано)
  async function granted(ch) {
    if (ch === 'light' && 'AmbientLightSensor' in window) return true;
    const p = await perm(ch === 'sound' ? 'microphone' : 'camera');
    return p === 'granted';
  }

  return {
    MOBILE, IOS, state: st, start, stop, read, pitch, pitchOf, probe, can, granted, relock: calib,
    get caps() { return caps; }, get kind() { return st.kind; }, get channel() { return st.ch; },
    set onEnd(fn) { onEnd = fn; },
    vibrate(ms = 200) { try { if (MOBILE && navigator.vibrate) navigator.vibrate(ms); } catch (e) {} },
    CHANNELS: ['sound', 'light', 'pulse', 'ph'], phOf
  };
})();
