import { escapeHtml } from './utils.js';

const STORAGE_KEY = 'highyield_study_calendar_v1';

const THAI_MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
];

const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

const THAI_WEEKDAYS_SHORT = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
const THAI_WEEKDAYS_FULL = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];

const HUE_PRESETS = [
  { hue: 192, label: 'Teal' },
  { hue: 28, label: 'Amber' },
  { hue: 156, label: 'Emerald' },
  { hue: 215, label: 'Blue' },
  { hue: 350, label: 'Rose' },
];

const HOUR_PRESETS = [0.5, 1, 1.5, 2, 3, 4];

export function toDateKey(year, monthIndex, day) {
  const y = String(year).padStart(4, '0');
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateKey(dateKey) {
  const m = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  const dt = new Date(year, month, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month || dt.getDate() !== day) {
    return null;
  }
  return dt;
}

export function getTodayDateKey() {
  const now = new Date();
  return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

export function formatThaiFullDate(dateKey) {
  const dt = parseDateKey(dateKey);
  if (!dt) return String(dateKey || '');
  const dayName = THAI_WEEKDAYS_FULL[dt.getDay()];
  const dayNum = dt.getDate();
  const monthName = THAI_MONTHS[dt.getMonth()];
  const year = dt.getFullYear();
  return `วัน${dayName}ที่ ${dayNum} ${monthName} ${year}`;
}

export function formatThaiShortDate(dateKey) {
  const dt = parseDateKey(dateKey);
  if (!dt) return String(dateKey || '');
  return `${dt.getDate()} ${THAI_MONTHS_SHORT[dt.getMonth()]}`;
}

export function formatHours(num) {
  const rounded = Math.round((Number(num) || 0) * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

export function loadStudyPlans() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStudyPlans(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStudyPlanSummary() {
  const items = loadStudyPlans();
  const today = getTodayDateKey();
  const totalHours = items.reduce((acc, it) => acc + (Number(it.hours) || 0), 0);
  const todayHours = items
    .filter((it) => it.date === today)
    .reduce((acc, it) => acc + (Number(it.hours) || 0), 0);
  return {
    totalSessions: items.length,
    totalHours,
    todayHours,
  };
}

function getMonthGridCells(year, monthIndex) {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startDow = firstOfMonth.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();

  const totalCells = startDow + daysInMonth > 35 ? 42 : 35;
  const cells = [];

  for (let i = 0; i < totalCells; i += 1) {
    const dayOffset = i - startDow + 1;
    let cellYear = year;
    let cellMonth = monthIndex;
    let cellDay = dayOffset;
    let isOutside = false;

    if (dayOffset <= 0) {
      isOutside = true;
      cellMonth = monthIndex - 1;
      if (cellMonth < 0) {
        cellMonth = 11;
        cellYear -= 1;
      }
      cellDay = prevMonthDays + dayOffset;
    } else if (dayOffset > daysInMonth) {
      isOutside = true;
      cellMonth = monthIndex + 1;
      if (cellMonth > 11) {
        cellMonth = 0;
        cellYear += 1;
      }
      cellDay = dayOffset - daysInMonth;
    }

    cells.push({
      dateKey: toDateKey(cellYear, cellMonth, cellDay),
      day: cellDay,
      isOutside,
    });
  }

  return cells;
}

function makeSessionId() {
  return `sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function mountStudyCalendar(container, options = {}) {
  if (!container) return;

  const subjects = Array.isArray(options.subjects) ? options.subjects : [];
  const subjectBySlug = new Map(subjects.map((s) => [s.slug, s]));
  const todayKey = getTodayDateKey();
  const validInitial = parseDateKey(options.initialDate) ? options.initialDate : todayKey;
  const initialDt = parseDateKey(validInitial) || new Date();

  const defaultSubject = subjects[0] || null;

  const calState = {
    viewYear: initialDt.getFullYear(),
    viewMonth: initialDt.getMonth(),
    selectedDate: validInitial,
    editingId: null,
    filterSubject: 'ALL',
    confirmClearDone: false,
    plans: loadStudyPlans(),
    draft: {
      date: validInitial,
      subjectMode: defaultSubject ? 'platform' : 'custom',
      subjectSlug: defaultSubject ? defaultSubject.slug : '',
      customSubjectName: '',
      customHue: 192,
      docId: '',
      topic: '',
      lastAutoTopic: '',
      hours: '2',
      note: '',
    },
  };

  let clearDoneTimer = null;

  function resetDraftForDate(dateKey) {
    calState.editingId = null;
    const subj = subjects[0] || null;
    calState.draft = {
      date: dateKey,
      subjectMode: subj ? 'platform' : 'custom',
      subjectSlug: subj ? subj.slug : '',
      customSubjectName: '',
      customHue: 192,
      docId: '',
      topic: '',
      lastAutoTopic: '',
      hours: '2',
      note: '',
    };
  }

  function syncDraftDate(nextDateKey) {
    const dt = parseDateKey(nextDateKey);
    if (!dt) return;
    calState.selectedDate = nextDateKey;
    calState.draft.date = nextDateKey;
    calState.viewYear = dt.getFullYear();
    calState.viewMonth = dt.getMonth();
    options.onDateChange?.(nextDateKey);
  }

  function itemMatchesFilter(item) {
    if (calState.filterSubject === 'ALL') return true;
    if (calState.filterSubject.startsWith('slug:')) {
      return item.subjectSlug === calState.filterSubject.slice(5);
    }
    if (calState.filterSubject.startsWith('custom:')) {
      return item.subjectMode === 'custom' && item.subjectName === calState.filterSubject.slice(7);
    }
    return true;
  }

  function buildSubjectFilterOptions() {
    const opts = [{ value: 'ALL', label: 'ทุกวิชาทั้งหมด' }];
    for (const s of subjects) {
      opts.push({
        value: `slug:${s.slug}`,
        label: `${s.code} — ${s.title}`,
      });
    }
    const seenCustom = new Set();
    for (const item of calState.plans) {
      if (item.subjectMode === 'custom' && item.subjectName && !seenCustom.has(item.subjectName)) {
        seenCustom.add(item.subjectName);
        opts.push({
          value: `custom:${item.subjectName}`,
          label: `${item.subjectName} (กำหนดเอง)`,
        });
      }
    }
    return opts;
  }

  function persistPlans(nextPlans) {
    calState.plans = nextPlans;
    saveStudyPlans(nextPlans);
  }

  function toggleItemDone(itemId) {
    const next = calState.plans.map((it) =>
      it.id === itemId ? { ...it, done: !it.done } : it
    );
    persistPlans(next);
    render();
  }

  function deleteItem(itemId) {
    const next = calState.plans.filter((it) => it.id !== itemId);
    if (calState.editingId === itemId) {
      resetDraftForDate(calState.selectedDate);
    }
    persistPlans(next);
    options.onNotify?.('ลบรายการออกจากตารางอ่านแล้ว');
    render();
  }

  function startEditItem(itemId) {
    const item = calState.plans.find((it) => it.id === itemId);
    if (!item) return;
    calState.editingId = item.id;
    syncDraftDate(item.date);

    const hasPlatformSubj = item.subjectMode === 'platform' && subjectBySlug.has(item.subjectSlug);
    calState.draft = {
      date: item.date,
      subjectMode: hasPlatformSubj ? 'platform' : 'custom',
      subjectSlug: hasPlatformSubj ? item.subjectSlug : '',
      customSubjectName: hasPlatformSubj ? '' : item.subjectName || '',
      customHue: Number.isFinite(item.subjectHue) ? item.subjectHue : 192,
      docId: hasPlatformSubj ? item.docId || '' : '',
      topic: item.topic || '',
      lastAutoTopic: '',
      hours: formatHours(item.hours),
      note: item.note || '',
    };
    render();

    const topicInput = container.querySelector('#cal-input-topic');
    topicInput?.focus();
  }

  function shiftMonth(delta) {
    let m = calState.viewMonth + delta;
    let y = calState.viewYear;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    calState.viewYear = y;
    calState.viewMonth = m;
    render();
  }

  function render() {
    const visiblePlans = calState.plans.filter(itemMatchesFilter);
    const monthPrefix = `${String(calState.viewYear).padStart(4, '0')}-${String(calState.viewMonth + 1).padStart(2, '0')}-`;

    const monthItems = visiblePlans.filter((it) => it.date.startsWith(monthPrefix));
    const monthHours = monthItems.reduce((acc, it) => acc + (Number(it.hours) || 0), 0);
    const monthDoneHours = monthItems
      .filter((it) => it.done)
      .reduce((acc, it) => acc + (Number(it.hours) || 0), 0);

    const byDate = new Map();
    for (const item of visiblePlans) {
      if (!byDate.has(item.date)) byDate.set(item.date, []);
      byDate.get(item.date).push(item);
    }
    for (const list of byDate.values()) {
      list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    }

    const selectedItems = byDate.get(calState.selectedDate) || [];
    const selectedDayHours = selectedItems.reduce((acc, it) => acc + (Number(it.hours) || 0), 0);

    const gridCells = getMonthGridCells(calState.viewYear, calState.viewMonth);
    const filterOpts = buildSubjectFilterOptions();
    if (!filterOpts.some((o) => o.value === calState.filterSubject)) {
      calState.filterSubject = 'ALL';
    }

    const activeFormSubject =
      calState.draft.subjectMode === 'platform'
        ? subjectBySlug.get(calState.draft.subjectSlug) || subjects[0] || null
        : null;
    const formDocs = activeFormSubject?.docs || [];

    const subjectSelectValue =
      calState.draft.subjectMode === 'platform' && activeFormSubject
        ? activeFormSubject.slug
        : '__custom__';

    const upcomingItems = visiblePlans
      .filter((it) => it.date.startsWith(monthPrefix) || it.date >= todayKey)
      .slice()
      .sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return (a.createdAt || 0) - (b.createdAt || 0);
      });

    const totalDoneCount = calState.plans.filter((it) => it.done).length;

    const cellsHtml = gridCells
      .map((cell) => {
        const items = byDate.get(cell.dateKey) || [];
        const dayHours = items.reduce((acc, it) => acc + (Number(it.hours) || 0), 0);
        const cls = [
          'cal-day-cell',
          cell.isOutside ? 'is-outside' : '',
          cell.dateKey === todayKey ? 'is-today' : '',
          cell.dateKey === calState.selectedDate ? 'is-selected' : '',
          items.length ? 'has-items' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const chips = items.slice(0, 2).map((it) => {
          const shortSubj = it.subjectCode && it.subjectCode !== 'CUSTOM' ? it.subjectCode : it.subjectName;
          return `<span class="cal-cell-chip ${it.done ? 'is-done' : ''}" style="--chip-hue:${Number(it.subjectHue) || 192}">${escapeHtml(shortSubj)} · ${formatHours(it.hours)}h</span>`;
        });
        const extraCount = items.length - chips.length;

        return `
          <button type="button" class="${cls}" data-date="${cell.dateKey}" aria-label="${escapeHtml(formatThaiFullDate(cell.dateKey))}">
            <span class="cal-day-head">
              <span class="cal-day-num">${cell.day}</span>
              ${dayHours > 0 ? `<span class="cal-day-hours">${formatHours(dayHours)} ชม.</span>` : ''}
            </span>
            <span class="cal-cell-chips">
              ${chips.join('')}
              ${extraCount > 0 ? `<span class="cal-cell-more">+${extraCount} รายการ</span>` : ''}
            </span>
          </button>`;
      })
      .join('');

    const dayItemsHtml = selectedItems.length
      ? selectedItems
          .map((item) => {
            const linkedSubj = item.subjectSlug ? subjectBySlug.get(item.subjectSlug) : null;
            const linkedDoc =
              linkedSubj && item.docId
                ? (linkedSubj.docs || []).find((d) => d.id === item.docId)
                : null;
            const badgeText =
              item.subjectCode && item.subjectCode !== 'CUSTOM'
                ? item.subjectCode
                : item.subjectName;

            return `
              <article class="cal-item-card ${item.done ? 'is-done' : ''}" data-item-id="${escapeHtml(item.id)}">
                <div class="cal-item-top">
                  <button
                    type="button"
                    class="cal-item-check ${item.done ? 'is-checked' : ''}"
                    data-toggle-done="${escapeHtml(item.id)}"
                    aria-label="${item.done ? 'Mark as incomplete' : 'Mark as complete'}"
                    title="ติ๊กว่าอ่านจบแล้ว"
                  >${item.done ? '✓' : ''}</button>
                  <div class="cal-item-meta">
                    <span class="cal-item-subj-badge" style="--chip-hue:${Number(item.subjectHue) || 192}">${escapeHtml(badgeText)}</span>
                    <span class="cal-item-hours-badge">${formatHours(item.hours)} ชม.</span>
                    ${item.done ? '<span class="cal-item-done-pill">อ่านจบแล้ว</span>' : ''}
                  </div>
                </div>
                <div class="cal-item-body">
                  <div class="cal-item-topic">${escapeHtml(item.topic)}</div>
                  ${
                    item.subjectMode === 'platform' && item.subjectName
                      ? `<div class="cal-item-sublabel">${escapeHtml(item.subjectName)}</div>`
                      : ''
                  }
                  ${item.note ? `<div class="cal-item-note">${escapeHtml(item.note)}</div>` : ''}
                </div>
                <div class="cal-item-actions">
                  ${
                    linkedDoc
                      ? `<button type="button" class="cal-action-link cal-btn-read" data-open-subj="${escapeHtml(linkedSubj.slug)}" data-open-doc="${escapeHtml(linkedDoc.id)}">เปิดอ่านบทนี้ →</button>`
                      : ''
                  }
                  <button type="button" class="cal-action-btn cal-btn-edit" data-edit-id="${escapeHtml(item.id)}">แก้ไข</button>
                  <button type="button" class="cal-action-btn cal-btn-delete" data-delete-id="${escapeHtml(item.id)}">ลบ</button>
                </div>
              </article>`;
          })
          .join('')
      : `<div class="cal-empty-day">ยังไม่มีแผนอ่านหนังสือในวันนี้ — กรอกวิชา หัวข้อ และจำนวนชั่วโมงด้านบนเพื่อเพิ่มรายการได้เลย</div>`;

    const upcomingHtml = upcomingItems.length
      ? upcomingItems
          .map((item) => {
            const labelSubj =
              item.subjectCode && item.subjectCode !== 'CUSTOM'
                ? `${item.subjectCode}`
                : item.subjectName;
            return `
              <div class="cal-overview-row ${item.done ? 'is-done' : ''}">
                <button type="button" class="cal-overview-date" data-jump-date="${escapeHtml(item.date)}">
                  ${escapeHtml(formatThaiShortDate(item.date))}
                </button>
                <span class="cal-item-subj-badge" style="--chip-hue:${Number(item.subjectHue) || 192}">${escapeHtml(labelSubj)}</span>
                <span class="cal-overview-topic">${escapeHtml(item.topic)}</span>
                <span class="cal-item-hours-badge">${formatHours(item.hours)} ชม.</span>
                <button type="button" class="cal-action-btn cal-btn-delete" data-delete-id="${escapeHtml(item.id)}" aria-label="Delete ${escapeHtml(item.topic)}">ลบ</button>
              </div>`;
          })
          .join('')
      : `<div class="cal-empty-day">ยังไม่มีตารางอ่านในเดือนนี้หรือวันถัดไป</div>`;

    container.innerHTML = `
      <header class="cal-hero">
        <div class="cal-hero-topbar">
          <button id="btn-cal-back-hub" class="subject-back-btn" type="button">
            ← กลับศูนย์รวมทุกวิชา
          </button>
          <div class="cal-filter-wrap">
            <label for="cal-filter-subject" class="sr-only">กรองตารางตามรายวิชา</label>
            <select id="cal-filter-subject" class="cal-select compact">
              ${filterOpts
                .map(
                  (o) =>
                    `<option value="${escapeHtml(o.value)}" ${calState.filterSubject === o.value ? 'selected' : ''}>${escapeHtml(o.label)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <div class="home-hero-eyebrow">STUDY SCHEDULE &amp; READING PLANNER</div>
        <h1 class="cal-title">ตารางอ่านหนังสือ</h1>
        <p class="cal-subtitle">
          วางแผนว่าจะอ่านวิชาไหน วันไหน หัวข้ออะไร และกี่ชั่วโมง — คลิกวันที่บนปฏิทินเพื่อเพิ่ม แก้ไข หรือลบแผนการอ่าน (บันทึกอัตโนมัติในเครื่อง)
        </p>

        <div id="cal-stats-bar" class="home-stats-bar">
          <div class="stat-pill">
            <span class="stat-value">${monthItems.length}</span>
            <span class="stat-label">รายการเดือนนี้ (${formatHours(monthHours)} ชม.)</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${formatHours(monthDoneHours)} / ${formatHours(monthHours)}</span>
            <span class="stat-label">ชม. ที่อ่านจบแล้วในเดือนนี้</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${formatHours(selectedDayHours)}</span>
            <span class="stat-label">ชม. ในวันที่เลือก (${escapeHtml(formatThaiShortDate(calState.selectedDate))})</span>
          </div>
          <div class="stat-pill">
            <span class="stat-value">${visiblePlans.length}</span>
            <span class="stat-label">รายการทั้งหมด</span>
          </div>
        </div>
      </header>

      <div class="cal-workspace">
        <section class="cal-month-card" aria-label="Monthly calendar">
          <div class="cal-month-toolbar">
            <button id="btn-cal-prev-month" class="cal-nav-btn" type="button">◀ เดือนก่อน</button>
            <div class="cal-month-center">
              <h2 id="cal-month-heading" class="cal-month-heading">${THAI_MONTHS[calState.viewMonth]} ${calState.viewYear}</h2>
              <button id="btn-cal-today" class="cal-today-btn" type="button">วันนี้</button>
            </div>
            <button id="btn-cal-next-month" class="cal-nav-btn" type="button">เดือนถัดไป ▶</button>
          </div>

          <div class="cal-weekdays" aria-hidden="true">
            ${THAI_WEEKDAYS_SHORT.map((d) => `<div class="cal-weekday">${d}</div>`).join('')}
          </div>

          <div id="cal-days-grid" class="cal-days-grid">
            ${cellsHtml}
          </div>
        </section>

        <aside class="cal-day-panel" aria-label="Selected day planner">
          <div class="cal-selected-banner">
            <div>
              <div class="cal-selected-eyebrow">แผนการอ่านประจำวัน</div>
              <h2 id="cal-selected-date-title" class="cal-selected-date-title">${escapeHtml(formatThaiFullDate(calState.selectedDate))}</h2>
            </div>
            <span id="cal-selected-hours-badge" class="cal-hours-total-badge">รวม ${formatHours(selectedDayHours)} ชม.</span>
          </div>

          <form id="cal-session-form" class="cal-session-form" novalidate>
            <h3 class="cal-form-heading">${calState.editingId ? 'แก้ไขแผนอ่านหนังสือ' : 'เพิ่มแผนอ่านหนังสือ'}</h3>

            <div class="cal-form-row">
              <div class="cal-field">
                <label for="cal-input-date">วันที่อ่าน</label>
                <input id="cal-input-date" class="cal-input" type="date" value="${escapeHtml(calState.draft.date)}" required />
              </div>

              <div class="cal-field">
                <label for="cal-input-hours">จำนวนชั่วโมง (ชม.)</label>
                <input id="cal-input-hours" class="cal-input" type="number" min="0.25" max="24" step="0.25" value="${escapeHtml(calState.draft.hours)}" required />
              </div>
            </div>

            <div class="cal-hour-presets" role="group" aria-label="Quick hour presets">
              ${HOUR_PRESETS.map(
                (h) => `
                <button type="button" class="cal-hour-preset ${Number(calState.draft.hours) === h ? 'is-active' : ''}" data-hours="${h}">
                  ${h} ชม.
                </button>`
              ).join('')}
            </div>

            <div class="cal-field">
              <label for="cal-select-subject">วิชาที่จะอ่าน</label>
              <select id="cal-select-subject" class="cal-select">
                ${subjects
                  .map(
                    (s) =>
                      `<option value="${escapeHtml(s.slug)}" ${subjectSelectValue === s.slug ? 'selected' : ''}>${escapeHtml(s.code)} — ${escapeHtml(s.title)}</option>`
                  )
                  .join('')}
                <option value="__custom__" ${subjectSelectValue === '__custom__' ? 'selected' : ''}>+ พิมพ์ชื่อวิชาอื่นเอง...</option>
              </select>
            </div>

            ${
              subjectSelectValue === '__custom__'
                ? `
              <div class="cal-field">
                <label for="cal-input-custom-subject">ชื่อวิชา (พิมพ์เอง)</label>
                <input
                  id="cal-input-custom-subject"
                  class="cal-input"
                  type="text"
                  value="${escapeHtml(calState.draft.customSubjectName)}"
                  placeholder="พิมพ์ชื่อวิชา เช่น Pharmacology DTPH201..."
                  required
                />
                <div class="cal-hue-swatches" role="group" aria-label="Choose subject color">
                  ${HUE_PRESETS.map(
                    (p) => `
                    <button
                      type="button"
                      class="cal-hue-dot ${Number(calState.draft.customHue) === p.hue ? 'is-active' : ''}"
                      data-hue="${p.hue}"
                      style="--swatch-hue:${p.hue}"
                      title="${p.label}"
                      aria-label="${p.label} color"
                    ></button>`
                  ).join('')}
                </div>
              </div>`
                : `
              <div class="cal-field">
                <label for="cal-select-doc">เลือกบทเรียนในคลัง (ตัวเลือกเสริม)</label>
                <select id="cal-select-doc" class="cal-select">
                  <option value="">— พิมพ์หัวข้อเอง หรือเลือกบทเรียนเพื่อลิงก์อ่าน —</option>
                  ${formDocs
                    .map(
                      (d) =>
                        `<option value="${escapeHtml(d.id)}" ${calState.draft.docId === d.id ? 'selected' : ''}>[${escapeHtml(d.badge)}] ${escapeHtml(d.shortTitle)}</option>`
                    )
                    .join('')}
                </select>
              </div>`
            }

            <div class="cal-field">
              <label for="cal-input-topic">หัวข้อที่จะอ่าน</label>
              <input
                id="cal-input-topic"
                class="cal-input"
                type="text"
                value="${escapeHtml(calState.draft.topic)}"
                placeholder="เช่น Ch 05 Fascial Planes, ทวนตาราง SCALP, ทำ Flashcard"
                required
              />
            </div>

            <div class="cal-field">
              <label for="cal-input-note">โน้ตสั้นๆ (ไม่บังคับ)</label>
              <input
                id="cal-input-note"
                class="cal-input"
                type="text"
                value="${escapeHtml(calState.draft.note)}"
                placeholder="เช่น เน้นจุดหลอกอาจารย์ / ทำ Quiz ท้ายบท"
              />
            </div>

            <div class="cal-form-actions">
              <button id="btn-cal-submit" class="btn-primary cal-submit-btn" type="submit">
                ${calState.editingId ? 'บันทึกการแก้ไข' : '+ เพิ่มลงตาราง'}
              </button>
              ${
                calState.editingId
                  ? '<button id="btn-cal-cancel-edit" class="btn-secondary" type="button">ยกเลิก</button>'
                  : ''
              }
            </div>
          </form>

          <div class="cal-day-list-head">
            <h3>รายการวันที่เลือก (${selectedItems.length})</h3>
          </div>
          <div id="cal-day-items" class="cal-day-items">
            ${dayItemsHtml}
          </div>
        </aside>
      </div>

      <section class="cal-upcoming-card" aria-label="Monthly & Upcoming Study Plan">
        <div class="cal-upcoming-head">
          <div>
            <h2>ภาพรวมตารางอ่าน (${THAI_MONTHS[calState.viewMonth]} &amp; วันถัดไป)</h2>
            <p>คลิกวันที่เพื่อกระโดดไปวันนั้นบนปฏิทิน หรือกดลบรายการที่ไม่ต้องการได้ทันที</p>
          </div>
          ${
            totalDoneCount > 0
              ? `<button id="btn-cal-clear-done" class="btn-secondary cal-clear-done-btn" type="button">${
                  calState.confirmClearDone
                    ? `ยืนยันลบที่อ่านจบ (${totalDoneCount})?`
                    : `ลบรายการที่อ่านจบแล้ว (${totalDoneCount})`
                }</button>`
              : ''
          }
        </div>
        <div class="cal-overview-list">
          ${upcomingHtml}
        </div>
      </section>
    `;

    bindInteractions();
  }

  function bindInteractions() {
    container.querySelector('#btn-cal-back-hub')?.addEventListener('click', () => {
      options.onBackHome?.();
    });

    container.querySelector('#cal-filter-subject')?.addEventListener('change', (e) => {
      calState.filterSubject = e.target.value || 'ALL';
      render();
    });

    container.querySelector('#btn-cal-prev-month')?.addEventListener('click', () => shiftMonth(-1));
    container.querySelector('#btn-cal-next-month')?.addEventListener('click', () => shiftMonth(1));
    container.querySelector('#btn-cal-today')?.addEventListener('click', () => {
      const today = getTodayDateKey();
      syncDraftDate(today);
      if (!calState.editingId) {
        calState.draft.date = today;
      }
      render();
    });

    container.querySelectorAll('.cal-day-cell').forEach((cellBtn) => {
      cellBtn.addEventListener('click', () => {
        const nextDate = cellBtn.dataset.date;
        if (!nextDate) return;
        syncDraftDate(nextDate);
        render();
      });
    });

    const dateInput = container.querySelector('#cal-input-date');
    dateInput?.addEventListener('change', (e) => {
      const val = e.target.value;
      if (parseDateKey(val)) {
        syncDraftDate(val);
        render();
      } else {
        calState.draft.date = val;
      }
    });

    const hoursInput = container.querySelector('#cal-input-hours');
    hoursInput?.addEventListener('input', (e) => {
      calState.draft.hours = e.target.value;
      container.querySelectorAll('.cal-hour-preset').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.hours) === Number(e.target.value));
      });
    });

    container.querySelectorAll('.cal-hour-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = btn.dataset.hours || '2';
        calState.draft.hours = h;
        if (hoursInput) hoursInput.value = h;
        container.querySelectorAll('.cal-hour-preset').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
      });
    });

    container.querySelector('#cal-select-subject')?.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === '__custom__') {
        calState.draft.subjectMode = 'custom';
        calState.draft.subjectSlug = '';
        calState.draft.docId = '';
      } else {
        calState.draft.subjectMode = 'platform';
        calState.draft.subjectSlug = val;
        calState.draft.docId = '';
      }
      render();
    });

    container.querySelector('#cal-input-custom-subject')?.addEventListener('input', (e) => {
      calState.draft.customSubjectName = e.target.value;
    });

    container.querySelectorAll('.cal-hue-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        calState.draft.customHue = Number(dot.dataset.hue) || 192;
        container.querySelectorAll('.cal-hue-dot').forEach((d) => {
          d.classList.toggle('is-active', d === dot);
        });
      });
    });

    const topicInput = container.querySelector('#cal-input-topic');
    container.querySelector('#cal-select-doc')?.addEventListener('change', (e) => {
      const docId = e.target.value;
      calState.draft.docId = docId;
      const subj = subjectBySlug.get(calState.draft.subjectSlug);
      const doc = subj ? (subj.docs || []).find((d) => d.id === docId) : null;
      if (doc) {
        const curTopic = (calState.draft.topic || '').trim();
        if (!curTopic || curTopic === calState.draft.lastAutoTopic) {
          calState.draft.topic = doc.shortTitle || doc.title;
          calState.draft.lastAutoTopic = calState.draft.topic;
          if (topicInput) topicInput.value = calState.draft.topic;
        }
      }
    });

    topicInput?.addEventListener('input', (e) => {
      calState.draft.topic = e.target.value;
    });

    container.querySelector('#cal-input-note')?.addEventListener('input', (e) => {
      calState.draft.note = e.target.value;
    });

    container.querySelector('#btn-cal-cancel-edit')?.addEventListener('click', () => {
      resetDraftForDate(calState.selectedDate);
      render();
    });

    container.querySelector('#cal-session-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateVal = (container.querySelector('#cal-input-date')?.value || calState.draft.date || '').trim();
      if (!parseDateKey(dateVal)) {
        options.onNotify?.('กรุณาเลือกวันที่ให้ถูกต้อง');
        container.querySelector('#cal-input-date')?.focus();
        return;
      }

      const hoursVal = Number(container.querySelector('#cal-input-hours')?.value ?? calState.draft.hours);
      if (!Number.isFinite(hoursVal) || hoursVal < 0.25 || hoursVal > 24) {
        options.onNotify?.('กรุณาระบุจำนวนชั่วโมงระหว่าง 0.25 ถึง 24 ชม.');
        container.querySelector('#cal-input-hours')?.focus();
        return;
      }

      const topicVal = (container.querySelector('#cal-input-topic')?.value ?? calState.draft.topic).trim();
      if (!topicVal) {
        options.onNotify?.('กรุณาระบุหัวข้อที่จะอ่าน');
        container.querySelector('#cal-input-topic')?.focus();
        return;
      }

      const noteVal = (container.querySelector('#cal-input-note')?.value ?? calState.draft.note).trim();
      const isPlatform = calState.draft.subjectMode === 'platform' && subjectBySlug.has(calState.draft.subjectSlug);

      let subjectCode = 'CUSTOM';
      let subjectName = '';
      let subjectHue = Number(calState.draft.customHue) || 192;
      let subjectSlug = '';
      let docId = '';

      if (isPlatform) {
        const subj = subjectBySlug.get(calState.draft.subjectSlug);
        subjectSlug = subj.slug;
        subjectCode = subj.code || subj.slug.toUpperCase();
        subjectName = `${subjectCode} — ${subj.title}`;
        subjectHue = Number.isFinite(subj.accentHue) ? subj.accentHue : 192;
        docId = calState.draft.docId || '';
      } else {
        const customName = (
          container.querySelector('#cal-input-custom-subject')?.value ??
          calState.draft.customSubjectName
        ).trim();
        if (!customName) {
          options.onNotify?.('กรุณาพิมพ์ชื่อวิชาที่จะอ่าน');
          container.querySelector('#cal-input-custom-subject')?.focus();
          return;
        }
        subjectName = customName;
      }

      const existing = calState.editingId
        ? calState.plans.find((it) => it.id === calState.editingId)
        : null;

      const entry = {
        id: existing ? existing.id : makeSessionId(),
        date: dateVal,
        subjectMode: isPlatform ? 'platform' : 'custom',
        subjectSlug,
        subjectCode,
        subjectName,
        subjectHue,
        docId,
        topic: topicVal,
        hours: Math.round(hoursVal * 100) / 100,
        note: noteVal,
        done: existing ? Boolean(existing.done) : false,
        createdAt: existing ? existing.createdAt : Date.now(),
      };

      const nextPlans = existing
        ? calState.plans.map((it) => (it.id === existing.id ? entry : it))
        : [...calState.plans, entry];

      persistPlans(nextPlans);
      syncDraftDate(dateVal);
      resetDraftForDate(dateVal);
      options.onNotify?.(existing ? 'อัปเดตแผนอ่านหนังสือแล้ว' : 'เพิ่มลงตารางอ่านหนังสือแล้ว');
      render();
    });

    container.querySelectorAll('[data-toggle-done]').forEach((btn) => {
      btn.addEventListener('click', () => toggleItemDone(btn.dataset.toggleDone));
    });

    container.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => startEditItem(btn.dataset.editId));
    });

    container.querySelectorAll('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', () => deleteItem(btn.dataset.deleteId));
    });

    container.querySelectorAll('[data-open-subj][data-open-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        options.onOpenDocument?.(btn.dataset.openSubj, btn.dataset.openDoc);
      });
    });

    container.querySelectorAll('[data-jump-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dt = btn.dataset.jumpDate;
        if (!dt) return;
        syncDraftDate(dt);
        render();
      });
    });

    container.querySelector('#btn-cal-clear-done')?.addEventListener('click', () => {
      if (!calState.confirmClearDone) {
        calState.confirmClearDone = true;
        if (clearDoneTimer) clearTimeout(clearDoneTimer);
        clearDoneTimer = setTimeout(() => {
          calState.confirmClearDone = false;
          render();
        }, 4000);
        render();
        return;
      }
      if (clearDoneTimer) clearTimeout(clearDoneTimer);
      calState.confirmClearDone = false;
      const next = calState.plans.filter((it) => !it.done);
      persistPlans(next);
      options.onNotify?.('ลบรายการที่อ่านจบแล้วออกเรียบร้อย');
      render();
    });
  }

  render();
}
