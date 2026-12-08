// Журнал и альбом группы (localStorage). Общий для приложения и страницы журнала педагога (journal.html).
window.RL = window.RL || {};

// ---------- журнал и альбом ----------
RL.Journal = {
  list() { try { return JSON.parse(localStorage.getItem('rl.journal') || '[]'); } catch (e) { return []; } },
  add(entry) { const l = RL.Journal.list(); l.unshift(entry); try { localStorage.setItem('rl.journal', JSON.stringify(l.slice(0, 200))); } catch (e) {} },
  // наклейки считаются по урокам: {'body-3': 2, …}; у каждого урока своя коллекция (свой ряд на странице дома)
  stickers() {
    try {
      const s = localStorage.getItem('rl.album2'); if (s) return JSON.parse(s);
      const old = JSON.parse(localStorage.getItem('rl.album') || '{}'), a = {};   // старый альбом считал по домам — отдаём первому уроку дома
      Object.keys(old).forEach(h => { a[h + '-1'] = old[h]; });
      return a;
    } catch (e) { return {}; }
  },
  // по домам (для карты): сумма наклеек уроков дома
  album() { const s = RL.Journal.stickers(), a = {}; Object.keys(s).forEach(id => { const h = id.replace(/-\d+$/, ''); a[h] = (a[h] || 0) + s[id]; }); return a; },
  addSticker(lessonId) { const s = RL.Journal.stickers(); s[lessonId] = (s[lessonId] || 0) + 1; try { localStorage.setItem('rl.album2', JSON.stringify(s)); } catch (e) {} },
  exportJSON() {
    // Формат выгрузки в COR — предположение, сверить с командой COR.
    return JSON.stringify({ format: 'robiclab-start-journal/0.1', group: 'Солнышко', exported: new Date().toISOString(), entries: RL.Journal.list() }, null, 2);
  },
  // понятное описание записи: догадки, замеры, итог (для таблицы и CSV)
  describe(e) {
    const L = RL.content[e.base || e.lesson], unit = e.unit === '°' ? '°' : '';
    const num = v => v === null || v === undefined ? '' : (Math.round(v * 10) / 10 + unit);
    if (e.kind === 'lab') return { type: 'Лаборатория', votes: '', guessed: '',
      measures: (e.marks || []).map(m => m.label + ': ' + num(m.v)).join(', '),
      outcome: e.max !== null && e.max !== undefined ? 'от ' + num(e.min) + ' до ' + num(e.max) : '' };
    const m = L && L.steps.find(x => x.type === 'measure'), g = L && L.steps.find(x => x.type === 'guess');
    const lbl = k => { const c = m && m.conditions.find(x => x.key === k); return c ? c.label : k; };
    const opt = k => { const o = g && g.options.find(x => x.key === k); return o ? o.label : lbl(k); };
    return { type: 'Урок',
      votes: Object.entries(e.votes || {}).map(([k, n]) => opt(k) + ' — ' + n).join(', '),
      guessed: e.guessed === true ? 'да' : e.guessed === false ? 'нет' : '',
      measures: Object.entries(e.results || {}).map(([k, v]) => lbl(k) + ': ' + num(v)).join(', '),
      outcome: e.winner === 'tie' ? 'почти одинаково' : e.winner ? 'больше всего — ' + lbl(e.winner).toLowerCase() : '' };
  },
  // CSV для Excel: точка с запятой и BOM, чтобы русские буквы открылись правильно
  exportCSV() {
    const q = s => '"' + String(s === undefined || s === null ? '' : s).replace(/"/g, '""') + '"';
    const head = ['Дата', 'Время', 'Занятие', 'Тип', 'Минут', 'Звёзды', 'Догадки группы', 'Угадали', 'Замеры', 'Итог'];
    const rows = RL.Journal.list().map(e => { const d = new Date(e.date), x = RL.Journal.describe(e);
      return [d.toLocaleDateString('ru-RU'), d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), e.title, x.type, e.minutes, e.stars, x.votes, x.guessed, x.measures, x.outcome]; });
    return '﻿' + [head].concat(rows).map(r => r.map(q).join(';')).join('\r\n');
  },
  markSynced(dates) { const l = RL.Journal.list().map(e => dates.includes(e.date) ? { ...e, synced: true } : e); try { localStorage.setItem('rl.journal', JSON.stringify(l)); } catch (e) {} },
  clear() { try { localStorage.removeItem('rl.journal'); localStorage.removeItem('rl.album'); localStorage.removeItem('rl.album2'); } catch (e) {} }
};

