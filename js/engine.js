// Движок занятий, модуль проверки, журнал и озвучка.
window.RL = window.RL || {};

// ---------- озвучка ----------
RL.Voice = (function () {
  // Озвучка: готовые файлы из Higgsfield (audio/vo/*.mp3, список — js/content/voice-pack.js),
  // если файла нет — синтезатор речи браузера. Каждая реплика знает, кто говорит (для анимации).
  let muted = false, voice = null, queue = [], timer = null, cur = null, ctx = null;
  function pick() { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /ru/i.test(v.lang) && /female|светлана|irina|ирина|svetlana|dariya/i.test(v.name)) || vs.find(v => /ru/i.test(v.lang)) || null; }
  if ('speechSynthesis' in window) { pick(); speechSynthesis.onvoiceschanged = pick; }
  const speaker = who => document.dispatchEvent(new CustomEvent('rl:speaker', { detail: who }));
  const PITCH = { robik: 1.25, asya: 1.45, tim: 1.05, narrator: 0.9 };
  const norm = t => (t || '').replace(/^(Алиса|Тим):\s*/, '').toLowerCase().replace(/ё/g, 'е').replace(/[«»"“”.,!?…:;—–-]/g, ' ').replace(/\s+/g, ' ').trim();
  const pack = () => (RL.voicePack && RL.voicePack.lines) || {};
  // металлический отзвук для Робика: короткая гребёнчатая задержка (только при http/https)
  function robotize(audio) {
    if (!/^https?:/.test(location.protocol)) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(audio), dry = ctx.createGain(), wet = ctx.createGain(), d = ctx.createDelay(), fb = ctx.createGain();
      d.delayTime.value = 0.006; fb.gain.value = 0.45; dry.gain.value = 0.85; wet.gain.value = 0.4;
      src.connect(dry).connect(ctx.destination); src.connect(d); d.connect(fb).connect(d); d.connect(wet).connect(ctx.destination);
    } catch (e) {}
  }
  let held = false, heldTimer = false;   // пауза: текущая реплика стоит, очередь ждёт
  function stopCurrent() { if (cur) { cur.onended = cur.onerror = null; cur.pause(); cur = null; } clearTimeout(timer); heldTimer = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function playNext() {
    clearTimeout(timer);
    if (held) { heldTimer = true; return; }
    const part = queue.shift();
    if (!part) { speaker(null); return; }
    const who = part.who || 'robik';
    speaker(who);
    const fallback = () => { timer = setTimeout(playNext, Math.max(900, part.text.length * 62)); };
    if (muted) { fallback(); return; }
    const hit = pack()[norm(part.text)];
    if (hit) {
      const a = new Audio(hit.file); cur = a; a.volume = Math.min(1, hit.gain || 1);
      if ((hit.who || who) === 'robik' && !hit.fx) robotize(a);   // у новых записей эффект робота уже внутри
      a.onended = playNext; a.onerror = () => tts(part, fallback);
      a.play().catch(e => {
        // браузер не даёт звучать до первого касания страницы: ждём касания и играем ту же запись,
        // а не переходим на системный голос (он звучит как чужой женский голос)
        if (e && e.name === 'NotAllowedError') {
          const go = () => { ['pointerdown', 'keydown', 'touchstart'].forEach(t => removeEventListener(t, go, true)); if (cur === a && !held) a.play().catch(() => {}); };
          ['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, go, true));
        } else if (cur === a) tts(part, fallback);
      });
      return;
    }
    tts(part, fallback);
  }
  function tts(part, fallback) {
    if (!('speechSynthesis' in window) || !voice) { fallback(); return; }
    const u = new SpeechSynthesisUtterance(part.text.replace(/[«»]/g, '').replace(/^(Алиса|Тим):\s*/, ''));
    u.lang = 'ru-RU'; u.rate = 0.95; u.pitch = PITCH[part.who] || 1.15; u.voice = voice;
    u.onend = playNext; u.onerror = playNext;
    speechSynthesis.speak(u);
  }
  function show() { RL.Voice.last = RL.Voice.lastParts.map(p => p.text).join(' '); document.dispatchEvent(new CustomEvent('rl:say', { detail: RL.Voice.last })); }
  function run(parts) { stopCurrent(); held = false; queue = parts.filter(p => p.text); RL.Voice.lastParts = queue.slice(); show(); playNext(); }
  return {
    // пауза для всех: mp3 встаёт на месте, синтезатор замирает, следующая реплика ждёт
    hold() { if (held) return; held = true; if (cur) cur.pause(); if ('speechSynthesis' in window && speechSynthesis.speaking) speechSynthesis.pause(); if (timer) { clearTimeout(timer); timer = null; heldTimer = true; } },
    release() { if (!held) return; held = false; if (cur) cur.play().catch(() => {}); if ('speechSynthesis' in window) speechSynthesis.resume(); if (heldTimer) { heldTimer = false; playNext(); } },
    say(text, who = 'robik') { run([{ text, who }]); },
    sayParts(parts) { run(parts); },
    // добавить реплику в конец очереди, не перебивая говорящего
    append(text, who = 'robik') { const idle = !queue.length && !cur && !speechSynthesis.speaking; RL.Voice.lastParts.push({ text, who }); queue.push({ text, who }); show(); if (idle) playNext(); },
    repeat() { run(RL.Voice.lastParts || []); },
    get speaking() { return !!cur && !cur.paused || speechSynthesis.speaking; },
    set muted(m) { muted = m; if (m) stopCurrent(); },
    get muted() { return muted; },
    get hasVoice() { return !!voice || Object.keys(pack()).length > 0; },
    norm, last: '', lastParts: []
  };
})();

// ---------- модуль проверки ----------
RL.Check = {
  // готов ли замер: значение сдвинулось на minChange от старта и держится stableSec
  SAME_EXTRA: 5,   // (старое) сколько секунд дольше ждать, если показание почти не изменилось
  // очерёдность замера с настоящим датчиком (проверено на датчике света: дети не успевали положить кальку)
  PREP: 4,         // секунд на подготовку после слов Робика — отсчёт не идёт
  SAME_AFTER: 15,  // «одинаково» засчитываем не раньше, чем через столько секунд после подготовки
  DUP_WAIT: 20,    // показание как у уже записанного условия — ждём до столько секунд, вдруг ещё не поставили
  NUDGE: 10,       // через столько секунд без изменений Робик повторяет задание
  moved(start, wait) { return Math.abs(RL.Sensor.mean(1) - start) >= (wait.minChange || 0); },
  measureReady(start, wait) {
    // сдвиг считаем по среднему за окно, чтобы шум датчика не засчитывался как изменение
    const sec = wait.stableSec || 2;
    const moved = Math.abs(RL.Sensor.mean(sec) - start) >= (wait.minChange || 0);
    return moved && RL.Sensor.isStable(sec);
  },
  // сравнение условий: у кого больше (rule=max) или меньше (rule=min); почти равные лидеры — ничья
  compare(results, rule, tol) {
    const keys = Object.keys(results);
    if (!keys.length) return 'tie';
    const sorted = keys.slice().sort((a, b) => rule === 'min' ? results[a] - results[b] : results[b] - results[a]);
    if (sorted.length > 1 && Math.abs(results[sorted[0]] - results[sorted[1]]) <= tol) return 'tie';
    return sorted[0];
  }
};

// ---------- движок занятий ----------
RL.Engine = (function () {
  const subs = new Set();
  let L = null;          // текущее занятие
  let S = null;          // состояние
  let timers = [];
  let roundsPref = 0;    // число туров «Согрей Робика» из пульта (0 — как в контент-пакете)
  // уровень группы (v44): 1 — Исследователь (5 лет), 2 — Учёный (6 лет), 3 — Изобретатель (7 лет)
  let level = 2; try { level = +localStorage.getItem('rl.level') || 2; } catch (e) {}
  const LINES = { explain: 'Как вы думаете, почему так вышло? Расскажите мне — я запишу ваши мысли!',
    fair: 'Меняем только одно, а всё остальное не трогаем. Тогда опыт честный!',
    again: 'Проверим ещё раз? Настоящие учёные всегда повторяют опыт.',
    invent: 'А теперь придумайте свой опыт! В лаборатории можно мерить что угодно.' };
  // с уровня «Учёный» после диаграммы идёт шаг «Объясни»: версии детей записывает педагог
  function withLevel(base) {
    if (!base || level < 2) return base;
    const steps = base.steps.slice(), k = steps.findIndex(x => x.type === 'compare');
    if (k >= 0) steps.splice(k + 1, 0, { id: 'explain', type: 'explain', title: 'Объясни: почему так вышло?',
      hint: 'Дайте высказаться нескольким детям. Каждую версию запишите в пульте коротко, словами ребёнка. Не исправляйте и не подсказывайте: версия — это догадка, её можно проверить в лаборатории.' });
    return Object.assign({}, base, { steps });
  }

  function emit() { subs.forEach(fn => fn(S, L)); }
  // таймеры шагов умеют вставать на паузу и продолжать с того же места
  function arm(t, ms) { t.due = performance.now() + ms; t.id = setTimeout(() => { timers = timers.filter(x => x !== t); t.fn(); }, ms); }
  function later(ms, fn) { const t = { fn }; timers.push(t); if (S && S.paused) t.left = ms; else arm(t, ms); }
  function clearTimers() { timers.forEach(t => clearTimeout(t.id)); timers = []; }
  function freezeTimers() { const now = performance.now(); timers.forEach(t => { clearTimeout(t.id); t.left = Math.max(0, t.due - now); }); }
  function thawTimers() { timers.forEach(t => arm(t, t.left || 0)); }
  function step() { return L && L.steps[S.i]; }
  // звезда — за действие детей (догадка, замер, тур игры), один раз за каждое
  function award(key) { if (!S || S.awarded[key]) return; S.awarded[key] = true; S.stars++; }

  function fresh(lessonId) {
    return { lessonId, screen: 'map', i: -1, paused: false, votes: {}, results: {}, cond: 0, start: null,
             winner: null, game: null, reaction: null, startedAt: Date.now(), saved: false,
             stars: 0, awarded: {}, hold: 0, holdP: 0, ideas: [], prevResults: null, again: false };
  }

  function enterStep(i) {
    clearTimers();
    S.paused = !!RL.Sensor.lost; S.lostPause = !!RL.Sensor.lost;   // переход по шагам снимает паузу, кроме потери прибора
    S.i = Math.max(0, Math.min(i, L.steps.length - 1));
    const st = step();
    S.screen = st.type; S.reaction = null;
    if (st.type === 'lab') { S.condStartedAt = performance.now(); RL.Sensor.setDevice({ eyes: 'wait' }); }
    if (st.type === 'intro') { RL.Sensor.setDevice({ eyes: (st.device && st.device.eyes) || 'blue' }); RL.Voice.sayParts([{ text: st.narration, who: 'narrator' }].concat(st.lines || [], [{ text: st.say, who: 'robik' }])); }   // lines — реплики гостей сцены
    if (st.type === 'guess') { st.options.forEach(o => { if (!(o.key in S.votes)) S.votes[o.key] = 0; }); RL.Voice.sayParts([{ text: st.say, who: 'robik' }].concat(st.options.map(o => ({ text: o.say, who: o.who || 'robik' })))); }
    if (st.type === 'measure') { S.cond = 0; S.results = {}; startCondition(); }
    if ((st.type === 'explain' || st.type === 'sticker') && S.winner == null) judge();
    if (st.type === 'explain') { RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(LINES.explain); }
    if (st.type === 'compare') {
      const m = L.steps.find(x => x.type === 'measure');
      const cand = {}; m.conditions.filter(c => !c.baseline).forEach(c => { if (S.results[c.key] !== undefined) cand[c.key] = S.results[c.key]; });
      const none = !m.conditions.some(c => S.results[c.key] !== undefined);   // педагог перешёл к диаграмме, не измерив
      S.winner = none ? null : RL.Check.compare(cand, st.rule, st.tolerance);
      RL.Sensor.setDevice({ eyes: none ? 'wait' : 'happy', vibrate: none ? 0 : 1 });
      // почти одинаково с первого раза — скорее всего, что-то не успели поставить: предлагаем перемерить (второй раз ничью принимаем)
      S.tieRetry = !none && S.winner === 'tie' && !S.again;
      if (none) RL.Voice.say('Сначала измерим — потом сравним!');
      else if (S.tieRetry) RL.Voice.sayParts([{ text: st.tie, who: 'robik' }, { text: LINES.again, who: 'robik' }]);
      else RL.Voice.say(S.winner === 'tie' ? st.tie : st.win[S.winner]);
    }
    if (st.type === 'game' && st.game === 'beam') { S.game = { kind: 'beam', flashes: 0, need: st.flashes || 8, lit: false, done: false, won: 0, pos: 0 }; RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(st.say); }
    else if (st.type === 'game' && st.game === 'owl') { S.game = { kind: 'owl', pos: 0, wake: 0, wakes: 0, awake: false, done: false, zone: 'quiet', won: 0 }; RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(st.say); }
    else if (st.type === 'game' && st.game === 'kitten') { S.game = { kind: 'kitten', round: 1, rounds: st.rounds || 2, phase: 'warm', base: RL.Sensor.value, progress: 0, peak: null, coolAt: 0, secs: 0, times: [], won: 0 }; RL.Sensor.setDevice({ eyes: 'blue' }); RL.Voice.say(st.say); }
    else if (st.type === 'game' && st.game === 'drum') { S.game = { kind: 'drum', round: 1, rounds: st.patterns.length, need: st.patterns[0], phase: 'listen', beat: 0, count: 0, lit: false, quietSince: 0, tries: 0, won: 0, results: [] }; RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(st.say); later(3800, () => drumListen()); }
    else if (st.type === 'game' && st.game === 'read') { S.game = { kind: 'read', pages: 0, need: st.pages || 5, zone: 'dark', hold: 0, lastT: 0, done: false, won: 0, saidZone: '' }; RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(st.say); }
    else if (st.type === 'game' && st.game === 'rainbow') { S.game = { kind: 'rainbow', round: 1, rounds: st.rounds || 3, phase: 'wet', base: RL.Sensor.value, peak: null, progress: 0, won: 0 }; RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.say(st.say); }
    else if (st.type === 'game' && st.game === 'zone') { S.game = { kind: 'zone', round: 1, rounds: st.rounds.length, phase: 'play', hold: 0, lastT: 0, zone: 'low', won: 0, saidZone: 'ok', roundAt: performance.now() }; zoneSetup(); RL.Sensor.setDevice({ eyes: 'wait' }); RL.Voice.sayParts([{ text: st.say, who: 'robik' }, { text: st.rounds[0].say, who: st.rounds[0].who || 'robik' }]); }
    else if (st.type === 'game') { S.game = { kind: st.game === 'cloud' ? 'cloud' : 'ice', round: 1, rounds: roundsPref || st.rounds, base: RL.Sensor.value, progress: 0, between: false, won: 0 }; RL.Sensor.setDevice({ eyes: 'blue' }); RL.Voice.say(st.say); }
    if (st.type === 'sticker') { finish(); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 }); RL.Voice.sayParts([{ text: st.say, who: 'robik' }].concat(level >= 3 ? [{ text: LINES.invent, who: 'robik' }] : [])); }
    emit();
  }

  function startCondition() {
    const c = step().conditions[S.cond];
    S.start = RL.Sensor.value; S.condStartedAt = performance.now();
    S.hold = 0; S.holdP = 0; S.disturbed = false; S.same = false; S.lastTick = 0; S.readyAt = 0; S.nudged = false; S.instrDone = false;
    RL.Sensor.setDevice({ eyes: 'wait', vibrate: 1 });
    const first = S.cond === 0 ? (S.again ? (S.againSaid ? '' : LINES.again) : level >= 3 ? LINES.fair : '') : '';   // уровень 3: правило честного опыта
    RL.Voice.sayParts([{ text: first, who: 'robik' }, { text: c.say, who: 'robik' }]);
  }

  function recordCondition(v) {
    const st = step(); const c = st.conditions[S.cond];
    if (st.average) v = RL.Sensor.mean(c.wait.stableSec || 2);
    S.results[c.key] = Math.round(v * 10) / 10; S.holdP = 1; award('m:' + c.key);
    RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
    S.reaction = st.reactions.stable;
    RL.Voice.say(st.reactions.stable + ' ' + c.label + '.');
    emit();
    later(2200, () => {
      if (S.cond < st.conditions.length - 1) { S.cond++; S.reaction = null; startCondition(); emit(); }
      else enterStep(S.i + 1);
    });
  }

  // «Повтори ритм»: Шумозавр отстукивает need ударов (экран рисует каждый удар), потом очередь детей
  function drumListen() {
    const g = S && S.game; if (!g || g.kind !== 'drum') return;
    g.phase = 'listen'; g.beat = 0; g.count = 0; g.lit = false; emit();
    const st = step(), gap = st.gap || 650;
    for (let k = 1; k <= g.need; k++) later(k * gap, () => { if (S.game !== g) return; g.beat = k; emit(); });
    later((g.need + 1) * gap + 200, () => { if (S.game !== g) return; g.phase = 'clap'; g.count = 0; g.quietSince = 0; RL.Sensor.setDevice({ eyes: 'loud' }); RL.Voice.say(st.lines.turn); emit(); });
  }
  // «зона»: в каждом раунде своя полоса на шкале — числа (lo/hi) или «рядом с замером» (near: ключ, 'max', 'min')
  function zoneSetup() {
    const g = S.game, st = step(), r = st.rounds[g.round - 1], sc = st.scale || [0, 100];
    let lo = r.lo !== undefined ? r.lo : sc[0], hi = r.hi !== undefined ? r.hi : sc[1], key = r.sim || null;
    if (r.near) {
      const m = L.steps.find(x => x.type === 'measure'), sim = RL.Sensor.sim;
      const val = k => S.results[k] !== undefined ? S.results[k] : typeof sim[k] === 'number' ? sim[k] : sim[L.channel] && typeof sim[L.channel][k] === 'number' ? sim[L.channel][k] : undefined;   // без замера (демо) — значение симулятора
      key = r.near;
      if (key === 'max' || key === 'min') { const ks = m.conditions.filter(c => !c.baseline && val(c.key) !== undefined).map(c => c.key);
        ks.sort((a, b) => key === 'max' ? val(b) - val(a) : val(a) - val(b)); key = ks[0]; }
      const v = val(key), t = r.tol || st.tol || 2;
      if (v !== undefined) { lo = v - t; hi = v + t; }
    }
    g.lo = lo; g.hi = hi; g.key = key; g.hold = 0; g.lastT = 0; g.roundAt = performance.now(); g.saidZone = 'ok';
  }
  function drumJudge() {
    const g = S.game, st = step(), ok = g.count === g.need;
    g.phase = 'judge'; g.results[g.round - 1] = { need: g.need, got: g.count, ok };
    if (ok) { g.won++; award('drum' + g.round); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 }); }
    else RL.Sensor.setDevice({ eyes: 'wait' });
    const last = g.round >= g.rounds;
    if (!ok && g.tries < 1) {                      // одна попытка заново на каждый ритм
      g.tries++; RL.Voice.say(st.lines.miss); emit();
      later(3200, () => drumListen()); return;
    }
    if (last) { g.phase = 'done'; RL.Voice.sayParts([{ text: g.won ? st.lines.done : st.lines.end, who: 'robik' }, { text: st.lines.guest, who: 'shum' }]); emit(); later(5200, () => enterStep(S.i + 1)); return; }
    RL.Voice.say(ok ? st.lines.ok : st.lines.skip); emit();
    later(2800, () => { g.round++; g.need = st.patterns[g.round - 1]; g.tries = 0; RL.Voice.say(st.lines.listen); later(1800, () => drumListen()); emit(); });
  }

  // победитель по замеру (нужен «Объясни» и наклейке, если диаграмму пропустили)
  function judge() {
    const m = L.steps.find(x => x.type === 'measure'), c = L.steps.find(x => x.type === 'compare'); if (!m || !c) return;
    const cand = {}; m.conditions.filter(x => !x.baseline).forEach(x => { if (S.results[x.key] !== undefined) cand[x.key] = S.results[x.key]; });
    if (Object.keys(cand).length) S.winner = RL.Check.compare(cand, c.rule, c.tolerance);
  }
  function finish() {
    if (S.saved) return; S.saved = true;
    RL.Journal.addSticker(L.id);
    // угадала ли группа: за победителя проголосовало больше всего детей
    const top = Math.max(0, ...Object.values(S.votes));
    const guessed = S.winner && S.winner !== 'tie' && top > 0 ? S.votes[S.winner] === top : null;
    RL.Journal.add({ date: new Date().toISOString(), kind: 'lesson', lesson: L.id, title: L.title, votes: { ...S.votes },
      results: { ...S.results }, prev: S.prevResults ? { ...S.prevResults } : undefined, level, ideas: S.ideas.length ? S.ideas.slice() : undefined, unit: L.unit, stars: S.stars, winner: S.winner, guessed, gameRounds: S.game ? S.game.won : 0, wakes: S.game && S.game.wakes,
      minutes: Math.max(1, Math.round((Date.now() - S.startedAt) / 60000)) });
  }
  // лаборатория пишется в журнал при выходе, если дети что-то нашли или были в ней дольше 30 с
  function saveLab() {
    if (!L || !L.lab || !S || S.saved) return; S.saved = true;
    const lab = S.lab; if (!lab.marks.length && Date.now() - S.startedAt < 30000) return;
    RL.Journal.add({ date: new Date().toISOString(), kind: 'lab', lesson: L.id, base: L.base, title: L.title, unit: L.unit, stars: S.stars,
      marks: lab.marks.map(m => ({ label: m.label, v: m.v })), min: lab.min, max: lab.max,
      minutes: Math.max(1, Math.round((Date.now() - S.startedAt) / 60000)) });
  }
  // канал урока + значения имитации урока (sim: {ключ: число}); у каналов-«состояний» первое значение — опорное
  function useLesson(X) {
    RL.Sensor.setChannel(X.channel); if (!X.sim) return;
    const t = RL.Sensor.sim[X.channel];
    if (t && typeof t === 'object') { Object.keys(t).forEach(k => { if (k !== 'state') delete t[k]; }); Object.assign(t, X.sim); t.state = Object.keys(X.sim)[0]; }
    else Object.assign(RL.Sensor.sim, X.sim);
  }
  // лицо Робика по уровню у новых приборов: «много» не всегда «громко» (далеко — радость, кисло — морщится)
  const LEVEL_EYES = { ph: { loud: 'wait', mid: 'happy', quiet: 'blue' }, dist: { loud: 'happy', mid: 'happy', quiet: 'wait' },
                       force: { loud: 'warm', mid: 'happy', quiet: 'wait' }, pulse: { loud: 'warm', mid: 'happy', quiet: 'happy' } };
  const LAB_IDLE = 'Мерьте что хотите — я покажу! 🔬';
  const r1 = v => v === null || v === undefined ? v : Math.round(v * 10) / 10;

  // реакция на каждое измерение
  RL.Sensor.on(s => {
    if (!S || S.paused || S.i < 0) return;
    const st = step();
    // свободная лаборатория: Робик комментирует, рекорды обновляются, находки отмечают дети
    if (st.type === 'lab') {
      const lab = S.lab, now = performance.now(), el = (now - S.condStartedAt) / 1000;
      if (el > 1.5) {   // дать датчику успокоиться после смены канала
        const v = s.v, eps = { t: 0.4, ph: 0.3, force: 0.8, pulse: 4, dist: 5 }[L.channel] || 3;
        if (lab.max === null) { lab.max = lab.min = r1(v); lab.recHi = lab.recLo = v; }
        lab.max = r1(Math.max(lab.max, v)); lab.min = r1(Math.min(lab.min, v));
        if (el > 4 && now - (lab.recAt || 0) > 3000) {
          if (v > lab.recHi + eps) { lab.recHi = v; lab.rec = { kind: 'max', at: now }; lab.recAt = now; }
          else if (v < lab.recLo - eps) { lab.recLo = v; lab.rec = { kind: 'min', at: now }; lab.recAt = now; }
        }
        lab.recHi = Math.max(lab.recHi, v); lab.recLo = Math.min(lab.recLo, v);
      }
      const prev = S.reaction;
      if (st.levels) {
        const lv = s.v >= st.levels.loud ? 'loud' : s.v <= st.levels.quiet ? 'quiet' : 'mid';
        S.reaction = st.reactions[lv];
        RL.Sensor.setDevice({ eyes: (st.levelEyes || LEVEL_EYES[L.channel]) ? (st.levelEyes || LEVEL_EYES[L.channel])[lv] : lv === 'loud' ? (L.channel === 'light' ? 'bright' : 'loud') : lv === 'quiet' ? 'happy' : 'wait' });
      }
      else if (s.trend === 'rising') { S.reaction = st.reactions.rising; RL.Sensor.setDevice({ eyes: 'warm' }); }
      else if (s.trend === 'falling') { S.reaction = st.reactions.falling; RL.Sensor.setDevice({ eyes: 'blue' }); }
      else if (RL.Sensor.isStable(2)) { S.reaction = LAB_IDLE; RL.Sensor.setDevice({ eyes: 'wait' }); }
      if (el > 1.5 && prev !== S.reaction && S.reaction && S.reaction !== LAB_IDLE && !RL.Voice.speaking && now - (S.saidAt || 0) > 3500) { S.saidAt = now; RL.Voice.say(S.reaction); }
      emit(); return;
    }
    if (st.type === 'measure' && S.results[st.conditions[S.cond].key] === undefined) {
      const prev = S.reaction;
      if (st.levels) {                       // реакция по уровню (громкость)
        const lv = s.v >= st.levels.loud ? 'loud' : s.v <= st.levels.quiet ? 'quiet' : 'mid';
        S.reaction = st.reactions[lv];
        RL.Sensor.setDevice({ eyes: (st.levelEyes || LEVEL_EYES[L.channel]) ? (st.levelEyes || LEVEL_EYES[L.channel])[lv] : lv === 'loud' ? 'loud' : lv === 'quiet' ? 'happy' : 'wait' });
      }
      else if (s.trend === 'rising') { S.reaction = st.reactions.rising; RL.Sensor.setDevice({ eyes: 'warm' }); }
      else if (s.trend === 'falling') { S.reaction = st.reactions.falling; RL.Sensor.setDevice({ eyes: 'blue' }); }
      if (prev !== S.reaction && S.reaction && S.reaction !== st.reactions.stable && !RL.Voice.speaking && performance.now() - (S.saidAt || 0) > 2500) { S.saidAt = performance.now(); RL.Voice.say(S.reaction); }
      // удержание: копим время, пока показание ровное; рывок — начинаем заново.
      // Сдвинулось на minChange — хватает stableSec. Не сдвинулось, но дети что-то делали
      // (было движение) — ждём дольше и записываем как есть: «одинаково» — тоже результат.
      const now = performance.now(), dt = S.lastTick ? Math.min(0.2, (now - S.lastTick) / 1000) : 0; S.lastTick = now;
      const c = st.conditions[S.cond], w = c.wait, need = w.stableSec || 2;
      // подготовка: пока Робик говорит и ещё PREP секунд после — детям нужно время поставить преграду, отсчёт не идёт
      // отсчёт подготовки — от конца самой инструкции; реплики-реакции («Ой, как ярко!») его не продлевают
      if (!S.instrDone) { if (RL.Voice.speaking || !S.readyAt) S.readyAt = now + (c.prep || RL.Check.PREP) * 1000; else S.instrDone = true; }
      if (now < S.readyAt) { S.hold = 0; S.holdP = 0; S.disturbed = false; S.same = false; }
      else {
      const waited = (now - S.readyAt) / 1000;   // сколько ждём после подготовки
      const steady = RL.Sensor.isStable(0.8);
      if (!steady) { S.hold = 0; S.disturbed = true; } else S.hold += dt;
      const moved = RL.Check.moved(S.start, w);
      // «ещё не поставили»: показание как у уже записанного условия (например, «без всего») — не записываем, пока не пройдёт DUP_WAIT
      const tol = Math.max(w.minChange || 0, RL.Sensor.stableBand || 0) * 0.75, m1 = RL.Sensor.mean(1);
      const dup = waited < RL.Check.DUP_WAIT && tol > 0 && Object.keys(S.results).some(k => Math.abs(S.results[k] - m1) < tol);
      // «одинаково» — только после долгого ожидания: дети что-то делали, а показание так и не сдвинулось
      const sameOk = S.disturbed && waited >= Math.max(RL.Check.SAME_AFTER, c.settle || 0);
      // settle — минимальная выдержка условия: зонду в ладони, датчику влажности в пакете нужны десятки секунд
      const settled = waited >= (c.settle || 0);
      const target = !settled || dup ? 0 : moved ? need : sameOk ? need : 0;
      S.same = !moved && sameOk && steady;
      S.holdP = target ? Math.min(1, S.hold / target) : 0;
      // напомнить один раз, если ничего не происходит
      if (!S.nudged && waited > RL.Check.NUDGE && !moved && !RL.Voice.speaking) { S.nudged = true; RL.Voice.say(c.say); }
      if (target && S.hold >= target && RL.Sensor.isStable(Math.min(need, target))) recordCondition(s.v);
      }
    }
    // «Мигай, как маяк»: вспышка = свет поднялся выше high и снова упал ниже low; каждая вспышка — шаг кораблика
    if (st.type === 'game' && S.game && S.game.kind === 'beam' && !S.game.done) {
      const g = S.game;
      if (!g.lit && s.v >= st.high) { g.lit = true; RL.Sensor.setDevice({ eyes: 'bright' }); }
      else if (g.lit && s.v <= st.low) {
        g.lit = false; g.flashes++; g.pos = g.flashes / g.need; RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
        if (g.flashes >= g.need) {
          g.done = true; g.won = 1; award('beam'); RL.Voice.say('Ура, кораблик в гавани! Маяк снова светит!');
          later(4200, () => enterStep(S.i + 1));
        }
      }
    }
    if (st.type === 'game' && S.game && S.game.kind === 'owl' && !S.game.done && !S.game.awake) {
      const g = S.game;
      g.zone = s.v >= st.loud ? 'loud' : s.v <= st.quiet ? 'quiet' : 'mid';
      if (g.zone === 'quiet') { g.pos = Math.min(1, g.pos + 0.0032); g.wake = Math.max(0, g.wake - 0.01); }
      else if (g.zone === 'mid') g.wake = Math.min(1, g.wake + 0.006);
      else g.wake = Math.min(1, g.wake + 0.035);
      RL.Sensor.setDevice({ eyes: g.zone === 'loud' ? 'loud' : 'wait' });
      if (g.wake >= 1) {
        g.awake = true; g.wakes++; RL.Sensor.setDevice({ eyes: 'loud', vibrate: 1 });
        RL.Voice.sayParts([{ text: 'Уху-у… Кто это шумит? Я так сладко спал…', who: 'owlet' }, { text: 'Ой! Совёнок проснулся… Баю-бай, малыш. Давайте ещё тише!', who: 'robik' }]);
        later(3500, () => { g.awake = false; g.wake = 0; emit(); });
      }
      if (g.pos >= 1) {
        g.done = true; g.won = 1; award('owl'); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
        RL.Voice.say(g.wakes ? 'Ура, печенье! Совёнок снова сладко спит.' : 'Ура, печенье! И никто не проснулся!');
        later(3800, () => enterStep(S.i + 1));
      }
    }
    // «Грелка для котёнка»: согреть Робика ладошками, потом отпустить и смотреть, сколько он держит тепло
    if (st.type === 'game' && S.game && S.game.kind === 'kitten' && S.game.phase !== 'between' && S.game.phase !== 'done') {
      const g = S.game, now = performance.now();
      if (g.phase === 'warm') {
        g.base = Math.min(g.base, s.v);
        g.progress = Math.max(0, Math.min(1, (s.v - g.base) / st.rise));
        if (g.progress >= 1) { g.phase = 'cool'; g.peak = s.v; g.coolAt = now; g.secs = 0; RL.Sensor.setDevice({ eyes: 'warm', vibrate: 1 }); RL.Voice.say(g.round === 1 ? st.lines.warm : st.lines.warm2); }
      } else if (g.phase === 'cool') {
        g.peak = Math.max(g.peak, s.v);
        g.secs = (now - g.coolAt) / 1000;
        g.progress = Math.max(0, Math.min(1, (g.peak - s.v) / st.drop));
        if (g.progress >= 1 || g.secs >= (st.maxSec || 90)) {
          g.times.push(Math.round(g.secs)); g.won++; award('kitten' + g.round);
          RL.Sensor.setDevice({ eyes: 'blue', vibrate: 1 });
          const last = g.round >= g.rounds;
          g.phase = last ? 'done' : 'between';
          RL.Voice.say(last ? st.lines.done : st.lines.next);
          later(last ? 6000 : 5000, () => { if (last) { enterStep(S.i + 1); return; } g.round++; g.phase = 'warm'; g.base = RL.Sensor.value; g.progress = 0; RL.Sensor.setDevice({ eyes: 'blue' }); emit(); });
        }
      }
    }
    // «Повтори ритм Шумозавра»: хлопок = громкость поднялась выше loud и снова опустилась ниже quiet
    if (st.type === 'game' && S.game && S.game.kind === 'drum' && S.game.phase === 'clap') {
      const g = S.game, now = performance.now();
      const lv = s.r !== undefined ? s.r : s.v;   // хлопок короткий: смотрим на несглаженное показание
      if (!g.lit && lv >= st.loud) { g.lit = true; g.count++; g.quietSince = 0; RL.Sensor.setDevice({ eyes: 'loud' }); }
      else if (g.lit && lv <= st.quiet) { g.lit = false; RL.Sensor.setDevice({ eyes: 'wait' }); }
      if (!g.lit && g.count > 0) { if (!g.quietSince) g.quietSince = now; else if (now - g.quietSince > (st.settle || 1800)) drumJudge(); }
      if (g.count > g.need + 2) drumJudge();
    }
    // «Свет для чтения»: держать яркость в удобной полосе — страницы перелистываются
    if (st.type === 'game' && S.game && S.game.kind === 'read' && !S.game.done) {
      const g = S.game, now = performance.now(), dt = g.lastT ? Math.min(0.2, (now - g.lastT) / 1000) : 0; g.lastT = now;
      g.zone = s.v < st.lo ? 'dark' : s.v > st.hi ? 'bright' : 'ok';
      if (g.zone === 'ok') g.hold += dt; else g.hold = Math.max(0, g.hold - dt * 2);
      RL.Sensor.setDevice({ eyes: g.zone === 'bright' ? 'bright' : g.zone === 'ok' ? 'happy' : 'wait' });
      if (g.zone !== g.saidZone && g.zone !== 'ok' && !RL.Voice.speaking && now - (S.saidAt || 0) > 4000) { S.saidAt = now; RL.Voice.say(st.lines[g.zone]); }
      g.saidZone = g.zone;
      if (g.hold >= (st.pageSec || 2.5)) {
        g.hold = 0; g.pages++; award('page' + g.pages); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
        if (g.pages >= g.need) { g.done = true; g.won = 1; RL.Voice.sayParts([{ text: st.lines.done, who: 'keeper' }, { text: st.lines.robik, who: 'robik' }]); later(6500, () => enterStep(S.i + 1)); }
      }
    }
    // «Найди нужное»: показание держим в полосе раунда holdSec секунд — раунд пройден
    if (st.type === 'game' && S.game && S.game.kind === 'zone' && S.game.phase === 'play') {
      const g = S.game, now = performance.now(), dt = g.lastT ? Math.min(0.2, (now - g.lastT) / 1000) : 0; g.lastT = now;
      g.zone = s.v < g.lo ? 'low' : s.v > g.hi ? 'high' : 'ok';
      if (g.zone === 'ok') g.hold += dt; else g.hold = Math.max(0, g.hold - dt * 2);
      const hiEye = { t: 'warm', light: 'bright', sound: 'loud', rh: 'blue', dist: 'happy' }[L.channel] || 'loud';
      RL.Sensor.setDevice({ eyes: g.zone === 'ok' ? 'happy' : g.zone === 'high' ? hiEye : 'wait' });
      if (g.zone !== 'ok' && g.zone !== g.saidZone && now - g.roundAt > 6000 && !RL.Voice.speaking && now - (S.saidAt || 0) > 5000) { S.saidAt = now; RL.Voice.say(st.lines[g.zone]); }
      g.saidZone = g.zone;
      if (g.hold >= (st.holdSec || 2.5)) {
        const r = st.rounds[g.round - 1], last = g.round >= g.rounds;
        g.won++; award('zone' + g.round); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
        g.phase = last ? 'done' : 'between';
        RL.Voice.sayParts([{ text: r.ok, who: 'robik' }].concat(last ? [{ text: st.lines.done, who: 'robik' }] : []));
        later(last ? 6500 : 3600, () => { if (S.game !== g) return; if (last) { enterStep(S.i + 1); return; }
          g.round++; g.phase = 'play'; zoneSetup(); const n = st.rounds[g.round - 1]; RL.Voice.say(n.say, n.who || 'robik'); emit(); });
      }
    }
    // «Радуга после дождя»: подышать (влажность выросла на rise) — дождик; подождать, пока высохнет, — полоска радуги
    if (st.type === 'game' && S.game && S.game.kind === 'rainbow' && (S.game.phase === 'wet' || S.game.phase === 'dry')) {
      const g = S.game;
      if (g.phase === 'wet') {
        g.base = Math.min(g.base, s.v);
        g.progress = Math.max(0, Math.min(1, (s.v - g.base) / st.rise));
        if (g.progress >= 1) { g.phase = 'dry'; g.peak = s.v; g.progress = 0; RL.Sensor.setDevice({ eyes: 'wait', vibrate: 1 }); RL.Sensor.rh && RL.Sensor.rh('room'); RL.Voice.say(st.lines.rain); }
      } else {
        g.peak = Math.max(g.peak, s.v);
        const span = Math.max(1, g.peak - g.base - st.dryTol);
        g.progress = Math.max(0, Math.min(1, (g.peak - s.v) / span));
        if (g.progress >= 1) {
          g.won++; award('rainbow' + g.round); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
          const last = g.round >= g.rounds;
          g.phase = last ? 'done' : 'between';
          RL.Voice.say(last ? st.lines.done : st.lines.dry);
          later(last ? 6000 : 3800, () => { if (last) { enterStep(S.i + 1); return; } g.round++; g.phase = 'wet'; g.base = RL.Sensor.value; g.progress = 0; RL.Voice.say(st.lines.again); emit(); });
        }
      }
    }
    // «Согрей Робика» и «Вырасти облако»: один механизм — показание выросло на rise от своего минимума
    if (st.type === 'game' && S.game && (S.game.kind === 'ice' || S.game.kind === 'cloud') && !S.game.between && S.game.round <= S.game.rounds) {
      const g = S.game;
      g.base = Math.min(g.base, s.v);                       // если остывает — порог сдвигается вниз
      g.progress = Math.max(0, Math.min(1, (s.v - g.base) / st.rise));
      if (g.progress >= 1) {
        g.won++; g.between = true; award('ice' + g.round);
        RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 });
        const last = g.round >= g.rounds;
        const ln = st.lines || { done: 'Ура! Весь лёд растаял! Спасибо, мне тепло!', next: 'Ура, льдинка растаяла! Передайте меня следующему.' };
        RL.Voice.say(last ? ln.done : ln.next);
        RL.Sensor.hold(null); if (RL.Sensor.rh) RL.Sensor.rh('room');
        later(last ? 3500 : 4500, () => {
          if (last) { enterStep(S.i + 1); return; }
          g.round++; g.between = false; g.base = RL.Sensor.value; g.progress = 0;
          RL.Sensor.setDevice({ eyes: g.kind === 'cloud' ? 'warm' : 'blue' }); const w = { 2: 'второй', 3: 'третий' }[g.round]; if (w) RL.Voice.say('Тур ' + w + (g.kind === 'cloud' ? '! Дышите на меня!' : '! Грейте меня!')); emit();
        });
      }
    }
    emit();
  });

  // прибор пропал посреди урока: всё встаёт на паузу, пока педагог не переподключит его или не включит имитацию
  RL.Sensor.onDevice(d => {
    if (!S || !L) return;
    if (d.lost && !S.lostPause) { S.lostPause = true; if (!S.paused) { S.paused = true; freezeTimers(); RL.Voice.hold(); } emit(); }
    else if (!d.lost && S.lostPause) { S.lostPause = false; S.paused = false; thawTimers(); RL.Voice.release(); emit(); }
  });

  return {
    subscribe(fn) { subs.add(fn); if (S) fn(S, L); },
    get state() { return S; }, get lesson() { return L; },
    // свободная лаборатория домика: тот же датчик и реплики, что в уроке, но без сценария
    startLab(lessonId, name) {
      saveLab(); clearTimers();
      const base = RL.content[lessonId], m = base.steps.find(x => x.type === 'measure');
      L = { id: 'lab-' + base.house, lab: true, base: lessonId, house: base.house, channel: base.channel, unit: base.unit,
            title: 'Лаборатория · ' + (name || base.title), minutes: 10, age: base.age, conditions: m.conditions,
            steps: [{ type: 'lab', title: 'Свободные опыты', reactions: m.reactions, levels: m.levels, levelEyes: m.levelEyes,
              hint: 'Дети мерят что угодно: ладонь, окно, батарею, свои предметы. Нажмите «Запомнить», когда показание встало, — находка попадёт в ряд, и их можно сравнить. Неожиданное значение — тоже результат.' }] };
      S = fresh(L.id); S.lab = { min: null, max: null, marks: [], count: 0, rec: null }; useLesson(RL.content[lessonId] || L);
      enterStep(0);
    },
    // запомнить текущее показание как находку (не больше 8 на экране)
    pin(label) {
      if (!S || !S.lab || S.paused) return;
      const lab = S.lab; lab.count++;
      lab.marks.push({ n: lab.count, label: (label || '').trim() || 'Находка ' + lab.count, v: r1(RL.Sensor.mean(1)) });
      if (lab.marks.length > 8) lab.marks.shift();
      if (lab.count <= 5) award('pin' + lab.count);
      RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 }); emit();
    },
    unpin(i) { if (S && S.lab) { S.lab.marks.splice(i, 1); emit(); } },
    resetRecords() { if (S && S.lab) { const v = RL.Sensor.value; Object.assign(S.lab, { min: r1(v), max: r1(v), recHi: v, recLo: v, rec: null }); emit(); } },
    showMap() { saveLab(); clearTimers(); S = S || fresh(null); S.screen = 'map'; S.i = -1; L = null; RL.Voice.say('Это Городок Почему. Здесь в каждом доме живёт своя загадка. Куда пойдём сегодня?', 'narrator'); emit(); },
    // игры с наклоном (js/tilt.js): id — maze | globe | quiet, без id — выбор игры
    arcade(id, level) { saveLab(); clearTimers(); S = S || fresh(null); S.screen = 'arcade'; S.arcade = id || null; S.arcLevel = level || 0; S.arcN = (S.arcN || 0) + 1; S.i = -1; L = null;
      if (!id) RL.Voice.say('Игры с Робиком! Выбирай: лабиринт, снежный шар, тихоня, светлячок или птичка.'); emit(); },
    // сначала новое состояние, потом канал датчика: смена канала перерисовывает экран — со старым состоянием он падал (v51)
    start(lessonId) { saveLab(); clearTimers(); L = withLevel(RL.content[lessonId]); S = fresh(lessonId); useLesson(L); enterStep(0); },
    next() { if (!L) return; if (S.i < L.steps.length - 1) enterStep(S.i + 1); },
    back() { if (!L) return; enterStep(S.i - 1); },
    go(i) { if (!L) return; enterStep(i); },
    repeat() { if (!L) return; enterStep(S.i); },
    pause(p) {
      if (!S || !L) return; const want = p === undefined ? !S.paused : !!p; if (want === S.paused) return;
      if (!want && RL.Sensor.lost) return;   // пока прибор потерян, продолжить нельзя: переподключить или включить имитацию
      S.paused = want;
      if (want) { freezeTimers(); RL.Voice.hold(); } else { thawTimers(); RL.Voice.release(); }
      emit();
    },
    get level() { return level; },
    setLevel(n) {
      level = Math.max(1, Math.min(3, n | 0)); try { localStorage.setItem('rl.level', level); } catch (e) {}
      if (L && !L.lab && S) { const cur = L.steps[S.i] && L.steps[S.i].type; L = withLevel(RL.content[L.id]);
        const j = L.steps.findIndex(x => x.type === cur); if (j >= 0) S.i = j; else enterStep(Math.min(S.i, L.steps.length - 1)); }
      emit();
    },
    // версия ребёнка на шаге «Объясни» (пишет педагог)
    addIdea(t) { t = (t || '').trim(); if (!S || !t) return; S.ideas.push(t.slice(0, 80)); if (S.ideas.length <= 4) award('idea' + S.ideas.length); RL.Sensor.setDevice({ eyes: 'happy', vibrate: 1 }); emit(); },
    dropIdea(i) { if (S) { S.ideas.splice(i, 1); emit(); } },
    // второй замер: прежние результаты остаются на диаграмме пунктиром
    remeasure() { if (!L || L.lab) return; const k = L.steps.findIndex(x => x.type === 'measure'); if (k < 0) return; S.prevResults = { ...S.results }; S.again = true; S.againSaid = !!S.tieRetry; S.tieRetry = false; S.winner = null; enterStep(k); },
    vote(key, d) { if (!S || !(key in S.votes)) return; S.votes[key] = Math.max(0, S.votes[key] + d); if (d > 0) award('guess'); emit(); },
    fix() { const st = step(); if (st && st.type === 'measure' && S.results[st.conditions[S.cond].key] === undefined) recordCondition(RL.Sensor.value); },
    sayAgain() { RL.Voice.repeat(); },
    // число туров игры: педагог ставит по числу детей, которые будут греть Робика
    get rounds() { const st = L && L.steps.find(x => x.game === 'warm-robik' || x.game === 'cloud'); return roundsPref || (st ? st.rounds : 3); },
    setRounds(n) { roundsPref = Math.max(1, Math.min(12, n)); if (S && S.game && (S.game.kind === 'ice' || S.game.kind === 'cloud')) S.game.rounds = Math.max(roundsPref, S.game.won + (S.game.between ? 0 : 1)); emit(); },
    // пропустить рассказчика: сразу реплика Робика
    skipNarration() { const st = L && step(); if (st && st.type === 'intro') RL.Voice.say(st.say); },
    // демо-переход сразу к шагу (для показа и проверки вёрстки): ?demo=3
    demo(lessonId, i) {
      L = withLevel(RL.content[lessonId]); S = fresh(lessonId); useLesson(L);
      const g = L.steps.find(x => x.type === 'guess'); g.options.forEach((o, k) => S.votes[o.key] = [5, 3, 2][k] || 1);
      const simT = RL.Sensor.sim[L.channel], mc = L.steps.find(x => x.type === 'measure');
      S.results = simT && !['sound', 'light', 'rh'].includes(L.channel) ? Object.fromEntries(mc.conditions.map(c => [c.key, simT[c.key] ?? 0])) : L.channel === 'sound' ? { open: 74, scarf: 52.4, bubble: 58.1, paper: 64.8 } : L.channel === 'light' ? { open: 92, glass: 67.6, paper: 41.2, card: 5.8 } : L.channel === 'rh' ? { air: 41, towel: 44.2, sponge: 71.5, breath: 86.3 } : { hand: 33.9, water: 22.1 };
      award('guess'); if (i > 2) Object.keys(S.results).forEach(k => award('m:' + k));
      enterStep(i); }
  };
})();
