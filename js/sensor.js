// Драйвер устройств + сервис датчиков.
// Каналы: t — температура (°C), sound — громкость (дБ, условные), light, rh, pulse (уд/мин), force (Н), dist (см), ph.
// Источники: симулятор, USB через Web Serial (Робик), датчики самого телефона или планшета (RL.DevSens: микрофон — звук,
// камера — свет, камера со вспышкой — пульс). Режим оборудования (v46) выбирают в пульте: авто, Робик, планшет, без датчиков.
// Формат строки от прошивки (предположение, сверить с протоколом РобикЛаб):
//   a=0.12,-0.40,0.91 (акселерометр, g — для игр с наклоном)
//   t=23.4   s=61.0   l=55   h=48   p=95   f=3.2   d=120   ph=6.8   или   {"ch":"t","v":23.4} / {"ch":"sound","v":61}
// Команды на датчик (глаза, вибрация) уходят строками: eyes=warm, vib=1
window.RL = window.RL || {};

RL.Sensor = (function () {
  const HZ = 20;
  const CH = {
    t:     { unit: '°C', stable: 0.3, trend: 0.15, smooth: 0.35, start: 23 },
    sound: { unit: 'дБ', stable: 6,   trend: 4,    smooth: 0.25, start: 36 },
    light: { unit: '%',  stable: 5,   trend: 4,    smooth: 0.3,  start: 22 },
    rh:    { unit: '%',  stable: 1.5, trend: 1.5,    smooth: 0.3,  start: 41 },
    pulse: { unit: 'уд/мин', stable: 4, trend: 3, smooth: 0.2, start: 92, tau: 2.2, tauDown: 6, noise: 1.5 },   // пульс: разгоняется быстро, успокаивается медленно
    force: { unit: 'Н',  stable: 0.6, trend: 0.8, smooth: 0.35, start: 0, tau: 0.25, noise: 0.15 },             // силомер с крючком
    dist:  { unit: 'см', stable: 3,   trend: 6,   smooth: 0.35, start: 15, tau: 0.6, noise: 0.8 },               // рулетка (ультразвук)
    ph:    { unit: 'pH', stable: 0.15, trend: 0.15, smooth: 0.3, start: 7, tau: 0.9, noise: 0.04 }              // кислинка-метр
  };
  const listeners = new Set();
  const deviceListeners = new Set();
  let channel = 't';
  let hist = [];
  let value = CH.t.start, raw = CH.t.start;
  let source = 'sim';
  // потеря прибора: порт закрылся, данные перестали приходить или нет нужного канала.
  // Тогда показания замирают и симулятор САМ НЕ включается — его включает педагог (useSim).
  let lost = null;            // null или { reason: 'closed' | 'silent' | 'nochannel' | 'dev', kind: 'serial' | 'dev' }
  let lastSerialAt = 0, connectedAt = 0, closing = false;
  let device = { eyes: 'neutral', vibrate: 0, connected: true };

  // ---------- симулятор ----------
  const sim = {
    room: 23, hand: 34, water: 22, table: 23, window: 19, radiator: 30.5, floor: 21, fresh: 40, bare: 31, foil: 33.5, scarf: 36, tau: 1.6, holding: null,                   // температура
    sound: { quiet: 36, open: 74, scarf: 52, bubble: 58, paper: 65, noise: 80, whisper: 44, voice: 60, clap: 73, stomp: 67, near: 76, mid: 64, far: 50, state: 'quiet' },  // громкость
    light: { dark: 3, room: 22, open: 92, glass: 68, paper: 41, card: 6, window: 86, lamp: 66, corner: 17, under: 6, yellow: 74, red: 38, blue: 24, state: 'room' },         // яркость, %
    pulse: { rest: 92, state: 'rest' }, force: { none: 0, state: 'none' }, dist: { start: 15, state: 'start' }, ph: { water: 7, state: 'water' },   // новые каналы: значения уроков добавляются ниже
    rh:    { room: 41, air: 41, towel: 44, sponge: 72, breath: 87, coldcup: 46, plant: 55, warmcup: 79, emptybag: 44, plantbag: 68, state: 'room' }                // влажность, %
  };
  function simTick(dt) {
    const C = CH[channel];
    if (C.tau) {                                  // каналы-«состояния»: значение плывёт к значению текущего состояния
      const t = sim[channel], target = t[t.state] ?? CH[channel].start, up = target > raw;
      raw += (target - raw) * (1 - Math.exp(-dt / (up || !C.tauDown ? C.tau : C.tauDown)));
      return Math.max(0, raw + (Math.random() - 0.5) * 2 * C.noise);
    }
    if (channel === 'rh') {                       // влажность: растёт быстро (дыхание), уходит медленно
      const target = sim.rh[sim.rh.state] ?? sim.rh.room, up = target > raw;
      raw += (target - raw) * (1 - Math.exp(-dt / (up ? 0.9 : 3)));
      return raw + (Math.random() - 0.5) * 0.5;
    }
    if (channel === 'light') {
      const target = sim.light[sim.light.state] ?? sim.light.room;
      raw += (target - raw) * (1 - Math.exp(-dt / 0.15));
      return Math.max(0, raw + (Math.random() - 0.5) * 1.6);
    }
    if (channel === 'sound') {
      const target = sim.sound[sim.sound.state] ?? sim.sound.quiet;
      raw += (target - raw) * (1 - Math.exp(-dt / 0.25));
      return raw + (Math.random() + Math.random() - 1) * 2.2;
    }
    const target = sim.holding && typeof sim[sim.holding] === 'number' ? sim[sim.holding] : sim.room;   // рука, вода, места в комнате
    const tau = sim.holding ? sim.tau : sim.tau * 2.5;   // остывает медленнее, чем греется
    raw += (target - raw) * (1 - Math.exp(-dt / tau));
    return raw + (Math.random() - 0.5) * 0.08;
  }

  // ---------- Web Serial ----------
  let port = null, writer = null; const serialValue = { t: null, sound: null, light: null, rh: null, pulse: null, force: null, dist: null, ph: null };
  // одиночные датчики РобикЛаб (влажность, температура, свет, микрофон, расстояние): шлют «AirHumidity 30.4» — слово и число, 115200 бод
  let single = false, robikSeen = false, rlInfo = null;   // rlInfo — визитка нашей прошивки: { dev, fw, id, ch }   // команды (глаза, вибрация) шлём, только когда прибор ответил по-робиковски
  const NAMED = [[/humid|влажн/i, 'rh'], [/temp|therm|темп/i, 't'], [/light|lux|illum|svet|свет/i, 'light'], [/sound|noise|mic|volume|loud|звук|шум/i, 'sound'],
                 [/dist|range|расст/i, 'dist'], [/pulse|heart|bpm|пульс/i, 'pulse'], [/force|weight|сил/i, 'force'], [/^ph$|acid/i, 'ph']];
  const named = w => { for (const [re, ch] of NAMED) if (re.test(w)) return ch; return null; };
  let reader = null, opening = false;
  // onWait(сек) — порт занят другой программой, ждём (для надписи на кнопке)
  async function connectSerial(onWait) {
    if (!('serial' in navigator)) throw new Error('Браузер не поддерживает Web Serial. Нужен Chrome или Edge.');
    const p = await navigator.serial.requestPort();
    // тот же прибор уже открыт и читается (нажали кнопку ещё раз) — просто продолжаем, второй раз порт не открываем
    if (p === port && reader) { source = 'serial'; lost = null; connectedAt = lastSerialAt = performance.now(); emitDevice(); return; }
    await closePort();
    await openPort(p, onWait);
  }
  // Windows: первые ~40 с после того как датчик воткнули, другие программы компьютера «прощупывают» новый COM-порт
  // (проверено: захваты по 1–2 с и один на ~20 с). Порт в это время занят — пробуем снова раз в секунду, до 45 с.
  async function openRetry(p, onWait) {
    const t0 = performance.now();
    for (;;) {
      try { await p.open({ baudRate: 115200 }); return; }
      catch (e) {
        if (p.readable) return;                                   // уже открыт нами — читаем как есть
        const sec = Math.round((performance.now() - t0) / 1000);
        if (!(e && e.name === 'NetworkError') || sec >= 45) {
          if (e && e.name === 'NetworkError') throw new Error('Порт занят другой программой больше 45 секунд. Закройте программы, которые работают с COM-портами (монитор порта, Arduino IDE, утилиты принтеров), и подключите снова.');
          throw e;
        }
        if (onWait) try { onWait(sec); } catch (x) {}
        await new Promise(r => setTimeout(r, 1000));
      }
    }
  }
  // закрыть порт правильно: сначала отпустить чтение и запись, иначе браузер порт не закроет
  async function closePort() {
    if (!port) return;
    const p = port; closing = true;
    try { if (reader) await reader.cancel(); } catch (e) {}
    try { if (writer) { writer.releaseLock(); } } catch (e) {}
    writer = null;
    try { await p.close(); } catch (e) {}
    if (port === p) port = null;
  }
  async function openPort(p, onWait) {
    if (opening) return; opening = true;
    try {
      port = p; single = false; robikSeen = false; rlInfo = null; for (const k in serialValue) serialValue[k] = null;   // новый прибор — старые показания не в счёт
      try { await openRetry(port, onWait); } catch (e) { port = null; throw e; }
      if (port.readable.locked) { port = null; throw new Error('Порт занят другой вкладкой или программой (монитор порта, Arduino IDE). Закройте её и подключите снова.'); }
      stopDev();
      closing = false; source = 'serial'; lost = null; connectedAt = lastSerialAt = performance.now(); emitDevice();
      readLoop(port);
      // сразу спросить визитку: наш датчик ответит «#RL …», Робик и заводские датчики «?» пропустят
      if (getWriter()) writer.write(new TextEncoder().encode('?\n')).catch(() => {});
    } finally { opening = false; }
  }
  function getWriter() {   // запись — только когда она нужна (команды Робику), и только если поток свободен
    if (!writer && port && port.writable && !port.writable.locked) try { writer = port.writable.getWriter(); } catch (e) { writer = null; }
    return writer;
  }
  async function readLoop(p) {
    const dec = new TextDecoder(); let buf = '';
    reader = p.readable.getReader();
    try {
      for (;;) {
        const { value: chunk, done } = await reader.read();
        if (done) break;
        buf += dec.decode(chunk, { stream: true });
        let i;
        while ((i = buf.indexOf('\n')) >= 0) { parseLine(buf.slice(0, i).trim()); buf = buf.slice(i + 1); }
      }
    } catch (e) { console.warn(e); }
    try { reader.releaseLock(); } catch (e) {}
    reader = null;
    try { if (writer) writer.releaseLock(); } catch (e) {}
    writer = null;
    if (closing || port !== p) { closing = false; return; }
    lose('closed', 'serial');
  }
  function lose(reason, kind) { if (lost) return; lost = { reason, kind }; hist = []; emitDevice(); }
  // переключиться на имитацию — только по решению педагога
  async function useSim() {
    await closePort();
    stopDev();
    closing = false; lost = null; source = 'sim'; raw = value; emitDevice();
  }
  const RLDEV = { rh: 'rh', t: 't', light: 'light', sound: 'sound', dist: 'dist', pulse: 'pulse', force: 'force', ph: 'ph' };
  function parseLine(line) {
    if (!line) return;
    // наша прошивка датчиков РобикЛаб: визитка, сбой, снова в порядке
    if (line.startsWith('#RL ')) {
      const o = {}; line.slice(4).split(/\s+/).forEach(kv => { const i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i)] = kv.slice(i + 1); });
      rlInfo = { dev: RLDEV[o.dev] || o.dev, fw: o.fw || '', id: o.id || '', ch: (o.ch || '').split(',') };
      single = true; lastSerialAt = performance.now(); emitDevice(); return;
    }
    if (line.startsWith('!err=')) { lastSerialAt = performance.now(); if (!lost) { lost = { reason: 'sensor', kind: 'serial', detail: line.slice(5) }; hist = []; emitDevice(); } return; }
    if (line === '!ok') { lastSerialAt = performance.now(); if (lost && lost.reason === 'sensor') { lost = null; emitDevice(); } return; }
    if (line[0] === '#') { lastSerialAt = performance.now(); return; }   // служебные строки (#cal, #raw)
    try { if (line[0] === '{') { const o = JSON.parse(line); if (!rlInfo && performance.now() - connectedAt > 3000) robikSeen = true; if (o.ch in serialValue) serialValue[o.ch] = +o.v; return; } } catch (e) { return; }
    const a = line.match(/^a\s*[:=]\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)/i);   // акселерометр Робика, в g: a=0.12,-0.40,0.91
    if (a) { if (!rlInfo) robikSeen = true; if (RL.Tilt) RL.Tilt.feed(+a[1], +a[2], +a[3]); lastSerialAt = performance.now(); return; }
    const m = line.match(/^(ph|t|s|l|h|p|f|d)\s*[:=]\s*(-?\d+(\.\d+)?)/i);
    if ((m || line[0] === '{') && !rlInfo && performance.now() - connectedAt > 3000) robikSeen = true;   // первые 3 с ждём визитку — до неё команд Робика не шлём
    if (m) serialValue[{ t: 't', s: 'sound', l: 'light', h: 'rh', p: 'pulse', f: 'force', d: 'dist', ph: 'ph' }[m[1].toLowerCase()]] = +m[2];
    // заводские форматы: «AirHumidity 30.4», «Thermo1f-t3 !22.4» — слово в начале, число — последнее в строке
    const w = !m && line.match(/^([A-Za-zА-Яа-яЁё_][\w-]*)\D*?(-?\d+(?:[.,]\d+)?)\s*$/), wc = w && named(w[1]);
    if (wc) { serialValue[wc] = +w[2].replace(',', '.'); if (!single) { single = true; emitDevice(); } }
    if (m || wc || line[0] === '{') { lastSerialAt = performance.now(); if (lost && lost.reason === 'silent') { lost = null; emitDevice(); } }
  }
  function send(cmd) {
    if (source === 'serial' && robikSeen && !single && getWriter()) writer.write(new TextEncoder().encode(cmd + '\n')).catch(() => {});
  }

  // ---------- датчики телефона и планшета (микрофон, камера) ----------
  const D = () => RL.DevSens;
  let devOpts = {};   // параметры датчика устройства для текущего занятия (игры: подавление эха)
  async function connectDev(ch = channel, opts = devOpts) {
    if (!D()) throw new Error('Модуль датчиков планшета не загрузился.');
    if (port) { closing = true; try { await port.close(); } catch (e) {} port = null; writer = null; }
    await D().start(ch, opts);
    D().onEnd = () => lose('dev', 'dev');                 // камеру или микрофон забрали, выключили, запретили
    source = 'dev'; lost = null; rawDev = null; emitDevice();
  }
  function stopDev() { if (D() && D().kind) D().stop(); if (source === 'dev') source = 'sim'; }
  function disconnectDev() { stopDev(); source = 'sim'; lost = null; emitDevice(); }
  const connectMic = () => connectDev('sound'), disconnectMic = disconnectDev;   // старые имена

  // ---------- режим оборудования (v46) ----------
  // auto  — Робик, если уже разрешён его порт; на телефоне и планшете — свои датчики, где они есть; иначе имитация
  // robik — только Робик по USB; phone — только датчики устройства; sim — без датчиков, всё придумывает симулятор
  let hw = 'auto'; try { hw = localStorage.getItem('rl.hw') || 'auto'; } catch (e) {}
  let autoBusy = false;
  async function autoSource() {
    if (autoBusy || hw === 'sim' || lost) return; autoBusy = true;
    try {
      if (source === 'serial') return;
      if (hw !== 'phone' && 'serial' in navigator && !port) {
        let ps = []; try { ps = await navigator.serial.getPorts(); } catch (e) {}
        if (ps.length) { try { await openPort(ps[0]); return; } catch (e) { port = null; } }
      }
      const ch = channel, want = D() && (hw === 'phone' || (hw === 'auto' && D().MOBILE)) && D().can(ch);
      if (want && source === 'dev' && D().channel === ch && !!D().state.aec === !!devOpts.aec) return;
      if (want && await D().granted(ch) && ch === channel) { try { await connectDev(ch); return; } catch (e) { console.warn(e); } }
      if (source === 'dev') { stopDev(); emitDevice(); }
    } finally { autoBusy = false; }
  }
  function setHw(m) { hw = m; try { localStorage.setItem('rl.hw', m); } catch (e) {} if (m === 'sim' || (m === 'robik' && source === 'dev') || (m === 'phone' && source === 'serial')) useSim().then(autoSource); else autoSource(); }

  // ---------- калибровка настоящего датчика (USB и микрофон) ----------
  // По одной-двум точкам «показал датчик → показал эталон» на канал: одна точка — сдвиг, две — сдвиг и масштаб.
  // Хранится в этом браузере; на симулятор не действует.
  let cal = {}; try { cal = JSON.parse(localStorage.getItem('rl.cal') || '{}') || {}; } catch (e) {}
  const saveCal = () => { try { localStorage.setItem('rl.cal', JSON.stringify(cal)); } catch (e) {} };
  function calibrate(ch, r) {
    const p = cal[ch]; if (!p || !p.length) return r;
    if (p.length === 1) return r + (p[0][1] - p[0][0]);
    const [[x1, y1], [x2, y2]] = p; if (Math.abs(x2 - x1) < 1e-6) return r + (y1 - x1);
    return y1 + (r - x1) * (y2 - y1) / (x2 - x1);
  }
  let rawDev = null;   // сглаженное показание прибора до калибровки
  const envBuf = []; let lastShown = 0;   // огибающая звука
  let selfUntil = 0;   // микрофон устройства: до этого момента звучит сам планшет (голос Робика) — не слушаем

  // ---------- обработка ----------
  let last = performance.now();
  setInterval(() => {
    const now = performance.now(); const dt = (now - last) / 1000; last = now;
    let r;
    if (source === 'serial' && !lost) {   // сторож: прибор молчит или не шлёт этот канал
      if (now - lastSerialAt > 3000) lose('silent', 'serial');
      else if (serialValue[channel] === null && now - connectedAt > 3000) lose('nochannel', 'serial');
    }
    if (lost) return;                      // показания замерли, урок стоит на паузе
    if (source === 'serial' && serialValue[channel] !== null) r = serialValue[channel];
    else if (source === 'dev' && D() && D().channel === channel) {
      r = D().read(); if (r === null) return;   // пульс: пока нет пальца — показания стоят
      // микрофон — в том же планшете, что и динамик: пока говорит Робик (и чуть после), громкость стоит, иначе он «слышит» сам себя
      if (channel === 'sound' && D().kind === 'mic' && !D().state.aec && RL.Voice) { if (RL.Voice.speaking) selfUntil = now + 400; if (now < selfUntil) return; }
    }
    let snap = false;
    if (r !== undefined) { snap = rawDev === null; rawDev = snap ? r : rawDev + (r - rawDev) * CH[channel].smooth; r = calibrate(channel, r); }
    else { rawDev = null; r = simTick(dt); }
    if (snap) value = r; else value += (r - value) * CH[channel].smooth;
    // звук: огибающая — максимум за последнюю секунду (как у шумомера). Будильник пищит, хлопают, топают —
    // без неё показание прыгает и замер не дожидается «ровно». Сырой сигнал r (для счёта хлопков) не трогаем.
    let shown = value;
    if (channel === 'sound') { envBuf.push([now, value]); while (envBuf.length && envBuf[0][0] < now - 1000) envBuf.shift(); for (const e of envBuf) if (e[1] > shown) shown = e[1]; }
    else if (envBuf.length) envBuf.length = 0;
    lastShown = shown;
    hist.push({ t: now / 1000, v: shown });
    while (hist.length && hist[0].t < now / 1000 - 15) hist.shift();
    const s = { ch: channel, v: shown, r, trend: trend(), ts: now };   // r — без сглаживания (для коротких хлопков)
    listeners.forEach(fn => fn(s));
  }, 1000 / HZ);

  function windowOf(sec) { const t0 = performance.now() / 1000 - sec; return hist.filter(p => p.t >= t0); }
  function slope(sec = 1) { const w = windowOf(sec); if (w.length < 2) return 0; return (w[w.length - 1].v - w[0].v) / (w[w.length - 1].t - w[0].t); }
  function trend() { const k = slope(1), th = CH[channel].trend; return k > th ? 'rising' : k < -th ? 'falling' : 'stable'; }
  function isStable(sec) { const w = windowOf(sec); if (w.length < sec * HZ * 0.8) return false; let lo = Infinity, hi = -Infinity; w.forEach(p => { lo = Math.min(lo, p.v); hi = Math.max(hi, p.v); }); return hi - lo < CH[channel].stable; }
  function mean(sec) { const w = windowOf(sec); return w.length ? w.reduce((a, p) => a + p.v, 0) / w.length : value; }

  function setDevice(patch) {
    Object.assign(device, patch);
    if (patch.eyes) send('eyes=' + patch.eyes);
    if (patch.vibrate) { send('vib=1'); if (source !== 'serial' && D()) D().vibrate(200); setTimeout(() => { device.vibrate = 0; emitDevice(); }, 350); }
    emitDevice();
  }
  function emitDevice() { deviceListeners.forEach(fn => { try { fn({ ...device, source, lost, kind: D() && D().kind }); } catch (e) { console.warn(e); } }); }   // ошибка экрана не обрывает смену урока

  setTimeout(autoSource, 600);   // Робик, которому уже разрешали порт, подключится сам

  return {
    on: fn => listeners.add(fn),
    onDevice: fn => { deviceListeners.add(fn); fn({ ...device, source, lost }); },
    get lost() { return lost; }, useSim,
    get value() { return channel === 'sound' && envBuf.length ? lastShown : value; },
    get source() { return source; },
    get channel() { return channel; },
    unit: () => CH[channel].unit,
    // opts.aec — игра: микрофон с подавлением эха (у уроков — без него)
    setChannel(ch, opts) {
      if (!CH[ch]) return;
      const o = opts || {}, aecChanged = !!o.aec !== !!devOpts.aec; devOpts = o;
      if (ch === channel) { if (aecChanged && source === 'dev') { stopDev(); emitDevice(); autoSource(); } return; }
      channel = ch; hist = []; value = raw = CH[ch].start; rawDev = null; if (source === 'serial') connectedAt = performance.now();
      if (source === 'dev' && D().channel !== ch) { stopDev(); emitDevice(); }
      autoSource();
    },
    sim, isStable, slope, mean, history: () => hist,
    hold(what) { sim.holding = what; },
    sound(state) { sim.sound.state = state; },
    light(state) { sim.light.state = state; },
    rh(state) { sim.rh.state = state; },
    state(ch, st) { if (sim[ch] && typeof sim[ch] === 'object') sim[ch].state = st; },   // любой канал-«состояние»
    chan: ch => CH[ch],
    connectSerial, connectMic, disconnectMic, connectDev, disconnectDev, setDevice, autoSource, setHw,
    get hw() { return hw; },
    // одиночный датчик по USB: какие каналы он присылает (['rh'] у датчика влажности); у Робика — null
    get stableBand() { return CH[channel].stable; },   // «ровно» для текущего канала (в единицах канала)
    get usbInfo() { return source === 'serial' ? rlInfo : null; },
    // своя команда датчику РобикЛаб (blink, cal=h,+1.5 …) — только нашей прошивке
    rlCmd(c) { if (source === 'serial' && rlInfo && getWriter()) writer.write(new TextEncoder().encode(c + '\n')).catch(() => {}); },
    get usbSingle() { return source === 'serial' && single ? Object.keys(serialValue).filter(k => serialValue[k] !== null) : null; }, get selfMute() { return performance.now() < selfUntil; }, get devKind() { return source === 'dev' && D() ? D().kind : null; },
    // калибровка: точка = текущее показание прибора + значение эталона; третья точка заменяет ближайшую
    get raw() { return rawDev; },
    get calPoints() { return (cal[channel] || []).slice(); },
    calPoint(ref) {
      if (rawDev === null || !isFinite(ref)) return false;
      const p = cal[channel] = (cal[channel] || []).slice(), pt = [+rawDev.toFixed(2), +ref];
      if (p.length < 2) p.push(pt); else { const k = Math.abs(p[0][0] - pt[0]) < Math.abs(p[1][0] - pt[0]) ? 0 : 1; p[k] = pt; }
      p.sort((a, b) => a[0] - b[0]); saveCal(); return true;
    },
    calReset() { delete cal[channel]; saveCal(); },
    // для проверки без прибора: строка как будто пришла по USB
    debugSerial(line) { if (source !== 'serial') { source = 'serial'; connectedAt = performance.now(); } lost = null; parseLine(line); emitDevice(); },
    debugLose(reason = 'closed') { lose(reason, source === 'dev' ? 'dev' : 'serial'); }
  };
})();
