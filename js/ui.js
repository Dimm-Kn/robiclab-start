// Интерфейсы: детский экран (живой мир с актёрами) и пульт педагога.
window.RL = window.RL || {};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const stage = $('#stage'), panel = $('#panel'), app = $('#app');
  const E = RL.Engine, Snr = RL.Sensor, Sfx = RL.Sfx, W = RL.World;
  let device = { eyes: 'neutral' };
  let subsOn = false;      // субтитры на экране детей выключены: фразу педагог видит в пульте
  let autopilot = true;
  let simOpen = false;   // блок имитации в пульте свёрнут, пока педагог его не откроет    // симулятор сам повторяет действия детей
  // Режим экрана. «Экран группы» (ТВ): дети экран не трогают, шаги и голоса ведёт педагог из пульта.
  // «Доска» (интерактивная доска или планшет): карточки нажимаются, «Дальше» — долгим нажатием.
  const qs = new URLSearchParams(location.search);
  let board = qs.has('board') ? true : qs.has('group') ? false : (() => { try { return localStorage.getItem('rl.mode') === 'board'; } catch (e) { return false; } })();
  function setBoard(v) { board = v; try { localStorage.setItem('rl.mode', v ? 'board' : 'group'); } catch (e) {} stageKey = ''; renderStage(E.state || { screen: 'map' }, E.lesson); refreshPanel(); }
  let shownStars = 0;      // сколько звёзд уже показано на экране (новые прилетают с анимацией)

  // ---------- Городок Почему: дома-темы ----------
  const HOUSES = [
    { id: 'heat',   name: 'Дом тепла',      icon: '🔥', topic: 'Тепло и холод',      lesson: 'heat-1', box: [5.5, 48, 21, 28] },
    { id: 'light',  name: 'Маяк света',     icon: '💡', topic: 'Свет и тень',         lesson: 'light-1', box: [11.9, 5.3, 12, 30.6] },
    { id: 'sound',  name: 'Башня звуков',   icon: '🔔', topic: 'Тихо и громко',       lesson: 'sound-1', box: [55.8, 1.3, 15, 31] },
    { id: 'force',  name: 'Зал силы',       icon: '💪', topic: 'Сила',                box: [76.6, 5.3, 19.4, 23.3] },
    { id: 'move',   name: 'Площадка',       icon: '🛝', topic: 'Движение',            box: [71.4, 32, 26, 22.6] },
    { id: 'body',   name: 'Дом здоровья',   icon: '❤️', topic: 'Моё тело',            box: [31.6, 63.8, 21.2, 25.3] },
    { id: 'acid',   name: 'Теплица',        icon: '🍋', topic: 'Кислое и щелочное',   box: [69.2, 55.9, 23.4, 25.3] },
    { id: 'weather',name: 'Метеостанция',   icon: '⛅', topic: 'Погода',              lesson: 'weather-1', box: [29.8, 1.3, 15, 18.6] }
  ];
  const HERO = { asya: 'img/asya_full.webp', tim: 'img/tim_full.webp' };
  const ROBIK = { cold: 'img/robik_cold.webp', wait: 'img/robik_think.webp', neutral: 'img/robik_think.webp', warm: 'img/robik_warm.webp',
                  happy: 'img/robik_happy.webp', loud: 'img/robik_ears.webp', shh: 'img/robik_sneak.webp', bright: 'img/robik_happy.webp' };
  const STEP_ICON = { intro: '🎬', guess: '🤔', measure: '📏', compare: '🏆', explain: '🧠', game: '🎮', sticker: '📒', lab: '🔬' };
  // уроки домика берутся из контент-пакетов (house), по порядку номеров
  HOUSES.forEach(x => { x.lessons = Object.values(RL.content).filter(l => l.house === x.id).map(l => l.id).sort(); x.lesson = x.lessons[0]; });
  // домик дня: ближайший непроведённый урок из «Программы на год» (program.html), иначе первый домик с непройденными уроками
  function todayHouse() {
    const done = doneLessons(); let dates = {}; try { dates = JSON.parse(localStorage.getItem('rl.plan.dates') || '{}') || {}; } catch (e) {}
    const next = Object.keys(dates).filter(id => RL.content[id] && !done.has(id)).sort((a, b) => dates[a].localeCompare(dates[b]))[0];
    if (next) return RL.content[next].house;
    const h = HOUSES.find(x => x.lessons.length && x.lessons.some(id => !done.has(id))); return h ? h.id : null;
  }
  const houseOf = lessonId => HOUSES.find(h => h.lessons.includes(lessonId));
  const houseName = lessonId => { const x = houseOf(lessonId); return x ? x.name : ''; };
  const doneLessons = () => new Set(RL.Journal.list().filter(e => e.kind !== 'lab').map(e => e.lesson));
  // меню домика на экране детей: уроки и лаборатория
  function houseMenu(x) {
    const old = $('#hmenu'); if (old) old.remove();
    const done = doneLessons();
    const m = document.createElement('div'); m.className = 'hmenu'; m.id = 'hmenu';
    const stamp = l => l.sticker && l.sticker.img ? `<img src="${l.sticker.img}" alt="">` : `<span>${(l.sticker && l.sticker.icon) || '⭐'}</span>`;
    // табличка домика: деревянная доска, внутри карточки-картинки уроков и лаборатории
    m.innerHTML = `<div class="hbox wood"><div class="ht plank">${x.name}</div><i class="nail n1"></i><i class="nail n2"></i><i class="nail n3"></i><i class="nail n4"></i><div class="hcards">
      ${x.lessons.map((id, k) => { const l = RL.content[id], ok = done.has(id);
        return `<button class="hcard ${ok ? 'done' : ''}" data-start="${id}"><span class="hpic" style="background-image:url(img/thumb/${id}.webp)"><span class="hn">${k + 1}</span>${ok ? `<span class="hd">${stamp(l)}</span>` : ''}</span>
          <span class="hl">${l.title}</span><span class="hs">${ok ? '✔ Пройдено · ещё раз' : '▶ Начать · ' + l.minutes + ' мин'}</span></button>`; }).join('')}
      <button class="hcard lab" data-lab="${x.lesson}"><span class="hpic" style="background-image:url(img/thumb/lab-${x.id}.webp)"><span class="hn">🔬</span></span>
        <span class="hl">Лаборатория</span><span class="hs">Мерим что хотим</span></button>
      </div><button class="gbtn hx" id="hclose" aria-label="Закрыть">✕</button></div>`;
    stage.appendChild(m);
  }
  // новые приборы (v27): шкала, цвета, слова для детей. Старые каналы (t, sound, light, rh) — прежним кодом ниже.
  const CV = {
    pulse: { name: 'пульс', what: 'пульс', lo: 50, hi: 170, grid: [70, 100, 130, 160], col: '255,110,140', line: '#ff8aa5', badge: '❤️', unit: 'уд/мин', d: 0,
             lvl: [[125, '💓'], [100, '❤️'], [0, '😌']], up: '💓 выше — чаще', down: '😌 ниже — спокойнее', where: 'где сердце стучит чаще или реже', hiMood: 'warm',
             cal: 'Посчитайте пульс вручную за минуту (или по фитнес-браслету) и впишите его. Вторая точка — после приседаний.' },
    force: { name: 'сила', what: 'силу', lo: 0, hi: 30, grid: [5, 10, 20], col: '255,170,70', line: '#ffb85c', badge: '💪', unit: 'Н', d: 1,
             lvl: [[12, '🏋️'], [4, '💪'], [-1, '🪶']], up: '🏋️ выше — тянет сильнее', down: '🪶 ниже — слабее', where: 'где тянет сильнее', hiMood: 'loud',
             cal: 'Точка «ноль»: на крючке ничего нет — впишите 0. Вторая точка — подвесьте пакет воды 1 литр, это около 10.' },
    dist:  { name: 'расстояние', what: 'расстояние', lo: 0, hi: 300, grid: [50, 100, 200], col: '120,220,150', line: '#7fe0a0', badge: '📏', unit: 'см', d: 0,
             lvl: [[150, '🏁'], [60, '🚗'], [-1, '🤏']], up: '🏁 выше — дальше', down: '🤏 ниже — ближе', where: 'где дальше или ближе', hiMood: 'happy',
             cal: 'Поставьте коробку ровно в метре от Робика (по рулетке) и впишите 100. Вторая точка — на двух метрах, 200.' },
    ph:    { name: 'кислинка', what: 'кислинку', lo: 0, hi: 14, grid: [4, 7, 10], col: '200,140,255', line: '#c99cff', badge: '🍋', unit: 'pH', d: 1,
             lvl: [[8.5, '🧼'], [5.5, '💧'], [-1, '😖']], up: '🧼 выше — мыльнее', down: '😖 ниже — кислее', where: 'где кислее, а где мыльнее', hiMood: 'loud',
             cal: 'Опустите зонд в буферный раствор pH 7 и впишите 7. Вторая точка — раствор pH 4.' }
  };
  const num = (v, ch) => CV[ch] && CV[ch].d ? v.toFixed(1).replace('.', ',') : Math.round(v);
  const simSet = (ch, k) => CV[ch] ? Snr.state(ch, k) : ch === 'rh' ? Snr.rh(k) : ch === 'light' ? Snr.light(k) : ch === 'sound' ? Snr.sound(k) : Snr.hold(k);
  const fmtV = (v, L) => v === null || v === undefined ? '—' : num(v, L && L.channel) + (L && L.channel === 't' ? '°' : '');
  // прибор на экране детей: термометр для тепла, столбик-индикатор для звука, света и влажности
  function gauge(L, meter) {
    const lit = L.channel === 'light', wet = L.channel === 'rh', cv = CV[L.channel];
    if (cv) return `<div class="vu x ch-${L.channel}"><div class="vu-bars" id="vubars">${Array.from({ length: 14 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div><div class="vu-val"><b id="tval"></b><small>${cv.badge} ${cv.unit}</small></div></div>`;
    return meter
      ? `<div class="vu ${lit ? 'lux' : wet ? 'wet' : ''}"><div class="vu-bars" id="vubars">${Array.from({ length: 14 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div><div class="vu-val"><b id="tval"></b><small>${lit ? '☀️' : wet ? '💧 %' : 'дБ'}</small></div></div>`
      : `<div class="thermo"><div class="tube"><div class="fill" id="tfill"></div><div class="shine"></div>
          ${[20, 25, 30, 35].map(t => `<i class="tick" style="bottom:${(t - 15) / 25 * 100}%"></i>`).join('')}</div>
          <div class="bulb" id="tbulb"></div><div class="tval" id="tval"></div></div>`;
  }
  // декорации каждого занятия: фоны, точки на фонах (в % сцены), окружение
  const SCENES = {
    'heat-1': {
      intro:   { bg: 'img/bg_snow.jpg', robik: [52, 79], mood: 'cold', emit: [{ type: 'snow', rate: 22 }] },
      guess:   { bg: 'img/bg_guess.jpg', heroes: { asya: [17, 75], tim: [83, 75] }, robik: [50, 86],
                 emit: [{ type: 'embers', x: 50, y: 63, w: 5, rate: 9 }, { type: 'dust', x0: 2, x1: 18, y0: 20, y1: 55, rate: 3 }] },
      measure: { bg: 'img/bg_measure.jpg', robik: [47, 72], target: [77, 70], targetSize: 13 },
      game:    { bg: 'img/bg_snow.jpg', robik: [52, 79], emit: [{ type: 'snow', rate: 18 }] }
    },
    'sound-1': {
      intro:   { bg: 'img/bg_owl_room.jpg', robik: [50, 88], mood: 'shh', owls: true, night: true,
                 emit: [{ type: 'zzz', x: 18, y: 30, rate: 0.6 }, { type: 'zzz', x: 86, y: 12, rate: 0.5 }, { type: 'fireflies', x0: 42, x1: 66, y0: 8, y1: 40, rate: 1 }] },
      guess:   { bg: 'img/bg_tower.jpg', heroes: { asya: [17.4, 80], tim: [82.6, 80] }, robik: [50, 88],
                 emit: [{ type: 'dust', x0: 14, x1: 26, y0: 30, y1: 60, rate: 2 }, { type: 'dust', x0: 74, x1: 86, y0: 30, y1: 60, rate: 2 }] },
      measure: { bg: 'img/bg_sound_lab.jpg', robik: [47, 63], source: [77.3, 47], meter: true,
                 emit: [{ type: 'rings', x: 77.3, y: 47, level: () => Math.max(0, Math.min(1, (Snr.value - 40) / 40)) }] },
      game:    { bg: 'img/bg_owl_room.jpg', owls: true, night: true,
                 emit: [{ type: 'zzz', x: 18, y: 30, rate: 0.6 }, { type: 'zzz', x: 86, y: 12, rate: 0.5 }, { type: 'fireflies', x0: 42, x1: 66, y0: 8, y1: 40, rate: 1 }] }
    }
  };
  SCENES['light-1'] = {
    intro:   { bg: 'img/bg_sea_night.jpg', robik: [52, 86], mood: 'wait', night: true, fog: true,
               emit: [{ type: 'dust', x0: 0, x1: 100, y0: 15, y1: 75, rate: 4, color: '210,225,255' }] },
    guess:   { bg: 'img/bg_lighthouse_room.jpg', heroes: { asya: [14, 70], tim: [81, 70] }, robik: [50, 90],
               emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,240,200' }] },
    measure: { bg: 'img/bg_light_lab.jpg', robik: [36, 72], source: [58.5, 28], blocker: [49, 41], meter: true, beam: true, condsRight: true },
    game:    { bg: 'img/bg_harbor.jpg', night: true, lamp: [6.4, 17], boatY: 64 }
  };
  SCENES['weather-1'] = {
    intro:   { bg: 'img/bg_meteo_hill.jpg', robik: [52, 86], mood: 'warm',
               emit: [{ type: 'dust', x0: 20, x1: 90, y0: 20, y1: 70, rate: 3, color: '255,250,210' }] },
    guess:   { bg: 'img/bg_meteo_room.jpg', heroes: { asya: [12.5, 72], tim: [87, 72] }, robik: [50, 90],
               emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] },
    measure: { bg: 'img/bg_meteo_lab.jpg', robik: [30, 74], meter: true, condsRight: true },
    game:    { bg: 'img/bg_garden.jpg', robik: [9, 95], cloud: [50, 36], bed: [21, 72], bedY: 79 }
  };
  // вторые уроки: те же места домика, своё вступление
  SCENES['heat-2'] = Object.assign({}, SCENES['heat-1'], {
    intro: { bg: 'img/bg_heat2_room.jpg', robik: [50, 82], mood: 'wait', emit: [{ type: 'dust', x0: 4, x1: 40, y0: 10, y1: 60, rate: 4 }] } });
  SCENES['sound-2'] = Object.assign({}, SCENES['sound-1'], {
    intro: { bg: 'img/bg_sound2_stage.jpg', robik: [42, 84], mood: 'wait', guests: [{ who: 'shum', img: 'img/shumozavr.webp', x: 72, y: 91, h: 30, anim: 'bouncy', enter: 'right' }], emit: [{ type: 'dust', x0: 14, x1: 86, y0: 10, y1: 55, rate: 3 }] } });
  SCENES['light-2'] = Object.assign({}, SCENES['light-1'], {
    intro: { bg: 'img/bg_light2_reading.jpg', robik: [44, 88], mood: 'wait', guests: [{ who: 'keeper', img: 'img/keeper.webp', x: 74, y: 94, h: 40, anim: 'gentle', enter: 'right' }], emit: [{ type: 'dust', x0: 8, x1: 40, y0: 10, y1: 60, rate: 3, color: '255,240,200' }] },
    measure: { bg: 'img/bg_light_lab.jpg', robik: [36, 72], meter: true, condsRight: true } });
  SCENES['weather-2'] = Object.assign({}, SCENES['weather-1'], {
    intro: { bg: 'img/bg_weather2_kitchen.jpg', robik: [50, 88], mood: 'warm', emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] } });
  // третьи уроки
  SCENES['heat-3'] = Object.assign({}, SCENES['heat-1'], {
    intro: { bg: 'img/bg_heat3_tea.jpg', robik: [50, 84], mood: 'wait', emit: [{ type: 'dust', x0: 30, x1: 70, y0: 5, y1: 30, rate: 3 }] }, game: { emit: [] } });
  SCENES['heat-3'].measure = Object.assign({}, SCENES['heat-1'].measure, { item: [64, 82, 13] });
  SCENES['light-3'] = Object.assign({}, SCENES['light-1'], { game: { emit: [] }, measure: Object.assign({}, SCENES['light-1'].measure, { bg: 'img/bg_light3_lab.jpg' }),
    intro: { bg: 'img/bg_light3_glass.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 30, x1: 80, y0: 5, y1: 45, rate: 3, color: '255,240,200' }] } });
  SCENES['sound-3'] = Object.assign({}, SCENES['sound-1'], { intro: Object.assign({}, SCENES['sound-2'].intro, { bg: 'img/bg_sound3_path.jpg', robik: [38, 88], emit: [] }), measure: Object.assign({}, SCENES['sound-1'].measure, { bg: 'img/bg_sound3_lab.jpg', item: [60, 86, 14] }), game: { emit: [{ type: 'dust', x0: 14, x1: 86, y0: 10, y1: 55, rate: 2 }] } });
  SCENES['weather-3'] = Object.assign({}, SCENES['weather-1'], { game: { emit: [] },
    intro: { bg: 'img/bg_weather3_plant.jpg', robik: [50, 88], mood: 'warm', emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 50, rate: 3, color: '255,250,220' }] },
    measure: Object.assign({}, SCENES['weather-1'].measure, { bg: 'img/bg_weather3_lab.jpg' }) });
  // v27: новые домики — у каждого своя комната догадок, стол замера и вступления уроков
  SCENES['body-1'] = { guess: { bg: 'img/bg_body_room.jpg', heroes: { asya: [13, 74], tim: [87, 74] }, robik: [50, 90], emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] },
    measure: { bg: 'img/bg_body_lab.jpg', robik: [30, 74], meter: true, condsRight: true, item: [63, 80, 17] }, game: { emit: [] } };
  SCENES['body-1'] = Object.assign({}, Object.assign({}, SCENES['body-1']), { intro: { bg: 'img/bg_body1_heart.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['body-2'] = Object.assign({}, SCENES['body-1'], { intro: { bg: 'img/bg_body2_winter.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['body-3'] = Object.assign({}, SCENES['body-1'], { intro: { bg: 'img/bg_body3_music.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['force-1'] = { guess: { bg: 'img/bg_force_room.jpg', heroes: { asya: [13, 74], tim: [87, 74] }, robik: [50, 90], emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] },
    measure: { bg: 'img/bg_force_lab.jpg', robik: [30, 74], meter: true, condsRight: true, item: [63, 80, 17] }, game: { emit: [] } };
  SCENES['force-1'] = Object.assign({}, Object.assign({}, SCENES['force-1']), { intro: { bg: 'img/bg_force1_backpack.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['force-2'] = Object.assign({}, SCENES['force-1'], { intro: { bg: 'img/bg_force2_bands.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['force-3'] = Object.assign({}, SCENES['force-1'], { intro: { bg: 'img/bg_force3_sled.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['move-1'] = { guess: { bg: 'img/bg_move_room.jpg', heroes: { asya: [13, 74], tim: [87, 74] }, robik: [50, 90], emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] },
    measure: { bg: 'img/bg_move_lab.jpg', robik: [30, 74], meter: true, condsRight: true, item: [63, 80, 17] }, game: { emit: [] } };
  SCENES['move-1'] = Object.assign({}, Object.assign({}, SCENES['move-1']), { intro: { bg: 'img/bg_move1_ramp.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['move-2'] = Object.assign({}, SCENES['move-1'], { intro: { bg: 'img/bg_move2_swamp.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['move-3'] = Object.assign({}, SCENES['move-1'], { intro: { bg: 'img/bg_move3_paths.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['acid-1'] = { guess: { bg: 'img/bg_acid_room.jpg', heroes: { asya: [13, 74], tim: [87, 74] }, robik: [50, 90], emit: [{ type: 'dust', x0: 30, x1: 70, y0: 10, y1: 60, rate: 3, color: '255,250,220' }] },
    measure: { bg: 'img/bg_acid_lab.jpg', robik: [30, 74], meter: true, condsRight: true, item: [63, 80, 17] }, game: { emit: [] } };
  SCENES['acid-1'] = Object.assign({}, Object.assign({}, SCENES['acid-1']), { intro: { bg: 'img/bg_acid1_lemon.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['acid-2'] = Object.assign({}, SCENES['acid-1'], { intro: { bg: 'img/bg_acid2_tea.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['acid-3'] = Object.assign({}, SCENES['acid-1'], { intro: { bg: 'img/bg_acid3_milk.jpg', robik: [50, 86], mood: 'wait', emit: [{ type: 'dust', x0: 20, x1: 80, y0: 10, y1: 55, rate: 3, color: '255,250,220' }] } });
  SCENES['force-1'].measure = Object.assign({}, SCENES['force-1'].measure, { item: [65, 45, 17] });   // мешочек висит на крючке под балкой
  SCENES['force-3'].measure = Object.assign({}, SCENES['force-1'].measure, { item: [62, 82, 14] });
  SCENES['move-1'].measure = Object.assign({}, SCENES['move-1'].measure, { item: [60, 82, 13] });
  SCENES['body-2'].measure = Object.assign({}, SCENES['body-1'].measure, { meter: false });   // ладошки — градусник, как в доме тепла
  // игры вторых уроков — свои сцены (не снег и не облако из первых уроков)
  SCENES['heat-2'].game = { emit: [{ type: 'zzz', x: 70, y: 58, rate: 0 }] };
  SCENES['sound-2'].game = { emit: [{ type: 'dust', x0: 14, x1: 86, y0: 10, y1: 55, rate: 2 }] };
  SCENES['light-2'].game = { emit: [] };
  SCENES['weather-2'].game = { emit: [] };
  // ячейки альбома на фоне bg_sticker (центр круга, % сцены)
  const SLOTS = [[19.9, 27.2], [30.5, 27.2], [41.1, 27.2], [19.9, 46.4], [30.5, 46.4], [41.1, 46.4], [19.9, 65.6], [30.5, 65.6], [41.1, 65.6]];
  const moodOf = eyes => ({ blue: 'cold', warm: 'warm', happy: 'happy', wait: 'wait', loud: 'loud', bright: 'bright' }[eyes] || 'neutral');
  // спрайты из Codex (img/codex): подставляются, только если файл есть
  const CODEX = {}; ['owlet_half', 'owlet_awake', 'howto_cup', 'howto_probe', 'howto_spot', 'howto_pass', 'why_hand', 'why_soft', 'kitten_sleep', 'kitten_awake', 'cup_bare', 'cup_foil', 'cup_scarf', 'alarm_bell', 'bag_plant', 'bag_empty', 'film_yellow', 'film_red', 'film_blue', 'sprout_0', 'sprout_1', 'sprout_2', 'sprout_3', 'crate', 'frog', 'heart', 'flask', 'pouch_empty', 'pouch_car', 'pouch_apple', 'pouch_book', 'box_still', 'box_tray', 'box_table', 'box_carpet', 'toy_car', 'ramp_low', 'ramp_mid', 'ramp_high', 'cup_water', 'cup_lemon', 'cup_soap', 'cup_apple', 'cup_tea', 'cup_tea_lemon', 'cup_tea_soda', 'cup_tea_sugar', 'cup_milk', 'cup_kefir', 'cup_yogurt', 'cup_ryazhenka'].forEach(n => { const i = new Image(); i.onload = () => { CODEX['img/codex/' + n + '.webp'] = true; stageKey = ''; /* перерисовать экран с новой картинкой */ }; i.src = 'img/codex/' + n + '.webp'; });
  const has = src => !!(src && CODEX[src]);
  // карта без нарисованных героев (Codex): тогда по ней гуляют живые Алиса, Тим и Робик
  let mapEmpty = false; { const i = new Image(); i.onload = () => { mapEmpty = true; if (E.state && E.state.screen === 'map') { stageKey = ''; renderStage(E.state, E.lesson); } }; i.src = 'img/map_empty.jpg?v=36'; }
  // точки прогулки, % сцены: площадь в центре и выходы на дорожки к домикам
  const PLAZA = [[40, 56], [44, 58.5], [49, 59], [54, 58], [58, 56], [47, 54], [52, 54.5]];
  const TRAILS = [[33, 61], [30, 47], [64, 52], [63, 41], [49, 40], [31, 68], [60, 66]];
  const mapPersp = y => Math.max(0.62, Math.min(1.08, 0.62 + (y - 38) / 22 * 0.4));
  let mapTimer = null;
  function mapLife() {
    clearInterval(mapTimer);
    const heroes = ['asya', 'tim'].map(n => W.actor(n)).filter(Boolean), rob = W.actor('robik');
    [...heroes, rob].forEach(a => { if (a) a.persp = mapPersp; });
    // точка подальше от другого героя (его цели или места), чтобы ребята не сливались в одного
    const other = a => heroes.find(h => h !== a);
    const spot = (a, list) => { const o = other(a), ox = o ? (o.wx !== undefined ? o.wx : o.x) : -99; let p;
      for (let k = 0; k < 8; k++) { p = list[Math.floor(Math.random() * list.length)]; if (Math.abs(p[0] - ox) > 8) break; } return p; };
    const pick = (a) => { const far = Math.random() < 0.3, p = spot(a, far ? TRAILS : PLAZA);
      a.walkTo(p[0] + (Math.random() - 0.5) * 2, 9 + Math.random() * 3, p[1]); a.away = far; };
    mapTimer = setInterval(() => {
      const S = E.state; if (!S || S.screen !== 'map') { clearInterval(mapTimer); return; }
      heroes.forEach(a => {
        if (a.wx !== undefined) return;                       // ещё идёт
        if (a.away) { const p = spot(a, PLAZA); a.walkTo(p[0], 10, p[1]); a.away = false; return; }
        const o = other(a); if (o && o.wx === undefined && Math.abs(o.x - a.x) < 6 && Math.abs(o.y - a.y) < 5) { pick(a); return; }   // стоят вплотную — разойтись   // сходил к домику — вернулся
        const r = Math.random();
        if (r < 0.22) pick(a); else if (r < 0.3) a.gesture('wave', 1.6); else if (r < 0.34) { a.hop(0.7); a.gesture('cheer', 1.2); }
        else if (r < 0.37) a.gesture('point', 2, { side: a.x < 50 ? 'R' : 'L' });
      });
      // Робик летает за тем, кто ушёл дальше всех от центра, иначе — между ребятами
      // Робик летает рядом с ребятами, но не за ними: сбоку от пары и чуть ближе к зрителю
      if (rob && heroes.length) { const lead = heroes.find(a => a.away);
        const xs = heroes.map(a => a.x), my = Math.max(...heroes.map(a => a.y));
        let tx, ty;
        if (lead) { tx = lead.x + (lead.x < 49 ? 6 : -6); ty = lead.y + 1.5; }
        else { const lo = Math.min(...xs), hi = Math.max(...xs); tx = hi - lo > 14 ? (lo + hi) / 2 : (Math.abs(lo - 6 - 49) < Math.abs(hi + 6 - 49) ? lo - 6 : hi + 6); ty = my + 1.5; }
        rob.goto(Math.max(30, Math.min(68, tx)), ty); }
    }, 700);
  }
  const howto = (src, cls = '') => has(src) ? `<div class="howto ${cls}"><img src="${src}" alt=""></div>` : '';
  Object.values(ROBIK).concat(Object.values(HERO), ['img/owlet.webp', 'img/owl_parents.webp', 'img/bg_snow.jpg']).forEach(src => { const i = new Image(); i.src = src; });

  // ---------- кусочки разметки ----------
  // настроение Робика по его прежней картинке (для скелетного Робика картинка не нужна)
  const MOOD_OF = { 'img/robik_cold.webp': 'cold', 'img/robik_think.webp': 'wait', 'img/robik_warm.webp': 'warm', 'img/robik_happy.webp': 'happy', 'img/robik_ears.webp': 'loud', 'img/robik_sneak.webp': 'shh' };
  const RIG_H = { robik: 1.04, asya: 1.02, tim: 1.02, keeper: 1.0, shum: 1.0 };   // поправка высоты: у рига другие поля, чем у картинки
  function look(a, src, mood) { if (!a) return; if (a.rig) a.rig.mood = mood || MOOD_OF[src] || 'neutral'; else if (!a.el.src.endsWith(src.slice(3))) a.el.src = src; }
  const actor = (name, src, x, y, h, mode = 'stand', extra = '') => (RL.Rig && RL.Rig.has(name))
    ? `<canvas class="actor rig a-${name}" data-actor="${name}" data-rig="${name}" data-mood="${MOOD_OF[src] || 'neutral'}" data-mode="${mode}" data-x="${x}" data-y="${y}" style="height:${h * RIG_H[name]}cqw" ${extra}></canvas>`
    :
    `<img class="actor a-${name}" data-actor="${name}" data-mode="${mode}" data-x="${x}" data-y="${y}" src="${src}" style="height:${h}cqw" alt="" draggable="false" ${extra}>`;
  // совы: если есть скелеты — головы и глаза живые, а фон комнаты без нарисованных сов (иначе было бы двоение)
  const owlRig = () => RL.Rig && RL.Rig.has('owl_parents') && RL.Rig.has('owlet_sleep');
  const owls = () => owlRig()
    ? `<canvas class="actor rig a-parents" data-actor="parents" data-rig="owl_parents" data-mode="stand" data-x="16.19" data-y="44.55" data-breathe="0" data-depth="0" style="height:11.97cqw"></canvas>`
      + `<canvas class="actor rig a-owlet" data-actor="owlet" data-rig="owlet_sleep" data-mode="stand" data-x="85.6" data-y="27.8" data-breathe="2.6" data-depth="0" style="height:11.25cqw"></canvas>`
    : actor('parents', 'img/owl_parents.webp', 15.94, 47.8, 14.4, 'stand', 'data-breathe="2.2" data-depth="0"') +
      actor('owlet', 'img/owlet.webp', 85.6, 27.8, 11.25, 'stand', 'data-breathe="2.6" data-depth="0"');
  const owlBg = src => owlRig() && src === 'img/bg_owl_room.jpg' ? 'img/bg_owl_room_empty.jpg' : src;
  function hud(S, L) {
    const path = L ? `<div class="path">${L.steps.map((x, k) =>
      `<span class="node ${k < S.i ? 'done' : k === S.i ? 'cur' : ''}">${k < S.i ? '✔' : STEP_ICON[x.type] || '•'}</span>`).join('<b class="link"></b>')}</div>` : '';
    return `<div class="hud">
      <button class="gbtn home" id="home" title="Выход на карту — удерживайте 1,5 с">🏠<span class="ring-prog"></span></button>
      <button class="gbtn" id="repeat" title="Повтори">🔊</button>
      ${path}
      <div class="starbox" id="starbox"><span class="st">⭐</span><b id="starcount">${shownStars}</b></div>
    </div>`;
  }
  // облачко: первая буква после значков — заглавная; значки в конце не отрываются на отдельную строку
  const tidy = t => typeof t !== 'string' || /</.test(t) ? t : t.replace(/^((?:\p{Extended_Pictographic}|️|‍|[✓✔]|\s)*)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase())
    .replace(/(\S+(?:\s+(?:\p{Extended_Pictographic}|️|‍)+)+)$/u, '<span class="nw">$1</span>');
  const say = (text, cls = '') => `<div class="say ${cls}"><img src="img/robik_think.webp" alt=""><span id="saytext">${tidy(text)}</span></div>`;
  // «Дальше» на экране детей — только в режиме доски и только долгим нажатием
  const holdBtn = (id, icon, cls = '') => board ? `<button class="gbtn big next ${cls}" id="${id}" title="Удерживайте 1 с">${icon}<span class="ring-prog"></span></button>` : '';
  const short = (st, k = 'say') => (st && (st.short || st[k])) || '';
  const world = '<canvas class="world"></canvas>';

  // ---------- детский экран ----------
  let stageKey = '', prev = {}, focusWas = false;
  // ---------- реплика сворачивается: текст нужен, пока его слышно; дальше он только закрывает сцену ----------
  const SAY_HOLD = 2500;
  let sayMem = { text: '', at: 0 };
  function sayTick(now0) {
    const el = stage.querySelector('.say:not(.map-say)'); if (!el) return;
    const sp = el.querySelector('#saytext') || el.querySelector('span'), txt = sp ? sp.textContent : '', now = performance.now();
    if (txt !== sayMem.text) { sayMem = { text: txt, at: now }; }
    const speak = RL.Voice && RL.Voice.speaking; if (speak) sayMem.at = now;
    const mini = !speak && now - sayMem.at > SAY_HOLD && !el.classList.contains('open');
    if (now0 === true && mini) el.classList.add('still', 'nofx');
    el.classList.toggle('mini', mini);
    el.title = mini ? 'Нажми — Робик повторит' : '';
    if (now0 === true && mini) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('nofx')));
  }
  setInterval(sayTick, 150);
  // кнопка на экране урока: включить датчик телефона или планшета (по нажатию браузер спросит разрешение)
  const DEVON ={ sound: '🎭 имитация · 🎤 включить микрофон', light: '🎭 имитация · 📷 включить камеру', pulse: '🎭 имитация · ☝️ включить пульс по камере', ph: '🎭 имитация · 🎨 включить камеру' };
  // подсказка детям, когда мерит камера планшета: картинка показывает, что сделать (читать не нужно), подпись — для взрослого
  const CAMPIC = {
    // задняя камера и вспышка; пальчик подходит и закрывает глазок — глазок краснеет
    ppg: `<g clip-path="url(#chc)"><circle cx="50" cy="50" r="48" class="chbg"/>
      <rect x="20" y="10" width="44" height="84" rx="9" fill="#3d4c70"/><rect x="23.5" y="13.5" width="37" height="77" rx="6.5" fill="#56699a"/>
      <rect x="27" y="17" width="24" height="16" rx="5" fill="#25304b"/>
      <circle cx="35" cy="25" r="5.2" fill="#0d1424" stroke="#9fb3da" stroke-width="1.4"/><circle class="chred" cx="35" cy="25" r="5.2" fill="#e5484d"/>
      <circle class="chflash" cx="45.5" cy="25" r="2.8" fill="#fff4a3"/>
      <g transform="translate(35 25) rotate(-41)"><g class="chfing">
        <rect x="-8" y="-7" width="16" height="70" rx="8" fill="#f5c7a1" stroke="#c98a63" stroke-width="1.6"/>
        <rect x="-5.2" y="-4.5" width="10.4" height="11" rx="4.5" fill="#fde5d6" stroke="#e0a988" stroke-width="1"/>
        <path d="M-5 24 q5 2.4 10 0 M-5 27.5 q5 2.4 10 0" fill="none" stroke="#d29a76" stroke-width="1.2" stroke-linecap="round"/></g></g>
      <circle class="chglow" cx="35" cy="25" r="9" fill="url(#chg)"/></g>`,
    // пальчик уже на камере: держим и ждём, сердечко стучит
    beat: `<g clip-path="url(#chc)"><circle cx="50" cy="50" r="48" class="chbg"/>
      <rect x="20" y="10" width="44" height="84" rx="9" fill="#3d4c70"/><rect x="23.5" y="13.5" width="37" height="77" rx="6.5" fill="#56699a"/>
      <rect x="27" y="17" width="24" height="16" rx="5" fill="#25304b"/><circle cx="35" cy="25" r="5.2" fill="#e5484d"/>
      <g transform="translate(35 25) rotate(-41)"><rect x="-8" y="-7" width="16" height="70" rx="8" fill="#f5c7a1" stroke="#c98a63" stroke-width="1.6"/>
        <rect x="-5.2" y="-4.5" width="10.4" height="11" rx="4.5" fill="#fde5d6" stroke="#e0a988" stroke-width="1"/>
        <path d="M-5 24 q5 2.4 10 0 M-5 27.5 q5 2.4 10 0" fill="none" stroke="#d29a76" stroke-width="1.2" stroke-linecap="round"/></g>
      <circle class="chglow on" cx="35" cy="25" r="9" fill="url(#chg)"/></g>
      <g transform="translate(72 30)"><path class="chheart" d="M0 9 C-14 0 -7 -11 0 -4 C7 -11 14 0 0 9Z" fill="#e5484d" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g>`,
    // планшет над стаканчиком: камера смотрит вниз, индикатор меняет цвет
    color: `<g clip-path="url(#chc)"><circle cx="50" cy="50" r="48" class="chbg"/>
      <rect x="14" y="56" width="72" height="40" rx="2" fill="#fff" opacity=".9"/>
      <path class="chcone" d="M41 25 L27 58 L73 58 Z" fill="#fff8c9" opacity=".75"/>
      <path d="M41 25 L27 58 M41 25 L73 58" stroke="#c9a46a" stroke-width="1.3" stroke-dasharray="3 2.4" fill="none"/>
      <path d="M28 58 L72 58 L67 92 L33 92 Z" fill="#eaf4fb" opacity=".8" stroke="#8fb0c8" stroke-width="1.6" stroke-linejoin="round"/>
      <path class="chliq" d="M30.2 68 L69.8 68 L67 92 L33 92 Z" fill="#8a5cc2"/>
      <path d="M33 61 L35.5 88" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <g class="chtab"><rect x="18" y="8" width="64" height="20" rx="5" fill="#3d4c70"/><rect x="21" y="11" width="58" height="14" rx="3.5" fill="#56699a"/>
        <circle cx="41" cy="18" r="4.4" fill="#0d1424" stroke="#9fb3da" stroke-width="1.3"/><circle cx="50" cy="18" r="2.2" fill="#fff4a3"/></g></g>`,
  };
  // лаборатория со звуком и светом самого планшета: где у него «ушко» и «глазок»
  Object.assign(CAMPIC, {
    // колокольчик звенит — волны летят к микрофону внизу планшета, на экране прыгают столбики
    mic: `<g clip-path="url(#chc)"><circle cx="50" cy="50" r="48" class="chbg"/><rect x="16" y="20" width="44" height="66" rx="8" fill="#3d4c70"/><rect x="20" y="26" width="36" height="52" rx="3.5" fill="#bfe3ff"/>
      <circle cx="38" cy="82.5" r="1.7" fill="#ffd23f"/><circle cx="38" cy="82.5" r="4" fill="none" stroke="#ffd23f" stroke-width="1" class="chping"/>
      <rect class="chbar b1" x="26" y="50" width="6" height="22" rx="2" fill="#3fa66a"/><rect class="chbar b2" x="35" y="50" width="6" height="22" rx="2" fill="#f2b632"/><rect class="chbar b3" x="44" y="50" width="6" height="22" rx="2" fill="#e5484d"/>
      <path class="chw w1" d="M66 47 q-4 7 0 14" fill="none" stroke="#e8964a" stroke-width="2.6" stroke-linecap="round"/>
      <path class="chw w2" d="M71 42 q-7 12 0 24" fill="none" stroke="#e8964a" stroke-width="2.6" stroke-linecap="round"/>
      <g transform="translate(83 46)"><g class="chbell"><path d="M-8 6 Q-9 -9 0 -9 Q9 -9 8 6 L10.5 9 L-10.5 9 Z" fill="#ffc94a" stroke="#c9871a" stroke-width="1.4" stroke-linejoin="round"/><circle cx="0" cy="11.5" r="2.6" fill="#c9871a"/><circle cx="0" cy="-10.5" r="2" fill="#c9871a"/></g></g></g>`,
    // солнышко светит в глазок над экраном; экран то светлее, то темнее
    light: `<g clip-path="url(#chc)"><circle cx="50" cy="50" r="48" class="chbg"/>
      <path class="chbeam" d="M38 29 L72 14 L84 28 Z" fill="#fff3a8"/><rect x="16" y="20" width="44" height="66" rx="8" fill="#3d4c70"/><rect x="20" y="26" width="36" height="52" rx="3.5" class="chscr" fill="#bfe3ff"/>
      <circle cx="38" cy="23" r="2.4" fill="#0d1424" stroke="#9fb3da" stroke-width="1"/>
      <g transform="translate(79 20)"><g class="chsun"><circle r="8.5" fill="#ffd23f" stroke="#f0a020" stroke-width="1.4"/>
        <path d="M0 -14 v4 M0 10 v4 M-14 0 h4 M10 0 h4 M-10 -10 l3 3 M7 7 l3 3 M10 -10 l-3 3 M-7 7 l-3 3" stroke="#f0a020" stroke-width="2" stroke-linecap="round"/></g></g>
      <rect class="chlvl" x="27" y="66" width="22" height="5" rx="2.5" fill="#f2b632"/></g>`,
  });
  const CAMTXT = {
    mic: ['Ищем звуки!', 'Ушко-микрофон — внизу планшета. Музыка молчит'],
    light: ['Где светлее?', 'Глазок камеры — над экраном'],
    als: ['Где светлее?', 'Датчик света — над экраном, рядом с камерой'],
    ppg: ['Пальчик — на камеру', 'Сзади планшета, где вспышка'],
    beat: ['Держим пальчик…', 'Не шевелимся — слушаем сердечко'],
    color: ['Камеру — на стаканчик', 'Сверху, на фоне белого листа'],
  };
  let labHint = {};
  function camHint(k, scr) {
    const [t, s] = CAMTXT[k];
    return `<div class="camhint ch-${k} on-${scr}${board ? ' onboard' : ''}" role="status" aria-live="polite"><svg class="chpic" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><clipPath id="chc"><circle cx="50" cy="50" r="48"/></clipPath><radialGradient id="chg"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".75"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient></defs>${CAMPIC[k === 'als' ? 'light' : k]}</svg><div class="chtxt"><b>${t}</b><small>${s}</small></div></div>`;
  }
  // одиночные датчики РобикЛаб по USB
  let usbWait = null;   // порт занят другой программой: сколько секунд уже ждём (надпись на кнопке подключения)
  const USBN = { rh: 'Датчик влажности', t: 'Датчик температуры', light: 'Датчик света', sound: 'Датчик звука (микрофон)', dist: 'Датчик расстояния', pulse: 'Датчик пульса', force: 'Датчик силы', ph: 'Датчик кислотности' };
  function renderStage(S, L) {
    const st = L && S.i >= 0 ? L.steps[S.i] : null;
    const key = JSON.stringify([S && S.screen, S && S.arcade, S && S.arcN, L && L.id, S && S.i, S && S.cond, S && S.results, S && S.winner,
      S && S.game && [S.game.round, S.game.rounds, S.game.between, S.game.won, S.game.done, S.game.phase, S.game.beat, S.game.count, S.game.pages, S.game.need, S.game.lo], S && S.paused, S && S.lostPause, Snr.source, Snr.devKind && [RL.DevSens.state.finger, !!RL.DevSens.state.bpm],
      S && S.lab && S.lab.marks.map(m => m.n), S && S.ideas && S.ideas.length, S && S.prevResults, E.level, eyeGym]);
    if (key === stageKey) return; stageKey = key;
    const scr = S ? S.screen : 'map';
    const sc = (L && SCENES[L.id] && SCENES[L.id][scr]) || {};
    const keep = prev.screen === scr && prev.lesson === (L && L.id);   // тот же экран — сохранить физику актёров
    let h = '', emit = sc.emit || [], floor = 92;

    if (scr === 'map') {
      const album = RL.Journal.album();
      const total = Object.values(album).reduce((a, b) => a + b, 0);
      const live = mapEmpty && RL.Rig && RL.Rig.has('asya');
      h = `<div class="scr"><div class="bg" style="background-image:url(${live ? 'img/map_empty.jpg?v=36' : 'img/map.jpg?v=36'})">${live && RL.MapFX ? '<canvas class="mapgl" id="mapgl"></canvas><canvas class="maplife" id="maplife"></canvas>' : ''}</div>
        ${live ? actor('asya', HERO.asya, 43.5, 57, 15.5, 'stand') + actor('tim', HERO.tim, 55, 57.5, 15.5, 'stand') + actor('robik', ROBIK.happy, 49, 53, 7.5, 'hover') : ''}${world}
        ${(() => { const rec = todayHouse(); return HOUSES.map(x => { const [l, t, w, hh] = x.box; const locked = !x.lesson, today = !locked && x.id === rec;
          return `<button class="house ${locked ? 'locked' : today ? 'today' : 'open'}" data-house="${x.id}" style="left:${l}%;top:${t}%;width:${w}%;height:${hh}%">
            ${locked ? '<span class="lock">🔒</span>' : `${today ? '<span class="arrow">▼</span>' : ''}<span class="labchip" data-lab="${x.lesson}" title="Лаборатория: мерить что угодно">🔬</span>`}
            <span class="lbl">${x.icon} ${x.name}${album[x.id] ? ' · ' + album[x.id] + '⭐' : ''}</span></button>`; }).join(''); })()}
        <div class="title-sign">Городок Почему</div>
        <div class="hud"><button class="gbtn" id="repeat">🔊</button><button class="gbtn arcbtn" id="arcade" title="Игры с наклоном">🎮</button><span class="spacer"></span>
          <div class="pillbox">👦👧 «Солнышко»</div><div class="starbox"><span class="st">📒</span><b>${total}</b></div></div>
        <div class="say map-say"><img src="img/robik_happy.webp" alt=""><span>Куда пойдём сегодня?</span></div><div class="brand"><img src="img/logo.svg" alt="робиклаб"></div></div>`;
      emit = [{ type: 'dust', x0: 36, x1: 64, y0: 25, y1: 60, rate: 4, color: '255,250,210' }];
    }
    else if (scr === 'arcade') {
      const GAMES = [['maze', 'img/codex/maze_ball.webp', 'Лабиринт', 'Докати шарик до домика', 'img/bg_move_room.jpg'], ['globe', 'img/codex/snowflake.webp', 'Снежный шар', 'Встряхни — пойдёт снег', 'img/bg_snow.jpg'], ['quiet', 'img/owlet.webp', 'Тихоня', 'Отнеси совёнка, не разбудив', 'img/bg_owl_room_empty.jpg'], ['firefly', 'img/codex/firefly.webp', 'Светлячок', 'Свет поднимает, темнота опускает', 'img/bg_night_garden.jpg'], ['bird', 'img/codex/bird_up.webp', 'Птичка-певунья', 'Громче — выше, тише — ниже', 'img/bg_sound3_path.jpg']];
      const srcNote = RL.Tilt ? { robik: '🤖 Наклоняй Робика', device: '📱 Наклоняй планшет', touch: '👆 Веди пальцем' }[RL.Tilt.state.source] : '';
      h = S.arcade
        ? `<div class="scr arcade"><canvas class="arcade-cv" id="arccv"></canvas>${world}${hud(S, null)}
            <button class="gbtn arcback" id="arcmenu" title="Другие игры">🎮</button><div class="arcsrc" id="arcsrc">${srcNote}</div></div>`
        : `<div class="scr"><div class="bg" style="background-image:url(img/bg_move_room.jpg)"></div>${actor('robik', ROBIK.happy, 50, 97, 15, 'hover')}${world}${hud(S, null)}
            <div class="arcmenu">${GAMES.map(([id, ic, name, sub, bg]) => `<button class="arccard" data-arcade="${id}"><span class="ap" style="background-image:url(${bg})"><img src="${ic}" alt=""></span><b>${name}</b><small>${sub}</small></button>`).join('')}</div>
            ${say('Игры с Робиком! Выбирай 🎮')}</div>`;
    }
    else if (scr === 'intro') {
      h = `<div class="scr ${sc.night ? 'night' : ''}"><div class="bg" style="background-image:url(${owlBg(sc.bg)})"></div>
        ${sc.owls ? owls() : ''}
        ${(sc.guests || []).map(g => actor(g.who, g.img, g.x, g.y, g.h, 'stand', `data-depth="0.4" data-anim="${g.anim || ''}" data-enter="${g.enter || ''}"`)).join('')}
        ${sc.mood === 'cold' ? '<div class="floe-ice"></div>' : ''}
        ${actor('robik', ROBIK[sc.mood], sc.robik[0], sc.robik[1], 22, 'hover')}
        ${world}${hud(S, L)}${say(short(st), sc.mood === 'cold' ? 'cold' : '')}${holdBtn('next', '▶')}</div>`;
    }
    else if (scr === 'guess') {
      const n = st.options.length;
      h = `<div class="scr"><div class="bg" style="background-image:url(${sc.bg})"></div>
        ${Object.entries(sc.heroes).map(([who, [x, y]]) => { const o = st.options.find(z => z.who === who);
          return actor(who, HERO[who], x, y, 31, 'stand', `data-vote="${o ? o.key : ''}" data-flip="${who === 'tim' ? 0 : 0}"`); }).join('')}
        ${actor('robik', ROBIK.wait, sc.robik[0], sc.robik[1], 11, 'hover')}
        ${world}${hud(S, L)}${say(short(st))}
        <div class="choices n${n} ${board ? '' : 'passive'}">${st.options.map(o => `<button class="choice" data-vote="${o.key}">
            ${o.who ? `<span class="who" style="background-image:url(${o.who === 'asya' ? 'img/asya.jpg' : 'img/tim.jpg'})"></span>` : ''}
            <span class="cico">${o.icon}</span><span class="clbl">${o.label}</span>
            <span class="votes" data-votes="${o.key}"></span>
            <span class="meter"><span data-meter="${o.key}"></span></span></button>`).join('')}</div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 90;
    }
    else if (scr === 'measure') {
      const c = st.conditions[S.cond];
      const target = c.key === 'water' && sc.target ? `<div class="target-ring" style="left:${sc.target[0]}%;top:${sc.target[1]}%;width:${sc.targetSize}cqw;height:${sc.targetSize}cqw"></div>` : '';
      const rm = /ramp_(low|mid|high)\.webp$/.exec(c.img || ''), RB = rm && RAMP[rm[1]];
      const ip = c.at || sc.item, item = RB ? `<div class="rampbox" id="rampbox" data-r="${rm[1]}" style="left:55%;top:${80 - RB.h * .017 / 56.25 * 100}%;width:${RB.w * .017}cqw;height:${RB.h * .017}cqw"><img src="img/codex/ramp_${rm[1]}_nocar.webp" alt=""><img class="rcar" id="rcar" src="img/codex/toy_car.webp" alt=""></div>`
        : sc.item && has(c.img) ? `<img class="citem" src="${c.img}" style="left:${ip[0]}%;top:${ip[1]}%;height:${sc.item[2] * (c.scale || 1)}cqw" alt="">` : '';
      const hands = item ? '' : has(c.howto) ? howto(c.howto, sc.meter ? 'r' : '') : c.key === 'hand' ? '<div class="hands">🤲</div>' : L.channel === 't' && c.key !== 'water' ? `<div class="hands">${c.icon}</div>` : '';
      // луч фонарика к Робику: яркость луча = показание датчика; посередине — преграда, которую сейчас ставят
      const beam = sc.beam ? `<svg class="lbeam" id="lbeam" viewBox="0 0 100 56.25" preserveAspectRatio="none"><defs><linearGradient id="lbg" x1="1" x2="0"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe680" stop-opacity=".15"/></linearGradient></defs>
          <polygon points="${sc.source[0]},${sc.source[1] * 0.5625 - 1.2} ${sc.robik[0] + 4},${sc.robik[1] * 0.5625 - 22} ${sc.robik[0] + 4},${sc.robik[1] * 0.5625 - 2} ${sc.source[0]},${sc.source[1] * 0.5625 + 1.2}" fill="url(#lbg)"/></svg>
          ${c.key !== 'open' ? `<div class="blocker" style="left:${sc.blocker[0]}%;top:${sc.blocker[1]}%">${has(c.img) ? `<img src="${c.img}" alt="">` : c.icon}</div>` : ''}` : '';
      h = `<div class="scr meas"><div class="bg" style="background-image:url(${sc.bg})"></div>${react(L, sc.robik)}${beam}
        ${target}${item}<div class="holdring" id="holdring"><svg viewBox="0 0 100 100"><circle class="trk" cx="50" cy="50" r="44"/><circle class="prog" id="holdprog" cx="50" cy="50" r="44" pathLength="100"/></svg></div>
        ${actor('robik', ROBIK[moodOf(device.eyes)], sc.robik[0], sc.robik[1], 22, 'hover')}${hands}
        ${world}${hud(S, L)}${say(S.reaction || c.short || c.say)}${gauge(L, sc.meter)}
        <div class="conds m ${sc.meter && !sc.condsRight ? 'left' : ''}">${st.conditions.map((x, k) => { const r = S.results[x.key], now = k === S.cond && r === undefined;
          // компактно: сейчас меряем — иконка и название; измерено — иконка и число; ждёт — только иконка
          return `<div class="cond ${now ? 'now' : ''} ${r !== undefined ? 'done' : now ? '' : 'wait'} ${x.baseline ? 'base' : ''}" title="${x.label}"><span class="ci">${x.icon}</span><span class="cl">${x.label}</span><b>${r !== undefined ? fmtV(r, L) : '?'}</b>${r !== undefined ? '<span class="check">✔</span>' : ''}</div>`; }).join('')}</div>
        <div class="chartbox ${sc.meter ? 'snd' : ''}"><canvas class="chart" id="chart"></canvas></div>${holdBtn('next', '▶')}</div>`;
    }
    else if (scr === 'lab') {
      // свободная лаборатория: прибор, график, рекорды и ряд находок
      const ms = SCENES[L.base].measure, lab = S.lab, show = lab.marks.slice(-5);
      h = `<div class="scr meas"><div class="bg" style="background-image:url(${ms.bg})"></div>${react(L, ms.robik)}
        ${actor('robik', ROBIK[moodOf(device.eyes)], ms.robik[0], ms.robik[1], 22, 'hover')}
        ${world}${hud(S, L)}${say(S.reaction || 'Мерьте что хотите — я покажу! 🔬')}${gauge(L, ms.meter)}
        <div class="conds lab">
          <div class="cond rec"><span class="ci">⬆️</span><span>Больше всего</span><b id="recmax">${fmtV(lab.max, L)}</b></div>
          <div class="cond rec lo"><span class="ci">⬇️</span><span>Меньше всего</span><b id="recmin">${fmtV(lab.min, L)}</b></div>
          ${show.map((m, k) => `<div class="cond done pin ${k === show.length - 1 && prev.marks !== lab.count ? 'fresh' : ''}"><span class="ci">📌</span><span class="pl">${m.label}</span><b>${fmtV(m.v, L)}</b></div>`).join('')}
          ${show.length ? '' : '<div class="cond hintc"><span class="ci">📌</span><span>Находки появятся здесь</span></div>'}
        </div>
        <div class="chartbox ${ms.meter ? 'snd' : ''}"><canvas class="chart" id="chart"></canvas></div>
        ${board ? '<button class="gbtn big next pinbtn" id="pin" title="Запомнить показание">📌</button>' : ''}</div>`;
    }
    else if (scr === 'compare') {
      const m = L.steps.find(x => x.type === 'measure'), g = L.steps.find(x => x.type === 'guess');
      const conds = m.conditions, n = conds.length;
      const vals = conds.map(c => S.results[c.key] ?? 0);
      const cvx = CV[L.channel], max = cvx ? Math.max(...vals) * 1.15 || 1 : Math.max(L.channel === 'sound' ? 80 : L.channel === 'light' || L.channel === 'rh' ? 100 : 40, ...vals);
      const X = n === 2 ? [30, 70] : n === 3 ? [30, 50, 70] : [28, 42.7, 57.3, 72];
      const winOpt = g.options.find(o => o.key === S.winner);
      const none = conds.every(c => S.results[c.key] == null);
      h = `<div class="scr"><div class="bg" style="background-image:url(img/bg_compare.jpg)"></div>
        ${actor('asya', HERO.asya, 11, 92, 27, 'stand')}${actor('tim', HERO.tim, 89, 92, 27, 'stand')}
        ${conds.map((c, k) => { const miss = S.results[c.key] == null;   // не измеряли: пунктирный столбик с вопросом, без короны
          if (miss) return `<div class="podium n${n}" style="left:${X[k]}%"><div class="col miss" data-h="${n > 2 ? 7 : 6}cqw"><span class="num">?</span></div><div class="pico">${c.icon}</div></div>`;
          const win = !none && S.winner === c.key;   // ничья — без корон: «победили все» детей путает
          const snd = L.channel === 'sound';
          // для звука победитель — самый низкий столбик: над ним спит совёнок, а не корона
          const top = win ? (snd && st.rule === 'min' ? '<div class="crown owl"><img src="img/owlet.webp" alt=""><span>z</span></div>' : '<div class="crown">👑</div>') : '';
          const lit = L.channel === 'light' || L.channel === 'rh', wet = L.channel === 'rh';
          const tall = vals[k] / max * (n > 2 ? 19 : 17) >= 6;
          const loud = !tall ? '' : cvx ? `<span class="lvl">${cvx.lvl.find(([t]) => vals[k] >= t)[1]}</span>` : wet ? `<span class="lvl">${vals[k] >= 70 ? '💧' : vals[k] >= 50 ? '🌥️' : '☀️'}</span>` : snd ? `<span class="lvl">${vals[k] >= 65 ? '🔊' : vals[k] >= 55 ? '🔉' : '🔈'}</span>` : lit ? `<span class="lvl">${vals[k] >= 70 ? '☀️' : vals[k] >= 30 ? '🌤️' : '🌑'}</span>` : '';
          return `<div class="podium n${n}" style="left:${X[k]}%">
            <div class="col ${cvx ? 'x ch-' + L.channel : snd ? 's' : wet ? 'r' : lit ? 'l' : vals[k] >= 26 ? 'h' : 'w'} ${c.baseline ? 'base' : ''} ${win ? 'win' : ''}" data-h="${(vals[k] / max) * (n > 2 ? 19 : 17)}cqw">${top}${loud}<span class="num">${num(vals[k], L.channel)}${snd || lit || cvx ? '' : '°'}</span>${S.prevResults && S.prevResults[c.key] != null ? `<i class="ghost" style="bottom:${Math.min(1.1, S.prevResults[c.key] / max) * (n > 2 ? 19 : 17)}cqw" title="Первый замер"></i>` : ''}</div>
            <div class="pico">${c.icon}</div></div>`; }).join('')}
        ${actor('robik', ROBIK.happy, 50, 40, 12, 'hover')}
        ${world}${hud(S, L)}${none ? say('Сначала измерим — потом сравним! 📏') : say(S.winner === 'tie' ? (st.tieShort || st.tie) : ((st.winShort && st.winShort[S.winner]) || st.win[S.winner]))}
        ${cvx ? `<div class="unitnote"><span>${cvx.up}</span><span>${cvx.down}</span></div>` : L.channel === 'sound' ? '<div class="unitnote"><span>🔊 выше — громче</span><span>🤫 ниже — тише</span></div>' : L.channel === 'light' ? '<div class="unitnote"><span>☀️ выше — светлее</span><span>🌑 ниже — темнее</span></div>' : L.channel === 'rh' ? '<div class="unitnote"><span>💧 выше — влажнее</span><span>☀️ ниже — суше</span></div>' : ''}${S.tieRetry ? holdBtn('again', '↺', 'again') : ''}${holdBtn('next', '▶', S.tieRetry ? 'small' : '')}</div>`;
      floor = 88;
      prev.compareX = X; prev.compareWin = none ? -1 : conds.findIndex(c => c.key === S.winner); prev.compareWho = !none && winOpt && winOpt.who;
    }
    else if (scr === 'explain') {
      // «Объясни»: победитель с вопросом, версии детей всплывают облачками (их записывает педагог)
      const m = L.steps.find(x => x.type === 'measure');
      const w = S.winner && S.winner !== 'tie' ? m.conditions.find(c => c.key === S.winner) : null;
      const pic = w ? (has(w.img) ? `<img src="${w.img}" alt="">` : `<span class="eico">${w.icon}</span>`) : '<span class="eico">🤝</span>';
      h = `<div class="scr explain"><div class="bg" style="background-image:url(img/bg_compare.jpg)"></div>
        ${actor('asya', HERO.asya, 11, 92, 27, 'stand')}${actor('tim', HERO.tim, 89, 92, 27, 'stand')}
        <div class="ewin">${pic}<b>?</b></div>
        ${actor('robik', ROBIK.wait, 68, 62, 13, 'hover')}
        <div class="ideas">${S.ideas.map((t, k) => `<div class="idea i${k % 4}"><span>💬</span>${esc(t)}</div>`).join('')}</div>
        ${world}${hud(S, L)}${say('Почему так вышло? 🧠')}${holdBtn('next', '▶')}</div>`;
      floor = 88;
    }
    else if (scr === 'game' && S.game.kind === 'kitten') {
      // «Грелка для котёнка»: греем Робика, потом он лежит у котёнка, а экран считает, сколько держится тепло
      const g = S.game, sleep = g.phase === 'cool', kimg = sleep ? 'img/codex/kitten_sleep.webp' : 'img/codex/kitten_awake.webp';
      const kit = has(kimg) ? `<img class="kitten" id="kitten" src="${kimg}" alt="">` : `<div class="kitten emo" id="kitten">${sleep ? '😴' : '🙀'}</div>`;
      const tries = [['🤲', 'Просто так'], ['🧣', 'С платочком']];
      const tmax = Math.max(10, ...g.times);
      h = `<div class="scr"><div class="bg" style="background-image:url(img/bg_heat2_room.jpg)"></div><div class="glow" id="glow"></div>
        ${kit}
        ${actor('robik', g.phase === 'warm' ? ROBIK.cold : ROBIK.warm, 34, 84, 19, 'hover')}
        ${world}${hud(S, L)}
        ${say(g.phase === 'warm' ? 'Попытка ' + g.round + ' из ' + g.rounds + ' 🤲 Грейте меня!' : g.phase === 'cool' ? (g.round === 1 ? '🐱 Не трогаем! Смотрим, сколько тепло' : '🧣 Под платочком. Не трогаем!') : g.phase === 'done' ? 'Когда тепло держалось дольше? 🤔' : '❄️ Остыла! Ещё попытка')}
        ${sleep ? '<div class="ktimer"><span>⏱</span><b id="ktimer">0</b><small>сек</small></div>' : ''}
        <div class="ktimes">${tries.slice(0, g.rounds).map(([ic, lb], k) => `<div class="kt ${k === g.round - 1 && g.phase !== 'done' ? 'now' : ''}"><span class="ki">${ic}</span><span class="kl">${lb}</span><span class="kb"><i style="width:${g.times[k] !== undefined ? g.times[k] / tmax * 100 : 0}%"></i></span><b>${g.times[k] !== undefined ? g.times[k] + ' с' : '?'}</b></div>`).join('')}</div>
        <div class="power kpow"><span>${sleep ? '🌡️' : '🔥'}</span><div class="pbar ${sleep ? 'cool' : ''}"><div id="pbar"></div></div></div>
        <div class="chartbox kchart"><canvas class="chart" id="chart"></canvas></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 92;
    }
    else if (scr === 'game' && S.game.kind === 'drum') {
      // «Повтори ритм»: верхний ряд — удары Шумозавра, нижний — хлопки детей
      const g = S.game, listen = g.phase === 'listen';
      h = `<div class="scr"><div class="bg" style="background-image:url(img/bg_sound2_stage.jpg)"></div>
        ${actor('shum', 'img/shumozavr.webp', 72, 91, 32, 'stand', 'data-depth="0.4" data-anim="bouncy"')}
        ${actor('robik', g.phase === 'clap' ? ROBIK.wait : ROBIK.happy, 26, 88, 17, 'hover')}
        ${world}${hud(S, L)}
        ${say(listen ? '🥁 Слушаем и считаем!' : g.phase === 'clap' ? '👏 Ваша очередь! Хлопайте!' : g.phase === 'done' ? 'Концерт окончен! 🎉' : g.results[g.round - 1] && g.results[g.round - 1].ok ? 'Точно! ✔' : 'Не совпало…')}
        <div class="rhythm">
          <div class="rr"><span class="rl">🦖</span>${Array.from({ length: g.need }, (_, k) => `<i class="b ${k < g.beat || !listen ? 'on' : ''}">🥁</i>`).join('')}</div>
          <div class="rr"><span class="rl">👏</span>${Array.from({ length: Math.max(g.need, g.count) }, (_, k) => `<i class="c ${k < g.count ? (k < g.need ? 'on' : 'extra') : ''}">👏</i>`).join('')}</div>
          <div class="rn">Ритм ${g.round} из ${g.rounds}</div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 92;
    }
    else if (scr === 'game' && S.game.kind === 'zone') {
      // «Найди нужное»: на шкале зелёная полоса раунда, стрелка — показание прибора
      const g = S.game, r = st.rounds[g.round - 1], [a, b] = st.scale || [0, 100];
      const pc = x => Math.max(0, Math.min(100, (x - a) / (b - a) * 100)), l0 = pc(g.lo), l1 = pc(g.hi);
      // облик игры (v28): heart — сердце бьётся в такт показанию; crane — кран поднимает ящик, пока сила в полосе;
      // track — бегунок едет по дорожке на расстояние показания, цель — подсвеченный участок; potion — колба меняет цвет с кислинкой
      const sk = st.skin, im = (src, alt) => has(src) ? `<img src="${src}" alt="">` : `<span>${alt}</span>`;
      const hook = st.hook || [34, 4];
      const skin = sk === 'heart' ? `<div class="zheart" id="zheart">${im('img/codex/heart.webp', '❤️')}</div><div class="zpace"><span>🐢 реже</span><span>чаще 🐇</span></div>`
        : sk === 'crane' ? `<i class="zrope" id="zrope" style="left:${hook[0]}%;top:${hook[1]}%"></i><div class="zcrate" id="zcrate" style="left:${hook[0]}%">${im('img/codex/crate.webp', '📦')}</div>`
        : sk === 'track' ? `<div class="ztrack"><div class="zgoal" style="left:${l0}%;width:${Math.max(2, l1 - l0)}%"><b>${r.icon}</b></div><div class="zrider ${st.rider && /frog/.test(st.rider) ? 'hop' : ''}" id="zrider">${im(st.rider || 'img/codex/toy_car.webp', st.riderAlt || '🚗')}</div></div>`
        : sk === 'potion' ? `<div class="zflask" id="zflask"><div class="zliq" id="zliq"></div>${im('img/codex/flask.webp', '')}<div class="zbub"></div></div><div class="zphscale"><span>🍋</span><span>💧</span><span>🧼</span></div>` : '';
      const guest = st.guest === 'shum' ? actor('shum', 'img/shumozavr.webp', 76, 91, 30, 'stand', 'data-depth="0.4" data-anim="bouncy"') : '';
      h = `<div class="scr meas ${st.night ? 'night' : ''} ${sk ? 'sk-' + sk : ''}"><div class="bg" style="background-image:url(${st.bg})"></div>${react(L, [st.guest ? 30 : 50, 70])}
        ${(st.items || []).filter(it => has(it.img)).map(it => `<img class="zitem" src="${it.img}" style="left:${it.at[0]}%;top:${it.at[1]}%;height:${it.h}cqw" alt="">`).join('')}
        ${skin}${guest}${st.lamp ? `<div class="lamp" id="zlamp" style="left:${st.lamp[0]}%;top:${st.lamp[1]}%"><div class="ray"></div><div class="glowc"></div></div>` : ''}
        ${st.prop ? `<div class="zprop" style="left:${st.prop.at[0]}%;top:${st.prop.at[1]}%"><span>${(x => /\.webp$/.test(x) ? (has(x) ? `<img src="${x}" alt="">` : (st.prop.alt || [])[Math.min(g.won, st.prop.seq.length - 1)] || '') : x)(st.prop.seq[Math.min(g.won, st.prop.seq.length - 1)])}</span></div>` : ''}
        ${actor('robik', ROBIK.wait, sk ? 12 : st.guest ? 30 : st.prop ? 30 : 50, 88, 17, 'hover')}
        <div class="zcard ${sk ? 'side' : ''} ${g.phase !== 'play' ? 'done' : ''}" id="zcard" ${sk && g.phase !== 'play' ? 'hidden' : ''}><span class="zi">${g.phase !== 'play' ? '✔' : r.icon}</span><span class="zl">${r.label}</span></div>
        <div class="zrounds">${st.rounds.map((x, k) => `<span class="${k < g.won ? 'on' : k === g.round - 1 ? 'cur' : ''}">${k < g.won ? '⭐' : x.icon}</span>`).join('')}</div>
        ${world}${hud(S, L)}
        ${say(g.phase === 'done' ? 'Всё получилось! 🎉' : g.phase === 'between' ? '✔ ' + r.ok : r.icon + ' ' + r.label + '!')}
        <div class="lmeter zmeter"><div class="zband" style="left:${l0}%;width:${Math.max(2, l1 - l0)}%"></div><div class="lneedle" id="zneedle"></div><div class="lhold"><i id="zhold"></i></div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 92;
    }
    else if (scr === 'game' && S.game.kind === 'read') {
      // «Свет для чтения»: яркость держим в зелёной полосе — страницы листаются
      const g = S.game;
      h = `<div class="scr meas"><div class="bg" style="background-image:url(img/bg_light2_reading.jpg)"></div>${react(L, [62, 80])}
        ${actor('keeper', 'img/keeper.webp', 76, 95, 42, 'stand', 'data-depth="0.4" data-anim="gentle"')}
        ${actor('robik', ROBIK.happy, 40, 90, 15, 'hover')}
        <div class="book" id="book"><span class="bk">📖</span><div class="bpages">${Array.from({ length: g.need }, (_, k) => `<i class="${k < g.pages ? 'on' : ''}"></i>`).join('')}</div></div>
        ${world}${hud(S, L)}
        ${say(g.done ? 'Книжка прочитана! 📚' : 'Не темно и не слишком ярко 🔦')}
        <div class="lmeter"><div class="lz dark" style="width:${st.lo}%">🌑</div><div class="lz ok" style="width:${st.hi - st.lo}%">📖</div><div class="lz bright" style="width:${100 - st.hi}%">😵</div><div class="lneedle" id="lneedle"></div><div class="lhold"><i id="lhold"></i></div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 95;
    }
    else if (scr === 'game' && S.game.kind === 'rainbow') {
      // «Радуга после дождя»: дождик (дыхание) — потом ждём, пока высохнет, — полоска радуги
      const g = S.game, dry = g.phase === 'dry';
      h = `<div class="scr meas"><div class="bg" style="background-image:url(img/bg_meteo_hill.jpg)"></div>${react(L, [50, 40])}
        <div class="rainbow">${[0, 1, 2].map(k => `<i class="rb rb${k} ${k < g.won ? 'on' : ''}"></i>`).join('')}</div>
        <img class="cloud" id="cloud" src="img/cloud.webp" style="left:50%;top:30%" alt="">
        <div class="sun ${dry || g.phase === 'between' || g.phase === 'done' ? 'on' : ''}" id="sun">☀️</div>
        ${actor('robik', ROBIK.warm, 14, 94, 15, 'hover')}
        ${world}${hud(S, L)}
        ${say(g.phase === 'wet' ? 'Полоска ' + g.round + ' из ' + g.rounds + ' 🌬️ Дышите на меня!' : dry ? '☀️ Не дышим… ждём, пока высохнет' : g.phase === 'done' ? 'Радуга! 🌈' : 'Новая полоска! 🌈')}
        <div class="power"><span>${dry ? '☀️' : '🌧️'}</span><div class="pbar ${dry ? 'sunny' : ''}"><div id="pbar"></div></div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 95;
    }
    else if (scr === 'game' && S.game.kind === 'cloud') {
      const g = S.game, n = g.rounds;
      const xs = Array.from({ length: n }, (_, k) => n === 1 ? (sc.bed[0] + sc.bed[1]) / 2 : sc.bed[0] + (sc.bed[1] - sc.bed[0]) * k / (n - 1));
      h = `<div class="scr"><div class="bg" style="background-image:url(${sc.bg})"></div>
        <img class="cloud" id="cloud" src="img/cloud.webp" style="left:${sc.cloud[0]}%;top:${sc.cloud[1]}%" alt="">
        ${xs.map((x, k) => k < g.won ? `<img class="flower ${k === g.won - 1 && g.between ? 'grow' : ''}" src="img/flower.webp" style="left:${x}%;top:${sc.bedY}%" alt="">` : `<span class="sprout" style="left:${x}%;top:${sc.bedY}%">🥀</span>`).join('')}
        ${actor('robik', ROBIK.warm, sc.robik[0], sc.robik[1], 15, 'hover')}
        ${world}${hud(S, L)}
        ${say(g.between ? (g.won >= g.rounds ? 'Все цветы расцвели! 🌼' : '🌧️ Дождик! Передай Робика') : 'Тур ' + g.round + ' из ' + g.rounds + ' 🌬️ Дышите на меня!')}
        ${g.between && g.won < g.rounds ? howto('img/codex/howto_pass.webp', 'g') : ''}
        <div class="power"><span>☁️</span><div class="pbar"><div id="pbar"></div></div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 92; prev.bedXs = xs;
    }
    else if (scr === 'game' && S.game.kind === 'beam') {
      const g = S.game;
      h = `<div class="scr night"><div class="bg" style="background-image:url(${sc.bg})"></div>
        <div class="lamp" id="lamp" style="left:${sc.lamp[0]}%;top:${sc.lamp[1]}%"><div class="ray"></div><div class="glowc"></div></div>
        <img class="actor" data-actor="boat" data-mode="hover" data-x="24" data-y="${sc.boatY}" data-k="6" data-c="4" data-depth="0.2" src="img/boat.webp" style="height:9cqw" alt="">
        ${actor('robik', ROBIK.happy, 8, 90, 13, 'hover')}
        ${world}${hud(S, L)}
        ${say(g.done ? 'Кораблик в гавани! 🎉' : 'Мигайте фонариком! 🔦')}
        <div class="flashes" id="flashes">${Array.from({ length: g.need }, (_, k) => `<i class="${k < g.flashes ? 'on' : ''}"></i>`).join('')}</div>
        <div class="trail"><div class="tr-fill" id="trail"></div><span class="tr-r">⛵</span><span class="tr-c">🏠</span></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 95;
    }
    else if (scr === 'game' && S.game.kind === 'owl') {
      const g = S.game;
      h = `<div class="scr night"><div class="bg" style="background-image:url(${owlBg(sc.bg)})"></div>${owls()}
        <div class="cookie-goal">🍪</div>
        ${actor('robik', ROBIK.shh, 20, 88, 17, 'walk')}
        ${world}${hud(S, L)}
        ${say(g.done ? 'Ура, печенье!' : g.awake ? 'Ой! Совёнок проснулся…' : 'Тихо — я иду. Шумно — стою.')}
        <div class="gauge"><div class="arc"></div><div class="needle" id="needle"></div><div class="glab">🤫</div><div class="grab">📣</div></div>
        <div class="trail"><div class="tr-fill" id="trail"></div><span class="tr-r">👣</span><span class="tr-c">🍪</span></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 95;
    }
    else if (scr === 'game') {
      const g = S.game;
      h = `<div class="scr"><div class="bg" style="background-image:url(${sc.bg})"></div><div class="glow" id="glow"></div>
        ${actor('robik', ROBIK.cold, sc.robik[0], sc.robik[1], 22, 'hover')}
        <div class="ice" id="ice"><span class="crack"></span></div>
        <div class="thermo game"><div class="tube"><div class="fill" id="gfill"></div><div class="shine"></div></div><div class="bulb"></div></div>
        ${world}${hud(S, L)}
        <div class="rounds">${Array.from({ length: g.rounds }, (_, k) => `<span class="${k < g.won ? 'melt' : k === g.won ? 'cur' : ''}">${k < g.won ? '💧' : '🧊'}</span>`).join('')}</div>
        ${say(g.between ? (g.won >= g.rounds ? 'Весь лёд растаял! 🎉' : '💧 Растаяла! Передай Робика двумя руками') : 'Тур ' + g.round + ' из ' + g.rounds + ' 🔥 Грейте меня!')}
        ${g.between && g.won < g.rounds ? howto('img/codex/howto_pass.webp') : ''}
        <div class="power"><span>🔥</span><div class="pbar"><div id="pbar"></div></div></div>
        ${holdBtn('next', '▶')}</div>`;
      floor = 86;
    }
    else if (scr === 'sticker') {
      // страница дома: ряд на каждый урок (3 урока × 3 места), у каждого урока своя наклейка и свой счёт
      const PER = 3, got = RL.Journal.stickers();
      const rows = Object.values(RL.content).filter(x => x.house === L.house && !x.lab && /-\d+$/.test(x.id)).sort((a, b) => a.id.localeCompare(b.id, 'ru', { numeric: true })).slice(0, 3);
      const stk = (Lx, cls, style) => { const img = Lx.sticker && Lx.sticker.img, emo = !img && Lx.sticker && Lx.sticker.icon;
        return emo ? `<span class="stk emo ${cls}" style="${style}"><i>${emo}</i></span>` : `<img class="stk ${cls}" src="${img || 'img/sticker_fire.webp'}" style="${style}" alt="">`; };
      let placed = '', fly = '';
      rows.forEach((Lx, r) => { const c = Math.min(got[Lx.id] || 0, PER), mine = Lx.id === L.id, k = mine ? Math.max(1, c) : c;
        for (let j = 0; j < k; j++) { const [x, y] = SLOTS[r * PER + j]; if (mine && j === k - 1) fly = stk(Lx, 'fly', `--tx:${x}%;--ty:${y}%`); else placed += stk(Lx, 'placed', `left:${x}%;top:${y}%`); } });
      const n = Math.min(got[L.id] || 1, PER), kinds = rows.filter(x => got[x.id] || x.id === L.id).length;
      h = `<div class="scr"><div class="bg" style="background-image:url(img/bg_sticker.jpg)"></div>
        ${placed}${fly}
        <div class="note"><div class="nt">Мы узнали!</div>${formula(L, S) || `<div class="nb">${found(L, S) || st.say.split('!')[0].replace(/^Мы узнали:\s*/, '').replace(/^./, c => c.toUpperCase()) + '!'}</div>`}
          <div class="nc">${HOUSES.find(x => x.id === L.house).name}: «${(L.sticker && L.sticker.name) || 'наклейка'}» <b>${n}</b> из ${PER}${rows.length > 1 ? ` · уроков дома <b>${kinds}</b> из ${rows.length}` : ''}</div></div>
        ${actor('robik', ROBIK.happy, 91, 96, 13, 'hover')}
        ${world}${hud(S, L)}
        ${holdBtn('tomap', '🗺️', 'home2')}</div>`;
      emit = [{ type: 'dust', x0: 10, x1: 90, y0: 10, y1: 90, rate: 4, color: '255,230,150' }];
    }
    // имитация видна всем: педагог не спутает её с настоящим замером
    const zoneUp = scr === 'game' && S.game && S.game.kind === 'zone' ? ' up' : '';   // в игре «зона» внизу шкала — метка над ней
    const DSo = RL.DevSens, devOffer = S && L && Snr.source === 'sim' && !Snr.lost && DSo && Snr.hw !== 'sim' && Snr.hw !== 'robik' && (DSo.MOBILE || Snr.hw === 'phone') && DSo.can(Snr.channel) && DEVON[Snr.channel];
    if (devOffer && /^(measure|lab|game)$/.test(scr)) h += `<button class="simtag devon${zoneUp}" id="devon" title="Мерить датчиком этого устройства">${DEVON[Snr.channel]}</button>`;
    else if (S && L && Snr.source === 'sim' && /^(measure|lab|game)$/.test(scr)) h += '<div class="simtag' + zoneUp + '" title="Показания придумывает симулятор, а не прибор">🎭 имитация</div>';
    // пульс и pH по камере устройства: детям видно, что делать
    if (S && L && Snr.devKind === 'ppg' && /^(measure|lab|game)$/.test(scr) && !(RL.DevSens.state.finger && RL.DevSens.state.bpm)) h += camHint(RL.DevSens.state.finger ? 'beat' : 'ppg', scr);
    if (S && L && Snr.devKind === 'color' && /^(measure|lab|game)$/.test(scr) && !RL.DevSens.state.finger) h += camHint('color', scr);
    if (S && L && scr === 'lab' && S.lab && /^(mic|cam|als)$/.test(Snr.devKind || '')) {
      if (labHint.s !== S || labHint.kind !== Snr.devKind) { labHint = { s: S, kind: Snr.devKind, t: performance.now() }; setTimeout(() => { if (E.state === labHint.s) renderStage(E.state, E.lesson); }, 12100); }
      if (!S.lab.count && performance.now() - labHint.t < 12000) h += camHint(Snr.devKind === 'mic' ? 'mic' : Snr.devKind === 'als' ? 'als' : 'light', scr);
    }
    if (S && S.lostPause) h += `<div class="pause lost"><div class="pbox wood"><i class="rope r1"></i><i class="rope r2"></i><img src="img/robik_think.webp" alt=""><div><b>Ой, прибор!</b><small>Он перестал отвечать. Ждём педагога…</small></div></div></div>`;
    else if (S && S.paused) h += `<div class="pause"><div class="pbox wood"><i class="rope r1"></i><i class="rope r2"></i><img src="img/robik_sneak.webp" alt=""><div><b>Пауза</b><small>Ждём педагога…</small></div></div></div>`;
    h += `<div class="subs" id="subs">${RL.Voice.last || ''}</div>`;
    // тот же экран перерисовывается: значки, что уже были (звёзды раундов, страницы, галочки, корона, наклейка), не «выпрыгивают» заново
    const POP = ['.rounds span', '.zrounds span', '.bpages i', '.rhythm i', '.cond .check', '.crown', '.zprop span', '.note', '.stk', '.hero-st', '.camhint'];
    const sig = el => Array.prototype.indexOf.call(el.parentNode.children, el) + '|' + el.outerHTML.slice(0, 160);
    if (!keep) window.__votesShown = {};
    const oldPop = keep ? POP.map(sel => new Set([...stage.querySelectorAll(sel)].map(sig))) : null;
    if (eyeGym) h += '<div class="eyegym"><canvas class="hud"></canvas><img src="img/robik_happy.webp" alt=""></div>';
    stage.innerHTML = h; stage.dataset.lv = E.level;
    sayTick(true);   // тот же текст уже свёрнут — новое облачко сразу маленькое, без вспышки
    // режим фокуса: идёт задание — сцена чуть приглушена, верхняя полоса бледнее; ярко то, с чем действуем
    const focus = !!(S && L && !eyeGym && (/^(measure|lab)$/.test(scr) || (scr === 'game' && S.game && !S.game.done && !S.game.between)));
    stage.classList.toggle('focus', focus);
    if (scr !== 'map') { const v = document.createElement('div'); v.className = 'focusveil' + (focus ? ' on' : '') + (focus === focusWas ? ' still' : ''); stage.appendChild(v); if (focus !== focusWas) requestAnimationFrame(() => v.classList.remove('still')); }
    focusWas = focus;
    if (eyeGym && RL.EyeGym) RL.EyeGym.attach(stage.querySelector('.eyegym'));
    if (oldPop) POP.forEach((sel, i) => stage.querySelectorAll(sel).forEach(el => { if (oldPop[i].has(sig(el))) el.style.animation = 'none'; }));
    stage.classList.toggle('nosubs', !subsOn);
    if (keep) stage.querySelectorAll('.say, .scr').forEach(s => s.classList.add('still'));   // тот же экран: без повторного «появления» (вспышки и зума)
    // живой фон домика (v37): растения, вода, огонь, свет — WebGL-слой и частицы фона
    const sbg = scr !== 'map' && RL.SceneFX && stage.querySelector('.scr > .bg');
    if (sbg) { const url = (/url\(["']?([^"')]+)/.exec(sbg.style.backgroundImage) || [])[1]; if (url && RL.SceneFX.attach(sbg, url)) emit = emit.concat(RL.SceneFX.emitters(url)); }
    W.attach(stage, { emitters: emit, floor, keep });
    const calm = scr === 'measure' || scr === 'lab' || (scr === 'game' && S.game && S.game.kind === 'drum');   // идёт замер или «Повтори ритм»: музыка и фон тише, барабан и хлопки слышно
    RL.Music.calm = calm;
    const amb = L && L.lab ? ambience(RL.content[L.base], 'measure') : ambience(L, scr);
    if (calm) for (const k in amb) amb[k] *= 0.4;
    RL.Amb.scene(amb);
    // музыка: тема карты, тема домика на занятии, своя — в лаборатории, весёлая — в игре, торжественная — на наклейке
    if (eyeGym) { RL.Music.play(''); RL.Amb.scene({}); } else   // гимнастика для глаз — своя музыка-шкатулка (js/eyegym.js)
    if (scr === 'arcade' && S.arcade === 'bird') { RL.Music.play(''); RL.Amb.scene({}); } else   // «Птичка» слушает голос — музыка не мешает
    if (L && L.channel === 'sound' && (Snr.devKind === 'mic' || (Snr.usbInfo && Snr.usbInfo.dev === 'sound')) && /^(measure|lab|game)$/.test(scr)) { RL.Music.play(''); RL.Amb.scene({}); } else   // микрофон самого планшета: музыка и фон звучали бы громче детей
    RL.Music.play(!L ? 'map' : L.lab ? 'lab' : scr === 'game' ? 'game_' + L.house : scr === 'sticker' ? 'sticker' : scr === 'compare' || scr === 'explain' ? 'discovery' : 'house_' + L.house + (/-2$/.test(L.id) ? '2' : ''));   // у вторых уроков своя тема (house_heat2 …)
    lastMood = ''; updateLive(true);
    requestAnimationFrame(() => stage.querySelectorAll('.col').forEach(b => b.style.height = b.dataset.h));
    effects(S, L, scr);
    prev = Object.assign(prev, { screen: scr, lesson: L && L.id, i: S && S.i, results: S && Object.keys(S.results || {}).length, won: S && S.game ? S.game.won : 0, marks: S && S.lab ? S.lab.count : 0 });
  }

  // мир плавно отвечает показанию: тепло — оранжевое свечение вокруг Робика, холод — синий иней,
  // свет — вся комната светлеет, влажность — туман, звук — кольца (они уже есть). Без ступенек.
  function react(L, at) { return `<div class="react ${CV[L.channel] ? 'ch-' : ''}${L.channel}" id="react" style="--x:${at[0]}%;--y:${at[1] - 12}%"></div>`; }
  function reactLevel(ch, v) {
    if (ch === 't') return Math.max(-1, Math.min(1, (v - 24) / 9));          // −1 холодно … +1 горячо
    if (ch === 'light') return Math.max(0, Math.min(1, v / 95));
    if (ch === 'rh') return Math.max(0, Math.min(1, (v - 40) / 50));
    if (CV[ch]) return Math.max(0, Math.min(1, (v - CV[ch].lo) / (CV[ch].hi - CV[ch].lo)));
    return Math.max(0, Math.min(1, (v - 35) / 45));
  }

  // что получилось у группы на самом деле (по замеру, а не по сценарию)
  // итог-картинка: условия по порядку замера, победитель с короной; подпись — 2–3 слова из winShort
  function formula(L, S) {
    const m = L.steps.find(x => x.type === 'measure'), c = L.steps.find(x => x.type === 'compare'); if (!m || !c || !S.winner) return '';
    const got = m.conditions.filter(x => !x.baseline && S.results[x.key] != null); if (got.length < 2) return '';
    const asc = c.rule === 'min', tie = S.winner === 'tie';
    got.sort((a, b) => asc ? S.results[a.key] - S.results[b.key] : S.results[b.key] - S.results[a.key]);
    const pic = x => has(x.img) ? `<img src="${x.img}" alt="">` : `<span class="fi">${x.icon}</span>`;
    const cap = tie ? (c.tieShort || '') : ((c.winShort && c.winShort[S.winner]) || '');
    return `<div class="formula n${got.length}">${got.map((x, k) => `<div class="fq ${k === 0 && !tie ? 'win' : ''}">${k === 0 && !tie ? '<span class="fc">👑</span>' : ''}${pic(x)}<small>${x.label}</small></div>`).join(`<b class="fgt">${tie ? '=' : '›'}</b>`)}</div>
      <div class="fcap">${capText(cap, tie ? '' : got[0].label)}</div>`;
  }
  // подпись итога: слова из winShort без значков, с названием победителя из замера («Три книжки — дальше всех!»)
  const capText = (cap, label) => { const w = (cap.split('!')[0] || '').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍]/gu, '').replace(/\s+/g, ' ').trim(); if (!w) return label ? label + '!' : '';
    return label && !w.toLowerCase().includes(label.toLowerCase()) ? `${label} — ${w}!` : w.replace(/^./, c => c.toUpperCase()) + '!'; };
  // «Горка для машинки»: машинка съезжает с горки и катится по полу на столько, сколько показывает датчик расстояния (v44)
  const RAMP = { low: { w: 1197, h: 292, p0: [17.2, 7.0], p1: [99.9, 83.4] }, mid: { w: 1201, h: 465, p0: [16.5, 7.6], p1: [99.9, 92.5] }, high: { w: 1185, h: 695, p0: [18.0, 7.7], p1: [99.8, 95.0] } };
  let rampRaf = 0;
  function rampCar() {
    cancelAnimationFrame(rampRaf);
    const car = $('#rcar'), box = $('#rampbox'); if (!car || !box) return;
    const R = RAMP[box.dataset.r], ang = Math.atan2((R.p1[1] - R.p0[1]) * R.h, (R.p1[0] - R.p0[0]) * R.w) * 180 / Math.PI;
    const FLOOR = 20 / (R.w * .017) * 100;   // пол от конца горки (~75 %) до 95 % сцены, в % ширины горки
    let s = 0, sp = 0, last = performance.now();
    const place = () => { const on = s <= 1, k = Math.min(1, s), x = on ? R.p0[0] + (R.p1[0] - R.p0[0]) * k : R.p1[0] + (s - 1) * FLOOR, y = on ? R.p0[1] + (R.p1[1] - R.p0[1]) * k : 100;
      car.style.left = x + '%'; car.style.top = y + '%'; car.style.transform = `translate(-50%, -100%) rotate(${on ? ang * Math.min(1, k * 12) : 0}deg)`; };
    const tick = t => {
      if (!car.isConnected) return; const dt = Math.min(.05, (t - last) / 1000); last = t;
      const S = E.state, base = S && S.start != null ? S.start : Snr.value, d = Snr.value - base;
      const tgt = d < 4 ? 0 : 1 + Math.min(1, d / 180);
      if (tgt > s) { sp = Math.min(2.4, sp + (s < 1 ? 3.5 : 0.6) * dt); s = Math.min(tgt, s + Math.max(sp, (tgt - s) * 2.5) * dt); }
      else { sp = 0; s += (tgt - s) * (1 - Math.exp(-dt * 3)); }
      place(); rampRaf = requestAnimationFrame(tick); };
    place(); rampRaf = requestAnimationFrame(tick);
  }
  const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  function found(L, S) { const c = L.steps.find(x => x.type === 'compare'); const f = c && c.found && S.winner && c.found[S.winner]; return f ? f + '!' : ''; }

  // фон сцены: какие петли звучат на каком экране
  function ambience(L, scr) {
    if (!L || scr === 'map') return { meadow: 1 };
    if (scr === 'sticker') return { meadow: 0.7 };
    if (L.house === 'heat') return scr === 'intro' || scr === 'game' ? { winter: 1 } : { fireplace: 1 };
    if (L.house === 'weather') return scr === 'intro' || scr === 'game' ? { meadow: 1 } : { meadow: 0.5 };
    if (L.house === 'light') return scr === 'intro' ? { winter: 0.6, night: 0.5 } : scr === 'game' ? { night: 1 } : { fireplace: 0.8 };
    return scr === 'intro' || scr === 'game' ? { night: 1 } : { tower: 1 };
  }

  // события сцены: физика и звук
  function effects(S, L, scr) {
    if (!S) return;
    const enter = prev.screen !== scr || prev.i !== S.i;
    if (prev.screen !== scr) Sfx.whoosh();
    if (scr === 'measure') rampCar();
    if (scr === 'arcade' && !S.arcade && RL.Arcade) RL.Arcade.preload();
    if (scr === 'arcade' && S.arcade && RL.Arcade) RL.Arcade.attach($('#arccv'), S.arcade, S.arcN, S.arcLevel); else if (RL.Arcade && RL.Arcade.on && scr !== 'arcade') RL.Arcade.stop();
    if (scr === 'map') { mapLife(); const mg = $('#mapgl'); if (mg) RL.MapFX.attach(mg, 'img/map_empty.jpg?v=36'); const ml = $('#maplife'); if (ml) RL.MapLife.attach(ml); }   /* новые актёры после перерисовки — снова в прогулку */
    const rob = W.actor('robik');
    if (enter && rob && scr === 'intro') { rob.x = -12; const k = rob.k, c = rob.c; rob.k = 4; rob.c = 4; rob.goto(rob.home.x, rob.home.y); setTimeout(() => { rob.k = k; rob.c = c; }, 4500); }   // Робик сам приходит в кадр под рассказ
    else if (enter && rob) { rob.y -= 18; rob.vy = 20; }                             // Робик «влетает» в кадр
    // Алиса и Тим приходят на экран пешком: из-за края к своему месту, потом машут
    if ((scr === 'guess' || scr === 'compare') && enter) ['asya', 'tim'].forEach((w, k) => { const a = W.actor(w); if (!a || !a.rig) return;
      const home = a.x; a.x = home + (w === 'asya' ? -22 : 22); a.walkTo(home, 15);
      if (scr === 'guess') setTimeout(() => a.gesture('wave', 1.6), 1300 + k * 200); });
    const nres = Object.keys(S.results || {}).length;
    if (scr === 'measure' && nres > (prev.results || 0) && prev.screen === 'measure') { Sfx.success(); W.burst(16, 30, ['⭐', '✨', '🌟'], 14); rob && rob.hop(1); }
    if (scr === 'lab' && S.lab.count > (prev.marks || 0) && prev.screen === 'lab') { Sfx.success(); W.burst(86, 40, ['📌', '✨', '⭐'], 12); if (rob) { rob.hop(1); rob.gesture('nod', 1.2); } }
    if (scr === 'compare' && enter && !stage.querySelector('.col:not(.miss)')) { const r = W.actor('robik'); if (r) { r.goto(50, 52);   /* над пустыми столбиками, не заслоняет их */ r.gesture && r.gesture('think', 2); } }
    else if (scr === 'compare' && enter) {
      const cst = L.steps[S.i], why = cst.why && cst.why[S.winner];
      if (why) setTimeout(() => {
        const sy = stage.querySelector('.say'); if (!sy || E.state.screen !== 'compare') return;
        sy.classList.add('why'); sy.innerHTML = (has(why.img) ? `<img class="whyimg" src="${why.img}" alt="">` : '<img src="img/robik_think.webp" alt="">') + `<span>${why.ask || why.text}</span>`;   // вопрос детям, а не готовый ответ
        Sfx.pop();
      }, 6500);
      setTimeout(() => {
        Sfx.fanfare(); W.confetti();
        const r = W.actor('robik'); const k = prev.compareWin;
        if (r) k >= 0 ? r.goto(prev.compareX[k] + 8.5, 84) : r.goto(50, 74);
        const hero = prev.compareWho && W.actor(prev.compareWho);
        const other = prev.compareWho && W.actor(prev.compareWho === 'asya' ? 'tim' : 'asya'); if (other) other.gesture('clap', 3);
        if (!hero) ['asya', 'tim'].forEach(w => W.actor(w) && W.actor(w).gesture('cheer', 2.5));
        if (hero) { hero.gesture('cheer', 3.4); RL.Voice.append(prev.compareWho === 'asya' ? 'Ура! Я была права!' : 'Ура! Я угадал!', prev.compareWho); let n = 0; const id = setInterval(() => { hero.hop(1.2); if (++n > 4) clearInterval(id); }, 650); }
      }, 1200);
    }
    if (scr === 'game' && S.game && S.game.won > (prev.won || 0) && S.game.kind === 'cloud') {
      const sc = SCENES[L.id].game, x = prev.bedXs ? prev.bedXs[S.game.won - 1] : 50;
      Sfx.chime(); for (let k = 0; k < 6; k++) setTimeout(() => W.drops(x - 6 + Math.random() * 12, sc.cloud[1] + 8, 10), k * 180);
      setTimeout(() => W.burst(x, sc.bedY - 6, ['🌼', '✨', '⭐'], 10, 10), 900); rob && rob.hop(1.2); rob && rob.gesture('cheer', 1.6);
    }
    if (scr === 'game' && S.game && S.game.won > (prev.won || 0) && S.game.kind === 'ice') { Sfx.melt(); RL.Amb.sfx('ice', 0.8); W.shards(53, 62, 14); W.drops(53, 70, 14); rob && rob.hop(1.4); }
    if (scr === 'game' && S.game && S.game.kind === 'owl' && S.game.done && !prev.owlDone) { Sfx.fanfare(); W.burst(85, 70, ['🍪', '⭐', '✨'], 16); }
    prev.owlDone = scr === 'game' && S.game && S.game.done;
    const G = scr === 'game' && S.game;
    if (G && G.kind === 'drum') {
      const shum = W.actor('shum');
      if (G.phase === 'listen' && G.beat > (prev.beat || 0)) { Sfx.drum(); W.burst(66, 70, ['🥁', '✨'], 4, 10); if (shum) { shum.hop(0.5); shum.gesture && shum.gesture('nod', 0.4); } }
      if (G.phase === 'clap' && G.count > (prev.count || 0)) { Sfx.pop(); W.burst(26, 70, G.count > G.need ? ['❗'] : ['👏', '⭐'], 5, 12); rob && rob.hop(0.6); }
      if (G.phase === 'judge' && prev.phase !== 'judge') { const r = G.results[G.round - 1]; if (r && r.ok) { Sfx.success(); W.burst(50, 40, ['⭐', '🌟', '✨'], 12); shum && shum.gesture && shum.gesture('cheer', 2); } else Sfx.whoosh(); }
      if (G.phase === 'done' && prev.phase !== 'done') { Sfx.fanfare(); W.confetti(); shum && shum.gesture && shum.gesture('cheer', 3); }
    }
    if (G && G.kind === 'zone' && G.won > (prev.zwon || 0)) { const r = L.steps[S.i].rounds[G.won - 1]; Sfx.success(); W.burst(50, 30, [r.icon, '⭐', '✨'], 10); rob && rob.hop(1); const gu = W.actor('shum'); gu && gu.gesture && gu.gesture('cheer', 1.6); if (G.phase === 'done') { Sfx.fanfare(); W.confetti(); } }
    prev.zwon = G && G.kind === 'zone' ? G.won : 0;
    if (G && G.kind === 'read' && G.pages > (prev.pages || 0)) { Sfx.star(); W.burst(50, 52, ['📄', '✨'], 5, 10); const kp = W.actor('keeper'); kp && kp.gesture && kp.gesture('nod', 1); if (G.done) { Sfx.fanfare(); W.confetti(); } }
    if (G && G.kind === 'kitten' && G.won > (prev.won || 0)) { Sfx.chime(); W.burst(66, 70, ['❄️', '💨'], 8, 12); }
    if (G && G.kind === 'kitten' && G.phase === 'cool' && prev.phase !== 'cool') { Sfx.pop(); rob && rob.goto(52, 86); }
    if (G && G.kind === 'rainbow' && G.won > (prev.won || 0)) { Sfx.chime(); W.burst(50, 35, ['🌈', '✨', '⭐'], 12); if (G.phase === 'done') { Sfx.fanfare(); W.confetti(); } rob && rob.hop(1.2); }
    if (G && G.kind === 'rainbow' && G.phase === 'dry' && prev.phase !== 'dry') { for (let k = 0; k < 6; k++) setTimeout(() => W.drops(42 + Math.random() * 16, 38, 10), k * 160); }
    prev.beat = G ? G.beat : 0; prev.count = G ? G.count : 0; prev.pages = G ? G.pages : 0; prev.phase = G ? G.phase : '';
    if (scr === 'sticker' && enter) { setTimeout(() => { Sfx.chime(); W.confetti(70); const r = W.actor('robik'); if (r) { r.hop(1.3); r.gesture('cheer', 2.5); } }, 1300); }
  }

  // ---------- живые элементы ----------
  let lastMood = '', lastAwake = false, lastFlashes = 0, lastRec = 0;
  function updateLive(force) {
    const S = E.state, L = E.lesson, v = Snr.value;
    const tf = $('#tfill'); if (tf) { const p = Math.max(3, Math.min(100, (v - 15) / 25 * 100)); tf.style.height = p + '%'; const cold = v < 26; tf.classList.toggle('coldf', cold); const b = $('#tbulb'); if (b) b.classList.toggle('coldf', cold); }
    const tv = $('#tval'); if (tv) tv.textContent = fmtV(v, L);
    const vb = $('#vubars'); if (vb) { const on = Math.round(Math.max(0, Math.min(1, L && CV[L.channel] ? (v - CV[L.channel].lo) / (CV[L.channel].hi - CV[L.channel].lo) : L && L.channel === 'rh' ? (v - 30) / 65 : L && L.channel === 'light' ? v / 100 : (v - 30) / 55)) * 14); vb.querySelectorAll('i').forEach((el, k) => el.classList.toggle('on', k < on)); }
    // Робик меняет спрайт по настроению; громко — подскакивает
    const rob = W.actor('robik');
    if (S && S.screen === 'lab' && S.lab) {
      const lab = S.lab, a = $('#recmax'), b = $('#recmin');
      if (a) a.textContent = fmtV(lab.max, L); if (b) b.textContent = fmtV(lab.min, L);
      if (lab.rec && lab.rec.at !== lastRec) {   // новый рекорд: вспышка у своей строки
        lastRec = lab.rec.at; const el = lab.rec.kind === 'max' ? a : b;
        if (el) { const row = el.parentElement; row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash'); }
        Sfx.chime(); W.burst(86, lab.rec.kind === 'max' ? 20 : 30, lab.rec.kind === 'max' ? ['⬆️', '✨'] : ['⬇️', '✨'], 6, 10);
      }
      const sy = $('#saytext'); if (sy && S.reaction && sy.dataset.t !== S.reaction) { sy.dataset.t = S.reaction; sy.textContent = S.reaction; }
    }
    if (rob && S && (S.screen === 'measure' || S.screen === 'lab')) {
      const mood = moodOf(device.eyes);
      if (mood !== lastMood) { look(rob, ROBIK[mood], mood); if (lastMood) rob.poke(0, mood === 'loud' ? -40 : -15); lastMood = mood; }
      rob.shiver = mood === 'cold' ? 0.6 : mood === 'loud' ? 0.9 : 0;
    }
    if (rob && S && S.screen === 'intro') rob.shiver = moodOf(device.eyes) === 'cold' || (L && L.id === 'heat-1') ? 0.5 : 0;   /* во втором уроке Робик не мёрзнет */
    // голоса: звёзды над карточками
    if (S && S.screen === 'guess') {
      const total = Object.values(S.votes).reduce((a, b) => a + b, 0);
      // много голосов — «⭐ × 12», а не лента звёзд через весь экран
      document.querySelectorAll('[data-votes]').forEach(el => { const n = S.votes[el.dataset.votes] || 0; if (+el.dataset.n !== n) { const was = el.dataset.n !== undefined ? +el.dataset.n : Math.min(n, (window.__votesShown || {})[el.dataset.votes] || 0); el.dataset.n = n; (window.__votesShown = window.__votesShown || {})[el.dataset.votes] = n; el.innerHTML = !n ? '<em>нет голосов</em>' : n > 8 ? `<i${was === n ? ' style="animation:none"' : ''}>⭐</i><b class="vn">× ${n}</b>` : '<i style="animation:none">⭐</i>'.repeat(Math.min(was, n)) + '<i>⭐</i>'.repeat(Math.max(0, n - was)); } });
      document.querySelectorAll('[data-meter]').forEach(el => el.style.width = (total ? (S.votes[el.dataset.meter] || 0) / total * 100 : 0) + '%');
    }
    const re = $('#saytext'); if (re && S && S.screen === 'measure' && S.reaction && re.dataset.t !== S.reaction) { re.dataset.t = S.reaction; re.textContent = S.reaction; }
    // кольцо удержания вокруг Робика: заполняется, пока показание ровное
    const hr = $('#holdring');
    if (hr && rob && S) {
      const sr = stage.getBoundingClientRect(), ar = rob.el.getBoundingClientRect(), d = ar.height * 1.12;
      hr.style.width = hr.style.height = d + 'px';
      hr.style.left = (ar.left + ar.width / 2 - sr.left) + 'px'; hr.style.top = (ar.top + ar.height / 2 - sr.top) + 'px';
      const p = S.holdP || 0; $('#holdprog').style.strokeDashoffset = 100 - p * 100;
      hr.classList.toggle('on', p > 0.02); hr.classList.toggle('same', !!S.same && p < 1); hr.classList.toggle('full', p >= 1);
    }
    if (S && S.screen !== 'map') starsLive(S);
    if (S && S.screen === 'game' && S.game && S.game.kind === 'ice') {
      const p = S.game.between ? 1 : S.game.progress;
      const ice = $('#ice'); if (ice) { ice.style.opacity = (1 - p) * 0.95; ice.style.transform = `scale(${1 - p * 0.25})`; ice.classList.toggle('cracking', p > 0.4); }
      const gl = $('#glow'); if (gl) gl.style.opacity = p;
      const gf = $('#gfill'); if (gf) gf.style.height = (8 + p * 92) + '%';
      const pb = $('#pbar'); if (pb) pb.style.width = p * 100 + '%';
      if (rob) { rob.shiver = p < 1 ? 0.5 * (1 - p) : 0; const want = p >= 1 ? ROBIK.happy : p > 0.5 ? ROBIK.warm : ROBIK.cold; look(rob, want); }
    }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'owl') {
      const g = S.game, st = L.steps[S.i];
      if (rob) { rob.goto(20 + g.pos * 62, 88 - g.pos * 6); rob.shiver = g.zone === 'loud' ? 0.8 : 0; const want = g.done ? ROBIK.happy : g.zone === 'loud' || g.awake ? ROBIK.loud : ROBIK.shh; look(rob, want); }
      const lv = Math.max(0, Math.min(1, (v - 35) / 50)); const nd = $('#needle'); if (nd) nd.style.transform = `rotate(${-80 + lv * 160}deg)`;
      const tr = $('#trail'); if (tr) tr.style.width = g.pos * 100 + '%';
      const owlet = W.actor('owlet');
      if (owlet) {
        owlet.shiver = g.wake * 1.2; owlet.breathe = 2.6 + g.wake * 6;
        const st = g.awake ? 'awake' : g.wake > 0.45 ? 'half' : 'sleep';
        if (owlet.rig) {   // скелетный совёнок: меняем «костюм», ширина корзинки остаётся прежней
          const want = 'owlet_' + st;
          if (owlet.rigName !== want && RL.Rig.has(want)) { owlet.setRig(want); const cv = owlet.el; owlet.el.style.height = (16.25 * cv.height / cv.width) + 'cqw'; owlet.hop(0.35); }
          owlet.rig.look = Math.max(-1, Math.min(1, ((rob ? rob.x : 50) - 85) / 40));
        }
        const par = W.actor('parents');
        if (par && par.rig) { par.rig.peek = g.awake || g.zone === 'loud' ? 0.65 : g.zone === 'mid' ? 0.25 : 0; /* сонно приоткрывают, не таращатся */ par.rig.look = Math.max(-1, Math.min(1, ((rob ? rob.x : 50) - 16) / 35)); }
        const want = g.awake ? 'img/codex/owlet_awake.webp' : g.wake > 0.45 ? 'img/codex/owlet_half.webp' : 'img/owlet.webp';
        const src = has(want) ? want : 'img/owlet.webp'; if (!owlet.rig && !owlet.el.src.endsWith(src)) {
          // ширина корзинки одна и та же, высота — по пропорциям картинки (у проснувшегося над головой искры)
          owlet.el.onload = () => { const e = owlet.el; e.style.height = (16.25 * e.naturalHeight / e.naturalWidth) + 'cqw'; };
          owlet.el.src = src; owlet.hop(0.35);
        }
        if (g.wake > 0.5 && !g.awake && Math.random() < 0.03) W.burst(86, 14, ['❔', '💭'], 1, 6);
      }
      const zz = W.emitter('zzz'); if (zz) zz.rate = g.awake ? 0 : 0.6 * (1 - g.wake);
      if (g.awake && !lastAwake) { owlet && owlet.hop(0.6); W.burst(86, 16, ['❗', '💢'], 4, 15); Sfx.pop(); }
      lastAwake = g.awake;
      const sy = $('#saytext'); if (sy && !g.done) { const t = g.awake ? 'Ой! Совёнок проснулся… Тсс!' : g.zone === 'loud' ? 'Слишком громко! Я стою…' : g.zone === 'mid' ? 'Потише… совёнок ворочается' : 'Тихо — я иду!'; if (sy.dataset.t !== t) { sy.dataset.t = t; sy.textContent = t; } }
    }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'cloud') {
      const p = S.game.between ? 1 : S.game.progress, cl = $('#cloud');
      if (cl) { cl.style.transform = `translate(-50%,-50%) scale(${0.35 + p * 0.75})`; cl.style.filter = `brightness(${1 - p * 0.35}) drop-shadow(0 1cqw 1.4cqw rgba(0,0,0,.25))`; }
      const pb = $('#pbar'); if (pb) pb.style.width = p * 100 + '%';
      if (rob) look(rob, '', S.game.between ? 'happy' : p > 0.5 ? 'happy' : 'warm');
    }
    const rx = $('#react'); if (rx && L) { const k = reactLevel(L.channel, v); rx.style.setProperty('--p', k.toFixed(3)); if (L.channel === 'light') { const bg = rx.previousElementSibling; if (bg) bg.style.filter = `brightness(${(0.55 + k * 0.6).toFixed(3)}) saturate(${(0.7 + k * 0.4).toFixed(3)})`; } }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'kitten') {
      const g = S.game, p = g.phase === 'warm' ? g.progress : g.phase === 'cool' ? g.progress : 1;
      const pb = $('#pbar'); if (pb) pb.style.width = p * 100 + '%';
      const kt = $('#ktimer'); if (kt) kt.textContent = Math.floor(g.secs);
      const gl = $('#glow'); if (gl) gl.style.opacity = g.phase === 'warm' ? g.progress * 0.8 : g.phase === 'cool' ? (1 - g.progress) * 0.8 : 0;
      if (rob) { rob.shiver = g.phase === 'warm' ? 0.5 * (1 - g.progress) : 0; look(rob, '', g.phase === 'warm' ? (g.progress > 0.5 ? 'warm' : 'cold') : g.phase === 'cool' ? 'warm' : 'cold'); }
      const zz = W.emitter('zzz'); if (zz) zz.rate = g.phase === 'cool' ? 0.7 : 0;
    }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'zone') {
      const g = S.game, st = L.steps[S.i], [a, b] = st.scale || [0, 100];
      const nd = $('#zneedle'); if (nd) nd.style.left = Math.max(0, Math.min(100, (v - a) / (b - a) * 100)) + '%';
      const zh = $('#zhold'); if (zh) zh.style.width = (g.phase === 'play' ? Math.min(1, g.hold / (st.holdSec || 2.5)) : 1) * 100 + '%';
      const zc = $('#zcard'); if (zc) zc.classList.toggle('lit', g.zone === 'ok' || g.phase !== 'play');
      const lift = g.phase !== 'play' ? 1 : Math.min(1, g.hold / (st.holdSec || 2.5));
      const zht = $('#zheart'); if (zht) zht.style.setProperty('--dur', (60 / Math.max(40, Math.min(200, v))).toFixed(3) + 's');
      const zcr = $('#zcrate'); if (zcr) { const hk = st.hook || [34, 4], y = 90 - lift * (54 - hk[1]); zcr.style.top = y + '%'; const rp = $('#zrope'); if (rp) rp.style.height = Math.max(0, y - hk[1] - 25) + '%'; zcr.classList.toggle('sway', g.zone !== 'ok' && g.phase === 'play'); }
      const zrd = $('#zrider'); if (zrd) { zrd.style.left = Math.max(0, Math.min(100, (v - a) / (b - a) * 100)) + '%'; zrd.classList.toggle('ok', g.zone === 'ok'); }
      const zlq = $('#zliq'); if (zlq) { const t = Math.max(0, Math.min(14, v)), hue = t < 7 ? t / 7 * 120 : 120 + (t - 7) / 7 * 160; zlq.style.background = `linear-gradient(180deg, hsl(${hue.toFixed(0)} 80% 62%), hsl(${hue.toFixed(0)} 75% 45%))`; zlq.style.height = (40 + lift * 30) + '%'; }
      const zl = $('#zlamp'); if (zl) { zl.style.setProperty('--b', Math.max(0, Math.min(1, v / 85))); zl.classList.toggle('on', v >= 45); }
      const hiMood = { t: 'warm', light: 'bright', sound: 'loud', rh: 'cold' }[L.channel] || CV[L.channel].hiMood;
      if (rob) look(rob, '', g.phase !== 'play' || g.zone === 'ok' ? 'happy' : g.zone === 'high' ? hiMood : 'wait');
      const sy = $('#saytext'); if (sy && g.phase === 'play') { const r = st.rounds[g.round - 1]; const t = g.zone === 'ok' ? r.icon + ' Как раз! Держим…' : st.lines[g.zone]; if (sy.dataset.t !== t) { sy.dataset.t = t; sy.textContent = t; } }
    }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'read') {
      const g = S.game, st = L.steps[S.i], nd = $('#lneedle'); if (nd) nd.style.left = Math.max(0, Math.min(100, v)) + '%';
      const lh = $('#lhold'); if (lh) lh.style.width = Math.min(1, g.hold / (st.pageSec || 2.5)) * 100 + '%';
      const bk = $('#book'); if (bk) { bk.classList.toggle('lit', g.zone === 'ok'); bk.classList.toggle('glare', g.zone === 'bright'); }
      if (rob) look(rob, '', g.done ? 'happy' : g.zone === 'bright' ? 'bright' : g.zone === 'ok' ? 'happy' : 'wait');
      const sy = $('#saytext'); if (sy && !g.done) { const t = g.zone === 'ok' ? 'Как раз! Читаем… 📖' : g.zone === 'bright' ? 'Слепит! Дальше 🔦↔' : 'Темно! Ближе 🔦'; if (sy.dataset.t !== t) { sy.dataset.t = t; sy.textContent = t; } }
    }
    if (S && S.screen === 'game' && S.game && S.game.kind === 'rainbow') {
      const g = S.game, p = g.phase === 'wet' || g.phase === 'dry' ? g.progress : 1;
      const pb = $('#pbar'); if (pb) pb.style.width = p * 100 + '%';
      const cl = $('#cloud'); if (cl) { const big = g.phase === 'wet' ? 0.35 + g.progress * 0.65 : g.phase === 'dry' ? 1 - g.progress * 0.7 : 0.25; cl.style.transform = `translate(-50%,-50%) scale(${big})`; cl.style.filter = `brightness(${g.phase === 'wet' ? 1 - g.progress * 0.35 : 0.7 + p * 0.3}) drop-shadow(0 1cqw 1.4cqw rgba(0,0,0,.25))`; }
      const sun = $('#sun'); if (sun) sun.style.setProperty('--s', g.phase === 'dry' ? 0.4 + g.progress * 0.6 : 1);
      if (rob) look(rob, '', g.phase === 'dry' ? 'wait' : g.phase === 'wet' ? 'warm' : 'happy');
    }
    const lb = $('#lbeam'); if (lb) lb.style.opacity = Math.max(0.05, Math.min(1, v / 95));
    if (S && S.screen === 'game' && S.game && S.game.kind === 'beam') {
      const g = S.game, lamp = $('#lamp');
      if (lamp) { lamp.style.setProperty('--b', Math.max(0, Math.min(1, (v - 15) / 70))); lamp.classList.toggle('on', v >= 45); }
      const boat = W.actor('boat'); if (boat) { boat.goto(24 + g.pos * 58, SCENES[L.id].game.boatY + Math.sin(performance.now() / 600) * 0.6); }
      const fl = $('#flashes'); if (fl) fl.querySelectorAll('i').forEach((el, k) => el.classList.toggle('on', k < g.flashes));
      const tr = $('#trail'); if (tr) tr.style.width = g.pos * 100 + '%';
      if (g.flashes > (lastFlashes || 0)) { Sfx.chime(); W.burst(24 + g.pos * 58, 60, ['✨', '⭐'], 6, 10); rob && rob.gesture('cheer', 0.9); }
      lastFlashes = g.flashes;
      if (rob) look(rob, '', g.done ? 'happy' : g.lit ? 'bright' : 'wait');
      const sy = $('#saytext'); if (sy && !g.done) { const t = g.lit ? 'Светит! Выключите 🌑' : 'Включите 🔦'; if (sy.dataset.t !== t) { sy.dataset.t = t; sy.textContent = t; } }
    }
    // будильник в симуляторе: громкость следует за показанием датчика звука
    const meas = S && (S.screen === 'measure' || S.screen === 'lab');
    if (S && L && (L.id === 'sound-1' || L.base === 'sound-1') && meas && Snr.source === 'sim') RL.Amb.level('alarm', Math.max(0, Math.min(1, (v - 45) / 32)) * 0.55);
    else if (S && !meas) RL.Amb.level('alarm', 0);
    drawChart();
    updatePanelLive();
  }

  // звёзды: новая прилетает к счётчику из центра сцены
  function starsLive(S) {
    const want = S.stars || 0, box = $('#starbox'), cnt = $('#starcount'); if (!box) return;
    if (want < shownStars) { shownStars = want; cnt.textContent = want; return; }
    if (want === shownStars || box.dataset.busy) return;
    box.dataset.busy = 1;
    const sr = stage.getBoundingClientRect(), br = box.getBoundingClientRect();
    const f = document.createElement('span'); f.className = 'flystar'; f.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3 1.7 9.3l7.2-.9z" fill="#ffcf3f" stroke="#e39b12" stroke-width="1.2" stroke-linejoin="round"/></svg>';
    f.style.left = '50%'; f.style.top = '45%'; stage.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = (br.left + br.height / 2 - sr.left) + 'px'; f.style.top = (br.top + br.height / 2 - sr.top) + 'px'; f.classList.add('go'); }));
    Sfx.star();
    setTimeout(() => { f.remove(); shownStars++; const c = $('#starcount'), b = $('#starbox'); if (c) c.textContent = shownStars; if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); delete b.dataset.busy; } }, 800);
  }

  function drawChart() {
    const cv = $('#chart'); if (!cv) return;
    const r = cv.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
    if (!r.width) return;
    if (cv.width !== Math.round(r.width * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
    const g = cv.getContext('2d'), Wd = cv.width, H = cv.height, pad = 8 * dpr;
    g.clearRect(0, 0, Wd, H);
    const hs = Snr.history(); if (hs.length < 2) return;
    const snd = Snr.channel === 'sound';
    const lux = Snr.channel === 'light', wet = Snr.channel === 'rh';
    const cvc = CV[Snr.channel];
    const t1 = hs[hs.length - 1].t, t0 = t1 - 15, lo = cvc ? cvc.lo : wet ? 30 : lux ? 0 : snd ? 30 : 15, hi = cvc ? cvc.hi : wet ? 100 : lux ? 100 : snd ? 90 : 40;
    const X = t => pad + (t - t0) / 15 * (Wd - 2 * pad), Y = v => H - pad - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (H - 2 * pad);
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1 * dpr;
    (cvc ? cvc.grid : wet ? [40, 60, 80] : lux ? [25, 50, 75] : snd ? [40, 55, 70, 85] : [20, 25, 30, 35]).forEach(y => { g.beginPath(); g.moveTo(pad, Y(y)); g.lineTo(Wd - pad, Y(y)); g.stroke(); });
    const col = cvc ? cvc.col : wet ? '110,190,255' : lux ? '255,220,80' : snd ? '150,200,255' : '255,140,40';
    const grad = g.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, `rgba(${col},.55)`); grad.addColorStop(1, `rgba(${col},0)`);
    g.beginPath(); hs.forEach((p, k) => k ? g.lineTo(X(p.t), Y(p.v)) : g.moveTo(X(p.t), Y(p.v)));
    g.lineTo(X(t1), H); g.lineTo(X(hs[0].t), H); g.closePath(); g.fillStyle = grad; g.fill();
    g.strokeStyle = cvc ? cvc.line : wet ? '#7cc4ff' : lux ? '#ffe066' : snd ? '#9fd0ff' : '#ffb347'; g.lineWidth = 4 * dpr; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    hs.forEach((p, k) => k ? g.lineTo(X(p.t), Y(p.v)) : g.moveTo(X(p.t), Y(p.v))); g.stroke();
    const last = hs[hs.length - 1]; g.fillStyle = '#fff'; g.beginPath(); g.arc(X(last.t), Y(last.v), 6 * dpr, 0, 7); g.fill();
  }

  // ---------- автопилот симулятора: повторяет действия детей ----------
  let apKey = '', apTimer = null;
  function autopilotTick(S, L) {
    if (!autopilot || Snr.source !== 'sim' || !S || !L) return;
    const st = S.i >= 0 ? L.steps[S.i] : null; if (!st) return;
    const g = S.game;
    const key = [L.id, S.i, S.cond, Object.keys(S.results).length, g && g.round, g && g.between, g && g.phase, g && g.tries, S.lab && S.lab.count].join('|');
    if (key === apKey) return; apKey = key; clearTimeout(apTimer);
    const sound = L.channel === 'sound', light = L.channel === 'light', wet = L.channel === 'rh';
    if (st.type === 'measure') {
      const c = st.conditions[S.cond]; if (S.results[c.key] !== undefined) return;
      apTimer = setTimeout(() => { simSet(L.channel, c.key); refreshPanel(); }, 1400);
    } else if (st.type === 'game' && g && g.kind === 'beam') {
      apTimer = setInterval(() => { const S2 = E.state; if (!S2 || !S2.game || S2.game.kind !== 'beam' || S2.game.done) { clearInterval(apTimer); return; } Snr.light(Snr.sim.light.state === 'open' ? 'dark' : 'open'); }, 900);
    } else if (st.type === 'game' && g && g.kind === 'kitten') {
      if (g.phase === 'warm') apTimer = setTimeout(() => { Snr.hold('hand'); refreshPanel(); }, 1800);
      else { Snr.hold(null); refreshPanel(); }
    } else if (st.type === 'game' && g && g.kind === 'drum') {
      if (g.phase !== 'clap') { Snr.sound('quiet'); return; }
      let n = 0; const clap = () => { const S2 = E.state; if (!S2 || !S2.game || S2.game.phase !== 'clap' || n >= g.need) { Snr.sound('quiet'); return; }
        Snr.sound('noise'); apTimer = setTimeout(() => { Snr.sound('quiet'); n++; apTimer = setTimeout(clap, 600); }, 300); };
      apTimer = setTimeout(clap, 900);
    } else if (st.type === 'game' && g && g.kind === 'zone') {
      if (g.phase !== 'play') return; const k = g.key;
      apTimer = setTimeout(() => { simSet(L.channel, k); refreshPanel(); }, 1800);
    } else if (st.type === 'game' && g && g.kind === 'read') {
      apTimer = setTimeout(() => { Snr.light('open'); refreshPanel(); apTimer = setTimeout(() => { Snr.light('lamp'); refreshPanel(); }, 2500); }, 1500);
    } else if (st.type === 'game' && g && g.kind === 'rainbow') {
      if (g.phase === 'wet') apTimer = setTimeout(() => { Snr.rh('breath'); refreshPanel(); }, 1800);
      else { Snr.rh('room'); refreshPanel(); }
    } else if (st.type === 'game' && g && g.kind === 'cloud' && !g.between) {
      apTimer = setTimeout(() => { Snr.rh('breath'); refreshPanel(); }, 1800);
    } else if (st.type === 'game' && g && g.kind === 'ice' && !g.between) {
      apTimer = setTimeout(() => { Snr.hold('hand'); refreshPanel(); }, 1800);
    } else if (st.type === 'lab') {
      // показ лаборатории: по очереди предметы урока, каждый — в находки
      const k = S.lab.count, c = L.conditions[k];
      const set = key => { wet ? Snr.rh(key) : light ? Snr.light(key) : sound ? Snr.sound(key) : Snr.hold(key); refreshPanel(); };
      if (!c) { apTimer = setTimeout(() => set(wet || light ? 'room' : sound ? 'quiet' : null), 1500); return; }
      apTimer = setTimeout(() => { set(c.key); apTimer = setTimeout(() => { const S2 = E.state; if (S2 && S2.lab && S2.lab.count === k) E.pin(c.label); }, 4500); }, 1500);
    } else { wet ? Snr.rh('room') : light ? Snr.light('room') : sound ? Snr.sound('quiet') : Snr.hold(null); refreshPanel(); }
  }

  // ---------- пульт педагога ----------
  let panelKey = '', pinDraft = '', ideaDraft = '', eyeGym = false;
  const LEVELS = [[1, '🌱', 'Исследователь', '5 лет: без чисел — столбики и картинки «больше / меньше».'],
                  [2, '🔬', 'Учёный', '6 лет: числа на приборе и шаг «Объясни» — дети говорят, почему так вышло.'],
                  [3, '💡', 'Изобретатель', '7 лет: правило честного опыта, второй замер, в конце — придумать свой опыт.']];
  function refreshPanel() { panelKey = ''; renderPanel(E.state, E.lesson); }

  // экран не гаснет, пока идёт урок или игра (Chrome, Edge, Safari 16.4+, Firefox 126+)
  let wake = null;
  async function keepAwake(on) {
    try { if (on && !wake && navigator.wakeLock && document.visibilityState === 'visible') { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
      if (!on && wake) { wake.release(); wake = null; } } catch (e) { wake = null; }
  }
  setInterval(() => keepAwake(!!(E.state && (E.lesson || E.state.screen === 'arcade'))), 3000);

  // ---------- оборудование (v46): Робик, датчики телефона и планшета, имитация ----------
  const DS = RL.DevSens;
  let hwReport = null, hwBusy = false;
  const DEVK = { mic: 'микрофон устройства', cam: 'камера устройства (яркость)', als: 'датчик освещённости устройства', ppg: 'камера со вспышкой (пульс по пальцу)', color: 'камера (цвет капустного индикатора)' };
  const DEVB = { sound: '🎤 Микрофон', light: '📷 Камера — свет', pulse: '☝️ Пульс по камере', ph: '🎨 Камера — цвет pH' };
  const DEVHOW = {
    sound: 'Микрофон планшета или телефона вместо датчика звука. Звук не записывается, берётся только громкость. Пока Робик говорит, мерить не стоит.',
    light: 'Положите телефон экраном вверх: фронтальная камера смотрит на преграду и фонарик. Сначала камера запоминает свет комнаты.',
    pulse: 'Ребёнок закрывает пальчиком заднюю камеру (на Android включится вспышка) и сидит спокойно 10–15 секунд.',
    ph: 'Капустный индикатор: красный — кисло, фиолетовый — как вода, зелёный — мыльно. Стаканчик — на белом листе, камера вплотную. Различает «кисло / нейтрально / мыльно», мелкую разницу (кефир и йогурт) — нет.'
  };
  const HWMODES = [['auto', '✨ Авто', 'Робик, если его порт уже разрешён; на телефоне и планшете — свои датчики; иначе имитация'],
                   ['robik', '🤖 Робик', 'Только Робик или датчики РобикЛаб по USB (Chrome или Edge на компьютере)'],
                   ['phone', '📱 Планшет', 'Микрофон, камера, наклон и вибрация самого устройства'],
                   ['sim', '🎭 Имитация', 'Все показания придумывает симулятор — для показа и подготовки']];
  function hwPlan(r) {   // какой канал чем будет мерить при текущем режиме
    const m = Snr.hw, robik = m !== 'phone' && m !== 'sim' && (Snr.source === 'serial' || (r && r.serialPorts > 0));
    const dev = ch => m !== 'robik' && m !== 'sim' && (m === 'phone' || (DS && DS.MOBILE)) && DS && DS.can(ch);
    const name = { t: 'Тепло', sound: 'Звук', light: 'Свет', rh: 'Влажность', pulse: 'Пульс', force: 'Сила', dist: 'Расстояние', ph: 'Кислинка' };
    return Object.keys(name).map(ch => [name[ch], robik ? '🤖 Робик' : dev(ch) ? '📱 ' + DEVB[ch].replace(/^\S+ /, '') : '🎭 имитация']);
  }
  function hwSection(open) {
    const r = hwReport, yes = (v, t = '') => v ? `<b class="ok">✔</b> ${t}` : `<span class="muted">✖ ${t}</span>`;
    const pm = p => p === 'granted' ? 'разрешён' : p === 'denied' ? 'запрещён — разрешите в настройках сайта' : 'спросим при первом включении';
    let rows = '';
    if (r) rows = `<table class="j hwt">
      <tr><td>🤖 Робик по USB</td><td>${yes(r.serial, r.serial ? (r.serialPorts ? 'порт разрешён, подключится сам' : 'нажмите «Робик по USB» один раз') : 'нужен Chrome или Edge на компьютере')}</td></tr>
      <tr><td>🎤 Микрофон</td><td>${yes(r.mic && r.micPerm !== 'denied', r.mic ? pm(r.micPerm) : 'нет')} <small class="muted">· звук, «Птичка»</small></td></tr>
      <tr><td>📷 Камера</td><td>${yes(r.cams > 0 && r.camPerm !== 'denied', r.cams ? r.cams + ' шт., ' + pm(r.camPerm) : 'нет')} <small class="muted">· свет, «Светлячок», пульс, pH</small></td></tr>
      <tr><td>🔦 Вспышка</td><td>${yes(r.torch, r.torch ? 'есть — для пульса' : r.ios ? 'Safari её не включает' : 'не нашлась')}</td></tr>
      <tr><td>🎚️ Ручная экспозиция</td><td>${yes(r.exposure, r.exposure ? 'свет мерится точнее' : 'камера сама подстраивает яркость')}</td></tr>
      <tr><td>🔆 Датчик освещённости</td><td>${yes(r.als, r.als ? 'есть' : 'браузеры его пока не дают')}</td></tr>
      <tr><td>📐 Акселерометр, гироскоп</td><td>${yes(r.motion, r.motion ? 'наклон в играх' : r.mobile ? 'нет ответа — разрешите «Движение»' : 'на компьютере нет')}</td></tr>
      <tr><td>📳 Вибрация</td><td>${yes(r.vibrate, r.vibrate ? 'вместо дрожи Робика' : r.ios ? 'iPhone и iPad её не дают сайтам' : 'нет')}</td></tr>
      <tr><td>🔊 Динамик</td><td>${yes(true, 'голос Робика; эталонный звук — на странице «Телефон-помощник»')}</td></tr>
      <tr><td>📏 LiDAR, глубина</td><td><span class="muted">✖ браузеру недоступен${r.xr ? ' (есть только AR-режим Android)' : ''}</span></td></tr>
      <tr><td>🌡️ Тепло, 💧 влажность, 💪 сила, 📏 расстояние</td><td><span class="muted">✖ у телефона нет — только Робик или имитация</span></td></tr>
      ${r.secure ? '' : '<tr><td colspan="2"><b>Страница открыта не по https — браузер не даст микрофон и камеру.</b></td></tr>'}
    </table>
    <table class="j hwt">${hwPlan(r).map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
    return `<div class="sec"><details ${open || hwBusy ? 'open' : ''}><summary><h4 style="display:inline">⚙️ Оборудование · ${HWMODES.find(x => x[0] === Snr.hw)[1]}</h4></summary>
      <div class="row lvrow">${HWMODES.map(([k, t, a]) => `<button class="btn ${Snr.hw === k ? 'on' : ''}" data-hw="${k}" title="${a}">${t}</button>`).join('')}</div>
      <p class="muted">${HWMODES.find(x => x[0] === Snr.hw)[2]}.</p>
      <div class="row"><button class="btn primary" id="p-probe" ${hwBusy ? 'disabled' : ''}>${hwBusy ? '⏳ Проверяю…' : '🔎 Проверить и настроить это устройство'}</button><a class="btn" href="helper.html" target="_blank" rel="noopener">📱 Телефон-помощник</a></div>
      ${rows || '<p class="muted">Проверка спросит разрешение на микрофон, камеру и датчики движения и покажет, чем будет мерить каждый урок.</p>'}</details></div>`;
  }
  function renderPanel(S, L) {
    const j = RL.Journal.list();
    const key = JSON.stringify([S && S.screen, S && S.arcade, S && S.arcN, L && L.id, S && S.i, S && S.cond, S && S.results, S && S.votes, S && S.paused,
      j.length, E.level, S && S.ideas && S.ideas.length, S && !!S.prevResults, eyeGym, Snr.lost && Snr.lost.reason, S && S.lab && S.lab.marks.map(m => m.n), Snr.sim.light.state, Snr.sim.rh.state, Snr.sim.holding, Snr.sim.sound.state, Snr.source, Snr.channel, Snr.calPoints, RL.Voice.muted, subsOn, autopilot, S && S.game && S.game.round, Snr.hw, Snr.devKind, hwBusy, !!hwReport, RL.Arcade && RL.Arcade.birdMode]);
    if (key === panelKey) return; panelKey = key;
    const st = L && S.i >= 0 ? L.steps[S.i] : null;
    let h = `<div class="ph"><img class="plogo" src="img/logo.svg" alt="робиклаб"><b>Пульт педагога</b><span class="grp">«Солнышко» · 18 детей</span><button id="present" title="Клавиша P">Скрыть</button></div>`;
    h += `<div class="sec"><h4>Экран детей</h4><div class="row">
      <button class="btn ${board ? '' : 'on'}" id="m-group" title="Телевизор или проектор: дети экран не трогают">📺 Экран группы</button>
      <button class="btn ${board ? 'on' : ''}" id="m-board" title="Интерактивная доска: карточки нажимаются, «Дальше» — долгим нажатием">👆 Доска</button></div>
      <p class="muted">${board ? 'Дети нажимают карточки на доске. Кнопка ▶ срабатывает, если удерживать её 1 секунду.' : 'Шаги и голоса ведёте вы: «Дальше» — здесь или клавишей →.'}</p></div>`;
    h += hwSection(!L);
    h += `<div class="sec"><h4>Уровень группы</h4><div class="row lvrow">${LEVELS.map(([n, i, t, a]) => `<button class="btn ${E.level === n ? 'on' : ''}" data-level="${n}" title="${a}">${i} ${t}</button>`).join('')}</div>
      <p class="muted">${LEVELS[E.level - 1][3]}</p></div>`;
    h += `<div class="sec scrtime"><h4>Экран и глаза <small class="muted">· СанПиН: 5–7 мин подряд</small></h4><div class="row"><span id="scrt" class="muted"></span>
      <button class="btn ${eyeGym ? 'on' : ''}" id="p-eyes">👀 ${eyeGym ? 'Закончить гимнастику' : 'Гимнастика для глаз'}</button></div></div>`;

    if (Snr.lost) {
      const one = Snr.usbSingle && Snr.usbSingle.length && Snr.lost.reason === 'nochannel';
      const why = one ? `подключён ${Snr.usbSingle.map(k => USBN[k] || k).join(', ').toLowerCase()}, а этому уроку нужен ${(USBN[Snr.channel] || 'другой датчик').toLowerCase()}. Подключите нужный датчик и нажмите «Робик или датчик по USB»` : { closed: 'кабель выдернули или прибор выключился', silent: 'прибор перестал присылать показания', nochannel: 'прибор не присылает ' + ({ t: 'температуру', sound: 'громкость', light: 'яркость', rh: 'влажность' }[Snr.channel] || CV[Snr.channel].what), mic: 'микрофон отключили или запретили', sensor: { noprobe: 'зонд выдернут: вставьте штекер зонда в датчик до щелчка', short: 'в зонде или штекере замыкание: выньте и вставьте штекер, проверьте провод', nosensor: 'датчик внутри корпуса не отвечает (прошивка не видит чувствительный элемент)' }[Snr.lost.detail] || 'датчик сообщил о сбое' + (Snr.lost.detail ? ' (' + Snr.lost.detail + ')' : ''), dev: 'микрофон или камеру отключили, запретили или их заняла другая программа' }[Snr.lost.reason];
      h += `<div class="sec lostbox"><h4>⚠ Прибор не отвечает</h4><p>Похоже, ${why}. Занятие на паузе, показания не записываются.</p>
        <div class="row"><button class="btn primary" id="${Snr.lost.kind === 'dev' ? 'p-dev' : 'serial'}">🔌 Подключить снова</button><button class="btn" id="p-usesim">🎭 Продолжить с имитацией</button></div>
        <p class="muted">Имитация — придуманные показания для показа. Настоящими их считать нельзя.</p></div>`;
    }
    if (!L) {
      const done = doneLessons();
      h += `<div class="sec"><h4>Темы</h4>${HOUSES.map(x => { const les = x.lesson && RL.content[x.lesson];
        return `<div class="topic ${les ? 'on' : ''}">${x.icon} ${x.name} <small class="muted">· ${x.topic}</small>
        ${les ? `<span class="gos"><button class="go lab" data-lab="${x.lesson}" title="Свободные опыты: мерить что угодно">🔬</button></span>` : '<span class="soon">следующая версия</span>'}</div>
        ${les ? `<div class="lessons">${x.lessons.map((id, k) => { const l = RL.content[id]; return `<button class="lsn ${done.has(id) ? 'done' : ''}" data-start="${id}" title="${l.age} · ${l.minutes} мин">▶ ${k + 1}. ${l.title}${done.has(id) ? ' ✔' : ''}</button>`; }).join('')}</div>` : ''}`; }).join('')}
        <div class="topic on">🎮 Игры с Робиком <small class="muted">· наклон, свет, звук; без прибора — пальцем</small></div>
        <div class="lessons"><button class="lsn" data-arcade="maze">▶ Лабиринт</button><button class="lsn" data-arcade="globe">▶ Снежный шар</button><button class="lsn" data-arcade="quiet">▶ Тихоня</button><button class="lsn" data-arcade="firefly">▶ Светлячок · свет</button><button class="lsn" data-arcade="bird">▶ Птичка · звук</button></div>
        <div class="lessons"><button class="lsn" id="p-level" title="Как сейчас держат планшет или Робика — считать «ровно»">⚖️ Ровно</button><button class="lsn" id="p-flip" title="Шарик катится не туда — поменять направление">⇄ Наоборот</button><button class="lsn" id="serial" title="Робик или одиночный датчик РобикЛаб по USB (Chrome или Edge на компьютере)" ${usbWait != null ? 'disabled' : ''}>${usbWait != null ? `⏳ жду порт… ${usbWait} с` : '🔌 USB'}</button><button class="lsn ${Snr.devKind === 'mic' ? 'done' : ''}" id="mic" title="Для «Птички»: микрофон устройства вместо датчика звука">🎤 Микрофон</button>${E.state && E.state.screen === 'arcade' && E.state.arcade === 'bird' && RL.Arcade ? `<button class="lsn ${RL.Arcade.birdMode === 'pitch' ? 'done' : ''}" data-birdmode="pitch" title="Микрофон устройства: птичка слушает высоту голоса — кричать не нужно">🎵 Высота голоса</button><button class="lsn ${RL.Arcade.birdMode === 'loud' ? 'done' : ''}" data-birdmode="loud" title="Птичка слушает громкость">🔊 Громкость</button>` : ''}${E.state && E.state.screen === 'arcade' && E.state.arcade ? `<button class="lsn" id="p-again">↺ Заново</button>${(E.state.arcade === 'maze' ? [1, 2, 3, 4, 5] : /^(quiet|firefly|bird)$/.test(E.state.arcade) ? [1, 2, 3] : []).map(n => `<button class="lsn" data-arclevel="${n - 1}" title="Уровень ${n}">${n}</button>`).join('')}` : ''}</div>
        <div class="row"><a class="btn" href="observe.html?level=${E.level}" target="_blank" rel="noopener">🖨️ Листы наблюдений</a></div>
        <div class="row"><a class="btn" href="program.html" target="_blank" rel="noopener">🗓️ Программа на год</a><a class="btn" href="cards.html" target="_blank" rel="noopener">📄 Карточки уроков для педагога</a></div>
        <p class="muted">▶ Урок — занятие по сценарию. 🔬 Лаборатория — свободные опыты с тем же датчиком: дети мерят что хотят и сравнивают находки.</p></div>`;
    } else if (L.lab) {
      h += `<div class="sec"><h4>${L.title}</h4>
        <div class="ctrls"><button id="p-pause" class="primary" ${Snr.lost ? 'disabled title="Сначала подключите прибор или включите имитацию"' : ''}>${S.paused ? '▶ Продолжить' : '⏸ Пауза для всех'}</button><button id="p-lesson">▶ Урок этого домика</button>
        <button id="p-map" style="grid-column:span 2">⌂ Завершить и на карту</button></div>
        <p class="keys">Esc — пауза · R — повтор фразы · Enter — запомнить</p></div>`;
      h += `<div class="sec"><h4>Подсказка педагогу</h4><div class="hint">${(st && st.hint) || ''}</div></div>`;
      h += `<div class="sec"><h4>Находки · ${S.lab.marks.length}</h4>
        <div class="pinrow"><input id="pinlabel" type="text" maxlength="24" placeholder="Что мерили (можно пусто)" value="${pinDraft.replace(/"/g, '&quot;')}"><button class="btn primary" id="p-pin">📌 Запомнить</button></div>
        ${S.lab.marks.length ? `<table class="j">${S.lab.marks.map((m, k) => `<tr><td>${m.label}</td><td><b>${fmtV(m.v, L)}</b>${L.channel === 't' ? '' : ' ' + (CV[L.channel] ? CV[L.channel].unit : L.channel === 'sound' ? 'дБ' : '%')}</td><td><button class="x" data-unpin="${k}" title="Убрать">✕</button></td></tr>`).join('')}</table>` : '<p class="muted">Пока пусто. Когда показание встало, нажмите «Запомнить».</p>'}
        <div class="row"><button class="btn" id="p-resetrec">↺ Сбросить рекорды</button></div></div>`;
    } else {
      h += `<div class="sec"><h4>Занятие · ${L.title} · ${L.minutes} мин</h4><ul class="steps">${L.steps.map((x, k) =>
        `<li data-go="${k}" class="${k === S.i ? 'cur' : k < S.i ? 'past' : ''}"><span class="n">${k + 1}</span>${x.title}</li>`).join('')}</ul>
        <div class="ctrls"><button id="p-back">⏮ Назад</button><button id="p-skip" class="pnext">Дальше ⏭</button>
        <button id="p-pause" class="primary" ${Snr.lost ? 'disabled title="Сначала подключите прибор или включите имитацию"' : ''}>${S.paused ? '▶ Продолжить' : '⏸ Пауза для всех'}</button><button id="p-repeat">🔁 Повторить шаг</button>
        <button id="p-map" style="grid-column:span 2">⌂ Завершить и на карту</button></div>
        <p class="keys">← → шаги · Esc — пауза · R — повтор фразы · P — скрыть пульт</p>
        <div class="row"><a class="btn" href="cards.html#${L.id}" target="_blank" rel="noopener">📄 Карточка урока</a><a class="btn" href="observe.html?lesson=${L.id}&level=${E.level}" target="_blank" rel="noopener">🖨️ Лист наблюдений</a></div></div>`;
      h += `<div class="sec"><h4>Сейчас звучит</h4><div id="psay">${RL.Voice.last || ''}</div><div class="row"><button class="btn" id="p-sayagain">🔊 Повторить фразу</button></div></div>`;
      if (st && st.hint) h += `<div class="sec"><h4>Подсказка педагогу</h4><div class="hint">${st.hint}</div></div>`;
      if (st && st.type === 'compare' && S.winner && st.why && st.why[S.winner]) { const w = st.why[S.winner];
        h += `<div class="sec"><h4>Обсудите с детьми</h4><div class="hint"><b>${w.ask || w.text}</b>${w.idea ? `<br><span class="muted">Возможная причина: ${w.idea}</span>` : ''}</div>
          <p class="muted">Прибор показал только, где ${{ t: 'теплее', sound: 'громче или тише', light: 'светлее', rh: 'больше воды в воздухе' }[L.channel] || CV[L.channel].where}. Почему так вышло — выясняйте вместе. Причина — догадка, пока её не проверили.</p></div>`; }
      if (st && st.type === 'compare' && S.tieRetry) h += `<div class="sec"><h4>Почти одинаково</h4><div class="row"><button class="btn primary" id="p-again2">↺ Измерить ещё раз</button></div><p class="muted">С первого раза показания почти не отличаются. Чаще всего что-то не успели поставить или поменять. Повторите замеры; если и во второй раз выйдет одинаково, урок пойдёт дальше и это станет темой для обсуждения.</p></div>`;
      else if (st && st.type === 'compare' && E.level >= 3) h += `<div class="sec"><h4>Честный опыт</h4><div class="row"><button class="btn" id="p-again2">↺ Второй замер</button></div><p class="muted">Повторите те же замеры. Первый результат останется на диаграмме пунктиром — дети увидят, что числа чуть-чуть отличаются, и это нормально.</p></div>`;
      if (st && st.type === 'explain') { const cst = L.steps.find(x => x.type === 'compare'), w = cst && cst.why && S.winner && cst.why[S.winner];
        h += `<div class="sec"><h4>Версии детей · ${S.ideas.length}</h4>${w ? `<div class="hint"><b>Спросите: ${w.ask || w.text}</b></div>` : ''}
          <div class="pinrow"><input id="idealabel" type="text" maxlength="80" placeholder="Что сказал ребёнок — его словами" value="${esc(ideaDraft)}"><button class="btn primary" id="p-idea">💬 Записать</button></div>
          ${S.ideas.length ? `<table class="j">${S.ideas.map((t, k) => `<tr><td>${esc(t)}</td><td><button class="x" data-unidea="${k}" title="Убрать">✕</button></td></tr>`).join('')}</table>` : '<p class="muted">Версии появятся на экране облачками и попадут в журнал.</p>'}
          ${w && w.idea ? `<details><summary>Возможная причина — только для педагога</summary><p class="muted">${w.idea}</p></details>` : ''}</div>`; }
      if (st && st.type === 'intro') h += `<div class="sec"><div class="row"><button class="btn" id="p-skipnarr">⏭ Пропустить рассказ — сразу Робик</button></div></div>`;
      const rg = L.steps.find(x => x.game === 'warm-robik' || x.game === 'cloud');
      if (rg) h += `<div class="sec"><h4>${rg.title.split(' · ')[0]}</h4><div class="vrow"><span class="vl">Туров — по числу детей</span><button id="r-minus">−</button><b>${E.rounds}</b><button id="r-plus">+</button></div></div>`;
      if (st && st.type === 'guess') h += `<div class="sec"><h4>Голоса группы</h4>${st.options.map(o =>
        `<div class="vrow"><span class="vl">${o.icon} ${o.label}</span><button data-v="${o.key}" data-d="-1">−</button><b>${S.votes[o.key] || 0}</b><button data-v="${o.key}" data-d="1">+</button></div>`).join('')}
        ${board ? '' : `<p class="muted">Голосуем телом: каждый встаёт у той стороны, за чью догадку он (${st.options.map(o => o.icon + ' ' + o.label.toLowerCase()).join(', ')}). Посчитайте и отметьте числа.</p>`}</div>`;
      if (st && st.type === 'measure') { const c = st.conditions[S.cond];
        h += `<div class="sec"><h4>Замер: ${c.icon} ${c.label}</h4><p class="muted">Программа сама ловит момент, когда значение изменилось и успокоилось${st.average ? ', и записывает среднее' : ''}.</p>
        <div class="muted" id="phold"></div><button class="btn" id="p-fix">📌 Зафиксировать сейчас</button></div>`; }
    }

    const snd = Snr.channel === 'sound', lux = Snr.channel === 'light', wet = Snr.channel === 'rh';
    const hold = Snr.sim.holding, ss = Snr.sim.sound.state, ls = Snr.sim.light.state;
    const cvp = CV[Snr.channel];
    h += `<div class="sec"><h4>Датчик «Робик» · ${cvp ? cvp.name : snd ? 'звук' : lux ? 'свет' : wet ? 'влажность' : 'температура'}</h4>
      <div class="live"><span class="big" id="pv">—</span><span id="ptrend" class="muted"></span></div>
      <div class="dev">Глаза: <span class="eye" id="peye"></span><span id="peyet"></span> · <span id="pvib"></span></div>
      <div class="muted">Источник: ${Snr.lost ? '⚠ прибор не отвечает' : { serial: Snr.usbInfo ? `🔌 ${USBN[Snr.usbInfo.dev] || 'Датчик'} РобикЛаб · прошивка ${Snr.usbInfo.fw} · №${Snr.usbInfo.id} <button class="btn" id="p-blink" title="Датчик помигает светодиодом — видно, какой подключён">💡 Какой это?</button>` : Snr.usbSingle ? '🔌 ' + (Snr.usbSingle.length ? Snr.usbSingle.map(k => USBN[k] || k).join(', ') : 'датчик РобикЛаб') + ' по USB' : '🤖 Робик по USB (Web Serial)', dev: '📱 ' + (DEVK[Snr.devKind] || 'датчик устройства'), sim: '🎭 симулятор (имитация, не настоящие показания)' }[Snr.source]}</div>
      ${Snr.source === 'dev' ? '<div class="muted" id="pdev"></div>' : ''}
      ${Snr.source === 'sim' && wet ? `<div class="simbtns four">${[['room', '🌤️ Воздух'], ['towel', '🧺 Полотенце'], ['sponge', '🧽 Губка'], ['breath', '🌬️ Дыхание']].map(([k, t]) =>
          `<button class="btn ${Snr.sim.rh.state === k ? 'on' : ''}" data-rh="${k}">${t}</button>`).join('')}</div>
        <div class="sliders">${[['towel', '🧺'], ['sponge', '🧽'], ['breath', '🌬️']].map(([k, i]) => `<label>${i} <input type="range" min="30" max="98" value="${Snr.sim.rh[k]}" data-rhl="${k}"><b>${Snr.sim.rh[k]}</b></label>`).join('')}</div>
        <p class="muted">Пробел — дышать на Робика, пока клавиша нажата. Влажность растёт быстро, а уходит медленно — как у настоящего датчика.</p>
        <label class="chk"><input type="checkbox" id="autopilot" ${autopilot ? 'checked' : ''}> Автопилот: симулятор сам делает то, что просит экран</label>` : ''}
      ${Snr.source === 'sim' && lux ? `<div class="simbtns four">${[['dark', '🌑 Темно'], ['room', '💡 Комната'], ['open', '🔦 Фонарик'], ['glass', '🟦 Стекло'], ['paper', '📄 Калька'], ['card', '📦 Картон']].map(([k, t]) =>
          `<button class="btn ${ls === k ? 'on' : ''}" data-lux="${k}">${t}</button>`).join('')}</div>
        <div class="sliders">${[['glass', '🟦'], ['paper', '📄'], ['card', '📦']].map(([k, i]) => `<label>${i} <input type="range" min="0" max="95" value="${Snr.sim.light[k]}" data-luxl="${k}"><b>${Snr.sim.light[k]}</b></label>`).join('')}</div>
        <p class="muted">Пробел — фонарик горит, пока клавиша нажата. Ползунками можно поменять, сколько света пропускает материал.</p>
        <label class="chk"><input type="checkbox" id="autopilot" ${autopilot ? 'checked' : ''}> Автопилот: симулятор сам делает то, что просит экран</label>` : ''}
      ${Snr.source === 'sim' ? `<details class="simdet" ${simOpen ? 'open' : ''}><summary>🎭 Имитация без прибора — кнопки и автопилот</summary>` : ''}
      ${Snr.source === 'sim' && cvp ? (() => { const t = Snr.sim[Snr.channel], L2 = E.lesson, lbl = {};
          const addL = Lx => Lx.steps.forEach(x => { (x.conditions || []).forEach(c => { if (!lbl[c.key]) lbl[c.key] = c.icon + ' ' + c.label; }); (x.rounds || []).forEach(r => { if (r.sim && !lbl[r.sim]) lbl[r.sim] = r.icon + ' ' + r.label; }); });
          if (L2 && L2.steps && !L2.lab) addL(L2);
          else Object.values(RL.content).filter(Lx => Lx.channel === Snr.channel && Lx.steps && !Lx.lab).forEach(addL);   // лаборатория: подписи из всех уроков этого прибора, а не ключи вроде rest/jumps
          const ks = Object.keys(t).filter(k => k !== 'state' && (lbl[k] || !Object.keys(lbl).length));
          return `<div class="simbtns four">${ks.map(k => `<button class="btn ${t.state === k ? 'on' : ''}" data-st="${k}">${lbl[k] || k}</button>`).join('')}</div>
          <div class="sliders">${ks.map(k => `<label>${(lbl[k] || k).split(' ')[0]} <input type="range" min="${cvp.lo}" max="${cvp.hi}" step="${cvp.d ? 0.1 : 1}" value="${t[k]}" data-stl="${k}"><b>${t[k]}</b></label>`).join('')}</div>
          <p class="muted">Кнопки ставят показание как в опыте, ползунками его можно поменять и проверить другие ветки. Пробел — самое большое значение, пока клавиша нажата.</p>
          <label class="chk"><input type="checkbox" id="autopilot" ${autopilot ? 'checked' : ''}> Автопилот: симулятор сам делает то, что просит экран</label>`; })() : ''}
      ${Snr.source === 'sim' && !lux && !wet && !cvp ? (snd ? `<div class="simbtns four">
        ${[['quiet', '🤫 Тишина'], ['open', '⏰ Будильник'], ['scarf', '🧣 Шарф'], ['bubble', '🫧 Плёнка'], ['paper', '📰 Газета'], ['noise', '📣 Шум']].map(([k, t]) =>
          `<button class="btn ${ss === k ? 'on' : ''}" data-snd="${k}">${t}</button>`).join('')}</div>
        <div class="sliders">${[['scarf', '🧣'], ['bubble', '🫧'], ['paper', '📰']].map(([k, i]) => `<label>${i} <input type="range" min="40" max="72" value="${Snr.sim.sound[k]}" data-lvl="${k}"><b>${Snr.sim.sound[k]}</b></label>`).join('')}</div>
        <p class="muted">Пробел — шум, пока клавиша нажата. Ползунками можно сделать тише любой материал и проверить другие ветки.</p>`
        : `<div class="simbtns">
        <button class="btn ${hold === 'hand' ? 'on' : ''}" data-hold="hand">✋ В ладонях</button>
        <button class="btn ${hold === 'water' ? 'on' : ''}" data-hold="water">🥛 В воде</button>
        <button class="btn ${!hold ? 'on' : ''}" data-hold="">Отпустить</button></div>
        <label class="muted">Вода в стакане: <b id="wv">${Snr.sim.water}°</b></label>
        <input type="range" id="water" min="12" max="40" step="1" value="${Snr.sim.water}">
        <p class="muted">Пробел — держать Робика в ладонях. Вода теплее 34° — ветка «Прав Тим».</p>`) +
        `<label class="chk"><input type="checkbox" id="autopilot" ${autopilot ? 'checked' : ''}> Автопилот: симулятор сам делает то, что просит экран</label>` : ''}
      ${Snr.source === 'sim' ? '</details>' : ''}
      <div class="row"><button class="btn" id="serial" title="Робик или одиночный датчик РобикЛаб (влажность, температура, свет, микрофон, расстояние). Chrome или Edge на компьютере" ${usbWait != null ? 'disabled' : ''}>${usbWait != null ? `⏳ Порт пока занят другой программой — жду… ${usbWait} с` : '🔌 Робик или датчик по USB'}</button>${DS && DS.can(Snr.channel) || Snr.source === 'dev' ? `<button class="btn ${Snr.source === 'dev' ? 'on' : ''}" id="p-dev">${DEVB[Snr.channel]}</button>` : ''}${Snr.devKind === 'cam' ? '<button class="btn" id="p-relock" title="Камера запомнит свет комнаты как обычный">📷 Запомнить свет комнаты</button>' : ''}</div>
      ${DS && DS.can(Snr.channel) ? `<p class="muted">${DEVHOW[Snr.channel]}</p>` : ''}</div>`;
    if (Snr.source !== 'sim') { const cp = Snr.calPoints, u = { t: '°C', sound: 'дБ', light: '%', rh: '%' }[Snr.channel] || CV[Snr.channel].unit;
      h += `<div class="sec"><h4>Калибровка датчика</h4>
        <div class="muted" id="pcal">Прибор: — · после калибровки: —</div>
        <div class="pinrow"><input id="calref" type="number" step="0.1" placeholder="Эталон, ${u}"><button class="btn primary" id="p-calpt">📏 Запомнить точку</button></div>
        ${cp.length ? `<table class="j">${cp.map(([x, y]) => `<tr><td>прибор ${x}</td><td>→</td><td><b>${y} ${u}</b></td></tr>`).join('')}</table>` : ''}
        <div class="row"><button class="btn" id="p-calreset" ${cp.length ? '' : 'disabled'}>↺ Сбросить калибровку</button></div>
        <p class="muted">${{ t: 'Положите Робика рядом с обычным термометром на пару минут и впишите, что показывает термометр. Вторая точка — тёплая вода с термометром.',
          sound: 'Рядом с Робиком включите шумомер (подойдёт приложение на телефоне): точка в тишине и точка при громком хлопке.',
          light: 'Точка «темно»: закройте датчик ладонью и впишите 0. Точка «ярко»: фонарик вплотную — 100.', pulse: CV.pulse.cal, force: CV.force.cal, dist: CV.dist.cal, ph: CV.ph.cal,
          rh: 'Положите Робика рядом с гигрометром на пару минут и впишите его показание. Вторая точка — над тёплой водой.' }[Snr.channel]}
          Одна точка сдвигает показания, две — ещё и растягивают шкалу. Хранится в этом браузере.</p></div>`; }

    h += `<div class="sec"><h4>Звук и подписи</h4><div class="row">
      <button class="btn ${RL.Voice.muted ? '' : 'on'}" id="mute">🔊 Озвучка</button>
      <button class="btn ${Sfx.enabled ? 'on' : ''}" id="sfx">🎵 Эффекты</button>
      <button class="btn ${RL.Amb.enabled ? 'on' : ''}" id="amb">🌲 Фон сцены</button>
      <button class="btn ${RL.Music.enabled ? 'on' : ''}" id="music">🎶 Музыка</button>
      <button class="btn ${subsOn ? 'on' : ''}" id="subsbtn">💬 Субтитры</button></div>
      ${'speechSynthesis' in window && !RL.Voice.hasVoice ? '<p class="muted">Русский голос в системе не найден — фразы видны выше, в «Сейчас звучит».</p>' : ''}</div>`;

    h += `<div class="sec"><h4>Журнал группы</h4>${j.length ? `<table class="j"><tr><th>Дата</th><th>Занятие</th><th>Итог</th></tr>${j.slice(0, 6).map(e =>
      `<tr><td>${new Date(e.date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })}</td><td>${e.kind === 'lab' ? '🔬 ' : ''}${e.title}</td><td>${resultText(e)}</td></tr>`).join('')}</table>` : '<p class="muted">Пока пусто. Запись появится после наклейки или выхода из лаборатории.</p>'}
      <div class="row"><a class="btn" href="journal.html" target="_blank" rel="noopener">📋 Весь журнал</a><button class="btn" id="csv" ${j.length ? '' : 'disabled'}>⬇ Таблица (Excel)</button></div>
      <div class="row"><button class="btn" id="export">⬇ Выгрузка для COR</button><span class="spacer"></span><button class="btn danger" id="clear">🗑 Очистить журнал</button></div>
      <p class="muted">Журнал хранится в этом браузере, без имён детей. Формат выгрузки в COR — предварительный.</p></div>`;
    const sy = RL.Sync.state;
    h += `<div class="sec"><h4>Сервер</h4>
      <div class="dev"><span class="eye" style="background:${sy.mode === 'online' ? '#1fc7b6' : '#9aa4b1'};color:${sy.mode === 'online' ? '#1fc7b6' : 'transparent'}"></span>
      ${sy.mode === 'online' ? 'Подключён: ' + sy.server : 'Только браузер' + (sy.server ? ' · ' + (sy.error || 'нет сети') : ' · сервер не задан')}</div>
      <div class="muted">Не отправлено записей: ${sy.pending}${sy.lastSync ? ' · последняя синхронизация ' + new Date(sy.lastSync).toLocaleTimeString('ru-RU') : ''}</div>
      <div class="row"><button class="btn" id="setserver">Адрес сервера…</button></div>
      <p class="muted">Без интернета всё работает в браузере. Когда сервер доступен, журнал уходит на него сам.</p></div>`;
    panel.innerHTML = h;
    updatePanelLive();
  }
  function resultText(e) {
    if (e.kind === 'lab') { const u = e.unit === '°' ? '°' : ''; return (e.marks || []).length ? '📌 ' + e.marks.map(m => Math.round(m.v) + u).join(' · ') : (e.max !== null && e.max !== undefined ? Math.round(e.min) + '…' + Math.round(e.max) + u : ''); }
    const L = RL.content[e.lesson]; if (!L) return '';
    const m = L.steps.find(x => x.type === 'measure'), g = L.steps.find(x => x.type === 'guess');
    const r = m.conditions.filter(c => e.results && e.results[c.key] !== undefined).map(c => c.icon + Math.round(e.results[c.key])).join(' ');
    const w = e.winner === 'tie' ? 'ничья' : (m.conditions.find(c => c.key === e.winner) || {}).label;
    return `${r}${w ? ' · ' + w : ''}${e.guessed === true ? ' · угадали' : ''}`;
  }
  // весь журнал — окно поверх приложения
  function journalModal() {
    const j = RL.Journal.list();
    const box = document.createElement('div'); box.className = 'jmodal'; box.id = 'jmodal';
    box.innerHTML = `<div class="jbox"><div class="jh"><b>Журнал группы «Солнышко» · ${j.length}</b><button class="btn" id="jcsv">⬇ Таблица (Excel)</button><button class="btn" id="jclose">✕ Закрыть</button></div>
      <div class="jscroll"><table class="j full"><tr><th>Дата</th><th>Занятие</th><th>Мин</th><th>⭐</th><th>Догадки группы</th><th>Угадали</th><th>Замеры</th><th>Итог</th></tr>
      ${j.map(e => { const d = new Date(e.date), x = RL.Journal.describe(e);
        return `<tr><td>${d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })} ${d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</td><td>${e.kind === 'lab' ? '🔬 ' : ''}${e.title}</td><td>${e.minutes || ''}</td><td>${e.stars || 0}</td><td>${x.votes}</td><td>${x.guessed}</td><td>${x.measures}</td><td>${x.outcome}</td></tr>`; }).join('')}
      </table></div></div>`;
    document.body.appendChild(box);
    box.addEventListener('click', e => { if (e.target === box || e.target.id === 'jclose') box.remove(); if (e.target.id === 'jcsv') downloadCSV(); });
  }
  function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  function downloadCSV() { download('robiclab-journal-' + new Date().toISOString().slice(0, 10) + '.csv', RL.Journal.exportCSV(), 'text/csv;charset=utf-8'); }

  function updatePanelLive() {
    const pv = $('#pv'); if (!pv) return;
    const snd = Snr.channel === 'sound';
    pv.textContent = Snr.value.toFixed(snd ? 0 : 1) + (snd ? ' дБ' : ' °C');
    const s = Snr.slope(1), th = Snr.chan(Snr.channel).trend; $('#ptrend').textContent = s > th ? '↑ растёт' : s < -th ? '↓ падает' : '— стабильно';
    if (Snr.channel === 'light') pv.textContent = Snr.value.toFixed(0) + ' % яркости';
    if (Snr.channel === 'rh') pv.textContent = Snr.value.toFixed(0) + ' % влажности';
    if (CV[Snr.channel]) pv.textContent = Snr.value.toFixed(CV[Snr.channel].d) + ' ' + CV[Snr.channel].unit;
    const col = { blue: '#4a90d9', warm: '#f28a1d', happy: '#1fc7b6', wait: '#f2b632', neutral: '#1fc7b6', loud: '#e5484d', bright: '#ffd23f' }[device.eyes] || '#1fc7b6';
    const pe = $('#peye'); pe.style.background = col; pe.style.color = col;
    $('#peyet').textContent = { blue: 'синие (холодно)', warm: 'тёплые', happy: 'радость', wait: 'ждёт', neutral: 'спокойные', loud: 'красные (громко)', bright: 'щурится (ярко)' }[device.eyes] || device.eyes;
    $('#pvib').textContent = device.vibrate ? '📳 вибрация' : 'без вибрации';
    const pc = $('#pcal'); if (pc) pc.textContent = Snr.raw === null ? 'Ждём данные от прибора…' : `Прибор: ${Snr.raw.toFixed(1)} · после калибровки: ${Snr.value.toFixed(1)}${Snr.calPoints.length ? '' : ' (без калибровки)'}`;
    const pd = $('#pdev'); if (pd && DS) { const d = DS.state;
      pd.textContent = d.kind === 'ppg' ? (d.finger ? (d.bpm ? '❤️ Пульс найден' : '❤️ Слушаем сердечко… держите пальчик неподвижно') : '☝️ Приложите пальчик к камере' + (d.torch ? ' (вспышка горит)' : '')) + (d.note && !d.torch ? ' · ' + d.note : '')
        : d.kind === 'color' ? (d.finger ? '🎨 Цвет индикатора виден' : '🎨 Цвета не видно') + ' · ' + d.note
        : d.kind === 'cam' ? (d.locked ? 'Яркость камеры зафиксирована по свету комнаты.' : d.note || 'Настраиваю камеру…') : d.kind === 'mic' ? 'Звук не записывается — берётся только громкость.' : ''; }
    const ph = $('#phold'), S = E.state;
    if (ph && S) ph.textContent = S.holdP >= 1 ? '✔ Записано' : S.same ? `Почти не изменилось — запишу как есть, если продержится ровно (${Math.round(S.holdP * 100)}%)` : S.holdP > 0.02 ? `Держим ровно… ${Math.round(S.holdP * 100)}%` : 'Ждём, когда дети сделают опыт';
  }

  // ---------- события ----------
  stage.addEventListener('click', e => {
    const lb = e.target.closest('[data-lab]'); if (lb) { Sfx.tap(); E.startLab(lb.dataset.lab, houseName(lb.dataset.lab)); return; }
    const ag = e.target.closest('[data-arcade], #arcade, #arcmenu'); if (ag) { Sfx.tap(); if (RL.Tilt) RL.Tilt.ask(); E.arcade(ag.dataset.arcade || null); return; }
    const hm = e.target.closest('#hmenu');
    if (hm) { const c = e.target.closest('[data-start]'); if (c) { Sfx.tap(); E.start(c.dataset.start); } else if (e.target === hm || e.target.id === 'hclose') hm.remove(); return; }
    const t = e.target.closest('button, [data-vote]'); if (!t) return;
    if (t.id === 'pin') { Sfx.tap(); E.pin(''); return; }
    if (t.id === 'devon') { Sfx.tap(); t.disabled = true; Snr.connectDev(Snr.channel).then(() => renderStage(E.state, E.lesson)).catch(err => { t.disabled = false; t.textContent = err && err.name === 'NotAllowedError' ? '🚫 Браузер не разрешил — настройки сайта' : '⚠️ Не получилось включить'; }); return; }
    if (t.dataset.house) {
      const x = HOUSES.find(hh => hh.id === t.dataset.house);
      Sfx.tap();
      if (x.lessons.length > 1) houseMenu(x); else if (x.lesson) E.start(x.lesson); else { RL.Voice.say('Этот домик пока закрыт. Откроем его в следующий раз!', 'narrator'); W.burst((x.box[0] + x.box[2] / 2), x.box[1] + x.box[3] / 2, ['🔒', '✨'], 6, 12); }
    }
    if (t.dataset.vote && board) {
      const r = stage.getBoundingClientRect();
      E.vote(t.dataset.vote, 1); Sfx.pop();
      W.burst((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100, ['⭐', '✨', '💛'], 10, 26);
      const L = E.lesson, st = L && L.steps[E.state.i]; const o = st && st.options && st.options.find(z => z.key === t.dataset.vote);
      if (o && o.who && W.actor(o.who)) { W.actor(o.who).hop(1); W.actor(o.who).gesture('cheer', 1.2); }
      const rob = W.actor('robik'); if (rob) { const card = t.getBoundingClientRect(); rob.goto((card.left + card.width / 2 - r.left) / r.width * 100, rob.home.y); setTimeout(() => rob.goHome(), 700); }
    }
    if (t.id === 'repeat') { Sfx.tap(); E.sayAgain(); }
    const sm = e.target.closest('.say.mini'); if (sm) { Sfx.tap(); sayMem.at = performance.now(); sm.classList.remove('mini'); E.sayAgain(); return; }
  });
  // тык по любому актёру — он подпрыгивает
  stage.addEventListener('pointerdown', e => { const a = e.target.closest('[data-actor]'); if (a && !a.dataset.vote) { const ac = W.actor(a.dataset.actor); if (ac) { ac.hop(0.9); ac.gesture('wave', 1.4); } Sfx.pop(); } });
  // кто говорит на экране догадок — показывает рукой на свою карточку
  document.addEventListener('rl:speaker', e => { const w = e.detail, S = E.state; if ((w === 'asya' || w === 'tim') && S && S.screen === 'guess') { const a = W.actor(w); a && a.gesture('point', 2.6, { side: w === 'asya' ? 'R' : 'L' }); } });
  // кнопки с удержанием: выход на карту — 1,5 с, «Дальше» и «На карту» в режиме доски — 1 с
  let holdTimer = null;
  const HOLD = { home: [1500, () => E.showMap()], next: [1000, () => { Sfx.tap(); E.next(); }], tomap: [1000, () => { Sfx.tap(); E.showMap(); }], again: [1000, () => { Sfx.tap(); E.remeasure(); }] };
  stage.addEventListener('pointerdown', e => { const hb = e.target.closest('#home, #next, #tomap, #again'); if (!hb) return; const [ms, fn] = HOLD[hb.id]; hb.classList.add('holding'); clearTimeout(holdTimer); holdTimer = setTimeout(() => { hb.classList.remove('holding'); fn(); }, ms); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => stage.addEventListener(ev, () => { clearTimeout(holdTimer); stage.querySelectorAll('.holding').forEach(b => b.classList.remove('holding')); }));

  panel.addEventListener('click', async e => {
    const t = e.target.closest('button, li'); if (!t) return;
    if (t.dataset.start) E.start(t.dataset.start);
    if (t.dataset.arcade) E.arcade(t.dataset.arcade);
    if (t.id === 'p-level' && RL.Tilt) RL.Tilt.recenter();
    if (t.id === 'p-flip' && RL.Tilt) { RL.Tilt.setFlip(!RL.Tilt.state.flip); t.classList.toggle('done', RL.Tilt.state.flip); }
    if (t.id === 'p-again' && E.state) E.arcade(E.state.arcade, RL.Arcade && RL.Arcade.level() || 0);
    if (t.dataset.arclevel !== undefined && E.state) E.arcade(E.state.arcade, +t.dataset.arclevel);
    if (t.dataset.lab) E.startLab(t.dataset.lab, houseName(t.dataset.lab));
    if (t.dataset.unpin !== undefined) E.unpin(+t.dataset.unpin);
    if (t.dataset.level) { E.setLevel(+t.dataset.level); refreshPanel(); }
    if (t.dataset.hw) { Snr.setHw(t.dataset.hw); setTimeout(refreshPanel, 300); }
    if (t.dataset.birdmode && RL.Arcade) { RL.Arcade.setBirdMode(t.dataset.birdmode); refreshPanel(); }
    if (t.dataset.unidea !== undefined) E.dropIdea(+t.dataset.unidea);
    if (t.dataset.go !== undefined) E.go(+t.dataset.go);
    if (t.dataset.v) E.vote(t.dataset.v, +t.dataset.d);
    if (t.dataset.hold !== undefined) { Snr.hold(t.dataset.hold || null); refreshPanel(); }
    if (t.dataset.snd) { Snr.sound(t.dataset.snd); refreshPanel(); }
    if (t.dataset.lux) { Snr.light(t.dataset.lux); refreshPanel(); }
    if (t.dataset.rh) { Snr.rh(t.dataset.rh); refreshPanel(); }
    if (t.dataset.st) { Snr.state(Snr.channel, t.dataset.st); refreshPanel(); }
    switch (t.id) {
      case 'p-back': E.back(); break;
      case 'p-skip': E.next(); break;
      case 'p-pause': E.pause(); break;
      case 'p-repeat': E.repeat(); break;
      case 'p-map': E.showMap(); break;
      case 'p-fix': E.fix(); break;
      case 'p-sayagain': E.sayAgain(); break;
      case 'p-pin': E.pin(pinDraft); pinDraft = ''; refreshPanel(); break;
      case 'p-idea': E.addIdea(ideaDraft); ideaDraft = ''; refreshPanel(); break;
      case 'p-again2': E.remeasure(); break;
      case 'p-eyes': setEyeGym(!eyeGym); break;
      case 'p-resetrec': E.resetRecords(); break;
      case 'p-calpt': { const v = parseFloat(($('#calref').value || '').replace(',', '.')); if (!Snr.calPoint(v)) alert(isFinite(v) ? 'Нет данных от прибора — проверьте подключение.' : 'Впишите, что показывает эталонный прибор.'); refreshPanel(); break; }
      case 'p-calreset': Snr.calReset(); refreshPanel(); break;
      case 'p-usesim': await Snr.useSim(); refreshPanel(); break;
      case 'p-lesson': E.start(E.lesson.base); break;
      case 'jall': journalModal(); break;
      case 'csv': downloadCSV(); break;
      case 'p-skipnarr': E.skipNarration(); break;
      case 'r-minus': E.setRounds(E.rounds - 1); refreshPanel(); break;
      case 'r-plus': E.setRounds(E.rounds + 1); refreshPanel(); break;
      case 'present': togglePresent(); break;
      case 'm-group': setBoard(false); break;
      case 'm-board': setBoard(true); break;
      case 'setserver': { const u = prompt('Адрес сервера (пусто — только браузер):', RL.Sync.state.server || ''); if (u !== null) RL.Sync.setServer(u.trim()); break; }
      case 'mute': RL.Voice.muted = !RL.Voice.muted; refreshPanel(); break;
      case 'sfx': Sfx.enabled = !Sfx.enabled; refreshPanel(); break;
      case 'amb': RL.Amb.enabled = !RL.Amb.enabled; refreshPanel(); break;
      case 'music': RL.Music.enabled = !RL.Music.enabled; refreshPanel(); break;
      case 'subsbtn': subsOn = !subsOn; stage.classList.toggle('nosubs', !subsOn); refreshPanel(); break;
      case 'p-blink': Snr.rlCmd('blink'); break;
      case 'serial': try { await Snr.connectSerial(sec => { usbWait = sec; refreshPanel(); }); } catch (err) { if (err && err.name !== 'NotFoundError') alert(err.message); } finally { usbWait = null; refreshPanel(); } break;
      case 'mic': try { if (Snr.devKind === 'mic' && !Snr.lost) Snr.disconnectDev(); else await Snr.connectMic(); refreshPanel(); } catch (err) { alert('Микрофон недоступен: ' + err.message); } break;
      case 'p-dev': try { if (Snr.source === 'dev' && !Snr.lost) Snr.disconnectDev(); else await Snr.connectDev(Snr.channel); refreshPanel(); } catch (err) { alert('Датчик устройства недоступен: ' + err.message); } break;
      case 'p-relock': if (DS) DS.relock(); break;
      case 'p-probe': if (DS) { hwBusy = true; refreshPanel(); try { hwReport = await DS.probe(true); } catch (err) {} hwBusy = false; Snr.autoSource(); refreshPanel(); } break;
      case 'export': {
        download('robiclab-start-journal.json', RL.Journal.exportJSON(), 'application/json'); break;
      }
      case 'clear': if (confirm('Очистить журнал и альбом группы в этом браузере?')) { RL.Journal.clear(); stageKey = ''; refreshPanel(); renderStage(E.state || { screen: 'map' }, E.lesson); } break;
    }
  });
  panel.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('simdet')) simOpen = e.target.open; }, true);
  panel.addEventListener('input', e => {
    if (e.target.id === 'water') { Snr.sim.water = +e.target.value; $('#wv').textContent = e.target.value + '°'; }
    if (e.target.dataset.stl) { Snr.sim[Snr.channel][e.target.dataset.stl] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; }
    if (e.target.dataset.rhl) { Snr.sim.rh[e.target.dataset.rhl] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; }
    if (e.target.dataset.luxl) { Snr.sim.light[e.target.dataset.luxl] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; }
    if (e.target.dataset.lvl) { Snr.sim.sound[e.target.dataset.lvl] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; }
    if (e.target.id === 'pinlabel') pinDraft = e.target.value;
    if (e.target.id === 'idealabel') ideaDraft = e.target.value;
    if (e.target.id === 'autopilot') { autopilot = e.target.checked; apKey = ''; }
  });

  let eyeT = 0, scrCont = 0, scrDay = 0, idleSec = 0;
  const dayKey = () => 'rl.screen.' + new Date().toISOString().slice(0, 10);
  try { scrDay = +localStorage.getItem(dayKey()) || 0; } catch (e) {}
  function setEyeGym(on) {
    eyeGym = on; clearTimeout(eyeT);
    if (on) { if (E.state && E.lesson) E.pause(true); RL.EyeGym.start(() => setEyeGym(false)); eyeT = setTimeout(() => setEyeGym(false), 180000); }   // v48: светлячок ведёт упражнения, ~1,5 мин
    else { if (RL.EyeGym.on) { RL.EyeGym.stop(); RL.Voice.sayParts([]); } scrCont = 0; if (E.state && E.lesson && E.state.paused && !Snr.lost) E.pause(false); }
    stageKey = ''; renderStage(E.state || { screen: 'map' }, E.lesson); refreshPanel();
  }
  const mmss = t => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  setInterval(() => {
    const S = E.state, paused = eyeGym || (S && S.paused) || document.hidden;
    if (paused) { if (++idleSec >= 60) scrCont = 0; }
    else { idleSec = 0; scrCont++; scrDay++; if (scrDay % 15 === 0) try { localStorage.setItem(dayKey(), scrDay); } catch (e) {} }
    const el = $('#scrt'); if (!el) return;
    el.textContent = `Подряд ${mmss(scrCont)} · сегодня ${Math.round(scrDay / 60)} мин`;
    el.className = scrCont >= 420 || scrDay >= 1200 ? 'warn' : scrCont >= 300 ? 'soon' : 'muted';
    el.title = scrCont >= 420 ? 'Больше 7 минут подряд: пора сделать гимнастику для глаз или поработать без экрана.' : scrDay >= 1200 ? 'Сегодня у экрана больше 20 минут (норма для интерактивной доски).' : '';
  }, 1000);

  // свои рисованные иконки вместо системных эмодзи на экране детей (v44, js/icons.js)
  const ICON_RE = RL.icons && Object.keys(RL.icons).length ? new RegExp('(' + Object.keys(RL.icons).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\uFE0F?', 'gu') : null;
  function iconize(root) {
    if (!ICON_RE) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) { ICON_RE.lastIndex = 0; if (ICON_RE.test(n.nodeValue) && !n.parentNode.closest('.simtag, .subs')) list.push(n); }
    list.forEach(n => { const f = document.createDocumentFragment(); let last = 0; const v = n.nodeValue; ICON_RE.lastIndex = 0;
      for (let m; (m = ICON_RE.exec(v));) { if (m.index > last) f.append(v.slice(last, m.index)); const i = document.createElement('img'); i.className = 'emj'; i.alt = m[1]; i.draggable = false; i.src = 'img/icons/' + RL.icons[m[1]] + '.webp'; f.append(i); last = m.index + m[0].length; }
      if (last < v.length) f.append(v.slice(last)); n.replaceWith(f); });
  }
  if (ICON_RE) { let q = 0; new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; iconize(stage); }); }).observe(stage, { childList: true, subtree: true, characterData: true }); }

  function togglePresent() { app.classList.toggle('present'); setTimeout(drawChart, 50); }
  $('#showpanel').addEventListener('click', togglePresent);

  // пробел у новых приборов: самое большое значение из таблицы симулятора, отпустить — первое (опорное)
  function spaceNew(down) { const t = Snr.sim[Snr.channel], ks = Object.keys(t).filter(k => k !== 'state'); if (!ks.length) return;
    Snr.state(Snr.channel, down ? ks.reduce((a, b) => t[b] > t[a] ? b : a) : ks[0]); refreshPanel(); }
  stage.addEventListener('pointerdown', e => {
    const mg = $('#mapgl'); if (!mg || !RL.MapFX || e.target.closest('button, .house, .say, .hud')) return;
    const r = mg.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; RL.MapFX.tap(u, v) || RL.MapLife.tap(u, v);
  });
  document.addEventListener('keydown', e => {
    if (e.target.id === 'pinlabel' && e.key === 'Enter') { E.pin(pinDraft); pinDraft = ''; refreshPanel(); return; }
    if (e.target.id === 'idealabel' && e.key === 'Enter') { E.addIdea(ideaDraft); ideaDraft = ''; refreshPanel(); setTimeout(() => { const i = $('#idealabel'); if (i) i.focus(); }, 0); return; }
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Escape') { const m = $('#jmodal'); if (m) m.remove(); else E.pause(); }
    if (e.code === 'KeyR' && !e.ctrlKey && !e.metaKey) E.sayAgain();
    if (e.code === 'Enter' && e.target.tagName !== 'BUTTON' && E.state && E.state.lab) E.pin(pinDraft);
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) { CV[Snr.channel] ? spaceNew(true) : Snr.channel === 'rh' ? Snr.rh('breath') : Snr.channel === 'light' ? Snr.light('open') : Snr.channel === 'sound' ? Snr.sound('noise') : Snr.hold('hand'); refreshPanel(); } }
    if (e.code === 'KeyP' || e.key === 'з') togglePresent();
    if (e.code === 'ArrowRight') E.next();
    if (e.code === 'ArrowLeft') E.back();
  });
  document.addEventListener('keyup', e => { if (e.code === 'Space') { CV[Snr.channel] ? spaceNew(false) : Snr.channel === 'rh' ? Snr.rh('room') : Snr.channel === 'light' ? Snr.light('room') : Snr.channel === 'sound' ? Snr.sound('quiet') : Snr.hold(null); refreshPanel(); } });

  document.addEventListener('rl:say', e => { const s = $('#subs'); if (s) s.textContent = e.detail; const p = $('#psay'); if (p) p.textContent = e.detail; });
  Snr.onDevice(d => { const moved = device && (device.source !== d.source || device.kind !== d.kind || !!device.lost !== !!d.lost); device = d; if (moved && panel.innerHTML) refreshPanel(); if (moved && E.state) renderStage(E.state, E.lesson); });
  // пульс и pH по камере: подсказка детям меняется, когда палец лёг на камеру или нашёлся пульс
  let devSeen = ''; setInterval(() => { if (!Snr.devKind || !E.state) return; const k = Snr.devKind + RL.DevSens.state.finger + !!RL.DevSens.state.bpm; if (k !== devSeen) { devSeen = k; renderStage(E.state, E.lesson); } }, 400);   // подключили или отключили датчик — пульт перерисовать

  RL.Sync.subscribe(() => { if (panel.innerHTML) refreshPanel(); });
  E.subscribe((S, L) => { renderStage(S, L); renderPanel(S, L); autopilotTick(S, L); });
  setInterval(updateLive, 50);
  // экран загрузки: сначала карта и герои, чтобы на медленном интернете не было белых пятен
  function preload(done) {
    const list = ['img/map_empty.jpg?v=36'].concat(...['asya', 'tim', 'robik'].map(n => RL.Rig && RL.Rig.srcs ? RL.Rig.srcs(n) : []));
    const ov = document.createElement('div'); ov.className = 'loading';
    ov.innerHTML = '<div class="lbrand"><img src="img/logo.svg" alt="робиклаб"></div><div class="lbox wood"><div class="ht plank">Городок Почему</div><img class="lrob" src="img/robik_happy.webp" alt=""><div class="lbar"><i id="lfill"></i></div><div class="ln">Робик открывает ворота…</div></div>';
    stage.appendChild(ov);
    let n = 0, fin = false;
    const finish = () => { if (fin) return; fin = true; ov.classList.add('out'); setTimeout(() => ov.remove(), 450); done(); };
    list.forEach(src => { const i = new Image(); i.onload = i.onerror = () => { n++; const f = $('#lfill'); if (f) f.style.width = (n / list.length * 100) + '%'; if (n >= list.length) finish(); }; i.src = src; });
    setTimeout(finish, 20000);   // совсем плохая сеть — открываем как есть
  }
  const q = qs;
  if (q.has('present')) app.classList.add('present');
  preload(() => {
  if (q.get('demo') !== null) E.demo(q.get('lesson') || 'heat-1', +q.get('demo'));
  else if (q.get('lesson')) E.start(q.get('lesson'));
  else if (q.get('lab')) E.startLab(q.get('lab'), houseName(q.get('lab')));
  else E.showMap();
  });
})();
