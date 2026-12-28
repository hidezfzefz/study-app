/* Study Calm — plain JavaScript, no build step, no backend. */
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants
  // ---------------------------------------------------------------------------

  const TZ = 'Africa/Casablanca';
  const STORAGE_KEY = 'study-calm-v1';
  const BLOCK_MIN = 35;
  const MAX_SUBJECTS = 4;
  const MIN_MS = 60 * 1000;
  const HOUR_MS = 60 * MIN_MS;
  const DAY_MS = 24 * HOUR_MS;
  const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  // 2024-01-01 was a Monday. Used to turn the extra subject by one each week.
  const ROTATION_EPOCH_DAY = Math.floor(Date.UTC(2024, 0, 1) / DAY_MS);

  // Learn content comes from lessons.js, which loads before this file.
  const UNITS = [
    { id: 'adc', code: 'ADC', name: 'Alimenter, Distribuer, Convertir', blurb: 'Power supplies, protection, and motors.' },
    { id: 'atc', code: 'ATC', name: 'Acquérir, Traiter, Communiquer', blurb: 'AOP, filters, CNA/CAN, sensors, logic, and control.' },
    { id: 't', code: 'T', name: 'Transmettre', blurb: 'Mechanical power, speed ratios, and movement.' },
    { id: 'pe', code: 'PE', name: 'Pneumatique (air comprimé)', blurb: 'The pneumatic basics: air chain, valves, and cylinders.' }
  ];
  const COURSE = Array.isArray(window.STUDY_LESSONS) ? window.STUDY_LESSONS : [];
  const LESSON_BY_ID = new Map(COURSE.map((lesson) => [lesson.id, lesson]));
  const GROUPS = [
    { id: 'si', label: 'SI', code: 'SI', name: 'Sciences de l’ingénieur', blurb: '', lead: 'Short lessons and quizzes for the 2 bac SI program. Everything works offline.' },
    { id: 'maths', label: 'Maths', code: 'MA', name: 'Mathématiques · 2 bac STE', blurb: 'Limites, dérivation, log et exp, suites, primitives et intégrales, complexes, géométrie dans l’espace, probabilités et statistiques, équations différentielles.', lead: 'Short Maths lessons for the 2 bac STE program, with gentle steps and real numbers. Everything works offline.' },
    { id: 'physique', label: 'Physique', code: 'PH', name: 'Physique · 2 bac STE', blurb: 'RC, RL, RLC, ondes, nucléaire, électricité et électromagnétisme, mécanique.', lead: 'Short Physique lessons for the 2 bac STE program, with real numbers and units. Everything works offline.' }
  ];
  function lessonGroup(lesson) {
    return lesson && lesson.group ? lesson.group : 'si';
  }

  // Bilal's G1 timetable. day: 1 = Monday ... 5 = Friday.
  const SEED_ROWS = [
    [1, 'Arabe', '08:00', '09:00', 'Salle 2'],
    [1, 'Anglais', '09:00', '10:00', 'Salle 15'],
    [1, 'Français', '10:00', '11:00', 'Salle 6'],
    [1, 'EPS', '11:00', '12:00', 'Terrain 2'],

    [2, 'ADC', '08:00', '10:00', 'SI 1'],
    [2, 'PE', '10:00', '12:00', 'SI 5'],
    [2, 'Philosophie', '14:30', '16:30', 'Salle 4'],
    [2, 'T2STE3', '16:30', '18:30', 'SI 3'],

    [3, 'Physique', '08:00', '10:00', 'PC 7'],
    [3, 'Arabe', '10:00', '11:00', 'Salle 4'],
    [3, 'Islamique', '11:00', '12:00', 'Salle 1'],
    [3, 'Maths', '14:00', '16:00', 'Salle 9'],
    [3, 'Anglais', '16:00', '17:00', 'Salle 16'],

    [4, 'Français', '08:00', '09:00', 'Salle 7'],
    [4, 'Anglais', '09:00', '10:00', 'Salle 15'],
    [4, 'Physique', '14:00', '16:00', 'PC 2'],
    [4, 'Maths', '16:00', '18:00', 'Salle 8'],

    [5, 'Français', '08:00', '10:00', 'Salle 7'],
    [5, 'Maths', '10:00', '11:00', 'Salle 8'],
    [5, 'EPS', '11:00', '12:00', 'Terrain 2'],
    [5, 'ATC', '14:00', '17:00', 'SI 7']
  ];

  const ICON = {
    check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
    circle: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5"/></svg>',
    calendar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3M8 17h6"/></svg>',
    cards: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="14" height="14" rx="3"/><path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h9A2.5 2.5 0 0 1 21 5.5v9a2.5 2.5 0 0 1-2.5 2.5H17"/></svg>',
    retry: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4.5V9h4.5"/></svg>',
    clipboard: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4.5h6v3H9zM8.5 11h7M8.5 15h5"/></svg>',
    download: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 10.5L12 15l4.5-4.5M4 20h16"/></svg>',
    upload: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7.5 8.5L12 4l4.5 4.5M4 20h16"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"/></svg>',
    chevronRight: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    chevronLeft: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
  };

  // ---------------------------------------------------------------------------
  // Time helpers. All dates and times use the Africa/Casablanca time zone.
  // ---------------------------------------------------------------------------

  const zonedFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
  const dateLongFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const dateDayFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long'
  });
  const dateShortFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short'
  });
  const weekdayShortFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short' });
  const monthShortFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', month: 'short' });

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function zonedParts(date) {
    const out = {};
    for (const part of zonedFmt.formatToParts(date)) {
      if (part.type !== 'literal') out[part.type] = Number(part.value);
    }
    return out;
  }

  function todayKey(date = new Date()) {
    const p = zonedParts(date);
    return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
  }

  function isValidDateKey(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [y, m, d] = value.split('-').map(Number);
    if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
  }

  function isValidTime(value) {
    return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  }

  function isoDayFromKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return day === 0 ? 7 : day; // 1 = Monday ... 7 = Sunday
  }

  function addDaysKey(key, amount) {
    const [y, m, d] = key.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d) + amount * DAY_MS);
    return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
  }

  function dateFromKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12));
  }

  function formatLongDate(key) {
    return dateLongFmt.format(dateFromKey(key));
  }

  function formatDayDate(key) {
    return dateDayFmt.format(dateFromKey(key));
  }

  function formatShortDate(key) {
    return dateShortFmt.format(dateFromKey(key)).replace(',', '');
  }

  // Convert a wall-clock date and time in Casablanca to a real point in time.
  function wallTimeToDate(dateKey, timeStr) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const [hh, mm] = timeStr.split(':').map(Number);
    const wanted = Date.UTC(y, m - 1, d, hh, mm, 0);
    let guess = wanted;
    for (let i = 0; i < 4; i += 1) {
      const p = zonedParts(new Date(guess));
      const shown = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      const diff = wanted - shown;
      if (diff === 0) break;
      guess += diff;
    }
    return new Date(guess);
  }

  function formatClock(timestamp) {
    const p = zonedParts(new Date(timestamp));
    return `${pad2(p.hour)}:${pad2(p.minute)}`;
  }

  function formatDue(timestamp, now) {
    const targetKey = todayKey(new Date(timestamp));
    const nowKey = todayKey(now);
    const clock = formatClock(timestamp);
    if (targetKey === nowKey) return `today at ${clock}`;
    if (targetKey === addDaysKey(nowKey, 1)) return `tomorrow at ${clock}`;
    return `${formatShortDate(targetKey)} at ${clock}`;
  }

  function relativeText(timestamp, now) {
    const delta = timestamp - now.getTime();
    if (delta < 0) return '';
    if (delta < MIN_MS) return 'in less than 1 min';
    if (delta < HOUR_MS) return `in ${Math.max(1, Math.ceil(delta / MIN_MS))} min`;
    if (delta < DAY_MS) {
      const hours = Math.max(1, Math.round(delta / HOUR_MS));
      return `in ${hours} hour${hours === 1 ? '' : 's'}`;
    }
    const nowKey = todayKey(now);
    const targetKey = todayKey(new Date(timestamp));
    const days = Math.round((Date.parse(`${targetKey}T00:00:00Z`) - Date.parse(`${nowKey}T00:00:00Z`)) / DAY_MS);
    if (days <= 1) return 'tomorrow';
    if (days < 14) return `in ${days} days`;
    const weeks = Math.round(days / 7);
    return `in ${weeks} week${weeks === 1 ? '' : 's'}`;
  }

  // ---------------------------------------------------------------------------
  // Text and escaping helpers
  // ---------------------------------------------------------------------------

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  function cleanLine(value, maxLength) {
    return String(value ?? '').normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, maxLength);
  }

  function cleanMultiline(value, maxLength) {
    return String(value ?? '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, maxLength);
  }

  function subjectKey(value) {
    return cleanLine(value, 80).toLowerCase();
  }

  let idCounter = 0;
  function newId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return `${prefix}-${window.crypto.randomUUID()}`;
    }
    idCounter += 1;
    return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  // ---------------------------------------------------------------------------
  // Saved data
  // ---------------------------------------------------------------------------

  function seedState() {
    return {
      version: 1,
      timetable: SEED_ROWS.map(([day, subject, start, end, room]) => ({
        id: newId('class'), day, subject, start, end, room
      })),
      tests: [],
      cards: [],
      done: {},
      learn: {}
    };
  }

  function cleanTimetable(list) {
    const out = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const day = Number(item.day);
      const subject = cleanLine(item.subject, 60);
      const start = typeof item.start === 'string' ? item.start : '';
      const end = typeof item.end === 'string' ? item.end : '';
      if (!Number.isInteger(day) || day < 1 || day > 5 || !subject) continue;
      if (!isValidTime(start) || !isValidTime(end) || end <= start) continue;
      out.push({
        id: newId('class'), day, subject, start, end, room: cleanLine(item.room, 40)
      });
    }
    return out;
  }

  function cleanTests(list) {
    const out = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const subject = cleanLine(item.subject, 60);
      const date = typeof item.date === 'string' ? item.date : '';
      const time = typeof item.time === 'string' ? item.time : '';
      if (!subject || !isValidDateKey(date) || !isValidTime(time)) continue;
      out.push({ id: newId('test'), subject, date, time });
    }
    return out;
  }

  function cleanCards(list, nowMs) {
    const out = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const subject = cleanLine(item.subject, 60);
      const question = cleanLine(item.question, 240);
      const answer = cleanMultiline(item.answer, 600);
      if (!subject || !question || !answer) continue;
      const createdAt = Number.isFinite(Number(item.createdAt)) && Number(item.createdAt) > 0
        ? Math.trunc(Number(item.createdAt)) : nowMs;
      const dueAt = Number.isFinite(Number(item.dueAt)) ? Math.trunc(Number(item.dueAt)) : nowMs;
      const goodStreak = Math.max(0, Math.min(50, Math.floor(Number(item.goodStreak) || 0)));
      const inMistakes = item.inMistakes === true;
      const lessonId = cleanLine(item.lessonId, 80);
      const lesson = cleanLine(item.lesson, 120);
      out.push({
        id: newId('card'),
        subject,
        question,
        answer,
        createdAt,
        dueAt,
        goodStreak,
        inMistakes,
        mistakeFixed: inMistakes && item.mistakeFixed === true,
        lastMistakeAt: Number.isFinite(Number(item.lastMistakeAt)) ? Math.trunc(Number(item.lastMistakeAt)) : 0,
        lessonId: LESSON_BY_ID.has(lessonId) ? lessonId : '',
        lesson
      });
    }
    return out;
  }

  function cleanDone(rawDone) {
    const out = {};
    if (!rawDone || typeof rawDone !== 'object' || Array.isArray(rawDone)) return out;
    for (const [key, value] of Object.entries(rawDone)) {
      if (!isValidDateKey(key) || !Array.isArray(value)) continue;
      const keys = [...new Set(value
        .filter((entry) => typeof entry === 'string')
        .map((entry) => subjectKey(entry))
        .filter(Boolean))];
      if (keys.length) out[key] = keys;
    }
    return out;
  }

  function cleanLearn(rawLearn) {
    const out = {};
    if (!rawLearn || typeof rawLearn !== 'object' || Array.isArray(rawLearn)) return out;
    for (const [id, item] of Object.entries(rawLearn)) {
      const lesson = LESSON_BY_ID.get(id);
      if (!lesson || !item || typeof item !== 'object' || Array.isArray(item)) continue;
      const entry = {
        read: item.read === true,
        answers: {},
        best: Number.isInteger(item.best) && item.best >= 0 && item.best <= lesson.quiz.length ? item.best : null
      };
      if (item.answers && typeof item.answers === 'object' && !Array.isArray(item.answers)) {
        for (const [key, ans] of Object.entries(item.answers)) {
          const index = Number(key);
          if (!Number.isInteger(index) || index < 0 || index >= lesson.quiz.length || !ans || typeof ans !== 'object') continue;
          const q = lesson.quiz[index];
          if (q.type === 'mcq') {
            const value = Number(ans.value);
            if (!Number.isInteger(value) || value < 0 || value >= q.options.length) continue;
            entry.answers[String(index)] = { value, correct: value === q.correct };
          } else if (typeof ans.value === 'string' && ans.value.trim()) {
            entry.answers[String(index)] = { value: ans.value.trim().slice(0, 40), correct: ans.correct === true };
          }
        }
      }
      out[id] = entry;
    }
    return out;
  }

  function normalizeData(raw, nowMs) {
    if (!raw || typeof raw !== 'object') return null;
    if (!Array.isArray(raw.timetable) || !Array.isArray(raw.tests) || !Array.isArray(raw.cards)) return null;
    return {
      version: 1,
      timetable: cleanTimetable(raw.timetable),
      tests: cleanTests(raw.tests),
      cards: cleanCards(raw.cards, nowMs),
      done: cleanDone(raw.done),
      learn: cleanLearn(raw.learn)
    };
  }

  function parseBackup(parsed, now) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'This is not a Study Calm backup.' };
    }
    let raw = parsed;
    if (parsed.app !== undefined) {
      if (parsed.app !== 'study-calm') return { ok: false, error: 'This is not a Study Calm backup.' };
      if (parsed.version !== undefined && parsed.version !== 1) {
        return { ok: false, error: 'This backup was made by a newer version of Study Calm.' };
      }
      raw = parsed.data;
    } else if (!Object.prototype.hasOwnProperty.call(parsed, 'timetable')
      && !Object.prototype.hasOwnProperty.call(parsed, 'tests')
      && !Object.prototype.hasOwnProperty.call(parsed, 'cards')) {
      return { ok: false, error: 'This is not a Study Calm backup.' };
    }
    const data = normalizeData(raw, now.getTime());
    if (!data) return { ok: false, error: 'This backup is missing data.' };
    return { ok: true, data };
  }

  function loadState() {
    let raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return { state: seedState(), warning: 'This browser is blocking saved data. Changes will not be kept.' };
    }
    if (!raw) return { state: seedState(), warning: '' };
    try {
      const parsed = JSON.parse(raw);
      const source = parsed && parsed.app === 'study-calm' ? parsed.data : parsed;
      const data = normalizeData(source, Date.now());
      if (data) return { state: data, warning: '' };
    } catch (error) {
      // Fall through to a fresh state and tell the user.
    }
    return {
      state: seedState(),
      warning: 'Saved data could not be read. The app started fresh. Import a backup if you have one.'
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      showToast('Could not save. Phone storage may be full.');
      return false;
    }
  }

  function cloneState() {
    return JSON.parse(JSON.stringify(state));
  }

  // ---------------------------------------------------------------------------
  // Subjects, weekly plan, and tests
  // ---------------------------------------------------------------------------

  function allSubjects() {
    const map = new Map();
    for (const item of [...state.timetable, ...state.tests, ...state.cards]) {
      const name = cleanLine(item.subject, 60);
      const key = subjectKey(name);
      if (key && !map.has(key)) map.set(key, name);
    }
    return [...map.values()].sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
  }

  function canonicalSubject(name) {
    const cleaned = cleanLine(name, 60);
    const key = subjectKey(cleaned);
    return allSubjects().find((subject) => subjectKey(subject) === key) || cleaned;
  }

  function testsWithTime() {
    return state.tests
      .map((test) => ({ ...test, at: wallTimeToDate(test.date, test.time).getTime() }))
      .filter((test) => Number.isFinite(test.at));
  }

  function classesOnDay(day) {
    return state.timetable
      .filter((item) => item.day === day)
      .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.subject.localeCompare(b.subject));
  }

  function nextStudyDayKey(now) {
    let key = todayKey(now);
    for (let i = 0; i < 7; i += 1) {
      if (isoDayFromKey(key) <= 5) return key;
      key = addDaysKey(key, 1);
    }
    return key;
  }

  // Pick up to four subjects for one date:
  // 1. Subjects with an upcoming test come first, closest test first.
  // 2. All other subjects keep a weekly rotation, so the fifth subject on
  //    Wednesday (or any extra subject) takes its turn.
  function computePlan(dateKey, now) {
    const day = isoDayFromKey(dateKey);
    const classes = classesOnDay(day);
    const base = [];
    const seen = new Set();
    for (const item of classes) {
      const key = subjectKey(item.subject);
      if (key && !seen.has(key)) {
        seen.add(key);
        base.push(key);
      }
    }
    if (!base.length) return [];

    const nowMs = now.getTime();
    const nearest = new Map();
    for (const test of testsWithTime()) {
      if (test.at < nowMs) continue;
      const key = subjectKey(test.subject);
      if (!nearest.has(key) || test.at < nearest.get(key).at) nearest.set(key, test);
    }

    const dayNumber = Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / DAY_MS);
    const weekIndex = Math.floor((dayNumber - ROTATION_EPOCH_DAY) / 7);
    const count = base.length;
    const shift = ((weekIndex % count) + count) % count;
    const rotated = base.map((_, index) => base[(index + shift) % count]);
    const position = new Map(rotated.map((key, index) => [key, index]));

    const tested = rotated
      .filter((key) => nearest.has(key))
      .sort((a, b) => (nearest.get(a).at - nearest.get(b).at) || (position.get(a) - position.get(b)));
    const rest = rotated.filter((key) => !nearest.has(key));
    const chosen = [...tested, ...rest].slice(0, Math.min(MAX_SUBJECTS, count));

    return chosen.map((key) => {
      const firstClass = classes.find((item) => subjectKey(item.subject) === key);
      return {
        key,
        subject: firstClass.subject,
        firstClass,
        test: nearest.get(key) || null
      };
    });
  }

  // ---------------------------------------------------------------------------
  // Recall cards
  // ---------------------------------------------------------------------------

  function getDueCards(now = new Date()) {
    const nowMs = now.getTime();
    return state.cards
      .filter((card) => card.dueAt <= nowMs)
      .sort((a, b) => a.dueAt - b.dueAt || a.createdAt - b.createdAt);
  }

  function getNextDueCard(now = new Date()) {
    const nowMs = now.getTime();
    const future = state.cards.filter((card) => card.dueAt > nowMs).sort((a, b) => a.dueAt - b.dueAt);
    return future[0] || null;
  }

  // First Good: 3 days. Second Good in a row: 7 days. Third and later: 14 days.
  function goodIntervalDays(goodStreakBefore) {
    if (goodStreakBefore <= 0) return 3;
    if (goodStreakBefore === 1) return 7;
    return 14;
  }

  function applyRating(card, rating, nowMs) {
    if (rating === 'again') {
      card.dueAt = nowMs + 10 * MIN_MS;
      card.goodStreak = 0;
      card.inMistakes = true;
      card.mistakeFixed = false;
      card.lastMistakeAt = nowMs;
    } else if (rating === 'hard') {
      card.dueAt = nowMs + DAY_MS;
      card.goodStreak = 0;
    } else {
      const days = goodIntervalDays(card.goodStreak);
      card.dueAt = nowMs + days * DAY_MS;
      card.goodStreak += 1;
      if (card.inMistakes && card.goodStreak >= 2) card.mistakeFixed = true;
    }
  }

  function mistakeNote(card) {
    if (!card.inMistakes) return '';
    if (card.mistakeFixed) {
      return '<p class="mistake-note is-fixed">Mistake card · fixed. Remove it in Mistakes when you are ready.</p>';
    }
    if (card.goodStreak >= 1) {
      return '<p class="mistake-note">Mistake card · 1 Good in a row. One more Good fixes it.</p>';
    }
    return '<p class="mistake-note">Mistake card · Rate Good twice in a row to fix it.</p>';
  }

  // ---------------------------------------------------------------------------
  // Toasts and sheets
  // ---------------------------------------------------------------------------

  function showToast(message, options = {}) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toast-text');
    const action = document.getElementById('toast-action');
    clearTimeout(toastTimer);
    toastUndo = typeof options.onAction === 'function' ? options.onAction : null;
    text.textContent = message;
    if (options.actionLabel && toastUndo) {
      action.textContent = options.actionLabel;
      action.hidden = false;
    } else {
      action.hidden = true;
      action.textContent = '';
    }
    toast.hidden = false;
    toastTimer = setTimeout(hideToast, options.duration || 5200);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    const toast = document.getElementById('toast');
    toast.hidden = true;
    toastUndo = null;
  }

  function openSheet({ eyebrow, title, body, context }) {
    document.getElementById('sheet-eyebrow').textContent = eyebrow || '';
    document.getElementById('sheet-title').textContent = title || '';
    document.getElementById('sheet-body').innerHTML = body;
    sheetContext = context || {};
    if (!sheet.open) sheet.showModal();
    requestAnimationFrame(() => {
      const first = sheet.querySelector('[data-autofocus]');
      if (first) first.focus();
    });
  }

  function closeSheet() {
    if (sheet.open) sheet.close();
    else sheetContext = null;
  }

  function subjectOptions(selectedKey) {
    return allSubjects().map((subject) => (
      `<option value="${esc(subject)}"${subjectKey(subject) === selectedKey ? ' selected' : ''}>${esc(subject)}</option>`
    )).join('');
  }

  function setFormError(form, message, field) {
    const box = form.querySelector('.form-error');
    if (box) {
      box.textContent = message;
      box.hidden = false;
    }
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
  }

  function clearFormError(form) {
    const box = form.querySelector('.form-error');
    if (box) {
      box.hidden = true;
      box.textContent = '';
    }
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
  }

  // ---------------------------------------------------------------------------
  // Render: helpers
  // ---------------------------------------------------------------------------

  function activeTab() {
    if (view === 'learn' || view === 'lesson') return 'learn';
    if (view === 'today' || view === 'cards' || view === 'mistakes') return view;
    return 'settings';
  }

  function setBadge(element, count) {
    if (count > 0) {
      element.textContent = count > 99 ? '99+' : String(count);
      element.hidden = false;
    } else {
      element.textContent = '';
      element.hidden = true;
    }
  }

  function updateNav(now) {
    const active = activeTab();
    document.querySelectorAll('.tab').forEach((tab) => {
      const on = tab.dataset.tab === active;
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    setBadge(document.querySelector('[data-tab="cards"] .tab-badge'), getDueCards(now).length);
    setBadge(
      document.querySelector('[data-tab="mistakes"] .tab-badge'),
      state.cards.filter((card) => card.inMistakes && !card.mistakeFixed).length
    );
  }

  function timeSignature(now) {
    const key = todayKey(now);
    const due = getDueCards(now).map((card) => card.id).join(',');
    let plan = '';
    if (view === 'today') {
      const targetKey = isoDayFromKey(key) > 5 ? nextStudyDayKey(now) : key;
      plan = computePlan(targetKey, now).map((item) => `${item.key}@${item.test ? item.test.at : ''}`).join(',');
    }
    return `${view}|${key}|${due}|${plan}`;
  }

  // ---------------------------------------------------------------------------
  // Render: Today
  // ---------------------------------------------------------------------------

  function planTestText(test, now) {
    const datePart = test.date === todayKey(now) ? 'today' : formatShortDate(test.date);
    const rel = relativeText(test.at, now);
    return `Test ${datePart} at ${test.time}${rel ? ` · ${rel}` : ''}`;
  }

  function renderPlanCard(item, index, options) {
    const { done = false, preview = false, dateKey = '', now } = options;
    const cls = ['plan-card', done ? 'is-done' : '', preview ? 'is-preview' : ''].filter(Boolean).join(' ');
    const first = item.firstClass;
    const classLine = `Class ${first.start}–${first.end}${first.room ? ` · ${first.room}` : ''}`;
    const testLine = item.test
      ? `<p class="test-tag">${ICON.calendar}<span>${esc(planTestText(item.test, now))}</span></p>`
      : '';
    const indexHtml = done ? ICON.check : String(index + 1);
    const button = preview ? '' : `
      <button type="button" class="done-btn" data-action="toggle-done" data-date="${esc(dateKey)}" data-subject="${esc(item.key)}" aria-pressed="${done ? 'true' : 'false'}">
        ${done ? ICON.check : ICON.circle}<span>${done ? 'Done' : 'Mark done'}</span>
      </button>`;
    return `
      <article class="${cls}">
        <div class="plan-top">
          <span class="plan-index" aria-hidden="true">${indexHtml}</span>
          <div class="plan-text">
            <div class="plan-title-row">
              <h3 class="plan-subject">${esc(item.subject)}</h3>
              <span class="plan-time">${BLOCK_MIN} min</span>
            </div>
            <p class="plan-meta">${esc(classLine)}</p>
            ${testLine}
          </div>
        </div>
        ${button}
      </article>`;
  }

  function renderRecallSummary(dueCount, totalCards) {
    const hasDue = dueCount > 0;
    let title = 'No cards due today';
    let copy = totalCards ? 'You are all caught up.' : 'Add cards after your next class.';
    if (hasDue) {
      title = `${dueCount} card${dueCount === 1 ? '' : 's'} due today`;
      copy = 'Short review. Tap when you are ready.';
    }
    return `
      <div class="section-head">
        <h2>Recall cards</h2>
      </div>
      <div class="recall-card">
        <div class="recall-count" aria-hidden="true">${dueCount}</div>
        <div class="recall-text">
          <strong>${esc(title)}</strong>
          <small>${esc(copy)}</small>
        </div>
        <button type="button" class="btn ${hasDue ? 'btn-primary' : 'btn-soft'} btn-small" data-action="go" data-view="cards">${hasDue ? 'Review' : 'Open'}</button>
      </div>`;
  }

  function renderToday(now) {
    const key = todayKey(now);
    const day = isoDayFromKey(key);
    const weekend = day > 5;
    const dueCount = getDueCards(now).length;
    const totalCards = state.cards.length;

    if (weekend) {
      const nextKey = nextStudyDayKey(now);
      const nextDay = isoDayFromKey(nextKey);
      const nextName = WEEKDAYS[nextDay - 1];
      const nextPlan = computePlan(nextKey, now);
      const nextList = nextPlan.length
        ? nextPlan.map((item, index) => renderPlanCard(item, index, { preview: true, now })).join('')
        : `<p class="day-empty">No classes on ${nextName} yet.</p>`;
      const previewNote = nextPlan.length
        ? `<p class="preview-note">${esc(formatDayDate(nextKey))}. Come back on ${nextName} to mark these blocks done.</p>`
        : '';
      return `
        <section class="screen" aria-label="Today">
          <div class="date-block">
            <p class="eyebrow">Today</p>
            <h1 class="date-title">${esc(formatDayDate(key))}</h1>
            <p class="date-sub">${esc(key.slice(0, 4))} · Weekend · no classes</p>
          </div>
          <div class="rest-card">
            <div class="rest-icon" aria-hidden="true">${ICON.moon}</div>
            <h2>No classes today.</h2>
            <p>It is the weekend. Rest, or review your cards.</p>
          </div>
          <div class="section-head">
            <h2>Next study day</h2>
            <span class="pill-soft">${nextName}</span>
          </div>
          ${previewNote}
          ${nextList}
          ${renderRecallSummary(dueCount, totalCards)}
        </section>`;
    }

    const plan = computePlan(key, now);
    const doneSet = new Set(state.done[key] || []);
    const doneCount = plan.filter((item) => doneSet.has(item.key)).length;
    const allDone = plan.length > 0 && doneCount === plan.length;
    let planBody;
    if (!plan.length) {
      planBody = `
        <div class="empty-card compact">
          <div class="empty-icon" aria-hidden="true">${ICON.calendar}</div>
          <h2>No classes on ${WEEKDAYS[day - 1]}.</h2>
          <p>Your timetable for this day is empty. Add a class or enjoy the free time.</p>
          <button type="button" class="btn btn-soft btn-big" data-action="go" data-view="timetable">Open Timetable</button>
        </div>`;
    } else {
      const smallNote = plan.length < 2
        ? `<p class="fine-print">Only ${plan.length} subject${plan.length === 1 ? '' : 's'} in the timetable for this day. Add a class in Settings to get 2 to 4 subjects.</p>`
        : '';
      planBody = `
        <p class="hint">Nearest test first. The other subjects take turns.</p>
        ${plan.map((item, index) => renderPlanCard(item, index, { done: doneSet.has(item.key), dateKey: key, now })).join('')}
        ${allDone ? `<div class="done-banner">${ICON.check}<span>All blocks done today. Good work.</span></div>` : ''}
        ${smallNote}`;
    }
    const planCount = plan.length;
    return `
      <section class="screen" aria-label="Today">
        <div class="date-block">
          <p class="eyebrow">Today</p>
          <h1 class="date-title">${esc(formatDayDate(key))}</h1>
          <p class="date-sub">${esc(key.slice(0, 4))} · ${planCount ? `${doneCount} of ${planCount} blocks done · ${BLOCK_MIN} min each` : 'No classes today'}</p>
        </div>
        <div class="section-head">
          <h2>Study plan</h2>
          <span class="pill-soft">${planCount} subject${planCount === 1 ? '' : 's'}</span>
        </div>
        ${planBody}
        ${renderRecallSummary(dueCount, totalCards)}
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Render: Recall cards
  // ---------------------------------------------------------------------------

  function renderStudyCard(card, dueCount, now) {
    const shown = answerShownFor === card.id;
    const goodDays = goodIntervalDays(card.goodStreak);
    const note = mistakeNote(card);
    const ratingBlock = `
      <div class="rating-block" role="group" aria-label="Rate your answer">
        <p class="rate-prompt">How well did you remember?</p>
        <div class="rating-grid">
          <button type="button" class="rate rate-again" data-action="rate" data-rating="again">
            <span>Again</span><small>10 min</small>
          </button>
          <button type="button" class="rate rate-hard" data-action="rate" data-rating="hard">
            <span>Hard</span><small>1 day</small>
          </button>
          <button type="button" class="rate rate-good" data-action="rate" data-rating="good">
            <span>Good</span><small>${goodDays} days</small>
          </button>
        </div>
      </div>`;
    return `
      <article class="study-card" aria-label="Recall card">
        <div class="study-top">
          <div class="study-tags">
            <span class="chip">${esc(card.subject)}</span>
            ${card.lesson ? `<span class="card-lesson">${esc(card.lesson)}</span>` : ''}
          </div>
          <span class="study-count">${dueCount} due today</span>
        </div>
        ${note}
        <p class="study-label">Question</p>
        <h2 class="question">${esc(card.question)}</h2>
        ${shown ? `
          <div class="answer-box" id="answer-box" aria-live="polite">
            <p class="study-label">Answer</p>
            <p class="answer-text">${esc(card.answer)}</p>
          </div>
          ${ratingBlock}` : `
          <button type="button" class="btn btn-primary btn-big" data-action="show-answer">Show answer</button>`}
      </article>`;
  }

  function renderCardsEmpty(nextCard, totalCards, now) {
    if (!totalCards) {
      return `
        <div class="empty-card">
          <div class="empty-icon" aria-hidden="true">${ICON.cards}</div>
          <h2>No cards yet.</h2>
          <p>After a class, write 3 to 5 short questions with answers. Add them here.</p>
          <button type="button" class="btn btn-primary btn-big" data-action="open-add-card">Add your first card</button>
        </div>`;
    }
    const nextLine = nextCard ? `Next card: ${formatDue(nextCard.dueAt, now)}.` : 'You are all caught up.';
    return `
      <div class="empty-card">
        <div class="empty-icon is-good" aria-hidden="true">${ICON.check}</div>
        <h2>No cards due now.</h2>
        <p>${esc(nextLine)}</p>
        <button type="button" class="btn btn-soft btn-big" data-action="open-add-card">Add a card</button>
      </div>`;
  }

  function renderCards(now) {
    const due = getDueCards(now);
    const top = due[0] || null;
    const total = state.cards.length;
    const nextCard = getNextDueCard(now);
    const body = top ? renderStudyCard(top, due.length, now) : renderCardsEmpty(nextCard, total, now);
    const scheduleNote = total
      ? `<p class="fine-print schedule-note">Again: 10 min. Hard: 1 day. First Good: 3 days. Next Good in a row: 7 days. Then: 14 days. A card comes back 10 minutes after Again, on the same day.</p>`
      : '';
    return `
      <section class="screen" aria-label="Recall cards">
        <div class="screen-head">
          <div>
            <p class="eyebrow">Recall</p>
            <h1>Recall cards</h1>
          </div>
          <button type="button" class="btn btn-soft btn-small" data-action="open-add-card">${ICON.plus}<span>Add card</span></button>
        </div>
        <p class="lead">Remember first. Then tap to check.</p>
        <div class="due-panel" role="status" aria-label="${due.length} card${due.length === 1 ? '' : 's'} due today">
          <span class="due-num" aria-hidden="true">${due.length}</span>
          <span class="due-copy">
            <strong>due today</strong>
            <span>${total ? `${total} card${total === 1 ? '' : 's'} in your deck` : 'Your deck is empty'}</span>
          </span>
        </div>
        ${body}
        ${scheduleNote}
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Render: Mistakes
  // ---------------------------------------------------------------------------

  function renderMistakeCard(card, now) {
    const fixed = card.mistakeFixed === true;
    const dueNow = card.dueAt <= now.getTime();
    const status = fixed ? `${ICON.check}<span>Fixed</span>` : `<span>${Math.min(card.goodStreak, 1)} of 2 Good</span>`;
    const footText = fixed
      ? 'Fixed. Remove it when you are ready.'
      : dueNow
        ? 'Due now · Rate Good twice in a row to fix it.'
        : `Next: ${formatDue(card.dueAt, now)} · Rate Good twice in a row to fix it.`;
    return `
      <article class="mistake-card ${fixed ? 'is-fixed' : ''}">
        <div class="mistake-top">
          <div class="study-tags">
            <span class="chip">${esc(card.subject)}</span>
            ${card.lesson ? `<span class="card-lesson">${esc(card.lesson)}</span>` : ''}
          </div>
          <span class="status ${fixed ? 'status-fixed' : 'status-open'}">${status}</span>
        </div>
        <h2 class="mistake-question">${esc(card.question)}</h2>
        <p class="mistake-answer"><span>Answer:</span> ${esc(card.answer)}</p>
        <div class="mistake-foot">
          <span class="fine-print">${esc(footText)}</span>
        </div>
        ${fixed ? `<button type="button" class="btn btn-soft btn-big" data-action="remove-mistake" data-id="${esc(card.id)}">Remove from mistakes</button>` : ''}
      </article>`;
  }

  function renderMistakes(now) {
    const list = state.cards
      .filter((card) => card.inMistakes)
      .sort((a, b) => Number(a.mistakeFixed) - Number(b.mistakeFixed) || (b.lastMistakeAt || 0) - (a.lastMistakeAt || 0));
    const activeCount = list.filter((card) => !card.mistakeFixed).length;
    const fixedCount = list.length - activeCount;
    let intro = 'Cards rated Again come here.';
    if (activeCount && fixedCount) intro = `${activeCount} to fix · ${fixedCount} fixed`;
    else if (activeCount === 1) intro = '1 card to fix. Rate Good twice in a row to fix it.';
    else if (activeCount > 1) intro = `${activeCount} cards to fix. Rate Good twice in a row to fix a card.`;
    else if (fixedCount === 1) intro = '1 fixed card. Remove it when you are ready.';
    else if (fixedCount > 1) intro = `${fixedCount} fixed cards. Remove them when you are ready.`;

    const body = list.length
      ? list.map((card) => renderMistakeCard(card, now)).join('')
      : `<div class="empty-card">
          <div class="empty-icon" aria-hidden="true">${ICON.retry}</div>
          <h2>No mistakes.</h2>
          <p>When you rate a card Again, it comes here. Rate Good twice in a row to fix it, then remove it.</p>
        </div>`;
    return `
      <section class="screen" aria-label="Mistakes">
        <div class="screen-head">
          <div>
            <p class="eyebrow">Review</p>
            <h1>Mistakes</h1>
          </div>
        </div>
        <p class="lead">${esc(intro)}</p>
        ${body}
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Render: Settings and sub-screens
  // ---------------------------------------------------------------------------

  function subHeader(eyebrow, title, lead) {
    return `
      <button type="button" class="back-btn" data-action="go" data-view="settings">${ICON.chevronLeft}<span>Settings</span></button>
      <div class="screen-head">
        <div>
          <p class="eyebrow">${eyebrow}</p>
          <h1>${title}</h1>
        </div>
      </div>
      ${lead ? `<p class="lead sub-lead">${lead}</p>` : ''}`;
  }

  function menuRow(targetView, icon, title, subtitle) {
    return `
      <button type="button" class="menu-row" data-action="go" data-view="${targetView}">
        <span class="menu-icon" aria-hidden="true">${icon}</span>
        <span class="menu-text">
          <strong>${title}</strong>
          <small>${esc(subtitle)}</small>
        </span>
        <span class="menu-chevron" aria-hidden="true">${ICON.chevronRight}</span>
      </button>`;
  }

  function renderSettings(now) {
    const upcoming = testsWithTime().filter((test) => test.at >= now.getTime()).length;
    const testsText = upcoming ? `${upcoming} coming up` : 'No tests coming up';
    return `
      <section class="screen" aria-label="Settings">
        <div class="screen-head">
          <div>
            <p class="eyebrow">Settings</p>
            <h1>Settings</h1>
          </div>
        </div>
        <p class="lead">Make Study Calm fit your week.</p>
        <div class="menu">
          ${menuRow('timetable', ICON.calendar, 'Timetable', `${state.timetable.length} classes · Monday to Friday`)}
          ${menuRow('tests', ICON.clipboard, 'Tests', testsText)}
          ${menuRow('backup', ICON.download, 'Backup', `${state.cards.length} cards · ${state.tests.length} tests`)}
        </div>
        <div class="info-card">
          <h2>Use it on your phone</h2>
          <p>Open this page in Chrome on Android. Tap the menu (three dots), then <strong>Add to Home screen</strong> or <strong>Install app</strong>.</p>
          <p>Study Calm then works offline. Your data stays on this phone.</p>
        </div>
        <p class="version-line">Study Calm · for Bilal · 2STE 3 · Bac 2027</p>
      </section>`;
  }

  function renderTimetable() {
    const daysHtml = WEEKDAYS.map((name, index) => {
      const day = index + 1;
      const classes = classesOnDay(day);
      const rows = classes.length
        ? classes.map((item) => `
            <div class="class-row">
              <div class="class-time"><strong>${item.start}</strong><span>${item.end}</span></div>
              <div class="class-info">
                <strong>${esc(item.subject)}</strong>
                <small>${item.room ? esc(item.room) : 'No room'}</small>
              </div>
              <button type="button" class="icon-btn icon-btn-danger" data-action="remove-class" data-id="${esc(item.id)}" aria-label="Remove ${esc(item.subject)} on ${name}">${ICON.trash}</button>
            </div>`).join('')
        : '<p class="day-empty">No classes.</p>';
      return `
        <section class="day-group" aria-label="${name}">
          <div class="day-head">
            <h2>${name}</h2>
            <span>${classes.length} class${classes.length === 1 ? '' : 'es'}</span>
          </div>
          ${rows}
        </section>`;
    }).join('');
    return `
      <section class="screen" aria-label="Timetable">
        ${subHeader('Timetable', 'Timetable', 'This is your G1 week. Add or remove a class here.')}
        <button type="button" class="btn btn-primary btn-big add-wide" data-action="open-add-class">${ICON.plus}<span>Add a class</span></button>
        ${daysHtml}
      </section>`;
  }

  function renderTestRow(test, now, isPast) {
    const date = dateFromKey(test.date);
    const weekday = weekdayShortFmt.format(date);
    const month = monthShortFmt.format(date);
    const rel = relativeText(test.at, now);
    return `
      <div class="test-row ${isPast ? 'is-past' : ''}">
        <div class="test-date" aria-label="${esc(formatShortDate(test.date))}">
          <span>${esc(weekday)}</span>
          <strong>${date.getUTCDate()}</strong>
          <span>${esc(month)}</span>
        </div>
        <div class="test-info">
          <strong>${esc(test.subject)}</strong>
          <span>${esc(test.time)}${!isPast && rel ? ` · <em>${esc(rel)}</em>` : ''}</span>
        </div>
        <button type="button" class="icon-btn icon-btn-danger" data-action="remove-test" data-id="${esc(test.id)}" aria-label="Remove test for ${esc(test.subject)} on ${esc(formatShortDate(test.date))}">${ICON.trash}</button>
      </div>`;
  }

  function renderTests(now) {
    const nowMs = now.getTime();
    const tests = testsWithTime();
    const upcoming = tests.filter((test) => test.at >= nowMs).sort((a, b) => a.at - b.at || a.subject.localeCompare(b.subject));
    const past = tests.filter((test) => test.at < nowMs).sort((a, b) => b.at - a.at);
    let body = '';
    if (!tests.length) {
      body = `
        <div class="empty-card compact">
          <div class="empty-icon" aria-hidden="true">${ICON.clipboard}</div>
          <h2>No tests yet.</h2>
          <p>Add each test date. Today will put that subject first.</p>
        </div>`;
    } else {
      const upcomingBody = upcoming.length
        ? upcoming.map((test) => renderTestRow(test, now, false)).join('')
        : '<p class="day-empty">No tests coming up.</p>';
      body = `
        <section class="day-group" aria-label="Coming up">
          <div class="day-head"><h2>Coming up</h2><span>${upcoming.length}</span></div>
          ${upcomingBody}
        </section>
        ${past.length ? `
          <section class="day-group" aria-label="Past tests">
            <div class="day-head"><h2>Past tests</h2><span>${past.length}</span></div>
            ${past.map((test) => renderTestRow(test, now, true)).join('')}
          </section>` : ''}`;
    }
    return `
      <section class="screen" aria-label="Tests">
        ${subHeader('Tests', 'Tests', 'Today puts the subject with the closest test first.')}
        <button type="button" class="btn btn-primary btn-big add-wide" data-action="open-add-test">${ICON.plus}<span>Add a test</span></button>
        ${body}
      </section>`;
  }

  function renderBackup() {
    const readCount = COURSE.filter((lesson) => state.learn[lesson.id] && state.learn[lesson.id].read).length;
    return `
      <section class="screen" aria-label="Backup">
        ${subHeader('Backup', 'Backup', 'Keep a copy of everything. You can put it back later.')}
        <p class="backup-summary">
          <span><strong>${state.timetable.length}</strong> classes</span>
          <span><strong>${state.tests.length}</strong> tests</span>
          <span><strong>${state.cards.length}</strong> cards</span>
          <span><strong>${readCount}</strong> lessons read</span>
        </p>
        <div class="backup-actions">
          <button type="button" class="btn btn-primary btn-big" data-action="export">${ICON.download}<span>Export my data</span></button>
          <button type="button" class="btn btn-soft btn-big" data-action="import-trigger">${ICON.upload}<span>Import a backup</span></button>
          <input type="file" id="import-file" class="sr-only" accept="application/json,.json" tabindex="-1" aria-label="Choose a backup file">
        </div>
        <div class="info-card">
          <h2>Good to know</h2>
          <p>A backup keeps your timetable, tests, cards, Learn progress, and done marks. It is one small text file that only Study Calm uses.</p>
          <p>Importing a backup replaces all data in this app. You can tap Undo just after.</p>
          <p>Your data stays on this phone. Clearing the browser data can delete it, so export a backup from time to time.</p>
        </div>
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Render: Learn
  // ---------------------------------------------------------------------------

  function unitInfo(unitId) {
    return UNITS.find((unit) => unit.id === unitId) || { id: unitId, code: String(unitId || '').toUpperCase(), name: '', blurb: '' };
  }

  function courseStats(groupId) {
    let read = 0;
    let quizDone = 0;
    let total = 0;
    for (const lesson of COURSE) {
      if (lessonGroup(lesson) !== groupId) continue;
      total += 1;
      const entry = state.learn[lesson.id];
      if (entry && entry.read) read += 1;
      if (entry && entry.best !== null) quizDone += 1;
    }
    return { read, quizDone, total };
  }

  function renderLessonRows(list, showChapter) {
    return list.map((lesson) => {
      const entry = state.learn[lesson.id];
      const read = !!(entry && entry.read);
      const best = entry && entry.best !== null ? entry.best : null;
      const quizText = best !== null ? `Quiz ${best}/${lesson.quiz.length}` : 'Quiz not done';
      return `
        <button type="button" class="lesson-row" data-action="open-lesson" data-id="${esc(lesson.id)}">
          <span class="lesson-row-main">
            <span class="lesson-row-title">${esc(lesson.title)}</span>
            ${showChapter && lesson.chapter ? `<span class="lesson-row-chapter">${esc(lesson.chapter)}</span>` : ''}
            <span class="lesson-row-marks">
              <span class="lesson-mark ${read ? 'is-read' : ''}">${read ? ICON.check : ICON.circle}<span>${read ? 'Read' : 'Not read'}</span></span>
              <span class="lesson-mark ${best !== null ? 'is-quizzed' : ''}">${best !== null ? ICON.check : ICON.circle}<span>${esc(quizText)}</span></span>
            </span>
          </span>
          <span class="lesson-chevron" aria-hidden="true">${ICON.chevronRight}</span>
        </button>`;
    }).join('');
  }

  function quizScoreOf(lesson, entry) {
    if (!entry || !entry.answers) return 0;
    let score = 0;
    lesson.quiz.forEach((_, index) => {
      const ans = entry.answers[String(index)];
      if (ans && ans.correct) score += 1;
    });
    return score;
  }

  function formatCalcAnswer(q) {
    return `${q.answer}${q.unit ? ` ${q.unit}` : ''}`;
  }

  function renderLearn() {
    const selected = GROUPS.find((group) => group.id === currentLearnGroup) || GROUPS[0];
    const stats = courseStats(selected.id);
    if (!COURSE.length) {
      return `
        <section class="screen" aria-label="Learn">
          <div class="screen-head"><div><p class="eyebrow">Learn</p><h1>Learn</h1></div></div>
          <div class="empty-card compact"><h2>No lessons loaded.</h2><p>Open the app again to load the lesson file.</p></div>
        </section>`;
    }
    const pct = stats.total ? Math.round(((stats.read + stats.quizDone) / (2 * stats.total)) * 100) : 0;
    const groupButtons = GROUPS.map((group) => {
      const list = COURSE.filter((lesson) => lessonGroup(lesson) === group.id);
      const read = list.filter((lesson) => state.learn[lesson.id] && state.learn[lesson.id].read).length;
      const active = group.id === selected.id;
      return `<button type="button" class="group-btn${active ? ' is-active' : ''}" data-action="set-group" data-group="${esc(group.id)}" aria-pressed="${active ? 'true' : 'false'}"><strong>${esc(group.label)}</strong><span>${read}/${list.length}</span></button>`;
    }).join('');

    let content = '';
    let subNav = '';
    if (selected.id === 'si') {
      const siLessons = COURSE.filter((lesson) => lessonGroup(lesson) === 'si');
      const unitNav = UNITS.filter((unit) => siLessons.some((lesson) => lesson.unit === unit.id)).map((unit) => {
        const list = siLessons.filter((lesson) => lesson.unit === unit.id);
        const read = list.filter((lesson) => state.learn[lesson.id] && state.learn[lesson.id].read).length;
        return `<button type="button" class="unit-chip" data-action="jump-unit" data-unit="${esc(unit.id)}"><strong>${esc(unit.code)}</strong><span>${read}/${list.length}</span></button>`;
      }).join('');
      subNav = `<nav class="unit-nav" aria-label="Units">${unitNav}</nav>`;
      content = UNITS.map((unit) => {
        const list = siLessons.filter((lesson) => lesson.unit === unit.id);
        if (!list.length) return '';
        const readCount = list.filter((lesson) => state.learn[lesson.id] && state.learn[lesson.id].read).length;
        return `
          <section class="unit-group" id="unit-${esc(unit.id)}" aria-labelledby="unit-title-${esc(unit.id)}">
            <div class="unit-head">
              <div class="unit-title-wrap">
                <span class="unit-code" aria-hidden="true">${esc(unit.code)}</span>
                <div>
                  <h2 id="unit-title-${esc(unit.id)}">${esc(unit.name)}</h2>
                  <p>${esc(unit.blurb)}</p>
                </div>
              </div>
              <span class="unit-count">${readCount} of ${list.length} read</span>
            </div>
            <div class="unit-card">${renderLessonRows(list, false)}</div>
          </section>`;
      }).join('');
    } else {
      const list = COURSE.filter((lesson) => lessonGroup(lesson) === selected.id);
      const readCount = list.filter((lesson) => state.learn[lesson.id] && state.learn[lesson.id].read).length;
      content = list.length ? `
        <section class="unit-group" aria-labelledby="group-title">
          <div class="unit-head">
            <div class="unit-title-wrap">
              <span class="unit-code" aria-hidden="true">${esc(selected.code)}</span>
              <div>
                <h2 id="group-title">${esc(selected.name)}</h2>
                <p>${esc(selected.blurb)}</p>
              </div>
            </div>
            <span class="unit-count">${readCount} of ${list.length} read</span>
          </div>
          <div class="unit-card">${renderLessonRows(list, true)}</div>
        </section>` : '<div class="empty-card compact"><h2>No lessons in this group yet.</h2></div>';
    }

    return `
      <section class="screen" aria-label="Learn">
        <div class="screen-head">
          <div><p class="eyebrow">Learn</p><h1>Learn</h1></div>
        </div>
        <p class="lead">${esc(selected.lead)}</p>
        <nav class="group-selector" aria-label="Subject groups">${groupButtons}</nav>
        <div class="learn-progress">
          <div class="learn-progress-top">
            <strong>${esc(selected.label)} · ${stats.read} of ${stats.total} lessons read</strong>
            <span>${stats.quizDone} of ${stats.total} quizzes done</span>
          </div>
          <div class="learn-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Course progress"><span style="width:${pct}%"></span></div>
          <p>Mark a lesson as read and finish its quiz to fill the bar.</p>
        </div>
        ${subNav}
        ${content}
      </section>`;
  }

  function renderQuizCard(lesson, index, entry) {
    const q = lesson.quiz[index];
    const ans = entry.answers[String(index)] || null;
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    let body = '';
    let answerLine = '';
    if (q.type === 'mcq') {
      const options = q.options.map((opt, optionIndex) => {
        let cls = 'quiz-option';
        let tag = '';
        if (ans) {
          if (optionIndex === q.correct) {
            cls += ' is-correct';
            tag = `<span class="quiz-opt-tag">${ans.value === optionIndex ? 'Your answer · correct' : 'Correct answer'}</span>`;
          }
          if (ans.value === optionIndex && optionIndex !== q.correct) {
            cls += ' is-wrong';
            tag = '<span class="quiz-opt-tag">Your answer</span>';
          }
        }
        const action = ans ? 'disabled' : `data-action="answer-mcq" data-index="${index}" data-option="${optionIndex}"`;
        return `<button type="button" class="${cls}" ${action}><span class="quiz-opt-key" aria-hidden="true">${letters[optionIndex] || optionIndex + 1}</span><span class="quiz-opt-text">${esc(opt)}</span>${tag}</button>`;
      }).join('');
      body = `<div class="quiz-options" role="group" aria-label="Answer choices">${options}</div>`;
    } else if (q.type === 'calc') {
      if (ans) {
        answerLine = `
          <div class="quiz-calc-answer ${ans.correct ? 'is-ok' : 'is-no'}">
            <span>Your answer: <strong>${esc(ans.value)}${q.unit ? ` ${esc(q.unit)}` : ''}</strong></span>
            <span>${ans.correct ? 'Correct' : `Correct answer: <strong>${esc(formatCalcAnswer(q))}</strong>`}</span>
          </div>`;
      } else {
        const inputId = `calc-${esc(lesson.id)}-${index}`;
        const unitId = `calc-unit-${esc(lesson.id)}-${index}`;
        body = `
          <form class="quiz-calc-form" data-form="quiz-calc" data-index="${index}" novalidate>
            <label class="sr-only" for="${inputId}">Your answer${q.unit ? ` in ${esc(q.unit)}` : ''}</label>
            <input id="${inputId}" name="value" type="text" inputmode="decimal" autocomplete="off" maxlength="40" placeholder="Your answer" aria-describedby="${unitId}">
            ${q.unit ? `<span class="calc-unit" id="${unitId}">${esc(q.unit)}</span>` : `<span class="calc-unit" id="${unitId}" hidden></span>`}
            <button type="submit" class="btn btn-primary btn-small">Check answer</button>
            <p class="form-error" role="alert" hidden></p>
          </form>`;
      }
    }
    const explain = ans
      ? `<div class="quiz-explain" role="status"><p class="quiz-verdict ${ans.correct ? 'is-ok' : 'is-no'}"><strong>${ans.correct ? 'Correct.' : 'Not yet.'}</strong></p><p><strong>Why:</strong> ${esc(q.explain)}</p></div>`
      : '';
    return `
      <article class="quiz-card ${ans ? (ans.correct ? 'is-correct' : 'is-wrong') : ''}">
        <div class="quiz-q-head">
          <span class="quiz-q-num">Question ${index + 1}</span>
          <span class="quiz-q-type">${q.type === 'mcq' ? 'Multiple choice' : 'Short calculation'}</span>
        </div>
        <p class="quiz-q">${esc(q.q)}</p>
        ${body}
        ${answerLine}
        ${explain}
      </article>`;
  }

  function renderLesson() {
    const lesson = LESSON_BY_ID.get(currentLessonId);
    if (!lesson) {
      return `
        <section class="screen" aria-label="Lesson">
          <button type="button" class="back-btn" data-action="go" data-view="learn">${ICON.chevronLeft}<span>All lessons</span></button>
          <div class="empty-card compact"><h2>Lesson not found.</h2><p>Go back to Learn and choose a lesson.</p></div>
        </section>`;
    }
    const unit = unitInfo(lesson.unit);
    const groupId = lessonGroup(lesson);
    let eyebrow = `${unit.code} · ${unit.name}`;
    if (groupId === 'maths') eyebrow = `Maths · ${lesson.chapter || 'Maths'}`;
    else if (groupId === 'physique') eyebrow = `Physique · ${lesson.chapter || 'Physique'}`;
    const entry = state.learn[lesson.id] || { read: false, answers: {}, best: null };
    const answers = entry.answers || {};
    const answeredCount = lesson.quiz.filter((_, index) => answers[String(index)]).length;
    const allAnswered = answeredCount === lesson.quiz.length;
    const score = quizScoreOf(lesson, entry);
    const alreadyAdded = state.cards.some((card) => card.lessonId === lesson.id);
    let examText = String(lesson.exam || '');
    if (examText.indexOf('What the exam asks:') === 0) examText = examText.slice('What the exam asks:'.length).trim();
    if (examText) examText = examText.charAt(0).toUpperCase() + examText.slice(1);

    const purpose = (lesson.purpose || []).map((line) => `<p>${esc(line)}</p>`).join('');
    const steps = (lesson.steps || []).map((step) => `
      <div class="step-block">
        <h3>${esc(step.h)}</h3>
        ${(step.p || []).map((text) => `<p>${esc(text)}</p>`).join('')}
      </div>`).join('');
    const formulas = (lesson.formulas || []).map((item) => `
      <div class="formula-card">
        <p class="formula-expr">${esc(item.expr)}</p>
        <p class="formula-legend">${esc(item.legend)}</p>
      </div>`).join('');
    const ex = lesson.example;
    const exampleHtml = ex ? `
      <div class="example-card">
        <h3>${esc(ex.title)}</h3>
        ${(ex.problem || []).map((text) => `<p class="example-problem">${esc(text)}</p>`).join('')}
        <ol class="example-steps">${(ex.steps || []).map((text) => `<li>${esc(text)}</li>`).join('')}</ol>
      </div>` : '';
    const practice = Array.isArray(lesson.practice) && lesson.practice.length ? `
      <section class="lesson-section" aria-labelledby="sec-practice">
        <div class="lesson-sec-head"><span class="sec-tag">Extra practice</span><h2 id="sec-practice">Three new exercises</h2></div>
        <p class="lesson-note">Try each one on paper first. Then open the solution to check every step.</p>
        ${lesson.practice.map((item, index) => {
          const key = `${lesson.id}:${index}`;
          const open = openSolutions.has(key);
          return `
            <div class="practice-card">
              <h3>${esc(item.title)}</h3>
              ${(item.problem || []).map((text) => `<p>${esc(text)}</p>`).join('')}
              <button type="button" class="btn btn-soft btn-big" data-action="toggle-solution" data-index="${index}" aria-expanded="${open ? 'true' : 'false'}">${open ? 'Hide solution' : 'Show solution'}</button>
              ${open ? `<div class="solution-box" id="solution-${esc(lesson.id)}-${index}"><p class="solution-label">Solution</p><ol class="example-steps">${(item.solution || []).map((text) => `<li>${esc(text)}</li>`).join('')}</ol></div>` : ''}
            </div>`;
        }).join('')}
      </section>` : '';
    const quizHtml = lesson.quiz.map((_, index) => renderQuizCard(lesson, index, entry)).join('');
    const resultHtml = allAnswered ? `
      <div class="quiz-result" role="status">
        <div class="quiz-result-top">
          <div><p class="eyebrow">Your score</p><p class="quiz-score">${score}<span> / ${lesson.quiz.length}</span></p></div>
          <button type="button" class="btn btn-soft btn-small" data-action="retry-quiz">${ICON.retry}<span>Try again</span></button>
        </div>
        <p>${score === lesson.quiz.length ? 'Full marks. This quiz is done.' : 'Read the explanations, then try again to improve your best.'}${entry.best !== null ? ` Best: <strong>${entry.best}/${lesson.quiz.length}</strong>.` : ''}</p>
      </div>` : `
      <p class="lesson-note quiz-hint">Answer all ${lesson.quiz.length} questions to get your score. The explanation appears after each answer.</p>`;

    return `
      <section class="screen lesson-screen" aria-label="${esc(lesson.title)}">
        <button type="button" class="back-btn" data-action="go" data-view="learn">${ICON.chevronLeft}<span>All lessons</span></button>
        <div class="lesson-head">
          <p class="eyebrow">${esc(eyebrow)}</p>
          <h1 class="lesson-title">${esc(lesson.title)}</h1>
        </div>

        <section class="lesson-section" aria-labelledby="sec-purpose">
          <div class="lesson-sec-head"><span class="sec-num">1</span><h2 id="sec-purpose">What it is for</h2></div>
          <div class="lesson-purpose">${purpose}</div>
        </section>

        <section class="lesson-section" aria-labelledby="sec-idea">
          <div class="lesson-sec-head"><span class="sec-num">2</span><h2 id="sec-idea">The idea, step by step</h2></div>
          ${steps}
        </section>

        <section class="lesson-section" aria-labelledby="sec-formulas">
          <div class="lesson-sec-head"><span class="sec-num">3</span><h2 id="sec-formulas">Formulas</h2></div>
          <div class="formula-list">${formulas}</div>
        </section>

        <section class="lesson-section" aria-labelledby="sec-example">
          <div class="lesson-sec-head"><span class="sec-num">4</span><h2 id="sec-example">Worked example</h2></div>
          ${exampleHtml}
        </section>

        ${practice}

        <section class="lesson-section" id="lesson-quiz" aria-labelledby="sec-quiz">
          <div class="lesson-sec-head"><span class="sec-num">5</span><h2 id="sec-quiz">Quiz</h2></div>
          ${resultHtml}
          <div class="quiz-list">${quizHtml}</div>
        </section>

        <section class="lesson-section" aria-labelledby="sec-exam">
          <div class="lesson-sec-head"><span class="sec-num">6</span><h2 id="sec-exam">What the exam asks</h2></div>
          <p class="exam-note">${esc(examText)}</p>
        </section>

        <div class="lesson-actions">
          <button type="button" class="btn btn-soft btn-big" data-action="toggle-read" data-id="${esc(lesson.id)}" aria-pressed="${entry.read ? 'true' : 'false'}">${entry.read ? ICON.check : ICON.circle}<span>${entry.read ? 'Read · tap to undo' : 'Mark lesson as read'}</span></button>
          <button type="button" class="btn btn-primary btn-big" data-action="add-lesson-cards" data-id="${esc(lesson.id)}" ${alreadyAdded ? 'disabled' : ''}>${alreadyAdded ? ICON.check : ICON.plus}<span>${alreadyAdded ? 'Cards from this lesson are in your deck' : 'Add cards from this lesson'}</span></button>
          <p class="fine-print lesson-add-note">${alreadyAdded ? `This lesson added ${lesson.cards.length} cards to Recall cards.` : `Adds ${lesson.cards.length} ready-made cards for ${esc(lesson.subject)} to Recall cards. They are due now. The lesson name is shown on each card.`}</p>
        </div>
        <button type="button" class="btn btn-soft btn-big lesson-back-bottom" data-action="go" data-view="learn">Back to all lessons</button>
      </section>`;
  }

  // ---------------------------------------------------------------------------
  // Render: root
  // ---------------------------------------------------------------------------

  function render() {
    const now = new Date();
    let html;
    if (view === 'today') html = renderToday(now);
    else if (view === 'learn') html = renderLearn();
    else if (view === 'lesson') html = renderLesson();
    else if (view === 'cards') html = renderCards(now);
    else if (view === 'mistakes') html = renderMistakes(now);
    else if (view === 'settings') html = renderSettings(now);
    else if (view === 'timetable') html = renderTimetable();
    else if (view === 'tests') html = renderTests(now);
    else html = renderBackup();
    app.innerHTML = html;
    updateNav(now);
    const titles = { today: 'Today', learn: 'Learn', lesson: 'Lesson', cards: 'Cards', mistakes: 'Mistakes', settings: 'Settings', timetable: 'Timetable', tests: 'Tests', backup: 'Backup' };
    const lessonTitle = view === 'lesson' && LESSON_BY_ID.get(currentLessonId) ? `${LESSON_BY_ID.get(currentLessonId).title} · ` : '';
    document.title = `${lessonTitle}${titles[view] || 'Study Calm'} · Study Calm`;
    lastSignature = timeSignature(now);
  }

  function go(nextView) {
    const allowed = ['today', 'learn', 'cards', 'mistakes', 'settings', 'timetable', 'tests', 'backup'];
    if (!allowed.includes(nextView)) return;
    if (sheet.open) closeSheet();
    const fromLesson = view === 'lesson';
    view = nextView;
    answerShownFor = null;
    render();
    if (nextView === 'learn' && fromLesson) window.scrollTo(0, learnScrollY);
    else window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------------------
  // Actions: Today
  // ---------------------------------------------------------------------------

  function toggleDone(dateKey, key) {
    const nowKey = todayKey(new Date());
    if (dateKey !== nowKey) {
      render();
      return;
    }
    const set = new Set(state.done[dateKey] || []);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    if (set.size) state.done[dateKey] = [...set];
    else delete state.done[dateKey];
    saveState();
    render();
  }

  // ---------------------------------------------------------------------------
  // Actions: Learn
  // ---------------------------------------------------------------------------

  function ensureLessonEntry(id) {
    if (!state.learn || typeof state.learn !== 'object') state.learn = {};
    if (!state.learn[id]) state.learn[id] = { read: false, answers: {}, best: null };
    const entry = state.learn[id];
    if (!entry.answers || typeof entry.answers !== 'object') entry.answers = {};
    return entry;
  }

  function refreshBest(lesson, entry) {
    let answered = 0;
    let score = 0;
    lesson.quiz.forEach((_, index) => {
      const ans = entry.answers[String(index)];
      if (!ans) return;
      answered += 1;
      if (ans.correct) score += 1;
    });
    if (answered === lesson.quiz.length && (entry.best === null || score > entry.best)) {
      entry.best = score;
    }
  }

  function openLesson(id) {
    const lesson = LESSON_BY_ID.get(id);
    if (!lesson) return;
    if (view === 'learn') learnScrollY = window.scrollY;
    if (sheet.open) closeSheet();
    currentLessonId = id;
    openSolutions = new Set();
    answerShownFor = null;
    view = 'lesson';
    render();
    window.scrollTo(0, 0);
  }

  function toggleLessonRead(id) {
    if (!LESSON_BY_ID.has(id)) return;
    const entry = ensureLessonEntry(id);
    entry.read = !entry.read;
    saveState();
    render();
  }

  function answerMcq(index, option) {
    const lesson = LESSON_BY_ID.get(currentLessonId);
    if (!lesson || !Number.isInteger(index) || index < 0 || index >= lesson.quiz.length) return;
    const q = lesson.quiz[index];
    if (q.type !== 'mcq' || !Number.isInteger(option) || option < 0 || option >= q.options.length) return;
    const entry = ensureLessonEntry(lesson.id);
    if (entry.answers[String(index)]) return;
    entry.answers[String(index)] = { value: option, correct: option === q.correct };
    refreshBest(lesson, entry);
    saveState();
    render();
  }

  function answerCalc(form) {
    const lesson = LESSON_BY_ID.get(currentLessonId);
    if (!lesson) return;
    const index = Number(form.dataset.index);
    const q = lesson.quiz[index];
    if (!q || q.type !== 'calc') return;
    clearFormError(form);
    const field = form.querySelector('input[name="value"]');
    const data = new FormData(form);
    const raw = String(data.get('value') || '').trim().replace(',', '.');
    const value = Number(raw);
    if (!raw || !Number.isFinite(value)) {
      setFormError(form, 'Write a number, for example 12.5.', field);
      return;
    }
    const entry = ensureLessonEntry(lesson.id);
    if (entry.answers[String(index)]) return;
    const tolerance = Number.isFinite(Number(q.tolerance)) ? Number(q.tolerance) : 0;
    const correct = Math.abs(value - q.answer) <= tolerance + 1e-9;
    entry.answers[String(index)] = { value: raw.slice(0, 40), correct };
    refreshBest(lesson, entry);
    saveState();
    render();
  }

  function retryQuiz() {
    const lesson = LESSON_BY_ID.get(currentLessonId);
    if (!lesson) return;
    const entry = ensureLessonEntry(lesson.id);
    if (!Object.keys(entry.answers).length) return;
    entry.answers = {};
    saveState();
    render();
    requestAnimationFrame(() => {
      const quiz = document.getElementById('lesson-quiz');
      if (!quiz) return;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      quiz.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    });
  }

  function toggleSolution(index) {
    const lesson = LESSON_BY_ID.get(currentLessonId);
    if (!lesson || !Array.isArray(lesson.practice) || !lesson.practice[index]) return;
    const key = `${lesson.id}:${index}`;
    if (openSolutions.has(key)) openSolutions.delete(key);
    else openSolutions.add(key);
    render();
  }

  function addLessonCards(id) {
    const lesson = LESSON_BY_ID.get(id);
    if (!lesson) return;
    if (state.cards.some((card) => card.lessonId === lesson.id)) {
      showToast('Cards from this lesson are already in your deck.');
      return;
    }
    const nowMs = Date.now();
    const subject = canonicalSubject(lesson.subject);
    const added = lesson.cards.map((item) => ({
      id: newId('card'),
      subject,
      question: item.q,
      answer: item.a,
      createdAt: nowMs,
      dueAt: nowMs,
      goodStreak: 0,
      inMistakes: false,
      mistakeFixed: false,
      lastMistakeAt: 0,
      lessonId: lesson.id,
      lesson: lesson.title
    }));
    const startLength = state.cards.length;
    state.cards.push(...added);
    if (!saveState()) {
      state.cards.splice(startLength, added.length);
      render();
      return;
    }
    render();
    showToast(`${added.length} cards added from this lesson. Due now.`);
  }

  function jumpUnit(unitId) {
    const target = document.getElementById(`unit-${unitId}`);
    if (!target) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  }

  function setGroup(groupId) {
    if (!GROUPS.some((group) => group.id === groupId)) return;
    currentLearnGroup = groupId;
    learnScrollY = 0;
    render();
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------------------
  // Actions: sheets
  // ---------------------------------------------------------------------------

  function openAddClassSheet() {
    const existing = allSubjects();
    const options = existing.map((subject) => `<option value="${esc(subject)}"></option>`).join('');
    openSheet({
      eyebrow: 'Timetable',
      title: 'Add a class',
      context: { type: 'add-class' },
      body: `
        <form class="form" data-form="add-class" novalidate>
          <div class="field">
            <label for="class-day">Day</label>
            <select id="class-day" name="day">
              ${WEEKDAYS.map((day, index) => `<option value="${index + 1}">${day}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="class-subject">Subject</label>
            <input id="class-subject" name="subject" type="text" list="subject-suggestions" maxlength="60" placeholder="For example: Maths" autocomplete="off" data-autofocus aria-describedby="class-subject-hint">
            <datalist id="subject-suggestions">${options}</datalist>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="class-start">Start</label>
              <input id="class-start" name="start" type="time" value="08:00" required>
            </div>
            <div class="field">
              <label for="class-end">End</label>
              <input id="class-end" name="end" type="time" value="09:00" required>
            </div>
          </div>
          <div class="field">
            <label for="class-room">Room <span class="optional">(optional)</span></label>
            <input id="class-room" name="room" type="text" maxlength="40" placeholder="For example: Salle 9" autocomplete="off">
          </div>
          <p class="form-hint" id="class-subject-hint">Saturday and Sunday have no classes.</p>
          <p class="form-error" role="alert" hidden></p>
          <button type="submit" class="btn btn-primary btn-big">Add class</button>
        </form>`
    });
  }

  function openAddTestSheet() {
    const subjects = allSubjects();
    if (!subjects.length) {
      openSheet({
        eyebrow: 'Tests',
        title: 'Add a test',
        context: { type: 'no-subjects' },
        body: `<div class="empty-card compact">
          <h2>No subjects yet.</h2>
          <p>Add a class to your timetable first. Then you can add a test for that subject.</p>
          <button type="button" class="btn btn-primary btn-big" data-action="go" data-view="timetable">Open Timetable</button>
        </div>`
      });
      return;
    }
    openSheet({
      eyebrow: 'Tests',
      title: 'Add a test',
      context: { type: 'add-test' },
      body: `
        <form class="form" data-form="add-test" novalidate>
          <div class="field">
            <label for="test-subject">Subject</label>
            <select id="test-subject" name="subject" data-autofocus>${subjectOptions('')}</select>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="test-date">Date</label>
              <input id="test-date" name="date" type="date" min="${todayKey(new Date())}" required>
            </div>
            <div class="field">
              <label for="test-time">Time</label>
              <input id="test-time" name="time" type="time" value="08:00" required>
            </div>
          </div>
          <p class="form-hint">Use Morocco local time.</p>
          <p class="form-error" role="alert" hidden></p>
          <button type="submit" class="btn btn-primary btn-big">Add test</button>
        </form>`
    });
  }

  function openAddCardSheet(presetKey) {
    const subjects = allSubjects();
    if (!subjects.length) {
      openSheet({
        eyebrow: 'Recall cards',
        title: 'Add a card',
        context: { type: 'no-subjects' },
        body: `<div class="empty-card compact">
          <h2>No subjects yet.</h2>
          <p>Add a class to your timetable first. Then you can add cards for that subject.</p>
          <button type="button" class="btn btn-primary btn-big" data-action="go" data-view="timetable">Open Timetable</button>
        </div>`
      });
      return;
    }
    let selectedKey = presetKey || lastCardSubjectKey;
    if (!subjects.some((subject) => subjectKey(subject) === selectedKey)) selectedKey = subjectKey(subjects[0]);
    openSheet({
      eyebrow: 'Recall cards',
      title: 'Add a card',
      context: { type: 'add-card', addedCount: 0, subject: subjects.find((subject) => subjectKey(subject) === selectedKey) },
      body: `
        <form class="form" data-form="add-card" novalidate>
          <p class="form-hint">Write 3 to 5 short cards after a class. A new card is due now.</p>
          <div class="field">
            <label for="card-subject">Subject</label>
            <select id="card-subject" name="subject">${subjectOptions(selectedKey)}</select>
          </div>
          <div class="field">
            <label for="card-question">Question</label>
            <textarea id="card-question" name="question" rows="2" maxlength="240" placeholder="For example: What is the derivative of sin x?" required data-autofocus></textarea>
          </div>
          <div class="field">
            <label for="card-answer">Answer</label>
            <textarea id="card-answer" name="answer" rows="3" maxlength="600" placeholder="Write the short answer." required></textarea>
          </div>
          <p class="form-note" id="card-saved-note" role="status" hidden></p>
          <p class="form-error" role="alert" hidden></p>
          <button type="submit" class="btn btn-primary btn-big">Save card</button>
        </form>`
    });
  }

  // ---------------------------------------------------------------------------
  // Actions: form submit
  // ---------------------------------------------------------------------------

  function submitAddClass(form) {
    clearFormError(form);
    const data = new FormData(form);
    const day = Number(data.get('day'));
    const subject = cleanLine(data.get('subject'), 60);
    const start = String(data.get('start') || '');
    const end = String(data.get('end') || '');
    const room = cleanLine(data.get('room'), 40);
    const subjectField = form.querySelector('#class-subject');
    const startField = form.querySelector('#class-start');
    const endField = form.querySelector('#class-end');

    if (!subject) {
      setFormError(form, 'Write the subject name.', subjectField);
      return;
    }
    if (!Number.isInteger(day) || day < 1 || day > 5) {
      setFormError(form, 'Choose a day from Monday to Friday.', null);
      return;
    }
    if (!isValidTime(start) || !isValidTime(end)) {
      setFormError(form, 'Add a start time and an end time.', !isValidTime(start) ? startField : endField);
      return;
    }
    if (end <= start) {
      setFormError(form, 'The end time must be after the start time.', endField);
      return;
    }

    const item = { id: newId('class'), day, subject: canonicalSubject(subject), start, end, room };
    state.timetable.push(item);
    if (!saveState()) {
      state.timetable.pop();
      setFormError(form, 'Could not save. Phone storage may be full.', null);
      return;
    }
    closeSheet();
    render();
    showToast('Class added.');
  }

  function submitAddTest(form) {
    clearFormError(form);
    const data = new FormData(form);
    const subject = cleanLine(data.get('subject'), 60);
    const date = String(data.get('date') || '');
    const time = String(data.get('time') || '');
    const subjectField = form.querySelector('#test-subject');
    const dateField = form.querySelector('#test-date');
    const timeField = form.querySelector('#test-time');

    if (!subject) {
      setFormError(form, 'Choose a subject.', subjectField);
      return;
    }
    if (!isValidDateKey(date)) {
      setFormError(form, 'Choose a date.', dateField);
      return;
    }
    if (!isValidTime(time)) {
      setFormError(form, 'Choose a time.', timeField);
      return;
    }
    if (wallTimeToDate(date, time).getTime() <= Date.now()) {
      setFormError(form, 'Choose a date and time in the future.', dateField);
      return;
    }

    const name = canonicalSubject(subject);
    const item = { id: newId('test'), subject: name, date, time };
    state.tests.push(item);
    if (!saveState()) {
      state.tests.pop();
      setFormError(form, 'Could not save. Phone storage may be full.', null);
      return;
    }
    closeSheet();
    render();
    showToast(`Test added for ${name}.`);
  }

  function submitAddCard(form) {
    clearFormError(form);
    const data = new FormData(form);
    const subject = cleanLine(data.get('subject'), 60);
    const question = cleanLine(data.get('question'), 240);
    const answer = cleanMultiline(data.get('answer'), 600);
    const subjectField = form.querySelector('#card-subject');
    const questionField = form.querySelector('#card-question');
    const answerField = form.querySelector('#card-answer');

    if (!subject) {
      setFormError(form, 'Choose a subject.', subjectField);
      return;
    }
    if (!question) {
      setFormError(form, 'Write the question.', questionField);
      return;
    }
    if (!answer) {
      setFormError(form, 'Write the answer.', answerField);
      return;
    }

    const nowMs = Date.now();
    const name = canonicalSubject(subject);
    const card = {
      id: newId('card'),
      subject: name,
      question,
      answer,
      createdAt: nowMs,
      dueAt: nowMs,
      goodStreak: 0,
      inMistakes: false,
      mistakeFixed: false,
      lastMistakeAt: 0
    };
    state.cards.push(card);
    if (!saveState()) {
      state.cards.pop();
      setFormError(form, 'Could not save. Phone storage may be full.', null);
      return;
    }

    lastCardSubjectKey = subjectKey(name);
    if (!sheetContext) sheetContext = { type: 'add-card', addedCount: 0 };
    sheetContext.addedCount = (sheetContext.addedCount || 0) + 1;
    sheetContext.subject = name;

    const note = form.querySelector('.form-note');
    if (note) {
      note.textContent = `Saved. ${sheetContext.addedCount} card${sheetContext.addedCount === 1 ? '' : 's'} added for ${name}. It is due now.`;
      note.hidden = false;
    }
    questionField.value = '';
    answerField.value = '';
    clearFormError(form);
    render();
    questionField.focus();
  }

  // ---------------------------------------------------------------------------
  // Actions: cards
  // ---------------------------------------------------------------------------

  function rateCard(rating) {
    if (!['again', 'hard', 'good'].includes(rating)) return;
    const now = new Date();
    const nowMs = now.getTime();
    const card = getDueCards(now)[0];
    if (!card) {
      answerShownFor = null;
      render();
      return;
    }

    let message;
    if (rating === 'again') {
      applyRating(card, 'again', nowMs);
      message = 'Again · back in 10 minutes. Added to Mistakes.';
    } else if (rating === 'hard') {
      applyRating(card, 'hard', nowMs);
      message = 'Hard · back in 1 day.';
    } else {
      const wasFixed = card.mistakeFixed === true;
      const wasInMistakes = card.inMistakes === true;
      applyRating(card, 'good', nowMs);
      const days = goodIntervalDays(card.goodStreak - 1);
      message = `Good · back in ${days} days.`;
      if (card.inMistakes && !wasFixed && card.mistakeFixed) message += ' Mistake fixed.';
      else if (card.inMistakes && wasInMistakes && !card.mistakeFixed) message += ' One more Good fixes the mistake.';
    }

    const saved = saveState();
    answerShownFor = null;
    render();
    if (saved) showToast(message);
    requestAnimationFrame(() => {
      const nextCard = document.querySelector('.study-card');
      if (nextCard) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        nextCard.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Actions: remove with Undo
  // ---------------------------------------------------------------------------

  function removeClass(id) {
    const index = state.timetable.findIndex((item) => item.id === id);
    if (index < 0) return;
    const [removed] = state.timetable.splice(index, 1);
    if (!saveState()) {
      state.timetable.splice(index, 0, removed);
      return;
    }
    render();
    showToast(`Removed ${removed.subject} on ${WEEKDAYS[removed.day - 1]}.`, {
      actionLabel: 'Undo',
      onAction: () => {
        if (state.timetable.some((item) => item.id === removed.id)) return;
        state.timetable.splice(Math.min(index, state.timetable.length), 0, removed);
        saveState();
        render();
      }
    });
  }

  function removeTest(id) {
    const index = state.tests.findIndex((item) => item.id === id);
    if (index < 0) return;
    const [removed] = state.tests.splice(index, 1);
    if (!saveState()) {
      state.tests.splice(index, 0, removed);
      return;
    }
    render();
    showToast(`Removed the ${removed.subject} test.`, {
      actionLabel: 'Undo',
      onAction: () => {
        if (state.tests.some((item) => item.id === removed.id)) return;
        state.tests.splice(Math.min(index, state.tests.length), 0, removed);
        saveState();
        render();
      }
    });
  }

  function removeMistake(id) {
    const card = state.cards.find((item) => item.id === id);
    if (!card || !card.inMistakes || !card.mistakeFixed) return;
    const old = { inMistakes: card.inMistakes, mistakeFixed: card.mistakeFixed };
    card.inMistakes = false;
    card.mistakeFixed = false;
    if (!saveState()) {
      Object.assign(card, old);
      return;
    }
    render();
    showToast('Removed from Mistakes. The card stays in your deck.', {
      actionLabel: 'Undo',
      onAction: () => {
        const target = state.cards.find((item) => item.id === id);
        if (!target) return;
        Object.assign(target, old);
        saveState();
        render();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Actions: export and import
  // ---------------------------------------------------------------------------

  function exportData() {
    const payload = {
      app: 'study-calm',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        version: 1,
        timetable: state.timetable,
        tests: state.tests,
        cards: state.cards,
        done: state.done,
        learn: state.learn
      }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `study-calm-backup-${todayKey(new Date())}.json`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    showToast('Backup exported.');
  }

  async function importFile(file) {
    try {
      const text = await file.text();
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (error) {
        showToast('Could not read this file. Choose a JSON backup.');
        return;
      }
      const result = parseBackup(parsed, new Date());
      if (!result.ok) {
        showToast(result.error);
        return;
      }
      const next = result.data;
      const question = `Replace all current data with this backup?\n\n${next.timetable.length} classes, ${next.cards.length} cards, ${next.tests.length} tests.`;
      if (!window.confirm(question)) return;
      const old = cloneState();
      state = next;
      answerShownFor = null;
      if (!saveState()) {
        state = old;
        return;
      }
      render();
      showToast('Backup loaded.', {
        actionLabel: 'Undo',
        duration: 10000,
        onAction: () => {
          state = old;
          saveState();
          render();
        }
      });
    } catch (error) {
      showToast('Could not import this backup.');
    }
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  function onClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'go') {
      event.preventDefault();
      go(target.dataset.view);
    } else if (action === 'open-lesson') {
      openLesson(target.dataset.id);
    } else if (action === 'jump-unit') {
      jumpUnit(target.dataset.unit);
    } else if (action === 'set-group') {
      setGroup(target.dataset.group);
    } else if (action === 'toggle-read') {
      toggleLessonRead(target.dataset.id);
    } else if (action === 'toggle-solution') {
      toggleSolution(Number(target.dataset.index));
    } else if (action === 'add-lesson-cards') {
      addLessonCards(target.dataset.id);
    } else if (action === 'answer-mcq') {
      answerMcq(Number(target.dataset.index), Number(target.dataset.option));
    } else if (action === 'retry-quiz') {
      retryQuiz();
    } else if (action === 'close-sheet') {
      closeSheet();
    } else if (action === 'show-answer') {
      const top = getDueCards(new Date())[0];
      if (!top) {
        render();
        return;
      }
      answerShownFor = top.id;
      render();
      requestAnimationFrame(() => {
        const box = document.getElementById('answer-box');
        if (box) box.scrollIntoView({ block: 'nearest' });
      });
    } else if (action === 'rate') {
      rateCard(target.dataset.rating);
    } else if (action === 'toggle-done') {
      toggleDone(target.dataset.date, target.dataset.subject);
    } else if (action === 'open-add-card') {
      openAddCardSheet(target.dataset.subject || null);
    } else if (action === 'open-add-class') {
      openAddClassSheet();
    } else if (action === 'open-add-test') {
      openAddTestSheet();
    } else if (action === 'remove-class') {
      removeClass(target.dataset.id);
    } else if (action === 'remove-test') {
      removeTest(target.dataset.id);
    } else if (action === 'remove-mistake') {
      removeMistake(target.dataset.id);
    } else if (action === 'export') {
      exportData();
    } else if (action === 'import-trigger') {
      const input = document.getElementById('import-file');
      if (input) {
        input.value = '';
        input.click();
      }
    }
  }

  function onSubmit(event) {
    const form = event.target.closest('form[data-form]');
    if (!form) return;
    event.preventDefault();
    if (form.dataset.form === 'add-class') submitAddClass(form);
    else if (form.dataset.form === 'add-test') submitAddTest(form);
    else if (form.dataset.form === 'add-card') submitAddCard(form);
    else if (form.dataset.form === 'quiz-calc') answerCalc(form);
  }

  function onInput(event) {
    const form = event.target.closest('form');
    if (form && event.target.getAttribute('aria-invalid') === 'true') {
      event.target.removeAttribute('aria-invalid');
      const box = form.querySelector('.form-error');
      if (box) box.hidden = true;
    }
  }

  function onChange(event) {
    if (event.target && event.target.id === 'import-file') {
      const file = event.target.files && event.target.files[0];
      if (file) importFile(file);
    }
  }

  function maybeRefresh() {
    if (sheet.open) return;
    if (view === 'lesson') return;
    const now = new Date();
    if (timeSignature(now) !== lastSignature) render();
  }

  function updateOnline() {
    const pill = document.getElementById('net-pill');
    if (pill) pill.hidden = navigator.onLine !== false;
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // The app still works without offline mode, for example when opened from a file.
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------

  const app = document.getElementById('app');
  const sheet = document.getElementById('sheet');
  const sheetBody = document.getElementById('sheet-body');

  let state;
  let view = 'today';
  let answerShownFor = null;
  let currentLessonId = null;
  let currentLearnGroup = 'si';
  let learnScrollY = 0;
  let openSolutions = new Set();
  let sheetContext = null;
  let lastCardSubjectKey = '';
  let lastSignature = '';
  let toastTimer = null;
  let toastUndo = null;

  function init() {
    const loaded = loadState();
    state = loaded.state;

    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    document.getElementById('toast-action').addEventListener('click', () => {
      const action = toastUndo;
      hideToast();
      if (action) action();
    });
    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) closeSheet();
    });
    sheet.addEventListener('close', () => {
      sheetBody.innerHTML = '';
      sheetContext = null;
    });
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    window.addEventListener('focus', maybeRefresh);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        updateOnline();
        maybeRefresh();
      }
    });
    setInterval(maybeRefresh, 20000);

    updateOnline();
    render();
    if (loaded.warning) showToast(loaded.warning, { duration: 8000 });

    if (document.readyState === 'complete') registerServiceWorker();
    else window.addEventListener('load', registerServiceWorker);
  }

  init();
})();
